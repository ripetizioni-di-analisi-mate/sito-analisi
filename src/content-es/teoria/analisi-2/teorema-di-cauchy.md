---
titolo: "Teorema de Cauchy: existencia, unicidad y dependencia continua"
sommario: El problema de Cauchy en forma integral, el teorema de existencia y unicidad local demostrado con el teorema del punto fijo de Banach, las iteradas de Picard, el embudo de Peano, la solución maximal, la existencia global, el lema de Gronwall y la dependencia continua de los datos.
---

## Problema de Cauchy y formulación integral

:::definizione{#problema-di-cauchy-e-soluzione titolo="Problema de Cauchy y solución"}
Sean $A \subseteq \mathbb{R}^2$, $f : A \to \mathbb{R}$ una función continua y $(x_0, y_0) \in A$. Una **solución** del problema de Cauchy
$$
\begin{cases}
y' = f(x, y) \\[4pt]
y(x_0) = y_0
\end{cases}
$$
es una función $y : I \to \mathbb{R}$, derivable en un intervalo $I$ que contiene a $x_0$, tal que $y(x_0) = y_0$ y tal que $(x, y(x)) \in A$ y $y'(x) = f(x, y(x))$ para todo $x \in I$. El intervalo $I$ forma parte de la solución. El capítulo sobre ecuaciones diferenciales proporcionó los métodos para calcular las soluciones de algunas clases de ecuaciones. Este capítulo establece, sin resolver la ecuación, si existe una solución, si es única, en qué intervalo está definida y cómo cambia cuando cambian los datos. Por ejemplo, el problema $y' = y^2$, $y(0) = 1$ tiene la solución $y(x) = \dfrac{1}{1 - x}$ en el intervalo $(-\infty, 1)$. La función $f(x, y) = y^2$ está definida en todo el plano, mientras que la solución no está definida en todo $\mathbb{R}$.
:::

:::definizione{#sistemi-e-ordine-n titolo="Sistemas de primer orden y ecuaciones de orden n"}
Un **sistema de primer orden** en forma vectorial es un problema
$$
\begin{cases}
Y' = F(x, Y) \\[4pt]
Y(x_0) = Y_0
\end{cases}
$$
en el que la incógnita es la función vectorial $Y(x) = (y_1(x), \dots, y_n(x))$ y $F : A \to \mathbb{R}^n$ es continua en $A \subseteq \mathbb{R} \times \mathbb{R}^n$. Una ecuación de orden $n$ en forma normal, $y^{(n)} = g\bigl(x, y, y', \dots, y^{(n-1)}\bigr)$, con las condiciones iniciales $y(x_0) = c_0$, $y'(x_0) = c_1$, $\dots$, $y^{(n-1)}(x_0) = c_{n-1}$, se reduce a un sistema de primer orden con las incógnitas $y_1 = y$, $y_2 = y'$, $\dots$, $y_n = y^{(n-1)}$:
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
La función $y$ resuelve la ecuación de orden $n$ *si y solo si* $Y = \bigl(y, y', \dots, y^{(n-1)}\bigr)$ resuelve el sistema. Por tanto, los teoremas sobre los sistemas de primer orden valen para las ecuaciones de cualquier orden. Para la ecuación del péndulo $y'' = -\sin y$ con $y(0) = c_0$ y $y'(0) = c_1$ el sistema es $y_1' = y_2$, $y_2' = -\sin y_1$, es decir, $F(x, y_1, y_2) = (y_2, -\sin y_1)$ y $Y_0 = (c_0, c_1)$.
:::

::::teorema{#lemma-di-volterra titolo="Lema de Volterra: formulación integral"}
Sean $f : A \to \mathbb{R}$ continua, $I$ un intervalo que contiene a $x_0$ y $y : I \to \mathbb{R}$ una función con $(x, y(x)) \in A$ para todo $x \in I$. Las dos afirmaciones siguientes son equivalentes.

- La función $y$ es derivable en $I$ y resuelve el problema de Cauchy $y' = f(x, y)$, $y(x_0) = y_0$.
- La función $y$ es continua en $I$ y satisface la **ecuación integral de Volterra**
$$
y(x) = y_0 + \int_{x_0}^{x} f(t, y(t))\,dt \qquad \text{para todo } x \in I .
$$

La ecuación integral contiene la condición inicial y requiere solo la continuidad de $y$. Las soluciones del problema de Cauchy son, por tanto, los puntos fijos del operador que asocia a una función continua $u$ la función $y_0 + \displaystyle\int_{x_0}^{x} f(t, u(t))\,dt$, y esta lectura permite aplicar el teorema del punto fijo de Banach. Por ejemplo, el problema $y' = y$, $y(0) = 1$ es equivalente a $y(x) = 1 + \displaystyle\int_0^x y(t)\,dt$, y la función $e^x$ satisface la ecuación porque $1 + \displaystyle\int_0^x e^t\,dt = 1 + (e^x - 1) = e^x$.

:::dimostrazione
Sea $y$ una solución del problema de Cauchy. La función $y$ es derivable, luego continua, y la función $t \mapsto f(t, y(t))$ es continua en $I$ porque es una composición de funciones continuas. Puesto que $y'(t) = f(t, y(t))$, la derivada $y'$ es continua, y por la fórmula fundamental del cálculo integral
$$
y(x) - y(x_0) = \int_{x_0}^{x} y'(t)\,dt = \int_{x_0}^{x} f(t, y(t))\,dt .
$$
Puesto que $y(x_0) = y_0$, se obtiene la ecuación integral. Recíprocamente, sea $y$ continua en $I$ y solución de la ecuación integral. La función $t \mapsto f(t, y(t))$ es continua en $I$, por lo que, por el teorema fundamental del cálculo, la función integral $x \mapsto \displaystyle\int_{x_0}^{x} f(t, y(t))\,dt$ es derivable y su derivada en $x$ es igual a $f(x, y(x))$. Por tanto, $y$ es derivable y $y'(x) = f(x, y(x))$ para todo $x \in I$. Para $x = x_0$ la integral es nula, por lo que $y(x_0) = y_0$.
:::
::::

:::osservazione
El lema vale para los sistemas con la misma demostración. La función vectorial $Y$ resuelve $Y' = F(x, Y)$, $Y(x_0) = Y_0$ si y solo si es continua y $Y(x) = Y_0 + \displaystyle\int_{x_0}^{x} F(t, Y(t))\,dt$, donde la integral se calcula componente a componente.
:::

## Funciones lipschitzianas respecto de y

:::definizione{#lipschitz-rispetto-a-y titolo="Función lipschitziana respecto de y"}
Una función $f : A \to \mathbb{R}$, con $A \subseteq \mathbb{R}^2$, es **lipschitziana respecto de $y$** en $A$, uniformemente respecto de $x$, si existe una constante $L \geq 0$ tal que
$$
|f(x, y_1) - f(x, y_2)| \leq L\,|y_1 - y_2| \qquad \text{para todo } (x, y_1),\ (x, y_2) \in A .
$$
El número $L$ es una **constante de Lipschitz**. Si $A$ es abierto, $f$ es **localmente lipschitziana respecto de $y$** en $A$ si todo punto de $A$ es el centro de un rectángulo cerrado contenido en $A$ en el que $f$ es lipschitziana respecto de $y$, con una constante que puede depender del rectángulo. La condición compara los valores de $f$ en dos puntos con la misma abscisa. Los cocientes incrementales respecto de $y$ están, por tanto, acotados por $L$, con la misma constante para todos los valores de $x$. Por ejemplo, $f(x, y) = x^2 + 3y$ es lipschitziana respecto de $y$ en $\mathbb{R}^2$ con $L = 3$, porque $|f(x, y_1) - f(x, y_2)| = 3\,|y_1 - y_2|$.
:::

::::teorema{#criterio-derivata-parziale titolo="Criterio de la derivada parcial acotada"}
Sea $f$ definida en el rectángulo $R = [x_0 - a, x_0 + a] \times [y_0 - b, y_0 + b]$. Si la derivada parcial $\dfrac{\partial f}{\partial y}$ existe en todo punto de $R$ y satisface $\left|\dfrac{\partial f}{\partial y}(x, y)\right| \leq L$ en $R$, entonces $f$ es **lipschitziana respecto de $y$** en $R$ con constante $L$. En particular, si $f$ y $\dfrac{\partial f}{\partial y}$ son continuas en un abierto $A$, entonces $f$ es localmente lipschitziana respecto de $y$ en $A$. En efecto, en todo rectángulo cerrado contenido en $A$ la función continua $\left|\dfrac{\partial f}{\partial y}\right|$ tiene máximo por el teorema de Weierstrass, y este máximo es una constante de Lipschitz. En los ejercicios la hipótesis se verifica con este criterio, calculando $\dfrac{\partial f}{\partial y}$ y acotando superiormente su valor absoluto.

:::dimostrazione
Sean $(x, y_1)$ y $(x, y_2)$ dos puntos de $R$ con $y_1 < y_2$. La función de una variable $\varphi(y) = f(x, y)$ es derivable en el intervalo $[y_1, y_2]$, con $\varphi'(y) = \dfrac{\partial f}{\partial y}(x, y)$. Por el **teorema del valor medio** existe $\xi \in (y_1, y_2)$ tal que
$$
f(x, y_2) - f(x, y_1) = \frac{\partial f}{\partial y}(x, \xi)\,(y_2 - y_1) .
$$
Puesto que $(x, \xi) \in R$, el valor absoluto de la derivada es como máximo $L$, por lo que $|f(x, y_2) - f(x, y_1)| \leq L\,|y_2 - y_1|$.
:::
::::

:::esempio{titolo="Lipschitziana en un rectángulo, no en una franja"}
Sea $f(x, y) = x^2 + y^2$. En el rectángulo $[-1, 1] \times [-1, 1]$ se tiene $\left|\dfrac{\partial f}{\partial y}\right| = 2|y| \leq 2$, por lo que $f$ es lipschitziana respecto de $y$ con $L = 2$. En la franja $[-1, 1] \times \mathbb{R}$ el cociente
$$
\frac{|f(x, y) - f(x, 0)|}{|y - 0|} = |y|
$$
no está acotado, por lo que ninguna constante $L$ satisface la definición. La función es localmente lipschitziana respecto de $y$ en $\mathbb{R}^2$, pero no lo es globalmente.
:::

:::esempio{titolo="Lipschitziana sin ser derivable"}
La función $f(x, y) = |y|$ satisface $\bigl|\,|y_1| - |y_2|\,\bigr| \leq |y_1 - y_2|$ por la desigualdad triangular, por lo que es lipschitziana respecto de $y$ en $\mathbb{R}^2$ con $L = 1$, aunque no es derivable respecto de $y$ en los puntos con $y = 0$. El criterio de la derivada parcial es una condición *suficiente*, no necesaria.
:::

:::attenzione
Una función continua puede no ser lipschitziana. Para $f(x, y) = \sqrt{|y|}$ y $y > 0$ el cociente incremental entre los puntos $(x, y)$ y $(x, 0)$ es igual a
$$
\frac{\sqrt{y} - 0}{y - 0} = \frac{1}{\sqrt{y}} \xrightarrow[y \to 0^+]{} +\infty ,
$$
por lo que $f$ **no es lipschitziana** respecto de $y$ en ningún rectángulo que contenga puntos con $y = 0$. Lo mismo ocurre para $f(x, y) = y^{\frac{2}{3}}$, para la que el cociente es igual a $y^{-\frac{1}{3}}$. En un rectángulo contenido en el semiplano $y \geq c$, con $c > 0$, ambas funciones son lipschitzianas. Para la primera, en efecto, $\left|\dfrac{\partial f}{\partial y}\right| = \dfrac{1}{2\sqrt{y}} \leq \dfrac{1}{2\sqrt{c}}$.

::grafico{f="sqrt(abs(x));abs(x)" legenda="f = \sqrt{|y|};f = |y|" nomi="y,f" xmin=-2 xmax=2 ymin=-0.4 ymax=2 uguale=1 titolo="$\sqrt{|y|}$ (en color) tiene tangente vertical en $y = 0$, por lo que sus cocientes incrementales no están acotados; $|y|$ (discontinua) tiene un punto anguloso, pero sus cocientes incrementales están comprendidos entre $-1$ y $1$"}
:::

## Teorema de existencia y unicidad local

:::richiamo{titolo="Teorema del punto fijo de Banach"}
Sean $(X, d)$ un espacio métrico completo y $T : X \to X$ una función tal que $d(T(x), T(y)) \leq L\,d(x, y)$ para todo $x, y \in X$, con $L \in [0, 1)$. Entonces $T$ tiene un único punto fijo $x^* \in X$, y para todo $x_0 \in X$ las iteradas $x_{n+1} = T(x_n)$ convergen a $x^*$.
:::

:::richiamo{titolo="Completitud del espacio de las funciones continuas"}
El espacio $C([\alpha, \beta])$ de las funciones continuas en $[\alpha, \beta]$, con la distancia del supremo $d_\infty(u, v) = \|u - v\|_\infty = \displaystyle\max_{[\alpha, \beta]} |u - v|$, es un espacio métrico completo. Un subconjunto cerrado de un espacio métrico completo, con la misma distancia, es completo.
:::

::::teorema{#cauchy-lipschitz titolo="Teorema de Cauchy-Lipschitz: existencia y unicidad local"}
Sea $f$ continua en el rectángulo $R = [x_0 - a, x_0 + a] \times [y_0 - b, y_0 + b]$ y lipschitziana respecto de $y$ en $R$ con constante $L$. Sean $M = \displaystyle\max_R |f|$ y $\delta > 0$ un número tal que
$$
\begin{cases}
\delta \leq a \\[4pt]
M\delta \leq b \\[4pt]
L\delta < 1
\end{cases}
$$
Entonces el problema de Cauchy $y' = f(x, y)$, $y(x_0) = y_0$ tiene **una y solo una solución** definida en el intervalo $I_\delta = [x_0 - \delta, x_0 + \delta]$. Si $M > 0$, las dos primeras condiciones equivalen a $\delta \leq \min\left\{a, \dfrac{b}{M}\right\}$. La primera condición mantiene $x$ dentro de la base del rectángulo. La segunda mantiene la gráfica dentro del rectángulo, porque una solución tiene pendiente $|y'| \leq M$ y, por tanto, en $I_\delta$ se aleja de $y_0$ como máximo $M\delta$. La tercera hace que el operador integral sea una contracción. El teorema, llamado también teorema de Picard-Lindelöf, asegura que el problema tiene sentido antes de cualquier cálculo y proporciona un intervalo explícito en el que la solución existe.

:::dimostrazione
El problema se escribe como una ecuación de punto fijo para un operador integral, al que se aplica el **teorema del punto fijo de Banach**.

*Primer paso, el espacio.* Sea $X$ el conjunto de las funciones $u \in C(I_\delta)$ tales que $|u(x) - y_0| \leq b$ para todo $x \in I_\delta$, con la distancia $d_\infty$. El conjunto $X$ contiene la función constante $y_0$. Si una sucesión $(u_n)$ de elementos de $X$ converge uniformemente a $u$, entonces para todo $x$ se pasa al límite en la desigualdad $|u_n(x) - y_0| \leq b$ y se obtiene $|u(x) - y_0| \leq b$. Por tanto, $X$ es cerrado en $C(I_\delta)$ y, en consecuencia, es completo. Puesto que $\delta \leq a$, la gráfica de toda $u \in X$ está contenida en $R$.

*Segundo paso, el operador.* Para $u \in X$ se define
$$
(Tu)(x) = y_0 + \int_{x_0}^{x} f(t, u(t))\,dt , \qquad x \in I_\delta .
$$
La función $t \mapsto f(t, u(t))$ es continua en $I_\delta$, por lo que $Tu$ es continua. Además, puesto que $|f| \leq M$ en $R$ y $M\delta \leq b$,
$$
|(Tu)(x) - y_0| \leq \left| \int_{x_0}^{x} |f(t, u(t))|\,dt \right| \leq M\,|x - x_0| \leq M\delta \leq b .
$$
Por tanto, $Tu \in X$, es decir, $T$ aplica $X$ en sí mismo.

*Tercer paso, la contracción.* Sean $u, v \in X$ y $x \in I_\delta$. Puesto que $f$ es lipschitziana respecto de $y$ en $R$,
$$
\begin{aligned}
|(Tu)(x) - (Tv)(x)|
&\leq \left| \int_{x_0}^{x} |f(t, u(t)) - f(t, v(t))|\,dt \right| \\[4pt]
&\leq L \left| \int_{x_0}^{x} |u(t) - v(t)|\,dt \right| \\[4pt]
&\leq L\,|x - x_0|\,\|u - v\|_\infty \leq L\delta\,\|u - v\|_\infty .
\end{aligned}
$$
Tomando el máximo sobre $x \in I_\delta$ se obtiene $d_\infty(Tu, Tv) \leq L\delta\,d_\infty(u, v)$. Puesto que $L\delta < 1$, el operador $T$ es una contracción con constante $L\delta$, donde $L$ es la constante de Lipschitz de $f$.

*Cuarto paso, la conclusión.* Por el teorema del punto fijo de Banach, $T$ tiene un único punto fijo $y \in X$. Una función definida en $I_\delta$ con la gráfica en $R$ pertenece a $X$ si y solo si es continua. Por el **lema de Volterra**, una función así es solución del problema de Cauchy si y solo si es un punto fijo de $T$ en $X$. Por tanto, el punto fijo $y$ es una solución, y es la única.
:::
::::

::::teorema{#intervallo-di-esistenza titolo="El intervalo de existencia no depende de la constante de Lipschitz"}
Bajo las hipótesis del teorema de Cauchy-Lipschitz, la conclusión vale para todo $\delta > 0$ que satisfaga solo las condiciones $\delta \leq a$ y $M\delta \leq b$. En particular, si $M > 0$, la solución existe y es única en el intervalo $I_\delta$ con
$$
\delta = \min\left\{a, \frac{b}{M}\right\} .
$$
La condición $L\delta < 1$ sirve solo para obtener una contracción respecto de la distancia del supremo. La demostración la elimina midiendo las funciones con una distancia ponderada.

:::dimostrazione
Si $L = 0$ la condición $L\delta < 1$ se satisface, y la conclusión es el teorema anterior. Sea $L > 0$. En el mismo conjunto $X$ se considera la distancia ponderada
$$
d_*(u, v) = \max_{x \in I_\delta} \, e^{-2L|x - x_0|}\,|u(x) - v(x)| .
$$
Las propiedades de una distancia se deducen de las del valor absoluto, porque el peso es positivo. Puesto que $e^{-2L\delta} \leq e^{-2L|x - x_0|} \leq 1$ en $I_\delta$, se tiene
$$
e^{-2L\delta}\,d_\infty(u, v) \leq d_*(u, v) \leq d_\infty(u, v) .
$$
Una sucesión de Cauchy respecto de $d_*$ es, por tanto, una sucesión de Cauchy respecto de $d_\infty$, por lo que converge en $(X, d_\infty)$ a una función $u \in X$, y por la segunda desigualdad converge a $u$ también respecto de $d_*$. Por tanto, $(X, d_*)$ es completo. Los dos primeros pasos de la demostración anterior no utilizan la condición $L\delta < 1$, por lo que $T$ aplica $X$ en sí mismo. Sean $u, v \in X$. De la definición de $d_*$ se deduce que $|u(t) - v(t)| \leq e^{2L|t - x_0|}\,d_*(u, v)$ y, por tanto,
$$
\begin{aligned}
|(Tu)(x) - (Tv)(x)|
&\leq L \left| \int_{x_0}^{x} |u(t) - v(t)|\,dt \right| \\[4pt]
&\leq L\,d_*(u, v) \left| \int_{x_0}^{x} e^{2L|t - x_0|}\,dt \right| \\[4pt]
&= L\,d_*(u, v)\,\frac{e^{2L|x - x_0|} - 1}{2L}
\leq \frac{1}{2}\,e^{2L|x - x_0|}\,d_*(u, v) .
\end{aligned}
$$
Multiplicando por $e^{-2L|x - x_0|}$ y tomando el máximo sobre $I_\delta$ se obtiene $d_*(Tu, Tv) \leq \dfrac{1}{2}\,d_*(u, v)$. Por tanto, $T$ es una contracción con constante $\dfrac{1}{2}$ en el espacio completo $(X, d_*)$, y el cuarto paso de la demostración anterior da la conclusión.
:::
::::

:::esempio{titolo="Cálculo del intervalo de existencia"}
Para el problema $y' = x^2 + y^2$, $y(0) = 0$ se elige el rectángulo $R = [-1, 1] \times [-1, 1]$, es decir, $a = b = 1$. El máximo de $|f|$ se alcanza en los vértices y vale $M = 2$; además $\left|\dfrac{\partial f}{\partial y}\right| = 2|y| \leq 2$, por lo que $L = 2$. Las condiciones $\delta \leq 1$ y $2\delta \leq 1$ dan $\delta = \min\left\{1, \dfrac{1}{2}\right\} = \dfrac{1}{2}$ y, por tanto, la solución **existe y es única** en $\left[-\dfrac{1}{2}, \dfrac{1}{2}\right]$. Con $\delta = \dfrac{1}{2}$ se tiene $L\delta = 1$, por lo que el teorema de Cauchy-Lipschitz se aplica para todo $\delta < \dfrac{1}{2}$, mientras que el valor $\delta = \dfrac{1}{2}$ queda cubierto por el teorema sobre el intervalo de existencia. Con un rectángulo de semialtura $b$ y $a = 1$ se tiene $M = 1 + b^2$ y $\dfrac{b}{M} = \dfrac{b}{1 + b^2} \leq \dfrac{1}{2}$, con igualdad para $b = 1$. Por tanto, con $a = 1$, ninguna otra semialtura da un intervalo más amplio. Un rectángulo con una base distinta puede dar un valor mayor de $\delta$.

::grafico{f="(abs(x)<=1)?(x^3/3+x^7/63):NaN;2*x;-2*x" legenda="y = y₂(x), segunda iterada de Picard;y = 2x;y = -2x" area="2*abs(x);-2*abs(x);-0.5;0.5" linee="-1,-1 1,-1 1,1 -1,1 -1,-1" segmenti="0.5,-1,0.5,1;-0.5,-1,-0.5,1" etichette="0.58,0.84,x = δ;-0.98,0.84,x = −δ;1.1,1.12,R" xmin=-1.7 xmax=1.7 ymin=-1.45 ymax=1.45 uguale=1 titolo="El rectángulo $R$ con $a = b = 1$ y las rectas de pendiente $\pm M = \pm 2$: la gráfica de la solución permanece en la región coloreada, que sale de $R$ en $|x| = \dfrac{b}{M} = \dfrac{1}{2}$"}
:::

:::osservazione
El teorema se utiliza habitualmente en dos formas. Si $f$ es continua y localmente lipschitziana respecto de $y$ en un abierto $A$, en particular si $f$ y $\dfrac{\partial f}{\partial y}$ son continuas en $A$, entonces para todo $(x_0, y_0) \in A$ existe $\delta > 0$ tal que el problema de Cauchy tiene una y solo una solución en $I_\delta$. En efecto, el teorema se aplica en un rectángulo centrado en $(x_0, y_0)$ contenido en $A$. Este es el enunciado utilizado en el capítulo sobre ecuaciones diferenciales. Para los sistemas $Y' = F(x, Y)$ valen el mismo enunciado y la misma demostración, con la norma euclídea de $\mathbb{R}^n$ en lugar del valor absoluto y con la hipótesis $\|F(x, Y_1) - F(x, Y_2)\| \leq L\,\|Y_1 - Y_2\|$, que se satisface localmente cuando las derivadas parciales de $F$ respecto de $y_1, \dots, y_n$ son continuas. Para el péndulo, $F(x, y_1, y_2) = (y_2, -\sin y_1)$ satisface la hipótesis con $L = 1$, porque $|\sin y_1 - \sin z_1| \leq |y_1 - z_1|$; por tanto, la ecuación $y'' = -\sin y$ tiene una única solución para cada elección de $y(0)$ y $y'(0)$.
:::

## Iteradas de Picard

:::definizione{#iterate-di-picard titolo="Iteradas de Picard"}
Las **iteradas de Picard** del problema $y' = f(x, y)$, $y(x_0) = y_0$ son las funciones definidas por recurrencia mediante
$$
y_0(x) = y_0 , \qquad
y_{n+1}(x) = y_0 + \int_{x_0}^{x} f(t, y_n(t))\,dt .
$$
La primera es la función constante igual al valor inicial, y cada una de las siguientes es $y_{n+1} = T(y_n)$, donde $T$ es el operador de la demostración del teorema de Cauchy-Lipschitz. Por el teorema del punto fijo de Banach, bajo las hipótesis del teorema las iteradas convergen a la solución en la distancia de $X$, es decir, **uniformemente** en $I_\delta$. Las iteradas dan un procedimiento constructivo, porque cada paso requiere solo el cálculo de una integral, incluso cuando la ecuación no se puede resolver en forma cerrada.
:::

:::esempio{titolo="Iteradas que reconstruyen la exponencial"}
Para el problema $y' = y$, $y(0) = 1$ se tiene $f(t, y) = y$ y
$$
\begin{aligned}
y_0(x) &= 1 \\[4pt]
y_1(x) &= 1 + \int_0^x 1\,dt = 1 + x \\[4pt]
y_2(x) &= 1 + \int_0^x (1 + t)\,dt = 1 + x + \frac{x^2}{2} \\[4pt]
y_3(x) &= 1 + \int_0^x \left(1 + t + \frac{t^2}{2}\right) dt = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}
\end{aligned}
$$
Por inducción, $y_n(x) = \displaystyle\sum_{k=0}^{n} \frac{x^k}{k!}$, el polinomio de Taylor de orden $n$ de $e^x$. Por tanto, las iteradas convergen a la solución $y(x) = e^x$.

::grafico{f="exp(x);1+x;1+x+x^2/2" legenda="y = e^x;y = y_1(x);y = y_2(x)" xmin=-2 xmax=2 ymin=-1 ymax=6 punti="0,1,pieno" titolo="La solución $e^x$ (en color) con las iteradas $y_1(x) = 1 + x$ (discontinua) y $y_2(x) = 1 + x + \dfrac{x^2}{2}$ (en rojo): cerca de $x_0 = 0$ las iteradas casi coinciden con la solución"}
:::

:::esempio{titolo="Iteradas para una ecuación no resoluble en forma cerrada"}
Para el problema $y' = x^2 + y^2$, $y(0) = 0$ se tiene $y_0(x) = 0$ y
$$
\begin{aligned}
y_1(x) &= \int_0^x t^2\,dt = \frac{x^3}{3} \\[4pt]
y_2(x) &= \int_0^x \left(t^2 + \frac{t^6}{9}\right) dt = \frac{x^3}{3} + \frac{x^7}{63} \\[4pt]
y_3(x) &= \int_0^x \left[t^2 + \left(\frac{t^3}{3} + \frac{t^7}{63}\right)^{2}\right] dt
= \frac{x^3}{3} + \frac{x^7}{63} + \frac{2x^{11}}{2079} + \frac{x^{15}}{59535}
\end{aligned}
$$
La solución no se puede expresar mediante funciones elementales, pero las iteradas la aproximan en el intervalo $\left[-\dfrac{1}{2}, \dfrac{1}{2}\right]$ garantizado por el teorema. En $x = \dfrac{1}{2}$ se obtiene $y_1 \approx 0{,}041667$, $y_2 \approx 0{,}041791$ y $y_3 \approx 0{,}041791$. A partir de la segunda iterada el valor redondeado a la sexta cifra decimal ya no cambia.
:::

## Teorema de Peano y embudo de Peano

:::teorema{#teorema-di-peano titolo="Teorema de Peano"}
Sea $f$ continua en el rectángulo $R = [x_0 - a, x_0 + a] \times [y_0 - b, y_0 + b]$, con $M = \displaystyle\max_R |f| > 0$, y sea $\delta = \min\left\{a, \dfrac{b}{M}\right\}$. Entonces el problema de Cauchy $y' = f(x, y)$, $y(x_0) = y_0$ tiene **al menos una solución** definida en $I_\delta$. La sola continuidad de $f$ garantiza, por tanto, la existencia, pero no la unicidad. La demostración requiere un teorema de compacidad en el espacio de las funciones continuas, el teorema de Ascoli-Arzelà, y no se desarrolla aquí.
:::

::::teorema{#pennello-di-peano titolo="Embudo de Peano"}
Las soluciones definidas en $\mathbb{R}$ del problema de Cauchy $y' = 2\sqrt{|y|}$, $y(0) = 0$ son exactamente las funciones
$$
y_{\alpha, \beta}(x) =
\begin{cases}
-(x - \alpha)^2 & \text{si } x < \alpha \\[4pt]
0 & \text{si } \alpha \leq x \leq \beta \\[4pt]
(x - \beta)^2 & \text{si } x > \beta
\end{cases}
\qquad \text{con } -\infty \leq \alpha \leq 0 \leq \beta \leq +\infty ,
$$
donde la primera rama no aparece si $\alpha = -\infty$ y la tercera no aparece si $\beta = +\infty$. La función $f(x, y) = 2\sqrt{|y|}$ es continua, pero no es lipschitziana respecto de $y$ cerca de $y = 0$, y por el origen pasan infinitas soluciones: la solución nula ($\alpha = -\infty$, $\beta = +\infty$), la función $x|x|$ ($\alpha = \beta = 0$) y todas las que permanecen nulas en un intervalo $[\alpha, \beta]$ antes de abandonar el eje $x$. El conjunto de sus gráficas es el **embudo de Peano**.

:::dimostrazione
Toda $y_{\alpha, \beta}$ es una solución. Para $x > \beta$ se tiene $y' = 2(x - \beta) = 2\sqrt{(x - \beta)^2} = 2\sqrt{|y|}$, porque $x - \beta > 0$. Para $x < \alpha$ se tiene $y' = -2(x - \alpha) = 2(\alpha - x) = 2\sqrt{(x - \alpha)^2} = 2\sqrt{|y|}$, porque $\alpha - x > 0$. En $[\alpha, \beta]$ ambos miembros son nulos. En los puntos $\alpha$ y $\beta$ las derivadas por la derecha y por la izquierda valen $0$, por lo que la función es derivable y la ecuación se satisface. Por último, $y_{\alpha, \beta}(0) = 0$, porque $\alpha \leq 0 \leq \beta$.

Recíprocamente, sea $y$ una solución en $\mathbb{R}$. Puesto que $y' = 2\sqrt{|y|} \geq 0$, la función $y$ es creciente en sentido amplio. El conjunto de los puntos en los que $y$ se anula contiene a $0$, es un intervalo por la monotonía y es cerrado por la continuidad, por lo que es un intervalo $[\alpha, \beta]$ con $-\infty \leq \alpha \leq 0 \leq \beta \leq +\infty$. Sea $\beta < +\infty$. Para $x > \beta$ se tiene $y(x) > 0$, porque $y$ es creciente en sentido amplio y no se anula fuera de $[\alpha, \beta]$. Por tanto,
$$
\frac{d}{dx}\sqrt{y(x)} = \frac{y'(x)}{2\sqrt{y(x)}} = 1 ,
$$
y, en consecuencia, $\sqrt{y(x)} = x - c$ en $(\beta, +\infty)$ para alguna constante $c$. Cuando $x \to \beta^+$ el primer miembro tiende a $\sqrt{y(\beta)} = 0$, por lo que $c = \beta$ y $y(x) = (x - \beta)^2$. Sea $\alpha > -\infty$. Para $x < \alpha$ se tiene $y(x) < 0$ y
$$
\frac{d}{dx}\sqrt{-y(x)} = \frac{-y'(x)}{2\sqrt{-y(x)}} = -1 ,
$$
por lo que $\sqrt{-y(x)} = c - x$ en $(-\infty, \alpha)$. Cuando $x \to \alpha^-$ se obtiene $c = \alpha$, es decir, $y(x) = -(x - \alpha)^2$. Por tanto, $y = y_{\alpha, \beta}$.
:::
::::

:::esempio{titolo="Tres soluciones del embudo"}
Las elecciones $(\alpha, \beta) = (0, 0)$, $(-1, 1)$ y $\left(-\dfrac{1}{2}, 2\right)$ dan tres soluciones distintas del mismo problema de Cauchy. Todas pasan por el origen con pendiente nula.

::grafico{f="x*abs(x);max(x-1,0)^2-max(-1-x,0)^2;max(x-2,0)^2-max(-0.5-x,0)^2" legenda="\alpha = \beta = 0;\alpha = -1,\ \beta = 1;\alpha = -\tfrac{1}{2},\ \beta = 2" punti="0,0,pieno" xmin=-3 xmax=4 ymin=-4.5 ymax=4.5 titolo="Embudo de Peano para $y' = 2\sqrt{|y|}$, $y(0) = 0$: cada solución permanece sobre el eje $x$ en el intervalo $[\alpha, \beta]$ y lo abandona a lo largo de un arco de parábola"}
:::

## Consecuencias de la unicidad

::::teorema{#soluzioni-non-si-incontrano titolo="Dos soluciones distintas no se encuentran"}
Sea $f$ continua y localmente lipschitziana respecto de $y$ en un abierto $A$, y sean $y$ y $z$ dos soluciones de la ecuación $y' = f(x, y)$ definidas en el mismo intervalo $I$. Si $y(x_1) = z(x_1)$ en un punto $x_1 \in I$, entonces $y(x) = z(x)$ para **todo** $x \in I$. De forma equivalente, las gráficas de dos soluciones distintas no tienen puntos en común. El teorema es la herramienta del estudio cualitativo, porque la gráfica de cada solución conocida separa el dominio en regiones que las demás soluciones no abandonan.

:::dimostrazione
Supóngase, por reducción al absurdo, que existe $x_2 \in I$ con $y(x_2) \neq z(x_2)$; se trata el caso $x_2 > x_1$, ya que el otro es análogo. Sea $s$ el supremo de los puntos $x \in [x_1, x_2]$ tales que $y = z$ en $[x_1, x]$. Las dos funciones coinciden en $[x_1, s)$, por lo que por continuidad $y(s) = z(s)$; este valor se denota por $y_s$. Puesto que $y(x_2) \neq z(x_2)$, se tiene $s < x_2$. El punto $(s, y_s)$ pertenece a $A$, por lo que es el centro de un rectángulo $R \subseteq A$, de semilados $a$ y $b$, en el que $f$ es lipschitziana respecto de $y$ con una constante $L$. Por la continuidad de $y$ y de $z$ en $s$ existe $\delta > 0$ tal que $\delta \leq a$, $s + \delta \leq x_2$, $L\delta < 1$ y
$$
|y(x) - y_s| \leq b , \qquad |z(x) - y_s| \leq b \qquad \text{para todo } x \in [s, s + \delta] .
$$
En este intervalo las gráficas de $y$ y de $z$ están contenidas en $R$. Por el **lema de Volterra** con punto inicial $s$, para todo $x \in [s, s + \delta]$ se tiene
$$
|y(x) - z(x)| = \left| \int_s^x \bigl[f(t, y(t)) - f(t, z(t))\bigr]\,dt \right| \leq L \int_s^x |y(t) - z(t)|\,dt \leq L\delta\,m ,
$$
donde $m$ es el máximo de $|y - z|$ en $[s, s + \delta]$. Tomando el máximo del primer miembro se obtiene $m \leq L\delta\,m$, es decir, $(1 - L\delta)\,m \leq 0$. Puesto que $L\delta < 1$, se deduce que $m = 0$. Por tanto, $y = z$ en $[x_1, s + \delta]$, lo que contradice la definición de $s$.
:::
::::

:::proposizione{#soluzioni-costanti-barriere titolo="Soluciones constantes como barreras"}
Si $f(x, c) = 0$ para todo $x$, la función constante $y(x) = c$ es una solución de la ecuación $y' = f(x, y)$. Bajo las hipótesis del teorema anterior, una solución $y$ con $y(x_0) > c$ satisface $y(x) > c$ en todo su intervalo de definición. En efecto, si $y(x_1) \leq c$ en un punto $x_1$, por el teorema de Bolzano existiría un punto en el que $y$ vale $c$, y entonces $y$ coincidiría con la solución constante, en contra de la hipótesis $y(x_0) > c$. Lo mismo vale con las desigualdades opuestas. Para la ecuación logística $y' = y(1 - y)$ las soluciones constantes son $y = 0$ y $y = 1$. Una solución con $y(0) \in (0, 1)$ satisface, por tanto, $0 < y(x) < 1$ para todo $x$ y, en consecuencia, $y' = y(1 - y) > 0$. La solución es, por tanto, **creciente**, y esta información se obtiene sin resolver la ecuación.

::grafico{f="1/(1+3*exp(-x));1/(1+exp(-x)/3);1/(1+19*exp(-x))" legenda="y(0) = \tfrac{1}{4};y(0) = \tfrac{3}{4};y(0) = \tfrac{1}{20}" asintoti="y=1" xmin=-5 xmax=7 ymin=-0.3 ymax=1.4 titolo="Tres soluciones de $y' = y(1 - y)$ con valor inicial en $(0, 1)$: permanecen en la franja comprendida entre las soluciones constantes $y = 0$ y $y = 1$ (discontinuas) y son crecientes"}
:::

:::attenzione
Sin unicidad las soluciones constantes no son barreras. Para la ecuación $y' = 2\sqrt{|y|}$ la función nula es una solución constante, pero la solución $y = x|x|$ la encuentra en el origen y pasa de valores negativos a valores positivos. Antes de utilizar una solución constante como barrera, se verifica que $f$ es localmente lipschitziana respecto de $y$.
:::

## Prolongación y solución maximal

:::definizione{#soluzione-massimale titolo="Prolongación, solución maximal, intervalo maximal"}
Sean $y : I \to \mathbb{R}$ y $\tilde{y} : J \to \mathbb{R}$ dos soluciones del mismo problema de Cauchy. La solución $\tilde{y}$ es una **prolongación** de $y$ si $I$ está estrictamente contenido en $J$ y $\tilde{y} = y$ en $I$. Una solución es **maximal** si no tiene prolongaciones, y su intervalo de definición es el **intervalo maximal** de existencia. El teorema local proporciona una solución en un intervalo pequeño; la solución maximal es la definida en el intervalo más amplio posible. Para el problema $y' = y^2$, $y(0) = 1$ la función $\dfrac{1}{1 - x}$ restringida a $\left(-\dfrac{1}{2}, \dfrac{1}{2}\right)$ es una solución, y la misma fórmula en $(-\infty, 1)$ es una prolongación suya. Esta última es maximal, porque tiende a $+\infty$ cuando $x \to 1^-$ y, por tanto, no se puede prolongar con continuidad al punto $x = 1$.
:::

::::teorema{#esistenza-soluzione-massimale titolo="Existencia y unicidad de la solución maximal"}
Sea $f$ continua y localmente lipschitziana respecto de $y$ en un abierto $A$. Para todo $(x_0, y_0) \in A$ el problema de Cauchy tiene **una única solución maximal**. Su intervalo de definición es abierto y se denota por $(x_-, x_+)$. Cualquier otra solución del mismo problema es una restricción de la solución maximal. En los ejercicios la solución maximal es la que se obtiene de la solución general tomando el mayor intervalo que contiene a $x_0$ en el que la fórmula define una función derivable con la gráfica en $A$.

:::dimostrazione
Se consideran todas las soluciones del problema; existe al menos una por el teorema de Cauchy-Lipschitz. Dos de ellas, definidas en $J$ y en $K$, son soluciones en el intervalo $J \cap K$ y tienen el mismo valor en $x_0$, por lo que coinciden en $J \cap K$ porque **dos soluciones distintas no se encuentran**. Sea $I_{\max}$ la unión de todos los intervalos de definición, que es un intervalo porque todos contienen a $x_0$. Se define $y(x)$ como el valor común en $x$ de las soluciones definidas en $x$. Sea $[c, d] \subseteq I_{\max}$ un intervalo que contiene a $x_0$. La función $y$ coincide en $[c, x_0]$ con una solución y en $[x_0, d]$ con otra, por lo que es continua en $[c, d]$ y satisface la ecuación integral de Volterra en todo punto de $[c, d]$. Por el lema de Volterra, $y$ es una solución en $[c, d]$, luego en $I_{\max}$. Toda solución es una restricción de $y$ por construcción, por lo que $y$ es maximal y es la única solución maximal.

Queda por demostrar que $I_{\max}$ es abierto. Supóngase, por reducción al absurdo, que el extremo derecho $x_+$ pertenece a $I_{\max}$. El punto $(x_+, y(x_+))$ pertenece a $A$, por lo que por el teorema de Cauchy-Lipschitz existe una solución $z$ de la ecuación, definida en $[x_+ - \delta, x_+ + \delta]$, con $z(x_+) = y(x_+)$. Reduciendo $\delta$ se puede suponer $x_+ - \delta \in I_{\max}$. Las soluciones $y$ y $z$ coinciden en $x_+$, por lo que coinciden en $[x_+ - \delta, x_+]$. La función igual a $y$ en $I_{\max}$ y a $z$ en $(x_+, x_+ + \delta]$ es entonces derivable y resuelve la ecuación, es decir, es una prolongación de $y$, lo que contradice la maximalidad. El mismo razonamiento vale para el extremo izquierdo.
:::
::::

::::teorema{#comportamento-agli-estremi titolo="Comportamiento en los extremos del intervalo maximal"}
Sea $f$ continua y localmente lipschitziana respecto de $y$ en la franja $S = (c, d) \times \mathbb{R}$, con $-\infty \leq c < d \leq +\infty$, y sea $y$ una solución maximal, definida en $(x_-, x_+)$. Si $x_+ < d$, entonces $y$ **no está acotada** en $[x_0, x_+)$. Si $x_- > c$, entonces $y$ no está acotada en $(x_-, x_0]$. En forma contrarrecíproca, el teorema afirma que una solución que permanece acotada está definida en todo el intervalo $(c, d)$.

:::dimostrazione
Supóngase, por reducción al absurdo, que $x_+ < d$ y que $|y(x)| \leq K$ para todo $x \in [x_0, x_+)$. El rectángulo $Q = [x_0, x_+] \times [-K, K]$ está contenido en $S$, y sea $M_Q$ el máximo de $|f|$ en $Q$. La función $h(x) = y(x) + M_Q\,x$ tiene derivada $h'(x) = f(x, y(x)) + M_Q \geq 0$ en $[x_0, x_+)$, por lo que es creciente en sentido amplio, y está acotada. Por tanto, $h$ tiene límite finito cuando $x \to x_+^-$, y lo mismo vale para $y(x) = h(x) - M_Q\,x$; sea $\ell$ el límite de $y$. Se prolonga $y$ poniendo $y(x_+) = \ell$. La función prolongada es continua en $(x_-, x_+]$ y para $x < x_+$ satisface la ecuación integral de Volterra. Cuando $x \to x_+^-$ ambos miembros de la ecuación tienen límite, porque la función $t \mapsto f(t, y(t))$ es continua en $[x_0, x_+]$; por tanto, la ecuación integral vale también en $x_+$. Por el **lema de Volterra**, la función prolongada es una solución en $(x_-, x_+]$, es decir, una prolongación de $y$, lo que contradice la maximalidad. El caso del extremo $x_-$ es análogo.
:::
::::

:::osservazione
Si el dominio de $f$ no es una franja, la solución maximal puede permanecer acotada incluso cuando su intervalo es acotado. En ese caso la gráfica se acerca a la frontera del dominio. Para el problema $y' = -\dfrac{x}{y}$, $y(0) = 1$, con $f$ definida en el semiplano $y > 0$, la solución maximal es $y(x) = \sqrt{1 - x^2}$ en $(-1, 1)$, y cuando $x \to \pm 1$ tiende a $0$, es decir, a la frontera del semiplano. En general, la gráfica de una solución maximal acaba saliendo de todo conjunto cerrado y acotado contenido en el abierto $A$.
:::

## Lema de Gronwall

::::teorema{#lemma-di-gronwall titolo="Lema de Gronwall"}
Sean $I$ un intervalo, $x_0 \in I$, $u : I \to \mathbb{R}$ una función continua con $u \geq 0$, y $C \geq 0$, $L \geq 0$ dos constantes. Si
$$
u(x) \leq C + L \left| \int_{x_0}^{x} u(t)\,dt \right| \qquad \text{para todo } x \in I ,
$$
entonces
$$
u(x) \leq C\,e^{L|x - x_0|} \qquad \text{para todo } x \in I .
$$
En particular, si $C = 0$ entonces $u$ es idénticamente nula. El lema transforma una desigualdad en la que $u$ aparece en ambos miembros en una cota superior explícita. Por ejemplo, de $u(x) \leq 2 + 3\displaystyle\int_0^x u(t)\,dt$ para $x \geq 0$ se deduce que $u(x) \leq 2e^{3x}$, y la función $u(x) = 2e^{3x}$ satisface la hipótesis con el signo de igualdad, por lo que la cota superior no se puede mejorar.

:::dimostrazione
Sea $x \geq x_0$. La función
$$
v(x) = C + L \int_{x_0}^{x} u(t)\,dt
$$
es derivable con $v'(x) = L\,u(x)$. Por hipótesis $u \leq v$, por lo que $v' \leq L\,v$, y
$$
\frac{d}{dx}\Bigl[ e^{-L(x - x_0)}\,v(x) \Bigr] = e^{-L(x - x_0)}\,\bigl( v'(x) - L\,v(x) \bigr) \leq 0 .
$$
La función $e^{-L(x - x_0)}\,v(x)$ es, por tanto, decreciente en sentido amplio, y su valor en $x$ es como máximo su valor en $x_0$, que es $v(x_0) = C$. Se deduce que $u(x) \leq v(x) \leq C\,e^{L(x - x_0)}$. Sea ahora $x \leq x_0$. La función $w(s) = u(x_0 - s)$, definida para los valores $s \geq 0$ con $x_0 - s \in I$, es continua y no negativa. Con la sustitución $t = x_0 - \sigma$ se tiene
$$
\left| \int_{x_0}^{x_0 - s} u(t)\,dt \right| = \int_{x_0 - s}^{x_0} u(t)\,dt = \int_0^s w(\sigma)\,d\sigma ,
$$
por lo que $w(s) \leq C + L \displaystyle\int_0^s w(\sigma)\,d\sigma$. Por el caso ya demostrado, con punto inicial $0$, se obtiene $w(s) \leq C\,e^{Ls}$, es decir, $u(x) \leq C\,e^{L(x_0 - x)}$.
:::
::::

## Existencia global y explosión en tiempo finito

::::teorema{#esistenza-globale titolo="Teorema de existencia global"}
Sea $f$ continua y localmente lipschitziana respecto de $y$ en la franja $S = (c, d) \times \mathbb{R}$. Si para todo intervalo $[c', d'] \subset (c, d)$ existen dos constantes $K_1, K_2 \geq 0$ tales que
$$
|f(x, y)| \leq K_1 + K_2\,|y| \qquad \text{para todo } x \in [c', d'] \text{ y todo } y \in \mathbb{R} ,
$$
entonces toda solución maximal está definida en **todo** el intervalo $(c, d)$. La hipótesis, llamada *crecimiento a lo sumo lineal*, se satisface en particular si $f$ está acotada en toda franja $[c', d'] \times \mathbb{R}$, o si $f$ es lipschitziana respecto de $y$ en toda franja de ese tipo con una constante $L$. En este segundo caso, en efecto, $|f(x, y)| \leq |f(x, 0)| + L\,|y|$, y $|f(x, 0)|$ tiene máximo en $[c', d']$. Por ejemplo, $f(x, y) = x \sin y$ satisface $|f(x, y)| \leq |x|$, por lo que todas las soluciones de $y' = x \sin y$ están definidas en $\mathbb{R}$.

:::dimostrazione
Supóngase, por reducción al absurdo, que $x_+ < d$. Se aplica la hipótesis al intervalo $[x_0, x_+]$. Por el lema de Volterra, para todo $x \in [x_0, x_+)$
$$
|y(x)| \leq |y_0| + \int_{x_0}^{x} \bigl( K_1 + K_2\,|y(t)| \bigr)\,dt
\leq |y_0| + K_1 (x_+ - x_0) + K_2 \int_{x_0}^{x} |y(t)|\,dt .
$$
Por el **lema de Gronwall**, aplicado a $u = |y|$ en el intervalo $[x_0, x_+)$ con $C = |y_0| + K_1(x_+ - x_0)$ y $L = K_2$,
$$
|y(x)| \leq \bigl( |y_0| + K_1 (x_+ - x_0) \bigr)\,e^{K_2 (x_+ - x_0)} \qquad \text{para todo } x \in [x_0, x_+) .
$$
Por tanto, $y$ está acotada en $[x_0, x_+)$, lo que contradice el teorema sobre el comportamiento en los extremos. En consecuencia, $x_+ = d$, y del mismo modo $x_- = c$.
:::
::::

::::teorema{#caso-lineare titolo="Ecuaciones lineales: existencia global"}
Sean $a(x)$ y $b(x)$ continuas en el intervalo $(c, d)$. Para todo $x_0 \in (c, d)$ y todo $y_0 \in \mathbb{R}$ el problema de Cauchy $y' = a(x)\,y + b(x)$, $y(x_0) = y_0$ tiene **una única solución maximal**, definida en todo $(c, d)$. El intervalo de existencia se lee, por tanto, en los coeficientes, antes de cualquier cálculo. El mismo enunciado vale para los sistemas lineales $Y' = A(x)\,Y + B(x)$ con coeficientes continuos en $(c, d)$ y, por tanto, para las ecuaciones lineales de orden $n$. Por ejemplo, en el problema $y' = (\tan x)\,y + 1$, $y(0) = 0$ los coeficientes son continuos en $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$, y la solución $y = \tan x$ está definida en todo este intervalo.

:::dimostrazione
La función $f(x, y) = a(x)\,y + b(x)$ es continua en la franja $(c, d) \times \mathbb{R}$. En toda franja $[c', d'] \times \mathbb{R}$ con $[c', d'] \subset (c, d)$ se tiene
$$
|f(x, y_1) - f(x, y_2)| = |a(x)|\,|y_1 - y_2| \leq L\,|y_1 - y_2| , \qquad L = \max_{[c', d']} |a| .
$$
Por tanto, $f$ es lipschitziana respecto de $y$ en toda franja de ese tipo, y la conclusión se deduce del **teorema de existencia global**.
:::
::::

:::definizione{#esplosione-in-tempo-finito titolo="Explosión en tiempo finito"}
Una solución maximal de una ecuación definida en una franja $(c, d) \times \mathbb{R}$ **explota en tiempo finito** si $x_+ < d$ o $x_- > c$. Por el teorema sobre el comportamiento en los extremos, en este caso la solución no está acotada cerca de ese extremo. El fenómeno puede producirse cuando $f$ crece más que linealmente en $y$. Para el problema $y' = y^2$, $y(0) = y_0$ con $y_0 > 0$ la solución es
$$
y(x) = \frac{y_0}{1 - y_0\,x} , \qquad x \in \left(-\infty, \frac{1}{y_0}\right) ,
$$
y tiende a $+\infty$ cuando $x \to \left(\dfrac{1}{y_0}\right)^{-}$. El punto de explosión $\dfrac{1}{y_0}$ depende del valor inicial. Para el problema $y' = 1 + y^2$, $y(0) = 0$ la solución es $y = \tan x$ en el intervalo $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$. En ambos casos $f$ es regular en todo el plano, pero la hipótesis de crecimiento a lo sumo lineal no se satisface.

::grafico{curve="t,1/(1-t),-3,0.92;t,tan(t),-1.47,1.47" legenda="y = \dfrac{1}{1 - x};y = \tan x" asintoti="x=1;x=1.5708;x=-1.5708" punti="0,1,pieno;0,0,pieno" xmin=-3 xmax=2.4 ymin=-6 ymax=8 titolo="La solución de $y' = y^2$, $y(0) = 1$ explota en $x = 1$; la solución de $y' = 1 + y^2$, $y(0) = 0$ explota en $x = \pm\dfrac{\pi}{2}$"}
:::

:::attenzione
El crecimiento a lo sumo lineal es una condición *suficiente*, no necesaria. Para la ecuación $y' = -y^3$ la función $f$ crece como un cubo, pero la solución con $y(0) = 1$ es $y(x) = \dfrac{1}{\sqrt{1 + 2x}}$, definida en $\left(-\dfrac{1}{2}, +\infty\right)$. Hacia la derecha la solución está acotada y no explota, mientras que explota en $x_- = -\dfrac{1}{2}$.
:::

## Dependencia continua de los datos

::::teorema{#dipendenza-dal-dato-iniziale titolo="Dependencia continua del valor inicial"}
Sea $f$ continua en $A$ y lipschitziana respecto de $y$ en $A$ con constante $L$. Sean $y$ y $z$ dos soluciones de la ecuación $y' = f(x, y)$ definidas en el mismo intervalo $I$, con $y(x_0) = y_0$ y $z(x_0) = z_0$. Entonces
$$
|y(x) - z(x)| \leq |y_0 - z_0|\,e^{L|x - x_0|} \qquad \text{para todo } x \in I .
$$
Un error pequeño en el valor inicial produce, por tanto, un error pequeño en la solución en todo intervalo acotado. En $[x_0 - h, x_0 + h]$, en efecto, la separación es como máximo $e^{Lh}\,|y_0 - z_0|$. El factor exponencial crece con la distancia a $x_0$, por lo que la garantía empeora al alejarse del punto inicial. Para $y_0 = z_0$ se recupera la unicidad.

:::dimostrazione
Por el lema de Volterra, para todo $x \in I$
$$
y(x) - z(x) = y_0 - z_0 + \int_{x_0}^{x} \bigl[ f(t, y(t)) - f(t, z(t)) \bigr]\,dt .
$$
Sea $u(x) = |y(x) - z(x)|$, que es una función continua y no negativa. Puesto que $f$ es lipschitziana respecto de $y$,
$$
u(x) \leq |y_0 - z_0| + L \left| \int_{x_0}^{x} u(t)\,dt \right| .
$$
La conclusión se deduce del **lema de Gronwall** con $C = |y_0 - z_0|$.
:::
::::

:::esempio{titolo="Dos valores iniciales cercanos"}
Para la ecuación $y' = \sin y$ se tiene $\left|\dfrac{\partial f}{\partial y}\right| = |\cos y| \leq 1$, por lo que $L = 1$ en todo el plano. Las soluciones con $y(0) = 1$ y $z(0) = \dfrac{6}{5}$ satisfacen $|y(x) - z(x)| \leq \dfrac{1}{5}\,e^{x}$ para $x \geq 0$. La estimación es una cota superior de la separación. La separación real es menor, porque las dos soluciones son crecientes y ambas tienden a $\pi$, por lo que cuando $x \to +\infty$ su diferencia tiende a $0$.

::grafico{f="2*atan(tan(0.5)*exp(x));2*atan(tan(0.6)*exp(x))" legenda="y(0) = 1;z(0) = \tfrac{6}{5}" area="2*atan(tan(0.5)*exp(x))+0.2*exp(x);2*atan(tan(0.5)*exp(x))-0.2*exp(x);0;3" punti="0,1,pieno;0,1.2,pieno" xmin=-0.4 xmax=3 ymin=-1.3 ymax=5.3 titolo="Dos soluciones de $y' = \sin y$: la solución $z$ (discontinua) permanece en la región coloreada, formada por los puntos cuya distancia a $y(x)$ es como máximo $\dfrac{1}{5}\,e^{x}$"}
:::

::::teorema{#dipendenza-dal-secondo-membro titolo="Dependencia continua del segundo miembro"}
Sean $f$ y $g$ continuas en $A$, con $f$ lipschitziana respecto de $y$ en $A$ con constante $L > 0$, y sea $\varepsilon \geq 0$ tal que $|f(x, y) - g(x, y)| \leq \varepsilon$ en $A$. Sean $y$ una solución de $y' = f(x, y)$ con $y(x_0) = y_0$ y $z$ una solución de $z' = g(x, z)$ con $z(x_0) = z_0$, definidas en el mismo intervalo $I$. Entonces
$$
|y(x) - z(x)| \leq |y_0 - z_0|\,e^{L|x - x_0|} + \frac{\varepsilon}{L}\,\bigl( e^{L|x - x_0|} - 1 \bigr) \qquad \text{para todo } x \in I .
$$
La estimación controla el efecto de un error en la ecuación. Si el segundo miembro se conoce con un error de a lo sumo $\varepsilon$ y el valor inicial es el mismo, la solución se conoce con un error de a lo sumo el segundo término. La hipótesis de Lipschitz se requiere solo para $f$.

:::dimostrazione
Sea $u(x) = |y(x) - z(x)|$. Para todo $t \in I$, sumando y restando $f(t, z(t))$,
$$
|f(t, y(t)) - g(t, z(t))| \leq |f(t, y(t)) - f(t, z(t))| + |f(t, z(t)) - g(t, z(t))| \leq L\,u(t) + \varepsilon .
$$
Restando las ecuaciones integrales de $y$ y de $z$ se obtiene
$$
u(x) \leq |y_0 - z_0| + \varepsilon\,|x - x_0| + L \left| \int_{x_0}^{x} u(t)\,dt \right| .
$$
Sea $w(x) = u(x) + \dfrac{\varepsilon}{L}$, que es continua y no negativa. Puesto que $L \left| \displaystyle\int_{x_0}^{x} w(t)\,dt \right| = L \left| \displaystyle\int_{x_0}^{x} u(t)\,dt \right| + \varepsilon\,|x - x_0|$, la desigualdad anterior se convierte en
$$
w(x) \leq \left( |y_0 - z_0| + \frac{\varepsilon}{L} \right) + L \left| \int_{x_0}^{x} w(t)\,dt \right| .
$$
Por el **lema de Gronwall** se obtiene $w(x) \leq \left( |y_0 - z_0| + \dfrac{\varepsilon}{L} \right) e^{L|x - x_0|}$, y restando $\dfrac{\varepsilon}{L}$ se llega a la conclusión.
:::
::::

:::esempio{titolo="Una ecuación cercana a una resoluble"}
El problema $z' = z + \dfrac{1}{100}\cos(xz)$, $z(0) = 1$ no se puede resolver en forma cerrada. El segundo miembro $g(x, z)$ difiere de $f(x, y) = y$ en $\varepsilon = \dfrac{1}{100}$ como máximo, y $f$ es lipschitziana respecto de $y$ con $L = 1$. La solución de $y' = y$, $y(0) = 1$ es $e^x$, por lo que para $0 \leq x \leq 1$
$$
|z(x) - e^x| \leq \frac{1}{100}\,(e^{x} - 1) \leq \frac{e - 1}{100} \approx 0{,}017 .
$$
La solución $z$ está definida en todo $\mathbb{R}$ por el teorema de existencia global, porque $|g(x, z)| \leq \dfrac{1}{100} + |z|$.
:::
