---
titolo: "Fracciones algebraicas"
sommario: "Dominio, simplificación y operaciones con cocientes de polinomios, con ejemplos sobre el signo y los valores excluidos."
---

## Condiciones de existencia

:::definizione{#dominio titolo="Dominio de una fracción algebraica"}
Un **polinomio** en $x$ es una suma de términos, cada uno de los cuales está formado por un número que multiplica a una potencia de $x$. Son polinomios $x+1$, $x^2-4$ y el número $3$. Una **fracción algebraica** es una fracción que tiene un polinomio en el numerador, es decir, encima de la raya de fracción, y otro en el denominador, es decir, debajo de la raya. Un ejemplo es $\dfrac{x+1}{x-3}$.

Cuando se escribe un número en lugar de $x$, el numerador y el denominador se convierten en dos números y el valor de la fracción es su **cociente**, es decir, el resultado de dividir el primero entre el segundo. Para $x=5$, la fracción $\dfrac{x+1}{x-3}$ vale $\dfrac62=3$.

La división entre cero no está definida porque ningún número multiplicado por $0$ da un número distinto de $0$. Para $x=3$, el denominador vale $3-3=0$, es decir, **se anula**, por lo que el cociente no existe. Se dice que en $x=3$ la fracción *no está definida* o que es *indefinida*, y que $3$ es un valor excluido.

La **condición de existencia** de una fracción algebraica es que el denominador sea distinto de cero. Para $\dfrac{x+1}{x-3}$, la condición es $x\ne3$, donde el símbolo $\ne$ se lee «distinto de». El **dominio** es el conjunto de los números que cumplen la condición de existencia, es decir, de los valores admisibles de $x$.

En notación algebraica, $P(x)$ y $Q(x)$ representan los valores de dos polinomios $P$ y $Q$ en el número $x$. El polinomio $Q$ es distinto del polinomio nulo, que vale cero para todo $x$. El dominio de $\dfrac{P(x)}{Q(x)}$ es el conjunto
$$
D=\{x\in\mathbb R:Q(x)\ne0\}.
$$
El símbolo $\mathbb R$ representa el conjunto de los **números reales**, es decir, de todos los números de la recta numérica (enteros, fracciones, números con decimales). El símbolo $\in$ se lee «pertenece a».

La condición solo afecta al denominador. Para $\dfrac{x+1}{x-3}$ se admite el valor $x=-1$ porque el denominador vale $-1-3=-4$. En ese punto el numerador vale $-1+1=0$ y la fracción vale $\dfrac{0}{-4}=0$. La misma regla se aplica cuando el denominador contiene $x^2$ o potencias más altas de $x$.
:::

:::esempio{titolo="Denominadores con dos raíces, con una raíz y sin raíces reales"}
Un **cero** de un polinomio, también llamado **raíz**, es un valor de $x$ para el que el polinomio vale cero. Por tanto, los valores excluidos de una fracción algebraica son los ceros del denominador. Para hallarlos se **factoriza** el denominador, es decir, se escribe como producto. Los términos de un producto se llaman **factores**.

El denominador $x^2-4$ es una diferencia de cuadrados y se factoriza como $(x-2)(x+2)$. Un producto de dos números es cero si al menos uno de los factores es cero. El factor $x-2$ vale cero para $x=2$ y el factor $x+2$ vale cero para $x=-2$. Por tanto, se excluyen $2$ y $-2$.

El denominador $(x-2)^2$ es el producto $(x-2)(x-2)$. Los dos factores son iguales y ambos se anulan para $x=2$, por lo que el único valor excluido es $2$.

El cuadrado de un número real es mayor o igual que cero, por lo que $x^2+1\ge 1$ para todo número real. Así pues, el denominador $x^2+1$ es distinto de cero para cualquier $x$ y no se excluye ningún valor.

| Denominador | Ceros reales | Dominio |
|---|---|---|
| $x^2-4$ | $-2,\ 2$ | $\mathbb R\setminus\{-2,2\}$ |
| $(x-2)^2$ | $2$ | $\mathbb R\setminus\{2\}$ |
| $x^2+1$ | ninguno | $\mathbb R$ |

La expresión $\mathbb R\setminus\{-2,2\}$ se lee «todos los números reales excepto $-2$ y $2$». En la gráfica de $x^2+1$, el punto más bajo de la curva tiene una altura de $1$, por lo que la curva se mantiene por encima del eje horizontal.

::grafico{f="x^2+1" xmin=-3 xmax=3 ymin=-1 ymax=7 titolo="El valor mínimo de x² + 1 es 1, por lo que el denominador se mantiene positivo"}
:::

:::osservazione{titolo="Se escribe una condición para cada expresión inicial"}
En la suma $\dfrac1{x-2}+\dfrac1{x+2}$ hay dos denominadores. El primero se anula para $x=2$ y el segundo para $x=-2$. La suma existe cuando existen ambas fracciones, por lo que las dos condiciones deben cumplirse a la vez.
$$
\begin{cases}
x\ne2\\
x\ne-2
\end{cases}
$$
Las condiciones se determinan a partir de la expresión inicial, una por cada denominador, antes de efectuar los cálculos. Si durante el cálculo se simplifica un factor del denominador, el valor que lo anula sigue excluido porque en ese punto la expresión inicial implicaría dividir entre cero.
:::

:::esempio{titolo="Un coeficiente que puede anularse"}
En la fracción $\dfrac{x+1}{(a-1)x+3}$ aparece, además de $x$, la letra $a$. Se trata de un **parámetro**, es decir, de una letra que representa un número fijo cuyo valor no se especifica. El **coeficiente** de $x$ es el número que multiplica a $x$, por lo que aquí es $a-1$.

Para $a=1$, el coeficiente vale $1-1=0$. El término en $x$ desaparece y el denominador es el número $3$, que es distinto de cero. Por tanto, el dominio es $\mathbb R$.

Para $a\ne1$, el valor de $x$ que anula el denominador se halla resolviendo la **ecuación** $(a-1)x+3=0$, es decir, la igualdad que permite determinar cuándo vale cero el denominador. Los **miembros** de una igualdad son las dos expresiones situadas a la izquierda y a la derecha del signo igual. Se resta $3$ de ambos miembros y después se dividen los dos entre $a-1$, que es distinto de cero.
$$
\begin{aligned}
(a-1)x+3&=0\\[6pt]
(a-1)x&=-3\\[6pt]
x&=-\frac{3}{a-1}.
\end{aligned}
$$
Este es el único valor que hay que excluir. Por ejemplo, para $a=4$, el denominador es $3x+3$ y el valor excluido es $x=-\dfrac33=-1$. En $x=-1$ se anula también el numerador $x+1$. El valor $-1$ sigue excluido porque la condición de existencia depende solo del denominador.

El caso $a=1$ se estudia por separado porque la fórmula del valor excluido contiene una división entre $a-1$ y para $a=1$ se dividiría entre cero.
:::

## Simplificación e igualdad en el dominio inicial

::::teorema{#semplificare titolo="Simplificación de un factor común"}
Una fracción numérica se simplifica dividiendo el numerador y el denominador entre un factor común.
$$
\frac{6}{10}=\frac{3\cdot2}{5\cdot2}=\frac35.
$$
La regla es la misma con los polinomios. Sean $A$, $B$ y $C$ tres polinomios. El cociente $\dfrac{A(x)C(x)}{B(x)C(x)}$ coincide con $\dfrac{A(x)}{B(x)}$ en los puntos en los que $B(x)\ne0$ y $C(x)\ne0$.

Al reescribir la expresión se mantienen ambas condiciones. La condición $C(x)\ne0$ ya no se aprecia en la fracción simplificada, por lo que se escribe junto al resultado.

**Reducir** una fracción algebraica significa simplificarla hasta que el numerador y el denominador ya no tengan factores comunes. La fracción obtenida se llama *irreducible*.

:::dimostrazione
Se fija un valor de $x$ del dominio. Los valores $A(x)$, $B(x)$ y $C(x)$ son tres números, y $C(x)$ es distinto de cero. Por la propiedad de invariancia de la división, un cociente no cambia si se dividen el dividendo y el divisor entre un mismo número distinto de cero. Por tanto, se dividen entre $C(x)$ tanto el numerador como el denominador. En el numerador queda $A(x)$ y en el denominador queda $B(x)$.
:::
::::

:::esempio{titolo="Una fórmula lineal con un punto excluido"}
La fracción $\dfrac{x^2-9}{x-3}$ tiene como condición de existencia $x\ne3$. El numerador $x^2-9$ es una diferencia de cuadrados porque $9=3^2$ y se escribe $(x-3)(x+3)$. Por tanto,
$$
\begin{aligned}
\frac{x^2-9}{x-3}&=\frac{(x-3)(x+3)}{x-3}\\[6pt]
&=x+3 \qquad (x\ne3).
\end{aligned}
$$
El polinomio $x+3$ es **lineal**, es decir, de primer grado, y su gráfica es la recta $y=x+3$. En una gráfica, la **abscisa** de un punto es su coordenada horizontal $x$ y la **ordenada** es su coordenada vertical $y$. Todos los puntos de la recta pertenecen a la gráfica de la fracción salvo el de abscisa $3$. Su ordenada en la recta sería $3+3=6$, por lo que en el punto $(3,6)$ se dibuja un círculo vacío que indica que el punto está excluido.

La forma $x+3$ resulta útil para calcular valores. En $x=4$ se obtiene $4+3=7$. Esta forma se utiliza únicamente para los valores del dominio inicial, es decir, para $x\ne3$.

::grafico{f="x+3" xmin=-4 xmax=7 ymin=-2 ymax=11 punti="3,6,vuoto" titolo="El círculo vacío indica que el punto (3, 6) está excluido"}
:::

:::attenzione{titolo="La simplificación se aplica a los factores"}
Un **sumando** es un término de una suma, mientras que un factor es un término de un producto. En la fracción $\dfrac{x+3}{x}$, definida para $x\ne0$, el numerador es la suma $x+3$. La letra $x$ es un sumando del numerador y no es un factor suyo. Por tanto, se divide cada sumando entre $x$.
$$
\frac{x+3}{x}=\frac xx+\frac3x=1+\frac3x.
$$
En $x=2$ la fracción vale $\dfrac{2+3}{2}=\dfrac52$ y la expresión $1+\dfrac32$ también vale $\dfrac52$. Si se cancelara solo el sumando $x$ del numerador con la $x$ del denominador, quedaría $3$, que es distinto de $\dfrac52$. La comprobación numérica permite así distinguir la transformación correcta de la cancelación de un sumando.
:::

:::esempio{titolo="Un factor que se cancela y otro que permanece"}
En la fracción $\dfrac{(x+4)(x-1)}{(x+4)(x+2)}$, el denominador se anula para $x=-4$ y para $x=-2$, por lo que el dominio excluye $-4$ y $-2$. Para los valores admisibles se cancela el factor común $x+4$ y se obtiene $\dfrac{x-1}{x+2}$.

Las dos exclusiones tienen efectos distintos.

- En $x=-4$, la fórmula simplificada da el valor $\dfrac{-4-1}{-4+2}=\dfrac{-5}{-2}=\dfrac52$. La fracción inicial sigue sin estar definida en ese punto porque allí su denominador vale cero. En la gráfica, el punto $\left(-4,\dfrac52\right)$ se representa con un círculo vacío.
- En $x=-2$, el denominador simplificado $x+2$ sigue anulándose, mientras que el nuevo numerador vale $-2-1=-3$. En la gráfica, la recta vertical discontinua $x=-2$ separa la curva en dos partes llamadas **ramas**.

Una recta discontinua de la gráfica es una **asíntota**, es decir, una recta a la que en este caso la curva se acerca sin tocarla. La asíntota horizontal $y=1$ indica el valor al que se aproxima la fracción cuando $x$ toma valores positivos o negativos de gran valor absoluto. Por ejemplo, para $x=100$ la fracción vale $\dfrac{99}{102}$, casi $1$. La exclusión de $-4$, señalada por el círculo vacío, se conserva únicamente en el dominio escrito junto a la fórmula.

::grafico{f="(x-1)/(x+2)" xmin=-7 xmax=6 ymin=-4 ymax=6 asintoti="x=-2;y=1" punti="-4,2.5,vuoto" titolo="El factor cancelado deja un punto vacío en x = −4"}
:::

## Sumas y restas

::::teorema{#somme titolo="Denominador común mediante factores no nulos"}
Dos fracciones numéricas con denominadores distintos se suman después de escribirlas con el mismo denominador, por ejemplo, el producto de los dos denominadores.
$$
\frac12+\frac13=\frac{1\cdot3}{2\cdot3}+\frac{1\cdot2}{3\cdot2}=\frac{3+2}{6}=\frac56.
$$
Con las fracciones algebraicas se procede del mismo modo. Sean $P$, $Q$, $R$ y $S$ polinomios. En los puntos en que $Q(x)$ y $S(x)$ son ambos distintos de cero se tiene
$$
\frac{P(x)}{Q(x)}\pm\frac{R(x)}{S(x)}
=\frac{P(x)S(x)\pm R(x)Q(x)}{Q(x)S(x)}.
$$
El símbolo $\pm$ se lee «más o menos». La fórmula es válida con el signo más en ambos miembros o con el signo menos en ambos.

El producto $QS$ es un denominador común. Si $Q$ y $S$ tienen factores comunes, se puede elegir un múltiplo común de menor grado, donde el **grado** de un polinomio es el mayor exponente de $x$. El denominador común de menor grado es el **mínimo común múltiplo** de los denominadores, que se abrevia mcm. Es el producto de todos los factores de los denominadores, comunes y no comunes, tomados una sola vez con su mayor exponente.

Un número o un polinomio sin denominador se escribe como fracción con el denominador del otro término. Para $x\ne4$,
$$
\frac{3x}{x-4}-3=\frac{3x}{x-4}-\frac{3(x-4)}{x-4}=\frac{3x-3x+12}{x-4}=\frac{12}{x-4}.
$$
El signo menos delante de la segunda fracción cambia el signo de todos los sumandos de su numerador, por lo que $-3(x-4)$ se convierte en $-3x+12$.

:::dimostrazione
En el dominio, $S(x)$ y $Q(x)$ son distintos de cero, por lo que $\dfrac{S(x)}{S(x)}=1$ y $\dfrac{Q(x)}{Q(x)}=1$. Multiplicar un número por $1$ no cambia su valor. Al multiplicar la primera fracción por $\dfrac{S(x)}{S(x)}$ y la segunda por $\dfrac{Q(x)}{Q(x)}$ se obtienen $\dfrac{P(x)S(x)}{Q(x)S(x)}$ y $\dfrac{R(x)Q(x)}{Q(x)S(x)}$, que tienen el mismo denominador. Por tanto, se suman o se restan sus numeradores, tomando cada uno de ellos en su totalidad.
:::
::::

:::esempio{titolo="Factores comunes con distinta multiplicidad"}
Para sumar $\dfrac{1}{(x-2)^2}$ y $\dfrac{2}{(x-2)(x+2)}$ se excluyen $2$ y $-2$, que anulan los denominadores. La **multiplicidad** de un factor es el número de veces que aparece en un producto. El primer denominador contiene dos veces el factor $x-2$ y el segundo, una sola vez. El denominador común de grado mínimo contiene dos veces el factor $x-2$ y una vez el factor $x+2$, por lo que es $(x-2)^2(x+2)$.

Al primer denominador le falta el factor $x+2$, por lo que en la primera fracción se multiplican el numerador y el denominador por $x+2$. Al segundo le falta una copia de $x-2$, por lo que en la segunda fracción se multiplican ambos por $x-2$. Se obtiene
$$
\begin{aligned}
\frac{1}{(x-2)^2}+\frac{2}{(x-2)(x+2)}
&=\frac{(x+2)+2(x-2)}{(x-2)^2(x+2)}\\[6pt]
&=\frac{x+2+2x-4}{(x-2)^2(x+2)}\\[6pt]
&=\frac{3x-2}{(x-2)^2(x+2)}.
\end{aligned}
$$
Para $x=0$, los dos sumandos originales valen $\dfrac{1}{(-2)^2}=\dfrac14$ y $\dfrac{2}{(-2)\cdot2}=-\dfrac12$, por lo que su suma es $-\dfrac14$. La fracción transformada también vale $\dfrac{-2}{4\cdot2}=-\dfrac14$.
:::

:::esempio{titolo="Denominadores opuestos en una resta"}
El **opuesto** de una expresión se obtiene cambiando el signo de todos sus sumandos. El opuesto de $x-2$ es $-x+2$, es decir, $2-x$, por lo que $2-x=-(x-2)$. Por tanto, para $x\ne2$ se tiene
$$
\frac1{2-x}=\frac1{-(x-2)}=-\frac1{x-2}.
$$
Se sustituye esta igualdad antes de efectuar la resta. Restar $-\dfrac1{x-2}$ equivale a sumar $\dfrac1{x-2}$.
$$
\begin{aligned}
\frac1{x-2}-\frac1{2-x}
&=\frac1{x-2}+\frac1{x-2}\\[6pt]
&=\frac2{x-2}.
\end{aligned}
$$
La gráfica muestra que el resultado es negativo para $x<2$ y positivo para $x>2$. En efecto, el numerador vale $2$, mientras que el denominador $x-2$ cambia de signo en $x=2$. Las dos rectas discontinuas son las asíntotas $x=2$ y $y=0$.

::grafico{f="2/(x-2)" xmin=-4 xmax=7 ymin=-5 ymax=5 asintoti="x=2;y=0" titolo="La diferencia tiene signos opuestos en los dos intervalos separados por x = 2"}
:::

:::attenzione{titolo="Un denominador común puede introducir una exclusión"}
En la suma $\dfrac1{x+1}+\dfrac1{x-1}$, los valores excluidos son $-1$ y $1$. El valor $0$ pertenece al dominio y en $x=0$ los dos sumandos valen $1$ y $-1$, por lo que la suma vale cero.

Si se utiliza $(x+1)(x-1)$ como denominador común, el numerador es $(x-1)+(x+1)=2x$ y se obtiene $\dfrac{2x}{(x+1)(x-1)}$. Esta fracción se puede evaluar en $0$, donde vale $\dfrac{0}{-1}=0$.

Si se añadiera un factor $x$ al denominador común se obtendría $\dfrac{2x^2}{x(x+1)(x-1)}$, cuyo denominador es cero en $x=0$. La nueva exclusión se debe a la multiplicación por $\dfrac{x}{x}$, que solo vale uno para $x\ne0$. Un factor añadido al numerador y al denominador conserva el dominio únicamente si es distinto de cero en todos los puntos del dominio.
:::

## Productos y cancelaciones antes de desarrollar

::::teorema{#prodotti titolo="Producto de dos cocientes"}
El producto de dos fracciones numéricas tiene por numerador el producto de los numeradores y por denominador el producto de los denominadores.
$$
\frac23\cdot\frac45=\frac{2\cdot4}{3\cdot5}=\frac{8}{15}.
$$
Para las fracciones algebraicas, en los puntos en que $Q(x)\ne0$ y $S(x)\ne0$ se tiene
$$
\frac{P(x)}{Q(x)}\cdot\frac{R(x)}{S(x)}
=\frac{P(x)R(x)}{Q(x)S(x)}.
$$
**Desarrollar** un producto de polinomios significa efectuar las multiplicaciones, por ejemplo, pasar de $(x-2)(x+2)$ a $x^2-4$. Los factores comunes a un numerador y a un denominador se identifican cuando los polinomios están factorizados. Por eso se factoriza y se simplifica antes de desarrollar.

:::dimostrazione
Se fija un valor admisible de $x$. El **inverso** de un número $n$ distinto de cero, también llamado **recíproco**, es el número $\dfrac1n$, que multiplicado por $n$ da $1$. Dividir entre $n$ equivale a multiplicar por $\dfrac1n$. Por tanto, los dos cocientes son los productos $P(x)\cdot\dfrac1{Q(x)}$ y $R(x)\cdot\dfrac1{S(x)}$.

Por las propiedades conmutativa y asociativa de la multiplicación, los cuatro factores se reordenan en la forma $P(x)R(x)\cdot\dfrac1{Q(x)}\cdot\dfrac1{S(x)}$. El producto de los dos inversos es el inverso de $Q(x)S(x)$ porque al multiplicarlo por $Q(x)S(x)$ se obtiene $1$. Se obtiene así $P(x)R(x)$ dividido entre $Q(x)S(x)$, es decir, la fórmula.
:::
::::

:::esempio{titolo="Un producto constante con dos puntos excluidos"}
En el producto $\dfrac{x-2}{x+2}\cdot\dfrac{x+2}{x-2}$, la primera fracción excluye $-2$ y la segunda excluye $2$. Una vez determinado el dominio, el producto es $\dfrac{(x-2)(x+2)}{(x+2)(x-2)}$. Se pueden cancelar los dos factores $x-2$ y $x+2$, por lo que el resultado vale $1$ en todos los puntos admisibles. Un resultado que no depende de $x$ se llama *constante*.

Los dos puntos excluidos proceden de fracciones distintas y ambos siguen excluidos en el producto. La gráfica es la recta horizontal de altura $1$ con dos círculos vacíos en los puntos $(-2,1)$ y $(2,1)$.

::grafico{f="1" xmin=-5 xmax=5 ymin=-1 ymax=3 punti="-2,1,vuoto;2,1,vuoto" titolo="El producto vale 1 en todos los puntos admisibles y tiene dos valores excluidos"}
:::

:::esempio{titolo="Cancelaciones parciales entre factores repetidos"}
Los denominadores $x-1$ y $3x$ se anulan para $x=1$ y para $x=0$. Con $x\ne0$ y $x\ne1$ se calcula
$$
\begin{aligned}
\frac{x^2}{x-1}\cdot\frac{(x-1)^2}{3x}
&=\frac{x^2(x-1)^2}{3x(x-1)}\\[6pt]
&=\frac{x(x-1)}{3}.
\end{aligned}
$$
El denominador contiene una sola copia de $x$, por lo que del factor $x^2$ se cancela una copia de $x$ y la otra queda en el numerador. Del mismo modo, queda una copia de $x-1$ en el numerador.

En $x=3$, el producto inicial vale $\dfrac92\cdot\dfrac49=2$ y el resultado vale $\dfrac{3\cdot2}{3}=2$. Por tanto, el cálculo también se puede comprobar sin cancelar antes los factores.
:::

:::esempio{titolo="El signo de un factor cuya resta se escribe en orden inverso"}
En la fracción $\dfrac{-3(x-2)^2}{6(2-x)(x+4)}$ se excluyen $2$ y $-4$, que anulan el denominador. El factor $2-x$ es el opuesto de $x-2$ y se reescribe como $-(x-2)$. El signo menos pasa así al coeficiente del denominador, que pasa de $6$ a $-6$. Después se cancela una copia de $x-2$. El cociente de los coeficientes es $\dfrac{-3}{-6}=\dfrac12$.
$$
\begin{aligned}
\frac{-3(x-2)^2}{6(2-x)(x+4)}
&=\frac{-3(x-2)^2}{-6(x-2)(x+4)}\\[6pt]
&=\frac{x-2}{2(x+4)}.
\end{aligned}
$$
En $x=0$, la expresión inicial vale $-\dfrac{12}{48}=-\dfrac14$. La expresión final vale $\dfrac{-2}{2\cdot4}=-\dfrac14$, es decir, el mismo número. Si se olvidara un signo menos, se obtendría $-\dfrac{x-2}{2(x+4)}$, que en $x=0$ vale $\dfrac14$, por lo que la comprobación numérica permite detectar el error.

El valor $2$ sigue excluido aunque solo anule el numerador de la expresión obtenida.
:::

## Divisiones de fracciones algebraicas

::::teorema{#divisioni titolo="El divisor está definido y es distinto de cero"}
En una división, el primer término es el **dividendo** y el segundo es el **divisor**. El **recíproco** de una fracción distinta de cero se obtiene intercambiando el numerador y el denominador. Dividir entre una fracción equivale a multiplicar por su recíproco.
$$
\frac23:\frac45=\frac23\cdot\frac54=\frac{10}{12}=\frac56.
$$
Para dividir $\dfrac{P(x)}{Q(x)}$ entre $\dfrac{R(x)}{S(x)}$ es necesario que $Q(x)$, $S(x)$ y $R(x)$ sean todos distintos de cero. Las dos primeras condiciones garantizan que existan las dos fracciones. La condición $R(x)\ne0$ garantiza que el divisor sea distinto de cero, porque una fracción vale cero cuando se anula su numerador. En el dominio, la división se escribe
$$
\frac{P(x)}{Q(x)}:\frac{R(x)}{S(x)}
=\frac{P(x)}{Q(x)}\cdot\frac{S(x)}{R(x)}.
$$

:::dimostrazione
En el dominio, $R(x)$ y $S(x)$ son distintos de cero, por lo que las fracciones $\dfrac{R(x)}{S(x)}$ y $\dfrac{S(x)}{R(x)}$ están ambas definidas. Su producto es $\dfrac{R(x)S(x)}{S(x)R(x)}$, que es igual a uno. Por tanto, el segundo factor es el inverso del divisor. Dividir entre un número equivale a multiplicar por su inverso, de modo que al multiplicar el dividendo por $\dfrac{S(x)}{R(x)}$ se obtiene el cociente.
:::
::::

:::esempio{titolo="Dos causas distintas de exclusión"}
En el cociente $\dfrac1{x+3}:\dfrac{x-1}{x+3}$, los denominadores excluyen $-3$. En $x=1$, las dos fracciones están definidas, pero el divisor vale $\dfrac{0}{4}=0$, por lo que también se excluye $1$. El dominio es $\mathbb R\setminus\{-3,1\}$. En el dominio se multiplica por el recíproco del divisor y se cancela $x+3$.
$$
\frac1{x+3}:\frac{x-1}{x+3}=\frac1{x+3}\cdot\frac{x+3}{x-1}=\frac1{x-1}.
$$
La exclusión de $1$ sigue siendo visible en el nuevo denominador. La exclusión de $-3$ ya no se aprecia en la fórmula, por lo que el dominio se escribe junto al resultado. En la gráfica, esta exclusión se representa mediante el círculo vacío de abscisa $-3$ y ordenada $\dfrac{1}{-3-1}=-\dfrac14$.

::grafico{f="1/(x-1)" xmin=-6 xmax=6 ymin=-3 ymax=3 asintoti="x=1;y=0" punti="-3,-0.25,vuoto" titolo="Una división puede dar lugar a un punto excluido en una rama de la gráfica"}
:::

:::esempio{titolo="El orden de las fracciones también cambia el dominio"}
Sean $A=\dfrac{x-2}{x-1}$ y $B=\dfrac{x+2}{x-1}$. Ambas fracciones exigen $x\ne1$.

- En el cociente $A:B$, el divisor es $B$, que se anula para $x=-2$. Por tanto, también se exige $x\ne-2$.
- En el cociente $B:A$, el divisor es $A$, que se anula para $x=2$. Por tanto, también se exige $x\ne2$.

Los dos cocientes tienen, por tanto, dominios distintos. En $x=2$ se tiene $A=\dfrac01=0$ y $B=\dfrac41=4$, por lo que el primer cociente vale $0:4=0$. En la división en orden inverso, ese mismo cero es el divisor, por lo que el segundo cociente no está definido en ese punto.
:::

## Valores numéricos, ceros y signo

:::esempio{#valori titolo="Valor numérico y cero de la fracción"}
El **valor numérico** de una fracción algebraica en un número es el resultado que se obtiene al escribir ese número en lugar de $x$. Para evaluar $\dfrac{x+1}{x-3}$ en $x=5$ se calcula primero el denominador, que vale $5-3=2$. Por tanto, se admite la sustitución y el resultado es $\dfrac{5+1}{2}=\dfrac62=3$. Cuando la fracción tiene un nombre, por ejemplo $f(x)=\dfrac{x+1}{x-3}$, este valor se representa por $f(5)$.

Un **cero de la fracción** es un valor admisible de $x$ para el que la fracción vale cero. Un cociente vale cero cuando el numerador es cero y el denominador es distinto de cero. Para hallar los ceros de $\dfrac{x-4}{x+1}$ se resuelve, por tanto, $x-4=0$, lo que da $x=4$. En $x=4$, el denominador vale $4+1=5$, por lo que $4$ es un cero de la fracción.

El mismo procedimiento permite distinguir los ceros de los puntos excluidos. Para $\dfrac{(x-4)^2}{x-4}$, el único cero del numerador es $4$. En ese punto se anula también el denominador, por lo que $4$ es un valor excluido y la fracción carece de ceros.

En la gráfica de $\dfrac{x-4}{x+1}$, el cero se representa mediante el punto relleno $(4,0)$ y la asíntota vertical es la recta $x=-1$.

::grafico{f="(x-4)/(x+1)" xmin=-6 xmax=8 ymin=-5 ymax=6 asintoti="x=-1" punti="4,0,pieno" titolo="El cero de la fracción tiene abscisa 4, mientras que la abscisa −1 está excluida"}
:::

:::esempio{#segno titolo="Un denominador elevado al cuadrado conserva el signo del numerador"}
Estudiar el **signo** de una fracción significa determinar para qué valores de $x$ es positiva, negativa o igual a cero. El cuadrado de un número distinto de cero es positivo, por lo que para $x\ne-1$ el denominador $(x+1)^2$ es positivo. Dividir entre un número positivo no cambia el signo. Por tanto, el signo de $\dfrac{x-2}{(x+1)^2}$ es el de $x-2$.

El **intervalo** $(a,b)$ es el conjunto de los números comprendidos entre $a$ y $b$, sin incluir los extremos. Los símbolos $-\infty$ y $+\infty$ se leen «menos infinito» y «más infinito» e indican que el intervalo se prolonga indefinidamente en ese sentido. La fracción es negativa en los dos intervalos $(-\infty,-1)$ y $(-1,2)$, vale cero en $2$ y es positiva en el intervalo $(2,+\infty)$.

Los valores menores que $2$ se dividen en dos intervalos porque $-1$ está excluido del dominio. El conjunto en el que la fracción es negativa se escribe también $(-\infty,-1)\cup(-1,2)$, donde el símbolo $\cup$ se lee «unión». En la gráfica, la curva queda por debajo del eje horizontal a ambos lados de la asíntota $x=-1$.

::grafico{f="(x-2)/(x+1)^2" xmin=-6 xmax=7 ymin=-6 ymax=2 asintoti="x=-1" punti="2,0,pieno" titolo="El factor al cuadrado del denominador mantiene el signo en los puntos admisibles"}
:::

:::esempio{titolo="Tabla de signos con numerador y denominador lineales"}
En la fracción $\dfrac{x-1}{x+2}$, el numerador se anula para $x=1$ y el denominador para $x=-2$. Los valores $-2$ y $1$ dividen la recta en tres intervalos. El factor lineal $x-1$ es negativo para $x<1$ y positivo para $x>1$. El factor lineal $x+2$ es negativo para $x<-2$ y positivo para $x>-2$. Por tanto, se conoce el signo de los dos factores en cada intervalo porque ninguno de ellos se anula en su interior.

El cociente de dos números del mismo signo es positivo y el cociente de dos números de signos distintos es negativo. Por ejemplo, si $-2<x<1$, entonces $x-1$ es negativo y $x+2$ es positivo, por lo que el cociente es negativo.

| Intervalo | $x-1$ | $x+2$ | Cociente |
|---|---|---|---|
| $x<-2$ | $-$ | $-$ | $+$ |
| $-2<x<1$ | $-$ | $+$ | $-$ |
| $x>1$ | $+$ | $+$ | $+$ |

En los extremos de los intervalos se aplican las condiciones iniciales. En $x=-2$, el denominador es cero, por lo que el valor está excluido y el cociente no existe. En $x=1$ se anula solo el numerador, por lo que el cociente vale cero.
:::

## Identificación de fracciones equivalentes

::::teorema{#equivalenza titolo="Comparación mediante los productos cruzados"}
Dos fracciones numéricas son iguales cuando son iguales los **productos cruzados**, es decir, los productos del numerador de cada una por el denominador de la otra. Por ejemplo, $\dfrac23=\dfrac46$ y, en efecto, $2\cdot6=12$ y $4\cdot3=12$.

El **dominio común** de dos fracciones algebraicas es el conjunto de los valores de $x$ para los que ambas están definidas. En el dominio común de las fracciones $\dfrac{P(x)}{Q(x)}$ y $\dfrac{R(x)}{S(x)}$, sus valores son iguales si y solo si se cumple $P(x)S(x)=R(x)Q(x)$. La expresión «si y solo si» indica que cada una de las dos igualdades implica la otra.

Si la igualdad de los productos se cumple para todo $x$ del dominio común, las fracciones coinciden en todos esos puntos. Una **función** es una regla que asocia a cada valor admisible de $x$ un único número. Para representar la misma función, las dos fracciones deben tener también el mismo dominio.

:::dimostrazione
Se parte de la igualdad de las dos fracciones y se multiplican ambos miembros por $Q(x)S(x)$. En el primer miembro queda $P(x)S(x)$ y en el segundo queda $R(x)Q(x)$.

En sentido inverso se parte de la igualdad de los productos. El producto $Q(x)S(x)$ es distinto de cero en el dominio común. Por tanto, se dividen ambos miembros entre ese número y se recupera la igualdad de los dos cocientes.
:::
::::

:::esempio{titolo="Cocientes iguales en el dominio común con distintas exclusiones"}
La fracción $\dfrac{x+2}{x^2-4}$ tiene como denominador $(x-2)(x+2)$ y está definida para $x\ne2$ y $x\ne-2$. La fracción $\dfrac1{x-2}$ está definida para $x\ne2$. Los productos cruzados son $(x+2)(x-2)=x^2-4$ y $1\cdot(x^2-4)$, que son iguales para todo $x$. Por tanto, las dos fracciones coinciden en el dominio común, es decir, para $x\ne2,-2$.

En la primera fracción, el numerador y el denominador tienen en común el factor $x+2$. La fórmula simplificada está definida también en $x=-2$, donde vale $\dfrac{1}{-2-2}=-\dfrac14$, mientras que la primera fracción no está definida en ese punto. Por tanto, las dos fracciones representan funciones con dominios distintos aunque el cálculo dé valores iguales en todos los puntos comunes. La gráfica de la primera fracción es la curva de $\dfrac1{x-2}$ con un círculo vacío de abscisa $-2$.

::grafico{f="1/(x-2)" xmin=-6 xmax=7 ymin=-3 ymax=3 asintoti="x=2;y=0" punti="-2,-0.25,vuoto" titolo="Al simplificar se debe mantener el punto excluido del dominio original"}
:::

:::esempio{titolo="Una ecuación que da lugar a un candidato excluido"}
Una **solución** de una ecuación es un valor de $x$ que hace verdadera la igualdad. En la ecuación
$$
\frac{x+1}{x-2}=\frac{3}{x-2}
$$
el dominio común es $x\ne2$. Para todo valor del dominio, el número $x-2$ es distinto de cero, por lo que se pueden multiplicar los dos miembros por $x-2$. Se obtiene $x+1=3$, de donde $x=3-1=2$. El único candidato es $x=2$. En ese punto las fracciones no están definidas, por lo que $2$ no es una solución. La ecuación es **incompatible**, es decir, su conjunto de soluciones es vacío.

Se obtiene el mismo resultado al estudiar la diferencia entre los dos miembros. Su numerador es $(x+1)-3=x-2$, por lo que la diferencia es $\dfrac{x-2}{x-2}$ y vale $1$ en todo el dominio. Los dos miembros solo son iguales donde la diferencia vale cero, y esto no ocurre en ningún punto.

Con el primer método se halla un candidato y se comprueba si es admisible. Con el segundo se comparan directamente los valores en el dominio en que la ecuación tiene sentido.
:::

## Fracciones complejas y aplicaciones

:::esempio{#composte titolo="Dominio de una fracción compleja"}
Una fracción **compleja** contiene otras fracciones en el numerador o en el denominador. En la expresión $\dfrac{1-\dfrac1x}{1+\dfrac1x}$, las dos fracciones interiores $\dfrac1x$ exigen $x\ne0$. El numerador y el denominador de la fracción principal se reescriben cada uno como una sola fracción utilizando $1=\dfrac xx$.
$$
1-\frac1x=\frac{x-1}{x},\qquad 1+\frac1x=\frac{x+1}{x}.
$$
El denominador de la fracción principal, $\dfrac{x+1}{x}$, es el divisor, por lo que se exige que sea distinto de cero. Se anula cuando se anula su numerador, de modo que se excluye también $x=-1$. Las condiciones son
$$
\begin{cases}
x\ne0\\
x\ne-1
\end{cases}
$$
En los puntos admisibles se multiplica el numerador de la fracción principal por el recíproco del divisor. La expresión se convierte en
$$
\begin{aligned}
\frac{1-\frac1x}{1+\frac1x}
&=\frac{x-1}{x}\cdot\frac{x}{x+1}\\[6pt]
&=\frac{x-1}{x+1}.
\end{aligned}
$$
El dominio se comprueba antes de cancelar $x$. Para $x=2$, el cociente original es $\dfrac{\frac12}{\frac32}$, es decir, $\dfrac12\cdot\dfrac23=\dfrac13$, y la fracción final da el mismo número.
:::

:::esempio{#modello titolo="Una fórmula cuyo dominio depende del problema"}
Una ciclista recorre $18\,\mathrm{km}$ a una velocidad constante $v$, expresada en kilómetros por hora ($\mathrm{km/h}$). La duración de un viaje se obtiene dividiendo la distancia entre la velocidad, por lo que el viaje dura $t=\dfrac{18}{v}$ horas. El cociente está definido algebraicamente para $v\ne0$. En este problema, $v$ representa el valor positivo de la velocidad, por lo que se estudia únicamente el tramo en el que $v>0$.

Para $v=9$ se obtiene $t=\dfrac{18}{9}=2$, mientras que para $v=18$ se obtiene $t=\dfrac{18}{18}=1$. Al duplicar la velocidad, el tiempo se reduce a la mitad porque $\dfrac{18}{2v}$ es la mitad de $\dfrac{18}{v}$. En la gráfica, el eje horizontal representa $v$, el eje vertical representa $t$ y los dos puntos rellenos son $(9,2)$ y $(18,1)$.

::grafico{f="18/x" xmin=4 xmax=22 ymin=0 ymax=6 nomi="v,t" punti="9,2,pieno;18,1,pieno" titolo="En el dominio del problema se consideran las velocidades positivas"}
:::

:::esempio{titolo="Del área a la longitud del lado"}
Un parterre rectangular tiene un área de $24\,\mathrm{m^2}$, es decir, $24$ metros cuadrados. Uno de sus lados mide $x-1$ metros y $b$ representa la longitud del otro lado en metros. El área de un rectángulo es el producto de las longitudes de sus lados, por lo que $(x-1)b=24$. Al dividir ambos miembros entre $x-1$ se obtiene $b=\dfrac{24}{x-1}$. La condición algebraica es $x\ne1$.

Como $x-1$ representa la longitud de un lado, que es un número positivo, en el problema debe cumplirse $x>1$. El valor $x=0$ daría $x-1=-1$ y $b=-24$. La ecuación inicial se cumpliría porque $(-1)\cdot(-24)=24$, pero las dos longitudes serían negativas. Para $x=5$, los lados miden $4$ y $6$ metros y su producto da el área inicial.
:::
