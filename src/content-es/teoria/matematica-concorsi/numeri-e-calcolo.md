---
titolo: "Números, fracciones y aritmética"
sommario: "Cálculo de expresiones con enteros, fracciones y decimales, del máximo común divisor y del mínimo común múltiplo. Uso de potencias, raíces, notación científica y redondeo en preguntas de opción múltiple."
---

## Números

:::definizione{#numeri-naturali-e-interi titolo="Números naturales y enteros"}
Los **números naturales** son los números utilizados para contar, es decir, $0, 1, 2, 3, \ldots$, y su conjunto se denota por $\mathbb{N}$. La suma y el producto de dos números naturales son también números naturales, pero su diferencia no tiene por qué ser. Por ejemplo, $3 - 5$ no es un número natural. Es por eso que introducimos los **enteros** $\ldots, -3, -2, -1, 0, 1, 2, 3, \ldots$, cuyo conjunto se denota por $\mathbb{Z}$. Un entero tiene un signo y un **valor absoluto**, su magnitud sin el signo. El valor absoluto de $-7$ es $7$, escrito $|-7| = 7$. Los enteros describen cantidades que pueden ir en cualquier dirección, como un saldo bancario. Una cuenta que tenga $120$ euros que se cobre $150$ euros tiene un saldo de $120 - 150 = -30$ euros.
:::

:::definizione{#numeri-razionali titolo="Números racionales"}
Un **número racional** es un número que puede escribirse como una fracción $\dfrac{a}{b}$, donde $a$ y $b$ son enteros y $b \neq 0$. El conjunto de números racionales se denota por $\mathbb{Q}$. Cada entero es racional, como se ilustra por $5 = \dfrac{5}{1}$, y cada número con finitamente muchos cifras después de la coma decimal es racional, como se ilustra por $0{,}75 = \dfrac{75}{100} = \dfrac{3}{4}$. Cada número racional ocupa un punto en la recta numérica. De dos números, el que está más a la derecha es mayor.

::grafico{assi=0 uguale=1 curve="1.2*cos(t),1.2*sin(t),0,6.2832;2.4*cos(t),2.4*sin(t),0,6.2832;3.6*cos(t),3.6*sin(t),0,6.2832" etichette="-0.3,0,ℕ;-0.4,1.8,ℤ;-0.4,3,ℚ;0.4,0.3,0;0.7,-0.6,5;-1.9,-0.6,−3;1.5,-2.9,0,75" punti="0.4,0,pieno;0.6,-0.5,pieno;-1.3,-0.9,pieno;1.4,-2.6,pieno" xmin=-4.2 xmax=4.2 ymin=-4 ymax=4 titolo="Los conjuntos numéricos están encajados unos en otros: $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q}$"}

::grafico{assi=0 uguale=1 linee="-3.5,0 3.5,0;3.3,0.1 3.5,0 3.3,-0.1;-3,-0.08 -3,0.08;-2,-0.08 -2,0.08;-1,-0.08 -1,0.08;0,-0.08 0,0.08;1,-0.08 1,0.08;2,-0.08 2,0.08;3,-0.08 3,0.08" punti="-2,0,pieno;-0.5,0,pieno;0.75,0,pieno;2,0,pieno" etichette="-3.12,-0.4,−3;-2.12,-0.4,−2;-1.12,-0.4,−1;-0.05,-0.4,0;0.95,-0.4,1;1.95,-0.4,2;2.95,-0.4,3;-0.82,0.25,−0,5;0.5,0.25,0,75" xmin=-3.8 xmax=3.8 ymin=-0.7 ymax=0.6 titolo="En la recta numérica, el número más a la derecha es mayor, así que $-2 < -0{,}5 < 0{,}75 < 2$"}

:::

:::attenzione
De dos números negativos, el que tiene el valor absoluto más pequeño es mayor. Por ejemplo, $-2 > -5$ aunque $2 < 5$, porque $-2$ se encuentra a la derecha de $-5$ en la recta numérica. Por tanto, una temperatura que va de $-2$ °C a $-5$ °C ha disminuido.
:::

## Operaciones, signos y expresiones

:::teorema{#regole-dei-segni titolo="Reglas de los signos"}
Para el producto o cociente de dos enteros distintos de cero, el signo del resultado depende solo de los signos de los dos números. Un producto con un factor cero es cero. Cero dividido por un número distinto de cero es cero, y la división por cero es indefinida.

- Si los dos números tienen el mismo signo, el resultado es positivo, como en $(-3) \cdot (-4) = 12$ y $\dfrac{-12}{-4} = 3$.
- Si los dos números tienen signos diferentes, el resultado es negativo, como en $(-3) \cdot 4 = -12$ y $\dfrac{12}{-4} = -3$.

Multiplicar por $-1$ lleva cada número a su reflejo a través de cero. La operación se realiza dos veces y vuelve a su valor inicial, por lo que $(-1) \cdot (-1) = 1$ y por qué el producto de dos números negativos es positivo. En un producto de factores distintos de cero, el resultado es negativo si hay un número impar de factores negativos, y, por tanto, $(-1) \cdot (-2) \cdot (-3) = -6$. Para sumar dos números con signos diferentes, resta sus valores absolutos. Si los valores absolutos son iguales, la suma es cero. Del opuesto, el resultado tiene el signo del número con el valor absoluto más grande, como en $-7 + 3 = -4$. Un signo menos delante de una expresión invierte el signo de cada término, y, por tanto, $10 - (3 - 8) = 10 - 3 + 8 = 15$.

::grafico{assi=0 uguale=1 linee="-8.5,0 3.5,0;3.3,0.15 3.5,0 3.3,-0.15;-8,-0.1 -8,0.1;-7,-0.1 -7,0.1;-6,-0.1 -6,0.1;-5,-0.1 -5,0.1;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1" vettori="0,0.9,-7,0.9,−7;-7,1.8,-4,1.8,+3" segmenti="-7,0,-7,1.8;-4,0,-4,1.8" punti="-4,0,pieno" etichette="-7.2,-0.5,−7;-4.2,-0.5,−4;-0.05,-0.5,0" xmin=-9 xmax=4 ymin=-1 ymax=2.4 titolo="La suma $-7 + 3$ en la recta numérica. Se parte de $0$, se avanza $7$ unidades a la izquierda y después $3$ a la derecha hasta llegar a $-4$"}
:::

:::teorema{#ordine-operazioni titolo="Orden de las operaciones"}
En una expresión, primero evalúa las potencias, luego la multiplicación y la división en el orden en que aparecen de izquierda a derecha, y finalmente la suma y resta, también de izquierda a derecha. Cuando los símbolos de agrupación están anidados, trabaje desde el grupo más interno hacia afuera. En la disposición habitual, los paréntesis están dentro de los corchetes, que están dentro de las llaves. Esta convención da a cada expresión un valor único. Por ejemplo,
$$
20 - 4 \cdot 3 = 20 - 12 = 8 ,
$$
$(20 - 4) \cdot 3 = 48$.
:::

:::esempio{#espressioni-numeriche titolo="Una expresión con símbolos de agrupación"}
Calcular una expresión con paréntesis y corchetes:
$$
\begin{aligned}
30 - 2 \cdot [\,4 + 3 \cdot (5 - 7)\,] &= 30 - 2 \cdot [\,4 + 3 \cdot (-2)\,] \\[6pt]
&= 30 - 2 \cdot [\,4 - 6\,] \\[6pt]
&= 30 - 2 \cdot (-2) \\[6pt]
&= 30 + 4 = 34 .
\end{aligned}
$$
En la expresión $4 + 3 \cdot (-2)$, la multiplicación viene antes de la adición, y el producto $-2 \cdot (-2)$ es positivo por las reglas de signos. La realización de la resta $30 - 2$ da primero el resultado incorrecto $28 \cdot (-2) = -56$.
:::

## Divisibilidad, máximo común divisor y mínimo común múltiplo

:::definizione{#multipli-e-divisori titolo="Múltiplos y divisores"}
Un número natural $a$ es **divisible** por un número natural $b \neq 0$ si dividir $a$ por $b$ deja un resto de cero. En ese caso, $b$ es un **divisor** de $a$ y $a$ es un **múltiplo** de $b$. El número $36$ es divisible por $4$ porque $36 = 4 \cdot 9$. No es divisible por $5$ porque $36 = 5 \cdot 7 + 1$ y el resto es $1$. Los divisores de $36$ son $1, 2, 3, 4, 6, 9, 12, 18, 36$, mientras que hay infinitos múltiplos de $4$.
:::

:::teorema{#criteri-divisibilita titolo="Criterios de divisibilidad"}
Un número natural es divisible

- por $2$ si su última cifra es par, es decir, $0$, $2$, $4$, $6$ o $8$;
- por $3$ si la suma de sus cifras es divisible por $3$;
- $4$ si el número formado por sus dos últimos cifras es divisible por $4$;
- por $5$ si su última cifra es $0$ o $5$;
- por $9$ si la suma de sus cifras es divisible por $9$;
- por $10$, $100$ o $1000$ si termina en al menos uno, dos o tres ceros, respectivamente;
- por $11$ si la diferencia entre la suma de las cifras en posiciones impares y la suma de las cifras en posiciones pares es un múltiplo de $11$, incluyendo cero.

Estas pruebas determinan si una división deja un resto de cero sin llevar a cabo la división. Las pruebas para $3$ y $9$ funcionan porque $10$, $100$, $1000$, ... son $1$ más que un múltiplo de $9$. Por tanto, un número y la suma de sus cifras tienen el mismo resto cuando se dividen por $9$ y el mismo resto cuando se dividen por $3$. Las cifras de $5\,742$ suman $18$, y, por tanto, es divisible por $9$ y $3$. Sus dos últimos cifras forman $42$, que no es un múltiplo de $4$, y, por tanto, $5\,742$ no es divisible por $4$.
:::

:::definizione{#numeri-primi titolo="Números primos"}
Un número natural mayor que $1$ es **primo** si sus únicos divisores son $1$ y el número mismo. Del opuesto, es **compuesto**. Los números primos menores que $50$ son
$$
2,\ 3,\ 5,\ 7,\ 11,\ 13,\ 17,\ 19,\ 23,\ 29,\ 31,\ 37,\ 41,\ 43,\ 47 .
$$
Para determinar si un número $n$ es primo, intente dividirlo entre cada primo cuyo cuadrado sea como máximo $n$. La prueba se detiene allí porque si $n = a \cdot b$ con $a \leq b$, entonces $a \cdot a \leq n$. Para $97$, prueba $2$, $3$, $5$ y $7$, dado que $11^2 = 121 > 97$. Ninguna de estas divisiones deja un resto de cero, y, por tanto, $97$ es primo. Por el contrario, $91$ es compuesto porque $91 = 7 \cdot 13$.
:::

:::teorema{#scomposizione titolo="Descomposición en factores primos"}
Cada número natural mayor de $1$ puede escribirse exactamente de una manera, hasta el orden de los factores, como un producto de primos. Para encontrar la factorización, divida el número por el primo más pequeño que lo divide y repita con el cociente hasta llegar a $1$. Escribir los factores repetidos como potencias, como en $2 \cdot 2 \cdot 2 = 2^3$:
$$
360 = 2 \cdot 180 = 2^2 \cdot 90 = 2^3 \cdot 45 = 2^3 \cdot 3 \cdot 15 = 2^3 \cdot 3^2 \cdot 5 .
$$
La descomposición en factores primos se utiliza para encontrar el MCD y el mcm, reducir fracciones y contar los divisores de un número.
:::

:::osservazione{#numero-divisori titolo="Número de divisores"}
Si un número es $p^a \cdot q^b \cdot r^c$, donde $p$, $q$ y $r$ son primos distintos, tiene $(a + 1) \cdot (b + 1) \cdot (c + 1)$ divisores. De hecho, cada divisor se forma eligiendo cuántas veces se produce el factor $p$, de cero a $a$ veces, dando $a + 1$ elecciones, y haciendo lo mismo para $q$ y $r$. Dado que $360 = 2^3 \cdot 3^2 \cdot 5$, los divisores de $360$ son $4 \cdot 3 \cdot 2 = 24$.
:::

:::definizione{#mcd titolo="El máximo común divisor"}
El **máximo común divisor** (MCD) de dos o más números, denotado aquí por $\operatorname{MCD}$, es el mayor número que los divide a todos. Para hallarlo, se descomponen los números en factores primos y se multiplican los factores *comunes*, cada uno elevado a su *menor* exponente. Para $90 = 2 \cdot 3^2 \cdot 5$ y $126 = 2 \cdot 3^2 \cdot 7$, los factores comunes son $2$ y $3^2$, por lo que
$$
\operatorname{MCD}(90, 126) = 2 \cdot 3^2 = 18 .
$$
Dos números cuyo máximo común divisor es $1$ son **primos entre sí**, como $8$ y $15$.
:::

:::definizione{#mcm titolo="Mínimo común múltiplo"}
El **mínimo común múltiplo** (mcm) de dos o más números, denotado aquí por $\operatorname{mcm}$, es el menor número distinto de cero que es un múltiplo de todos ellos. Para hallarlo, se multiplican *todos los factores primos presentes en alguno de los números*, cada uno elevado a su *mayor* exponente. Para los mismos números, se obtiene
$$
\operatorname{mcm}(90, 126) = 2 \cdot 3^2 \cdot 5 \cdot 7 = 630 .
$$
Para dos números, la relación $\operatorname{MCD}(a, b) \cdot \operatorname{mcm}(a, b) = a \cdot b$ proporciona una manera de comprobar el cálculo. $18 \cdot 630 = 11\,340$ y también $90 \cdot 126 = 11\,340$. El mcm de los denominadores es también el denominador común usado para añadir fracciones.
:::

:::osservazione{#problemi-mcd-mcm titolo="Problemas de máximo común divisor y mínimo común múltiplo"}
En una palabra, la pregunta indica cuál de los dos números encontrar.

- Usar el **mcm** para sucesos que se repiten a intervalos regulares cuando se pide calcular cuánto tiempo tardarán en volver a coincidir. Dos mensajeros visitan una oficina hoy. Una visita cada $6$ días y la otra cada $8$ días, y, por tanto, volverán a visitar juntos después de $\operatorname{mcm}(6, 8) = 24$ días.
- Usar el **MCD** cuando las diferentes cantidades se dividen en las partes iguales más grandes posibles sin que quede nada. Dos cintas de $90$ cm y $126$ cm se cortan en trozos iguales de $\operatorname{MCD}(90, 126) = 18$ cm de largo, dando $5 + 7 = 12$ piezas en total.

El mcm es al menos tan grande como cada uno de los números, y el MCD es como mucho tan grande como cada uno. Por tanto, esta comprobación descarta opciones que confunden a los dos.

::grafico{assi=0 uguale=1 linee="0,0 26,0;25.4,0.3 26,0 25.4,-0.3;0,2.5 26,2.5;25.4,2.8 26,2.5 25.4,2.2" punti="0,2.5,pieno;6,2.5,pieno;12,2.5,pieno;18,2.5,pieno;24,2.5,pieno;0,0,pieno;8,0,pieno;16,0,pieno;24,0,pieno" segmenti="24,0,24,2.5;0,0,0,2.5" etichette="-0.3,1.6,0;5.6,1.6,6;11.4,1.6,12;17.4,1.6,18;23.4,1.6,24;-0.3,-0.9,0;7.6,-0.9,8;15.4,-0.9,16;23.4,-0.9,24;-7.5,2.3,cada 6 días;-7.5,-0.2,cada 8 días" xmin=-8 xmax=27 ymin=-1.6 ymax=3.4 titolo="Las visitas de los dos mensajeros coinciden el día $0$ y nuevamente el día $24 = \operatorname{mcm}(6, 8)$."}

:::

## Fracciones

:::definizione{#frazione titolo="Fracción"}
Una **fracción** $\dfrac{a}{b}$, con $b \neq 0$, indica que un todo ha sido dividido en $b$ partes iguales y que $a$ de ellas son tomadas. El número $a$ es el numerador y el $b$ es el denominador. Una fracción es *propia* si $a < b$, en cuyo caso es menor que $1$, como en $\dfrac{3}{5}$. Es *impropia* si $a > b$, como en $\dfrac{7}{4} = 1 + \dfrac{3}{4}$. Es una *fracción de número entero* si $a$ es un múltiplo de $b$, como en $\dfrac{12}{4} = 3$, en cuyo caso representa un entero. Una fracción es también el resultado de dividir $a$ por $b$, y, por tanto, $\dfrac{3}{4} = 0{,}75$.
:::

:::teorema{#frazioni-equivalenti titolo="Fracciones equivalentes"}
Multiplicar o dividir el numerador y el denominador de una fracción por el mismo número distinto de cero da una fracción **equivalente**, una con el mismo valor, como en $\dfrac{3}{4} = \dfrac{6}{8} = \dfrac{75}{100}$. Esto funciona porque si duplicamos el número de partes, cada parte es la mitad de grande, y tomamos el doble de partes para obtener la misma cantidad. Dividir el numerador y el denominador por su MCD **simplifica** la fracción, o la reduce a los términos más bajos. En este caso, $\operatorname{MCD}(36, 48) = 12$, se tiene
$$
\frac{36}{48} = \frac{3 \cdot 12}{4 \cdot 12} = \frac{3}{4} .
$$

::grafico{assi=0 uguale=1 poligoni="0,1.6 3,1.6 3,2.6 0,2.6;0,0 3,0 3,1 0,1" linee="0,1.6 4,1.6 4,2.6 0,2.6 0,1.6;1,1.6 1,2.6;2,1.6 2,2.6;3,1.6 3,2.6;0,0 4,0 4,1 0,1 0,0;0.5,0 0.5,1;1,0 1,1;1.5,0 1.5,1;2,0 2,1;2.5,0 2.5,1;3,0 3,1;3.5,0 3.5,1" etichette="4.3,2.0,3 de 4 partes;4.3,0.4,6 de 8 partes" xmin=-0.4 xmax=7 ymin=-0.4 ymax=3 titolo="La misma porción del rectángulo es $\dfrac{3}{4}$ y también $\dfrac{6}{8}$, por lo que las dos fracciones son equivalentes."}

:::

:::teorema{#confronto-frazioni titolo="Comparación de fracciones"}
De dos fracciones con el mismo denominador positivo, la que tiene el numerador mayor es mayor. Por ejemplo, $\dfrac{5}{7} > \dfrac{3}{7}$. Si los denominadores difieren, escríbalos como denominadores positivos primero, luego use su mcm como denominador común y compare los numeradores. Para comparar $\dfrac{5}{6}$ y $\dfrac{7}{9}$, utilice el denominador $\operatorname{mcm}(6, 9) = 18$:
$$
\frac{5}{6} = \frac{15}{18},
\qquad
\frac{7}{9} = \frac{14}{18},
$$
$\dfrac{5}{6} > \dfrac{7}{9}$. Para denominadores positivos, también podemos comparar **productos cruzados**: $\dfrac{a}{b} > \dfrac{c}{d}$ si y solo si $a \cdot d > b \cdot c$, como vemos multiplicando ambos lados por $b \cdot d$. En el ejemplo, $5 \cdot 9 = 45$ es mayor que $6 \cdot 7 = 42$.
:::

:::teorema{#operazioni-frazioni titolo="Operaciones con fracciones"}
- Para sumar o restar fracciones, se expresan con el mínimo común denominador y se suman o restan los numeradores, como en $\dfrac{3}{4} + \dfrac{5}{6} = \dfrac{9}{12} + \dfrac{10}{12} = \dfrac{19}{12}$.
- Para multiplicar fracciones, se multiplican entre sí los numeradores y entre sí los denominadores, simplificando previamente los factores comunes entre un numerador y un denominador siempre que sea posible, como en $\dfrac{4}{9} \cdot \dfrac{15}{8} = \dfrac{1 \cdot 5}{3 \cdot 2} = \dfrac{5}{6}$.
- Para dividir fracciones, se multiplica la primera por la **inversa** de la segunda, que se obtiene intercambiando su numerador y su denominador. El cociente de $\dfrac{2}{3}$ dividido por $\dfrac{4}{9}$ es, por tanto, $\dfrac{2}{3} \cdot \dfrac{9}{4} = \dfrac{3}{2}$.

La adición requiere un denominador común porque solo se pueden agregar partes del mismo tamaño. La multiplicación comprueba la regla de división porque $\dfrac{3}{2} \cdot \dfrac{4}{9} = \dfrac{2}{3}$.
:::

:::attenzione
La suma de dos fracciones *no* se encuentra añadiendo los numeradores y denominadores por separado. Por ejemplo, $\dfrac{1}{2} + \dfrac{1}{2} = 1$, mientras que la adición de los numeradores y denominadores por separado daría $\dfrac{2}{4} = \dfrac{1}{2}$.
:::

## Una fracción de un número

:::definizione{#frazione-di-un-numero titolo="Una fracción de un número"}
La fracción $\dfrac{a}{b}$ de un número $N$ es el producto $\dfrac{a}{b} \cdot N$. En la práctica, divida $N$ por el denominador para obtener el valor de una parte, y multiplique el resultado por el numerador. Tomando $\dfrac{3}{5}$ de $350$ euros da
$$
\frac{350}{5} \cdot 3 = 70 \cdot 3 = 210 \text{ euros} .
$$
Una fracción adecuada de un número positivo es menor que el número, y, por tanto, en un cuestionario podemos descartar opciones mayores que el número original.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,1 0,1" linee="0,0 5,0 5,1 0,1 0,0;1,0 1,1;2,0 2,1;3,0 3,1;4,0 4,1" etichette="0.3,0.4,70;1.3,0.4,70;2.3,0.4,70;3.3,0.4,70;4.3,0.4,70;1.2,1.4,210 euros;5.3,0.4,350 euros" xmin=-0.5 xmax=7.5 ymin=-0.4 ymax=2 titolo="Cálculo de $\dfrac{3}{5}$ de $350$ euros. Se divide el total en $5$ partes de $70$ euros cada una y se toman $3$ de ellas"}
:::

:::teorema{#problemi-inversi titolo="Cálculo del total a partir de una parte"}
Si la parte es conocida y la pregunta pide el todo, invierte el cálculo. Dividir la parte dada por el numerador para obtener el valor de una parte igual, y multiplica por el denominador. Si $\dfrac{3}{8}$ de un número es igual a $45$, una acción vale $\dfrac{45}{3} = 15$, y, por tanto, el número es
$$
15 \cdot 8 = 120 .
$$
Dividiendo la parte dada por la fracción da el mismo resultado, es decir, $45 \cdot \dfrac{8}{3} = 120$.
:::

:::esempio{#frazione-del-resto titolo="Fracciones sucesivas"}
Cuando una fracción se aplica a lo que queda después de un gasto inicial, las dos fracciones se refieren a enteros diferentes, y multiplicamos las fracciones restantes. Un empleado gasta $\dfrac{1}{4}$ de una comprobación de pago en alquiler y $\dfrac{2}{3}$ del resto en otros gastos, dejando $400$ euros. Después del alquiler, $\dfrac{3}{4}$ del cheque de pago permanece, y los otros gastos dejan $\dfrac{1}{3}$ de eso, y, por tanto, el empleado tiene derecho a pagar el alquiler
$$
\frac{1}{3} \cdot \frac{3}{4} = \frac{1}{4}
$$
de la izquierda. Dado que $\dfrac{1}{4}$ de los cheques de pago son $400$ euros, el cheque de pago es $1\,600$ euros. En cambio, agregar $\dfrac{1}{4} + \dfrac{2}{3} = \dfrac{11}{12}$ daría una fracción restante de $\dfrac{1}{12}$ y una comprobación de pago de $4\,800$ euros, lo cual es incorrecto.
:::

## Decimales y redondeo

:::definizione{#numeri-decimali titolo="Decimales exactos y periódicos"}
En un decimal, las cifras después de la coma decimal representan décimas, centésimas, milésimas, y así sucesivamente. Dividir el numerador de una fracción por su denominador da un decimal de uno de dos tipos.

- Un decimal **exacto** tiene un número finito de cifras después de la coma decimal, como en $\dfrac{3}{8} = 0{,}375$. Esto sucede cuando los únicos factores primos posibles del denominador en términos más bajos son $2$ y $5$.
- Un decimal **periódico** contiene un grupo de cifras que se repite indefinidamente, como en $\dfrac{1}{3} = 0{,}333\ldots$, que se escribe $0.\overline{3}$, o en $\dfrac{7}{6} = 1{,}1666\ldots = 1{,}1\overline{6}$.

Para comparar dos decimales, compare sus partes enteras y luego las cifras después de la coma decimal uno a la vez desde la izquierda. Por ejemplo, $0{,}7 > 0{,}69$ porque las cifras de las décimas son $7$ y $6$, respectivamente, aunque $0{,}69$ tiene más cifras.
:::

:::teorema{#frazione-generatrice titolo="Conversión de un decimal periódico en fracción"}
En un decimal periódico, el grupo de cifras que se repite es el **período** y las cifras entre la coma decimal y el período forman el anteperíodo. En $1{,}1\overline{6}$, el período es $6$ y la parte no de repetición es $1$. Cada decimal que se repite equivale a una fracción. Esta **fracción generatriz** se puede hallar del siguiente modo.

- Para el numerador, escriba las cifras sin la coma decimal hasta el final del primer período, luego reste el número formado por las cifras que preceden a ese bloque.
- Para el denominador, escriba un $9$ para cada cifra en el período, seguido de un $0$ para cada cifra en la anteperíodo.

$$
0.\overline{45} = \frac{45}{99} = \frac{5}{11},
\qquad
2{,}1\overline{6} = \frac{216 - 21}{90} = \frac{195}{90} = \frac{13}{6} .
$$
La regla se cumple porque si $x = 0.\overline{45}$, entonces $100\,x = 45.\overline{45}$. La resta $x$ cancela las cifras decimales, y, por tanto, $99\,x = 45$.
:::

:::osservazione{#arrotondamento titolo="Redondeo y truncamiento"}
Para **redondear** un número a una posición dada, se observa la cifra siguiente. Si es $0$, $1$, $2$, $3$ o $4$, el última cifra retenido permanece igual. Si es $5$, $6$, $7$, $8$ o $9$, aumente el última cifra retenido en $1$. Suelta las cifras restantes. Redondeado a la décima más cercana, $3{,}47$ se convierte en $3{,}5$ porque su dígito centésimas es $7$. Redondeado a la centésima más cercana, $12{,}834$ se convierte en $12{,}83$. El **truncamiento** hace caer las cifras restantes sin cambiar el última cifra retenido, y, por tanto, $3{,}47$ truncados a décimas se convierte en $3{,}4$. El redondeo da el valor más cercano con el número de decimales solicitado.

::grafico{assi=0 uguale=1 linee="-0.6,0 10.8,0;10.4,0.2 10.8,0 10.4,-0.2;0,-0.25 0,0.25;1,-0.12 1,0.12;2,-0.12 2,0.12;3,-0.12 3,0.12;4,-0.12 4,0.12;5,-0.2 5,0.2;6,-0.12 6,0.12;7,-0.12 7,0.12;8,-0.12 8,0.12;9,-0.12 9,0.12;10,-0.25 10,0.25" punti="7,0,pieno" segmenti="7,0.6,10,0.6;0,1.2,7,1.2" etichette="-0.6,-0.8,3,40;4.4,-0.8,3,45;9.4,-0.8,3,50;6.5,-0.8,3,47;7.9,0.8,0,03;2.9,1.4,0,07" xmin=-1 xmax=11 ymin=-1.3 ymax=2 titolo="El número $3{,}47$ está a $0{,}03$ de $3{,}5$ y $0{,}07$ de $3{,}4$, por lo que redondea a $3{,}5$ a la décima más cercana."}

:::

## Potencias y notación científica

:::definizione{#potenze titolo="Potencia"}
La **potencia** $a^n$, donde $n$ es un número natural mayor que $1$, es el producto de $n$ factores iguales a $a$. El número $a$ es la **base** y el $n$ es el exponente. También definimos $a^1 = a$. Por ejemplo, $2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$ y $\left(\dfrac{2}{3}\right)^2 = \dfrac{4}{9}$. Por las reglas de los signos, una potencia con una base negativa es positiva si el exponente es par y negativo si es impar, y, por tanto, $(-2)^4 = 16$ y $(-2)^3 = -8$. La potencia $10^n$ se escribe como la cifra $1$ seguido de $n$ ceros, como en $10^6 = 1\,000\,000$.
:::

:::teorema{#proprieta-potenze titolo="Propiedades de las potencias"}
Para los exponentes no cero $a$ y $b$ $m$ y $n$, se mantienen las siguientes identidades:
$$
a^m \cdot a^n = a^{m+n},
\qquad
\frac{a^m}{a^n} = a^{m-n},
\qquad
(a^m)^n = a^{m \cdot n},
\qquad
a^n \cdot b^n = (a \cdot b)^n .
$$
Estas propiedades se derivan de la definición contando los factores. Por ejemplo, $2^3 \cdot 2^2$ es el producto de $3 + 2 = 5$ factores iguales a $2$. Nos permiten evaluar una expresión sin expandir los productos escribiendo primero las bases como potencias del mismo número:
$$
\frac{4^3 \cdot 2^5}{8^3} = \frac{2^6 \cdot 2^5}{2^9} = 2^{6 + 5 - 9} = 2^2 = 4 .
$$
:::

:::definizione{#esponente-negativo titolo="Exponente cero y exponentes negativos"}
Para el número $a \neq 0$ y el número natural $n$, define
$$
a^0 = 1,
\qquad
a^{-n} = \frac{1}{a^n} .
$$
Las dos definiciones se eligen de modo que la regla del cociente se mantenga para cada par de exponentes. Por ejemplo, $\dfrac{a^3}{a^3} = 1$, y la regla da $\dfrac{a^3}{a^3} = a^0$, y, por tanto, $a^0 = 1$. Para evaluar una potencia con un exponente negativo, tome el recíproco de la base, dando $2^{-3} = \dfrac{1}{8}$ y $\left(\dfrac{3}{5}\right)^{-2} = \left(\dfrac{5}{3}\right)^2 = \dfrac{25}{9}$. Las potencias negativas de $10$ se utilizan para escribir números pequeños como $10^{-3} = \dfrac{1}{1000} = 0{,}001$.

::grafico{f="2^x" punti="-2,0.25,pieno;-1,0.5,pieno;0,1,pieno;3,8,pieno" xmin=-3 xmax=4 ymin=0 ymax=18 etichette="-2.9,2.2,2⁻² = 0,25;-2.9,4.2,2⁻¹ = 0,5;1.6,10.5,2³ = 8" titolo="La gráfica de $2^x$ siempre está por encima del eje $x$. Tenemos $2^0 = 1$, y $2^{-n} = \dfrac{1}{2^n}$ es positivo, pero se hace cada vez más pequeño"}
:::

:::attenzione
- En la expresión $-3^2$, el exponente se aplica solo a $3$, y, por tanto, a $-3^2 = -9$, mientras que $(-3)^2 = 9$.
- La potencia de una suma *no* es la suma de las potencias: $(2 + 3)^2 = 25$, mientras que $2^2 + 3^2 = 13$.
- La suma de dos potencias con la misma base *no* se encuentra sumando los exponentes: $2^3 + 2^3 = 2 \cdot 2^3 = 2^4 = 16$, mientras que $2^6 = 64$.
- Un exponente negativo *no* hace que el resultado sea negativo: $2^{-3} = \dfrac{1}{8}$ es positivo.
:::

:::definizione{#notazione-scientifica titolo="Notación científica"}
Un número positivo se escribe en **notación científica** cuando tiene la forma $a \cdot 10^n$, donde $1 \leq a < 10$ y $n$ es un entero. Esta notación se utiliza para escribir y comparar números muy grandes o muy pequeños:
$$
45\,000\,000 = 4{,}5 \cdot 10^7,
\qquad
0{,}000\,32 = 3{,}2 \cdot 10^{-4} .
$$
El exponente da el número de lugares que la coma decimal mueve para obtener $a$. Es positivo si el punto se mueve hacia la izquierda, como lo hace con los números grandes, y negativo si se mueve hacia la derecha, como lo hace con los números menores que $1$. Para productos y cocientes, trabaje por separado con los coeficientes $a$ y las potencias de $10$, luego vuelva a poner el resultado en la forma con $1 \leq a < 10$:
$$
(3 \cdot 10^5) \cdot (4 \cdot 10^{-2}) = 12 \cdot 10^3 = 1{,}2 \cdot 10^4 .
$$
:::

:::osservazione{#ordine-di-grandezza titolo="Orden de magnitud"}
El **orden de magnitud** de un número es la potencia de $10$ que se aproxima a él. Una vez que el número se escribe como $a \cdot 10^n$, una convención de libro de texto común asigna el orden de magnitud $10^n$ si $a < 5$ y $10^{n+1}$ si $a \geq 5$. Por ejemplo, $2{,}5 \cdot 10^{-4}$ tiene un orden de magnitud $10^{-4}$, mientras que $7{,}8 \cdot 10^5$ tiene un orden de magnitud $10^6$. Algunos textos utilizan $\sqrt{10} \approx 3{,}16$ como límite en lugar de $5$, y, por tanto, las dos convenciones dan resultados diferentes para $a$ entre $3{,}16$ y $5$. El orden de magnitud ayuda a estimar un resultado y eliminar las opciones que difieren de él en un factor de $10$ o $100$.
:::

## Raíces cuadradas y cúbicas

:::definizione{#radici titolo="Raíz cuadrada y raíz cúbica"}
La **raíz cuadrada** de un número $a \geq 0$ es el número $\sqrt{a} \geq 0$ cuyo cuadrado es $a$. Por ejemplo, $\sqrt{49} = 7$ porque $7^2 = 49$. El número $a$ bajo el signo radical es el radicando. La raíz cuadrada de un número negativo no está definida en los números reales porque cada cuadrado es al menos cero. La **raíz cúbica** $\sqrt[3]{a}$ es el número cuyo cubo es $a$ y se define por cada $a$. Se tiene $\sqrt[3]{64} = 4$ y $\sqrt[3]{-8} = -2$ porque $(-2)^3 = -8$. Conocer los cuadrados $1, 4, 9, \ldots, 196, 225$ de los números del $1$ al $15$ y los cubos $1, 8, 27, 64, 125, 216, 343, 512, 729, 1000$ de los números del $1$ al $10$ hace que muchas raíces sean fáciles de calcular mentalmente. El número $\sqrt{2} = 1{,}4142\ldots$ tiene infinitamente muchos cifras decimales no repetitivos y, por tanto, no es racional.
:::

:::teorema{#proprieta-radici titolo="Propiedades de las raíces"}
Para $a \geq 0$ y $b > 0$, se mantienen las siguientes identidades:
$$
\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b},
\qquad
\sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}} .
$$
Se mantienen porque los dos lados son números no negativos con el mismo cuadrado. Estas propiedades permiten **simplificar** un radical extrayendo los factores que son cuadrados perfectos:
$$
\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt{2},
\qquad
\sqrt{0{,}0009} = \sqrt{\frac{9}{10\,000}} = \frac{3}{100} = 0{,}03 .
$$
Los radicales con el mismoradicado pueden añadirse sumando sus coeficientes, y por tanto$\sqrt{8} + \sqrt{18} = 2\sqrt{2} + 3\sqrt{2} = 5\sqrt{2}$. Para eliminar un radical del denominador, multiplique el numerador y el denominador por ese radical, como en $\dfrac{6}{\sqrt{3}} = \dfrac{6\sqrt{3}}{3} = 2\sqrt{3}$.
:::

:::attenzione
La raíz cuadrada de una suma *no* es la suma de las raíces cuadradas. Por ejemplo, $\sqrt{9 + 16} = \sqrt{25} = 5$, mientras que $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$.
:::

:::esempio{#stima-radici titolo="Estimación de una raíz cuadrada"}
Si el radicando no es un cuadrado perfecto, los cuadrados perfectos cercanos localizan su raíz cuadrada entre dos enteros consecutivos. Dado que $9 < 12 < 16$, se sigue que $3 < \sqrt{12} < 4$. Dado que $3{,}5^2 = 12{,}25$ es también mayor que $12$, se deduce que $\sqrt{12} < 3{,}5$. El valor es $\sqrt{12} \approx 3{,}46$.

::grafico{f="sqrt(x)" punti="4,2,pieno;9,3,pieno;16,4,pieno;12,3.4641,pieno" segmenti="12,0,12,3.4641;0,3.4641,12,3.4641;9,0,9,3;16,0,16,4" xmin=-2 xmax=18 ymin=-1 ymax=5 titolo="Puesto que $\sqrt{9} = 3$ y $\sqrt{16} = 4$, el valor $\sqrt{12} \approx 3{,}46$ se encuentra entre $3$ y $4$"}

:::

## Métodos rápidos para preguntas de opción múltiple

:::osservazione{#metodi-rapidi titolo="Comprobaciones rápidas de un resultado"}
Las decisiones equivocadas en las preguntas aritméticas generalmente surgen de errores comunes. Unos pocos controles pueden identificarlos sin trabajar a través de todo el cálculo.

- **Estimación**: redondea los números y calcula mentalmente. Por ejemplo, $\dfrac{4{,}02 \cdot 59{,}7}{0{,}298}$ es aproximadamente $\dfrac{4 \cdot 60}{0{,}3} = 800$, y, por tanto, podemos descartar opciones que difieran de $800$ en un factor de $10$.
- **Última cifra**. La última cifra de un producto depende únicamente de las últimas cifras de sus factores. El producto $37 \cdot 48$ termina en $6$ porque $7 \cdot 8 = 56$, y, por tanto, de las elecciones $1\,774$, $1\,776$ y $1\,778$, la correcta es $1\,776$.
- **Signo y magnitud**. El producto de tres números negativos es negativo, una fracción propia de un número positivo es menor que ese número, el mínimo común múltiplo no es menor que ninguno de los números dados y el máximo común divisor no es mayor que ninguno de ellos.

Las criterios de divisibilidad proporcionan una comprobación más. El producto $27 \cdot 43$ es un múltiplo de $9$, y, por tanto, la suma de las cifras del resultado $1\,161$ debe ser también, y de hecho la suma es $9$.
:::

:::osservazione{#frazioni-e-decimali-noti titolo="Fracciones y decimales de uso habitual"}
Algunas fracciones aparecen con frecuencia en preguntas de opción múltiple. Reconocer sus equivalentes decimales permite compararlos y agregarlos mentalmente:
$$
\frac{1}{2} = 0{,}5,
\qquad
\frac{1}{4} = 0{,}25,
\qquad
\frac{1}{5} = 0{,}2,
\qquad
\frac{1}{8} = 0{,}125,
\qquad
\frac{1}{3} = 0.\overline{3},
\qquad
\frac{1}{6} = 0{,}1\overline{6},
\qquad
\frac{1}{9} = 0.\overline{1} .
$$
Para comparar $\dfrac{5}{8}$ y $\dfrac{2}{3}$, obsérvese que $\dfrac{5}{8} = 0{,}625$ y $\dfrac{2}{3} = 0.\overline{6}$, y, por tanto, $\dfrac{2}{3}$, es mayor.
:::
