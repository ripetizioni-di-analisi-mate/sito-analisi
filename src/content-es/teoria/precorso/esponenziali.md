---
titolo: "Ecuaciones e inecuaciones exponenciales"
sommario: "La función a^x con sus propiedades y los métodos para resolver ecuaciones e inecuaciones en las que la incógnita aparece en el exponente."
---

## La función exponencial

:::definizione{#funzione-esponenziale titolo="Función exponencial"}
Para $a > 0$, $a \neq 1$, la **función exponencial** de base $a$ asocia a *cada* $x \in \mathbb{R}$ el número $a^{x}$. Propiedades:

- $a^{x} > 0$ para todo $x \in \mathbb{R}$, por lo que la gráfica está por encima del eje $x$; la recta $y = 0$ es una asíntota horizontal, es decir, la gráfica se acerca al eje $x$ sin tocarlo;
- $a^{0} = 1$, por lo que la gráfica pasa por el punto $(0, 1)$ cualquiera que sea la base;
- la función es **inyectiva**: exponentes distintos dan potencias distintas;
- para $a > 1$ la función es estrictamente **creciente**, es decir, $x_1 < x_2$ implica $a^{x_1} < a^{x_2}$; para $0 < a < 1$ es estrictamente **decreciente**, es decir, $x_1 < x_2$ implica $a^{x_1} > a^{x_2}$.

Todos los métodos de resolución de este capítulo se basan en estas dos propiedades. La inyectividad justifica el paso de las potencias a los exponentes en las ecuaciones; el hecho de que la función sea creciente o decreciente, es decir, su **monotonía**, determina el sentido del signo de desigualdad en las inecuaciones.
:::

:::esempio{titolo="Las dos gráficas fundamentales"}
Para $a = 2$ la función crece; para $a = \dfrac{1}{2}$ decrece, ya que $\left(\dfrac{1}{2}\right)^{x} = 2^{-x}$.

::grafico{f="2^x" xmin=-3 xmax=3 ymin=-0.5 ymax=8 asintoti="y=0" titolo="$y = 2^x$: base mayor que $1$, función creciente"}

::grafico{f="0.5^x" xmin=-3 xmax=3 ymin=-0.5 ymax=8 asintoti="y=0" titolo="$y = \left(\dfrac{1}{2}\right)^x$: base comprendida entre $0$ y $1$, función decreciente"}
:::

:::attenzione
La base $a = 1$ se excluye de la definición, porque $1^{x} = 1$ para todo $x \in \mathbb{R}$. La función constante $1^{x}$ no es inyectiva, por ejemplo $1^{2} = 1^{5}$ con $2 \neq 5$, por lo que a partir de la igualdad de dos potencias de base $1$ no se pueden recuperar los exponentes.

Las bases negativas se excluyen porque la potencia no está definida para todo exponente real. Por ejemplo, con $a = -4$ y $x = \dfrac{1}{2}$ se tendría $(-4)^{\frac{1}{2}} = \sqrt{-4}$, que no es un número real.
:::

:::osservazione
Sean $a$ y $b$ dos bases con $0 < a < b$. Puesto que $\dfrac{b^{x}}{a^{x}} = \left(\dfrac{b}{a}\right)^{x}$ y la base $\dfrac{b}{a}$ es mayor que $1$, el cociente es mayor que $1$ para $x > 0$ y menor que $1$ para $x < 0$. Por tanto $a^{x} < b^{x}$ para $x > 0$, mientras que $a^{x} > b^{x}$ para $x < 0$. Por ejemplo $2^{2} = 4 < 9 = 3^{2}$, mientras que $2^{-1} = \dfrac{1}{2} > \dfrac{1}{3} = 3^{-1}$. Con esta comparación se ordenan dos potencias con el mismo exponente sin calcularlas.

::grafico{f="2^x;3^x" xmin=-3 xmax=2.5 ymin=-1 ymax=10 punti="0,1,pieno;2,4,pieno;2,9,pieno" segmenti="2,0,2,9" legenda="y = 2^x;y = 3^x" titolo="Para $x > 0$ la gráfica de $y = 3^{x}$ está por encima de la de $y = 2^{x}$, para $x < 0$ está por debajo; en $x = 2$ los valores son $4$ y $9$"}
:::

## Las propiedades de las potencias

:::teorema{#regole-delle-potenze titolo="Propiedades de las potencias"}
Para $a > 0$ y $x, y \in \mathbb{R}$:
$$
a^{x} \, a^{y} = a^{x+y}, \qquad
\frac{a^{x}}{a^{y}} = a^{x-y}, \qquad
(a^{x})^{y} = a^{xy}, \qquad
a^{-x} = \frac{1}{a^{x}} .
$$
Se usan para reescribir los dos miembros de una ecuación o de una inecuación como **potencias de la misma base**. Por ejemplo $8^{x} = (2^{3})^{x} = 2^{3x}$ y $\dfrac{1}{9} = 3^{-2}$.
:::

:::teorema{#base-reciproca titolo="Potencias de base inversa"}
Para $a > 0$ y $x \in \mathbb{R}$:
$$
\left(\frac{1}{a}\right)^{x} = a^{-x} .
$$
La igualdad se deduce de la propiedad de la potencia de una potencia, ya que $\dfrac{1}{a} = a^{-1}$ y por tanto $\left(a^{-1}\right)^{x} = a^{-x}$. El valor de $\left(\dfrac{1}{a}\right)^{x}$ en el punto $x$ coincide con el valor de $a^{x}$ en el punto $-x$, por lo que las dos gráficas son simétricas respecto del eje $y$. La regla se usa para reescribir una potencia de base comprendida entre $0$ y $1$ como una potencia de base mayor que $1$. Por ejemplo, la inecuación $\left(\dfrac{1}{2}\right)^{x} > 8$ se reescribe como $2^{-x} > 2^{3}$; la base $2$ es mayor que $1$, por lo que $-x > 3$ y $x < -3$.
:::

:::esempio{titolo="Extracción de una potencia como factor común"}
$$
\begin{aligned}
2^{x+2} - 2^{x} = 24 &\iff 4 \cdot 2^{x} - 2^{x} = 24 \\[6pt]
&\iff 3 \cdot 2^{x} = 24 \\[6pt]
&\iff 2^{x} = 8 = 2^{3} \\[6pt]
&\iff x = 3
\end{aligned}
$$
Por la propiedad del producto de potencias $2^{x+2} = 2^{2} \cdot 2^{x} = 4 \cdot 2^{x}$, por lo que los dos términos contienen el mismo factor $2^{x}$, que se extrae como factor común. En consecuencia, la ecuación se reduce a la forma $2^{x} = 8$, que se resuelve mediante la igualdad de potencias de la misma base.
:::

:::attenzione
Las propiedades de las potencias se refieren a productos, cocientes y potencias de potencias. La suma $2^{x} + 2^{x}$ es igual a $2 \cdot 2^{x} = 2^{x+1}$ y es distinta de $2^{2x}$. Para $x = 2$, por ejemplo, se tiene $2^{2} + 2^{2} = 8 = 2^{3}$, mientras que $2^{2 \cdot 2} = 16$.

Del mismo modo, $(a^{x})^{2} = a^{2x}$ es distinto de $a^{x^{2}}$. Para $a = 2$ y $x = 3$, por ejemplo, se tiene $(2^{3})^{2} = 64$ y $2^{3^{2}} = 2^{9} = 512$.
:::

## Ecuaciones con la misma base

:::teorema{#stessa-base titolo="Igualdad de potencias de la misma base"}
Para $a > 0$, $a \neq 1$:
$$
a^{A} = a^{B} \iff A = B .
$$
Si $A = B$ las dos potencias coinciden; recíprocamente, puesto que la función exponencial es **inyectiva**, $a^{A} = a^{B}$ implica $A = B$. La ecuación en los exponentes es una ecuación algebraica y se resuelve con los métodos habituales.
:::

:::esempio
$$
2^{x+1} = 16 \iff 2^{x+1} = 2^{4} \iff x + 1 = 4 \iff x = 3
$$
El número $16$ se ha reescrito como potencia de $2$, por lo que la igualdad de las potencias **equivale** a la igualdad de los exponentes.
:::

:::esempio{titolo="Exponente de segundo grado"}
$$
\begin{aligned}
2^{x^{2} - 3x} = \frac{1}{4} &\iff 2^{x^{2} - 3x} = 2^{-2} \\[6pt]
&\iff x^{2} - 3x + 2 = 0 \\[6pt]
&\iff x = 1 \ \text{o} \ x = 2
\end{aligned}
$$
El número $\dfrac{1}{4}$ se escribe como $2^{-2}$, por lo que la igualdad de los exponentes da la ecuación de segundo grado $x^{2} - 3x = -2$. Cuando el segundo miembro es igual a $1 = a^{0}$, la ecuación $a^{A} = 1$ equivale a $A = 0$. Por ejemplo, $5^{x^{2} - 4} = 1$ equivale a $x^{2} - 4 = 0$, que tiene soluciones $x = -2$ y $x = 2$.
:::

## Ecuaciones que se resuelven con el logaritmo

:::teorema{#esponenziale-uguale-k titolo="Ecuación exponencial con segundo miembro constante"}
Para $a > 0$, $a \neq 1$ y $k > 0$:
$$
a^{A} = k \iff A = \log_a k .
$$
Por definición, el logaritmo $\log_a k$ es el **exponente** al que hay que elevar $a$ para obtener $k$, por lo que $k = a^{\log_a k}$ y la ecuación se puede reescribir como $a^{A} = a^{\log_a k}$, que equivale a $A = \log_a k$ por la igualdad de potencias de la misma base. El método se usa cuando $k$ *no* es una potencia de $a$ con un exponente racional reconocible.

::grafico{f="3^x;5;-2" xmin=-3 xmax=3 ymin=-2.5 ymax=8 punti="1.465,5,pieno" segmenti="1.465,0,1.465,5" etichette="1.6,1.2,x = log₃ 5" titolo="La recta $y = 5$ corta a $y = 3^{x}$ en un único punto, de abscisa $\log_3 5$; la recta $y = -2$, en rojo, no la corta"}
:::

:::esempio
$$
3^{x} = 5 \iff x = \log_3 5, \qquad
2^{x-1} = 7 \iff x - 1 = \log_2 7 \iff x = 1 + \log_2 7
$$
En el segundo caso el logaritmo da el valor del exponente *completo* $x - 1$, por lo que la solución se obtiene resolviendo la ecuación lineal $x - 1 = \log_2 7$.
:::

:::attenzione
La ecuación $a^{x} = k$ con $k \leq 0$ **no tiene soluciones**, porque $a^{x} > 0$ para todo $x \in \mathbb{R}$. Por ejemplo $2^{x} = -4$ y $5^{x} = 0$ no tienen soluciones: una potencia de base positiva *nunca* es negativa ni nula.
:::

::::teorema{#basi-diverse titolo="Ecuaciones con bases distintas"}
Para $a > 0$, $a \neq 1$ y $b > 0$:
$$
a^{A} = b^{B} \iff A = B \log_a b .
$$
El teorema se aplica cuando las dos bases no se pueden reducir a la misma base con las propiedades de las potencias, como $2$ y $3$. Tras pasar a los exponentes, la ecuación es algebraica y contiene el número $\log_a b$ como coeficiente.

:::dimostrazione
La idea es escribir $b$ como potencia de $a$. Puesto que $b > 0$, por definición de logaritmo $b = a^{\log_a b}$. Por la propiedad de la potencia de una potencia $b^{B} = \left(a^{\log_a b}\right)^{B} = a^{B \log_a b}$, por lo que la ecuación se convierte en $a^{A} = a^{B \log_a b}$. Por la igualdad de potencias de la misma base, esta equivale a $A = B \log_a b$.
:::
::::

:::esempio
$$
\begin{aligned}
2^{x} = 3^{x-1} &\iff x = (x - 1) \log_2 3 \\[6pt]
&\iff x \log_2 3 - x = \log_2 3 \\[6pt]
&\iff x = \frac{\log_2 3}{\log_2 3 - 1}
\end{aligned}
$$
El teorema se aplica con $a = 2$ y $b = 3$. Al desarrollar el segundo miembro se obtiene $x = x \log_2 3 - \log_2 3$; al agrupar los términos con $x$ en el mismo miembro se obtiene $x \log_2 3 - x = \log_2 3$, es decir, $x\,(\log_2 3 - 1) = \log_2 3$. Puesto que $3 > 2$, se tiene $\log_2 3 > 1$, por lo que el coeficiente $\log_2 3 - 1$ no es nulo y la división está permitida. Con $\log_2 3 \approx 1{,}585$ la solución es aproximadamente $2{,}71$.

::grafico{f="2^x;3^(x-1)" xmin=-2 xmax=4 ymin=-1 ymax=12 punti="2.71,6.541,pieno" segmenti="2.71,0,2.71,6.541" legenda="y = 2^x;y = 3^{x-1}" titolo="Las gráficas de $y = 2^{x}$ y $y = 3^{x - 1}$ se cortan en un único punto, de abscisa $\dfrac{\log_2 3}{\log_2 3 - 1}$"}
:::

## Ecuaciones con sustitución

:::teorema{#sostituzione-esponenziale titolo="Método de sustitución"}
Si en la ecuación aparecen $a^{2x} = (a^{x})^{2}$ y $a^{x}$, la sustitución $t = a^{x}$ la transforma en una ecuación algebraica en $t$. Puesto que $a^{x} > 0$ para todo $x$, la nueva incógnita está sujeta a la condición $t > 0$, por lo que las posibles soluciones con $t \leq 0$ **se descartan**. Para cada valor aceptable de $t$, la ecuación $a^{x} = t$ se resuelve mediante la igualdad de potencias de la misma base o mediante el logaritmo.
:::

:::esempio
$$
9^{x} - 4 \cdot 3^{x} + 3 = 0
$$
Puesto que $9^{x} = (3^{x})^{2}$, con la sustitución $t = 3^{x}$, $t > 0$, la ecuación se convierte en $t^{2} - 4t + 3 = 0$, con soluciones $t = 1$ y $t = 3$, ambas positivas y por tanto **aceptables**. De $3^{x} = 1 = 3^{0}$ se deduce que $x = 0$; de $3^{x} = 3$ se deduce que $x = 1$.
:::

:::osservazione
Una ecuación en la que aparecen $a^{2x}$, $(ab)^{x}$ y $b^{2x}$, con $a, b > 0$, se reduce a la sustitución dividiendo ambos miembros entre $b^{2x}$, que es positivo. Por ejemplo, en $4^{x} + 6^{x} = 2 \cdot 9^{x}$ se divide entre $9^{x}$. Puesto que $\dfrac{4^{x}}{9^{x}} = \left(\dfrac{2}{3}\right)^{2x}$ y $\dfrac{6^{x}}{9^{x}} = \left(\dfrac{2}{3}\right)^{x}$, con $t = \left(\dfrac{2}{3}\right)^{x}$, $t > 0$, se obtiene $t^{2} + t - 2 = 0$. Las soluciones son $t = 1$ y $t = -2$; la segunda es negativa y se descarta, por lo que $\left(\dfrac{2}{3}\right)^{x} = 1$ y $x = 0$.
:::

:::attenzione
Una solución negativa de la ecuación en $t$ no da soluciones en $x$. En $4^{x} - 2^{x} - 2 = 0$ la sustitución $t = 2^{x}$ da $t^{2} - t - 2 = 0$, con soluciones $t = 2$ y $t = -1$. La ecuación $2^{x} = -1$ no tiene soluciones, y la expresión $x = \log_2 (-1)$ carece de sentido, porque el logaritmo solo está definido para argumentos positivos. Por tanto, la única solución es $x = 1$, dada por $2^{x} = 2$.
:::

## Inecuaciones exponenciales

::::teorema{#disequazioni-esponenziali titolo="Inecuaciones con la misma base"}
Para $a > 0$, $a \neq 1$:

- si $a > 1$, entonces $a^{A} > a^{B} \iff A > B$: el sentido de la desigualdad se **conserva**, porque la función exponencial de base $a$ es estrictamente creciente;
- si $0 < a < 1$, entonces $a^{A} > a^{B} \iff A < B$: el sentido de la desigualdad se **invierte**, porque la función es estrictamente decreciente.

Las mismas reglas valen con los símbolos $\geq$, $<$, $\leq$. Una inecuación del tipo $a^{A} > k$ con $k > 0$ se reduce a esta forma escribiendo $k$ como potencia de $a$, eventualmente mediante el logaritmo: $k = a^{\log_a k}$. Si en cambio $k \leq 0$, puesto que $a^{A} > 0$, la inecuación $a^{A} > k$ se satisface para *todo* $x$ para el que $A$ está definido y la inecuación $a^{A} < k$ **no tiene soluciones**.

::grafico{f="2^x;0.5^x" xmin=-3 xmax=3 ymin=-0.5 ymax=8 punti="0,1,pieno" titolo="$y = 2^{x}$ crece y $y = \left(\dfrac{1}{2}\right)^{x}$, en trazo discontinuo, decrece; ambas gráficas pasan por $(0, 1)$"}

:::dimostrazione
Se demuestra primero el caso $a > 1$. Si $A > B$, entonces $a^{A} > a^{B}$, porque la función es estrictamente creciente. Recíprocamente, sea $a^{A} > a^{B}$ y supongamos por reducción al absurdo que $A \leq B$. Si $A = B$ las dos potencias son iguales, y si $A < B$ se tiene $a^{A} < a^{B}$ porque la función es creciente; en ambos casos $a^{A} \leq a^{B}$, en contra de la hipótesis. Por tanto $A > B$.

Para $0 < a < 1$ se toma $b = \dfrac{1}{a}$, que es mayor que $1$. Por la regla de las potencias de base inversa $a^{A} = b^{-A}$ y $a^{B} = b^{-B}$, por lo que $a^{A} > a^{B}$ equivale a $b^{-A} > b^{-B}$. Por el caso ya demostrado, esta inecuación equivale a $-A > -B$, es decir, a $A < B$.
:::
::::

:::esempio{titolo="Base mayor que 1"}
$$
3^{2x-1} < 27 \iff 3^{2x-1} < 3^{3} \iff 2x - 1 < 3 \iff x < 2
$$
La base $3$ es mayor que $1$, por lo que el sentido de la desigualdad se **conserva** al pasar a los exponentes.
:::

:::esempio{titolo="Base comprendida entre 0 y 1"}
$$
\left(\frac{1}{2}\right)^{x} > 8 \iff \left(\frac{1}{2}\right)^{x} > \left(\frac{1}{2}\right)^{-3} \iff x < -3
$$
Puesto que $8 = 2^{3} = \left(\dfrac{1}{2}\right)^{-3}$ y la base $\dfrac{1}{2}$ está comprendida entre $0$ y $1$, el sentido de la desigualdad se **invierte** al pasar a los exponentes.

::grafico{f="0.5^x;8" xmin=-5 xmax=2 ymin=-2 ymax=18 area="0.5^x;8;-5;-3" punti="-3,8,vuoto" titolo="La gráfica de $y = \left(\dfrac{1}{2}\right)^{x}$ está por encima de la recta $y = 8$ para $x < -3$"}
:::

:::esempio{titolo="Segundo miembro que no es una potencia de la base"}
$$
3^{x} > 5 \iff 3^{x} > 3^{\log_3 5} \iff x > \log_3 5
$$
$$
\left(\frac{1}{2}\right)^{x} \leq 3 \iff 2^{-x} \leq 2^{\log_2 3} \iff -x \leq \log_2 3 \iff x \geq -\log_2 3
$$
En el primer caso $5 = 3^{\log_3 5}$ y la base $3$ es mayor que $1$, por lo que el sentido se conserva. En el segundo caso la potencia se reescribe con la base inversa $2$, mayor que $1$, y el sentido se conserva al pasar a los exponentes; de la inecuación $-x \leq \log_2 3$ se obtiene entonces $x \geq -\log_2 3$, porque multiplicar por $-1$ invierte el sentido.
:::

## Inecuaciones con sustitución

:::osservazione
En una inecuación la sustitución $t = a^{x}$ se usa como en las ecuaciones, con la misma condición $t > 0$: el conjunto de soluciones de la inecuación en $t$ se debe **intersecar** con $t > 0$ *antes* de volver a la variable $x$. Cada condición obtenida sobre $t$ se traduce después en una inecuación exponencial con la misma base.
:::

:::esempio
$$
4^{x} - 3 \cdot 2^{x} + 2 > 0
$$
Con $t = 2^{x}$, $t > 0$, la inecuación se convierte en $t^{2} - 3t + 2 > 0$. El trinomio tiene raíces $1$ y $2$ y es positivo fuera de las raíces, por lo que la inecuación se satisface para $t < 1$ o $t > 2$; la intersección con $t > 0$ da $0 < t < 1$ o $t > 2$. De $0 < 2^{x} < 1 = 2^{0}$ se deduce que $x < 0$, ya que la base $2$ es mayor que $1$; de $2^{x} > 2$ se deduce que $x > 1$. Las soluciones son $x < 0$ o $x > 1$.

::grafico{f="4^x-3*2^x+2" xmin=-4 xmax=2 ymin=-1 ymax=4 asintoti="y=2" punti="0,0,vuoto;1,0,vuoto" titolo="$y = 4^{x} - 3 \cdot 2^{x} + 2$ es positiva para $x < 0$ y para $x > 1$; la recta $y = 2$, en rojo, es su asíntota horizontal"}
:::

:::esempio{titolo="Inecuación racional"}
$$
\frac{3^{x} - 9}{3^{x} - 1} < 0
$$
El denominador se anula para $3^{x} = 1$, es decir, para $x = 0$, que se debe excluir. El numerador es positivo para $3^{x} > 9 = 3^{2}$, es decir, para $x > 2$, y el denominador es positivo para $3^{x} > 1$, es decir, para $x > 0$. La fracción es negativa donde numerador y denominador tienen signos opuestos, por lo que las soluciones son $0 < x < 2$.

::grafico{f="(3^x-9)/(3^x-1)" xmin=-4 xmax=4 ymin=-8 ymax=14 asintoti="x=0;y=1;y=9" punti="2,0,vuoto" titolo="$y = \dfrac{3^{x} - 9}{3^{x} - 1}$ es negativa para $0 < x < 2$; las rectas $x = 0$, $y = 1$ y $y = 9$ son sus asíntotas"}
:::
