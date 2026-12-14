---
titolo: "Formulario de Cálculo I"
sommario: "Fórmulas de Cálculo I con sus hipótesis para funciones elementales y trigonometría, números complejos, límites notables, derivadas y desarrollos de Taylor, integrales e integrales impropias, series y ecuaciones diferenciales."
descrizione: "Formulario de Cálculo I en PDF con límites notables, derivadas, desarrollos de Maclaurin, integrales inmediatas, series y ecuaciones diferenciales con sus hipótesis."
---

## Conjuntos, inducción y binomio de Newton

Las demostraciones y los ejemplos se encuentran en el capítulo [Conjuntos, inducción y funciones elementales](/es/analisi-1/insiemi/teoria).

:::formula{#caratterizzazione-sup-inf titolo="Supremo e ínfimo con épsilon"}
$$
L = \sup A \iff
\begin{cases}
a \leq L \quad \text{para todo } a \in A \\[4pt]
\text{para todo } \varepsilon > 0 \text{ existe } a \in A \text{ tal que } a > L - \varepsilon
\end{cases}
$$
$$
\ell = \inf A \iff
\begin{cases}
a \geq \ell \quad \text{para todo } a \in A \\[4pt]
\text{para todo } \varepsilon > 0 \text{ existe } a \in A \text{ tal que } a < \ell + \varepsilon
\end{cases}
$$
Se cumple para $A \subseteq \mathbb{R}$ no vacío y $L, \ell \in \mathbb{R}$. Si $A$ no está acotado superiormente, se define $\sup A = +\infty$, lo que equivale a decir que para todo $M > 0$ existe $a \in A$ tal que $a > M$. El máximo de $A$ existe *si y solo si* $\sup A \in A$, y en tal caso coincide con $\sup A$.
:::

:::formula{#principio-di-induzione titolo="Principio de inducción"}
$$
\begin{cases}
P(n_0) \ \text{es verdadera} \\[4pt]
P(n) \implies P(n+1) \quad \text{para todo } n \geq n_0
\end{cases}
\qquad \implies \qquad P(n) \ \text{es verdadera para todo } n \geq n_0
$$
La primera condición es el caso base y la segunda es el paso inductivo, en el que $P(n)$ es la hipótesis de inducción. La conclusión requiere que se cumplan *ambas* condiciones.
:::

:::formula{#somme-notevoli titolo="Sumas notables"}
$$
\begin{gathered}
\sum_{k=1}^{n} k = \frac{n(n+1)}{2}, \qquad
\sum_{k=1}^{n} k^2 = \frac{n(n+1)(2n+1)}{6}, \\[8pt]
\sum_{k=1}^{n} k^3 = \left( \frac{n(n+1)}{2} \right)^{2}, \qquad
\sum_{k=0}^{n} q^k = \frac{1 - q^{n+1}}{1 - q} \quad (q \neq 1)
\end{gathered}
$$
Las tres primeras se cumplen para todo $n \geq 1$ y la suma geométrica para todo $n \in \mathbb{N}$ y todo $q \neq 1$. Para $q = 1$ la suma vale $n + 1$. Se demuestran por inducción sobre $n$.
:::

:::formula{#disuguaglianza-di-bernoulli titolo="Desigualdad de Bernoulli"}
$$
(1 + x)^n \geq 1 + nx
$$
Se cumple para todo $x \geq -1$ y todo $n \in \mathbb{N}$. Con $x = 1$ se obtiene $2^n \geq 1 + n$.
:::

:::formula{#fattoriale-binomiale titolo="Factorial y coeficiente binomial"}
$$
\begin{gathered}
n! = n \cdot (n-1) \cdots 2 \cdot 1, \qquad 0! = 1, \qquad (n+1)! = (n+1) \cdot n!, \\[8pt]
\binom{n}{k} = \frac{n!}{k!\,(n-k)!} = \frac{n(n-1)\cdots(n-k+1)}{k!}
\end{gathered}
$$
El coeficiente binomial se define para $n, k \in \mathbb{N}$ con $0 \leq k \leq n$ y cuenta los subconjuntos de $k$ elementos de un conjunto de $n$ elementos. En los cálculos, los factoriales se simplifican con la fórmula recursiva, por ejemplo, $\dfrac{10!}{8!} = 10 \cdot 9 = 90$.
:::

:::formula{#proprieta-coefficienti-binomiali titolo="Propiedades de los coeficientes binomiales"}
$$
\begin{gathered}
\binom{n}{0} = \binom{n}{n} = 1, \qquad \binom{n}{k} = \binom{n}{n-k}, \\[8pt]
\binom{n}{k} + \binom{n}{k+1} = \binom{n+1}{k+1} \quad (0 \leq k \leq n-1), \\[8pt]
\sum_{k=0}^{n} \binom{n}{k} = 2^n, \qquad \sum_{k=0}^{n} (-1)^k \binom{n}{k} = 0 \quad (n \geq 1)
\end{gathered}
$$
La segunda línea es la fórmula de Stifel, que genera el triángulo de Tartaglia. Las dos sumas de la tercera línea se deducen del binomio de Newton con $a = b = 1$ y con $a = 1$, $b = -1$.
:::

:::formula{#binomio-di-newton titolo="Binomio de Newton"}
$$
\begin{gathered}
(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^{k}
= a^n + n\,a^{n-1} b + \binom{n}{2} a^{n-2} b^2 + \cdots + b^n, \\[8pt]
(a+b)^2 = a^2 + 2ab + b^2, \qquad (a+b)^3 = a^3 + 3a^2 b + 3ab^2 + b^3
\end{gathered}
$$
Se cumple para todo $a, b \in \mathbb{R}$ y todo $n \in \mathbb{N}$. El término del desarrollo que contiene $b^k$ es $\dbinom{n}{k} a^{n-k} b^k$.
:::

## Funciones elementales y dominio natural

Las propiedades de las funciones elementales y las reglas para determinar el dominio se encuentran en el capítulo [Conjuntos, inducción y funciones elementales](/es/analisi-1/insiemi/teoria).

:::formula{#proprieta-delle-potenze titolo="Propiedades de las potencias"}
$$
\begin{gathered}
a^{x}\,a^{y} = a^{x+y}, \qquad \frac{a^{x}}{a^{y}} = a^{x-y}, \qquad (a^{x})^{y} = a^{xy}, \\[8pt]
(ab)^{x} = a^{x}\,b^{x}, \qquad a^{-x} = \frac{1}{a^{x}}, \qquad a^{0} = 1, \qquad a^{\frac{m}{n}} = \sqrt[n]{a^{m}}
\end{gathered}
$$
Se cumplen para $a, b > 0$ y $x, y \in \mathbb{R}$. En la última, $m \in \mathbb{Z}$ y $n \geq 1$. Con exponentes enteros, las mismas reglas se cumplen también para bases negativas. Si la base es nula, los exponentes deben ser positivos.
:::

:::formula{#radici-e-valore-assoluto titolo="Raíces y valor absoluto"}
$$
\begin{gathered}
\sqrt{x^2} = |x|, \qquad \left( \sqrt{x} \right)^2 = x \ \ (x \geq 0), \qquad \sqrt{a\,b} = \sqrt{a}\,\sqrt{b} \ \ (a, b \geq 0), \\[8pt]
\sqrt[n]{x^n} = |x| \ \ (n \text{ par}), \qquad \sqrt[n]{x^n} = x \ \ (n \text{ impar})
\end{gathered}
$$
La primera se cumple para todo $x \in \mathbb{R}$. Para $x = -3$ se tiene $\sqrt{9} = 3 = |-3|$. Las raíces de índice impar están definidas en todo $\mathbb{R}$ y las de índice par en $[0, +\infty)$.
:::

:::formula{#valore-assoluto titolo="Valor absoluto e inecuaciones"}
$$
|x| =
\begin{cases}
x & \text{si } x \geq 0 \\[2pt]
-x & \text{si } x < 0
\end{cases}
\qquad
|xy| = |x|\,|y|, \qquad |x + y| \leq |x| + |y|
$$
$$
\begin{gathered}
|f(x)| < a \iff -a < f(x) < a, \\[6pt]
|f(x)| > a \iff f(x) < -a \ \ \text{o} \ \ f(x) > a
\end{gathered}
$$
Las dos equivalencias se cumplen para $a > 0$. Para $a < 0$, la primera inecuación no tiene soluciones y la segunda se cumple en todos los puntos del dominio de $f$.
:::

:::formula{#logaritmo titolo="Logaritmo y sus propiedades"}
$$
\begin{gathered}
y = \log_a x \iff a^{y} = x, \qquad a^{\log_a x} = x, \qquad \log_a a^{x} = x, \\[8pt]
\log_a (xy) = \log_a x + \log_a y, \qquad \log_a \frac{x}{y} = \log_a x - \log_a y, \\[8pt]
\log_a x^{\alpha} = \alpha \log_a x, \qquad \log_a 1 = 0, \qquad \log_a a = 1
\end{gathered}
$$
Se cumplen para $a > 0$, $a \neq 1$, $x, y > 0$ y $\alpha \in \mathbb{R}$. En la identidad $\log_a a^x = x$, la variable $x$ es un número real cualquiera. El logaritmo en base $e$ se denota por $\ln x$.
:::

:::formula{#cambio-di-base titolo="Cambio de base y exponencial en base e"}
$$
\log_a x = \frac{\log_b x}{\log_b a} = \frac{\ln x}{\ln a}, \qquad
a^{x} = e^{x \ln a}, \qquad
f(x)^{g(x)} = e^{\,g(x) \ln f(x)}
$$
El cambio de base es válido para $a, b > 0$, $a \neq 1$, $b \neq 1$ y $x > 0$. La expresión de $f(x)^{g(x)}$ como exponencial requiere $f(x) > 0$ y se utiliza en los límites y las derivadas de potencias de base y exponente variables.
:::

:::attenzione
El logaritmo de una suma es distinto de la suma de los logaritmos. Por ejemplo, $\ln(1 + 1) = \ln 2$, mientras que $\ln 1 + \ln 1 = 0$. Además, la igualdad $\log_a x^2 = 2 \log_a x$ requiere $x > 0$. Para $x \neq 0$ se escribe $\log_a x^2 = 2 \log_a |x|$, ya que con $x = -2$ se tiene $\log_2 4 = 2$ y $\log_2(-2)$ no está definido.
:::

:::formula{#equazioni-esponenziali titolo="Ecuaciones e inecuaciones exponenciales"}
$$
\begin{gathered}
a^{x} = b \iff x = \log_a b \quad (b > 0), \\[8pt]
a^{f(x)} > a^{g(x)} \iff f(x) > g(x) \quad (a > 1), \\[6pt]
a^{f(x)} > a^{g(x)} \iff f(x) < g(x) \quad (0 < a < 1)
\end{gathered}
$$
Se cumplen para $a > 0$, $a \neq 1$. Para $b \leq 0$, la ecuación $a^x = b$ no tiene soluciones, ya que la exponencial solo toma valores positivos. Las equivalencias entre inecuaciones se deducen de la monotonía estricta de la exponencial.
:::

:::formula{#disequazioni-logaritmiche titolo="Inecuaciones logarítmicas"}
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
El sistema contiene la condición de existencia correspondiente al menor de los argumentos, y la otra condición de existencia se deduce de las dos del sistema. Si en el segundo miembro hay un número $c$, se escribe $c = \log_a a^{c}$. Por tanto, para $a > 1$ la inecuación $\log_a f(x) > c$ equivale a $f(x) > a^{c}$.
:::

:::formula{#dominio-naturale titolo="Condiciones para el dominio natural"}
$$
\begin{array}{ll}
\dfrac{N(x)}{D(x)} & D(x) \neq 0 \\[12pt]
\sqrt[n]{g(x)}, \ n \text{ par} & g(x) \geq 0 \\[6pt]
\log_a g(x) & g(x) > 0 \\[6pt]
\tan g(x) & g(x) \neq \dfrac{\pi}{2} + k\pi, \ k \in \mathbb{Z} \\[12pt]
\arcsin g(x), \ \arccos g(x) & -1 \leq g(x) \leq 1 \\[6pt]
f(x)^{g(x)} & f(x) > 0
\end{array}
$$
Las condiciones correspondientes a las distintas operaciones de una expresión deben cumplirse en el mismo punto, por lo que se reúnen en un sistema. El dominio natural es el conjunto de soluciones del sistema. Las raíces de índice impar, las exponenciales, $\sin$, $\cos$ y $\arctan$ no imponen condiciones al argumento.
:::

:::formula{#simmetrie-e-periodicita titolo="Simetrías y periodicidad"}
$$
\begin{gathered}
f(-x) = f(x) \ \ \text{(par)}, \qquad f(-x) = -f(x) \ \ \text{(impar)}, \\[6pt]
f(x + T) = f(x) \ \ \text{(periódica de período } T\text{)}, \\[8pt]
\sin(\omega x), \ \cos(\omega x) \ \text{tienen período} \ \frac{2\pi}{|\omega|}, \qquad \tan(\omega x) \ \text{tiene período} \ \frac{\pi}{|\omega|}
\end{gathered}
$$
Las funciones pares e impares requieren un dominio simétrico respecto del origen. La gráfica de una función par es simétrica respecto del eje $y$ y la de una función impar respecto del origen. Los períodos de la segunda línea son los períodos mínimos y son válidos para $\omega \neq 0$.
:::

:::formula{#trasformazioni-del-grafico titolo="Transformaciones de la gráfica"}
$$
\begin{array}{ll}
f(x) + k & \text{traslación vertical de } k \\[4pt]
f(x - k) & \text{traslación horizontal de } k \\[4pt]
a\,f(x) & \text{dilatación vertical de factor } a \\[4pt]
f(ax) & \text{compresión horizontal de factor } a \\[4pt]
-f(x), \ \ f(-x) & \text{simetría respecto del eje } x, \text{ respecto del eje } y \\[4pt]
|f(x)| & \text{la parte con } f(x) < 0 \text{ se refleja respecto del eje } x \\[4pt]
f(|x|) & \text{la parte con } x \geq 0 \text{ se conserva y se refleja respecto del eje } y
\end{array}
$$
Las traslaciones son hacia arriba y hacia la derecha para $k > 0$, y hacia abajo y hacia la izquierda para $k < 0$. La dilatación y la compresión corresponden a $a > 1$. Para $0 < a < 1$ se intercambian los dos efectos.
:::

## Fórmulas trigonométricas

Las definiciones de las funciones trigonométricas y las principales identidades se encuentran en el capítulo [Conjuntos, inducción y funciones elementales](/es/analisi-1/insiemi/teoria).

:::formula{#valori-notevoli titolo="Valores notables del seno, el coseno y la tangente"}
$$
\begin{array}{c|cccccc}
x & 0 & \dfrac{\pi}{6} & \dfrac{\pi}{4} & \dfrac{\pi}{3} & \dfrac{\pi}{2} & \pi \\[8pt]
\hline
\sin x & 0 & \dfrac{1}{2} & \dfrac{\sqrt{2}}{2} & \dfrac{\sqrt{3}}{2} & 1 & 0 \\[10pt]
\cos x & 1 & \dfrac{\sqrt{3}}{2} & \dfrac{\sqrt{2}}{2} & \dfrac{1}{2} & 0 & -1 \\[10pt]
\tan x & 0 & \dfrac{\sqrt{3}}{3} & 1 & \sqrt{3} & \text{n. d.} & 0
\end{array}
$$
Los ángulos se miden en radianes y el ángulo de $180^\circ$ corresponde a $\pi$. Los valores en los demás cuadrantes se obtienen con las fórmulas de los ángulos asociados.
:::

:::formula{#identita-pitagorica titolo="Identidad pitagórica y tangente"}
$$
\sin^2 x + \cos^2 x = 1, \qquad
\tan x = \frac{\sin x}{\cos x}, \qquad
1 + \tan^2 x = \frac{1}{\cos^2 x}
$$
La primera se cumple para todo $x \in \mathbb{R}$ y las otras dos para $x \neq \dfrac{\pi}{2} + k\pi$ con $k \in \mathbb{Z}$. El seno y el coseno toman valores en $[-1, 1]$ y tienen período $2\pi$. La tangente tiene período $\pi$.
:::

:::formula{#archi-associati titolo="Ángulos asociados"}
$$
\begin{gathered}
\sin(-x) = -\sin x, \qquad \cos(-x) = \cos x, \qquad \tan(-x) = -\tan x, \\[6pt]
\sin(\pi - x) = \sin x, \qquad \cos(\pi - x) = -\cos x, \\[6pt]
\sin(\pi + x) = -\sin x, \qquad \cos(\pi + x) = -\cos x, \\[6pt]
\sin\left( \frac{\pi}{2} - x \right) = \cos x, \qquad \cos\left( \frac{\pi}{2} - x \right) = \sin x
\end{gathered}
$$
Se cumplen para todo $x \in \mathbb{R}$ y, en el caso de la tangente, en todo punto en que esté definida. El seno y la tangente son funciones impares y el coseno es una función par.
:::

:::formula{#formule-di-addizione titolo="Fórmulas de la suma y la diferencia"}
$$
\begin{gathered}
\sin(x \pm y) = \sin x \cos y \pm \cos x \sin y, \\[6pt]
\cos(x \pm y) = \cos x \cos y \mp \sin x \sin y, \\[6pt]
\tan(x \pm y) = \frac{\tan x \pm \tan y}{1 \mp \tan x \tan y}
\end{gathered}
$$
Las dos primeras se cumplen para todo $x, y \in \mathbb{R}$ y la tercera cuando $\tan x$, $\tan y$ y $\tan(x \pm y)$ están definidas.
:::

:::formula{#duplicazione-e-linearizzazione titolo="Ángulo doble y linealización"}
$$
\begin{gathered}
\sin 2x = 2 \sin x \cos x, \qquad
\cos 2x = \cos^2 x - \sin^2 x = 2\cos^2 x - 1 = 1 - 2\sin^2 x, \\[8pt]
\sin^2 x = \frac{1 - \cos 2x}{2}, \qquad \cos^2 x = \frac{1 + \cos 2x}{2}, \qquad
\tan 2x = \frac{2 \tan x}{1 - \tan^2 x}
\end{gathered}
$$
Se cumplen para todo $x \in \mathbb{R}$ y la última cuando $\tan x$ y $\tan 2x$ están definidas. Las fórmulas de linealización, que expresan $\sin^2 x$ y $\cos^2 x$ en función de $\cos 2x$, reducen el grado y se utilizan en las integrales.
:::

:::formula{#formule-parametriche titolo="Fórmulas paramétricas"}
$$
t = \tan \frac{x}{2}: \qquad
\sin x = \frac{2t}{1 + t^2}, \qquad
\cos x = \frac{1 - t^2}{1 + t^2}, \qquad
\tan x = \frac{2t}{1 - t^2}
$$
Se cumplen para $x \neq \pi + 2k\pi$ con $k \in \mathbb{Z}$. La tercera requiere además $t^2 \neq 1$, es decir, $x \neq \dfrac{\pi}{2} + k\pi$. Transforman una expresión racional en $\sin x$ y $\cos x$ en una expresión racional en $t$.
:::

:::formula{#combinazione-di-seno-e-coseno titolo="Combinación lineal de seno y coseno"}
$$
a \sin x + b \cos x = R \sin(x + \varphi), \qquad
R = \sqrt{a^2 + b^2}, \quad \cos\varphi = \frac{a}{R}, \quad \sin\varphi = \frac{b}{R}
$$
Se cumple para $a, b \in \mathbb{R}$ que no sean ambos nulos. Reduce una ecuación lineal en seno y coseno, como $\sin x + \cos x = 1$, a una ecuación elemental. En este caso, $\sin x + \cos x = \sqrt{2} \sin\left( x + \dfrac{\pi}{4} \right)$.
:::

:::formula{#equazioni-goniometriche titolo="Ecuaciones trigonométricas elementales"}
$$
\begin{gathered}
\sin x = m \iff x = \arcsin m + 2k\pi \ \ \text{o} \ \ x = \pi - \arcsin m + 2k\pi, \\[6pt]
\cos x = m \iff x = \pm \arccos m + 2k\pi, \qquad
\tan x = m \iff x = \arctan m + k\pi
\end{gathered}
$$
Las dos primeras tienen soluciones *solo* para $-1 \leq m \leq 1$ y la tercera para todo $m \in \mathbb{R}$. En todas ellas, $k \in \mathbb{Z}$. Las inecuaciones se resuelven en la circunferencia unidad en un intervalo de amplitud igual al período y se extienden por periodicidad.
:::

:::formula{#funzioni-goniometriche-inverse titolo="Arcoseno, arcocoseno y arcotangente"}
$$
\begin{gathered}
\arcsin : [-1, 1] \to \left[ -\frac{\pi}{2}, \frac{\pi}{2} \right], \qquad
\arccos : [-1, 1] \to [0, \pi], \qquad
\arctan : \mathbb{R} \to \left( -\frac{\pi}{2}, \frac{\pi}{2} \right), \\[8pt]
\arcsin x + \arccos x = \frac{\pi}{2}, \qquad
\arctan x + \arctan \frac{1}{x} = \pm \frac{\pi}{2}
\end{gathered}
$$
La primera identidad se cumple para $x \in [-1, 1]$. En la segunda, el signo es $+$ para $x > 0$ y $-$ para $x < 0$. Además, $\sin(\arcsin x) = x$ para todo $x \in [-1, 1]$, mientras que $\arcsin(\sin x) = x$ se cumple *solo* para $x \in \left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$.
:::

:::formula{#funzioni-iperboliche titolo="Funciones hiperbólicas"}
$$
\sinh x = \frac{e^{x} - e^{-x}}{2}, \qquad
\cosh x = \frac{e^{x} + e^{-x}}{2}, \qquad
\cosh^2 x - \sinh^2 x = 1
$$
Están definidas en $\mathbb{R}$. La función $\sinh x$ es impar y su imagen es $\mathbb{R}$. La función $\cosh x$ es par y su imagen es $[1, +\infty)$. La inversa del seno hiperbólico es $\ln\left( x + \sqrt{x^2 + 1} \right)$.
:::

## Números complejos

El capítulo [Números complejos](/es/analisi-1/numeri-complessi/teoria) contiene las demostraciones y los ejemplos.

:::formula{#operazioni-in-forma-algebrica titolo="Operaciones en forma algebraica"}
$$
\begin{gathered}
z = a + ib, \qquad i^2 = -1, \qquad \operatorname{Re}(z) = a, \qquad \operatorname{Im}(z) = b, \\[6pt]
(a + ib)(c + id) = (ac - bd) + i(ad + bc), \\[6pt]
\frac{a + ib}{c + id} = \frac{(a + ib)(c - id)}{c^2 + d^2} = \frac{ac + bd}{c^2 + d^2} + i\,\frac{bc - ad}{c^2 + d^2}
\end{gathered}
$$
Se cumplen para $a, b, c, d \in \mathbb{R}$ y, en el caso del cociente, para $c + id \neq 0$. Las potencias de $i$ se repiten con período $4$, dado que $i^2 = -1$, $i^3 = -i$, $i^4 = 1$. Por tanto, $i^n = i^r$, donde $r$ es el resto de dividir $n$ entre $4$.
:::

:::formula{#coniugato-e-modulo titolo="Conjugado y módulo"}
$$
\begin{gathered}
\bar{z} = a - ib, \qquad |z| = \sqrt{a^2 + b^2}, \qquad z\,\bar{z} = |z|^2, \qquad \frac{1}{z} = \frac{\bar{z}}{|z|^2}, \\[6pt]
z + \bar{z} = 2\operatorname{Re}(z), \qquad z - \bar{z} = 2i\operatorname{Im}(z), \qquad
\overline{z + w} = \bar{z} + \bar{w}, \qquad \overline{zw} = \bar{z}\,\bar{w}, \\[6pt]
|zw| = |z|\,|w|, \qquad \left| \frac{z}{w} \right| = \frac{|z|}{|w|}, \qquad |z + w| \leq |z| + |w|
\end{gathered}
$$
Se cumplen para dos números complejos cualesquiera $z = a + ib$ y $w$, con $z \neq 0$ en la fórmula del inverso y $w \neq 0$ en el cociente. El número $z$ es real *si y solo si* $z = \bar{z}$.
:::

:::formula{#forma-trigonometrica titolo="Forma trigonométrica y argumento principal"}
$$
z = \rho\,(\cos\theta + i \sin\theta), \qquad \rho = |z|, \qquad \cos\theta = \frac{a}{\rho}, \quad \sin\theta = \frac{b}{\rho}
$$
$$
\theta =
\begin{cases}
\arctan \dfrac{b}{a} & \text{si } a > 0 \\[10pt]
\arctan \dfrac{b}{a} + \pi & \text{si } a < 0, \ b \geq 0 \\[10pt]
\arctan \dfrac{b}{a} - \pi & \text{si } a < 0, \ b < 0 \\[10pt]
\dfrac{\pi}{2} & \text{si } a = 0, \ b > 0 \\[10pt]
-\dfrac{\pi}{2} & \text{si } a = 0, \ b < 0
\end{cases}
$$
Se cumple para $z = a + ib \neq 0$. La fórmula da el argumento principal $\theta \in (-\pi, \pi]$ y cualquier otro argumento difiere de $\theta$ en un múltiplo entero de $2\pi$.
:::

:::formula{#formula-di-eulero titolo="Fórmula de Euler y forma exponencial"}
$$
\begin{gathered}
e^{i\theta} = \cos\theta + i \sin\theta, \qquad z = \rho\, e^{i\theta}, \qquad \bar{z} = \rho\, e^{-i\theta}, \\[6pt]
\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}, \qquad \sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}
\end{gathered}
$$
Se cumplen para $\theta \in \mathbb{R}$ y $\rho = |z| > 0$. Las exponenciales $e^{i\theta}$ y $e^{i\varphi}$ coinciden *si y solo si* $\theta - \varphi$ es un múltiplo entero de $2\pi$. Dos valores de uso frecuente son $e^{i\pi} = -1$ y $e^{i\frac{\pi}{2}} = i$.
:::

:::formula{#prodotto-e-de-moivre titolo="Producto, cociente y fórmula de De Moivre"}
$$
\begin{gathered}
z\,w = \rho\sigma\, e^{i(\theta + \varphi)}, \qquad \frac{z}{w} = \frac{\rho}{\sigma}\, e^{i(\theta - \varphi)}, \\[6pt]
z^n = \rho^n e^{in\theta} = \rho^n \bigl( \cos(n\theta) + i \sin(n\theta) \bigr)
\end{gathered}
$$
Se cumplen para $z = \rho e^{i\theta}$ y $w = \sigma e^{i\varphi}$ con $\rho, \sigma > 0$ y para todo entero $n \geq 1$. En el producto se multiplican los módulos y se suman los argumentos.
:::

:::formula{#radici-n-esime titolo="Raíces n-ésimas"}
$$
z^n = w \iff z = z_k = \sqrt[n]{\sigma}\; e^{\,i\frac{\varphi + 2k\pi}{n}}, \qquad k = 0, 1, \dots, n - 1
$$
Se cumple para $w = \sigma e^{i\varphi} \neq 0$ y $n \geq 1$ entero. Las soluciones son *exactamente* $n$, tienen módulo $\sqrt[n]{\sigma}$ y son los vértices de un polígono regular de $n$ lados con centro en el origen. Las raíces $n$-ésimas de la unidad son $e^{\,i\frac{2k\pi}{n}}$. Para $n = 4$ son $1$, $i$, $-1$, $-i$.
:::

:::formula{#equazioni-di-secondo-grado titolo="Ecuaciones de segundo grado en el cuerpo de los números complejos"}
$$
a z^2 + b z + c = 0, \qquad \Delta = b^2 - 4ac < 0, \qquad z = \frac{-b \pm i\sqrt{-\Delta}}{2a}
$$
Se cumple para $a, b, c \in \mathbb{R}$ con $a \neq 0$ y las dos soluciones son complejas conjugadas. Con coeficientes complejos, las soluciones son $z = \dfrac{-b \pm \delta}{2a}$, donde $\delta$ es cualquiera de las dos raíces cuadradas complejas de $\Delta$.
:::

:::formula{#equazioni-con-coniugato-e-modulo titolo="Ecuaciones con conjugado y módulo"}
$$
z = x + iy, \qquad \bar{z} = x - iy, \qquad |z| = \sqrt{x^2 + y^2}, \qquad
A = B \iff
\begin{cases}
\operatorname{Re}(A) = \operatorname{Re}(B) \\[2pt]
\operatorname{Im}(A) = \operatorname{Im}(B)
\end{cases}
$$
Se utiliza en las ecuaciones en las que aparecen $\bar{z}$, $|z|$, $\operatorname{Re}(z)$ o $\operatorname{Im}(z)$. Si se toma $z = x + iy$ con $x, y \in \mathbb{R}$, la igualdad de los dos miembros $A$ y $B$ equivale al sistema de dos ecuaciones reales con incógnitas $x$ y $y$.
:::

:::formula{#luoghi-geometrici titolo="Lugares geométricos en el plano de Gauss"}
$$
\begin{gathered}
|z - z_0| = r \ \ \text{circunferencia de centro } z_0 \text{ y radio } r, \\[6pt]
|z - z_0| \leq r \ \ \text{disco de centro } z_0 \text{ y radio } r, \\[6pt]
|z - z_1| = |z - z_2| \ \ \text{mediatriz del segmento de extremos } z_1, z_2, \\[6pt]
\operatorname{Re}(z) = k \ \ \text{recta } x = k, \qquad \operatorname{Im}(z) = k \ \ \text{recta } y = k
\end{gathered}
$$
Se cumplen para $r > 0$, $z_1 \neq z_2$ y $k \in \mathbb{R}$. El número $|z - w|$ es la distancia entre los puntos $z$ y $w$.
:::

:::formula{#fattorizzazione-dei-polinomi titolo="Teorema fundamental del álgebra y factorización real"}
$$
\begin{gathered}
p(z) = a_n (z - z_1)(z - z_2) \cdots (z - z_n), \\[6pt]
(z - z_0)(z - \bar{z}_0) = z^2 - 2\alpha z + \alpha^2 + \beta^2 \quad (z_0 = \alpha + i\beta)
\end{gathered}
$$
Todo polinomio de grado $n \geq 1$ con coeficientes complejos tiene $n$ raíces $z_1, \dots, z_n$, contadas con su multiplicidad. Si los coeficientes son reales, las raíces no reales aparecen en pares conjugados con la misma multiplicidad y el producto de los dos factores conjugados es un trinomio real con discriminante $-4\beta^2 < 0$.
:::

## Límites, formas indeterminadas y continuidad

Las definiciones y los teoremas se encuentran en el capítulo [Límites y continuidad](/es/analisi-1/limiti/teoria).

:::formula{#operazioni-con-gli-infiniti titolo="Operaciones con límites infinitos"}
$$
\begin{gathered}
L + (\pm\infty) = \pm\infty, \qquad (+\infty) + (+\infty) = +\infty, \qquad (-\infty) + (-\infty) = -\infty, \\[6pt]
L \cdot (\pm\infty) = \pm\infty \ \ (L > 0), \qquad L \cdot (\pm\infty) = \mp\infty \ \ (L < 0), \qquad (+\infty) \cdot (\pm\infty) = \pm\infty, \\[6pt]
\frac{L}{\pm\infty} = 0, \qquad \frac{L}{0^{+}} = +\infty \ \ (L > 0), \qquad \frac{L}{0^{-}} = -\infty \ \ (L > 0)
\end{gathered}
$$
Aquí $L \in \mathbb{R}$ es el límite de uno de los dos términos, y $0^{+}$, $0^{-}$ indican que una función tiende a $0$ manteniéndose positiva o negativa. Para $L < 0$ se intercambian los signos de las dos últimas expresiones. Si $f \to L$ y $g \to M$ con $L, M \in \mathbb{R}$, los límites de la suma, el producto y el cociente se calculan efectuando las operaciones con $L$ y $M$, con $M \neq 0$ en el cociente.
:::

:::formula{#forme-indeterminate titolo="Formas indeterminadas"}
$$
+\infty - \infty, \qquad 0 \cdot \infty, \qquad \frac{0}{0}, \qquad \frac{\infty}{\infty}, \qquad 1^{\infty}, \qquad 0^{0}, \qquad \infty^{0}
$$
En estos casos, el límite depende de las funciones y no solo de los límites de las partes. Las tres últimas se reducen a $0 \cdot \infty$ mediante la identidad $f(x)^{g(x)} = e^{\,g(x) \ln f(x)}$, válida para $f(x) > 0$. El cociente $\dfrac{L}{0}$ con $L \neq 0$ da un límite infinito cuyo signo viene determinado por el signo de $L$ y el del denominador.
:::

:::formula{#limiti-delle-funzioni-elementari titolo="Límites de las funciones elementales"}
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
Cuando $x \to -\infty$ se tiene $a^x \to 0$ si $a > 1$ y $a^x \to +\infty$ si $0 < a < 1$. Toda función elemental es continua en su dominio, por lo que, en un punto del dominio, el límite es el valor de la función.
:::

:::formula{#rapporti-di-polinomi titolo="Polinomios y cocientes de polinomios en el infinito"}
$$
\lim_{x \to \pm\infty} \frac{a_n x^n + \cdots + a_0}{b_m x^m + \cdots + b_0}
= \lim_{x \to \pm\infty} \frac{a_n x^n}{b_m x^m}
=
\begin{cases}
\dfrac{a_n}{b_m} & \text{si } n = m \\[10pt]
0 & \text{si } n < m \\[4pt]
\pm\infty & \text{si } n > m
\end{cases}
$$
Se cumple para $a_n \neq 0$ y $b_m \neq 0$, ya que cuando $x \to \pm\infty$ un polinomio es asintóticamente equivalente a su término de mayor grado. Para $n > m$, el signo del infinito es el signo de $\dfrac{a_n}{b_m}\, x^{\,n-m}$.
:::

:::formula{#scomposizioni-e-ruffini titolo="Factorizaciones y teorema de Ruffini"}
$$
\begin{gathered}
a^2 - b^2 = (a - b)(a + b), \qquad
a^3 \mp b^3 = (a \mp b)(a^2 \pm ab + b^2), \\[6pt]
a^n - b^n = (a - b)\left( a^{n-1} + a^{n-2} b + \cdots + a b^{n-2} + b^{n-1} \right), \\[6pt]
a x^2 + b x + c = a\,(x - x_1)(x - x_2)
\end{gathered}
$$
La última se cumple para $a \neq 0$ y $\Delta = b^2 - 4ac \geq 0$, donde $x_1$ y $x_2$ son las raíces del trinomio, que coinciden si $\Delta = 0$. Por el **teorema de Ruffini**, si $P(x_0) = 0$, el polinomio $P(x)$ es divisible por $x - x_0$. En los límites de la forma $\dfrac{0}{0}$ de cocientes de polinomios cuando $x \to x_0$, se extrae y se simplifica el factor $x - x_0$.
:::

:::formula{#razionalizzazione titolo="Racionalización"}
$$
\begin{gathered}
\sqrt{A} - \sqrt{B} = \frac{A - B}{\sqrt{A} + \sqrt{B}}, \qquad
\sqrt[3]{A} - \sqrt[3]{B} = \frac{A - B}{\sqrt[3]{A^2} + \sqrt[3]{A B} + \sqrt[3]{B^2}}, \\[8pt]
\lim_{x \to +\infty} \left( \sqrt{x^2 + bx + c} - x \right) = \frac{b}{2}
\end{gathered}
$$
La primera se cumple para $A, B \geq 0$ que no sean ambos nulos y la segunda para $A, B$ reales que no sean ambos nulos. La tercera se cumple para todo $b, c \in \mathbb{R}$. Se utilizan para las formas $+\infty - \infty$ y $\dfrac{0}{0}$ con raíces. Cuando $x \to -\infty$ se tiene $\sqrt{x^2} = |x| = -x$, por lo que $\sqrt{x^2 + bx + c} \sim -x$.
:::

:::formula{#cambio-di-variabile-nei-limiti titolo="Cambio de variable en los límites"}
$$
\lim_{x \to x_0} f(g(x)) = \lim_{y \to y_0} f(y) = L
$$
Se cumple si $g(x) \to y_0$ cuando $x \to x_0$, $f(y) \to L$ cuando $y \to y_0$ y $g(x) \neq y_0$ en un entorno de $x_0$, salvo a lo sumo en $x_0$. La última condición se puede omitir si $f$ es continua en $y_0$. Por ejemplo, $\displaystyle\lim_{x \to 0} \frac{\sin 3x}{3x} = \lim_{y \to 0} \frac{\sin y}{y} = 1$ con $y = 3x$.
:::

:::formula{#teorema-del-confronto titolo="Teorema del encaje"}
$$
\begin{gathered}
g(x) \leq f(x) \leq h(x), \quad g(x) \to L, \quad h(x) \to L \implies f(x) \to L, \\[6pt]
|f(x)| \leq C, \quad g(x) \to 0 \implies f(x)\, g(x) \to 0
\end{gathered}
$$
Las desigualdades deben cumplirse en un entorno de $x_0$, salvo a lo sumo en $x_0$, con $L \in \mathbb{R}$ y $C$ constante. Si el límite es infinito, basta una desigualdad, ya que de $f(x) \geq g(x)$ y $g(x) \to +\infty$ se deduce $f(x) \to +\infty$. De la segunda línea se deduce, por ejemplo, $\dfrac{\sin x}{x} \to 0$ cuando $x \to +\infty$.
:::

:::formula{#continuita-e-discontinuita titolo="Continuidad y puntos de discontinuidad"}
$$
f \ \text{continua en } x_0 \iff \lim_{x \to x_0} f(x) = f(x_0)
$$
Se cumple cuando $x_0$ pertenece al dominio y es un punto de acumulación de este. La discontinuidad en un punto $x_0$ se denomina

- evitable si el límite existe, es finito y es distinto de $f(x_0)$, o bien si $f(x_0)$ no está definido,
- de salto (o de primera especie) si los límites laterales existen, son finitos y son distintos,
- de segunda especie si *al menos uno* de los límites laterales es infinito o no existe.
:::

:::formula{#teoremi-sulle-funzioni-continue titolo="Teoremas de Bolzano, de Weierstrass y del valor intermedio"}
$$
\begin{gathered}
f(a)\, f(b) < 0 \implies \text{existe } c \in (a, b) \text{ tal que } f(c) = 0, \\[6pt]
\text{existen } x_m, x_M \in [a, b] \text{ tal que } f(x_m) \leq f(x) \leq f(x_M) \ \text{para todo } x \in [a, b], \\[6pt]
f\bigl( [a, b] \bigr) = [m, M]
\end{gathered}
$$
Los tres enunciados requieren que $f$ sea continua en el intervalo cerrado y acotado $[a, b]$. En la tercera línea, $m$ y $M$ son el mínimo y el máximo de $f$ en $[a, b]$. El teorema de Bolzano permite localizar las soluciones de $f(x) = 0$ y el teorema de Weierstrass garantiza la existencia del máximo y del mínimo.
:::

:::formula{#asintoti titolo="Asíntotas verticales, horizontales y oblicuas"}
$$
\begin{gathered}
x = x_0 \ \text{vertical:} \quad \lim_{x \to x_0^{+}} f(x) = \pm\infty \ \ \text{o} \ \ \lim_{x \to x_0^{-}} f(x) = \pm\infty, \\[8pt]
y = L \ \text{horizontal:} \quad \lim_{x \to +\infty} f(x) = L \in \mathbb{R}, \\[8pt]
y = mx + q \ \text{oblicua:} \quad
\begin{cases}
\displaystyle m = \lim_{x \to +\infty} \frac{f(x)}{x} \in \mathbb{R}, \ m \neq 0 \\[10pt]
\displaystyle q = \lim_{x \to +\infty} \bigl( f(x) - mx \bigr) \in \mathbb{R}
\end{cases}
\end{gathered}
$$
Cuando $x \to -\infty$, las definiciones son análogas y las asíntotas pueden ser distintas a ambos lados. La asíntota oblicua existe *si y solo si* ambos límites existen y son finitos, con $m \neq 0$. A un mismo lado, una función tiene a lo sumo una asíntota horizontal u oblicua.
:::

## Límites notables y jerarquía de los infinitos

Los límites notables se demuestran en el capítulo [Límites y continuidad](/es/analisi-1/limiti/teoria).

:::formula{#limiti-notevoli-goniometrici titolo="Límites trigonométricos notables"}
$$
\begin{gathered}
\lim_{x \to 0} \frac{\sin x}{x} = 1, \qquad
\lim_{x \to 0} \frac{1 - \cos x}{x^2} = \frac{1}{2}, \qquad
\lim_{x \to 0} \frac{\tan x}{x} = 1, \\[8pt]
\lim_{x \to 0} \frac{\arcsin x}{x} = 1, \qquad
\lim_{x \to 0} \frac{\arctan x}{x} = 1
\end{gathered}
$$
Se cumplen con $x$ medido en radianes. En lugar de $x$ se puede escribir una función $f(x)$ tal que $f(x) \to 0$ cuando $x \to x_0$ y $f(x) \neq 0$ cerca de $x_0$, por ejemplo, $\displaystyle\lim_{x \to x_0} \frac{\sin f(x)}{f(x)} = 1$. Se utilizan para las formas $\dfrac{0}{0}$ con funciones trigonométricas.
:::

:::formula{#limiti-notevoli-con-e titolo="Límites notables con el número e"}
$$
\lim_{x \to \pm\infty} \left( 1 + \frac{1}{x} \right)^{x} = e, \qquad
\lim_{x \to \pm\infty} \left( 1 + \frac{a}{x} \right)^{x} = e^{a}, \qquad
\lim_{x \to 0} (1 + x)^{\frac{1}{x}} = e
$$
La segunda se cumple para todo $a \in \mathbb{R}$. El número $e = 2{,}71828\ldots$ es la base de los logaritmos naturales. Se utilizan para las formas $1^{\infty}$.
:::

:::formula{#limiti-notevoli-esponenziali titolo="Límites exponenciales y logarítmicos notables"}
$$
\begin{gathered}
\lim_{x \to 0} \frac{\ln(1 + x)}{x} = 1, \qquad
\lim_{x \to 0} \frac{e^{x} - 1}{x} = 1, \qquad
\lim_{x \to 0} \frac{(1 + x)^{\alpha} - 1}{x} = \alpha, \\[8pt]
\lim_{x \to 0} \frac{a^{x} - 1}{x} = \ln a, \qquad
\lim_{x \to 0} \frac{\log_a (1 + x)}{x} = \frac{1}{\ln a}
\end{gathered}
$$
Se cumplen para $\alpha \in \mathbb{R}$ y $a > 0$, con $a \neq 1$ en la última. Como en los límites trigonométricos, en lugar de $x$ se puede escribir una función que tiende a $0$ y no se anula cerca del punto.
:::

:::formula{#forma-uno-alla-infinito titolo="Forma uno elevado a infinito"}
$$
\lim_{x \to x_0} f(x)^{g(x)} = e^{\,L}, \qquad L = \lim_{x \to x_0} g(x)\,\bigl( f(x) - 1 \bigr)
$$
Se cumple si $f(x) > 0$, $f(x) \to 1$, $g(x) \to \pm\infty$ y el límite $L$ existe y es finito. Si $L = +\infty$, el límite vale $+\infty$ y, si $L = -\infty$, vale $0$. La fórmula se deduce de $f(x)^{g(x)} = e^{\,g(x) \ln f(x)}$ y de $\ln f(x) \sim f(x) - 1$.
:::

:::formula{#funzioni-asintotiche titolo="Funciones asintóticamente equivalentes cuando x tiende a 0"}
$$
\begin{gathered}
\sin x \sim x, \qquad \tan x \sim x, \qquad \arcsin x \sim x, \qquad \arctan x \sim x, \qquad 1 - \cos x \sim \frac{x^2}{2}, \\[8pt]
e^{x} - 1 \sim x, \qquad a^{x} - 1 \sim x \ln a, \qquad \ln(1 + x) \sim x, \qquad (1 + x)^{\alpha} - 1 \sim \alpha x
\end{gathered}
$$
Se cumplen cuando $x \to 0$, con $a > 0$, $a \neq 1$ y $\alpha \neq 0$, y en lugar de $x$ se puede escribir una función infinitésima. En un producto o en un cociente, un factor se puede sustituir por una función asintóticamente equivalente sin cambiar el límite. La notación $f \sim g$ significa $\dfrac{f(x)}{g(x)} \to 1$ y la notación $f = o(g)$ significa $\dfrac{f(x)}{g(x)} \to 0$.
:::

:::attenzione
Las funciones asintóticamente equivalentes se sustituyen en productos y cocientes. La sustitución en sumas y diferencias puede dar un resultado incorrecto. Cuando $x \to 0$ se tiene $\sin x \sim x$ y $\displaystyle\lim_{x \to 0} \frac{\sin x - x}{x^3} = -\frac{1}{6}$, mientras que si se escribiera $x$ en lugar de $\sin x$ se obtendría $0$. En estos casos se utilizan los desarrollos de Taylor.
:::

:::formula{#gerarchia-degli-infiniti titolo="Jerarquía de los infinitos"}
$$
\lim_{x \to +\infty} \frac{(\ln x)^{\beta}}{x^{\alpha}} = 0, \qquad
\lim_{x \to +\infty} \frac{x^{\alpha}}{a^{x}} = 0, \qquad
\lim_{x \to 0^{+}} x^{\alpha}\, |\ln x|^{\beta} = 0
$$
Se cumplen para $\alpha > 0$, $\beta > 0$ y $a > 1$. Cuando $x \to +\infty$, el logaritmo crece más despacio que *cualquier* potencia y toda potencia crece más despacio que cualquier exponencial de base mayor que $1$. En las formas $\dfrac{\infty}{\infty}$ se extrae como factor común, en el numerador y en el denominador, el término que crece más deprisa.
:::

:::formula{#gerarchia-per-le-successioni titolo="Jerarquía de los infinitos para sucesiones"}
$$
\lim_{n \to +\infty} \frac{(\ln n)^{\beta}}{n^{\alpha}} = 0, \qquad
\lim_{n \to +\infty} \frac{n^{\alpha}}{a^{n}} = 0, \qquad
\lim_{n \to +\infty} \frac{a^{n}}{n!} = 0, \qquad
\lim_{n \to +\infty} \frac{n!}{n^{n}} = 0
$$
Se cumplen para $\alpha > 0$, $\beta > 0$ y $a > 1$. Por orden de crecimiento, los infinitos son $(\ln n)^{\beta}$, $n^{\alpha}$, $a^n$, $n!$, $n^n$.
:::

:::formula{#limiti-notevoli-di-successioni titolo="Límites notables de sucesiones"}
$$
\begin{gathered}
\lim_{n \to +\infty} \sqrt[n]{n} = 1, \qquad
\lim_{n \to +\infty} \sqrt[n]{a} = 1, \qquad
\lim_{n \to +\infty} \left( 1 + \frac{a}{n} \right)^{n} = e^{a}, \\[8pt]
\lim_{n \to +\infty} q^{n} =
\begin{cases}
0 & \text{si } |q| < 1 \\[2pt]
1 & \text{si } q = 1 \\[2pt]
+\infty & \text{si } q > 1
\end{cases}
\end{gathered}
$$
La segunda se cumple para $a > 0$ y la tercera para todo $a \in \mathbb{R}$. Para $q \leq -1$, la sucesión $q^n$ no tiene límite. El primer límite se deduce de $\sqrt[n]{n} = e^{\frac{\ln n}{n}}$ y de la jerarquía de los infinitos.
:::

## Derivadas

Las reglas de derivación se demuestran en el capítulo [Cálculo diferencial y fórmula de Taylor](/es/analisi-1/derivate/teoria).

:::formula{#derivata-e-retta-tangente titolo="Derivada, derivadas laterales y recta tangente"}
$$
\begin{gathered}
f'(x_0) = \lim_{h \to 0} \frac{f(x_0 + h) - f(x_0)}{h}, \qquad
f'_{\pm}(x_0) = \lim_{h \to 0^{\pm}} \frac{f(x_0 + h) - f(x_0)}{h}, \\[8pt]
y = f(x_0) + f'(x_0)\,(x - x_0)
\end{gathered}
$$
La función $f$ es derivable en el punto $x_0$, interior al dominio, si el primer límite existe y es *finito*. Esto ocurre *si y solo si* las derivadas laterales existen, son finitas y coinciden. La tercera fórmula es la ecuación de la recta tangente a la gráfica en el punto $(x_0, f(x_0))$. Una función derivable en $x_0$ es continua en $x_0$.
:::

:::formula{#regole-di-derivazione titolo="Reglas de derivación"}
$$
\begin{gathered}
(f + g)' = f' + g', \qquad (c\,f)' = c\,f', \qquad (f\,g)' = f'\,g + f\,g', \\[8pt]
\left( \frac{f}{g} \right)' = \frac{f'\,g - f\,g'}{g^2}, \qquad \left( \frac{1}{g} \right)' = -\frac{g'}{g^2}
\end{gathered}
$$
Se cumplen en los puntos en los que $f$ y $g$ son derivables, con $c \in \mathbb{R}$ y, en las dos últimas, con $g \neq 0$.
:::

:::formula{#derivata-composta-e-inversa titolo="Derivada de la función compuesta y de la inversa"}
$$
(f \circ g)'(x) = f'(g(x))\, g'(x), \qquad (f^{-1})'(y_0) = \frac{1}{f'(x_0)} \quad (y_0 = f(x_0))
$$
La primera se cumple si $g$ es derivable en $x$ y $f$ es derivable en $g(x)$. Si hay varias composiciones, se aplica en cadena, de fuera hacia dentro. La segunda se cumple si $f$ es invertible y derivable en $x_0$ con $f'(x_0) \neq 0$ y si $f^{-1}$ es continua en $y_0$.
:::

:::formula{#derivate-elementari titolo="Derivadas de las funciones elementales"}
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
Cada fórmula se cumple en los puntos interiores del dominio de la función, con $a > 0$ y, en el caso de $\arcsin$ y $\arccos$, con $-1 < x < 1$. La fórmula de $x^{\alpha}$ se cumple para $x > 0$ y todo $\alpha \in \mathbb{R}$, en todo $\mathbb{R}$ para $\alpha$ entero positivo y para $x \neq 0$ con $\alpha$ entero negativo. La derivada de una constante es $0$.
:::

:::formula{#altre-derivate titolo="Otras derivadas de uso frecuente"}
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
Se cumplen para $x > 0$ en la raíz cuadrada y en $\log_a x$, con $a > 0$ y $a \neq 1$. Se cumplen para $x \neq 0$ en $\dfrac{1}{x}$, $\ln|x|$, $|x|$ y $\sqrt[3]{x}$. En las funciones hiperbólicas se cumplen para todo $x$. En el punto $0$, las funciones $|x|$ y $\sqrt[3]{x}$ no son derivables.
:::

:::formula{#derivate-di-funzioni-composte titolo="Derivadas de funciones compuestas frecuentes"}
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
Se obtienen al aplicar la regla de la cadena a las derivadas elementales y se cumplen cuando $f$ es derivable y la función exterior es derivable en $f(x)$. En particular, la raíz requiere $f(x) > 0$, el logaritmo $f(x) \neq 0$ y la potencia con $\alpha$ real cualquiera $f(x) > 0$.
:::

:::formula{#derivata-di-f-alla-g titolo="Derivada de una potencia de base y exponente variables"}
$$
\left( f(x)^{g(x)} \right)' = f(x)^{g(x)} \left( g'(x) \ln f(x) + g(x)\, \frac{f'(x)}{f(x)} \right)
$$
Se cumple cuando $f(x) > 0$ y $f$, $g$ son derivables. Se obtiene derivando $e^{\,g(x) \ln f(x)}$. Por ejemplo, $\left( x^{x} \right)' = x^{x} (\ln x + 1)$ para $x > 0$.
:::

:::formula{#derivate-n-esime titolo="Derivadas n-ésimas notables"}
$$
\begin{gathered}
\left( e^{ax} \right)^{(n)} = a^{n} e^{ax}, \qquad
(\sin x)^{(n)} = \sin\left( x + \frac{n\pi}{2} \right), \qquad
(\cos x)^{(n)} = \cos\left( x + \frac{n\pi}{2} \right), \\[8pt]
\left( \frac{1}{1 - x} \right)^{(n)} = \frac{n!}{(1 - x)^{n+1}}, \qquad
\bigl( \ln(1 + x) \bigr)^{(n)} = \frac{(-1)^{n-1} (n-1)!}{(1 + x)^{n}}
\end{gathered}
$$
Se cumplen para todo $n \geq 1$ y $a \in \mathbb{R}$, con $x \neq 1$ en la cuarta y $x > -1$ en la quinta. Proporcionan los coeficientes $\dfrac{f^{(n)}(0)}{n!}$ de los polinomios de Maclaurin.
:::

:::formula{#punti-di-non-derivabilita titolo="Puntos angulosos, cúspides y puntos de inflexión con tangente vertical"}
$$
\begin{gathered}
\text{punto anguloso:} \quad f'_{-}(x_0) \neq f'_{+}(x_0), \ \text{al menos una finita}, \\[6pt]
\text{cúspide:} \quad f'_{-}(x_0) = \pm\infty, \ \ f'_{+}(x_0) = \mp\infty, \\[6pt]
\text{inflexión con tangente vertical:} \quad f'_{-}(x_0) = f'_{+}(x_0) = +\infty \ \ \text{o} \ \ -\infty
\end{gathered}
$$
La clasificación se refiere a los puntos en los que $f$ es continua y no derivable, y las derivadas laterales son los límites laterales del cociente incremental. En el punto $0$, la función $|x|$ tiene un punto anguloso, $\sqrt{|x|}$ una cúspide y $\sqrt[3]{x}$ un punto de inflexión con tangente vertical.
:::

## Teoremas del cálculo diferencial

Los teoremas y sus demostraciones se encuentran en el capítulo [Cálculo diferencial y fórmula de Taylor](/es/analisi-1/derivate/teoria).

:::formula{#teorema-di-fermat titolo="Teorema de Fermat"}
$$
x_0 \ \text{punto de máximo o mínimo local} \implies f'(x_0) = 0
$$
Se cumple si $x_0$ es interior al dominio y $f$ es derivable en $x_0$. La condición $f'(x_0) = 0$ es *necesaria* y no suficiente, ya que $x^3$ tiene derivada nula en $0$ y es estrictamente creciente.
:::

:::formula{#teorema-di-rolle titolo="Teorema de Rolle"}
$$
f(a) = f(b) \implies \text{existe } c \in (a, b) \text{ tal que } f'(c) = 0
$$
Se cumple para $f$ continua en $[a, b]$ y derivable en $(a, b)$.
:::

:::formula{#teorema-di-lagrange titolo="Teorema de Lagrange"}
$$
\begin{gathered}
\text{existe } c \in (a, b) \text{ tal que } f'(c) = \frac{f(b) - f(a)}{b - a}, \\[8pt]
|f'(x)| \leq K \ \text{en } (a, b) \implies |f(b) - f(a)| \leq K\,(b - a)
\end{gathered}
$$
Se cumple para $f$ continua en $[a, b]$ y derivable en $(a, b)$. La estimación de la segunda línea se deduce de la primera y se utiliza para demostrar desigualdades.
:::

:::formula{#teorema-di-cauchy titolo="Teorema de Cauchy"}
$$
\text{existe } c \in (a, b) \text{ tal que } \frac{f'(c)}{g'(c)} = \frac{f(b) - f(a)}{g(b) - g(a)}
$$
Se cumple para $f$ y $g$ continuas en $[a, b]$ y derivables en $(a, b)$, con $g'(x) \neq 0$ para todo $x \in (a, b)$. Para $g(x) = x$ se obtiene el teorema de Lagrange.
:::

:::formula{#monotonia-e-segno-della-derivata titolo="Monotonía y signo de la derivada"}
$$
\begin{gathered}
f' \geq 0 \ \text{en } I \iff f \ \text{creciente en } I, \\[6pt]
f' \leq 0 \ \text{en } I \iff f \ \text{decreciente en } I, \\[6pt]
f' > 0 \ \text{en } I \implies f \ \text{estrictamente creciente en } I, \\[6pt]
f' = 0 \ \text{en } I \implies f \ \text{constante en } I
\end{gathered}
$$
Se cumplen para $f$ derivable en un *intervalo* $I$. En una unión de intervalos se aplican a cada intervalo por separado. Por ejemplo, la función $\dfrac{1}{x}$ tiene derivada negativa en $\mathbb{R} \setminus \{0\}$, pero satisface $f(-1) < f(1)$, por lo que no es decreciente en $\mathbb{R} \setminus \{0\}$.
:::

:::formula{#limite-della-derivata titolo="Límite de la derivada"}
$$
\lim_{x \to x_0} f'(x) = L \in \mathbb{R} \implies f \ \text{derivable en } x_0 \ \text{y} \ f'(x_0) = L
$$
Se cumple para $f$ continua en $x_0$ y derivable en un entorno de $x_0$, salvo a lo sumo en $x_0$. Con los límites laterales de $f'$ se obtienen las derivadas laterales. Se utiliza en los puntos de unión de las funciones definidas a trozos. Si el límite de $f'$ no existe, el criterio no da información y se calcula el límite del cociente incremental.
:::

:::formula{#teorema-di-de-l-hopital titolo="Regla de L'Hôpital"}
$$
\lim_{x \to x_0} \frac{f(x)}{g(x)} = \lim_{x \to x_0} \frac{f'(x)}{g'(x)}
$$
Se cumple si se satisfacen las condiciones
$$
\begin{cases}
f, g \ \text{derivables en } U \setminus \{x_0\}, \ \ g'(x) \neq 0 \ \text{en } U \setminus \{x_0\} \\[4pt]
f, g \to 0 \ \ \text{o} \ \ |f|, |g| \to +\infty \\[4pt]
\text{el límite de } \dfrac{f'}{g'} \ \text{existe, finito o infinito}
\end{cases}
$$
donde $U$ es un entorno de $x_0 \in \mathbb{R} \cup \{\pm\infty\}$. Lo mismo se cumple para los límites laterales. Las formas $0 \cdot \infty$ y $\infty - \infty$ se reducen a un cociente y las formas $1^{\infty}$, $0^{0}$, $\infty^{0}$ se reducen a un cociente mediante $f^{g} = e^{\,g \ln f}$.
:::

## Desarrollos de Taylor y Maclaurin

Las fórmulas de Taylor y los desarrollos de las funciones elementales se obtienen en el capítulo [Cálculo diferencial y fórmula de Taylor](/es/analisi-1/derivate/teoria).

:::formula{#formula-di-taylor-peano titolo="Fórmula de Taylor con resto de Peano"}
$$
f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}\,(x - x_0)^k + o\bigl( (x - x_0)^n \bigr) \qquad (x \to x_0)
$$
Se cumple si $f$ es derivable $n$ veces en $x_0$. Para $x_0 = 0$ se habla de la fórmula de Maclaurin. El resto es despreciable frente a la última potencia escrita y esta forma se utiliza en el cálculo de límites.
:::

:::formula{#resto-di-lagrange titolo="Resto de Lagrange y estimación del error"}
$$
\begin{gathered}
f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}\,(x - x_0)^k + \frac{f^{(n+1)}(c)}{(n+1)!}\,(x - x_0)^{n+1}, \\[8pt]
\bigl| f(x) - T_n(x) \bigr| \leq \frac{K}{(n+1)!}\,|x - x_0|^{n+1}
\end{gathered}
$$
Se cumple si $f$ es derivable $n + 1$ veces en un intervalo $I$ que contiene a $x_0$ y a $x$, con $c$ comprendido estrictamente entre $x_0$ y $x$. El polinomio $T_n$ es el polinomio de Taylor de orden $n$. La estimación de la segunda línea requiere $|f^{(n+1)}| \leq K$ en $I$.
:::

:::formula{#mclaurin-esponenziale-seno-coseno titolo="Desarrollos de Maclaurin de la exponencial, el seno y el coseno"}
$$
\begin{aligned}
e^{x} &= 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \cdots + \frac{x^n}{n!} + o(x^n), \\[6pt]
\sin x &= x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots + \frac{(-1)^n x^{2n+1}}{(2n+1)!} + o(x^{2n+2}), \\[6pt]
\cos x &= 1 - \frac{x^2}{2} + \frac{x^4}{24} - \cdots + \frac{(-1)^n x^{2n}}{(2n)!} + o(x^{2n+1})
\end{aligned}
$$
Se cumplen cuando $x \to 0$ y para todo $n \in \mathbb{N}$. El seno contiene *solo* potencias impares y el coseno solo potencias pares, por lo que el resto se escribe con un orden superior en una unidad al del último término.
:::

:::formula{#mclaurin-iperboliche titolo="Desarrollos de Maclaurin del seno y el coseno hiperbólicos"}
$$
\begin{aligned}
\sinh x &= x + \frac{x^3}{6} + \frac{x^5}{120} + \cdots + \frac{x^{2n+1}}{(2n+1)!} + o(x^{2n+2}), \\[6pt]
\cosh x &= 1 + \frac{x^2}{2} + \frac{x^4}{24} + \cdots + \frac{x^{2n}}{(2n)!} + o(x^{2n+1})
\end{aligned}
$$
Se cumplen cuando $x \to 0$ y para todo $n \in \mathbb{N}$, con los mismos coeficientes que el seno y el coseno y con todos los signos positivos.
:::

:::formula{#mclaurin-logaritmo-e-geometrica titolo="Desarrollos de Maclaurin del logaritmo y de la serie geométrica"}
$$
\begin{aligned}
\ln(1 + x) &= x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots + \frac{(-1)^{n+1} x^n}{n} + o(x^n), \\[6pt]
\frac{1}{1 - x} &= 1 + x + x^2 + \cdots + x^n + o(x^n), \\[6pt]
\frac{1}{1 + x} &= 1 - x + x^2 - \cdots + (-1)^n x^n + o(x^n)
\end{aligned}
$$
Se cumplen cuando $x \to 0$ y para $n \geq 1$. Con $-x$ en lugar de $x$ se obtiene $\ln(1 - x) = -x - \dfrac{x^2}{2} - \cdots - \dfrac{x^n}{n} + o(x^n)$.
:::

:::formula{#mclaurin-potenza-binomiale titolo="Desarrollo de Maclaurin de la potencia de un binomio"}
$$
\begin{gathered}
(1 + x)^{\alpha} = 1 + \alpha x + \frac{\alpha(\alpha - 1)}{2}\, x^2 + \cdots + \binom{\alpha}{n} x^n + o(x^n), \\[8pt]
\binom{\alpha}{n} = \frac{\alpha(\alpha - 1) \cdots (\alpha - n + 1)}{n!}, \\[8pt]
\sqrt{1 + x} = 1 + \frac{x}{2} - \frac{x^2}{8} + o(x^2), \qquad
\frac{1}{\sqrt{1 + x}} = 1 - \frac{x}{2} + \frac{3x^2}{8} + o(x^2)
\end{gathered}
$$
Se cumplen cuando $x \to 0$ y para todo $\alpha \in \mathbb{R}$. El coeficiente binomial generalizado $\dbinom{\alpha}{n}$ coincide con el ordinario para $\alpha \in \mathbb{N}$.
:::

:::formula{#mclaurin-arcotangente-tangente-arcoseno titolo="Desarrollos de Maclaurin de la arcotangente, la tangente y el arcoseno"}
$$
\begin{aligned}
\arctan x &= x - \frac{x^3}{3} + \frac{x^5}{5} - \cdots + \frac{(-1)^n x^{2n+1}}{2n+1} + o(x^{2n+2}), \\[6pt]
\tan x &= x + \frac{x^3}{3} + \frac{2x^5}{15} + o(x^6), \\[6pt]
\arcsin x &= x + \frac{x^3}{6} + \frac{3x^5}{40} + o(x^6)
\end{aligned}
$$
Se cumplen cuando $x \to 0$. Las tres funciones son impares, por lo que sus desarrollos contienen solo potencias impares.
:::

:::formula{#algebra-degli-o-piccolo titolo="Álgebra de la o pequeña"}
$$
\begin{gathered}
o(x^n) \pm o(x^n) = o(x^n), \qquad c \cdot o(x^n) = o(x^n), \\[6pt]
x^m \cdot o(x^n) = o(x^{m+n}), \qquad o(x^m) \cdot o(x^n) = o(x^{m+n}), \\[6pt]
\frac{o(x^n)}{x^m} = o(x^{n-m}) \ \ (m \leq n), \qquad o(x^m) = o(x^n) \ \ (m > n)
\end{gathered}
$$
Se cumplen cuando $x \to 0$, con $m, n$ enteros positivos y $c \neq 0$, y se leen de izquierda a derecha. La última fórmula reduce el orden de un resto para igualarlo al de los demás términos. Por el mismo motivo, una potencia $x^m$ con $m > n$ es $o(x^n)$.
:::

:::formula{#sviluppi-composti-e-centrati titolo="Desarrollos de funciones compuestas y desarrollos centrados en un punto"}
$$
\begin{gathered}
f(t) = T_n(t) + o(t^n), \quad g(x) \to 0 \implies f(g(x)) = T_n(g(x)) + o\bigl( g(x)^n \bigr), \\[8pt]
\ln x = (x - 1) - \frac{(x - 1)^2}{2} + o\bigl( (x - 1)^2 \bigr) \quad (x \to 1), \\[8pt]
e^{x} = e^{x_0} \sum_{k=0}^{n} \frac{(x - x_0)^k}{k!} + o\bigl( (x - x_0)^n \bigr) \quad (x \to x_0)
\end{gathered}
$$
En la primera línea, $t \to 0$ y $x \to x_0$. Si además $x_0 = 0$ y $g(x) \sim c\,x^{k}$ cuando $x \to 0$, con $c \neq 0$, el resto $o\bigl( g(x)^n \bigr)$ es $o(x^{kn})$. Los desarrollos centrados en $x_0 \neq 0$ se obtienen a partir de los de Maclaurin con la sustitución $t = x - x_0$.
:::

## Estudio de funciones

Los criterios para los máximos, los mínimos, la convexidad y los puntos de inflexión se encuentran en el capítulo [Estudio de funciones](/es/analisi-1/studio-di-funzione/teoria).

:::formula{#criterio-della-derivata-prima titolo="Criterio de la primera derivada"}
$$
\begin{gathered}
f' > 0 \ \text{a la izquierda}, \ \ f' < 0 \ \text{a la derecha de } x_0 \implies x_0 \ \text{es máximo relativo}, \\[6pt]
f' < 0 \ \text{a la izquierda}, \ \ f' > 0 \ \text{a la derecha de } x_0 \implies x_0 \ \text{es mínimo relativo}
\end{gathered}
$$
Se cumple para $f$ continua en $x_0$ y derivable en un entorno de $x_0$, salvo a lo sumo en $x_0$. El criterio no requiere que la función sea derivable en $x_0$, por lo que también se aplica a los puntos angulosos y a las cúspides. Si $f'$ tiene el mismo signo a ambos lados, $x_0$ no es un punto de máximo ni de mínimo.
:::

:::formula{#criterio-della-derivata-seconda titolo="Criterio de la segunda derivada"}
$$
\begin{gathered}
f'(x_0) = 0, \ \ f''(x_0) > 0 \implies x_0 \ \text{punto de mínimo relativo}, \\[6pt]
f'(x_0) = 0, \ \ f''(x_0) < 0 \implies x_0 \ \text{punto de máximo relativo}
\end{gathered}
$$
Se cumple para $f$ dos veces derivable en $x_0$. Para $f''(x_0) = 0$, el criterio no permite decidir, como muestran $x^4$, $-x^4$ y $x^3$, que en $0$ tienen un mínimo, un máximo y un punto de inflexión, respectivamente.
:::

:::formula{#criterio-delle-derivate-successive titolo="Criterio de las derivadas sucesivas"}
$$
f'(x_0) = f''(x_0) = \cdots = f^{(n-1)}(x_0) = 0, \qquad f^{(n)}(x_0) \neq 0
$$
Se cumple para $f$ derivable $n$ veces en $x_0$, con $n \geq 2$. Si $n$ es par, $x_0$ es un punto de mínimo relativo para $f^{(n)}(x_0) > 0$ y de máximo relativo para $f^{(n)}(x_0) < 0$. Si $n$ es impar, $x_0$ es un punto de inflexión con tangente horizontal.
:::

:::formula{#massimo-e-minimo-assoluto titolo="Máximo y mínimo absolutos en un intervalo cerrado"}
$$
\begin{gathered}
\max_{[a, b]} f = \max \bigl\{ f(a),\ f(b),\ f(x_1), \dots, f(x_k) \bigr\}, \\[6pt]
\min_{[a, b]} f = \min \bigl\{ f(a),\ f(b),\ f(x_1), \dots, f(x_k) \bigr\}
\end{gathered}
$$
Se cumple para $f$ continua en $[a, b]$, donde $x_1, \dots, x_k$ son los puntos estacionarios interiores y los puntos interiores en los que la función no es derivable. El teorema de Weierstrass garantiza la existencia del máximo y del mínimo. En un dominio no cerrado o no acotado, la existencia se determina mediante los límites en los extremos del dominio.
:::

:::formula{#convessita-e-derivata-seconda titolo="Convexidad y segunda derivada"}
$$
\begin{gathered}
f\bigl( (1 - t)\,x_1 + t\,x_2 \bigr) \leq (1 - t)\,f(x_1) + t\,f(x_2), \\[6pt]
f'' \geq 0 \ \text{en } I \iff f \ \text{convexa en } I, \qquad f'' \leq 0 \ \text{en } I \iff f \ \text{cóncava en } I, \\[6pt]
f \ \text{convexa en } I \iff f(x) \geq f(x_0) + f'(x_0)\,(x - x_0)
\end{gathered}
$$
La primera línea, que debe cumplirse para todo $x_1, x_2 \in I$ y todo $t \in [0, 1]$, es la definición de función convexa en el intervalo $I$. La segunda se cumple para $f$ dos veces derivable en $I$ y, si $f'' > 0$ en los puntos interiores, la convexidad es estricta. La tercera se cumple para $f$ derivable en $I$, con la desigualdad exigida para todo $x, x_0 \in I$, y afirma que la gráfica de una función convexa está por encima de todas sus rectas tangentes.
:::

:::formula{#punti-di-flesso titolo="Puntos de inflexión"}
$$
x_0 \ \text{punto de inflexión}, \ \ f \ \text{dos veces derivable en } x_0 \implies f''(x_0) = 0
$$
Los candidatos son los ceros de $f''$ y los puntos en los que $f''$ no existe. Un candidato en el que $f$ es continua y la gráfica tiene recta tangente es un punto de inflexión si $f''$ cambia de signo en ese punto. La tangente en el punto de inflexión es $y = f(x_0) + f'(x_0)(x - x_0)$ y la gráfica la cruza.
:::

## Integrales inmediatas

Las primitivas elementales se obtienen en el capítulo [Cálculo integral](/es/analisi-1/integrali/teoria).

:::formula{#primitiva-e-linearita titolo="Primitiva y linealidad"}
$$
\begin{gathered}
\int f(x)\, dx = F(x) + c \iff F'(x) = f(x), \\[8pt]
\int \bigl( \alpha f(x) + \beta g(x) \bigr)\, dx = \alpha \int f(x)\, dx + \beta \int g(x)\, dx
\end{gathered}
$$
Se cumplen en un intervalo $I$, con $\alpha, \beta \in \mathbb{R}$ y $c \in \mathbb{R}$ constante arbitraria, ya que dos primitivas de la misma función en un intervalo difieren en una constante. Toda función continua en un intervalo admite primitivas.
:::

:::formula{#integrali-elementari titolo="Integrales elementales"}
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
Cada una se cumple en cualquier intervalo contenido en el dominio del integrando. Para $\dfrac{1}{x}$, los intervalos son $(-\infty, 0)$ y $(0, +\infty)$. Dos casos frecuentes de la primera son $\displaystyle\int \sqrt{x}\, dx = \frac{2}{3}\, x^{\frac{3}{2}} + c$ y $\displaystyle\int \frac{1}{x^2}\, dx = -\frac{1}{x} + c$.
:::

:::formula{#integrali-elementari-goniometrici titolo="Integrales elementales trigonométricas e hiperbólicas"}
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
Se cumplen en los intervalos en los que está definido el integrando, es decir, con $\cos x \neq 0$ en la primera, $\sin x \neq 0$ en la segunda y $-1 < x < 1$ en la cuarta.
:::

:::formula{#integrali-con-argomento-lineare titolo="Integrales con argumento lineal"}
$$
\begin{gathered}
\int f(ax + b)\, dx = \frac{1}{a}\, F(ax + b) + c, \\[8pt]
\int \frac{dx}{ax + b} = \frac{1}{a} \ln |ax + b| + c, \qquad
\int e^{ax}\, dx = \frac{e^{ax}}{a} + c, \\[8pt]
\int \sin(ax)\, dx = -\frac{\cos(ax)}{a} + c, \qquad
\int \cos(ax)\, dx = \frac{\sin(ax)}{a} + c
\end{gathered}
$$
Se cumplen para $a \neq 0$, con $F$ primitiva de $f$, y se deducen de la sustitución $t = ax + b$.
:::

:::formula{#quasi-immediati-potenza-logaritmo-esponenziale titolo="Integrales casi inmediatas con potencias, logaritmos y exponenciales"}
$$
\begin{gathered}
\int f'(x)\, [f(x)]^{\alpha}\, dx = \frac{[f(x)]^{\alpha + 1}}{\alpha + 1} + c \ \ (\alpha \neq -1), \\[8pt]
\int \frac{f'(x)}{f(x)}\, dx = \ln |f(x)| + c, \qquad
\int f'(x)\, e^{f(x)}\, dx = e^{f(x)} + c, \\[8pt]
\int \frac{f'(x)}{\sqrt{f(x)}}\, dx = 2\sqrt{f(x)} + c
\end{gathered}
$$
Se cumplen para $f$ derivable con derivada continua en los intervalos en los que está definido el integrando. En el integrando aparece la derivada de la función interior, posiblemente salvo un factor constante, como en $\displaystyle\int x\, e^{x^2}\, dx = \frac{1}{2}\, e^{x^2} + c$.
:::

:::formula{#quasi-immediati-goniometrici titolo="Integrales casi inmediatas con funciones trigonométricas y sus inversas"}
$$
\begin{gathered}
\int f'(x) \cos f(x)\, dx = \sin f(x) + c, \qquad
\int f'(x) \sin f(x)\, dx = -\cos f(x) + c, \\[8pt]
\int \frac{f'(x)}{\cos^2 f(x)}\, dx = \tan f(x) + c, \qquad
\int \frac{f'(x)}{1 + [f(x)]^2}\, dx = \arctan f(x) + c, \\[8pt]
\int \frac{f'(x)}{\sqrt{1 - [f(x)]^2}}\, dx = \arcsin f(x) + c
\end{gathered}
$$
Se cumplen para $f$ derivable con derivada continua en los intervalos en los que está definido el integrando. Por ejemplo, $\displaystyle\int \frac{e^{x}}{1 + e^{2x}}\, dx = \arctan e^{x} + c$.
:::

:::formula{#integrali-con-una-costante-positiva titolo="Integrales con una constante positiva a"}
$$
\begin{gathered}
\int \frac{dx}{a^2 + x^2} = \frac{1}{a} \arctan \frac{x}{a} + c, \qquad
\int \frac{dx}{\sqrt{a^2 - x^2}} = \arcsin \frac{x}{a} + c, \\[8pt]
\int \frac{dx}{x^2 - a^2} = \frac{1}{2a} \ln \left| \frac{x - a}{x + a} \right| + c, \qquad
\int \frac{dx}{\sqrt{x^2 + k}} = \ln \left| x + \sqrt{x^2 + k} \right| + c
\end{gathered}
$$
Las tres primeras se cumplen para $a > 0$, la segunda para $|x| < a$ y la tercera para $x \neq \pm a$. La última se cumple para $k \neq 0$ en los intervalos en los que $x^2 + k > 0$.
:::

:::formula{#altre-primitive titolo="Otras primitivas de uso frecuente"}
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
Se cumplen en los intervalos en los que está definido el integrando, es decir, con $\cos x \neq 0$ en la primera, $x > 0$ en la segunda y $-1 \leq x \leq 1$ en la última. Se obtienen por partes, por sustitución o con las fórmulas de linealización.
:::

:::attenzione
La integral de un producto es distinta del producto de las integrales. Se tiene $\displaystyle\int x \cdot x\, dx = \frac{x^3}{3} + c$, mientras que el producto de las primitivas $\dfrac{x^2}{2} \cdot \dfrac{x^2}{2} = \dfrac{x^4}{4}$ tiene derivada $x^3$. Para los productos se utiliza la integración por partes o por sustitución.
:::

## Métodos de integración

Los métodos se demuestran con ejemplos en el capítulo [Cálculo integral](/es/analisi-1/integrali/teoria).

:::formula{#integrazione-per-parti titolo="Integración por partes"}
$$
\begin{gathered}
\int f(x)\, g'(x)\, dx = f(x)\, g(x) - \int f'(x)\, g(x)\, dx, \\[8pt]
\int_a^b f(x)\, g'(x)\, dx = \bigl[ f(x)\, g(x) \bigr]_a^b - \int_a^b f'(x)\, g(x)\, dx
\end{gathered}
$$
Se cumple para $f$ y $g$ derivables con derivada continua en un intervalo. En los productos de un polinomio por $e^{x}$, $\sin x$ o $\cos x$, el factor $f$ es el polinomio. Con $\ln x$ y $\arctan x$ se toma $f(x) = \ln x$ o $f(x) = \arctan x$ y $g'(x) = 1$.
:::

:::formula{#esponenziale-per-seno-e-coseno titolo="Producto de una exponencial por un seno o un coseno"}
$$
\begin{gathered}
\int e^{ax} \sin(bx)\, dx = \frac{e^{ax} \bigl( a \sin(bx) - b \cos(bx) \bigr)}{a^2 + b^2} + c, \\[8pt]
\int e^{ax} \cos(bx)\, dx = \frac{e^{ax} \bigl( a \cos(bx) + b \sin(bx) \bigr)}{a^2 + b^2} + c
\end{gathered}
$$
Se cumplen para $a, b \in \mathbb{R}$ que no sean ambos nulos. Se obtienen integrando por partes dos veces. En el segundo paso reaparece la integral inicial y se despeja en la igualdad obtenida.
:::

:::formula{#integrazione-per-sostituzione titolo="Integración por sustitución"}
$$
\begin{gathered}
\int f(g(x))\, g'(x)\, dx = F(g(x)) + c \qquad \bigl( t = g(x), \ dt = g'(x)\, dx \bigr), \\[8pt]
\int f(x)\, dx = \int f(\varphi(t))\, \varphi'(t)\, dt \qquad \bigl( x = \varphi(t), \ dx = \varphi'(t)\, dt \bigr), \\[8pt]
\int_a^b f(g(x))\, g'(x)\, dx = \int_{g(a)}^{g(b)} f(t)\, dt
\end{gathered}
$$
Se cumplen para $f$ continua, con primitiva $F$, y para $g$, $\varphi$ derivables con derivada continua. En la sustitución inversa, $\varphi$ es invertible y, una vez calculada la primitiva en $t$, se vuelve a la variable $x$ mediante $t = \varphi^{-1}(x)$. En la integral definida, los límites de integración se transforman con la sustitución y el cálculo se concluye en la variable $t$.
:::

:::formula{#sostituzioni-tipiche titolo="Sustituciones habituales"}
$$
\begin{array}{ll}
\text{función de } e^{x} & t = e^{x}, \quad dx = \dfrac{dt}{t} \\[12pt]
\ln x \text{ con el factor } \dfrac{1}{x} & t = \ln x, \quad dt = \dfrac{dx}{x} \\[12pt]
\sqrt[n]{ax + b} & t = \sqrt[n]{ax + b}, \quad dx = \dfrac{n\,t^{n-1}}{a}\, dt \\[12pt]
\sqrt{a^2 - x^2} & x = a \sin t, \quad dx = a \cos t\, dt \\[8pt]
\text{racional en } \sin x, \ \cos x & t = \tan \dfrac{x}{2}, \quad dx = \dfrac{2}{1 + t^2}\, dt
\end{array}
$$
En la tercera línea, $a \neq 0$. En la cuarta, $a > 0$ y $t \in \left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$, de modo que $\sqrt{a^2 - x^2} = a \cos t$. En la última, $x \in (-\pi, \pi)$ y el seno y el coseno se expresan mediante las fórmulas paramétricas.
:::

:::formula{#decomposizione-in-fratti-semplici titolo="Descomposición en fracciones simples"}
$$
\begin{array}{ll}
\text{factor de } Q(x) & \text{sumandos de la descomposición} \\
\hline
x - x_0 & \dfrac{A}{x - x_0} \\[12pt]
(x - x_0)^m & \dfrac{A_1}{x - x_0} + \dfrac{A_2}{(x - x_0)^2} + \cdots + \dfrac{A_m}{(x - x_0)^m} \\[12pt]
x^2 + px + q, \ \ p^2 - 4q < 0 & \dfrac{Ax + B}{x^2 + px + q}
\end{array}
$$
Se aplica a $\dfrac{P(x)}{Q(x)}$ cuando el grado de $P$ es menor que el grado de $Q$. En caso contrario se efectúa primero la división con resto, $\dfrac{P}{Q} = S + \dfrac{R}{Q}$. Las constantes se determinan mediante el principio de identidad de los polinomios o sustituyendo las raíces de $Q$.
:::

:::formula{#integrali-dei-fratti-semplici titolo="Integrales de fracciones simples"}
$$
\begin{gathered}
\int \frac{A}{x - x_0}\, dx = A \ln |x - x_0| + c, \qquad
\int \frac{A}{(x - x_0)^k}\, dx = -\frac{A}{(k - 1)(x - x_0)^{k-1}} + c \ \ (k \geq 2), \\[8pt]
\int \frac{Ax + B}{x^2 + px + q}\, dx = \frac{A}{2} \ln (x^2 + px + q) + \left( B - \frac{Ap}{2} \right) \int \frac{dx}{x^2 + px + q}
\end{gathered}
$$
La tercera se cumple para $p^2 - 4q < 0$ y se obtiene escribiendo $Ax + B = \dfrac{A}{2}(2x + p) + B - \dfrac{Ap}{2}$, de modo que el primer sumando contenga la derivada del denominador.
:::

:::formula{#integrale-del-reciproco-di-un-trinomio titolo="Integral del inverso de un trinomio de segundo grado"}
$$
\int \frac{dx}{x^2 + px + q} =
\begin{cases}
\dfrac{2}{\sqrt{-\Delta}} \arctan \dfrac{2x + p}{\sqrt{-\Delta}} + c & \text{si } \Delta < 0 \\[14pt]
-\dfrac{2}{2x + p} + c & \text{si } \Delta = 0 \\[14pt]
\dfrac{1}{\sqrt{\Delta}} \ln \left| \dfrac{2x + p - \sqrt{\Delta}}{2x + p + \sqrt{\Delta}} \right| + c & \text{si } \Delta > 0
\end{cases}
$$
Aquí $\Delta = p^2 - 4q$. El caso $\Delta < 0$ se obtiene completando el cuadrado, $x^2 + px + q = \left( x + \dfrac{p}{2} \right)^2 + \dfrac{-\Delta}{4}$, y el caso $\Delta > 0$ mediante fracciones simples.
:::

## Integral definida y áreas

El teorema fundamental y las propiedades de la integral se encuentran en el capítulo [Cálculo integral](/es/analisi-1/integrali/teoria).

:::formula{#proprieta-dell-integrale-definito titolo="Propiedades de la integral definida"}
$$
\begin{gathered}
\int_a^b \bigl( \alpha f + \beta g \bigr)\, dx = \alpha \int_a^b f\, dx + \beta \int_a^b g\, dx, \qquad
\int_a^b f\, dx = \int_a^c f\, dx + \int_c^b f\, dx, \\[8pt]
\int_b^a f\, dx = -\int_a^b f\, dx, \qquad
f \leq g \implies \int_a^b f\, dx \leq \int_a^b g\, dx, \qquad
\left| \int_a^b f\, dx \right| \leq \int_a^b |f|\, dx
\end{gathered}
$$
Se cumplen para $f$ y $g$ integrables, con $\alpha, \beta \in \mathbb{R}$. La monotonía y la desigualdad del valor absoluto requieren $a < b$. La aditividad se utiliza para las funciones definidas a trozos y para las que contienen valores absolutos.
:::

:::formula{#integrali-di-funzioni-simmetriche titolo="Integrales de funciones pares, impares y periódicas"}
$$
\begin{gathered}
\int_{-a}^{a} f(x)\, dx = 0 \ \ (f \text{ impar}), \qquad
\int_{-a}^{a} f(x)\, dx = 2 \int_0^{a} f(x)\, dx \ \ (f \text{ par}), \\[8pt]
\int_{c}^{c + T} f(x)\, dx = \int_0^{T} f(x)\, dx \ \ (f \text{ periódica de período } T)
\end{gathered}
$$
Las dos primeras se cumplen para $f$ integrable en $[-a, a]$ con $a > 0$ y la tercera para $f$ integrable en un período y para todo $c \in \mathbb{R}$.
:::

:::formula{#teorema-della-media-integrale titolo="Teorema del valor medio para integrales"}
$$
\frac{1}{b - a} \int_a^b f(x)\, dx = f(c) \quad \text{para algún } c \in [a, b]
$$
Se cumple para $f$ continua en $[a, b]$, con $a < b$. El primer miembro es el valor medio de $f$ en $[a, b]$.
:::

:::formula{#teorema-fondamentale-del-calcolo titolo="Teorema fundamental del cálculo"}
$$
F(x) = \int_a^x f(t)\, dt \implies F'(x) = f(x), \qquad
\int_a^b f(x)\, dx = G(b) - G(a) = \bigl[ G(x) \bigr]_a^b
$$
Se cumplen para $f$ continua en $[a, b]$ y, en la segunda, $G$ es una primitiva cualquiera de $f$. Por tanto, la función integral $F$ es una primitiva de $f$, con $F(a) = 0$.
:::

:::formula{#derivata-di-una-funzione-integrale titolo="Derivada de una función integral con límites de integración variables"}
$$
\frac{d}{dx} \int_{\alpha(x)}^{\beta(x)} f(t)\, dt = f(\beta(x))\, \beta'(x) - f(\alpha(x))\, \alpha'(x)
$$
Se cumple para $\alpha$ y $\beta$ derivables y $f$ continua en un intervalo que contiene los valores de $\alpha$ y $\beta$. Por ejemplo, $\dfrac{d}{dx} \displaystyle\int_0^{x^3} \cos(t^2)\, dt = 3x^2 \cos(x^6)$.
:::

:::formula{#area-tra-due-curve titolo="Área entre dos curvas"}
$$
\mathcal{A} = \int_a^b \bigl( f(x) - g(x) \bigr)\, dx, \qquad
\mathcal{A} = \int_a^b |f(x)|\, dx
$$
La primera es el área de la región comprendida entre las gráficas de $f$ y $g$ y se cumple para $f$, $g$ continuas en $[a, b]$ con $f(x) \geq g(x)$. La segunda es el área entre la gráfica de $f$ y el eje $x$. Si las gráficas se cortan, el intervalo se divide en los puntos en los que $f(x) = g(x)$ y en cada tramo se integra la diferencia entre la función mayor y la menor.
:::

## Integrales impropias

Las definiciones y los criterios de convergencia se encuentran en el capítulo [Integrales impropias](/es/analisi-1/integrali-impropri/teoria).

:::formula{#definizione-di-integrale-improprio titolo="Definición de integral impropia"}
$$
\begin{gathered}
\int_a^{+\infty} f(x)\, dx = \lim_{t \to +\infty} \int_a^{t} f(x)\, dx, \qquad
\int_a^{b} f(x)\, dx = \lim_{t \to a^{+}} \int_t^{b} f(x)\, dx, \\[8pt]
\int_{-\infty}^{+\infty} f(x)\, dx = \int_{-\infty}^{c} f(x)\, dx + \int_{c}^{+\infty} f(x)\, dx
\end{gathered}
$$
La primera se cumple para $f$ integrable en cada $[a, t]$. La segunda se cumple para $f$ no acotada cerca de $a$ e integrable en cada $[t, b]$ con $a < t < b$. La integral converge si el límite existe y es finito, diverge si es infinito y es oscilante si el límite no existe. Un extremo infinito o un punto cerca del cual $f$ no está acotada se denomina **punto crítico** de la integral. Si hay varios puntos críticos, la integral se divide en integrales con un solo punto crítico y converge si convergen *todas*. El carácter de la integral no depende de $c$.
:::

:::formula{#integrali-campione titolo="Integrales de referencia de potencias"}
$$
\int_1^{+\infty} \frac{dx}{x^{\alpha}} = \frac{1}{\alpha - 1} \ \ (\alpha > 1), \qquad
\int_0^{1} \frac{dx}{x^{\alpha}} = \frac{1}{1 - \alpha} \ \ (\alpha < 1)
$$
La primera integral converge *si y solo si* $\alpha > 1$ y la segunda *si y solo si* $\alpha < 1$. En los demás casos divergen a $+\infty$. Por tanto, $\displaystyle\int_0^{+\infty} \frac{dx}{x^{\alpha}}$ diverge para todo $\alpha \in \mathbb{R}$.
:::

:::formula{#campioni-con-punto-critico-qualunque titolo="Integrales de referencia con el punto crítico en un extremo cualquiera"}
$$
\begin{gathered}
\int_a^{b} \frac{dx}{(x - a)^{\alpha}} \ \ \text{y} \ \ \int_a^{b} \frac{dx}{(b - x)^{\alpha}} \ \ \text{convergen} \iff \alpha < 1, \\[8pt]
\int_c^{+\infty} \frac{dx}{x^{\alpha}} \ \ \text{converge} \iff \alpha > 1
\end{gathered}
$$
Se cumplen para $a < b$ y $c > 0$. Desplazar el extremo alejado del punto crítico no cambia el carácter de la integral.
:::

:::formula{#campioni-con-esponenziale-e-logaritmo titolo="Integrales de referencia con exponenciales y logaritmos"}
$$
\begin{gathered}
\int_0^{+\infty} e^{-\lambda x}\, dx = \frac{1}{\lambda} \ \ (\lambda > 0), \qquad
\int_2^{+\infty} \frac{dx}{x\,(\ln x)^{\beta}} \ \ \text{converge} \iff \beta > 1, \\[8pt]
\int_0^{\frac{1}{2}} \frac{dx}{x\,|\ln x|^{\beta}} \ \ \text{converge} \iff \beta > 1
\end{gathered}
$$
Para $\lambda \leq 0$, la primera integral diverge. Las integrales de referencia con logaritmos se reducen a las de potencias mediante la sustitución $u = \ln x$ y se utilizan cuando la comparación con potencias no permite decidir.
:::

:::formula{#criterio-del-confronto-per-gli-integrali titolo="Criterio de comparación para integrales"}
$$
\begin{gathered}
0 \leq f(x) \leq g(x), \quad \int g \ \text{converge} \implies \int f \ \text{converge}, \\[8pt]
0 \leq f(x) \leq g(x), \quad \int f \ \text{diverge} \implies \int g \ \text{diverge}
\end{gathered}
$$
Se cumple si las desigualdades se satisfacen cerca del punto crítico, para $f$ y $g$ integrables en todo intervalo cerrado y acotado que no contenga el punto crítico. La integral de una función no negativa converge o diverge a $+\infty$.
:::

:::formula{#confronto-asintotico-per-gli-integrali titolo="Criterio de comparación asintótica para integrales"}
$$
f(x) \sim g(x) \ \ (x \to c) \implies \int f \ \text{y} \int g \ \text{tienen el mismo carácter}
$$
Se cumple para $f$ y $g$ positivas cerca del punto crítico $c$, finito o infinito. En la práctica, $g$ es una función de referencia que se obtiene mediante límites notables o desarrollos de Taylor. Más en general, si se toma $L = \displaystyle\lim_{x \to c} \frac{f(x)}{g(x)}$,

- si $0 < L < +\infty$, las integrales de $f$ y de $g$ tienen el mismo carácter,
- si $L = 0$ y la integral de $g$ converge, también converge la integral de $f$,
- si $L = +\infty$ y la integral de $g$ diverge, también diverge la integral de $f$.
:::

:::formula{#ordine-di-infinitesimo-e-di-infinito titolo="Orden del integrando como infinitésimo y como infinito"}
$$
f(x) \sim \frac{k}{x^{p}} \ \ (x \to +\infty), \qquad f(x) \sim \frac{k}{|x - x_0|^{p}} \ \ (x \to x_0)
$$
Se cumple para $f$ positiva, $k > 0$ y $p > 0$. Cuando $x \to +\infty$, la integral converge si $p > 1$ y diverge si $p \leq 1$. En el punto crítico finito $x_0$, la integral converge si $p < 1$ y diverge si $p \geq 1$.
:::

:::formula{#convergenza-assoluta-degli-integrali titolo="Convergencia absoluta de integrales"}
$$
\int_a^{+\infty} |f(x)|\, dx \ \text{converge} \implies \int_a^{+\infty} f(x)\, dx \ \text{converge}, \qquad
\left| \int_a^{+\infty} f(x)\, dx \right| \leq \int_a^{+\infty} |f(x)|\, dx
$$
Se cumple para $f$ integrable en todo intervalo cerrado y acotado contenido en $[a, +\infty)$ y el mismo enunciado es válido para los puntos críticos finitos. Se utiliza para integrandos de signo variable, por ejemplo, con $\left| \dfrac{\cos x}{x^2} \right| \leq \dfrac{1}{x^2}$ en $[1, +\infty)$. La implicación recíproca es falsa, como muestra $\displaystyle\int_1^{+\infty} \frac{\sin x}{x}\, dx$, que converge mientras que la integral del valor absoluto diverge.
:::

:::formula{#integrali-impropri-notevoli titolo="Integrales impropias notables"}
$$
\int_0^{+\infty} e^{-x}\, dx = 1, \qquad
\int_{-\infty}^{+\infty} e^{-x^2}\, dx = \sqrt{\pi}, \qquad
\int_0^{+\infty} \frac{\sin x}{x}\, dx = \frac{\pi}{2}
$$
La tercera integral converge y no converge absolutamente. En $0$, la función $\dfrac{\sin x}{x}$ tiende a $1$, por lo que $0$ no es un punto crítico.
:::

:::attenzione
La fórmula fundamental del cálculo integral se aplica a una función continua en todo el intervalo cerrado de integración. La función $\dfrac{1}{x^2}$ no está definida en $0$ y $-\dfrac{1}{x}$ es una primitiva suya únicamente en los intervalos que no contienen a $0$. Por tanto, la fórmula no se aplica a $\displaystyle\int_{-1}^{1} \frac{dx}{x^2}$ y el cálculo $\left[ -\dfrac{1}{x} \right]_{-1}^{1} = -2$ daría un valor negativo para una función positiva. El punto $0$ es un punto crítico interior al intervalo, por lo que la integral se divide en las integrales en $[-1, 0)$ y en $(0, 1]$. Puesto que ambas divergen a $+\infty$, también diverge la integral inicial.
:::

## Series numéricas y series de potencias

Los criterios y las series de referencia se demuestran en el capítulo [Series numéricas](/es/analisi-1/serie/teoria).

:::formula{#somme-parziali-e-condizione-necessaria titolo="Sumas parciales y condición necesaria"}
$$
s_N = \sum_{n=1}^{N} a_n, \qquad \sum_{n=1}^{\infty} a_n = \lim_{N \to +\infty} s_N, \qquad
\sum_{n=1}^{\infty} a_n \ \text{converge} \implies \lim_{n \to +\infty} a_n = 0
$$
La serie converge si el límite de las sumas parciales existe y es finito, diverge si es infinito y es oscilante si no existe. La condición $a_n \to 0$ es *necesaria* y no suficiente, como muestra la serie armónica. El carácter de la serie no cambia si se modifica un número finito de términos.
:::

:::formula{#serie-geometrica titolo="Serie geométrica"}
$$
\sum_{n=0}^{\infty} q^{n} = \frac{1}{1 - q}, \qquad \sum_{n=n_0}^{\infty} q^{n} = \frac{q^{n_0}}{1 - q} \qquad (|q| < 1)
$$
La serie converge *si y solo si* $|q| < 1$, diverge a $+\infty$ para $q \geq 1$ y es oscilante para $q \leq -1$. La suma es el primer término dividido entre $1 - q$.
:::

:::formula{#serie-telescopica titolo="Serie telescópica y serie de Mengoli"}
$$
\sum_{n=1}^{\infty} (b_n - b_{n+1}) = b_1 - \lim_{n \to +\infty} b_n, \qquad
\sum_{n=1}^{\infty} \frac{1}{n(n+1)} = \sum_{n=1}^{\infty} \left( \frac{1}{n} - \frac{1}{n+1} \right) = 1
$$
La serie telescópica converge *si y solo si* la sucesión $(b_n)$ converge y en tal caso se cumple la primera fórmula. La expresión $a_n = b_n - b_{n+1}$ suele obtenerse mediante fracciones simples.
:::

:::formula{#serie-armonica-generalizzata titolo="Serie armónica generalizada"}
$$
\begin{gathered}
\sum_{n=1}^{\infty} \frac{1}{n^{\alpha}} \ \ \text{converge} \iff \alpha > 1, \\[8pt]
\sum_{n=2}^{\infty} \frac{1}{n^{\alpha} (\ln n)^{\beta}} \ \ \text{converge} \iff \alpha > 1 \ \ \text{o} \ \ \alpha = 1, \ \beta > 1
\end{gathered}
$$
Se cumplen para $\alpha, \beta \in \mathbb{R}$ y, cuando no convergen, las dos series divergen a $+\infty$. Para $\alpha = 1$, la primera es la serie armónica, que diverge. Son las series de referencia para la comparación asintótica.
:::

:::formula{#confronto-e-confronto-asintotico-per-le-serie titolo="Criterios de comparación y de comparación asintótica"}
$$
\begin{gathered}
0 \leq a_n \leq b_n, \quad \sum b_n \ \text{converge} \implies \sum a_n \ \text{converge}, \\[6pt]
0 \leq a_n \leq b_n, \quad \sum a_n \ \text{diverge} \implies \sum b_n \ \text{diverge}, \\[10pt]
a_n \sim b_n \implies \sum a_n \ \text{y} \ \sum b_n \ \text{tienen el mismo carácter}
\end{gathered}
$$
Se aplican a series cuyos términos son no negativos a partir de cierto índice, con $b_n > 0$ en la tercera línea. Más en general, si $\dfrac{a_n}{b_n} \to \ell \in (0, +\infty)$, las dos series tienen el mismo carácter. Si $\ell = 0$, la convergencia de $\sum b_n$ implica la de $\sum a_n$. Si $\ell = +\infty$, la divergencia de $\sum b_n$ implica la de $\sum a_n$.
:::

:::formula{#criteri-del-rapporto-e-della-radice titolo="Criterios del cociente y de la raíz"}
$$
\ell = \lim_{n \to +\infty} \frac{a_{n+1}}{a_n} \ \ \text{o} \ \ \ell = \lim_{n \to +\infty} \sqrt[n]{a_n}, \qquad
\ell < 1 \implies \sum a_n \ \text{converge}, \qquad \ell > 1 \implies \sum a_n \ \text{diverge}
$$
El criterio del cociente se aplica para $a_n > 0$ y el de la raíz para $a_n \geq 0$ a partir de cierto índice, con $\ell$ finito o igual a $+\infty$. Para $\ell = 1$, los criterios no dan información, ya que tanto $\sum \dfrac{1}{n}$ como $\sum \dfrac{1}{n^2}$ dan $\ell = 1$. El cociente es adecuado para los factoriales y la raíz para las potencias $n$-ésimas.
:::

:::formula{#criterio-dell-integrale titolo="Criterio de la integral"}
$$
\sum_{n=n_0}^{\infty} f(n) \ \text{converge} \iff \int_{n_0}^{+\infty} f(x)\, dx \ \text{converge}
$$
Se cumple para $f : [n_0, +\infty) \to \mathbb{R}$ no negativa y decreciente. Con $f(x) = \dfrac{1}{x^{\alpha}}$ permite determinar el carácter de la serie armónica generalizada.
:::

:::formula{#criterio-di-leibniz titolo="Criterio de Leibniz"}
$$
\sum_{n=1}^{\infty} (-1)^{n}\, b_n \ \text{converge}, \qquad |s - s_N| \leq b_{N+1}
$$
Se cumple si para todo $n$ se satisfacen las condiciones
$$
\begin{cases}
b_n \geq 0 \\[2pt]
b_{n+1} \leq b_n \\[2pt]
\displaystyle\lim_{n \to +\infty} b_n = 0
\end{cases}
$$
donde $s$ es la suma de la serie y $s_N$ la suma parcial. El error cometido al detenerse en $s_N$ no supera el primer término omitido.
:::

:::formula{#convergenza-assoluta-delle-serie titolo="Convergencia absoluta de series"}
$$
\sum_{n=1}^{\infty} |a_n| \ \text{converge} \implies \sum_{n=1}^{\infty} a_n \ \text{converge}, \qquad
\left| \sum_{n=1}^{\infty} a_n \right| \leq \sum_{n=1}^{\infty} |a_n|
$$
Permite reducir una serie de términos de signo cualquiera a una serie de términos no negativos. La implicación recíproca es falsa, ya que $\sum \dfrac{(-1)^n}{n}$ converge por el criterio de Leibniz, mientras que la serie de los valores absolutos es la serie armónica.
:::

:::formula{#somme-di-serie-notevoli titolo="Sumas de series notables y linealidad"}
$$
\begin{gathered}
\sum_{n=0}^{\infty} \frac{1}{n!} = e, \qquad
\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n} = \ln 2, \qquad
\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}, \\[8pt]
\sum_{n=1}^{\infty} (\alpha\, a_n + \beta\, b_n) = \alpha \sum_{n=1}^{\infty} a_n + \beta \sum_{n=1}^{\infty} b_n
\end{gathered}
$$
La linealidad se cumple si $\sum a_n$ y $\sum b_n$ convergen, con $\alpha, \beta \in \mathbb{R}$. Las dos primeras sumas se deducen de las series de Taylor de $e^{x}$ y de $\ln(1 + x)$ con $x = 1$. La tercera se da por supuesta.
:::

:::formula{#raggio-di-convergenza titolo="Series de potencias y radio de convergencia"}
$$
\sum_{n=0}^{\infty} c_n (x - x_0)^n, \qquad
R = \frac{1}{\ell}, \qquad \ell = \lim_{n \to +\infty} \frac{|c_{n+1}|}{|c_n|} \ \ \text{o} \ \ \ell = \lim_{n \to +\infty} \sqrt[n]{|c_n|}
$$
La serie converge absolutamente para $|x - x_0| < R$ y no converge para $|x - x_0| > R$. En los extremos $x_0 - R$ y $x_0 + R$ se estudia el carácter de la serie sustituyendo el valor correspondiente. La fórmula del radio es válida si el límite $\ell$ existe, ya sea finito o igual a $+\infty$, con $R = +\infty$ para $\ell = 0$ y $R = 0$ para $\ell = +\infty$. El límite del cociente requiere $c_n \neq 0$ a partir de cierto índice.
:::

:::formula{#serie-di-taylor-elementari titolo="Series de Taylor elementales"}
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
Las tres primeras se cumplen para todo $x \in \mathbb{R}$, la serie geométrica para $-1 < x < 1$, la del logaritmo para $-1 < x \leq 1$ y la de la arcotangente para $-1 \leq x \leq 1$.
:::

## Ecuaciones diferenciales

Los métodos de resolución se demuestran en el capítulo [Ecuaciones diferenciales](/es/analisi-1/equazioni-differenziali/teoria).

:::formula{#problema-di-cauchy titolo="Problema de Cauchy, existencia y unicidad"}
$$
\begin{cases}
y' = f(x, y) \\[2pt]
y(x_0) = y_0
\end{cases}
$$
Si $f$ y $\dfrac{\partial f}{\partial y}$ son continuas en un rectángulo abierto que contiene a $(x_0, y_0)$, el problema tiene una única solución, definida en un entorno de $x_0$. La constante de la solución general se obtiene sustituyendo $x_0$ y $y_0$.
:::

:::formula{#variabili-separabili titolo="Ecuaciones de variables separables"}
$$
y' = g(x)\, h(y) \implies \int \frac{dy}{h(y)} = \int g(x)\, dx + C
$$
Se cumple en las regiones en las que $h(y) \neq 0$, con $g$ continua y $h$ de clase $C^1$. Cada $\bar{y}$ tal que $h(\bar{y}) = 0$ da la solución constante $y \equiv \bar{y}$, que se añade por separado a la solución general.
:::

:::formula{#lineari-del-primo-ordine titolo="Ecuaciones lineales de primer orden"}
$$
\begin{gathered}
y' + a(x)\, y = b(x) \implies y(x) = e^{-A(x)} \left( C + \int b(x)\, e^{A(x)}\, dx \right), \\[8pt]
y(x) = e^{-A(x)} \left( y_0 + \int_{x_0}^{x} b(t)\, e^{A(t)}\, dt \right)
\end{gathered}
$$
Se cumplen para $a$ y $b$ continuas en un intervalo $I$, con $A$ primitiva de $a$ y $C \in \mathbb{R}$. La segunda línea es la solución del problema de Cauchy con $y(x_0) = y_0$, en la que $A(x) = \displaystyle\int_{x_0}^{x} a(t)\, dt$ es la primitiva de $a$ que se anula en $x_0$. Las soluciones están definidas en todo $I$ y tienen la forma $C e^{-A(x)} + y_p(x)$, con $y_p$ solución particular.
:::

:::formula{#equazione-di-bernoulli titolo="Ecuación de Bernoulli"}
$$
y' + a(x)\, y = b(x)\, y^{\alpha}, \qquad z = y^{1 - \alpha} \implies z' + (1 - \alpha)\, a(x)\, z = (1 - \alpha)\, b(x)
$$
Se cumple para $\alpha \neq 0$, $\alpha \neq 1$, en las regiones en las que $y \neq 0$, con $y > 0$ si $\alpha$ no es entero. Para $\alpha > 0$, también $y \equiv 0$ es solución.
:::

:::formula{#equazione-caratteristica titolo="Ecuaciones homogéneas de segundo orden con coeficientes constantes"}
$$
y'' + a y' + b y = 0, \qquad r^2 + a r + b = 0, \qquad \Delta = a^2 - 4b
$$
$$
y(x) =
\begin{cases}
C_1 e^{r_1 x} + C_2 e^{r_2 x} & \text{si } \Delta > 0 \\[4pt]
(C_1 + C_2 x)\, e^{r x} & \text{si } \Delta = 0 \\[4pt]
e^{\lambda x} \bigl( C_1 \cos(\mu x) + C_2 \sin(\mu x) \bigr) & \text{si } \Delta < 0
\end{cases}
$$
Se cumplen para $a, b \in \mathbb{R}$ y $C_1, C_2 \in \mathbb{R}$. Aquí $r_1 \neq r_2$ son las raíces reales, $r = -\dfrac{a}{2}$ es la raíz doble y $\lambda \pm i\mu$ son las raíces complejas conjugadas, con $\lambda = -\dfrac{a}{2}$ y $\mu = \dfrac{\sqrt{-\Delta}}{2}$.
:::

:::formula{#struttura-dell-integrale-generale titolo="Estructura de la solución general"}
$$
y = C_1 y_1 + C_2 y_2 + y_p
$$
Se cumple para $y'' + a y' + b y = f(x)$ con $f$ continua, donde $y_1$ y $y_2$ son soluciones no proporcionales de la ecuación homogénea asociada y $y_p$ es una solución particular cualquiera de la ecuación completa. Si $f = f_1 + f_2$, la suma de las soluciones particulares correspondientes a $f_1$ y a $f_2$ es una solución particular correspondiente a $f$.
:::

:::formula{#metodo-di-somiglianza titolo="Método de los coeficientes indeterminados"}
$$
\begin{array}{lll}
f(x) & \text{propuesta } y_p & \text{número asociado} \\
\hline
p_n(x) & q_n(x) & 0 \\[4pt]
A\, e^{\gamma x} & a_0\, e^{\gamma x} & \gamma \\[4pt]
p_n(x)\, e^{\gamma x} & q_n(x)\, e^{\gamma x} & \gamma \\[4pt]
A \cos(\omega x) + B \sin(\omega x) & a_0 \cos(\omega x) + b_0 \sin(\omega x) & \pm i\omega \\[4pt]
e^{\gamma x} \bigl( A \cos(\omega x) + B \sin(\omega x) \bigr) & e^{\gamma x} \bigl( a_0 \cos(\omega x) + b_0 \sin(\omega x) \bigr) & \gamma \pm i\omega
\end{array}
$$
Aquí $p_n$ es un polinomio de grado $n$ y $q_n$ un polinomio de grado $n$ con coeficientes por determinar. Si el número asociado es una raíz simple de la ecuación característica, la solución propuesta se multiplica por $x$. Si es una raíz doble, se multiplica por $x^2$. Los coeficientes se obtienen sustituyendo $y_p$ en la ecuación.
:::

:::formula{#variazione-delle-costanti titolo="Variación de las constantes"}
$$
y_p = -y_1 \int \frac{y_2\, f}{W}\, dx + y_2 \int \frac{y_1\, f}{W}\, dx, \qquad W = y_1 y_2' - y_1' y_2
$$
Se cumple para $f$ continua, con $y_1$ y $y_2$ soluciones no proporcionales de la ecuación homogénea asociada a $y'' + a y' + b y = f(x)$. El wronskiano $W$ no se anula nunca. Se aplica también a los términos independientes que no aparecen en la tabla del método de los coeficientes indeterminados.
:::

:::formula{#problema-di-cauchy-del-secondo-ordine titolo="Problema de Cauchy de segundo orden"}
$$
\begin{cases}
y'' + a y' + b y = f(x) \\[2pt]
y(x_0) = y_0 \\[2pt]
y'(x_0) = v_0
\end{cases}
$$
Si $f$ es continua en un intervalo $I$ y $x_0 \in I$, el problema tiene una única solución, definida en todo $I$. Las constantes $C_1$ y $C_2$ se obtienen imponiendo las dos condiciones a la solución general y a su derivada.
:::

:::formula{#equazioni-di-ordine-n titolo="Ecuaciones lineales homogéneas de orden n"}
$$
\begin{gathered}
y^{(n)} + a_{n-1} y^{(n-1)} + \cdots + a_1 y' + a_0 y = 0, \\[6pt]
r^n + a_{n-1} r^{n-1} + \cdots + a_1 r + a_0 = 0
\end{gathered}
$$
Se cumple para coeficientes $a_0, \dots, a_{n-1}$ reales y constantes. Una raíz real $r$ de multiplicidad $m$ da las soluciones $e^{rx}, x e^{rx}, \dots, x^{m-1} e^{rx}$. Un par de raíces $\lambda \pm i\mu$ de multiplicidad $m$ da $x^k e^{\lambda x} \cos(\mu x)$ y $x^k e^{\lambda x} \sin(\mu x)$ para $k = 0, \dots, m-1$. La solución general es la combinación lineal de las $n$ soluciones así obtenidas.
:::
