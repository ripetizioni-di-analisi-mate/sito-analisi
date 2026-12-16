---
titolo: "Estudio de funciones y optimización"
sommario: "Cómo hallar y clasificar los máximos y mínimos de una función mediante las derivadas primera y segunda, estudiar la concavidad y los puntos de inflexión, trazar la gráfica siguiendo el esquema completo del estudio de funciones y resolver problemas de optimización, incluidos los de beneficio, coste medio e ingreso."
---

## Máximos y mínimos

:::definizione{#massimi-minimi-assoluti titolo="Máximo y mínimo absolutos"}
Sean $f : A \to \mathbb{R}$ y $x_0 \in A$. El número $f(x_0)$ es el **máximo absoluto** de $f$ si
$$
f(x) \leq f(x_0) \qquad \text{para todo } x \in A ,
$$
y entonces $x_0$ se llama **punto de máximo absoluto**. Con la desigualdad $f(x) \geq f(x_0)$ se definen el **mínimo absoluto** y el punto de mínimo absoluto. El valor máximo, si existe, es único, aunque puede alcanzarse en varios puntos. Por ejemplo, $f(x) = x^2$ en el intervalo $[-1, 2]$ tiene mínimo $0$, que se alcanza en $x = 0$, y máximo $4$, que se alcanza en $x = 2$. La función $\cos x$ en $\mathbb{R}$ tiene máximo $1$, que se alcanza en todos los puntos $x = 2k\pi$ con $k$ entero.
:::

:::definizione{#massimi-minimi-relativi titolo="Máximo y mínimo relativos"}
Para determinar si hay un máximo relativo se compara el valor en $x_0$ solo con los valores en puntos próximos. El punto $x_0 \in A$ es un **punto de máximo relativo** (o local) de $f$ si existe $\delta > 0$ tal que
$$
f(x) \leq f(x_0) \qquad \text{para todo } x \in A \text{ con } |x - x_0| < \delta ,
$$
y, de forma análoga, con $f(x) \geq f(x_0)$ se define el **punto de mínimo relativo**. Los máximos y los mínimos reciben el nombre de **extremos**. Todo punto de máximo absoluto es también un punto de máximo relativo, pero el recíproco es falso. La función $f(x) = x^3 - 3x$ tiene en $x = -1$ un máximo relativo, $f(-1) = 2$, porque cerca de $-1$ los valores son menores que $2$. Sin embargo, el máximo no es absoluto porque, por ejemplo, $f(3) = 18$.

::grafico{f="x^3-3*x" punti="-1,2,pieno;1,-2,pieno;3,18,pieno" segmenti="-1,0,-1,2;1,0,1,-2" xmin=-4 xmax=4 ymin=-6 ymax=21 titolo="La función $f(x) = x^3 - 3x$ tiene un máximo relativo en $x = -1$ y un mínimo relativo en $x = 1$. Ninguno de los dos es absoluto porque, por ejemplo, $f(3) = 18 > 2$"}

:::

:::richiamo{titolo="Teorema de Fermat"}
Sea $f$ una función definida en un intervalo $I$ y sea $x_0$ un punto interior de $I$ en el que la función tiene un máximo o un mínimo relativo. Si $f$ es derivable en $x_0$, entonces $f'(x_0) = 0$.
:::

:::osservazione{#punti-candidati titolo="Dónde buscar los extremos"}
Por el teorema de Fermat, en un punto interior en el que $f$ es derivable *solo* puede haber un extremo si la derivada se anula. Por tanto, los extremos de una función definida en un intervalo deben buscarse entre

- los **puntos estacionarios** interiores, donde $f'(x_0) = 0$,
- los puntos interiores en los que $f$ no es derivable y
- los extremos del intervalo que pertenecen al dominio.

Los tres casos se dan en la práctica. La función $|x|$ tiene un mínimo en $0$, donde no es derivable, y la función $f(x) = x$ en $[0, 1]$ tiene un máximo en $1$, donde la derivada vale $1$ y no $0$. Los puntos de la lista son solo candidatos y los criterios siguientes permiten decidir si son extremos.
:::

## Criterio de la primera derivada

:::richiamo{titolo="Teorema del valor medio de Lagrange"}
Sea $f$ continua en $[a, b]$ y derivable en $(a, b)$. Entonces existe $c \in (a, b)$ tal que $f(b) - f(a) = f'(c)\,(b - a)$.
:::

::::teorema{#criterio-derivata-prima titolo="Criterio de la primera derivada"}
Sea $f$ continua en un intervalo $(a, b)$ que contiene a $x_0$ y derivable en $(a, b)$, salvo, a lo sumo, en el punto $x_0$.

- Si $f'(x) > 0$ en $(a, x_0)$ y $f'(x) < 0$ en $(x_0, b)$, entonces $x_0$ es un punto de **máximo relativo**.
- Si $f'(x) < 0$ en $(a, x_0)$ y $f'(x) > 0$ en $(x_0, b)$, entonces $x_0$ es un punto de **mínimo relativo**.
- Si $f'$ tiene el mismo signo estricto en los dos intervalos $(a, x_0)$ y $(x_0, b)$, entonces $x_0$ *no* es un extremo.

En otras palabras, una función creciente a la izquierda de $x_0$ y decreciente a la derecha tiene un máximo en $x_0$. El criterio se aplica mediante la tabla de signos de $f'$. Para $f(x) = x^3 - 3x$ se tiene $f'(x) = 3(x + 1)(x - 1)$, que es positiva para $x < -1$, negativa para $-1 < x < 1$ y positiva para $x > 1$. Por tanto, $x = -1$ es un punto de máximo relativo y $x = 1$ es un punto de mínimo relativo. El criterio también es válido en los puntos en los que $f$ no es derivable, siempre que sea continua.

:::dimostrazione
La idea es comparar $f(x_0)$ con $f(x)$ mediante el teorema de Lagrange. Consideremos el primer caso. Sea $x \in (a, x_0)$. La función es continua en $[x, x_0]$ y derivable en $(x, x_0)$, por lo que, según el teorema de Lagrange, existe $c \in (x, x_0)$ tal que
$$
f(x_0) - f(x) = f'(c)\,(x_0 - x) > 0 ,
$$
porque $f'(c) > 0$ y $x_0 - x > 0$. Sea ahora $x \in (x_0, b)$. De la misma manera, existe $c \in (x_0, x)$ tal que $f(x) - f(x_0) = f'(c)\,(x - x_0) < 0$, porque $f'(c) < 0$. En ambos casos se cumple $f(x) < f(x_0)$, de modo que $x_0$ es un punto de máximo relativo. El segundo caso es análogo. En el tercero, si por ejemplo $f' > 0$ a ambos lados, los mismos cálculos dan $f(x) < f(x_0)$ a la izquierda y $f(x) > f(x_0)$ a la derecha, por lo que $x_0$ no es un punto de máximo ni de mínimo.
:::
::::

:::attenzione
Un punto estacionario puede no ser un extremo. La función $f(x) = x^3$ cumple $f'(0) = 0$, pero $f'(x) = 3x^2$ es positiva tanto a la izquierda como a la derecha de $0$. Por el criterio de la primera derivada, $x = 0$ *no* es un extremo y, de hecho, $f$ es creciente en todo $\mathbb{R}$.
:::

## Concavidad y puntos de inflexión

:::definizione{#convessita titolo="Función convexa y función cóncava"}
La gráfica de $x^2$ queda por encima de cada una de sus rectas tangentes y la de $-x^2$, por debajo. Esta propiedad distingue las dos formas de la gráfica. Sea $f$ derivable en un intervalo $I$. La función es **convexa** en $I$ (tiene la concavidad hacia arriba) si para todo $x_0 \in I$
$$
f(x) \geq f(x_0) + f'(x_0)\,(x - x_0) \qquad \text{para todo } x \in I ,
$$
es decir, si la gráfica queda por encima de la recta tangente en cada uno de sus puntos. Es **cóncava** en $I$ (tiene la concavidad hacia abajo) si se cumple la desigualdad $\leq$. Para $f(x) = x^2$, la diferencia entre la función y la tangente en $x_0$ es
$$
x^2 - \big( x_0^2 + 2x_0\,(x - x_0) \big) = x^2 - 2x_0 x + x_0^2 = (x - x_0)^2 \geq 0 ,
$$
por lo que $x^2$ es convexa en $\mathbb{R}$. Para las funciones no derivables, la convexidad se define mediante las cuerdas. Véase el tema de cálculo diferencial de Cálculo I.

::grafico{f="x^2;2*x-1" punti="1,1,pieno" xmin=-3 xmax=3 ymin=-4 ymax=8 legenda="y = x^2;y = 2x - 1" titolo="La función $x^2$ es convexa porque su gráfica queda por encima de cada recta tangente, como la tangente $y = 2x - 1$ en el punto $(1, 1)$"}

:::

::::teorema{#convessita-derivata-seconda titolo="Signo de la segunda derivada y concavidad"}
Sea $f$ dos veces derivable en un intervalo $I$.

- Si $f''(x) > 0$ para todo $x \in I$, entonces $f$ es **convexa** en $I$.
- Si $f''(x) < 0$ para todo $x \in I$, entonces $f$ es **cóncava** en $I$.

La segunda derivada es la derivada de la pendiente. Si es positiva, la pendiente aumenta y la gráfica se curva hacia arriba. Con este criterio, la concavidad se estudia del mismo modo que la monotonía, mediante la tabla de signos de $f''$. Por ejemplo, $e^{x}$ es convexa en $\mathbb{R}$ porque $\left( e^{x} \right)'' = e^{x} > 0$, y $\ln x$ es cóncava en $(0, +\infty)$ porque $\left( \ln x \right)'' = -\dfrac{1}{x^2} < 0$.

:::dimostrazione
Demostremos el primer caso. La idea es aplicar el teorema de Lagrange a la diferencia entre la función y la tangente. Fijamos $x_0 \in I$ y definimos
$$
g(x) = f(x) - f(x_0) - f'(x_0)\,(x - x_0),
\qquad
g'(x) = f'(x) - f'(x_0) .
$$
Como $f'' > 0$ en $I$, por el criterio que relaciona el signo de la derivada con la monotonía, la función $f'$ es creciente en $I$. Sea $x \in I$ con $x \neq x_0$. Por el teorema de Lagrange aplicado a $g$ entre $x_0$ y $x$, con $g(x_0) = 0$, existe $c$ comprendido entre $x_0$ y $x$ tal que
$$
g(x) = g'(c)\,(x - x_0) = \big( f'(c) - f'(x_0) \big)\,(x - x_0) .
$$
Si $x > x_0$, se tiene también $c > x_0$, por lo que $f'(c) > f'(x_0)$ y los dos factores son positivos. Si $x < x_0$, se tiene $c < x_0$, por lo que $f'(c) < f'(x_0)$ y los dos factores son negativos. En ambos casos $g(x) > 0$, es decir, la gráfica queda por encima de la tangente en $x_0$ y $f$ es convexa.
:::
::::

:::definizione{#punto-di-flesso titolo="Punto de inflexión"}
Sea $f$ derivable en un intervalo abierto que contiene a $x_0$. El punto $x_0$ es un **punto de inflexión** si la concavidad cambia efectivamente en ese punto, es decir, si existe $\delta > 0$ tal que $f$ es convexa en $(x_0 - \delta, x_0]$ y cóncava en $[x_0, x_0 + \delta)$, o viceversa. En el punto de inflexión, la gráfica cambia de concavidad y cruza la recta tangente. Si además $f'(x_0) = 0$, la tangente es horizontal y el punto de inflexión se llama **horizontal**, como el de $x^3$ en $0$. En caso contrario, se llama **oblicuo**.
:::

:::teorema{#condizioni-flesso titolo="Segunda derivada y puntos de inflexión"}
Sea $f$ dos veces derivable en un intervalo abierto que contiene a $x_0$.

- Si $x_0$ es un punto de inflexión, se cumple la condición *necesaria* $f''(x_0) = 0$.
- Que $f''$ cambie de signo en $x_0$, es decir, que tenga un signo a la izquierda y el signo opuesto a la derecha, es condición *suficiente* para que $x_0$ sea un punto de inflexión.

La segunda condición se deduce del criterio que relaciona el signo de la segunda derivada con la concavidad. Para la primera se utiliza el hecho de que una función derivable es convexa en un intervalo si y solo si su derivada es creciente. En el punto de inflexión, $f'$ es por tanto creciente a un lado y decreciente al otro, de modo que $f'$ tiene en $x_0$ un extremo y, por el teorema de Fermat, $f''(x_0) = 0$. Así pues, los puntos de inflexión se buscan entre los ceros de $f''$, comprobando el cambio de signo. Para $f(x) = x^3 - 3x^2 + 4$ se tiene $f''(x) = 6(x - 1)$, que es negativa para $x < 1$ y positiva para $x > 1$. Por tanto, $x = 1$ es un punto de inflexión, con $f(1) = 2$ y $f'(1) = -3$, y la tangente en el punto de inflexión es $y = -3x + 5$.

::grafico{f="x^3-3*x^2+4;-3*x+5" punti="1,2,pieno" xmin=-2 xmax=4 ymin=-4 ymax=8 legenda="y = x^3 - 3x^2 + 4;y = -3x + 5" titolo="En el punto de inflexión $(1, 2)$ de $f(x) = x^3 - 3x^2 + 4$, la gráfica pasa de cóncava a convexa y cruza la tangente $y = -3x + 5$"}

:::

:::attenzione
Que la segunda derivada se anule no basta para que haya un punto de inflexión. La función $f(x) = x^4$ cumple $f''(0) = 0$, pero $f''(x) = 12x^2 \geq 0$ no cambia de signo y $x^4$ es convexa en todo $\mathbb{R}$. En $x = 0$ tiene un mínimo, *no* un punto de inflexión.
:::

## Criterio de la segunda derivada

::::teorema{#criterio-derivata-seconda titolo="Criterio de la segunda derivada"}
Sea $f$ derivable en un intervalo abierto que contiene a $x_0$, con $f'(x_0) = 0$, y dos veces derivable en $x_0$.

- Si $f''(x_0) > 0$, entonces $x_0$ es un punto de **mínimo relativo**.
- Si $f''(x_0) < 0$, entonces $x_0$ es un punto de **máximo relativo**.
- Si $f''(x_0) = 0$, el criterio no permite sacar ninguna conclusión.

El criterio permite clasificar un punto estacionario con un solo cálculo, sin la tabla de signos de $f'$. Para $f(x) = x^3 - 3x$ se tiene $f''(x) = 6x$. Como $f''(-1) = -6 < 0$, el punto $x = -1$ es de máximo relativo y, como $f''(1) = 6 > 0$, el punto $x = 1$ es de mínimo relativo. El resultado coincide con el que se obtiene mediante el criterio de la primera derivada. Este criterio es la forma más rápida de comprobar la condición de segundo orden en los problemas de optimización.

:::dimostrazione
La idea es deducir el signo de $f'$ cerca de $x_0$ a partir del signo de $f''(x_0)$. Consideremos el caso $f''(x_0) > 0$. Como $f'(x_0) = 0$, la definición de derivada aplicada a $f'$ da
$$
f''(x_0) = \lim_{x \to x_0} \frac{f'(x) - f'(x_0)}{x - x_0} = \lim_{x \to x_0} \frac{f'(x)}{x - x_0} > 0 .
$$
Por el teorema de conservación del signo, el cociente $\dfrac{f'(x)}{x - x_0}$ es positivo para $x$ próximo a $x_0$, con $x \neq x_0$. El denominador es negativo para $x < x_0$ y positivo para $x > x_0$, por lo que $f'(x) < 0$ a la izquierda de $x_0$ y $f'(x) > 0$ a la derecha. Por el criterio de la primera derivada, $x_0$ es un punto de mínimo relativo. El caso $f''(x_0) < 0$ es análogo.
:::
::::

:::attenzione
Cuando $f'(x_0) = f''(x_0) = 0$, el punto puede ser de máximo, de mínimo o de inflexión. Las funciones $x^4$, $-x^4$ y $x^3$ tienen las derivadas primera y segunda nulas en $0$. En $0$ la primera tiene un mínimo, la segunda un máximo y la tercera un punto de inflexión horizontal. En estos casos se vuelve al criterio de la primera derivada y se estudia el signo de $f'$ cerca de $x_0$.
:::

## Esquema del estudio de funciones

:::definizione{#funzioni-pari-dispari titolo="Funciones pares e impares"}
Sea $A$ un conjunto simétrico respecto de $0$, es decir, tal que $-x \in A$ para todo $x \in A$, y sea $f : A \to \mathbb{R}$. La función es

- **par** si $f(-x) = f(x)$ para todo $x \in A$, y su gráfica es simétrica respecto del eje $y$.
- **impar** si $f(-x) = -f(x)$ para todo $x \in A$, y su gráfica es simétrica respecto del origen.

La simetría reduce el trabajo a la mitad, porque basta con estudiar la función para $x \geq 0$ y después reflejar la gráfica. Por ejemplo, $x^2$ y $\dfrac{1}{x^2 + 1}$ son pares, $x^3$ y $\dfrac{x}{x^2 + 1}$ son impares, mientras que $x^2 + x$ no es par ni impar porque $f(-1) = 0$ y $f(1) = 2$.
:::

:::osservazione{#schema-studio-di-funzione titolo="Esquema del estudio de funciones"}
Para trazar la gráfica de una función se reúne la información en el siguiente orden.

1. Determina el **dominio** aplicando las condiciones del dominio natural estudiadas en el tema de funciones reales.
2. Estudia las **simetrías** comprobando si $f$ es par o impar.
3. Halla las **intersecciones con los ejes y el signo** resolviendo $f(x) = 0$ y $f(x) > 0$ y calculando $f(0)$ si $0$ pertenece al dominio.
4. Calcula los **límites y asíntotas**. Estudia los límites en los extremos del dominio y en los puntos excluidos y busca las asíntotas verticales, horizontales y oblicuas, como en el tema de límites y continuidad.
5. Estudia la **primera derivada**. A partir del signo de $f'$, determina los intervalos de crecimiento y decrecimiento y los puntos de máximo y mínimo relativos, y calcula los valores correspondientes.
6. Estudia la **segunda derivada**. A partir del signo de $f''$, determina los intervalos de convexidad y concavidad y los puntos de inflexión.
7. Traza la **gráfica**. Representa las asíntotas, los puntos destacados y las tablas de signos, y dibuja la curva de forma coherente con toda la información.

Si la gráfica no concuerda con alguno de los apartados anteriores, por ejemplo, si tiene un mínimo donde la tabla de $f'$ indica un máximo, hay un error en los cálculos.
:::

:::esempio{titolo="Estudio de una función racional"}
Estudiemos $f(x) = \dfrac{x}{x^2 + 1}$.

1. El denominador es siempre positivo, por lo que el dominio es $\mathbb{R}$.
2. Se tiene $f(-x) = \dfrac{-x}{x^2 + 1} = -f(x)$, de modo que $f$ es impar.
3. El signo de $f$ es el del numerador, por lo que $f(x) > 0$ para $x > 0$ y $f(x) < 0$ para $x < 0$, y la gráfica pasa por el origen.
4. El grado del denominador es mayor que el del numerador, por lo que $f(x) \to 0$ cuando $x \to \pm\infty$ y la recta $y = 0$ es una asíntota horizontal. No hay asíntotas verticales porque el dominio es todo $\mathbb{R}$.
5. Por la regla del cociente se obtiene la derivada
$$
f'(x) = \frac{(x^2 + 1) - x \cdot 2x}{(x^2 + 1)^2} = \frac{1 - x^2}{(x^2 + 1)^2} ,
$$
que es positiva para $-1 < x < 1$ y negativa para $|x| > 1$. Por tanto, $f$ es decreciente en $(-\infty, -1]$, creciente en $[-1, 1]$ y decreciente en $[1, +\infty)$. El punto $x = 1$ es de máximo, con $f(1) = \dfrac{1}{2}$, y el punto $x = -1$ es de mínimo, con $f(-1) = -\dfrac{1}{2}$. Para $x \geq 0$, la función crece hasta $1$ y después decrece, por lo que $f(x) \leq f(1)$, mientras que para $x < 0$ es negativa. Así pues, el máximo es absoluto y, como $f$ es impar, el mínimo también lo es.
6. Al derivar de nuevo se obtiene
$$
f''(x) = \frac{2x\,(x^2 - 3)}{(x^2 + 1)^3} ,
$$
que se anula en $0$ y en $\pm\sqrt{3}$ y cambia de signo en cada uno de estos puntos. La función es cóncava en $(-\infty, -\sqrt{3}]$ y en $[0, \sqrt{3}]$, convexa en $[-\sqrt{3}, 0]$ y en $[\sqrt{3}, +\infty)$ y tiene tres puntos de inflexión, de abscisas $-\sqrt{3}$, $0$ y $\sqrt{3}$, con $f(\pm\sqrt{3}) = \pm\dfrac{\sqrt{3}}{4}$.

::grafico{f="x/(x^2+1)" punti="1,0.5,pieno;-1,-0.5,pieno;0,0,vuoto;1.732,0.433,vuoto;-1.732,-0.433,vuoto" asintoti="y=0" xmin=-6 xmax=6 ymin=-1 ymax=1 titolo="Gráfica de $f(x) = \dfrac{x}{x^2 + 1}$, con el máximo en $\left( 1, \dfrac{1}{2} \right)$, el mínimo en $\left( -1, -\dfrac{1}{2} \right)$ y los puntos de inflexión (círculos vacíos) en $0$ y en $\pm\sqrt{3}$"}

:::

## Máximos y mínimos absolutos

:::richiamo{titolo="Teorema de Weierstrass"}
Sea $f$ continua en el intervalo cerrado y acotado $[a, b]$. Entonces $f$ tiene máximo y mínimo en $[a, b]$.
:::

::::teorema{#estremi-intervallo-chiuso titolo="Máximo y mínimo absolutos en un intervalo cerrado"}
Sea $f$ continua en $[a, b]$ y derivable en $(a, b)$, salvo, a lo sumo, en un número finito de puntos. Entonces existen el máximo y el mínimo absolutos de $f$ en $[a, b]$ y se alcanzan en puntos del conjunto formado por

- los extremos $a$ y $b$,
- los puntos estacionarios de $f$ en $(a, b)$ y
- los puntos de $(a, b)$ en los que $f$ no es derivable.

Para hallarlos se calcula $f$ en cada uno de estos puntos y se comparan los valores. El mayor es el máximo y el menor es el mínimo. No hace falta clasificar los puntos estacionarios. Para $f(x) = x^3 - 3x$ en $[-2, 3]$ los puntos estacionarios son $\pm 1$ y se tiene
$$
f(-2) = -2, \qquad f(-1) = 2, \qquad f(1) = -2, \qquad f(3) = 18 ;
$$
por lo que el máximo absoluto es $18$, que se alcanza en $x = 3$, y el mínimo absoluto es $-2$, que se alcanza tanto en $x = -2$ como en $x = 1$.

::grafico{f="x^3-3*x" punti="-2,-2,pieno;-1,2,pieno;1,-2,pieno;3,18,pieno" segmenti="-2,0,-2,-2;3,0,3,18" xmin=-4 xmax=4 ymin=-6 ymax=21 titolo="En $[-2, 3]$, la función $x^3 - 3x$ tiene máximo $18$ en el extremo derecho y mínimo $-2$, que se alcanza en el extremo izquierdo y en el punto estacionario $x = 1$"}

:::dimostrazione
Se puede aplicar el teorema de Weierstrass porque $f$ es continua en el intervalo cerrado y acotado $[a, b]$, por lo que existe un punto de mínimo absoluto $x_1$. Si $x_1$ es interior y $f$ es derivable en $x_1$, entonces $x_1$ es también un punto de mínimo relativo y, por el teorema de Fermat, $f'(x_1) = 0$. En caso contrario, $x_1$ es un extremo del intervalo o un punto interior en el que la función no es derivable. En cualquier caso, $x_1$ pertenece al conjunto indicado. Para el máximo se razona del mismo modo.
:::
::::

:::teorema{#unico-punto-stazionario titolo="Funciones con un único punto estacionario"}
Sea $f$ derivable en un intervalo $I$, que puede ser abierto o no acotado, y sea $x_0$ un punto interior de $I$ tal que $f'(x) < 0$ para $x < x_0$ y $f'(x) > 0$ para $x > x_0$, con $x \in I$. Entonces $x_0$ es el punto de **mínimo absoluto** de $f$ en $I$. Si se intercambian los signos, es el punto de máximo absoluto.

La demostración es la del criterio de la primera derivada, aplicando el teorema de Lagrange entre $x_0$ y un punto cualquiera de $I$. Si $f'$ es continua y solo se anula en $x_0$, por el teorema de Bolzano su signo es constante a cada lado de $x_0$, de modo que basta con determinarlo en un punto de cada lado. El resultado es útil cuando el intervalo no es cerrado y no se puede aplicar el teorema de Weierstrass. Para $f(x) = x + \dfrac{4}{x}$ en $(0, +\infty)$ se tiene
$$
f'(x) = 1 - \frac{4}{x^2} = \frac{(x - 2)(x + 2)}{x^2} ,
$$
que es negativa para $0 < x < 2$ y positiva para $x > 2$. Por tanto, el mínimo absoluto es $f(2) = 4$. En cambio, la función no tiene máximo porque tiende a $+\infty$ en los extremos del intervalo.
:::

## Problemas de optimización

:::osservazione{#metodo-ottimizzazione titolo="Planteamiento de un problema de optimización"}
En un problema de optimización se busca el valor de una magnitud que hace máxima o mínima otra magnitud. Se procede por pasos.

1. Elige la variable $x$ e indica qué representa y en qué unidades se mide.
2. Expresa la magnitud que se quiere optimizar en función únicamente de $x$, utilizando las restricciones del problema para eliminar las demás variables.
3. Determina el intervalo de valores admisibles de $x$ a partir del contexto del problema (longitudes positivas, cantidades no negativas, capacidades máximas).
4. Halla el máximo o el mínimo absoluto mediante el método del intervalo cerrado o el teorema sobre funciones con un único punto estacionario.
5. Responde a la pregunta calculando todas las magnitudes solicitadas.

Un punto estacionario que no pertenece al intervalo admisible no es una solución del problema, por lo que el intervalo se determina antes de buscar los extremos.
:::

:::esempio{titolo="Caja de volumen máximo"}
En las cuatro esquinas de una lámina cuadrada de lado $12\,\mathrm{cm}$ se recortan cuadrados iguales de lado $x$ y se doblan los bordes para formar una caja sin tapa. La base es un cuadrado de lado $12 - 2x$ y la altura es $x$, por lo que el volumen es
$$
V(x) = x\,(12 - 2x)^2, \qquad 0 \leq x \leq 6 ,
$$
donde los extremos corresponden a cajas degeneradas de volumen nulo. La derivada es
$$
\begin{aligned}
V'(x)
&= (12 - 2x)^2 - 4x\,(12 - 2x) \\[6pt]
&= (12 - 2x)(12 - 6x) ,
\end{aligned}
$$
que en $(0, 6)$ solo se anula en $x = 2$. Con el método del intervalo cerrado se comparan $V(0) = 0$, $V(6) = 0$ y $V(2) = 2 \cdot 8^2 = 128$. El volumen máximo es, por tanto, $128\,\mathrm{cm^3}$ y se obtiene al recortar cuadrados de lado $2\,\mathrm{cm}$.

::grafico{f="x*(12-2*x)^2+0*sqrt(x*(6-x))" punti="2,128,pieno" segmenti="2,0,2,128" xmin=-1 xmax=7 ymin=-20 ymax=180 nomi="x,V" titolo="El volumen $V(x) = x\,(12 - 2x)^2$ de la caja, para $0 \leq x \leq 6$, es máximo cuando $x = 2$, donde vale $128$"}

:::

:::esempio{titolo="Recinto de perímetro mínimo"}
Entre los rectángulos de área $400\,\mathrm{m^2}$ se busca el de perímetro mínimo. Si $x$ es la base, la altura es $\dfrac{400}{x}$ y el perímetro es
$$
P(x) = 2x + \frac{800}{x}, \qquad x > 0,
\qquad
P'(x) = 2 - \frac{800}{x^2} = \frac{2\,(x - 20)(x + 20)}{x^2} .
$$
El intervalo $(0, +\infty)$ es abierto, por lo que no se puede aplicar el teorema de Weierstrass. La derivada es negativa para $0 < x < 20$ y positiva para $x > 20$, así que, por el teorema sobre funciones con un único punto estacionario, el mínimo absoluto se alcanza en $x = 20$. El rectángulo buscado es el **cuadrado** de lado $20\,\mathrm{m}$ y perímetro $80\,\mathrm{m}$.
:::

## Aplicaciones económicas

::::teorema{#profitto-massimo titolo="Condiciones para el beneficio máximo"}
Sean $R(q)$ y $C(q)$ el ingreso y el coste, ambos dos veces derivables, y sea $\pi(q) = R(q) - C(q)$ el beneficio. Sea $q_0 > 0$ un punto interior del intervalo de cantidades admisibles.

- La **condición de primer orden** establece que, si $q_0$ es un punto de máximo del beneficio, entonces $\pi'(q_0) = 0$, es decir,
$$
R'(q_0) = C'(q_0) .
$$
- Según la **condición de segundo orden**, si $R'(q_0) = C'(q_0)$ y $R''(q_0) < C''(q_0)$, entonces $q_0$ es un punto de máximo relativo del beneficio.

En otras palabras, para la cantidad óptima el ingreso marginal es igual al coste marginal. Si se cumpliera $R'(q) > C'(q)$, un aumento suficientemente pequeño de la producción generaría un ingreso adicional superior al incremento del coste y convendría producir más. Si se cumpliera $R'(q) < C'(q)$, convendría producir menos. En competencia perfecta, el precio $p$ es constante, $R(q) = p\,q$ y $R'(q) = p$, de modo que la condición de primer orden se convierte en $p = C'(q_0)$ y la de segundo orden en $C''(q_0) > 0$, es decir, el coste marginal debe ser creciente.

:::dimostrazione
La primera condición se obtiene al aplicar el teorema de Fermat a $\pi$, con $\pi'(q) = R'(q) - C'(q)$. Para la segunda, $\pi'(q_0) = 0$ y $\pi''(q_0) = R''(q_0) - C''(q_0) < 0$, de modo que, por el criterio de la segunda derivada, $q_0$ es un punto de máximo relativo de $\pi$.
:::
::::

:::esempio{titolo="Beneficio en competencia perfecta"}
Una empresa vende a un precio de $p = 39$ euros y tiene un coste de $C(q) = q^3 - 12q^2 + 60q + 50$, con $q \geq 0$. La condición de primer orden $p = C'(q)$ se escribe
$$
39 = 3q^2 - 24q + 60
\iff
3q^2 - 24q + 21 = 0
\iff
q^2 - 8q + 7 = 0 ,
$$
con soluciones $q = 1$ y $q = 7$. Para la condición de segundo orden se calcula $C''(q) = 6q - 24$. Se tiene $C''(1) = -18 < 0$, por lo que $q = 1$ es un punto de *mínimo* del beneficio. En cambio, $C''(7) = 18 > 0$, por lo que $q = 7$ es un punto de máximo relativo. El beneficio es
$$
\pi(q) = 39q - C(q) = -q^3 + 12q^2 - 21q - 50 ,
$$
y toma los valores $\pi(7) = 48$ euros y $\pi(0) = -50$ euros. El signo de $\pi'(q) = -3(q - 1)(q - 7)$ indica que $\pi$ es decreciente en $[0, 1]$, creciente en $[1, 7]$ y decreciente en $[7, +\infty)$, por lo que el máximo en $[0, +\infty)$ es el mayor de los valores $\pi(0)$ y $\pi(7)$. El beneficio máximo es, por tanto, de $48$ euros y se obtiene con $7$ unidades.

::grafico{f="-x^3+12*x^2-21*x-50+0*sqrt(x*(10-x))" punti="1,-60,pieno;7,48,pieno;0,-50,pieno" segmenti="7,0,7,48;1,0,1,-60" xmin=-2 xmax=12 ymin=-100 ymax=100 nomi="q,π" titolo="El beneficio $\pi(q) = -q^3 + 12q^2 - 21q - 50$ tiene un mínimo en $q = 1$ y un máximo en $q = 7$. En ambos puntos, el precio es igual al coste marginal"}

:::

:::teorema{#costo-medio-minimo titolo="Coste medio mínimo"}
Sea $C$ derivable y sea $\bar{C}(q) = \dfrac{C(q)}{q}$ el coste medio para $q > 0$. Si $q_0$ es un punto de mínimo del coste medio, entonces
$$
C'(q_0) = \bar{C}(q_0) ,
$$
es decir, en el punto de coste medio mínimo el coste marginal es igual al coste medio. El resultado se deduce del teorema de Fermat y de la fórmula $\bar{C}'(q) = \dfrac{1}{q} \left( C'(q) - \bar{C}(q) \right)$, obtenida en el tema de las derivadas, las funciones marginales y la elasticidad. Para $C(q) = q^2 + 4q + 100$ se tiene
$$
\bar{C}(q) = q + 4 + \frac{100}{q},
\qquad
\bar{C}'(q) = 1 - \frac{100}{q^2} ,
$$
donde la derivada es negativa para $0 < q < 10$ y positiva para $q > 10$. Por el teorema sobre funciones con un único punto estacionario, el coste medio mínimo es de $\bar{C}(10) = 24$ euros y, en efecto, $C'(10) = 2 \cdot 10 + 4 = 24$.

::grafico{f="x+4+100/x+0*sqrt(x);2*x+4+0*sqrt(x)" punti="10,24,pieno" segmenti="10,0,10,24" xmin=-4 xmax=36 ymin=-10 ymax=90 nomi="q,€" legenda="\bar{C}(q) = q + 4 + \dfrac{100}{q};C'(q) = 2q + 4" titolo="El coste marginal $C'(q) = 2q + 4$ corta al coste medio en el punto de mínimo de este último, $q = 10$, donde ambos valen $24$ euros"}

:::

:::osservazione{#ricavo-massimo titolo="Ingreso máximo"}
El ingreso $R(q) = p(q)\,q$ es máximo donde se anula el ingreso marginal, $R'(q) = 0$, siempre que se compruebe el máximo mediante el signo de la derivada o la segunda derivada. Si se expresa el ingreso en función del precio, por el teorema sobre la elasticidad y el ingreso se tiene $R'(p) = q(p)\,\big( 1 + \varepsilon(p) \big)$, por lo que el precio que maximiza el ingreso es aquel para el cual la demanda tiene elasticidad unitaria. Para la demanda inversa $p(q) = 60\,e^{-\frac{q}{20}}$, el ingreso y su derivada son
$$
R(q) = 60\,q\,e^{-\frac{q}{20}},
\qquad
R'(q) = 60\,e^{-\frac{q}{20}} \left( 1 - \frac{q}{20} \right) .
$$
La derivada es positiva para $0 \leq q < 20$ y negativa para $q > 20$, por lo que el ingreso máximo se obtiene con $q = 20$ unidades, al precio de $p(20) = \dfrac{60}{e} \approx 22{,}07$ euros, y asciende a $R(20) = \dfrac{1200}{e} \approx 441{,}46$ euros.

::grafico{f="60*x*exp(-x/20)+0*sqrt(x)" punti="20,441.46,pieno" segmenti="20,0,20,441.46" xmin=-10 xmax=90 ymin=-50 ymax=450 nomi="q,R" titolo="El ingreso $R(q) = 60\,q\,e^{-\frac{q}{20}}$ crece hasta $q = 20$ y después decrece. El valor máximo es de $\dfrac{1200}{e} \approx 441{,}46$ euros"}

:::
