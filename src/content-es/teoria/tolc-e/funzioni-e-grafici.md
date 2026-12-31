---
titolo: "Funciones y gráficas"
sommario: "Función, dominio, imagen y gráfica, lectura de gráficas, funciones elementales, simetrías y traslaciones, funciones compuestas e inversas, resolución gráfica, coste, ingresos y beneficio."
---

## Función, dominio e imagen

:::definizione{#funzione titolo="Función"}
El coste de un trayecto en taxi depende de la distancia recorrida y a cada distancia le corresponde un único coste. Una **función** es una regla que asigna a cada número $x$ de un conjunto dado *un único* número $y$. El número $x$ se llama **variable independiente** y el número $y$ se llama **variable dependiente**. La función se denota con una letra, normalmente $f$, y se escribe $y = f(x)$, que se lee «$y$ igual a $f$ de $x$».

Si la tarifa inicial es de $3$ euros y se cobran $2$ euros por kilómetro, un trayecto de $x$ kilómetros cuesta $f(x) = 2x + 3$ euros. Para calcular el **valor** de la función en un número se sustituye $x$ por ese número.
$$
f(4) = 2 \cdot 4 + 3 = 11.
$$
Un trayecto de $4$ kilómetros cuesta $11$ euros.
:::

:::definizione{#intervalli titolo="Intervalos"}
Un **intervalo** es el conjunto de números reales comprendidos entre dos extremos o el conjunto de números mayores o menores que un único extremo. Un corchete indica que el extremo se incluye y un paréntesis que se excluye.

| Escritura | Números $x$ del conjunto |
|---|---|
| $[2, 5]$ | $2 \leq x \leq 5$ |
| $(2, 5]$ | $2 < x \leq 5$ |
| $[0, +\infty)$ | $x \geq 0$ |
| $(-\infty, 1)$ | $x < 1$ |

Los símbolos $+\infty$ y $-\infty$ se leen «más infinito» y «menos infinito» e indican que el intervalo no tiene extremo por ese lado. El símbolo $\cup$ se lee «unión». El conjunto $(-\infty, 1) \cup (3, +\infty)$ está formado por los números menores que $1$ o mayores que $3$.
:::

:::definizione{#dominio-e-immagine titolo="Dominio e imagen"}
El **dominio** de una función es el conjunto de los números $x$ para los que está definido el valor $f(x)$. La **imagen** es el conjunto de todos los valores $y$ que toma la función al variar $x$ en su dominio.

Para $f(x) = x^2$ el dominio es $\mathbb{R}$, el conjunto de todos los números reales, porque cualquier número real se puede elevar al cuadrado. Todo cuadrado es no negativo y cada número $y \geq 0$ es el cuadrado de $\sqrt{y}$, por lo que la imagen es $[0, +\infty)$.

Si no se especifica el dominio, se toman todos los números reales para los que la fórmula está definida. En una aplicación concreta puede haber más restricciones. En la función $f(x) = 2x + 3$ que describe el coste del taxi, la distancia cumple $x \geq 0$, de modo que el dominio es $[0, +\infty)$ y la imagen es $[3, +\infty)$.
:::

:::definizione{#grafico titolo="Gráfica de una función"}
En el plano cartesiano un punto se identifica mediante dos coordenadas $(x; y)$. La primera, la **abscisa**, se lee en el eje horizontal $x$ y la segunda, la **ordenada**, en el eje vertical $y$. La **gráfica** de una función $f$ es el conjunto de puntos $(x; f(x))$ al variar $x$ en el dominio. Por tanto, un punto $(a; b)$ pertenece a la gráfica cuando $b = f(a)$.

En la función $f(x) = 2x + 3$, el punto $(4; 11)$ pertenece a la gráfica porque $f(4) = 11$. El punto $(1; 6)$ queda fuera de ella porque $f(1) = 5$.

El dominio se lee en el eje $x$ y reúne las abscisas de los puntos de la gráfica. La imagen se lee en el eje $y$ y reúne sus ordenadas. Como a cada $x$ del dominio le corresponde un único valor $f(x)$, una recta vertical corta la gráfica de una función a lo sumo en un punto. Una circunferencia no es la gráfica de una función porque contiene puntos distintos con la misma abscisa, como $(0; 1)$ y $(0; -1)$ en la circunferencia de centro en el origen y radio $1$.
:::

## Lectura de una gráfica

:::definizione{#zeri-e-segno titolo="Ceros, signo e intersecciones con los ejes"}
Un **cero** de una función $f$ es un número $x$ de su dominio tal que $f(x) = 0$. Los ceros son las abscisas de los puntos de corte de la gráfica con el eje $x$. La función es positiva para los valores de $x$ en los que la gráfica queda por encima del eje $x$ y negativa cuando queda por debajo.

La gráfica corta el eje $y$ en un único punto, $(0; f(0))$, siempre que $0$ pertenezca al dominio.

Para $f(x) = 2x - 6$, la ecuación $2x - 6 = 0$ da el cero $x = 3$. La gráfica corta el eje $x$ en $(3; 0)$ y el eje $y$ en $(0; -6)$, ya que $f(0) = -6$. La función es positiva para $x > 3$ y negativa para $x < 3$.
:::

:::definizione{#crescenza titolo="Funciones crecientes y decrecientes"}
Una función es **creciente** en un intervalo si todo par de números $x_1 < x_2$ del intervalo cumple $f(x_1) < f(x_2)$. La gráfica sube de izquierda a derecha. La función es **decreciente** si se cumple $f(x_1) > f(x_2)$ y la gráfica baja de izquierda a derecha.

La función $f(x) = x^2$ es decreciente en $(-\infty, 0]$ y creciente en $[0, +\infty)$. De $-3 < -1$ se deduce $9 > 1$, y de $1 < 3$ se deduce $1 < 9$.
:::

:::definizione{#massimi-e-minimi titolo="Máximos y mínimos"}
El **máximo** de una función es el mayor valor que toma y el **mínimo** es el menor. El número $x$ donde se alcanza el máximo se llama **punto de máximo**. En la gráfica, el máximo es la ordenada del punto más alto y el punto de máximo es su abscisa. Un **máximo relativo** es un valor mayor que todos los que toma la función en los puntos cercanos. La gráfica sube antes de ese punto y baja después. Las mismas definiciones se aplican al mínimo y al punto más bajo de la gráfica.

La función $f(x) = x^2$ tiene mínimo $0$ en el punto $x = 0$. No tiene máximo porque toma valores arbitrariamente grandes. El máximo es un valor de $y$ y el punto de máximo es un valor de $x$.
:::

:::esempio{titolo="Lectura completa de una gráfica"}
La gráfica de $f$ es la línea poligonal que une, en este orden, los puntos $(-4; -1)$, $(-2; 1)$, $(1; -2)$ y $(4; 4)$.

::grafico{linee="-4,-1 -2,1 1,-2 4,4" punti="-4,-1;-2,1;1,-2;4,4;-3,0;-1,0;2,0" segmenti="-2,0,-2,1;0,-2,1,-2;4,0,4,4;0,4,4,4" xmin=-5 xmax=5 ymin=-3 ymax=5 titolo="La función $f$ tiene tres ceros, $-3$, $-1$ y $2$. Su mínimo es $-2$ y su máximo es $4$"}

- Las abscisas de los puntos de la gráfica van de $-4$ a $4$, así que el dominio es $[-4, 4]$. Las ordenadas van de $-2$ a $4$, así que la imagen es $[-2, 4]$.
- La gráfica corta el eje $x$ en los puntos de abscisas $-3$, $-1$ y $2$. Estas abscisas son los ceros.
- La gráfica queda por encima del eje $x$ para $-3 < x < -1$ y $2 < x \leq 4$, donde la función es positiva. La función es negativa para $-4 \leq x < -3$ y $-1 < x < 2$.
- La función es creciente en $[-4, -2]$ y $[1, 4]$ y es decreciente en $[-2, 1]$.
- El máximo es $4$ y se alcanza en $x = 4$. El mínimo es $-2$ y se alcanza en $x = 1$. En $x = -2$ hay un máximo relativo de valor $1$, inferior al máximo absoluto $4$.
:::

## Funciones elementales y sus gráficas

:::definizione{#funzione-lineare titolo="Función lineal"}
Una **función lineal** tiene la forma $f(x) = mx + q$, con $m$ y $q$ dados. Su gráfica es una recta. El número $q$ es el valor $f(0)$, la ordenada del punto en el que la recta corta al eje $y$. El número $m$ es la **pendiente** e indica cuánto varía $y$ cuando $x$ aumenta en $1$. La función es creciente si $m > 0$, decreciente si $m < 0$ y constante si $m = 0$.

Dados dos puntos de la gráfica, $(x_1; y_1)$ y $(x_2; y_2)$, la pendiente es el cociente entre la variación de las ordenadas y la de las abscisas.
$$
m = \frac{y_2 - y_1}{x_2 - x_1}.
$$
Si una función lineal cumple $f(2) = 3$ y $f(6) = 5$, entonces $m = \dfrac{5 - 3}{6 - 2} = \dfrac{1}{2}$. De la condición $f(2) = 3$ se obtiene $\dfrac{1}{2} \cdot 2 + q = 3$, así que $q = 2$ y $f(x) = \dfrac{1}{2}x + 2$. Para la ecuación de la recta en el plano, véase el capítulo de la geometría analítica.
:::

:::definizione{#funzione-quadratica titolo="Función cuadrática"}
Una **función cuadrática** tiene la forma $f(x) = ax^2 + bx + c$, con $a \neq 0$. Su gráfica es una parábola de eje vertical. Si $a > 0$, la parábola se abre hacia arriba y su punto más bajo es el **vértice**. Si $a < 0$, se abre hacia abajo y el vértice es el punto más alto. La abscisa del vértice es
$$
x_V = -\frac{b}{2a}
$$
y su ordenada es $f(x_V)$. Los ceros son las soluciones de la ecuación $ax^2 + bx + c = 0$. La parábola es simétrica respecto de la recta vertical que pasa por su vértice. Si hay dos ceros, $x_V$ es su media aritmética.

Para $f(x) = x^2 - 4x + 3$ obtenemos $x_V = \dfrac{4}{2} = 2$ y $f(2) = 4 - 8 + 3 = -1$, así que el vértice es $(2; -1)$. Como $a = 1 > 0$, el mínimo de la función es $-1$ y su imagen es $[-1, +\infty)$. Los ceros son $1$ y $3$ y su media es $2$.

::grafico{f="x^2-4*x+3" punti="2,-1;1,0;3,0;0,3" etichette="2.15,-1.6,V" xmin=-1.5 xmax=5.5 ymin=-2 ymax=6 titolo="La parábola $y = x^2 - 4x + 3$ tiene vértice $V(2; -1)$ y ceros $1$ y $3$. Corta el eje $y$ en $(0; 3)$"}
:::

:::definizione{#funzione-valore-assoluto titolo="Función de valor absoluto"}
La función de **valor absoluto** asigna a cada número su distancia al cero.
$$
|x| = \begin{cases} x & \text{si } x \geq 0\\ -x & \text{si } x < 0 \end{cases}
$$
La gráfica consta de dos semirrectas que parten del origen, la parte de la recta $y = x$ con $x \geq 0$ y la de la recta $y = -x$ con $x < 0$. El dominio es $\mathbb{R}$, la imagen es $[0, +\infty)$ y el mínimo es $0$, que se alcanza en $x = 0$. La función $f(x) = |x - 3|$ alcanza su mínimo $0$ en $x = 3$, donde se anula la expresión $x - 3$.
:::

:::definizione{#funzioni-potenza-e-radice titolo="Funciones potencia y raíz"}
Una **función potencia** tiene la forma $f(x) = x^n$, con $n$ natural mayor o igual que $2$. Su dominio es $\mathbb{R}$ y la forma de la gráfica depende de la paridad del exponente.

- Si $n$ es par, los valores son mayores o iguales que cero y la imagen es $[0, +\infty)$. La función es decreciente para $x \leq 0$ y creciente para $x \geq 0$, como ocurre con $y = x^2$.
- Si $n$ es impar, la función es creciente en todo $\mathbb{R}$, es negativa para $x < 0$ y tiene imagen $\mathbb{R}$, como ocurre con $y = x^3$.

La función **raíz cuadrada** $f(x) = \sqrt{x}$ tiene dominio $[0, +\infty)$ e imagen $[0, +\infty)$ y es creciente. Su gráfica pasa por los puntos $(0; 0)$, $(1; 1)$, $(4; 2)$ y $(9; 3)$. Cuando $x$ pasa de $4$ a $9$, el valor de la función aumenta una sola unidad.

::grafico{f="x^2;x^3" punti="1,1;-1,1;-1,-1" xmin=-2.5 xmax=2.5 ymin=-4 ymax=5 titolo="Las gráficas de $y = x^2$ y $y = x^3$ pasan por el origen y por el punto $(1; 1)$. En $x = -1$, las funciones toman los valores $1$ y $-1$, respectivamente"}
:::

:::definizione{#proporzionalita-inversa titolo="Proporcionalidad inversa"}
Dos magnitudes positivas son inversamente proporcionales si su producto es una constante $k$. La función correspondiente es
$$
f(x) = \frac{k}{x}, \qquad k \neq 0.
$$
El dominio comprende todos los números reales distintos de cero, es decir, $(-\infty, 0) \cup (0, +\infty)$. La gráfica es una hipérbola de dos ramas. No corta los ejes porque $x$ es distinto de cero y una fracción cuyo numerador cumple $k \neq 0$ tampoco se anula. Una **asíntota** es una recta a la que una rama de la gráfica se aproxima cada vez más. En este caso, las asíntotas son los dos ejes. Si $k > 0$, la función es decreciente en cada uno de los dos intervalos del dominio.

Con $600$ euros, el número de unidades que se pueden comprar a un precio de $x$ euros por unidad es $f(x) = \dfrac{600}{x}$. Si el precio es de $20$ euros se compran $30$ unidades y si es de $40$ euros se compran $15$. Al duplicar el precio se reduce la cantidad a la mitad.

::grafico{f="4/x" punti="1,4;2,2;4,1;-1,-4;-2,-2;-4,-1" xmin=-5 xmax=5 ymin=-5 ymax=5 titolo="En cada punto de la hipérbola $y = \dfrac{4}{x}$, el producto de las coordenadas es $4$"}
:::

:::definizione{#esponenziale-e-logaritmo titolo="Función exponencial y función logarítmica"}
Sea $a$ un número positivo distinto de $1$. La **función exponencial** de base $a$ es $f(x) = a^x$. El **logaritmo** en base $a$ de un número positivo $x$, que se escribe $\log_a x$, es el exponente al que hay que elevar $a$ para obtener $x$. Por ejemplo, $\log_2 8 = 3$ porque $2^3 = 8$. La **función logarítmica** es $g(x) = \log_a x$.

| | $y = a^x$ | $y = \log_a x$ |
|---|---|---|
| Dominio | $\mathbb{R}$ | $(0, +\infty)$ |
| Imagen | $(0, +\infty)$ | $\mathbb{R}$ |
| Punto de la gráfica | $(0; 1)$, porque $a^0 = 1$ | $(1; 0)$, porque $\log_a 1 = 0$ |
| Si $a > 1$ | creciente | creciente |
| Si $0 < a < 1$ | decreciente | decreciente |

La función exponencial siempre es positiva y no tiene ceros. El único cero de la función logarítmica es $x = 1$. El capítulo sobre exponenciales y logaritmos trata sus propiedades, ecuaciones e inecuaciones.

::grafico{f="2^x;x;log(x)/log(2)" legenda="y = 2^x;y = x;y = \log_2 x" punti="0,1;1,0;1,2;2,1" uguale=1 xmin=-4 xmax=6 ymin=-2.5 ymax=4.5 titolo="Las gráficas de $y = 2^x$ y $y = \log_2 x$ son simétricas respecto de la recta $y = x$"}
:::

## Dominio de una función

:::teorema{#condizioni-di-esistenza titolo="Condiciones de existencia"}
Hay tres operaciones que no están definidas para todos los números reales. Cada una impone una condición de existencia sobre la expresión $A(x)$ a la que se aplica.

| Operación | Condición | Motivo |
|---|---|---|
| una fracción con el denominador $A(x)$ | $A(x) \neq 0$ | la división por cero no se define |
| una raíz de índice par $\sqrt{A(x)}$ | $A(x) \geq 0$ | ningún número real tiene cuadrado negativo |
| un logaritmo $\log_a A(x)$ | $A(x) > 0$ | una potencia con base positiva siempre es positiva |

Las sumas, los productos, las potencias de exponente natural, las raíces de índice impar y las exponenciales están definidos para cualquier número real. El dominio reúne los números que cumplen todas las condiciones de existencia.

- Para $f(x) = \dfrac{x + 1}{x^2 - 9}$ la condición es $x^2 - 9 \neq 0$, es decir $x \neq -3$ y $x \neq 3$. El dominio es $(-\infty, -3) \cup (-3, 3) \cup (3, +\infty)$. El numerador no impone condiciones, y el número $-1$ pertenece al dominio, con $f(-1) = 0$.
- Para $g(x) = \sqrt{6 - 2x}$ la condición es $6 - 2x \geq 0$, es decir $x \leq 3$. El dominio es $(-\infty, 3]$.
- Para $h(x) = \log_2 (x - 5)$ la condición es $x - 5 > 0$. El dominio es $(5, +\infty)$.
:::

:::esempio{titolo="Varias condiciones en una misma fórmula"}
Cuando varias operaciones imponen restricciones, todas deben cumplirse a la vez. Se escriben como un sistema. Para $f(x) = \dfrac{\sqrt{x + 2}}{x - 1}$, el radicando debe ser mayor o igual que cero y el denominador debe ser distinto de cero.
$$
\begin{cases} x + 2 \geq 0\\ x - 1 \neq 0 \end{cases} \quad\Longrightarrow\quad \begin{cases} x \geq -2\\ x \neq 1 \end{cases}
$$
La flecha $\Longrightarrow$ se lee «implica». El dominio es $[-2, 1) \cup (1, +\infty)$.

Si una raíz cuadrada aparece como denominador, el radicando debe ser no negativo y distinto de cero, es decir, estrictamente positivo. Para $g(x) = \dfrac{1}{\sqrt{4 - x}}$ la condición es $4 - x > 0$ y el dominio es $(-\infty, 4)$.
:::

:::attenzione
Las condiciones de existencia se obtienen de la fórmula original antes de simplificar. Para $x \neq 2$, la función $f(x) = \dfrac{x^2 - 4}{x - 2}$ coincide con $x + 2$ porque $x^2 - 4 = (x - 2)(x + 2)$. Sin embargo, $2$ sigue excluido del dominio porque anula el denominador original.
:::

## Simetrías y transformaciones de gráficas

:::definizione{#funzioni-pari-e-dispari titolo="Funciones pares e impares"}
Sea $f$ una función tal que, por cada número $x$ de su dominio, también pertenece al dominio su opuesto $-x$.

- Una función es **par** si $f(-x) = f(x)$ para todo $x$ del dominio. Su gráfica es simétrica respecto del eje $y$.
- Una función es **impar** si $f(-x) = -f(x)$ para todo $x$ del dominio. Su gráfica es simétrica respecto del origen.

Para reconocer la simetría se calcula $f(-x)$ y se compara el resultado con $f(x)$ y $-f(x)$.

- Para $f(x) = x^4 - 3x^2$ se obtiene $f(-x) = (-x)^4 - 3(-x)^2 = x^4 - 3x^2$, por lo que $f$ es par.
- Para $g(x) = x^3 - 5x$ se obtiene $g(-x) = -x^3 + 5x = -g(x)$, por lo que $g$ es impar.
- Para $h(x) = x^2 + x$ se obtienen $h(1) = 2$ y $h(-1) = 0$. El valor $h(-1)$ es distinto tanto de $h(1)$ como de $-h(1)$, por lo que $h$ no es par ni impar.

Un polinomio que solo tiene exponentes pares, incluido el posible término independiente, es una función par. Un polinomio que solo tiene exponentes impares es una función impar.
:::

:::teorema{#traslazioni titolo="Traslaciones de una gráfica"}
Sea $k$ un número positivo. La gráfica de cada función de la tabla se obtiene trasladando la gráfica de $y = f(x)$ sin cambiar su forma.

| Función | Desplazamiento de la gráfica de $f$ |
|---|---|
| $y = f(x) + k$ | $k$ unidades hacia arriba |
| $y = f(x) - k$ | $k$ unidades hacia abajo |
| $y = f(x - k)$ | $k$ unidades a la derecha |
| $y = f(x + k)$ | $k$ unidades a la izquierda |

En las dos primeras filas se suma o resta $k$ a la ordenada de cada punto. En la tercera, $f(x - k)$ toma en $x$ el valor que $f$ toma en $x - k$. Por eso cada punto de la gráfica de $f$ se desplaza $k$ unidades a la derecha.

La gráfica de $y = |x - 2| + 1$ se obtiene desplazando la de $y = |x|$ en $2$ unidades a la derecha y $1$ unidad hacia arriba. El punto $(0; 0)$, donde $|x|$ alcanza su mínimo, se traslada a $(2; 1)$. Por tanto, el mínimo de $|x - 2| + 1$ es $1$ y se alcanza en $x = 2$.

::grafico{f="abs(x-2)+1;abs(x)" legenda="y = |x - 2| + 1;y = |x|" punti="0,0;2,1" vettori="0,0,2,1" xmin=-4 xmax=6 ymin=-1 ymax=6 titolo="La gráfica original $y = |x|$, en trazo discontinuo, y la gráfica obtenida por traslación, $y = |x - 2| + 1$"}
:::

:::teorema{#simmetrie-del-grafico titolo="Simetrías respecto de los ejes y valor absoluto"}
- La gráfica de $y = -f(x)$ es simétrica a la de $f$ respecto al eje $x$ porque cada ordenada cambia de signo. La gráfica de $y = -x^2$ es una parábola que se abre hacia abajo.
- La gráfica de $y = f(-x)$ es simétrica a la de $f$ respecto al eje $y$. La gráfica de $y = 2^{-x}$, que coincide con $y = \left(\dfrac{1}{2}\right)^x$, es la reflexión de la gráfica de $y = 2^x$ respecto a ese eje.
- La gráfica de $y = |f(x)|$ coincide con la de $f$ donde $f(x) \geq 0$. Las partes situadas por debajo del eje $x$ se reflejan respecto al eje $x$. La función $x^2 - 4$ vale $-4$ en $x = 0$, de modo que $|x^2 - 4|$ vale $4$ en $x = 0$.
:::

## Función compuesta y función inversa

:::definizione{#funzione-composta titolo="Función compuesta"}
La **función compuesta** de $f$ y $g$ se obtiene aplicando las dos funciones una tras otra. Se denota por $g \circ f$, que se lee «$g$ compuesta con $f$», y se define mediante
$$
(g \circ f)(x) = g(f(x)).
$$
Se calcula primero $f(x)$ y se aplica $g$. Para $f(x) = x + 3$ y $g(x) = x^2$ se obtiene
$$
g(f(x)) = (x + 3)^2, \qquad f(g(x)) = x^2 + 3.
$$
En $x = 1$ la primera vale $16$ y la segunda vale $4$, por lo que el resultado depende del orden en que se aplican las funciones.

Un descuento del $20\%$ sobre un precio de $x$ euros se representa con $s(x) = 0{,}8x$ y un cupón de $10$ euros se representa con $b(x) = x - 10$. Si el precio inicial es de $100$ euros y se aplica primero el descuento y luego el cupón, se pagan $b(s(100)) = 80 - 10 = 70$ euros. En el orden inverso se pagan $s(b(100)) = 0{,}8 \cdot 90 = 72$ euros.
:::

:::definizione{#funzione-inversa titolo="Función inversa"}
Una función $f$ es **invertible** si asigna valores distintos a números distintos del dominio. En ese caso, cada $y$ de la imagen procede de un único $x$. La **función inversa**, que se denota por $f^{-1}$, asigna a $y$ ese número $x$. Así, para todo $x$ del dominio se cumple $f^{-1}(f(x)) = x$.

Para hallar la inversa se escribe $y = f(x)$, se despeja $x$ en función de $y$ y se intercambian los nombres de las dos variables. Para $f(x) = 2x - 6$ se obtiene
$$
\begin{aligned}
y &= 2x - 6\\[6pt]
x &= \frac{y + 6}{2}\\[6pt]
f^{-1}(x) &= \frac{x + 6}{2}
\end{aligned}
$$
Podemos comprobar el resultado con un ejemplo numérico. Se cumple $f(5) = 4$ y también $f^{-1}(4) = \dfrac{4 + 6}{2} = 5$.

Si el punto $(a; b)$ pertenece a la gráfica de $f$, el punto $(b; a)$ pertenece a la de $f^{-1}$. Por eso las gráficas son simétricas respecto de la recta $y = x$. La función exponencial $a^x$ y la función logarítmica $\log_a x$ son inversas entre sí.

La función $f(x) = x^2$ con dominio $\mathbb{R}$ no es invertible, porque $f(3) = f(-3) = 9$. Con el dominio restringido a $[0, +\infty)$ la función es invertible y su inversa es $\sqrt{x}$.

::grafico{f="sqrt(x);x" curve="t,t^2,0,2.1" legenda="y = \sqrt{x};y = x;y = x^2" punti="2,4;4,2;1,1" uguale=1 xmin=-0.5 xmax=6.5 ymin=-0.5 ymax=4.5 titolo="Para $x \geq 0$, las gráficas de $y = x^2$ y $y = \sqrt{x}$ son simétricas respecto de la recta $y = x$. Al punto $(2; 4)$ le corresponde el punto $(4; 2)$"}
:::

:::attenzione
El símbolo $f^{-1}$ designa la función inversa, que no debe confundirse con el recíproco $\dfrac{1}{f(x)}$. Para $f(x) = 2x - 6$ se obtiene $f^{-1}(4) = 5$, mientras que $\dfrac{1}{f(4)} = \dfrac{1}{2}$.
:::

## Resolución gráfica de ecuaciones e inecuaciones

:::teorema{#risoluzione-grafica titolo="Lectura de las soluciones de ecuaciones e inecuaciones en las gráficas"}
Representamos en un mismo plano las gráficas de dos funciones $f$ y $g$.

- Las soluciones de la ecuación $f(x) = g(x)$ son las abscisas de los puntos de intersección de las gráficas.
- Las soluciones de la inecuación $f(x) > g(x)$ son los valores de $x$ para los que la gráfica de $f$ queda por encima de la de $g$.
- Las soluciones de la inecuación $f(x) < g(x)$ son los valores de $x$ para los que la gráfica de $f$ queda por debajo de la de $g$.

En cada punto de intersección las funciones toman el mismo valor, así que en su abscisa se cumple $f(x) = g(x)$.

La parábola $y = x^2$ y la recta $y = x + 2$ se cortan en $(-1; 1)$ y $(2; 4)$, de modo que la ecuación $x^2 = x + 2$ tiene las soluciones $x = -1$ y $x = 2$. Entre esos puntos la parábola queda por debajo de la recta, así que la solución de la inecuación $x^2 < x + 2$ es el intervalo $(-1, 2)$. La solución de la inecuación $x^2 > x + 2$ es $(-\infty, -1) \cup (2, +\infty)$.

::grafico{f="x^2;x+2" punti="-1,1;2,4" segmenti="-1,0,-1,1;2,0,2,4" xmin=-3.5 xmax=3.5 ymin=-1 ymax=7 titolo="La parábola $y = x^2$ y la recta $y = x + 2$ se cortan en dos puntos de abscisas $-1$ y $2$"}

Las soluciones de $f(x) = k$, con $k$ constante, son las abscisas de los puntos de corte de la gráfica de $f$ con la recta horizontal $y = k$.
:::

:::esempio{titolo="Número de soluciones de una ecuación"}
Las gráficas permiten contar las soluciones de una ecuación incluso si se desconoce una fórmula para resolverla.

En la ecuación $2^x = 3 - x$, la función $2^x$ es creciente y $3 - x$ es decreciente, así que las gráficas pueden cortarse como máximo en un punto. Para $x = 1$ ambos miembros valen $2$, por lo que $x = 1$ es la única solución.

Para resolver $x^2 - 4x + 3 = k$ se cuentan los puntos de corte de la recta $y = k$ con la parábola de vértice $(2; -1)$ que se abre hacia arriba. Hay dos soluciones si $k > -1$, una si $k = -1$ y ninguna si $k < -1$.
:::

## Funciones en economía

:::definizione{#costo-ricavo-profitto titolo="Coste, ingresos y beneficio"}
Una empresa produce y vende $q$ unidades de un bien, con $q \geq 0$.

- El **coste total** $C(q)$ es la suma de los **costes fijos**, que no dependen de la cantidad producida, como un alquiler, y de los **costes variables**. Si cada unidad tiene el mismo coste de producción $c$, entonces $C(q) = F + c \cdot q$, donde $F$ indica los costes fijos.
- Los **ingresos** $R(q)$ son la cantidad recibida por las ventas. Si cada unidad se vende al precio $p$, entonces $R(q) = p \cdot q$.
- El **beneficio** $P(q)$, también llamado ganancia, es la diferencia $P(q) = R(q) - C(q)$. Un beneficio negativo es una pérdida.

Con costes fijos de $2\,000$ euros, un coste de $6$ euros por unidad y un precio de $10$ euros por unidad se obtiene
$$
\begin{aligned}
C(q) &= 2\,000 + 6q\\[6pt]
R(q) &= 10q\\[6pt]
P(q) &= 10q - (2\,000 + 6q) = 4q - 2\,000
\end{aligned}
$$
Para $q = 300$ el beneficio es de $4 \cdot 300 - 2\,000 = -800$ euros, lo que supone una pérdida de $800$ euros. Para $q = 800$ el beneficio es de $1\,200$ euros.
:::

:::definizione{#punto-di-pareggio titolo="Punto de equilibrio"}
El **punto de equilibrio** es la cantidad para la que los ingresos igualan al coste total y, por tanto, el beneficio es cero. Se obtiene de la ecuación $R(q) = C(q)$. Para $C(q) = 2\,000 + 6q$ y $R(q) = 10q$ se obtiene
$$
\begin{aligned}
10q &= 2\,000 + 6q\\[6pt]
4q &= 2\,000\\[6pt]
q &= 500
\end{aligned}
$$
En el plano, el punto de equilibrio es la abscisa del punto donde se cortan las gráficas de los ingresos y del coste. Para $q < 500$, la gráfica del coste está por encima de la de los ingresos y la empresa tiene pérdidas. Para $q > 500$, los ingresos superan al coste y la empresa obtiene beneficios.

Cada unidad vendida deja la diferencia $p - c$ entre precio y coste unitario, con $p > c$. El equilibrio se alcanza cuando la suma de estas diferencias es igual a los costes fijos, por lo que
$$
q = \frac{F}{p - c} = \frac{2\,000}{10 - 6} = 500.
$$

::grafico{f="2000+6*x;10*x" legenda="C(q) = 2\,000 + 6q;R(q) = 10q" punti="500,5000" segmenti="500,0,500,5000;0,5000,500,5000" nomi="q (unidades),euro" xmin=0 xmax=1000 ymin=0 ymax=10000 titolo="Coste total e ingresos en euros. Las dos gráficas se cortan para $q = 500$, donde tanto el coste como los ingresos ascienden a $5\,000$ euros"}
:::

:::esempio{titolo="Beneficio máximo con una función cuadrática"}
Cuando el precio de venta disminuye linealmente al aumentar la cantidad ofrecida, los ingresos son una función cuadrática. Si se venden $q$ unidades al precio unitario de $60 - q$ euros, los ingresos son $R(q) = q(60 - q) = 60q - q^2$. Con un coste total $C(q) = 20q + 300$, el beneficio es
$$
P(q) = 60q - q^2 - (20q + 300) = -q^2 + 40q - 300.
$$
La gráfica de $P$ es una parábola que se abre hacia abajo. El beneficio máximo se alcanza en el vértice, cuya abscisa es $q_V = -\dfrac{40}{2 \cdot (-1)} = 20$, y asciende a $P(20) = -400 + 800 - 300 = 100$ euros. Los ceros de $P$, es decir, $q = 10$ y $q = 30$, son los puntos de equilibrio. La empresa obtiene beneficios para $10 < q < 30$.
:::

## Métodos rápidos para preguntas de opción múltiple

:::esempio{titolo="Valores de prueba en preguntas sobre el dominio"}
Un número pertenece al dominio si al sustituirlo en la fórmula se pueden realizar todas las operaciones. Para comprobar las opciones conviene probar los extremos de los intervalos propuestos. En $f(x) = \dfrac{\sqrt{x - 1}}{x - 3}$, el número $3$ anula el denominador y se descartan las opciones que incluyen $3$. En cambio, para $1$ se obtiene $f(1) = \dfrac{0}{-2} = 0$, así que se descartan las opciones que excluyen $1$. El dominio es $[1, 3) \cup (3, +\infty)$.
:::

:::esempio{titolo="Puntos conocidos de las gráficas de funciones elementales"}
Una gráfica se reconoce por su dominio y por los puntos por los que pasa.

| Función | Puntos de la gráfica | Dominio |
|---|---|---|
| $y = a^x$ | $(0; 1)$ y $(1; a)$ | $\mathbb{R}$ |
| $y = \log_a x$ | $(1; 0)$ y $(a; 1)$ | $(0, +\infty)$ |
| $y = \sqrt{x}$ | $(0; 0)$, $(1; 1)$ y $(4; 2)$ | $[0, +\infty)$ |
| $y = \dfrac{k}{x}$ | $(1; k)$ y $(k; 1)$ | $x \neq 0$ |

La gráfica de $y = \log_3 x$ pasa por $(1; 0)$ y $(3; 1)$ y no contiene puntos con $x \leq 0$.
:::

:::esempio{titolo="Vértice a partir de la media de los ceros"}
Cuando una función cuadrática se escribe como producto, los ceros se leen por los factores y la abscisa del vértice es su media. Para $f(x) = (x - 1)(x - 7)$ los ceros son $1$ y $7$, así que $x_V = \dfrac{1 + 7}{2} = 4$ y $f(4) = 3 \cdot (-3) = -9$. El mínimo de la función es $-9$.
:::
