---
titolo: "Continuidad y asíntotas"
sommario: "Qué significa que una función sea continua en un punto y en un intervalo, cómo se clasifican los puntos de discontinuidad, qué establecen los teoremas de Weierstrass, de los valores intermedios y de Bolzano, cómo se aproxima un cero mediante el método de bisección, cómo se hallan las asíntotas verticales, horizontales y oblicuas y cómo se esboza la gráfica de una función."
---

## Funciones continuas

:::definizione{#continuita-punto titolo="Función continua en un punto"}
Sea $f$ una función definida en un entorno $I(x_0)$ del punto $x_0$, incluido el propio punto $x_0$. La función $f$ es **continua** en $x_0$ si
$$
\lim_{x \to x_0} f(x) = f(x_0) .
$$
Esta igualdad exige que se cumplan simultáneamente tres condiciones.
$$
\begin{cases}
f(x_0) \text{ existe} \\[4pt]
\displaystyle\lim_{x \to x_0} f(x) \text{ existe y es finito} \\[4pt]
\displaystyle\lim_{x \to x_0} f(x) = f(x_0)
\end{cases}
$$
Según la definición de límite vista en el tema de límites, la continuidad en $x_0$ significa que para todo $\varepsilon > 0$ existe $\delta > 0$ tal que $|f(x) - f(x_0)| < \varepsilon$ para todo $x$ que cumpla $|x - x_0| < \delta$. En otras palabras, si $x$ está cerca de $x_0$, entonces $f(x)$ está cerca de $f(x_0)$. Por ejemplo, $f(x) = x^2 + 1$ es continua en $x_0 = 2$ porque $f(2) = 5$ y $\displaystyle\lim_{x \to 2} \left( x^2 + 1 \right) = 5$.
:::

:::definizione{#continuita-destra-sinistra titolo="Continuidad por la derecha y por la izquierda"}
Sea $f$ una función definida en $x_0$ y a la derecha de $x_0$. La función es **continua por la derecha** en $x_0$ si $\displaystyle\lim_{x \to x_0^+} f(x) = f(x_0)$. Análogamente, mediante el límite por la izquierda se define la **continuidad por la izquierda**. En un punto interior, el límite existe si y solo si los límites por la derecha y por la izquierda existen y son iguales. Por tanto, $f$ es continua en $x_0$ si y *solo si* es continua tanto por la derecha como por la izquierda.

Esta definición resulta útil para las funciones definidas a trozos. Para la función que vale $x^2$ si $x \leq 1$ y $2x$ si $x > 1$ se tiene $f(1) = 1$. El límite por la izquierda en $1$ es $1$, así que la función es continua por la izquierda. El límite por la derecha es $2$, de modo que la función *no* es continua por la derecha y, por tanto, no es continua en $1$.
:::

:::definizione{#continuita-intervallo titolo="Función continua en un intervalo"}
Una función es **continua en un intervalo** si es continua en cada punto del intervalo. En un extremo incluido en el intervalo solo se exige la continuidad por el lado interior. Por ejemplo, $f$ es continua en $[a, b]$ si es continua en cada punto de $(a, b)$, continua por la derecha en $a$ y continua por la izquierda en $b$. Si una función es continua en todos los puntos de su dominio, se dice simplemente que es **continua**.

La gráfica de una función continua en un intervalo se puede trazar sin levantar el lápiz del papel. La función $\sqrt{x}$ es continua en $[0, +\infty)$ y en el punto $0$ es continua por la derecha, porque $\displaystyle\lim_{x \to 0^+} \sqrt{x} = 0 = \sqrt{0}$.
:::

:::teorema{#continuita-funzioni-elementari titolo="Continuidad de las funciones elementales y de las operaciones"}
Las funciones elementales son continuas en todos los puntos de su dominio. Entre ellas se encuentran las funciones polinómicas y racionales, las raíces, las potencias, las funciones exponenciales, las logarítmicas, las trigonométricas y sus inversas. Además, si $f$ y $g$ son continuas en $x_0$, también son continuas en $x_0$ las siguientes funciones
$$
f + g ,
\qquad
f - g ,
\qquad
f \cdot g ,
\qquad
\frac{f}{g} \quad \text{si } g(x_0) \neq 0 .
$$
Si $g$ es continua en $x_0$ y $f$ es continua en $g(x_0)$, la función compuesta $f\big( g(x) \big)$ es continua en $x_0$.

El teorema permite calcular el límite de una función continua por sustitución, es decir, evaluando la función en el punto. Por ejemplo,
$$
\lim_{x \to 2} \frac{x^2 + 1}{x + 3} = \frac{4 + 1}{2 + 3} = 1 ,
\qquad
\lim_{x \to \pi} x \cos x = \pi \cos \pi = -\pi .
$$
Para las funciones polinómicas y racionales, el teorema se deduce de los teoremas sobre el límite de una suma, un producto y un cociente. Para las demás funciones, la demostración se estudia en la universidad.
:::

:::esempio{titolo="Límite de una función compuesta"}
Calculemos $\displaystyle\lim_{x \to 0} e^{\frac{\sin x}{x}}$. Por el límite notable visto en el tema de límites, el exponente $\dfrac{\sin x}{x}$ tiende a $1$. La función exponencial es continua en $1$, por lo que
$$
\lim_{x \to 0} e^{\frac{\sin x}{x}} = e^{1} = e .
$$
:::

## Puntos de discontinuidad

:::definizione{#punto-discontinuita titolo="Punto de discontinuidad"}
Sea $f$ una función definida en un entorno de $x_0$, salvo quizá en el propio punto $x_0$. El punto $x_0$ es un **punto de discontinuidad** de $f$ si $f$ no es continua en $x_0$. Esto ocurre en dos casos.

- $f$ está definida en $x_0$, pero el límite cuando $x \to x_0$ no existe, es infinito o es distinto de $f(x_0)$.
- $f$ no está definida en $x_0$, pero sí en todos los demás puntos suficientemente próximos a $x_0$.

Por ejemplo, la función $\dfrac{1}{x}$ no está definida en $0$, pero sí en todos los demás puntos. Por tanto, $0$ es un punto de discontinuidad. Los puntos de discontinuidad se clasifican en tres tipos según los valores de los límites por la derecha y por la izquierda.
:::

:::definizione{#discontinuita-prima-specie titolo="Discontinuidad de primera especie"}
El punto $x_0$ es una **discontinuidad de primera especie** si los límites por la derecha y por la izquierda de $f$ en $x_0$ existen, son finitos y son distintos.
$$
\lim_{x \to x_0^-} f(x) = \ell_1 ,
\qquad
\lim_{x \to x_0^+} f(x) = \ell_2 ,
\qquad
\ell_1 \neq \ell_2 .
$$
El número $|\ell_2 - \ell_1|$ se llama **salto** de la función en $x_0$. En la gráfica, la curva se interrumpe y continúa a otra altura. Para la función que vale $x + 1$ si $x < 1$ y $x - 2$ si $x \geq 1$ se tiene $\ell_1 = 2$ y $\ell_2 = -1$, por lo que en $x_0 = 1$ hay una discontinuidad de primera especie con un salto de $|-1 - 2| = 3$.

::grafico{f="x+1-3*(sign(x-1)+1)/2+0*sqrt(abs(x-1)-0.01)" punti="1,2,vuoto;1,-1,pieno" segmenti="1,-1,1,2" xmin=-3 xmax=4 ymin=-3 ymax=4 legenda=0 titolo="La función vale $x + 1$ si $x < 1$ y $x - 2$ si $x \geq 1$. En $x = 1$, el límite por la izquierda es $2$, el límite por la derecha es $-1$ y el salto es $3$"}

:::

:::definizione{#discontinuita-seconda-specie titolo="Discontinuidad de segunda especie"}
El punto $x_0$ es una **discontinuidad de segunda especie** si *al menos uno* de los dos límites laterales, por la derecha o por la izquierda, es infinito o no existe. Para $f(x) = e^{\frac{1}{x}}$ y $x_0 = 0$ se distinguen los dos casos siguientes.

- Cuando $x \to 0^+$, el exponente $\dfrac{1}{x}$ tiende a $+\infty$, por lo que $f(x) \to +\infty$.
- Cuando $x \to 0^-$, el exponente tiende a $-\infty$, por lo que $f(x) \to 0$.

El límite por la derecha es infinito, así que $0$ es una discontinuidad de segunda especie. También $\dfrac{1}{x}$ presenta en $0$ una discontinuidad de segunda especie, porque los dos límites son $+\infty$ y $-\infty$. En el caso de la función $\sin \dfrac{1}{x}$ no existe ninguno de los dos límites en $0$, porque los valores oscilan entre $-1$ y $1$ cada vez más deprisa.

::grafico{f="exp(1/x)" punti="0,0,vuoto" asintoti="x=0" xmin=-4 xmax=4 ymin=-1 ymax=7 legenda="y = e^{\frac{1}{x}}" titolo="La función $e^{\frac{1}{x}}$ tiende a $0$ cuando $x \to 0^-$ y a $+\infty$ cuando $x \to 0^+$, de modo que en $0$ presenta una discontinuidad de segunda especie"}

:::

:::definizione{#discontinuita-terza-specie titolo="Discontinuidad de tercera especie o evitable"}
El punto $x_0$ es una **discontinuidad de tercera especie** o **evitable** si el límite de $f$ cuando $x \to x_0$ existe y es finito, pero $f$ no está definida en $x_0$ o bien $f(x_0)$ es distinto del límite. En este caso se puede definir una nueva función que coincida con $f$ para $x \neq x_0$ y tome el valor del límite en $x_0$. Esta nueva función es continua en $x_0$. Se dice que la discontinuidad se elimina **prolongando la función por continuidad**.

Por ejemplo, $f(x) = \dfrac{\sin x}{x}$ no está definida en $0$ y, por el límite notable, $\displaystyle\lim_{x \to 0} \dfrac{\sin x}{x} = 1$. Por tanto, $0$ es una discontinuidad evitable y la función que vale $\dfrac{\sin x}{x}$ si $x \neq 0$ y $1$ si $x = 0$ es continua en $\mathbb{R}$.

::grafico{f="sin(x)/x" punti="0,1,vuoto" xmin=-12 xmax=12 ymin=-1 ymax=2 legenda="y = \dfrac{\sin x}{x}" titolo="La gráfica de $\dfrac{\sin x}{x}$ se aproxima al punto $(0, 1)$, que no pertenece a la gráfica. La discontinuidad en $0$ es evitable"}

:::

:::osservazione{#ricerca-discontinuita titolo="Dónde buscar los puntos de discontinuidad"}
Por el teorema sobre la continuidad de las funciones elementales, una función dada por una única expresión formada por operaciones y composiciones de funciones elementales es continua en su dominio. Por tanto, los puntos de discontinuidad se buscan en dos tipos de puntos.

- En los puntos excluidos del dominio en cuyo entorno reducido está definida la función, como los ceros de un denominador.
- En los puntos donde cambia la expresión de una función definida a trozos.

En cada uno de estos puntos se calculan los límites por la derecha y por la izquierda. Para $f(x) = \dfrac{x^2 - 4}{x - 2}$, el único punto excluido es $2$. Si $x \neq 2$, se tiene $f(x) = \dfrac{(x - 2)(x + 2)}{x - 2} = x + 2$, que tiende a $4$, por lo que $2$ es una discontinuidad evitable.
:::

## Teoremas sobre las funciones continuas

:::teorema{#teorema-weierstrass titolo="Teorema de Weierstrass"}
Sea $f$ una función continua en un intervalo cerrado y acotado $[a, b]$. Entonces $f$ alcanza en $[a, b]$ un valor máximo y un valor mínimo, es decir, existen dos puntos $x_1$ y $x_2$ de $[a, b]$ tales que
$$
f(x_1) \leq f(x) \leq f(x_2) \qquad \text{para todo } x \in [a, b] .
$$
El teorema garantiza la existencia del máximo y del mínimo, pero no indica dónde se alcanzan. Para hallarlos se utilizan las derivadas, como se verá en el tema de máximos, mínimos, puntos de inflexión y estudio de funciones. Por ejemplo, $f(x) = x^3 - 3x$ es continua en $[-2, 2]$. Su valor máximo es $2$ y se alcanza en $x = -1$ y en $x = 2$. Su valor mínimo es $-2$ y se alcanza en $x = -2$ y en $x = 1$. La demostración se estudia en la universidad.

::grafico{f="x^3-3*x+0*sqrt(4-x^2)" punti="-2,-2,pieno;-1,2,pieno;1,-2,pieno;2,2,pieno" segmenti="-2,2,2,2;-2,-2,2,-2" xmin=-3 xmax=3 ymin=-3 ymax=3 legenda="y = x^3 - 3x" titolo="En $[-2, 2]$, la función $x^3 - 3x$ tiene un máximo de $2$, que alcanza en $x = -1$ y en $x = 2$, y un mínimo de $-2$, que alcanza en $x = -2$ y en $x = 1$"}

:::

:::attenzione
Si alguna de las hipótesis del teorema de Weierstrass no se cumple, puede que no exista el máximo o el mínimo.

- El intervalo $(0, 1]$ no es cerrado. La función $\dfrac{1}{x}$ es continua en $(0, 1]$, pero toma valores tan grandes como se quiera cerca de $0$, por lo que *no* tiene máximo.
- La función que vale $x$ si $0 \leq x < 1$ y $0$ si $x = 1$ está definida en el intervalo cerrado $[0, 1]$, pero no es continua en $1$. Toma todos los valores de $[0, 1)$ y nunca toma el valor $1$, por lo que *no* tiene máximo.
:::

:::teorema{#teorema-esistenza-zeri titolo="Teorema de Bolzano sobre la existencia de ceros"}
Sea $f$ una función continua en un intervalo cerrado y acotado $[a, b]$, con $f(a)$ y $f(b)$ de signos opuestos, es decir, $f(a) \cdot f(b) < 0$. Entonces existe al menos un punto $c$ de $(a, b)$ tal que $f(c) = 0$.

En la gráfica, los puntos $\big( a, f(a) \big)$ y $\big( b, f(b) \big)$ se encuentran a lados opuestos del eje $x$ y la curva que los une no tiene interrupciones, por lo que corta el eje $x$. El teorema permite demostrar que una ecuación $f(x) = 0$ tiene solución incluso cuando no se sabe resolverla. Por ejemplo, $f(x) = x^3 - x - 1$ es una función polinómica, por lo que es continua en $[1, 2]$, y se cumple que $f(1) = -1 < 0$ y $f(2) = 5 > 0$. Por tanto, la ecuación $x^3 - x - 1 = 0$ tiene una solución entre $1$ y $2$ cuyo valor aproximado es $1{,}32$. La demostración se estudia en la universidad.

::grafico{f="x^3-x-1" punti="1,-1,pieno;2,5,pieno;1.3247,0,vuoto" segmenti="1,0,1,-1;2,0,2,5" xmin=-1 xmax=3 ymin=-3 ymax=6 legenda="y = x^3 - x - 1" titolo="La función $x^3 - x - 1$ es negativa en $1$ y positiva en $2$, por lo que se anula en un punto $c$ de $(1, 2)$, con $c \approx 1{,}32$"}

:::

:::attenzione
Sin continuidad en todo el intervalo no se puede aplicar el teorema. La función $\dfrac{1}{x}$, al estudiarla en $[-1, 1]$, vale $-1$ en $-1$ y $1$ en $1$, pero nunca se anula, pues no está definida en $0$ y, por tanto, no es continua en $[-1, 1]$. Además, la condición sobre los signos es suficiente, pero *no* necesaria. La función $f(x) = x^2$ en $[-1, 1]$ cumple $f(-1) = f(1) = 1$ y se anula en $0$.
:::

:::osservazione{#unicita-zero titolo="Unicidad del cero"}
El teorema de Bolzano garantiza *al menos* un cero. Si, además, $f$ es estrictamente creciente o estrictamente decreciente en $[a, b]$, el cero es *único*, porque una función estrictamente monótona toma cada valor a lo sumo una vez. Por ejemplo, $g(x) = e^{x} + x - 2$ es continua en $[0, 1]$ y satisface $g(0) = -1$ y $g(1) = e - 1 > 0$. Además, $g$ es estrictamente creciente porque es la suma de las funciones estrictamente crecientes $e^{x}$ y $x - 2$. Por tanto, la ecuación $e^{x} = 2 - x$ tiene *una única* solución en $(0, 1)$.
:::

:::teorema{#teorema-valori-intermedi titolo="Teorema de los valores intermedios"}
Sea $f$ una función continua en un intervalo cerrado y acotado $[a, b]$, con mínimo $m$ y máximo $M$. Entonces $f$ toma todos los valores comprendidos entre $m$ y $M$, es decir, para todo $y_0$ que cumpla $m \leq y_0 \leq M$ existe al menos un punto $c$ de $[a, b]$ tal que $f(c) = y_0$.

Para un valor estrictamente comprendido entre el mínimo y el máximo, basta con aplicar el teorema de Bolzano a la función $f(x) - y_0$ en el intervalo cuyos extremos son los puntos donde se alcanzan esos dos valores. Por ejemplo, $f(x) = x^2 + x$ es creciente en $[0, 2]$, por lo que tiene mínimo $f(0) = 0$ y máximo $f(2) = 6$. El valor $3$ está comprendido entre $0$ y $6$, así que existe $c$ en $(0, 2)$ tal que $c^2 + c = 3$. Al resolver la ecuación se obtiene $c = \dfrac{-1 + \sqrt{13}}{2} \approx 1{,}30$.

::grafico{f="x^2+x+0*sqrt(x*(2-x))" punti="0,0,pieno;2,6,pieno;1.3028,3,pieno" segmenti="0,3,1.3028,3;1.3028,0,1.3028,3" xmin=-1 xmax=3 ymin=-1 ymax=7 legenda="y = x^2 + x" titolo="En $[0, 2]$, la función $x^2 + x$ toma todos los valores entre $0$ y $6$. El valor $3$ se alcanza en $c = \dfrac{-1 + \sqrt{13}}{2}$"}

:::

:::attenzione
Sin continuidad puede que no se alcancen algunos valores intermedios. La función que vale $x + 1$ si $x < 1$ y $x - 2$ si $x \geq 1$, al estudiarla en $[0, 2]$, toma los valores $1$ y $0$ en los extremos, pero *no* toma el valor $\dfrac{1}{2}$. En efecto, para $0 \leq x < 1$ los valores están comprendidos entre $1$ y $2$, mientras que para $1 \leq x \leq 2$ están comprendidos entre $-1$ y $0$.
:::

## Método de bisección

:::definizione{#metodo-bisezione titolo="Método de bisección"}
El **método de bisección** es un procedimiento para aproximar un cero de una función $f$ continua en $[a, b]$ y que cumple $f(a) \cdot f(b) < 0$. Por el teorema de Bolzano, $f$ tiene un cero en $(a, b)$. Se procede del siguiente modo.

1. Se calcula $f$ en el punto medio $m = \dfrac{a + b}{2}$.
2. Si $f(m) = 0$, el cero es $m$.
3. En caso contrario, se elige la mitad, $[a, m]$ o $[m, b]$, en cuyos extremos $f$ toma valores de signos opuestos y se repite el procedimiento en esa mitad.

En cada paso se reduce a la mitad la longitud del intervalo que contiene el cero. Después de $n$ pasos, la longitud es
$$
\frac{b - a}{2^n} ,
$$
por lo que cualquier punto del intervalo aproxima el cero con un error menor que este número. Para hallar un número de pasos suficiente para que el error sea menor que un valor fijado se resuelve la inecuación $\dfrac{b - a}{2^n} < \text{error}$.
:::

:::esempio{titolo="Aproximación de $\sqrt{2}$"}
El número $\sqrt{2}$ es el cero positivo de $f(x) = x^2 - 2$. Como $f(1) = -1 < 0$ y $f(2) = 2 > 0$, el cero está en $(1, 2)$. Cada fila de la tabla indica el intervalo, el punto medio y el signo de $f$ en el punto medio.

| intervalo | $m$ | $f(m)$ | nuevo intervalo |
| --- | --- | --- | --- |
| $[1, 2]$ | $1{,}5$ | $0{,}25 > 0$ | $[1;\ 1{,}5]$ |
| $[1;\ 1{,}5]$ | $1{,}25$ | $-0{,}4375 < 0$ | $[1{,}25;\ 1{,}5]$ |
| $[1{,}25;\ 1{,}5]$ | $1{,}375$ | $-0{,}109\ldots < 0$ | $[1{,}375;\ 1{,}5]$ |
| $[1{,}375;\ 1{,}5]$ | $1{,}4375$ | $0{,}066\ldots > 0$ | $[1{,}375;\ 1{,}4375]$ |

Después de cuatro pasos, el cero se encuentra en un intervalo de longitud $\dfrac{1}{2^4} = \dfrac{1}{16} = 0{,}0625$ y, en efecto, $\sqrt{2} = 1{,}414\ldots$ pertenece a $[1{,}375;\ 1{,}4375]$. Para garantizar que el error sea menor que $0{,}001$ en cualquier punto del intervalo basta con que $2^n > 1000$, es decir, $n \geq 10$, porque $2^{10} = 1024$.

::grafico{f="x^2-2" punti="1,-1,pieno;2,2,pieno;1.5,0.25,pieno;1.25,-0.4375,pieno;1.375,-0.1094,pieno;1.4142,0,vuoto" segmenti="1.5,0,1.5,0.25;1.25,0,1.25,-0.4375;1.375,0,1.375,-0.1094" xmin=0 xmax=2 ymin=-2 ymax=2 legenda="y = x^2 - 2" titolo="Los puntos medios $1{,}5$, $1{,}25$ y $1{,}375$ permiten acotar cada vez más el intervalo que contiene el cero $\sqrt{2}$ de $x^2 - 2$"}

:::

## Asíntotas verticales

:::definizione{#asintoto-verticale titolo="Asíntota vertical"}
Una **asíntota** de la gráfica de una función es una recta a la que la gráfica se aproxima indefinidamente. La recta $x = x_0$ es una **asíntota vertical** de la gráfica de $f$ si *al menos uno* de los dos límites
$$
\lim_{x \to x_0^-} f(x) ,
\qquad
\lim_{x \to x_0^+} f(x)
$$
es $+\infty$ o $-\infty$. Conviene buscar asíntotas verticales en los puntos excluidos del dominio, en sus extremos finitos y en los puntos donde cambia la expresión de una función definida a trozos. Para $f(x) = \dfrac{3}{x - 2}$, el punto excluido es $2$. Cuando $x \to 2^+$, el denominador tiende a $0$ tomando valores positivos, por lo que $f(x) \to +\infty$. Cuando $x \to 2^-$, el denominador es negativo, de modo que $f(x) \to -\infty$. Por tanto, la recta $x = 2$ es una asíntota vertical.

::grafico{f="3/(x-2)" asintoti="x=2" xmin=-4 xmax=8 ymin=-6 ymax=6 legenda="y = \dfrac{3}{x - 2}" titolo="La gráfica de $\dfrac{3}{x - 2}$ se aproxima a la recta $x = 2$, hacia arriba por la derecha y hacia abajo por la izquierda"}

:::

:::osservazione{#asintoto-verticale-un-lato titolo="Asíntotas verticales por un solo lado"}
Puede haber una asíntota vertical por un solo lado. La función $\ln x$ solo está definida para $x > 0$ y se cumple que $\displaystyle\lim_{x \to 0^+} \ln x = -\infty$, por lo que el eje $y$ es una asíntota vertical por la derecha de $0$. La función $e^{\frac{1}{x}}$ tiende a $+\infty$ cuando $x \to 0^+$ y a $0$ cuando $x \to 0^-$, de modo que la recta $x = 0$ es una asíntota vertical solo por la derecha.
:::

:::attenzione
Un punto excluido del dominio no siempre da lugar a una asíntota vertical. La función $\dfrac{x^2 - 1}{x - 1}$ no está definida en $1$, pero para $x \neq 1$ vale $x + 1$, que tiende a $2$. El límite es finito, por lo que la recta $x = 1$ *no* es una asíntota vertical y el punto $1$ es una discontinuidad evitable.
:::

## Asíntotas horizontales

:::definizione{#asintoto-orizzontale titolo="Asíntota horizontal"}
Sea $f$ una función definida en un intervalo no acotado por la derecha. La recta $y = \ell$, donde $\ell$ es un número real, es una **asíntota horizontal por la derecha** de la gráfica de $f$ si
$$
\lim_{x \to +\infty} f(x) = \ell .
$$
Análogamente, con el límite cuando $x \to -\infty$, se define la **asíntota horizontal por la izquierda**. Cuando los dos límites son iguales y finitos, se habla simplemente de asíntota horizontal. Por ejemplo,
$$
\lim_{x \to \pm\infty} \frac{2x^2 + x}{x^2 + 1} = 2 ,
$$
porque, al dividir el numerador y el denominador entre $x^2$, se obtiene $\dfrac{2 + \dfrac{1}{x}}{1 + \dfrac{1}{x^2}}$, que tiende a $2$. Por tanto, la recta $y = 2$ es una asíntota horizontal. La función $e^{x}$ tiene por la izquierda la asíntota horizontal $y = 0$, porque $\displaystyle\lim_{x \to -\infty} e^{x} = 0$, y no tiene asíntota horizontal por la derecha, porque $\displaystyle\lim_{x \to +\infty} e^{x} = +\infty$.
:::

:::osservazione{#grafico-incontra-asintoto titolo="La gráfica puede cortar una asíntota horizontal"}
La gráfica de una función puede cortar su asíntota horizontal, incluso varias veces. Para hallar los puntos comunes se resuelve la ecuación $f(x) = \ell$. Para $f(x) = \dfrac{2x^2 + x}{x^2 + 1}$, la ecuación $\dfrac{2x^2 + x}{x^2 + 1} = 2$ se transforma en $2x^2 + x = 2x^2 + 2$, es decir, $x = 2$. Por tanto, la gráfica corta la asíntota $y = 2$ en el punto $(2, 2)$. Además, $f(x) - 2 = \dfrac{x - 2}{x^2 + 1}$, por lo que para $x > 2$ la gráfica queda por encima de la asíntota y para $x < 2$ queda por debajo.

::grafico{f="(2*x^2+x)/(x^2+1)" punti="2,2,pieno" asintoti="y=2" xmin=-8 xmax=12 ymin=-1 ymax=3 legenda="y = \dfrac{2x^2 + x}{x^2 + 1}" titolo="La gráfica de $\dfrac{2x^2 + x}{x^2 + 1}$ corta su asíntota horizontal $y = 2$ en el punto $(2, 2)$"}

:::

## Asíntotas oblicuas

:::definizione{#asintoto-obliquo titolo="Asíntota oblicua"}
Sea $f$ una función definida en un intervalo no acotado por la derecha. La recta $y = mx + q$, con $m \neq 0$, es una **asíntota oblicua por la derecha** de la gráfica de $f$ si
$$
\lim_{x \to +\infty} \big( f(x) - (mx + q) \big) = 0 ,
$$
es decir, si la distancia vertical entre la gráfica y la recta tiende a $0$. Análogamente se define la asíntota oblicua por la izquierda, cuando $x \to -\infty$. Solo puede haber una asíntota oblicua si $f(x)$ tiende a $+\infty$ o a $-\infty$, porque $mx + q$ tiende a $\pm\infty$. Por ejemplo, $f(x) = \dfrac{x^2 + 1}{x} = x + \dfrac{1}{x}$ tiene la asíntota oblicua $y = x$ porque $f(x) - x = \dfrac{1}{x}$ tiende a $0$ cuando $x \to \pm\infty$.

::grafico{f="(x^2+1)/x;x" asintoti="x=0" xmin=-6 xmax=6 ymin=-6 ymax=6 legenda="y = \dfrac{x^2 + 1}{x};y = x" titolo="La gráfica de $\dfrac{x^2 + 1}{x}$ tiene la asíntota vertical $x = 0$ y la asíntota oblicua $y = x$"}

:::

:::teorema{#formule-asintoto-obliquo titolo="Cálculo de la asíntota oblicua"}
Sea $f$ una función definida en un intervalo no acotado por la derecha. La recta $y = mx + q$ es una asíntota oblicua por la derecha de la gráfica de $f$ si y solo si existen y son finitos, con $m \neq 0$, los dos límites
$$
m = \lim_{x \to +\infty} \frac{f(x)}{x} ,
\qquad
q = \lim_{x \to +\infty} \big( f(x) - mx \big) .
$$
Lo mismo ocurre cuando $x \to -\infty$. La fórmula de $m$ se obtiene a partir de la definición. Si $f(x) - mx - q$ tiende a $0$, al dividir entre $x$ también $\dfrac{f(x)}{x} - m - \dfrac{q}{x}$ tiende a $0$ y, como $\dfrac{q}{x} \to 0$, se obtiene $\dfrac{f(x)}{x} \to m$. La fórmula de $q$ se deduce de la definición, porque decir que $f(x) - mx - q$ tiende a $0$ equivale a decir que $f(x) - mx$ tiende a $q$.

Estas fórmulas son útiles cuando la asíntota no se aprecia a simple vista. Para $f(x) = \dfrac{2x^2 - 3x}{x + 1}$ se tiene
$$
m = \lim_{x \to \pm\infty} \frac{2x^2 - 3x}{x\,(x + 1)} = 2 ,
\qquad
q = \lim_{x \to \pm\infty} \left( \frac{2x^2 - 3x}{x + 1} - 2x \right) = \lim_{x \to \pm\infty} \frac{-5x}{x + 1} = -5 ,
$$
por lo que la recta $y = 2x - 5$ es una asíntota oblicua tanto por la derecha como por la izquierda.
:::

:::osservazione{#asintoti-funzioni-razionali titolo="Asíntotas de las funciones racionales"}
Sea $f(x) = \dfrac{N(x)}{D(x)}$, donde $N$ y $D$ son polinomios sin ceros comunes. Las asíntotas horizontales y oblicuas dependen de los grados de los dos polinomios.

- Si el grado de $N$ es menor que el grado de $D$, la asíntota horizontal es $y = 0$.
- Si los grados son iguales, la asíntota horizontal es $y = \dfrac{a}{b}$, donde $a$ y $b$ son los coeficientes de los términos de mayor grado de $N$ y de $D$.
- Si el grado de $N$ supera en $1$ al grado de $D$, hay una asíntota oblicua que se obtiene mediante la división de polinomios.
- Si el grado de $N$ supera en $2$ o más al grado de $D$, no hay asíntotas horizontales ni oblicuas.

Las asíntotas verticales son las rectas $x = x_0$ donde $x_0$ es un cero del denominador. En el caso de la asíntota oblicua, al dividir $N$ entre $D$ se obtiene un cociente $Q(x) = mx + q$ y un resto $R(x)$, y se cumple que $f(x) = mx + q + \dfrac{R(x)}{D(x)}$. El grado del resto es menor que el de $D$, por lo que la última fracción tiende a $0$. Para $\dfrac{2x^2 - 3x}{x + 1}$, la división da $2x^2 - 3x = (x + 1)(2x - 5) + 5$ y se obtiene de nuevo la asíntota $y = 2x - 5$.
:::

:::attenzione
No basta con que el límite $m$ sea finito y distinto de $0$, porque para que haya una asíntota oblicua también es necesario que $q$ sea finito. Para la función $f(x) = x + \ln x$ se tiene
$$
m = \lim_{x \to +\infty} \left( 1 + \frac{\ln x}{x} \right) = 1 ,
\qquad
\lim_{x \to +\infty} \big( f(x) - x \big) = \lim_{x \to +\infty} \ln x = +\infty ,
$$
por lo que la gráfica *no* tiene asíntota oblicua. Además, las asíntotas por la derecha y por la izquierda pueden ser distintas. Para $\sqrt{x^2 + 1}$ se obtiene $y = x$ por la derecha y $y = -x$ por la izquierda, porque $\sqrt{x^2 + 1}$ se aproxima a $|x|$ cuando $|x|$ es grande.
:::

## Esbozo de la gráfica de una función

:::osservazione{#grafico-probabile titolo="Pasos para esbozar la gráfica"}
El **esbozo de la gráfica** de una función es un dibujo aproximado que se obtiene sin utilizar derivadas. Se estudian, por este orden, los siguientes elementos.

1. El dominio $D$.
2. Las posibles simetrías. La función $f$ es par si $f(-x) = f(x)$ e impar si $f(-x) = -f(x)$.
3. Los puntos de corte con los ejes.
4. El signo de $f$, es decir, dónde queda la gráfica por encima del eje $x$ y dónde queda por debajo.
5. Los límites en los extremos del dominio y en los puntos excluidos y, a partir de ellos, las asíntotas y los puntos de discontinuidad.

Con estos datos se traza la gráfica uniendo los distintos tramos de forma coherente con el signo y los límites. Los máximos, los mínimos y la concavidad se determinan mediante las derivadas, como se verá en el tema de máximos, mínimos, puntos de inflexión y estudio de funciones. Por ello, el esbozo puede ser impreciso en estos aspectos.
:::

:::esempio{titolo="Esbozo de la gráfica de una función racional"}
Estudiemos $f(x) = \dfrac{x^2 - 4}{x - 1}$.

- **Dominio.** El denominador se anula para $x = 1$, por lo que $D = \mathbb{R} \setminus \{1\}$. El dominio no es simétrico respecto del origen, así que la función no es par ni impar.
- **Puntos de corte.** El numerador se anula para $x = \pm 2$, por lo que la gráfica corta el eje $x$ en $(-2, 0)$ y en $(2, 0)$. Además, $f(0) = \dfrac{-4}{-1} = 4$, así que la gráfica corta el eje $y$ en $(0, 4)$.
- **Signo.** El numerador es positivo para $x < -2$ y para $x > 2$, y el denominador es positivo para $x > 1$. Por la regla de los signos, $f(x) > 0$ para $-2 < x < 1$ y para $x > 2$, mientras que $f(x) < 0$ para $x < -2$ y para $1 < x < 2$.

**Límites y asíntotas.** Cuando $x \to 1$, el numerador tiende a $-3$ y el denominador a $0$. Por tanto, $f(x) \to +\infty$ cuando $x \to 1^-$, donde el denominador es negativo, y $f(x) \to -\infty$ cuando $x \to 1^+$. La recta $x = 1$ es una asíntota vertical. El numerador tiene grado $2$ y el denominador grado $1$. La división da $x^2 - 4 = (x - 1)(x + 1) - 3$, por lo que
$$
f(x) = x + 1 - \frac{3}{x - 1} .
$$
La recta $y = x + 1$ es una asíntota oblicua tanto por la derecha como por la izquierda. Para $x > 1$, la fracción $\dfrac{3}{x - 1}$ es positiva, así que la gráfica queda por debajo de la asíntota. Para $x < 1$ queda por encima.

::grafico{f="(x^2-4)/(x-1);x+1" punti="-2,0,pieno;2,0,pieno;0,4,pieno" asintoti="x=1" xmin=-6 xmax=8 ymin=-12 ymax=16 legenda="y = \dfrac{x^2 - 4}{x - 1};y = x + 1" titolo="Gráfica de $\dfrac{x^2 - 4}{x - 1}$ con la asíntota vertical $x = 1$ y la asíntota oblicua $y = x + 1$"}

:::
