---
titolo: "Potencias, exponenciales y logaritmos"
sommario: "Propiedades de las potencias y las raíces, notación científica, comparación de potencias, funciones exponenciales y logarítmicas y ecuaciones e inecuaciones exponenciales y logarítmicas del TIEC."
---

## Potencias con exponentes enteros

:::definizione{#potenza titolo="Potencias con exponentes enteros positivos"}
Dado un número real $a$ y un número natural $n \geq 1$, la **potencia** $a^n$ es el producto de $n$ factores, cada uno igual a $a$:
$$
a^n = \underbrace{a \cdot a \cdot \ldots \cdot a}_{n \text{ factores}} .
$$
El número $a$ se llama **base** y el $n$ se llama **exponente**. Por ejemplo, $2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$ y $(-3)^3 = (-3) \cdot (-3) \cdot (-3) = -27$. Una potencia con una base negativa es positiva si el exponente es par y negativa si el exponente es impar, porque cada par de factores negativos tiene un producto positivo. $(-2)^4 = 16$, mientras que $(-2)^5 = -32$.
:::

:::definizione{#esponente-zero-e-negativo titolo="Exponente cero y exponentes negativos"}
Para cada número real $a \neq 0$ y por cada número natural $n$, definimos
$$
a^0 = 1,
\qquad
a^{-n} = \frac{1}{a^n} .
$$
Estas dos definiciones aseguran que las reglas para las potencias también se mantengan para estos exponentes. El cociente $\dfrac{a^3}{a^3}$ es igual a $1$, y restando los exponentes da $a^{3-3} = a^0$. Por tanto, $a^0$ debe ser igual a $1$. Un exponente negativo da el recíproco de la potencia correspondiente:
$$
2^{-3} = \frac{1}{2^3} = \frac{1}{8},
\qquad
\left( \frac{2}{5} \right)^{-2} = \left( \frac{5}{2} \right)^{2} = \frac{25}{4} .
$$
Un signo menos en el exponente no invierte el signo del resultado. $2^{-3}$ es positivo.
:::

:::teorema{#proprieta-potenze titolo="Propiedades de las potencias"}
Las siguientes identidades se mantienen para dos números reales $a$, $b$ distintos de cero y dos enteros $m$, $n$.

- Producto de potencias con la misma base: $a^m \cdot a^n = a^{m+n}$.
- Cociente de potencias con la misma base: $\dfrac{a^m}{a^n} = a^{m-n}$.
- Potencia de una potencia: $\left(a^m\right)^n = a^{m \cdot n}$.
- Potencia de un producto y de un cociente: $(a\,b)^n = a^n\, b^n$ y $\left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n}$.

Las reglas siguen contando los factores. En $a^3 \cdot a^2$ hay $3 + 2 = 5$ factores iguales a $a$, y en $\left(a^3\right)^2$ hay dos grupos de $3$ factores, para un total de $6$. Las reglas simplifican las expresiones al permitirnos escribir todos los números como potencias de la misma base:
$$
\frac{4^3 \cdot 8}{2^5} = \frac{2^6 \cdot 2^3}{2^5} = 2^{6 + 3 - 5} = 2^4 = 16 .
$$
:::

:::attenzione
*No* hay una regla para una suma de potencias análoga a la regla del producto. Por ejemplo, $2^3 + 2^3 = 16$, mientras que $2^{3+3} = 64$. Podemos simplificar una suma de potencias iguales factorizando, como en $2^3 + 2^3 = 2 \cdot 2^3 = 2^4$, y de manera similar $5^{8} + 5^{8} + 5^{8} + 5^{8} + 5^{8} = 5 \cdot 5^{8} = 5^{9}$.

Los siguientes pares de expresiones también representan números diferentes:
- Se tiene $-2^2 = -4$ porque el exponente se aplica solo a $2$, mientras que $(-2)^2 = 4$.
- Se deduce que $\left(2^3\right)^2 = 2^6 = 64$, mientras que $2^{3^2} = 2^9 = 512$, porque en la segunda expresión se calcula primero el exponente $3^2 = 9$.
:::

## Raíces y potencias con exponentes racionales

:::definizione{#radice titolo="La raíz enésima"}
Sea el $n \geq 2$ un número natural. Para $a \geq 0$, la **raíz de índice $n$** de $a$, que se escribe $\sqrt[n]{a}$, es el único número $b \geq 0$ tal que $b^n = a$. El número $n$ se llama **índice** de la raíz. Para $n = 2$, escribimos $\sqrt{a}$. Por ejemplo, $\sqrt[3]{8} = 2$ porque $2^3 = 8$, y $\sqrt[4]{81} = 3$ porque $3^4 = 81$. Una raíz recupera la base cuando se conocen la potencia y el exponente.

- Si $n$ es impar, la raíz también se define para $a < 0$ y es negativa: $\sqrt[3]{-27} = -3$.
- Si $n$ es par y $a < 0$, la raíz no existe en los números reales, porque una potencia con un exponente par nunca es negativa.

Por el mismo motivo, $\sqrt{x^2} = |x|$. Por ejemplo, $\sqrt{(-5)^2} = \sqrt{25} = 5$.
:::

:::definizione{#esponente-razionale titolo="Potencias con exponentes fraccionarios"}
Para $a > 0$ y dos enteros $m$ y $n$ con $n \geq 2$, definimos
$$
a^{\frac{m}{n}} = \sqrt[n]{a^m} = \left( \sqrt[n]{a} \right)^m .
$$
Esta definición preserva las reglas para las potencias. Dado que $\left( a^{\frac{1}{n}} \right)^n = a^{\frac{1}{n} \cdot n} = a$, el número $a^{\frac{1}{n}}$ debe ser la raíz $n$ de $a$. El cálculo es más corto si tomamos la raíz primero y luego la elevamos a la potencia requerida:
$$
8^{\frac{2}{3}} = \left( \sqrt[3]{8} \right)^2 = 2^2 = 4,
\qquad
16^{-\frac{3}{4}} = \frac{1}{\left( \sqrt[4]{16} \right)^3} = \frac{1}{2^3} = \frac{1}{8} .
$$
Escribir raíces como potencias nos permite usar las reglas para las potencias para todos los cálculos que involucran raíces.
:::

:::teorema{#proprieta-radici titolo="Reglas para las raíces"}
Para $a, b > 0$ y números naturales $n, k \geq 2$, se mantienen las siguientes identidades.

- Raíz de un producto y de un cociente: $\sqrt[n]{a\,b} = \sqrt[n]{a}\,\sqrt[n]{b}$ y $\sqrt[n]{\dfrac{a}{b}} = \dfrac{\sqrt[n]{a}}{\sqrt[n]{b}}$.
- Raíz de una raíz: $\sqrt[k]{\sqrt[n]{a}} = \sqrt[k \cdot n]{a}$.
- Multiplicar el índice y el exponente por el mismo factor: $\sqrt[n]{a^m} = \sqrt[n \cdot k]{a^{m \cdot k}}$.

Estas son las reglas para las potencias escritos con exponentes fraccionarios. Por ejemplo, $\sqrt[3]{\sqrt{a}} = \left( a^{\frac{1}{2}} \right)^{\frac{1}{3}} = a^{\frac{1}{6}} = \sqrt[6]{a}$. Se pueden utilizar para simplificar las raíces y multiplicar las raíces con diferentes índices:
$$
\sqrt{12} = \sqrt{4 \cdot 3} = 2\sqrt{3},
\qquad
\sqrt{2} \cdot \sqrt[3]{2} = 2^{\frac{1}{2} + \frac{1}{3}} = 2^{\frac{5}{6}} = \sqrt[6]{32} .
$$
:::

:::attenzione
La raíz de una suma *no* es la suma de las raíces. Por ejemplo, $\sqrt{9 + 16} = \sqrt{25} = 5$, mientras que $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$.
:::

## Notación científica y comparación de potencias

:::definizione{#notazione-scientifica titolo="Notación científica"}
Un número positivo se escribe en **notación científica** cuando tiene la forma
$$
k \cdot 10^n
\qquad\text{con}\qquad
1 \leq k < 10
\quad\text{y}\quad
n \text{ es entero} .
$$
El coeficiente $k$ tiene solo un dígito antes del coma decimal, y ese dígito es distinto de cero. El exponente $n$ nos dice cuántos lugares mover el coma decimal. Por ejemplo, $45\,000 = 4{,}5 \cdot 10^4$ y $0{,}0032 = 3{,}2 \cdot 10^{-3}$. Esta notación se utiliza para escribir números muy grandes o muy pequeños y calcular usando las reglas para potencias, tratando los coeficientes y las potencias de $10$ por separado:
$$
\frac{3{,}6 \cdot 10^{9}}{1{,}2 \cdot 10^{4}} = \frac{3{,}6}{1{,}2} \cdot 10^{9-4} = 3 \cdot 10^{5} .
$$
:::

:::osservazione{#riduzione-notazione-scientifica titolo="Ajuste del coeficiente al intervalo de 1 a 10"}
Después de la multiplicación o división, el coeficiente puede ser menor que $1$ o mayor que o igual a $10$. En este caso, mueva el coma decimal en el coeficiente y ajuste el exponente. Aumente en $1$ por cada lugar que el punto se mueve a la izquierda y disminuirlo en $1$ por cada lugar que se mueve a la derecha. Por ejemplo,
$$
(4 \cdot 10^{5}) \cdot (5 \cdot 10^{-2}) = 20 \cdot 10^{3} = 2 \cdot 10^{4},
\qquad
\frac{2 \cdot 10^{6}}{5 \cdot 10^{2}} = 0{,}4 \cdot 10^{4} = 4 \cdot 10^{3} .
$$
El valor del número no cambia porque el coeficiente se divide por $10$ y la potencia se multiplica por $10$, o viceversa.
:::

:::teorema{#confronto-potenze titolo="Comparación de potencias"}
Las potencias con bases positivas y exponentes positivos pueden compararse directamente en dos casos.

- Con la misma base $a > 1$, el exponente mayor proporciona la mayor potencia, y, por tanto, $3^{12} > 3^{10}$. Si la base está entre $0$ y $1$, el orden se invierte: $\left( \dfrac{1}{2} \right)^{5} < \left( \dfrac{1}{2} \right)^{3}$.
- Con el mismo exponente $n > 0$, la base más grande proporciona la mayor potencia, y, por tanto, $5^{7} > 4^{7}$.

Cuando las bases y los exponentes difieren, las reglas de las potencias nos permiten reducir la comparación a uno de estos dos casos. Para comparar $2^{30}$ y $3^{20}$, escriba ambas potencias con el exponente $10$:
$$
2^{30} = \left( 2^3 \right)^{10} = 8^{10},
\qquad
3^{20} = \left( 3^2 \right)^{10} = 9^{10},
$$
$2^{30} < 3^{20}$. Para comparar $4^{15}$ y $8^{11}$, escriba ambas potencias con la base $2$, obteniendo $4^{15} = 2^{30}$ y $8^{11} = 2^{33}$. Por tanto, $4^{15} < 8^{11}$.
:::

## La función exponencial

:::definizione{#funzione-esponenziale titolo="La función exponencial"}
Para un número real fijo $a > 0$ con $a \neq 1$, la **función exponencial** con base $a$ es
$$
y = a^x ,
$$
Por cada real $x$. La base debe ser positiva porque para $a < 0$ potencias como $a^{\frac{1}{2}}$ son indefinidos sobre los reales. También debe ser diferente de $1$ porque $1^x = 1$ por cada $x$. Para cada base admisible, el gráfico tiene tres propiedades.

- Pasa por $(0;1)$, dado que $a^0 = 1$, y también a través de $(1;a)$.
- Se encuentra completamente por encima del eje $x$ porque $a^x > 0$ para todos $x$.
- En un extremo del gráfico, la curva se aproxima al eje $x$ sin tocarlo, y, por tanto, el eje $x$ es una **asíntota horizontal**.

La función exponencial describe las cantidades que se multiplican por el mismo factor en intervalos de tiempo iguales. Una inversión que crece a $10\%$ por año, con el interés agregado al principal cada año, se multiplica por $1{,}1$ cada año. Por tanto, una inversión inicial de $C$ vale $C \cdot 1{,}1^{x}$ después de $x$ años.
:::

:::teorema{#monotonia-esponenziale titolo="Funciones exponenciales crecientes y decrecientes"}
La función $y = a^x$ está aumentando o disminuyendo dependiendo de su base.

- Si $a > 1$, la función es **creciente**: un exponente más grande da una potencia más grande.
- Si $0 < a < 1$, la función es **decreciente**: un exponente mayor da una potencia menor.

En ambos casos, la función toma diferentes valores en diferentes puntos, por lo que
$$
a^{u} = a^{v} \iff u = v .
$$
Los gráficos de $y = 2^x$ y $y = \left( \dfrac{1}{2} \right)^x$ son reflexiones entre sí a través del eje $y$ porque $\left( \dfrac{1}{2} \right)^x = 2^{-x}$. Estas dos propiedades nos permiten resolver ecuaciones exponenciales y inecuaciones.

::grafico{f="2^x;0.5^x" xmin=-3.5 xmax=3.5 ymin=-0.5 ymax=9 punti="0,1,pieno;1,2,pieno;-1,2,pieno" asintoti="y=0" legenda="y = 2^x;y = \left(\frac{1}{2}\right)^x" titolo="$y = 2^x$ es creciente y $y = \left(\dfrac{1}{2}\right)^x$ es decreciente. Ambas gráficas pasan por $(0;1)$ y son simétricas respecto del eje $y$"}

:::

:::osservazione{#confronto-basi titolo="Comparación de funciones exponenciales con diferentes bases"}
Si es $1 < a < b$, entonces $a^x < b^x$ para $x > 0$ y $a^x > b^x$ para $x < 0$, mientras que para $x = 0$ ambas potencias son iguales a $1$. Por ejemplo, $2^{3} = 8 < 27 = 3^{3}$, mientras que $2^{-1} = \dfrac{1}{2}$ es mayor que $3^{-1} = \dfrac{1}{3}$. Esta es la regla para comparar potencias con el mismo exponente, como se ve en el gráfico. A la derecha del eje $y$, el gráfico de $3^x$ se encuentra por encima del de $2^x$, y a la izquierda se encuentra por debajo.

::grafico{f="2^x;3^x" xmin=-3.5 xmax=3 ymin=-0.5 ymax=9 punti="0,1,pieno;1,2,pieno;1,3,pieno" segmenti="1,0,1,3" asintoti="y=0" legenda="y = 2^x;y = 3^x" titolo="Para $x > 0$, la gráfica de $y = 3^x$ está por encima de la de $y = 2^x$. Para $x < 0$ queda por debajo"}

:::

## Logaritmos

:::definizione{#logaritmo titolo="Logaritmos"}
Vamos $a > 0$ con $a \neq 1$, y vamos $b > 0$. El **logaritmo de $b$ en base $a$**, que se escribe $\log_a b$, es el exponente al que hay que elevar $a$ para obtener $b$.
$$
\log_a b = c \iff a^c = b .
$$
El número $a$ se llama **base** y el $b$ **argumento**. Por ejemplo, $\log_2 8 = 3$ porque $2^3 = 8$, $\log_{10} 0{,}01 = -2$ porque $10^{-2} = 0{,}01$ y $\log_3 \sqrt{3} = \dfrac{1}{2}$ porque $3^{\frac{1}{2}} = \sqrt{3}$. Un logaritmo nos permite encontrar un exponente desconocido. La ecuación $2^x = 8$ tiene la solución $x = 3$, que se puede encontrar mentalmente. La ecuación $2^x = 5$ tiene la solución $x = \log_2 5$, un número entre $2$ y $3$ porque $2^2 < 5 < 2^3$.
:::

:::teorema{#condizioni-esistenza-logaritmo titolo="Condiciones para definir un logaritmo"}
El logaritmo $\log_a b$ se define si y solo si se cumplen simultáneamente las tres condiciones siguientes:
$$
\begin{cases}
b > 0 \\
a > 0 \\
a \neq 1
\end{cases}
$$
La condición en el argumento se deriva del hecho de que una potencia con una base positiva siempre es positivo. Por tanto, ningún exponente puede dar $0$ o un número negativo, y, por tanto, $\log_2 0$ y $\log_2 (-4)$ no están definidos. En ecuaciones y inecuaciones, el argumento a menudo contiene lo desconocido, y la condición del dominio se convierte en una inecuación. Por ejemplo, $\log_3 (x - 2)$ se define cuando $x - 2 > 0$, o $x > 2$.
:::

:::teorema{#valori-notevoli-logaritmo titolo="Valores especiales de logaritmos"}
Para cada base $a > 0$ con $a \neq 1$, se mantienen las siguientes identidades:
$$
\log_a 1 = 0,
\qquad
\log_a a = 1,
\qquad
\log_a a^n = n,
\qquad
a^{\log_a b} = b \quad (b > 0) .
$$
Las tres primeras igualdades expresan $a^0 = 1$, $a^1 = a$ y $a^n = a^n$ en forma logarítmica. El último dice que $\log_a b$ es precisamente el exponente al que elevamos $a$ para obtener $b$. Estas identidades nos permiten evaluar mentalmente los logaritmos cuando el argumento es una potencia de la base:
$$
\log_5 125 = \log_5 5^3 = 3,
\qquad
\log_2 \frac{1}{16} = \log_2 2^{-4} = -4,
\qquad
\log_{\frac{1}{3}} 9 = -2 ,
$$
donde el último valor se deriva de $\left( \dfrac{1}{3} \right)^{-2} = 3^2 = 9$.
:::

:::definizione{#funzione-logaritmica titolo="La función logarítmica"}
Para $a > 0$ con $a \neq 1$, la **función logarítmica** $y = \log_a x$ se define para $x > 0$. Su gráfico es el reflejo del gráfico de $y = a^x$ a través de la recta $y = x$, dado que el punto $(u;v)$ se encuentra en el gráfico de $y = a^x$ si y solo si el punto $(v;u)$ se encuentra en el gráfico de $y = \log_a x$. Las propiedades del logaritmo se derivan de las de la función exponencial.

- El gráfico pasa a través de $(1;0)$ y $(a;1)$ y se encuentra completamente a la derecha del eje $y$. El eje $y$ es una **asíntota vertical**.
- Si es $a > 1$, la función aumenta. Si es $0 < a < 1$, está disminuyendo.
- Si es $a > 1$, el logaritmo es negativo para $0 < x < 1$ y positivo para $x > 1$. Si se produce $0 < a < 1$, los signos se invierten.

El signo de un logaritmo puede ser encontrado sin evaluarlo. Por ejemplo, $\log_3 0{,}5 < 0$ porque la base es mayor que $1$ y el argumento es menor que $1$, mientras que $\log_{\frac{1}{2}} 5 < 0$ porque la base es menor que $1$ y el argumento es mayor que $1$.

::grafico{f="2^x;log(x)/log(2);x" xmin=-3 xmax=6 ymin=-3 ymax=6 uguale=1 punti="0,1,pieno;1,0,pieno;1,2,pieno;2,1,pieno" legenda="y = 2^x;y = \log_2 x;y = x" titolo="La gráfica de $y = \log_2 x$ es simétrica a la de $y = 2^x$ respecto de la recta $y = x$ y el punto $(1;2)$ se corresponde con $(2;1)$."}

::grafico{f="log(x)/log(2);log(x)/log(0.5)" xmin=-0.5 xmax=8.5 ymin=-3.5 ymax=3.5 punti="1,0,pieno;2,1,pieno;2,-1,pieno" asintoti="x=0" legenda="y = \log_2 x;y = \log_{\frac{1}{2}} x" titolo="$y = \log_2 x$ es creciente y $y = \log_{\frac{1}{2}} x$ es decreciente. Ambas funciones están definidas para $x > 0$ y valen $0$ en $x = 1$"}

:::

## Propiedades de los logaritmos

:::teorema{#proprieta-logaritmi titolo="Propiedades de los logaritmos"}
Las siguientes identidades se mantienen para cualquier base $a > 0$ con $a \neq 1$, cualesquiera argumentos $b > 0$ y $c > 0$, y cualquier exponente real $n$.

- Logaritmo de un producto: $\log_a (b\,c) = \log_a b + \log_a c$.
- Logaritmo de un cociente: $\log_a \dfrac{b}{c} = \log_a b - \log_a c$.
- Logaritmo de una potencia: $\log_a b^n = n \log_a b$.

Estas son las reglas para las potencias expresados en términos de exponentes. Si $b = a^u$ y $c = a^v$, entonces $b\,c = a^{u+v}$, y, por tanto, el exponente del producto es la suma de los exponentes. Estas reglas nos permiten combinar varios logaritmos con la misma base en uno:
$$
\log_6 4 + \log_6 9 = \log_6 36 = 2,
\qquad
\log_2 40 - \log_2 5 = \log_2 8 = 3,
\qquad
\log_3 \sqrt[4]{27} = \frac{1}{4} \log_3 27 = \frac{3}{4} .
$$
:::

:::attenzione
El logaritmo de una suma *no* es la suma de los logaritmos. Por ejemplo, $\log_2 (4 + 4) = \log_2 8 = 3$, mientras que $\log_2 4 + \log_2 4 = 4$. De manera similar, dividir dos logaritmos difiere de tomar el logaritmo del cociente. Por ejemplo, $\dfrac{\log_2 8}{\log_2 2} = \dfrac{3}{1} = 3$, mientras que $\log_2 \dfrac{8}{2} = \log_2 4 = 2$.
:::

::::teorema{#cambio-di-base titolo="La fórmula del cambio de base"}
Para $a > 0$ y $c > 0$, ambos diferentes de $1$, y para $b > 0$, se tiene
$$
\log_a b = \frac{\log_c b}{\log_c a} .
$$
Esta fórmula nos permite escribir cualquier logaritmo usando una base conveniente, como la base $10$ en una calculadora, y comparar logaritmos con diferentes bases. Por ejemplo,
$$
\log_8 32 = \frac{\log_2 32}{\log_2 8} = \frac{5}{3} .
$$
La elección $c = b$ da el caso especial $\log_a b = \dfrac{1}{\log_b a}$. Por ejemplo, $\log_4 8 = \dfrac{3}{2}$ y $\log_8 4 = \dfrac{2}{3}$.

:::dimostrazione
$x = \log_a b$, o equivalentemente $a^{x} = b$. Tomando $\log_c$ de ambos lados y usando el logaritmo de una potencia se obtiene $x \log_c a = \log_c b$. Dado que $a \neq 1$, se deduce que $\log_c a \neq 0$, y, por tanto, $x = \dfrac{\log_c b}{\log_c a}$.
:::
::::

## Ecuaciones e inecuaciones exponenciales

:::teorema{#equazioni-stessa-base titolo="Ecuaciones que se pueden reescribir con la misma base"}
Una **ecuación exponencial** contiene lo desconocido en el exponente. Si ambos lados pueden ser escritos como potencias de la misma base $a$ con $a > 0$ y $a \neq 1$, podemos equiparar los exponentes:
$$
a^{f(x)} = a^{g(x)} \iff f(x) = g(x) .
$$
La regla se mantiene porque la función exponencial toma diferentes valores en diferentes puntos. Por ejemplo,
$$
\begin{aligned}
4^{x+1} = 8^{x}
&\iff 2^{2x+2} = 2^{3x} \\[6pt]
&\iff 2x + 2 = 3x \\[6pt]
&\iff x = 2 .
\end{aligned}
$$
Cuando las potencias con la misma base tienen exponentes que difieren en una constante, factoriza la potencia con el exponente más pequeño. En la ecuación $2^{x+1} + 2^{x} = 24$, se deduce que $2^{x+1} = 2 \cdot 2^{x}$, y, por tanto, $3 \cdot 2^{x} = 24$, dando $2^x = 8$ y $x = 3$.
:::

:::teorema{#equazioni-esponenziali-elementari titolo="Ecuaciones exponenciales elementales"}
Para $a > 0$ con $a \neq 1$, las soluciones de $a^{x} = b$ dependen del signo de $b$.

- Si es $b > 0$, la ecuación tiene una sola solución, $x = \log_a b$.
- Si es $b \leq 0$, la ecuación no tiene soluciones, porque $a^x$ siempre es positivo.

Por ejemplo, la ecuación $2^{x} = 5$ tiene la solución $x = \log_2 5$, mientras que la ecuación $2^{x} = -1$ **no tiene soluciones**. En el gráfico, la solución es la coordenada horizontal del punto donde la recta horizontal $y = b$ se encuentra con el gráfico de $y = a^x$.

::grafico{f="2^x;5;-1" xmin=-3 xmax=3.5 ymin=-2 ymax=8 punti="2.3219,5,pieno" segmenti="2.3219,0,2.3219,5" etichette="2.4,0.6,x = log₂ 5" legenda="y = 2^x;y = 5;y = -1" titolo="La recta $y = 5$ corta la gráfica de $y = 2^x$ en el punto de abscisa $\log_2 5$, entre $2$ y $3$. La recta $y = -1$ no corta la gráfica"}

:::

:::teorema{#cambio-di-variabile titolo="Ecuaciones que implican un cambio de variable"}
Cuando una ecuación contiene $a^{x}$ y $a^{2x} = \left( a^x \right)^2$, se establece $t = a^{x}$ para obtener una ecuación cuadrática en $t$. Dado que $a^x$ es positivo, mantenga solo las soluciones $t > 0$, luego vuelva a la variable original $x$. Por ejemplo, en la ecuación
$$
9^{x} - 2 \cdot 3^{x} - 3 = 0
$$
tomar $t = 3^{x}$. Entonces $9^x = t^2$, y la ecuación se convierte en
$$
t^2 - 2t - 3 = 0
\iff
t = 3
\;\vee\;
t = -1 .
$$
Descartar $t = -1$, dado que $3^x = -1$ es imposible. De $3^x = 3$ se deduce que $x = 1$, la única solución.
:::

:::teorema{#disequazioni-esponenziali titolo="Inecuaciones exponenciales"}
Para $a > 0$ con $a \neq 1$, una desigualdad entre dos potencias con la misma base puede escribirse como una desigualdad entre sus exponentes.

- Si $a > 1$, entonces $a^{f(x)} > a^{g(x)} \iff f(x) > g(x)$, y el signo de desigualdad sigue siendo el mismo.
- Si es $0 < a < 1$, entonces $a^{f(x)} > a^{g(x)} \iff f(x) < g(x)$, y el signo de desigualdad se invierte.

Esta regla se deriva de la monotonicidad de la función exponencial. Una función creciente conserva el orden, y una función decreciente lo invierte. Por ejemplo,
$$
3^{x-1} > 9
\iff
3^{x-1} > 3^2
\iff
x - 1 > 2
\iff
x > 3 ,
$$
$$
\left( \frac{1}{2} \right)^{x} \geq 8
\iff
\left( \frac{1}{2} \right)^{x} \geq \left( \frac{1}{2} \right)^{-3}
\iff
x \leq -3 .
$$

::grafico{f="0.5^x;8" xmin=-5 xmax=3 ymin=-1 ymax=12 punti="-3,8,pieno" segmenti="-3,0,-3,8" asintoti="y=0" legenda="y = \left(\frac{1}{2}\right)^x;y = 8" titolo="La gráfica de $y = \left(\dfrac{1}{2}\right)^x$ se encuentra en o por encima de la recta $y = 8$ precisamente cuando $x \leq -3$"}

:::

:::osservazione{#disequazioni-sempre-vere titolo="Inecuaciones que siempre se cumplen o que carecen de solución"}
Dado que $a^x > 0$ por cada $x$, algunas inecuaciones exponenciales pueden resolverse sin ningún cálculo. La inecuación $2^{x} > -3$ se mantiene por cada $x$ reales, mientras que la inecuación $2^{x} < 0$ no tiene solución.
:::

## Ecuaciones e inecuaciones logarítmicas

:::teorema{#equazioni-logaritmiche titolo="Ecuaciones logarítmicas"}
Una **ecuación logarítmica** contiene lo desconocido en el argumento de un logaritmo. Resolver en tres pasos.

1. Escribir las restricciones de dominio exigiendo que cada argumento sea positivo.
2. Usar las propiedades de los logaritmos para reducir la ecuación a la forma $\log_a f(x) = \log_a g(x)$ o $\log_a f(x) = c$.
3. Resolver $f(x) = g(x)$ o $f(x) = a^c$ y mantén solo las soluciones que satisfagan las restricciones de dominio.

El tercer paso funciona porque el logaritmo también toma diferentes valores en diferentes puntos. Por ejemplo, en la ecuación $\log_2 x + \log_2 (x - 2) = 3$, las restricciones de dominio son
$$
\begin{cases}
x > 0 \\
x - 2 > 0
\end{cases}
\iff
x > 2 .
$$
Por la regla del producto para logaritmos, la ecuación se convierte en $\log_2 \left( x^2 - 2x \right) = 3$,
$$
x^2 - 2x = 2^3
\iff
x^2 - 2x - 8 = 0
\iff
x = 4
\;\vee\;
x = -2 .
$$
Solo $x = 4$ satisface la condición $x > 2$, y, por tanto, la ecuación tiene la solución única $x = 4$.
:::

:::attenzione
Escribir las restricciones de dominio para la ecuación original antes de aplicar las propiedades de los logaritmos. La ecuación transformada $\log_2 \left( x^2 - 2x \right) = 3$ también tiene la solución $x = -2$, dado que $(-2)^2 - 2 \cdot (-2) = 8 > 0$. La ecuación original, sin embargo, *no* se define en $x = -2$ porque contiene $\log_2 (-2)$.
:::

:::teorema{#disequazioni-logaritmiche titolo="Inecuaciones logarítmicas"}
Para $a > 0$ con $a \neq 1$, se mantienen las siguientes equivalencias para valores de $x$ para los cuales $f(x) > 0$ y $g(x) > 0$.

- Si es $a > 1$, entonces $\log_a f(x) > \log_a g(x) \iff f(x) > g(x)$.
- Si es $0 < a < 1$, entonces $\log_a f(x) > \log_a g(x) \iff f(x) < g(x)$.

Las soluciones deben satisfacer tanto las restricciones de dominio como la inecuación entre los argumentos, y, por tanto, resolver un sistema de inecuaciones. Por ejemplo, escribir $2 = \log_3 3^2$ da
$$
\log_3 (x - 1) < 2
\iff
\begin{cases}
x - 1 > 0 \\
x - 1 < 3^2
\end{cases}
\iff
\begin{cases}
x > 1 \\
x < 10
\end{cases}
\iff
1 < x < 10 .
$$
Con una base inferior a $1$, el signo de desigualdad se invierte. Por tanto, $\log_{\frac{1}{2}} x > -2$ es equivalente al sistema que consiste en $x > 0$ y $x < \left( \dfrac{1}{2} \right)^{-2} = 4$, y, por tanto, las soluciones son $0 < x < 4$.

::grafico{f="log(x-1)/log(3);2" xmin=-1 xmax=12 ymin=-3 ymax=3.5 punti="10,2,vuoto;2,0,pieno" segmenti="10,0,10,2" asintoti="x=1" legenda="y = \log_3 (x - 1);y = 2" titolo="La gráfica de $y = \log_3 (x - 1)$ se define para $x > 1$ y se encuentra por debajo de la recta $y = 2$ para $1 < x < 10$."}

:::

## Métodos abreviados para preguntas de opción múltiple

:::osservazione{#metodi-rapidi titolo="Sustitución y restricciones de dominio"}
Puedes resolver muchas ecuaciones en preguntas de cuatro opciones más rápidamente probando las respuestas propuestas.

- **Sustituye las opciones de respuesta.** Para la ecuación $2^{x+1} + 2^{x} = 24$, la opción $x = 3$ da $2^4 + 2^3 = 16 + 8 = 24$. El cheque tarda solo unos segundos.
- **Descartar opciones mediante las restricciones del dominio.** En la ecuación $\log_5 (x - 3) = 1$, toda opción que cumpla $x \leq 3$ es incorrecta porque hace que el argumento sea cero o negativo.
- **Comprobar el signo.** Una potencia de base positiva siempre es positiva y un logaritmo de base mayor que $1$ es negativo cuando su argumento está entre $0$ y $1$. Puedes descartar una elección con el signo equivocado sin hacer ningún cálculo.
- *Comprobar el sentido de la desigualdad.* En las inecuaciones con base menor que $1$, las opciones suelen incluir tanto el intervalo correcto como el que se obtiene al olvidar invertir el sentido de la desigualdad. Prueba un valor en el intervalo. Para $\left( \dfrac{1}{2} \right)^x \geq 8$, el valor $x = -4$ da $16 \geq 8$, y, por tanto, las soluciones se encuentran a la izquierda de $-3$.
:::

:::osservazione{#stime-logaritmi titolo="Estimación de potencias y logaritmos"}
Puedes distinguir muchas opciones de respuesta estimando el orden de magnitud.

- **Acotar un logaritmo entre dos enteros.** Como $2^{4} = 16 < 20 < 32 = 2^{5}$ y la función $\log_2 x$ es creciente, se deduce que $4 < \log_2 20 < 5$.
- **Logaritmos con base $10$.** Solo necesitas los valores $\log_{10} 2 \approx 0{,}30$ y $\log_{10} 3 \approx 0{,}48$. Por ejemplo, las propiedades de los logaritmos dan $\log_{10} 6 = \log_{10} 2 + \log_{10} 3 \approx 0{,}78$ y $\log_{10} 5 = \log_{10} 10 - \log_{10} 2 \approx 0{,}70$.
- **Potencias de $2$.** Como $2^{10} = 1024 \approx 10^{3}$, se deduce que $2^{20} \approx 10^{6}$ y $2^{30} \approx 10^{9}$.
- *Misma base o mismo exponente.* Para comparar potencias, expresarlas con la misma base o con el mismo exponente. Para productos de números muy grandes o muy pequeños, use notación científica.
:::
