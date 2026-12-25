---
titolo: "Números naturales y jerarquía de las operaciones"
sommario: "Qué son los números naturales y cómo se escriben con cifras, cómo se llaman los términos de las cuatro operaciones aritméticas, cómo se divide con resto, qué propiedades tienen las operaciones, qué es una potencia y en qué orden se resuelve una expresión con paréntesis."
---

## Los números naturales y su orden

:::definizione{#numeri-naturali titolo="Números naturales"}
Los números que se utilizan para contar objetos se llaman **números naturales**. El primero es cero, lo que indica que no hay objetos. El recuento continúa agregando uno cada vez:
$$
0, \ 1, \ 2, \ 3, \ 4, \ 5, \ \ldots
$$
Los puntos indican que la lista continúa para siempre. La colección de todos los números naturales se denomina conjunto de números naturales y se denota con el símbolo $\mathbb{N}$.

Cada número natural tiene un **sucesor**, obtenido sumando $1$. El sucesor de $7$ es $8$, y el sucesor de $99$ es $100$. Dado que siempre es posible sumar $1$, no hay un número natural más grande. Cada número natural distinto de $0$ también tiene un **predecesor**, obtenido restando $1$. El predecesor de $40$ es $39$, mientras que cero no tiene predecesor entre los números naturales.
:::

:::definizione{#ordine-numeri-naturali titolo="Orden de los números naturales"}
Dados dos números naturales diferentes, el **más pequeño** es el primero cuando se cuenta desde $0$, y el otro es el **más grande**. Se escribe $a < b$, que se lee «$a$ es menor que $b$», o bien $b > a$, que se lee «$b$ es mayor que $a$». La punta del símbolo siempre señala al número menor. Por ejemplo, $3 < 8$ y $15 > 11$.

Los símbolos $\leq$ y $\geq$ se leen «menor o igual que» y «mayor o igual que». La expresión $a \leq 5$ indica que $a$ es menor que $5$ o igual a $5$, por lo que $a$ es uno de los números $0$, $1$, $2$, $3$, $4$, $5$.

Este orden permite disponer una lista de números de menor a mayor, como se hace con los precios o las puntuaciones. Los números $12$, $5$, $30$ y $9$, dispuestos en orden creciente, dan $5 < 9 < 12 < 30$.
:::

:::definizione{#retta-dei-numeri titolo="La recta numérica"}
Los números naturales se pueden representar sobre una recta. Se elige un punto para el $0$ y se toma un segmento como **unidad de longitud**. A partir de $0$ se lleva la unidad hacia la derecha tantas veces como sea necesario. El primer paso alcanza el punto para el número $1$, el segundo alcanza el punto para $2$, y así sucesivamente. La flecha muestra la dirección en la que aumentan los números.

En esta **recta numérica**, el número más pequeño siempre está a la izquierda del más grande. La distancia entre los puntos para dos números, medida en pasos, es la diferencia entre el número más grande y el más pequeño.

::grafico{assi=0 uguale=1 linee="-0.4,0 10.8,0;10.5,0.18 10.8,0 10.5,-0.18;0,-0.12 0,0.12;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12;7,-0.12 7,0.12;8,-0.12 8,0.12;9,-0.12 9,0.12;10,-0.12 10,0.12" punti="2,0,pieno;7,0,pieno" segmenti="2,0.45,7,0.45" etichette="-0.13,-0.55,0;0.87,-0.55,1;1.87,-0.55,2;2.87,-0.55,3;3.87,-0.55,4;4.87,-0.55,5;5.87,-0.55,6;6.87,-0.55,7;7.87,-0.55,8;8.87,-0.55,9;9.74,-0.55,10;3.7,0.65,5 pasos" xmin=-0.8 xmax=11.2 ymin=-1 ymax=1.1 titolo="En la recta numérica, $2$ está a la izquierda de $7$, por lo que $2 < 7$. De $2$ a $7$ hay $5$ pasos"}

:::

## El sistema de numeración decimal posicional

:::definizione{#sistema-decimale titolo="Sistema de numeración decimal posicional"}
Para escribir los números se utilizan diez símbolos llamados **cifras**:
$$
0, \ 1, \ 2, \ 3, \ 4, \ 5, \ 6, \ 7, \ 8, \ 9 .
$$
Diez unidades forman una *decena*, diez decenas forman una *centena* y diez centenas forman un *millar*. En un número de varias cifras, la primera cifra por la derecha indica las unidades y la siguiente, las decenas. A continuación vienen las centenas y las unidades de millar. El valor de cada cifra depende de la posición que ocupa. Por eso se habla de un sistema **posicional**. Se llama **decimal** porque las unidades se agrupan en decenas.

En el número $234$, la cifra $2$ representa $2$ centenas, la cifra $3$ representa $3$ decenas, y la cifra $4$ representa $4$ unidades, así que
$$
234 = 200 + 30 + 4 .
$$

::grafico{assi=0 uguale=1 poligoni="0,0 5,0 5,5 0,5;6,0 11,0 11,5 6,5;12,0 12.5,0 12.5,5 12,5;13,0 13.5,0 13.5,5 13,5;14,0 14.5,0 14.5,5 14,5;15.5,0 16,0 16,0.5 15.5,0.5;15.5,0.8 16,0.8 16,1.3 15.5,1.3;15.5,1.6 16,1.6 16,2.1 15.5,2.1;15.5,2.4 16,2.4 16,2.9 15.5,2.9" linee="0,0 5,0 5,5 0,5 0,0;0.5,0 0.5,5;1,0 1,5;1.5,0 1.5,5;2,0 2,5;2.5,0 2.5,5;3,0 3,5;3.5,0 3.5,5;4,0 4,5;4.5,0 4.5,5;0,0.5 5,0.5;0,1 5,1;0,1.5 5,1.5;0,2 5,2;0,2.5 5,2.5;0,3 5,3;0,3.5 5,3.5;0,4 5,4;0,4.5 5,4.5;6,0 11,0 11,5 6,5 6,0;6.5,0 6.5,5;7,0 7,5;7.5,0 7.5,5;8,0 8,5;8.5,0 8.5,5;9,0 9,5;9.5,0 9.5,5;10,0 10,5;10.5,0 10.5,5;6,0.5 11,0.5;6,1 11,1;6,1.5 11,1.5;6,2 11,2;6,2.5 11,2.5;6,3 11,3;6,3.5 11,3.5;6,4 11,4;6,4.5 11,4.5;12,0 12.5,0 12.5,5 12,5 12,0;12,0.5 12.5,0.5;12,1 12.5,1;12,1.5 12.5,1.5;12,2 12.5,2;12,2.5 12.5,2.5;12,3 12.5,3;12,3.5 12.5,3.5;12,4 12.5,4;12,4.5 12.5,4.5;13,0 13.5,0 13.5,5 13,5 13,0;13,0.5 13.5,0.5;13,1 13.5,1;13,1.5 13.5,1.5;13,2 13.5,2;13,2.5 13.5,2.5;13,3 13.5,3;13,3.5 13.5,3.5;13,4 13.5,4;13,4.5 13.5,4.5;14,0 14.5,0 14.5,5 14,5 14,0;14,0.5 14.5,0.5;14,1 14.5,1;14,1.5 14.5,1.5;14,2 14.5,2;14,2.5 14.5,2.5;14,3 14.5,3;14,3.5 14.5,3.5;14,4 14.5,4;14,4.5 14.5,4.5;15.5,0 16,0 16,0.5 15.5,0.5 15.5,0;15.5,0.8 16,0.8 16,1.3 15.5,1.3 15.5,0.8;15.5,1.6 16,1.6 16,2.1 15.5,2.1 15.5,1.6;15.5,2.4 16,2.4 16,2.9 15.5,2.9 15.5,2.4" etichette="1.2,-0.8,2 centenas;12.1,-0.8,3 decenas;15.1,-0.8,4 unidades" xmin=-0.5 xmax=17.5 ymin=-1.5 ymax=5.5 titolo="El número $234$ se compone de $2$ centenas, $3$ decenas y $4$ unidades, es decir, $234 = 200 + 30 + 4$"}

De esta manera, solo diez cifras pueden representar cualquier número natural, por grande que sea.
:::

:::esempio{titolo="Lectura de las cifras de un número"}
El número $4\,256$ contiene $4$ unidades de millar, $2$ centenas, $5$ decenas y $6$ unidades:
$$
4\,256 = 4\,000 + 200 + 50 + 6 .
$$
Los números con más de cuatro cifras se escriben usando un pequeño espacio para separar grupos de tres cifras, contando desde la derecha, como en $4\,256$ y $1\,250\,000$. El espacio hace que el número sea más fácil de leer y no cambia su valor.
:::

:::attenzione
Un cero en el interior de un número indica que en esa posición no hay unidades, decenas o centenas, por lo que no se puede suprimir. El número $305$ tiene $3$ centenas, $0$ decenas y $5$ unidades, por lo que su valor es $300 + 5$. El número $35$, por otro lado, tiene $3$ decenas y $5$ unidades y es igual a $30 + 5$, que es mucho más pequeño.
:::

:::osservazione{#confronto-numeri titolo="Comparación de números escritos con cifras"}
El valor posicional nos permite comparar dos números sin contar. Si los números tienen diferentes números de cifras, el que tiene más cifras es mayor porque, por ejemplo, cada número de cuatro cifras es al menos $1\,000$, mientras que cada número de tres cifras es como máximo $999$. Si los dos números tienen la misma cantidad de cifras, se comparan las cifras de izquierda a derecha. El número más grande es el que tiene la cifra más grande en la primera posición donde difieren. Por ejemplo, $3\,482 > 3\,429$ porque coinciden las cifras de los millares y de las centenas y, en las decenas, $8$ es mayor que $2$.
:::

## Suma y resta

:::definizione{#addizione titolo="Suma"}
La **suma** combina dos cantidades en una. Los números que se suman se llaman **sumandos** y el resultado se llama **suma**:
$$
\underbrace{3}_{\text{sumando}} + \underbrace{4}_{\text{sumando}} = \underbrace{7}_{\text{suma}} .
$$
En la recta numérica, sumar $4$ significa mover $4$ pasos a la derecha. La suma de dos números naturales es siempre un número natural. Por ejemplo, si hay $3$ manzanas en una canasta y se agregan $4$ más, hay $3 + 4 = 7$ manzanas en la canasta.
:::

:::definizione{#sottrazione titolo="Resta"}
La resta es la inversa de la suma. Dados dos números $a$ y $b$ con $a \geq b$, la diferencia $a - b$ es el número que, cuando se suma a $b$, da $a$. El primer número se llama **minuendo**, el segundo se llama **sustraendo** y el resultado se llama **diferencia**:
$$
\underbrace{7}_{\text{minuendo}} - \underbrace{4}_{\text{sustraendo}} = \underbrace{3}_{\text{diferencia}} ,
\qquad
\text{porque} \quad 4 + 3 = 7 .
$$
En la recta numérica, restar $4$ significa mover $4$ pasos hacia la izquierda. La resta permite quitar una cantidad de otra y averiguar cuánto falta. Si un libro tiene $100$ páginas y $38$ han sido leídas, quedan $100 - 38 = 62$ páginas para leer, porque $38 + 62 = 100$.

::grafico{assi=0 uguale=1 linee="-0.4,0 10.8,0;10.5,0.18 10.8,0 10.5,-0.18;0,-0.12 0,0.12;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12;7,-0.12 7,0.12;8,-0.12 8,0.12;9,-0.12 9,0.12;10,-0.12 10,0.12" punti="3,0,pieno;7,0,pieno" vettori="3,0.5,7,0.5,+4;7,1.2,3,1.2,−4" etichette="-0.13,-0.55,0;0.87,-0.55,1;1.87,-0.55,2;2.87,-0.55,3;3.87,-0.55,4;4.87,-0.55,5;5.87,-0.55,6;6.87,-0.55,7;7.87,-0.55,8;8.87,-0.55,9;9.74,-0.55,10" xmin=-0.8 xmax=11.2 ymin=-1 ymax=1.8 titolo="Desde $3$ se llega a $7$ al avanzar $4$ pasos hacia la derecha, por lo que $3 + 4 = 7$. Desde $7$ se vuelve a $3$ al avanzar $4$ pasos hacia la izquierda, por lo que $7 - 4 = 3$"}

:::

:::esempio{titolo="Comprobación de la resta"}
La definición también da una manera de verificar el resultado, llamado una **comprobación**. Se calcula $52 - 17 = 35$. Para comprobar el resultado, se suma la diferencia al sustraendo. Esto da $17 + 35 = 52$, el minuendo. Si la suma no hubiera sido $52$, la resta habría sido incorrecta.
:::

:::attenzione
En los números naturales, la resta $a - b$ es posible *solo si* $a \geq b$. Por ejemplo, $3 - 5$ no es un número natural porque ningún número natural añadido a $5$ da $3$. Las sustracciones de este tipo requieren números negativos, que están cubiertos en el capítulo sobre enteros.
:::

## Multiplicación y división

:::definizione{#moltiplicazione titolo="Multiplicación"}
La **multiplicación** es una suma de sumandos iguales. El producto $3 \cdot 4$ representa una suma de $3$ sumandos iguales a $4$:
$$
3 \cdot 4 = 4 + 4 + 4 = 12 .
$$
Los números que se multiplican se llaman **factores**, y el resultado se llama **producto**. El signo de la multiplicación es el punto $\cdot$, que se lee «por». La multiplicación permite contar objetos distribuidos en grupos iguales, como $3$ filas de $4$ cuadrados o $5$ paquetes de $6$ botellas que contienen en total $5 \cdot 6 = 30$ botellas.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,3 0,3" linee="0,0 4,0 4,3 0,3 0,0;1,0 1,3;2,0 2,3;3,0 3,3;0,1 4,1;0,2 4,2" etichette="4.4,1.3,3 filas;1.1,-0.7,4 cuadrados por fila" xmin=-0.5 xmax=6.5 ymin=-1.2 ymax=3.4 titolo="Tres filas de $4$ cuadrados pequeños contienen $4 + 4 + 4 = 12$ cuadrados, por lo que $3 \cdot 4 = 12$"}

:::

:::definizione{#divisione titolo="División"}
La división es la operación inversa de la multiplicación. Dados dos números $a$ y $b$ con $b \neq 0$, el cociente $a : b$ es el número que, cuando se multiplica por $b$, da $a$. El primer número se llama el **dividendo**, el segundo el **divisor**, y el resultado el **cociente**:
$$
\underbrace{12}_{\text{dividendo}} : \underbrace{3}_{\text{divisor}} = \underbrace{4}_{\text{cociente}} ,
\qquad
\text{porque} \quad 4 \cdot 3 = 12 .
$$
El signo $:$ se lee como “dividido por”. La división nos permite dividir una cantidad en partes iguales. Si se reparten $12$ caramelos por igual entre $3$ niños, cada uno recibe $12 : 3 = 4$. Cuando el cociente es un número natural, como en este caso, la división se llama **exacta**.
:::

:::teorema{#divisione-con-resto titolo="División con resto"}
La división de los números naturales no siempre es exacta. Por ejemplo, no es posible repartir $17$ caramelos a partes iguales entre $5$ niños porque ningún número natural multiplicado por $5$ da $17$. En este caso se determina cuántas veces cabe el divisor en el dividendo y cuánto sobra.

Dados dos números naturales $a$ y $b$ con $b \neq 0$, hay un par único de números naturales $q$ y $r$ tales que
$$
a = b \cdot q + r ,
\qquad
\text{con } r < b .
$$
El número $q$ se llama **cociente**, y el número $r$ se llama **resto**. El resto es menor que el divisor porque, si fuera igual o mayor que el divisor, el divisor cabría en el dividendo una vez más. La división es exacta cuando el resto es $0$.

Para $17 : 5$, se obtiene $5 \cdot 3 = 15$ y $5 \cdot 4 = 20$. El número $20$ excede de $17$, por lo que $5$ encaja $3$ veces en $17$ y el cociente es $3$. El resto es $17 - 15 = 2$, que es menos de $5$. Por tanto
$$
17 = 5 \cdot 3 + 2 ,
$$
y cada niño recibe $3$ caramelos y sobran $2$.

::grafico{assi=0 uguale=1 linee="-0.4,0 18.8,0;18.5,0.18 18.8,0 18.5,-0.18;0,-0.12 0,0.12;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12;7,-0.12 7,0.12;8,-0.12 8,0.12;9,-0.12 9,0.12;10,-0.12 10,0.12;11,-0.12 11,0.12;12,-0.12 12,0.12;13,-0.12 13,0.12;14,-0.12 14,0.12;15,-0.12 15,0.12;16,-0.12 16,0.12;17,-0.12 17,0.12;18,-0.12 18,0.12" punti="17,0,pieno" vettori="0,0.6,5,0.6,5;5,0.6,10,0.6,5;10,0.6,15,0.6,5" unicolore=1 segmenti="15,0.6,17,0.6" etichette="-0.17,-0.55,0;4.83,-0.55,5;9.66,-0.55,10;14.66,-0.55,15;16.66,-0.55,17;15.2,1.25,resto 2" xmin=-1 xmax=19.5 ymin=-1.1 ymax=1.8 titolo="Al repartir $17$ unidades en grupos de $5$ se forman $3$ grupos y sobran $2$ unidades, por lo que $17 = 5 \cdot 3 + 2$"}

:::

:::esempio{titolo="La división con resto en la vida cotidiana"}
Un grupo de $58$ personas necesita viajar en furgonetas con $8$ asientos cada una. Se calcula $58 : 8$. Dado que $8 \cdot 7 = 56$ y $8 \cdot 8 = 64$, el cociente es $7$ y el resto es $58 - 56 = 2$, por lo que
$$
58 = 8 \cdot 7 + 2 .
$$
Se llenan siete furgonetas y quedan $2$ personas por transportar. Se necesita una furgoneta más para esas dos personas, por lo que el número total de furgonetas necesarias es de $8$. Dependiendo de la pregunta, la respuesta a un problema de este tipo es el cociente o el cociente más $1$.
:::

## Propiedades de las operaciones

:::teorema{#proprieta-commutativa titolo="Propiedad conmutativa"}
En la suma y en la multiplicación, el orden de los términos no altera el resultado. Para dos números naturales cualesquiera $a$ y $b$ se tiene
$$
a + b = b + a ,
\qquad
a \cdot b = b \cdot a .
$$
Por ejemplo, $3 + 4 = 4 + 3 = 7$ y $3 \cdot 4 = 4 \cdot 3 = 12$. Para ver esto para la multiplicación, considere el rectángulo de pequeños cuadrados por filas o por columnas. Tiene $3$ filas de $4$ cuadrados, o $4$ columnas de $3$ cuadrados, por lo que $3 \cdot 4$ y $4 \cdot 3$ cuentan los mismos cuadrados. Esta propiedad nos permite elegir el pedido que sea más conveniente. Se puede calcular $2 \cdot 37$ como $37 \cdot 2$, es decir, $37 + 37 = 74$.
:::

:::attenzione
La resta y la división no son conmutativas. Por ejemplo, $8 - 2 = 6$, mientras que $2 - 8$ ni siquiera es un número natural. Del mismo modo, $8 : 2 = 4$, mientras que $2 : 8$ no es un número natural.
:::

:::teorema{#proprieta-associativa titolo="Propiedad asociativa"}
En una suma de tres o más sumandos se pueden sustituir dos sumandos consecutivos por su suma sin alterar el resultado. Lo mismo ocurre con los factores de un producto. Para tres números naturales cualesquiera $a$, $b$ y $c$ se tiene
$$
(a + b) + c = a + (b + c) ,
\qquad
(a \cdot b) \cdot c = a \cdot (b \cdot c) .
$$
Junto con la propiedad conmutativa, esta propiedad nos permite agrupar los términos de la manera que sea más conveniente para la aritmética mental. Por ejemplo,
$$
25 \cdot 7 \cdot 4 = 7 \cdot (25 \cdot 4) = 7 \cdot 100 = 700 ,
$$
donde se intercambian $25$ y $7$ y luego se calcula en primer lugar el producto $25 \cdot 4 = 100$.
:::

::::teorema{#proprieta-distributiva titolo="Propiedad distributiva"}
Para multiplicar un número por una suma, se multiplica el número por cada sumando y se suman los productos obtenidos. Para tres números naturales cualesquiera $a$, $b$ y $c$ se tiene
$$
a \cdot (b + c) = a \cdot b + a \cdot c ,
$$
Cuando $b \geq c$, también se cumple $a \cdot (b - c) = a \cdot b - a \cdot c$. Se dice que la multiplicación es distributiva respecto de la suma y de la resta.

Esta propiedad se puede usar para multiplicar mentalmente dividiendo un factor en una suma o una diferencia. Por ejemplo,
$$
7 \cdot 23 = 7 \cdot (20 + 3) = 140 + 21 = 161 ,
\qquad
6 \cdot 98 = 6 \cdot (100 - 2) = 600 - 12 = 588 .
$$
Leída de derecha a izquierda, la misma igualdad permite **sacar factor común**, como en $17 \cdot 6 + 17 \cdot 4 = 17 \cdot (6 + 4) = 17 \cdot 10 = 170$. En álgebra este procedimiento se llama extracción de factor común y se utiliza en el capítulo sobre factorización.

:::dimostrazione
Un rectángulo de cuadrados pequeños ilustra la propiedad para $3 \cdot (4 + 2)$. El rectángulo tiene $3$ filas, y cada fila contiene $4 + 2 = 6$ cuadrados, por lo que el rectángulo contiene $3 \cdot 6 = 18$ cuadrados.

Ahora divida el rectángulo con una línea vertical después de las primeras $4$ columnas. La parte de la izquierda tiene $3$ filas de $4$ cuadrados, o $3 \cdot 4 = 12$ cuadrados, y la parte de la derecha tiene $3$ filas de $2$ cuadrados, o $3 \cdot 2 = 6$ cuadrados. Las dos partes forman todo el rectángulo, por lo que el número de cuadrados también es $12 + 6 = 18$.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,3 0,3" linee="0,0 6,0 6,3 0,3 0,0;1,0 1,3;2,0 2,3;3,0 3,3;4,0 4,3;5,0 5,3;0,1 6,1;0,2 6,2;4,-0.3 4,3.3" etichette="1.2,3.4,3 · 4;4.5,3.4,3 · 2" xmin=-0.5 xmax=6.5 ymin=-0.6 ymax=4.1 titolo="El rectángulo de $3$ filas de $4 + 2$ cuadrados pequeños contiene $3 \cdot 4 + 3 \cdot 2 = 12 + 6 = 18$ cuadrados, por lo que $3 \cdot (4 + 2) = 3 \cdot 4 + 3 \cdot 2$"}

Ambos recuentos dan el número de cuadrados en el mismo rectángulo, por lo que $3 \cdot (4 + 2) = 3 \cdot 4 + 3 \cdot 2$. El mismo razonamiento se aplica a un rectángulo con $a$ filas de $b + c$ cuadrados, para cualquier número de filas y columnas.
:::
::::

:::teorema{#elemento-neutro titolo="Elemento neutro"}
El número $0$ es el **elemento neutro** de la suma y el número $1$ es el elemento neutro de la multiplicación. Esto significa que por cada número natural $a$,
$$
a + 0 = a ,
\qquad
a \cdot 1 = a .
$$
La adición de cero objetos deja la cantidad sin cambios, y $a$ grupos de un objeto contienen $a$ objetos. Por ejemplo, $45 + 0 = 45$ y $45 \cdot 1 = 45$. También se cumplen $a - 0 = a$ y $a : 1 = a$, como en $45 - 0 = 45$ y $45 : 1 = 45$.
:::

:::teorema{#zero-moltiplicazione-divisione titolo="El cero en la multiplicación y la división"}
- Para todo número natural $a$ se cumple $a \cdot 0 = 0$ porque $a$ grupos con cero objetos cada uno no contienen ningún objeto. Por ejemplo, $8 \cdot 0 = 0$.
- Para cada número natural $a \neq 0$, se obtiene $0 : a = 0$ porque $0 \cdot a = 0$. Si se reparten $0$ caramelos por igual entre $5$ niños, cada niño recibe $0$ piezas.
- La división $a : 0$ no se puede realizar. En otras palabras, la división entre cero no está definida. Si $a \neq 0$, ningún número multiplicado por $0$ da $a$ porque cada número multiplicado por $0$ da $0$. Por ejemplo, $5 : 0$ no tiene ningún resultado. Si $a = 0$, cada número multiplicado por $0$ da $0$, por lo que el cociente $0 : 0$ no determina un número único.

De la primera regla se deduce que un producto es $0$ si uno de sus factores es $0$. Por ejemplo, $37 \cdot 0 \cdot 12 = 0$ sin ningún cálculo adicional. Además, un producto cuyos factores son todos diferentes de $0$ es diferente de $0$, como en $3 \cdot 5 = 15$. En conjunto, estas dos reglas forman la **propiedad de producto cero**, que se utiliza en el capítulo sobre factorización para encontrar las restricciones de dominio.
:::

## Potencias

:::definizione{#potenza titolo="Potencia"}
Una **potencia** es una forma abreviada de escribir un producto de factores iguales. Si $a$ y $n$ son números naturales con $n \geq 2$, la potencia $a^n$ es el producto de $n$ factores cada uno igual a $a$:
$$
a^n = \underbrace{a \cdot a \cdot \ldots \cdot a}_{n \text{ factores}} .
$$
El número $a$ se llama la **base**, y el número $n$, escrito más pequeño y elevado por encima de la línea, se llama el **exponente**. El exponente nos dice cuántas veces la base aparece como factor. También se ha establecido que $a^1 = a$. Por ejemplo,
$$
2^3 = 2 \cdot 2 \cdot 2 = 8 ,
\qquad
5^2 = 5 \cdot 5 = 25 ,
\qquad
3^4 = 3 \cdot 3 \cdot 3 \cdot 3 = 81 .
$$
La potencia $2^3$ se lee «dos elevado a tres». Una potencia de exponente $2$ se llama también *cuadrado* y una potencia de exponente $3$ se llama *cubo*, porque $a^2$ es el número de cuadrados pequeños que caben en un cuadrado con $a$ cuadrados pequeños en cada lado, y $a^3$ es el número de cubos pequeños que caben en un cubo con $a$ cubos pequeños en cada arista.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,3 0,3;5,0 9,0 9,4 5,4" linee="0,0 3,0 3,3 0,3 0,0;1,0 1,3;2,0 2,3;0,1 3,1;0,2 3,2;5,0 9,0 9,4 5,4 5,0;6,0 6,4;7,0 7,4;8,0 8,4;5,1 9,1;5,2 9,2;5,3 9,3" etichette="0.6,-0.7,3² = 9;6.1,-0.7,4² = 16" xmin=-0.5 xmax=9.5 ymin=-1.3 ymax=4.4 titolo="Un cuadrado con $3$ cuadrados pequeños en cada lado contiene $3^2 = 9$ cuadrados pequeños, y otro con $4$ en cada lado contiene $4^2 = 16$"}

::grafico{assi=0 uguale=1 poligoni="0,5.2 2,5.2 2,6.2 0,6.2;0,3.9000000000000004 4,3.9000000000000004 4,4.9 0,4.9;0,2.6 8,2.6 8,3.6 0,3.6;0,1.3 16,1.3 16,2.3 0,2.3;0,0.0 32,0.0 32,1.0 0,1.0" linee="0,5.2 2,5.2 2,6.2 0,6.2 0,5.2;1,5.2 1,6.2;0,3.9000000000000004 4,3.9000000000000004 4,4.9 0,4.9 0,3.9000000000000004;1,3.9000000000000004 1,4.9;2,3.9000000000000004 2,4.9;3,3.9000000000000004 3,4.9;0,2.6 8,2.6 8,3.6 0,3.6 0,2.6;1,2.6 1,3.6;2,2.6 2,3.6;3,2.6 3,3.6;4,2.6 4,3.6;5,2.6 5,3.6;6,2.6 6,3.6;7,2.6 7,3.6;0,1.3 16,1.3 16,2.3 0,2.3 0,1.3;1,1.3 1,2.3;2,1.3 2,2.3;3,1.3 3,2.3;4,1.3 4,2.3;5,1.3 5,2.3;6,1.3 6,2.3;7,1.3 7,2.3;8,1.3 8,2.3;9,1.3 9,2.3;10,1.3 10,2.3;11,1.3 11,2.3;12,1.3 12,2.3;13,1.3 13,2.3;14,1.3 14,2.3;15,1.3 15,2.3;0,0.0 32,0.0 32,1.0 0,1.0 0,0.0;1,0.0 1,1.0;2,0.0 2,1.0;3,0.0 3,1.0;4,0.0 4,1.0;5,0.0 5,1.0;6,0.0 6,1.0;7,0.0 7,1.0;8,0.0 8,1.0;9,0.0 9,1.0;10,0.0 10,1.0;11,0.0 11,1.0;12,0.0 12,1.0;13,0.0 13,1.0;14,0.0 14,1.0;15,0.0 15,1.0;16,0.0 16,1.0;17,0.0 17,1.0;18,0.0 18,1.0;19,0.0 19,1.0;20,0.0 20,1.0;21,0.0 21,1.0;22,0.0 22,1.0;23,0.0 23,1.0;24,0.0 24,1.0;25,0.0 25,1.0;26,0.0 26,1.0;27,0.0 27,1.0;28,0.0 28,1.0;29,0.0 29,1.0;30,0.0 30,1.0;31,0.0 31,1.0" etichette="2.8,5.5,2¹ = 2;4.8,4.2,2² = 4;8.8,2.9,2³ = 8;16.8,1.6,2⁴ = 16;32.8,0.3,2⁵ = 32" xmin=-0.5 xmax=42 ymin=-0.5 ymax=6.3 titolo="Cada vez que aumenta en $1$ el exponente de una potencia de base $2$, se duplica el número de cuadrados. Así se obtienen $2^1 = 2$, $2^2 = 4$, $2^3 = 8$, $2^4 = 16$ y $2^5 = 32$"}

Las propiedades de las potencias, el exponente $0$ y los exponentes negativos están cubiertos en el capítulo sobre potencias y raíces.
:::

:::esempio{titolo="Potencias de 10, 1 y 0"}
- Una potencia de $10$ se escribe con la cifra $1$ seguida de tantos ceros como indique el exponente. Por ejemplo, $10^2 = 10 \cdot 10 = 100$ y $10^4 = 10 \cdot 10 \cdot 10 \cdot 10 = 10\,000$.
- Cada potencia con base $1$ es igual a $1$ porque $1 \cdot 1 = 1$. Por ejemplo, $1^7 = 1$.
- Cada potencia con base $0$ y exponente al menos $1$ es igual a $0$ porque un producto con un factor de $0$ es igual a $0$. Por ejemplo, $0^3 = 0$.

Potencias de $10$ dan una forma compacta de escribir el valor de las cifras en un número. Por ejemplo, $4\,256 = 4 \cdot 10^3 + 2 \cdot 10^2 + 5 \cdot 10 + 6$.
:::

:::attenzione
El exponente no es un factor. La potencia $2^3$ es igual a $2 \cdot 2 \cdot 2 = 8$, mientras que $2 \cdot 3 = 6$. De manera similar, $5^2 = 25$ es diferente de $5 \cdot 2 = 10$.
:::

## Jerarquía de las operaciones

:::definizione{#espressione titolo="Expresión numérica"}
Una **expresión numérica** es una secuencia de números unidos por signos de operación, como $20 - 2 \cdot 3^2 + 8 : 4$. **Evaluar** la expresión, o encontrar su **valor**, significa realizar todas las operaciones hasta que quede un solo número. Por ejemplo, la expresión $3 + 5$ tiene el valor $8$.
:::

:::teorema{#ordine-delle-operazioni titolo="Jerarquía de las operaciones"}
En una expresión sin paréntesis, las operaciones se realizan en este orden:

1. potencias;
2. multiplicación y división, en el orden en que aparecen de izquierda a derecha;
3. Suma y resta, en el orden en que aparecen de izquierda a derecha.

Esta regla es una convención. Todo el mundo lo usa y, por tanto, cada expresión tiene un solo valor, el mismo para cualquiera que lo evalúe. Por ejemplo, en la expresión $3 + 5 \cdot 2$ se calcula primero el producto $5 \cdot 2 = 10$ y luego se realiza la suma, de modo que el resultado es $3 + 10 = 13$. En la siguiente expresión se calcula primero la potencia $3^2 = 9$, luego la multiplicación $2 \cdot 9 = 18$ y la división $8 : 4 = 2$ y, por último, la resta y la suma de izquierda a derecha:
$$
\begin{aligned}
20 - 2 \cdot 3^2 + 8 : 4
&= 20 - 2 \cdot 9 + 8 : 4 \\[6pt]
&= 20 - 18 + 2 \\[6pt]
&= 2 + 2 = 4 .
\end{aligned}
$$

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,1 0,1;4,0 9,0 9,2 4,2" linee="0,0 3,0 3,1 0,1 0,0;1,0 1,1;2,0 2,1;4,0 9,0 9,2 4,2 4,0;5,0 5,2;6,0 6,2;7,0 7,2;8,0 8,2;4,1 9,1" etichette="0.9,-0.7,3;5.2,-0.7,5 · 2 = 10" xmin=-0.5 xmax=9.5 ymin=-1.3 ymax=2.6 titolo="La expresión $3 + 5 \cdot 2$ representa $3$ cuadrados pequeños más $5$ grupos de $2$ cuadrados pequeños, es decir, $3 + 10 = 13$ cuadrados"}
:::

:::attenzione
Las operaciones en el mismo nivel se realizan de izquierda a derecha, incluso si la segunda parece más conveniente. Por ejemplo, $24 : 4 \cdot 2 = 6 \cdot 2 = 12$. Multiplicar $4 \cdot 2 = 8$ primero daría $24 : 8 = 3$, lo cual es incorrecto. Del mismo modo, $10 - 4 + 3 = 6 + 3 = 9$, mientras que la adición en primer lugar daría $10 - 7 = 3$.
:::

## Expresiones con signos de agrupación

:::teorema{#espressioni-con-parentesi titolo="Expresiones con signos de agrupación"}
Los **símbolos de agrupación** indican qué operaciones realizar primero. Hay tres tipos: paréntesis $(\ )$, corchetes $[\ ]$ y tirantes $\{\ \}$. Los paréntesis se escriben dentro de los corchetes y los corchetes dentro de las llaves. Una expresión con símbolos de agrupación se evalúa como sigue:

1. evaluar las expresiones dentro de los paréntesis;
2. evaluar las expresiones dentro de los corchetes, que por ahora no contienen paréntesis;
3. evaluar las expresiones dentro de las llaves;
4. evaluar la expresión restante.

Sigue el orden de las operaciones dentro de cada una de estas expresiones. Una vez que una expresión dentro de un par de símbolos de agrupación se ha reducido a un solo número, los símbolos se pueden eliminar. Por ejemplo, $(3 + 5) \cdot 2 = 8 \cdot 2 = 16$, mientras que sin paréntesis $3 + 5 \cdot 2 = 13$, por lo que las dos expresiones tienen valores diferentes.
:::

:::esempio{titolo="Expresión con paréntesis, corchetes y llaves"}
Se calcula
$$
\{ 30 - [ 2 \cdot (7 - 3) + 6 ] : 7 \} \cdot 2 .
$$
Comience con la expresión dentro de los paréntesis, $7 - 3 = 4$. En la expresión $2 \cdot 4 + 6$, dentro de los corchetes, encontrar primero el producto, $2 \cdot 4 = 8$, y luego la suma, $8 + 6 = 14$. En la expresión $30 - 14 : 7$, dentro de las llaves, primero encuentra el cociente $14 : 7 = 2$ y luego la diferencia $30 - 2 = 28$. Por último, multiplica por $2$:
$$
\begin{aligned}
\{ 30 - [ 2 \cdot (7 - 3) + 6 ] : 7 \} \cdot 2
&= \{ 30 - [ 2 \cdot 4 + 6 ] : 7 \} \cdot 2 \\[6pt]
&= \{ 30 - 14 : 7 \} \cdot 2 \\[6pt]
&= \{ 30 - 2 \} \cdot 2 \\[6pt]
&= 28 \cdot 2 = 56 .
\end{aligned}
$$
:::

:::esempio{titolo="Una expresión para calcular el importe de una compra"}
En un supermercado, un comprador compra $3$ cuadernos a $2$ euros cada uno y $2$ bolígrafos a $1$ euros cada uno y paga con una factura de $20$ euros. El coste total es de $3 \cdot 2 + 2 \cdot 1$ euros, y el cambio es la diferencia entre $20$ euros y el coste total. Dado que el coste total debe ser restado, la expresión $3 \cdot 2 + 2 \cdot 1$ se encierra entre paréntesis:
$$
20 - (3 \cdot 2 + 2 \cdot 1) = 20 - (6 + 2) = 20 - 8 = 12 .
$$
El cambio es de $12$ euros. Sin paréntesis, la expresión $20 - 3 \cdot 2 + 2 \cdot 1$ es igual a $20 - 6 + 2 = 16$ porque el coste de los bolígrafos se sumaría en lugar de restarse.
:::

:::osservazione{#proprieta-ed-espressioni titolo="Cálculo de expresiones mediante las propiedades de las operaciones"}
Las propiedades de las operaciones pueden simplificar la evaluación de una expresión, dando el mismo resultado que el orden de las operaciones. Por ejemplo, en la expresión $4 \cdot (25 + 3)$ se puede calcular primero $25 + 3 = 28$ y luego $4 \cdot 28 = 112$, o bien aplicar la propiedad distributiva, $4 \cdot 25 + 4 \cdot 3 = 100 + 12 = 112$. En la expresión $36 + 58 + 64$, las propiedades conmutativas y asociativas nos permiten primero sumar $36$ y $64$ para obtener $100$, y luego calcular $100 + 58 = 158$.
:::
