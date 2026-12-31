---
titolo: "Exponenciales y logaritmos"
sommario: "Potencias de exponente real, función exponencial, logaritmos y sus propiedades, ecuaciones e inecuaciones exponenciales y logarítmicas, capitalización compuesta y tiempo de duplicación."
---

## Potencias de exponente real

:::definizione{#potenza-esponente-reale titolo="Potencia de exponente real"}
Para una base $a > 0$, la potencia de exponente racional se define mediante $a^{\frac{m}{n}} = \sqrt[n]{a^m}$, como vimos en el capítulo sobre números, porcentajes, potencias y raíces. Para un exponente irracional como $\sqrt{2} = 1{,}41421\dots$ consideramos potencias cuyos exponentes son los números decimales $1{,}4$, $1{,}41$ y $1{,}414$, cada vez más cercanos a $\sqrt{2}$.
$$
2^{1{,}4} \approx 2{,}639, \qquad 2^{1{,}41} \approx 2{,}657, \qquad 2^{1{,}414} \approx 2{,}665.
$$
El símbolo $\approx$ se lee «aproximadamente igual a». Estos resultados se acercan a un número bien definido que se representa por $2^{\sqrt{2}}$ y vale aproximadamente $2{,}665$. Así queda definida la **potencia** $a^x$ para cualquier base $a > 0$ y cualquier exponente real $x$. Su valor siempre es positivo.

Tomamos una base positiva porque, con una base negativa, algunos exponentes no dan un número real. Por ejemplo, $(-4)^{\frac{1}{2}}$ sería $\sqrt{-4}$, que no existe en los números reales.
:::

:::teorema{#proprieta-potenze-reali titolo="Propiedades de las potencias de exponente real"}
Para bases $a > 0$ y $b > 0$ y exponentes reales $x$ y $y$ se cumplen las mismas reglas que para las potencias de exponente entero.
$$
\begin{aligned}
a^x \cdot a^y &= a^{x+y}, & \frac{a^x}{a^y} &= a^{x-y},\\[6pt]
\left(a^x\right)^y &= a^{x \cdot y}, & (a \cdot b)^x &= a^x \cdot b^x.
\end{aligned}
$$
Además, $a^0 = 1$ y $a^{-x} = \dfrac{1}{a^x}$. Las reglas siguen siendo válidas porque cada exponente real puede aproximarse mediante exponentes racionales, para los que ya conocemos estas propiedades.

Estas reglas permiten expresar distintas potencias con la misma base. Como $4 = 2^2$, obtenemos $4^{1{,}5} = \left(2^2\right)^{1{,}5} = 2^{3} = 8$. Del mismo modo, $9^x = \left(3^2\right)^x = 3^{2x}$ y $2^{x+3} = 2^x \cdot 2^3 = 8 \cdot 2^x$.
:::

## Función exponencial

:::definizione{#funzione-esponenziale titolo="Función exponencial"}
Una **función** asigna a cada valor de una variable $x$ un único valor $y$. Fijada una base $a > 0$ distinta de $1$ (en símbolos, $a \neq 1$), la **función exponencial** de base $a$ asigna a cada número real $x$ la potencia $a^x$ y se escribe $y = a^x$. La variable está en el exponente, mientras que en una potencia como $x^2$ está en la base. Se excluye la base $1$ porque $1^x = 1$ para todo $x$.

La tabla recoge algunos valores de las funciones de base $2$ y de base $\dfrac{1}{2}$.

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|---|---|
| $2^x$ | $\dfrac{1}{4}$ | $\dfrac{1}{2}$ | $1$ | $2$ | $4$ | $8$ |
| $\left(\dfrac{1}{2}\right)^x$ | $4$ | $2$ | $1$ | $\dfrac{1}{2}$ | $\dfrac{1}{4}$ | $\dfrac{1}{8}$ |

Cuando $x$ aumenta en $1$, el valor de $2^x$ se duplica y el de $\left(\dfrac{1}{2}\right)^x$ se reduce a la mitad. Una magnitud que en cada período se multiplica por el mismo número, como un capital que genera intereses compuestos, se describe mediante una función exponencial.
:::

:::teorema{#grafico-esponenziale titolo="Crecimiento, decrecimiento y gráfica"}
Una función es **creciente** si, al aumentar $x$, también aumenta $y$. Es **decreciente** si, al aumentar $x$, disminuye $y$. Para la función $y = a^x$ se cumplen las siguientes propiedades.

- La función está definida para todo $x$ real y solo toma valores positivos, por lo que su gráfica queda por encima del eje $x$.
- La gráfica pasa por el punto $(0; 1)$ porque $a^0 = 1$, y también por el punto $(1; a)$.
- Si $a > 1$, la función es creciente. Si $0 < a < 1$, es decreciente.
- La gráfica se aproxima al eje $x$ sin tocarlo, hacia la izquierda si $a > 1$ y hacia la derecha si $0 < a < 1$. Una recta a la que una gráfica se aproxima de esta manera se llama **asíntota**.

Al pasar de $x$ a $x + 1$, el valor $a^x$ se multiplica por $a$ porque $a^{x+1} = a \cdot a^x$. Al multiplicar un número positivo por $a$, el resultado es mayor que ese número si $a > 1$ y menor si $0 < a < 1$. Por eso la función es creciente en el primer caso y decreciente en el segundo.

::grafico{f="2^x;(1/2)^x" xmin=-3.6 xmax=3.6 ymin=-0.8 ymax=9.2 punti="0,1,pieno;1,2,pieno;2,4,pieno;3,8,pieno;-1,2,pieno;-2,4,pieno;-3,8,pieno" legenda="y = 2^x;y = \left(\dfrac{1}{2}\right)^x" titolo="Los gráficos de $y = 2^x$, creciente, y $y = \left(\dfrac{1}{2}\right)^x$, decreciente: ambos pasan por el punto $(0; 1)$ y se encuentran por encima del eje $x$"}
:::

:::teorema{#confronto-esponenti titolo="Igualdad y comparación de potencias de la misma base"}
Una función estrictamente creciente o decreciente no toma dos veces el mismo valor. Por tanto, para $a > 0$ y $a \neq 1$, dos potencias de la misma base son iguales si y solo si tienen el mismo exponente.
$$
a^x = a^y \quad\Longleftrightarrow\quad x = y.
$$
El símbolo $\Longleftrightarrow$ se lee «si y solo si» e indica que cada una de las relaciones implica la otra. El sentido de las desigualdades depende de la base.
$$
\begin{aligned}
&\text{si } a > 1 && a^x < a^y \quad\Longleftrightarrow\quad x < y\\[6pt]
&\text{si } 0 < a < 1 && a^x < a^y \quad\Longleftrightarrow\quad x > y
\end{aligned}
$$
Con base $3$ se cumple $3^{4} < 3^{5}$, es decir, $81 < 243$. Con base $\dfrac{1}{2}$ se invierte el orden porque $\left(\dfrac{1}{2}\right)^{4} = \dfrac{1}{16}$ es mayor que $\left(\dfrac{1}{2}\right)^{5} = \dfrac{1}{32}$. Estas equivalencias permiten resolver ecuaciones e inecuaciones exponenciales.
:::

## Logaritmos

:::definizione{#logaritmo titolo="Logaritmo"}
El exponente al que hay que elevar $2$ para obtener $8$ es $3$ porque $2^3 = 8$. Ese exponente se llama logaritmo en base $2$ de $8$. En general, si $a > 0$, $a \neq 1$ y $b > 0$, el **logaritmo** en base $a$ de $b$ es el exponente al que hay que elevar $a$ para obtener $b$. Se representa por $\log_a b$.
$$
\log_a b = c \quad\Longleftrightarrow\quad a^c = b.
$$
El número $a$ es la **base** y $b$ es el **argumento** del logaritmo. Para calcular un logaritmo expresamos el argumento como potencia de la base y leemos el exponente.
$$
\log_2 8 = 3, \qquad \log_{10} 1000 = 3, \qquad \log_3 \frac{1}{9} = -2, \qquad \log_4 2 = \frac{1}{2}.
$$
Las dos últimas igualdades se cumplen porque $3^{-2} = \dfrac{1}{9}$ y $4^{\frac{1}{2}} = \sqrt{4} = 2$. Un logaritmo, como cualquier exponente, puede ser negativo o fraccionario.
:::

:::definizione{#condizioni-di-esistenza-logaritmo titolo="Condiciones de existencia"}
Las **condiciones de existencia** de una expresión determinan cuándo representa un número real. Para que exista $\log_a b$, la base debe ser positiva y distinta de $1$ y el argumento debe ser positivo.
$$
\begin{cases} a > 0\\ a \neq 1\\ b > 0 \end{cases}
$$
Una potencia de base positiva es siempre positiva, así que ningún exponente al que elevemos $2$ da como resultado $-4$ ni $0$. Por eso no existen $\log_2 (-4)$ ni $\log_2 0$.

Si el argumento contiene una incógnita, la condición de existencia se convierte en una inecuación. La expresión $\log_3 (x - 2)$ está definida para $x - 2 > 0$, es decir, para $x > 2$. En las ecuaciones e inecuaciones logarítmicas esta condición determina qué soluciones son admisibles.
:::

:::teorema{#casi-particolari-logaritmo titolo="Casos particulares"}
Para toda base $a > 0$, $a \neq 1$, se cumplen las igualdades
$$
\log_a 1 = 0, \qquad \log_a a = 1, \qquad \log_a a^k = k, \qquad a^{\log_a b} = b \quad (b > 0).
$$
Las tres primeras se deducen de la definición porque $a^0 = 1$, $a^1 = a$ y el exponente al que hay que elevar $a$ para obtener $a^k$ es $k$. La cuarta indica que al elevar $a$ al exponente que produce $b$ obtenemos $b$.
$$
\log_5 1 = 0, \qquad \log_7 7 = 1, \qquad \log_2 2^{10} = 10, \qquad 3^{\log_3 5} = 5.
$$
La tercera igualdad permite calcular un logaritmo en un solo paso. Así, $\log_3 \sqrt{3} = \log_3 3^{\frac{1}{2}} = \dfrac{1}{2}$.
:::

:::definizione{#logaritmi-decimali-e-naturali titolo="Logaritmo decimal y logaritmo natural"}
Hay dos bases con una notación abreviada. El **logaritmo decimal** tiene base $10$ y en este capítulo lo escribimos $\log x$, sin indicar la base. El **logaritmo natural** o neperiano tiene por base el número irracional $e = 2{,}71828\dots$, llamado número de Euler, y se representa por $\ln x$.
$$
\log 100 = 2, \qquad \log 0{,}001 = -3, \qquad \ln e = 1, \qquad \ln e^3 = 3.
$$
El logaritmo decimal de una potencia de $10$ es su exponente y permite determinar el orden de magnitud de un número. Como $e > 1$, a la base $e$ se le aplican todas las propiedades de las bases mayores que $1$.
:::

## Propiedades de los logaritmos

:::teorema{#proprieta-logaritmi titolo="Propiedades de los logaritmos"}
Si $a > 0$, $a \neq 1$, $x > 0$ y $y > 0$, para cualquier número real $k$ se cumplen las siguientes reglas.

| Logaritmo | Regla | Ejemplo |
|---|---|---|
| de un producto | $\log_a (x \cdot y) = \log_a x + \log_a y$ | $\log_2 (4 \cdot 8) = 2 + 3 = 5$ |
| de un cociente | $\log_a \dfrac{x}{y} = \log_a x - \log_a y$ | $\log_3 \dfrac{81}{3} = 4 - 1 = 3$ |
| de una potencia | $\log_a x^k = k \cdot \log_a x$ | $\log_2 8^5 = 5 \cdot 3 = 15$ |

Las reglas se deducen de las propiedades de las potencias, ya que los logaritmos son exponentes. Si $x = a^m$ y $y = a^n$, entonces $x \cdot y = a^{m+n}$. El exponente del producto es $m + n$, es decir, la suma de los dos logaritmos.

De la regla de la potencia se deducen dos casos frecuentes.
$$
\log_a \frac{1}{x} = -\log_a x, \qquad \log_a \sqrt[n]{x} = \frac{1}{n} \cdot \log_a x.
$$
Aplicando las reglas de derecha a izquierda podemos reunir varios logaritmos de la misma base en uno solo. Por ejemplo, $\log_6 4 + \log_6 9 = \log_6 36 = 2$, aunque ninguno de los dos sumandos sea un número entero.
:::

:::attenzione
El logaritmo de una suma no es, en general, la suma de los logaritmos. Con base $2$ obtenemos $\log_2 (4 + 4) = \log_2 8 = 3$, mientras que $\log_2 4 + \log_2 4 = 2 + 2 = 4$. No hay una regla que permita descomponer $\log_a (x + y)$ de esa manera.
:::

:::teorema{#cambio-di-base titolo="Cambio de base"}
Un logaritmo de base $a$ puede escribirse mediante logaritmos de otra base $c$, con $c > 0$ y $c \neq 1$, usando la fórmula
$$
\log_a b = \frac{\log_c b}{\log_c a}.
$$
Para deducir la fórmula escribimos $\log_a b = t$, es decir, $a^t = b$. Al tomar logaritmos en base $c$ en ambos miembros y aplicar la regla de la potencia obtenemos $t \cdot \log_c a = \log_c b$, de donde despejamos $t$.

Elegimos la nueva base de modo que sea fácil calcular el numerador y el denominador. Como $32$ y $8$ son potencias de $2$, pasamos a la base $2$.
$$
\log_8 32 = \frac{\log_2 32}{\log_2 8} = \frac{5}{3}.
$$
Si elegimos $c = b$, obtenemos $\log_a b = \dfrac{1}{\log_b a}$ porque $\log_b b = 1$. Por tanto, $\log_9 3 = \dfrac{1}{\log_3 9} = \dfrac{1}{2}$.
:::

:::esempio{titolo="Logaritmos obtenidos de un valor conocido"}
A partir del valor aproximado $\log 2 \approx 0{,}301$ podemos calcular otros logaritmos decimales. Como $5 = \dfrac{10}{2}$, la regla del cociente da $\log 5 = \log 10 - \log 2 \approx 1 - 0{,}301 = 0{,}699$. Como $8 = 2^3$, la regla de la potencia da $\log 8 = 3 \cdot \log 2 \approx 0{,}903$.
:::

## Función logarítmica

:::definizione{#funzione-logaritmica titolo="Función logarítmica"}
Fijada una base $a > 0$ distinta de $1$, la **función logarítmica** de base $a$ asigna a cada número $x > 0$ su logaritmo y se escribe $y = \log_a x$. La tabla recoge algunos valores de la función de base $2$.

| $x$ | $\dfrac{1}{4}$ | $\dfrac{1}{2}$ | $1$ | $2$ | $4$ | $8$ |
|---|---|---|---|---|---|---|
| $\log_2 x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |

Esta tabla se obtiene intercambiando las dos filas de la tabla de la función $y = 2^x$. En efecto, $y = \log_2 x$ equivale a $x = 2^y$. La función exponencial asigna a $3$ el número $8$ y la función logarítmica asigna a $8$ el número $3$. Por eso decimos que una es la **inversa** de la otra. El punto $(3; 8)$ pertenece a la gráfica de $y = 2^x$ y el punto $(8; 3)$ a la gráfica de $y = \log_2 x$, de modo que ambas gráficas son simétricas respecto de la recta $y = x$.

::grafico{f="2^x;x;log(x)/log(2)" uguale=1 xmin=-4 xmax=9.5 ymin=-4 ymax=9.5 punti="3,8,pieno;8,3,pieno;0,1,pieno;1,0,pieno" legenda="y = 2^x;y = x;y = \log_2 x" titolo="Los gráficos de $y = 2^x$ y $y = \log_2 x$ son simétricos respecto a la recta $y = x$: el punto $(3; 8)$ de la primera gráfica corresponde al punto $(8; 3)$ de la segunda."}
:::

:::teorema{#grafico-logaritmo titolo="Signo, crecimiento y gráfica"}
La función $y = \log_a x$ tiene las siguientes propiedades.

- Solo está definida para $x > 0$, por lo que la gráfica queda a la derecha del eje $y$. El eje $y$ es una asíntota de la gráfica.
- La gráfica pasa por el punto $(1; 0)$ porque $\log_a 1 = 0$, y también por el punto $(a; 1)$.
- Si $a > 1$, la función es creciente. El logaritmo es negativo para $0 < x < 1$ y positivo para $x > 1$.
- Si $0 < a < 1$, la función es decreciente. El logaritmo es positivo para $0 < x < 1$ y negativo para $x > 1$.

El signo se deduce de la definición. Con base $2$, para obtener un número mayor que $1$ necesitamos un exponente positivo y para obtener un número entre $0$ y $1$ necesitamos un exponente negativo. Por ejemplo, $\log_2 8 = 3$ y $\log_2 \dfrac{1}{8} = -3$.

::grafico{f="log(x)/log(2);-log(x)/log(2)" xmin=-0.6 xmax=9.4 ymin=-3.8 ymax=3.8 punti="1,0,pieno;2,1,pieno;4,2,pieno;8,3,pieno;2,-1,pieno;4,-2,pieno;8,-3,pieno" legenda="y = \log_2 x;y = \log_{\frac{1}{2}} x" titolo="Los gráficos de $y = \log_2 x$, creciente, y $y = \log_{\frac{1}{2}} x$, decreciente: ambos pasan por el punto $(1; 0)$ y se encuentran a la derecha del eje $y$"}
:::

:::teorema{#confronto-logaritmi titolo="Igualdad y comparación de logaritmos de la misma base"}
Para $x > 0$ y $y > 0$, dos logaritmos de la misma base son iguales si y solo si tienen el mismo argumento.
$$
\log_a x = \log_a y \quad\Longleftrightarrow\quad x = y.
$$
Al igual que en las potencias, el sentido de las desigualdades depende de la base.
$$
\begin{aligned}
&\text{si } a > 1 && \log_a x < \log_a y \quad\Longleftrightarrow\quad x < y\\[6pt]
&\text{si } 0 < a < 1 && \log_a x < \log_a y \quad\Longleftrightarrow\quad x > y
\end{aligned}
$$
Con base $3$ se cumple $\log_3 5 < \log_3 7$. Con base $\dfrac{1}{2}$ se cumple $\log_{\frac{1}{2}} 5 > \log_{\frac{1}{2}} 7$.

La comparación también permite estimar un logaritmo que no es entero. Como $8 < 10 < 16$, es decir, $2^3 < 10 < 2^4$, el número $\log_2 10$ está entre $3$ y $4$.
:::

## Ecuaciones e inecuaciones exponenciales

:::teorema{#equazioni-esponenziali titolo="Ecuaciones exponenciales de la misma base"}
En una **ecuación exponencial** la incógnita aparece en el exponente de una potencia. Si expresamos ambos miembros como potencias de la misma base, la ecuación equivale a la igualdad de los exponentes. En la ecuación $4^x = 8^{x-1}$ las bases $4$ y $8$ son potencias de $2$.
$$
\begin{aligned}
\left(2^2\right)^x &= \left(2^3\right)^{x-1}\\[6pt]
2^{2x} &= 2^{3x-3}\\[6pt]
2x &= 3x - 3\\[6pt]
x &= 3
\end{aligned}
$$
Al comprobar obtenemos $4^3 = 64$ y $8^{2} = 64$. Una ecuación como $3^x = -9$ no tiene solución porque una potencia de base positiva es siempre positiva.
:::

:::teorema{#sostituzione-esponenziale titolo="Ecuaciones que se resuelven por sustitución"}
Cuando aparecen $a^x$ y $a^{2x} = \left(a^x\right)^2$, sustituimos $a^x$ por una nueva incógnita $t$. Obtenemos una ecuación de segundo grado en $t$ que resolvemos como se explica en el capítulo sobre ecuaciones. Como $t = a^x$ representa una potencia de base positiva, solo admitimos valores $t > 0$. En la ecuación $4^x - 2^x - 12 = 0$ hacemos el cambio $t = 2^x$, de modo que $4^x = \left(2^x\right)^2 = t^2$.
$$
\begin{aligned}
t^2 - t - 12 &= 0\\[6pt]
(t - 4)(t + 3) &= 0\\[6pt]
t = 4 \quad &\text{o} \quad t = -3
\end{aligned}
$$
Descartamos $t = -3$ porque $2^x$ nunca es negativo. De $2^x = 4$ se deduce $x = 2$, la única solución.

Si los exponentes se diferencian en una constante, podemos resolver la ecuación sacando factor común. En $2^{x+1} + 2^x = 24$ escribimos $2^{x+1} = 2 \cdot 2^x$ y obtenemos $2^x \cdot (2 + 1) = 24$. De ahí se deduce que $2^x = 8$ y $x = 3$.
:::

:::teorema{#equazioni-esponenziali-con-logaritmi titolo="Ecuaciones que se resuelven con logaritmos"}
Cuando no podemos escribir ambos miembros como potencias de una misma base, expresamos la solución con un logaritmo. Para $a > 0$, $a \neq 1$ y $b > 0$, por definición de logaritmo se cumple
$$
a^x = b \quad\Longleftrightarrow\quad x = \log_a b.
$$
La ecuación $2^x = 7$ tiene la solución $x = \log_2 7$, un número entre $2$ y $3$ porque $4 < 7 < 8$. Antes de tomar logaritmos aislamos la potencia. De $3 \cdot 5^x = 60$ se obtiene $5^x = 20$, por lo que $x = \log_5 20$.

El cambio de base permite escribir la solución con logaritmos decimales. Así, $\log_2 7 = \dfrac{\log 7}{\log 2}$.
:::

:::teorema{#disequazioni-esponenziali titolo="Inecuaciones exponenciales"}
Para resolver una **inecuación exponencial** expresamos ambos miembros como potencias de una misma base y pasamos a comparar sus exponentes.

- Si la base es mayor que $1$, mantenemos el sentido de la desigualdad.
- Si la base está entre $0$ y $1$, invertimos el sentido de la desigualdad.

En la inecuación $2^{x-1} > 8$, la base $2$ es mayor que $1$.
$$
\begin{aligned}
2^{x-1} &> 2^3\\[6pt]
x - 1 &> 3\\[6pt]
x &> 4
\end{aligned}
$$
En la inecuación $\left(\dfrac{1}{3}\right)^x > 9$, la base es menor que $1$ y se cumple $9 = \left(\dfrac{1}{3}\right)^{-2}$.
$$
\begin{aligned}
\left(\frac{1}{3}\right)^x &> \left(\frac{1}{3}\right)^{-2}\\[6pt]
x &< -2
\end{aligned}
$$
Si uno de los miembros es negativo o nulo y el otro es una potencia de base positiva, basta con comparar sus signos. La inecuación $2^x > -1$ se cumple para todo $x$ real y la inecuación $2^x < 0$ no tiene solución porque $2^x$ es siempre positivo.
:::

## Ecuaciones e inecuaciones logarítmicas

:::teorema{#equazioni-logaritmiche titolo="Ecuaciones logarítmicas"}
En una **ecuación logarítmica** la incógnita aparece en el argumento de un logaritmo. Llamamos $A(x)$ y $B(x)$ a dos expresiones que contienen la incógnita. Para resolver la ecuación seguimos tres pasos.

1. Escribimos las condiciones de existencia. Cada argumento debe ser mayor que cero.
2. Reducimos la ecuación a la forma $\log_a A(x) = k$, equivalente a $A(x) = a^k$, o a la forma $\log_a A(x) = \log_a B(x)$, equivalente a $A(x) = B(x)$.
3. Aceptamos solo las soluciones que cumplen todas las condiciones de existencia.

En la ecuación $\log_2 (x - 1) = 3$, la condición de existencia es $x > 1$. Por definición de logaritmo obtenemos $x - 1 = 2^3 = 8$, de donde $x = 9$, que cumple la condición.

En la ecuación $\log_2 x + \log_2 (x - 2) = 3$, las condiciones de existencia son
$$
\begin{cases} x > 0\\ x - 2 > 0 \end{cases} \quad\Longleftrightarrow\quad x > 2.
$$
Aplicando la regla del producto expresamos el primer miembro como un solo logaritmo.
$$
\begin{aligned}
\log_2 \left[x \cdot (x - 2)\right] &= 3\\[6pt]
x^2 - 2x &= 8\\[6pt]
(x - 4)(x + 2) &= 0\\[6pt]
x = 4 \quad &\text{o} \quad x = -2
\end{aligned}
$$
Descartamos $x = -2$ porque incumple la condición $x > 2$. Al sustituirlo en la ecuación obtendríamos $\log_2 (-2)$, que no existe. La única solución es $x = 4$.
:::

:::teorema{#disequazioni-logaritmiche titolo="Inecuaciones logarítmicas"}
En una **inecuación logarítmica** las condiciones de existencia y la inecuación entre los argumentos deben cumplirse a la vez, así que las reunimos en un sistema. Al pasar de los logaritmos a los argumentos mantenemos el sentido de la desigualdad si la base es mayor que $1$ y lo invertimos si la base está entre $0$ y $1$.

En la inecuación $\log_3 (x - 1) < 2$ escribimos $2 = \log_3 9$. La base $3$ es mayor que $1$, por lo que
$$
\begin{cases} x - 1 > 0\\ x - 1 < 9 \end{cases} \quad\Longleftrightarrow\quad 1 < x < 10.
$$
En la inecuación $\log_{\frac{1}{2}} x > -3$ escribimos $-3 = \log_{\frac{1}{2}} 8$ porque $\left(\dfrac{1}{2}\right)^{-3} = 8$. Como la base es menor que $1$, invertimos el sentido de la desigualdad.
$$
\begin{cases} x > 0\\ x < 8 \end{cases} \quad\Longleftrightarrow\quad 0 < x < 8.
$$
:::

:::attenzione
Si omitimos la condición de existencia, el conjunto obtenido incluye valores para los que el logaritmo no está definido. De la inecuación $x - 1 < 9$ por sí sola obtendríamos $x < 10$, que incluye $x = 0$. Para ese valor el argumento de $\log_3 (x - 1)$ vale $-1$ y el logaritmo no existe.
:::

## Capitalización compuesta, crecimiento y reducción a la mitad

:::definizione{#capitalizzazione-composta titolo="Capitalización compuesta"}
Un capital $C$ es una cantidad de dinero invertida. El **tipo de interés** anual $i$ es la fracción del capital que recibimos como interés al cabo de un año. Con $i = 5\% = 0{,}05$, un capital de $1\,000$ euros genera $50$ euros en un año. En la **capitalización compuesta** los intereses de cada año se añaden al capital y a su vez generan intereses al año siguiente. Cada año el importe se multiplica por el factor $1 + i$ y después de $n$ años asciende a
$$
M = C \cdot (1 + i)^n.
$$
La cantidad $M$ se llama **montante** o capital final. Un capital de $1\,000$ euros al $5\%$ anual, al cabo de $2$ años, da
$$
M = 1\,000 \cdot 1{,}05^2 = 1\,000 \cdot 1{,}1025 = 1\,102{,}50 \text{ euro}.
$$
Si cada año calculáramos los intereses solo sobre el capital inicial, obtendríamos $1\,000 + 2 \cdot 50 = 1\,100$ euros. La diferencia de $2{,}50$ euros son los intereses que han generado durante el segundo año los $50$ euros del primero. La fórmula es un caso de variaciones porcentuales sucesivas, en las que los factores de variación se multiplican.
:::

:::teorema{#crescita-e-decrescita-esponenziale titolo="Crecimiento y decrecimiento exponenciales"}
Una magnitud de valor inicial $Q_0$ que varía en el mismo porcentaje $r$ en cada período tiene, tras $t$ períodos, el valor
$$
Q(t) = Q_0 \cdot (1 + r)^t.
$$
La tasa $r$ es positiva cuando hay crecimiento y negativa cuando hay disminución. La base $1 + r$ es mayor que $1$ en el primer caso y está entre $0$ y $1$ en el segundo. La función es creciente en el primero y decreciente en el segundo.

Para una máquina que cuesta $10\,000$ euros y pierde cada año el $20\%$ de su valor tenemos $r = -0{,}20$ y base $0{,}8$. Tras $3$ años vale
$$
10\,000 \cdot 0{,}8^3 = 10\,000 \cdot 0{,}512 = 5\,120 \text{ euro}.
$$
La pérdida en euros varía de un año a otro porque el $20\%$ se calcula sobre un valor cada vez menor. La pérdida es de $2\,000$ euros el primer año, $1\,600$ euros el segundo y $1\,280$ euros el tercero.
:::

:::teorema{#tempo-di-raddoppio titolo="Tiempo de duplicación y de reducción a la mitad"}
El **tiempo de duplicación** de una magnitud que crece a una tasa $r$ por período es el número $t$ de períodos que tarda en alcanzar el doble de su valor inicial. Al dividir por $Q_0$ ambos miembros de $Q_0 \cdot (1 + r)^t = 2 \cdot Q_0$ obtenemos la ecuación exponencial $(1 + r)^t = 2$, cuya solución es
$$
t = \log_{1+r} 2 = \frac{\log 2}{\log (1 + r)}.
$$
En el resultado no aparece el valor inicial $Q_0$, por lo que el tiempo de duplicación depende solo de la tasa. A un tipo anual del $5\%$, un capital se duplica en $\dfrac{\log 2}{\log 1{,}05} \approx 14{,}2$ años.

Una magnitud que se duplica cada $T$ períodos vale $Q_0 \cdot 2^{\frac{t}{T}}$ al cabo de $t$ períodos, ya que el exponente $\dfrac{t}{T}$ representa el número de duplicaciones. Del mismo modo, el **tiempo de reducción a la mitad** $T$ es el tiempo que tarda la magnitud en alcanzar la mitad de su valor. En este caso la magnitud vale
$$
Q(t) = Q_0 \cdot \left(\frac{1}{2}\right)^{\frac{t}{T}}.
$$
Un bien de $8\,000$ euros cuyo valor se reduce a la mitad cada $4$ años experimenta en $12$ años $\dfrac{12}{4} = 3$ reducciones a la mitad. Por tanto, después de $12$ años vale $8\,000 \cdot \dfrac{1}{8} = 1\,000$ euros.

::grafico{curve="t,8*(1/2)^(t/4),0,17" xmin=-2 xmax=17.5 ymin=-0.8 ymax=9.2 nomi="t,V" punti="0,8,pieno;4,4,pieno;8,2,pieno;12,1,pieno;16,0.5,pieno" segmenti="4,0,4,4;0,4,4,4;8,0,8,2;0,2,8,2;12,0,12,1;0,1,12,1" legenda="V = 8 \cdot \left(\dfrac{1}{2}\right)^{\frac{t}{4}}" titolo="Valor $V$ del bien, en miles de euros, después de $t$ años: cada $4$ años el valor se reduce a la mitad y pasa de $8$ a $4$, a $2$, a $1$"}
:::

:::esempio{titolo="Cálculo del número de años"}
Un capital de $2\,000$ euros invertido al $10\%$ anual compuesto alcanza $2\,420$ euros al cabo de $n$ años. La fórmula del montante da $2\,000 \cdot 1{,}1^n = 2\,420$, de donde $1{,}1^n = \dfrac{2\,420}{2\,000} = 1{,}21$. Como $1{,}1^2 = 1{,}21$, resulta $n = 2$. Si el segundo miembro no es una potencia conocida de la base, expresamos el número de años mediante logaritmos. De $1{,}1^n = 1{,}5$ obtenemos $n = \dfrac{\log 1{,}5}{\log 1{,}1}$.
:::

## Métodos rápidos para preguntas de opción múltiple

:::esempio{titolo="Potencias que deben reconocerse"}
Para calcular un logaritmo o resolver una ecuación exponencial conviene reconocer un número como potencia de una base. La tabla recoge algunas potencias de $2$, de $3$ y de $5$.

| Base | Potencias |
|---|---|
| $2$ | $2^4 = 16$, $2^5 = 32$, $2^6 = 64$, $2^7 = 128$, $2^8 = 256$, $2^{10} = 1024$ |
| $3$ | $3^3 = 27$, $3^4 = 81$, $3^5 = 243$ |
| $5$ | $5^3 = 125$, $5^4 = 625$ |
:::

:::esempio{titolo="Comprobación de un logaritmo mediante su definición"}
Para comprobar una igualdad $\log_a b = c$ calculamos la potencia $a^c$. La igualdad $\log_{\frac{1}{2}} 8 = -3$ es verdadera porque $\left(\dfrac{1}{2}\right)^{-3} = 2^3 = 8$. La igualdad $\log_{\frac{1}{2}} 8 = 3$ es falsa porque $\left(\dfrac{1}{2}\right)^{3} = \dfrac{1}{8}$.
:::

:::esempio{titolo="Comprobación de las respuestas por sustitución"}
Si las opciones de respuesta son números enteros, podemos comprobar cada uno sustituyéndolo en la ecuación. En $3^{x+1} + 3^x = 36$, el valor $x = 2$ da $3^3 + 3^2 = 27 + 9 = 36$ y es solución. El valor $x = 3$ da $81 + 27 = 108$ y no es solución.
:::

:::esempio{titolo="Condiciones de existencia antes de los cálculos"}
En las ecuaciones e inecuaciones logarítmicas, las condiciones de existencia permiten descartar algunas opciones antes de calcular. En la ecuación $\log_2 (x - 3) + \log_2 (x - 1) = 3$ ambos argumentos son positivos para $x > 3$. Entre las opciones $x = -1$, $x = 2$, $x = 3$ y $x = 5$, solo $x = 5$ cumple la condición. La sustitución lo confirma porque $\log_2 2 + \log_2 4 = 1 + 2 = 3$.
:::

:::esempio{titolo="Paso a una base mayor que 1"}
Si la base de una potencia o de un logaritmo está entre $0$ y $1$, podemos usar la base recíproca, que es mayor que $1$.
$$
\left(\frac{1}{a}\right)^x = a^{-x}, \qquad \log_{\frac{1}{a}} x = -\log_a x.
$$
Tras este paso la base de la inecuación es mayor que $1$. Al multiplicar ambos miembros por $-1$ se invierte el sentido de la desigualdad. La inecuación $\log_{\frac{1}{2}} x > -3$ se convierte en $-\log_2 x > -3$, es decir, $\log_2 x < 3$, por lo que $0 < x < 8$.
:::

:::esempio{titolo="Estimación de un logaritmo entre dos enteros"}
Podemos situar un logaritmo no entero entre dos enteros consecutivos comparando el argumento con las potencias de la base. Para $\log_3 50$ se cumple $27 < 50 < 81$, es decir, $3^3 < 50 < 3^4$, así que $\log_3 50$ está entre $3$ y $4$. De las opciones $2{,}1$, $3{,}56$, $4{,}2$ y $16{,}7$, solo $3{,}56$ está entre $3$ y $4$.
:::
