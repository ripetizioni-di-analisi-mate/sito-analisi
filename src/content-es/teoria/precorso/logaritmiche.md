---
titolo: "Ecuaciones e inecuaciones logarítmicas"
sommario: "El logaritmo como exponente, sus propiedades y su función, y los métodos para resolver ecuaciones e inecuaciones logarítmicas a partir de las condiciones de existencia."
---

## El logaritmo

:::definizione{#definizione-logaritmo titolo="Logaritmo"}
Para $a > 0$, $a \neq 1$ y $b > 0$, el **logaritmo** en base $a$ de $b$ es el **exponente** al que hay que elevar $a$ para obtener $b$:
$$
\log_a b = c \iff a^{c} = b .
$$
El número $b$ se llama **argumento** del logaritmo. El logaritmo existe *solo* para argumentos **positivos**, porque $a^{c} > 0$ para todo $c$. De la definición se deducen las dos identidades
$$
\log_a (a^{x}) = x \quad (x \in \mathbb{R}), \qquad
a^{\log_a x} = x \quad (x > 0),
$$
que se usan para pasar de la forma exponencial a la forma logarítmica y viceversa; las ecuaciones de los tipos $\log_a A = k$ y $a^{A} = k$ se basan en estas identidades.

::grafico{f="2^x;x;log(x)/log(2)" uguale=1 xmin=-4 xmax=6 ymin=-4 ymax=6 punti="1,2,pieno;2,1,pieno" etichette="0.2,4.6,y = 2ˣ;4.2,1.4,y = log₂ x" titolo="Las gráficas de $y = 2^{x}$ y de $y = \log_2 x$, en rojo, son simétricas respecto de la recta $y = x$: al punto $(1, 2)$ de la primera le corresponde el punto $(2, 1)$ de la segunda"}
:::

:::esempio
$\log_2 8 = 3$ porque $2^{3} = 8$; $\log_3 \dfrac{1}{9} = -2$ porque $3^{-2} = \dfrac{1}{9}$; $\log_5 1 = 0$ porque $5^{0} = 1$.
:::

:::esempio{titolo="Argumentos con raíces y bases fraccionarias"}
Cuando la base y el argumento son potencias del mismo número, ambos se escriben como potencias de ese número y se comparan los exponentes.
$$
\begin{gathered}
\log_2 \sqrt{8} = \frac{3}{2} \quad \text{porque} \quad \sqrt{8} = 2^{\frac{3}{2}}, \\[6pt]
\log_9 27 = \frac{3}{2} \quad \text{porque} \quad 9^{\frac{3}{2}} = \left(3^{2}\right)^{\frac{3}{2}} = 3^{3} = 27, \\[6pt]
\log_{\frac{1}{2}} 8 = -3 \quad \text{porque} \quad \left(\frac{1}{2}\right)^{-3} = 2^{3} = 8 .
\end{gathered}
$$
En el segundo caso el exponente $c$ satisface $3^{2c} = 3^{3}$, por lo que $2c = 3$ y $c = \dfrac{3}{2}$.
:::

:::osservazione
Dos bases tienen un símbolo propio. El **logaritmo neperiano** es el logaritmo en base $e \approx 2{,}718$ y se denota por $\ln x$; el logaritmo en base $10$ se denota a menudo por $\operatorname{Log} x$ o por $\log x$. Sin embargo, en los cursos de Análisis Matemático la notación $\log x$ denota el logaritmo neperiano, por lo que el significado de $\log x$ sin base depende del texto. Por ejemplo $\ln e^{3} = 3$, $\ln 1 = 0$ y $\log_{10} 1000 = 3$.
:::

## Las propiedades de los logaritmos

::::teorema{#proprieta-logaritmi titolo="Propiedades de los logaritmos"}
Para $a > 0$, $a \neq 1$ y $x > 0$, $y > 0$:
$$
\begin{gathered}
\log_a (x y) = \log_a x + \log_a y, \qquad
\log_a \frac{x}{y} = \log_a x - \log_a y, \\[6pt]
\log_a (x^{p}) = p \log_a x \quad (p \in \mathbb{R}).
\end{gathered}
$$
Las tres fórmulas valen cuando los argumentos $x$ e $y$ son positivos, por lo que antes de aplicarlas a expresiones que contienen la incógnita se deben escribir las **condiciones de existencia**. En las ecuaciones y en las inecuaciones se usan para reunir varios logaritmos en un **único logaritmo**.

:::dimostrazione
La idea es escribir $x$ e $y$ como potencias de $a$ y usar las propiedades de las potencias. Sean $m = \log_a x$ y $n = \log_a y$; por la definición de logaritmo, $x = a^{m}$ e $y = a^{n}$.

- Por la propiedad del producto de potencias de la misma base, $x y = a^{m} \cdot a^{n} = a^{m + n}$. Por tanto, el exponente al que hay que elevar $a$ para obtener $xy$ es $m + n$, es decir, $\log_a (xy) = \log_a x + \log_a y$.
- Por la propiedad del cociente, $\dfrac{x}{y} = \dfrac{a^{m}}{a^{n}} = a^{m - n}$, por lo que $\log_a \dfrac{x}{y} = m - n = \log_a x - \log_a y$.
- Por la propiedad de la potencia de una potencia, $x^{p} = \left(a^{m}\right)^{p} = a^{p m}$, por lo que $\log_a (x^{p}) = p m = p \log_a x$.
:::
::::

:::esempio{titolo="Un ejemplo para cada propiedad"}
$$
\begin{gathered}
\log_6 2 + \log_6 3 = \log_6 6 = 1, \qquad
\log_2 40 - \log_2 5 = \log_2 8 = 3, \\[6pt]
\log_3 (9^{5}) = 5 \log_3 9 = 10 .
\end{gathered}
$$
En cada caso los argumentos son números positivos, por lo que las propiedades **se aplican**.
:::

:::attenzione
El logaritmo de una suma *no* es la suma de los logaritmos, y el cuadrado de un logaritmo *no* es el logaritmo del cuadrado. Con base $2$:
$$
\begin{gathered}
\log_2 (4 + 4) = \log_2 8 = 3, \qquad \log_2 4 + \log_2 4 = 2 + 2 = 4, \\[6pt]
(\log_2 8)^{2} = 3^{2} = 9, \qquad \log_2 (8^{2}) = 2 \log_2 8 = 6 .
\end{gathered}
$$
La notación $(\log_a x)^{2}$, que también se escribe $\log_a^{2} x$, denota el cuadrado del número $\log_a x$ y aparece en las ecuaciones que se resuelven por sustitución.
:::

:::attenzione
Con la incógnita en el argumento, la fórmula $\log_a (x^{p}) = p \log_a x$ requiere $x > 0$, mientras que $x^{2}$ es positivo también para $x < 0$. Por este motivo, con un exponente par, se escribe $\log_a (x^{2}) = 2 \log_a |x|$, válida para todo $x \neq 0$. La ecuación $\log_3 (x^{2}) = 2$ equivale a $x^{2} = 9$ y tiene las soluciones $x = 3$ y $x = -3$; la expresión $2 \log_3 x = 2$ requiere $x > 0$ y conduce solo a $x = 3$, por lo que la solución $x = -3$ no se encuentra.
:::

::::teorema{#cambio-di-base titolo="Cambio de base"}
Para $a, b > 0$ ambos distintos de $1$ y $x > 0$:
$$
\log_a x = \frac{\log_b x}{\log_b a} .
$$
Permite expresar *cualquier* logaritmo en una base elegida, por ejemplo en base $e$ o en base $10$, que están disponibles en la calculadora. Por ejemplo $\log_4 8 = \dfrac{\log_2 8}{\log_2 4} = \dfrac{3}{2}$.

:::dimostrazione
La idea es aplicar $\log_b$ a ambos miembros de la igualdad que define $\log_a x$. Sea $c = \log_a x$; por la definición de logaritmo, $a^{c} = x$. Los dos miembros son positivos e iguales, por lo que tienen el mismo logaritmo en base $b$:
$$
\log_b \left(a^{c}\right) = \log_b x .
$$
Por la propiedad del logaritmo de una potencia, el primer miembro es igual a $c \log_b a$, por lo que $c \log_b a = \log_b x$. Puesto que $a \neq 1$, se tiene $\log_b a \neq 0$, y al dividir entre $\log_b a$ se obtiene $c = \dfrac{\log_b x}{\log_b a}$.
:::
::::

:::esempio{titolo="Cálculo con la calculadora y bases inversas"}
El número $10$ no es una potencia entera de $2$, por lo que $\log_2 10$ se calcula pasando al logaritmo neperiano:
$$
\log_2 10 = \frac{\ln 10}{\ln 2} \approx \frac{2{,}3026}{0{,}6931} \approx 3{,}322 .
$$
Con $x = b$ la fórmula da $\log_a b = \dfrac{1}{\log_b a}$; por ejemplo $\log_4 2 = \dfrac{1}{\log_2 4} = \dfrac{1}{2}$. Para un logaritmo en base $a^{n}$, con $a$ como nueva base, se obtiene $\log_{a^{n}} x = \dfrac{1}{n} \log_a x$, que se usa para llevar logaritmos como $\log_4 x$ y $\log_2 x$ a la misma base: en efecto $\log_4 x = \dfrac{\log_2 x}{\log_2 4} = \dfrac{1}{2} \log_2 x$.
:::

## La función logarítmica

:::definizione{#funzione-logaritmica titolo="Función logarítmica"}
Para $a > 0$, $a \neq 1$, la función $\log_a x$ está definida para $x > 0$. Propiedades:

- la gráfica pasa por el punto $(1, 0)$, porque $\log_a 1 = 0$;
- la recta $x = 0$ es una asíntota vertical, es decir, la gráfica se acerca al eje $y$ sin tocarlo;
- la función es **inyectiva**: argumentos distintos dan logaritmos distintos;
- para $a > 1$ la función es estrictamente **creciente**, es decir, $x_1 < x_2$ implica $\log_a x_1 < \log_a x_2$; para $0 < a < 1$ es estrictamente **decreciente**, es decir, $x_1 < x_2$ implica $\log_a x_1 > \log_a x_2$.

La inyectividad justifica el paso de los logaritmos a los argumentos en las ecuaciones, y el hecho de que la función sea creciente o decreciente determina el sentido en las inecuaciones. Las mismas propiedades valen para la función exponencial, tratada en el capítulo de ecuaciones e inecuaciones exponenciales.
:::

:::esempio{titolo="Las dos gráficas fundamentales"}
Para $a = 2$ la función crece; para $a = \dfrac{1}{2}$ decrece.

::grafico{f="log(x)/log(2)" xmin=-1 xmax=8 ymin=-4 ymax=4 asintoti="x=0" titolo="$y = \log_2 x$: base mayor que $1$, función creciente"}

::grafico{f="log(x)/log(0.5)" xmin=-1 xmax=8 ymin=-4 ymax=4 asintoti="x=0" titolo="$y = \log_{\frac{1}{2}} x$: base comprendida entre $0$ y $1$, función decreciente"}
:::

## Condiciones de existencia

:::definizione{#condizioni-di-esistenza titolo="Condiciones de existencia"}
Antes de resolver una ecuación o una inecuación logarítmica, se exige que *todos* los argumentos de los logaritmos sean **positivos**. Las condiciones se deben satisfacer a la vez, por lo que forman un **sistema**; las soluciones halladas que no satisfacen el sistema se descartan. Para la expresión $\log_2 (x - 1) + \log_2 (x + 3)$:
$$
\begin{cases}
x - 1 > 0 \\
x + 3 > 0
\end{cases}
\iff
\begin{cases}
x > 1 \\
x > -3
\end{cases}
\iff x > 1 .
$$
:::

:::attenzione
Resolver sin las condiciones de existencia produce **soluciones extrañas**. La ecuación $\log_{10} x + \log_{10} (x - 3) = 1$ conduce a $x(x - 3) = 10$, es decir $x = 5$ o $x = -2$; para $x = -2$ los argumentos $x$ y $x - 3$ son negativos, por lo que los logaritmos de la ecuación dada no existen y $x = -2$ **se descarta**. La única solución es $x = 5$.

::grafico{f="log(x)/log(10)+log(x-3)/log(10);1;log(x*(x-3))/log(10)+0*sqrt(-x)" xmin=-4 xmax=8 ymin=-2 ymax=2 asintoti="x=3" punti="5,1,pieno;-2,1,vuoto" titolo="$y = \log_{10} x + \log_{10} (x - 3)$ corta a la recta $y = 1$ solo en $x = 5$; la curva roja, $y = \log_{10} \bigl(x(x - 3)\bigr)$ para $x < 0$, corta a la recta en $x = -2$"}
:::

## Ecuaciones logarítmicas

:::teorema{#equazioni-logaritmiche titolo="Igualdad de logaritmos de la misma base"}
Para $a > 0$, $a \neq 1$, la ecuación $\log_a A = \log_a B$ equivale al sistema
$$
\begin{cases}
A = B \\
A > 0
\end{cases}
$$
donde la condición $B > 0$ *no* aparece porque se deduce de $A = B$ y $A > 0$. La equivalencia entre $\log_a A = \log_a B$ y $A = B$, para argumentos positivos, vale porque la función logarítmica es **inyectiva**.
:::

:::esempio
$$
\log_3 (2x - 1) = \log_3 (x + 4) \iff
\begin{cases}
2x - 1 = x + 4 \\
2x - 1 > 0
\end{cases}
\iff
\begin{cases}
x = 5 \\
x > \dfrac{1}{2}
\end{cases}
\iff x = 5
$$
El valor $x = 5$ satisface la condición de existencia, por lo que **es la solución**.
:::

:::teorema{#logaritmo-uguale-k titolo="Logaritmo igual a un número"}
Para $a > 0$, $a \neq 1$ y $k \in \mathbb{R}$, por la definición de logaritmo
$$
\log_a A = k \iff A = a^{k} .
$$
La condición de existencia $A > 0$ se **satisface automáticamente**, porque $a^{k} > 0$. La ecuación en el argumento es una ecuación algebraica y se resuelve con los métodos habituales.
:::

:::esempio
$$
\log_2 (x - 3) = 4 \iff x - 3 = 2^{4} = 16 \iff x = 19
$$
La condición de existencia $x - 3 > 0$ se **satisface**, ya que $x - 3 = 16 > 0$.
:::

## Ecuaciones por sustitución

:::teorema{#sostituzione-logaritmica titolo="Método de sustitución"}
Si en la ecuación aparecen $(\log_a x)^{2}$ y $\log_a x$, la sustitución $t = \log_a x$ la transforma en una ecuación algebraica en $t$. A diferencia de la sustitución exponencial, $t$ puede tomar *cualquier* valor real, por lo que **ninguna solución** en $t$ se descarta por su signo; la condición de existencia $x > 0$ se mantiene. De cada valor de $t$ se obtiene $x = a^{t}$, por la definición de logaritmo.
:::

:::esempio
$$
(\log_2 x)^{2} - 3 \log_2 x + 2 = 0
$$
La condición de existencia es $x > 0$. Con $t = \log_2 x$ la ecuación se convierte en $t^{2} - 3t + 2 = 0$, con soluciones $t = 1$ y $t = 2$; por tanto $x = 2^{1} = 2$ o $x = 2^{2} = 4$, ambas positivas y por tanto **aceptables**.
:::

## Inecuaciones logarítmicas

:::teorema{#disequazioni-logaritmiche titolo="Inecuaciones con la misma base"}
Para $a > 0$, $a \neq 1$, la inecuación $\log_a A > \log_a B$ equivale a un sistema que contiene la condición de existencia:

- si $a > 1$ el sentido se **conserva**, porque la función logarítmica es estrictamente creciente:
$$
\begin{cases}
A > B \\
B > 0
\end{cases}
$$
- si $0 < a < 1$ el sentido se **invierte**, porque la función es estrictamente decreciente:
$$
\begin{cases}
A < B \\
A > 0
\end{cases}
$$

Cada sistema contiene la condición sobre el **argumento menor**, porque la positividad del otro argumento se deduce de la primera desigualdad. Las mismas reglas valen con los símbolos $\geq$, $<$, $\leq$.
:::

:::esempio{titolo="Base mayor que 1"}
$$
\log_2 (3x - 2) > \log_2 (x + 4) \iff
\begin{cases}
3x - 2 > x + 4 \\
x + 4 > 0
\end{cases}
\iff
\begin{cases}
x > 3 \\
x > -4
\end{cases}
\iff x > 3
$$
La base $2$ es mayor que $1$, por lo que el sentido se **conserva** al pasar a los argumentos.

::grafico{f="log(3*x-2)/log(2);log(x+4)/log(2)" xmin=-4.5 xmax=8.5 ymin=-3 ymax=5 area="log(3*x-2)/log(2);log(x+4)/log(2);3;8.5" punti="3,2.807,vuoto" titolo="La gráfica de $y = \log_2 (3x - 2)$ está por encima de la de $y = \log_2 (x + 4)$, en trazo discontinuo, para $x > 3$"}
:::

:::esempio{titolo="Base comprendida entre 0 y 1"}
$$
\log_{\frac{1}{3}} (x + 1) > \log_{\frac{1}{3}} (5 - x) \iff
\begin{cases}
x + 1 < 5 - x \\
x + 1 > 0
\end{cases}
\iff
\begin{cases}
x < 2 \\
x > -1
\end{cases}
\iff -1 < x < 2
$$
La base $\dfrac{1}{3}$ está comprendida entre $0$ y $1$, por lo que el sentido se **invierte** al pasar a los argumentos.

::grafico{f="log(x+1)/log(1/3);log(5-x)/log(1/3)" xmin=-2 xmax=6 ymin=-3 ymax=3 area="log(x+1)/log(1/3);log(5-x)/log(1/3);-0.99;2" punti="2,-1,vuoto" legenda="y = \log_{\frac{1}{3}} (x + 1);y = \log_{\frac{1}{3}} (5 - x)" titolo="Con base $\dfrac{1}{3}$ las gráficas son decrecientes: $y = \log_{\frac{1}{3}} (x + 1)$ está por encima de $y = \log_{\frac{1}{3}} (5 - x)$, en trazo discontinuo, para $-1 < x < 2$"}
:::

:::teorema{#disequazioni-logaritmo-numero titolo="Inecuación con un número en el segundo miembro"}
La inecuación $\log_a A > k$ se reduce a una **comparación entre logaritmos** escribiendo $k = \log_a (a^{k})$:

- si $a > 1$, equivale a $A > a^{k}$, y la condición de existencia $A > 0$ se deduce de $A > a^{k} > 0$;
- si $0 < a < 1$, equivale al sistema
$$
\begin{cases}
A < a^{k} \\
A > 0
\end{cases}
$$

Para la inecuación $\log_a A < k$ los dos casos se intercambian: si $0 < a < 1$ equivale a $A > a^{k}$, y la condición de existencia se deduce de $A > a^{k} > 0$; si $a > 1$ equivale al sistema
$$
\begin{cases}
A < a^{k} \\
A > 0
\end{cases}
$$

Por ejemplo, con base mayor que $1$: $\log_3 (x - 1) > 2$ equivale a $x - 1 > 3^{2} = 9$, es decir $x > 10$.

::grafico{f="log(x-1)/log(3);2" xmin=-0.5 xmax=14 ymin=-3 ymax=4 area="log(x-1)/log(3);2;10;14" asintoti="x=1" punti="10,2,vuoto" titolo="La gráfica de $y = \log_3 (x - 1)$ está por encima de la recta $y = 2$ para $x > 10$"}
:::
