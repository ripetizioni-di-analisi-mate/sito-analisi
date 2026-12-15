---
titolo: "Máximos, mínimos, puntos de inflexión y estudio de funciones"
sommario: "Cómo hallar los máximos y mínimos de una función con la primera derivada, estudiar la concavidad y los puntos de inflexión con la segunda derivada, representar la gráfica siguiendo todos los pasos del estudio de una función y usar las derivadas en problemas de optimización, en la discusión gráfica de ecuaciones con un parámetro y en la resolución aproximada de ecuaciones."
---

## Máximos y mínimos

:::definizione{#massimi-minimi-assoluti titolo="Máximo y mínimo absolutos"}
Sea $f$ una función de dominio $D$ y sea $x_0$ un punto de $D$. El número $f(x_0)$ es el **máximo absoluto** de $f$ si
$$
f(x) \leq f(x_0) \qquad \text{para todo } x \in D ,
$$
y entonces $x_0$ se llama punto de máximo absoluto. Con la desigualdad $f(x) \geq f(x_0)$ se definen el **mínimo absoluto** y el punto de mínimo absoluto. El máximo, si existe, es un único número, aunque la función puede alcanzarlo en varios puntos. Por ejemplo, $f(x) = \sin x$ tiene un máximo absoluto de $1$, que se alcanza en todos los puntos $x = \dfrac{\pi}{2} + 2k\pi$, y un mínimo absoluto de $-1$. La función $f(x) = x^2$ tiene un mínimo absoluto de $0$, que se alcanza en $x = 0$, y carece de máximo porque toma valores tan grandes como se quiera.
:::

:::definizione{#massimi-minimi-relativi titolo="Máximo y mínimo relativos"}
Para determinar si hay un máximo relativo, se compara el valor en $x_0$ solo con los valores en puntos próximos a $x_0$. El punto $x_0$ de $D$ es un **punto de máximo relativo** de $f$ si existe un entorno $I(x_0)$ tal que
$$
f(x) \leq f(x_0) \qquad \text{para todo } x \in I(x_0) \cap D .
$$
De forma análoga, con la desigualdad $f(x) \geq f(x_0)$ se define el **punto de mínimo relativo**. Los máximos y los mínimos reciben el nombre de **extremos**. Todo máximo absoluto es también relativo, aunque un máximo relativo puede no ser absoluto. La función $f(x) = x^3 - 6x^2 + 9x$ tiene un máximo relativo en $x = 1$, con $f(1) = 4$, porque cerca de $1$ toma valores menores que $4$. Este máximo no es absoluto porque, por ejemplo, $f(5) = 20$.

::grafico{f="x^3-6*x^2+9*x" punti="1,4,pieno;3,0,pieno;5,20,pieno" segmenti="1,0,1,4;5,0,5,20" xmin=-1 xmax=6 ymin=-3 ymax=21 titolo="La función $f(x) = x^3 - 6x^2 + 9x$ tiene un máximo relativo en $(1, 4)$ y un mínimo relativo en $(3, 0)$. Ninguno de los dos es absoluto. Por ejemplo, el máximo se supera porque $f(5) = 20 > 4$"}

:::

:::richiamo{titolo="Teorema de Fermat"}
Sea $f$ una función definida en un intervalo $I$ y sea $x_0$ un punto interior de $I$ en el que se alcanza un máximo o un mínimo relativo. Si $f$ es derivable en $x_0$, entonces $f'(x_0) = 0$.
:::

:::osservazione{#punti-stazionari titolo="Puntos estacionarios y puntos donde buscar los extremos"}
Un punto $x_0$ en el que $f'(x_0) = 0$ se llama **punto estacionario** porque en él la tangente a la gráfica es horizontal. Por el teorema de Fermat, en un punto interior en el que $f$ es derivable puede haber un extremo *solo si* la derivada se anula. Por tanto, los extremos de una función definida en un intervalo se buscan entre los siguientes puntos.

- Los puntos estacionarios interiores del intervalo.
- Los puntos interiores en los que $f$ no es derivable.
- Los extremos del intervalo que pertenecen al dominio.

Veamos los tres casos. Para $f(x) = x^3 - 6x^2 + 9x$ se tiene $f'(x) = 3x^2 - 12x + 9 = 3\,(x - 1)(x - 3)$, por lo que los puntos estacionarios son $x = 1$ y $x = 3$. La función $|x|$ tiene un mínimo en $0$, donde no es derivable. La función $f(x) = x$ en el intervalo $[0, 2]$ tiene un máximo en el extremo $x = 2$, donde la derivada por la izquierda vale $1$. Los puntos de la lista son solo candidatos. Los criterios que siguen permiten decidir si son extremos.
:::

## Cálculo de extremos con la primera derivada

:::richiamo{titolo="Criterio de monotonía"}
Sea $f$ una función continua en un intervalo $I$ y derivable en los puntos interiores de $I$. Si $f'(x) > 0$ en todo punto interior, entonces $f$ es estrictamente creciente en $I$. Si $f'(x) < 0$ en todo punto interior, entonces $f$ es estrictamente decreciente en $I$.
:::

:::teorema{#criterio-derivata-prima titolo="Criterio de la primera derivada"}
Sea $f$ una función continua en un intervalo $(a, b)$ que contiene a $x_0$ y derivable en $(a, b)$, salvo quizá en el punto $x_0$.

- Si $f'(x) > 0$ en $(a, x_0)$ y $f'(x) < 0$ en $(x_0, b)$, entonces $x_0$ es un punto de **máximo relativo**.
- Si $f'(x) < 0$ en $(a, x_0)$ y $f'(x) > 0$ en $(x_0, b)$, entonces $x_0$ es un punto de **mínimo relativo**.
- Si $f'$ tiene el mismo signo, positivo o negativo, en $(a, x_0)$ y en $(x_0, b)$, entonces $x_0$ *no* es un extremo.

En el primer caso, por el criterio de monotonía, $f$ es creciente en $(a, x_0]$ y decreciente en $[x_0, b)$, por lo que $f(x) < f(x_0)$ para todo $x \neq x_0$ del intervalo. Los demás casos son análogos. Este criterio se aplica con la tabla de signos de la derivada. Para $f(x) = x^3 - 6x^2 + 9x$ se tiene $f'(x) = 3\,(x - 1)(x - 3)$ y se obtiene la tabla siguiente.

| | $x < 1$ | $1 < x < 3$ | $x > 3$ |
| --- | --- | --- | --- |
| $f'(x)$ | $+$ | $-$ | $+$ |
| $f$ | creciente | decreciente | creciente |

Por tanto, $x = 1$ es un punto de máximo relativo, con $f(1) = 4$, y $x = 3$ es un punto de mínimo relativo, con $f(3) = 0$.
:::

:::esempio{titolo="Un mínimo en un punto donde la función no es derivable"}
La función $f(x) = \sqrt[3]{x^2}$ es continua en $\mathbb{R}$ y para $x \neq 0$ su derivada es
$$
f'(x) = \frac{2}{3\sqrt[3]{x}} .
$$
La derivada es negativa para $x < 0$ y positiva para $x > 0$. Por el criterio de la primera derivada, $x = 0$ es, por tanto, un punto de **mínimo relativo**, con $f(0) = 0$, aunque en $0$ la función no es derivable. En el tema de las derivadas vimos que el origen es una cúspide de la gráfica.
:::

:::attenzione
Un punto estacionario puede no ser un extremo. La función $f(x) = x^3$ cumple $f'(0) = 0$, pero $f'(x) = 3x^2$ es positiva tanto a la izquierda como a la derecha de $0$. Por el criterio de la primera derivada, el punto $x = 0$ *no* es un extremo. De hecho, $x^3$ es creciente en todo $\mathbb{R}$.
:::

## Máximos y mínimos absolutos

:::richiamo{titolo="Teorema de Weierstrass"}
Sea $f$ una función continua en el intervalo cerrado y acotado $[a, b]$. Entonces $f$ tiene en $[a, b]$ un máximo absoluto y un mínimo absoluto.
:::

:::teorema{#estremi-intervallo-chiuso titolo="Máximo y mínimo absolutos en un intervalo cerrado"}
Sea $f$ una función continua en $[a, b]$ y derivable en $(a, b)$, salvo quizá en algunos puntos. Por el teorema de Weierstrass, existen el máximo y el mínimo absolutos de $f$ en $[a, b]$ y se alcanzan en alguno de los siguientes puntos.

- Los extremos $a$ y $b$.
- Los puntos estacionarios de $f$ en $(a, b)$.
- Los puntos de $(a, b)$ en los que $f$ no es derivable.

En efecto, un extremo absoluto que se alcanza en un punto interior donde $f$ es derivable es también un extremo relativo y, por el teorema de Fermat, ese punto es estacionario. Para hallar el máximo y el mínimo, calculamos el valor de $f$ en cada uno de estos puntos y comparamos los resultados. Para $f(x) = x^3 - 6x^2 + 9x$ en $[-1, 4]$ los puntos estacionarios son $1$ y $3$, y se obtiene
$$
f(-1) = -16 ,
\qquad
f(1) = 4 ,
\qquad
f(3) = 0 ,
\qquad
f(4) = 4 .
$$
Por tanto, el máximo absoluto es $4$ y se alcanza en $x = 1$ y en $x = 4$. El mínimo absoluto es $-16$ y se alcanza en $x = -1$.

::grafico{f="x^3-6*x^2+9*x+0*sqrt((x+1)*(4-x))" punti="-1,-16,pieno;1,4,pieno;3,0,pieno;4,4,pieno" segmenti="-1,0,-1,-16;4,0,4,4" xmin=-2 xmax=5 ymin=-18 ymax=6 titolo="En $[-1, 4]$, la función $x^3 - 6x^2 + 9x$ alcanza su máximo $4$ en $x = 1$ y en el extremo $x = 4$, y su mínimo $-16$ en el extremo $x = -1$"}

:::

:::teorema{#unico-punto-stazionario titolo="Extremos absolutos en un intervalo cualquiera"}
Sea $f$ una función derivable en un intervalo $I$, que puede ser abierto o no acotado, y sea $x_0$ un punto interior de $I$ tal que $f'(x) < 0$ para $x < x_0$ y $f'(x) > 0$ para $x > x_0$, con $x$ en $I$. Entonces $x_0$ es el punto de **mínimo absoluto** de $f$ en $I$. Si se intercambian los signos, $x_0$ es el punto de máximo absoluto.

Por el criterio de monotonía, $f$ decrece en toda la parte de $I$ situada a la izquierda de $x_0$ y crece en toda la parte situada a la derecha, por lo que ningún valor es menor que $f(x_0)$. El teorema es útil cuando el intervalo no es cerrado y no se puede aplicar el teorema de Weierstrass. Para $f(x) = x^2 + \dfrac{16}{x}$ en $(0, +\infty)$ se tiene
$$
f'(x) = 2x - \frac{16}{x^2} = \frac{2\,(x^3 - 8)}{x^2} ,
$$
que es negativa para $0 < x < 2$ y positiva para $x > 2$. Por tanto, el mínimo absoluto es $f(2) = 4 + 8 = 12$.
:::

## Concavidad y puntos de inflexión

:::definizione{#concavita titolo="Concavidad hacia arriba y hacia abajo"}
La gráfica de $x^2$ queda por encima de cada una de sus rectas tangentes y la de $-x^2$ queda por debajo de las suyas. Sea $f$ una función derivable en un intervalo $I$. La gráfica de $f$ es **cóncava hacia arriba** en $I$ si, para cada punto de $I$, la gráfica queda sobre la recta tangente en ese punto o por encima de ella, es decir, si para todo $x_0$ de $I$ se cumple
$$
f(x) \geq f(x_0) + f'(x_0)\,(x - x_0) \qquad \text{para todo } x \in I .
$$
La gráfica es **cóncava hacia abajo** si se cumple la desigualdad en sentido contrario, con el signo $\leq$. Una función cóncava hacia arriba también se llama **convexa** y una función cóncava hacia abajo, **cóncava**. Para $f(x) = x^2$, la diferencia entre la función y su tangente en $x_0$ es
$$
x^2 - \big( x_0^2 + 2x_0\,(x - x_0) \big) = x^2 - 2x_0 x + x_0^2 = (x - x_0)^2 \geq 0 ,
$$
por lo que la gráfica de $x^2$ es cóncava hacia arriba en todo $\mathbb{R}$.
:::

:::teorema{#concavita-derivata-seconda titolo="Signo de la segunda derivada y concavidad"}
Sea $f$ una función dos veces derivable en un intervalo $I$.

- Si $f''(x) > 0$ para todo $x$ interior a $I$, entonces la gráfica de $f$ es **cóncava hacia arriba** en $I$.
- Si $f''(x) < 0$ para todo $x$ interior a $I$, entonces la gráfica de $f$ es **cóncava hacia abajo** en $I$.

La segunda derivada es la derivada de $f'$, es decir, de la pendiente de la tangente. Si es positiva, la pendiente de la tangente aumenta al aumentar $x$. Con este teorema se estudia la concavidad de forma análoga a la monotonía, mediante la tabla de signos de $f''$. Por ejemplo, $e^{x}$ es cóncava hacia arriba en $\mathbb{R}$ porque $\left( e^{x} \right)'' = e^{x} > 0$, y $\ln x$ es cóncava hacia abajo en $(0, +\infty)$ porque $(\ln x)'' = -\dfrac{1}{x^2} < 0$. La demostración se estudia en la universidad.
:::

:::definizione{#punto-di-flesso titolo="Punto de inflexión"}
Sea $f$ una función continua en un entorno de $x_0$. El punto $x_0$ es un **punto de inflexión** si la gráfica cambia de concavidad al pasar de un lado al otro de $x_0$ y si existe la recta tangente en el punto $\big( x_0, f(x_0) \big)$. En el punto de inflexión, la gráfica atraviesa la recta tangente, que se llama **tangente de inflexión**. El punto de inflexión puede ser

- **horizontal** si la tangente es horizontal, es decir, si $f'(x_0) = 0$, como el de $x^3$ en el origen,
- **oblicuo** si $f'(x_0)$ es un número distinto de $0$,
- **vertical** si la tangente es vertical, como el de $\sqrt[3]{x}$ en el origen, que vimos en el tema de las derivadas.
:::

:::teorema{#condizioni-flesso titolo="Segunda derivada y puntos de inflexión"}
Sea $f$ una función dos veces derivable en un entorno de $x_0$.

- La condición *necesaria* establece que, si $x_0$ es un punto de inflexión, entonces $f''(x_0) = 0$.
- La condición *suficiente* establece que, si $f''(x_0) = 0$ y $f''$ tiene un signo a la izquierda de $x_0$ y el signo opuesto a la derecha, entonces $x_0$ es un punto de inflexión.

La segunda condición se deduce del teorema sobre el signo de la segunda derivada. Por tanto, buscamos los puntos de inflexión entre los ceros de $f''$ y comprobamos en cada uno si hay cambio de signo. Para $f(x) = x^3 - 6x^2 + 9x$ se tiene $f''(x) = 6x - 12$, que es negativa para $x < 2$ y positiva para $x > 2$. Por tanto, $x = 2$ es un **punto de inflexión oblicuo**, con $f(2) = 2$ y $f'(2) = -3$, y la tangente de inflexión es
$$
y - 2 = -3\,(x - 2) ,
\qquad
\text{es decir}
\qquad
y = -3x + 8 .
$$

::grafico{f="x^3-6*x^2+9*x;-3*x+8" punti="2,2,pieno" xmin=-1 xmax=5 ymin=-4 ymax=8 legenda="y = x^3 - 6x^2 + 9x;y = -3x + 8" titolo="En el punto de inflexión $(2, 2)$, la gráfica de $x^3 - 6x^2 + 9x$ pasa de ser cóncava hacia abajo a ser cóncava hacia arriba y atraviesa la tangente de inflexión $y = -3x + 8$"}

:::

:::attenzione
Que se anule la segunda derivada no basta para que haya un punto de inflexión. La función $f(x) = x^4$ cumple $f''(0) = 0$, pero $f''(x) = 12x^2$ es positiva tanto a la izquierda como a la derecha de $0$, por lo que la gráfica es cóncava hacia arriba en todo $\mathbb{R}$. En $x = 0$ la función tiene un mínimo y *no* un punto de inflexión.
:::

:::teorema{#criterio-derivata-seconda titolo="Criterio de la segunda derivada para los extremos"}
Sea $f$ una función dos veces derivable en un entorno de $x_0$, con $f''$ continua, y supongamos que $f'(x_0) = 0$.

- Si $f''(x_0) > 0$, entonces $x_0$ es un punto de **mínimo relativo**.
- Si $f''(x_0) < 0$, entonces $x_0$ es un punto de **máximo relativo**.

Si $f''(x_0) > 0$, por el teorema de conservación del signo, $f''$ es positiva en un entorno de $x_0$. En ese entorno la gráfica es cóncava hacia arriba y queda por encima de la tangente horizontal $y = f(x_0)$, por lo que $x_0$ es un punto de mínimo. Este criterio permite clasificar un punto estacionario con un solo cálculo. Para $f(x) = x^3 - 6x^2 + 9x$ se tiene $f''(1) = -6 < 0$ y $f''(3) = 6 > 0$, de modo que en $x = 1$ hay un máximo y en $x = 3$ un mínimo, como vimos con la tabla de signos de $f'$. Si $f''(x_0) = 0$, el criterio no permite sacar conclusiones. Las funciones $x^4$, $-x^4$ y $x^3$ tienen la primera y la segunda derivadas nulas en $0$, y en $0$ presentan, respectivamente, un mínimo, un máximo y un punto de inflexión horizontal. En estos casos volvemos a estudiar el signo de $f'$.
:::

## Pasos para estudiar una función

:::osservazione{#schema-studio-di-funzione titolo="Pasos para estudiar una función"}
Para representar la gráfica de una función, reunimos la información en el siguiente orden.

1. Determinamos el **dominio** con las condiciones que vimos en el tema de las funciones.
2. Estudiamos las **simetrías y la periodicidad** comprobando si $f$ es par, impar o periódica.
3. Para hallar los **puntos de corte con los ejes y el signo**, resolvemos $f(x) = 0$ y $f(x) > 0$ y calculamos $f(0)$ si $0$ pertenece al dominio.
4. Para estudiar los **límites y las asíntotas**, calculamos los límites en los extremos del dominio y buscamos las asíntotas verticales, horizontales y oblicuas, como en el tema de la continuidad y las asíntotas.
5. Al estudiar la **primera derivada**, buscamos los puntos en los que la función no es derivable y, a partir del signo de $f'$, determinamos los intervalos de crecimiento y decrecimiento y los máximos y mínimos relativos.
6. Al estudiar la **segunda derivada**, deducimos la concavidad y los puntos de inflexión a partir del signo de $f''$ y, si se pide, escribimos la ecuación de la tangente en cada punto de inflexión.
7. Para representar la **gráfica**, situamos en el plano las asíntotas y los puntos hallados y trazamos la curva de acuerdo con toda la información obtenida.

Cada resultado permite comprobar los demás. Si, por ejemplo, la tabla de signos de $f'$ indica un máximo en un punto donde el signo de $f$ y los límites exigen un mínimo, hay un error en los cálculos.
:::

:::esempio{titolo="Estudio de una función racional"}
Estudiamos $f(x) = \dfrac{x^2}{x - 1}$.

1. El denominador se anula para $x = 1$, por lo que $D = (-\infty, 1) \cup (1, +\infty)$.
2. El dominio contiene a $-1$ y no contiene a $1$, por lo que no es simétrico respecto de $0$ y $f$ no es par ni impar.
3. El numerador es positivo para $x \neq 0$, por lo que, en esos puntos del dominio, el signo de $f$ es el de $x - 1$. La función es negativa para $x < 1$, con $x \neq 0$, y positiva para $x > 1$. La gráfica pasa por el origen.
4. Cuando $x \to 1^-$, el numerador tiende a $1$ y el denominador a $0^-$, por lo que $f(x) \to -\infty$. Cuando $x \to 1^+$, se tiene $f(x) \to +\infty$. Por tanto, la recta $x = 1$ es una asíntota vertical. El grado del numerador supera en una unidad al del denominador, por lo que buscamos una asíntota oblicua.
$$
m = \lim_{x \to \pm\infty} \frac{f(x)}{x} = \lim_{x \to \pm\infty} \frac{x^2}{x^2 - x} = 1 ,
\qquad
q = \lim_{x \to \pm\infty} \left( \frac{x^2}{x - 1} - x \right) = \lim_{x \to \pm\infty} \frac{x}{x - 1} = 1 .
$$
La recta $y = x + 1$ es la asíntota oblicua tanto cuando $x \to +\infty$ como cuando $x \to -\infty$.
5. Por la regla de la derivada de un cociente, obtenemos
$$
f'(x) = \frac{2x\,(x - 1) - x^2}{(x - 1)^2} = \frac{x\,(x - 2)}{(x - 1)^2} .
$$
El denominador es positivo, por lo que $f'$ es positiva para $x < 0$ y para $x > 2$, y negativa para $0 < x < 1$ y para $1 < x < 2$. Por el criterio de la primera derivada, $x = 0$ es un punto de máximo relativo, con $f(0) = 0$, y $x = 2$ es un punto de mínimo relativo, con $f(2) = 4$.
6. Al derivar de nuevo obtenemos $f''(x) = \dfrac{2}{(x - 1)^3}$, que es negativa para $x < 1$ y positiva para $x > 1$. La gráfica es cóncava hacia abajo en $(-\infty, 1)$ y hacia arriba en $(1, +\infty)$. El punto $x = 1$ no pertenece al dominio, por lo que la función no tiene puntos de inflexión.

::grafico{f="x^2/(x-1);x+1" punti="0,0,pieno;2,4,pieno" asintoti="x=1" xmin=-4 xmax=6 ymin=-6 ymax=10 legenda="y = \dfrac{x^2}{x - 1};y = x + 1" titolo="Gráfica de $f(x) = \dfrac{x^2}{x - 1}$ con la asíntota vertical $x = 1$, la asíntota oblicua $y = x + 1$, el máximo relativo $(0, 0)$ y el mínimo relativo $(2, 4)$"}

El valor del máximo relativo, $0$, es menor que el del mínimo relativo, $4$. Esto es posible porque los dos puntos pertenecen a intervalos distintos del dominio, separados por la asíntota vertical.
:::

## Funciones trascendentes y funciones con valor absoluto

:::esempio{titolo="Estudio de una función exponencial"}
Estudiamos $f(x) = \dfrac{e^{x}}{x}$, definida para $x \neq 0$. La función no es par ni impar porque $f(-1) = -\dfrac{1}{e}$ y $f(1) = e$. El numerador es siempre positivo, por lo que $f$ tiene el signo de $x$ y la gráfica no corta a los ejes.

Cuando $x \to 0^-$, se tiene $f(x) \to -\infty$ y, cuando $x \to 0^+$, se tiene $f(x) \to +\infty$, por lo que $x = 0$ es una asíntota vertical. Cuando $x \to -\infty$, el numerador tiende a $0$ y el denominador a $-\infty$, de modo que $f(x) \to 0$ y $y = 0$ es una asíntota horizontal por la izquierda. Cuando $x \to +\infty$, la exponencial es un infinito de orden superior a $x$, por lo que $f(x) \to +\infty$. Como $\dfrac{f(x)}{x} = \dfrac{e^{x}}{x^2}$ también tiende a $+\infty$, no hay asíntota oblicua.

La primera y la segunda derivadas son
$$
f'(x) = \frac{e^{x}\,(x - 1)}{x^2} ,
\qquad
f''(x) = \frac{e^{x}\,\left( x^2 - 2x + 2 \right)}{x^3} .
$$
La primera derivada es negativa para $x < 1$, con $x \neq 0$, y positiva para $x > 1$, por lo que $x = 1$ es un punto de mínimo relativo, con $f(1) = e$. El trinomio $x^2 - 2x + 2$ tiene discriminante negativo y es siempre positivo, de modo que $f''$ tiene el signo de $x^3$. La gráfica es cóncava hacia abajo para $x < 0$ y hacia arriba para $x > 0$, y no hay puntos de inflexión.

::grafico{f="exp(x)/x" punti="1,2.718,pieno" asintoti="x=0;y=0" xmin=-4 xmax=4 ymin=-6 ymax=10 titolo="Gráfica de $f(x) = \dfrac{e^{x}}{x}$ con las asíntotas $x = 0$ y $y = 0$ y el mínimo relativo $(1, e)$"}

:::

:::osservazione{#funzioni-valore-assoluto titolo="Funciones con valor absoluto"}
Para estudiar una función que contiene un valor absoluto, la escribimos a trozos y eliminamos el valor absoluto en cada intervalo según el signo de su argumento. La gráfica de $y = |g(x)|$ coincide con la de $g$ donde $g(x) \geq 0$ y es su simétrica respecto del eje $x$ donde $g(x) < 0$. En los puntos en que $g(x_0) = 0$ y $g'(x_0) \neq 0$, las derivadas por la derecha y por la izquierda de la función $|g|$ son opuestas, por lo que la gráfica presenta un **punto anguloso**. Para $g(x) = x^3 - 6x^2 + 9x = x\,(x - 3)^2$ se cumple $g(x) < 0$ solo para $x < 0$ y se tiene $g'(0) = 9$. Por tanto, $|g|$ presenta en $x = 0$ un punto anguloso, con derivada por la izquierda $-9$ y derivada por la derecha $9$, y en ese punto tiene un mínimo relativo.
:::

:::osservazione{#funzioni-goniometriche titolo="Funciones trigonométricas"}
Si $f$ es periódica de periodo $T$, su gráfica se repite en cada intervalo de longitud $T$, por lo que basta con estudiarla en un solo periodo, por ejemplo, $[0, T]$. Para $f(x) = \sin^2 x$ se tiene $\sin^2 (x + \pi) = (-\sin x)^2 = \sin^2 x$, de modo que el periodo es $\pi$. Las derivadas son
$$
f'(x) = 2 \sin x \cos x = \sin (2x) ,
\qquad
f''(x) = 2 \cos (2x) .
$$
En $[0, \pi]$ la primera derivada es positiva para $0 < x < \dfrac{\pi}{2}$ y negativa para $\dfrac{\pi}{2} < x < \pi$, por lo que $x = \dfrac{\pi}{2}$ es un punto de máximo, con $f\left( \dfrac{\pi}{2} \right) = 1$, mientras que en $0$ y en $\pi$ la función alcanza su mínimo $0$. La segunda derivada cambia de signo en $x = \dfrac{\pi}{4}$ y en $x = \dfrac{3\pi}{4}$, que son puntos de inflexión de ordenada $\dfrac{1}{2}$.
:::

## Problemas de máximos y mínimos

:::osservazione{#problemi-massimo-minimo titolo="Planteamiento de un problema de máximos o mínimos"}
En un problema de máximos o mínimos buscamos el valor de una magnitud que hace máxima o mínima otra magnitud, por ejemplo, un área, un volumen, un tiempo o una potencia. Seguimos estos pasos.

1. Elegimos la variable $x$ e indicamos qué representa y en qué unidad se mide.
2. Expresamos la magnitud que queremos maximizar o minimizar en función únicamente de $x$ y usamos los datos del problema para eliminar las demás variables.
3. Determinamos el intervalo de valores admisibles de $x$ a partir del significado geométrico o físico del problema.
4. Hallamos el máximo o el mínimo absoluto en ese intervalo mediante el método del intervalo cerrado o el teorema sobre los extremos absolutos en un intervalo cualquiera.
5. Respondemos a la pregunta calculando todas las magnitudes solicitadas.

Un punto estacionario que queda fuera del intervalo admisible no es solución del problema. Por eso determinamos el intervalo antes de buscar los extremos.
:::

:::esempio{titolo="Rectángulo inscrito en un segmento parabólico"}
Buscamos el rectángulo de área máxima con la base sobre el eje $x$ y los dos vértices superiores en la parábola $y = 12 - x^2$. Sea $x$ la abscisa del vértice superior derecho, con $x > 0$. El rectángulo es simétrico respecto del eje $y$, por lo que su base mide $2x$ y su altura mide $12 - x^2$. La altura es positiva para $x < \sqrt{12}$, así que el área viene dada por
$$
A(x) = 2x\,\left( 12 - x^2 \right) = 24x - 2x^3 ,
\qquad
0 \leq x \leq \sqrt{12} ,
$$
donde los extremos corresponden a rectángulos degenerados de área nula. La derivada $A'(x) = 24 - 6x^2$ se anula en $(0, \sqrt{12})$ solo para $x = 2$. Con el método del intervalo cerrado, comparamos $A(0) = 0$, $A(\sqrt{12}) = 0$ y $A(2) = 4 \cdot 8 = 32$. Por tanto, el área máxima es $32$, con base $4$ y altura $8$.

::grafico{f="12-x^2" poligoni="-2,0 -2,8 2,8 2,0" punti="2,8,pieno,P" xmin=-4 xmax=4 ymin=-2 ymax=14 titolo="El rectángulo de área máxima inscrito bajo la parábola $y = 12 - x^2$ tiene un vértice en $P(2, 8)$, base $4$ y altura $8$"}

:::

:::esempio{titolo="Potencia máxima suministrada por un generador"}
Un generador de fuerza electromotriz $12\,\mathrm{V}$ y resistencia interna $r = 2\,\Omega$ alimenta un resistor de resistencia $R$. Por la ley de Ohm generalizada, la intensidad de la corriente es $i = \dfrac{12}{R + 2}$, por lo que la potencia disipada en el resistor es
$$
P(R) = R\,i^2 = \frac{144\,R}{(R + 2)^2} ,
\qquad
R > 0 .
$$
Por la regla de la derivada de un cociente, obtenemos
$$
P'(R) = \frac{144\,(R + 2)^2 - 144\,R \cdot 2\,(R + 2)}{(R + 2)^4} = \frac{144\,(2 - R)}{(R + 2)^3} .
$$
La derivada es positiva para $0 < R < 2$ y negativa para $R > 2$. Por el teorema sobre los extremos absolutos en un intervalo cualquiera, la potencia es **máxima** para $R = 2\,\Omega$, es decir, cuando la resistencia externa es igual a la interna. La potencia máxima vale $P(2) = \dfrac{288}{16} = 18\,\mathrm{W}$.
:::

## De la gráfica de una función a la de su derivada

:::osservazione{#grafico-derivata titolo="Relaciones entre las gráficas de f y de f'"}
El valor $f'(x)$ es la pendiente de la tangente a la gráfica de $f$ en el punto de abscisa $x$. Por tanto, de la gráfica de $f$ se deducen las propiedades de la gráfica de $f'$ y viceversa.

- Donde $f$ es creciente, la gráfica de $f'$ queda sobre el eje $x$ o por encima de él. Donde $f$ es decreciente, queda sobre el eje o por debajo de él.
- En los máximos y mínimos relativos interiores de $f$ donde $f$ es derivable, la gráfica de $f'$ corta al eje $x$ si la derivada cambia de signo y en todo caso tiene ordenada cero.
- Donde la gráfica de $f$ es cóncava hacia arriba, $f'$ es no decreciente. Donde es cóncava hacia abajo, $f'$ es no creciente.
- En los puntos de inflexión de $f$ con tangente no vertical, la derivada $f'$ tiene un máximo o un mínimo relativo.

Para $f(x) = x^3 - 6x^2 + 9x$, la gráfica de la derivada $f'(x) = 3x^2 - 12x + 9$ es una parábola. La parábola corta al eje $x$ en las abscisas $1$ y $3$ del máximo y del mínimo de $f$ y queda por debajo del eje entre ambas, donde $f$ decrece. Su vértice tiene abscisa $2$, que es la abscisa del punto de inflexión de $f$, y ordenada $f'(2) = -3$, que es la pendiente de la tangente de inflexión.

::grafico{f="x^3-6*x^2+9*x;3*x^2-12*x+9" punti="1,0,pieno;3,0,pieno;2,-3,pieno" segmenti="1,0,1,4;2,-3,2,2" xmin=-1 xmax=5 ymin=-6 ymax=10 legenda="y = f(x);y = f'(x)" titolo="La gráfica de $f'(x) = 3x^2 - 12x + 9$ corta al eje $x$ en las abscisas del máximo y del mínimo de $f(x) = x^3 - 6x^2 + 9x$ y su vértice tiene la misma abscisa $2$ que el punto de inflexión"}

:::

## Discusión gráfica de ecuaciones con un parámetro

:::osservazione{#discussione-grafica titolo="Discusión gráfica de una ecuación"}
Una ecuación con un parámetro $k$ que se puede escribir de la forma $f(x) = k$ se discute con ayuda de la gráfica de $f$. Las soluciones de la ecuación son las abscisas de los puntos comunes a la gráfica de $y = f(x)$ y a la recta horizontal $y = k$. El número de soluciones puede cambiar cuando la recta pasa por un máximo o un mínimo relativo de $f$ o alcanza el nivel de una asíntota horizontal. Estos valores de $k$ se obtienen al estudiar la función.
:::

:::esempio{titolo="Número de soluciones de una ecuación de tercer grado"}
Determinamos, en función de $k$, el número de soluciones reales de la ecuación $x^3 - 6x^2 + 9x = k$. La función $f(x) = x^3 - 6x^2 + 9x$ alcanza un máximo relativo de $4$ en $x = 1$ y un mínimo relativo de $0$ en $x = 3$. Es creciente, decreciente y creciente, respectivamente, en los tres intervalos $(-\infty, 1]$, $[1, 3]$ y $[3, +\infty)$. Además, $f(x) \to -\infty$ cuando $x \to -\infty$ y $f(x) \to +\infty$ cuando $x \to +\infty$. Por tanto, la recta $y = k$ corta a la gráfica

- en un punto si $k < 0$ o $k > 4$,
- en dos puntos si $k = 0$ o $k = 4$, en cuyo caso una de las soluciones es la abscisa del mínimo o del máximo,
- en tres puntos si $0 < k < 4$.

::grafico{f="x^3-6*x^2+9*x;2" segmenti="-1,4,5,4" punti="1,4,pieno;3,0,pieno" xmin=-1 xmax=5 ymin=-4 ymax=8 legenda="y = x^3 - 6x^2 + 9x;y = 2" titolo="Para $0 < k < 4$, la recta $y = k$, en este caso $y = 2$, corta a la gráfica en tres puntos. Para $k = 0$ y para $k = 4$, solo hay dos puntos de corte"}

:::

## Resolución aproximada de ecuaciones

:::richiamo{titolo="Teorema de Bolzano"}
Sea $f$ una función continua en el intervalo cerrado $[a, b]$, con $f(a)$ y $f(b)$ de signos opuestos. Entonces existe al menos un punto $c$ de $(a, b)$ tal que $f(c) = 0$.
:::

:::teorema{#unicita-zero titolo="Unicidad del cero"}
Sea $f$ una función continua en $[a, b]$, con $f(a)$ y $f(b)$ de signos opuestos. Supongamos que $f'(x) > 0$ para todo $x$ de $(a, b)$ o que $f'(x) < 0$ para todo $x$ de $(a, b)$. Entonces la ecuación $f(x) = 0$ tiene en $(a, b)$ **una y solo una** solución.

La existencia se deduce del teorema de Bolzano. Por el criterio de monotonía, $f$ es estrictamente monótona en $[a, b]$, así que toma cada valor a lo sumo una vez y el cero es único. Para $f(x) = x^3 + x - 1$ se tiene $f(0) = -1$, $f(1) = 1$ y $f'(x) = 3x^2 + 1 > 0$, por lo que la ecuación $x^3 + x - 1 = 0$ tiene una sola solución $\alpha$, comprendida entre $0$ y $1$. El teorema permite **separar** las soluciones, es decir, hallar intervalos que contengan una única solución cada uno, antes de aproximarlas.
:::

:::esempio{#metodo-bisezione titolo="Aproximación por el método de bisección"}
El método de bisección se describe en el tema de la continuidad y las asíntotas. Para $f(x) = x^3 + x - 1$ en $[0, 1]$, al evaluar la función en los puntos medios sucesivos obtenemos $f(0{,}5) < 0$, $f(0{,}75) > 0$, $f(0{,}625) < 0$ y $f(0{,}6875) > 0$. Tras cuatro pasos, la solución se encuentra en el intervalo $[0{,}625;\ 0{,}6875]$, de longitud $\dfrac{1}{16}$. El valor de la solución redondeado a cuatro decimales es $\alpha \approx 0{,}6823$.
:::

:::osservazione{#metodo-tangenti titolo="Método de las tangentes"}
En el **método de las tangentes**, también llamado método de Newton, sustituimos la gráfica de $f$ por una de sus rectas tangentes. Partimos de un valor $x_0$ próximo a la solución y trazamos la tangente a la gráfica en el punto $\big( x_0, f(x_0) \big)$, de ecuación $y = f(x_0) + f'(x_0)\,(x - x_0)$. Si $f'(x_0) \neq 0$, la tangente corta al eje $x$ en el punto de abscisa
$$
x_1 = x_0 - \frac{f(x_0)}{f'(x_0)} ,
$$
que tomamos como nueva aproximación. Repitiendo el paso obtenemos $x_2$, $x_3$ y así sucesivamente. Si $f'$ y $f''$ no se anulan en un intervalo $[a, b]$ en cuyos extremos la función tiene signos opuestos, elegimos como $x_0$ el extremo en el que $f$ y $f''$ tienen el mismo signo. Así, las aproximaciones se acercan a la solución. Para $f(x) = x^3 + x - 1$ en el intervalo $[0{,}5;\ 1]$, que contiene la solución, se tiene $f'(x) = 3x^2 + 1 > 0$, $f''(x) = 6x > 0$ y $f(1) = 1 > 0$, por lo que partimos de $x_0 = 1$.
$$
x_1 = 1 - \frac{f(1)}{f'(1)} = 1 - \frac{1}{4} = 0{,}75 ,
\qquad
x_2 = 0{,}75 - \frac{f(0{,}75)}{f'(0{,}75)} = 0{,}75 - \frac{0{,}171875}{2{,}6875} \approx 0{,}6860 .
$$
Con solo dos pasos, el error es menor que $0{,}004$, mientras que con la bisección se necesitan más pasos para obtener la misma precisión.

::grafico{f="x^3+x-1;4*x-3" punti="1,1,pieno;0.75,0,pieno;0.682,0,vuoto" segmenti="1,0,1,1" etichette="1.05,-0.35,x₀;0.7,-0.35,x₁" xmin=-1 xmax=2 ymin=-2 ymax=4 legenda="y = x^3 + x - 1;y = 4x - 3" titolo="La tangente a la gráfica de $x^3 + x - 1$ en el punto de abscisa $x_0 = 1$ corta al eje $x$ en $x_1 = 0{,}75$, más cerca de la solución $\alpha \approx 0{,}68$ (punto sin rellenar)"}

:::
