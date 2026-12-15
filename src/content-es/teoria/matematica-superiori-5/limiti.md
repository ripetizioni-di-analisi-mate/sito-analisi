---
titolo: "Límites"
sommario: "Qué son los entornos y los puntos de acumulación, cómo se define el límite de una función en los cuatro casos, qué establecen los teoremas de unicidad, de conservación del signo y de comparación, cómo se calculan los límites con las reglas de las operaciones y los límites notables, cómo se comparan los infinitésimos y los infinitos y qué es el límite de una sucesión."
---

## Intervalos y entornos

:::definizione{#intervalli titolo="Intervalos"}
Sean $a$ y $b$ dos números reales con $a < b$. Un **intervalo** es el conjunto de los números reales comprendidos entre $a$ y $b$, con o sin los extremos.

| símbolo | números $x$ que contiene | nombre |
| --- | --- | --- |
| $[a, b]$ | $a \leq x \leq b$ | intervalo cerrado |
| $(a, b)$ | $a < x < b$ | intervalo abierto |
| $[a, b)$ | $a \leq x < b$ | cerrado por la izquierda y abierto por la derecha |
| $(a, b]$ | $a < x \leq b$ | abierto por la izquierda y cerrado por la derecha |

Los números $a$ y $b$ son los **extremos** del intervalo y la diferencia $b - a$ es su amplitud. Para escribir los intervalos no acotados se utilizan los símbolos $+\infty$ y $-\infty$. Por ejemplo, $[a, +\infty)$ es el conjunto de los números $x \geq a$, $(-\infty, b)$ es el conjunto de los números $x < b$ y el conjunto $\mathbb{R}$ también se escribe $(-\infty, +\infty)$.

Los intervalos se utilizan para expresar los dominios de las funciones y las soluciones de las inecuaciones. La solución de la inecuación $x^2 < 4$ es el intervalo abierto $(-2, 2)$, de amplitud $4$, y la de la inecuación $2x - 6 \geq 0$ es el intervalo no acotado $[3, +\infty)$.
:::

:::definizione{#intorni titolo="Entornos de un punto"}
Sea $x_0$ un número real y sea $\delta$ un número positivo. El **entorno simétrico** de $x_0$ de radio $\delta$ es el intervalo abierto $(x_0 - \delta, x_0 + \delta)$, cuyo centro es $x_0$. Sus puntos son los números $x$ cuya distancia a $x_0$ es menor que $\delta$, es decir, los que satisfacen la inecuación
$$
|x - x_0| < \delta .
$$
En general, se llama **entorno** de $x_0$, y se denota por $I(x_0)$, a todo intervalo abierto que contiene a $x_0$. El intervalo $[x_0, x_0 + \delta)$ se llama entorno por la derecha de $x_0$ y el intervalo $(x_0 - \delta, x_0]$ se llama entorno por la izquierda.

Los entornos permiten expresar con precisión que un número $x$ está cerca de $x_0$. Cuanto menor es el radio $\delta$, más cerca de $x_0$ están los puntos del entorno. Por ejemplo, el entorno simétrico de $3$ de radio $0{,}1$ es el intervalo $(2{,}9;\ 3{,}1)$, porque la inecuación $|x - 3| < 0{,}1$ equivale a $-0{,}1 < x - 3 < 0{,}1$, es decir, a $2{,}9 < x < 3{,}1$.
:::

:::definizione{#intorni-infinito titolo="Entornos del infinito"}
Sea $a$ un número real. Un **entorno de más infinito** es un intervalo $(a, +\infty)$ y un entorno de menos infinito es un intervalo $(-\infty, a)$. Para $a > 0$, el conjunto $(-\infty, -a) \cup (a, +\infty)$ se llama entorno del infinito, sin signo. Sus puntos son los números que satisfacen $|x| > a$.

Estos entornos permiten expresar con precisión que un número $x$ es muy grande o muy grande en valor absoluto. Por ejemplo, el intervalo $(1000, +\infty)$ es un entorno de $+\infty$ y los números que cumplen $|x| > 10$ forman un entorno del infinito.
:::

:::definizione{#punti-accumulazione titolo="Puntos de acumulación y puntos aislados"}
Sea $A$ un conjunto de números reales. Un número $x_0$ es un **punto de acumulación** de $A$ si todo entorno de $x_0$ contiene al menos un punto de $A$ distinto de $x_0$. El número $x_0$ puede pertenecer o no a $A$. Un punto $x_0$ de $A$ es un **punto aislado** de $A$ si existe un entorno de $x_0$ que no contiene ningún otro punto de $A$. Consideremos, por ejemplo, el conjunto $A = (0, 1] \cup \{2\}$.

- $0$ es un punto de acumulación de $A$ que no pertenece a $A$, porque todo entorno $(-\delta, \delta)$ con $\delta < 1$ contiene el punto $\dfrac{\delta}{2}$, que pertenece a $(0, 1]$.
- $2$ es un punto aislado de $A$, porque el entorno $(1{,}5;\ 2{,}5)$ no contiene ningún otro punto de $A$.

El límite de una función cuando $x$ tiende a $x_0$ solo se define si $x_0$ es un punto de acumulación del dominio $D$, porque $x$ debe poder acercarse a $x_0$ sin salir de $D$. Por ejemplo, la función $f(x) = \sqrt{x^3 - x^2}$ está definida cuando $x^2 (x - 1) \geq 0$, es decir, para $x = 0$ y para $x \geq 1$. Por tanto, su dominio es $D = \{0\} \cup [1, +\infty)$. El punto $0$ es aislado, por lo que no tiene sentido hablar del límite cuando $x \to 0$, mientras que el punto $1$ es de acumulación.
:::

## Límite finito cuando x tiende a un número

:::definizione{#limite-finito titolo="Límite finito en un punto"}
La idea es que los valores de $f(x)$ se acercan tanto como queramos a un número $\ell$ cuando $x$ se acerca a $x_0$. Para expresarlo con precisión, fijamos una distancia $\varepsilon$, tan pequeña como queramos, y exigimos que la distancia de $f(x)$ a $\ell$ sea menor que $\varepsilon$ para todos los valores de $x$ del dominio suficientemente próximos a $x_0$ y distintos de ese punto.

Sea $f$ una función con dominio $D$, sea $x_0$ un punto de acumulación de $D$ y sea $\ell$ un número real. Decimos que $f(x)$ **tiende** a $\ell$ cuando $x$ tiende a $x_0$, y escribimos
$$
\lim_{x \to x_0} f(x) = \ell ,
$$
si para todo número $\varepsilon > 0$ existe un número $\delta > 0$ tal que
$$
|f(x) - \ell| < \varepsilon \qquad \text{para todo } x \text{ de } D \text{ con } 0 < |x - x_0| < \delta .
$$
En otras palabras, la distancia de $f(x)$ a $\ell$ es menor que el número $\varepsilon$ elegido siempre que la distancia de $x$ a $x_0$ sea positiva y menor que un valor adecuado de $\delta$. La condición $0 < |x - x_0|$ excluye el punto $x_0$, por lo que el valor $f(x_0)$ no interviene en la definición e incluso es posible que la función no esté definida en $x_0$. Gráficamente, la desigualdad $|f(x) - \ell| < \varepsilon$ significa que el punto $\big( x, f(x) \big)$ está en la franja horizontal $\ell - \varepsilon < y < \ell + \varepsilon$.

Para $f(x) = 2x + 1$ y $x_0 = 1$, el límite es $\ell = 3$. En efecto, $|f(x) - 3| = |2x - 2| = 2\,|x - 1|$ y la inecuación $2\,|x - 1| < \varepsilon$ equivale a $|x - 1| < \dfrac{\varepsilon}{2}$. Por tanto, para todo $\varepsilon > 0$, el número $\delta = \dfrac{\varepsilon}{2}$ satisface la definición. Con $\varepsilon = 1$ se tiene $\delta = \dfrac{1}{2}$ y, para $\dfrac{1}{2} < x < \dfrac{3}{2}$, los valores de $f$ están comprendidos entre $2$ y $4$.

::grafico{f="2*x+1" area="4;2;0.5;1.5" segmenti="-1,2,3,2;-1,4,3,4;0.5,0,0.5,2;1.5,0,1.5,4" punti="1,3,pieno" xmin=-1 xmax=3 ymin=-1 ymax=7 legenda="y = 2x + 1" titolo="Con $\varepsilon = 1$ y $\delta = \dfrac{1}{2}$, para $\dfrac{1}{2} < x < \dfrac{3}{2}$ la gráfica de $y = 2x + 1$ está en la franja $2 < y < 4$"}

:::

:::esempio{titolo="Un límite en un punto excluido del dominio"}
La función $f(x) = \dfrac{x^2 - 4}{x - 2}$ tiene dominio $D = \mathbb{R} \setminus \{2\}$ y $2$ es un punto de acumulación de $D$. Para $x \neq 2$, factorizamos el numerador y simplificamos.
$$
\frac{x^2 - 4}{x - 2} = \frac{(x - 2)(x + 2)}{x - 2} = x + 2 .
$$
Comprobamos que el límite cuando $x \to 2$ es $4$. Para $x \neq 2$ se cumple que $|f(x) - 4| = |x + 2 - 4| = |x - 2|$, por lo que la desigualdad $|f(x) - 4| < \varepsilon$ se cumple para $0 < |x - 2| < \varepsilon$ y podemos tomar $\delta = \varepsilon$. La gráfica de $f$ es la recta $y = x + 2$ sin el punto $(2, 4)$. La función no está definida en $2$ y, aun así, el límite existe y vale $4$.

::grafico{f="(x^2-4)/(x-2)" punti="2,4,vuoto" segmenti="2,0,2,4;0,4,2,4" xmin=-3 xmax=4 ymin=-2 ymax=7 legenda="y = \dfrac{x^2 - 4}{x - 2}" titolo="La gráfica de $f(x) = \dfrac{x^2 - 4}{x - 2}$ es la recta $y = x + 2$ sin el punto $(2, 4)$ y el límite de $f$ cuando $x \to 2$ vale $4$"}

:::

:::definizione{#limite-destro-sinistro titolo="Límite por la derecha y límite por la izquierda"}
Si en la definición de límite solo consideramos los puntos con $x > x_0$, es decir, la condición $x_0 < x < x_0 + \delta$, obtenemos el **límite por la derecha**, que se escribe $\displaystyle\lim_{x \to x_0^+} f(x)$. Si solo consideramos los puntos con $x < x_0$, es decir, la condición $x_0 - \delta < x < x_0$, obtenemos el **límite por la izquierda** $\displaystyle\lim_{x \to x_0^-} f(x)$. Cuando podemos acercarnos al punto por ambos lados dentro del dominio, el límite cuando $x \to x_0$ existe y vale $\ell$ si y *solo si* los límites por la derecha y por la izquierda existen y ambos valen $\ell$.

Por ejemplo, la función que vale $x + 1$ para $x < 1$ y $4 - x$ para $x \geq 1$ tiene en $x_0 = 1$ límite por la izquierda igual a $2$, porque para $x < 1$ los valores de $x + 1$ se acercan a $2$, y límite por la derecha igual a $3$, porque para $x > 1$ los valores de $4 - x$ se acercan a $3$. Los dos límites son distintos, por lo que el límite cuando $x \to 1$ *no* existe.

::grafico{linee="-2,-1 1,2;1,3 4,0" punti="1,2,vuoto;1,3,pieno" segmenti="1,0,1,3" xmin=-2 xmax=4 ymin=-2 ymax=4 titolo="La función vale $x + 1$ para $x < 1$ y $4 - x$ para $x \geq 1$, así que en $x_0 = 1$ el límite por la izquierda es $2$ y el límite por la derecha es $3$"}

:::

## Límite infinito cuando x tiende a un número

:::definizione{#limite-infinito titolo="Límite infinito en un punto"}
La idea es que los valores de $f(x)$ superan cualquier número dado cuando $x$ se acerca a $x_0$. Sea $f$ una función con dominio $D$ y sea $x_0$ un punto de acumulación de $D$. Escribimos
$$
\lim_{x \to x_0} f(x) = +\infty
$$
si para todo número $M > 0$ existe un número $\delta > 0$ tal que $f(x) > M$ para todo $x$ de $D$ con $0 < |x - x_0| < \delta$. El número $M$ es un umbral, tan grande como queramos, que los valores de $f$ superan cuando $x$ está suficientemente cerca de $x_0$. El límite es $-\infty$ si en la misma definición sustituimos la condición $f(x) > M$ por $f(x) < -M$.

Para $f(x) = \dfrac{1}{x^2}$ y $x_0 = 0$, el límite es $+\infty$. En efecto, para $x \neq 0$, la inecuación $\dfrac{1}{x^2} > M$ equivale a $x^2 < \dfrac{1}{M}$, es decir, a $|x| < \dfrac{1}{\sqrt{M}}$, por lo que podemos tomar $\delta = \dfrac{1}{\sqrt{M}}$. Con $M = 4$ se obtiene $\delta = \dfrac{1}{2}$ y con $M = 100$ se obtiene $\delta = \dfrac{1}{10}$.

::grafico{f="1/x^2" asintoti="x=0" segmenti="-3,4,3,4;-0.5,0,-0.5,4;0.5,0,0.5,4" xmin=-3 xmax=3 ymin=-1 ymax=9 legenda="y = \dfrac{1}{x^2}" titolo="Con $M = 4$ y $\delta = \dfrac{1}{2}$, para $0 < |x| < \dfrac{1}{2}$ la gráfica de $y = \dfrac{1}{x^2}$ queda por encima de la recta $y = 4$"}

Si solo consideramos $x > x_0$ o solo $x < x_0$, obtenemos los límites infinitos por la derecha y por la izquierda. Por ejemplo, $\dfrac{1}{x}$ tiende a $+\infty$ cuando $x \to 0^+$ y a $-\infty$ cuando $x \to 0^-$, porque si $x$ es positivo y está cerca de $0$, el cociente $\dfrac{1}{x}$ es positivo y grande, mientras que si $x$ es negativo y está cerca de cero, el cociente es negativo y grande en valor absoluto. Cuando al menos uno de los dos límites en $x_0$ es infinito, la recta $x = x_0$ se llama asíntota vertical de la gráfica. Las asíntotas se estudian en el tema de continuidad y asíntotas.
:::

## Límites cuando x tiende a infinito

:::definizione{#limite-finito-all-infinito titolo="Límite finito en el infinito"}
Sea $f$ una función cuyo dominio $D$ contiene un entorno de $+\infty$. Escribimos
$$
\lim_{x \to +\infty} f(x) = \ell
$$
si para todo número $\varepsilon > 0$ existe un número $N > 0$ tal que $|f(x) - \ell| < \varepsilon$ para todo $x$ de $D$ con $x > N$. El número $N$ desempeña el papel que tenía $\delta$ en el límite en un punto, porque la condición $x > N$ indica que $x$ está en el entorno $(N, +\infty)$. Para $x \to -\infty$ se sustituye la condición $x > N$ por $x < -N$. Si $f(x)$ tiende a un número $\ell$ cuando $x \to +\infty$ o cuando $x \to -\infty$, la recta $y = \ell$ es una asíntota horizontal de la gráfica.

Para $f(x) = \dfrac{2x + 1}{x}$, el límite cuando $x \to +\infty$ es $2$. En efecto, $f(x) = 2 + \dfrac{1}{x}$ y para $x > 0$ se tiene $|f(x) - 2| = \dfrac{1}{x}$. La inecuación $\dfrac{1}{x} < \varepsilon$ equivale a $x > \dfrac{1}{\varepsilon}$, por lo que podemos tomar $N = \dfrac{1}{\varepsilon}$. Con $\varepsilon = \dfrac{1}{2}$ se tiene $N = 2$ y, para $x > 2$, los valores de $f$ están comprendidos entre $2$ y $\dfrac{5}{2}$.

::grafico{f="(2*x+1)/x" area="2.5;1.5;2;10" asintoti="y=2" segmenti="0,2.5,10,2.5;0,1.5,10,1.5;2,0,2,2.5" xmin=0 xmax=10 ymin=0 ymax=5 legenda="y = \dfrac{2x + 1}{x}" titolo="Con $\varepsilon = \dfrac{1}{2}$ y $N = 2$, para $x > 2$ la gráfica de $y = \dfrac{2x + 1}{x}$ está en la franja $\dfrac{3}{2} < y < \dfrac{5}{2}$"}

:::

:::definizione{#limite-infinito-all-infinito titolo="Límite infinito en el infinito"}
Sea $f$ una función cuyo dominio $D$ contiene un entorno de $+\infty$. Escribimos
$$
\lim_{x \to +\infty} f(x) = +\infty
$$
si para todo número $M > 0$ existe un número $N > 0$ tal que $f(x) > M$ para todo $x$ de $D$ con $x > N$. Las definiciones con $-\infty$ se obtienen sustituyendo $f(x) > M$ por $f(x) < -M$ o bien $x > N$ por $x < -N$, o haciendo ambas sustituciones a la vez.

Por ejemplo, $\sqrt{x}$ tiende a $+\infty$ cuando $x \to +\infty$. En efecto, la inecuación $\sqrt{x} > M$ equivale a $x > M^2$, por lo que podemos tomar $N = M^2$. Con $M = 10$ se obtiene $N = 100$ y, para $x > 100$, se cumple $\sqrt{x} > 10$.
:::

:::osservazione{#quattro-definizioni titolo="Comparación de las cuatro definiciones"}
Las cuatro definiciones tienen la misma estructura. Primero fijamos la condición sobre $f(x)$, con un valor arbitrario de $\varepsilon$ o de $M$, y luego buscamos la condición sobre $x$, en términos de $\delta$ o de $N$, que la garantiza.

| límite | condición sobre $f(x)$ | condición sobre $x$ |
| --- | --- | --- |
| $\displaystyle\lim_{x \to x_0} f(x) = \ell$ | $\lvert f(x) - \ell \rvert < \varepsilon$ | $0 < \lvert x - x_0 \rvert < \delta$ |
| $\displaystyle\lim_{x \to x_0} f(x) = +\infty$ | $f(x) > M$ | $0 < \lvert x - x_0 \rvert < \delta$ |
| $\displaystyle\lim_{x \to +\infty} f(x) = \ell$ | $\lvert f(x) - \ell \rvert < \varepsilon$ | $x > N$ |
| $\displaystyle\lim_{x \to +\infty} f(x) = +\infty$ | $f(x) > M$ | $x > N$ |

Para verificar un límite, partimos de la inecuación en $f(x)$ y la resolvemos respecto de $x$. El límite queda verificado si las soluciones incluyen todos los puntos del dominio que pertenecen a un entorno de $x_0$, con la posible excepción de $x_0$, o bien un entorno de $+\infty$.
:::

## Teoremas sobre límites

::::teorema{#unicita-limite titolo="Teorema de unicidad del límite"}
Si existe el límite de $f(x)$ cuando $x \to x_0$, ese límite es único.

El teorema permite hablar del *límite único* de una función. De él también se deduce una forma de demostrar que un límite no existe. Si al acercarnos a $x_0$ de dos maneras distintas obtenemos dos valores distintos, el límite no existe. Por ejemplo, $\dfrac{|x|}{x}$ vale $1$ para $x > 0$ y $-1$ para $x < 0$, por lo que en $0$ el límite por la derecha es $1$ y el límite por la izquierda es $-1$, y el límite cuando $x \to 0$ no existe. El teorema también se cumple para $x \to +\infty$, para $x \to -\infty$ y para los límites infinitos.

:::dimostrazione
La idea es que dos franjas horizontales suficientemente estrechas, centradas en dos números distintos, no tienen puntos en común. Demostramos por reducción al absurdo el caso de dos límites finitos. Supongamos que $f(x)$ tiende tanto a $\ell_1$ como a $\ell_2$, con $\ell_1 < \ell_2$, y elijamos
$$
\varepsilon = \frac{\ell_2 - \ell_1}{2} ,
$$
es decir, la mitad de la distancia entre los dos números. Como $f(x)$ tiende a $\ell_1$, existe $\delta_1 > 0$ tal que $|f(x) - \ell_1| < \varepsilon$ para $0 < |x - x_0| < \delta_1$ y, en particular, $f(x) < \ell_1 + \varepsilon$. Como $f(x)$ tiende a $\ell_2$, existe $\delta_2 > 0$ tal que $|f(x) - \ell_2| < \varepsilon$ para $0 < |x - x_0| < \delta_2$ y, en particular, $f(x) > \ell_2 - \varepsilon$.

Sea $\delta$ el menor de los números $\delta_1$ y $\delta_2$. Como $x_0$ es un punto de acumulación del dominio, existe un punto $x$ del dominio con $0 < |x - x_0| < \delta$ y para ese punto se cumplen ambas desigualdades. Con el valor elegido de $\varepsilon$ se tiene
$$
\ell_1 + \varepsilon = \ell_2 - \varepsilon = \frac{\ell_1 + \ell_2}{2} ,
$$
por lo que deberían cumplirse a la vez $f(x) < \dfrac{\ell_1 + \ell_2}{2}$ y $f(x) > \dfrac{\ell_1 + \ell_2}{2}$, lo cual es imposible. Por tanto, $\ell_1 = \ell_2$.
:::
::::

::::teorema{#permanenza-segno titolo="Teorema de conservación del signo"}
Si $\displaystyle\lim_{x \to x_0} f(x) = \ell$ con $\ell \neq 0$, existe un entorno $I(x_0)$ en el que $f(x)$ tiene el mismo signo que $\ell$ para todo $x$ del dominio distinto de $x_0$.

El teorema permite conocer el signo de una función cerca de $x_0$ a partir del signo del límite, sin resolver una inecuación. Por ejemplo, $\displaystyle\lim_{x \to 2} \left( x^3 - 3x \right) = 8 - 6 = 2$, que es positivo, por lo que $x^3 - 3x > 0$ en un entorno de $2$. El teorema también se cumple para $x \to \pm\infty$.

:::dimostrazione
Demostramos el caso $\ell > 0$. La idea es utilizar en la definición de límite una distancia $\varepsilon$ menor que $\ell$, de modo que la franja en torno a $\ell$ quede por completo por encima del eje $x$. Con $\varepsilon = \dfrac{\ell}{2}$ existe $\delta > 0$ tal que, para todo $x$ del dominio con $0 < |x - x_0| < \delta$,
$$
|f(x) - \ell| < \frac{\ell}{2} ,
\qquad
\text{es decir}
\qquad
\ell - \frac{\ell}{2} < f(x) < \ell + \frac{\ell}{2} .
$$
En particular, $f(x) > \dfrac{\ell}{2} > 0$, por lo que $f(x)$ es positivo en el entorno $(x_0 - \delta, x_0 + \delta)$, con la posible excepción de $x_0$. En el caso $\ell < 0$ elegimos $\varepsilon = -\dfrac{\ell}{2}$ y, de la misma manera, obtenemos $f(x) < \dfrac{\ell}{2} < 0$.
:::
::::

:::attenzione
Una función positiva cerca de $x_0$ puede tener límite $0$. La función $x^2$ es positiva para todo $x \neq 0$ y $\displaystyle\lim_{x \to 0} x^2 = 0$. Por tanto, si $f(x) > 0$ en un entorno de $x_0$ y existe el límite $\ell$, solo podemos concluir que $\ell \geq 0$. En efecto, si se cumpliera $\ell < 0$, por el teorema de conservación del signo la función sería negativa cerca de $x_0$.
:::

::::teorema{#teorema-confronto titolo="Teorema de comparación"}
Sean $f$, $g$ y $h$ tres funciones definidas en un entorno de $x_0$, con la posible excepción de $x_0$, tales que
$$
g(x) \leq f(x) \leq h(x)
$$
para todo $x$ del entorno distinto de $x_0$. Si $\displaystyle\lim_{x \to x_0} g(x) = \lim_{x \to x_0} h(x) = \ell$, entonces también $\displaystyle\lim_{x \to x_0} f(x) = \ell$.

Este teorema, también llamado teorema del sándwich, permite calcular el límite de una función comprendida entre dos funciones que tienen el mismo límite. También se cumple para $x \to \pm\infty$. Por ejemplo, para calcular $\displaystyle\lim_{x \to +\infty} \frac{\sin x}{x}$ partimos de $-1 \leq \sin x \leq 1$. Para $x > 0$, dividimos los tres miembros por $x$ y obtenemos
$$
-\frac{1}{x} \leq \frac{\sin x}{x} \leq \frac{1}{x} .
$$
Las dos funciones de los extremos tienden a $0$ cuando $x \to +\infty$, por lo que, por el **teorema de comparación**, también $\dfrac{\sin x}{x}$ tiende a $0$.

::grafico{f="sin(x)/x;1/x;-1/x" xmin=0 xmax=20 ymin=-1 ymax=1.5 legenda="y = \dfrac{\sin x}{x};y = \dfrac{1}{x};y = -\dfrac{1}{x}" titolo="Para $x > 0$, la gráfica de $y = \dfrac{\sin x}{x}$ queda entre las de $y = -\dfrac{1}{x}$ y $y = \dfrac{1}{x}$, que tienden a $0$ cuando $x \to +\infty$"}

:::dimostrazione
La idea es que $f$ está comprendida entre dos funciones cuyas gráficas, cerca de $x_0$, quedan ambas dentro de la franja $\ell - \varepsilon < y < \ell + \varepsilon$. Fijamos $\varepsilon > 0$. Como $g(x)$ tiende a $\ell$, existe $\delta_1 > 0$ tal que $\ell - \varepsilon < g(x)$ para $0 < |x - x_0| < \delta_1$. Como $h(x)$ tiende a $\ell$, existe $\delta_2 > 0$ tal que $h(x) < \ell + \varepsilon$ para $0 < |x - x_0| < \delta_2$. Elegimos un valor de $\delta$ que no supere ni $\delta_1$ ni $\delta_2$ y que sea lo bastante pequeño para que el intervalo $(x_0 - \delta, x_0 + \delta)$ esté contenido en el entorno de la hipótesis. Para $0 < |x - x_0| < \delta$ se cumplen entonces las tres desigualdades a la vez y
$$
\ell - \varepsilon < g(x) \leq f(x) \leq h(x) < \ell + \varepsilon .
$$
Por tanto, $|f(x) - \ell| < \varepsilon$. El número $\varepsilon$ es arbitrario, de modo que $f(x)$ tiende a $\ell$.
:::
::::

:::osservazione{#confronto-infinito titolo="Comparación con un límite infinito"}
Si $f(x) \geq g(x)$ en un entorno de $x_0$ y $g(x)$ tiende a $+\infty$, entonces $f(x)$ también tiende a $+\infty$. En efecto, cuando $g(x) > M$, también se cumple $f(x) \geq g(x) > M$. En este caso basta una sola función de comparación. Por ejemplo, $x + \sin x \geq x - 1$, porque $\sin x \geq -1$, y $x - 1$ tiende a $+\infty$ cuando $x \to +\infty$, por lo que $\displaystyle\lim_{x \to +\infty} (x + \sin x) = +\infty$. Del mismo modo, si $f(x) \leq g(x)$ y $g(x)$ tiende a $-\infty$, también $f(x)$ tiende a $-\infty$.
:::

## Cálculo de límites e indeterminaciones

:::teorema{#limiti-funzioni-elementari titolo="Límites de las funciones elementales"}
Sea $f$ una función elemental (un polinomio, una función racional, una raíz, una exponencial, un logaritmo o una función trigonométrica) o una función obtenida a partir de estas mediante sumas, productos, cocientes y composiciones. Si $x_0$ pertenece al dominio de $f$ y es un punto de acumulación de dicho dominio, entonces
$$
\lim_{x \to x_0} f(x) = f(x_0) .
$$
En estos casos, el límite se calcula sustituyendo $x_0$ en lugar de $x$. Por ejemplo,
$$
\lim_{x \to 2} \left( x^3 - x + 1 \right) = 7 ,
\qquad
\lim_{x \to \frac{\pi}{3}} \cos x = \frac{1}{2} ,
\qquad
\lim_{x \to e} \ln x = 1 .
$$
Esta propiedad se llama continuidad y se estudia en el tema de continuidad y asíntotas. En los extremos del dominio podemos leer los límites en las gráficas de las funciones elementales estudiadas en el tema de funciones y sus propiedades.

| $f(x)$ | límites en los extremos del dominio |
| --- | --- |
| $x^n$, con $n$ natural, $n \geq 1$ | $+\infty$ cuando $x \to +\infty$. Cuando $x \to -\infty$, el límite es $+\infty$ si $n$ es par y $-\infty$ si $n$ es impar |
| $\sqrt{x}$ | $+\infty$ cuando $x \to +\infty$ |
| $a^{x}$, con $a > 1$ | $+\infty$ cuando $x \to +\infty$ y $0$ cuando $x \to -\infty$ |
| $a^{x}$, con $0 < a < 1$ | $0$ cuando $x \to +\infty$ y $+\infty$ cuando $x \to -\infty$ |
| $\log_a x$, con $a > 1$ | $+\infty$ cuando $x \to +\infty$ y $-\infty$ cuando $x \to 0^+$ |
| $\log_a x$, con $0 < a < 1$ | $-\infty$ cuando $x \to +\infty$ y $+\infty$ cuando $x \to 0^+$ |
| $\tan x$ | $+\infty$ cuando $x \to \left( \dfrac{\pi}{2} \right)^-$ y $-\infty$ cuando $x \to \left( \dfrac{\pi}{2} \right)^+$ |
| $\arctan x$ | $\dfrac{\pi}{2}$ cuando $x \to +\infty$ y $-\dfrac{\pi}{2}$ cuando $x \to -\infty$ |

Las funciones $\sin x$ y $\cos x$ no tienen límite cuando $x \to \pm\infty$ porque toman infinitas veces todos los valores comprendidos entre $-1$ y $1$.
:::

:::teorema{#operazioni-limiti titolo="Límites de la suma, del producto y del cociente"}
Supongamos que $\displaystyle\lim_{x \to x_0} f(x) = \ell$ y $\displaystyle\lim_{x \to x_0} g(x) = m$, con $\ell$ y $m$ números reales. Si el punto al que se aproxima la variable es de acumulación del dominio común, entonces
$$
\lim_{x \to x_0} \big( f(x) + g(x) \big) = \ell + m ,
\qquad
\lim_{x \to x_0} f(x)\,g(x) = \ell\,m ,
\qquad
\lim_{x \to x_0} \frac{f(x)}{g(x)} = \frac{\ell}{m} \quad \text{si } m \neq 0 .
$$
Los mismos resultados se cumplen para $x \to \pm\infty$. El teorema permite calcular el límite de una expresión a partir de los límites de sus partes. Por ejemplo,
$$
\lim_{x \to 0} \frac{e^{x} + \cos x}{x + 2} = \frac{1 + 1}{0 + 2} = 1 .
$$
Las demostraciones utilizan la definición de límite y se estudian en la universidad.
:::

:::teorema{#operazioni-infinito titolo="Operaciones con límites infinitos"}
Cuando al menos uno de los límites de $f$ y de $g$ es infinito o el denominador de un cociente tiende a cero, se aplican las siguientes reglas, donde $\ell$ es un número real y el signo del resultado se obtiene mediante la regla de los signos.

- Para la suma se cumple $\ell + (\pm\infty) = \pm\infty$, $\ (+\infty) + (+\infty) = +\infty$ y $\ (-\infty) + (-\infty) = -\infty$.
- Para el producto se cumple $\ell \cdot (\pm\infty) = \pm\infty$ si $\ell > 0$, con el signo opuesto si $\ell < 0$. Además, $\ (\pm\infty) \cdot (\pm\infty) = \pm\infty$, según la regla de los signos.
- Para el cociente se cumple $\dfrac{\ell}{\pm\infty} = 0$, $\ \dfrac{\pm\infty}{\ell} = \pm\infty$ si $\ell \neq 0$ y $\ \dfrac{\ell}{0} = \infty$ si $\ell \neq 0$.

Estas expresiones son abreviaturas. Por ejemplo, $\dfrac{\ell}{\pm\infty} = 0$ significa que si $f(x)$ tiende a $\ell$ y $g(x)$ tiende a $+\infty$ o a $-\infty$, entonces $\dfrac{f(x)}{g(x)}$ tiende a $0$. En la regla $\dfrac{\ell}{0}$, el signo del resultado depende del signo del numerador y del de $g(x)$ cerca de $x_0$. Si el denominador cambia de signo arbitrariamente cerca del punto, solo podemos asegurar que el valor absoluto del cociente tiende a infinito. Se escribe $0^+$ si $g(x)$ tiende a $0$ tomando valores positivos y $0^-$ si tiende a $0$ tomando valores negativos. Por ejemplo,
$$
\lim_{x \to 1^+} \frac{2}{x - 1} = \frac{2}{0^+} = +\infty ,
\qquad
\lim_{x \to 1^-} \frac{2}{x - 1} = \frac{2}{0^-} = -\infty ,
\qquad
\lim_{x \to +\infty} \frac{3}{x^2 + 1} = \frac{3}{+\infty} = 0 .
$$
:::

:::teorema{#limite-funzione-composta titolo="Límite de una función compuesta"}
Supongamos que $\displaystyle\lim_{x \to x_0} g(x) = t_0$, con $g(x) \neq t_0$ para todo $x \neq x_0$ de un entorno de $x_0$, y que $\displaystyle\lim_{t \to t_0} F(t) = L$. Si el punto al que tiende la variable es de acumulación del dominio de la función compuesta, entonces
$$
\lim_{x \to x_0} F\big( g(x) \big) = L .
$$
El teorema también se cumple cuando $x_0$, $t_0$ o $L$ son infinitos. Permite calcular un límite mediante el **cambio de variable** $t = g(x)$ y su demostración se estudia en la universidad. Por ejemplo, para $x \to 0^+$ se toma $t = \dfrac{1}{x}$, que tiende a $+\infty$. Como $e^{t}$ tiende a $+\infty$, se cumple $\displaystyle\lim_{x \to 0^+} e^{\frac{1}{x}} = +\infty$. En cambio, para $x \to 0^-$, $t = \dfrac{1}{x}$ tiende a $-\infty$ y $e^{t}$ tiende a $0$, por lo que $\displaystyle\lim_{x \to 0^-} e^{\frac{1}{x}} = 0$.
:::

:::definizione{#forme-indeterminate titolo="Indeterminaciones"}
En algunos casos, las reglas de las operaciones no determinan el resultado porque el límite depende de las funciones concretas que intervienen. Estos casos se llaman **indeterminaciones** y son siete.
$$
+\infty - \infty ,
\qquad
0 \cdot \infty ,
\qquad
\frac{0}{0} ,
\qquad
\frac{\infty}{\infty} ,
\qquad
1^{\infty} ,
\qquad
0^{0} ,
\qquad
\infty^{0} .
$$
Por ejemplo, cuando $x \to 0$, los cocientes $\dfrac{x}{x}$, $\dfrac{x^2}{x}$ y $\dfrac{x}{x^3}$ presentan todos la forma $\dfrac{0}{0}$, pero sus límites son $1$, $0$ y $+\infty$. Para calcular un límite que presenta una indeterminación, transformamos la expresión mediante una factorización, la extracción de un factor común o una racionalización, o bien utilizamos los límites notables. La regla de L’Hôpital, que se aplica a las formas $\dfrac{0}{0}$ y $\dfrac{\infty}{\infty}$, se estudia en el tema de los teoremas del cálculo diferencial.
:::

:::esempio{titolo="Resolución de una indeterminación mediante factorización"}
El límite
$$
\lim_{x \to 3} \frac{x^2 - 9}{x^2 - 2x - 3}
$$
presenta la forma $\dfrac{0}{0}$, porque el numerador y el denominador se anulan para $x = 3$. Por el teorema del factor, ambos polinomios son divisibles por $x - 3$ y, en el dominio del cociente, se tiene
$$
\frac{x^2 - 9}{x^2 - 2x - 3} = \frac{(x - 3)(x + 3)}{(x - 3)(x + 1)} = \frac{x + 3}{x + 1} \qquad \text{para } x \neq 3 .
$$
La simplificación es válida porque en el cálculo del límite se excluye el punto $x = 3$. La última expresión es una función racional definida en $3$, por lo que el límite vale $\dfrac{6}{4} = \dfrac{3}{2}$.
:::

:::teorema{#limiti-razionali-infinito titolo="Límites en el infinito de polinomios y funciones racionales"}
Cuando $x \to \pm\infty$, un polinomio tiene el mismo límite que su término de mayor grado. Consideremos una función racional $\dfrac{P(x)}{Q(x)}$, donde $P$ tiene grado $p$ y coeficiente principal $a$, y $Q$ tiene grado $q$ y coeficiente principal $b$.

- Si $p < q$, el límite es $0$.
- Si $p = q$, el límite es $\dfrac{a}{b}$.
- Si $p > q$, el límite es infinito, con el signo de $\dfrac{a\,x^{p}}{b\,x^{q}}$.

Estas reglas se obtienen sacando como factor común la potencia de mayor grado. Por ejemplo, cuando $x \to +\infty$,
$$
x^3 - 5x^2 + 2 = x^3 \left( 1 - \frac{5}{x} + \frac{2}{x^3} \right) \to +\infty ,
\qquad
\frac{3x^2 - x}{2x^2 + 5} = \frac{x^2 \left( 3 - \dfrac{1}{x} \right)}{x^2 \left( 2 + \dfrac{5}{x^2} \right)} \to \frac{3}{2} .
$$
En el primer caso, la indeterminación $+\infty - \infty$ desaparece porque el factor $1 - \dfrac{5}{x} + \dfrac{2}{x^3}$ tiende a $1$. En el segundo, la indeterminación $\dfrac{\infty}{\infty}$ desaparece tras simplificar $x^2$. Del mismo modo, $\dfrac{x + 1}{x^2 + 4}$ tiende a $0$.
:::

:::esempio{titolo="Indeterminaciones con radicales"}
El límite $\displaystyle\lim_{x \to 4} \frac{\sqrt{x} - 2}{x - 4}$ presenta la forma $\dfrac{0}{0}$. Multiplicamos el numerador y el denominador por $\sqrt{x} + 2$ y obtenemos en el numerador la diferencia de cuadrados $x - 4$.
$$
\frac{\sqrt{x} - 2}{x - 4} = \frac{(\sqrt{x} - 2)(\sqrt{x} + 2)}{(x - 4)(\sqrt{x} + 2)} = \frac{x - 4}{(x - 4)(\sqrt{x} + 2)} = \frac{1}{\sqrt{x} + 2} ,
$$
por lo que el límite vale $\dfrac{1}{4}$.

El límite $\displaystyle\lim_{x \to +\infty} \left( \sqrt{x^2 + 4x} - x \right)$ presenta la forma $+\infty - \infty$. Multiplicamos y dividimos por $\sqrt{x^2 + 4x} + x$ y después sacamos como factor común $x$, que es positivo.
$$
\begin{aligned}
\sqrt{x^2 + 4x} - x
&= \frac{x^2 + 4x - x^2}{\sqrt{x^2 + 4x} + x} \\[6pt]
&= \frac{4x}{x \left( \sqrt{1 + \dfrac{4}{x}} + 1 \right)} \\[6pt]
&= \frac{4}{\sqrt{1 + \dfrac{4}{x}} + 1} .
\end{aligned}
$$
Cuando $x \to +\infty$, el denominador tiende a $2$, por lo que el límite vale $2$.
:::

:::attenzione
Para extraer $x$ de una raíz cuadrada, utilizamos la igualdad $\sqrt{x^2} = |x|$, que para $x < 0$ da $\sqrt{x^2} = -x$. Por ejemplo, cuando $x \to -\infty$ se cumple $\sqrt{x^2 + 1} = |x| \sqrt{1 + \dfrac{1}{x^2}} = -x \sqrt{1 + \dfrac{1}{x^2}}$, por lo que
$$
\lim_{x \to -\infty} \frac{\sqrt{x^2 + 1}}{x} = \lim_{x \to -\infty} \left( -\sqrt{1 + \frac{1}{x^2}} \right) = -1 ,
$$
mientras que para $x \to +\infty$ el mismo límite vale $1$. El resultado $-1$ concuerda con el signo de la función, que para $x < 0$ es negativa.
:::

## Límites notables

::::teorema{#limite-notevole-seno titolo="Límite notable del seno"}
Con $x$ medido en radianes se cumple
$$
\lim_{x \to 0} \frac{\sin x}{x} = 1 .
$$
El límite presenta la forma $\dfrac{0}{0}$ y las transformaciones algebraicas no permiten calcularlo. El resultado indica que, si $x$ está cerca de $0$, el seno de $x$ es casi igual a $x$. Por ejemplo, $\sin 0{,}1 = 0{,}0998\ldots$. Este límite sirve para calcular la derivada de $\sin x$ en el tema de derivadas.

::grafico{f="sin(x)/x" punti="0,1,vuoto" xmin=-10 xmax=10 ymin=-1 ymax=2 legenda="y = \dfrac{\sin x}{x}" titolo="La función $y = \dfrac{\sin x}{x}$ no está definida en $0$ y su límite cuando $x \to 0$ es $1$"}

:::dimostrazione
Consideremos primero $0 < x < \dfrac{\pi}{2}$. En la circunferencia trigonométrica, de centro $O$ y radio $1$, tomemos el punto $A(1, 0)$ y el punto $P(\cos x, \sin x)$ de la circunferencia para el que el ángulo $A\widehat{O}P$ mide $x$ radianes. Sea además $T(1, \tan x)$ el punto en el que la recta $OP$ corta a la recta tangente a la circunferencia en $A$. La idea es comparar las áreas de tres figuras, cada una contenida en la siguiente, que son el triángulo $OAP$, el sector circular $OAP$ y el triángulo $OAT$.

::grafico{curve="cos(t),sin(t),0,1.5708" segmenti="0,0,1,0.8423;1,0,1,0.8423;0.7648,0.6442,1,0;0.7648,0.6442,0.7648,0" punti="0,0,pieno,O;1,0,pieno,A;0.7648,0.6442,pieno,P;1,0.8423,pieno,T" etichette="0.62,0.3,sin x;1.05,0.42,tan x" xmin=-0.2 xmax=1.4 ymin=-0.2 ymax=1.2 uguale=1 legenda=0 titolo="Para $0 < x < \dfrac{\pi}{2}$, el triángulo $OAP$ está contenido en el sector circular $OAP$, que a su vez está contenido en el triángulo $OAT$"}

- El triángulo $OAP$ tiene base $OA = 1$ y altura igual a la ordenada de $P$, es decir, $\sin x$, por lo que su área es $\dfrac{\sin x}{2}$.
- El sector circular tiene radio $1$ y ángulo $x$. El área de un sector es proporcional al ángulo y el círculo completo, de ángulo $2\pi$, tiene área $\pi$. Por tanto, el área del sector es $\dfrac{x}{2}$.
- El triángulo $OAT$ tiene base $OA = 1$ y altura $AT = \tan x$, por lo que su área es $\dfrac{\tan x}{2}$.

Cada figura está contenida en la siguiente, por lo que $\dfrac{\sin x}{2} < \dfrac{x}{2} < \dfrac{\tan x}{2}$. Al multiplicar por $2$, obtenemos
$$
\sin x < x < \frac{\sin x}{\cos x} .
$$
Como $\sin x > 0$, podemos dividir todos los miembros por $\sin x$ sin cambiar el sentido de las desigualdades.
$$
1 < \frac{x}{\sin x} < \frac{1}{\cos x} .
$$
Los tres miembros son positivos y, al tomar sus recíprocos, las desigualdades cambian de sentido.
$$
\cos x < \frac{\sin x}{x} < 1 .
$$
Cuando $x \to 0^+$, se cumple $\cos x \to 1$ y la constante $1$ tiende a $1$. Por el **teorema de comparación** obtenemos, por tanto, $\displaystyle\lim_{x \to 0^+} \frac{\sin x}{x} = 1$.

Para $x < 0$ observamos que $\dfrac{\sin(-x)}{-x} = \dfrac{-\sin x}{-x} = \dfrac{\sin x}{x}$, porque el seno es una función impar. La función $\dfrac{\sin x}{x}$ es, por tanto, par y su límite por la izquierda en $0$ es igual al límite por la derecha. Así pues, el límite cuando $x \to 0$ vale $1$.
:::
::::

:::teorema{#limiti-goniometrici titolo="Límites que se deducen del límite del seno"}
Con $x$ en radianes se cumplen las siguientes igualdades.
$$
\lim_{x \to 0} \frac{1 - \cos x}{x^2} = \frac{1}{2} ,
\qquad
\lim_{x \to 0} \frac{1 - \cos x}{x} = 0 ,
\qquad
\lim_{x \to 0} \frac{\tan x}{x} = 1 .
$$
Para el primero multiplicamos el numerador y el denominador por $1 + \cos x$ y utilizamos la identidad $1 - \cos^2 x = \sin^2 x$. Obtenemos
$$
\frac{1 - \cos x}{x^2} = \frac{1 - \cos^2 x}{x^2 (1 + \cos x)} = \left( \frac{\sin x}{x} \right)^2 \cdot \frac{1}{1 + \cos x} ,
$$
que tiende a $1^2 \cdot \dfrac{1}{2} = \dfrac{1}{2}$. El segundo se deduce del primero, porque $\dfrac{1 - \cos x}{x} = \dfrac{1 - \cos x}{x^2} \cdot x$ tiende a $\dfrac{1}{2} \cdot 0 = 0$. El tercero se deduce de $\dfrac{\tan x}{x} = \dfrac{\sin x}{x} \cdot \dfrac{1}{\cos x}$, que tiende a $1 \cdot 1 = 1$.

Por el teorema del límite de una función compuesta, los límites notables también se cumplen cuando en lugar de $x$ tenemos una función $g(x)$ que tiende a $0$, siempre que consideremos los puntos donde los cocientes están definidos. Por ejemplo, con $t = 5x$,
$$
\lim_{x \to 0} \frac{\sin (5x)}{x} = \lim_{x \to 0} 5 \cdot \frac{\sin (5x)}{5x} = 5 \cdot 1 = 5 .
$$
:::

:::esempio{titolo="Un límite con dos límites trigonométricos notables"}
El límite $\displaystyle\lim_{x \to 0} \frac{1 - \cos (2x)}{x \sin x}$ presenta la forma $\dfrac{0}{0}$. Multiplicamos y dividimos por $4x^2 = (2x)^2$ para que aparezca el límite notable del coseno con $t = 2x$.
$$
\frac{1 - \cos (2x)}{x \sin x} = \frac{1 - \cos (2x)}{(2x)^2} \cdot \frac{4x^2}{x \sin x} = \frac{1 - \cos (2x)}{(2x)^2} \cdot 4 \cdot \frac{x}{\sin x} .
$$
El primer factor tiende a $\dfrac{1}{2}$ y el último tiende a $1$, por lo que el límite vale $\dfrac{1}{2} \cdot 4 \cdot 1 = 2$.
:::

:::teorema{#limite-notevole-e titolo="Límite notable del número e"}
Se cumple
$$
\lim_{x \to +\infty} \left( 1 + \frac{1}{x} \right)^{x} = e ,
\qquad
\lim_{x \to -\infty} \left( 1 + \frac{1}{x} \right)^{x} = e ,
$$
donde $e = 2{,}71828\ldots$ es el número de Euler, la base de los logaritmos naturales. El límite presenta la forma $1^{\infty}$ porque la base tiende a $1$ y el valor absoluto del exponente tiende a infinito. Los valores de la función se acercan a $e$ cuando el valor absoluto de $x$ crece sin límite.

| $x$ | $1$ | $10$ | $100$ | $1000$ |
| --- | --- | --- | --- | --- |
| $\left( 1 + \dfrac{1}{x} \right)^{x}$ | $2$ | $2{,}5937\ldots$ | $2{,}7048\ldots$ | $2{,}7169\ldots$ |

La demostración se estudia en la universidad. De este límite se deducen los límites notables de las exponenciales y los logaritmos, que sirven para calcular las derivadas de $e^{x}$ y de $\ln x$.

::grafico{f="(1+1/x)^x" asintoti="y=2.71828" xmin=0 xmax=20 ymin=0 ymax=4 legenda="y = \left( 1 + \dfrac{1}{x} \right)^{x}" titolo="Para $x \to +\infty$, la función $y = \left( 1 + \dfrac{1}{x} \right)^{x}$ crece y su gráfica se acerca a la recta $y = e$"}

:::

:::teorema{#limiti-esponenziali-logaritmici titolo="Límites que se deducen del límite del número e"}
Para todo número real $k$ y para todo $a > 0$ se cumplen las siguientes igualdades.
$$
\lim_{x \to \pm\infty} \left( 1 + \frac{k}{x} \right)^{x} = e^{k} ,
\qquad
\lim_{x \to 0} (1 + x)^{\frac{1}{x}} = e ,
$$
$$
\lim_{x \to 0} \frac{\ln (1 + x)}{x} = 1 ,
\qquad
\lim_{x \to 0} \frac{e^{x} - 1}{x} = 1 ,
\qquad
\lim_{x \to 0} \frac{a^{x} - 1}{x} = \ln a ,
\qquad
\lim_{x \to 0} \frac{(1 + x)^{k} - 1}{x} = k .
$$
Se deducen mediante un cambio de variable.

- Para $k \neq 0$ tomamos $t = \dfrac{x}{k}$, que tiende a infinito, y obtenemos $\left( 1 + \dfrac{k}{x} \right)^{x} = \left[ \left( 1 + \dfrac{1}{t} \right)^{t} \right]^{k}$, que tiende a $e^{k}$. Para $k = 0$, la función vale $1 = e^{0}$.
- Con $t = \dfrac{1}{x}$, cuyo valor absoluto tiende a infinito cuando $x \to 0$, se tiene $(1 + x)^{\frac{1}{x}} = \left( 1 + \dfrac{1}{t} \right)^{t}$, que tiende a $e$.
- Por las propiedades de los logaritmos se cumple $\dfrac{\ln(1 + x)}{x} = \ln (1 + x)^{\frac{1}{x}}$, que tiende a $\ln e = 1$.
- Con $t = e^{x} - 1$, que tiende a $0$, se tiene $x = \ln (1 + t)$, por lo que $\dfrac{e^{x} - 1}{x} = \dfrac{t}{\ln(1 + t)}$, que tiende a $1$.
- Como $a^{x} = e^{x \ln a}$, para $a \neq 1$ se tiene $\dfrac{a^{x} - 1}{x} = \dfrac{e^{x \ln a} - 1}{x \ln a} \cdot \ln a$, que tiende a $\ln a$. Para $a = 1$, la función vale $0 = \ln 1$.
- Como $(1 + x)^{k} = e^{k \ln (1 + x)}$, para $k \neq 0$ se tiene $\dfrac{(1 + x)^{k} - 1}{x} = \dfrac{e^{k \ln(1 + x)} - 1}{k \ln (1 + x)} \cdot k \cdot \dfrac{\ln (1 + x)}{x}$, que tiende a $1 \cdot k \cdot 1 = k$. Si el exponente es cero, el numerador es idénticamente nulo y el límite también es cero.

Por ejemplo, $\displaystyle\lim_{x \to 0} \frac{\ln (1 + 3x)}{x} = \lim_{x \to 0} 3 \cdot \frac{\ln (1 + 3x)}{3x} = 3$ y $\displaystyle\lim_{x \to 0} \frac{\sqrt{1 + x} - 1}{x} = \frac{1}{2}$, en este último caso con $k = \dfrac{1}{2}$.
:::

:::esempio{titolo="Una indeterminación del tipo uno elevado a infinito"}
El límite $\displaystyle\lim_{x \to +\infty} \left( \frac{x + 2}{x} \right)^{3x}$ presenta la forma $1^{\infty}$, porque la base tiende a $1$. Escribimos la base como $1 + \dfrac{2}{x}$ y aplicamos las propiedades de las potencias.
$$
\left( \frac{x + 2}{x} \right)^{3x} = \left( 1 + \frac{2}{x} \right)^{3x} = \left[ \left( 1 + \frac{2}{x} \right)^{x} \right]^{3} .
$$
Por el límite notable con $k = 2$, la potencia $\left( 1 + \dfrac{2}{x} \right)^{x}$ tiende a $e^{2}$, por lo que el límite vale $\left( e^{2} \right)^{3} = e^{6}$.
:::

## Infinitésimos e infinitos

:::definizione{#infinitesimi titolo="Infinitésimos e infinitos"}
Una función $f$ es un **infinitésimo** cuando $x \to x_0$ si $\displaystyle\lim_{x \to x_0} f(x) = 0$, y es un **infinito** cuando $x \to x_0$ si el límite es $+\infty$, $-\infty$ o infinito sin signo. La misma definición se aplica cuando $x \to \pm\infty$. Por ejemplo, cuando $x \to 0$, las funciones $x^2$, $\sin x$, $1 - \cos x$ y $e^{x} - 1$ son infinitésimos, mientras que $\dfrac{1}{x^2}$ es un infinito. Cuando $x \to +\infty$, las funciones $e^{x}$ y $\ln x$ son infinitos y $\dfrac{1}{x}$ es un infinitésimo. El cociente de dos infinitésimos presenta la forma $\dfrac{0}{0}$ y el cociente de dos infinitos presenta la forma $\dfrac{\infty}{\infty}$. Por este motivo, para comparar dos infinitésimos o dos infinitos, calculamos el límite de su cociente.
:::

:::definizione{#confronto-infinitesimi titolo="Comparación de infinitésimos"}
Sean $f$ y $g$ dos infinitésimos cuando $x \to x_0$, con $g(x) \neq 0$ para $x \neq x_0$ cerca de $x_0$. Calculamos el límite $\displaystyle\lim_{x \to x_0} \frac{f(x)}{g(x)}$.

- Si el límite es $0$, $f$ es un infinitésimo de **orden superior** al de $g$, es decir, tiende a $0$ más deprisa.
- Si el límite es un número $\ell \neq 0$, $f$ y $g$ son infinitésimos del mismo orden. Si en particular $\ell = 1$, se dice que $f$ y $g$ son **equivalentes** y se escribe $f(x) \sim g(x)$.
- Si el límite es infinito, $f$ es un infinitésimo de orden inferior al de $g$.
- Si el límite no existe, los dos infinitésimos no son comparables.

Un infinitésimo $f$ tiene orden $\alpha > 0$ respecto de $x$, cuando $x \to 0$, si $\dfrac{f(x)}{x^{\alpha}}$ tiende a un número real distinto de $0$ por los lados en que está definida la potencia. De los límites notables se deduce que, cuando $x \to 0$,
$$
\sin x \sim x ,
\qquad
\tan x \sim x ,
\qquad
\ln (1 + x) \sim x ,
\qquad
e^{x} - 1 \sim x ,
\qquad
1 - \cos x \sim \frac{x^2}{2} .
$$
Por tanto, $1 - \cos x$ es un infinitésimo de orden $2$, es decir, de orden superior al de $x$, y $\sin x$ es un infinitésimo de orden $1$.

::grafico{f="x;1-cos(x)" xmin=-2 xmax=2 ymin=-2 ymax=2 uguale=1 legenda="y = x;y = 1 - \cos x" titolo="Para $x$ cerca de $0$, el valor absoluto de $1 - \cos x$ es mucho menor que el de $x$, porque $1 - \cos x$ es un infinitésimo de orden $2$"}

:::

:::teorema{#sostituzione-infinitesimi titolo="Principio de sustitución de infinitésimos"}
Supongamos que $f \sim f_1$ y $g \sim g_1$ cuando $x \to x_0$. Entonces
$$
\lim_{x \to x_0} \frac{f(x)}{g(x)} = \lim_{x \to x_0} \frac{f_1(x)}{g_1(x)} ,
$$
en el sentido de que, si existe uno de los dos límites, también existe el otro y ambos son iguales. En efecto,
$$
\frac{f(x)}{g(x)} = \frac{f(x)}{f_1(x)} \cdot \frac{f_1(x)}{g_1(x)} \cdot \frac{g_1(x)}{g(x)} ,
$$
y el primer y el último factor tienden a $1$. Además, en una suma de infinitésimos se pueden despreciar los de orden superior si no se anulan entre sí los términos dominantes. Por ejemplo, $x + 3x^2 \sim x$ cuando $x \to 0$, porque $\dfrac{x + 3x^2}{x} = 1 + 3x$ tiende a $1$.

Este principio permite sustituir cada infinitésimo por otro más sencillo. Por ejemplo, como $\sin (3x) \sim 3x$ y $e^{2x} - 1 \sim 2x$,
$$
\lim_{x \to 0} \frac{\sin (3x)}{e^{2x} - 1} = \lim_{x \to 0} \frac{3x}{2x} = \frac{3}{2} .
$$
:::

:::attenzione
La sustitución se aplica a los factores de un producto o de un cociente y no, en general, a los términos de una diferencia. En el límite $\displaystyle\lim_{x \to 0} \frac{\tan x - \sin x}{x^3}$, si sustituyéramos $\tan x$ y $\sin x$ por $x$, obtendríamos $\dfrac{0}{x^3} = 0$, que es incorrecto. En su lugar, escribimos el numerador como producto.
$$
\tan x - \sin x = \frac{\sin x}{\cos x} - \sin x = \frac{\sin x \, (1 - \cos x)}{\cos x} = \tan x \, (1 - \cos x) \sim x \cdot \frac{x^2}{2} ,
$$
por lo que el límite vale $\dfrac{1}{2}$.
:::

:::definizione{#confronto-infiniti titolo="Comparación de infinitos"}
Sean $f$ y $g$ dos infinitos cuando $x \to x_0$ o cuando $x \to \pm\infty$. Si $\dfrac{f(x)}{g(x)}$ tiende a infinito, $f$ es un infinito de **orden superior** al de $g$. Si tiende a un número distinto de $0$, los dos infinitos son del mismo orden. Si tiende a $0$, $f$ es de orden inferior. Cuando $x \to +\infty$, un polinomio de grado positivo $n$ es un infinito de orden $n$ respecto de $x$. Por ejemplo, $x^2 + 1$ es de orden superior al de $x$, porque $\dfrac{x^2 + 1}{x}$ tiende a $+\infty$.

En una suma de infinitos se pueden despreciar los de orden inferior si no se anulan entre sí los términos dominantes. La regla de los límites de las funciones racionales en el infinito es un caso particular de este principio. Por ejemplo, cuando $x \to +\infty$, la función $\dfrac{x^3 + x}{2x^3 - 5}$ tiene el mismo límite que $\dfrac{x^3}{2x^3} = \dfrac{1}{2}$.
:::

:::teorema{#gerarchia-infiniti titolo="Jerarquía de infinitos"}
Cuando $x \to +\infty$, con $\alpha > 0$ y $a > 1$, se cumplen las siguientes igualdades.
$$
\lim_{x \to +\infty} \frac{\ln x}{x^{\alpha}} = 0 ,
\qquad
\lim_{x \to +\infty} \frac{x^{\alpha}}{a^{x}} = 0 .
$$
Por tanto, cuando $x \to +\infty$, el logaritmo es un infinito de orden inferior al de cualquier potencia de $x$ de exponente positivo, y toda potencia de $x$ de exponente positivo es un infinito de orden inferior al de cualquier exponencial de base mayor que $1$. Entre dos exponenciales con $1 < a < b$ predomina la de base mayor, porque $\dfrac{a^{x}}{b^{x}} = \left( \dfrac{a}{b} \right)^{x}$ tiende a $0$. Los dos límites se demuestran mediante la regla de L’Hôpital en el tema de los teoremas del cálculo diferencial.

Por ejemplo, al dividir el numerador y el denominador por $2^{x}$,
$$
\lim_{x \to +\infty} \frac{x^3 + 2^{x}}{3 \cdot 2^{x} - x^5} = \lim_{x \to +\infty} \frac{\dfrac{x^3}{2^{x}} + 1}{3 - \dfrac{x^5}{2^{x}}} = \frac{0 + 1}{3 - 0} = \frac{1}{3} .
$$
:::

## Límites de sucesiones

:::definizione{#successioni titolo="Sucesiones"}
Una **sucesión** es una función que asigna a cada número natural $n$ un número real $a_n$, llamado término de índice $n$ de la sucesión. Por lo general, $n$ empieza en $0$ o en $1$. Por ejemplo, los términos de la sucesión $a_n = \dfrac{1}{n}$, con $n \geq 1$, son $1, \dfrac{1}{2}, \dfrac{1}{3}, \dfrac{1}{4}, \ldots$, y los de la sucesión $a_n = (-1)^n$ valen alternativamente $1$ y $-1$.
:::

:::definizione{#limite-successione titolo="Límite de una sucesión"}
La variable $n$ solo toma valores naturales, por lo que para una sucesión solo se estudia el límite cuando $n \to +\infty$. Se escribe $\displaystyle\lim_{n \to +\infty} a_n = \ell$ si para todo $\varepsilon > 0$ existe un número $N$ tal que $|a_n - \ell| < \varepsilon$ para todo $n > N$. En este caso se dice que la sucesión es **convergente**. Si $a_n$ tiende a $+\infty$ o a $-\infty$, con una definición análoga, se dice que la sucesión es **divergente**. Si el límite no existe, se dice que la sucesión es oscilante.

Por ejemplo, $a_n = \dfrac{2n + 1}{n} = 2 + \dfrac{1}{n}$ converge a $2$. En efecto, $|a_n - 2| = \dfrac{1}{n}$ y la desigualdad $\dfrac{1}{n} < \varepsilon$ se cumple para $n > \dfrac{1}{\varepsilon}$. Con $\varepsilon = \dfrac{1}{100}$, todos los términos con $n > 100$ distan de $2$ menos de una centésima. La sucesión $(-1)^n$ es oscilante porque sus términos alternan indefinidamente entre $1$ y $-1$.
:::

:::teorema{#successioni-funzioni titolo="Límites de sucesiones y límites de funciones"}
Sea $a_n = f(n)$, donde $f$ es una función definida en un entorno de $+\infty$. Si $\displaystyle\lim_{x \to +\infty} f(x) = L$, finito o infinito, entonces $\displaystyle\lim_{n \to +\infty} a_n = L$.

El teorema permite calcular el límite de una sucesión mediante las reglas y los límites notables de las funciones. La demostración se estudia en la universidad. Por ejemplo,
$$
\lim_{n \to +\infty} \frac{n^2 + 1}{3n^2} = \frac{1}{3} ,
\qquad
\lim_{n \to +\infty} \left( 1 + \frac{1}{n} \right)^{n} = e ,
\qquad
\lim_{n \to +\infty} \frac{\ln n}{n} = 0 .
$$
:::

:::teorema{#progressioni titolo="Límites de progresiones"}
Los términos de una progresión aritmética de diferencia $d$ son $a_n = a_1 + (n - 1)\,d$. Cuando $n \to +\infty$, la progresión diverge a $+\infty$ si $d > 0$, diverge a $-\infty$ si $d < 0$ y es constante si $d = 0$.

Los términos de una progresión geométrica de primer término $a_1 \neq 0$ y razón $q$ son $a_n = a_1\,q^{\,n-1}$, por lo que su límite depende del límite de $q^n$.

- Si $q > 1$, $q^n$ tiende a $+\infty$.
- Si $q = 1$, $q^n = 1$ para todo $n$.
- Si $-1 < q < 1$, $q^n$ tiende a $0$.
- Si $q \leq -1$, $q^n$ no tiene límite porque sus términos alternan de signo y su valor absoluto siempre es mayor o igual que uno.

Para $q \neq 1$, la suma de los primeros $n$ términos de una progresión geométrica es
$$
S_n = a_1 \cdot \frac{1 - q^n}{1 - q} .
$$
Si $-1 < q < 1$, el término $q^n$ tiende a $0$ y, por tanto, $S_n$ tiende a $\dfrac{a_1}{1 - q}$. Por ejemplo, con $a_1 = 1$ y $q = \dfrac{1}{2}$, la suma $1 + \dfrac{1}{2} + \dfrac{1}{4} + \ldots + \dfrac{1}{2^{n-1}}$ vale $S_n = 2 \left( 1 - \dfrac{1}{2^n} \right)$ y tiende a $2$ cuando $n \to +\infty$.
:::
