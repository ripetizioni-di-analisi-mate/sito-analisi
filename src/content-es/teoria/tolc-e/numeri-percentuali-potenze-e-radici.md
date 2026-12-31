---
titolo: "Números, porcentajes, potencias y raíces"
sommario: "Números enteros, racionales y reales, fracciones, proporciones y porcentajes, valor absoluto, potencias, raíces y sus propiedades."
---

## Números enteros, racionales y reales

:::definizione{#insiemi-numerici titolo="Conjuntos numéricos"}
Los **números naturales** se usan para contar. Son $0, 1, 2, 3, \dots$ y su conjunto se representa por $\mathbb{N}$. Si añadimos sus opuestos $-1, -2, -3, \dots$, obtenemos los **números enteros**, cuyo conjunto se representa por $\mathbb{Z}$. Un saldo de $-150$ euros en una cuenta es un número entero que no es natural.

Un **número racional** se puede escribir como una fracción $\dfrac{a}{b}$, donde $a$ y $b$ son enteros y $b$ es distinto de cero (en símbolos, $b \neq 0$). El conjunto de los racionales se representa por $\mathbb{Q}$. Todo entero es racional porque $5 = \dfrac{5}{1}$.

Los **números reales**, cuyo conjunto se representa por $\mathbb{R}$, son los que admiten una expresión decimal finita o infinita. Un número real que no es racional se llama **irracional**. Son irracionales $\sqrt{2} = 1{,}41421\dots$, el número positivo cuyo cuadrado es $2$, y $\pi = 3{,}14159\dots$, la razón entre la longitud de una circunferencia y su diámetro.

Cada conjunto contiene al anterior. El símbolo $\subset$ se lee «está contenido en». Por tanto, escribimos
$$
\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}.
$$
Esta clasificación permite determinar a qué conjunto pertenece un resultado. Por ejemplo, $\dfrac{12}{4} = 3$ es un número natural aunque esté escrito como fracción, mientras que $\dfrac{12}{5} = 2{,}4$ es racional pero no es entero.
:::

