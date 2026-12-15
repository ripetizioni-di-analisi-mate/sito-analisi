---
titolo: "Logaritmos, ecuaciones e inecuaciones logarítmicas"
sommario: "Qué es el logaritmo de un número, qué propiedades tiene y cómo se cambia de base, cómo es la gráfica de la función logarítmica, cómo se resuelven las ecuaciones e inecuaciones logarítmicas y las ecuaciones exponenciales que requieren logaritmos y cómo se aplican los logaritmos al pH, a los decibelios y a la magnitud de los terremotos."
---

## Definición de logaritmo

:::definizione{#definizione-logaritmo titolo="Logaritmo"}
La ecuación $2^x = 8$ tiene por solución $x = 3$ porque $8$ es la tercera potencia de $2$. La ecuación $2^x = 3$ también tiene una única solución porque la función $y = 2^x$ es creciente y toma todos los valores positivos, como vimos en el tema de las funciones exponenciales. Sin embargo, esta solución no es un número entero y no se puede calcular mentalmente. El logaritmo es el nombre que recibe un exponente de este tipo.

Sean $a$ y $b$ dos números reales tales que $a > 0$, $a \neq 1$ y $b > 0$. El **logaritmo** en base $a$ de $b$ es el exponente al que hay que elevar $a$ para obtener $b$.
$$
\log_a b = x \iff a^x = b .
$$
El número $a$ se llama **base** y el número $b$ se llama **argumento** del logaritmo. Por ejemplo, $\log_2 8 = 3$ porque $2^3 = 8$, $\log_5 \dfrac{1}{25} = -2$ porque $5^{-2} = \dfrac{1}{25}$ y $\log_9 3 = \dfrac{1}{2}$ porque $9^{\frac{1}{2}} = \sqrt{9} = 3$. Por tanto, la solución de $2^x = 3$ se escribe $x = \log_2 3$ y vale aproximadamente $1{,}585$.

::grafico{f="2^x;3" punti="1.585,3,pieno" segmenti="1.585,0,1.585,3" xmin=-3 xmax=4 ymin=-1 ymax=9 legenda="y = 2^x;y = 3" titolo="La gráfica de $2^x$ corta a la recta $y = 3$ en el punto de abscisa $\log_2 3 \approx 1{,}585$"}

:::

:::osservazione{#esistenza-logaritmo titolo="Condiciones sobre la base y el argumento"}
Las tres condiciones de la definición garantizan que el exponente buscado exista y sea único.

- La base es positiva porque las potencias de base negativa no están definidas para todos los exponentes reales. Por ejemplo, $(-4)^{\frac{1}{2}}$ sería $\sqrt{-4}$, que no es un número real.
- La base es distinta de $1$ porque $1^x = 1$ para todo $x$. Por tanto, la ecuación $1^x = 5$ no tiene solución, mientras que $1^x = 1$ tiene infinitas soluciones.
- El argumento es positivo porque, si $a > 0$, la potencia $a^x$ es positiva para todo $x$. Por eso no existen $\log_2 0$ ni $\log_2 (-4)$, ya que ninguna potencia de $2$ vale $0$ ni $-4$.

En cambio, el valor del logaritmo puede ser positivo, nulo o negativo. Por ejemplo, $\log_{10} 0{,}1 = -1$ porque $10^{-1} = 0{,}1$.
:::

:::definizione{#logaritmo-naturale-decimale titolo="Logaritmo natural y logaritmo decimal"}
Hay dos bases que aparecen con más frecuencia que las demás. El **logaritmo natural** tiene como base el número $e \approx 2{,}718$, que presentamos en el tema de las funciones exponenciales, y se representa por $\ln$.
$$
\ln b = \log_e b .
$$
El **logaritmo decimal** tiene base $10$ y se escribe $\log_{10}$. En la calculadora, a estos dos logaritmos les corresponden las teclas «ln» y «log». Por ejemplo, $\ln e^3 = 3$, $\ln 1 = 0$, $\log_{10} 1000 = 3$ y $\log_{10} 0{,}01 = -2$.

El logaritmo decimal permite contar las cifras de un número. Un número entero $N$ tal que $100 \leq N < 1000$ tiene tres cifras y su logaritmo decimal cumple $2 \leq \log_{10} N < 3$. Por ejemplo, $\log_{10} 350 \approx 2{,}544$.
:::

::::teorema{#identita-logaritmiche titolo="Consecuencias de la definición"}
Sea $a > 0$ con $a \neq 1$. Se cumplen las siguientes igualdades.
$$
\log_a 1 = 0 ,
\qquad
\log_a a = 1 ,
\qquad
a^{\log_a b} = b \quad \text{para todo } b > 0 ,
\qquad
\log_a \left( a^x \right) = x \quad \text{para todo } x \in \mathbb{R} .
$$
Las dos últimas igualdades sirven para simplificar expresiones en las que aparecen una potencia y un logaritmo con la misma base. Por ejemplo, $3^{\log_3 7} = 7$, $e^{\ln 5} = 5$ y $\log_2 2^{10} = 10$. De ellas se deduce también que las funciones $a^x$ y $\log_a x$ son inversas entre sí, lo que determina la gráfica de la función logarítmica.

:::dimostrazione
Cada igualdad es la definición de logaritmo leída en uno de los dos sentidos. Como $a^0 = 1$, el exponente al que hay que elevar $a$ para obtener $1$ es $0$, de modo que $\log_a 1 = 0$. Como $a^1 = a$, se tiene $\log_a a = 1$.

Para la tercera igualdad, hacemos $x = \log_a b$. Por la definición de logaritmo se cumple $a^x = b$ y, al sustituir $x$, obtenemos $a^{\log_a b} = b$. Para la cuarta igualdad, el exponente al que hay que elevar $a$ para obtener $a^x$ es precisamente $x$, por lo que $\log_a \left( a^x \right) = x$.
:::
::::

:::esempio{titolo="Cálculo de un logaritmo mediante la definición"}
Para calcular $\log_8 32$ buscamos el exponente $x$ tal que $8^x = 32$. Escribimos las dos potencias con la misma base $2$.
$$
8^x = 32
\iff
\left( 2^3 \right)^x = 2^5
\iff
2^{3x} = 2^5
\iff
3x = 5 ,
$$
donde el último paso se justifica porque dos potencias con la misma base positiva y distinta de $1$ solo son iguales si tienen el mismo exponente. Por tanto, $\log_8 32 = \dfrac{5}{3}$.

Del mismo modo, $\log_{\frac{1}{3}} 27 = -3$ porque $\left( \dfrac{1}{3} \right)^{-3} = 3^3 = 27$ y $\log_{\sqrt{5}} 125 = 6$ porque $\left( \sqrt{5} \right)^6 = 5^3 = 125$.
:::

## Propiedades de los logaritmos

:::richiamo{titolo="Propiedades de las potencias"}
Si $a > 0$ y los números $s$, $t$ y $r$ son reales, se cumplen las siguientes igualdades.
$$
a^s \cdot a^t = a^{s + t} ,
\qquad
\frac{a^s}{a^t} = a^{s - t} ,
\qquad
\left( a^s \right)^r = a^{r s} .
$$
:::

::::teorema{#logaritmo-prodotto titolo="Logaritmo de un producto"}
Sea $a > 0$ con $a \neq 1$ y sean $u > 0$ y $v > 0$. Entonces
$$
\log_a (u v) = \log_a u + \log_a v .
$$
Por tanto, el logaritmo de un producto es la suma de los logaritmos de sus factores. Por ejemplo, $\log_2 (4 \cdot 8) = \log_2 32 = 5$ y, en efecto, $\log_2 4 + \log_2 8 = 2 + 3 = 5$. Esta propiedad también permite calcular una suma de logaritmos que por separado no se pueden calcular mentalmente, como $\log_6 4 + \log_6 9 = \log_6 36 = 2$.

:::dimostrazione
La idea es que los logaritmos son exponentes y, al multiplicar dos potencias de la misma base, los exponentes se suman. Hacemos $s = \log_a u$ y $t = \log_a v$. Por la definición de logaritmo, $u = a^s$ y $v = a^t$, de modo que
$$
u v = a^s \cdot a^t = a^{s + t}
$$
por la propiedad del producto de potencias. Por tanto, $s + t$ es el exponente al que hay que elevar $a$ para obtener $u v$, es decir, $\log_a (u v) = s + t = \log_a u + \log_a v$.
:::
::::

::::teorema{#logaritmo-quoziente titolo="Logaritmo de un cociente"}
Sea $a > 0$ con $a \neq 1$ y sean $u > 0$ y $v > 0$. Entonces
$$
\log_a \frac{u}{v} = \log_a u - \log_a v .
$$
Por ejemplo, $\log_3 54 - \log_3 2 = \log_3 27 = 3$. Para $u = 1$ se obtiene el caso particular $\log_a \dfrac{1}{v} = -\log_a v$ porque $\log_a 1 = 0$. Por ejemplo, $\log_2 \dfrac{1}{32} = -5$.

:::dimostrazione
Si $s = \log_a u$ y $t = \log_a v$, se tiene $u = a^s$ y $v = a^t$. Por la propiedad del cociente de potencias se cumple
$$
\frac{u}{v} = \frac{a^s}{a^t} = a^{s - t} ,
$$
por tanto, $\log_a \dfrac{u}{v} = s - t = \log_a u - \log_a v$.
:::
::::

::::teorema{#logaritmo-potenza titolo="Logaritmo de una potencia"}
Sea $a > 0$ con $a \neq 1$, sea $u > 0$ y sea $r$ un número real. Entonces
$$
\log_a \left( u^r \right) = r \log_a u .
$$
Así, el exponente del argumento pasa a ser un coeficiente que multiplica al logaritmo. Por ejemplo, $\log_2 8^5 = 5 \log_2 8 = 15$ y $\log_3 \sqrt{3} = \log_3 3^{\frac{1}{2}} = \dfrac{1}{2}$. Esta propiedad permite bajar una incógnita del exponente y por eso sirve para resolver ecuaciones exponenciales con bases distintas.

:::dimostrazione
Si $s = \log_a u$, se tiene $u = a^s$. Por la propiedad de la potencia de una potencia se cumple
$$
u^r = \left( a^s \right)^r = a^{r s} ,
$$
por tanto, $\log_a \left( u^r \right) = r s = r \log_a u$.
:::
::::

:::esempio{titolo="Desarrollo y reducción de expresiones logarítmicas"}
Para $p > 0$ y $q > 0$, las tres propiedades permiten desarrollar el siguiente logaritmo.
$$
\begin{aligned}
\log_3 \frac{27 p^2}{\sqrt{q}}
&= \log_3 27 + \log_3 p^2 - \log_3 q^{\frac{1}{2}} \\[6pt]
&= 3 + 2 \log_3 p - \frac{1}{2} \log_3 q .
\end{aligned}
$$
Leídas de derecha a izquierda, estas mismas propiedades permiten reducir varios logaritmos a uno solo.
$$
2 \ln 3 + \ln 5 - \ln 9 = \ln 9 + \ln 5 - \ln 9 = \ln \frac{9 \cdot 5}{9} = \ln 5 .
$$
:::

:::attenzione
Las propiedades se refieren a productos, cocientes y potencias en el argumento. Para el logaritmo de una suma no existe una fórmula análoga. Por ejemplo,
$$
\log_2 (2 + 6) = \log_2 8 = 3 ,
\qquad
\log_2 2 + \log_2 6 = \log_2 12 \approx 3{,}585 ,
$$
por lo que $\log_2 (2 + 6) \neq \log_2 2 + \log_2 6$. Del mismo modo, el cociente de dos logaritmos es, en general, distinto del logaritmo del cociente, ya que $\dfrac{\log_2 8}{\log_2 4} = \dfrac{3}{2}$, mientras que $\log_2 \dfrac{8}{4} = 1$.
:::

:::osservazione{#proprieta-e-dominio titolo="Las propiedades y las condiciones sobre los argumentos"}
Las propiedades se cumplen cuando *todos* los argumentos que aparecen son positivos. Cuando los argumentos contienen una incógnita, las dos expresiones de una misma propiedad pueden tener dominios distintos.

- La expresión $\ln \left( x^2 \right)$ está definida para todo $x \neq 0$, mientras que $2 \ln x$ solo está definida para $x > 0$. Para $x \neq 0$, la igualdad correcta es $\ln \left( x^2 \right) = 2 \ln |x|$ porque $x^2 = |x|^2$ y $|x| > 0$.
- La expresión $\ln \big( (x - 1)(x - 2) \big)$ está definida para $x < 1$ o $x > 2$, mientras que $\ln (x - 1) + \ln (x - 2)$ solo está definida para $x > 2$.

Si en una ecuación aplicamos una propiedad que amplía el dominio, pueden aparecer soluciones que no satisfacen la ecuación de partida. Por eso, en las ecuaciones logarítmicas se escriben primero las condiciones de existencia.
:::

## Cambio de base

::::teorema{#cambiamento-base titolo="Fórmula del cambio de base"}
Algunas calculadoras científicas solo permiten calcular directamente logaritmos en base $e$ y en base $10$. La siguiente fórmula permite calcular un logaritmo en una base cualquiera a partir de logaritmos en otra base.

Sean $a$ y $c$ números positivos y distintos de $1$ y sea $b > 0$. Entonces
$$
\log_a b = \frac{\log_c b}{\log_c a} .
$$
Por ejemplo,
$$
\log_2 3 = \frac{\ln 3}{\ln 2} \approx \frac{1{,}0986}{0{,}6931} \approx 1{,}585 ,
\qquad
\log_8 32 = \frac{\log_2 32}{\log_2 8} = \frac{5}{3} ,
$$
y el segundo resultado coincide con el que obtuvimos mediante la definición.

:::dimostrazione
La idea es tomar logaritmos en base $c$ en ambos miembros de la igualdad que define $\log_a b$. Hacemos $x = \log_a b$, de modo que $a^x = b$. Los dos miembros son números positivos iguales y, por tanto, tienen el mismo logaritmo en base $c$.
$$
\log_c \left( a^x \right) = \log_c b .
$$
Por la propiedad del logaritmo de una potencia, el primer miembro es $x \log_c a$, de modo que $x \log_c a = \log_c b$. Como $a \neq 1$, se tiene $\log_c a \neq 0$, ya que el único número cuyo logaritmo es cero es $1$. Podemos entonces dividir por $\log_c a$ y obtenemos $x = \dfrac{\log_c b}{\log_c a}$.
:::
::::

:::esempio{titolo="Consecuencias de la fórmula del cambio de base"}
- Si además $b \neq 1$, al tomar $c = b$ se obtiene $\log_a b = \dfrac{\log_b b}{\log_b a} = \dfrac{1}{\log_b a}$. Por ejemplo, $\log_4 2 = \dfrac{1}{\log_2 4} = \dfrac{1}{2}$.
- Si tomamos la base recíproca, se tiene $\log_{\frac{1}{a}} b = \dfrac{\log_a b}{\log_a \frac{1}{a}} = -\log_a b$ porque $\log_a \dfrac{1}{a} = -1$. Por ejemplo, $\log_{\frac{1}{2}} 8 = -3$.
- Si la base es un cuadrado, se tiene $\log_{a^2} b = \dfrac{\log_a b}{\log_a a^2} = \dfrac{1}{2} \log_a b$. Por ejemplo, $\log_9 x = \dfrac{1}{2} \log_3 x$ para $x > 0$.

Esta última igualdad permite resolver ecuaciones con logaritmos en distintas bases. La ecuación $\log_3 x + \log_9 x = 3$, con $x > 0$, se transforma en
$$
\log_3 x + \frac{1}{2} \log_3 x = 3
\iff
\frac{3}{2} \log_3 x = 3
\iff
\log_3 x = 2 ,
$$
por tanto, $x = 3^2 = 9$.
:::

## La función logarítmica

:::richiamo{titolo="Función exponencial"}
Sea $a > 0$ con $a \neq 1$. La función $y = a^x$ tiene dominio $\mathbb{R}$ y recorrido $(0, +\infty)$. Su gráfica pasa por el punto $(0, 1)$. La función es estrictamente creciente si $a > 1$ y estrictamente decreciente si $0 < a < 1$.
:::

:::definizione{#funzione-logaritmica titolo="Función logarítmica"}
Como $y = a^x$ es estrictamente monótona y toma todos los valores positivos, para cada $x > 0$ existe un único exponente $y$ tal que $a^y = x$. Ese exponente es $y = \log_a x$. La función
$$
y = \log_a x , \qquad x > 0 ,
$$
se llama **función logarítmica** de base $a$ y es la **función inversa** de $y = a^x$. El punto $(p, q)$ pertenece a la gráfica de la exponencial si y solo si el punto $(q, p)$ pertenece a la gráfica del logaritmo. Intercambiar las coordenadas equivale a aplicar una simetría respecto de la bisectriz $y = x$, por lo que las dos gráficas son simétricas respecto de esta recta.

Por ejemplo, el punto $(3, 8)$ pertenece a la gráfica de $2^x$, por lo que el punto $(8, 3)$ pertenece a la gráfica de $\log_2 x$. Al intercambiar las columnas de la tabla de $2^x$ se obtienen los siguientes valores.
$$
\log_2 \frac{1}{4} = -2 ,
\quad
\log_2 \frac{1}{2} = -1 ,
\quad
\log_2 1 = 0 ,
\quad
\log_2 2 = 1 ,
\quad
\log_2 4 = 2 ,
\quad
\log_2 8 = 3 .
$$

::grafico{f="2^x;log(x)/log(2);x" punti="1,2,pieno;2,1,pieno" segmenti="1,2,2,1" xmin=-4 xmax=6 ymin=-4 ymax=6 uguale=1 legenda="y = 2^x;y = \log_2 x;y = x" titolo="Las gráficas de $2^x$ y de $\log_2 x$ son simétricas respecto de la recta $y = x$. El punto $(1, 2)$ de la primera se corresponde con el punto $(2, 1)$ de la segunda"}

:::

::::teorema{#proprieta-funzione-logaritmica titolo="Propiedades de la función logarítmica"}
Sea $a > 0$ con $a \neq 1$. La función $y = \log_a x$ tiene las siguientes propiedades.

- El dominio es $(0, +\infty)$ y el recorrido es $\mathbb{R}$.
- La gráfica pasa por los puntos $(1, 0)$ y $(a, 1)$.
- Si $a > 1$, la función es **estrictamente creciente**. Es negativa para $0 < x < 1$ y positiva para $x > 1$.
- Si $0 < a < 1$, la función es **estrictamente decreciente**. Es positiva para $0 < x < 1$ y negativa para $x > 1$.
- El eje $y$ es una asíntota vertical. Cuando $x$ se aproxima a $0$ por la derecha, $\log_a x$ tiende a $-\infty$ si $a > 1$ y a $+\infty$ si $0 < a < 1$.

Como $\log_{\frac{1}{a}} x = -\log_a x$, las gráficas de $\log_a x$ y de $\log_{\frac{1}{a}} x$ son simétricas respecto del eje $x$. Por ejemplo, $\log_2 4 = 2$ y $\log_{\frac{1}{2}} 4 = -2$.

::grafico{f="log(x)/log(2);log(x)/log(0.5)" punti="1,0,pieno;2,1,pieno;2,-1,pieno" asintoti="x=0" xmin=-1 xmax=8 ymin=-4 ymax=4 legenda="y = \log_2 x;y = \log_{\frac{1}{2}} x" titolo="En base $2$, el logaritmo es creciente y en base $\dfrac{1}{2}$ es decreciente. Ambas gráficas pasan por $(1, 0)$ y tienen como asíntota el eje $y$"}

:::dimostrazione
El dominio y el recorrido del logaritmo son, respectivamente, el recorrido y el dominio de la exponencial, porque las dos funciones son inversas entre sí. Los dos puntos se deducen de $\log_a 1 = 0$ y $\log_a a = 1$.

Para estudiar la monotonía, la idea es comparar dos argumentos escribiéndolos como potencias de $a$. Supongamos que $a > 1$ y que $0 < x_1 < x_2$. Hacemos $y_1 = \log_a x_1$ y $y_2 = \log_a x_2$, de modo que $x_1 = a^{y_1}$ y $x_2 = a^{y_2}$. Si fuera $y_1 \geq y_2$, como $a^x$ es creciente, tendríamos $a^{y_1} \geq a^{y_2}$, es decir, $x_1 \geq x_2$, lo que contradice la hipótesis. Por tanto, $y_1 < y_2$ y la función es estrictamente creciente. Para $0 < a < 1$, el razonamiento es el mismo con la exponencial decreciente.

El signo se deduce de la monotonía. Para $a > 1$ y $x > 1$ se tiene $\log_a x > \log_a 1 = 0$ y para $0 < x < 1$ se tiene $\log_a x < 0$.
:::
::::

:::osservazione{titolo="El logaritmo crece lentamente"}
Para $a > 1$, el logaritmo es creciente, pero sus valores aumentan muy despacio. Por ejemplo, $\log_{10} x$ solo vale $6$ para $x = 1\,000\,000$. Por eso los logaritmos sirven para representar cantidades que varían en muchos órdenes de magnitud.

Un número natural positivo $N$ de $k$ cifras cumple $10^{k - 1} \leq N < 10^k$, de modo que $k - 1 \leq \log_{10} N < k$. Por ejemplo,
$$
\log_{10} 2^{100} = 100 \log_{10} 2 \approx 30{,}1 ,
$$
por lo que $2^{100}$ tiene $31$ cifras.
:::

## Gráficas a partir de otras gráficas

:::teorema{#trasformazioni-grafico titolo="Transformaciones de la gráfica del logaritmo"}
A partir de la gráfica de $y = \log_a x$ se obtienen las gráficas de otras funciones mediante las transformaciones geométricas que vimos al estudiar las funciones exponenciales.

- Para obtener $y = \log_a (x - h)$, aplicamos una traslación horizontal de $h$ unidades. El dominio pasa a ser $x > h$ y la asíntota pasa a ser $x = h$.
- Para obtener $y = \log_a x + k$, aplicamos una traslación vertical de $k$ unidades.
- Para obtener $y = -\log_a x$, aplicamos una simetría respecto del eje $x$.
- Para obtener $y = \log_a (-x)$, aplicamos una simetría respecto del eje $y$. El dominio pasa a ser $x < 0$.
- Para obtener $y = \left| \log_a x \right|$, reflejamos la parte de la gráfica que queda por debajo del eje $x$ de modo que quede por encima de él.
- Para $y = \log_a |x|$, el dominio es $x \neq 0$ y la gráfica es simétrica respecto del eje $y$.

Estas gráficas permiten determinar el signo de una función y el número de soluciones de una ecuación. Por ejemplo, $y = \log_2 (4x)$ se escribe $y = \log_2 4 + \log_2 x = 2 + \log_2 x$, por lo que su gráfica se obtiene trasladando la de $\log_2 x$ hacia arriba $2$ unidades.
:::

:::esempio{titolo="Traslación de la gráfica de un logaritmo"}
La gráfica de $y = \log_2 (x + 3) - 1$ se obtiene trasladando la de $\log_2 x$ una distancia de $3$ unidades hacia la izquierda y de $1$ unidad hacia abajo. El dominio es $x > -3$ y la asíntota es la recta $x = -3$. La gráfica corta al eje $x$ cuando
$$
\log_2 (x + 3) = 1
\iff
x + 3 = 2
\iff
x = -1 ,
$$
y corta al eje $y$ en el punto de ordenada $\log_2 3 - 1 \approx 0{,}585$.

::grafico{f="log(x+3)/log(2)-1;log(x)/log(2)" punti="-1,0,pieno;0,0.585,pieno" asintoti="x=-3" xmin=-4 xmax=6 ymin=-4 ymax=4 legenda="y = \log_2 (x + 3) - 1;y = \log_2 x" titolo="La gráfica de $\log_2 (x + 3) - 1$ se obtiene trasladando la de $\log_2 x$ una distancia de $3$ unidades hacia la izquierda y de $1$ unidad hacia abajo. La asíntota es $x = -3$"}

:::

:::esempio{titolo="Logaritmo del valor absoluto y valor absoluto del logaritmo"}
La función $y = \ln |x|$ está definida para $x \neq 0$. Para $x > 0$ coincide con $\ln x$. Además, $\ln |-x| = \ln |x|$, por lo que la gráfica es simétrica respecto del eje $y$ y pasa por $(1, 0)$ y $(-1, 0)$.

::grafico{f="log(x);log(-x)" punti="1,0,pieno;-1,0,pieno" asintoti="x=0" xmin=-5 xmax=5 ymin=-4 ymax=3 legenda="y = \ln x,\ x > 0;y = \ln (-x),\ x < 0" titolo="La gráfica de $\ln |x|$ está formada por la gráfica de $\ln x$ para $x > 0$ y por su simétrica respecto del eje $y$ para $x < 0$"}

La función $y = |\ln x|$ está definida para $x > 0$. Para $x \geq 1$ se cumple $\ln x \geq 0$, de modo que $|\ln x| = \ln x$. Para $0 < x < 1$ se cumple $\ln x < 0$, de modo que $|\ln x| = -\ln x$ y la gráfica se refleja por encima del eje $x$. El mínimo vale $0$ y se alcanza en $x = 1$.

::grafico{f="abs(log(x))" punti="1,0,pieno" asintoti="x=0" xmin=-1 xmax=6 ymin=-1 ymax=4 titolo="En la gráfica de $|\ln x|$, la parte de $\ln x$ correspondiente a $0 < x < 1$ se refleja por encima del eje $x$"}

:::

## Dominio de las funciones con logaritmos

:::teorema{#condizioni-esistenza titolo="Condiciones de existencia de una expresión logarítmica"}
Una expresión que contiene logaritmos está definida para los valores de $x$ que satisfacen *simultáneamente* las siguientes condiciones.

- El argumento de cada logaritmo es estrictamente positivo.
- Si la base contiene $x$, debe ser positiva y distinta de $1$.
- Todos los denominadores son distintos de $0$ y el radicando de cada raíz de índice par es mayor o igual que $0$.

Escribimos las condiciones en forma de sistema. El dominio es el conjunto de soluciones del sistema. Por ejemplo, para $f(x) = \ln \left( 4 - x^2 \right) + \log_3 x$ se exige que
$$
\begin{cases}
4 - x^2 > 0 \\[4pt]
x > 0
\end{cases}
\iff
\begin{cases}
-2 < x < 2 \\[4pt]
x > 0
\end{cases}
\iff
0 < x < 2 ,
$$
por lo que el dominio es $(0, 2)$.
:::

:::esempio{titolo="Una base que contiene la incógnita"}
En la función $f(x) = \log_x (6 - x)$, la variable aparece en la base. Las condiciones son
$$
\begin{cases}
x > 0 \\[4pt]
x \neq 1 \\[4pt]
6 - x > 0
\end{cases}
\iff
\begin{cases}
x > 0 \\[4pt]
x \neq 1 \\[4pt]
x < 6
\end{cases}
$$
por lo que el dominio es $(0, 1) \cup (1, 6)$. Por ejemplo, $f(2) = \log_2 4 = 2$.

En cambio, la función $g(x) = \sqrt{\ln x}$ exige que $x > 0$ y $\ln x \geq 0$. Como el logaritmo natural es creciente y $\ln 1 = 0$, la segunda condición equivale a $x \geq 1$, por lo que el dominio es $[1, +\infty)$.
:::

## Ecuaciones logarítmicas

:::teorema{#equazioni-elementari titolo="Ecuaciones logarítmicas elementales"}
Una **ecuación logarítmica** es una ecuación en la que la incógnita aparece en el argumento o en la base de un logaritmo. La más sencilla tiene la forma $\log_a f(x) = c$, con $a > 0$, $a \neq 1$ y $c$ un número real. Por la definición de logaritmo,
$$
\log_a f(x) = c
\iff
f(x) = a^c .
$$
En este caso, cualquier solución satisface la condición de existencia $f(x) > 0$ porque $a^c > 0$. Por ejemplo,
$$
\log_3 (2x + 1) = 2
\iff
2x + 1 = 9
\iff
x = 4 .
$$
:::

::::teorema{#equazioni-stessa-base titolo="Igualdad de dos logaritmos de la misma base"}
Sea $a > 0$ con $a \neq 1$. Para los valores de $x$ tales que $f(x) > 0$ y $g(x) > 0$ se cumple
$$
\log_a f(x) = \log_a g(x)
\iff
f(x) = g(x) .
$$
El teorema nos proporciona un método para resolver ecuaciones logarítmicas.

1. Escribimos las condiciones de existencia en forma de sistema y hallamos el dominio de la ecuación.
2. Mediante las propiedades de los logaritmos, escribimos la ecuación en la forma $\log_a A(x) = \log_a B(x)$.
3. Resolvemos la ecuación $A(x) = B(x)$.
4. Nos quedamos solo con las soluciones que pertenecen al dominio.

:::dimostrazione
La idea es que una función estrictamente monótona toma valores distintos en puntos distintos. Si $f(x) = g(x)$, los dos logaritmos tienen el mismo argumento y, por tanto, son iguales. Recíprocamente, si $f(x) \neq g(x)$, por ejemplo, $f(x) < g(x)$, como la función $\log_a$ es estrictamente monótona, se tiene $\log_a f(x) \neq \log_a g(x)$. Por tanto, los dos logaritmos solo son iguales si sus argumentos son iguales.
:::
::::

:::esempio{titolo="Una ecuación con la suma de dos logaritmos"}
Resolvamos $\log_2 (x + 2) + \log_2 (x - 1) = 2$. Las condiciones de existencia son
$$
\begin{cases}
x + 2 > 0 \\[4pt]
x - 1 > 0
\end{cases}
\iff
x > 1 .
$$
Para $x > 1$, los dos argumentos son positivos, por lo que aplicamos la propiedad del producto y escribimos $2 = \log_2 4$.
$$
\log_2 \big( (x + 2)(x - 1) \big) = \log_2 4
\iff
x^2 + x - 2 = 4
\iff
x^2 + x - 6 = 0 .
$$
Las soluciones de $x^2 + x - 6 = 0$ son $x = 2$ y $x = -3$. Solo $x = 2$ cumple $x > 1$, de modo que la única solución de la ecuación es $x = 2$. En efecto, $\log_2 4 + \log_2 1 = 2 + 0 = 2$.
:::

:::attenzione
Si prescindiéramos de las condiciones de existencia, aceptaríamos también $x = -3$, que no es solución porque para $x = -3$ aparecen $\log_2 (-1)$ y $\log_2 (-4)$, que no existen. La ecuación $(x + 2)(x - 1) = 4$ tiene más soluciones que la ecuación de partida porque la expresión $\log_2 \big( (x + 2)(x - 1) \big)$ también está definida para $x < -2$, donde los dos logaritmos por separado no existen.
:::

:::esempio{#equazioni-sostituzione titolo="Resolución de ecuaciones por sustitución"}
Cuando la incógnita solo aparece en un mismo logaritmo, sustituimos el logaritmo por una nueva incógnita. En la ecuación
$$
\left( \log_2 x \right)^2 - \log_2 x - 2 = 0 ,
\qquad
x > 0 ,
$$
hacemos $t = \log_2 x$ y obtenemos $t^2 - t - 2 = 0$, cuyas soluciones son $t = 2$ y $t = -1$. A continuación volvemos a la incógnita $x$.
$$
\log_2 x = 2 \iff x = 4 ,
\qquad
\log_2 x = -1 \iff x = \frac{1}{2} .
$$
Ambos valores son positivos, de modo que las soluciones son $x = 4$ y $x = \dfrac{1}{2}$.
:::

:::osservazione{#metodo-grafico titolo="Resolución gráfica de ecuaciones"}
La ecuación $\log_2 x = 3 - x$ contiene la incógnita tanto en el argumento de un logaritmo como fuera de él y no se puede resolver con los métodos anteriores. Sus soluciones son las abscisas de los puntos comunes a las gráficas de $y = \log_2 x$ y de $y = 3 - x$. La primera gráfica es creciente y la segunda es decreciente, de modo que se cortan a lo sumo en un punto. Para $x = 2$ se tiene $\log_2 2 = 1$ y $3 - 2 = 1$, por lo que $x = 2$ es la única solución.

::grafico{f="log(x)/log(2);3-x" punti="2,1,pieno" segmenti="2,0,2,1" xmin=-1 xmax=6 ymin=-3 ymax=4 legenda="y = \log_2 x;y = 3 - x" titolo="La gráfica creciente de $\log_2 x$ y la recta decreciente $y = 3 - x$ se cortan en un único punto, $(2, 1)$"}

Cuando no se encuentra la solución por tanteo, la gráfica permite determinar el número de soluciones y los intervalos en los que se encuentran. Después se obtienen sus valores aproximados con la calculadora.
:::

## Resolución de ecuaciones exponenciales mediante logaritmos

:::teorema{#esponenziali-con-logaritmi titolo="Resolución de ecuaciones exponenciales mediante logaritmos"}
Sea $a > 0$ con $a \neq 1$. Si $b > 0$, por la definición de logaritmo,
$$
a^{f(x)} = b
\iff
f(x) = \log_a b .
$$
Si $b \leq 0$, la ecuación no tiene solución porque $a^{f(x)} > 0$. Para un segundo miembro positivo, por ejemplo,
$$
3^{x - 1} = 5
\iff
x - 1 = \log_3 5
\iff
x = 1 + \log_3 5 \approx 2{,}465 .
$$
Cuando los dos miembros son potencias de bases positivas distintas, $a^{f(x)} = c^{g(x)}$, ambos son positivos y podemos tomar logaritmos naturales en los dos miembros. Por la propiedad del logaritmo de una potencia se obtiene
$$
f(x) \ln a = g(x) \ln c .
$$
:::

:::esempio{titolo="Dos bases distintas"}
Resolvamos $2^{x + 1} = 5^x$. Al tomar logaritmos naturales en ambos miembros, obtenemos
$$
\begin{aligned}
(x + 1) \ln 2 &= x \ln 5 \\[6pt]
x \ln 5 - x \ln 2 &= \ln 2 \\[6pt]
x \left( \ln 5 - \ln 2 \right) &= \ln 2 .
\end{aligned}
$$
Como $\ln 5 - \ln 2 = \ln \dfrac{5}{2} > 0$, podemos dividir por esa diferencia y obtenemos
$$
x = \frac{\ln 2}{\ln \frac{5}{2}} \approx 0{,}756 .
$$
:::

:::esempio{titolo="Sustitución de una exponencial"}
En la ecuación $e^{2x} - e^x - 6 = 0$ hacemos $t = e^x$, con $t > 0$, y observamos que $e^{2x} = \left( e^x \right)^2 = t^2$. Obtenemos
$$
t^2 - t - 6 = 0
\iff
(t - 3)(t + 2) = 0 ,
$$
cuyas soluciones son $t = 3$ y $t = -2$. El valor $t = -2$ no cumple la condición $t > 0$, ya que una exponencial es siempre positiva. Queda $e^x = 3$, de modo que la única solución de la ecuación es $x = \ln 3$.
:::

:::esempio{titolo="Tiempo de semidesintegración y tiempo de duplicación"}
En los modelos de decaimiento, la cantidad presente en el instante $t$ es $N(t) = N_0 e^{-k t}$, donde $N_0$ es la cantidad inicial y $k > 0$ es una constante del modelo. El **tiempo de semidesintegración** $T$ es el tiempo que debe transcurrir para que $N(T) = \dfrac{N_0}{2}$.
$$
e^{-k T} = \frac{1}{2}
\iff
-k T = \ln \frac{1}{2} = -\ln 2
\iff
T = \frac{\ln 2}{k} .
$$
Con $k = 0{,}05$ al año se obtiene $T = \dfrac{\ln 2}{0{,}05} \approx 13{,}9$ años. Del mismo modo, la cantidad se reduce al $10\%$ del valor inicial al cabo de $\dfrac{\ln 10}{0{,}05} \approx 46{,}1$ años.

Si invertimos un capital a un interés compuesto del $2\%$ anual, el capital al cabo de $t$ años es $C_0 \cdot 1{,}02^t$. El capital se duplica cuando $1{,}02^t = 2$, es decir, al cabo de $t = \dfrac{\ln 2}{\ln 1{,}02} \approx 35{,}0$ años.
:::

## Inecuaciones logarítmicas y exponenciales

::::teorema{#disequazioni-logaritmiche titolo="Inecuaciones logarítmicas"}
Sea $a > 0$ con $a \neq 1$ y supongamos que $f(x) > 0$ y $g(x) > 0$.

- Si $a > 1$, entonces $\log_a f(x) < \log_a g(x) \iff f(x) < g(x)$, por lo que **se conserva** el sentido de la desigualdad.
- Si $0 < a < 1$, entonces $\log_a f(x) < \log_a g(x) \iff f(x) > g(x)$, por lo que **se invierte** el sentido de la desigualdad.

Lo mismo ocurre con $\leq$, $>$ y $\geq$. Para resolver una inecuación logarítmica, escribimos un sistema que incluye las condiciones de existencia y la desigualdad entre los argumentos. Por ejemplo, como $3 = \log_2 8$,
$$
\log_2 (x - 1) \leq 3
\iff
\begin{cases}
x - 1 > 0 \\[4pt]
x - 1 \leq 8
\end{cases}
\iff
1 < x \leq 9 .
$$

::grafico{f="log(x-1)/log(2);3" punti="9,3,pieno;9,0,pieno;1,0,vuoto" segmenti="9,0,9,3" asintoti="x=1" xmin=-1 xmax=11 ymin=-3 ymax=5 legenda="y = \log_2 (x - 1);y = 3" titolo="La gráfica de $\log_2 (x - 1)$ queda por debajo de la recta $y = 3$ o la corta para $1 < x \leq 9$"}

:::dimostrazione
Sea $a > 1$. Si $f(x) < g(x)$, como $\log_a$ es estrictamente creciente, se tiene $\log_a f(x) < \log_a g(x)$. En cambio, si $f(x) \geq g(x)$, por la misma razón se tiene $\log_a f(x) \geq \log_a g(x)$. Por tanto, la desigualdad entre los logaritmos se cumple exactamente cuando se cumple la desigualdad entre los argumentos. Para $0 < a < 1$, el logaritmo es estrictamente decreciente y el mismo razonamiento da las desigualdades con el sentido invertido.
:::
::::

:::esempio{titolo="Una base menor que 1"}
Resolvamos $\log_{\frac{1}{3}} (x + 2) \geq -1$. Como $-1 = \log_{\frac{1}{3}} 3$ y la base es menor que $1$, se invierte el sentido de la desigualdad.
$$
\begin{cases}
x + 2 > 0 \\[4pt]
x + 2 \leq 3
\end{cases}
\iff
\begin{cases}
x > -2 \\[4pt]
x \leq 1
\end{cases}
\iff
-2 < x \leq 1 .
$$
:::

:::attenzione
La condición de existencia también forma parte del sistema en las inecuaciones. Si solo resolviéramos $x + 2 \leq 3$, obtendríamos $x \leq 1$, que incluye, por ejemplo, $x = -5$. Para este valor, el argumento $x + 2 = -3$ es negativo y $\log_{\frac{1}{3}} (-3)$ no existe.
:::

:::teorema{#disequazioni-esponenziali titolo="Resolución de inecuaciones exponenciales mediante logaritmos"}
Sea $a > 0$ con $a \neq 1$ y sea $b > 0$.

- Si $a > 1$, entonces $a^{f(x)} > b \iff f(x) > \log_a b$.
- Si $0 < a < 1$, entonces $a^{f(x)} > b \iff f(x) < \log_a b$.

La regla se deduce de la monotonía de la función logarítmica de base $a$, que aplicamos a los dos miembros positivos. Si $b \leq 0$, la inecuación $a^{f(x)} > b$ se cumple para todo $x$ del dominio de $f$ porque $a^{f(x)} > 0$ y la inecuación $a^{f(x)} < b$ no tiene solución. Por ejemplo,
$$
5^x > 2 \iff x > \log_5 2 \approx 0{,}431 ,
\qquad
\left( \frac{1}{2} \right)^x \geq 3 \iff x \leq \log_{\frac{1}{2}} 3 = -\log_2 3 .
$$
:::

:::esempio{titolo="Bases distintas en una inecuación"}
Resolvamos $3^x < 2^{x + 1}$. Los dos miembros son positivos y el logaritmo natural es creciente, de modo que la inecuación equivale a
$$
\begin{aligned}
x \ln 3 &< (x + 1) \ln 2 \\[6pt]
x \left( \ln 3 - \ln 2 \right) &< \ln 2 .
\end{aligned}
$$
El coeficiente $\ln 3 - \ln 2 = \ln \dfrac{3}{2}$ es positivo porque $\dfrac{3}{2} > 1$, de modo que al dividir se conserva el sentido de la desigualdad.
$$
x < \frac{\ln 2}{\ln \frac{3}{2}} \approx 1{,}710 .
$$
:::

:::esempio{titolo="Un producto de logaritmos"}
Resolvamos $\ln x \cdot \log_2 (3 - x) > 0$. Las condiciones de existencia $x > 0$ y $3 - x > 0$ dan el dominio $0 < x < 3$. Estudiamos el signo de cada factor en el dominio.

- $\ln x > 0 \iff x > 1$;
- $\log_2 (3 - x) > 0 \iff 3 - x > 1 \iff x < 2$.

| | $0 < x < 1$ | $1 < x < 2$ | $2 < x < 3$ |
| --- | --- | --- | --- |
| $\ln x$ | $-$ | $+$ | $+$ |
| $\log_2 (3 - x)$ | $+$ | $+$ | $-$ |
| producto | $-$ | $+$ | $-$ |

El producto es positivo cuando los dos factores tienen el mismo signo, de modo que la solución es $1 < x < 2$. En los puntos $x = 1$ y $x = 2$, el producto vale $0$ y por eso quedan excluidos.
:::

## Aplicaciones al pH, los decibelios y la escala de Richter

:::definizione{#ph titolo="pH de una disolución"}
En muchas disoluciones acuosas, la concentración de iones de hidrógeno, representada por $\left[ \mathrm{H}^+ \right]$ y medida en moles por litro, varía aproximadamente entre $1$ y $10^{-14}$. Para trabajar con números sencillos se utiliza el **pH**.
$$
\mathrm{pH} = -\log_{10} \left[ \mathrm{H}^+ \right] ,
\qquad
\text{y por tanto}
\qquad
\left[ \mathrm{H}^+ \right] = 10^{-\mathrm{pH}} .
$$
El agua pura a $25\,°\mathrm{C}$ tiene una concentración $\left[ \mathrm{H}^+ \right] = 10^{-7}$ mol/L, por lo que su pH es $7$. A esa temperatura, una disolución con un pH menor que $7$ se llama ácida y una con un pH mayor que $7$ se llama básica. Por ejemplo, con $\left[ \mathrm{H}^+ \right] = 2 \cdot 10^{-5}$ mol/L se tiene
$$
\mathrm{pH} = -\left( \log_{10} 2 + \log_{10} 10^{-5} \right) = 5 - \log_{10} 2 \approx 4{,}70 .
$$
Por la propiedad del producto, si la concentración se multiplica por $10$, el pH disminuye en $1$ unidad.
:::

:::definizione{#decibel titolo="Nivel de intensidad sonora"}
La intensidad $I$ de un sonido se mide en $\mathrm{W/m^2}$. El oído humano percibe intensidades que van desde $I_0 = 10^{-12}\ \mathrm{W/m^2}$, el umbral de audición, hasta aproximadamente $1\ \mathrm{W/m^2}$. El **nivel de intensidad sonora** se mide en decibelios (dB) y viene dado por
$$
L = 10 \log_{10} \frac{I}{I_0} .
$$
Por ejemplo, para $I = 10^{-6}\ \mathrm{W/m^2}$ se obtiene $L = 10 \log_{10} 10^{6} = 60$ dB. Por la propiedad del cociente, la diferencia entre los niveles de dos sonidos de intensidades $I_1$ e $I_2$ es
$$
L_2 - L_1 = 10 \log_{10} \frac{I_2}{I_1} .
$$
Si la intensidad se multiplica por $10$, el nivel aumenta en $10$ dB. Si la intensidad se duplica, el nivel aumenta en $10 \log_{10} 2 \approx 3$ dB.
:::

:::definizione{#scala-richter titolo="Magnitud de un terremoto"}
En la escala de Richter, la **magnitud** de un terremoto es
$$
M = \log_{10} \frac{A}{A_0} ,
$$
donde $A$ es la amplitud máxima registrada por el sismógrafo a una distancia de referencia del epicentro y $A_0$ es una amplitud de referencia fija. Para dos terremotos, la propiedad del cociente da
$$
M_2 - M_1 = \log_{10} \frac{A_2}{A_1} ,
$$
por lo que, cada vez que la magnitud aumenta en $1$ unidad, la amplitud se multiplica por $10$. La amplitud de un terremoto de magnitud $5$ es $10^2 = 100$ veces la de uno de magnitud $3$.

La energía $E$ liberada, expresada en julios, está ligada a la magnitud por la relación de Gutenberg y Richter $\log_{10} E = 4{,}8 + 1{,}5\, M$. Por tanto, cuando la magnitud aumenta en $1$ unidad, la energía se multiplica por $10^{1{,}5} \approx 31{,}6$.
:::

:::osservazione{titolo="¿Qué tienen en común las escalas logarítmicas?"}
En las tres escalas, el logaritmo transforma los cocientes entre magnitudes en diferencias entre los valores de la escala. Multiplicar la concentración, la intensidad o la amplitud por $10$ equivale a sumar una cantidad fija, que es $-1$ para el pH, $10$ dB para el nivel sonoro y $1$ para la magnitud de un terremoto. Por eso se utilizan escalas logarítmicas para magnitudes que van de valores muy pequeños a valores muy grandes.
:::
