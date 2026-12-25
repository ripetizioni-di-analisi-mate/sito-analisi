---
titolo: "Múltiplos, divisores, números primos, MCD y mcm"
sommario: "Qué son los múltiplos y los divisores, cómo comprobar la divisibilidad por 2, 3, 4, 5, 9, 10, 11 y 25 sin efectuar la división, qué son los números primos, cómo descomponer un número en factores primos y cómo calcular el máximo común divisor y el mínimo común múltiplo, también en problemas de baldosas, turnos de trabajo y paquetes."
---

## Múltiplos y divisores

:::definizione{#multipli-e-divisori titolo="Múltiplos y divisores"}
Sean $a$ y $b$ dos números naturales, con $b$ distinto de $0$. El número $a$ es **múltiplo** de $b$ si se obtiene al multiplicar $b$ por un número natural, es decir, si $a = b \cdot k$ para algún número natural $k$. En este caso también decimos que $b$ es un **divisor** de $a$, o que $a$ es **divisible** por $b$.

En otras palabras, $b$ es un divisor de $a$ cuando la división $a : b$ tiene el resto $0$. Por ejemplo, $35 = 7 \cdot 5$, por lo que $35$ es un múltiplo de $7$, y $7$ es un divisor de $35$. Por el contrario, $35$ no es un múltiplo de $4$ porque $35 : 4$ da el cociente $8$ y el resto $3$, dado que $4 \cdot 8 + 3 = 35$.
:::

:::esempio{titolo="Múltiplos de 3"}
Los múltiplos de $3$ se obtienen multiplicando $3$ por $0$, $1$, $2$, $3$, y así sucesivamente:
$$
0, \quad 3, \quad 6, \quad 9, \quad 12, \quad 15, \quad 18, \quad \dots
$$
La lista es infinita porque siempre se puede multiplicar por un número natural mayor. En la recta numérica, los múltiplos de $3$ se encuentran comenzando en $0$ y avanzando $3$ unidades a la vez.

::grafico{assi=0 uguale=1 linee="0,0 21.5,0;21,0.3 21.5,0 21,-0.3;0,-0.15 0,0.15;1,-0.15 1,0.15;2,-0.15 2,0.15;3,-0.15 3,0.15;4,-0.15 4,0.15;5,-0.15 5,0.15;6,-0.15 6,0.15;7,-0.15 7,0.15;8,-0.15 8,0.15;9,-0.15 9,0.15;10,-0.15 10,0.15;11,-0.15 11,0.15;12,-0.15 12,0.15;13,-0.15 13,0.15;14,-0.15 14,0.15;15,-0.15 15,0.15;16,-0.15 16,0.15;17,-0.15 17,0.15;18,-0.15 18,0.15;19,-0.15 19,0.15;20,-0.15 20,0.15" punti="0,0,pieno;3,0,pieno;6,0,pieno;9,0,pieno;12,0,pieno;15,0,pieno;18,0,pieno" etichette="-0.25,-0.9,0;2.75,-0.9,3;5.75,-0.9,6;8.75,-0.9,9;11.5,-0.9,12;14.5,-0.9,15;17.5,-0.9,18" xmin=-1 xmax=22 ymin=-1.6 ymax=1 titolo="Múltiplos de $3$ hasta $18$ en la recta numérica. La distancia entre dos múltiplos consecutivos es de $3$ unidades"}

:::

:::esempio{#divisori-di-un-numero titolo="Divisores de 12"}
En cambio, un número distinto de $0$ tiene un número finito de divisores porque ninguno de ellos es mayor que el propio número. Para hallar los divisores de $12$, se buscan parejas de números cuyo producto sea $12$:
$$
12 = 1 \cdot 12, \qquad 12 = 2 \cdot 6, \qquad 12 = 3 \cdot 4 .
$$
Por tanto, los divisores de $12$ son $1, 2, 3, 4, 6, 12$. Las mismas parejas dan las longitudes de los lados de los rectángulos que se pueden formar con $12$ cuadrados iguales.

::grafico{assi=0 uguale=1 poligoni="0,0 12,0 12,1 0,1;0,2.5 6,2.5 6,4.5 0,4.5;8,2.5 12,2.5 12,5.5 8,5.5" linee="0,0 12,0 12,1 0,1 0,0;0,2.5 6,2.5 6,4.5 0,4.5 0,2.5;8,2.5 12,2.5 12,5.5 8,5.5 8,2.5" segmenti="1,0,1,1;2,0,2,1;3,0,3,1;4,0,4,1;5,0,5,1;6,0,6,1;7,0,7,1;8,0,8,1;9,0,9,1;10,0,10,1;11,0,11,1;1,2.5,1,4.5;2,2.5,2,4.5;3,2.5,3,4.5;4,2.5,4,4.5;5,2.5,5,4.5;0,3.5,6,3.5;9,2.5,9,5.5;10,2.5,10,5.5;11,2.5,11,5.5;8,3.5,12,3.5;8,4.5,12,4.5" etichette="0,1.35,12 · 1;0,4.85,6 · 2;8,5.85,4 · 3" xmin=-0.5 xmax=12.5 ymin=-0.5 ymax=6.6 titolo="Con $12$ cuadrados iguales se pueden formar tres rectángulos de lados $12$ y $1$, $6$ y $2$, y $4$ y $3$. Las longitudes de los lados son los divisores de $12$"}

:::

:::osservazione{#casi-particolari titolo="Los números 0 y 1"}
El número $1$ es un divisor de cada número natural $a$ porque $a = 1 \cdot a$. Cada número $a$ que no sea $0$ es un divisor de sí mismo por la misma razón. El número $0$ es un múltiplo de cada número $b$ porque $0 = b \cdot 0$. Sin embargo, el cero no es un divisor de ningún número porque la división por $0$ no está definida, como se explica en el capítulo sobre números naturales.
:::

:::richiamo{titolo="Propiedad distributiva"}
Para todos los números naturales $a$, $b$ y $c$, se deduce que $a \cdot (b + c) = a \cdot b + a \cdot c$.
:::

:::teorema{#somma-di-multipli titolo="Sumas y diferencias de múltiplos"}
Si dos números son múltiplos de $b$, entonces su suma es también un múltiplo de $b$, y lo mismo vale para su diferencia (el número mayor menos el menor).

Por ejemplo, $12 = 3 \cdot 4$ y $18 = 3 \cdot 6$ son múltiplos de $3$. Por la propiedad distributiva, $12 + 18 = 3 \cdot 4 + 3 \cdot 6 = 3 \cdot (4 + 6) = 3 \cdot 10$, por lo que $30$ es también un múltiplo de $3$. Del mismo modo, $18 - 12 = 3 \cdot (6 - 4) = 3 \cdot 2 = 6$. Esta propiedad explica por qué funcionan las criterios de divisibilidad.
:::

## Criterios de divisibilidad

:::teorema{#criteri-2-5-10 titolo="Divisibilidad por 2, 5 y 10"}
Un número natural es divisible:

- por $2$ si su última cifra es $0$, $2$, $4$, $6$ o $8$;
- por $5$ si su última cifra es $0$ o $5$;
- por $10$ si su última cifra es $0$.

Un **criterio de divisibilidad** es una regla que permite saber si el resto de una división es $0$ sin efectuarla. Los números divisibles por $2$ se llaman **pares** y los demás se llaman **impares**. Por ejemplo, $4\,358$ es par porque termina en $8$, aunque no es divisible por $5$ ni por $10$. El número $1\,275$ es divisible por $5$ porque termina en $5$, y no es divisible por $2$.

La regla se cumple porque el número es la suma de sus decenas y la cifra de las unidades. Por ejemplo, $4\,358 = 435 \cdot 10 + 8$ y $435 \cdot 10$ es un múltiplo de $10$ por lo que también de $2$ y $5$. Por tanto, la divisibilidad depende únicamente de la última cifra.
:::

:::teorema{#criteri-4-25 titolo="Divisibilidad por 4 y 25"}
Un número natural con al menos tres cifras es divisible:

- por $4$ si el número que forman sus dos últimas cifras es divisible por $4$;
- por $25$ si termina en $00$, $25$, $50$ o $75$.

El razonamiento es el mismo que en el criterio anterior, con centenas en lugar de decenas. El número $7\,316$ puede escribirse como $73 \cdot 100 + 16$, y $100 = 4 \cdot 25$ es un múltiplo de $4$ y $25$. Dado que $16 = 4 \cdot 4$, el número $7\,316$ es **divisible** por $4$. Sin embargo, $16$ no es un múltiplo de $25$, por lo que $7\,316$ no es divisible por $25$. El número $3\,450$ es divisible por $25$ porque termina en $50$.
:::

:::attenzione
Para estudiar la divisibilidad por $4$ se toman las *dos* últimas cifras. El número $34$ termina en $4$, pero no es divisible por $4$ porque $34 : 4$ da el cociente $8$ y el resto $2$.
:::

::::teorema{#criteri-3-9 titolo="Divisibilidad por 3 y 9"}
Un número natural es divisible por $3$ si la suma de sus cifras es divisible por $3$, y es divisible por $9$ si la suma de sus cifras es divisible por $9$.

Por ejemplo, las cifras de $5\,742$ suman $5 + 7 + 4 + 2 = 18$. Dado que $18$ es un múltiplo de $9$, el número $5\,742$ es **divisible** por $9$ por lo que también por $3$. Las cifras de $1\,204$ tienen la suma $7$, que no es un múltiplo de $3$, por lo que $1\,204$ no es divisible por $3$.

:::dimostrazione
La idea es escribir el número en términos de sus cifras individuales. Para $5\,742$ tenemos
$$
\begin{aligned}
5\,742 &= 5 \cdot 1000 + 7 \cdot 100 + 4 \cdot 10 + 2 \\[6pt]
&= 5 \cdot (999 + 1) + 7 \cdot (99 + 1) + 4 \cdot (9 + 1) + 2 \\[6pt]
&= (5 \cdot 999 + 7 \cdot 99 + 4 \cdot 9) + (5 + 7 + 4 + 2) .
\end{aligned}
$$
Los números $9$, $99$ y $999$ son múltiplos de $9$, por lo que el primer grupo de sumandos es múltiplo de $9$ y también de $3$. El segundo grupo es la suma de las cifras, es decir, $18$. Por la propiedad de sumas de múltiplos, si $18$ es también un múltiplo de $9$, entonces el número entero es un múltiplo de $9$. Si en cambio la suma de las cifras no es un múltiplo de $9$, entonces tampoco lo es el número. De lo contrario, la suma de las cifras, que es la diferencia entre el número y el primer grupo, sería múltiplo de $9$. El mismo razonamiento funciona con $3$ en lugar de $9$.
:::
::::

:::teorema{#criterio-11 titolo="Divisibilidad por 11"}
Se numeran las cifras de derecha a izquierda, empezando por la cifra de las unidades en la posición $1$. El número es divisible por $11$ si la diferencia entre la suma de las cifras en posiciones impares y la suma de las cifras en posiciones pares (la suma mayor menos la menor) es $0$ o un múltiplo de $11$.

Por ejemplo, en $8\,294$ las cifras que ocupan posiciones impares son $4$ y $2$ y suman $6$. Las que ocupan posiciones pares son $9$ y $8$ y suman $17$. La diferencia es $17 - 6 = 11$, por lo que $8\,294$ es **divisible** por $11$. En efecto, $8\,294 = 11 \cdot 754$. En el número $5\,203$, las dos sumas son $3 + 2 = 5$ y $0 + 5 = 5$, con la diferencia $0$, por lo que $5\,203$ es también divisible por $11$. En efecto, $5\,203 = 11 \cdot 473$. La prueba puede justificarse de la misma manera que el criterio para $9$, usando el hecho de que $10 = 11 - 1$, $100 = 99 + 1$ y $1000 = 1001 - 1$, donde $99$ y $1001 = 11 \cdot 91$ son múltiplos de $11$.
:::

## Primos y compuestos

:::definizione{#numeri-primi titolo="Números primos y compuestos"}
Un número natural mayor que $1$ se llama **primo** si tiene exactamente dos divisores, a saber, $1$ y él mismo. Un número mayor que $1$ que tiene otros divisores se llama **compuesto**.

Por ejemplo, $7$ es primo porque sus únicos divisores son $1$ y $7$. El número $15$ es compuesto porque también es divisible por $3$ y $5$. El número $1$ no es primo ni compuesto porque tiene un solo divisor. Los números primos se utilizan para construir todos los demás números por multiplicación, como vemos en la descomposición en factores primos.
:::

:::teorema{#crivello-di-eratostene titolo="Criba de Eratóstenes"}
La **criba de Eratóstenes** es un método para hallar todos los números primos hasta un número dado. Se escriben los números a partir de $2$ y se repiten dos pasos:

- Se elige el primer número de la lista que aún no se ha tachado. Es primo;
- se tachan todos sus múltiplos posteriores.

Para números de hasta $50$, tacha los múltiplos de $2$ (es decir, $4$, $6$, $8$, ...), luego los múltiplos de $3$ ($9$, $15$, $21$, ..., dado que los pares ya han sido tachados), y luego los múltiplos de $5$ y $7$. Después de $7$ no queda nada que tachar porque el primer múltiplo de $11$ que aún necesitaría ser tachado es $11 \cdot 11 = 121$, que excede $50$. Los números restantes son los primos menores que $50$:
$$
2,\ 3,\ 5,\ 7,\ 11,\ 13,\ 17,\ 19,\ 23,\ 29,\ 31,\ 37,\ 41,\ 43,\ 47 .
$$

::grafico{assi=0 uguale=1 poligoni="1,4 2,4 2,5 1,5;2,4 3,4 3,5 2,5;4,4 5,4 5,5 4,5;6,4 7,4 7,5 6,5;0,3 1,3 1,4 0,4;2,3 3,3 3,4 2,4;6,3 7,3 7,4 6,4;8,3 9,3 9,4 8,4;2,2 3,2 3,3 2,3;8,2 9,2 9,3 8,3;0,1 1,1 1,2 0,2;6,1 7,1 7,2 6,2;0,0 1,0 1,1 0,1;2,0 3,0 3,1 2,1;6,0 7,0 7,1 6,1" linee="0,0 10,0;0,1 10,1;0,2 10,2;0,3 10,3;0,4 10,4;0,5 10,5;0,0 0,5;1,0 1,5;2,0 2,5;3,0 3,5;4,0 4,5;5,0 5,5;6,0 6,5;7,0 7,5;8,0 8,5;9,0 9,5;10,0 10,5" etichette="0.33,4.32,1;1.33,4.32,2;2.33,4.32,3;3.33,4.32,4;4.33,4.32,5;5.33,4.32,6;6.33,4.32,7;7.33,4.32,8;8.33,4.32,9;9.18,4.32,10;0.18,3.32,11;1.18,3.32,12;2.18,3.32,13;3.18,3.32,14;4.18,3.32,15;5.18,3.32,16;6.18,3.32,17;7.18,3.32,18;8.18,3.32,19;9.18,3.32,20;0.18,2.32,21;1.18,2.32,22;2.18,2.32,23;3.18,2.32,24;4.18,2.32,25;5.18,2.32,26;6.18,2.32,27;7.18,2.32,28;8.18,2.32,29;9.18,2.32,30;0.18,1.32,31;1.18,1.32,32;2.18,1.32,33;3.18,1.32,34;4.18,1.32,35;5.18,1.32,36;6.18,1.32,37;7.18,1.32,38;8.18,1.32,39;9.18,1.32,40;0.18,0.32,41;1.18,0.32,42;2.18,0.32,43;3.18,0.32,44;4.18,0.32,45;5.18,0.32,46;6.18,0.32,47;7.18,0.32,48;8.18,0.32,49;9.18,0.32,50" xmin=-0.3 xmax=10.3 ymin=-0.3 ymax=5.3 titolo="Criba de Eratóstenes hasta $50$. Las casillas sombreadas contienen los números primos"}

:::

:::teorema{#riconoscere-un-primo titolo="Cómo reconocer un número primo"}
Para determinar si $n$ es primo, se divide $n$ sucesivamente entre los primos $2$, $3$, $5$, $7$, $11$, … El proceso termina al llegar a un primo cuyo cuadrado supera $n$, sin necesidad de probar ese primo. Si ninguna de las divisiones realizadas tiene el resto $0$, el número $n$ es primo.

La prueba se detiene allí por la siguiente razón. Si $n$ es compuesto, puede escribirse como el producto de dos factores mayores que $1$, a saber $n = a \cdot b$ con $a$ menor o igual que $b$. Entonces $a \cdot a$ no excede $a \cdot b = n$. Un factor primo $p$ de $a$ no excede $a$, por lo que $p \cdot p$ tampoco excede $n$. Por tanto, $p$ está *entre* los números que se han probado. Dado que $p$ divide $a$ y $a$ divide $n$, la división de $n$ por $p$ tiene el resto $0$. Por ejemplo, para $89$ probamos $2$, $3$, $5$ y $7$ dado que $11 \cdot 11 = 121$ excede $89$. Ninguna de estas divisiones tiene el resto $0$, por lo que $89$ es **primo**. Para $91$, al probar con $7$ se obtiene $91 = 7 \cdot 13$, por lo que $91$ es compuesto.
:::

## Descomposición en factores primos

:::teorema{#scomposizione-in-fattori-primi titolo="Descomposición en factores primos"}
Todo número natural mayor que $1$ se puede escribir como producto de números primos. Esta descomposición es única salvo por el orden de los factores. Los factores repetidos se pueden escribir como una potencia, por ejemplo $2 \cdot 2 \cdot 2 = 2^3$.

Factorizar un número en números primos significa escribirlo en esta forma. Por ejemplo, $60 = 2 \cdot 2 \cdot 3 \cdot 5 = 2^2 \cdot 3 \cdot 5$. Tanto si se parte de $60 = 6 \cdot 10$ como si se parte de $60 = 4 \cdot 15$, se obtienen los mismos factores porque $6 \cdot 10 = 2 \cdot 3 \cdot 2 \cdot 5$ y $4 \cdot 15 = 2 \cdot 2 \cdot 3 \cdot 5$. La descomposición en factores primos se utiliza para encontrar el máximo común divisor y el mínimo común múltiplo y para simplificar las fracciones, como se explica en el capítulo sobre fracciones.
:::

:::definizione{#schema-in-colonna titolo="Descomposición en factores primos por divisiones sucesivas en columna"}
Para factorizar un número, podemos usar una **tabla de división de dos columnas**. Se escribe el número a la izquierda de una línea vertical. A la derecha se escribe el menor número primo que lo divide y, debajo del número inicial, el cociente. Se repite el procedimiento con el cociente hasta llegar a $1$. Para $360$:
$$
\begin{array}{r|l}
360 & 2 \\
180 & 2 \\
90 & 2 \\
45 & 3 \\
15 & 3 \\
5 & 5 \\
1 &
\end{array}
$$
Los factores primos son los números en la columna de la derecha, por lo que $360 = 2 \cdot 2 \cdot 2 \cdot 3 \cdot 3 \cdot 5 = 2^3 \cdot 3^2 \cdot 5$. Para elegir el divisor en cada fila se aplican los criterios de divisibilidad. El número $360$ termina en $0$, por lo que es par. El número $45$ es impar y sus cifras suman $9$, por lo que es divisible por $3$.
:::

:::esempio{titolo="Descomposición de 1 386 en factores primos"}
$$
\begin{array}{r|l}
1386 & 2 \\
693 & 3 \\
231 & 3 \\
77 & 7 \\
11 & 11 \\
1 &
\end{array}
$$
El número $1\,386$ es par, por lo que al dividirlo entre $2$ se obtiene $693$. Las cifras de $693$ suman $18$, por lo que $693$ es divisible por $3$ y $693 : 3 = 231$. La suma de cifras de $231$ también es un múltiplo de $3$, a saber, $6$ y $231 : 3 = 77$. Por último, $77 = 7 \cdot 11$, por lo que $1\,386 = 2 \cdot 3^2 \cdot 7 \cdot 11$.
:::

## Máximo común divisor

:::definizione{#massimo-comune-divisore titolo="Máximo común divisor"}
Un **divisor común** de dos o más números es un número que divide a todos ellos. El **máximo común divisor** de dos o más números es el mayor de sus divisores comunes. El máximo común divisor de $a$ y $b$ se denota por $\operatorname{MCD}(a, b)$.

Por ejemplo, los divisores de $12$ son $1, 2, 3, 4, 6, 12$, y los divisores de $18$ son $1, 2, 3, 6, 9, 18$. Los divisores comunes son $1, 2, 3, 6$, por lo que $\operatorname{MCD}(12, 18) = 6$. El máximo común divisor se utiliza para dividir diferentes cantidades en partes iguales que son lo más grandes posible.
:::

::::teorema{#regola-mcd titolo="Cálculo del MCD mediante descomposición en factores primos"}
El máximo común divisor de dos o más números es el producto de los factores primos *comunes* a todas las descomposiciones, cada uno elevado a su *menor* exponente.

Por ejemplo, $60 = 2^2 \cdot 3 \cdot 5$ y $84 = 2^2 \cdot 3 \cdot 7$. Los factores comunes son $2$ y $3$. El factor $2$ tiene el exponente $2$ en ambos, y el $3$ tiene el exponente $1$. Por tanto
$$
\operatorname{MCD}(60, 84) = 2^2 \cdot 3 = 12 .
$$
Para números grandes, este método evita enumerar todos los divisores.

:::dimostrazione
Un divisor de $60$ se obtiene multiplicando *algunos* de los factores primos de $60$. Por ejemplo, $10 = 2 \cdot 5$ y $12 = 2^2 \cdot 3$ son divisores de $60$. Por tanto, un divisor de $60$ contiene solo los factores $2$, $3$ y $5$, con $2$ apareciendo como máximo dos veces. Un divisor común de $60$ y $84$ puede contener solo los factores presentes en ambas factorizaciones, a saber $2$ y $3$. Ningún factor puede aparecer más veces que en el número en cuya descomposición aparece menos veces. El máximo común divisor se obtiene tomando todos estos factores, dando $2^2 \cdot 3 = 12$.
:::
::::

:::esempio{titolo="MCD de tres números"}
Calculamos $\operatorname{MCD}(90, 150, 210)$. Las descomposiciones en factores primos son
$$
90 = 2 \cdot 3^2 \cdot 5, \qquad 150 = 2 \cdot 3 \cdot 5^2, \qquad 210 = 2 \cdot 3 \cdot 5 \cdot 7 .
$$
Los factores comunes a los tres son $2$, $3$ y $5$. El factor $7$ aparece solo en $210$, por lo que no entra en el máximo común divisor. El exponente más pequeño de $3$ es $1$ porque $3$ aparece con el exponente $1$ en $150$ y $210$. Por la misma razón, $5$ también se toma con el exponente $1$. Por tanto $\operatorname{MCD}(90, 150, 210) = 2 \cdot 3 \cdot 5 = 30$.
:::

## Mínimo común múltiplo

:::definizione{#minimo-comune-multiplo titolo="Mínimo común múltiplo"}
Un **múltiplo común** de dos o más números es un número que es múltiplo de todos ellos. El **mínimo común múltiplo** de dos o más números distintos de $0$ es el más pequeño de sus múltiplos comunes distintos de $0$. El mínimo común múltiplo de $a$ y $b$ se denota por $\operatorname{mcm}(a, b)$.

Por ejemplo, los múltiplos de $4$ son $0, 4, 8, 12, 16, 20, 24, \dots$, y los múltiplos de $6$ son $0, 6, 12, 18, 24, \dots$. Los múltiplos comunes distintos de $0$ son $12, 24, 36, \dots$, por lo que $\operatorname{mcm}(4, 6) = 12$. Excluimos $0$ porque es un múltiplo de cada número. Los múltiplos comunes que encontramos son precisamente los múltiplos de $12$, y en general los múltiplos comunes de dos o más números son los múltiplos de su mínimo común múltiplo. El mínimo común múltiplo se usa para eventos que se repiten a intervalos regulares y para sumar fracciones, como se explica en el capítulo sobre fracciones.

::grafico{assi=0 uguale=1 linee="0,2 25.5,2;25,2.3 25.5,2 25,1.7;0,0 25.5,0;25,0.3 25.5,0 25,-0.3" punti="0,2,pieno;4,2,pieno;8,2,pieno;12,2,pieno;16,2,pieno;20,2,pieno;24,2,pieno;0,0,pieno;6,0,pieno;12,0,pieno;18,0,pieno;24,0,pieno" segmenti="0,0,0,2;12,0,12,2;24,0,24,2" etichette="-0.3,2.6,0;3.7,2.6,4;7.7,2.6,8;11.4,2.6,12;15.4,2.6,16;19.4,2.6,20;23.4,2.6,24;-0.3,-0.9,0;5.7,-0.9,6;11.4,-0.9,12;17.4,-0.9,18;23.4,-0.9,24;-8,1.8,múltiplos de 4;-8,-0.2,múltiplos de 6" xmin=-8.5 xmax=26 ymin=-1.8 ymax=3.4 titolo="Múltiplos de $4$ (arriba) y de $6$ (abajo). Los primeros múltiplos comunes distintos de $0$ son $12$ y $24$, y el menor es $\operatorname{mcm}(4, 6) = 12$"}

:::

::::teorema{#regola-mcm titolo="Cálculo del mcm mediante descomposición en factores primos"}
El mínimo común múltiplo de dos o más números es el producto de todos los factores primos de sus descomposiciones, *comunes y no comunes*, cada uno tomado una sola vez con su *mayor* exponente.

Para $60 = 2^2 \cdot 3 \cdot 5$ y $84 = 2^2 \cdot 3 \cdot 7$, los factores que aparecen son $2$, $3$, $5$ y $7$. El exponente más grande de $2$ es $2$, y los otros tienen el exponente $1$. Por tanto
$$
\operatorname{mcm}(60, 84) = 2^2 \cdot 3 \cdot 5 \cdot 7 = 420 .
$$

:::dimostrazione
La descomposición en factores primos de un múltiplo de $60$ debe contener todos los factores de $60$, a saber, $2^2$, $3$ y $5$. Un múltiplo de $84$ debe contener $2^2$, $3$ y $7$. Por tanto, un múltiplo común debe contener $2^2$, $3$, $5$ y $7$, y el más pequeño es el que no contiene otros factores, a saber, $2^2 \cdot 3 \cdot 5 \cdot 7 = 420$. En efecto, $420 = 60 \cdot 7$ y $420 = 84 \cdot 5$.
:::
::::

:::teorema{#prodotto-mcd-mcm titolo="Producto del MCD por el mcm"}
Para dos números naturales $a$ y $b$ distintos de $0$, tenemos
$$
\operatorname{MCD}(a, b) \cdot \operatorname{mcm}(a, b) = a \cdot b .
$$
Para $60$ y $84$, se deduce que $12 \cdot 420 = 5\,040$ y también $60 \cdot 84 = 5\,040$. La regla se mantiene porque cada factor primo aparece en el máximo común divisor con su menor exponente y en el mínimo común múltiplo con su mayor exponente, por lo que en su producto aparece con la suma de los dos exponentes, al igual que en el producto $a \cdot b$. El factor $5$, por ejemplo, aparece en $60$ y no aparece en $84$. Está ausente del máximo común divisor y aparece una vez en el mínimo común múltiplo, al igual que en $60 \cdot 84$. La regla permite comprobar los cálculos u obtener el mínimo común múltiplo a partir del máximo común divisor. Por ejemplo, $\operatorname{MCD}(12, 18) = 6$, por lo que $\operatorname{mcm}(12, 18) = \dfrac{12 \cdot 18}{6} = 36$.
:::

:::attenzione
La regla es válida para *dos* números. Para tres números, el producto del máximo común divisor y el mínimo común múltiplo generalmente difiere del producto de los números. Para $2$, $4$ y $8$, se deduce que $\operatorname{MCD} = 2$ y $\operatorname{mcm} = 8$, por lo que $2 \cdot 8 = 16$, mientras que $2 \cdot 4 \cdot 8 = 64$.
:::

## Números primos entre sí

:::definizione{#numeri-primi-tra-loro titolo="Números primos entre sí"}
Dos números naturales se llaman **primos entre sí** si su máximo común divisor es $1$, es decir, si su único común divisor es $1$.

Por ejemplo, $8 = 2^3$ y $15 = 3 \cdot 5$ son primos entre sí porque sus descomposiciones en factores primos no tienen factores comunes. En cambio, $14 = 2 \cdot 7$ y $21 = 3 \cdot 7$ no son primos entre sí porque $\operatorname{MCD}(14, 21) = 7$. Dos números primos entre sí tienen el máximo común divisor $1$, por lo que la regla para el producto del máximo común divisor y el mínimo común múltiplo da $\operatorname{mcm}(a, b) = a \cdot b$. Por ejemplo, $\operatorname{mcm}(8, 15) = 120$.
:::

:::attenzione
Dos números primos entre sí pueden ser compuestos. Los números $8$ y $15$ son compuestos, sin embargo, son primos entre sí. Dos primos distintos, como $5$ y $13$, son siempre primos entre sí porque los únicos divisores de cada uno son $1$ y el número en sí.
:::

:::osservazione{#consecutivi-primi-tra-loro titolo="Números consecutivos"}
Dos números consecutivos, como $27$ y $28$, siempre son primos entre sí. Un divisor común de $27$ y $28$ también divide su diferencia por la propiedad de las diferencias de múltiplos, y esa diferencia es $28 - 27 = 1$. Dado que el único divisor de $1$ es $1$, el máximo común divisor es $1$. De hecho, $27 = 3^3$ y $28 = 2^2 \cdot 7$ no tienen factores comunes.
:::

## Problemas con el MCD y el mcm

:::osservazione{#problemi-con-il-mcd titolo="Problemas con el MCD"}
El máximo común divisor permite repartir distintas cantidades en partes *iguales* del mayor tamaño posible sin que sobre nada.

Un suelo rectangular mide $480$ cm por $360$ cm y debe cubrirse con las baldosas cuadradas idénticas más grandes posibles sin cortar ninguna de ellas. La longitud del lado de una baldosa debe ser divisor de $480$ para que quepa un número entero de baldosas a lo largo del lado mayor. Por la misma razón, debe ser divisor de $360$ para el lado menor. Por tanto, la mayor longitud posible del lado es $\operatorname{MCD}(480, 360)$. Dado que $480 = 2^5 \cdot 3 \cdot 5$ y $360 = 2^3 \cdot 3^2 \cdot 5$, tenemos
$$
\operatorname{MCD}(480, 360) = 2^3 \cdot 3 \cdot 5 = 120 .
$$
Cada baldosa tiene $120$ cm de lado. Hay $480 : 120 = 4$ baldosas a lo largo del lado más largo y $360 : 120 = 3$ a lo largo del lado más corto, por lo que se necesitan $4 \cdot 3 = 12$ baldosas.

::grafico{assi=0 uguale=1 poligoni="0,0 8,0 8,6 0,6" linee="0,0 8,0 8,6 0,6 0,0" segmenti="2,0,2,6;4,0,4,6;6,0,6,6;0,2,8,2;0,4,8,4" etichette="3.3,-0.8,480 cm;-2.3,2.9,360 cm;0.15,6.35,120 cm" xmin=-2.6 xmax=8.5 ymin=-1.4 ymax=7 titolo="Suelo de $480$ cm por $360$ cm cubierto con $4 \cdot 3 = 12$ baldosas cuadradas de $\operatorname{MCD}(480, 360) = 120$ cm de lado"}

De manera similar, $36$ bolígrafos y $48$ lápices se pueden dividir entre $\operatorname{MCD}(36, 48) = 12$ estuches idénticos, cada uno con $36 : 12 = 3$ bolígrafos y $48 : 12 = 4$ lápices.
:::

:::osservazione{#problemi-con-il-mcm titolo="Problemas con el mcm"}
El mínimo común múltiplo resuelve problemas en los que dos o más eventos se repiten a intervalos regulares y queremos saber cuándo volverán a ocurrir *juntos*, o problemas que piden la menor cantidad que se puede obtener usando diferentes tamaños de paquetes.

Luca trabaja el turno de noche cada $6$ días y Sara cada $10$ días, y ambos están trabajando esta noche. Los turnos de Luca son dentro de $6, 12, 18, 24, 30, \dots$ días, es decir, cada múltiplo de $6$ días. Los turnos de Sara se repiten cada $10$ días y corresponden a sus múltiplos. El primer día que vuelven a trabajar juntos, por tanto, corresponde al múltiplo común más pequeño. Dado que $6 = 2 \cdot 3$ y $10 = 2 \cdot 5$, se deduce que $\operatorname{mcm}(6, 10) = 2 \cdot 3 \cdot 5 = 30$, y su próximo turno compartido es en $30$ días.

::grafico{assi=0 uguale=1 linee="0,2 31.5,2;31,2.3 31.5,2 31,1.7;0,0 31.5,0;31,0.3 31.5,0 31,-0.3" punti="0,2,pieno;6,2,pieno;12,2,pieno;18,2,pieno;24,2,pieno;30,2,pieno;0,0,pieno;10,0,pieno;20,0,pieno;30,0,pieno" segmenti="0,0,0,2;30,0,30,2" etichette="-0.3,2.6,0;5.7,2.6,6;11.4,2.6,12;17.4,2.6,18;23.4,2.6,24;29.4,2.6,30;-0.3,-0.9,0;9.4,-0.9,10;19.4,-0.9,20;29.4,-0.9,30;-6,1.8,Luca;-6,-0.2,Sara" xmin=-6.5 xmax=32 ymin=-1.8 ymax=3.4 titolo="Turnos de noche de Luca (cada $6$ días) y de Sara (cada $10$ días). Sus turnos vuelven a coincidir al cabo de $\operatorname{mcm}(6, 10) = 30$ días"}

El mínimo común múltiplo es mayor o igual que cada uno de los números dados, y el máximo común divisor es menor o igual que cada uno. Esto nos permite comprobar si la respuesta a un problema tiene sentido.
:::