:::definizione{#numeri-decimali titolo="Expresión decimal de un número"}
Al dividir el numerador entre el denominador obtenemos la expresión decimal de una fracción. Hay dos casos posibles.

- La división termina y obtenemos un **decimal exacto**, como $\dfrac{3}{8} = 0{,}375$.
- La división continúa y un grupo de cifras, llamado **período**, se repite indefinidamente. Obtenemos un **decimal periódico**, como $\dfrac{1}{3} = 0{,}333\dots$, que se escribe $0{,}\overline{3}$ con una barra sobre el período.

Los números racionales son precisamente los que tienen una expresión decimal finita o periódica. Las infinitas cifras decimales de un número irracional no se repiten con un período fijo, por lo que $\sqrt{2} \approx 1{,}41$ es una aproximación. El símbolo $\approx$ se lee «aproximadamente igual a».
:::

:::teorema{#frazione-generatrice titolo="Conversión de un número decimal en fracción"}
Para escribir un decimal exacto como fracción, ponemos en el denominador una potencia de $10$ con tantos ceros como cifras haya después de la coma. A continuación simplificamos la fracción.
$$
0{,}125 = \frac{125}{1000} = \frac{1}{8}.
$$
Para un decimal periódico como $x = 0{,}\overline{27} = 0{,}272727\dots$, multiplicamos por $100$ porque el período tiene dos cifras. Al restar el número original se cancelan las cifras que siguen a la coma.
$$
\begin{aligned}
100x &= 27{,}2727\dots\\[6pt]
100x - x &= 27{,}2727\dots - 0{,}2727\dots = 27\\[6pt]
x &= \frac{27}{99} = \frac{3}{11}.
\end{aligned}
$$
:::

:::definizione{#retta-reale titolo="Recta real y orden"}
Los números reales se representan mediante los puntos de una recta orientada, la **recta real**. Para ello se fijan el punto que corresponde a $0$, una unidad de medida y un sentido positivo. Un número $a$ es **menor que** otro número $b$, lo que se escribe $a < b$, si $a$ se sitúa a la izquierda de $b$. El símbolo $\leq$ se lee «menor o igual que». Del mismo modo, $b > a$ se lee «$b$ es mayor que $a$» y el símbolo $\geq$ se lee «mayor o igual que».

De dos números negativos, el menor es el más alejado de cero. Como $-0{,}6$ está a la izquierda de $-0{,}55$, se cumple $-0{,}6 < -0{,}55$.
:::

::grafico{assi=0 uguale=1 linee="-3.6,0 3.7,0;3.45,0.15 3.7,0 3.45,-0.15;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1" punti="-2.5,0,pieno;0.75,0,pieno;2.236,0,pieno" etichette="-3.12,-0.5,−3;-2.12,-0.5,−2;-1.12,-0.5,−1;-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;-2.57,0.35,a;0.68,0.35,b;2.17,0.35,c" xmin=-3.9 xmax=4 ymin=-0.9 ymax=0.8 titolo="Los puntos $a = -\dfrac{5}{2}$, $b = \dfrac{3}{4}$ y $c = \sqrt{5}$ en la recta real: de izquierda a derecha los números están en orden creciente, por lo tanto $a < b < c$"}

## Divisibilidad, números primos, MCD y mcm

:::definizione{#divisori-e-multipli titolo="Divisores, múltiplos y números primos"}
Un entero $a$ es **divisible** por otro entero $b \neq 0$ si al dividir $a$ entre $b$ el resto es cero. En tal caso, $b$ es un **divisor** de $a$ y $a$ es un **múltiplo** de $b$. El número $91$ es divisible por $7$ porque $91 = 7 \cdot 13$.

Un **número primo** es un número natural mayor que $1$ cuyos únicos divisores positivos son $1$ y él mismo. Los primeros números primos son $2, 3, 5, 7, 11, 13, 17, 19$. Todo número natural mayor que $1$ que no sea primo se expresa de manera única, salvo el orden, como producto de números primos. Esta expresión es su **descomposición en factores primos**.
$$
60 = 2^2 \cdot 3 \cdot 5, \qquad 72 = 2^3 \cdot 3^2.
$$
:::

:::teorema{#criteri-di-divisibilita titolo="Criterios de divisibilidad"}
Un número natural es divisible

- por $2$ si su última cifra es par,
- por $3$ si la suma de sus cifras es divisible por $3$, y por $9$ si la suma de sus cifras es divisible por $9$,
- por $5$ si su última cifra es $0$ o $5$.

Las cifras de $6291$ suman $6 + 2 + 9 + 1 = 18$. Como esta suma es divisible por $9$, también $6291$ es divisible por $9$.

Para determinar si $n$ es primo basta con probar los divisores primos cuyo cuadrado no supera $n$. En un producto $n = a \cdot b$ con $a \leq b$, el factor menor cumple $a^2 \leq n$. Para $n = 101$ probamos $2$, $3$, $5$ y $7$ porque $11^2 = 121 > 101$. Ninguna división tiene resto cero, de modo que $101$ es primo.
:::

:::definizione{#mcd-e-mcm titolo="Máximo común divisor y mínimo común múltiplo"}
El **máximo común divisor** de dos o más números naturales, denotado por $\mathrm{MCD}$, es el mayor número que los divide a todos. El **mínimo común múltiplo**, denotado por $\mathrm{mcm}$, es el menor natural distinto de cero que es múltiplo de todos ellos. Ambos se obtienen a partir de las descomposiciones en factores primos.

- El $\mathrm{MCD}$ es el producto de los factores primos *comunes*, cada uno elevado a su menor exponente.
- El $\mathrm{mcm}$ es el producto de *todos* los factores primos, comunes y no comunes, cada uno elevado a su mayor exponente.

En las descomposiciones $60 = 2^2 \cdot 3 \cdot 5$ y $72 = 2^3 \cdot 3^2$, los factores primos comunes son $2$ y $3$. Por tanto, obtenemos
$$
\mathrm{MCD}(60, 72) = 2^2 \cdot 3 = 12, \qquad \mathrm{mcm}(60, 72) = 2^3 \cdot 3^2 \cdot 5 = 360.
$$
El $\mathrm{MCD}$ permite simplificar una fracción en un solo paso, como en $\dfrac{60}{72} = \dfrac{60 \div 12}{72 \div 12} = \dfrac{5}{6}$. El $\mathrm{mcm}$ de los denominadores es el menor denominador común que podemos usar para sumar dos fracciones. Si dos sucesos periódicos coinciden en un momento dado, el $\mathrm{mcm}$ de sus períodos indica cuánto tiempo pasará hasta que vuelvan a coincidir.
:::

## Fracciones y jerarquía de operaciones

:::definizione{#frazioni-equivalenti titolo="Fracciones equivalentes y comparación"}
En la fracción $\dfrac{a}{b}$, el número $a$ es el **numerador** y $b$ es el **denominador**. El denominador indica en cuántas partes iguales se divide la unidad y el numerador, cuántas se toman. Al multiplicar o dividir ambos términos por un mismo número distinto de cero se obtiene una fracción **equivalente**, es decir, una fracción que representa el mismo número.
$$
\frac{3}{5} = \frac{3 \cdot 4}{5 \cdot 4} = \frac{12}{20}.
$$
Una fracción es **irreducible** cuando el $\mathrm{MCD}$ de su numerador y su denominador es $1$.

Para comparar dos fracciones con el mismo denominador positivo basta con comparar sus numeradores. Por ejemplo, para comparar $\dfrac{4}{7}$ y $\dfrac{5}{9}$ usamos el denominador común $63$.
$$
\frac{4}{7} = \frac{36}{63}, \qquad \frac{5}{9} = \frac{35}{63}.
$$
Como $36 > 35$, se cumple $\dfrac{4}{7} > \dfrac{5}{9}$. Llegamos al mismo resultado comparando las expresiones decimales $\dfrac{4}{7} = 0{,}571\dots$ y $\dfrac{5}{9} = 0{,}555\dots$.
:::

:::teorema{#operazioni-frazioni titolo="Operaciones con fracciones"}
- **Suma y resta.** Se escriben ambas fracciones con un denominador común, se suman o restan los numeradores y se conserva el denominador.
- **Producto.** Se multiplican los numeradores entre sí y los denominadores entre sí.
- **Cociente.** El **recíproco** de una fracción distinta de cero se obtiene intercambiando el numerador y el denominador. Dividir entre una fracción distinta de cero equivale a multiplicar por su recíproco.

$$
\begin{aligned}
\frac{3}{4} + \frac{1}{6} &= \frac{9}{12} + \frac{2}{12} = \frac{11}{12}\\[6pt]
\frac{4}{9} \cdot \frac{3}{8} &= \frac{12}{72} = \frac{1}{6}\\[6pt]
\frac{2}{3} \div \frac{4}{5} &= \frac{2}{3} \cdot \frac{5}{4} = \frac{10}{12} = \frac{5}{6}
\end{aligned}
$$
En la suma, el denominador común $12$ es el $\mathrm{mcm}$ de $4$ y $6$. Para entender la regla del cociente, observemos que dividir $\dfrac{2}{3}$ entre $\dfrac{4}{5}$ consiste en buscar el número que, al multiplicarlo por $\dfrac{4}{5}$, da $\dfrac{2}{3}$. El resultado cumple esta condición, pues $\dfrac{5}{6} \cdot \dfrac{4}{5} = \dfrac{20}{30} = \dfrac{2}{3}$.

Para calcular una fracción de una cantidad se multiplica la fracción por esa cantidad. Por ejemplo, los $\dfrac{3}{8}$ de $240$ euros son $\dfrac{3}{8} \cdot 240 = 90$ euros.
:::

:::teorema{#ordine-delle-operazioni titolo="Jerarquía de operaciones"}
Resolvemos primero las operaciones entre paréntesis. En cada expresión calculamos las potencias, después las multiplicaciones y divisiones de izquierda a derecha y, por último, las sumas y restas también de izquierda a derecha.
$$
\begin{aligned}
1 - \frac{2}{3} \cdot \left(\frac{1}{4} + \frac{1}{2}\right) &= 1 - \frac{2}{3} \cdot \frac{3}{4}\\[6pt]
&= 1 - \frac{1}{2}\\[6pt]
&= \frac{1}{2}
\end{aligned}
$$
El producto $\dfrac{2}{3} \cdot \dfrac{3}{4}$ se calcula antes de restar porque la multiplicación tiene prioridad. Si efectuáramos primero la resta $1 - \dfrac{2}{3}$, obtendríamos $\dfrac{1}{3} \cdot \dfrac{3}{4} = \dfrac{1}{4}$, un resultado distinto.
:::

## Proporciones y porcentajes

:::definizione{#rapporti-e-proporzioni titolo="Razones y proporciones"}
La **razón** entre dos números $a$ y $b$, con $b \neq 0$, es el cociente $\dfrac{a}{b}$, que también se escribe $a : b$. Si en una empresa trabajan $12$ empleados de oficina y $30$ operarios, la razón entre empleados de oficina y operarios es $\dfrac{12}{30} = \dfrac{2}{5}$. Es decir, hay $2$ empleados de oficina por cada $5$ operarios.

Una **proporción** es una igualdad entre dos razones, como $a : b = c : d$. Los números $a$ y $d$ se llaman **extremos**, y los números $b$ y $c$ se llaman **medios**. En toda proporción, el producto de los medios es igual al producto de los extremos.
$$
\frac{a}{b} = \frac{c}{d} \quad\Longrightarrow\quad a \cdot d = b \cdot c.
$$
La flecha $\Longrightarrow$ se lee «implica». La igualdad de la derecha se obtiene al multiplicar ambos miembros de la proporción por $b \cdot d$. Esta propiedad permite hallar un término desconocido. Por ejemplo, de $x : 12 = 5 : 8$ se deduce $8x = 60$, de donde $x = \dfrac{15}{2} = 7{,}5$.
:::

:::definizione{#proporzionalita titolo="Proporcionalidad directa e inversa"}
Dos magnitudes son **directamente proporcionales** cuando su razón es constante. Si una se duplica, la otra también. A un precio fijo por unidad de peso, el coste es directamente proporcional a la cantidad comprada. Si $4\,\mathrm{kg}$ cuestan $10$ euros, el precio de $1\,\mathrm{kg}$ es de $\dfrac{10}{4} = 2{,}5$ euros, por lo que $6\,\mathrm{kg}$ cuestan $6 \cdot 2{,}5 = 15$ euros.

Dos magnitudes son **inversamente proporcionales** cuando su producto es constante. Si una se duplica, la otra se reduce a la mitad. El tiempo necesario para terminar una tarea es inversamente proporcional al número de personas que la realizan al mismo ritmo. Si $4$ personas tardan $9$ horas, una sola persona necesitaría $4 \cdot 9 = 36$ horas. Por tanto, $6$ personas tardarán $\dfrac{36}{6} = 6$ horas.

Para repartir una cantidad en partes proporcionales a varios números, se divide la cantidad entre la suma de esos números y se multiplica el resultado por cada uno de ellos. Al repartir $600$ euros en partes proporcionales a $1$, $2$ y $3$, cada parte unitaria vale $\dfrac{600}{1 + 2 + 3} = 100$ euros. Así, las tres cantidades son $100$, $200$ y $300$ euros.
:::

:::definizione{#percentuale titolo="Porcentaje"}
El símbolo $\%$ se lee «por ciento» e indica una fracción de denominador $100$. Por definición, $p\% = \dfrac{p}{100}$. Por ejemplo, $35\% = \dfrac{35}{100} = 0{,}35$. El total, la parte y el porcentaje se relacionan mediante la siguiente igualdad.
$$
\text{parte} = \frac{p}{100} \cdot \text{total}.
$$
Si conocemos dos de estas cantidades, podemos calcular la tercera.

- El $15\%$ de $240$ equivale a $0{,}15 \cdot 240 = 36$.
- Si $18$ de los $60$ estudiantes estudian fuera de su localidad de residencia, el porcentaje correspondiente es $\dfrac{18}{60} = 0{,}30 = 30\%$.
- Si el $40\%$ de un número es $26$, ese número vale $\dfrac{26}{0{,}40} = 65$.
:::

:::teorema{#variazioni-percentuali titolo="Aumentos y descuentos porcentuales"}
Aumentar una cantidad $Q$ en un $p\%$ significa sumar a $Q$ la fracción $\dfrac{p}{100}$ de su valor inicial. Por tanto, el valor final se calcula así.
$$
Q + \frac{p}{100}\,Q = Q \cdot \left(1 + \frac{p}{100}\right).
$$
Al reducir $Q$ en un $p\%$ se obtiene $Q \cdot \left(1 - \dfrac{p}{100}\right)$. El número por el que se multiplica $Q$ se llama **factor de variación**. Un aumento del $12\%$ corresponde al factor $1{,}12$ y un descuento del $30\%$, al factor $0{,}70$.

Un televisor de $450$ euros con un descuento del $30\%$ cuesta $450 \cdot 0{,}70 = 315$ euros. Si conocemos el precio rebajado, recuperamos el precio inicial dividiendo entre el factor de variación. Por ejemplo, si el televisor cuesta $315$ euros después de un descuento del $30\%$, su precio inicial era de $\dfrac{315}{0{,}70} = 450$ euros.

La **variación porcentual** se obtiene restando el valor inicial del valor final y dividiendo la diferencia entre el valor inicial. El cociente se expresa como porcentaje.
$$
\frac{\text{valor final} - \text{valor inicial}}{\text{valor inicial}}.
$$
Si un alquiler pasa de $500$ a $540$ euros, el aumento relativo es $\dfrac{540 - 500}{500} = \dfrac{40}{500} = 0{,}08 = 8\%$.
:::

:::teorema{#variazioni-successive titolo="Variaciones porcentuales sucesivas"}
Cuando se aplican dos variaciones porcentuales sucesivas, la segunda se calcula sobre el valor ya modificado por la primera. Por eso se **multiplican los factores de variación**. Si un precio de $100$ euros sube un $10\%$ y después baja un $20\%$, el precio final se calcula así.
$$
100 \cdot 1{,}10 \cdot 0{,}80 = 88 \text{ euro}.
$$
El factor acumulado es $1{,}10 \cdot 0{,}80 = 0{,}88$, por lo que la variación total es una disminución del $12\%$.
:::

::grafico{assi=0 uguale=1 poligoni="0,4 100,4 100,5.4 0,5.4;0,2 110,2 110,3.4 0,3.4;0,0 88,0 88,1.4 0,1.4" etichette="26,4.5,100 euros (precio inicial);28,2.5,110 euros (tras subir un 10%);20,0.5,88 euros (tras bajar un 20%)" xmin=-5 xmax=120 ymin=-1 ymax=6.5 titolo="Un precio de $100$ euros aumentado en un $10\%$ y luego reducido en un $20\%$: la disminución se calcula sobre $110$ euros y vale $22$ euros"}

:::attenzione
Los porcentajes de dos variaciones sucesivas no se suman. Una subida del $10\%$ seguida de una bajada del $10\%$ no devuelve el precio a su valor inicial. Los $100$ euros iniciales pasan a ser $110$ euros y luego $110 \cdot 0{,}90 = 99$ euros, porque el segundo $10\%$ se calcula sobre $110$ euros y equivale a $11$ euros.
:::

## Valor absoluto

:::definizione{#valore-assoluto titolo="Valor absoluto"}
El **valor absoluto** de un número real $a$ se representa por $|a|$. Coincide con el propio número si $a$ es positivo o cero, y con su opuesto si $a$ es negativo.
$$
|a| = \begin{cases} a & \text{si } a \geq 0\\ -a & \text{si } a < 0 \end{cases}
$$
Cuando $a$ es negativo, $-a$ es positivo. Por ejemplo, para $a = -7$ se obtiene $|-7| = -(-7) = 7$. En la recta real, $|a|$ es la distancia del punto $a$ al cero. Así, el valor absoluto siempre es mayor o igual que cero y solo vale cero cuando $a = 0$.
:::

:::teorema{#distanza titolo="Distancia entre dos puntos de la recta"}
La distancia entre los puntos de la recta que corresponden a $a$ y $b$ es $|a - b|$, que coincide con $|b - a|$. Por ejemplo, la distancia entre $-3$ y $5$ se calcula así.
$$
|5 - (-3)| = |8| = 8.
$$
Primero se calcula la diferencia y después se toma su valor absoluto. La expresión $|5 - (-3)|$ vale $8$, mientras que $|5| - |-3|$ vale $2$.
:::

::grafico{assi=0 uguale=1 poligoni="-3,-0.07 5,-0.07 5,0.07 -3,0.07" linee="-4.5,0 6.6,0;6.35,0.15 6.6,0 6.35,-0.15;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1" punti="-3,0,pieno;5,0,pieno" etichette="-4.12,-0.5,−4;-3.12,-0.5,−3;-2.12,-0.5,−2;-1.12,-0.5,−1;-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;3.93,-0.5,4;4.93,-0.5,5;5.93,-0.5,6;0.1,0.45,distancia 8" xmin=-4.9 xmax=6.9 ymin=-0.9 ymax=0.9 titolo="El segmento que une los puntos $-3$ y $5$ es de $|5 - (-3)| = 8$."}

:::teorema{#proprieta-valore-assoluto titolo="Propiedades del valor absoluto"}
Para cualesquiera números reales $a$ y $b$ se cumplen las siguientes igualdades.
$$
|a \cdot b| = |a| \cdot |b|, \qquad \left|\frac{a}{b}\right| = \frac{|a|}{|b|} \quad (b \neq 0), \qquad |-a| = |a|.
$$
Para la suma se cumple la **desigualdad triangular** $|a + b| \leq |a| + |b|$. Hay igualdad cuando $a$ y $b$ tienen el mismo signo o cuando alguno es cero. Con $a = 6$ y $b = -2$ se obtiene $|a + b| = 4$, mientras que $|a| + |b| = 8$.

Para eliminar las barras de valor absoluto de una expresión algebraica hay que determinar primero su signo. Si $x < 2$, la diferencia $x - 2$ es negativa, por lo que $|x - 2| = -(x - 2) = 2 - x$.
:::

## Potencias

:::definizione{#potenze titolo="Potencia de exponente natural"}
Para un número real $a$ y un número natural $n \geq 1$, la **potencia** $a^n$ es el producto de $n$ factores iguales a $a$. El número $a$ es la **base** y $n$ es el **exponente**.
$$
2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32.
$$
Una potencia de base negativa es positiva si el exponente es par y negativa si es impar, ya que el producto de dos factores negativos es positivo. Por ejemplo, $(-3)^2 = 9$ y $(-3)^3 = -27$. En cambio, $-3^2$ indica el opuesto de $3^2$, es decir, $-9$, porque el exponente solo afecta al número $3$.
:::

:::teorema{#proprieta-potenze titolo="Propiedades de las potencias"}
Para bases $a$ y $b$ distintas de cero y exponentes naturales $m$ y $n$ se cumplen las siguientes reglas. En el cociente de potencias de igual base suponemos que $m$ es mayor que $n$.

| Operación | Regla | Ejemplo |
|---|---|---|
| Producto de potencias de igual base | $a^m \cdot a^n = a^{m+n}$ | $2^3 \cdot 2^4 = 2^7$ |
| Cociente de potencias de igual base | $\dfrac{a^m}{a^n} = a^{m-n}$ | $\dfrac{5^6}{5^2} = 5^4$ |
| Potencia de una potencia | $\left(a^m\right)^n = a^{m \cdot n}$ | $\left(3^2\right)^4 = 3^8$ |
| Producto de potencias de igual exponente | $a^n \cdot b^n = (a \cdot b)^n$ | $2^3 \cdot 5^3 = 10^3$ |
| Cociente de potencias de igual exponente | $\dfrac{a^n}{b^n} = \left(\dfrac{a}{b}\right)^n$ | $\dfrac{6^4}{3^4} = 2^4$ |

La primera regla se deduce contando los factores. El producto $2^3 \cdot 2^4$ consta de $3 + 4 = 7$ factores iguales a $2$. Las reglas de productos y cocientes no se extienden a las sumas de potencias. Por ejemplo, $2^3 + 2^4 = 8 + 16 = 24$, que difiere de $2^7 = 128$.
:::

:::definizione{#esponente-zero-negativo titolo="Exponente cero y exponentes negativos"}
Para $a \neq 0$ y todo número natural $n$ se adoptan las siguientes definiciones.
$$
a^0 = 1, \qquad a^{-n} = \frac{1}{a^n}.
$$
Estas definiciones permiten aplicar la regla del cociente y las demás propiedades de las potencias a todos los exponentes enteros, ya sean positivos, negativos o cero. En efecto, el cociente $\dfrac{a^3}{a^3}$ vale $1$ y la regla da $a^{3-3} = a^0$. Del mismo modo, $\dfrac{a^2}{a^5} = \dfrac{1}{a^3}$ y la regla da $a^{2-5} = a^{-3}$.

Un exponente negativo indica que se toma el recíproco de la potencia de exponente positivo correspondiente. Por ejemplo, $2^{-3} = \dfrac{1}{8}$ y $\left(\dfrac{2}{3}\right)^{-2} = \left(\dfrac{3}{2}\right)^2 = \dfrac{9}{4}$.
:::

:::definizione{#notazione-scientifica titolo="Notación científica"}
Un número positivo está escrito en **notación científica** si tiene la forma $a \cdot 10^k$, con $1 \leq a < 10$ y $k$ entero. El exponente $k$ indica cuántas posiciones se desplaza la coma y en qué sentido. Es positivo para números mayores o iguales que $10$ y negativo para números menores que $1$.
$$
4\,700\,000 = 4{,}7 \cdot 10^6, \qquad 0{,}00032 = 3{,}2 \cdot 10^{-4}.
$$
Esta notación facilita los cálculos con cantidades muy grandes o muy pequeñas, como las partidas de un presupuesto público. Para multiplicar o dividir, se opera por separado con los coeficientes y con las potencias de $10$.
$$
\frac{8{,}4 \cdot 10^9}{2 \cdot 10^4} = \frac{8{,}4}{2} \cdot 10^{9-4} = 4{,}2 \cdot 10^5.
$$
:::

:::teorema{#confronto-potenze titolo="Comparación de potencias"}
Para comparar dos potencias podemos escribirlas con la misma base o con el mismo exponente.

- Si la base común es mayor que $1$, la potencia de mayor exponente es la mayor, como en $2^{10} < 2^{12}$. Si la base está comprendida estrictamente entre $0$ y $1$, el orden se invierte porque cada factor adicional reduce el producto. Por ejemplo, $\left(\dfrac{1}{2}\right)^{3} = \dfrac{1}{8}$ es mayor que $\left(\dfrac{1}{2}\right)^{4} = \dfrac{1}{16}$.
- Si el exponente común es positivo y las bases son positivas, la potencia de mayor base es la mayor. Por ejemplo, $7^5 < 8^5$.

Para comparar $4^{15}$ y $8^{9}$ usamos la base $2$. Como $4^{15} = \left(2^2\right)^{15} = 2^{30}$ y $8^9 = \left(2^3\right)^9 = 2^{27}$, se cumple $4^{15} > 8^9$. Para comparar $2^{15}$ y $3^{10}$ usamos el exponente $5$. Como $2^{15} = \left(2^3\right)^5 = 8^5$ y $3^{10} = \left(3^2\right)^5 = 9^5$, se obtiene $2^{15} < 3^{10}$.
:::

## Raíces y potencias de exponente racional

:::definizione{#radice titolo="Raíz enésima"}
Sea $a \geq 0$ y sea $n$ un número natural mayor o igual que $2$. La **raíz de índice $n$** de $a$, denotada por $\sqrt[n]{a}$, es el número no negativo que, elevado a $n$, da $a$. El número $a$ se llama **radicando** y $n$ se llama **índice**. Para $n = 2$ se omite el índice y se habla de **raíz cuadrada**. Para $n = 3$ se habla de raíz cúbica.
$$
\sqrt{49} = 7 \ \text{ porque } \ 7^2 = 49, \qquad \sqrt[3]{8} = 2 \ \text{ porque } \ 2^3 = 8.
$$
Aunque $(-7)^2$ también vale $49$, el símbolo $\sqrt{49}$ representa únicamente la raíz cuadrada positiva $7$.

El índice determina para qué radicandos existe la raíz en los números reales.

- Si el índice es **par**, el radicando debe ser mayor o igual que cero, ya que una potencia de exponente par nunca es negativa. La expresión $\sqrt{-4}$ no representa ningún número real.
- Si el índice es **impar**, la raíz existe también para un radicando negativo. Por ejemplo, $\sqrt[3]{-27} = -3$ porque $(-3)^3 = -27$.
:::

:::teorema{#radice-di-un-quadrato titolo="Raíz de un cuadrado"}
Para todo número real $a$ se cumple la siguiente identidad.
$$
\sqrt{a^2} = |a|.
$$
La raíz cuadrada es, por definición, mayor o igual que cero. Para $a = -5$ se obtiene $\sqrt{(-5)^2} = \sqrt{25} = 5 = |-5|$. Si intervienen variables, podemos eliminar el valor absoluto cuando conocemos el signo de la expresión. Si $x \geq 0$, entonces $\sqrt{x^2} = x$. Si $x < 0$, entonces $\sqrt{x^2} = -x$.
:::

:::teorema{#proprieta-radici titolo="Propiedades de las raíces"}
Para $a \geq 0$ y $b \geq 0$ se cumplen las siguientes igualdades.
$$
\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b}, \qquad \sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}} \quad (b > 0).
$$
La primera regla permite **extraer del radical** los factores que son cuadrados perfectos.
$$
\sqrt{72} = \sqrt{36 \cdot 2} = \sqrt{36} \cdot \sqrt{2} = 6\sqrt{2}.
$$
Para sumar radicales semejantes se suman los coeficientes y se conserva el radical, igual que en $6x + 3x = 9x$. Así, $6\sqrt{2} + 3\sqrt{2} = 9\sqrt{2}$. Si los radicandos son distintos, primero se extraen los factores que son cuadrados perfectos para comprobar si los radicales resultantes son semejantes.
$$
\sqrt{12} + \sqrt{75} = \sqrt{4 \cdot 3} + \sqrt{25 \cdot 3} = 2\sqrt{3} + 5\sqrt{3} = 7\sqrt{3}.
$$
:::

:::attenzione
En general, la raíz de una suma no equivale a la suma de las raíces. Con $a = 9$ y $b = 16$ se obtiene $\sqrt{9 + 16} = \sqrt{25} = 5$, mientras que $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$.
:::

:::teorema{#razionalizzazione titolo="Racionalización del denominador"}
**Racionalizar** el denominador de una fracción consiste en obtener una fracción equivalente sin raíces en el denominador. Para ello se multiplican el numerador y el denominador por un mismo factor elegido de forma que el nuevo denominador sea racional.

Si el denominador es $\sqrt{a}$, se usa como factor $\sqrt{a}$, ya que $\sqrt{a} \cdot \sqrt{a} = a$.
$$
\frac{6}{\sqrt{3}} = \frac{6 \cdot \sqrt{3}}{\sqrt{3} \cdot \sqrt{3}} = \frac{6\sqrt{3}}{3} = 2\sqrt{3}.
$$
Si el denominador es $\sqrt{a} - \sqrt{b}$, se multiplica por su **conjugado** $\sqrt{a} + \sqrt{b}$. El producto de la diferencia de dos números por su suma es la diferencia de sus cuadrados, así que $\left(\sqrt{a} - \sqrt{b}\right)\left(\sqrt{a} + \sqrt{b}\right) = a - b$. Si el denominador es $\sqrt{a} + \sqrt{b}$, el factor correspondiente es $\sqrt{a} - \sqrt{b}$.
$$
\frac{4}{\sqrt{7} - \sqrt{3}} = \frac{4\left(\sqrt{7} + \sqrt{3}\right)}{\left(\sqrt{7} - \sqrt{3}\right)\left(\sqrt{7} + \sqrt{3}\right)} = \frac{4\left(\sqrt{7} + \sqrt{3}\right)}{7 - 3} = \sqrt{7} + \sqrt{3}.
$$
:::

:::definizione{#esponente-razionale titolo="Potencia de exponente racional"}
Para $a > 0$ y una fracción $\dfrac{m}{n}$ con $n \geq 2$, la potencia de exponente racional se define así.
$$
a^{\frac{m}{n}} = \sqrt[n]{a^m} = \left(\sqrt[n]{a}\right)^m.
$$
El denominador del exponente indica el índice de la raíz y el numerador indica el exponente de la potencia. En particular, $a^{\frac{1}{2}} = \sqrt{a}$. Con esta definición, las propiedades de las potencias también se cumplen para exponentes racionales. Por ejemplo, $a^{\frac{1}{2}} \cdot a^{\frac{1}{2}} = a^{\frac{1}{2} + \frac{1}{2}} = a$, en consonancia con la igualdad $\sqrt{a} \cdot \sqrt{a} = a$.

Extraer primero la raíz y elevar después a la potencia permite trabajar con números más pequeños.
$$
8^{\frac{2}{3}} = \left(\sqrt[3]{8}\right)^2 = 2^2 = 4, \qquad 25^{-\frac{3}{2}} = \frac{1}{25^{\frac{3}{2}}} = \frac{1}{\left(\sqrt{25}\right)^3} = \frac{1}{125}.
$$
:::

:::esempio{titolo="Comparación entre radicales"}
Al elevar dos números positivos al cuadrado se conserva su orden. Para comparar $3\sqrt{2}$ y $2\sqrt{5}$ calculamos sus cuadrados, $\left(3\sqrt{2}\right)^2 = 9 \cdot 2 = 18$ y $\left(2\sqrt{5}\right)^2 = 4 \cdot 5 = 20$. Como $18 < 20$, se cumple $3\sqrt{2} < 2\sqrt{5}$.
:::

## Métodos rápidos para preguntas de opción múltiple

:::osservazione
La sección de matemáticas del TOLC-E consta de $13$ preguntas en $30$ minutos, algo más de dos minutos por pregunta de media. Cada pregunta ofrece cinco opciones, de las que solo una es correcta. Cada acierto suma $1$ punto, una pregunta en blanco vale $0$ puntos y cada error resta $0{,}25$ puntos.
:::

:::esempio{titolo="Estimación del orden de magnitud"}
Al redondear los datos se obtiene una estimación del resultado. Si las opciones están muy separadas entre sí, esa estimación puede bastar para elegir. Por ejemplo, el $19\%$ de $412$ se aproxima al $20\%$ de $400$, es decir, a $80$. Entre las opciones $7{,}83$, $78{,}28$, $216{,}8$ y $782{,}8$, solo $78{,}28$ se acerca a la estimación.
:::

:::esempio{titolo="Comprobación de las respuestas por sustitución"}
Cuando se pide un número que cumple una condición, podemos comprobar cada opción por sustitución. Ante la pregunta «¿El $24\%$ de qué número es $60$?», comprobamos la respuesta $250$ calculando $0{,}24 \cdot 250 = 60$.
:::

:::esempio{titolo="Comprobación del signo"}
El signo del resultado permite descartar opciones antes de hacer los cálculos. Tanto un valor absoluto como una raíz cuadrada son mayores o iguales que cero, así que se descartan las respuestas negativas. Una potencia de base negativa y exponente impar es negativa, por lo que para $(-2)^7$ se descartan las respuestas positivas.
:::

:::esempio{titolo="Variación porcentual con el valor 100"}
Si se conocen los porcentajes de variaciones sucesivas y se pide la variación porcentual total, el resultado no depende del valor inicial positivo. Si partimos de $100$, el valor final indica directamente el porcentaje del valor inicial que queda. Tras una subida del $50\%$ y una bajada del $50\%$ obtenemos $100 \cdot 1{,}5 \cdot 0{,}5 = 75$, lo que supone una disminución total del $25\%$.
:::
