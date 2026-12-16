---
titolo: "Cálculo integral y aplicaciones económicas"
sommario: "Cómo hallar las primitivas de una función mediante integrales inmediatas, por sustitución, por partes y con fracciones simples, qué son la integral definida y la función integral, qué establecen el teorema del valor medio y el teorema fundamental del cálculo y cómo utilizar las integrales para calcular áreas, costes totales, excedentes y valores actuales."
---

## Primitivas e integral indefinida

:::definizione{#primitiva titolo="Primitiva"}
La derivación asocia a una función su pendiente. Aquí se busca la operación inversa, es decir, hallar una función de la que se conoce la derivada. Sea $f$ una función definida en un intervalo $I$. Una función $F$ derivable en $I$ es una **primitiva** de $f$ en $I$ si
$$
F'(x) = f(x) \qquad \text{para todo } x \in I .
$$
Por ejemplo, $F(x) = x^3$ es una primitiva de $f(x) = 3x^2$ en $\mathbb{R}$ porque $\left( x^3 \right)' = 3x^2$. También $x^3 + 5$ y $x^3 - 2$ son primitivas de $3x^2$ porque la derivada de una constante es cero. Por tanto, una función que tiene una primitiva tiene infinitas.
:::

::::teorema{#primitive-di-una-funzione titolo="Primitivas de una misma función"}
Sea $F$ una primitiva de $f$ en el intervalo $I$. Entonces las primitivas de $f$ en $I$ son *todas y solo* las funciones
$$
F(x) + c, \qquad c \in \mathbb{R} .
$$
Las gráficas de las primitivas se obtienen unas de otras mediante traslaciones verticales y la constante se determina fijando el valor en un punto. La primitiva de $2x$ que vale $3$ en $x = 1$ es $x^2 + c$ con $1 + c = 3$, es decir, $x^2 + 2$.

::grafico{f="x^2;x^2+2" segmenti="1,1,1,3;-1.5,2.25,-1.5,4.25" punti="1,3,pieno" xmin=-3 xmax=3 ymin=-1 ymax=9 legenda="y = x^2;y = x^2 + 2" titolo="Dos primitivas de $2x$. Las gráficas de $x^2$ y de $x^2 + 2$ distan $2$ en vertical para todo $x$ y en cada abscisa tienen la misma pendiente. El punto $(1, 3)$ determina $x^2 + 2$"}

:::dimostrazione
Cada función $F + c$ es una primitiva de $f$ porque $(F + c)' = F' + 0 = f$.

Recíprocamente, sea $G$ otra primitiva de $f$ en $I$ y sea $H = G - F$. La función $H$ es derivable en $I$ y
$$
H'(x) = G'(x) - F'(x) = f(x) - f(x) = 0 \qquad \text{para todo } x \in I .
$$
Como $I$ es un intervalo, por el teorema sobre el **signo de la derivada y la monotonía**, la función $H$ es constante en $I$. Por tanto, existe $c \in \mathbb{R}$ tal que $H(x) = c$ para todo $x \in I$, es decir, $G(x) = F(x) + c$.
:::
::::

:::richiamo{titolo="Signo de la derivada y monotonía"}
Si $f$ es derivable en el intervalo $I$ y $f'(x) = 0$ para todo $x \in I$, entonces $f$ es constante en $I$.
:::

:::definizione{#integrale-indefinito titolo="Integral indefinida"}
La **integral indefinida** de $f$ es el conjunto de todas sus primitivas y se escribe
$$
\int f(x)\,dx = F(x) + c ,
$$
donde $F$ es una primitiva cualquiera y $c$ es una constante arbitraria. La función $f$ se llama **integrando** y $dx$ indica la variable respecto a la cual se integra. De las reglas de derivación de la suma y del producto por una constante se deduce la **linealidad**, según la cual, para $h, k \in \mathbb{R}$,
$$
\int \big( h\,f(x) + k\,g(x) \big)\,dx = h \int f(x)\,dx + k \int g(x)\,dx .
$$
Por ejemplo, $\displaystyle\int \left( 3x^2 - 4x + 5 \right) dx = x^3 - 2x^2 + 5x + c$, como se comprueba derivando el resultado. La comprobación por derivación es válida para toda integral indefinida.
:::

## Integrales inmediatas

:::teorema{#integrali-immediati titolo="Integrales inmediatas"}
Al leer en sentido inverso la tabla de derivadas de las funciones elementales se obtienen las siguientes integrales en los intervalos en que las funciones están definidas.

| $f(x)$ | $\displaystyle\int f(x)\,dx$ |
| --- | --- |
| $x^{a}$, con $a \neq -1$ | $\dfrac{x^{a + 1}}{a + 1} + c$ |
| $\dfrac{1}{x}$ | $\ln \lvert x \rvert + c$ |
| $e^{x}$ | $e^{x} + c$ |
| $a^{x}$, con $a > 0$ y $a \neq 1$ | $\dfrac{a^{x}}{\ln a} + c$ |
| $\sin x$ | $-\cos x + c$ |
| $\cos x$ | $\sin x + c$ |

El valor absoluto en la primitiva de $\dfrac{1}{x}$ es necesario para $x < 0$. En efecto, para $x < 0$ se tiene $\big( \ln(-x) \big)' = \dfrac{-1}{-x} = \dfrac{1}{x}$. La fórmula de las potencias incluye las raíces y los inversos, que primero se escriben como potencias.
$$
\int \left( \sqrt{x} + \frac{1}{x^2} \right) dx
= \int \left( x^{\frac{1}{2}} + x^{-2} \right) dx
= \frac{2}{3}\,x^{\frac{3}{2}} - \frac{1}{x} + c .
$$
:::

:::teorema{#integrali-forma-composta titolo="Integrales inmediatas de funciones compuestas"}
Sea $g$ derivable en un intervalo. De la regla de la cadena se deducen las fórmulas
$$
\int g(x)^{a}\,g'(x)\,dx = \frac{g(x)^{a + 1}}{a + 1} + c \quad (a \neq -1),
\qquad
\int \frac{g'(x)}{g(x)}\,dx = \ln \lvert g(x) \rvert + c,
\qquad
\int e^{g(x)}\,g'(x)\,dx = e^{g(x)} + c .
$$
Se reconocen cuando el integrando contiene una función $g$ y, como factor, su derivada $g'$, salvo quizá una constante multiplicativa que se ajusta. Por ejemplo,
$$
\int \frac{2x}{x^2 + 3}\,dx = \ln\left( x^2 + 3 \right) + c,
\qquad
\int x \left( x^2 + 1 \right)^3 dx = \frac{1}{2} \int 2x \left( x^2 + 1 \right)^3 dx = \frac{\left( x^2 + 1 \right)^4}{8} + c ,
$$
y en el primer caso se omite el valor absoluto porque $x^2 + 3 > 0$. En la segunda integral falta el factor $2$ de la derivada de $x^2 + 1$, por lo que se multiplica y se divide por $2$. Con $g(x) = 3x$ se obtiene también $\displaystyle\int e^{3x}\,dx = \dfrac{e^{3x}}{3} + c$.
:::

## Integración por sustitución y por partes

:::teorema{#integrazione-per-sostituzione titolo="Integración por sustitución"}
Sean $f$ continua y $\varphi$ invertible y derivable con derivada continua. Entonces, haciendo $x = \varphi(t)$,
$$
\int f(x)\,dx = \int f\big( \varphi(t) \big)\,\varphi'(t)\,dt ,
$$
y al final se vuelve a la variable $x$ mediante la función inversa $t = \varphi^{-1}(x)$. En la práctica se elige una nueva variable $t$ que simplifique el integrando, se expresan $x$ y $dx = \varphi'(t)\,dt$ en función de $t$, se integra y se deshace el cambio de variable. La fórmula se deduce de la regla de la cadena. En efecto, si $G(t)$ es una primitiva del integrando del segundo miembro, la derivada de $G\big( \varphi^{-1}(x) \big)$ es $f(x)$. Por ejemplo, con $t = \sqrt{x}$, es decir, $x = t^2$ y $dx = 2t\,dt$, para $x > 0$ se tiene
$$
\int \frac{e^{\sqrt{x}}}{\sqrt{x}}\,dx = \int \frac{e^{t}}{t}\,2t\,dt = 2 \int e^{t}\,dt = 2\,e^{\sqrt{x}} + c .
$$
:::

::::teorema{#integrazione-per-parti titolo="Integración por partes"}
Sean $f$ y $g$ derivables con derivadas continuas. Entonces
$$
\int f(x)\,g'(x)\,dx = f(x)\,g(x) - \int f'(x)\,g(x)\,dx .
$$
El factor $g'$ se llama *factor diferencial* y de él se necesita una primitiva. El factor $f$ se llama *factor finito* y de él se necesita la derivada. La fórmula resulta útil cuando $f'$ es más sencilla que $f$, como ocurre con los polinomios y con $\ln x$, y $g'$ tiene una primitiva sencilla, como $e^{x}$. Por ejemplo, con $f(x) = x$ y $g'(x) = e^{x}$,
$$
\int x\,e^{x}\,dx = x\,e^{x} - \int e^{x}\,dx = (x - 1)\,e^{x} + c .
$$
Para $\displaystyle\int \ln x\,dx$ se eligen $f(x) = \ln x$ y $g'(x) = 1$ y se obtiene $x \ln x - \displaystyle\int x \cdot \dfrac{1}{x}\,dx = x \ln x - x + c$.

:::dimostrazione
Por la regla del producto, $(f g)' = f' g + f g'$, así que $f g$ es una primitiva de $f' g + f g'$. Al integrar ambos miembros y aplicar la linealidad se obtiene $f g = \displaystyle\int f' g\,dx + \displaystyle\int f g'\,dx$, que es la fórmula buscada.
:::
::::

## Integrales de funciones racionales

:::teorema{#razionali-primo-grado titolo="Funciones racionales con denominador de primer grado"}
Consideremos $\dfrac{N(x)}{x - a}$ con $N$ polinomio. Se divide $N(x)$ por $x - a$, se obtienen el cociente $Q(x)$ y el resto constante $r = N(a)$ y se escribe
$$
\frac{N(x)}{x - a} = Q(x) + \frac{r}{x - a},
\qquad
\int \frac{N(x)}{x - a}\,dx = \int Q(x)\,dx + r \ln \lvert x - a \rvert + c .
$$
La primera integral es la de un polinomio y la segunda es inmediata. Por ejemplo, $2x + 3 = 2\,(x + 1) + 1$, por lo que
$$
\int \frac{2x + 3}{x + 1}\,dx = \int \left( 2 + \frac{1}{x + 1} \right) dx = 2x + \ln \lvert x + 1 \rvert + c .
$$
Con un denominador $m x + k$ se saca factor común $m$ y se reduce el problema al mismo caso.
:::

:::teorema{#razionali-secondo-grado titolo="Funciones racionales con denominador de segundo grado"}
Consideremos la fracción $\dfrac{N(x)}{D(x)}$, donde $D$ es un polinomio de segundo grado con raíces reales y $N$ es un polinomio de grado menor que $2$. Si el grado de $N$ no es menor, primero se efectúa la división, como en el caso de primer grado. Existen constantes $A$ y $B$ tales que

- si $D(x) = (x - x_1)(x - x_2)$ con $x_1 \neq x_2$, se tiene $\dfrac{N(x)}{D(x)} = \dfrac{A}{x - x_1} + \dfrac{B}{x - x_2}$.
- si $D(x) = (x - x_1)^2$, se tiene $\dfrac{N(x)}{D(x)} = \dfrac{A}{x - x_1} + \dfrac{B}{(x - x_1)^2}$.

Las fracciones del segundo miembro se llaman **fracciones simples**. Unas primitivas de $\dfrac{1}{x - x_1}$ y de $\dfrac{1}{(x - x_1)^2}$ son $\ln \lvert x - x_1 \rvert$ y $-\dfrac{1}{x - x_1}$, respectivamente. Las constantes se hallan reduciendo las fracciones del segundo miembro a común denominador e igualando los numeradores. Cuando el numerador es la derivada del denominador, como en $\dfrac{2x - 3}{x^2 - 3x + 2}$, no es necesario descomponer la fracción, porque la integral es $\ln \lvert x^2 - 3x + 2 \rvert + c$ por la fórmula de la función compuesta. Si $D$ no tiene raíces reales, en la primitiva puede aparecer la función arcotangente. Este caso se estudia en el tema de integrales de Cálculo I.
:::

:::esempio{titolo="Descomposición en fracciones simples"}
El denominador de $\dfrac{x + 5}{x^2 + x - 2}$ tiene raíces $1$ y $-2$, por lo que $x^2 + x - 2 = (x - 1)(x + 2)$ y
$$
\frac{x + 5}{(x - 1)(x + 2)} = \frac{A}{x - 1} + \frac{B}{x + 2}
\iff
x + 5 = A\,(x + 2) + B\,(x - 1) .
$$
La igualdad se cumple para todo $x$. Con $x = 1$ se obtiene $6 = 3A$, por lo que $A = 2$. Con $x = -2$ se obtiene $3 = -3B$, por lo que $B = -1$. Por tanto,
$$
\int \frac{x + 5}{x^2 + x - 2}\,dx = 2 \ln \lvert x - 1 \rvert - \ln \lvert x + 2 \rvert + c .
$$
Cuando hay una raíz doble, $\dfrac{x}{(x - 1)^2} = \dfrac{(x - 1) + 1}{(x - 1)^2} = \dfrac{1}{x - 1} + \dfrac{1}{(x - 1)^2}$ y la integral es $\ln \lvert x - 1 \rvert - \dfrac{1}{x - 1} + c$.
:::

## Integral definida

:::definizione{#somme-di-riemann titolo="Sumas de Riemann"}
Se quiere medir el área de la región comprendida entre la gráfica de una función positiva y el eje $x$, y se aproxima mediante rectángulos. Sea $f$ una función definida en el intervalo $[a, b]$. Se divide $[a, b]$ en $n$ partes iguales, de amplitud $\Delta x = \dfrac{b - a}{n}$, mediante los puntos de división
$$
x_k = a + k\,\Delta x, \qquad k = 0, 1, \ldots, n ,
$$
y en cada subintervalo $[x_{k-1}, x_k]$ se elige un punto $\xi_k$. La **suma de Riemann** es
$$
S_n = \sum_{k=1}^{n} f(\xi_k)\,\Delta x ,
$$
es decir, la suma de las áreas de los rectángulos de base $\Delta x$ y altura $f(\xi_k)$ cuando $f$ es positiva. Para $f(x) = 4 - x^2$ en $[0, 2]$, con $n = 4$ y tomando como $\xi_k$ el extremo izquierdo, se tiene $\Delta x = \dfrac{1}{2}$ y
$$
S_4 = \frac{1}{2} \left( 4 + \frac{15}{4} + 3 + \frac{7}{4} \right) = \frac{25}{4} .
$$

::grafico{f="4-x^2+0*sqrt(x*(2-x))" area="4-(floor(2*x)/2)^2;0;0;1.999" segmenti="0.5,0,0.5,4;1,0,1,3.75;1.5,0,1.5,3;2,0,2,1.75" xmin=-1 xmax=3 ymin=-1 ymax=5 legenda="y = 4 - x^2" titolo="Los cuatro rectángulos de la suma $S_4 = \dfrac{25}{4}$ para $y = 4 - x^2$ en $[0, 2]$, con las alturas tomadas en los extremos izquierdos. El área bajo la gráfica es $\dfrac{16}{3}$"}

:::

:::definizione{#integrale-definito titolo="Integral definida"}
Sea $f$ continua en $[a, b]$. Al aumentar $n$, las sumas de Riemann tienen un límite finito que no depende de la elección de los puntos $\xi_k$. Este límite se llama **integral definida** de $f$ desde $a$ hasta $b$.
$$
\int_a^b f(x)\,dx = \lim_{n \to +\infty} \sum_{k=1}^{n} f(\xi_k)\,\Delta x .
$$
Los números $a$ y $b$ son los **límites de integración**. La existencia del límite para toda función continua se demuestra en Cálculo I, donde puede consultarse la demostración. El resultado también es válido para las funciones acotadas con un número finito de discontinuidades. Para $f(x) = x$ en $[0, 1]$, con $\xi_k = x_k = \dfrac{k}{n}$, la suma de los términos de una progresión aritmética, estudiada en el tema sobre sucesiones, progresiones y series, da
$$
S_n = \sum_{k=1}^{n} \frac{k}{n} \cdot \frac{1}{n} = \frac{1}{n^2} \cdot \frac{n\,(n + 1)}{2} = \frac{n + 1}{2n} \to \frac{1}{2} ,
$$
por lo que $\displaystyle\int_0^1 x\,dx = \dfrac{1}{2}$, que es el área del triángulo de vértices $(0, 0)$, $(1, 0)$ y $(1, 1)$. Por definición, se tiene además $\displaystyle\int_a^a f(x)\,dx = 0$ y $\displaystyle\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx$.
:::

:::teorema{#proprieta-integrale-definito titolo="Propiedades de la integral definida"}
Sean $f$ y $g$ continuas en un intervalo que contiene los puntos $a$, $b$, $c$, con $a < b$ en las dos últimas propiedades, y sean $h, k \in \mathbb{R}$.

- Por **linealidad**, $\displaystyle\int_a^b \big( h\,f(x) + k\,g(x) \big)\,dx = h \int_a^b f(x)\,dx + k \int_a^b g(x)\,dx$.
- Por **aditividad respecto al intervalo**, $\displaystyle\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx$.
- Por **monotonía**, si $f(x) \leq g(x)$ en $[a, b]$, entonces $\displaystyle\int_a^b f(x)\,dx \leq \int_a^b g(x)\,dx$.
- Por **comparación con constantes**, si $m \leq f(x) \leq M$ en $[a, b]$, entonces $m\,(b - a) \leq \displaystyle\int_a^b f(x)\,dx \leq M\,(b - a)$.

Las tres primeras se deducen de las propiedades análogas de las sumas de Riemann al pasar al límite. La última resulta de aplicar la monotonía a las funciones constantes $m$ y $M$. La comparación permite estimar una integral sin calcularla. Por ejemplo, en $[0, 1]$ se tiene $1 \leq e^{x^2} \leq e$, por lo que $1 \leq \displaystyle\int_0^1 e^{x^2}\,dx \leq e$.
:::

:::osservazione{#integrale-e-area titolo="Integral y área"}
Si $f \geq 0$ en $[a, b]$, la integral $\displaystyle\int_a^b f(x)\,dx$ es el área de la región comprendida entre la gráfica y el eje $x$. Donde $f < 0$, los términos $f(\xi_k)\,\Delta x$ son negativos, de modo que la integral cuenta *con signo negativo* las áreas situadas por debajo del eje. Para obtener el área se divide el intervalo en los puntos en los que $f$ cambia de signo y se cambia el signo de las integrales de las partes negativas. Para $f(x) = x^2 - 1$ en $[0, 2]$, con la fórmula fundamental del cálculo, se obtiene
$$
\int_0^2 \left( x^2 - 1 \right) dx = \frac{2}{3},
\qquad
\text{área} = \int_0^1 \left( 1 - x^2 \right) dx + \int_1^2 \left( x^2 - 1 \right) dx = \frac{2}{3} + \frac{4}{3} = 2 .
$$

::grafico{f="x^2-1" area="x^2-1;0;0;2" etichette="0.45,-0.45,−;1.65,1.1,+" xmin=-1 xmax=3 ymin=-2 ymax=4 legenda="y = x^2 - 1" titolo="En $[0, 2]$, la región situada por debajo del eje tiene área $\dfrac{2}{3}$ y la situada por encima tiene área $\dfrac{4}{3}$. La integral es la diferencia, $\dfrac{2}{3}$, y el área es la suma, $2$"}

:::

## Teorema del valor medio y teorema fundamental del cálculo

:::richiamo{titolo="Teorema de Weierstrass"}
Si $f$ es continua en el intervalo cerrado y acotado $[a, b]$, entonces $f$ tiene en $[a, b]$ un valor mínimo $m$ y un valor máximo $M$.
:::

:::richiamo{titolo="Teorema de los valores intermedios"}
Si $f$ es continua en el intervalo $[a, b]$, entonces $f$ toma todos los valores comprendidos entre $f(a)$ y $f(b)$.
:::

::::teorema{#teorema-della-media titolo="Teorema del valor medio para integrales"}
Sea $f$ continua en $[a, b]$. Entonces existe al menos un punto $c \in [a, b]$ tal que
$$
\frac{1}{b - a} \int_a^b f(x)\,dx = f(c) .
$$
El número del primer miembro se llama **valor medio integral** de $f$ en $[a, b]$. Si $f \geq 0$, el rectángulo de base $[a, b]$ y altura $f(c)$ tiene la misma área que la región bajo la gráfica. Para $f(x) = x^2$ en $[0, 3]$, el valor medio es $\dfrac{1}{3} \cdot 9 = 3$ y de $c^2 = 3$ con $c \in [0, 3]$ se obtiene $c = \sqrt{3}$.

::grafico{f="x^2" area="x^2;0;0;3" segmenti="0,3,3,3;3,0,3,3;1.732,0,1.732,3" punti="1.732,3,pieno" xmin=-1 xmax=4 ymin=-1 ymax=9 legenda="y = x^2" titolo="La región bajo $y = x^2$ en $[0, 3]$ y el rectángulo de trazo discontinuo de altura $3$ tienen la misma área, $9$. La altura es el valor de $f$ en $c = \sqrt{3}$"}

:::dimostrazione
La idea es que el valor medio está entre el mínimo y el máximo de $f$ y, por tanto, es un valor que toma $f$. Por el teorema de Weierstrass, $f$ tiene mínimo $m$ y máximo $M$ en $[a, b]$, es decir, $m \leq f(x) \leq M$. Por comparación con constantes,
$$
m\,(b - a) \leq \int_a^b f(x)\,dx \leq M\,(b - a),
\qquad
\text{por tanto}
\qquad
m \leq \frac{1}{b - a} \int_a^b f(x)\,dx \leq M .
$$
Por tanto, el valor medio integral está comprendido entre el mínimo y el máximo de $f$. Sean $x_1$ y $x_2$ dos puntos de $[a, b]$ con $f(x_1) = m$ y $f(x_2) = M$. Por el teorema de los valores intermedios aplicado al intervalo de extremos $x_1$ y $x_2$, la función toma todos los valores comprendidos entre $m$ y $M$. Por tanto, existe un punto $c$ de ese intervalo y, por consiguiente, de $[a, b]$, en el que $f(c)$ es igual al valor medio integral.
:::
::::

:::definizione{#funzione-integrale titolo="Función integral"}
Sea $f$ continua en el intervalo $I$ y sea $a \in I$. La **función integral** de $f$ con punto inicial $a$ es
$$
F(x) = \int_a^x f(t)\,dt, \qquad x \in I .
$$
La variable de integración se denota por $t$ porque la letra $x$ indica el límite superior. Si $f \geq 0$ y $x > a$, el valor $F(x)$ es el área bajo la gráfica de $f$ entre $a$ y $x$ y no disminuye cuando $x$ se desplaza hacia la derecha. Siempre se tiene $F(a) = 0$. Para $f(t) = \dfrac{1}{t}$ y $a = 1$, el valor $F(x)$ para $x > 1$ es el área bajo la hipérbola entre $1$ y $x$ y la fórmula fundamental del cálculo da $F(x) = \ln x$.

::grafico{f="1/x+0*sqrt(x)" area="1/x;0;1;3" punti="1,0,pieno;3,0,pieno,x" nomi="t,y" xmin=-1 xmax=5 ymin=-1 ymax=3 legenda="y = \dfrac{1}{t}" titolo="El valor de la función integral $F(x) = \int_1^x \dfrac{1}{t}\,dt$ en $x = 3$ es el área coloreada bajo la gráfica de $\dfrac{1}{t}$ entre $1$ y $3$ y vale $\ln 3$"}

:::

::::teorema{#teorema-fondamentale titolo="Teorema fundamental del cálculo integral"}
Sea $f$ continua en el intervalo $I$, sea $a \in I$ y sea $F(x) = \displaystyle\int_a^x f(t)\,dt$. Entonces $F$ es derivable en $I$ y
$$
F'(x) = f(x) \qquad \text{para todo } x \in I .
$$
En otras palabras, la función integral es una primitiva de $f$. Por tanto, toda función continua en un intervalo tiene una primitiva. El teorema permite estudiar una función integral sin calcular la integral. Por ejemplo, para $F(x) = \displaystyle\int_0^x e^{-t^2}\,dt$ se tiene $F'(x) = e^{-x^2} > 0$, por lo que es creciente en $\mathbb{R}$, aunque $e^{-t^2}$ no tiene una primitiva elemental. Si el límite superior es una función derivable $g(x)$, la regla de la cadena da $\dfrac{d}{dx} \displaystyle\int_a^{g(x)} f(t)\,dt = f\big( g(x) \big)\,g'(x)$.

:::dimostrazione
La idea es escribir el cociente incremental de $F$ como un valor medio integral. Sean $x \in I$ y $h \neq 0$ con $x + h \in I$. Por aditividad,
$$
F(x + h) - F(x) = \int_a^{x + h} f(t)\,dt - \int_a^{x} f(t)\,dt = \int_x^{x + h} f(t)\,dt .
$$
Por el teorema del valor medio para integrales, aplicado al intervalo de extremos $x$ y $x + h$, existe un punto $c_h$ comprendido entre $x$ y $x + h$ tal que $\displaystyle\int_x^{x + h} f(t)\,dt = h\,f(c_h)$. Para $h < 0$, la fórmula sigue siendo válida porque al intercambiar los extremos cambia el signo tanto de la integral como de la diferencia entre los extremos. Por tanto,
$$
\frac{F(x + h) - F(x)}{h} = f(c_h) .
$$
Cuando $h \to 0$, el punto $c_h$, que está entre $x$ y $x + h$, tiende a $x$ y, como $f$ es continua, se tiene $f(c_h) \to f(x)$. Por tanto, el cociente incremental tiene límite $f(x)$, es decir, $F'(x) = f(x)$.
:::
::::

::::teorema{#formula-fondamentale titolo="Fórmula fundamental del cálculo integral"}
Sea $f$ continua en $[a, b]$ y sea $G$ una primitiva cualquiera de $f$ en $[a, b]$. Entonces
$$
\int_a^b f(x)\,dx = G(b) - G(a) = \Big[ G(x) \Big]_a^b .
$$
La fórmula reduce el cálculo de una integral definida a la búsqueda de una primitiva sin recurrir a las sumas de Riemann. Por ejemplo,
$$
\int_1^3 (2x + 1)\,dx = \Big[ x^2 + x \Big]_1^3 = 12 - 2 = 10,
\qquad
\int_0^2 \left( 4 - x^2 \right) dx = \left[ 4x - \frac{x^3}{3} \right]_0^2 = 8 - \frac{8}{3} = \frac{16}{3} ,
$$
y el segundo valor es el área que aproximan las sumas de Riemann. La constante aditiva de la primitiva no influye porque se cancela en la diferencia $G(b) - G(a)$.

:::dimostrazione
Por el teorema fundamental, la función integral $F(x) = \displaystyle\int_a^x f(t)\,dt$ es una primitiva de $f$. Dos primitivas de la misma función en un intervalo difieren en una constante, por lo que $G(x) = F(x) + k$ para todo $x \in [a, b]$. Entonces
$$
G(b) - G(a) = \big( F(b) + k \big) - \big( F(a) + k \big) = F(b) - F(a) = \int_a^b f(t)\,dt - 0 ,
$$
porque $F(a) = 0$.
:::
::::

:::osservazione{#sostituzione-integrale-definito titolo="Sustitución en integrales definidas"}
Cuando se aplica la sustitución a una integral definida se cambian también los límites de integración. Si $x$ va de $a$ a $b$, la nueva variable va de $\varphi^{-1}(a)$ a $\varphi^{-1}(b)$ y no es necesario volver a la variable $x$. Con $t = x^2$ se tiene $dt = 2x\,dx$ y $t$ va de $0$ a $1$ cuando $x$ va de $0$ a $1$. Por tanto,
$$
\int_0^1 x\,e^{x^2}\,dx = \frac{1}{2} \int_0^1 e^{t}\,dt = \frac{e - 1}{2} .
$$
:::

## Áreas entre curvas

:::teorema{#area-tra-curve titolo="Área entre dos curvas"}
Sean $f$ y $g$ continuas en $[a, b]$ con $f(x) \geq g(x)$ para todo $x \in [a, b]$. El área de la región comprendida entre las dos gráficas y las rectas $x = a$ y $x = b$ es
$$
A = \int_a^b \big( f(x) - g(x) \big)\,dx .
$$
Si las dos funciones son positivas, el área se obtiene restando del área bajo $f$ el área bajo $g$. Si no lo son, se suma a ambas una misma constante suficientemente grande que desplaza la región hacia arriba sin modificar su área ni la diferencia $f - g$. Para una región delimitada únicamente por las dos gráficas, los extremos $a$ y $b$ son las abscisas de los puntos de intersección, es decir, las soluciones de $f(x) = g(x)$. Si las gráficas se cruzan dentro del intervalo, se divide el intervalo en los puntos de cruce y en cada parte se resta la función inferior de la superior.
:::

:::esempio{titolo="Región entre una parábola y una recta"}
Se calcula el área de la región delimitada por $y = 4 - x^2$ y por $y = x + 2$. Las intersecciones se obtienen resolviendo la ecuación
$$
4 - x^2 = x + 2
\iff
x^2 + x - 2 = 0
\iff
x = -2 \ \text{ o } \ x = 1 .
$$
En el punto intermedio $x = 0$, la parábola vale $4$ y la recta vale $2$, por lo que entre $-2$ y $1$ la parábola está por encima de la recta y
$$
\begin{aligned}
A
&= \int_{-2}^{1} \left( 2 - x - x^2 \right) dx
= \left[ 2x - \frac{x^2}{2} - \frac{x^3}{3} \right]_{-2}^{1} \\[6pt]
&= \left( 2 - \frac{1}{2} - \frac{1}{3} \right) - \left( -4 - 2 + \frac{8}{3} \right)
= \frac{7}{6} + \frac{10}{3}
= \frac{9}{2} .
\end{aligned}
$$

::grafico{f="4-x^2;x+2" area="4-x^2;x+2;-2;1" punti="-2,0,pieno;1,3,pieno" xmin=-4 xmax=3 ymin=-3 ymax=5 legenda="y = 4 - x^2;y = x + 2" titolo="La región entre la parábola $y = 4 - x^2$ y la recta $y = x + 2$, con las intersecciones $(-2, 0)$ y $(1, 3)$. Su área es $\dfrac{9}{2}$"}

:::

## Integrales impropias

:::definizione{#integrale-improprio titolo="Integral impropia en una semirrecta"}
La integral definida requiere un intervalo acotado. Para una semirrecta se pasa al límite. Sea $f$ continua en $[a, +\infty)$. Si existe el límite
$$
\int_a^{+\infty} f(x)\,dx = \lim_{t \to +\infty} \int_a^{t} f(x)\,dx ,
$$
la integral se llama **integral impropia**. Se dice que la integral **converge** si el límite es finito y **diverge** si el límite es $+\infty$ o $-\infty$. Para $f \geq 0$, una integral convergente mide el área finita de una región no acotada. Por ejemplo,
$$
\int_0^{+\infty} e^{-x}\,dx = \lim_{t \to +\infty} \Big[ -e^{-x} \Big]_0^{t} = \lim_{t \to +\infty} \left( 1 - e^{-t} \right) = 1 .
$$
:::

::::teorema{#impropri-potenze titolo="Integral impropia de las potencias"}
Sea $a$ un número real. Entonces
$$
\int_1^{+\infty} \frac{1}{x^{a}}\,dx =
\begin{cases}
\dfrac{1}{a - 1} & \text{si } a > 1 \\[8pt]
+\infty & \text{si } a \leq 1
\end{cases}
$$
por lo que la integral converge *si y solo si* $a > 1$. Por ejemplo, $\displaystyle\int_1^{+\infty} \dfrac{1}{x^2}\,dx = 1$, mientras que $\displaystyle\int_1^{+\infty} \dfrac{1}{x}\,dx$ diverge. Para $x$ grande, las dos gráficas se aproximan al eje $x$, pero $\dfrac{1}{x^2}$ tiende a cero lo bastante rápido para dar un área finita y $\dfrac{1}{x}$ no.

::grafico{f="1/x^2+0*sqrt(x);1/x+0*sqrt(x)" area="1/x^2;0;1;9" segmenti="1,0,1,1" xmin=-1 xmax=9 ymin=-1 ymax=2 legenda="y = \dfrac{1}{x^2};y = \dfrac{1}{x}" titolo="La región no acotada bajo $y = \dfrac{1}{x^2}$ para $x \geq 1$ tiene área $1$. Bajo $y = \dfrac{1}{x}$, el área es infinita"}

:::dimostrazione
Para $a \neq 1$, una primitiva de $x^{-a}$ es $\dfrac{x^{1 - a}}{1 - a}$, por lo que
$$
\int_1^{t} x^{-a}\,dx = \frac{t^{1 - a} - 1}{1 - a} .
$$
Si $a > 1$, el exponente $1 - a$ es negativo, de modo que $t^{1 - a} \to 0$ y la integral tiende a $\dfrac{-1}{1 - a} = \dfrac{1}{a - 1}$. Si $a < 1$, el exponente es positivo, de modo que $t^{1 - a} \to +\infty$ y la integral diverge. Si $a = 1$, se tiene $\displaystyle\int_1^{t} \dfrac{1}{x}\,dx = \ln t \to +\infty$.
:::
::::

:::teorema{#impropri-esponenziale titolo="Integral impropia de la exponencial"}
Sea $k > 0$. Entonces
$$
\int_0^{+\infty} e^{-kx}\,dx = \frac{1}{k} .
$$
En efecto, $\displaystyle\int_0^{t} e^{-kx}\,dx = \left[ -\frac{e^{-kx}}{k} \right]_0^{t} = \dfrac{1 - e^{-kt}}{k}$ y $e^{-kt} \to 0$ cuando $t \to +\infty$ porque $k > 0$. Por ejemplo, $\displaystyle\int_0^{+\infty} e^{-2x}\,dx = \dfrac{1}{2}$. Para $k \leq 0$, la integral diverge porque el integrando es mayor o igual que $1$ y, por tanto, $\displaystyle\int_0^{t} e^{-kx}\,dx \geq t$. Esta integral da el valor actual de un flujo de pagos que se prolonga indefinidamente, como se verá en las aplicaciones económicas. Las integrales como $\displaystyle\int_0^{+\infty} x\,e^{-x}\,dx$ se calculan por partes y el límite resultante se calcula mediante la comparación de infinitos.
:::

## Aplicaciones económicas

:::teorema{#costo-dal-marginale titolo="Coste total a partir del coste marginal"}
Sea $C(q)$ el coste total, con coste marginal $C'(q)$ continuo. Como $C$ es una primitiva de $C'$, la fórmula fundamental del cálculo da
$$
C(q) = C(0) + \int_0^{q} C'(x)\,dx,
\qquad
C(q_2) - C(q_1) = \int_{q_1}^{q_2} C'(q)\,dq ,
$$
donde $C(0)$ es el coste fijo. La segunda integral es el coste adicional de aumentar la producción de $q_1$ a $q_2$ y, en la gráfica del coste marginal, es el área bajo la curva entre $q_1$ y $q_2$. De la misma forma se obtiene el ingreso a partir del ingreso marginal, con $R(0) = 0$. Con coste marginal $C'(q) = 10 + 2q$ y coste fijo de $500$ euros se tiene $C(q) = 500 + 10q + q^2$, y pasar de $5$ a $15$ unidades cuesta
$$
\int_5^{15} (10 + 2q)\,dq = \Big[ 10q + q^2 \Big]_5^{15} = 375 - 75 = 300 \text{ euros} .
$$

::grafico{f="10+2*x+0*sqrt(x)" area="10+2*x;0;5;15" segmenti="5,0,5,20;15,0,15,40" xmin=-2 xmax=17 ymin=-5 ymax=45 nomi="q,C′" legenda="C'(q) = 10 + 2q" titolo="El área bajo la curva de coste marginal $C'(q) = 10 + 2q$ entre $q = 5$ y $q = 15$ es el coste adicional, $300$ euros"}

:::

:::definizione{#valore-medio titolo="Valor medio de una magnitud"}
El **valor medio** de una magnitud $f(t)$ que varía de forma continua en el intervalo de tiempo $[t_1, t_2]$ es su valor medio integral
$$
\bar{f} = \frac{1}{t_2 - t_1} \int_{t_1}^{t_2} f(t)\,dt .
$$
Es el valor constante que, si se mantuviese durante todo el intervalo, daría el mismo total y, por el teorema del valor medio, $f$ lo alcanza en al menos un instante. Si la producción por hora de una planta durante las primeras $4$ horas de un turno es de $q(t) = 40 + 12t - 3t^2$ unidades por hora, la producción media por hora es
$$
\bar{q} = \frac{1}{4} \int_0^4 \left( 40 + 12t - 3t^2 \right) dt = \frac{1}{4} \Big[ 40t + 6t^2 - t^3 \Big]_0^4 = \frac{192}{4} = 48 .
$$
Aplicada al coste marginal, la definición da $\dfrac{C(q_2) - C(q_1)}{q_2 - q_1}$, es decir, el coste medio de cada una de las unidades adicionales. En el ejemplo anterior vale $\dfrac{300}{10} = 30$ euros.
:::

:::definizione{#surplus titolo="Excedente del consumidor y del productor"}
Sean $p_d(q)$ la función de demanda inversa, decreciente, y $p_s(q)$ la función de oferta inversa, creciente, y sea $(q^*, p^*)$ el punto de equilibrio del mercado. El precio $p_d(q)$ es lo que los consumidores están dispuestos a pagar por la unidad número $q$, mientras que en el mercado pagan $p^*$ por ella. Al sumar estas diferencias para todas las unidades intercambiadas se obtiene el **excedente del consumidor**
$$
S_C = \int_0^{q^*} \big( p_d(q) - p^* \big)\,dq ,
$$
y, de la misma forma, el **excedente del productor**, es decir, la ganancia de los productores que habrían vendido a un precio inferior a $p^*$.
$$
S_P = \int_0^{q^*} \big( p^* - p_s(q) \big)\,dq .
$$
En la gráfica con la cantidad en el eje de abscisas, $S_C$ es el área entre la curva de demanda y la recta $p = p^*$, y $S_P$ es el área entre la recta $p = p^*$ y la curva de oferta.
:::

:::esempio{titolo="Excedentes con demanda cuadrática y oferta lineal"}
La demanda inversa es $p_d(q) = 84 - q^2$ y la oferta inversa es $p_s(q) = 4 + 2q$. En el equilibrio,
$$
84 - q^2 = 4 + 2q
\iff
q^2 + 2q - 80 = 0
\iff
q = 8 \ \text{ o } \ q = -10 ,
$$
y la solución con $q \geq 0$ es $q^* = 8$, con $p^* = 4 + 16 = 20$. Los excedentes son
$$
S_C = \int_0^8 \left( 64 - q^2 \right) dq = 512 - \frac{512}{3} = \frac{1024}{3} \approx 341{,}33,
\qquad
S_P = \int_0^8 (16 - 2q)\,dq = 128 - 64 = 64 ,
$$
en euros. El segundo valor se comprueba calculando el área del triángulo de base $8$ y altura $16$, que vale $64$.

::grafico{f="84-x^2+0*sqrt(x);4+2*x+0*sqrt(x)" area="84-x^2;20;0;8|20;4+2*x;0;8" punti="8,20,pieno" segmenti="0,20,10,20;8,0,8,20" xmin=-2 xmax=10 ymin=-10 ymax=90 nomi="q,p" legenda="p = 84 - q^2;p = 4 + 2q" titolo="El excedente del consumidor es el área entre la demanda y la recta $p = 20$ y vale $\dfrac{1024}{3}$. El excedente del productor es el área entre la recta $p = 20$ y la oferta y vale $64$"}

:::

:::definizione{#valore-attuale-flusso titolo="Valor actual de un flujo continuo"}
Una inversión genera un **flujo de caja continuo** de intensidad $f(t)$, en euros al año, para $0 \leq t \leq T$. Por tanto, en el breve intervalo $[t, t + \Delta t]$ se cobran aproximadamente $f(t)\,\Delta t$ euros. En capitalización continua con tipo de interés instantáneo $\delta > 0$, un euro disponible en el instante $t$ vale hoy $e^{-\delta t}$ euros. Al sumar los valores actuales de los pequeños cobros, que una vez descontados valen $f(t)\,e^{-\delta t}\,\Delta t$, se obtiene una suma de Riemann y, al pasar al límite, el **valor actual** del flujo
$$
V = \int_0^{T} f(t)\,e^{-\delta t}\,dt .
$$
Para un flujo constante de $1000$ euros al año durante $5$ años, con $\delta = 0{,}05$,
$$
V = 1000 \int_0^5 e^{-0{,}05\,t}\,dt = \frac{1000}{0{,}05} \left( 1 - e^{-0{,}25} \right) = 20\,000 \left( 1 - e^{-0{,}25} \right) \approx 4423{,}98 \text{ euros},
$$
menos que los $5000$ euros cobrados en total, porque los cobros futuros se descuentan. Si el flujo se prolonga indefinidamente, el valor actual es la integral impropia $\displaystyle\int_0^{+\infty} 1000\,e^{-0{,}05\,t}\,dt = \dfrac{1000}{0{,}05} = 20\,000$ euros. La capitalización continua se estudia en el tema de matemáticas financieras.
:::
