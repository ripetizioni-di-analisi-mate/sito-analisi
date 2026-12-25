---
titolo: "Potencias y raíces"
sommario: "Las propiedades de las potencias y su justificación, los exponentes nulos y negativos, la notación científica, las raíces cuadradas y cúbicas y sus propiedades, la racionalización, los números irracionales y, por último, los números reales."
---

## Potencias

:::definizione{#potenza titolo="Potencia"}
Una potencia es una forma corta de escribir un producto de factores iguales. Si $a$ es un número y $n$ es un número natural mayor que $1$, la **potencia** $a^n$ es el producto de $n$ factores iguales a $a$.
$$
a^n = \underbrace{a \cdot a \cdot \ldots \cdot a}_{n \text{ factores}} .
$$
El número $a$ se llama **base**, y el $n$ se llama **exponente**. El exponente indica cuántas veces aparece la base como factor. También se define $a^1 = a$. Por ejemplo,
$$
2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32 ,
\qquad
10^3 = 10 \cdot 10 \cdot 10 = 1000 .
$$
Una potencia de exponente $2$ se lee «al cuadrado» y una de exponente $3$ se lee «al cubo». Por ejemplo, la potencia $7^2 = 49$ se lee «siete al cuadrado». Esta definición se introdujo en el capítulo sobre los números naturales. En este apartado se estudian las reglas para operar con potencias sin escribir todos los factores.
:::

:::esempio{titolo="Potencias de base negativa o fraccionaria"}
La base puede ser un número entero o una fracción. Por la regla de los signos introducida en el capítulo sobre enteros, una potencia con una base negativa es positiva si el exponente es par y negativa si el exponente es impar.
$$
(-3)^2 = (-3) \cdot (-3) = 9 ,
\qquad
(-2)^3 = (-2) \cdot (-2) \cdot (-2) = -8 .
$$
Para multiplicar fracciones se multiplican sus numeradores entre sí y sus denominadores entre sí. Por tanto, para elevar una fracción a una potencia se elevan el numerador y el denominador a esa misma potencia.
$$
\left( \frac{2}{3} \right)^2 = \frac{2}{3} \cdot \frac{2}{3} = \frac{2 \cdot 2}{3 \cdot 3} = \frac{4}{9} .
$$
:::

## Propiedades de las potencias

::::teorema{#prodotto-stessa-base titolo="Producto de potencias de la misma base"}
El producto de dos potencias con la misma base es una potencia con esa base y un exponente igual a la *suma* de los exponentes. Para cualquier número $a$ y cualesquiera números naturales no nulos $m$ y $n$ se tiene
$$
a^m \cdot a^n = a^{m+n} .
$$
Por ejemplo, $2^3 \cdot 2^4 = 2^{3+4} = 2^7 = 128$. La regla da el producto sin multiplicar los factores uno por uno. Incluso un factor sin exponente escrito puede ser tratado como una potencia porque $5 = 5^1$, por lo que $5^2 \cdot 5 = 5^{2+1} = 5^3 = 125$.

:::dimostrazione
La idea es contar los factores. La potencia $2^3$ contiene tres factores iguales a $2$ y la potencia $2^4$ contiene cuatro, de modo que:
$$
2^3 \cdot 2^4 = (2 \cdot 2 \cdot 2) \cdot (2 \cdot 2 \cdot 2 \cdot 2) = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 .
$$
Por la propiedad asociativa de la multiplicación, los dos productos se pueden escribir como un solo producto. El producto contiene, por tanto, $3 + 4 = 7$ factores iguales a $2$ y su valor es $2^7$. Con base $a$ y exponentes $m$ y $n$ se razona del mismo modo, ya que el número total de factores iguales a $a$ es $m + n$.
:::
::::

::::teorema{#quoziente-stessa-base titolo="Cociente de potencias de la misma base"}
El cociente de dos potencias con la misma base es una potencia con esa base y un exponente igual a la *diferencia* de los exponentes. Para cualquier número $a \neq 0$ y cualesquiera números naturales no nulos $m$ y $n$ con $m > n$ se tiene
$$
\frac{a^m}{a^n} = a^{m-n} .
$$
Por ejemplo, $\dfrac{3^5}{3^2} = 3^{5-2} = 3^3 = 27$. La condición $a \neq 0$ es necesaria porque el denominador de una fracción debe ser distinto de cero. Los casos $m = n$ y $m < n$ conducen a exponentes cero y negativos, respectivamente.

:::dimostrazione
La idea es escribir los factores y cancelar. Cada factor $3$ en el denominador se cancela con un factor $3$ en el numerador porque $\dfrac{3}{3} = 1$.
$$
\frac{3^5}{3^2} = \frac{3 \cdot 3 \cdot 3 \cdot 3 \cdot 3}{3 \cdot 3} = 3 \cdot 3 \cdot 3 = 3^3 .
$$
El numerador tiene $5 - 2 = 3$ factores restantes, por lo que el cociente es $3^3$. Con la base $a$ y los exponentes $m > n$, se cancelan $n$ factores en el numerador con los $n$ factores en el denominador, dejando $m - n$ factores en el numerador.
:::
::::

::::teorema{#potenza-di-potenza titolo="Potencia de una potencia"}
Elevar una potencia a otra potencia da una potencia con la misma base y un exponente igual al *producto* de los exponentes. Para cualquier número $a$ y cualesquiera números naturales no nulos $m$ y $n$ se tiene
$$
\left( a^m \right)^n = a^{m \cdot n} .
$$
Por ejemplo, $\left( 2^3 \right)^2 = 2^{3 \cdot 2} = 2^6 = 64$. Esta regla también se puede usar para escribir una potencia con una base más pequeña. Dado que $8 = 2^3$, se deduce que $8^4 = \left( 2^3 \right)^4 = 2^{12}$.

:::dimostrazione
Elevar $2^3$ al cuadrado significa multiplicar $2^3$ por sí mismo. Por la regla del producto de potencias de la misma base, se tiene
$$
\left( 2^3 \right)^2 = 2^3 \cdot 2^3 = 2^{3+3} = 2^6 .
$$
El exponente $3$ aparece $2$ veces en la suma, por lo que la suma es $3 \cdot 2 = 6$. En general, $\left( a^m \right)^n$ es el producto de $n$ factores iguales a $a^m$, y la suma de $n$ exponentes iguales a $m$ es $m \cdot n$.
:::
::::

::::teorema{#potenza-prodotto-quoziente titolo="Potencia de un producto y de un cociente"}
Una potencia de un producto es igual al producto de las potencias de sus factores, y una potencia de un cociente es igual al cociente de las potencias. Para dos números cualesquiera $a$ y $b$ y cualquier número natural distinto de cero $n$ se tiene
$$
(a \cdot b)^n = a^n \cdot b^n ,
\qquad
\left( \frac{a}{b} \right)^n = \frac{a^n}{b^n} \quad \text{con } b \neq 0 .
$$
Estas igualdades dicen que dos potencias con el *mismo exponente* pueden multiplicarse o dividirse multiplicando o dividiendo sus bases. Por ejemplo,
$$
2^3 \cdot 5^3 = (2 \cdot 5)^3 = 10^3 = 1000 ,
\qquad
\frac{15^2}{5^2} = \left( \frac{15}{5} \right)^2 = 3^2 = 9 .
$$

:::dimostrazione
Para calcular la potencia de un producto se escriben los factores y se reordenan. Por las propiedades conmutativa y asociativa de la multiplicación se tiene
$$
\begin{aligned}
(2 \cdot 5)^3
&= (2 \cdot 5) \cdot (2 \cdot 5) \cdot (2 \cdot 5) \\[6pt]
&= (2 \cdot 2 \cdot 2) \cdot (5 \cdot 5 \cdot 5) \\[6pt]
&= 2^3 \cdot 5^3 .
\end{aligned}
$$
Para calcular la potencia de un cociente se multiplican las fracciones, es decir, sus numeradores entre sí y sus denominadores entre sí.
$$
\left( \frac{2}{5} \right)^3 = \frac{2}{5} \cdot \frac{2}{5} \cdot \frac{2}{5} = \frac{2 \cdot 2 \cdot 2}{5 \cdot 5 \cdot 5} = \frac{2^3}{5^3} .
$$
Para cualquier exponente $n$, los factores iguales a $a$ y los factores iguales a $b$ ocurren cada uno $n$ veces, y se aplica el mismo razonamiento.
:::
::::

:::attenzione
Las propiedades de las potencias se aplican a los productos y cocientes. Una potencia de una suma generalmente difiere de la suma de las potencias. Por ejemplo, con $a = 1$ y $b = 2$,
$$
(1 + 2)^2 = 3^2 = 9 ,
\qquad
1^2 + 2^2 = 1 + 4 = 5 .
$$
Del mismo modo, al sumar potencias de la misma base no se suman sus exponentes. Por ejemplo, $2^3 + 2^4 = 8 + 16 = 24$, mientras que $2^{3+4} = 2^7 = 128$.
:::

:::esempio{titolo="Una expresión en la que se aplican varias propiedades"}
Calcular $\dfrac{9^2 \cdot 3^5}{27^2}$. Las bases $9$ y $27$ son potencias de $3$ porque $9 = 3^2$ y $27 = 3^3$. Por tanto, según la regla de la potencia de una potencia, se tiene $9^2 = 3^4$ y $27^2 = 3^6$,
$$
\frac{9^2 \cdot 3^5}{27^2} = \frac{3^4 \cdot 3^5}{3^6} = \frac{3^9}{3^6} = 3^3 = 27 .
$$
Primero se aplica en el numerador la regla del producto de potencias de la misma base y luego la del cociente. El cálculo directo $\dfrac{81 \cdot 243}{729}$ da el mismo resultado pero implica multiplicaciones mucho más largas.
:::

## Exponentes nulos y negativos

:::definizione{#esponente-zero titolo="Exponente cero"}
Para cualquier número $a \neq 0$ se define
$$
a^0 = 1 .
$$
Esta elección mantiene la regla del cociente válida incluso cuando los dos exponentes son iguales. Un número distinto de cero dividido por sí mismo es igual a $1$, por lo que $\dfrac{5^3}{5^3} = 1$. La regla del cociente daría $5^{3-3} = 5^0$, por lo que se define $5^0 = 1$. Por ejemplo, $7^0 = 1$, $(-4)^0 = 1$ y $\left( \dfrac{2}{9} \right)^0 = 1$. La expresión $0^0$ no está definida porque no se puede realizar la división $\dfrac{0^3}{0^3}$.
:::

:::definizione{#esponente-negativo titolo="Exponente negativo"}
Para cualquier número $a \neq 0$ y cualquier número natural $n$ se define
$$
a^{-n} = \frac{1}{a^n} .
$$
En otras palabras, una potencia con un exponente negativo es el **inverso** de la potencia con el exponente positivo correspondiente. Esta elección también mantiene válida la regla del cociente. La cancelación de los factores da
$$
\frac{2^3}{2^5} = \frac{2 \cdot 2 \cdot 2}{2 \cdot 2 \cdot 2 \cdot 2 \cdot 2} = \frac{1}{2 \cdot 2} = \frac{1}{2^2} ,
$$
mientras que la regla del cociente daría $2^{3-5} = 2^{-2}$. Por tanto, se define $2^{-2} = \dfrac{1}{2^2} = \dfrac{1}{4}$. El inverso de una fracción se obtiene mediante el intercambio de su numerador y denominador, por lo que
$$
\left( \frac{2}{3} \right)^{-2} = \left( \frac{3}{2} \right)^2 = \frac{9}{4} .
$$
:::

:::esempio{titolo="Potencias de 2 con exponentes enteros"}
Cuando el exponente disminuye en $1$, la potencia de $2$ se divide por $2$.
$$
2^3 = 8 , \quad 2^2 = 4 , \quad 2^1 = 2 , \quad 2^0 = 1 , \quad 2^{-1} = \frac{1}{2} , \quad 2^{-2} = \frac{1}{4} , \quad 2^{-3} = \frac{1}{8} .
$$
La regla de la reducción a la mitad también se aplica a los exponentes cero y negativos, de acuerdo con las dos definiciones. Todas las potencias de la lista son positivas, incluidas las que tienen exponente negativo.

::grafico{punti="-3,0.125,pieno;-2,0.25,pieno;-1,0.5,pieno;0,1,pieno;1,2,pieno;2,4,pieno;3,8,pieno" segmenti="1,0,1,2;2,0,2,4;3,0,3,8" etichette="-3.35,0.75,2⁻³;-2.35,0.9,2⁻²;-1.35,1.15,2⁻¹;0.15,1.35,2⁰;0.75,2.7,2¹;1.75,4.7,2²;2.75,8.6,2³" xmin=-4 xmax=4 ymin=-1 ymax=9 nomi="n,y" titolo="Potencias $2^n$ con $n$ desde $-3$ hasta $3$. Cuando el exponente disminuye en $1$, el valor se reduce a la mitad, y las potencias $2^{-1} = \dfrac{1}{2}$, $2^{-2} = \dfrac{1}{4}$ y $2^{-3} = \dfrac{1}{8}$ son positivas"}

:::

:::osservazione{#proprieta-esponenti-interi titolo="Propiedades de las potencias de exponente entero"}
Con las definiciones de exponentes cero y negativos, todas las propiedades de las potencias también se mantienen para cualquier exponente entero cuando la base es distinta de cero. Por ejemplo,
$$
5^{-2} \cdot 5^3 = 5^{-2+3} = 5^1 = 5 ,
\qquad
\frac{3^2}{3^{-1}} = 3^{2-(-1)} = 3^3 = 27 .
$$
El primer resultado está de acuerdo con la definición porque $5^{-2} \cdot 5^3 = \dfrac{1}{25} \cdot 125 = \dfrac{125}{25} = 5$.
:::

:::attenzione
Un exponente negativo no hace que el resultado sea negativo. Por ejemplo, $2^{-3} = \dfrac{1}{8}$ es positivo, mientras que $-2^3 = -8$. El signo menos en el exponente indica un inverso. El signo de la potencia depende únicamente del signo de la base y de si el exponente es par o impar.
:::

## Notación científica y orden de magnitud

:::osservazione{#potenze-di-dieci titolo="Potencias de 10"}
La potencia $10^n$, donde $n$ es un número natural, se escribe como la cifra $1$ seguido de $n$ ceros porque cada factor de $10$ añade un cero. Por ejemplo, $10^3 = 1000$ y $10^6 = 1\,000\,000$. Como $10^{-n} = \dfrac{1}{10^n}$, una potencia de exponente negativo se escribe como un decimal con la cifra $1$ en la posición $n$ después de la coma. Por ejemplo, $10^{-1} = 0{,}1$, $10^{-2} = 0{,}01$ y $10^{-4} = 0{,}0001$.

Al multiplicar un número por $10^n$ se desplaza la coma decimal $n$ posiciones a la derecha y al multiplicarlo por $10^{-n}$ se desplaza $n$ posiciones a la izquierda. Por ejemplo,
$$
3{,}7 \cdot 10^2 = 370 ,
\qquad
3{,}7 \cdot 10^{-2} = 0{,}037 .
$$
:::

:::definizione{#notazione-scientifica titolo="Notación científica"}
Un número positivo se escribe en **notación científica** cuando tiene la forma
$$
a \cdot 10^n ,
\qquad
\text{con } 1 \leq a < 10 \text{ y } n \text{ un número entero} .
$$
Es decir, el número se expresa como producto de un número con una sola cifra distinta de cero antes de la coma por una potencia de $10$. Esta notación hace posible escribir números muy grandes o muy pequeños de forma compacta y compararlos mirando a sus exponentes. Por ejemplo,
$$
3\,400\,000 = 3{,}4 \cdot 10^6 ,
\qquad
0{,}00052 = 5{,}2 \cdot 10^{-4} .
$$
En el primer número se desplaza la coma decimal $6$ posiciones a la izquierda para obtener $3{,}4$, por lo que el exponente es $6$. En el segundo se desplaza la coma decimal $4$ posiciones a la derecha para obtener $5{,}2$, por lo que el exponente es $-4$. La distancia media entre la Tierra y el Sol, unos $150\,000\,000$ km, se escribe como $1{,}5 \cdot 10^8$ km en notación científica.
:::

:::esempio{titolo="Productos y cocientes en notación científica"}
Para calcular un producto se multiplican los números que preceden a las potencias de $10$. Después se multiplican las potencias de $10$ mediante la regla del producto de potencias de la misma base.
$$
\begin{aligned}
\left( 2{,}5 \cdot 10^4 \right) \cdot \left( 6 \cdot 10^3 \right)
&= (2{,}5 \cdot 6) \cdot 10^{4+3} \\[6pt]
&= 15 \cdot 10^7 \\[6pt]
&= 1{,}5 \cdot 10^8 .
\end{aligned}
$$
El número $15$ está fuera del rango de $1$ a $10$. Dado que $15 = 1{,}5 \cdot 10$, se deduce que $15 \cdot 10^7 = 1{,}5 \cdot 10^{8}$, que está en notación científica. Para dividir se aplica la regla del cociente.
$$
\frac{8 \cdot 10^3}{2 \cdot 10^{-2}} = \frac{8}{2} \cdot 10^{3-(-2)} = 4 \cdot 10^5 .
$$
:::

:::definizione{#ordine-di-grandezza titolo="Orden de magnitud"}
El **orden de magnitud** de un número positivo es la potencia de $10$ que se aproxima a él. Una vez escrito el número en notación científica como $a \cdot 10^n$, se aplica la siguiente convención.

- Si es $a < 5$, el orden de magnitud es $10^n$.
- Si es $a \geq 5$, el orden de magnitud es $10^{n+1}$.

Por ejemplo, $320\,000 = 3{,}2 \cdot 10^5$ tiene un orden de magnitud $10^5$, mientras que $780\,000 = 7{,}8 \cdot 10^5$ tiene un orden de magnitud $10^6$. Algunos textos usan $3{,}16$ como umbral en lugar de $5$. El orden de magnitud se puede usar para estimar un resultado antes de calcularlo y reconocer un error por un factor de $10$ en un cálculo.

::grafico{assi=0 uguale=1 linee="0,0 10.6,0;1,-0.18 1,0.18;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.18 5,0.18;6,-0.12 6,0.12;7,-0.12 7,0.12;8,-0.12 8,0.12;9,-0.12 9,0.12;10,-0.18 10,0.18" segmenti="5,-0.5,5,0.9" punti="3.2,0,pieno;7.8,0,pieno" etichette="0.75,-0.75,10⁵;4.4,-0.75,5 · 10⁵;9.75,-0.75,10⁶;2.45,0.45,320 000;7.05,0.45,780 000" xmin=-0.5 xmax=11 ymin=-1.3 ymax=1.3 titolo="El número $320\,000 = 3{,}2 \cdot 10^5$ está por debajo del umbral $5 \cdot 10^5$ y su orden de magnitud es $10^5$. El número $780\,000 = 7{,}8 \cdot 10^5$ está por encima del umbral y su orden de magnitud es $10^6$"}

:::

## Raíces cuadradas y cuadrados perfectos

:::definizione{#radice-quadrata titolo="Raíz cuadrada"}
Extraer la raíz cuadrada es la operación inversa de elevar al cuadrado. Permite recuperar un número no negativo a partir de su cuadrado. Para un número $a \geq 0$, la **raíz cuadrada** $\sqrt{a}$ es el número no negativo cuyo cuadrado es $a$.
$$
\sqrt{a} = b
\quad \text{significa} \quad
b \geq 0 \ \text{ y } \ b^2 = a .
$$
El número $a$ se llama **radicando** y el símbolo $\sqrt{\ }$ se llama signo radical. Por ejemplo, $\sqrt{49} = 7$ porque $7 \geq 0$ y $7^2 = 49$. También, $\sqrt{0} = 0$, $\sqrt{1} = 1$ y $\sqrt{\dfrac{9}{4}} = \dfrac{3}{2}$ porque $\left( \dfrac{3}{2} \right)^2 = \dfrac{9}{4}$. En geometría, $\sqrt{a}$ es la longitud del lado de un cuadrado con área $a$.

::grafico{assi=0 uguale=1 poligoni="0,0 7,0 7,7 0,7" linee="0,0 7,0 7,7 0,7 0,0" segmenti="1,0,1,7;2,0,2,7;3,0,3,7;4,0,4,7;5,0,5,7;6,0,6,7;0,1,7,1;0,2,7,2;0,3,7,3;0,4,7,4;0,5,7,5;0,6,7,6" etichette="3.35,-0.8,7;7.35,3.35,7" xmin=-1 xmax=8.5 ymin=-1.4 ymax=7.6 titolo="Un cuadrado formado por $49$ cuadrados pequeños de lado $1$ tiene área $49$ y lado $7$, por lo que $\sqrt{49} = 7$"}

:::

:::attenzione
El radicando de una raíz cuadrada real debe ser no negativo. La expresión $\sqrt{-4}$ no está definida porque el cuadrado de cualquier número real no es negativo. Por ejemplo, $2^2 = 4$ y también $(-2)^2 = 4$. Por la misma razón, dos números tienen un cuadrado igual a $49$, es decir, $7$ y $-7$, mientras que el símbolo $\sqrt{49}$ denota solo el número positivo $7$. En particular, $\sqrt{(-5)^2} = \sqrt{25} = 5$.

::grafico{f="x^2" xmin=-4 xmax=4 ymin=-1 ymax=9 punti="-2,4,pieno;2,4,pieno" segmenti="-2,4,2,4" nomi="x,y" titolo="En la gráfica de $y = x^2$ hay dos puntos con $y = 4$, uno con $x = -2$ y otro con $x = 2$. En ningún punto el valor de $y$ es negativo, por lo que $\sqrt{-4}$ no está definida"}
:::

:::richiamo{titolo="Descomposición en factores primos"}
Todo número natural mayor que $1$ se puede escribir como producto de números primos y esta descomposición es única salvo por el orden de los factores. Por ejemplo, $360 = 2^3 \cdot 3^2 \cdot 5$.
:::

:::definizione{#quadrati-perfetti titolo="Cuadrados perfectos"}
Un número natural es un **cuadrado perfecto** si es el cuadrado de un número natural. En ese caso, su raíz cuadrada es un número natural. Los cuadrados de los números de $1$ a $15$ son
$$
1 ,\ 4 ,\ 9 ,\ 16 ,\ 25 ,\ 36 ,\ 49 ,\ 64 ,\ 81 ,\ 100 ,\ 121 ,\ 144 ,\ 169 ,\ 196 ,\ 225 .
$$
Un número es un cuadrado perfecto si y *solo si* cada exponente en su descomposición en factores primos es par. De hecho, según las reglas para una potencia de un producto y una potencia de una potencia, los exponentes en la factorización de $m^2$ son el doble que en la factorización de $m$. Por ejemplo, $\left( 2 \cdot 3^2 \right)^2 = 2^2 \cdot 3^4$. Recíprocamente, si cada exponente es par, al dividir cada uno entre dos se obtiene un número natural cuyo cuadrado es el número inicial, es decir, su raíz cuadrada.
$$
324 = 2^2 \cdot 3^4 ,
\qquad
\sqrt{324} = 2 \cdot 3^2 = 18 .
$$
El número $12 = 2^2 \cdot 3$ no es un cuadrado perfecto porque el factor $3$ tiene el exponente $1$, que es impar.
:::

:::esempio{#stima-radice titolo="Estimación de una raíz cuadrada"}
Si el radicando no es un cuadrado perfecto, se puede situar la raíz entre dos números cercanos comparando sus cuadrados. De dos números positivos, el que tiene el cuadrado más grande es más grande. Dado que $4^2 = 16$ y $5^2 = 25$, se deduce que $4^2 < 20 < 5^2$, por lo que $4 < \sqrt{20} < 5$. Para hallar la primera cifra decimal se prueba el valor intermedio $4{,}5$. Dado que $4{,}5^2 = 20{,}25$ es mayor que $20$, se deduce que $\sqrt{20} < 4{,}5$. Otros ensayos de la misma clase dan $\sqrt{20} \approx 4{,}47$.

::grafico{assi=0 uguale=1 linee="3.75,0 5.25,0;4,-0.05 4,0.05;4.5,-0.05 4.5,0.05;5,-0.05 5,0.05" punti="4.472,0,pieno" etichette="3.97,-0.17,4;4.43,-0.17,4,5;4.97,-0.17,5;3.88,0.12,16;4.36,0.12,20,25;4.88,0.12,25;4.36,0.24,√20 ≈ 4,47" xmin=3.7 xmax=5.3 ymin=-0.28 ymax=0.32 titolo="Debajo de la recta aparecen los números $4$, $4{,}5$ y $5$, y encima, sus cuadrados $16$, $20{,}25$ y $25$. El número $\sqrt{20} \approx 4{,}47$ está entre $4$ y $4{,}5$ porque $16 < 20 < 20{,}25$"}

:::

## Raíz cúbica

:::definizione{#radice-cubica titolo="Raíz cúbica"}
Extraer la raíz cúbica es la operación inversa de elevar al cubo. La **raíz cúbica** de un número $a$ es el número cuyo cubo es $a$ y se denota con $\sqrt[3]{a}$.
$$
\sqrt[3]{a} = b
\quad \text{significa} \quad
b^3 = a .
$$
El número $3$ escrito en el signo radical se llama **índice**. Para una raíz cuadrada, el índice es $2$ y se omite. Por ejemplo, $\sqrt[3]{8} = 2$ porque $2^3 = 8$, y $\sqrt[3]{125} = 5$ porque $5^3 = 125$. En geometría, $\sqrt[3]{a}$ es la longitud de arista de un cubo con volumen $a$.

::grafico{assi=0 uguale=1 poligoni="0,0 2,0 2,2 0,2" linee="0,0 2,0 2,2 0,2 0,0;0,2 0.9,2.6 2.9,2.6 2,2;2,0 2.9,0.6 2.9,2.6;1,0 1,2;0,1 2,1;0.45,2.3 2.45,2.3;1,2 1.9,2.6;2.45,0.3 2.45,2.3;2,1 2.9,1.6" segmenti="0,0,0.9,0.6;0.9,0.6,2.9,0.6;0.9,0.6,0.9,2.6" etichette="0.9,-0.4,2;-0.4,0.9,2;2.6,0.15,2" xmin=-0.8 xmax=3.6 ymin=-0.7 ymax=3 titolo="Un cubo formado por $8$ cubos pequeños de arista $1$ tiene volumen $8$ y arista $2$, por lo que $\sqrt[3]{8} = 2$"}

:::

:::osservazione{#cubi-perfetti titolo="Raíces cúbicas de números negativos y cubos perfectos"}
Cada número, incluso uno negativo, tiene una raíz cúbica, porque el cubo de un número negativo es negativo. Por ejemplo, $\sqrt[3]{-27} = -3$ dado que $(-3)^3 = (-3) \cdot (-3) \cdot (-3) = -27$. Cada número es el cubo de exactamente un número, por lo que la definición de la raíz cúbica no requiere la condición $b \geq 0$ en la definición de raíz cuadrada. Los cubos de los números del $1$ al $10$ son
$$
1 ,\ 8 ,\ 27 ,\ 64 ,\ 125 ,\ 216 ,\ 343 ,\ 512 ,\ 729 ,\ 1000 .
$$
Un número natural es un **cubo perfecto** si es el cubo de un número natural, es decir, si cada exponente de su descomposición en factores primos es múltiplo de $3$. La raíz cúbica se encuentra dividiendo los exponentes por $3$. Por ejemplo, $216 = 2^3 \cdot 3^3$, por lo que $\sqrt[3]{216} = 2 \cdot 3 = 6$.

::grafico{f="x^3" xmin=-3 xmax=3 ymin=-28 ymax=28 punti="-3,-27,pieno;3,27,pieno" segmenti="-3,0,-3,-27;3,0,3,27" nomi="x,y" titolo="En la gráfica de $y = x^3$, a cada valor de $y$, incluso si es negativo, le corresponde un único punto. Se tiene $27 = 3^3$ y $-27 = (-3)^3$, por lo que $\sqrt[3]{27} = 3$ y $\sqrt[3]{-27} = -3$"}
:::

## Propiedades de las raíces

::::teorema{#prodotto-quoziente-radici titolo="Raíz de un producto y de un cociente"}
En el caso de $a \geq 0$ y $b \geq 0$ se tiene
$$
\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b} ,
\qquad
\sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}} \quad \text{con } b \neq 0 .
$$
En palabras, la raíz de un producto es el producto de las raíces, y la raíz de un cociente es el cociente de las raíces. Por ejemplo, $\sqrt{4 \cdot 9} = \sqrt{36} = 6$ y también $\sqrt{4} \cdot \sqrt{9} = 2 \cdot 3 = 6$. Leídas de derecha a izquierda, estas igualdades permiten multiplicar dos raíces. Por ejemplo, $\sqrt{2} \cdot \sqrt{8} = \sqrt{16} = 4$. Las mismas reglas se aplican a las raíces cúbicas independientemente de los signos de $a$ y $b$. Por ejemplo, $\sqrt[3]{8 \cdot 27} = \sqrt[3]{8} \cdot \sqrt[3]{27} = 2 \cdot 3 = 6$.

:::dimostrazione
La idea es mostrar que $\sqrt{a} \cdot \sqrt{b}$ satisface las dos propiedades que definen $\sqrt{a \cdot b}$. El número $\sqrt{a} \cdot \sqrt{b}$ no es negativo porque es el producto de dos números no negativos. Por la regla de la potencia de un producto, su cuadrado es
$$
\left( \sqrt{a} \cdot \sqrt{b} \right)^2 = \left( \sqrt{a} \right)^2 \cdot \left( \sqrt{b} \right)^2 = a \cdot b .
$$
Por tanto, $\sqrt{a} \cdot \sqrt{b}$ es el número no negativo cuyo cuadrado es igual a $a \cdot b$, por lo que es $\sqrt{a \cdot b}$. Con $a = 4$ y $b = 9$ el cálculo da $(2 \cdot 3)^2 = 2^2 \cdot 3^2 = 4 \cdot 9 = 36$. El razonamiento para el cociente es el mismo, usando la potencia de un cociente en lugar de la potencia de un producto.
:::
::::

:::attenzione
La raíz de una suma generalmente difiere de la suma de las raíces. Por ejemplo,
$$
\sqrt{36 + 64} = \sqrt{100} = 10 ,
\qquad
\sqrt{36} + \sqrt{64} = 6 + 8 = 14 .
$$
Del mismo modo, $\sqrt{2} + \sqrt{3}$ difiere de $\sqrt{5}$ porque $\sqrt{2} + \sqrt{3} \approx 3{,}15$ y $\sqrt{5} \approx 2{,}24$.
:::

:::teorema{#portare-fuori titolo="Extracción de un factor de un radical"}
En el caso de $a \geq 0$ y $b \geq 0$ se tiene
$$
\sqrt{a^2 \cdot b} = a \sqrt{b} .
$$
La regla se sigue de la raíz de un producto porque $\sqrt{a^2 \cdot b} = \sqrt{a^2} \cdot \sqrt{b}$ y $\sqrt{a^2} = a$ para $a \geq 0$. La notación $a\sqrt{b}$ indica el producto $a \cdot \sqrt{b}$. Esta regla se puede usar para simplificar una raíz. Se escribe el radicando como producto del mayor cuadrado perfecto que lo divide por otro número y se extrae del radical la raíz cuadrada de ese cuadrado perfecto. Por ejemplo,
$$
\sqrt{180} = \sqrt{36 \cdot 5} = \sqrt{36} \cdot \sqrt{5} = 6 \sqrt{5} .
$$
La descomposición en factores primos permite identificar el cuadrado perfecto. De hecho, $180 = 2^2 \cdot 3^2 \cdot 5$ muestra que el factor cuadrado perfecto es $2^2 \cdot 3^2 = 36$.
:::

:::definizione{#radicali-simili titolo="Radicales semejantes"}
Una expresión como $\sqrt{7}$ o $3\sqrt{2}$ se llama **radical**. Dos radicales son **semejantes** si tienen el mismo radicando, como ocurre con $2\sqrt{3}$ y $5\sqrt{3}$. Por la propiedad distributiva, los radicales semejantes se suman sumando sus coeficientes.
$$
2\sqrt{3} + 5\sqrt{3} = (2 + 5) \sqrt{3} = 7\sqrt{3} .
$$
Dos radicales con distintos radicandos pueden convertirse en radicales semejantes tras extraer factores. Por ejemplo, $\sqrt{12} = \sqrt{4 \cdot 3} = 2\sqrt{3}$ y $\sqrt{27} = \sqrt{9 \cdot 3} = 3\sqrt{3}$,
$$
\sqrt{12} + \sqrt{27} = 2\sqrt{3} + 3\sqrt{3} = 5\sqrt{3} .
$$
Si los radicandos siguen siendo diferentes, como en $\sqrt{2} + \sqrt{3}$, la suma no se puede simplificar.
:::

## Racionalización

:::richiamo{titolo="Invariancia del valor de una fracción"}
Multiplicar el numerador y el denominador de una fracción por el mismo número distinto de cero da una fracción equivalente, es decir, $\dfrac{a}{b} = \dfrac{a \cdot c}{b \cdot c}$ para $b \neq 0$ y $c \neq 0$.
:::

:::definizione{#razionalizzazione titolo="Racionalización"}
**Racionalizar** una fracción es escribirla como una fracción equivalente cuyo denominador no contiene raíces. Cuando el denominador es $\sqrt{a}$, con $a > 0$, se multiplican el numerador y el denominador por $\sqrt{a}$ porque $\sqrt{a} \cdot \sqrt{a} = a$.
$$
\frac{1}{\sqrt{2}} = \frac{1 \cdot \sqrt{2}}{\sqrt{2} \cdot \sqrt{2}} = \frac{\sqrt{2}}{2} .
$$
Por la invariancia de una fracción, la fracción resultante es igual a la original. La forma racionalizada hace que los cálculos a mano sean más simples. Con $\sqrt{2} \approx 1{,}414$, el valor de $\dfrac{\sqrt{2}}{2}$ se obtiene dividiendo por $2$ y es aproximadamente $0{,}707$, mientras que encontrar el valor de $\dfrac{1}{\sqrt{2}}$ requiere dividir $1$ por $1{,}414$. Al racionalizar también pueden aparecer radicales semejantes en una suma de fracciones.
:::

:::esempio{titolo="Dos racionalizaciones"}
Para la fracción $\dfrac{10}{\sqrt{5}}$ se multiplican el numerador y el denominador por $\sqrt{5}$. El denominador se convierte en $\sqrt{5} \cdot \sqrt{5} = 5$, que se cancela con $10$.
$$
\frac{10}{\sqrt{5}} = \frac{10\sqrt{5}}{5} = 2\sqrt{5} .
$$
En la fracción $\dfrac{3}{2\sqrt{6}}$, el radical del denominador es $\sqrt{6}$, por lo que basta con multiplicar por $\sqrt{6}$. El denominador se convierte en $2 \cdot \sqrt{6} \cdot \sqrt{6} = 2 \cdot 6 = 12$, y la fracción se puede reducir dividiendo por $3$.
$$
\frac{3}{2\sqrt{6}} = \frac{3\sqrt{6}}{2 \cdot 6} = \frac{3\sqrt{6}}{12} = \frac{\sqrt{6}}{4} .
$$
:::

## Números irracionales y números reales

:::esempio{titolo="Un cuadrado de área 2"}
Un cuadrado de lado $2$ se puede dividir en cuatro cuadrados pequeños de lado $1$. Los segmentos que unen los puntos medios de los lados del cuadrado grande forman un cuadrado más pequeño que contiene la mitad de cada cuadrado pequeño. Por tanto, su área es $4 \cdot \dfrac{1}{2} = 2$. Por tanto, su lado mide el número positivo cuyo cuadrado es $2$, es decir, $\sqrt{2}$. También es la diagonal de un cuadrado pequeño de longitud del lado $1$. El valor de $\sqrt{2}$ se puede estimar comparando cuadrados, como para $\sqrt{20}$.
$$
1{,}4^2 = 1{,}96 , \qquad 1{,}5^2 = 2{,}25 , \qquad 1{,}41^2 = 1{,}9881 , \qquad 1{,}42^2 = 2{,}0164 .
$$
Dado que $1{,}41^2 < 2 < 1{,}42^2$, se deduce que $1{,}41 < \sqrt{2} < 1{,}42$.

::grafico{assi=0 uguale=1 poligoni="1,0 2,1 1,2 0,1" linee="0,0 2,0 2,2 0,2 0,0" segmenti="1,0,1,2;0,1,2,1" etichette="0.45,-0.22,1;1.45,-0.22,1;1.55,0.35,√2" xmin=-0.4 xmax=2.4 ymin=-0.45 ymax=2.3 titolo="El cuadrado sombreado contiene la mitad de cada uno de los cuatro cuadrados pequeños de lado $1$, por lo que tiene área $2$ y lado $\sqrt{2}$"}

:::

::::teorema{#radice-di-due-irrazionale titolo="Irracionalidad de la raíz cuadrada de 2"}
El número $\sqrt{2}$ no puede escribirse como una fracción $\dfrac{m}{n}$ con $m$ y $n$ números naturales. Todo decimal exacto o periódico se puede escribir como fracción, como se explica en el capítulo sobre decimales. Por tanto, $\sqrt{2} = 1{,}41421\ldots$ tiene infinitas cifras decimales sin que se repita un bloque de forma periódica.

:::dimostrazione
La idea es contar cuántas veces aparece el factor $2$ en una descomposición en factores primos. Supóngase que $\sqrt{2} = \dfrac{m}{n}$, donde $m$ y $n$ son números naturales distintos de cero. Al elevar al cuadrado se obtiene $2 = \dfrac{m^2}{n^2}$, es decir,
$$
m^2 = 2 \cdot n^2 .
$$
En la factorización de un cuadrado, cada factor primo ocurre un número par de veces porque los exponentes se duplican. Un factor que está ausente ocurre cero veces, y cero es par. Por tanto, el factor $2$ se produce un número par de veces en $m^2$ y en $n^2$, y un número *impar* de veces en $2 \cdot n^2$. Por ejemplo, $6^2 = 36 = 2^2 \cdot 3^2$, mientras que $2 \cdot 6^2 = 72 = 2^3 \cdot 3^2$. Dado que la descomposición en factores primos es única, el mismo número no puede contener el factor $2$ tanto un número par como impar de veces. Por tanto, la igualdad $m^2 = 2 \cdot n^2$ es imposible, y $\sqrt{2}$ no puede escribirse como una fracción. Hay fracciones próximas a $\sqrt{2}$, como $\dfrac{7}{5} = 1{,}4$, para las cuales $7^2 = 49$ se aproxima a $2 \cdot 5^2 = 50$, pero la igualdad nunca se cumple.
:::
::::

:::definizione{#numeri-irrazionali titolo="Números irracionales"}
Un número cuya expresión decimal es infinita y no periódica se llama **irracional**. En palabras, un número irracional no puede escribirse como una fracción. Los números $\sqrt{2} = 1{,}41421\ldots$, $\sqrt{3} = 1{,}73205\ldots$ y $\pi = 3{,}14159\ldots$ son irracionales. El último es la razón entre la longitud de una circunferencia y su diámetro. El razonamiento utilizado para $\sqrt{2}$ muestra que la raíz cuadrada de un número natural es irracional cuando el número no es un cuadrado perfecto. Por ejemplo, $\sqrt{50} = 5\sqrt{2}$ es irracional, mientras que $\sqrt{49} = 7$ es racional. En los cálculos, un número irracional puede dejarse en forma radical, como en $5\sqrt{2}$, o aproximarse con un decimal, como en $\sqrt{2} \approx 1{,}41$.
:::

:::definizione{#numeri-reali titolo="Números reales"}
Los números racionales y los irracionales forman el conjunto de los **números reales**, que se representa mediante $\mathbb{R}$. Cada punto de la recta numérica corresponde a un número real, y cada número real corresponde a un punto de la recta. El punto correspondiente a $\sqrt{2}$ se puede localizar mediante un cuadrado de lado $1$ situado sobre la recta y un compás, como muestra la figura.

Los conjuntos de números están anidados. Cada número natural, es decir, cada miembro de $\mathbb{N}$, es un entero por lo que un miembro de $\mathbb{Z}$. Cada número entero es un número racional, un miembro de $\mathbb{Q}$, y cada número racional es un número real. Entre los números reales, cada número positivo tiene una raíz cuadrada, mientras que ningún número racional tiene un cuadrado igual a $2$.

::grafico{assi=0 uguale=1 poligoni="0,0 1,0 1,1 0,1" linee="-0.6,0 2.6,0;0,-0.08 0,0.08;1,-0.08 1,0.08;2,-0.08 2,0.08;0,0 1,1" curve="sqrt(2)*cos(t),sqrt(2)*sin(t),0,0.7854" punti="1.4142,0,pieno" etichette="-0.05,-0.28,0;0.95,-0.28,1;1.95,-0.28,2;1.33,-0.28,√2;0.25,0.62,√2" legenda=0 xmin=-0.7 xmax=2.7 ymin=-0.5 ymax=1.3 titolo="El arco de centro $0$ y radio igual a la diagonal del cuadrado de lado $1$ corta la recta numérica en $\sqrt{2}$, entre $1{,}41$ y $1{,}42$"}

:::
