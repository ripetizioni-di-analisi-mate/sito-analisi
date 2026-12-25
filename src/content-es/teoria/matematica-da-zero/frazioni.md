---
titolo: "Fracciones"
sommario: "Qué representan las fracciones, cuándo son equivalentes, cómo se simplifican y se comparan, cómo se realizan las cuatro operaciones y se calcula una fracción de una cantidad y cómo se resuelven expresiones con números racionales."
---

## ¿Qué es una fracción?

:::definizione{#frazione titolo="Fracción"}
Una fracción describe parte de una unidad, como un pastel, un rectángulo o una hora. La **fracción** $\dfrac{a}{b}$, con $b \neq 0$, indica que la unidad se divide en $b$ partes iguales y se toman $a$ de ellas. El número debajo de la barra de fracción, $b$, se llama **denominador** y nos dice en cuántas partes se divide el todo. El número de arriba de la barra, $a$, se llama **numerador** y nos dice cuántas partes se toman.

Por ejemplo, para hallar $\dfrac{3}{5}$ de un rectángulo, se divide el rectángulo en $5$ partes iguales y se toman $3$ de ellas.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,1.5 0,1.5" linee="0,0 5,0 5,1.5 0,1.5 0,0;1,0 1,1.5;2,0 2,1.5;3,0 3,1.5;4,0 4,1.5" xmin=-0.3 xmax=5.3 ymin=-0.3 ymax=1.8 titolo="El rectángulo se divide en $5$ partes iguales, de las que $3$ están sombreadas, por lo que la región sombreada representa $\dfrac{3}{5}$ del rectángulo"}

Cada parte por sí misma es $\dfrac{1}{5}$ del rectángulo. Una fracción con numerador $1$ se denomina **fracción unitaria**, y la fracción $\dfrac{3}{5}$ consiste en tres partes de tamaño $\dfrac{1}{5}$.
:::

:::esempio{titolo="Fracciones en la vida cotidiana"}
Un cuarto de hora se escribe $\dfrac{1}{4}$ de hora. Una hora tiene $60$ minutos. Al dividirla en $4$ partes iguales se obtienen partes de $15$ minutos cada una, por lo que un cuarto de hora dura $15$ minutos. Tres cuartos de hora equivalen a $\dfrac{3}{4}$ de hora, es decir, $3$ partes de $15$ minutos cada una, en total $45$ minutos.

Una pizza se corta en $8$ rebanadas iguales. Cada rebanada es $\dfrac{1}{8}$ de la pizza, y $5$ rebanadas constituyen $\dfrac{5}{8}$ de la pizza.
:::

:::definizione{#frazione-come-quoziente titolo="La fracción como cociente"}
Una fracción también representa la división. La fracción $\dfrac{a}{b}$ es el resultado de $a : b$, por lo que la barra de fracción tiene el mismo significado que el signo $:$. Por ejemplo, $\dfrac{12}{4} = 12 : 4 = 3$. Una división puede escribirse como una fracción incluso cuando el resultado no es un número entero, por lo que $3 : 4$ puede escribirse como $\dfrac{3}{4}$.

Ambas interpretaciones dan la misma cantidad. Si se reparten $3$ pizzas idénticas entre $4$ personas, cada persona recibe $3 : 4 = \dfrac{3}{4}$ de una pizza. El mismo resultado se obtiene cortando cada pizza en $4$ rebanadas. De esta manera cada persona recibe una rebanada de cada una de las $3$ pizzas, es decir, $3$ rebanadas de $\dfrac{1}{4}$ de una pizza cada una. A partir de aquí, la división de dos números se escribe generalmente como una fracción.
:::

:::attenzione
El denominador de una fracción siempre es distinto de cero. La expresión $\dfrac{5}{0}$ no está definida porque ningún número multiplicado por $0$ da $5$. El numerador, sin embargo, puede ser $0$, en cuyo caso la fracción es igual a $0$. Por ejemplo, $\dfrac{0}{7} = 0$ porque $0 \cdot 7 = 0$.
:::

## Fracciones propias, impropias y equivalentes a un número entero

:::definizione{#tipi-di-frazioni titolo="Fracciones propias, impropias y equivalentes a un número entero"}
Las fracciones se clasifican comparando el numerador con el denominador.

- Una fracción es **propia** si su numerador es menor que su denominador, como en $\dfrac{3}{5}$. Se toman menos partes de las que forman la unidad, por lo que la fracción es menor que $1$.
- Una fracción es **impropia** si su numerador es mayor que su denominador, como en $\dfrac{7}{4}$. Se toman más partes de las que forman la unidad, por lo que la fracción es mayor que $1$.
- Una fracción **es igual a un entero** si su numerador es un múltiplo de su denominador, como en $\dfrac{8}{4}$ o $\dfrac{5}{5}$. La división no tiene resto, por lo que el valor de la fracción es un entero. Por ejemplo, $\dfrac{8}{4} = 2$ y $\dfrac{5}{5} = 1$.

Una fracción que es igual a un entero y tiene un numerador mayor que su denominador también es impropia. La clasificación nos dice inmediatamente si una fracción es menor que $1$, mayor que $1$ o igual a un entero.
:::

:::esempio{titolo="Una fracción impropia como suma de un entero y una fracción propia"}
La fracción $\dfrac{7}{4}$ consiste en $7$ partes de tamaño $\dfrac{1}{4}$. Cuatro de estas partes hacen una unidad, así que
$$
\frac{7}{4} = \frac{4}{4} + \frac{3}{4} = 1 + \frac{3}{4} .
$$

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,1 0,1;5,0 8,0 8,1 5,1" linee="0,0 4,0 4,1 0,1 0,0;1,0 1,1;2,0 2,1;3,0 3,1;5,0 9,0 9,1 5,1 5,0;6,0 6,1;7,0 7,1;8,0 8,1" etichette="1.2,-0.5,4 cuartos;6.2,-0.5,3 cuartos" xmin=-0.3 xmax=9.3 ymin=-0.9 ymax=1.3 titolo="Siete cuartos equivalen a un rectángulo completo, es decir, $\dfrac{4}{4}$, más $\dfrac{3}{4}$ de un segundo rectángulo del mismo tamaño"}

Este resultado se puede calcular mediante una división con resto. La división $7 : 4$ tiene el cociente $1$ y el resto $3$. El cociente da el número de enteros y el resto es el numerador de la fracción propia sobrante. De manera similar, $23 : 5$ tiene el cociente $4$ y el resto $3$, por lo que $\dfrac{23}{5} = 4 + \dfrac{3}{5}$, y el número $\dfrac{23}{5}$ se encuentra entre $4$ y $5$.
:::

:::osservazione{#frazioni-sulla-retta titolo="Fracciones en la recta numérica"}
En la recta numérica, el segmento de $0$ a $1$ representa una unidad. Para marcar $\dfrac{3}{4}$, se divide este segmento en $4$ partes iguales y se cuentan $3$ partes a partir de $0$. Para marcar $\dfrac{7}{4}$, se siguen contando partes de tamaño $\dfrac{1}{4}$ más allá de $1$ hasta completar $7$ partes.

::grafico{assi=0 uguale=1 linee="-0.2,0 2.32,0;2.24,0.05 2.32,0 2.24,-0.05;0,-0.08 0,0.08;0.25,-0.045 0.25,0.045;0.5,-0.045 0.5,0.045;0.75,-0.045 0.75,0.045;1,-0.08 1,0.08;1.25,-0.045 1.25,0.045;1.5,-0.045 1.5,0.045;1.75,-0.045 1.75,0.045;2,-0.08 2,0.08" punti="0.75,0,pieno,A;1.75,0,pieno,B;2,0,pieno,C" etichette="-0.025,-0.24,0;0.975,-0.24,1;1.975,-0.24,2" xmin=-0.3 xmax=2.4 ymin=-0.35 ymax=0.3 titolo="En la recta numérica graduada en cuartos, $A = \dfrac{3}{4}$ está entre $0$ y $1$, y $B = \dfrac{7}{4}$ está entre $1$ y $2$. También se ha marcado $C = \dfrac{8}{4} = 2$"}

Por tanto, las fracciones propias se encuentran entre $0$ y $1$, las fracciones impropias a la derecha de $1$ y las fracciones iguales a enteros en las marcas de números enteros.
:::

## Fracciones equivalentes y simplificación

:::definizione{#frazioni-equivalenti titolo="Fracciones equivalentes"}
Dos fracciones son **equivalentes** si representan la misma cantidad, es decir, si tienen el mismo valor. Un signo igual se escribe entre fracciones equivalentes. Por ejemplo, la mitad de una pizza es la misma cantidad que dos rebanadas de una pizza cortada en cuatro rebanadas iguales, por lo que $\dfrac{1}{2} = \dfrac{2}{4}$.

Las fracciones equivalentes nos permiten cambiar el denominador de una fracción sin cambiar su valor. Esta es la base para comparar, sumar y restar fracciones.
:::

::::teorema{#proprieta-invariantiva titolo="Propiedad de invariancia"}
Multiplicar el numerador y el denominador de una fracción por el mismo número distinto de cero da una fracción equivalente. Lo mismo ocurre si se dividen el numerador y el denominador por un mismo divisor común. Para $b \neq 0$ y $n \neq 0$ se tiene
$$
\frac{a}{b} = \frac{a \cdot n}{b \cdot n} .
$$
Por ejemplo,
$$
\frac{2}{3} = \frac{2 \cdot 2}{3 \cdot 2} = \frac{4}{6} ,
\qquad
\frac{10}{15} = \frac{10 : 5}{15 : 5} = \frac{2}{3} .
$$
Al multiplicar por $2$, por $3$, por $4$ y así sucesivamente, se pueden obtener tantas fracciones equivalentes como se desee, como en $\dfrac{2}{3} = \dfrac{4}{6} = \dfrac{6}{9} = \dfrac{8}{12}$.

:::dimostrazione
Se divide un rectángulo en $3$ partes iguales y se sombrean $2$ de ellas, de modo que la zona sombreada representa $\dfrac{2}{3}$ del rectángulo. A continuación, se divide cada parte por la mitad. Ahora hay $3 \cdot 2 = 6$ partes, de las cuales $2 \cdot 2 = 4$ están sombreadas, pero la región sombreada sigue siendo la misma. Por tanto $\dfrac{2}{3} = \dfrac{4}{6}$.

::grafico{assi=0 uguale=1 poligoni="0,1.6 4,1.6 4,2.6 0,2.6;0,0 4,0 4,1 0,1" linee="0,1.6 6,1.6 6,2.6 0,2.6 0,1.6;2,1.6 2,2.6;4,1.6 4,2.6;0,0 6,0 6,1 0,1 0,0;1,0 1,1;2,0 2,1;3,0 3,1;4,0 4,1;5,0 5,1" etichette="6.3,2.0,2 partes de 3;6.3,0.4,4 partes de 6" xmin=-0.3 xmax=9.2 ymin=-0.3 ymax=2.9 titolo="Al dividir cada tercio por la mitad, $\dfrac{2}{3}$ del rectángulo se convierte en $\dfrac{4}{6}$ y la región sombreada sigue siendo la misma"}

Si cada parte se corta en $n$ partes iguales, tanto el número de partes como el número de partes sombreadas se multiplican por $n$, mientras que la región sombreada permanece igual. Dividir el numerador y el denominador por el mismo número invierte este razonamiento combinando las partes en grupos iguales.
:::
::::

:::definizione{#minimi-termini titolo="Simplificación y fracciones irreducibles"}
**Simplificar** una fracción significa dividir el numerador y el denominador por un divisor común mayor que $1$. Por la propiedad de invariancia, la fracción resultante es equivalente a la original y utiliza números más pequeños. Una fracción es **irreducible** cuando el único divisor común de su numerador y denominador es $1$, es decir, cuando son primos entre sí.

Por ejemplo,
$$
\frac{18}{24} = \frac{18 : 2}{24 : 2} = \frac{9}{12} = \frac{9 : 3}{12 : 3} = \frac{3}{4} .
$$
El único divisor común de $3$ y $4$ es $1$, por lo que $\dfrac{3}{4}$ es irreducible. La fracción irreducible es la forma más sencilla de escribir ese valor, y los cálculos con ella son más cortos.
:::

:::richiamo{titolo="Máximo común divisor"}
El máximo común divisor $\operatorname{MCD}(a, b)$ es el número más grande que divide tanto $a$ como $b$. Para hallarlo, se descomponen $a$ y $b$ en factores primos y se multiplican los factores primos comunes, cada uno elevado al menor exponente con el que aparece.
:::

:::teorema{#semplificazione titolo="Reducción a la forma irreducible mediante el MCD"}
Dividir el numerador y el denominador por su máximo común divisor reduce la fracción a su forma irreducible en un solo paso. No queda ningún factor primo común después de la división porque todos los factores comunes se incluyen en el máximo común divisor.

Por ejemplo, $84 = 2^2 \cdot 3 \cdot 7$ y $126 = 2 \cdot 3^2 \cdot 7$, por lo que $\operatorname{MCD}(84, 126) = 2 \cdot 3 \cdot 7 = 42$ y
$$
\frac{84}{126} = \frac{84 : 42}{126 : 42} = \frac{2}{3} .
$$
Este método es útil cuando los números son grandes y sus divisores comunes no son inmediatamente evidentes. Si los números son pequeños, se puede obtener el mismo resultado mediante divisiones sucesivas, como en $\dfrac{18}{24}$.
:::

:::attenzione
Solo se pueden simplificar los factores, es decir, los números que se multiplican entre sí. Si un número aparece como sumando tanto en el numerador como en el denominador, no se puede eliminar. Por ejemplo, $\dfrac{2 + 3}{2 + 5} = \dfrac{5}{7}$, mientras que si se suprimieran los dos términos $2$ se obtendría $\dfrac{3}{5}$, un valor distinto.
:::

## Comparación de fracciones

:::teorema{#confronto-stesso-denominatore titolo="Comparación de fracciones con el mismo denominador o el mismo numerador"}
De dos fracciones con el mismo denominador, la que tiene el numerador mayor es mayor. Todas las partes tienen el mismo tamaño, por lo que es mayor la fracción que toma más partes. Por ejemplo, $\dfrac{5}{8} > \dfrac{3}{8}$.

De dos fracciones con el mismo numerador, la que tiene el denominador más pequeño es mayor. En este caso, el conjunto se divide en menos partes y, por tanto, cada parte es más grande. Por ejemplo, $\dfrac{2}{3} > \dfrac{2}{5}$ porque un tercio de una pizza es más grande que un quinto.
:::

:::richiamo{titolo="Mínimo común múltiplo"}
El mínimo común múltiplo $\operatorname{mcm}(a, b)$ es el menor número distinto de cero que es un múltiplo de $a$ y $b$. Para hallarlo, se multiplican todos los factores primos que aparecen en $a$ o en $b$, comunes y no comunes, cada uno elevado al mayor exponente con el que aparece.
:::

:::definizione{#minimo-comune-denominatore titolo="Mínimo común denominador"}
Para comparar, sumar o restar fracciones con distinto denominador, se sustituyen por fracciones equivalentes que tengan el mismo denominador. El menor denominador que se puede utilizar es el mínimo común múltiplo de los denominadores y se llama **mínimo común denominador**.

Para escribir de nuevo cada fracción se utiliza la propiedad de invariancia. Se divide el denominador común por el denominador de la fracción y se multiplican el numerador y el denominador de la fracción por el cociente obtenido. Para $\dfrac{5}{6}$ y $\dfrac{3}{4}$ se obtiene $\operatorname{mcm}(6, 4) = 12$. Como $12 : 6 = 2$ y $12 : 4 = 3$, se obtiene
$$
\frac{5}{6} = \frac{5 \cdot 2}{6 \cdot 2} = \frac{10}{12} ,
\qquad
\frac{3}{4} = \frac{3 \cdot 3}{4 \cdot 3} = \frac{9}{12} .
$$
:::

:::teorema{#confronto-frazioni titolo="Comparación de fracciones con distinto denominador"}
Para comparar dos fracciones con distinto denominador, se reducen al mínimo común denominador y se comparan los numeradores. Las fracciones $\dfrac{5}{6}$ y $\dfrac{3}{4}$ se convierten en $\dfrac{10}{12}$ y $\dfrac{9}{12}$, y $10 > 9$, por lo que $\dfrac{5}{6} > \dfrac{3}{4}$. La mayor fracción se encuentra más a la derecha en la recta numérica.

::grafico{assi=0 uguale=1 poligoni="0,1.6 10,1.6 10,2.6 0,2.6;0,0 9,0 9,1 0,1" linee="0,1.6 12,1.6 12,2.6 0,2.6 0,1.6;2,1.6 2,2.6;4,1.6 4,2.6;6,1.6 6,2.6;8,1.6 8,2.6;10,1.6 10,2.6;0,0 12,0 12,1 0,1 0,0;3,0 3,1;6,0 6,1;9,0 9,1" etichette="12.6,2.1,5 sextos = 10 de 12;12.6,0.5,3 cuartos = 9 de 12" xmin=-0.3 xmax=22 ymin=-0.3 ymax=2.9 titolo="Al dividir la misma unidad en $12$ partes, $\dfrac{5}{6}$ ocupa $10$ partes y $\dfrac{3}{4}$ ocupa $9$"}

Si los denominadores son positivos, también se pueden comparar los **productos cruzados**: $\dfrac{a}{b} > \dfrac{c}{d}$ cuando $a \cdot d > b \cdot c$. Esta regla se deduce de la comparación de las fracciones con denominador común $b \cdot d$, ya que $\dfrac{a}{b} = \dfrac{a \cdot d}{b \cdot d}$ y $\dfrac{c}{d} = \dfrac{b \cdot c}{b \cdot d}$. Por ejemplo, $\dfrac{4}{7} > \dfrac{5}{9}$ porque $4 \cdot 9 = 36$ es mayor que $7 \cdot 5 = 35$.
:::

## Suma y resta

:::teorema{#addizione-sottrazione titolo="Suma y resta de fracciones"}
Para sumar o restar dos fracciones con el mismo denominador, se suman o se restan los numeradores y se conserva el denominador:
$$
\frac{a}{b} + \frac{c}{b} = \frac{a + c}{b} ,
\qquad
\frac{a}{b} - \frac{c}{b} = \frac{a - c}{b} .
$$
Por ejemplo, $\dfrac{2}{7} + \dfrac{3}{7} = \dfrac{5}{7}$ porque dos partes de tamaño un séptimo más tres partes de tamaño un séptimo dan cinco partes de tamaño un séptimo.

Si los denominadores son distintos, primero se reducen las fracciones al mínimo común denominador. Las partes son entonces del mismo tamaño y se pueden contar juntas. Por ejemplo,
$$
\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6} ,
\qquad
\frac{3}{4} - \frac{1}{6} = \frac{9}{12} - \frac{2}{12} = \frac{7}{12} .
$$

::grafico{assi=0 uguale=1 poligoni="0,2.4 3,2.4 3,3.2 0,3.2;0,1.2 2,1.2 2,2 0,2;0,0 5,0 5,0.8 0,0.8" linee="0,2.4 6,2.4 6,3.2 0,3.2 0,2.4;3,2.4 3,3.2;0,1.2 6,1.2 6,2 0,2 0,1.2;2,1.2 2,2;4,1.2 4,2;0,0 6,0 6,0.8 0,0.8 0,0;1,0 1,0.8;2,0 2,0.8;3,0 3,0.8;4,0 4,0.8;5,0 5,0.8" etichette="6.3,2.65,un medio;6.3,1.45,un tercio;6.3,0.25,cinco sextos" xmin=-0.3 xmax=9.3 ymin=-0.3 ymax=3.5 titolo="La mitad del rectángulo equivale a $3$ sextos y un tercio equivale a $2$ sextos, por lo que $\dfrac{1}{2} + \dfrac{1}{3} = \dfrac{5}{6}$"}

Un entero puede escribirse como una fracción con el denominador $1$. Por ejemplo, $2 = \dfrac{2}{1} = \dfrac{10}{5}$, por lo que $2 - \dfrac{3}{5} = \dfrac{10}{5} - \dfrac{3}{5} = \dfrac{7}{5}$. A continuación, se simplifica el resultado hasta obtener una fracción irreducible, si es posible.
:::

:::attenzione
Al sumar dos fracciones no se suman por separado sus numeradores y sus denominadores. Por ejemplo, $\dfrac{1}{3} + \dfrac{1}{3} = \dfrac{2}{3}$, mientras que la adición de los numeradores y denominadores por separado daría $\dfrac{2}{6} = \dfrac{1}{3}$, que es igual a solo uno de los dos sumandos.
:::

:::richiamo{titolo="Regla de los signos para la división"}
El cociente de dos enteros distintos de cero es positivo si tienen el mismo signo y negativo si tienen signos diferentes.
:::

:::teorema{#segno-frazione titolo="El signo de una fracción"}
Una fracción es el cociente de su numerador y denominador, por lo que su signo sigue la regla de los signos. Si el numerador y el denominador tienen diferentes signos, la fracción es negativa. Si tienen el mismo signo, la fracción es positiva. El signo está escrito delante de la fracción:
$$
\frac{-3}{4} = \frac{3}{-4} = -\frac{3}{4} ,
\qquad
\frac{-3}{-4} = \frac{3}{4} .
$$
Las fracciones con signo se suman y se restan como los enteros, una vez expresadas con su mínimo común denominador. Por ejemplo,
$$
-\frac{3}{4} + \frac{5}{6} = -\frac{9}{12} + \frac{10}{12} = \frac{1}{12} .
$$
:::

## Multiplicación, división y potencias

::::teorema{#moltiplicazione-frazioni titolo="Multiplicación de fracciones"}
Para $b \neq 0$ y $d \neq 0$, el producto de dos fracciones es la fracción cuyo numerador es el producto de los numeradores y cuyo denominador es el producto de los denominadores:
$$
\frac{a}{b} \cdot \frac{c}{d} = \frac{a \cdot c}{b \cdot d} .
$$
Multiplicar por una fracción significa tomar esa fracción de una cantidad, por lo que $\dfrac{2}{3} \cdot \dfrac{3}{4}$ es $\dfrac{2}{3}$ de $\dfrac{3}{4}$. Antes de multiplicar, se puede simplificar un factor común al numerador de una fracción y al denominador de la otra, ya que el producto es una sola fracción con todos estos factores por encima y por debajo de la barra. Esta operación se llama **simplificación cruzada**. Por ejemplo, $6$ y $9$ son divisibles por $3$, y $10$ y $25$ son divisibles por $5$, así que
$$
\frac{6}{25} \cdot \frac{10}{9} = \frac{2 \cdot 2}{5 \cdot 3} = \frac{4}{15} .
$$
Para multiplicar un entero por una fracción, se escribe el entero como una fracción de denominador $1$. Por ejemplo, $3 \cdot \dfrac{2}{7} = \dfrac{3}{1} \cdot \dfrac{2}{7} = \dfrac{6}{7}$.

:::dimostrazione
Se divide un rectángulo en $4$ columnas iguales y se toman $3$ de ellas, es decir, $\dfrac{3}{4}$ del rectángulo. A continuación, se divide el rectángulo en $3$ filas iguales y se sombrean $2$ filas dentro de las columnas elegidas. La región sombreada es, por tanto, $\dfrac{2}{3}$ de $\dfrac{3}{4}$ del rectángulo.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,2 0,2" linee="0,0 4,0 4,3 0,3 0,0;1,0 1,3;2,0 2,3;3,0 3,3;0,1 4,1;0,2 4,2" xmin=-0.3 xmax=4.3 ymin=-0.3 ymax=3.3 titolo="Al tomar $\dfrac{2}{3}$ de $\dfrac{3}{4}$ del rectángulo se obtienen $2 \cdot 3 = 6$ cuadrados pequeños de un total de $3 \cdot 4 = 12$, es decir, $\dfrac{6}{12} = \dfrac{1}{2}$ del rectángulo"}

El rectángulo consta de $3 \cdot 4 = 12$ cuadrados iguales, el producto de los denominadores. La región sombreada contiene $2 \cdot 3 = 6$ cuadrados, el producto de los numeradores. Por tanto $\dfrac{2}{3} \cdot \dfrac{3}{4} = \dfrac{6}{12} = \dfrac{1}{2}$.
:::
::::

:::definizione{#reciproco titolo="Inversa de una fracción"}
La **inversa** de una fracción $\dfrac{a}{b}$, con $a \neq 0$ y $b \neq 0$, es la fracción $\dfrac{b}{a}$, que se obtiene al intercambiar el numerador y el denominador. El producto de una fracción por su inversa es igual a $1$ porque $\dfrac{a}{b} \cdot \dfrac{b}{a} = \dfrac{a \cdot b}{b \cdot a}$ tiene el mismo numerador y denominador.

Por ejemplo, el inverso de $\dfrac{2}{5}$ es $\dfrac{5}{2}$, y el inverso de $3 = \dfrac{3}{1}$ es $\dfrac{1}{3}$. El inverso de un número negativo es negativo. Por ejemplo, el inverso de $-\dfrac{4}{7}$ es $-\dfrac{7}{4}$. El número $0$ no tiene inverso porque la expresión $\dfrac{1}{0}$ no está definida. El inverso se utiliza en la división de fracciones.
:::

::::teorema{#divisione-frazioni titolo="División de fracciones"}
El cociente de dos fracciones se calcula multiplicando la primera por la inversa de la segunda. Para $b \neq 0$, $c \neq 0$ y $d \neq 0$ se tiene
$$
\frac{a}{b} : \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c} .
$$
Por ejemplo,
$$
\frac{3}{4} : \frac{3}{8} = \frac{3}{4} \cdot \frac{8}{3} = 2 ,
\qquad
5 : \frac{1}{3} = 5 \cdot \frac{3}{1} = 15 .
$$
El primer resultado nos dice que tres cuartas partes de una pizza contienen $2$ porciones de tres octavos cada una. El segundo nos dice que $5$ pizzas contienen $15$ tercios de una pizza.

:::dimostrazione
El cociente es el número que, cuando se multiplica por el divisor, da el dividendo. Por ejemplo, $12 : 4 = 3$ porque $3 \cdot 4 = 12$. El número $\dfrac{a}{b} \cdot \dfrac{d}{c}$ tiene esta propiedad porque multiplicarlo por el divisor $\dfrac{c}{d}$ da
$$
\left( \frac{a}{b} \cdot \frac{d}{c} \right) \cdot \frac{c}{d} = \frac{a}{b} \cdot \left( \frac{d}{c} \cdot \frac{c}{d} \right) = \frac{a}{b} \cdot 1 = \frac{a}{b} .
$$
El primer paso utiliza la propiedad asociativa de la multiplicación. El segundo se basa en que el producto de una fracción por su inversa es igual a $1$. Con los números en el ejemplo se obtiene $2 \cdot \dfrac{3}{8} = \dfrac{6}{8} = \dfrac{3}{4}$, por lo que $\dfrac{3}{4} : \dfrac{3}{8} = 2$.
:::
::::

:::definizione{#potenza-di-una-frazione titolo="Potencia de una fracción"}
Para $b \neq 0$ y un número natural $n \geq 1$, la potencia $\left( \dfrac{a}{b} \right)^n$ es el producto de $n$ factores iguales a $\dfrac{a}{b}$, al igual que para los números naturales. Según la regla de la multiplicación, se multiplican entre sí $n$ numeradores iguales a $a$ y, por separado, $n$ denominadores iguales a $b$, por lo que
$$
\left( \frac{a}{b} \right)^n = \frac{a^n}{b^n} .
$$
Por ejemplo, $\left( \dfrac{2}{3} \right)^2 = \dfrac{2}{3} \cdot \dfrac{2}{3} = \dfrac{4}{9}$. Para una fracción negativa se aplica la regla para potencias de enteros, por lo que $\left( -\dfrac{1}{2} \right)^3 = -\dfrac{1}{8}$ porque el exponente es impar, y $\left( -\dfrac{1}{2} \right)^2 = \dfrac{1}{4}$ porque el exponente es par. Las otras propiedades de las potencias se dan en el capítulo sobre potencias y raíces.
:::

:::attenzione
Cuando un exponente se aplica a toda la fracción, se encierra la fracción entre paréntesis. Sin paréntesis, el exponente se aplica solo al número en el que está escrito. Por ejemplo, $\left( \dfrac{2}{3} \right)^2 = \dfrac{4}{9}$, mientras que $\dfrac{2^2}{3} = \dfrac{4}{3}$.
:::

## Fracción de una cantidad

:::definizione{#frazione-di-un-numero titolo="Fracción de una cantidad"}
Encontrar $\dfrac{a}{b}$ de una cantidad $N$ significa dividir $N$ en $b$ partes iguales y tomar $a$ de ellas. El resultado es el producto $\dfrac{a}{b} \cdot N$, que se calcula en dos pasos. La división $\dfrac{N}{b}$ da el valor de una parte y al multiplicar ese valor por $a$ se obtiene la cantidad buscada.

Por ejemplo, para calcular $\dfrac{2}{5}$ de $350$ euros se procede de la siguiente manera. Una parte vale $\dfrac{350}{5} = 70$ euros y dos partes $70 \cdot 2 = 140$ euros. Una fracción propia de una cantidad es menor que esa cantidad, y una fracción impropia es mayor.

::grafico{assi=0 uguale=1 poligoni="0,0 2,0 2,1 0,1" linee="0,0 5,0 5,1 0,1 0,0;1,0 1,1;2,0 2,1;3,0 3,1;4,0 4,1" etichette="0.1,-0.55,2 partes = 140 euros;0.1,-1.15,5 partes = 350 euros" xmin=-0.3 xmax=11 ymin=-1.5 ymax=1.4 titolo="Las $5$ partes valen en total $350$ euros y cada una vale $70$ euros, por lo que las $2$ partes sombreadas valen $140$ euros"}
:::

:::esempio{titolo="Un descuento expresado como fracción"}
Un par de zapatos cuesta $80$ euros y se aplica un descuento de $\dfrac{1}{5}$ de su precio. El descuento es de $\dfrac{80}{5} = 16$ euros, por lo que el importe pagado es de $80 - 16 = 64$ euros.

Se obtiene el mismo resultado al observar que se paga la fracción restante del precio, $1 - \dfrac{1}{5} = \dfrac{4}{5}$. Una quinta parte de $80$ euros vale $16$ euros, por lo que $\dfrac{4}{5}$ vale $16 \cdot 4 = 64$ euros.
:::

:::teorema{#problema-inverso titolo="Cálculo del total a partir de una parte"}
Si se conoce la parte y se quiere hallar el total, se realizan las operaciones inversas en orden inverso. Dividir la parte por el numerador da el valor de una parte del tamaño $\dfrac{1}{b}$. Se multiplica este valor por el denominador. Este cálculo es equivalente a dividir la parte por la fracción.

Por ejemplo, $\dfrac{2}{7}$ de una ruta mide $18$ km. Una séptima parte de la ruta mide $\dfrac{18}{2} = 9$ km, por lo que toda la ruta mide $9 \cdot 7 = 63$ km. Al dividir entre la fracción se obtiene el mismo número, ya que $18 : \dfrac{2}{7} = 18 \cdot \dfrac{7}{2} = 63$.

::grafico{assi=0 uguale=1 poligoni="0,0 2,0 2,1 0,1" linee="0,0 7,0 7,1 0,1 0,0;1,0 1,1;2,0 2,1;3,0 3,1;4,0 4,1;5,0 5,1;6,0 6,1" etichette="0.2,-0.55,2 partes = 18 km;0.2,-1.15,7 partes = 63 km" xmin=-0.3 xmax=14 ymin=-1.5 ymax=1.4 titolo="Las $2$ partes sombreadas miden $18$ km en total, por lo que cada parte mide $9$ km y el recorrido de $7$ partes mide $63$ km"}
:::

:::esempio{titolo="Fracción de la cantidad restante"}
De un saco de $30$ kg de patatas se utilizan primero $\dfrac{1}{3}$ del contenido y después $\dfrac{1}{4}$ de lo que queda. Después de sacar la primera porción, quedan $\dfrac{2}{3}$ del saco, es decir, $\dfrac{30}{3} \cdot 2 = 20$ kg. La segunda cantidad es $\dfrac{1}{4}$ de $20$ kg, es decir, $5$ kg, por lo que al final quedan $20 - 5 = 15$ kg.

El cálculo es el mismo usando fracciones. Después de retirar la segunda cantidad quedan $\dfrac{3}{4}$ de $\dfrac{2}{3}$ del saco y se tiene $\dfrac{3}{4} \cdot \dfrac{2}{3} = \dfrac{6}{12} = \dfrac{1}{2}$. La mitad de $30$ kg es de $15$ kg.
:::

:::attenzione
En el ejemplo de la patata, la segunda fracción se refiere a lo que queda en lugar de todo el saco, por lo que no se pueden añadir las dos fracciones. Si se sumaran las dos fracciones se obtendría $\dfrac{1}{3} + \dfrac{1}{4} = \dfrac{7}{12}$ del saco, es decir, $17{,}5$ kg utilizados y $12{,}5$ kg restantes, mientras que en realidad quedan $15$ kg.
:::

## Números y expresiones racionales

:::definizione{#numeri-razionali titolo="Números racionales"}
Un **número racional** es un número que puede escribirse como una fracción $\dfrac{a}{b}$, donde $a$ y $b$ son enteros y $b \neq 0$. El conjunto de números racionales se denota por $\mathbb{Q}$. Las fracciones equivalentes representan el mismo número racional, por lo que $\dfrac{1}{2}$, $\dfrac{2}{4}$ y $\dfrac{-3}{-6}$ son tres formas de escribir el mismo número.

Cada entero es racional, ya que, por ejemplo, $5 = \dfrac{5}{1}$ y $-2 = \dfrac{-2}{1}$. Por tanto, el conjunto $\mathbb{Q}$ contiene el conjunto $\mathbb{Z}$ de números enteros, que a su vez contiene el conjunto $\mathbb{N}$ de números naturales. En $\mathbb{Q}$, la división por un número distinto de cero siempre da un número racional, mientras que en $\mathbb{Z}$, la división $3 : 4$ no da un número entero.

Cada número racional corresponde a un punto en la recta numérica. Los números negativos se encuentran a la izquierda de $0$, y de dos números el mayor está más a la derecha.

::grafico{assi=0 uguale=1 linee="-2.4,0 2.5,0;2.42,0.06 2.5,0 2.42,-0.06;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1" punti="-1.5,0,pieno,A;-0.6667,0,pieno,B;1.25,0,pieno,C" etichette="-2.08,-0.36,−2;-1.08,-0.36,−1;-0.03,-0.36,0;0.97,-0.36,1;1.97,-0.36,2" xmin=-2.6 xmax=2.6 ymin=-0.55 ymax=0.45 titolo="Los números racionales $A = -\dfrac{3}{2}$, $B = -\dfrac{2}{3}$ y $C = \dfrac{5}{4}$ aparecen en ese orden en la recta numérica, por lo que $-\dfrac{3}{2} < -\dfrac{2}{3} < \dfrac{5}{4}$"}

:::

:::teorema{#espressioni-con-frazioni titolo="Expresiones con fracciones"}
Las expresiones con fracciones siguen el mismo orden de operaciones que las expresiones con enteros. Primero se calculan las expresiones entre paréntesis, luego las que están entre corchetes y, por último, las que están entre llaves. En una expresión sin signos de agrupación, primero se calculan las potencias, luego se realizan las multiplicaciones y las divisiones en el orden en que aparecen y, por último, las sumas y las restas. Cada resultado intermedio se reduce a una fracción irreducible para trabajar con números pequeños.

Por ejemplo,
$$
\begin{aligned}
\left( \frac{1}{2} + \frac{1}{4} \right) \cdot \frac{8}{9} - \frac{1}{3}
&= \frac{3}{4} \cdot \frac{8}{9} - \frac{1}{3} \\[6pt]
&= \frac{2}{3} - \frac{1}{3} \\[6pt]
&= \frac{1}{3} .
\end{aligned}
$$
La suma entre paréntesis es $\dfrac{2}{4} + \dfrac{1}{4} = \dfrac{3}{4}$. En el producto $\dfrac{3}{4} \cdot \dfrac{8}{9}$ se pueden simplificar en cruz $3$ con $9$ y $4$ con $8$, de modo que se obtiene $\dfrac{1 \cdot 2}{1 \cdot 3} = \dfrac{2}{3}$.
:::

:::esempio{titolo="Expresión con potencias y corchetes"}
$$
\begin{aligned}
\left[ \left( \frac{2}{3} \right)^2 \cdot \frac{3}{2} - \frac{1}{6} \right] : \frac{5}{4}
&= \left[ \frac{4}{9} \cdot \frac{3}{2} - \frac{1}{6} \right] : \frac{5}{4} \\[6pt]
&= \left[ \frac{2}{3} - \frac{1}{6} \right] : \frac{5}{4} \\[6pt]
&= \frac{1}{2} : \frac{5}{4} \\[6pt]
&= \frac{1}{2} \cdot \frac{4}{5} = \frac{2}{5} .
\end{aligned}
$$
Dentro de los corchetes se calcula primero la potencia $\left( \dfrac{2}{3} \right)^2 = \dfrac{4}{9}$, luego el producto $\dfrac{4}{9} \cdot \dfrac{3}{2} = \dfrac{12}{18} = \dfrac{2}{3}$ y, por último, la diferencia $\dfrac{4}{6} - \dfrac{1}{6} = \dfrac{3}{6} = \dfrac{1}{2}$. Dividir entre $\dfrac{5}{4}$ equivale a multiplicar por su inverso $\dfrac{4}{5}$.
:::

:::attenzione
Las divisiones consecutivas se realizan de izquierda a derecha. Cambiar el orden cambia el resultado. Por ejemplo,
$$
\frac{1}{2} : \frac{1}{4} : 2 = 2 : 2 = 1 ,
$$
mientras que, si se efectuara primero la segunda división, se obtendría $\dfrac{1}{2} : \dfrac{1}{8} = 4$.
:::
