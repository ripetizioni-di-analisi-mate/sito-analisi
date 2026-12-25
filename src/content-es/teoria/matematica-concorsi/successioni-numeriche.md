---
titolo: "Series y patrones numéricos"
sommario: "Cómo hallar la regla de una serie en una prueba de aptitud mediante diferencias, cocientes, términos intercalados, cuadrados, cubos o números de Fibonacci. Cálculo del término general y de la suma de progresiones aritméticas y geométricas y resolución de series de letras y tablas con números que faltan."
---

## Las series y sus reglas

:::definizione{#successione titolo="Serie"}
Una **secuencia** es una lista ordenada de números llamados **términos**. Cada término ocupa una posición. El primer término se indica por $a_1$, el segundo por $a_2$, y en general el término en la posición $n$ por $a_n$. En la secuencia
$$
2,\ 5,\ 8,\ 11,\ 14,\ \dots
$$
$a_1 = 2$, $a_3 = 8$ y $a_5 = 14$. Los puntos significan que la lista continúa de acuerdo con la misma regla. En las pruebas de aptitud, una lista de este tipo a menudo se llama **serie de números**, y la pregunta pide el siguiente término o un término que falta en algún lugar de la lista.
:::

:::definizione{#regola-di-formazione titolo="Regla de una serie"}
La **regla** para una secuencia es la operación que da cada término de los términos precedentes o de su posición $n$. La secuencia $2, 5, 8, 11, \dots$ puede describirse de dos maneras.

- Cada término es el anterior más $3$, es decir, $a_{n+1} = a_n + 3$ con $a_1 = 2$. Esto se llama la **forma recursiva**.
- El término en la posición $n$ es $a_n = 3n - 1$. Por ejemplo, $a_4 = 3 \cdot 4 - 1 = 11$. Esta expresión se llama el **término general**.

La forma recursiva da el término que sigue a los ya enumerados. El término general da un término mucho más adelante sin enumerar los anteriores, como en $a_{50} = 3 \cdot 50 - 1 = 149$.
:::

:::osservazione{#ordine-dei-controlli titolo="Encontrar la regla"}
Las reglas utilizadas en las preguntas de opción múltiple se pueden identificar con una serie de comprobaciones, comenzando con la más simple.

- Si los términos aumentan o disminuyen a un ritmo regular, encuentre las diferencias entre los términos consecutivos.
- Si los términos aumentan cada vez más rápidamente, encuentre sus proporciones o compárelos con cuadrados y cubos.
- Si los términos suben y bajan sin un patrón regular, separe los términos en posiciones impares de los términos en posiciones pares.
- Si estas comprobaciones no revelan una regla, compruebe si cada término es la suma de los dos anteriores o si se alternan dos operaciones.

Una regla es aceptable solo si se cumple para *todos* los términos dados. En la secuencia $1, 2, 4, 7, 11$, la regla "cada término es el doble del anterior" funciona para los tres primeros términos, pero no para el cuarto. Las diferencias $1, 2, 3, 4$ dan una regla que funciona para todos los términos, y el siguiente término es $11 + 5 = 16$.
:::

## Diferencias y cocientes

:::definizione{#differenze titolo="Diferencias entre términos consecutivos"}
La **diferencia** entre dos términos consecutivos es $a_{n+1} - a_n$, la cantidad añadida a un término para obtener el siguiente. Escríbelo debajo del par de términos a los que se refiere:
$$
\begin{array}{ccccccc}
7 & & 11 & & 15 & & 19 \\
& +4 & & +4 & & +4 &
\end{array}
$$
En la secuencia $7, 11, 15, 19, \dots$ todas las diferencias son $4$, y, por tanto, el siguiente término es $19 + 4 = 23$. En la secuencia $50, 43, 36, 29, \dots$ todas las diferencias son $-7$, y, por tanto, el siguiente término es $29 - 7 = 22$.
:::

:::teorema{#differenze-seconde titolo="Diferencias de diferencias"}
Cuando las diferencias no son todas iguales, encuentra sus diferencias a su vez. A esto se le llama **segundas diferencias**. Escríbelos en una tercera fila. Si las segundas diferencias son constantes, extienda la secuencia trabajando desde la última fila. Para la secuencia $2, 5, 10, 17, 26, \dots$ esto da
$$
\begin{array}{ccccccccc}
2 & & 5 & & 10 & & 17 & & 26 \\
& 3 & & 5 & & 7 & & 9 & \\
& & 2 & & 2 & & 2 & &
\end{array}
$$
La siguiente diferencia es, por tanto, $9 + 2 = 11$, y el siguiente término es $26 + 11 = 37$. Esto funciona porque cada término es el término anterior más la diferencia correspondiente, y cada diferencia es la diferencia anterior más $2$. Como comprobación, los términos son los números $n^2 + 1$, y de hecho $6^2 + 1 = 37$.

::grafico{f="x^2+1" punti="1,2,pieno;2,5,pieno;3,10,pieno;4,17,pieno;5,26,pieno;6,37,vuoto" xmin=-1 xmax=7 ymin=-5 ymax=40 nomi="n,aₙ" titolo="Los términos $2, 5, 10, 17, 26$ y el término siguiente $37$ (punto hueco) se encuentran en la curva $y = x^2 + 1$."}

:::

:::esempio{titolo="Diferencias que siguen una regla diferente"}
Las diferencias pueden formar otro tipo de secuencia. En la secuencia $3, 4, 6, 10, 18, \dots$, las diferencias son $1, 2, 4, 8$, cada una dos veces la diferencia precedente. La siguiente diferencia es, por tanto, $16$, y el siguiente término es $18 + 16 = 34$.
:::

:::definizione{#rapporti titolo="Cociente de términos consecutivos"}
Si el término anterior es distinto de cero, la **relación** de dos términos consecutivos es $\dfrac{a_{n+1}}{a_n}$, el número por el cual un término se multiplica para obtener el siguiente. Si las proporciones son todas iguales, cada término es el término anterior multiplicado por el mismo número. En la secuencia $3, 6, 12, 24, \dots$ cada término es dos veces el anterior, y, por tanto, el siguiente término es $48$. En la secuencia $400, 200, 100, 50, \dots$ la relación es $\dfrac{1}{2}$, y, por tanto, el siguiente término es $25$. Las diferencias en estas secuencias no son constantes porque cada una es dos veces o la mitad de la diferencia anterior. Por tanto, las proporciones revelan la regla.

::grafico{f="400*(1/2)^(x-1)" punti="1,400,pieno;2,200,pieno;3,100,pieno;4,50,pieno;5,25,vuoto" xmin=-1 xmax=6 ymin=-50 ymax=450 nomi="n,aₙ" titolo="Con una razón de $\dfrac{1}{2}$, cada término es la mitad del anterior. La gráfica muestra $400, 200, 100, 50$ y el término siguiente $25$ (punto hueco)"}

:::

## Operaciones combinadas y series intercaladas

:::definizione{#operazioni-miste titolo="Series con operaciones combinadas"}
En una secuencia con **operaciones mixtas**, se utilizan dos operaciones para generar los términos de sus predecesores. Las operaciones se aplican juntas en el mismo orden cada vez o se usan alternativamente.

- En la secuencia $2, 5, 11, 23, 47, \dots$, cada término es dos veces el término precedente más $1$, dado que $2 \cdot 2 + 1 = 5$, $5 \cdot 2 + 1 = 11$ y $11 \cdot 2 + 1 = 23$. El siguiente término es $47 \cdot 2 + 1 = 95$.
- En la secuencia $4, 8, 5, 10, 7, 14, \dots$, las operaciones "multiplicar por $2$" y "restar $3$" alternan. El término $14$ se obtiene por multiplicación, y, por tanto, el siguiente término se obtiene por resta e iguala a $14 - 3 = 11$.

En la primera secuencia, las relaciones de términos consecutivos son aproximadamente $2{,}5$, $2{,}2$, $2{,}09$ y $2{,}04$. Por tanto, están cerca de $2$ sin igualar $2$. Este patrón sugiere multiplicación por $2$ seguido de adición.
:::

:::definizione{#successioni-intrecciate titolo="Series alternas o intercaladas"}
Una serie es **intercalada** cuando los términos de las posiciones impares $a_1, a_3, a_5, \dots$ y los de las pares $a_2, a_4, a_6, \dots$ forman dos series distintas, cada una con su propia regla. Una pista es que los términos suben y bajan sin un patrón regular. En la secuencia
$$
3,\ 20,\ 6,\ 17,\ 9,\ 14,\ 12,\ \dots
$$
los términos de posición impar son $3, 6, 9, 12$ y aumentan en $3$, mientras que los términos de posición par son $20, 17, 14$ y disminuyen en $3$. El siguiente término está en la octava posición, una posición par, y, por tanto, continúa la segunda secuencia e iguala a $14 - 3 = 11$.

::grafico{punti="1,3,pieno;3,6,pieno;5,9,pieno;7,12,pieno;2,20,pieno;4,17,pieno;6,14,pieno;8,11,vuoto" linee="1,3 3,6 5,9 7,12;2,20 4,17 6,14 8,11" xmin=-1 xmax=9 ymin=-2 ymax=22 nomi="n,aₙ" titolo="En la sucesión $3, 20, 6, 17, 9, 14, 12$, los términos de posición impar aumentan en $3$ y los de posición par disminuyen en $3$. El octavo término, $14 - 3 = 11$, es el punto hueco"}

:::

:::osservazione{#segni-alterni titolo="Series con signos alternos"}
Una secuencia tiene **signos alternos** cuando sus términos son alternativamente positivos y negativos, como en $1, -2, 4, -8, 16, \dots$. Aquí cada término es el término anterior multiplicado por $-2$, y, por tanto, el siguiente término es $16 \cdot (-2) = -32$. Una relación negativa siempre produce un cambio de signo en cada paso, porque multiplicar un número por un número negativo invierte su signo.
:::

## Cuadrados, cubos y sucesión de Fibonacci

:::definizione{#quadrati-e-cubi titolo="Cuadrados y cubos"}
Los **cuadrados perfectos** son los números $n^2$ y los **cubos perfectos** son los números $n^3$, donde $n$ es un número natural. Los primeros son
$$
\begin{aligned}
&n^2 :\quad 1,\ 4,\ 9,\ 16,\ 25,\ 36,\ 49,\ 64,\ 81,\ 100,\ \dots \\[6pt]
&n^3 :\quad 1,\ 8,\ 27,\ 64,\ 125,\ 216,\ 343,\ \dots
\end{aligned}
$$
Muchas secuencias en las pruebas de aptitud son pequeñas variaciones en estos números. En la secuencia $0, 3, 8, 15, 24, \dots$, cada término es un cuadrado menos $1$, es decir, $a_n = n^2 - 1$, y el siguiente término es $36 - 1 = 35$. En la secuencia $2, 9, 28, 65, \dots$ cada término es un cubo más $1$, es decir, $a_n = n^3 + 1$, y el siguiente término es $125 + 1 = 126$. Conocer los primeros cuadrados y cubos de memoria hace que estas reglas sean reconocibles sin calcular las diferencias.
:::

:::osservazione{#quadrati-e-dispari titolo="Diferencias entre cuadrados consecutivos"}
Las diferencias entre cuadrados consecutivos son los números impares $3, 5, 7, 9, \dots$ porque $(n + 1)^2 - n^2 = 2n + 1$. La figura muestra por qué. Para pasar de un cuadrado del lado $n$ a uno del lado $n + 1$, añadir una capa en forma de L compuesta de $n$ puntos verticalmente, $n$ horizontalmente, y uno en la esquina, para un total de $2n + 1$ puntos. En consecuencia, la secuencia de cuadrados tiene segundas diferencias constantes iguales a $2$.

::grafico{assi=0 uguale=1 xmin=0 xmax=5.4 ymin=0 ymax=5.4 punti="1,1,pieno,1;2,2,pieno,3;3,3,pieno,5;4,4,pieno,7;1,2;1,3;1,4;2,1;2,3;2,4;3,1;3,2;3,4;4,1;4,2;4,3" linee="1.5,0.5 1.5,1.5 0.5,1.5;2.5,0.5 2.5,2.5 0.5,2.5;3.5,0.5 3.5,3.5 0.5,3.5;0.5,0.5 4.5,0.5 4.5,4.5 0.5,4.5 0.5,0.5" titolo="Los $16$ puntos de un cuadrado de lado $4$ se dividen en capas en forma de L de $1$, $3$, $5$ y $7$ puntos. Junto al vértice de cada capa se indica cuántos puntos contiene, y $1 + 3 + 5 + 7 = 4^2$"}

:::

:::definizione{#fibonacci titolo="Sucesión de Fibonacci"}
En la **secuencia de Fibonacci**, los dos primeros términos son iguales a $1$ y cada término subsiguiente es la suma de los dos anteriores:
$$
a_1 = a_2 = 1,
\qquad
a_{n+2} = a_{n+1} + a_n .
$$
Los primeros términos son $1, 1, 2, 3, 5, 8, 13, 21, 34, 55, \dots$, dado que $2 = 1 + 1$, $3 = 1 + 2$ y $5 = 2 + 3$. En las pruebas de aptitud se puede aplicar la misma regla a partir de dos números. En la secuencia $2, 5, 7, 12, 19, 31, \dots$ cada término es la suma de los dos anteriores, y, por tanto, el siguiente término es $19 + 31 = 50$. Las diferencias revelan este tipo de secuencia porque, comenzando con la segunda entrada en la lista de primeras diferencias, coinciden con los términos de la secuencia original. En $2, 5, 7, 12, 19, 31$, las diferencias son $3, 2, 5, 7, 12$.

::grafico{punti="1,1,pieno;2,1,pieno;3,2,pieno;4,3,pieno;5,5,pieno;6,8,pieno;7,13,pieno;8,21,pieno" segmenti="1,0,1,1;2,0,2,1;3,0,3,2;4,0,4,3;5,0,5,5;6,0,6,8;7,0,7,13;8,0,8,21" xmin=-1 xmax=10 ymin=-3 ymax=24 nomi="n,aₙ" titolo="Los primeros ocho términos de la sucesión de Fibonacci. Cada altura es la suma de las dos alturas anteriores, como en $8 = 3 + 5$ y $13 = 5 + 8$"}

:::

## Progresiones aritméticas

:::definizione{#progressione-aritmetica titolo="Progresión aritmética"}
Una **progresión aritmética** es una secuencia en la que la diferencia entre cada término y el término anterior es siempre el mismo número $d$, llamado la **diferencia común**. Para alcanzar el término en la posición $n$, comience en $a_1$ y sume $d$ un total de $n - 1$ veces, y, por tanto, el **término general** es
$$
a_n = a_1 + (n - 1)\, d .
$$
En la secuencia $5, 9, 13, 17, \dots$, se deduce que $a_1 = 5$ y $d = 4$, y, por tanto, $a_{30} = 5 + 29 \cdot 4 = 121$. El factor $n - 1$ cuenta los pasos de un término al siguiente. Hay un paso del primer término al segundo, y $29$ del primer término al trigésimo.

::grafico{f="4*x+1+0*sqrt(x)" punti="1,5,pieno;2,9,pieno;3,13,pieno;4,17,pieno;5,21,pieno" segmenti="1,5,2,5;2,5,2,9" xmin=-1 xmax=7 ymin=-3 ymax=27 nomi="n,aₙ" legenda="a_n = 4n + 1" titolo="Los términos de la sucesión $5, 9, 13, 17, 21$ se encuentran en una línea recta. Por cada paso de $1$ a la derecha, el término aumenta en $d = 4$"}

:::

:::esempio{#ragione-da-due-termini titolo="Cálculo de la diferencia a partir de dos términos"}
Si se conocen dos términos de una progresión aritmética, la diferencia común es su diferencia dividida por el número de pasos entre sus posiciones. Si $a_3 = 11$ y $a_8 = 26$, hay $8 - 3 = 5$ pasos desde el tercer término hasta el octavo, así que
$$
d = \frac{26 - 11}{5} = 3,
\qquad
a_1 = a_3 - 2d = 11 - 6 = 5 .
$$
Dada la diferencia común y el primer término, cualquier otro término puede ser calculado, como en $a_{20} = 5 + 19 \cdot 3 = 62$.
:::

::::teorema{#somma-aritmetica titolo="Suma de los términos de una progresión aritmética"}
La suma de los primeros $n$ términos de una progresión aritmética es
$$
S_n = \frac{(a_1 + a_n) \cdot n}{2},
$$
Es decir, el número de términos multiplicado por el promedio del primero y último. Si la diferencia común es distinta de cero, el número de términos se puede encontrar a partir del término general como $n = \dfrac{a_n - a_1}{d} + 1$. En una secuencia constante, el primer y el último valor por sí solos no determinan cuántos términos hay. Los números impares de $1$ a $49$, por tanto, el número $\dfrac{48}{2} + 1 = 25$, y su suma es
$$
S_{25} = \frac{(1 + 49) \cdot 25}{2} = 625 .
$$

:::dimostrazione
Escribir la suma dos veces, la segunda vez en orden inverso, y añade los términos en cada columna. El primer término más el último, el segundo más el penúltimo, y así sucesivamente siempre dan $a_1 + a_n$. Esto se debe a que de una columna a la siguiente el primer agregado aumenta en $d$ y el segundo disminuye en $d$. Hay $n$ columnas, y, por tanto, $2 S_n = (a_1 + a_n) \cdot n$.
:::
::::

:::teorema{#somma-primi-naturali titolo="Suma de los primeros números naturales"}
La suma de los números naturales de $1$ a $n$ es
$$
1 + 2 + 3 + \dots + n = \frac{n\,(n + 1)}{2} .
$$
Esta es la suma de la progresión aritmética con $a_1 = 1$ y $a_n = n$. La figura muestra por qué para $n = 5$. Dos escaleras idénticas de $1 + 2 + 3 + 4 + 5$ cuadrados pequeños, una sombreada y la otra al revés, forman un rectángulo de $5 \cdot 6 = 30$ cuadrados pequeños, y, por tanto, una escalera contiene $15$. De manera similar, la suma de los números de $1$ a $100$ es igual a $\dfrac{100 \cdot 101}{2} = 5050$.

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=5.5 ymin=-0.5 ymax=6.5 poligoni="0,0 5,0 5,5 4,5 4,4 3,4 3,3 2,3 2,2 1,2 1,1 0,1" linee="0,0 5,0 5,6 0,6 0,0;1,0 1,6;2,0 2,6;3,0 3,6;4,0 4,6;0,1 5,1;0,2 5,2;0,3 5,3;0,4 5,4;0,5 5,5" titolo="La escalera sombreada contiene $1 + 2 + 3 + 4 + 5$ cuadrados pequeños. Junto con su copia invertida, forma un rectángulo de $5 \cdot 6 = 30$ cuadrados pequeños, por lo que $1 + 2 + 3 + 4 + 5 = \dfrac{5 \cdot 6}{2} = 15$"}

:::

:::esempio{titolo="Asientos en un teatro"}
Un teatro tiene $20$ filas. La primera fila tiene $12$ asientos, y cada fila tiene $2$ asientos más que la anterior. Por tanto, los números de asientos forman una progresión aritmética con $a_1 = 12$ y $d = 2$. La última fila tiene $a_{20} = 12 + 19 \cdot 2 = 50$ asientos, y el número total de asientos es
$$
S_{20} = \frac{(12 + 50) \cdot 20}{2} = 620 .
$$
:::

## Progresiones geométricas

:::definizione{#progressione-geometrica titolo="Progresión geométrica"}
Una **progresión geométrica** es una sucesión de números no nulos en la que el cociente de cada término entre el anterior es siempre el mismo número $q$, llamado **razón**. Para alcanzar el término en la posición $n$, multiplica $a_1$ por $q$ un total de $n - 1$ veces, y, por tanto, el término general es
$$
a_n = a_1 \cdot q^{\,n - 1} .
$$
En la secuencia $3, 6, 12, 24, \dots$, se deduce que $a_1 = 3$ y $q = 2$, y, por tanto, $a_8 = 3 \cdot 2^7 = 3 \cdot 128 = 384$. Si $a_1 > 0$ y $q > 1$, los términos aumentan cada vez más rápidamente, como muestra la figura. Si es $a_1 > 0$ y $0 < q < 1$, los términos disminuyen y se aproximan a cero.

::grafico{f="3*2^(x-1)+0*sqrt(x)" punti="1,3,pieno;2,6,pieno;3,12,pieno;4,24,pieno;5,48,pieno" xmin=-1 xmax=6 ymin=-6 ymax=54 nomi="n,aₙ" legenda="a_n = 3 \cdot 2^{n-1}" titolo="Los términos de la sucesión $3, 6, 12, 24, 48$ con razón $q = 2$. Cada término es el doble del anterior, por lo que los aumentos se hacen cada vez más grandes"}

:::

:::attenzione
El exponente en el término general es $n - 1$, *no* $n$. En la secuencia $3, 6, 12, 24, \dots$, se deduce que $a_4 = 3 \cdot 2^3 = 24$, mientras que $3 \cdot 2^4 = 48$ es el quinto término. El exponente $n$ da el término después del solicitado, y ese valor a menudo aparece entre las respuestas incorrectas.
:::

:::teorema{#somma-geometrica titolo="Suma de los términos de una progresión geométrica"}
Si es $q \neq 1$, la suma de los primeros $n$ términos de una progresión geométrica es
$$
S_n = a_1 \cdot \frac{q^{\,n} - 1}{q - 1} .
$$
Para obtener la fórmula, compare $S_n$ con $q\,S_n$. Las sumas tienen todos los términos en común, excepto $a_1$, que aparece solo en $S_n$, y $a_1 q^{\,n}$, que aparece solo en $q\,S_n$. Por tanto, $q\,S_n - S_n = a_1 q^{\,n} - a_1$. La división por $q - 1$ da la fórmula. Para la suma $3 + 6 + 12 + 24 + 48$, se deduce que $a_1 = 3$, $q = 2$ y $n = 5$, así
$$
S_5 = 3 \cdot \frac{2^5 - 1}{2 - 1} = 3 \cdot 31 = 93 .
$$
Si $q = 1$, todos los términos son iguales a $a_1$ y la suma es igual a $n \cdot a_1$.
:::

:::esempio{titolo="Reenvío de un aviso"}
El primer día, un aviso llega a $4$ empleados en una empresa. Cada día después de eso, todos los que lo recibieron el día anterior lo envían a $3$ compañeros de trabajo que aún no lo han recibido. El número de nuevos receptores cada día forma una progresión geométrica con $a_1 = 4$ y $q = 3$, es decir $4, 12, 36, 108$. Después de cuatro días, el aviso ha alcanzado un total de
$$
S_4 = 4 \cdot \frac{3^4 - 1}{3 - 1} = 4 \cdot \frac{80}{2} = 160 \text{ empleados} .
$$
:::

## Series de letras y números

:::definizione{#posizione-delle-lettere titolo="Posiciones de las letras en el alfabeto"}
En las secuencias de letras, sustituya cada letra por su posición en el alfabeto para obtener una secuencia de números. La pregunta especifica qué alfabeto usar.

- El **alfabeto italiano** tiene $21$ letras, en las posiciones que se muestran en la tabla.
- El **alfabeto inglés** tiene $26$ letras, ya que también incluye J, K, W, X e Y. Sus posiciones coinciden con el alfabeto italiano a través de la letra I, la novena. Luego viene J en $= 10$, K en $= 11$ y L en $= 12$, con Z en la posición $26$.

$$
\begin{array}{ccccccc}
\text{A} & \text{B} & \text{C} & \text{D} & \text{E} & \text{F} & \text{G} \\
1 & 2 & 3 & 4 & 5 & 6 & 7 \\[8pt]
\text{H} & \text{I} & \text{L} & \text{M} & \text{N} & \text{O} & \text{P} \\
8 & 9 & 10 & 11 & 12 & 13 & 14 \\[8pt]
\text{Q} & \text{R} & \text{S} & \text{T} & \text{U} & \text{V} & \text{Z} \\
15 & 16 & 17 & 18 & 19 & 20 & 21
\end{array}
$$

Después de la última letra, comienza de nuevo con la primera. En el alfabeto italiano, la letra tres lugares después de U es por tanto A, porque U es seguido por V, luego Z, y luego A de nuevo.
:::

:::esempio{#serie-di-lettere titolo="Series de letras"}
En el alfabeto italiano, la secuencia B, E, H, M, ... corresponde a los números $2, 5, 8, 11$, que aumentan en $3$. El siguiente término es $14$, y, por tanto, la siguiente letra es P.

La elección del alfabeto cambia la respuesta. La secuencia C, F, I, ... corresponde a los números $3, 6, 9$ en ambos alfabetos, y el siguiente término es $12$. En el alfabeto italiano, N está en la posición $12$. En el alfabeto inglés, L está en esa posición.
:::

:::definizione{#serie-alfanumeriche titolo="Series mixtas de letras y números"}
En una **secuencia mixta**, cada elemento consiste en una letra y un número, o letras y números alternos. Las dos partes generalmente siguen reglas separadas, que se pueden identificar una a la vez. Usando el alfabeto italiano, en la secuencia
$$
\text{A}2,\ \ \text{C}4,\ \ \text{E}8,\ \ \text{G}16,\ \dots
$$
Las letras avanzan dos lugares y los números se duplican. Así la siguiente letra después de G en la secuencia es I, y el siguiente número es $32$, dando I32 como el siguiente elemento. En otras secuencias, el número depende de la letra, como en A1, C3, E5, donde el número es la posición de la letra.
:::

## Números que faltan en tablas y figuras

:::definizione{#tabelle-numeriche titolo="Tablas con números que faltan"}
En una **tabla de números faltantes**, los números de cada fila o columna siguen la misma regla. Hallar el número que falta aplicando la regla a su fila o columna. Inferir la regla de una fila completa y comprobarlo en las otras filas completas. En la mesa
$$
\begin{array}{|c|c|c|}
\hline
3 & 5 & 16 \\ \hline
4 & 2 & 9 \\ \hline
7 & 2 & ? \\ \hline
\end{array}
$$
el tercer número en cada fila es el producto de los dos primeros más $1$, dado que $3 \cdot 5 + 1 = 16$ y $4 \cdot 2 + 1 = 9$. El número que falta es $7 \cdot 2 + 1 = 15$. Las reglas para las tablas en las pruebas de aptitud generalmente combinan sumas, productos y diferencias de los números en una fila. Si las filas no revelan ninguna regla, mira las columnas.
:::

:::definizione{#figure-numeriche titolo="Figuras con números que faltan"}
En cifras de **números faltantes**, los números aparecen en los vértices o en los sectores de una figura. Un número, generalmente en el centro, se obtiene de los demás por una regla que se aplica a todas las figuras de la secuencia. En la figura, el número central de cada triángulo es la suma de los dos números en la base multiplicada por el número en la parte superior. En el primer triángulo $(2 + 4) \cdot 3 = 18$ y en el segundo $(5 + 1) \cdot 2 = 12$, y, por tanto, el número que falta en el tercer triángulo es $(3 + 6) \cdot 4 = 36$.

::grafico{assi=0 uguale=1 xmin=-1 xmax=15 ymin=-1 ymax=4 linee="0,0 4,0 2,3 0,0;5,0 9,0 7,3 5,0;10,0 14,0 12,3 10,0" etichette="1.85,3.25,3;-0.45,-0.55,2;3.95,-0.55,4;1.65,0.9,18;6.85,3.25,2;4.55,-0.55,5;8.95,-0.55,1;6.65,0.9,12;11.85,3.25,4;9.55,-0.55,3;13.95,-0.55,6;11.85,0.9,?" titolo="En cada triángulo se suman los dos números de la base y se multiplica el resultado por el número superior para obtener el número central, por lo que $(3 + 6) \cdot 4 = 36$ sustituye a la interrogación."}

:::

## Métodos rápidos para preguntas de opción múltiple

:::osservazione{#metodi-rapidi titolo="Cómo reconocer la regla con rapidez"}
Tres observaciones ayudan a identificar la regla más rápidamente en las pruebas cronometradas.

- **Patrón de los términos**: Si los términos aumentan en cantidades similares, la regla es casi siempre suma, y, por tanto, examinar las diferencias. Si aumentan en cantidades cada vez mayores, mira las proporciones, los cuadrados y los cubos.
- **Comprobación de las opciones**. Se coloca cada opción al final de la serie y se comprueba cuál produce un patrón en las diferencias o los cocientes. Para la secuencia $2, 6, 12, 20, \dots$ con las opciones $28$ y $30$, las diferencias se convierten en $4, 6, 8, 8$ o $4, 6, 8, 10$, y, por tanto, la respuesta es $30$.
- **Secuencias intercaladas**: Si los términos suben y bajan, separa los términos de posición par de los términos de posición impar antes de calcular cualquier diferencia.
:::

:::osservazione{#calcoli-rapidi titolo="Cálculos rápidos con series"}
Algunas observaciones acortan los cálculos con progresiones aritméticas y geométricas y ayudan a identificar errores al contar los términos.

- **Número de términos**: El número de enteros de $15$ a $40$ es $40 - 15 + 1 = 26$ porque ambos puntos finales cuentan. El valor $25$, que deja fuera un punto final, a menudo aparece entre las opciones.
- **Suma con razón $2$**. En una progresión geométrica con $q = 2$, la suma de los primeros términos es igual al doble del último menos el primero, porque $a_1 \cdot (2^n - 1) = 2 \cdot a_1 2^{\,n-1} - a_1$. En efecto, $3 + 6 + 12 + 24 + 48 = 2 \cdot 48 - 3 = 93$.
- **Suma de los primeros números impares**: La suma de los primeros $n$ números impares es $n^2$ porque la fórmula de la suma de la progresión aritmética da $\dfrac{(1 + 2n - 1) \cdot n}{2} = n^2$. La suma $1 + 3 + 5 + \dots + 49$ contiene $25$ términos, y, por tanto, es igual a $25^2 = 625$.
:::
