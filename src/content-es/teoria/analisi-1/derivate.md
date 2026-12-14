---
titolo: Cálculo diferencial y fórmula de Taylor
sommario: La derivada como límite del cociente incremental, las reglas de derivación, los teoremas de Fermat, Rolle y Lagrange y sus consecuencias, la regla de L'Hôpital y la fórmula de Taylor.
---

## La derivada

:::definizione{#derivata titolo="Derivada y cociente incremental"}
Sean $f : A \to \mathbb{R}$ y $x_0$ un punto interior de $A$. El **cociente incremental** de $f$ en $x_0$ correspondiente al incremento $h \neq 0$ es
$$
\frac{f(x_0 + h) - f(x_0)}{h} ,
$$
la pendiente de la recta que pasa por los puntos $(x_0, f(x_0))$ y $(x_0 + h, f(x_0 + h))$ de la gráfica. $f$ es **derivable** en $x_0$ si existe y es *finito* el límite
$$
f'(x_0) = \lim_{h \to 0} \frac{f(x_0 + h) - f(x_0)}{h}
= \lim_{x \to x_0} \frac{f(x) - f(x_0)}{x - x_0} ;
$$
ambas expresiones coinciden al hacer la sustitución $x = x_0 + h$. Si $f$ es derivable en todos los puntos de un conjunto, la función $x \mapsto f'(x)$ es la **función derivada**. La derivada mide la rapidez con que varía $f$ cerca de $x_0$. Su signo permite estudiar la monotonía, los máximos y los mínimos, como muestran los teoremas de este capítulo.

::grafico{f="x^2;3*x-2" xmin=-1 xmax=3 ymin=-1.5 ymax=6 punti="1,1,pieno;2,4,pieno" segmenti="1,1,2,1;2,1,2,4" etichette="1.4,0.55,h;2.08,2.4,f(x₀ + h) − f(x₀)" titolo="Para $f(x) = x^2$, $x_0 = 1$ y $h = 1$ el cociente incremental vale $\dfrac{4 - 1}{1} = 3$, que es la pendiente de la secante $y = 3x - 2$ (de trazos)"}

:::

:::esempio{titolo="Derivada de x² mediante la definición"}
$$
\lim_{h \to 0} \frac{(x + h)^2 - x^2}{h}
= \lim_{h \to 0} \frac{2xh + h^2}{h}
= \lim_{h \to 0} (2x + h)
= 2x
$$
El límite existe y es finito para todo $x \in \mathbb{R}$, por lo que $f(x) = x^2$ es **derivable** en $\mathbb{R}$ y $f'(x) = 2x$.
:::

:::definizione{#derivate-laterali titolo="Derivadas laterales"}
La **derivada por la derecha** y la **derivada por la izquierda** de $f$ en $x_0$ son los límites laterales del cociente incremental:
$$
f'_{+}(x_0) = \lim_{h \to 0^{+}} \frac{f(x_0 + h) - f(x_0)}{h} , \qquad
f'_{-}(x_0) = \lim_{h \to 0^{-}} \frac{f(x_0 + h) - f(x_0)}{h} .
$$
$f$ es derivable en $x_0$ *si y solo si* las dos derivadas laterales existen, son finitas y **coinciden**. Se utilizan en los puntos de unión de los tramos de las funciones definidas a trozos y en los puntos en los que cambia la expresión de un valor absoluto.
:::

:::definizione{#retta-tangente titolo="Recta tangente a la gráfica"}
Si $f$ es derivable en $x_0$, la **recta tangente** a la gráfica de $f$ en el punto $(x_0, f(x_0))$ es
$$
y = f(x_0) + f'(x_0)\,(x - x_0) .
$$
Cuando $h \to 0$, el punto $(x_0 + h, f(x_0 + h))$ se acerca a $(x_0, f(x_0))$ y la recta secante que pasa por los dos puntos tiende a la tangente. Puesto que la pendiente de la secante es el cociente incremental, la pendiente de la tangente es $f'(x_0)$. Este es el **significado geométrico** de la derivada.

::cursore{tipo="secante" titolo="Para $f(x) = x^2$ la secante que pasa por $(1, 1)$ y $(1 + h, (1 + h)^2)$, en rojo, tiene una pendiente igual al cociente incremental $2 + h$. Cuando $h \to 0$, tiende a la tangente $y = 2x - 1$ (de trazos), de pendiente $f'(1) = 2$"}

::grafico{f="x*x;2*x-1" xmin=-2.5 xmax=2.5 ymin=-1 ymax=5 punti="1,1" titolo="$y = x^2$: en el punto $(1, 1)$ la recta tangente (de trazos) es $y = 2x - 1$, ya que $f'(1) = 2$"}

:::

:::esempio{titolo="Interpretación física: la velocidad instantánea"}
Un punto se mueve a lo largo de una recta y $s(t)$ es su posición en el instante $t$. Entre los instantes $t_0$ y $t_0 + h$ el desplazamiento es $s(t_0 + h) - s(t_0)$, por lo que la **velocidad media** en ese intervalo de tiempo es el cociente incremental
$$
\frac{s(t_0 + h) - s(t_0)}{h} .
$$
La **velocidad instantánea** en el instante $t_0$ es el límite de la velocidad media cuando $h \to 0$, es decir, la derivada $v(t_0) = s'(t_0)$. Del mismo modo, la **aceleración** es la derivada de la velocidad, $a(t_0) = v'(t_0)$. Para un cuerpo en caída libre que parte del reposo, la ley del movimiento es $s(t) = \dfrac{1}{2}\, g\, t^2$, con $g$ constante. Puesto que la derivada de $t^2$ es $2t$, la velocidad es $v(t) = g\,t$ y la aceleración es $a(t) = g$. En general, si una magnitud $y$ depende de una magnitud $x$, la derivada $y'(x_0)$ es la **tasa de variación** de $y$ respecto de $x$ en $x_0$. Por ejemplo, la potencia es la derivada de la energía respecto del tiempo y la intensidad de corriente es la derivada de la carga respecto del tiempo.
:::

## Derivabilidad y continuidad

::::teorema{#derivabile-implica-continua titolo="La derivabilidad implica la continuidad"}
Si $f$ es derivable en $x_0$, entonces $f$ es **continua** en $x_0$. Por eso el estudio de la derivabilidad comienza por la continuidad. En un punto en el que $f$ *no* es continua, $f$ **no es derivable**.

:::dimostrazione
Para $x \neq x_0$ se cumple la identidad
$$
f(x) - f(x_0) = \frac{f(x) - f(x_0)}{x - x_0} \cdot (x - x_0) .
$$
Cuando $x \to x_0$, el primer factor tiende a $f'(x_0)$ y el segundo a $0$, de modo que, por la regla del **límite de un producto**, $f(x) - f(x_0) \to f'(x_0) \cdot 0 = 0$, es decir, $f(x) \to f(x_0)$, que es la definición de continuidad en $x_0$.
:::
::::

:::attenzione
La implicación *no* es reversible. $f(x) = |x|$ es **continua** en $0$, pero **no es derivable** en $0$. El cociente incremental $\dfrac{|h|}{h}$ vale $1$ para $h > 0$ y $-1$ para $h < 0$, por lo que las derivadas laterales existen y son **distintas**.
:::

:::definizione{#punti-di-non-derivabilita titolo="Puntos angulosos, cúspides y puntos de inflexión con tangente vertical"}
Sea $f$ continua en $x_0$, pero *no* derivable en $x_0$. El punto se clasifica mediante los límites laterales del cociente incremental.

- **Punto anguloso**: las derivadas laterales existen, son distintas y *al menos una* es finita. Por ejemplo, $f(x) = |x|$ en $0$, con derivadas laterales $-1$ y $1$.
- **Cúspide**: el cociente incremental tiende a $+\infty$ por un lado y a $-\infty$ por el otro. Por ejemplo, para $f(x) = \sqrt{|x|}$ en $0$, el cociente vale $\dfrac{1}{\sqrt{h}}$ para $h > 0$ y $-\dfrac{1}{\sqrt{-h}}$ para $h < 0$.
- **Punto de inflexión con tangente vertical**: el cociente incremental tiende a $+\infty$ o a $-\infty$ por ambos lados. Por ejemplo, $f(x) = \sqrt[3]{x}$ en $0$, donde el cociente $\dfrac{\sqrt[3]{h}}{h} = \dfrac{1}{\sqrt[3]{h^2}}$ tiende a $+\infty$. La tangente es la recta vertical $x = x_0$.

::grafico{f="abs(x)" xmin=-3 xmax=3 ymin=-0.8 ymax=3 punti="0,0" titolo="$y = |x|$: punto anguloso en $0$"}

::grafico{f="sqrt(abs(x))" xmin=-4 xmax=4 ymin=-0.6 ymax=2.4 punti="0,0" titolo="$y = \sqrt{|x|}$: cúspide en $0$"}

::grafico{f="sign(x)*abs(x)^(1/3)" xmin=-3 xmax=3 ymin=-2 ymax=2 punti="0,0" titolo="$y = \sqrt[3]{x}$: punto de inflexión con tangente vertical en $0$"}

:::

## Reglas de derivación

::::teorema{#regole-di-derivazione titolo="Derivada de una suma, de un producto y de un cociente"}
Si $f$ y $g$ son derivables en $x$, entonces, con $c \in \mathbb{R}$:
$$
\begin{gathered}
(f + g)'(x) = f'(x) + g'(x), \qquad (c\,f)'(x) = c\, f'(x), \\[6pt]
(f\,g)'(x) = f'(x)\, g(x) + f(x)\, g'(x), \\[6pt]
\left( \frac{f}{g} \right)'(x) = \frac{f'(x)\, g(x) - f(x)\, g'(x)}{g(x)^2} \quad \text{si } g(x) \neq 0 .
\end{gathered}
$$
Con estas reglas y la tabla de derivadas elementales se deriva cualquier función construida con las cuatro operaciones, *sin* volver a la definición.

:::dimostrazione
Para el producto se suma y se resta $f(x)\,g(x+h)$ en el numerador del cociente incremental:
$$
\frac{f(x+h)\,g(x+h) - f(x)\,g(x)}{h}
= \frac{f(x+h) - f(x)}{h}\; g(x+h) + f(x)\; \frac{g(x+h) - g(x)}{h} .
$$
Cuando $h \to 0$, el cociente incremental de $f$ tiende a $f'(x)$ y el de $g$ a $g'(x)$. Además, $g$ es derivable en $x$ y, por tanto, **continua** en $x$, de modo que $g(x+h) \to g(x)$. Por el **álgebra de los límites**, la expresión tiende a $f'(x)\,g(x) + f(x)\,g'(x)$. La regla de la suma se demuestra descomponiendo el cociente incremental en los dos cocientes de $f$ y de $g$. La del cociente se obtiene aplicando la **regla del producto** a $f \cdot \dfrac{1}{g}$, donde la derivada de $\dfrac{1}{g}$ se calcula con la regla de la cadena.
:::
::::

:::richiamo{titolo="La derivabilidad implica la continuidad"}
Si $f$ es derivable en $x_0$, entonces $f$ es continua en $x_0$.
:::

::::teorema{#derivata-della-composta titolo="Derivada de la función compuesta"}
Si $g$ es derivable en $x$ y $f$ es derivable en $g(x)$, entonces $f \circ g$ es derivable en $x$ y
$$
(f \circ g)'(x) = f'(g(x)) \cdot g'(x) .
$$
Se deriva la **función exterior** sin modificar el argumento y luego se multiplica por la **derivada del argumento**. La derivada de $e^{x^2}$ es $e^{x^2} \cdot 2x$. En las composiciones sucesivas, la regla se aplica **en cadena**, de fuera hacia dentro.

:::dimostrazione
Se toma $y_0 = g(x)$. La idea es escribir el incremento de $f$ como el producto del incremento del argumento por una función que tiende a $f'(y_0)$, para evitar dividir por $g(x + h) - g(x)$, que puede anularse. Se define
$$
\varphi(y) =
\begin{cases}
\dfrac{f(y) - f(y_0)}{y - y_0} & \text{si } y \neq y_0 \\[10pt]
f'(y_0) & \text{si } y = y_0
\end{cases}
$$
Puesto que $f$ es derivable en $y_0$, se tiene $\varphi(y) \to f'(y_0) = \varphi(y_0)$ cuando $y \to y_0$, por lo que $\varphi$ es **continua** en $y_0$. Además, para todo $y$ se cumple $f(y) - f(y_0) = \varphi(y)\,(y - y_0)$. En efecto, para $y \neq y_0$ esta igualdad es la definición de $\varphi$, mientras que para $y = y_0$ ambos miembros son nulos. Al elegir $y = g(x + h)$ y dividir por $h \neq 0$ se obtiene
$$
\frac{f(g(x + h)) - f(g(x))}{h} = \varphi(g(x + h)) \cdot \frac{g(x + h) - g(x)}{h} .
$$
La función $g$ es derivable en $x$, por lo que es continua en $x$, de modo que $g(x + h) \to y_0$ cuando $h \to 0$. Puesto que $\varphi$ es continua en $y_0$, se deduce que $\varphi(g(x + h)) \to \varphi(y_0) = f'(g(x))$. El segundo factor tiende a $g'(x)$. Por el **álgebra de los límites**, el cociente incremental de $f \circ g$ tiende a $f'(g(x)) \cdot g'(x)$.
:::
::::

:::teorema{#derivata-dell-inversa titolo="Derivada de la función inversa"}
Sea $f$ invertible y derivable en $x_0$ con $f'(x_0) \neq 0$, y sea su inversa $f^{-1}$ continua en $y_0 = f(x_0)$. Entonces $f^{-1}$ es **derivable** en $y_0$ y
$$
(f^{-1})'(y_0) = \frac{1}{f'(x_0)} .
$$
Este teorema permite derivar las inversas de las funciones elementales. Para $f(x) = \tan x$, con $y = \tan x$, se obtiene
$$
(\arctan)'(y) = \frac{1}{1 + \tan^2 x} = \frac{1}{1 + y^2} .
$$
:::

:::teorema{#derivate-elementari titolo="Derivadas de las funciones elementales"}
$$
\begin{array}{ll|ll}
f(x) & f'(x) & f(x) & f'(x) \\
\hline
x^{\alpha} & \alpha\, x^{\alpha - 1} & \cos x & -\sin x \\[6pt]
e^{x} & e^{x} & \tan x & \dfrac{1}{\cos^2 x} = 1 + \tan^2 x \\[6pt]
a^{x} & a^{x} \ln a & \arcsin x & \dfrac{1}{\sqrt{1 - x^2}} \\[6pt]
\ln x & \dfrac{1}{x} & \arccos x & -\dfrac{1}{\sqrt{1 - x^2}} \\[6pt]
\sin x & \cos x & \arctan x & \dfrac{1}{1 + x^2}
\end{array}
$$
La derivada de una función constante es **nula**, ya que el cociente incremental es idénticamente nulo. Cada fórmula es válida en los *puntos interiores* del dominio. Las derivadas de la exponencial, del logaritmo y del seno se obtienen a partir de la definición mediante los **límites notables**. Por ejemplo,
$$
\frac{e^{x+h} - e^{x}}{h} = e^{x} \cdot \frac{e^{h} - 1}{h} \to e^{x} .
$$
Las derivadas de las funciones inversas se deducen del teorema anterior.
:::

## Máximos, mínimos y teoremas del valor medio

:::definizione{#estremi-locali titolo="Máximo y mínimo locales"}
$x_0 \in A$ es un **punto de máximo local** de $f : A \to \mathbb{R}$ si existe un entorno $U$ de $x_0$ tal que $f(x) \leq f(x_0)$ para todo $x \in U \cap A$. Es un **punto de mínimo local** si se cumple la desigualdad contraria. Un punto de máximo o mínimo absoluto, es decir, en el que la desigualdad se cumple en todo $A$, es *también* local. La búsqueda de extremos locales es uno de los objetivos del cálculo diferencial. El teorema de Fermat indica dónde buscarlos.
:::

::::teorema{#teorema-di-fermat titolo="Teorema de Fermat"}
Si $x_0$ es un punto de máximo o mínimo local de $f$, interior al dominio, y $f$ es derivable en $x_0$, entonces $f'(x_0) = 0$. Los puntos en los que la derivada se anula se llaman **puntos estacionarios**. El teorema reduce la búsqueda de extremos en un intervalo a una lista de **candidatos** formada por los puntos estacionarios, los puntos en los que la función no es derivable y los extremos del intervalo.

::grafico{f="sin(x)" xmin=-4 xmax=4 ymin=-1.6 ymax=1.6 punti="1.5708,1,pieno;-1.5708,-1,pieno" segmenti="0.6,1,2.54,1;-2.54,-1,-0.6,-1" titolo="$y = \sin x$: en el punto de máximo $\dfrac{\pi}{2}$ y en el punto de mínimo $-\dfrac{\pi}{2}$ la tangente es horizontal"}

:::dimostrazione
Sea $x_0$ un punto de máximo local. Para el mínimo se razona con las desigualdades contrarias. Puesto que $x_0$ es interior al dominio, para $|h|$ suficientemente pequeño el punto $x_0 + h$ pertenece al dominio y se cumple $f(x_0 + h) - f(x_0) \leq 0$. Para $h > 0$ el cociente incremental tiene numerador $\leq 0$ y denominador $> 0$, por lo que es $\leq 0$. Puesto que al pasar al límite se conservan las desigualdades *no estrictas*, cuando $h \to 0^{+}$ se obtiene $f'(x_0) \leq 0$. Para $h < 0$ el cociente tiene numerador $\leq 0$ y denominador $< 0$, por lo que es $\geq 0$, y cuando $h \to 0^{-}$ se obtiene $f'(x_0) \geq 0$. De las dos desigualdades se deduce que $f'(x_0) = 0$.
:::
::::

:::attenzione
La condición $f'(x_0) = 0$ es *necesaria* para que haya un extremo local interior, pero *no suficiente*. La función $f(x) = x^3$ tiene derivada nula en $0$ y en $0$ **no tiene ni máximo ni mínimo** local, ya que es estrictamente creciente. Además, es preciso que $x_0$ sea **interior**. La función $f(x) = x$ en $[0, 1]$ tiene un máximo en $x = 1$ con $f'(1) = 1 \neq 0$.
:::

::::teorema{#teorema-di-rolle titolo="Teorema de Rolle"}
Sea $f$ continua en $[a, b]$, derivable en $(a, b)$, con $f(a) = f(b)$. Entonces existe $c \in (a, b)$ tal que $f'(c) = 0$. Por tanto, entre dos puntos de la gráfica situados a la misma altura existe un punto con **tangente horizontal**. Del teorema de Rolle se deduce el teorema del valor medio de Lagrange.

::grafico{f="x^3-4*x+1+0*sqrt(4-x^2)" xmin=-2.6 xmax=2.6 ymin=-3 ymax=5.5 punti="-2,1,pieno,A;2,1,pieno,B;-1.1547,4.0792,pieno,c₁;1.1547,-2.0792,pieno,c₂" segmenti="-2,1,2,1;-1.9,4.0792,-0.4,4.0792;0.4,-2.0792,1.9,-2.0792" titolo="Para $f(x) = x^3 - 4x + 1$ en $[-2, 2]$ se cumple $f(-2) = f(2) = 1$ y en los puntos $c = \pm\dfrac{2}{\sqrt{3}}$ la tangente es horizontal"}

:::dimostrazione
Puesto que $f$ es continua en $[a, b]$, por el **teorema de Weierstrass** $f$ alcanza en $[a, b]$ un valor máximo $M$ y un valor mínimo $m$.

- Si $M = m$, la función es **constante** en $[a, b]$, por lo que $f'(c) = 0$ para todo $c \in (a, b)$.
- Si $M > m$, *al menos uno* de los dos valores es distinto de $f(a) = f(b)$, por lo que se alcanza en un punto $c$ interior al intervalo. El punto $c$ es un extremo local interior y $f$ es derivable en $c$, de modo que, por el **teorema de Fermat**, $f'(c) = 0$.
:::
::::

:::richiamo{titolo="Teorema de Weierstrass"}
Si $f$ es continua en $[a, b]$, entonces $f$ alcanza su máximo y su mínimo en $[a, b]$.
:::

::::teorema{#teorema-di-lagrange titolo="Teorema del valor medio de Lagrange"}
Sea $f$ continua en $[a, b]$ y derivable en $(a, b)$. Entonces existe $c \in (a, b)$ tal que
$$
f'(c) = \frac{f(b) - f(a)}{b - a} .
$$
El cociente de la derecha es la pendiente de la recta que pasa por los extremos de la gráfica. Existe un punto en el que la tangente es **paralela** a esa recta. Del teorema se deducen la relación entre el signo de la derivada y la monotonía y las estimaciones del tipo $|f(b) - f(a)| \leq K\,|b - a|$ cuando $|f'| \leq K$ en el intervalo.

::grafico{f="sqrt(x)+0*sqrt(4-x);x/2+0*sqrt(x*(4-x));x/2+1/2" xmin=-0.5 xmax=5 ymin=-0.5 ymax=3 uguale=1 punti="0,0,pieno;4,2,pieno;1,1,pieno,c" titolo="$f(x) = \sqrt{x}$ en $[0, 4]$: la cuerda (de trazos) tiene pendiente $\dfrac{2 - 0}{4 - 0} = \dfrac{1}{2}$ y en $c = 1$ la tangente (roja) es paralela a la cuerda"}

:::dimostrazione
Se define la **función auxiliar**
$$
g(x) = f(x) - f(a) - \frac{f(b) - f(a)}{b - a}\,(x - a) ,
$$
la diferencia entre $f$ y la recta que pasa por los puntos $(a, f(a))$ y $(b, f(b))$. La función $g$ es continua en $[a, b]$ y derivable en $(a, b)$, ya que es la suma de $f$ y un polinomio de primer grado. Además, $g(a) = 0$ y $g(b) = f(b) - f(a) - \bigl( f(b) - f(a) \bigr) = 0$. Por tanto, las hipótesis del **teorema de Rolle** **se cumplen** y existe $c \in (a, b)$ con $g'(c) = 0$. Puesto que
$$
g'(x) = f'(x) - \frac{f(b) - f(a)}{b - a} ,
$$
de $g'(c) = 0$ se deduce que $f'(c) = \dfrac{f(b) - f(a)}{b - a}$.
:::
::::

:::richiamo{titolo="Teorema de Rolle"}
Si $f$ es continua en $[a, b]$, derivable en $(a, b)$ y $f(a) = f(b)$, entonces existe $c \in (a, b)$ con $f'(c) = 0$.
:::

::::teorema{#teorema-di-cauchy titolo="Teorema de Cauchy"}
Sean $f$ y $g$ continuas en $[a, b]$ y derivables en $(a, b)$. Entonces existe $c \in (a, b)$ tal que
$$
\bigl( f(b) - f(a) \bigr)\, g'(c) = \bigl( g(b) - g(a) \bigr)\, f'(c) .
$$
Si además $g'(x) \neq 0$ en $(a, b)$, entonces $g(b) \neq g(a)$ por el **teorema de Rolle** y la igualdad se escribe
$$
\frac{f'(c)}{g'(c)} = \frac{f(b) - f(a)}{g(b) - g(a)} .
$$
Para $g(x) = x$ se obtiene de nuevo el **teorema de Lagrange**. El teorema de Cauchy permite demostrar la regla de L'Hôpital.

:::dimostrazione
La función
$$
h(x) = \bigl( f(b) - f(a) \bigr)\, g(x) - \bigl( g(b) - g(a) \bigr)\, f(x)
$$
es continua en $[a, b]$ y derivable en $(a, b)$, ya que es una combinación lineal de $f$ y de $g$. Al desarrollar los productos se obtiene que en los extremos toma el mismo valor:
$$
h(a) = f(b)\, g(a) - g(b)\, f(a) = h(b) .
$$
Por tanto, se cumplen las hipótesis del **teorema de Rolle** y existe $c \in (a, b)$ con $h'(c) = 0$, es decir,
$$
\bigl( f(b) - f(a) \bigr)\, g'(c) - \bigl( g(b) - g(a) \bigr)\, f'(c) = 0 ,
$$
que es la primera igualdad. Supongamos ahora que $g'(x) \neq 0$ en $(a, b)$. Si se cumpliera $g(b) = g(a)$, el teorema de Rolle aplicado a $g$ daría un punto de $(a, b)$ en el que $g'$ se anularía, en contradicción con la hipótesis. Por tanto, $g(b) \neq g(a)$. Al dividir por $g'(c)\, \bigl( g(b) - g(a) \bigr)$ se obtiene la segunda igualdad.
:::
::::

## Consecuencias del teorema de Lagrange

::::teorema{#monotonia-e-derivata titolo="Monotonía y signo de la derivada"}
Sea $f$ derivable en un intervalo $I$.

- $f'(x) \geq 0$ para todo $x \in I$ *si y solo si* $f$ es **creciente** en $I$. Análogamente, $f'(x) \leq 0$ en $I$ si y solo si $f$ es **decreciente** en $I$.
- Si $f'(x) > 0$ para todo $x \in I$, entonces $f$ es **estrictamente creciente** en $I$. Esta condición es *suficiente*, pero *no necesaria*. La función $x^3$ es estrictamente creciente en $\mathbb{R}$ y tiene derivada nula en $0$.

El estudio del signo de $f'$ permite determinar los intervalos de monotonía y, junto con el teorema de Fermat, clasificar los puntos estacionarios. Así se desarrolla el estudio de una función.

:::dimostrazione
Supongamos que $f'(x) \geq 0$ en $I$ y sean $x_1 < x_2$ en $I$. Por el **teorema de Lagrange** en $[x_1, x_2]$ existe $c \in (x_1, x_2)$ con
$$
f(x_2) - f(x_1) = f'(c)\,(x_2 - x_1) \geq 0 ,
$$
por tanto, $f(x_1) \leq f(x_2)$ y $f$ es **creciente** en $I$. Si $f' > 0$ en $I$, la desigualdad es estricta y la monotonía también. Recíprocamente, sea $f$ creciente en $I$ y sea $x_0 \in I$. Para todo $x \neq x_0$ el cociente $\dfrac{f(x) - f(x_0)}{x - x_0}$ tiene el numerador y el denominador del mismo signo, por lo que es $\geq 0$, de modo que su límite $f'(x_0)$ también es $\geq 0$.
:::
::::

:::richiamo{titolo="Teorema del valor medio de Lagrange"}
Si $f$ es continua en $[a, b]$ y derivable en $(a, b)$, existe $c \in (a, b)$ con $f'(c) = \dfrac{f(b) - f(a)}{b - a}$.
:::

::::teorema{#derivata-nulla-costante titolo="Derivada nula en un intervalo"}
Si $f$ es derivable en un intervalo $I$ y $f'(x) = 0$ para todo $x \in I$, entonces $f$ es **constante** en $I$. En consecuencia, dos funciones que tienen la misma derivada en un intervalo difieren en una **constante**. En este hecho se basa el cálculo de primitivas, que se trata en el capítulo sobre integrales.

:::dimostrazione
Sean $x_1 < x_2$ dos puntos cualesquiera de $I$. Por el **teorema de Lagrange** en $[x_1, x_2]$ existe $c \in (x_1, x_2)$ con $f(x_2) - f(x_1) = f'(c)\,(x_2 - x_1) = 0$, por lo que $f(x_1) = f(x_2)$. Los valores de $f$ en dos puntos cualesquiera coinciden, por lo que $f$ es **constante** en $I$.
:::
::::

:::attenzione
La hipótesis de que el dominio sea un intervalo *no* se puede suprimir. La función $f(x) = \dfrac{|x|}{x}$ tiene derivada nula en todos los puntos de $\mathbb{R} \setminus \{0\}$, vale $-1$ para los números negativos y $1$ para los positivos, por lo que **no es constante**. El teorema se aplica *por separado* a cada uno de los dos intervalos $(-\infty, 0)$ y $(0, +\infty)$.
:::

:::teorema{#limite-della-derivata titolo="Límite de la derivada"}
Sea $f$ continua en $x_0$ y derivable en un entorno de $x_0$, salvo quizá en $x_0$. Si $f'(x) \to L \in \mathbb{R}$ cuando $x \to x_0$, entonces $f$ es **derivable** en $x_0$ y $f'(x_0) = L$. La versión con límites laterales proporciona las derivadas laterales. Se demuestra aplicando el **teorema de Lagrange** en el intervalo de extremos $x_0$ y $x$. Con este criterio se estudia la derivabilidad de las funciones definidas a trozos. Se deriva cada expresión y se calculan los límites laterales de la derivada en los puntos de unión de los tramos. Si el límite de $f'$ no existe, el criterio **no proporciona información** y se vuelve al cociente incremental.
:::

:::definizione{#funzione-lipschitziana titolo="Función lipschitziana"}
Una función $f : I \to \mathbb{R}$, donde $I$ es un intervalo, es **lipschitziana** en $I$ si existe una constante $K \geq 0$ tal que
$$
|f(x_1) - f(x_2)| \leq K\,|x_1 - x_2| \qquad \text{para todo } x_1, x_2 \in I .
$$
Todo $K$ con esta propiedad es una **constante de Lipschitz** de $f$. Para $x_1 \neq x_2$ la condición se escribe $\left| \dfrac{f(x_1) - f(x_2)}{x_1 - x_2} \right| \leq K$, por lo que las pendientes de las rectas secantes a la gráfica están acotadas en valor absoluto por $K$. Una función lipschitziana es **continua**, ya que de $|f(x) - f(x_0)| \leq K\,|x - x_0|$ se deduce que $f(x) \to f(x_0)$ cuando $x \to x_0$. Una función lipschitziana puede no ser derivable. Por ejemplo, $|x|$ es lipschitziana en $\mathbb{R}$ con $K = 1$, por la desigualdad $\bigl|\, |x_1| - |x_2| \,\bigr| \leq |x_1 - x_2|$, y no es derivable en $0$. La condición de Lipschitz es la hipótesis con la que se enuncia el teorema de existencia y unicidad para el problema de Cauchy de las ecuaciones diferenciales.
:::

::::teorema{#lipschitzianita-e-derivata titolo="Derivada acotada y condición de Lipschitz"}
Sea $f$ derivable en un intervalo $I$ y sea $K \geq 0$. Entonces $f$ es lipschitziana en $I$ con constante $K$ *si y solo si*
$$
|f'(x)| \leq K \qquad \text{para todo } x \in I .
$$
El criterio reduce la comprobación a una estimación de la derivada. Puesto que $|\cos x| \leq 1$, la función $\sin x$ es lipschitziana en $\mathbb{R}$ con $K = 1$, es decir, $|\sin x_1 - \sin x_2| \leq |x_1 - x_2|$. La función $x^2$ tiene derivada $2x$, que en valor absoluto está acotada por $2$ en $[-1, 1]$ y no está acotada en $\mathbb{R}$. Por tanto, $x^2$ es lipschitziana en $[-1, 1]$ con $K = 2$ y **no es lipschitziana** en $\mathbb{R}$.

:::dimostrazione
Supongamos que $|f'(x)| \leq K$ en $I$ y sean $x_1 < x_2$ en $I$. Por el **teorema de Lagrange** en $[x_1, x_2]$ existe $c \in (x_1, x_2)$ con $f(x_2) - f(x_1) = f'(c)\,(x_2 - x_1)$, por lo que
$$
|f(x_2) - f(x_1)| = |f'(c)|\,|x_2 - x_1| \leq K\,|x_2 - x_1| .
$$
Recíprocamente, sea $f$ lipschitziana con constante $K$ y sea $x_0 \in I$. Para todo $x \in I$ con $x \neq x_0$ el cociente incremental satisface $\left| \dfrac{f(x) - f(x_0)}{x - x_0} \right| \leq K$. Cuando $x \to x_0$, el cociente tiende a $f'(x_0)$ y su valor absoluto tiende a $|f'(x_0)|$. Puesto que una desigualdad no estricta se conserva al pasar al límite, se obtiene $|f'(x_0)| \leq K$.
:::
::::

:::attenzione
Una función continua en un intervalo cerrado y acotado *puede* no ser lipschitziana. Para $f(x) = \sqrt{x}$ en $[0, 1]$ el cociente incremental correspondiente a los puntos $0$ y $x > 0$ vale
$$
\frac{\sqrt{x} - \sqrt{0}}{x - 0} = \frac{1}{\sqrt{x}} ,
$$
y tiende a $+\infty$ cuando $x \to 0^{+}$, por lo que ninguna constante $K$ satisface la definición. De acuerdo con el criterio, la derivada $\dfrac{1}{2\sqrt{x}}$ no está acotada en $(0, 1]$.
:::

## La regla de L'Hôpital

::::teorema{#de-l-hopital titolo="Regla de L'Hôpital"}
Sean $x_0 \in \mathbb{R} \cup \{\pm\infty\}$ y $U$ un entorno de $x_0$. Si
$$
\begin{cases}
f \text{ y } g \text{ derivables en } U \setminus \{x_0\}, \text{ con } g'(x) \neq 0 \text{ en } U \setminus \{x_0\} \\[4pt]
f(x) \to 0 \text{ y } g(x) \to 0 \text{ para } x \to x_0, \text{ o } |f(x)| \to +\infty \text{ y } |g(x)| \to +\infty \\[4pt]
\displaystyle \lim_{x \to x_0} \frac{f'(x)}{g'(x)} = L \in \mathbb{R} \cup \{\pm\infty\}
\end{cases}
$$
entonces
$$
\lim_{x \to x_0} \frac{f(x)}{g(x)} = L .
$$
Lo mismo se cumple para los límites laterales. La regla se utiliza para las **formas indeterminadas** $\dfrac{0}{0}$ y $\dfrac{\infty}{\infty}$. Las formas $0 \cdot \infty$ y $\infty - \infty$ se reducen a ellas mediante transformaciones algebraicas y las formas exponenciales $1^{\infty}$, $0^{0}$, $\infty^{0}$ mediante la expresión $f(x)^{g(x)} = e^{g(x) \ln f(x)}$. La demostración utiliza el teorema de Cauchy y se desarrolla para la forma $\dfrac{0}{0}$ con $x_0$ real. Con esta regla se demuestra la **jerarquía de los infinitos** enunciada en el capítulo sobre límites.

:::dimostrazione
Sea $x_0 \in \mathbb{R}$, con $f(x) \to 0$ y $g(x) \to 0$ cuando $x \to x_0$. El límite del cociente no depende de los valores de las funciones en $x_0$, por lo que se puede tomar $f(x_0) = g(x_0) = 0$. Con esta elección, $f$ y $g$ son **continuas** en $x_0$. Sea $x \in U$ con $x > x_0$. En el intervalo $[x_0, x]$ las dos funciones son continuas, son derivables en $(x_0, x)$ y $g'$ no se anula, de modo que, por el **teorema de Cauchy**, existe un punto $c_x \in (x_0, x)$ tal que
$$
\frac{f(x)}{g(x)} = \frac{f(x) - f(x_0)}{g(x) - g(x_0)} = \frac{f'(c_x)}{g'(c_x)} .
$$
Sea $V$ un entorno de $L$, es decir, un intervalo $(L - \varepsilon, L + \varepsilon)$ si $L$ es finito y una semirrecta si $L = \pm\infty$. Por la hipótesis sobre el límite de $\dfrac{f'}{g'}$ existe $\delta > 0$ tal que $\dfrac{f'(t)}{g'(t)} \in V$ para todo $t$ con $0 < |t - x_0| < \delta$. Si $x_0 < x < x_0 + \delta$, el punto $c_x$ también satisface $x_0 < c_x < x_0 + \delta$, por lo que
$$
\frac{f(x)}{g(x)} = \frac{f'(c_x)}{g'(c_x)} \in V .
$$
Por la definición de límite, esto significa que $\dfrac{f(x)}{g(x)} \to L$ cuando $x \to x_0^{+}$. Para $x < x_0$ se razona del mismo modo en el intervalo $[x, x_0]$ y se obtiene el mismo límite por la izquierda, por lo que el límite cuando $x \to x_0$ existe y vale $L$. El caso $x_0 = \pm\infty$ se reduce al ya demostrado mediante la sustitución $x = \dfrac{1}{t}$. El caso $\dfrac{\infty}{\infty}$ también se demuestra con el teorema de Cauchy, mediante una estimación más larga que se omite.
:::
::::

:::richiamo{titolo="Teorema de Cauchy"}
Si $f$ y $g$ son continuas en $[a, b]$ y derivables en $(a, b)$, con $g'(x) \neq 0$ en $(a, b)$, existe $c \in (a, b)$ con $\dfrac{f'(c)}{g'(c)} = \dfrac{f(b) - f(a)}{g(b) - g(a)}$.
:::

:::esempio
Cuando $x \to +\infty$, el cociente $\dfrac{x}{e^{x}}$ presenta la forma $\dfrac{\infty}{\infty}$, con $f$ y $g$ derivables y $g'(x) = e^{x} \neq 0$. Puesto que el cociente de las derivadas satisface
$$
\lim_{x \to +\infty} \frac{1}{e^{x}} = 0 ,
$$
la regla **es aplicable** y $\displaystyle\lim_{x \to +\infty} \frac{x}{e^{x}} = 0$.
:::

:::attenzione
La regla requiere *todas* las hipótesis.

- Si el cociente *no* presenta una forma indeterminada, sustituirlo por el cociente de las derivadas **altera el resultado**. Se tiene $\displaystyle\lim_{x \to 0} \frac{x + 1}{x + 2} = \frac{1}{2}$, mientras que el cociente de las derivadas vale $1$.
- Si el límite de $\dfrac{f'}{g'}$ no existe, la regla **no es aplicable** y el límite debe calcularse por otra vía. Cuando $x \to +\infty$ se tiene $\dfrac{x + \sin x}{x} \to 1$, mientras que el cociente de las derivadas $\dfrac{1 + \cos x}{1}$ no tiene límite.
:::

## Derivadas sucesivas

:::definizione{#derivate-successive titolo="Derivadas sucesivas y clases de regularidad"}
Si la función derivada $f'$ es a su vez derivable, su derivada $f'' = (f')'$ es la **segunda derivada** de $f$. Por iteración se define la derivada de orden $n$, $f^{(n)}$, con el convenio $f^{(0)} = f$. Una función $f$ es **de clase** $C^{n}$ en un intervalo si es derivable $n$ veces y $f^{(n)}$ es continua. Es de clase $C^{\infty}$ si admite derivadas de *cualquier* orden. Las funciones elementales son de clase $C^{\infty}$ en los puntos interiores de su dominio. La segunda derivada interviene en el estudio de la concavidad, que se trata en el capítulo sobre el estudio de funciones. Las derivadas sucesivas permiten construir el polinomio de Taylor.
:::

:::esempio
Para $f(x) = \sin x$ se tiene $f'(x) = \cos x$, $f''(x) = -\sin x$, $f'''(x) = -\cos x$, $f^{(4)}(x) = \sin x$, y a partir de ahí las derivadas se repiten con período $4$. En $x = 0$ valen $0, 1, 0, -1$ y luego de nuevo $0, 1, 0, -1$. Son los coeficientes que aparecen en el **desarrollo de Maclaurin** del seno.
:::

## La fórmula de Taylor

:::teorema{#formula-di-taylor titolo="Fórmula de Taylor con resto de Peano"}
Sea $f$ derivable $n$ veces en $x_0$. Entonces, cuando $x \to x_0$,
$$
f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}\,(x - x_0)^k + o\bigl((x - x_0)^n\bigr) .
$$
El polinomio $T_n(x) = \displaystyle\sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}\,(x - x_0)^k$ es el **polinomio de Taylor** de orden $n$ de $f$ centrado en $x_0$. Para $x_0 = 0$ se habla de fórmula y de polinomio de **Maclaurin**. El resto $o\bigl((x - x_0)^n\bigr)$ indica que el error tiende a $0$ más rápidamente que $(x - x_0)^n$, por lo que el polinomio aproxima a $f$ cerca de $x_0$ con un error despreciable respecto de la última potencia escrita. Para $n = 1$ la fórmula se convierte en $f(x) = f(x_0) + f'(x_0)(x - x_0) + o(x - x_0)$, la aproximación mediante la **recta tangente**. Esta forma del resto se utiliza en el cálculo de límites. En la demostración, que se omite, se aplica varias veces la regla de L'Hôpital al cociente entre $f(x) - T_n(x)$ y $(x - x_0)^n$.

::cursore{tipo="taylor" funzione="exp" titolo="$y = e^x$ con el polinomio de Maclaurin $T_n(x) = 1 + x + \dfrac{x^2}{2} + \dots + \dfrac{x^n}{n!}$ (de trazos). Cerca de $0$ la aproximación mejora al aumentar el orden $n$"}

:::

:::teorema{#resto-di-lagrange titolo="Fórmula de Taylor con resto de Lagrange"}
Sea $f$ derivable $n + 1$ veces en un intervalo $I$ y sean $x_0, x \in I$ con $x \neq x_0$. Entonces existe $c$ comprendido *estrictamente* entre $x_0$ y $x$ tal que
$$
f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}\,(x - x_0)^k + \frac{f^{(n+1)}(c)}{(n+1)!}\,(x - x_0)^{n+1} .
$$
Para $n = 0$ la fórmula se reduce al **teorema de Lagrange**. El punto $c$ *no* se conoce. Sin embargo, si $|f^{(n+1)}| \leq K$ en $I$, de la fórmula se deduce la estimación
$$
\bigl| f(x) - T_n(x) \bigr| \leq \frac{K}{(n+1)!}\,|x - x_0|^{n+1} ,
$$
que permite calcular valores aproximados de una función con un **error controlado**.
:::

:::teorema{#sviluppi-di-mclaurin titolo="Desarrollos de Maclaurin de las funciones elementales"}
Cuando $x \to 0$:
$$
\begin{gathered}
e^{x} = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \dots + \frac{x^n}{n!} + o(x^n) , \\[6pt]
\sin x = x - \frac{x^3}{6} + \frac{x^5}{120} + o(x^6) , \qquad
\cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} + o(x^5) , \\[6pt]
\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} + o(x^3) , \qquad
(1 + x)^{\alpha} = 1 + \alpha x + \frac{\alpha(\alpha - 1)}{2}\,x^2 + o(x^2) , \\[6pt]
\frac{1}{1 - x} = 1 + x + x^2 + \dots + x^n + o(x^n) , \qquad
\arctan x = x - \frac{x^3}{3} + \frac{x^5}{5} + o(x^6) .
\end{gathered}
$$
Cada desarrollo se obtiene a partir de la **fórmula de Taylor** calculando las derivadas sucesivas en $0$. Los términos siguientes mantienen el mismo patrón (para el seno y la función arcotangente aparecen *solo* potencias impares con signos alternos y para el coseno solo potencias pares). Al truncarlos en el primer orden útil, los desarrollos proporcionan los **límites notables**. Así, $\sin x = x + o(x)$ equivale a $\dfrac{\sin x}{x} \to 1$.

::grafico{f="cos(x);1-x^2/2;1-x^2/2+x^4/24" xmin=-5 xmax=5 ymin=-2 ymax=2 titolo="$y = \cos x$ con $T_2(x) = 1 - \dfrac{x^2}{2}$ (de trazos) y $T_4(x) = 1 - \dfrac{x^2}{2} + \dfrac{x^4}{24}$ (rojo). El coseno es par y sus polinomios de Maclaurin solo contienen potencias pares"}

:::

:::definizione{#algebra-degli-o-piccolo titolo="Álgebra de la o pequeña"}
En los cálculos para $x \to 0$ los restos se combinan según reglas fijas ($m, n$ enteros positivos, $c \neq 0$):
$$
\begin{gathered}
o(x^n) + o(x^n) = o(x^n) , \qquad c \cdot o(x^n) = o(x^n) , \\[6pt]
x^m \cdot o(x^n) = o(x^{m+n}) , \qquad o(x^m) \cdot o(x^n) = o(x^{m+n}) , \\[6pt]
o(x^m) = o(x^n) \quad \text{para } m > n .
\end{gathered}
$$
Cada igualdad se lee *de izquierda a derecha*. La suma de dos cantidades despreciables respecto de $x^n$ es despreciable respecto de $x^n$, y análogamente para las demás igualdades. La última regla **reduce el orden** de un resto para igualarlo al de los demás términos. En las funciones compuestas se sustituye la variable del desarrollo exterior por el **desarrollo de la función interior**, como muestran las fichas sobre desarrollos de funciones compuestas.
:::

:::esempio{titolo="Límite mediante la fórmula de Taylor"}
$$
\lim_{x \to 0} \frac{e^{x} - 1 - x}{x^2}
= \lim_{x \to 0} \frac{\left( 1 + x + \dfrac{x^2}{2} + o(x^2) \right) - 1 - x}{x^2}
= \lim_{x \to 0} \frac{\dfrac{x^2}{2} + o(x^2)}{x^2}
= \frac{1}{2}
$$
Los términos $1$ y $x$ del desarrollo se **cancelan** con los que se restan, por lo que el primer término que queda en el numerador es $\dfrac{x^2}{2}$. Puesto que $\dfrac{o(x^2)}{x^2} \to 0$, el límite vale $\dfrac{1}{2}$.
:::

:::attenzione
El orden del desarrollo debe elegirse de modo que en el numerador quede un término *no nulo*. En el límite $\displaystyle\lim_{x \to 0} \frac{\sin x - x}{x^3}$, el desarrollo $\sin x = x + o(x)$ solo deja en el numerador $o(x)$, lo que aporta información **insuficiente** respecto de $x^3$. Con $\sin x = x - \dfrac{x^3}{6} + o(x^3)$ el numerador se convierte en $-\dfrac{x^3}{6} + o(x^3)$ y el límite vale $-\dfrac{1}{6}$.
:::
