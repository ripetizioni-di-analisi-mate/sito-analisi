---
titolo: "Teoremas del cálculo diferencial"
sommario: "Qué afirman los teoremas de Fermat, Rolle, Lagrange y Cauchy y cuál es su interpretación geométrica, cómo se deducen del teorema de Lagrange el criterio de monotonía y las propiedades de las funciones con derivada nula, y cómo se calculan los límites que presentan indeterminaciones mediante la regla de L'Hôpital."
---

## Teorema de Fermat

:::definizione{#estremi-relativi titolo="Máximos y mínimos relativos"}
Sea $f$ una función definida en un intervalo $I$ y sea $x_0$ un punto de $I$. El punto $x_0$ es un **punto de máximo relativo** de $f$ si existe un entorno $I(x_0)$ tal que
$$
f(x) \leq f(x_0) \qquad \text{para todo } x \text{ de } I(x_0) \text{ que pertenece a } I .
$$
Con la desigualdad $f(x) \geq f(x_0)$ se define el **punto de mínimo relativo**. En otras palabras, el valor $f(x_0)$ se compara únicamente con los valores de $f$ en los puntos próximos a $x_0$. Para $f(x) = x^3 - 3x$ se tiene $f(-1) = 2$ y, en los puntos próximos a $-1$, la función toma valores menores que $2$, por lo que $x_0 = -1$ es un punto de máximo relativo. Sin embargo, el valor $2$ no es el mayor valor de $f$, ya que, por ejemplo, $f(3) = 18$. Los máximos y mínimos relativos y absolutos se estudian en detalle en el tema de máximos, mínimos, puntos de inflexión y estudio de funciones. Aquí sirven para enunciar el teorema de Fermat.
:::

:::richiamo{titolo="Teorema de conservación del signo"}
Si $\displaystyle\lim_{h \to 0} g(h) = \ell$ y $g(h) \geq 0$ en un entorno de $0$, salvo quizá en $h = 0$, entonces $\ell \geq 0$. Lo mismo se cumple con $\leq$ en lugar de $\geq$, así como para los límites por la derecha y por la izquierda.
:::

::::teorema{#teorema-fermat titolo="Teorema de Fermat"}
Sea $f$ una función definida en un intervalo $I$ y sea $x_0$ un punto interior de $I$ en el que $f$ tiene un máximo relativo o un mínimo relativo. Si $f$ es derivable en $x_0$, entonces
$$
f'(x_0) = 0 .
$$
Un punto en el que se anula la derivada se llama **punto estacionario**. Geométricamente, el teorema indica que, si la función es derivable en un punto interior de máximo o mínimo relativo, la recta tangente en ese punto es horizontal. Para $f(x) = x^3 - 3x$ se tiene $f'(x) = 3x^2 - 3$ y, en efecto, tanto en el máximo relativo $x = -1$ como en el mínimo relativo $x = 1$ la derivada vale $3 - 3 = 0$. El teorema permite buscar los máximos y mínimos interiores de una función derivable, ya que limita la búsqueda a los puntos en los que $f'(x) = 0$.

::grafico{f="x^3-3*x" punti="-1,2,pieno;1,-2,pieno" segmenti="-2,2,0,2;0,-2,2,-2" xmin=-3 xmax=3 ymin=-4 ymax=4 titolo="En el máximo relativo $(-1, 2)$ y en el mínimo relativo $(1, -2)$ de $f(x) = x^3 - 3x$, las rectas tangentes, representadas con líneas discontinuas, son horizontales porque $f'(-1) = f'(1) = 0$"}

:::dimostrazione
La idea es estudiar el signo del cociente incremental a la derecha y a la izquierda de $x_0$. Supongamos que $x_0$ es un punto de máximo relativo. El caso del mínimo es análogo. Como $x_0$ es interior a $I$, para todo incremento $h$ positivo o negativo de valor absoluto suficientemente pequeño, el punto $x_0 + h$ pertenece al entorno de la definición, de modo que
$$
f(x_0 + h) - f(x_0) \leq 0 .
$$
Para $h > 0$, el cociente incremental $\dfrac{f(x_0 + h) - f(x_0)}{h}$ tiene numerador $\leq 0$ y denominador positivo, por lo que es $\leq 0$. Por la conservación del signo, su límite por la derecha es $\leq 0$, es decir, $f'_+(x_0) \leq 0$.

Para $h < 0$, el numerador sigue siendo $\leq 0$ y el denominador es negativo, por lo que el cociente incremental es $\geq 0$. Del mismo modo, su límite por la izquierda es $\geq 0$, es decir, $f'_-(x_0) \geq 0$.

Como $f$ es derivable en $x_0$, tanto la derivada por la derecha como la derivada por la izquierda son iguales a $f'(x_0)$. Por tanto, $f'(x_0) \leq 0$ y $f'(x_0) \geq 0$, de donde se deduce que $f'(x_0) = 0$.
:::
::::

:::attenzione
Un punto estacionario puede no ser ni de máximo ni de mínimo. La función $f(x) = x^3$ cumple $f'(0) = 0$, pero es estrictamente creciente porque $x_1 < x_2$ implica $x_1^3 < x_2^3$. Por tanto, en $0$ no tiene ni un máximo ni un mínimo relativo. La hipótesis de que $x_0$ sea un punto *interior* también es necesaria. La función $f(x) = x$ en el intervalo $[0, 1]$ tiene un máximo en el extremo $x_0 = 1$, pero su derivada vale $1$ en todos los puntos.
:::

## Teorema de Rolle

:::richiamo{titolo="Teorema de Weierstrass"}
Si $f$ es continua en el intervalo cerrado y acotado $[a, b]$, entonces $f$ alcanza en $[a, b]$ un valor máximo $M$ y un valor mínimo $m$.
:::

::::teorema{#teorema-rolle titolo="Teorema de Rolle"}
Sea $f$ una función que cumple las siguientes condiciones en un intervalo de longitud positiva.
$$
\begin{cases}
f \text{ es continua en } [a, b] \\
f \text{ es derivable en } (a, b) \\
f(a) = f(b)
\end{cases}
$$
Entonces existe al menos un punto $c$ de $(a, b)$ tal que $f'(c) = 0$.

El teorema tiene una interpretación geométrica. Si los puntos de la gráfica de abscisas $a$ y $b$ tienen la misma ordenada, la recta que los une es horizontal y, al menos en un punto interior, la tangente a la gráfica también es horizontal. Por ejemplo, $f(x) = x^2 - 4x + 3$ es una función polinómica, por lo que es continua y derivable en $\mathbb{R}$, y en el intervalo $[0, 4]$ se cumple $f(0) = f(4) = 3$. Se cumplen las hipótesis y, en efecto, $f'(x) = 2x - 4$ se anula en $c = 2$, que pertenece a $(0, 4)$.

::grafico{f="x^2-4*x+3" punti="0,3,pieno,A;4,3,pieno,B;2,-1,pieno" segmenti="0,3,4,3;1,-1,3,-1" xmin=-1 xmax=5 ymin=-2 ymax=5 titolo="Para $f(x) = x^2 - 4x + 3$ se cumple $f(0) = f(4) = 3$, por lo que el segmento $AB$ es horizontal. En el punto $c = 2$ la tangente también es horizontal"}

:::dimostrazione
La idea es demostrar que el máximo o el mínimo de $f$ se alcanza en un punto interior y aplicar después el teorema de Fermat. Como $f$ es continua en $[a, b]$, por el teorema de Weierstrass $f$ alcanza en $[a, b]$ un valor máximo $M$ y un valor mínimo $m$. Se distinguen dos casos.

- Si $M = m$, el valor máximo y el valor mínimo coinciden, por lo que $f$ es constante en $[a, b]$. Entonces $f'(x) = 0$ para todo $x$ de $(a, b)$ y se puede tomar como $c$ cualquier punto de $(a, b)$.
- Si $M \neq m$, al menos uno de los dos valores es distinto del valor común $f(a) = f(b)$. Supongamos que es $M$. El caso de $m$ es análogo. Entonces $M$ se alcanza en un punto $c$ que no es ni $a$ ni $b$, es decir, en un punto interior del intervalo. El punto $c$ es un punto de máximo de $f$ en todo $[a, b]$, de modo que también es un punto de máximo relativo. Además, $f$ es derivable en $c$ porque $c$ pertenece a $(a, b)$. Por el **teorema de Fermat** se tiene, por tanto, $f'(c) = 0$.
:::
::::

:::attenzione
Si no se cumple alguna de las hipótesis, el punto $c$ puede no existir. La función $f(x) = |x|$ en el intervalo $[-1, 1]$ es continua y cumple $f(-1) = f(1) = 1$, pero no es derivable en $0$. Su derivada vale $-1$ para $x < 0$ y $1$ para $x > 0$, por lo que *no* se anula en ningún punto. Del mismo modo, la función que vale $x$ para $0 \leq x < 1$ y $0$ para $x = 1$ cumple $f(0) = f(1) = 0$ y es derivable en $(0, 1)$, pero no es continua en $1$. Su derivada en $(0, 1)$ siempre vale $1$.
:::

:::esempio{titolo="Comprobación de las hipótesis y búsqueda de los puntos"}
Consideremos $f(x) = \sin x + \cos x$ en el intervalo $\left[ 0, \dfrac{\pi}{2} \right]$. La función es continua y derivable en $\mathbb{R}$ porque es suma de funciones continuas y derivables. Además,
$$
f(0) = 0 + 1 = 1 ,
\qquad
f\left( \frac{\pi}{2} \right) = 1 + 0 = 1 ,
$$
por lo que se puede aplicar el teorema de Rolle. La derivada es $f'(x) = \cos x - \sin x$ y la ecuación $\cos x = \sin x$ tiene en $\left( 0, \dfrac{\pi}{2} \right)$ una única solución, $c = \dfrac{\pi}{4}$, donde el seno y el coseno valen ambos $\dfrac{\sqrt{2}}{2}$.
:::

## Teorema de Lagrange

::::teorema{#teorema-lagrange titolo="Teorema de Lagrange"}
Sea $f$ una función que cumple las siguientes condiciones en un intervalo de longitud positiva.
$$
\begin{cases}
f \text{ es continua en } [a, b] \\
f \text{ es derivable en } (a, b)
\end{cases}
$$
Entonces existe al menos un punto $c$ de $(a, b)$ tal que
$$
f'(c) = \frac{f(b) - f(a)}{b - a} .
$$
El teorema también se llama **teorema del valor medio**. El cociente $\dfrac{f(b) - f(a)}{b - a}$ es la pendiente de la recta que une los puntos $A\big( a, f(a) \big)$ y $B\big( b, f(b) \big)$ de la gráfica. Geométricamente, esto significa que, al menos en un punto interior, la tangente a la gráfica es *paralela* a la recta $AB$ o coincide con ella. El teorema de Rolle es el caso particular en el que $f(a) = f(b)$.

Por ejemplo, $f(x) = \sqrt{x}$ es continua en $[0, 4]$ y derivable en $(0, 4)$, aunque no es derivable en $0$. La recta $AB$ tiene pendiente $\dfrac{2 - 0}{4 - 0} = \dfrac{1}{2}$ y de la ecuación $f'(c) = \dfrac{1}{2\sqrt{c}} = \dfrac{1}{2}$ se obtiene $c = 1$. La tangente en el punto $(1, 1)$ es $y = \dfrac{x}{2} + \dfrac{1}{2}$.

::grafico{f="sqrt(x);x/2+1/2" punti="0,0,pieno,A;4,2,pieno,B;1,1,pieno" segmenti="0,0,4,2" xmin=-1 xmax=5 ymin=-1 ymax=3 uguale=1 legenda="y = \sqrt{x};y = \dfrac{x}{2} + \dfrac{1}{2}" titolo="El segmento $AB$ con extremos $(0, 0)$ y $(4, 2)$ tiene pendiente $\dfrac{1}{2}$. La tangente a la gráfica de $\sqrt{x}$ en el punto de abscisa $c = 1$ tiene la misma pendiente y es paralela a $AB$"}

:::dimostrazione
La idea es restar a $f$ la función cuya gráfica es la recta $AB$ y aplicar el teorema de Rolle a la diferencia. Sea $m = \dfrac{f(b) - f(a)}{b - a}$. La ecuación de la recta $AB$ es $y = f(a) + m\,(x - a)$ y tomamos
$$
g(x) = f(x) - f(a) - m\,(x - a) .
$$
La función $g$ es continua en $[a, b]$ y derivable en $(a, b)$ porque es la diferencia entre $f$ y un polinomio de grado a lo sumo uno. En los extremos se tiene
$$
g(a) = f(a) - f(a) - 0 = 0 ,
\qquad
g(b) = f(b) - f(a) - \frac{f(b) - f(a)}{b - a}\,(b - a) = 0 .
$$
Por tanto, $g(a) = g(b)$ y $g$ cumple las hipótesis del teorema de Rolle. Así pues, existe un punto $c$ de $(a, b)$ con $g'(c) = 0$. Como $g'(x) = f'(x) - m$, la igualdad $g'(c) = 0$ significa que $f'(c) = m$, que es lo que queríamos demostrar.
:::
::::

:::esempio{titolo="Punto del teorema de Lagrange para una parábola"}
Para $f(x) = x^2$ en el intervalo $[1, 3]$ se cumplen las hipótesis porque $f$ es un polinomio. La pendiente de la recta $AB$ es $\dfrac{9 - 1}{3 - 1} = 4$ y de la ecuación $f'(c) = 2c = 4$ se obtiene $c = 2$, que es el punto medio del intervalo. Para cualquier parábola $y = px^2 + qx + r$, el punto del teorema de Lagrange es el punto medio de $[a, b]$, ya que $\dfrac{f(b) - f(a)}{b - a} = p\,(a + b) + q$ y $f'(c) = 2pc + q$.
:::

:::osservazione{#lagrange-velocita titolo="Interpretación física del teorema de Lagrange"}
Sea $s(t)$ la posición de un coche en una carretera en el instante $t$. El cociente $\dfrac{s(t_2) - s(t_1)}{t_2 - t_1}$ es la velocidad media entre los instantes $t_1$ y $t_2$, mientras que $s'(t)$ es la velocidad instantánea. Si el movimiento del coche se describe mediante una función continua y derivable, por el teorema de Lagrange existe un instante entre $t_1$ y $t_2$ en el que la velocidad instantánea es igual a la velocidad media. Por ejemplo, si un coche recorre $150\,\mathrm{km}$ en $2$ horas, en algún instante el velocímetro marca $75\,\mathrm{km/h}$. En este hecho se basa el control de la velocidad media en las autopistas.
:::

:::esempio{titolo="Estimación de una raíz mediante el teorema de Lagrange"}
El teorema también se escribe en la forma $f(b) - f(a) = f'(c)\,(b - a)$, que permite estimar una diferencia de valores. Para $f(x) = \sqrt{x}$ en el intervalo $[100, 101]$ existe un punto $c$ de $(100, 101)$ tal que
$$
\sqrt{101} - \sqrt{100} = \frac{1}{2\sqrt{c}} \cdot (101 - 100) = \frac{1}{2\sqrt{c}} .
$$
Como $c > 100$, se tiene $\sqrt{c} > 10$, por lo que $\dfrac{1}{2\sqrt{c}} < \dfrac{1}{20}$. De ahí se deduce que $\sqrt{101} < 10 + \dfrac{1}{20} = 10{,}05$. El valor real es $\sqrt{101} = 10{,}0498\ldots$.
:::

## Consecuencias del teorema de Lagrange

::::teorema{#derivata-nulla titolo="Funciones con derivada nula"}
Sea $f$ una función derivable en un intervalo $I$, con $f'(x) = 0$ para todo $x$ de $I$. Entonces $f$ es constante en $I$.

El recíproco ya se conoce por el tema de las derivadas, pues la derivada de una constante es $0$. El teorema sirve para demostrar identidades entre funciones. Por ejemplo, la función $f(x) = \sin^2 x + \cos^2 x$ tiene derivada $2\sin x \cos x - 2\cos x \sin x = 0$ en $\mathbb{R}$, por lo que es constante y su valor es $f(0) = 0 + 1 = 1$.

:::dimostrazione
Sean $x_1$ y $x_2$ dos puntos cualesquiera de $I$, con $x_1 < x_2$. La función $f$ es derivable en $I$, por lo que es continua en $[x_1, x_2]$ y derivable en $(x_1, x_2)$. Por el **teorema de Lagrange** existe un punto $c$ de $(x_1, x_2)$ tal que
$$
f(x_2) - f(x_1) = f'(c)\,(x_2 - x_1) .
$$
Como $f'(c) = 0$, el segundo miembro es nulo y, por tanto, $f(x_2) = f(x_1)$. Los dos puntos son arbitrarios, de modo que $f$ toma el mismo valor en todos los puntos de $I$.
:::
::::

:::teorema{#stessa-derivata titolo="Funciones con la misma derivada"}
Sean $f$ y $g$ dos funciones derivables en un intervalo $I$, con $f'(x) = g'(x)$ para todo $x$ de $I$. Entonces existe una constante $k$ tal que
$$
f(x) = g(x) + k \qquad \text{para todo } x \text{ de } I .
$$
La conclusión se deduce del teorema de las funciones con derivada nula aplicado a la diferencia $f - g$, cuya derivada es $f' - g' = 0$. Por ejemplo, las funciones que tienen derivada $2x$ en $\mathbb{R}$ son exactamente las funciones $x^2 + k$. Entre ellas, la que vale $5$ en $x = 1$ es $x^2 + 4$. Utilizaremos este teorema en el tema de las integrales indefinidas.
:::

:::attenzione
La hipótesis de que $I$ sea un *intervalo* es necesaria. La función $f(x) = \arctan x + \arctan \dfrac{1}{x}$ está definida para $x \neq 0$ y su derivada es
$$
f'(x) = \frac{1}{1 + x^2} + \frac{1}{1 + \dfrac{1}{x^2}} \cdot \left( -\frac{1}{x^2} \right) = \frac{1}{1 + x^2} - \frac{1}{x^2 + 1} = 0 .
$$
Sin embargo, $f$ no es constante, ya que $f(1) = \dfrac{\pi}{4} + \dfrac{\pi}{4} = \dfrac{\pi}{2}$ y $f(-1) = -\dfrac{\pi}{2}$. El dominio de $f$ está formado por dos intervalos y $f$ es constante en cada uno de ellos.

::grafico{f="atan(x)+atan(1/x)" legenda="y = \arctan x + \arctan \dfrac{1}{x}" punti="0,1.5708,vuoto;0,-1.5708,vuoto" xmin=-4 xmax=4 ymin=-2 ymax=2 titolo="La función $\arctan x + \arctan \dfrac{1}{x}$ tiene derivada nula en todos los puntos de su dominio, pero vale $\dfrac{\pi}{2}$ para $x > 0$ y $-\dfrac{\pi}{2}$ para $x < 0$"}

:::

::::teorema{#criterio-monotonia titolo="Criterio de monotonía"}
Sea $f$ una función derivable en un intervalo $I$.

- Si $f'(x) > 0$ para todo $x$ de $I$, entonces $f$ es **estrictamente creciente** en $I$, es decir, $x_1 < x_2$ implica $f(x_1) < f(x_2)$.
- Si $f'(x) < 0$ para todo $x$ de $I$, entonces $f$ es **estrictamente decreciente** en $I$, es decir, $x_1 < x_2$ implica $f(x_1) > f(x_2)$.

El criterio permite hallar los intervalos en los que una función crece o decrece estudiando el signo de su derivada. Para $f(x) = x^3 - 6x^2 + 9x$ se tiene
$$
f'(x) = 3x^2 - 12x + 9 = 3\,(x - 1)(x - 3) .
$$
El trinomio es positivo para $x < 1$ y para $x > 3$, y negativo para $1 < x < 3$. Por tanto, $f$ es creciente en $(-\infty, 1]$ y en $[3, +\infty)$ y decreciente en $[1, 3]$. Los extremos $1$ y $3$ se pueden incluir en los intervalos porque el criterio también se cumple para una función continua en $[a, b]$ con derivada positiva o negativa en $(a, b)$. El criterio sigue siendo válido si $f'$ mantiene su signo y solo se anula en un número finito de puntos de $I$, como ocurre con $x^3$ en $0$.

::grafico{f="x^3-6*x^2+9*x;3*x^2-12*x+9" punti="1,4,pieno;3,0,pieno" segmenti="1,0,1,4" xmin=-1 xmax=5 ymin=-4 ymax=8 legenda="y = x^3 - 6x^2 + 9x;y = 3x^2 - 12x + 9" titolo="La derivada $f'(x) = 3x^2 - 12x + 9$ es negativa entre $1$ y $3$, donde $f(x) = x^3 - 6x^2 + 9x$ decrece, y es positiva fuera de $[1, 3]$, donde $f$ crece"}

:::dimostrazione
Demostraremos el primer caso. El segundo es análogo. Sean $x_1$ y $x_2$ dos puntos de $I$, con $x_1 < x_2$. La función $f$ es continua en $[x_1, x_2]$ y derivable en $(x_1, x_2)$, por lo que, según el **teorema de Lagrange**, existe un punto $c$ de $(x_1, x_2)$ tal que
$$
f(x_2) - f(x_1) = f'(c)\,(x_2 - x_1) .
$$
El factor $f'(c)$ es positivo por hipótesis y el factor $x_2 - x_1$ es positivo porque $x_1 < x_2$. Por tanto, el producto es positivo, de modo que $f(x_2) > f(x_1)$.
:::
::::

:::osservazione{#monotonia-derivata-segno titolo="El recíproco del criterio"}
Si $f$ es derivable y creciente en un intervalo, entonces $f'(x) \geq 0$ en todos sus puntos. En efecto, tanto para $h > 0$ como para $h < 0$, el numerador y el denominador del cociente incremental $\dfrac{f(x + h) - f(x)}{h}$ tienen el mismo signo o el numerador es cero, por lo que el cociente es $\geq 0$ y su límite es $\geq 0$ por la conservación del signo. Sin embargo, la derivada de una función estrictamente creciente puede anularse en algún punto, como la de $x^3$ en $0$. Del teorema de Lagrange también se deduce el criterio de derivabilidad que vimos en el tema de las derivadas.
:::

:::attenzione
El criterio de monotonía requiere un *intervalo*. La función $f(x) = \dfrac{1}{x}$ tiene derivada $-\dfrac{1}{x^2} < 0$ en todos los puntos de su dominio, pero no es decreciente en todo el dominio, ya que $-1 < 1$ y $f(-1) = -1 < f(1) = 1$. La función es decreciente en $(-\infty, 0)$ y en $(0, +\infty)$ por separado.
:::

## Teorema de Cauchy

:::teorema{#teorema-cauchy titolo="Teorema de Cauchy"}
Sean $f$ y $g$ dos funciones que cumplen las siguientes condiciones en un intervalo de longitud positiva.
$$
\begin{cases}
f \text{ y } g \text{ son continuas en } [a, b] \\
f \text{ y } g \text{ son derivables en } (a, b) \\
g'(x) \neq 0 \text{ para todo } x \text{ de } (a, b)
\end{cases}
$$
Entonces $g(b) \neq g(a)$ y existe al menos un punto $c$ de $(a, b)$ tal que
$$
\frac{f(b) - f(a)}{g(b) - g(a)} = \frac{f'(c)}{g'(c)} .
$$
El teorema de Lagrange es el caso particular $g(x) = x$, pues entonces $g(b) - g(a) = b - a$ y $g'(c) = 1$. Del teorema de Rolle se deduce que $g(b) \neq g(a)$, ya que, de lo contrario, $g'$ se anularía en un punto de $(a, b)$. Para obtener la conclusión, aplicamos el teorema de Rolle a la función
$$
h(x) = f(x)\,\big( g(b) - g(a) \big) - g(x)\,\big( f(b) - f(a) \big) ,
$$
que en $a$ y en $b$ toma el mismo valor $f(a)\,g(b) - g(a)\,f(b)$. El teorema de Cauchy permite justificar la regla de L'Hôpital.
:::

:::esempio{titolo="Punto del teorema de Cauchy para dos potencias"}
Sean $f(x) = x^2$ y $g(x) = x^3$ en el intervalo $[1, 2]$. Ambas funciones son polinomios y $g'(x) = 3x^2$ es distinta de $0$ en $(1, 2)$, de modo que se cumplen las hipótesis. Se tiene
$$
\frac{f(2) - f(1)}{g(2) - g(1)} = \frac{4 - 1}{8 - 1} = \frac{3}{7} ,
\qquad
\frac{f'(c)}{g'(c)} = \frac{2c}{3c^2} = \frac{2}{3c} .
$$
De la ecuación $\dfrac{2}{3c} = \dfrac{3}{7}$ se obtiene $9c = 14$, es decir, $c = \dfrac{14}{9} \approx 1{,}56$, que pertenece a $(1, 2)$.
:::

## Regla de L'Hôpital

:::teorema{#teorema-de-l-hopital titolo="Regla de L'Hôpital"}
Sean $f$ y $g$ dos funciones derivables en un entorno $I(x_0)$, salvo quizá en el punto $x_0$, con $g'(x) \neq 0$ en dicho entorno salvo quizá en ese mismo punto. Supongamos que el límite $\displaystyle\lim_{x \to x_0} \frac{f(x)}{g(x)}$ presenta la indeterminación $\dfrac{0}{0}$ o $\dfrac{\infty}{\infty}$. Si existe el límite del cociente de las derivadas, ya sea finito o infinito, entonces
$$
\lim_{x \to x_0} \frac{f(x)}{g(x)} = \lim_{x \to x_0} \frac{f'(x)}{g'(x)} .
$$
La regla también es válida para los límites por la derecha y por la izquierda, así como para $x \to +\infty$ y $x \to -\infty$. El numerador y el denominador se derivan *por separado*. No se deriva el cociente $\dfrac{f}{g}$ mediante la regla de derivación de un cociente. Por ejemplo, el límite $\displaystyle\lim_{x \to 1} \frac{\ln x}{x^2 - 1}$ presenta la indeterminación $\dfrac{0}{0}$ y se obtiene
$$
\lim_{x \to 1} \frac{\ln x}{x^2 - 1} = \lim_{x \to 1} \frac{\dfrac{1}{x}}{2x} = \lim_{x \to 1} \frac{1}{2x^2} = \frac{1}{2} .
$$
En el caso $\dfrac{0}{0}$ con $x_0$ finito, la demostración se deduce del teorema de Cauchy. El caso general se estudia en la universidad.
:::

:::esempio{titolo="Aplicación repetida de la regla"}
Si el límite de $\dfrac{f'}{g'}$ también presenta una indeterminación y se cumplen las hipótesis, se vuelve a aplicar la regla, esta vez con las derivadas segundas. El límite
$$
\lim_{x \to 0} \frac{e^{x} - 1 - x}{x^2}
$$
presenta la indeterminación $\dfrac{0}{0}$. Al derivar el numerador y el denominador se obtiene $\dfrac{e^{x} - 1}{2x}$, que para $x \to 0$ sigue presentando la indeterminación $\dfrac{0}{0}$. Al derivar de nuevo se obtiene $\dfrac{e^{x}}{2}$, que tiende a $\dfrac{1}{2}$. Por tanto, al aplicar dos veces la regla de L'Hôpital se concluye que el límite inicial vale $\dfrac{1}{2}$.
:::

:::attenzione
Antes de aplicar la regla hay que comprobar que el límite presenta realmente una de las indeterminaciones $\dfrac{0}{0}$ o $\dfrac{\infty}{\infty}$. El límite $\displaystyle\lim_{x \to 0} \frac{x + 1}{x + 2}$ *no* presenta ninguna indeterminación y por sustitución vale $\dfrac{1}{2}$. En cambio, el cociente de las derivadas es $\dfrac{1}{1} = 1$, que daría un resultado erróneo. Además, la regla solo permite calcular el límite si existe el límite de $\dfrac{f'}{g'}$. Para $\displaystyle\lim_{x \to +\infty} \frac{x + \sin x}{x}$, el cociente de las derivadas es $1 + \cos x$, que no tiene límite. Aun así, el límite inicial existe y vale $1$, porque $\dfrac{x + \sin x}{x} = 1 + \dfrac{\sin x}{x}$ y $\dfrac{\sin x}{x}$ tiende a $0$.
:::

:::teorema{#confronto-infiniti titolo="Jerarquía de infinitos"}
Para todo $a > 0$ y todo número natural $n$, con $n \geq 1$, se cumple
$$
\lim_{x \to +\infty} \frac{\ln x}{x^{a}} = 0 ,
\qquad
\lim_{x \to +\infty} \frac{x^{n}}{e^{x}} = 0 .
$$
En otras palabras, para $x \to +\infty$, el logaritmo es un infinito de orden inferior a cualquier potencia de exponente positivo de $x$, y cualquier potencia de exponente entero positivo de $x$ es un infinito de orden inferior a $e^{x}$. Los dos límites presentan la indeterminación $\dfrac{\infty}{\infty}$. Para el primero, la regla de L'Hôpital da
$$
\lim_{x \to +\infty} \frac{\dfrac{1}{x}}{a\,x^{a-1}} = \lim_{x \to +\infty} \frac{1}{a\,x^{a}} = 0 .
$$
En el segundo, cada aplicación de la regla reduce en $1$ el exponente de $x$ y mantiene $e^{x}$ en el denominador. Tras $n$ aplicaciones se obtiene $\dfrac{n!}{e^{x}}$, que tiende a $0$. Por ejemplo, $\displaystyle\lim_{x \to +\infty} \frac{x^2}{e^{x}} = \lim_{x \to +\infty} \frac{2x}{e^{x}} = \lim_{x \to +\infty} \frac{2}{e^{x}} = 0$. Así se demuestran, para la base $e$, los límites de la jerarquía de infinitos enunciados en el tema de los límites.
:::

## Indeterminaciones 0 · ∞ e ∞ − ∞

:::osservazione{#forma-zero-per-infinito titolo="Indeterminación cero por infinito"}
Supongamos que $\displaystyle\lim_{x \to x_0} f(x) = 0$ y $\displaystyle\lim_{x \to x_0} g(x) = \infty$. El producto $f \cdot g$ se puede escribir como cociente de dos maneras, siempre que los denominadores estén definidos y no se anulen
$$
f \cdot g = \frac{f}{\dfrac{1}{g}}
\qquad \text{o} \qquad
f \cdot g = \frac{g}{\dfrac{1}{f}} ,
$$
la primera con la indeterminación $\dfrac{0}{0}$ y la segunda con la indeterminación $\dfrac{\infty}{\infty}$. Si se cumplen las hipótesis, se aplica la regla de L'Hôpital al cociente. Para $\displaystyle\lim_{x \to 0^+} x \ln x$ se pasa el factor $x$ al denominador en forma de inverso.
$$
\lim_{x \to 0^+} x \ln x = \lim_{x \to 0^+} \frac{\ln x}{\dfrac{1}{x}} = \lim_{x \to 0^+} \frac{\dfrac{1}{x}}{-\dfrac{1}{x^2}} = \lim_{x \to 0^+} (-x) = 0 .
$$
Se elige la expresión en la que las derivadas son más sencillas. Con la otra expresión, $\dfrac{x}{\dfrac{1}{\ln x}}$, la derivada del denominador es $-\dfrac{1}{x \ln^2 x}$ y el cociente de las derivadas es más complicado que el inicial.

::grafico{f="x*log(x)" punti="0,0,vuoto" xmin=-1 xmax=3 ymin=-1 ymax=3 titolo="La gráfica de $x \ln x$ se acerca al origen para $x \to 0^+$ porque el límite con la indeterminación $0 \cdot \infty$ vale $0$. El valor mínimo es $-\dfrac{1}{e}$ y se alcanza en $x = \dfrac{1}{e}$"}

:::

:::osservazione{#forma-infinito-meno-infinito titolo="Indeterminación infinito menos infinito"}
Una diferencia de dos funciones que tienden ambas a $+\infty$ o ambas a $-\infty$ se transforma en un cociente, normalmente reduciendo las fracciones a común denominador. El límite $\displaystyle\lim_{x \to 0^+} \left( \frac{1}{x} - \frac{1}{e^{x} - 1} \right)$ presenta la indeterminación $\infty - \infty$. Al reducir a común denominador se obtiene
$$
\lim_{x \to 0^+} \frac{e^{x} - 1 - x}{x\,\left( e^{x} - 1 \right)} ,
$$
que presenta la indeterminación $\dfrac{0}{0}$. Al derivar el numerador y el denominador se obtiene $\dfrac{e^{x} - 1}{e^{x} - 1 + x\,e^{x}}$, que sigue presentando la indeterminación $\dfrac{0}{0}$. Al derivar de nuevo se obtiene
$$
\frac{e^{x}}{2e^{x} + x\,e^{x}} = \frac{1}{2 + x} ,
$$
que tiende a $\dfrac{1}{2}$. Por tanto, el límite vale $\dfrac{1}{2}$ y se obtiene el mismo valor para $x \to 0^-$.
:::

## Indeterminaciones 1^∞, 0^0 e ∞^0

:::osservazione{#forme-esponenziali titolo="Indeterminaciones con la variable en el exponente"}
Para calcular un límite de la forma $\displaystyle\lim_{x \to x_0} f(x)^{g(x)}$, con $f(x) > 0$, se escribe la potencia como una exponencial de base $e$
$$
f(x)^{g(x)} = e^{\,g(x) \ln f(x)} .
$$
Si el exponente $g(x) \ln f(x)$ tiende a $L$, entonces $f(x)^{g(x)}$ tiende a $e^{L}$ porque la función exponencial es continua. Así, el cálculo del límite se reduce al del límite del exponente. En las indeterminaciones $1^{\infty}$, $0^{0}$ e $\infty^{0}$, el exponente presenta la indeterminación $0 \cdot \infty$, que se puede resolver escribiendo el producto como cociente y aplicando la regla de L'Hôpital si se cumplen sus hipótesis.

- En la forma $0^{0}$, para $\displaystyle\lim_{x \to 0^+} x^{x}$ el exponente es $x \ln x$, que tiende a $0$, por lo que el límite es $e^{0} = 1$.
- En la forma $1^{\infty}$, para $\displaystyle\lim_{x \to 0} (\cos x)^{\frac{1}{x^2}}$ el exponente es $\dfrac{\ln \cos x}{x^2}$ y presenta la indeterminación $\dfrac{0}{0}$. Por la regla de L'Hôpital, su límite es igual al de $\dfrac{-\dfrac{\sin x}{\cos x}}{2x} = -\dfrac{1}{2 \cos x} \cdot \dfrac{\sin x}{x}$, que tiende a $-\dfrac{1}{2}$. Por tanto, el límite es $e^{-\frac{1}{2}} = \dfrac{1}{\sqrt{e}}$.
- En la forma $\infty^{0}$, para $\displaystyle\lim_{x \to +\infty} x^{\frac{1}{x}}$ el exponente es $\dfrac{\ln x}{x}$, que tiende a $0$ por la jerarquía de infinitos. Por tanto, el límite es $e^{0} = 1$.

::grafico{f="x^x" punti="0,1,vuoto" xmin=-1 xmax=2 ymin=-1 ymax=4 titolo="La gráfica de $x^{x}$ para $x > 0$ se acerca al punto $(0, 1)$ porque el límite con la indeterminación $0^{0}$ vale $1$. Para $x = 2$ la función vale $2^{2} = 4$"}

:::

:::attenzione
Las indeterminaciones $1^{\infty}$, $0^{0}$ e $\infty^{0}$ se resuelven mediante el límite del exponente y el resultado puede variar de un caso a otro. El límite $\displaystyle\lim_{x \to 0} (\cos x)^{\frac{1}{x^2}}$ presenta la indeterminación $1^{\infty}$ y vale $\dfrac{1}{\sqrt{e}}$, *no* $1$. El límite $\displaystyle\lim_{x \to +\infty} \left( 1 + \frac{1}{x} \right)^{x}$, que presenta la misma indeterminación, vale $e$, como vimos en el tema de los límites.
:::
