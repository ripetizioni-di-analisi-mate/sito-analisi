---
titolo: "Funciones y sus propiedades"
sommario: "Qué es una función y cómo se clasifica, cómo se hallan su dominio, su signo y sus puntos de corte con los ejes, qué significa que una función sea par, impar, periódica, creciente, inyectiva o sobreyectiva, cómo se construyen la función inversa y la función compuesta y cómo se representan las funciones elementales y las que se obtienen mediante traslaciones, simetrías, dilataciones y el valor absoluto."
---

## Función, dominio y codominio

:::definizione{#funzione titolo="Función"}
Sean $A$ y $B$ dos conjuntos no vacíos. Una **función** $f$ de $A$ en $B$ es una regla que asigna a *cada* elemento $x$ de $A$ *un único* elemento $y$ de $B$. Se escribe $f : A \to B$ e $y = f(x)$. El conjunto $A$ se llama **dominio** de la función y el conjunto $B$ se llama **codominio**. En este tema, $A$ y $B$ son conjuntos de números reales y hablamos de funciones reales de variable real. La variable independiente es $x$ y la variable dependiente es $y$.

Por ejemplo, la regla $f(x) = 2x - 1$, de $\mathbb{R}$ en $\mathbb{R}$, asigna al número $3$ el número $f(3) = 2 \cdot 3 - 1 = 5$ y al número $-2$ el número $f(-2) = -5$. La regla que asigna a cada número real $x$ los números $y$ tales que $y^2 = x$ *no* es una función porque a $x = 4$ le asigna dos números, $2$ y $-2$.
:::

:::definizione{#immagine titolo="Imagen y recorrido"}
Sea $f : A \to B$. El número $f(x)$ se llama **imagen** de $x$. Si $y = f(x)$, el número $x$ se llama *antiimagen* de $y$. El conjunto de todas las imágenes
$$
f(A) = \{ f(x) \mid x \in A \}
$$
se llama **recorrido** de $f$ y está contenido en el codominio.

Para $f : \mathbb{R} \to \mathbb{R}$ con $f(x) = x^2$, la imagen de $-3$ es $9$ y el número $9$ tiene dos antiimágenes, $3$ y $-3$. El recorrido es $[0, +\infty)$ porque un cuadrado siempre es mayor o igual que $0$ y todo número $y \geq 0$ es el cuadrado de $\sqrt{y}$. El número $-1$ pertenece al codominio $\mathbb{R}$ y no tiene antiimágenes, por lo que, en este caso, el recorrido es un subconjunto propio del codominio.
:::

:::definizione{#grafico-funzione titolo="Gráfica de una función"}
La **gráfica** de una función $f$ con dominio $A$ es el conjunto de los puntos del plano cartesiano de coordenadas $\big( x, f(x) \big)$, con $x$ en $A$. Un punto $P(x_0, y_0)$ pertenece a la gráfica si y *solo si* $x_0$ pertenece al dominio e $y_0 = f(x_0)$. Para $f(x) = x^2 - 3$, el punto $(2, 1)$ pertenece a la gráfica porque $2^2 - 3 = 1$, mientras que el punto $(1, 1)$ no pertenece a ella porque $1^2 - 3 = -2$.

A cada $x$ del dominio le corresponde un único valor $f(x)$, por lo que una recta vertical corta a la gráfica de una función *a lo sumo* en un punto. Esta propiedad permite reconocer a partir del dibujo si una curva es la gráfica de una función. A la parábola $x = y^2$ la corta la recta $x = 4$ en dos puntos, $(4, 2)$ y $(4, -2)$, por lo que no es la gráfica de una función $y = f(x)$. En cambio, la parte de la parábola con $y \geq 0$, de ecuación $y = \sqrt{x}$, sí es la gráfica de una función.

::grafico{f="sqrt(x)" curve="t^2,t,-3,3" segmenti="4,-3,4,3" punti="4,2,pieno;4,-2,pieno" xmin=-2 xmax=8 ymin=-3 ymax=3 uguale=1 legenda="y = \sqrt{x};x = y^2" titolo="La recta $x = 4$ corta a la parábola $x = y^2$ en dos puntos, por lo que la parábola no es la gráfica de una función. A la gráfica de $y = \sqrt{x}$ la corta en un solo punto"}

:::

:::definizione{#classificazione titolo="Funciones algebraicas y funciones trascendentes"}
Una función dada mediante una fórmula se llama **algebraica** si en la fórmula la variable $x$ solo aparece en sumas, restas, multiplicaciones, divisiones, potencias de exponente entero y raíces. Se distinguen tres tipos de funciones algebraicas.

- Racionales enteras o polinómicas, si $x$ no aparece en el denominador ni bajo el signo radical, como $y = x^3 - 2x + 1$.
- Racionales fraccionarias, si $x$ aparece en el denominador y no bajo el signo radical, como $y = \dfrac{x + 1}{x^2 - 4}$.
- Irracionales, si $x$ aparece bajo el signo radical, como $y = \sqrt{x - 1}$ o $y = \sqrt[3]{x^2 + x}$.

Una función que no es algebraica se llama **trascendente**. Son trascendentes las funciones exponenciales como $y = 2^{x}$, las logarítmicas como $y = \ln(x + 1)$, las trigonométricas como $y = \sin x$ y otras funciones que las contienen, como $y = x\,e^{x}$. El tipo de función indica qué condiciones se deben imponer para hallar su dominio.
:::

## Cálculo del dominio

:::definizione{#dominio titolo="Dominio natural"}
Cuando una función viene dada solo por su fórmula $y = f(x)$, su dominio es el conjunto de números reales $x$ para los que la fórmula da como resultado un número real. Este conjunto se llama **dominio natural** o dominio de definición y se representa por $D$. Las condiciones que hay que imponer son las siguientes.

- Todo denominador debe ser distinto de $0$.
- El radicando de una raíz de índice par debe ser mayor o igual que $0$. Las raíces de índice impar no imponen condiciones.
- El argumento de un logaritmo debe ser mayor que $0$.
- En una potencia $\big( f(x) \big)^{g(x)}$ cuyo exponente depende de $x$, usamos la definición mediante el logaritmo y exigimos que la base sea mayor que $0$.
- El argumento de $\tan x$ debe ser distinto de $\dfrac{\pi}{2} + k\pi$, con $k$ entero. El argumento de $\arcsin x$ y el de $\arccos x$ deben estar comprendidos entre $-1$ y $1$, ambos incluidos.

Los polinomios, las exponenciales de base constante positiva, el seno, el coseno y el arcotangente están definidos para todo $x$ real. Cuando hay varias condiciones, deben cumplirse todas a la vez, por lo que se resuelve un sistema y el dominio es la intersección de los conjuntos de soluciones. Por ejemplo, $y = \dfrac{1}{x - 2}$ tiene dominio $D = \mathbb{R} \setminus \{2\}$ e $y = \sqrt{6 - 2x}$ tiene dominio $D = (-\infty, 3]$ porque $6 - 2x \geq 0$ equivale a $x \leq 3$.
:::

:::esempio{titolo="Dominio de una función irracional fraccionaria"}
Para $f(x) = \dfrac{\sqrt{x + 3}}{x^2 - 1}$, la raíz cuadrada exige que $x + 3 \geq 0$ y el denominador exige que $x^2 - 1 \neq 0$. Las dos condiciones deben cumplirse a la vez, por lo que resolvemos el sistema
$$
\begin{cases}
x + 3 \geq 0 \\[4pt]
x^2 - 1 \neq 0
\end{cases}
\iff
\begin{cases}
x \geq -3 \\[4pt]
x \neq -1, \quad x \neq 1 .
\end{cases}
$$
Por tanto, el dominio es $D = [-3, -1) \cup (-1, 1) \cup (1, +\infty)$. El número $-3$ pertenece al dominio porque $f(-3) = \dfrac{\sqrt{0}}{8} = 0$.
:::

:::esempio{titolo="Dominio de una función logarítmica"}
Para $f(x) = \ln \dfrac{x - 1}{x + 2}$, el argumento del logaritmo debe ser positivo, por lo que resolvemos la inecuación racional $\dfrac{x - 1}{x + 2} > 0$. El numerador es positivo para $x > 1$ y el denominador es positivo para $x > -2$. Una fracción es positiva cuando el numerador y el denominador tienen el mismo signo, lo que ocurre para $x < -2$ y para $x > 1$. Por tanto, el dominio es $D = (-\infty, -2) \cup (1, +\infty)$. El número $-2$ se excluye también porque anula el denominador.
:::

:::attenzione
Las propiedades de los logaritmos solo se cumplen cuando los argumentos son positivos, por lo que una fórmula transformada mediante estas propiedades puede tener un dominio distinto del de la fórmula de partida. La función $f(x) = \ln \left( x^2 \right)$ tiene dominio $\mathbb{R} \setminus \{0\}$ porque $x^2 > 0$ para todo $x \neq 0$, mientras que la función $g(x) = 2 \ln x$ tiene dominio $(0, +\infty)$. Por ejemplo, $f(-1) = \ln 1 = 0$, mientras que $g(-1)$ *no* existe. Por tanto, las dos funciones son distintas, aunque $\ln \left( x^2 \right) = 2 \ln x$ para todo $x > 0$.
:::

## Signo y puntos de corte con los ejes

:::definizione{#segno-intersezioni titolo="Ceros, signo y puntos de corte con los ejes"}
Sea $f$ una función con dominio $D$. Un número $x_0$ de $D$ se llama **cero** de $f$ si $f(x_0) = 0$. Los ceros son las abscisas de los puntos en los que la gráfica corta al eje $x$ y se hallan resolviendo la ecuación $f(x) = 0$. Si $0$ pertenece a $D$, la gráfica corta al eje $y$ en el punto $\big( 0, f(0) \big)$ y solo en él, porque a $x = 0$ le corresponde un único valor.

Estudiar el **signo** de $f$ significa hallar para qué valores de $x$ de $D$ se cumple $f(x) > 0$, es decir, la gráfica queda por encima del eje $x$, y para cuáles se cumple $f(x) < 0$, es decir, la gráfica queda por debajo del eje $x$. Para $f(x) = x^2 - 4$, los ceros son $-2$ y $2$ y el punto de corte con el eje $y$ es $(0, -4)$. La parábola se abre hacia arriba, de modo que la función es positiva para $x < -2$ y para $x > 2$, y negativa para $-2 < x < 2$.
:::

:::esempio{titolo="Signo de una función racional fraccionaria"}
Estudiamos la función $f(x) = \dfrac{x^2 - x - 2}{x - 3}$, cuyo dominio es $D = \mathbb{R} \setminus \{3\}$. El numerador se factoriza como $(x + 1)(x - 2)$, por lo que los ceros son $-1$ y $2$ y la gráfica corta al eje $x$ en los puntos $(-1, 0)$ y $(2, 0)$. Como $f(0) = \dfrac{-2}{-3} = \dfrac{2}{3}$, la gráfica corta al eje $y$ en el punto $\left( 0, \dfrac{2}{3} \right)$.

El signo de la fracción se deduce de los signos de los tres factores, recogidos en la tabla. En cada intervalo, el signo de $f$ es el producto de los signos de la columna.

| | $x < -1$ | $-1 < x < 2$ | $2 < x < 3$ | $x > 3$ |
| --- | --- | --- | --- | --- |
| $x + 1$ | $-$ | $+$ | $+$ | $+$ |
| $x - 2$ | $-$ | $-$ | $+$ | $+$ |
| $x - 3$ | $-$ | $-$ | $-$ | $+$ |
| $f(x)$ | $-$ | $+$ | $-$ | $+$ |

Por tanto, la función es positiva para $-1 < x < 2$ y para $x > 3$, y negativa para $x < -1$ y para $2 < x < 3$. En la gráfica, la recta $x = 3$ separa dos partes de la curva porque el número $3$ no pertenece al dominio.

::grafico{f="(x^2-x-2)/(x-3)" punti="-1,0,pieno;2,0,pieno;0,0.667,pieno" asintoti="x=3" xmin=-4 xmax=8 ymin=-12 ymax=18 titolo="La gráfica de $f(x) = \dfrac{x^2 - x - 2}{x - 3}$ queda por encima del eje $x$ para $-1 < x < 2$ y para $x > 3$, y por debajo del eje $x$ en el resto del dominio, salvo en los ceros de la función"}

:::

## Funciones pares, impares y periódicas

:::definizione{#funzioni-pari-dispari titolo="Funciones pares y funciones impares"}
Sea $f$ una función cuyo dominio $D$ es simétrico respecto de $0$, es decir, tal que $-x$ pertenece a $D$ para todo $x$ de $D$. La función se clasifica de la siguiente manera.

- Es **par** si $f(-x) = f(x)$ para todo $x$ de $D$.
- Es **impar** si $f(-x) = -f(x)$ para todo $x$ de $D$.

La gráfica de una función par es simétrica respecto del eje $y$ porque, junto con el punto $(x, y)$, contiene el punto $(-x, y)$. La gráfica de una función impar es simétrica respecto del origen porque, junto con el punto $(x, y)$, contiene el punto $(-x, -y)$. Son pares $x^2$, $x^4$, $|x|$ y $\cos x$. Son impares $x$, $x^3$, $\dfrac{1}{x}$ y $\sin x$. Una función impar definida en $0$ vale $0$ en $0$ porque $f(0) = -f(0)$. Cuando una función es par o impar, basta con estudiarla para $x \geq 0$ y obtener el resto de la gráfica por simetría.
:::

:::esempio{titolo="Cómo reconocer si una función es par o impar"}
- La función $f(x) = x^3 - 4x$ está definida en $\mathbb{R}$ y se cumple $f(-x) = (-x)^3 - 4\,(-x) = -x^3 + 4x = -f(x)$. Por tanto, $f$ es **impar**.
- La función $g(x) = \dfrac{x^2}{x^2 + 1}$ está definida en $\mathbb{R}$ y se cumple $g(-x) = \dfrac{(-x)^2}{(-x)^2 + 1} = \dfrac{x^2}{x^2 + 1} = g(x)$. Por tanto, $g$ es par.
- Para la función $h(x) = x^2 + x$ se tiene $h(1) = 2$ y $h(-1) = 0$. Como $h(-1) \neq h(1)$, la función no es par y, como $h(-1) \neq -h(1)$, tampoco es impar.
:::

:::attenzione
Una función que vale $0$ en $0$ puede no ser impar. Para $f(x) = x^2 - 2x$ se tiene $f(0) = 0$, pero $f(1) = -1$ y $f(-1) = 3$. Como $f(-1) \neq -f(1)$, la función *no* es impar.
:::

:::definizione{#funzioni-periodiche titolo="Funciones periódicas"}
Una función $f$ con dominio $D$ se llama **periódica** si existe un número $T > 0$ que deja el dominio invariante al trasladarlo en ambos sentidos y tal que, para todo $x$ de $D$, el punto $x + T$ pertenece a $D$ y se cumple
$$
f(x + T) = f(x) .
$$
El menor número $T > 0$ con esta propiedad, si existe, se llama **periodo fundamental** de la función. La gráfica de una función periódica se repite en cada intervalo de longitud $T$, de modo que basta con dibujarla en un intervalo como $[0, T]$ y después repetirla. Las funciones $\sin x$ y $\cos x$ tienen periodo $2\pi$ y la función $\tan x$ tiene periodo $\pi$.

Otro ejemplo es la función *parte fraccionaria* $y = x - [x]$, donde $[x]$ es la parte entera de $x$, es decir, el mayor número entero menor o igual que $x$. Por ejemplo, $[2{,}7] = 2$ y $[-0{,}5] = -1$, por lo que la parte fraccionaria vale $0{,}7$ en $2{,}7$ y vale $0{,}5$ en $-0{,}5$. Esta función tiene periodo $1$.

::grafico{linee="-3,0 -2,1;-2,0 -1,1;-1,0 0,1;0,0 1,1;1,0 2,1;2,0 3,1" punti="-3,0,pieno;-2,0,pieno;-1,0,pieno;0,0,pieno;1,0,pieno;2,0,pieno;-2,1,vuoto;-1,1,vuoto;0,1,vuoto;1,1,vuoto;2,1,vuoto;3,1,vuoto" xmin=-3 xmax=3 ymin=-1 ymax=2 uguale=1 titolo="La parte fraccionaria $y = x - [x]$ es periódica de periodo $1$, por lo que la gráfica entre $0$ y $1$ se repite en cada intervalo entre dos enteros consecutivos"}

:::

:::teorema{#periodo-sin-kx titolo="Periodo de las funciones trigonométricas de argumento kx"}
Sea $k > 0$. Las funciones $\sin (kx)$ y $\cos (kx)$ tienen periodo $\dfrac{2\pi}{k}$ y la función $\tan (kx)$ tiene periodo $\dfrac{\pi}{k}$. Para el seno, esto se deduce del siguiente cálculo
$$
\sin \left( k \left( x + \frac{2\pi}{k} \right) \right) = \sin (kx + 2\pi) = \sin (kx) ,
$$
y se razona del mismo modo para el coseno y la tangente. Por ejemplo, $\sin (3x)$ tiene periodo $\dfrac{2\pi}{3}$ y $\tan \dfrac{x}{2}$ tiene periodo $\dfrac{\pi}{\frac{1}{2}} = 2\pi$.

Si dos funciones periódicas tienen periodos $T_1$ y $T_2$ y un número $T$ es múltiplo tanto de $T_1$ como de $T_2$, su suma también satisface la igualdad $f(x + T) = f(x)$. La función $y = \sin (2x) + \cos (3x)$ es la suma de dos funciones de periodos $\pi$ y $\dfrac{2\pi}{3}$. El número $2\pi$ es igual a $2 \cdot \pi$ y a $3 \cdot \dfrac{2\pi}{3}$ y es el menor múltiplo positivo común de los dos periodos. En este caso, $2\pi$ es precisamente el periodo de la suma.
:::

## Funciones crecientes y decrecientes

:::definizione{#funzioni-monotone titolo="Funciones crecientes y decrecientes"}
Sea $f$ una función definida en un intervalo $I$. Distinguimos los siguientes casos.

- La función es **creciente** en $I$ si, para cualesquiera $x_1$ y $x_2$ de $I$ tales que $x_1 < x_2$, se cumple $f(x_1) < f(x_2)$.
- La función es **decreciente** en $I$ si, para cualesquiera $x_1$ y $x_2$ de $I$ tales que $x_1 < x_2$, se cumple $f(x_1) > f(x_2)$.

Así, una función creciente conserva el orden de los números y una función decreciente lo invierte. Al recorrer la gráfica de izquierda a derecha, una función creciente sube y una función decreciente baja. Cuando las desigualdades entre los valores no son estrictas, $f(x_1) \leq f(x_2)$ o $f(x_1) \geq f(x_2)$, se dice que la función es creciente o decreciente *en sentido amplio*. Para distinguir ambos casos, se dice también que la función de la definición es estrictamente creciente o estrictamente decreciente. Una función creciente o decreciente en $I$ se llama **monótona** en $I$.

Por ejemplo, $f(x) = 3x - 2$ es creciente en $\mathbb{R}$. En efecto, si $x_1 < x_2$, al multiplicar por $3$ obtenemos $3x_1 < 3x_2$ y al restar $2$ obtenemos $f(x_1) < f(x_2)$. En el tema sobre los teoremas del cálculo diferencial se determinan los intervalos en los que una función es creciente o decreciente a partir del signo de su derivada.
:::

:::esempio{titolo="Monotonía de la función recíproca"}
La función $f(x) = \dfrac{1}{x}$ es decreciente en el intervalo $(0, +\infty)$. Supongamos que $0 < x_1 < x_2$. Entonces
$$
f(x_1) - f(x_2) = \frac{1}{x_1} - \frac{1}{x_2} = \frac{x_2 - x_1}{x_1\,x_2} > 0 ,
$$
porque el numerador y el denominador son positivos. Por tanto, $f(x_1) > f(x_2)$. Con el mismo cálculo se comprueba que $f$ también es decreciente en $(-\infty, 0)$ porque, para $x_1 < x_2 < 0$, el producto $x_1\,x_2$ sigue siendo positivo.
:::

:::attenzione
Una función decreciente en dos intervalos separados puede no ser decreciente en su unión. La función $\dfrac{1}{x}$ es decreciente en $(-\infty, 0)$ y en $(0, +\infty)$, pero $-1 < 1$ y $f(-1) = -1 < 1 = f(1)$. Por tanto, $\dfrac{1}{x}$ *no* es decreciente en su dominio $\mathbb{R} \setminus \{0\}$.
:::

## Funciones inyectivas, sobreyectivas y biyectivas

:::definizione{#iniettiva-suriettiva titolo="Funciones inyectivas, sobreyectivas y biyectivas"}
Sea $f : A \to B$.

- $f$ es **inyectiva** si a elementos distintos de $A$ les corresponden imágenes distintas, es decir, si $x_1 \neq x_2$ implica $f(x_1) \neq f(x_2)$. Equivalentemente, cada elemento de $B$ tiene *a lo sumo* una antiimagen.
- $f$ es **sobreyectiva** si cada elemento de $B$ tiene *al menos* una antiimagen, es decir, si el recorrido coincide con el codominio.
- $f$ es **biyectiva** o biunívoca si es inyectiva y sobreyectiva, es decir, si cada elemento de $B$ tiene *una única* antiimagen.

Gráficamente, $f$ es inyectiva si cada recta horizontal $y = k$, con $k$ en $B$, corta a la gráfica a lo sumo en un punto, y es sobreyectiva si cada recta de este tipo la corta al menos en un punto. La función $f : \mathbb{R} \to \mathbb{R}$ con $f(x) = x^2$ no es inyectiva porque $f(-2) = f(2) = 4$, ni sobreyectiva porque el número $-1$ no es el cuadrado de ningún número real. La misma fórmula, con dominio y codominio $[0, +\infty)$, define una función biyectiva. La inyectividad depende del dominio elegido. Para estudiar la sobreyectividad y la biyectividad también debemos tener en cuenta el codominio. Estas propiedades permiten determinar si una función tiene inversa.

::grafico{f="x^2;4" punti="-2,4,pieno;2,4,pieno" xmin=-4 xmax=4 ymin=-2 ymax=8 legenda="y = x^2;y = 4" titolo="La recta $y = 4$ corta a la gráfica de $y = x^2$ en dos puntos, por lo que la función $x^2$ no es inyectiva en $\mathbb{R}$. Las rectas $y = k$ con $k < 0$ no la cortan"}

:::

:::teorema{#monotona-iniettiva titolo="Las funciones estrictamente monótonas son inyectivas"}
Si $f$ es estrictamente creciente o estrictamente decreciente en un intervalo $I$, entonces $f$ es inyectiva en $I$. En efecto, si $x_1 \neq x_2$, uno de los dos números es menor que el otro, por ejemplo, $x_1 < x_2$. Si $f$ es creciente, se tiene $f(x_1) < f(x_2)$ y, si es decreciente, se tiene $f(x_1) > f(x_2)$. En ambos casos, $f(x_1) \neq f(x_2)$.

El teorema permite determinar si una función es inyectiva sin resolver ecuaciones. Por ejemplo, $y = x^3$ e $y = 2^{x}$ son crecientes en $\mathbb{R}$ y, por tanto, son inyectivas en $\mathbb{R}$.
:::

:::attenzione
Una función inyectiva puede no ser monótona. La función $\dfrac{1}{x}$ es inyectiva en su dominio porque $\dfrac{1}{x_1} = \dfrac{1}{x_2}$ implica $x_1 = x_2$, pero *no* es monótona en $\mathbb{R} \setminus \{0\}$. No es decreciente porque $-1 < 1$ y $f(-1) = -1 < 1 = f(1)$, y tampoco es creciente porque $1 < 2$ y $f(1) = 1 > \dfrac{1}{2} = f(2)$.
:::

## Función inversa y función compuesta

:::definizione{#funzione-inversa titolo="Función inversa"}
Sea $f : A \to B$ biyectiva. Entonces cada $y$ de $B$ tiene una única antiimagen $x$ en $A$. La **función inversa** de $f$ es la función $f^{-1} : B \to A$ que asigna a cada $y$ de $B$ esa antiimagen.
$$
f^{-1}(y) = x \iff f(x) = y .
$$
Para hallar la expresión de $f^{-1}$, despejamos en la ecuación $y = f(x)$ la variable $x$. Después intercambiamos los nombres de las dos variables para que la variable independiente vuelva a llamarse $x$. Para $f(x) = 2x + 6$, de $\mathbb{R}$ en $\mathbb{R}$, de la ecuación $y = 2x + 6$ se deduce $x = \dfrac{y - 6}{2}$, por lo que
$$
f^{-1}(x) = \frac{x - 6}{2} .
$$
Para comprobarlo, observamos que $f(1) = 8$ y $f^{-1}(8) = \dfrac{8 - 6}{2} = 1$. Al aplicar primero $f$ y luego $f^{-1}$, siempre se vuelve al número de partida.
:::

:::attenzione
El símbolo $f^{-1}$ representa la función inversa, que debe distinguirse de la recíproca $\dfrac{1}{f(x)}$. Para $f(x) = 2x + 6$ se tiene $f^{-1}(8) = 1$, mientras que $\dfrac{1}{f(8)} = \dfrac{1}{22}$.
:::

:::teorema{#grafico-inversa titolo="Gráfica de la función inversa"}
La gráfica de $f^{-1}$ es la simétrica de la gráfica de $f$ respecto de la bisectriz del primer y el tercer cuadrante, es decir, la recta $y = x$. En efecto, el punto $(a, b)$ pertenece a la gráfica de $f$ si y solo si $f(a) = b$, es decir, si y solo si $f^{-1}(b) = a$. Esto significa que el punto $(b, a)$ pertenece a la gráfica de $f^{-1}$. Los puntos $(a, b)$ y $(b, a)$ son simétricos respecto de la recta $y = x$.

La función $f(x) = x^2$, con dominio y codominio $[0, +\infty)$, es biyectiva y de la ecuación $y = x^2$ con $x \geq 0$ se deduce $x = \sqrt{y}$. Por tanto, $f^{-1}(x) = \sqrt{x}$. El punto $(2, 4)$ pertenece a la gráfica de $x^2$ y el punto $(4, 2)$ pertenece a la gráfica de $\sqrt{x}$.

::grafico{f="x^2+0*sqrt(x);sqrt(x)" punti="2,4,pieno;4,2,pieno" segmenti="-1,-1,5,5;2,4,4,2" xmin=-1 xmax=5 ymin=-1 ymax=5 uguale=1 legenda="y = x^2 \text{ con } x \geq 0;y = \sqrt{x}" titolo="Las gráficas de $y = x^2$ con $x \geq 0$ y de su inversa $y = \sqrt{x}$ son simétricas respecto de la recta $y = x$. Los puntos $(2, 4)$ y $(4, 2)$ se corresponden en esta simetría"}

:::

:::osservazione{#restrizione titolo="Inversa de una restricción"}
Una función que no es inyectiva carece de inversa, pero su restricción a un intervalo en el que es estrictamente monótona es inyectiva por el teorema sobre las funciones monótonas. Si restringimos también el codominio al recorrido, obtenemos una función biyectiva que tiene inversa.

- La función $y = x^2$ restringida a $[0, +\infty)$ tiene por inversa $y = \sqrt{x}$.
- La función $y = \sin x$ restringida a $\left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$, con codominio $[-1, 1]$, tiene por inversa $y = \arcsin x$. Por ejemplo, $\arcsin \dfrac{1}{2} = \dfrac{\pi}{6}$ porque $\sin \dfrac{\pi}{6} = \dfrac{1}{2}$ y $\dfrac{\pi}{6}$ pertenece al intervalo.
- La función $y = \tan x$ restringida a $\left( -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right)$ tiene por inversa $y = \arctan x$, definida en $\mathbb{R}$.
:::

:::definizione{#funzione-composta titolo="Función compuesta"}
Sean $f$ y $g$ dos funciones. La **función compuesta** $f \circ g$, que se lee «$f$ compuesta con $g$», se obtiene aplicando primero $g$ y luego $f$.
$$
(f \circ g)(x) = f\big( g(x) \big) .
$$
La función $g$ se llama función interior y $f$, función exterior. El dominio de $f \circ g$ está formado por los números $x$ del dominio de $g$ para los que $g(x)$ pertenece al dominio de $f$.

Para $f(x) = \sqrt{x}$ y $g(x) = x - 1$ se tiene $(f \circ g)(x) = \sqrt{x - 1}$, con dominio $[1, +\infty)$, y $(g \circ f)(x) = \sqrt{x} - 1$, con dominio $[0, +\infty)$. Las dos funciones compuestas son distintas, por lo que en este caso el orden de composición cambia el resultado. Una función como $y = \ln \left( x^2 + 1 \right)$ se puede escribir como composición de $g(x) = x^2 + 1$ y $f(x) = \ln x$. Esta descomposición sirve para calcular su derivada, como veremos en el tema de las derivadas.
:::

## Gráficas de las funciones elementales

:::definizione{#potenze-radici titolo="Potencias y raíces"}
Sea $n$ un número natural tal que $n \geq 2$. La función potencia $y = x^n$ está definida en $\mathbb{R}$ y su gráfica pasa por $(0, 0)$ y por $(1, 1)$.

- Si $n$ es par, la función es par, decreciente en $(-\infty, 0]$ y creciente en $[0, +\infty)$, y su recorrido es $[0, +\infty)$. La gráfica pasa por $(-1, 1)$.
- Si $n$ es impar, la función es impar y creciente en $\mathbb{R}$ y su recorrido es $\mathbb{R}$. La gráfica pasa por $(-1, -1)$.

Para $0 < x < 1$, las potencias disminuyen al aumentar el exponente y, para $x > 1$, aumentan. Por ejemplo, $0{,}5^2 = 0{,}25$ y $0{,}5^3 = 0{,}125$, mientras que $2^2 = 4$ y $2^3 = 8$.

La función **raíz** $y = \sqrt[n]{x}$ es la inversa de la potencia $x^n$ en el dominio adecuado. Si $n$ es par, la raíz está definida en $[0, +\infty)$ y es la inversa de $x^n$ restringida a $[0, +\infty)$. Si $n$ es impar, la raíz está definida en $\mathbb{R}$. Por ejemplo, $\sqrt[3]{-8} = -2$ porque $(-2)^3 = -8$. La función $y = \dfrac{1}{x}$ tiene dominio $\mathbb{R} \setminus \{0\}$ y su gráfica es una hipérbola equilátera con centro en el origen.

::grafico{f="x^2;x^3" punti="1,1,pieno;-1,1,pieno;-1,-1,pieno;0,0,pieno" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 legenda="y = x^2;y = x^3" titolo="Gráficas de $y = x^2$, función par, y de $y = x^3$, función impar. Entre $0$ y $1$, el cubo es menor que el cuadrado y, para valores superiores a $1$, el cubo es mayor"}

:::

:::definizione{#esponenziali-logaritmi titolo="Funciones exponenciales y logarítmicas"}
Sea $a > 0$ con $a \neq 1$. La función **exponencial** $y = a^{x}$ está definida en $\mathbb{R}$, su recorrido es $(0, +\infty)$ y su gráfica pasa por $(0, 1)$ y por $(1, a)$. Es creciente si $a > 1$ y decreciente si $0 < a < 1$.

La función **logarítmica** $y = \log_a x$ es la inversa de la exponencial de base $a$. Está definida en $(0, +\infty)$, su recorrido es $\mathbb{R}$ y su gráfica pasa por $(1, 0)$ y por $(a, 1)$. Es creciente si $a > 1$ y decreciente si $0 < a < 1$. Por el teorema sobre la gráfica de la función inversa, las gráficas de $a^{x}$ y de $\log_a x$ son simétricas respecto de la recta $y = x$. La base más utilizada es el número $e \approx 2{,}718$ y el logaritmo en base $e$ se representa por $\ln x$.

Por ejemplo, $2^{3} = 8$ y $2^{-1} = \dfrac{1}{2}$, por lo que $\log_2 8 = 3$ y $\log_2 \dfrac{1}{2} = -1$.

::grafico{f="2^x;log(x)/log(2)" punti="0,1,pieno;1,2,pieno;1,0,pieno;2,1,pieno" segmenti="-3,-3,5,5" xmin=-3 xmax=5 ymin=-3 ymax=5 uguale=1 legenda="y = 2^{x};y = \log_2 x" titolo="Las gráficas de $y = 2^{x}$ y de $y = \log_2 x$ son simétricas respecto de la recta $y = x$ y al punto $(1, 2)$ de la primera le corresponde el punto $(2, 1)$ de la segunda"}

:::

:::definizione{#funzioni-goniometriche titolo="Funciones trigonométricas"}
Si medimos $x$ en radianes, las funciones $y = \sin x$ e $y = \cos x$ están definidas en $\mathbb{R}$, tienen recorrido $[-1, 1]$ y periodo $2\pi$. El seno es impar y se anula en los puntos $x = k\pi$. El coseno es par y se anula en los puntos $x = \dfrac{\pi}{2} + k\pi$, con $k$ entero.

La función $y = \tan x$ está definida para $x \neq \dfrac{\pi}{2} + k\pi$, tiene recorrido $\mathbb{R}$ y periodo $\pi$. Es impar y se anula en los puntos $x = k\pi$. Por ejemplo, $\sin \dfrac{\pi}{6} = \dfrac{1}{2}$, $\cos \pi = -1$ y $\tan \dfrac{\pi}{4} = 1$.

Para todo $x$ se cumple $\cos x = \sin \left( x + \dfrac{\pi}{2} \right)$, de modo que la gráfica del coseno se obtiene trasladando la del seno $\dfrac{\pi}{2}$ unidades hacia la izquierda.

::grafico{f="sin(x);cos(x)" punti="0,0,pieno;1.571,1,pieno;0,1,pieno" xmin=-8 xmax=8 ymin=-2 ymax=2 legenda="y = \sin x;y = \cos x" titolo="Las gráficas de $y = \sin x$ y $y = \cos x$ tienen periodo $2\pi$. Al máximo del seno en $x = \dfrac{\pi}{2}$ le corresponde el máximo del coseno en $x = 0$"}

:::

## Transformaciones geométricas de gráficas

:::teorema{#traslazioni titolo="Traslaciones"}
Sea $y = f(x)$ una función y sean $a$ y $b$ dos números reales.

- La gráfica de $y = f(x - a)$ se obtiene trasladando horizontalmente la gráfica de $f$ tantas unidades como indique el valor absoluto de $a$, hacia la derecha si $a > 0$ y hacia la izquierda si $a < 0$.
- La gráfica de $y = f(x) + b$ se obtiene trasladando verticalmente la gráfica de $f$ tantas unidades como indique el valor absoluto de $b$, hacia arriba si $b > 0$ y hacia abajo si $b < 0$.

Para justificar la primera regla, si el punto $(x_0, y_0)$ pertenece a la gráfica de $f$, entonces el punto $(x_0 + a, y_0)$ pertenece a la gráfica de $f(x - a)$ porque $f\big( (x_0 + a) - a \big) = f(x_0) = y_0$. Para la segunda regla basta con sumar $b$ a cada ordenada.

Por ejemplo, al completar el cuadrado obtenemos $y = x^2 - 4x + 5 = (x - 2)^2 + 1$. Por tanto, la gráfica es la parábola $y = x^2$ trasladada $2$ unidades hacia la derecha y $1$ unidad hacia arriba, y el vértice es el punto $(2, 1)$.

::grafico{f="x^2;(x-2)^2+1" punti="0,0,pieno;2,1,pieno,V" vettori="0,0,2,1" xmin=-3 xmax=5 ymin=-1 ymax=7 legenda="y = x^2;y = (x - 2)^2 + 1" titolo="La parábola $y = (x - 2)^2 + 1$ se obtiene a partir de $y = x^2$ mediante la traslación que lleva el origen al vértice $V(2, 1)$"}

:::

:::attenzione
En una traslación horizontal, el signo que aparece en el argumento es opuesto al del desplazamiento. La gráfica de $y = \sqrt{x + 3}$ se obtiene trasladando la de $\sqrt{x}$ una distancia de $3$ unidades hacia la *izquierda* porque $x + 3 = x - (-3)$. En efecto, su dominio es $[-3, +\infty)$ y la gráfica parte del punto $(-3, 0)$.
:::

:::teorema{#simmetrie titolo="Simetrías respecto de los ejes y del origen"}
Sea $y = f(x)$ una función.

- La gráfica de $y = f(-x)$ es la simétrica de la gráfica de $f$ respecto del eje $y$.
- La gráfica de $y = -f(x)$ es la simétrica de la gráfica de $f$ respecto del eje $x$.
- La gráfica de $y = -f(-x)$ es la simétrica de la gráfica de $f$ respecto del origen.

En efecto, si $(x_0, y_0)$ pertenece a la gráfica de $f$, los puntos $(-x_0, y_0)$, $(x_0, -y_0)$ y $(-x_0, -y_0)$ pertenecen respectivamente a las tres gráficas. Por ejemplo, la gráfica de $y = 2^{-x} = \left( \dfrac{1}{2} \right)^{x}$ es la simétrica de la de $2^{x}$ respecto del eje $y$. Al punto $(1, 2)$ de la gráfica de $2^{x}$ le corresponde el punto $(-1, 2)$ porque $2^{-(-1)} = 2$. La gráfica de $y = -\ln x$ es la simétrica de la de $\ln x$ respecto del eje $x$.
:::

:::teorema{#dilatazioni titolo="Dilataciones"}
Sea $y = f(x)$ una función y sea $k > 0$.

- La gráfica de $y = k\,f(x)$ se obtiene multiplicando por $k$ las ordenadas de los puntos de la gráfica de $f$. Para $k > 1$ se produce una dilatación vertical y para $0 < k < 1$, una contracción vertical.
- La gráfica de $y = f(kx)$ se obtiene dividiendo por $k$ las abscisas de los puntos de la gráfica de $f$. Para $k > 1$ se produce una contracción horizontal y para $0 < k < 1$, una dilatación horizontal.

La segunda regla se deduce de que, si $(x_0, y_0)$ pertenece a la gráfica de $f$, entonces $f\left( k \cdot \dfrac{x_0}{k} \right) = f(x_0) = y_0$, por lo que el punto $\left( \dfrac{x_0}{k}, y_0 \right)$ pertenece a la gráfica de $f(kx)$. Por ejemplo, $y = 3 \sin x$ tiene recorrido $[-3, 3]$ y periodo $2\pi$, mientras que $y = \sin (2x)$ tiene recorrido $[-1, 1]$ y periodo $\pi$. El máximo de $\sin x$ en $x = \dfrac{\pi}{2}$ se convierte para $\sin (2x)$ en el máximo en $x = \dfrac{\pi}{4}$.

::grafico{f="sin(x);sin(2*x)" punti="1.571,1,pieno;0.785,1,pieno" xmin=-1 xmax=7 ymin=-2 ymax=2 legenda="y = \sin x;y = \sin (2x)" titolo="La gráfica de $y = \sin (2x)$ se obtiene a partir de la de $y = \sin x$ reduciendo las abscisas a la mitad, por lo que el periodo pasa de $2\pi$ a $\pi$"}

:::

:::teorema{#valore-assoluto titolo="Gráficas con valor absoluto"}
Sea $y = f(x)$ una función.

- La gráfica de $y = |f(x)|$ coincide con la de $f$ donde $f(x) \geq 0$. Donde $f(x) < 0$, es la simétrica de la gráfica de $f$ respecto del eje $x$. Esto se debe a la definición de valor absoluto, ya que $|f(x)| = f(x)$ si $f(x) \geq 0$ y $|f(x)| = -f(x)$ si $f(x) < 0$.
- La gráfica de $y = f(|x|)$ coincide con la de $f$ para $x \geq 0$. La función $f(|x|)$ es par porque $|-x| = |x|$, de modo que para $x < 0$ la gráfica es la simétrica respecto del eje $y$ de la parte correspondiente a $x \geq 0$.

Por ejemplo, $f(x) = x^2 - 4x + 3 = (x - 1)(x - 3)$ es negativa para $1 < x < 3$, con mínimo $-1$ en el vértice $(2, -1)$. En la gráfica de $y = \left| x^2 - 4x + 3 \right|$, el arco entre $1$ y $3$ se sustituye por su simétrico respecto del eje $x$ y el vértice pasa a ser el punto $(2, 1)$. En cambio, la gráfica de $y = x^2 - 4|x| + 3$ coincide con la parábola para $x \geq 0$ y, por simetría, corta al eje $x$ en los cuatro puntos de abscisas $-3$, $-1$, $1$ y $3$.

::grafico{f="abs(x^2-4*x+3);x^2-4*x+3" punti="2,1,pieno;2,-1,vuoto;1,0,pieno;3,0,pieno" xmin=-2 xmax=6 ymin=-2 ymax=6 legenda="y = \left| x^2 - 4x + 3 \right|;y = x^2 - 4x + 3" titolo="La gráfica de $y = \left| x^2 - 4x + 3 \right|$ se obtiene a partir de la parábola sustituyendo el arco entre $x = 1$ y $x = 3$, situado por debajo del eje $x$, por su simétrico"}

:::

:::esempio{titolo="Una sucesión de transformaciones"}
Dibujamos la gráfica de $y = \left| \ln (x - 1) \right|$ a partir de la gráfica de $\ln x$.

- La gráfica de $y = \ln (x - 1)$ se obtiene trasladando la de $\ln x$ una distancia de $1$ unidad hacia la derecha. El dominio pasa a ser $(1, +\infty)$ y el cero se desplaza de $x = 1$ a $x = 2$.
- La función $\ln (x - 1)$ es negativa para $1 < x < 2$ porque en ese intervalo el argumento $x - 1$ está comprendido entre $0$ y $1$. Por tanto, en la gráfica de $\left| \ln (x - 1) \right|$, el arco correspondiente a $1 < x < 2$ se sustituye por su simétrico respecto del eje $x$.

La función obtenida es mayor o igual que $0$ en todo su dominio, solo se anula en $x = 2$ y, por ejemplo, vale $\left| \ln \dfrac{1}{2} \right| = \ln 2$ en $x = \dfrac{3}{2}$ y también vale $\ln 2$ en $x = 3$.

::grafico{f="abs(log(x-1));log(x-1)" punti="2,0,pieno;1.5,0.693,pieno;3,0.693,pieno" asintoti="x=1" xmin=-1 xmax=7 ymin=-3 ymax=3 legenda="y = \left| \ln (x - 1) \right|;y = \ln (x - 1)" titolo="La gráfica de $y = \left| \ln (x - 1) \right|$ se obtiene trasladando la de $\ln x$ una distancia de $1$ unidad hacia la derecha y reflejando después respecto del eje $x$ el arco correspondiente a $1 < x < 2$"}

:::
