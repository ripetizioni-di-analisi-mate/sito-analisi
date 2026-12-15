---
titolo: "Potencias, funciones y ecuaciones exponenciales"
sommario: "Cómo se definen las potencias de exponente entero, racional y real, qué propiedades tiene la función exponencial, cómo se dibujan las transformaciones de su gráfica, cómo se resuelven las ecuaciones e inecuaciones exponenciales y cómo se describen mediante funciones exponenciales el crecimiento de un capital o de una población y la desintegración radiactiva."
---

## Potencias de exponente entero y racional

:::definizione{#potenza-esponente-intero titolo="Potencia de exponente entero"}
Sean $a$ un número real y $n$ un número natural con $n \geq 1$. La **potencia** $a^n$ es el producto de $n$ factores, cada uno de valor $a$. El número $a$ se llama **base** y $n$ se llama **exponente**. Por ejemplo, $2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$.

Para extender la definición al exponente $0$ y a los exponentes negativos se elige una definición que mantenga la regla del cociente $\dfrac{a^m}{a^n} = a^{m - n}$. El cociente $\dfrac{a^3}{a^3}$ vale $1$ y la regla daría $a^{3 - 3} = a^0$. El cociente $\dfrac{a^2}{a^5}$ vale $\dfrac{1}{a^3}$ y la regla daría $a^{-3}$. Por tanto, para $a \neq 0$ y $n$ natural, se define
$$
a^0 = 1 ,
\qquad
a^{-n} = \frac{1}{a^n} .
$$
Por ejemplo, $2^{-3} = \dfrac{1}{8}$ y $\left( \dfrac{2}{3} \right)^{-2} = \left( \dfrac{3}{2} \right)^2 = \dfrac{9}{4}$. Las expresiones $0^0$ y $0^{-n}$ quedan sin definir porque la extensión mediante la regla del cociente exigiría dividir entre $0$.
:::

:::teorema{#proprieta-potenze titolo="Propiedades de las potencias"}
Sean $a$ y $b$ números reales distintos de $0$ y sean $m$ y $n$ números enteros. Se cumplen las siguientes propiedades.
$$
a^m \cdot a^n = a^{m + n} ,
\qquad
\frac{a^m}{a^n} = a^{m - n} ,
\qquad
\left( a^m \right)^n = a^{m n} ,
$$
$$
(a b)^n = a^n b^n ,
\qquad
\left( \frac{a}{b} \right)^n = \frac{a^n}{b^n} .
$$
Estas propiedades permiten escribir números distintos como potencias de la misma base, que es el primer paso para resolver muchas ecuaciones exponenciales. Por ejemplo, como $4 = 2^2$ y $8 = 2^3$,
$$
\frac{2^5 \cdot 4^{-1}}{8^2} = \frac{2^5 \cdot 2^{-2}}{2^6} = 2^{5 - 2 - 6} = 2^{-3} = \frac{1}{8} .
$$
:::

:::attenzione
Las propiedades se refieren a productos y cocientes de potencias. Para la suma de dos potencias no existe una regla análoga y, en general, $a^m + a^n \neq a^{m + n}$. Por ejemplo, $2^3 + 2^2 = 8 + 4 = 12$, mientras que $2^5 = 32$.

Del mismo modo, $-2^2$ y $(-2)^2$ son números distintos. En la primera expresión el exponente solo afecta al $2$, por lo que $-2^2 = -4$. En la segunda afecta al número $-2$, por lo que $(-2)^2 = 4$.
:::

:::definizione{#potenza-esponente-razionale titolo="Potencia de exponente racional"}
Se quiere dar sentido a expresiones como $8^{\frac{1}{3}}$ de modo que siga cumpliéndose la propiedad $\left( a^m \right)^n = a^{mn}$. Tendría que cumplirse $\left( 8^{\frac{1}{3}} \right)^3 = 8^1 = 8$, por lo que $8^{\frac{1}{3}}$ es el número positivo que elevado al cubo da $8$, es decir, $\sqrt[3]{8} = 2$.

Sean $a > 0$, $m$ un número entero y $n$ un número natural con $n \geq 2$. Se define
$$
a^{\frac{m}{n}} = \sqrt[n]{a^m} = \left( \sqrt[n]{a} \right)^m .
$$
Por ejemplo,
$$
8^{\frac{2}{3}} = \left( \sqrt[3]{8} \right)^2 = 4 ,
\qquad
16^{-\frac{3}{4}} = \frac{1}{\left( \sqrt[4]{16} \right)^3} = \frac{1}{8} .
$$
El valor de la potencia depende solo del número racional, independientemente de la fracción elegida para representarlo. Por ejemplo, $4^{\frac{2}{4}} = \sqrt[4]{16} = 2$ y $4^{\frac{1}{2}} = \sqrt{4} = 2$. Con base positiva, las propiedades de las potencias también son válidas para exponentes racionales.
:::

:::attenzione
En esta definición de potencia de exponente racional se exige que la base sea positiva. Si se admitiesen bases negativas, una misma potencia podría tener dos valores distintos. Al escribir el exponente como $\dfrac{1}{3}$ se obtendría $(-8)^{\frac{1}{3}} = \sqrt[3]{-8} = -2$, mientras que con la fracción equivalente $\dfrac{2}{6}$ se obtendría $(-8)^{\frac{2}{6}} = \sqrt[6]{64} = 2$.
:::

:::esempio{titolo="Radicales expresados como potencias"}
Al escribir los radicales como potencias de exponente racional, los productos de radicales de distinto índice se calculan mediante las propiedades de las potencias. Por ejemplo,
$$
\sqrt{2} \cdot \sqrt[3]{2} = 2^{\frac{1}{2}} \cdot 2^{\frac{1}{3}} = 2^{\frac{1}{2} + \frac{1}{3}} = 2^{\frac{5}{6}} = \sqrt[6]{32} .
$$
Del mismo modo, $\left( \sqrt[3]{9} \right)^{\frac{3}{2}} = \left( 9^{\frac{1}{3}} \right)^{\frac{3}{2}} = 9^{\frac{1}{2}} = 3$.
:::

## Potencias de exponente real

:::definizione{#potenza-esponente-reale titolo="Potencia de exponente real"}
El número $\sqrt{2}$ es irracional, por lo que la expresión $2^{\sqrt{2}}$ no queda cubierta por las definiciones anteriores. La idea es aproximar $\sqrt{2}$ mediante números racionales, por defecto y por exceso, y calcular las potencias de $2$ con estos exponentes.

| exponente por defecto | potencia | exponente por exceso | potencia |
| --- | --- | --- | --- |
| $1{,}4$ | $2^{1{,}4} \approx 2{,}639$ | $1{,}5$ | $2^{1{,}5} \approx 2{,}828$ |
| $1{,}41$ | $2^{1{,}41} \approx 2{,}657$ | $1{,}42$ | $2^{1{,}42} \approx 2{,}676$ |
| $1{,}414$ | $2^{1{,}414} \approx 2{,}6647$ | $1{,}415$ | $2^{1{,}415} \approx 2{,}6666$ |

En la primera columna de potencias los valores crecen, en la segunda decrecen y la distancia entre ambas es cada vez menor. Al continuar el proceso, hay un único número comprendido entre todas las potencias de la primera columna y todas las de la segunda, que se representa por $2^{\sqrt{2}} \approx 2{,}665$.

En general, sean $a > 1$ y $x$ un número irracional. La potencia $a^x$ es el único número real mayor que todas las potencias $a^r$ con $r$ racional menor que $x$ y menor que todas las potencias $a^s$ con $s$ racional mayor que $x$. Para $0 < a < 1$ se invierte el sentido de las dos desigualdades y para $a = 1$ se define $1^x = 1$.
:::

:::teorema{#proprieta-potenze-reali titolo="Propiedades de las potencias de exponente real"}
Sean $a > 0$, $b > 0$ y sean $u$ y $v$ números reales. Se cumplen las siguientes propiedades.
$$
a^u \cdot a^v = a^{u + v} ,
\quad
\frac{a^u}{a^v} = a^{u - v} ,
\quad
\left( a^u \right)^v = a^{u v} ,
\quad
(a b)^u = a^u b^u ,
\quad
a^u > 0 .
$$
Las propiedades son las mismas que para los exponentes enteros y racionales, por lo que los cálculos con exponentes irracionales se realizan del mismo modo. Por ejemplo,
$$
\left( 3^{\sqrt{2}} \right)^{\sqrt{2}} = 3^{\sqrt{2} \cdot \sqrt{2}} = 3^2 = 9 ,
\qquad
5^{1 + \sqrt{3}} \cdot 5^{1 - \sqrt{3}} = 5^{2} = 25 .
$$
Estas propiedades se deducen de las de los exponentes racionales mediante las aproximaciones de la definición. Se omite la demostración.
:::

::::teorema{#confronto-potenze titolo="Comparación de potencias de la misma base"}
Sean $u$ y $v$ números reales con $u < v$.
- Si $a > 1$, entonces $a^u < a^v$.
- Si $0 < a < 1$, entonces $a^u > a^v$.

El teorema permite comparar dos potencias de la misma base comparando los exponentes. Como $\sqrt{5} \approx 2{,}236 < 2{,}3$ y la base $3$ es mayor que $1$, se cumple $3^{\sqrt{5}} < 3^{2{,}3}$. En cambio, como $\dfrac{1}{3} < \dfrac{1}{2}$ y la base $0{,}5$ está comprendida entre $0$ y $1$, se cumple $0{,}5^{\frac{1}{3}} > 0{,}5^{\frac{1}{2}}$.

:::dimostrazione
Se demuestra el teorema para exponentes racionales. El caso real se deduce de la definición mediante aproximaciones. La idea es demostrar que una potencia de base mayor que $1$ y exponente positivo es mayor que $1$ y después escribir $a^v$ como el producto de $a^u$ por una potencia de este tipo.

Sean $a > 1$ y $r = \dfrac{m}{n}$ un número racional positivo, con $m$ y $n$ naturales. El número $a^m$ es el producto de $m$ factores mayores que $1$, por lo que $a^m > 1$. Si se cumpliera $\sqrt[n]{a^m} \leq 1$, al elevar ambos miembros a la potencia $n$ se obtendría $a^m \leq 1$, lo cual es falso. Por tanto, $a^r = \sqrt[n]{a^m} > 1$.

Supongamos ahora que $u < v$. El número $v - u$ es positivo, por lo que $a^{v - u} > 1$. Al multiplicar ambos miembros por el número positivo $a^u$ se obtiene
$$
a^v = a^u \cdot a^{v - u} > a^u \cdot 1 = a^u .
$$
Si $0 < a < 1$, la base $\dfrac{1}{a}$ es mayor que $1$ y se cumple $a^x = \left( \dfrac{1}{a} \right)^{-x}$. De $u < v$ se deduce $-u > -v$, por lo que, según el primer caso, $\left( \dfrac{1}{a} \right)^{-u} > \left( \dfrac{1}{a} \right)^{-v}$, es decir, $a^u > a^v$.
:::
::::

## La función exponencial

:::definizione{#funzione-esponenziale titolo="Función exponencial"}
Sea $a$ un número real con $a > 0$ y $a \neq 1$. La **función exponencial** de base $a$ es la función
$$
f(x) = a^x ,
$$
que asigna a cada número real $x$ la potencia de base $a$ y exponente $x$. Se excluye la base $1$ porque $1^x = 1$ para todo $x$ y la función sería constante. Para $a = 2$, algunos valores son
$$
2^{-2} = \frac{1}{4} ,
\quad
2^{-1} = \frac{1}{2} ,
\quad
2^{0} = 1 ,
\quad
2^{1} = 2 ,
\quad
2^{2} = 4 ,
\quad
2^{3} = 8 .
$$
En este ejemplo, cada vez que $x$ aumenta en $1$, el valor de la función se multiplica por $2$. Esta propiedad distingue la función exponencial de la función lineal, en la que a cada aumento de $1$ en la variable le corresponde la suma de una cantidad fija.
:::

:::teorema{#proprieta-funzione-esponenziale titolo="Propiedades de la función exponencial"}
Sea $f(x) = a^x$ con $a > 0$ y $a \neq 1$.
- El dominio es $\mathbb{R}$ y el recorrido es $(0, +\infty)$. En particular, $a^x > 0$ para todo $x$.
- La gráfica pasa por los puntos $(0, 1)$ y $(1, a)$.
- Si $a > 1$, la función es estrictamente creciente. Si $0 < a < 1$, es estrictamente decreciente.
- El eje $x$, es decir, la recta $y = 0$, es una **asíntota horizontal**. La gráfica se aproxima cada vez más a esta recta sin tocarla, hacia la izquierda si $a > 1$ y hacia la derecha si $0 < a < 1$.

Por ejemplo, $2^{-10} = \dfrac{1}{1024} \approx 0{,}001$, por lo que, para $x = -10$, la gráfica de $2^x$ está a una distancia de aproximadamente una milésima del eje $x$. La monotonía se deduce del teorema de comparación de potencias de la misma base. Se admite sin demostración que todo número positivo es un valor de la función, lo que conduce a la definición de logaritmo.

::grafico{f="2^x;0.5^x" punti="0,1,pieno;1,2,pieno;-1,2,pieno" xmin=-4 xmax=4 ymin=-1 ymax=8 legenda="y = 2^x;y = \left(\frac{1}{2}\right)^x" titolo="La gráfica de $2^x$ es creciente y la de $\left(\dfrac{1}{2}\right)^x$ es decreciente. Ambas pasan por $(0, 1)$ y tienen como asíntota el eje $x$"}

:::

:::osservazione{#basi-reciproche titolo="Bases recíprocas"}
Por las propiedades de las potencias se cumple $\left( \dfrac{1}{a} \right)^x = a^{-x}$. El valor de $\left( \dfrac{1}{2} \right)^x$ en un punto $x$ es, por tanto, igual al valor de $2^x$ en el punto opuesto $-x$. Por ejemplo, $\left( \dfrac{1}{2} \right)^{3} = 2^{-3} = \dfrac{1}{8}$. De ahí que las gráficas de $a^x$ y de $\left( \dfrac{1}{a} \right)^x$ sean simétricas respecto al eje $y$, como se ve en la figura anterior con los puntos $(1, 2)$ y $(-1, 2)$.
:::

:::osservazione{#confronto-basi titolo="Comparación de bases distintas"}
Supongamos que $1 < a < b$. Para $x > 0$, la potencia de mayor base es mayor, es decir, $a^x < b^x$. Para $x < 0$ se cumple la desigualdad contraria. Por ejemplo, $2^2 = 4 < 9 = 3^2$, mientras que $2^{-1} = \dfrac{1}{2} > \dfrac{1}{3} = 3^{-1}$. Por tanto, a la derecha del eje $y$, la gráfica de $3^x$ está por encima de la de $2^x$ y crece más rápidamente. A la izquierda está por debajo y se aproxima más rápidamente al eje $x$.

::grafico{f="2^x;3^x" punti="0,1,pieno;2,4,pieno;2,9,pieno" segmenti="2,0,2,9" xmin=-4 xmax=3 ymin=-1 ymax=10 legenda="y = 2^x;y = 3^x" titolo="Para $x > 0$, la gráfica de $3^x$ está por encima de la de $2^x$ y, para $x < 0$, está por debajo. En $x = 2$, los valores, de menor a mayor, son $4$ y $9$"}

:::

::::teorema{#iniettivita-esponenziale titolo="Inyectividad de la función exponencial"}
Supongamos que $a > 0$ y $a \neq 1$. Para cada par de números reales $u$ y $v$ se cumple
$$
a^u = a^v \iff u = v .
$$
En otras palabras, dos potencias de la misma base positiva distinta de uno solo son iguales cuando tienen el mismo exponente. La resolución de ecuaciones exponenciales se basa en este teorema. Por ejemplo, de $2^x = 32 = 2^5$ se deduce $x = 5$.

:::dimostrazione
Si $u = v$, las dos expresiones representan la misma potencia y, por tanto, son iguales. Recíprocamente, supongamos que $u \neq v$, por ejemplo, $u < v$. Por el teorema de comparación de potencias de la misma base, si $a > 1$ se cumple $a^u < a^v$ y si $0 < a < 1$ se cumple $a^u > a^v$. En ambos casos $a^u \neq a^v$. Por tanto, la igualdad $a^u = a^v$ implica $u = v$.
:::
::::

:::osservazione{#esponenziale-e-potenza titolo="Función exponencial y función potencia"}
En las funciones $2^x$ y $x^2$, los números $2$ y $x$ intercambian sus papeles de base y exponente. Para valores grandes de $x$, las dos funciones crecen de forma muy distinta. Las dos funciones coinciden para $x = 2$ y para $x = 4$ porque $2^2 = 2^2$ y $2^4 = 16 = 4^2$. Para $x = 3$ se tiene $2^3 = 8 < 9 = 3^2$, mientras que para $x = 10$ se obtiene $2^{10} = 1024$ frente a $10^2 = 100$. Para todo $x > 4$ la función exponencial supera a la función potencia y la diferencia aumenta cada vez más. La comparación rigurosa se realiza mediante límites en el programa de quinto curso.
:::

## El número e

:::definizione{#numero-e titolo="El número e"}
Se deposita un capital de $1$ euro durante un año a un tipo de interés anual del $100\%$. Si los intereses se abonan una sola vez, al final del año el capital vale $1 + 1 = 2$. Si el año se divide en $n$ periodos y en cada uno se aplica el tipo de interés $\dfrac{1}{n}$ al capital ya acumulado, al final del año el capital vale
$$
\left( 1 + \frac{1}{n} \right)^n .
$$
Para $n = 2$ se obtiene $1{,}5^2 = 2{,}25$, para $n = 12$ aproximadamente $2{,}613$, para $n = 365$ aproximadamente $2{,}7146$ y para $n = 10\,000$ aproximadamente $2{,}7181$. A medida que $n$ aumenta, estos números crecen y se aproximan a un número irracional que se representa con la letra $e$.
$$
e = 2{,}718281828\ldots
$$
El número $e$ se llama **número de Neper**. La manera precisa de expresar «se aproximan» es mediante un límite, como se verá en el tema de límites de quinto curso.

::grafico{f="2.718281828" punti="1,2,pieno;2,2.25,pieno;3,2.370,pieno;4,2.441,pieno;5,2.488,pieno;6,2.522,pieno;7,2.546,pieno;8,2.566,pieno;9,2.581,pieno;10,2.594,pieno" xmin=0 xmax=11 ymin=0 ymax=3 nomi="n,y" legenda="y = e" titolo="Los valores de $\left(1 + \dfrac{1}{n}\right)^n$ para $n$ desde $1$ hasta $10$ crecen y se mantienen por debajo de la recta $y = e$"}

:::

:::definizione{#esponenziale-naturale titolo="Función exponencial natural"}
La función exponencial de base $e$,
$$
f(x) = e^x ,
$$
se llama **exponencial natural** y también se representa por $\exp x$. Como $2 < e < 3$, la función es creciente y su gráfica se encuentra entre las de $2^x$ y $3^x$. De todas las funciones exponenciales, $e^x$ es la única cuya recta tangente a la gráfica en el punto $(0, 1)$ tiene pendiente $1$, es decir, es la recta $y = x + 1$. Por esta propiedad, la base $e$ se utiliza en las ciencias y en el análisis matemático. En el tema de derivadas de quinto curso se demuestra que $e^x$ coincide con su derivada.

Los cálculos con la exponencial natural se realizan como con cualquier otra base. Por ejemplo,
$$
\frac{e^{3x}}{e^{x - 1}} = e^{3x - (x - 1)} = e^{2x + 1} ,
\qquad
e^2 \approx 7{,}389 .
$$

::grafico{f="exp(x);x+1" punti="0,1,pieno" xmin=-4 xmax=3 ymin=-2 ymax=8 legenda="y = e^x;y = x + 1" titolo="La recta $y = x + 1$ es tangente a la gráfica de $e^x$ en el punto $(0, 1)$ y el resto de la gráfica queda por encima de la recta"}

:::

## Transformaciones de la gráfica

:::teorema{#traslazioni-grafico titolo="Traslaciones de la gráfica de la función exponencial"}
Sean $a > 0$, $a \neq 1$ y sean $h$ y $k$ números reales. La gráfica de
$$
y = a^{x - h} + k
$$
se obtiene trasladando la gráfica de $y = a^x$ un total de $h$ unidades en horizontal y $k$ unidades en vertical. Por tanto, la asíntota horizontal pasa a ser la recta $y = k$, el recorrido pasa a ser $(k, +\infty)$ y el punto $(0, 1)$ se transforma en el punto $(h, 1 + k)$. Se conserva la monotonía de $a^x$.

Por ejemplo, $y = 2^{x + 1} - 4$ se obtiene a partir de $y = 2^x$ mediante una traslación de $1$ unidad hacia la izquierda y $4$ unidades hacia abajo. La asíntota es $y = -4$ y el recorrido es $(-4, +\infty)$. La gráfica corta al eje $y$ en el punto $(0, 2 - 4) = (0, -2)$ y al eje $x$ donde $2^{x + 1} = 4 = 2^2$, es decir, en $x = 1$.

::grafico{f="2^x;2^(x+1)-4" punti="0,-2,pieno;1,0,pieno;-1,-3,pieno" asintoti="y=-4" xmin=-5 xmax=3 ymin=-5 ymax=8 legenda="y = 2^x;y = 2^{x+1} - 4" titolo="La gráfica de $2^{x+1} - 4$ se obtiene trasladando la de $2^x$ hacia la izquierda en $1$ y hacia abajo en $4$, con asíntota $y = -4$"}

:::

:::teorema{#simmetrie-grafico titolo="Simetrías y valores absolutos"}
Sean $a > 0$, $a \neq 1$ y $k > 0$. A partir de la gráfica de $y = a^x$ se obtienen las siguientes gráficas.
- La gráfica de $y = -a^x$ es su simétrica respecto al eje $x$ y tiene recorrido $(-\infty, 0)$.
- La gráfica de $y = a^{-x}$ es su simétrica respecto al eje $y$.
- La gráfica de $y = a^{|x|}$ coincide con la de $a^x$ para $x \geq 0$ y, para $x < 0$, es la simétrica de esta parte respecto al eje $y$.
- La gráfica de $y = \left| a^x - k \right|$ se obtiene a partir de la de $a^x - k$ reflejando por encima del eje $x$ la parte que está por debajo.

Estas reglas permiten dibujar muchas gráficas sin tablas de valores. Por ejemplo, $y = 4 - 2^x$ se obtiene reflejando la gráfica de $2^x$ respecto al eje $x$ y trasladándola hacia arriba en $4$. Es decreciente, tiene recorrido $(-\infty, 4)$ y asíntota $y = 4$ y corta al eje $x$ en $x = 2$ porque $2^2 = 4$.

::grafico{f="2^abs(x)" punti="0,1,pieno;2,4,pieno;-2,4,pieno" xmin=-4 xmax=4 ymin=-1 ymax=9 legenda="y = 2^{|x|}" titolo="La gráfica de $2^{|x|}$ es simétrica respecto al eje $y$ y tiene un mínimo de valor $1$ en $x = 0$"}

:::

:::esempio{titolo="La gráfica de y = |2^x - 4|"}
La gráfica de $y = 2^x - 4$ se obtiene trasladando la de $2^x$ hacia abajo en $4$. Tiene asíntota $y = -4$, corta al eje $y$ en $(0, -3)$ y al eje $x$ en $(2, 0)$ y toma valores negativos para $x < 2$. El valor absoluto deja inalterada la parte con $x \geq 2$ y refleja por encima del eje $x$ la parte con $x < 2$. Por tanto, la gráfica de $\left| 2^x - 4 \right|$ pasa por $(0, 3)$, toca el eje $x$ en $(2, 0)$ y, hacia la izquierda, se aproxima a la recta $y = 4$, que es la nueva asíntota.

::grafico{f="abs(2^x-4)" punti="0,3,pieno;2,0,pieno" asintoti="y=4" xmin=-5 xmax=4 ymin=-1 ymax=9 legenda="y = |2^x - 4|" titolo="La gráfica de $|2^x - 4|$ toca el eje $x$ en $x = 2$ y hacia la izquierda tiene como asíntota la recta $y = 4$"}

:::

## Ecuaciones exponenciales con la misma base

:::definizione{#equazione-esponenziale titolo="Ecuación exponencial"}
Una **ecuación exponencial** es una ecuación en la que la incógnita aparece en el exponente de una o varias potencias. Por ejemplo, son exponenciales las ecuaciones
$$
3^x = 81 ,
\qquad
4^x - 2^{x + 1} = 8 ,
\qquad
5^x = 2 .
$$
La ecuación más sencilla es la **ecuación elemental** $a^x = b$, con $a > 0$ y $a \neq 1$. Como el recorrido de la función exponencial es $(0, +\infty)$, la ecuación no tiene solución si $b \leq 0$ y tiene una única solución si $b > 0$. Por ejemplo, $2^x = -4$ no tiene solución porque $2^x > 0$ para todo $x$. En cambio, la ecuación $2^x = \dfrac{1}{8}$ tiene la solución $x = -3$ porque $\dfrac{1}{8} = 2^{-3}$.
:::

:::teorema{#equazioni-stessa-base titolo="Ecuaciones con la misma base"}
Sean $a > 0$, $a \neq 1$ y sean $f(x)$ y $g(x)$ dos expresiones en la incógnita $x$. Para todo $x$ para el que estén definidas $f(x)$ y $g(x)$ se cumple
$$
a^{f(x)} = a^{g(x)} \iff f(x) = g(x) .
$$
La equivalencia se deduce del teorema de inyectividad de la función exponencial. Para aplicarla se escriben los dos miembros como potencias de la misma base y después se igualan los exponentes. Por ejemplo, como $9 = 3^2$ y $27 = 3^3$,
$$
9^{x + 1} = 27^{x}
\iff
3^{2x + 2} = 3^{3x}
\iff
2x + 2 = 3x
\iff
x = 2 .
$$
Al comprobar el resultado se obtiene $9^3 = 729 = 27^2$.
:::

:::esempio{titolo="Exponentes con raíces y fracciones"}
Se resuelve $\sqrt{2^{x}} = 4^{x - 3}$. El primer miembro es $\left( 2^x \right)^{\frac{1}{2}} = 2^{\frac{x}{2}}$ y el segundo es $\left( 2^2 \right)^{x - 3} = 2^{2x - 6}$. Al igualar los exponentes se obtiene
$$
\frac{x}{2} = 2x - 6
\iff
x = 4x - 12
\iff
x = 4 .
$$
Para $x = 4$ ambos miembros valen $4$.

Cuando el exponente contiene una fracción, se añade la condición para que el exponente esté definido. Por ejemplo, $2^{\frac{6}{x}} = 8$ tiene sentido para $x \neq 0$ y equivale a $\dfrac{6}{x} = 3$, de donde $x = 2$, que cumple la condición.
:::

:::teorema{#raccoglimento titolo="Ecuaciones que se resuelven sacando factor común"}
Cuando aparecen varias potencias de la misma base cuyos exponentes difieren en una constante, como $a^{x + 1}$, $a^{x}$ y $a^{x - 1}$, se escribe cada una como un producto $a^{x + c} = a^c \cdot a^x$ y se saca factor común $a^x$. La ecuación se reduce así a una ecuación elemental. Por ejemplo,
$$
3^{x + 1} + 3^{x - 1} = 30
\iff
3^x \left( 3 + \frac{1}{3} \right) = 30
\iff
3^x \cdot \frac{10}{3} = 30
\iff
3^x = 9 ,
$$
de donde $x = 2$. Al comprobar el resultado se obtiene $3^3 + 3^1 = 27 + 3 = 30$.
:::

:::attenzione
Una suma de potencias de la misma base no se reduce a una única potencia sumando los exponentes. Por ejemplo, en general $2^x + 2^{x + 1} \neq 2^{2x + 1}$, como se comprueba para $x = 1$, donde el primer miembro vale $2 + 4 = 6$ y el segundo vale $2^3 = 8$. La expresión correcta se obtiene sacando factor común y es $2^x + 2^{x + 1} = 2^x (1 + 2) = 3 \cdot 2^x$.
:::

:::osservazione{#stesso-esponente titolo="Bases distintas con el mismo exponente"}
Sean $a$ y $b$ positivos y distintos entre sí. Para resolver la ecuación $a^{f(x)} = b^{f(x)}$ se dividen ambos miembros entre $b^{f(x)}$, que es positivo, y se obtiene $\left( \dfrac{a}{b} \right)^{f(x)} = 1 = \left( \dfrac{a}{b} \right)^0$. La base $\dfrac{a}{b}$ es distinta de $1$, por lo que la ecuación equivale a $f(x) = 0$. Por ejemplo, $2^{x - 3} = 5^{x - 3}$ tiene una única solución, $x = 3$, para la que ambos miembros valen $1$.
:::

## Ecuaciones resueltas mediante un cambio de variable

:::teorema{#sostituzione-esponenziale titolo="Cambio de variable t = a^x"}
Si en una ecuación solo aparecen las potencias $a^{2x}$, $a^{x}$, potencias del tipo $a^{x + c}$ y números, se hace el cambio de variable
$$
t = a^x , \qquad t > 0 ,
$$
y se escribe $a^{2x} = \left( a^x \right)^2 = t^2$. Se obtiene una ecuación algebraica en la incógnita $t$. De esta ecuación solo se admiten las soluciones positivas porque $a^x > 0$ para todo $x$ y, para cada una de ellas, se resuelve la ecuación elemental $a^x = t$. Por ejemplo,
$$
4^x - 6 \cdot 2^x + 8 = 0
\iff
t^2 - 6t + 8 = 0
\iff
(t - 2)(t - 4) = 0 .
$$
De $2^x = 2$ se deduce $x = 1$ y de $2^x = 4$ se deduce $x = 2$. Por tanto, las soluciones son $x = 1$ y $x = 2$.
:::

:::esempio{titolo="Una solución en t que hay que descartar"}
Se resuelve $9^x - 2 \cdot 3^{x + 1} - 27 = 0$. Como $9^x = \left( 3^x \right)^2$ y $3^{x + 1} = 3 \cdot 3^x$, con $t = 3^x$ la ecuación se convierte en
$$
t^2 - 6t - 27 = 0
\iff
(t - 9)(t + 3) = 0 .
$$
Se descarta la solución $t = -3$ porque $3^x$ es positivo. Queda $3^x = 9$, por lo que la ecuación tiene una única solución, $x = 2$.
:::

:::esempio{titolo="Exponentes opuestos"}
Se resuelve $2^x + 2^{1 - x} = 3$. El segundo sumando es $2^{1 - x} = \dfrac{2}{2^x}$, por lo que con $t = 2^x$ se obtiene
$$
t + \frac{2}{t} = 3
\iff
t^2 - 3t + 2 = 0
\iff
(t - 1)(t - 2) = 0 .
$$
Se puede multiplicar por $t$ porque $t > 0$. Las dos soluciones $t = 1$ y $t = 2$ son positivas, por lo que de $2^x = 1$ y $2^x = 2$ se obtienen las soluciones $x = 0$ y $x = 1$.
:::

:::osservazione{#equazioni-omogenee titolo="Ecuaciones homogéneas"}
En la ecuación $4^x + 6^x = 2 \cdot 9^x$ aparecen las bases $4 = 2^2$, $6 = 2 \cdot 3$ y $9 = 3^2$. Al dividir ambos miembros entre $9^x$, que es positivo, se obtiene
$$
\left( \frac{4}{9} \right)^x + \left( \frac{6}{9} \right)^x = 2
\iff
\left( \frac{2}{3} \right)^{2x} + \left( \frac{2}{3} \right)^{x} = 2 .
$$
Con $t = \left( \dfrac{2}{3} \right)^x$ la ecuación se convierte en $t^2 + t - 2 = 0$, es decir, $(t - 1)(t + 2) = 0$. Se descarta la solución $t = -2$ y de $\left( \dfrac{2}{3} \right)^x = 1$ se deduce $x = 0$.
:::

## Ecuaciones con bases distintas y método gráfico

:::teorema{#equazioni-con-logaritmi titolo="Ecuación a^x = b y logaritmo"}
Sean $a > 0$, $a \neq 1$ y $b > 0$. La ecuación $a^x = b$ tiene una única solución porque $b$ pertenece al recorrido de la función exponencial y esta función es inyectiva. La solución se llama **logaritmo** en base $a$ de $b$ y se escribe
$$
a^x = b \iff x = \log_a b .
$$
Cuando $b$ es una potencia conocida de $a$ con exponente entero o racional, el logaritmo es ese exponente. En los demás casos se deja indicado o se aproxima. Por ejemplo, $2^x = 7$ tiene la solución $x = \log_2 7$, que está comprendida entre $2$ y $3$ porque $2^2 = 4 < 7 < 8 = 2^3$. Su valor es $\log_2 7 \approx 2{,}807$. Las propiedades de los logaritmos y su uso en ecuaciones con bases distintas se estudian en el tema de los logaritmos.
:::

:::esempio{titolo="Dos bases distintas"}
Se resuelve $3^{x - 1} = 5$. Por definición de logaritmo, $x - 1 = \log_3 5$, de donde $x = 1 + \log_3 5$.

En la ecuación $2^x = 3^{x - 1}$, las bases $2$ y $3$ no se pueden escribir como potencias de una base común con exponentes racionales. Se aplica a ambos miembros el logaritmo natural $\ln$, es decir, el logaritmo en base $e$, y se utiliza la propiedad $\ln a^x = x \ln a$, que se demuestra en el tema de los logaritmos.
$$
x \ln 2 = (x - 1) \ln 3
\iff
x \left( \ln 3 - \ln 2 \right) = \ln 3
\iff
x = \frac{\ln 3}{\ln 3 - \ln 2} .
$$
El valor aproximado es $x \approx 2{,}71$.
:::

:::teorema{#metodo-grafico titolo="Resolución gráfica"}
Las soluciones de la ecuación $f(x) = g(x)$ son las abscisas de los puntos en los que se cortan las gráficas de $y = f(x)$ y de $y = g(x)$. El método gráfico se utiliza cuando la ecuación contiene tanto una exponencial como un polinomio y no se resuelve con los métodos algebraicos. La gráfica permite estimar cuántas soluciones hay y entre qué números se encuentran.

Por ejemplo, en la ecuación $2^x = 3 - x$, el primer miembro es una función creciente y el segundo es una función decreciente, por lo que las dos gráficas se cortan a lo sumo en un punto. Para $x = 1$ se tiene $2^1 = 2 = 3 - 1$, de modo que la ecuación tiene una única solución, $x = 1$.

::grafico{f="2^x;3-x" punti="1,2,pieno" segmenti="1,0,1,2" xmin=-3 xmax=4 ymin=-2 ymax=7 legenda="y = 2^x;y = 3 - x" titolo="La gráfica creciente de $2^x$ y la recta decreciente $y = 3 - x$ se cortan en un único punto de abscisa $x = 1$"}

:::

:::esempio{titolo="Una solución exacta y otra aproximada"}
Se buscan las soluciones de $2^x = x + 2$. Para $x = 2$ ambos miembros valen $4$, por lo que $x = 2$ es una solución. La figura muestra un segundo punto de corte de abscisa negativa. Para $x = -2$ se tiene $2^{-2} = \dfrac{1}{4} > 0 = -2 + 2$, mientras que para $x = -1$ se tiene $2^{-1} = \dfrac{1}{2} < 1 = -1 + 2$. Entre $-2$ y $-1$ la función continua que expresa la diferencia $2^x - (x + 2)$ cambia de signo, por lo que la segunda solución está comprendida entre $-2$ y $-1$. Al probar otros valores se obtiene $x \approx -1{,}69$.

::grafico{f="2^x;x+2" punti="2,4,pieno;-1.69,0.31,pieno" xmin=-4 xmax=4 ymin=-2 ymax=8 legenda="y = 2^x;y = x + 2" titolo="La recta $y = x + 2$ corta a la gráfica de $2^x$ en $x = 2$ y en un punto de abscisa comprendida entre $-2$ y $-1$"}

:::

## Inecuaciones exponenciales

::::teorema{#disequazioni-esponenziali titolo="Inecuaciones con la misma base"}
Sean $f(x)$ y $g(x)$ dos expresiones en la incógnita $x$, consideradas donde están definidas.
- Si $a > 1$, entonces $a^{f(x)} > a^{g(x)} \iff f(x) > g(x)$, por lo que se *conserva* el sentido de la desigualdad.
- Si $0 < a < 1$, entonces $a^{f(x)} > a^{g(x)} \iff f(x) < g(x)$, por lo que se *invierte* el sentido de la desigualdad.

Las mismas equivalencias son válidas con $\geq$ en lugar de $>$. Por ejemplo, $2^x > 4$ equivale a $2^x > 2^2$, es decir, a $x > 2$. En cambio, $\left( \dfrac{1}{3} \right)^{x - 1} \geq 9 = \left( \dfrac{1}{3} \right)^{-2}$ equivale a $x - 1 \leq -2$, es decir, a $x \leq -1$.

::grafico{f="2^x;4" punti="2,4,vuoto" segmenti="2,0,2,4" xmin=-3 xmax=4 ymin=-1 ymax=9 legenda="y = 2^x;y = 4" titolo="La gráfica de $2^x$ está por encima de la recta $y = 4$ exactamente para $x > 2$"}

:::dimostrazione
Se demuestra el caso $a > 1$. El caso $0 < a < 1$ es análogo, con los sentidos de las desigualdades invertidos. Si $f(x) > g(x)$, por el teorema de comparación de potencias de la misma base se obtiene $a^{f(x)} > a^{g(x)}$. Recíprocamente, supongamos que $a^{f(x)} > a^{g(x)}$. Si se cumpliera $f(x) = g(x)$, las dos potencias serían iguales y, si se cumpliera $f(x) < g(x)$, se tendría $a^{f(x)} < a^{g(x)}$. Ambos casos contradicen la hipótesis, por lo que $f(x) > g(x)$.
:::
::::

:::attenzione
El sentido solo se invierte cuando la base está comprendida entre $0$ y $1$. El signo del exponente no influye. Por ejemplo, $2^{-x} > 8$ tiene base $2 > 1$, por lo que equivale a $-x > 3$, es decir, $x < -3$. Aquí el sentido cambia solo en el último paso, al multiplicar ambos miembros por $-1$. En efecto, para $x = -4$ se tiene $2^{4} = 16 > 8$.
:::

:::osservazione{#secondo-membro-negativo titolo="Segundo miembro no positivo"}
Como $a^{f(x)} > 0$ donde el exponente está definido, la inecuación $a^{f(x)} > b$ con $b \leq 0$ se cumple para todo $x$ del dominio del exponente y la inecuación $a^{f(x)} < b$ con $b \leq 0$ no tiene solución. Por ejemplo, $5^x > -3$ se cumple para todo $x$ real y $3^{\frac{1}{x}} \leq 0$ no tiene solución. Si $b > 0$ y el segundo miembro no es una potencia conocida de la base, se escribe $b = a^{\log_a b}$. Por ejemplo, $3^x > 5$ equivale a $x > \log_3 5$.
:::

:::teorema{#disequazioni-sostituzione titolo="Inecuaciones con cambio de variable"}
Las inecuaciones que contienen $a^{2x}$ y $a^x$ se resuelven mediante el cambio de variable $t = a^x$, añadiendo la condición $t > 0$. Se resuelve la inecuación en $t$, se toma la intersección del conjunto de soluciones con $t > 0$ y se vuelve a la incógnita $x$ mediante el teorema sobre inecuaciones con la misma base. Por ejemplo, con $t = 2^x$,
$$
4^x - 3 \cdot 2^x - 4 < 0
\iff
t^2 - 3t - 4 < 0
\iff
(t - 4)(t + 1) < 0
\iff
-1 < t < 4 .
$$
Al tener en cuenta la condición $t > 0$ se obtiene $0 < 2^x < 4$. La desigualdad $2^x > 0$ se cumple para todo $x$, mientras que $2^x < 4 = 2^2$ equivale a $x < 2$ porque la base es mayor que $1$. La solución es, por tanto, $x < 2$.
:::

:::esempio{titolo="Una inecuación con un cociente de expresiones exponenciales"}
Se resuelve $\dfrac{2^x - 8}{3^x - 1} \leq 0$. El denominador se anula para $x = 0$, valor que se excluye. Se estudia el signo del numerador y del denominador.
- El numerador es positivo para $2^x > 8 = 2^3$, es decir, para $x > 3$, y se anula en $x = 3$.
- El denominador es positivo para $3^x > 1 = 3^0$, es decir, para $x > 0$.

El cociente es negativo donde el numerador y el denominador tienen signos opuestos, es decir, para $0 < x < 3$, y se anula en $x = 3$. La solución es, por tanto, $0 < x \leq 3$.
:::

## Modelos de crecimiento y decrecimiento

:::definizione{#modello-discreto titolo="Crecimiento y decrecimiento exponenciales"}
Una cantidad experimenta un **crecimiento exponencial** si en cada intervalo de tiempo de la misma duración se multiplica por un mismo factor $q > 1$. Experimenta un **decrecimiento exponencial** si el factor es $0 < q < 1$. Si se representa por $N_0$ el valor inicial, al cabo de $n$ intervalos el valor es
$$
N_n = N_0 \, q^n .
$$
Si la cantidad aumenta un $p\%$ en cada intervalo, el factor es $q = 1 + \dfrac{p}{100}$. Si disminuye un $p\%$, el factor es $q = 1 - \dfrac{p}{100}$. Por ejemplo, una población de $800$ individuos que crece un $5\%$ al año se describe mediante $N_n = 800 \cdot 1{,}05^n$. Al cabo de dos años cuenta con $800 \cdot 1{,}1025 = 882$ individuos. El porcentaje se aplica cada año al valor del año anterior, por lo que el aumento del segundo año, de $42$ individuos, es mayor que el del primero, de $40$ individuos.
:::

:::teorema{#interesse-composto titolo="Interés compuesto"}
Se invierte un capital $C$ a un tipo de interés anual $i$, expresado en forma decimal, y al final de cada año los intereses se suman al capital. Al cabo de $n$ años, el **montante**, es decir, el capital más los intereses, es
$$
M = C \, (1 + i)^n .
$$
Cada año el capital se multiplica por $1 + i$, por lo que, si el tipo de interés es positivo, el montante sigue un modelo de crecimiento exponencial. Por ejemplo, $2000$ euros al $3\%$ anual dan al cabo de $2$ años $M = 2000 \cdot 1{,}03^2 = 2121{,}80$ euros y al cabo de $10$ años unos $2687{,}83$ euros. Con el **interés simple**, en el que los intereses se calculan siempre sobre el capital inicial, el montante sería $C \, (1 + n i)$, es decir, $2120$ euros al cabo de $2$ años y $2600$ euros al cabo de $10$ años.
:::

:::definizione{#tempo-dimezzamento titolo="Periodo de semidesintegración"}
En una muestra de una sustancia radiactiva, el número de núcleos sin desintegrar disminuye con el tiempo. El **periodo de semidesintegración** $T$ es el tiempo que tarda el número de estos núcleos en reducirse a la mitad. Transcurrido un tiempo $t$, han pasado $\dfrac{t}{T}$ periodos de semidesintegración, por lo que
$$
N(t) = N_0 \left( \frac{1}{2} \right)^{\frac{t}{T}} .
$$
El cociente $\dfrac{t}{T}$ es adimensional porque $t$ y $T$ se miden en la misma unidad. Por ejemplo, el carbono-14 tiene un periodo de semidesintegración de unos $5730$ años. Al cabo de $11\,460$ años, es decir, de dos periodos de semidesintegración, queda $\left( \dfrac{1}{2} \right)^2 = \dfrac{1}{4}$ de los núcleos iniciales.

::grafico{f="100*0.5^(x/5)" punti="0,100,pieno;5,50,pieno;10,25,pieno;15,12.5,pieno" segmenti="5,0,5,50;0,50,5,50;10,0,10,25;0,25,10,25" xmin=0 xmax=20 ymin=0 ymax=100 nomi="t,N" legenda="N = 100 \cdot \left(\frac{1}{2}\right)^{\frac{t}{5}}" titolo="Con $N_0 = 100$ y $T = 5$, el número esperado de núcleos sin desintegrar se reduce a la mitad cada $5$ unidades de tiempo, pasando sucesivamente por los valores $100$, $50$, $25$, $12{,}5$"}

:::

:::definizione{#modello-continuo titolo="Modelo continuo de base e"}
En las ciencias, el crecimiento y el decrecimiento se expresan a menudo mediante la exponencial natural,
$$
N(t) = N_0 \, e^{k t} ,
$$
donde $N_0$ es el valor para $t = 0$ y $k$ es una constante. El modelo describe un crecimiento si $k > 0$ y un decrecimiento si $k < 0$. En cada unidad de tiempo la cantidad se multiplica por $e^{k}$, por lo que el modelo coincide con el modelo $N_0 \, q^t$ con $q = e^{k}$. En el caso de crecimiento, el **tiempo de duplicación** es el tiempo $T$ para el que $e^{kT} = 2$, es decir, $T = \dfrac{\ln 2}{k}$, utilizando el logaritmo natural. Por ejemplo, con $k = 0{,}02$ al año el tiempo de duplicación es de $\dfrac{\ln 2}{0{,}02} \approx 34{,}7$ años.
:::

:::esempio{titolo="Una colonia de bacterias"}
Una colonia de bacterias se duplica cada $20$ minutos y en el instante inicial cuenta con $500$ bacterias. Al cabo de $t$ minutos se han producido $\dfrac{t}{20}$ duplicaciones, por lo que
$$
N(t) = 500 \cdot 2^{\frac{t}{20}} .
$$
Al cabo de dos horas, es decir, $120$ minutos, se han producido $6$ duplicaciones y hay $500 \cdot 2^6 = 32\,000$ bacterias. Para hallar el tiempo que se tarda en llegar a $4000$ bacterias se resuelve la ecuación exponencial $2^{\frac{t}{20}} = 8 = 2^3$, de donde $\dfrac{t}{20} = 3$, es decir, $t = 60$ minutos.
:::
