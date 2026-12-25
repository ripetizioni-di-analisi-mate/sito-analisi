---
titolo: "Números enteros y regla de los signos"
sommario: "Qué son los números enteros y dónde se utilizan, cómo se representan y se comparan en la recta numérica y cómo se aplica la regla de los signos para efectuar las cuatro operaciones, calcular potencias y resolver expresiones."
---

## Números con signo

:::definizione{#numeri-relativi titolo="Números enteros"}
En el conjunto de los números naturales $0, 1, 2, 3, \ldots$ no es posible efectuar la resta $3 - 5$ porque de un grupo de $3$ objetos no se pueden retirar $5$ objetos. En cambio, algunas magnitudes, como la temperatura, pueden tomar valores por debajo de cero. Para describir estas situaciones se utilizan números con signo.

Un **entero** es un número natural distinto de cero precedido por el signo $+$ o el signo $-$. Cero es también un número entero. Los números que llevan el signo $+$ se llaman **positivos** y los que llevan el signo $-$ se llaman **negativos**. El cero no tiene signo. Un número entero indica la distancia a un nivel de referencia y el lado en el que se encuentra respecto a ese nivel.

El conjunto de enteros se denota por $\mathbb{Z}$:
$$
\mathbb{Z} = \{ \ldots, -3, -2, -1, 0, +1, +2, +3, \ldots \} .
$$
El número $+5$ se lee como "más cinco" y el número $-5$ como "menos cinco". El signo $+$ en un número positivo generalmente se omite, por lo que $+5$ y $5$ denotan el mismo número. Por esta razón, los números naturales $\mathbb{N}$ son un subconjunto de los enteros $\mathbb{Z}$.
:::

:::esempio{titolo="Temperaturas, saldos bancarios, altitudes y plantas de un edificio"}
- Una temperatura de $4$ grados bajo cero se escribe como $-4$ °C, y una temperatura de $12$ grados sobre cero se escribe como $+12$ °C.
- El **saldo** de una cuenta corriente es la cantidad de dinero que hay en ella. Con $200$ euros en la cuenta, el saldo es de $+200$ euros. Si se pagan $250$ euros de la cuenta, queda una deuda de $50$ euros, y el saldo se convierte en $-50$ euros.
- La **elevación** de un punto es su altura relativa al nivel del mar. La cima de una colina de $300$ m de altura tiene una elevación de $+300$ m, y un buzo nadando $15$ m por debajo de la superficie del mar está a una elevación de $-15$ m.
- En un edificio, la planta baja es la planta $0$. Las plantas superiores son $+1$, $+2$, $+3$ y las subterráneas, como la del garaje, son $-1$, $-2$.

::grafico{assi=0 uguale=1 linee="-6.7,0 13.9,0;13.55,0.16 13.9,0 13.55,-0.16;-6,-0.12 -6,0.12;-5,-0.12 -5,0.12;-4,-0.12 -4,0.12;-3,-0.12 -3,0.12;-2,-0.12 -2,0.12;-1,-0.12 -1,0.12;0,-0.22 0,0.22;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12;7,-0.12 7,0.12;8,-0.12 8,0.12;9,-0.12 9,0.12;10,-0.12 10,0.12;11,-0.12 11,0.12;12,-0.12 12,0.12;13,-0.12 13,0.12" punti="-4,0,pieno;12,0,pieno" etichette="-6.26,-0.6,−6;-4.26,-0.6,−4;-2.26,-0.6,−2;-0.1,-0.6,0;1.9,-0.6,+2;3.9,-0.6,+4;5.9,-0.6,+6;7.9,-0.6,+8;9.9,-0.6,+10;11.9,-0.6,+12;-5.0,0.65,−4 °C;10.9,0.65,+12 °C" xmin=-7 xmax=14.2 ymin=-1 ymax=1.4 titolo="Las temperaturas $-4$ °C y $+12$ °C en la recta numérica. La primera está a la izquierda del cero y la segunda, a la derecha"}

En todos estos casos, el cero es el nivel de referencia y el signo indica a qué lado del cero se encuentra el valor.
:::

## La recta numérica

:::definizione{#retta-orientata titolo="Recta numérica"}
Los números enteros se pueden representar mediante puntos de una recta. Se elige un punto de la recta que corresponde a $0$ y se llama **origen**. A continuación, se eligen un sentido, que se indica con una flecha, y una longitud que sirve como unidad de medida. Una recta con estas tres características se llama **recta numérica**.

A partir del origen se trazan marcas sucesivas, cada una a una unidad de la anterior. En la dirección de la flecha, a la derecha de cero, están los números positivos $+1, +2, +3, \ldots$. En el lado opuesto, a la izquierda de cero, están los números negativos $-1, -2, -3, \ldots$. Por ejemplo, el número $-4$ corresponde al punto $4$ unidades a la izquierda de cero.

::grafico{assi=0 uguale=1 linee="-6.7,0 6.9,0;6.55,0.16 6.9,0 6.55,-0.16;-6,-0.12 -6,0.12;-5,-0.12 -5,0.12;-4,-0.12 -4,0.12;-3,-0.12 -3,0.12;-2,-0.12 -2,0.12;-1,-0.12 -1,0.12;0,-0.22 0,0.22;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12" punti="-4,0,pieno;-1,0,pieno;2,0,pieno" etichette="-6.26,-0.6,−6;-5.26,-0.6,−5;-4.26,-0.6,−4;-3.26,-0.6,−3;-2.26,-0.6,−2;-1.26,-0.6,−1;-0.1,-0.6,0;0.8,-0.6,+1;1.8,-0.6,+2;2.8,-0.6,+3;3.8,-0.6,+4;4.8,-0.6,+5;5.8,-0.6,+6" xmin=-7 xmax=7.2 ymin=-1 ymax=1.2 titolo="En la recta numérica, los números positivos se sitúan a la derecha del cero y los negativos, a la izquierda. Los puntos marcados corresponden a $-4$, $-1$ y $+2$"}

Cada número entero corresponde a un punto en la recta numérica, por lo que la recta nos da una manera de comparar, sumar y restar números enteros. Un termómetro es una recta numérica vertical en la que los números positivos se sitúan en la parte superior.
:::

## Valor absoluto y números opuestos

:::definizione{#valore-assoluto titolo="Valor absoluto"}
El **valor absoluto** de un entero es el número escrito sin su signo. Se representa escribiendo el número entre dos barras verticales:
$$
|-7| = 7 ,
\qquad
|+7| = 7 ,
\qquad
|0| = 0 .
$$
En la recta numérica, el valor absoluto de un número es su **distancia desde cero**, medida en unidades. Por ejemplo, $-7$ y $+7$ están a $7$ unidades del cero, por lo que tienen el mismo valor absoluto. El valor absoluto interviene en todas las reglas de cálculo con números enteros, ya que en cada operación se trabaja con los valores absolutos y después se determina el signo del resultado.
:::

:::definizione{#concordi-discordi titolo="Números del mismo signo y de distinto signo"}
Dos enteros distintos de cero tienen **el mismo signo** si ambos son positivos o ambos son negativos, y **signos distintos** si uno es positivo y el otro negativo. Por ejemplo, $-3$ y $-8$ tienen signos iguales porque ambos son negativos. Los números $+3$ y $-8$, por otro lado, tienen signos diferentes. Las reglas de suma y multiplicación distinguen entre estos dos casos.
:::

:::definizione{#numeri-opposti titolo="Números opuestos"}
Dos enteros se llaman **opuestos** si tienen el mismo valor absoluto y diferentes signos. Por ejemplo, el opuesto de $+4$ es $-4$ y el opuesto de $-9$ es $+9$. El opuesto de $0$ es el propio $0$. En la recta numérica dos números opuestos están a la misma distancia de cero, uno a la derecha y el otro a la izquierda.

::grafico{assi=0 uguale=1 linee="-6.7,0 6.9,0;6.55,0.16 6.9,0 6.55,-0.16;-6,-0.12 -6,0.12;-5,-0.12 -5,0.12;-4,-0.12 -4,0.12;-3,-0.12 -3,0.12;-2,-0.12 -2,0.12;-1,-0.12 -1,0.12;0,-0.22 0,0.22;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12" punti="-4,0,pieno;4,0,pieno" segmenti="-4,0.45,0,0.45;0,0.45,4,0.45" etichette="-6.26,-0.6,−6;-5.26,-0.6,−5;-4.26,-0.6,−4;-3.26,-0.6,−3;-2.26,-0.6,−2;-1.26,-0.6,−1;-0.1,-0.6,0;0.8,-0.6,+1;1.8,-0.6,+2;2.8,-0.6,+3;3.8,-0.6,+4;4.8,-0.6,+5;5.8,-0.6,+6;-2.45,0.62,4 unidades;1.55,0.62,4 unidades" xmin=-7 xmax=7.2 ymin=-1 ymax=1.2 titolo="Los números $-4$ y $+4$ son opuestos porque ambos están a $4$ unidades del cero, en lados opuestos"}

Para representar el opuesto de un número, se escribe el número entre paréntesis y se antepone el signo $-$. Por ejemplo, $-(+4)$ representa el opuesto de $+4$ y es igual a $-4$, mientras que $-(-9)$ representa el opuesto de $-9$ y es igual a $+9$. Los opuestos se usan en la resta porque restar un número entero equivale a sumar su opuesto.
:::

## Comparación de números enteros

:::teorema{#confronto titolo="Comparación de números enteros"}
Dados dos enteros, el mayor es el que está **más a la derecha** en la recta numérica. De este hecho se desprenden tres reglas.

- Cada número positivo es mayor que cero, y cero es mayor que cada número negativo. Por ejemplo, $+2 > 0$ y $0 > -6$, por lo que $+2 > -6$ también.
- De dos números positivos, el mayor tiene el valor absoluto mayor. Por ejemplo, $+8 > +3$.
- De dos números negativos, el mayor tiene el valor absoluto *más pequeño*. Por ejemplo, $-2 > -5$ porque $|-2| = 2$ es menor que $|-5| = 5$.

El símbolo $>$ se lee «es mayor que» y el símbolo $<$, «es menor que». Estas comparaciones permiten ordenar números enteros, como las temperaturas mínimas diarias de una semana o los saldos de varias cuentas.
:::

:::esempio{titolo="Dos mañanas de invierno"}
Una mañana el termómetro dice $-5$ °C, y a la mañana siguiente dice $-2$ °C. El número $-2$ se encuentra a la derecha de $-5$ en la recta numérica, por lo que $-2 > -5$, y la segunda mañana es más cálida que la primera.

::grafico{assi=0 uguale=1 linee="-6.7,0 6.9,0;6.55,0.16 6.9,0 6.55,-0.16;-6,-0.12 -6,0.12;-5,-0.12 -5,0.12;-4,-0.12 -4,0.12;-3,-0.12 -3,0.12;-2,-0.12 -2,0.12;-1,-0.12 -1,0.12;0,-0.22 0,0.22;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12" punti="-5,0,pieno;-2,0,pieno" vettori="-5,0.5,-2.1,0.5" unicolore=1 etichette="-6.26,-0.6,−6;-5.26,-0.6,−5;-4.26,-0.6,−4;-3.26,-0.6,−3;-2.26,-0.6,−2;-1.26,-0.6,−1;-0.1,-0.6,0;0.8,-0.6,+1;1.8,-0.6,+2;2.8,-0.6,+3;3.8,-0.6,+4;4.8,-0.6,+5;5.8,-0.6,+6;-4.6,0.7,a la derecha" xmin=-7 xmax=7.2 ymin=-1 ymax=1.2 titolo="El número $-2$ se sitúa a la derecha de $-5$, por lo que $-2 > -5$, aunque $|-2| < |-5|$"}

Para colocar los números $+3$, $-7$, $0$, $-1$, $+5$ en **orden creciente**, es decir, de menor a mayor, se empieza por el número situado más a la izquierda en la recta:
$$
-7 < -1 < 0 < +3 < +5 .
$$
:::

:::attenzione
De dos números negativos, el que tiene el mayor valor absoluto es el número *más pequeño*. Por ejemplo, $-10 < -1$ aunque $10 > 1$. De hecho, un saldo de $-10$ euros corresponde a una deuda de $10$ euros, que es mayor que la deuda de $1$ euros indicada por un saldo de $-1$ euros.
:::

## Suma

:::teorema{#addizione titolo="Suma de números enteros"}
Al sumar dos enteros distintos de cero se distinguen dos casos.

- Si los números tienen **el mismo signo**, la suma conserva ese signo y su valor absoluto es la suma de los valores absolutos de ambos. Por ejemplo, $(+3) + (+4) = +7$ y $(-3) + (-4) = -7$.
- Si los números tienen **signos distintos** y valores absolutos diferentes, la suma tiene el signo del número de mayor valor absoluto. Su valor absoluto se obtiene restando el menor valor absoluto del mayor. Por ejemplo, $(+5) + (-8) = -3$ porque $8 - 5 = 3$ y el número con el valor absoluto mayor es $-8$.

Si un sumando es $0$, la suma es igual al otro sumando, como en $(-6) + 0 = -6$. La suma de dos opuestos es $0$, como en $(+9) + (-9) = 0$.

En la recta numérica, agregar un número positivo significa moverse hacia la derecha, y agregar un número negativo significa moverse hacia la izquierda. El valor absoluto nos dice cuántas unidades mover. Para calcular $(+5) + (-8)$, se parte de $+5$ y se avanza $8$ unidades hacia la izquierda. Las primeras $5$ unidades nos llevan a $0$, y las $3$ restantes nos llevan a $-3$.

::grafico{assi=0 uguale=1 linee="-6.7,0 6.9,0;6.55,0.16 6.9,0 6.55,-0.16;-6,-0.12 -6,0.12;-5,-0.12 -5,0.12;-4,-0.12 -4,0.12;-3,-0.12 -3,0.12;-2,-0.12 -2,0.12;-1,-0.12 -1,0.12;0,-0.22 0,0.22;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12" punti="5,0,pieno;-3,0,pieno" vettori="5,0.45,-2.9,0.45" unicolore=1 etichette="-6.26,-0.6,−6;-5.26,-0.6,−5;-4.26,-0.6,−4;-3.26,-0.6,−3;-2.26,-0.6,−2;-1.26,-0.6,−1;-0.1,-0.6,0;0.8,-0.6,+1;1.8,-0.6,+2;2.8,-0.6,+3;3.8,-0.6,+4;4.8,-0.6,+5;5.8,-0.6,+6;-0.6,0.65,8 unidades a la izquierda" xmin=-7 xmax=7.2 ymin=-1 ymax=1.2 titolo="Para calcular $(+5) + (-8)$ se parte de $+5$ y se avanza $8$ unidades hacia la izquierda hasta llegar a $-3$"}
:::

:::osservazione{#parentesi-e-segni titolo="Números enteros y paréntesis"}
Cuando un número entero va precedido de un signo de operación, se escribe entre paréntesis para separar los dos signos. Por tanto, las dos expresiones se escriben así: $(+5) + (-8)$ y $3 \cdot (-2)$. El primer número de una expresión también puede escribirse sin paréntesis, por lo que $(+5) + (-8)$ también puede escribirse como $5 + (-8)$.
:::

:::esempio{titolo="Un descenso de temperatura"}
A las $6$ de la mañana la temperatura es de $-3$ °C, y en las dos horas siguientes baja otros $4$ grados. Una caída de $4$ grados corresponde a la adición de $-4$, por lo que la nueva temperatura viene dada por la suma de los valores
$$
(-3) + (-4) = -7 .
$$
Los dos números tienen el mismo signo, por lo que se suman sus valores absolutos, $3 + 4 = 7$, y se conserva el signo $-$. A $8$ la temperatura es por tanto $-7$ °C.

::grafico{assi=0 uguale=1 linee="-8.7,0 4.9,0;4.55,0.16 4.9,0 4.55,-0.16;-8,-0.12 -8,0.12;-7,-0.12 -7,0.12;-6,-0.12 -6,0.12;-5,-0.12 -5,0.12;-4,-0.12 -4,0.12;-3,-0.12 -3,0.12;-2,-0.12 -2,0.12;-1,-0.12 -1,0.12;0,-0.22 0,0.22;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12" punti="-3,0,pieno;-7,0,pieno" vettori="-3,0.45,-6.9,0.45" unicolore=1 etichette="-8.26,-0.6,−8;-7.26,-0.6,−7;-6.26,-0.6,−6;-5.26,-0.6,−5;-4.26,-0.6,−4;-3.26,-0.6,−3;-2.26,-0.6,−2;-1.26,-0.6,−1;-0.1,-0.6,0;0.8,-0.6,+1;1.8,-0.6,+2;2.8,-0.6,+3;3.8,-0.6,+4;-6.3,0.65,4 unidades a la izquierda" xmin=-9 xmax=5.2 ymin=-1 ymax=1.2 titolo="Para calcular $(-3) + (-4)$ se parte de $-3$ y se avanza $4$ unidades hacia la izquierda hasta llegar a $-7$"}
:::

:::teorema{#proprieta-addizione titolo="Propiedades de la suma"}
Las propiedades de suma para los números naturales también se mantienen para los enteros.

- **Propiedad conmutativa**. El orden de los sumandos no altera la suma. Por ejemplo, $(-7) + (+2) = -5$ y también $(+2) + (-7) = -5$.
- **Propiedad asociativa**. En una suma de tres o más sumandos se pueden sumar primero dos de ellos sin alterar el resultado.

Gracias a estas propiedades, en una suma con muchos sumandos se pueden sumar primero todos los números positivos y después todos los negativos:
$$
(+3) + (-5) + (+4) + (-6) = (+7) + (-11) = -4 .
$$
Los números positivos dan $3 + 4 = 7$ y los negativos $-(5 + 6) = -11$. Dado que $+7$ y $-11$ tienen signos opuestos, la suma es $-4$.
:::

## Resta y sumas algebraicas

::::teorema{#sottrazione titolo="Resta de números enteros"}
Para restar dos enteros, se suma al primero el **opuesto** del segundo. Por ejemplo,
$$
(+3) - (-5) = (+3) + (+5) = +8 ,
\qquad
(-2) - (+6) = (-2) + (-6) = -8 .
$$
Con esta regla, cada resta se convierte en una suma. Por tanto, restar enteros siempre da un entero, incluso cuando el primer número es menor que el segundo. Por ejemplo, $3 - 5 = 3 + (-5) = -2$.

:::dimostrazione
Un ejemplo explica la regla. Al igual que con los números naturales, la diferencia $(+3) - (-5)$ es el número que, cuando se suma a $-5$, da $+3$. Por ejemplo, $9 - 4 = 5$ porque $4 + 5 = 9$.

En la recta numérica se parte de $-5$ y se busca el desplazamiento necesario para llegar a $+3$. Se avanza $5$ unidades hacia la derecha hasta llegar a $0$ y otras $3$ unidades hasta llegar a $+3$. Por tanto, el desplazamiento es de $8$ unidades a la derecha, lo que da $(-5) + (+8) = +3$, por lo que la diferencia $(+3) - (-5)$ es igual a $+8$.

::grafico{assi=0 uguale=1 linee="-6.7,0 6.9,0;6.55,0.16 6.9,0 6.55,-0.16;-6,-0.12 -6,0.12;-5,-0.12 -5,0.12;-4,-0.12 -4,0.12;-3,-0.12 -3,0.12;-2,-0.12 -2,0.12;-1,-0.12 -1,0.12;0,-0.22 0,0.22;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12" punti="-5,0,pieno;3,0,pieno" vettori="-5,0.45,2.9,0.45" unicolore=1 etichette="-6.26,-0.6,−6;-5.26,-0.6,−5;-4.26,-0.6,−4;-3.26,-0.6,−3;-2.26,-0.6,−2;-1.26,-0.6,−1;-0.1,-0.6,0;0.8,-0.6,+1;1.8,-0.6,+2;2.8,-0.6,+3;3.8,-0.6,+4;4.8,-0.6,+5;5.8,-0.6,+6;-2.8,0.65,8 unidades a la derecha" xmin=-7 xmax=7.2 ymin=-1 ymax=1.2 titolo="El desplazamiento de $-5$ a $+3$ es de $8$ unidades hacia la derecha. Se recorren $5$ unidades hasta llegar a $0$ y otras $3$ hasta llegar a $+3$"}

Se obtiene el mismo resultado si se parte de $+3$ y se suma el opuesto de $-5$, porque $(+3) + (+5) = +8$.
:::
::::

:::esempio{titolo="El ascenso de un buceador"}
Un buceador se encuentra a una altura de $-12$ m y se eleva a una altura de $-3$ m. El desplazamiento es la diferencia entre las elevaciones finales e iniciales:
$$
(-3) - (-12) = (-3) + (+12) = +9 .
$$
El resultado es positivo, por lo que el buceador ha subido $9$ m.
:::

:::definizione{#somma-algebrica titolo="Suma algebraica"}
Dado que restar un número es equivalente a sumar su opuesto, una secuencia de sumas y restas de enteros puede escribirse como una lista de números con signo sin paréntesis. Esto se llama una **suma algebraica**, y los números en ella se llaman **términos**. Para eliminar paréntesis se utilizan cuatro igualdades:
$$
+(+3) = +3 ,
\qquad
+(-3) = -3 ,
\qquad
-(+3) = -3 ,
\qquad
-(-3) = +3 .
$$
Con un signo $+$ delante, el número mantiene su signo. Con un signo $-$ al frente, su signo cambia. Por ejemplo,
$$
7 - (-2) + (-5) - (+1) = 7 + 2 - 5 - 1 = 3 .
$$
La suma algebraica se puede calcular de izquierda a derecha o agrupando por separado los términos positivos y los negativos. En este ejemplo, los términos positivos dan $7 + 2 = 9$, los términos negativos dan $-5 - 1 = -6$ y $9 - 6 = 3$.
:::

:::teorema{#meno-davanti-alla-parentesi titolo="Signo menos delante de una suma algebraica"}
Cuando un signo $-$ precede a una suma algebraica entre paréntesis, se eliminan los paréntesis y se cambia el signo de *cada* término de la expresión. Cuando un signo $+$ precede a la suma, se eliminan los paréntesis y cada término conserva su signo. Por ejemplo,
$$
10 - (4 - 9) = 10 - 4 + 9 = 15 .
$$
Se obtiene el mismo resultado si se calcula primero la expresión $4 - 9 = -5$ y después la diferencia $10 - (-5) = 10 + 5 = 15$. La regla nos permite eliminar paréntesis de una suma algebraica sin evaluar primero la expresión interna.
:::

## Multiplicación, división y regla de los signos

:::richiamo{titolo="Propiedad distributiva"}
El producto de un número por una suma es igual a la suma de los productos de ese número por cada sumando. Por ejemplo, $3 \cdot (2 + 5) = 3 \cdot 2 + 3 \cdot 5$.
:::

::::teorema{#regola-dei-segni titolo="Regla de los signos"}
El valor absoluto del producto de dos enteros distintos de cero es el producto de sus valores absolutos. El signo del producto está determinado por la **regla de los signos**:

- el producto de dos números del **mismo signo** es positivo;
- el producto de dos números de **signos distintos** es negativo.

La siguiente tabla resume la regla. La columna de la izquierda da el signo del primer factor, y la fila superior da el signo del segundo factor:
$$
\begin{array}{c|cc}
\cdot & + & - \\ \hline
+ & + & - \\
- & - & +
\end{array}
$$
Por ejemplo, $(+3) \cdot (+4) = +12$ y $(-3) \cdot (-4) = +12$, mientras que $(+3) \cdot (-4) = -12$ y $(-3) \cdot (+4) = -12$. Si un factor es $0$, el producto es $0$. Por ejemplo, $(-5) \cdot 0 = 0$.

:::dimostrazione
La regla se puede explicar mediante algunos productos en los que interviene un número negativo.

La multiplicación por un número positivo es suma repetida, al igual que con los números naturales. Por tanto,
$$
(+3) \cdot (-2) = (-2) + (-2) + (-2) = -6 .
$$
Por la propiedad conmutativa, $(-2) \cdot (+3) = -6$ también. Por tanto, el producto de dos números con signos opuestos es negativo.

Para calcular el producto $(-3) \cdot (-2)$, se exige que la propiedad distributiva siga siendo válida para los números enteros. Dado que $(+2) + (-2) = 0$ y que cualquier número multiplicado por $0$ da $0$, se tiene
$$
(-3) \cdot [(+2) + (-2)] = (-3) \cdot 0 = 0 .
$$
Por la propiedad distributiva, este mismo producto es igual a
$$
(-3) \cdot (+2) + (-3) \cdot (-2) = -6 + (-3) \cdot (-2) .
$$
Por tanto, esta suma es igual a $0$. Por tanto, $(-3) \cdot (-2)$ es el número que, cuando se suma a $-6$, da $0$. Por tanto, es el opuesto de $-6$, y es igual a $+6$. El producto de dos números negativos es positivo.
:::
::::

:::osservazione{#moltiplicare-per-meno-uno titolo="Multiplicación por menos uno"}
Multiplicar un número por $-1$ da su opuesto. Por ejemplo, $(-1) \cdot (+3) = -3$ y $(-1) \cdot (-3) = +3$. En la recta numérica, multiplicar por $-1$ transforma cada número en su simétrico respecto de cero.

::grafico{assi=0 uguale=1 linee="-6.7,0 6.9,0;6.55,0.16 6.9,0 6.55,-0.16;-6,-0.12 -6,0.12;-5,-0.12 -5,0.12;-4,-0.12 -4,0.12;-3,-0.12 -3,0.12;-2,-0.12 -2,0.12;-1,-0.12 -1,0.12;0,-0.22 0,0.22;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.12 5,0.12;6,-0.12 6,0.12" punti="3,0,pieno;-3,0,pieno" segmenti="-3,0.45,3,0.45" etichette="-6.26,-0.6,−6;-5.26,-0.6,−5;-4.26,-0.6,−4;-3.26,-0.6,−3;-2.26,-0.6,−2;-1.26,-0.6,−1;-0.1,-0.6,0;0.8,-0.6,+1;1.8,-0.6,+2;2.8,-0.6,+3;3.8,-0.6,+4;4.8,-0.6,+5;5.8,-0.6,+6;-1.9,0.65,(−1) · (+3) = −3" xmin=-7 xmax=7.2 ymin=-1 ymax=1.2 titolo="Al multiplicar $+3$ por $-1$ se obtiene su opuesto $-3$, que es el simétrico de $+3$ respecto del cero en la recta numérica"}

Al multiplicar dos veces por $-1$ se vuelve al número inicial, lo que también permite comprobar que $(-1) \cdot (-1) = +1$.
:::

:::teorema{#prodotto-di-piu-fattori titolo="Productos de varios factores"}
En un producto de varios factores distintos de cero, el valor absoluto es el producto de sus valores absolutos, y el signo depende de cuántos factores son negativos:

- si hay un número **par** de factores negativos, el producto es positivo;
- Si hay un número **impar** de factores negativos, el producto es negativo.

Por ejemplo, $(-2) \cdot (+5) \cdot (-3) = +30$ porque dos factores son negativos. La regla se obtiene aplicando la regla de los signos a dos factores cada vez. En el producto $(-1) \cdot (-2) \cdot (-3) \cdot (+4)$ el resultado es $(-1) \cdot (-2) = +2$, luego $(+2) \cdot (-3) = -6$ y finalmente $(-6) \cdot (+4) = -24$. Tres factores son negativos, por lo que el producto es negativo.
:::

:::teorema{#divisione titolo="División de números enteros"}
El cociente de dos enteros, con un divisor distinto de cero, es el número que da el dividendo cuando se multiplica por el divisor. Por ejemplo, $(-12) : (+3) = -4$ porque $(-4) \cdot (+3) = -12$. Por esta razón, el signo de un cociente sigue la misma regla de signos que un producto:

- el cociente de dos números con **signos iguales** es positivo, como en $(-20) : (-5) = +4$;
- El cociente de dos números con **signos diferentes** es negativo, como en $(+18) : (-6) = -3$.

El valor absoluto del cociente es el cociente de los valores absolutos. Este capítulo considera solo las divisiones que dan un resultado entero. Una división tal como $(+7) : (-2)$ da un número que no es un entero. Estos números se estudian en el capítulo sobre fracciones.
:::

:::attenzione
La división por cero también está indefinida para enteros. Por ejemplo, $(-6) : 0$ es indefinido porque ningún número multiplicado por $0$ da $-6$. En contraste, $0 : (-6) = 0$ porque $0 \cdot (-6) = 0$.
:::

## Potencias de números enteros

:::teorema{#potenze-di-numeri-relativi titolo="El signo de una potencia"}
Una potencia, como se define en el capítulo sobre números naturales, es un producto de factores todos iguales a la base. Por ejemplo, $(-2)^3 = (-2) \cdot (-2) \cdot (-2)$. El valor absoluto de una potencia es la potencia correspondiente del valor absoluto de la base. Para el signo, la regla para un producto de varios factores da tres casos:

- una potencia con una base positiva es positiva;
- una potencia con una base negativa y un exponente **par** es positiva porque hay un número par de factores negativos;
- Una potencia con una base negativa y un exponente **impar** es negativa porque hay un número impar de factores negativos.

Por ejemplo,
$$
(-2)^1 = -2 ,
\qquad
(-2)^2 = +4 ,
\qquad
(-2)^3 = -8 ,
\qquad
(-2)^4 = +16 .
$$
Por la misma regla, $(-1)^{10} = +1$ porque $10$ es par, y $(-1)^{7} = -1$ porque $7$ es impar. Por tanto, el signo de una potencia depende solo del signo de la base y de si el exponente es par o impar.

::grafico{assi=0 uguale=1 linee="-9.4,0 17.4,0;17.05,0.16 17.4,0 17.05,-0.16;-8,-0.2 -8,0.2;-6,-0.2 -6,0.2;-4,-0.2 -4,0.2;-2,-0.2 -2,0.2;0,-0.3 0,0.3;2,-0.2 2,0.2;4,-0.2 4,0.2;6,-0.2 6,0.2;8,-0.2 8,0.2;10,-0.2 10,0.2;12,-0.2 12,0.2;14,-0.2 14,0.2;16,-0.2 16,0.2" punti="-2,0,pieno;4,0,pieno;-8,0,pieno;16,0,pieno" etichette="-0.3,-0.9,0;-2.3,-0.9,−2;3.7,-0.9,+4;-8.3,-0.9,−8;15.55,-0.9,+16;-3.6,0.8,(−2)¹;2.4,0.8,(−2)²;-9.6,0.8,(−2)³;14.4,0.8,(−2)⁴" xmin=-10 xmax=18.2 ymin=-1.5 ymax=1.8 titolo="Las potencias de $-2$ con exponentes $1$, $2$, $3$ y $4$ se sitúan alternativamente a la derecha y a la izquierda del cero"}
:::

:::attenzione{#meno-davanti-alla-potenza}
Las expresiones $-2^2$ y $(-2)^2$ representan números diferentes. En $(-2)^2$ la base es $-2$, por lo que $(-2)^2 = (-2) \cdot (-2) = +4$. En $-2^2$, la base es $2$ y el signo $-$ que precede a la potencia indica que se toma su opuesto, por lo que $-2^2 = -(2 \cdot 2) = -4$. $-3^2 = -9$, mientras que $(-3)^2 = +9$.

Con un exponente impar, sin embargo, los dos números coinciden, porque $-2^3 = -8$ y también $(-2)^3 = -8$.
:::

## Expresiones con números enteros

:::richiamo{titolo="Jerarquía de las operaciones"}
En una expresión, primero se calculan las potencias, luego se realizan las multiplicaciones y divisiones en el orden en que aparecen, de izquierda a derecha, y, por último, las sumas y restas. Si hay signos de agrupación, primero se calculan las expresiones entre paréntesis, luego las que están entre corchetes y, por último, las que están entre llaves.
:::

:::definizione{#espressioni titolo="Expresiones con números enteros"}
Una **expresión con enteros** es una secuencia de enteros unidos por signos de operación y símbolos de agrupación. Para calcular su valor, se sigue la misma jerarquía de las operaciones que con los números naturales y en cada paso se aplica la regla de los signos correspondiente. Por ejemplo,
$$
\begin{aligned}
(-3) \cdot (+4) - (-10) : (+2)
&= -12 - (-5) \\[6pt]
&= -12 + 5 \\[6pt]
&= -7 .
\end{aligned}
$$
La multiplicación y la división se realizan antes que la resta. El producto $(-3) \cdot (+4)$ tiene factores con signos opuestos y es igual a $-12$. El cociente $(-10) : (+2)$ también implica números con signos opuestos e igual a $-5$. Finalmente, restar $-5$ se convierte en sumar $+5$.
:::

:::esempio{titolo="Expresión con tres tipos de signos de agrupación"}
$$
\begin{aligned}
& \{ [ (-2)^3 + 5 ] \cdot (-4) - (-3)^2 \} : (-3) \\[6pt]
={} & \{ [ -8 + 5 ] \cdot (-4) - 9 \} : (-3) \\[6pt]
={} & \{ (-3) \cdot (-4) - 9 \} : (-3) \\[6pt]
={} & \{ 12 - 9 \} : (-3) \\[6pt]
={} & (+3) : (-3) \\[6pt]
={} & -1
\end{aligned}
$$
Primero se calculan las potencias. La base $-2$ tiene un exponente impar, por lo que $(-2)^3 = -8$. La base $-3$ tiene un exponente par, por lo que $(-3)^2 = +9$, y el signo $-$ antes de $(-3)^2$ da $-9$. Luego, $-8 + 5 = -3$ porque los números tienen signos opuestos y $8 - 5 = 3$. El producto $(-3) \cdot (-4)$ tiene factores con el mismo signo y es igual a $+12$, y luego $12 - 9 = 3$. Finalmente, el cociente $(+3) : (-3)$ implica números con signos opuestos, por lo que la expresión es igual a $-1$.
:::
