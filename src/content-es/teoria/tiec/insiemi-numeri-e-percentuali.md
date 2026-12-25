---
titolo: "Conjuntos, números y porcentajes"
sommario: "Operaciones con conjuntos y recuento mediante diagramas de Venn, conjuntos numéricos, decimales exactos y periódicos, comparación de números reales, desigualdades, valor absoluto, máximo común divisor, mínimo común múltiplo y porcentajes, con métodos para responder con rapidez a las preguntas del TIEC."
---

## Conjuntos y operaciones con conjuntos

:::definizione{#insieme titolo="Conjuntos, pertenencia y conjunto vacío"}
Un **conjunto** es una colección de objetos, llamados elementos, para la que se puede determinar sin ambigüedad si un objeto dado pertenece a ella. Si $x$ es un elemento del conjunto $A$, escribimos $x \in A$ y lo leemos como "$x$ pertenece a $A$". Del opuesto, escribimos $x \notin A$. Hay dos formas de describir un conjunto.

- Enumerar sus elementos en llaves, como en $A = \{1, 2, 3, 6\}$.
- Especifique la propiedad que caracteriza sus elementos, como en $A = \{x \in \mathbb{N} : x \text{ es divisor de } 6\}$.

Las dos expresiones denotan el mismo conjunto. El conjunto sin elementos se denomina **conjunto vacío** y se indica con $\varnothing$. Por ejemplo, el conjunto de números naturales menores que $0$ está vacío. El número de elementos de un conjunto finito $A$ se indica por $|A|$. Para el conjunto de divisores de $6$, se deduce que $|A| = 4$.
:::

:::definizione{#sottoinsieme titolo="Subconjuntos"}
Un conjunto $B$ es un **subconjunto** de $A$, escrito $B \subseteq A$, si cada elemento de $B$ también pertenece a $A$. Por ejemplo, $\{2, 6\} \subseteq \{1, 2, 3, 6\}$, mientras que $\{2, 4\}$ no es un subconjunto de $\{1, 2, 3, 6\}$ porque $4$ no es un divisor de $6$. El conjunto vacío y el propio $A$ son subconjuntos de $A$. Esta relación nos permite comparar conjuntos descritos de diferentes maneras. Por ejemplo, el conjunto de múltiplos de $4$ es un subconjunto del conjunto de números pares porque cada múltiplo de $4$ es par.
:::

:::definizione{#unione-intersezione titolo="Unión e intersección"}
Dados dos conjuntos $A$ y $B$, definimos las siguientes operaciones.

- La **unión** $A \cup B$ es el conjunto de elementos que pertenecen a $A$ o a $B$ (o a ambos).
- La **intersección** $A \cap B$ es el conjunto de elementos que pertenecen tanto a $A$ como a $B$.

En los casos $A = \{1, 2, 3, 6\}$ y $B = \{2, 4, 6, 8\}$, se deduce que $A \cup B = \{1, 2, 3, 4, 6, 8\}$ y $A \cap B = \{2, 6\}$. Cada elemento se muestra solo una vez en la unión, incluso si pertenece a ambos conjuntos. Si $A \cap B = \varnothing$, se dice que los conjuntos son **disjuntos**.

::venn{zone="a,ab,b" nomi="A,B" elementi="a:1,3;ab:2,6;b:4,8" titolo="Toda la región sombreada es la unión $A \cup B$. Los números $2$ y $6$ en el solapamiento forman la intersección $A \cap B$."}

:::

:::definizione{#differenza-complementare titolo="Diferencia de conjuntos y complementario"}
La **diferencia de conjuntos** $A \setminus B$ es el conjunto de los elementos de $A$ que *no* pertenecen a $B$. Para los conjuntos en el ejemplo anterior, $A \setminus B = \{1, 3\}$ y $B \setminus A = \{4, 8\}$, y, por tanto, en general $A \setminus B$ y $B \setminus A$ son conjuntos diferentes.

Supongamos que todos los conjuntos en consideración son subconjuntos de un conjunto fijo $U$ llamado **conjunto universal**. El complemento de $A$ es el conjunto $\overline{A} = U \setminus A$ de elementos de $U$ que no pertenecen a $A$. Para $U = \{1, 2, \dots, 8\}$ y $A = \{1, 2, 3, 6\}$, el complemento es $\overline{A} = \{4, 5, 7, 8\}$. El complemento de una unión es la intersección de los complementos:
$$
\overline{A \cup B} = \overline{A} \cap \overline{B},
\qquad
\overline{A \cap B} = \overline{A} \cup \overline{B} .
$$
La primera igualdad se sostiene porque un elemento se encuentra fuera de la unión exactamente cuando no pertenece ni a $A$ ni a $B$. La segunda igualdad puede leerse de la misma manera.

::venn{zone="b,u" nomi="A,B" universo=1 titolo="El complemento $\overline{A}$ es la parte del conjunto universal $U$ exterior a $A$, sombreada en la figura."}

:::

## Recuento mediante diagramas de Venn

::::teorema{#cardinalita-unione titolo="Número de elementos en una unión"}
Si $A$ y $B$ son conjuntos finitos, entonces
$$
|A \cup B| = |A| + |B| - |A \cap B| .
$$
Esta fórmula es útil para contar personas en un grupo con dos características. En una clase de $28$ estudiantes, $16$ juegan al fútbol, $10$ juegan al voleibol y $5$ juegan ambos deportes. Hay $16 + 10 - 5 = 21$ estudiantes que juegan al menos uno de los dos deportes, y, por tanto, $28 - 21 = 7$ no juegan ninguno.

:::dimostrazione
En la suma $|A| + |B|$, cada elemento de $A \cap B$ se cuenta dos veces, una vez como un elemento de $A$ y una vez como un elemento de $B$. Cada otro elemento se cuenta una vez. Restar $|A \cap B|$ deja que cada elemento de la unión se cuente exactamente una vez.
:::
::::

:::esempio{titolo="Las cuatro regiones del diagrama"}
Un diagrama de Venn con dos conjuntos dentro de un conjunto universal $U$ tiene cuatro regiones. Los elementos en $A$ solo forman $A \setminus B$. El solapamiento es $A \cap B$. Los elementos en $B$ solo forman $B \setminus A$, y los elementos fuera de ambos conjuntos forman $\overline{A \cup B}$. Al responder una pregunta, es útil rellenar la intersección primero. Para la clase de $28$ estudiantes, los recuentos son los siguientes.

- Hay $5$ estudiantes en la intersección.
- $16 - 5 = 11$ estudiantes juegan fútbol solamente.
- $10 - 5 = 5$ estudiantes juegan voleibol solamente.
- $28 - 11 - 5 - 5 = 7$ estudiantes no practican ningún deporte.

Como cheque, los recuentos en las cuatro regiones deben sumar $28$.

::venn{zone="a,ab,b" nomi="C,P" universo=1 elementi="a:11;ab:5;b:5;u:7" titolo="En una clase de $28$ estudiantes, $C$ es el conjunto de jugadores de fútbol y $P$ el conjunto de jugadores de voleibol. De los estudiantes, $11$ juegan solo al fútbol, $5$ juegan ambos deportes, $5$ juegan solo voleibol y $7$ no juegan ninguno."}

:::

:::attenzione
El número de elementos en la unión *no* es la suma $|A| + |B|$ a menos que los conjuntos sean disjuntos. Si $16$ estudiantes juegan al fútbol y $10$ juegan al voleibol, el total es de $26$ solo si nadie juega ambos. Si $5$ estudiantes juegan ambos, $21$ estudiantes juegan al menos un deporte.
:::

## Conjuntos numéricos y recta real

:::definizione{#insiemi-numerici titolo="Números"}
La prueba utiliza cuatro conjuntos de números, cada uno contenido en el siguiente.
$$
\mathbb{N} \subseteq \mathbb{Z} \subseteq \mathbb{Q} \subseteq \mathbb{R} .
$$

- $\mathbb{N} = \{0, 1, 2, 3, \dots\}$ es el conjunto de **números naturales**.
- $\mathbb{Z} = \{\dots, -2, -1, 0, 1, 2, \dots\}$ es el conjunto de **enteros**, que incluye los enteros positivo y negativo y cero.
- $\mathbb{Q}$ es el conjunto de **números racionales**, números que pueden escribirse como una fracción $\dfrac{m}{n}$ con $m \in \mathbb{Z}$ y $n \in \mathbb{Z}$, $n \neq 0$.
- $\mathbb{R}$ es el conjunto de **números reales**. Contiene los números racionales, así como los números irracionales, como $\sqrt{2}$ y $\pi$, que no pueden escribirse como fracciones de enteros.

Pasar a un conjunto más grande hace posible realizar una operación cuyo resultado no necesita pertenecer al conjunto anterior. La resta $3 - 5$ no tiene resultado en $\mathbb{N}$, pero tiene uno en $\mathbb{Z}$. La división $3 : 5$ no tiene resultado en $\mathbb{Z}$, pero su resultado en $\mathbb{Q}$ es $\dfrac{3}{5}$.
:::

:::definizione{#retta-reale-intervalli titolo="La recta real y los intervalos"}
En una recta, elija un punto para representar $0$, una dirección positiva y un segmento de longitud unitaria. Cada número real corresponde entonces a un punto en la línea y cada punto a un número real, y, por tanto, esta línea orientada se llama la **línea de número real**. De dos números, el que está más a la izquierda es más pequeño.

Los conjuntos de números reales entre dos extremos se llaman **intervalos**. Un corchete cuadrado incluye el punto final y un paréntesis lo excluye:
$$
[2, 5] = \{x \in \mathbb{R} : 2 \leq x \leq 5\},
\qquad
(2, 5] = \{x \in \mathbb{R} : 2 < x \leq 5\},
\qquad
[0, +\infty) = \{x \in \mathbb{R} : x \geq 0\} .
$$
Los intervalos se utilizan comúnmente para escribir las soluciones de una inecuación. Las soluciones de $x - 1 > 2$ son los números en el intervalo $(3, +\infty)$.

::grafico{assi=0 uguale=1 linee="-3.5,0 4.6,0;4.35,0.15 4.6,0 4.35,-0.15;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1" punti="-2,0,pieno;0.5,0,pieno;1.414,0,pieno;3.1416,0,pieno" etichette="-3.12,-0.5,−3;-2.12,-0.5,−2;-1.12,-0.5,−1;-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;3.93,-0.5,4;-2.2,0.35,−2;0.3,0.35,½;1.25,0.35,√2;3,0.35,π" xmin=-3.8 xmax=4.9 ymin=-0.9 ymax=0.8 titolo="El número entero $-2$, el número racional $\dfrac{1}{2}$ y los números irracionales $\sqrt{2} \approx 1{,}41$ y $\pi \approx 3{,}14$ en la recta real."}

:::

## Representaciones decimales y decimales periódicos

:::definizione{#numeri-decimali titolo="Decimales exactos y periódicos"}
Dividir el numerador de una fracción por su denominador da un decimal que puede tomar una de dos formas.

- **Terminando decimal**. La división termina, como en $\dfrac{3}{8} = 0{,}375$.
- **Repetir decimal**. A partir de algún momento, un bloque de cifras llamado **bloque de repetición** se repite indefinidamente, como en $\dfrac{4}{11} = 0{,}363636\ldots = 0.\overline{36}$. Las cifras después del coma decimal que preceden al bloque de repetición forman la anteperíodo. En $\dfrac{1}{6} = 0{,}1\overline{6}$, la anteperíodo es $1$ y el período es $6$.

Una fracción irreducible tiene una expresión decimal de terminación si y solo si su denominador no tiene factores primos distintos de $2$ y $5$. Esto se debe a que un decimal exacto es una fracción con el denominador $10$, $100$, $1000$, y así sucesivamente, y estas potencias de $10$ tienen solo los factores primos $2$ y $5$. Por ejemplo, $\dfrac{7}{40}$ es un decimal exacto porque $40 = 2^3 \cdot 5$, mientras que $\dfrac{7}{30}$ es un decimal de repetición porque $30$ contiene el factor $3$.
:::

::::teorema{#frazione-generatrice titolo="Conversión de un decimal periódico en fracción"}
Cada decimal que se repite es racional. La fracción que representa se puede encontrar de la siguiente manera.

- Para el numerador, escriba el número sin el coma decimal o la barra sobre el bloque que se repite, luego reste el número formado por las cifras que preceden al bloque.
- Para el denominador, escriba un $9$ para cada dígito en el bloque de repetición, seguido de un $0$ para cada dígito en la anteperíodo después del coma decimal.

Por ejemplo,
$$
0.\overline{36} = \frac{36}{99} = \frac{4}{11},
\qquad
1{,}2\overline{3} = \frac{123 - 12}{90} = \frac{111}{90} = \frac{37}{30} .
$$
Esta regla nos permite calcular con decimales repetidos y compararlos con fracciones. Un caso especial es el $0.\overline{9} = \dfrac{9}{9} = 1$.

:::dimostrazione
Sea $x = 0.\overline{36} = 0{,}3636\ldots$. Multiplicar por $100$ mueve el coma decimal dos lugares y da $100x = 36{,}3636\ldots$. Restar la primera ecuación de la segunda cancela sus partes fraccionarias, y, por tanto, $99x = 36$ y $x = \dfrac{36}{99}$. Si hay una anteperíodo después del coma decimal, primero multiplique por $10$ una vez por cada dígito en esa parte. Esto explica los ceros en el denominador.
:::
::::

:::attenzione
Un decimal repetido *no* es igual al decimal final obtenido cortando las cifras periódicas. Por ejemplo, $0.\overline{3} = \dfrac{1}{3}$, mientras que $0{,}33 = \dfrac{33}{100}$. La diferencia es pequeña, pero las dos formas conducen a respuestas diferentes cuando las opciones se escriben como fracciones.
:::

## Ordenación de números y desigualdades

:::teorema{#confronto-frazioni titolo="Comparación de fracciones"}
Si es $b > 0$ y $d > 0$, entonces
$$
\frac{a}{b} < \frac{c}{d} \iff a \cdot d < b \cdot c .
$$
Para obtener la regla, escriba ambas fracciones con el denominador común $b \cdot d$. Se convierten en $\dfrac{a \cdot d}{b \cdot d}$ y $\dfrac{b \cdot c}{b \cdot d}$, y cuando dos fracciones tienen el mismo denominador positivo, la que tiene el numerador más pequeño es más pequeña. Para comparar $\dfrac{5}{7}$ y $\dfrac{3}{4}$, calcule $5 \cdot 4 = 20$ y $7 \cdot 3 = 21$. Dado que $20 < 21$, se sigue que $\dfrac{5}{7} < \dfrac{3}{4}$. Alternativamente, escriba cada fracción como un decimal en dos o tres lugares, dando $\dfrac{5}{7} \approx 0{,}714$ y $\dfrac{3}{4} = 0{,}75$.
:::

:::teorema{#confronto-radici-potenze titolo="Comparación de raíces y potencias"}
Dos reglas se aplican a los números positivos.

- Las raíces cuadradas mantienen el orden. Si es $0 \leq a < b$, entonces $\sqrt{a} < \sqrt{b}$. Para comparar $2\sqrt{3}$ y $3\sqrt{2}$, lleve los factores dentro de los radicales para obtener $2\sqrt{3} = \sqrt{4 \cdot 3} = \sqrt{12}$ y $3\sqrt{2} = \sqrt{18}$. $2\sqrt{3} < 3\sqrt{2}$.
- Elevar bases positivas al mismo exponente positivo preserva su orden. Si $0 < a < b$ y $n$ son un entero positivo, entonces $a^n < b^n$. Para comparar $2^{30}$ y $3^{20}$, escríbalos con el mismo exponente que $2^{30} = (2^3)^{10} = 8^{10}$ y $3^{20} = (3^2)^{10} = 9^{10}$. Dado que $8 < 9$, se sigue que $2^{30} < 3^{20}$.

Ambas reglas se mantienen porque, para números positivos, una base más grande también da un producto más grande cuando se usa repetidamente como un factor. El capítulo sobre potencias, exponenciales y logaritmos vuelve a la comparación de potencias.
:::

:::teorema{#proprieta-disuguaglianze titolo="Propiedades de las inecuaciones"}
Sea $a$, $b$ y $c$ números reales con $a < b$.

- Sumar el mismo número a ambos miembros preserva la dirección de la desigualdad, y, por tanto, $a + c < b + c$.
- Multiplicar por un número positivo preserva la dirección de la desigualdad. Si es $c > 0$, entonces $a c < b c$.
- Multiplicar por un número negativo invierte la dirección de la desigualdad. Si es $c < 0$, entonces $a c > b c$.
- Si $a$ y $b$ son positivos, sus recíprocos están en el orden inverso, $\dfrac{1}{a} > \dfrac{1}{b}$, y sus cuadrados están en el mismo orden, $a^2 < b^2$.

La tercera propiedad se mantiene porque multiplicar por un número negativo invierte las posiciones de los números en relación con cero en la recta numérica. Por ejemplo, $2 < 5$ da $-2 > -5$. Las mismas reglas se aplican a la división porque dividir es equivalente a multiplicar por el recíproco. Estas propiedades se utilizan para resolver inecuaciones, como se discute en el capítulo sobre ecuaciones, inecuaciones y sistemas.
:::

:::attenzione
Sin la suposición de que los números son positivos, la última propiedad *no* se mantiene en general. Por ejemplo, $-3 < 2$, pero $(-3)^2 = 9 > 4 = 2^2$. Igualmente, $-2 < 1$, pero $\dfrac{1}{-2} < 1$ porque los dos recíprocos tienen signos diferentes.
:::

## Valor absoluto

:::definizione{#valore-assoluto titolo="Valor absoluto"}
El **valor absoluto** de un número real es $x$
$$
|x| =
\begin{cases}
x & \text{si } x \geq 0 \\
-x & \text{si } x < 0
\end{cases}
$$
y representa la distancia de $x$ a $0$ en la recta numérica reales. Por ejemplo, $|5| = 5$ y $|-5| = -(-5) = 5$ porque los dos números están a la misma distancia de $0$. El valor absoluto nunca es negativo e iguala a $0$ solo cuando $x = 0$. También se tiene $|a \cdot b| = |a| \cdot |b|$ y $\sqrt{x^2} = |x|$.

Más generalmente, $|x - a|$ es la **distancia** entre $x$ y $a$. Esto da dos reglas que se mantienen para $r > 0$:
$$
|x - a| < r \iff a - r < x < a + r,
\qquad
|x - a| > r \iff x < a - r \;\vee\; x > a + r .
$$
El primero dice que los números cuya distancia desde $a$ es menor que $r$ forman el intervalo centrado en $a$ que se extiende $r$ unidades en cualquier dirección. El segundo describe los números fuera de ese intervalo. Por ejemplo, $|x - 3| < 2$ es equivalente a $1 < x < 5$.

::grafico{assi=0 uguale=1 poligoni="1,-0.07 5,-0.07 5,0.07 1,0.07" linee="-0.5,0 7.6,0;7.35,0.15 7.6,0 7.35,-0.15;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1;7,-0.1 7,0.1" punti="1,0,vuoto;5,0,vuoto;3,0,pieno" etichette="-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;3.93,-0.5,4;4.93,-0.5,5;5.93,-0.5,6;6.93,-0.5,7;1.75,0.4,2;3.85,0.4,2" xmin=-0.8 xmax=7.9 ymin=-0.9 ymax=0.8 titolo="Los números que cumplen $|x - 3| < 2$ distan menos de $2$ unidades de $3$. Forman el intervalo $(1, 5)$, que excluye sus extremos."}

:::

:::esempio{titolo="Un rango de precios aceptable"}
Una empresa considera aceptable el precio $p$ de una materia prima si difiere de $50$ euros en un máximo de $3$ euros, es decir, si $|p - 50| \leq 3$. La distancia entre $p$ y $50$ es como máximo $3$, y, por tanto, los precios aceptables satisfacen $47 \leq p \leq 53$. Un precio de $46{,}50$ euros está fuera del rango debido a $|46{,}50 - 50| = 3{,}50 > 3$.
:::

## Descomposición en factores primos, máximo común divisor y mínimo común múltiplo

:::teorema{#fattori-primi titolo="Descomposición en factores primos"}
Un número natural mayor que $1$ es **primo** si sus únicos divisores positivos son $1$ y él mismo. Los ejemplos son $2$, $3$, $5$, $7$, $11$, $13$, y así sucesivamente. Cada número natural mayor que $1$ puede escribirse de forma única, hasta el orden de los factores, como un producto de primos. Para encontrar su factorización, divida por primos en orden creciente hasta que el cociente sea $1$:
$$
360 = 2 \cdot 180 = 2^2 \cdot 90 = 2^3 \cdot 45 = 2^3 \cdot 3^2 \cdot 5 .
$$
Las pruebas de divisibilidad acortan el proceso. Un número es divisible por $2$ si su última cifra es par, por $3$ si la suma de sus cifras es divisible por $3$, y por $5$ si su última cifra es $0$ o $5$. La factorización de cebador se usa para encontrar el MCD y el mcm y para reducir las fracciones.
:::

:::definizione{#mcd-mcm titolo="Máximo común divisor y mínimo común múltiplo"}
El **máximo común divisor** (MCD), denotado por $\mathrm{MCD}(a, b)$ en las fórmulas, es el número más grande que divide tanto $a$ como $b$. El **mínimo común múltiplo** (mcm), denotado por $\mathrm{mcm}(a, b)$ en las fórmulas, es el múltiplo positivo más pequeño de $a$ y $b$. Ambos se pueden encontrar a partir de las descomposiciones en factores primos.

- El MCD es el producto de los factores primos *comunes*, cada uno elevado al menor exponente.
- El mcm es el producto de *todos* los factores primos que ocurren, cada uno elevado al exponente más grande.

Con $84 = 2^2 \cdot 3 \cdot 7$ y $120 = 2^3 \cdot 3 \cdot 5$, se obtiene
$$
\mathrm{MCD}(84, 120) = 2^2 \cdot 3 = 12,
\qquad
\mathrm{mcm}(84, 120) = 2^3 \cdot 3 \cdot 5 \cdot 7 = 840 .
$$
La identidad $\mathrm{MCD}(a, b) \cdot \mathrm{mcm}(a, b) = a \cdot b$ siempre se mantiene. En efecto, $12 \cdot 840 = 10\,080 = 84 \cdot 120$. Esto proporciona una forma rápida de comprobar el resultado.
:::

:::osservazione{#problemi-mcd-mcm titolo="Cuándo usar el máximo común divisor y cuándo el mínimo común múltiplo"}
La redacción de un problema indica qué número es necesario.

- El **mcm** responde preguntas sobre eventos recurrentes. Si dos productos se reponen cada $12$ y $18$ días, respectivamente, y ambos se reponen hoy, se reponen juntos en $\mathrm{mcm}(12, 18) = 36$ días.
- El **MCD** responde a preguntas que piden el mayor número posible de grupos iguales. Por ejemplo, $48$ bolígrafos y $36$ lápices pueden distribuirse sin sobras en como máximo $\mathrm{MCD}(48, 36) = 12$ envases idénticos, cada uno con $4$ bolígrafos y $3$ lápices.

El mcm de dos denominadores es también el denominador menos común para añadir dos fracciones.
:::

## Porcentajes

:::definizione{#percentuale titolo="Porcentaje"}
Un **porcentaje** es una fracción con el denominador $100$. La expresión $p\%$ significa $\dfrac{p}{100}$. Por tanto, $p\%$ de un número $N$ es
$$
\frac{p}{100} \cdot N .
$$
Una pregunta da dos de las tres cantidades, $p$, $N$, y la parte $P = \dfrac{p}{100} \cdot N$, y pide la tercera.

- $15\%$ de $240$ es $\dfrac{15}{100} \cdot 240 = 36$.
- $18$ es $p\%$ de $72$, donde $p = \dfrac{18}{72} \cdot 100 = 25$.
- $30$ es $12\%$ de $N = \dfrac{30 \cdot 100}{12} = 250$.

Algunos porcentajes corresponden a fracciones simples, tales como $50\% = \dfrac{1}{2}$, $25\% = \dfrac{1}{4}$, $20\% = \dfrac{1}{5}$ y $10\% = \dfrac{1}{10}$. Reconocerlos hace que la aritmética mental sea más fácil. Por ejemplo, $25\%$ de $360$ es una cuarta parte de $360$, o $90$.
:::

:::teorema{#aumenti-e-sconti titolo="Uso de un multiplicador para aumentos y descuentos"}
Aumentar un valor $V$ por $p\%$ significa multiplicarlo por $1 + \dfrac{p}{100}$. Disminuirlo por $p\%$ significa multiplicarlo por $1 - \dfrac{p}{100}$. El número utilizado como factor se llama **multiplicador**. Para ver por qué se mantiene la regla, sume la cantidad $\dfrac{p}{100} \cdot V$ al valor $V$ o reste, luego factorice $V$ para obtener $V \cdot \left(1 \pm \dfrac{p}{100}\right)$.

Un precio de $160$ euros cae a $160 \cdot 0{,}65 = 104$ euros tras un descuento de $35\%$. Un coste de $250$ euros sube a $250 \cdot 1{,}08 = 270$ euros tras un incremento de $8\%$. El multiplicador da el valor final en una sola multiplicación.
:::

:::definizione{#variazione-percentuale titolo="Variación porcentual"}
Cuando una cantidad pasa de $V_1 > 0$ a $V_2$, su **variación porcentual** es
$$
\frac{V_2 - V_1}{V_1} \cdot 100 .
$$
Siempre divida por el valor *inicial*. El cambio es positivo para un aumento y negativo para una disminución. Si los ingresos aumentan de $80\,000$ a $92\,000$ euros, el aumento es de $\dfrac{12\,000}{80\,000} \cdot 100 = 15\%$. Si un precio baja de $64$ a $48$ euros, la disminución es de $\dfrac{16}{64} \cdot 100 = 25\%$.
:::

:::teorema{#variazioni-successive titolo="Variaciones porcentuales sucesivas"}
Si un valor sufre dos cambios porcentuales sucesivos, multiplique por ambos multiplicadores para obtener el valor final. El segundo cambio se aplica al valor después del primer cambio, y, por tanto, los multiplicadores deben multiplicarse y los porcentajes no pueden agregarse. Los descuentos sucesivos de $20\%$ y $10\%$ dan un multiplicador de $0{,}8 \cdot 0{,}9 = 0{,}72$, para un descuento total de $28\%$ en lugar de $30\%$.

::grafico{assi=0 uguale=1 poligoni="0,4 100,4 100,5.4 0,5.4;0,2 80,2 80,3.4 0,3.4;0,0 72,0 72,1.4 0,1.4" etichette="30,4.5,100 euros (precio inicial);25,2.5,80 euros (tras −20 %);22,0.5,72 euros (tras −10 %)" xmin=-5 xmax=110 ymin=-1 ymax=6.5 titolo="Un precio de $100$ euros recibe un descuento de $20\%$ seguido de un descuento de $10\%$. El precio final es de $100 \cdot 0{,}8 \cdot 0{,}9 = 72$ euros, un descuento total de $28\%$."}

:::

:::attenzione
Un aumento y una disminución en el mismo porcentaje *no* se cancelan. Un precio de $100$ euros sube a $120$ euros tras un aumento de $20\%$ y luego baja a $120 \cdot 0{,}8 = 96$ euros tras una bajada de $20\%$ euros porque el segundo $20\%$ se aplica a $120$. Un aumento de $25\%$ y una disminución de $20\%$ cancelan porque $1{,}25 \cdot 0{,}8 = 1$.
:::

:::teorema{#valore-iniziale titolo="Cálculo del valor inicial"}
Suponer que se obtiene un valor final $V_f$ a partir de un valor inicial $V$ con el multiplicador $k$, y, por tanto, ese $V_f = V \cdot k$. Entonces
$$
V = \frac{V_f}{k} .
$$
Dividir por el multiplicador porque la división deshace la multiplicación. Si un descuento de $20\%$ lleva el precio a $72$ euros, el precio inicial fue de $\dfrac{72}{0{,}8} = 90$ euros. Agregar $20\%$ a $72$ euros daría $86{,}40$ euros, lo que es incorrecto porque el descuento se aplica a $90$ euros, no a $72$.
:::

:::osservazione{#punti-percentuali titolo="Puntos porcentuales"}
Cuando una cantidad que cambia es en sí misma un porcentaje, como una tasa de interés o una cuota de mercado, la diferencia en **puntos porcentuales** es distinta de la variación porcentual. Si una tasa de interés sube de $2{,}5\%$ a $3\%$, la diferencia es de $0{,}5$ puntos porcentuales, mientras que la variación porcentual es de $\dfrac{3 - 2{,}5}{2{,}5} \cdot 100 = 20\%$. Ambas respuestas a menudo aparecen entre las opciones.
:::

## Métodos rápidos para preguntas de opción múltiple

:::osservazione{#metodi-rapidi titolo="Métodos rápidos"}
Cada pregunta del TIEC tiene cuatro opciones, y el tiempo promedio disponible es de aproximadamente un minuto. Muchas preguntas en este capítulo pueden ser respondidas sin hacer el cálculo completo.

- **Estimación**. Por ejemplo, $19{,}8\%$ de $4012$ es aproximadamente $20\%$ de $4000$, o $800$. Normalmente, solo una opción está cerca de la estimación.
- **Descartar opciones**. Un precio con descuento está por debajo del precio original, el número de elementos de $A \cap B$ no puede exceder $|A|$ o $|B|$, el MCD divide ambos números, y el mcm es un múltiplo de ambos. Las decisiones que violen estas condiciones pueden eliminarse inmediatamente.
- **Sustituir valores**. Para una pregunta sobre el valor absoluto o una desigualdad, pruebe un número conveniente en las opciones de respuesta. Para $|x + 1| \geq 3$, el valor $x = 0$ no es una solución porque $|0 + 1| = 1 < 3$, y, por tanto, elimina las opciones que contienen $x = 0$.
- **Comprobar el separador decimal**. Para comprobar la forma fraccionaria de un decimal periódico, divide mentalmente. Por ejemplo, $\dfrac{4}{11} = 0{,}3636\ldots$ confirma $0.\overline{36}$.
- **Verifica el orden de magnitud**. Al comparar potencias, use $2^{10} = 1024 \approx 10^3$, y, por tanto, $2^{30} \approx 10^9$.

Para porcentajes, el **multiplicador** reduce los aumentos, descuentos y cambios sucesivos en un solo producto. Dividir por el mismo multiplicador recupera el valor inicial.
:::
