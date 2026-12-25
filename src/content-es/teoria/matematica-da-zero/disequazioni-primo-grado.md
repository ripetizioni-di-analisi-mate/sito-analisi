---
titolo: "Inecuaciones de primer grado"
sommario: "Qué son las desigualdades numéricas y las inecuaciones con una incógnita, cómo se representan sus soluciones en la recta numérica y mediante intervalos y cómo se resuelven inecuaciones de primer grado, sistemas, inecuaciones con productos o cocientes y problemas en los que se pide una cantidad mínima."
---

## Desigualdades y sus propiedades

:::definizione{#disuguaglianza titolo="Desigualdad numérica"}
Una **desigualdad** es una afirmación que compara dos números e indica cuál es más pequeño. Se utilizan cuatro símbolos:

- $a < b$ se lee como "$a$ es menor que $b$";
- $a > b$ se lee como "$a$ es mayor que $b$";
- $a \leq b$ se lee como "$a$ es menor o igual que $b$", es decir, $a < b$ o $a = b$;
- $a \geq b$ se lee como “$a$ es mayor o igual que $b$”, es decir, $a > b$ o $a = b$.

El extremo puntiagudo del símbolo está orientado hacia el número más pequeño. La orientación del símbolo se denomina **sentido** de la desigualdad. Por ejemplo, $3 < 7$ y $7 > 3$ dicen lo mismo. La afirmación $4 \leq 4$ es verdadera porque $4 = 4$, mientras que $4 < 4$ es falsa.

El número $a$ es menor que $b$ exactamente cuando la diferencia $b - a$ es positiva. Por ejemplo, $2 < 5$ porque $5 - 2 = 3$ es positivo, y $-5 < -2$ porque $-2 - (-5) = -2 + 5 = 3$ es positivo. Esta interpretación mediante una diferencia permite justificar las propiedades de las desigualdades.
:::

:::osservazione{#retta-orientata-ordine titolo="Orden en la recta numérica"}
En la recta numérica introducida en el capítulo sobre enteros, la flecha apunta de izquierda a derecha. De dos números, el **mayor** es el que está más a la derecha. Por tanto, cada número negativo es menor que cada número positivo, y de dos números negativos el mayor es más cercano a cero. Por ejemplo, $-2 > -5$, del mismo modo que una temperatura de $-2$ grados es mayor que una de $-5$ grados.

::grafico{assi=0 uguale=1 linee="-6.2,0 6.2,0;5.9,0.15 6.2,0 5.9,-0.15;-6,-0.1 -6,0.1;-5,-0.1 -5,0.1;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1" punti="-5,0,pieno;-2,0,pieno;2,0,pieno;5,0,pieno" etichette="-6.16,-0.5,−6;-5.16,-0.5,−5;-4.16,-0.5,−4;-3.16,-0.5,−3;-2.16,-0.5,−2;-1.16,-0.5,−1;-0.08,-0.5,0;0.92,-0.5,1;1.92,-0.5,2;2.92,-0.5,3;3.92,-0.5,4;4.92,-0.5,5;5.92,-0.5,6" xmin=-6.6 xmax=6.6 ymin=-0.8 ymax=0.6 titolo="En la recta numérica, el número situado más a la derecha es el mayor, por lo que $-5 < -2 < 2 < 5$"}

:::

:::richiamo{titolo="Regla de los signos"}
El producto de dos números distintos de cero es positivo si los números tienen el mismo signo y negativo si tienen signos diferentes. Lo mismo ocurre con el cociente.
:::

::::teorema{#proprieta-disuguaglianze titolo="Propiedades de las desigualdades"}
Sean $a$ y $b$ dos números tales que $a < b$ y sea $c$ un número cualquiera.

- Sumar $c$ a ambos números o restarlo de ambos deja el sentido sin cambios: $a + c < b + c$ y $a - c < b - c$. Por ejemplo, de $2 < 5$ el resultado es $2 + 10 < 5 + 10$, es decir, $12 < 15$.
- Si $c$ es *positivo*, multiplicar o dividir ambos números por $c$ deja el sentido sin cambios: $a \cdot c < b \cdot c$. Por ejemplo, si se parte de $2 < 5$ y se multiplica por $3$, se obtiene $6 < 15$.
- Si $c$ es *negativo*, al multiplicar o dividir ambos números por $c$ se **invierte** el sentido de la desigualdad y se obtiene $a \cdot c > b \cdot c$. Por ejemplo, si se parte de $2 < 5$ y se multiplica por $-3$, se obtiene $-6 > -15$.

Las mismas propiedades se mantienen para los símbolos $>$, $\leq$ y $\geq$. Invertir el sentido significa intercambiar $<$ con $>$ y $\leq$ con $\geq$. Todos los cálculos con desigualdades se basan en estas propiedades.

:::dimostrazione
La idea es examinar la diferencia entre el número más grande y el más pequeño. Dado que $a < b$, la diferencia $b - a$ es positiva.

Por otra parte, se calcula $(b + c) - (a + c) = b - a$. La diferencia es positiva, por lo que $a + c < b + c$. Usando números, $(5 + 10) - (2 + 10) = 15 - 12 = 3$, que es precisamente $5 - 2$.

En el caso de la multiplicación se calcula $b \cdot c - a \cdot c = c \cdot (b - a)$, donde se ha extraído el factor común $c$ mediante la propiedad distributiva. El factor $b - a$ es positivo.

- Si $c$ es positivo, el producto $c \cdot (b - a)$ tiene dos factores positivos y es positivo por la regla de los signos. Por tanto $a \cdot c < b \cdot c$. Con $a = 2$, $b = 5$ y $c = 3$, se deduce que $15 - 6 = 9 = 3 \cdot 3$, que es positivo.
- Si $c$ es negativo, el producto $c \cdot (b - a)$ tiene un factor negativo y un factor positivo, por lo que es negativo por la regla de los signos. La diferencia $b \cdot c - a \cdot c$ es por tanto negativa, por lo que $b \cdot c < a \cdot c$, es decir, $a \cdot c > b \cdot c$. Con $a = 2$, $b = 5$ y $c = -3$, se obtiene $-15 - (-6) = -9 = -3 \cdot 3$, que es negativo.

Dividir entre $c$ es equivalente a multiplicar por su recíproco $\dfrac{1}{c}$, que tiene el mismo signo que $c$, por lo que las mismas conclusiones se mantienen para la división.
:::
::::

:::attenzione
La multiplicación por un número negativo nos obliga a invertir el sentido de la desigualdad. Si se parte de $2 < 5$ y se multiplica por $-1$ sin invertir el sentido, se obtiene $-2 < -5$, que es falso. En efecto, en la recta numérica $-2$ está a la derecha de $-5$, por lo que $-2 > -5$.
:::

## Inecuaciones e intervalos

:::definizione{#disequazione titolo="Inecuaciones con una incógnita y sus soluciones"}
Una **inecuación con una incógnita** compara dos expresiones en las que aparece un número desconocido, representado por $x$. Como en una ecuación, la expresión a la izquierda del símbolo se llama el primer miembro y la expresión a la derecha se llama el segundo miembro. Una **solución** de la inecuación es un número que, al sustituirse en lugar de $x$, hace que la desigualdad se cumpla. **Resolver** una inecuación es encontrar todas sus soluciones.

Por ejemplo, considere varios valores en $2x - 1 > 5$.

- Cuando $x = 4$, el resultado es $2 \cdot 4 - 1 = 7$, y $7 > 5$ es verdadero, por lo que $4$ es una solución.
- Cuando $x = 3$, el resultado es $2 \cdot 3 - 1 = 5$, y $5 > 5$ es falso, por lo que se excluye $3$.
- Cuando $x = 0$, el resultado es $-1$, y $-1 > 5$ es falso.

Las soluciones son todos los números mayores que $3$, incluyendo decimales como $3{,}1$ o $3{,}001$. Las soluciones se escriben como $x > 3$. A diferencia de una ecuación lineal, que por lo general tiene una sola solución, una inecuación por lo general tiene un número infinito de soluciones.
:::

:::definizione{#intervalli titolo="Intervalos"}
El conjunto de soluciones de una inecuación suele ser un **intervalo**, es decir, una parte de la recta numérica. Un intervalo se indica mediante sus dos extremos, escritos entre corchetes o paréntesis.

- Un *corchete* indica que el extremo pertenece al intervalo, es decir, que está incluido. En la recta numérica se dibuja un punto relleno.
- Un *paréntesis* indica que el extremo está excluido. En la recta numérica se dibuja un círculo abierto.
- El símbolo $+\infty$, leído como “infinito positivo”, indica que el intervalo se extiende indefinidamente hacia la derecha. El símbolo $-\infty$, “infinito negativo”, indica que se extiende a la izquierda. Estos símbolos indican direcciones y no son números, por lo que siempre toman paréntesis.

| inequality | interval |
| --- | --- |
| $x > a$ | $(a, +\infty)$ |
| $x \geq a$ | $[a, +\infty)$ |
| $x < a$ | $(-\infty, a)$ |
| $x \leq a$ | $(-\infty, a]$ |
| $a < x < b$ | $(a, b)$ |
| $a \leq x \leq b$ | $[a, b]$ |
| $a < x \leq b$ | $(a, b]$ |

Por ejemplo, las soluciones de $2x - 1 > 5$ son $x > 3$, es decir, el intervalo $(3, +\infty)$. La notación $-1 < x \leq 3$ se denomina doble desigualdad y representa los números mayores que $-1$ y menores o iguales que $3$.
:::

:::esempio{titolo="Intervalos en la recta numérica"}
Las soluciones $x > 2$ forman el intervalo $(2, +\infty)$. Se sombrea la parte de la recta situada a la derecha de $2$ y se marca $2$ con un círculo abierto porque $2 > 2$ es falso.

::grafico{assi=0 uguale=1 linee="-4.6,0 6.6,0;6.3,0.15 6.6,0 6.3,-0.15;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1" area="0.18;0;2;6.5" punti="2,0,vuoto" etichette="-4.16,-0.5,−4;-3.16,-0.5,−3;-2.16,-0.5,−2;-1.16,-0.5,−1;-0.08,-0.5,0;0.92,-0.5,1;1.92,-0.5,2;2.92,-0.5,3;3.92,-0.5,4;4.92,-0.5,5;5.92,-0.5,6" xmin=-5 xmax=7 ymin=-0.8 ymax=0.6 titolo="Las soluciones de $x > 2$ forman el intervalo $(2, +\infty)$. El círculo abierto indica que $2$ está excluido"}

La doble desigualdad $-1 < x \leq 3$ corresponde al intervalo $(-1, 3]$. El número $-1$ está excluido y $3$ está incluido. Por ejemplo, $0$ y $2{,}5$ pertenecen al intervalo, mientras que $-1$ y $4$ se encuentran fuera de él.

::grafico{assi=0 uguale=1 linee="-4.6,0 6.6,0;6.3,0.15 6.6,0 6.3,-0.15;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1" area="0.18;0;-1;3" punti="-1,0,vuoto;3,0,pieno" etichette="-4.16,-0.5,−4;-3.16,-0.5,−3;-2.16,-0.5,−2;-1.16,-0.5,−1;-0.08,-0.5,0;0.92,-0.5,1;1.92,-0.5,2;2.92,-0.5,3;3.92,-0.5,4;4.92,-0.5,5;5.92,-0.5,6" xmin=-5 xmax=7 ymin=-0.8 ymax=0.6 titolo="El intervalo $(-1, 3]$ contiene los números comprendidos entre $-1$, excluido, y $3$, incluido"}

:::

## Principios de equivalencia

:::definizione{#disequazioni-equivalenti titolo="Inecuaciones equivalentes"}
Dos inecuaciones son **equivalentes** si tienen las mismas soluciones. Por ejemplo, $2x > 6$ y $x > 3$ son equivalentes. Una inecuación se resuelve transformándola sucesivamente en inecuaciones equivalentes más sencillas hasta llegar a una expresión como $x > 3$, que permite leer directamente las soluciones.
:::

:::richiamo{titolo="Principios de equivalencia de las ecuaciones"}
Sumar o restar el mismo número o expresión en ambos miembros de una ecuación da una ecuación equivalente. Multiplicar o dividir ambos miembros por el mismo número distinto de cero da una ecuación equivalente.
:::

:::teorema{#principi-equivalenza titolo="Principios de equivalencia de las inecuaciones"}
- **Primer principio.** Al sumar o restar el mismo número o la misma expresión en ambos miembros se obtiene una inecuación equivalente con el mismo sentido. De aquí se deduce que se puede *transponer* un término de un miembro al otro cambiando su signo.
- **Segundo principio.** Al multiplicar o dividir ambos miembros por el mismo número *positivo* se obtiene una inecuación equivalente con el mismo sentido. Al multiplicar o dividir por el mismo número *negativo* se obtiene una inecuación equivalente de sentido contrario.

Ambos principios se deducen de las propiedades de las desigualdades numéricas porque, para cada valor de $x$, los dos miembros son números. La única diferencia de los principios para ecuaciones se refiere al signo del multiplicador.

Por ejemplo, en $x + 7 < 3$ se pasa $7$ al segundo miembro y se obtiene $x < 3 - 7$, es decir, $x < -4$. En $-2x < 8$, se dividen ambos miembros entre $-2$, que es negativo, por lo que se invierte el sentido de la desigualdad y el resultado es $x > -4$.
:::

:::esempio{titolo="Comprobación con un número"}
Las soluciones de $-2x < 8$ son $x > -4$, es decir, el intervalo $(-4, +\infty)$. El número $0$ pertenece al intervalo, y de hecho $-2 \cdot 0 = 0$ y $0 < 8$ es verdadero. El número $-5$ se encuentra fuera del intervalo, y de hecho $-2 \cdot (-5) = 10$ y $10 < 8$ es falso. Probar un número dentro del intervalo y uno fuera es una forma rápida de verificar el sentido.
:::

:::attenzione
Dividir $-2x < 8$ por $-2$ sin invertir el sentido de la inecuación daría $x < -4$, lo cual es incorrecto. El número $-5$ satisface $x < -4$, pero cuando $x = -5$ la inecuación original se convierte en $10 < 8$, lo cual es falso.
:::

## Inecuaciones polinómicas de primer grado

:::definizione{#disequazione-primo-grado titolo="Inecuación polinómica de primer grado"}
En este capítulo, una inecuación se denomina **polinómica** si la incógnita no aparece en ningún denominador. Es **lineal** si, después de simplificar y transponer términos, se puede escribir en la forma
$$
a x > b ,
$$
o con $<$, $\geq$ o $\leq$, donde $a$ y $b$ son números y $a$ es distinto de cero. El número $a$ se llama **coeficiente** de $x$. Por ejemplo, $3x - 5 < x + 1$ se convierte en $2x < 6$, con $a = 2$ y $b = 6$, y sus soluciones son $x < 3$.
:::

:::osservazione{#metodo-risoluzione titolo="Cómo resolver una inecuación de primer grado"}
Para resolver una inecuación polinómica de primer grado se siguen los pasos que se indican a continuación. En cada paso se obtiene una inecuación equivalente.

1. Desarrollar los productos mediante la propiedad distributiva y las identidades notables.
2. Si hay fracciones con denominadores numéricos, multiplicar ambos miembros por el mínimo común múltiplo de los denominadores. Este número es positivo y, por tanto, el sentido se mantiene.
3. Pasar los términos que contienen $x$ al primer miembro y los números al segundo, cambiándoles el signo.
4. Combinar términos semejantes para obtener $a x > b$.
5. Dividir ambos miembros por $a$. Si $a$ es positivo, el sentido se mantiene. Si $a$ es negativo, el sentido se invierte.

Por último, escribir las soluciones como una desigualdad y en notación de intervalos.
:::

:::esempio{titolo="Dos inecuaciones con productos"}
Se resuelve $3(x - 1) > x + 5$. El desarrollo del producto da $3x - 3 > x + 5$. Trasladar $x$ al primer miembro y $-3$ al segundo miembro da $3x - x > 5 + 3$, es decir, $2x > 8$. El coeficiente $2$ es positivo, por lo que al dividir entre $2$ se conserva el sentido, y las soluciones son $x > 4$, es decir, $(4, +\infty)$.

Se resuelve $5 - 3x \geq x - 7$. Al transponer los términos se obtiene $-3x - x \geq -7 - 5$, es decir, $-4x \geq -12$. El coeficiente $-4$ es negativo, por lo que al dividir entre $-4$ se invierte el sentido de la desigualdad:
$$
x \leq \frac{-12}{-4} , \qquad \text{es decir} \qquad x \leq 3 .
$$
Las soluciones son $x \leq 3$, es decir, el intervalo $(-\infty, 3]$. Como comprobación, cuando $x = 3$ los dos miembros son iguales a $5 - 9 = -4$ y $3 - 7 = -4$, y $-4 \geq -4$ es verdadero.
:::

:::esempio{#disequazioni-con-frazioni titolo="Inecuación con fracciones"}
Se resuelve
$$
\frac{x}{3} - \frac{x - 1}{2} < \frac{1}{6} .
$$
El mínimo común múltiplo de los denominadores $3$, $2$ y $6$ es $6$. Se multiplican ambos miembros por $6$, que es positivo, por lo que el sentido se mantiene:
$$
\begin{aligned}
6 \cdot \frac{x}{3} - 6 \cdot \frac{x - 1}{2} &< 6 \cdot \frac{1}{6} \\[6pt]
2x - 3(x - 1) &< 1 \\[6pt]
2x - 3x + 3 &< 1 \\[6pt]
-x &< -2 .
\end{aligned}
$$
Multiplicar por $-1$ invierte el sentido de la inecuación, por lo que las soluciones son $x > 2$, es decir, $(2, +\infty)$.
:::

:::attenzione
Un signo menos antes de una fracción cambia el signo de *cada* término en su numerador. En el ejemplo, $-3(x - 1)$ es igual a $-3x + 3$. Escribir $-3x - 3$ daría $-x < 4$, es decir, $x > -4$, lo cual es incorrecto. De hecho, $0$ satisface $x > -4$, pero cuando $x = 0$ el primer miembro de la inecuación original es igual a $0 - \dfrac{-1}{2} = \dfrac{1}{2}$, y $\dfrac{1}{2} < \dfrac{1}{6}$ es falso.
:::

## Inecuaciones que siempre se cumplen o que nunca se cumplen

:::teorema{#sempre-mai-verificate titolo="Inecuaciones con coeficiente nulo"}
A veces se anulan los términos que contienen $x$ y la inecuación se reduce a $0 \cdot x > b$ o a la correspondiente desigualdad con $<$, $\geq$ o $\leq$. El primer miembro es igual a $0$ para cada valor de $x$, dejando una comparación entre dos números.

- Si la comparación es verdadera, cada número es una solución. La inecuación **se cumple siempre** y sus soluciones son todos los números reales, es decir, el conjunto $\mathbb{R}$.
- Si la comparación es falsa, ningún número es una solución. La inecuación **no se cumple nunca** y su conjunto de soluciones es el conjunto vacío, que se representa por $\emptyset$.

Por ejemplo, $0 \cdot x > -5$ es siempre verdadero porque $0 > -5$ es verdadero. La inecuación $0 \cdot x < -5$ nunca es verdadera porque $0 < -5$ es falsa. Estos casos corresponden a las identidades y ecuaciones incompatibles del capítulo sobre ecuaciones lineales.
:::

:::esempio{titolo="Comparación de tres casos"}
En $2(x + 3) > 2x + 1$, el desarrollo del producto da $2x + 6 > 2x + 1$. Al transponer los términos se obtiene $2x - 2x > 1 - 6$, es decir, $0 \cdot x > -5$. La comparación $0 > -5$ es verdadera, por lo que la inecuación **se cumple siempre**. En efecto, el primer miembro supera al segundo en $5$ para todo $x$.

En $3x - 2(x - 1) \geq x + 2$, el primer miembro se convierte en $3x - 2x + 2 = x + 2$, por lo que la inecuación es $x + 2 \geq x + 2$, es decir, $0 \cdot x \geq 0$. La comparación $0 \geq 0$ es verdadera, por lo que la desigualdad es siempre verdadera.

Con el símbolo $>$ en lugar de $\geq$, la inecuación $3x - 2(x - 1) > x + 2$ se convierte en $0 \cdot x > 0$. La comparación $0 > 0$ es falsa, por lo que la inecuación **no se cumple nunca** y su conjunto de soluciones es $\emptyset$.
:::

## Sistemas de inecuaciones

:::definizione{#sistema-disequazioni titolo="Sistema de inecuaciones"}
Un **sistema de inecuaciones** consiste en dos o más inecuaciones en la misma incógnita que deben ser satisfechas *simultáneamente*. Se escribe con una llave:
$$
\begin{cases}
x - 2 > 0 \\
2x \leq 10
\end{cases}
$$
Las soluciones del sistema son los números que satisfacen *todas* las inecuaciones. Por ejemplo, $3$ es una solución porque $3 - 2 = 1 > 0$ y $2 \cdot 3 = 6 \leq 10$. El número $7$ cumple la primera inecuación y no la segunda, porque $14 \leq 10$ es falso. Por tanto, queda excluido. Los sistemas son útiles cuando un problema impone varias condiciones a la vez, por ejemplo, cuando el gasto debe exceder una cierta cantidad y mantenerse dentro de un presupuesto.
:::

:::osservazione{#schema-sistema titolo="Representación gráfica de un sistema"}
Para resolver un sistema se resuelve cada inecuación por separado y después se buscan los números comunes a todos los conjuntos de soluciones. En el sistema anterior, la primera inecuación da $x > 2$, y dividir la segunda por $2$ da $x \leq 5$. Por encima de la recta numérica se traza una línea por cada inecuación, sobre su conjunto de soluciones. Las soluciones del sistema corresponden al tramo donde coinciden *todas* las líneas, por lo que se obtiene $2 < x \leq 5$, es decir, el intervalo $(2, 5]$.

::grafico{assi=0 uguale=1 linee="-5.6,0 7.6,0;7.3,0.15 7.6,0 7.3,-0.15;2,0.5 7.6,0.5;-3,0.9 5,0.9;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1;7,-0.1 7,0.1" area="1.1;0;2;5" segmenti="2,0,2,0.5;5,0,5,0.9" punti="2,0.5,vuoto;5,0.9,pieno;2,0,vuoto;5,0,pieno" etichette="-5.6,0.42,x > 2;-5.6,0.82,x ≤ 5;-2.16,-0.5,−2;-1.16,-0.5,−1;-0.08,-0.5,0;0.92,-0.5,1;1.92,-0.5,2;2.92,-0.5,3;3.92,-0.5,4;4.92,-0.5,5;5.92,-0.5,6;6.92,-0.5,7" xmin=-6 xmax=8 ymin=-0.8 ymax=1.4 titolo="La representación gráfica del sistema muestra que las soluciones de $x > 2$ y las de $x \leq 5$ tienen en común el intervalo $(2, 5]$"}

:::

:::esempio{titolo="Un sistema sin solución"}
En el sistema
$$
\begin{cases}
x > 4 \\
x < 2
\end{cases}
$$
Las soluciones de la primera inecuación son los números a la derecha de $4$, y los de la segunda son los números a la izquierda de $2$. Las dos rectas no se superponen en ninguna parte del gráfico, por lo que el sistema no tiene soluciones y su conjunto de soluciones es $\emptyset$.

::grafico{assi=0 uguale=1 linee="-5.6,0 7.6,0;7.3,0.15 7.6,0 7.3,-0.15;4,0.5 7.6,0.5;-3,0.9 2,0.9;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1;7,-0.1 7,0.1" segmenti="4,0,4,0.5;2,0,2,0.9" punti="4,0.5,vuoto;2,0.9,vuoto" etichette="-5.6,0.42,x > 4;-5.6,0.82,x < 2;-2.16,-0.5,−2;-1.16,-0.5,−1;-0.08,-0.5,0;0.92,-0.5,1;1.92,-0.5,2;2.92,-0.5,3;3.92,-0.5,4;4.92,-0.5,5;5.92,-0.5,6;6.92,-0.5,7" xmin=-6 xmax=8 ymin=-0.8 ymax=1.4 titolo="Las soluciones de $x > 4$ y las de $x < 2$ no tienen ningún número en común, por lo que el sistema no tiene solución"}

Lo mismo sucede cuando una inecuación nunca es cierta. Si una inecuación es siempre cierta, cada número la satisface, por lo que las soluciones del sistema son las de las inecuaciones restantes.
:::

## Signo de un producto e inecuaciones racionales

:::teorema{#segno-primo-grado titolo="Signo de una expresión de primer grado"}
Una expresión como $2x - 6$ cambia de signo en un solo punto, donde es igual a cero. Los números para los que la expresión es positiva resuelven la inecuación $2x - 6 > 0$, es decir, $x > 3$. Por tanto $2x - 6$ es:

- positivo para $x > 3$, por ejemplo, cuando $x = 4$ es igual a $2$;
- cero para $x = 3$;
- negativo para $x < 3$, por ejemplo, cuando $x = 0$ es igual a $-6$.

::grafico{assi=0 uguale=1 linee="-2.6,0 6.6,0;6.3,0.15 6.6,0 6.3,-0.15;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1" punti="3,0,pieno" etichette="-1.3,0.35,−   −   −   −;4.1,0.35,+   +   +;-2.16,-0.5,−2;-1.16,-0.5,−1;-0.08,-0.5,0;0.92,-0.5,1;1.92,-0.5,2;2.92,-0.5,3;3.92,-0.5,4;4.92,-0.5,5;5.92,-0.5,6" xmin=-3 xmax=7 ymin=-0.8 ymax=0.7 titolo="El signo de $2x - 6$ es negativo a la izquierda de $3$ y positivo a la derecha. En $3$, la expresión vale cero"}

Igualmente, $4 - 2x > 0$ da $-2x > -4$, es decir, $x < 2$, por lo que $4 - 2x$ es positivo para $x < 2$ y negativo para $x > 2$. Cuando el coeficiente de $x$ es negativo, la expresión es positiva a la izquierda de su cero.
:::

:::teorema{#segno-prodotto titolo="Signo de un producto de dos factores"}
Por la regla de los signos, el producto de dos factores es:

- positivo cuando los dos factores tienen el mismo signo;
- negativo cuando los dos factores tienen signos diferentes;
- cero cuando al menos uno de los dos factores es cero.

Esta regla permite resolver inecuaciones como $(x - 1)(x + 3) > 0$ sin desarrollar el producto. Por ejemplo, cuando $x = 2$, los factores son $1$ y $5$, ambos positivos, y el producto $5$ es positivo. Cuando $x = 0$, los factores son $-1$ y $3$, y el producto $-3$ es negativo.
:::

:::definizione{#schema-dei-segni titolo="Tabla de signos"}
Una **tabla de signos** indica el signo de cada factor y el del producto. Se hallan los valores que anulan cada factor. Estos números dividen la recta numérica en intervalos. La tabla tiene una fila para cada factor y una columna para cada intervalo. La última fila muestra el signo del producto, obtenido usando la regla de los signos.

Para $(x - 1)(x + 3) > 0$, el factor $x - 1$ es positivo para $x > 1$ y el factor $x + 3$ es positivo para $x > -3$. Los números $-3$ y $1$ dividen la recta numérica en tres intervalos:
$$
\begin{array}{c|ccc}
 & x < -3 & -3 < x < 1 & x > 1 \\ \hline
x - 1 & - & - & + \\
x + 3 & - & + & + \\ \hline
(x - 1)(x + 3) & + & - & +
\end{array}
$$
El producto es positivo en el primer y tercer intervalo, por lo que las soluciones son $x < -3$ o $x > 1$. El símbolo es $>$, por lo que se excluyen los números $-3$ y $1$, donde el producto es cero. Con el símbolo $\geq$, se incluirían.

::grafico{assi=0 uguale=1 linee="-5.6,0 4.6,0;4.3,0.15 4.6,0 4.3,-0.15;-5,-0.1 -5,0.1;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1" area="0.18;0;-5.6;-3|0.18;0;1;4.5" punti="-3,0,vuoto;1,0,vuoto" etichette="-5.16,-0.5,−5;-4.16,-0.5,−4;-3.16,-0.5,−3;-2.16,-0.5,−2;-1.16,-0.5,−1;-0.08,-0.5,0;0.92,-0.5,1;1.92,-0.5,2;2.92,-0.5,3;3.92,-0.5,4" xmin=-6 xmax=5 ymin=-0.8 ymax=0.6 titolo="Las soluciones de $(x - 1)(x + 3) > 0$ son los valores que cumplen $x < -3$ o $x > 1$. Los números $-3$ y $1$ quedan excluidos"}

:::

:::definizione{#disequazioni-fratte titolo="Inecuación racional"}
En este capítulo, una inecuación se denomina **racional** si la incógnita aparece en el denominador, como en
$$
\frac{x - 2}{x + 1} \geq 0 .
$$
Una fracción se define solo si su denominador es distinto de cero. La **restricción del dominio** es, por tanto, $x + 1 \neq 0$, es decir, $x \neq -1$. El signo de un cociente sigue la misma regla que el de un producto, por lo que se utiliza una tabla de signos con una fila para el numerador y otra para el denominador.

El numerador $x - 2$ es positivo para $x > 2$ y el denominador $x + 1$ es positivo para $x > -1$:
$$
\begin{array}{c|ccc}
 & x < -1 & -1 < x < 2 & x > 2 \\ \hline
x - 2 & - & - & + \\
x + 1 & - & + & + \\ \hline
\dfrac{x - 2}{x + 1} & + & - & +
\end{array}
$$
El cociente es positivo para $x < -1$ y para $x > 2$. Es cero en $x = 2$, que se incluye porque el símbolo es $\geq$. El número $-1$ se excluye por la restricción del dominio. Por tanto, las soluciones son $x < -1$ o $x \geq 2$.

::grafico{assi=0 uguale=1 linee="-4.6,0 5.6,0;5.3,0.15 5.6,0 5.3,-0.15;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1" area="0.18;0;-4.6;-1|0.18;0;2;5.5" punti="-1,0,vuoto;2,0,pieno" etichette="-4.16,-0.5,−4;-3.16,-0.5,−3;-2.16,-0.5,−2;-1.16,-0.5,−1;-0.08,-0.5,0;0.92,-0.5,1;1.92,-0.5,2;2.92,-0.5,3;3.92,-0.5,4;4.92,-0.5,5" xmin=-5 xmax=6 ymin=-0.8 ymax=0.6 titolo="Las soluciones de $\dfrac{x - 2}{x + 1} \geq 0$ son los valores que cumplen $x < -1$ o $x \geq 2$. Se excluye el número $-1$ porque anula el denominador"}

:::

:::attenzione
En una inecuación racional no se puede multiplicar directamente por el denominador, ya que su signo varía con $x$ y se desconoce si hay que invertir el sentido de la desigualdad. Multiplicar $\dfrac{x - 2}{x + 1} \geq 0$ por $x + 1$ daría $x - 2 \geq 0$, es decir, $x \geq 2$, y algunas soluciones se perderían. Por ejemplo, cuando $x = -3$, el cociente es $\dfrac{-5}{-2} = \dfrac{5}{2}$, que es mayor que cero, por lo que $-3$ es una solución aunque $-3 \geq 2$ es falso.
:::

## Problemas con inecuaciones

:::osservazione{#problemi-disequazioni titolo="Del enunciado a la inecuación"}
Muchos problemas piden un número mínimo o un límite superior, o emplean expresiones como «al menos» y «como máximo». Se elige la incógnita, se plantea la inecuación y se resuelve. Las expresiones más comunes se traducen de la siguiente manera:

| wording | symbol |
| --- | --- |
| more than, exceeds | $>$ |
| less than | $<$ |
| at least, no less than | $\geq$ |
| at most, no more than | $\leq$ |

Por último se comprueba que la respuesta tenga sentido. Si la incógnita cuenta objetos o personas, solo los enteros en el intervalo resultante son soluciones.
:::

:::esempio{titolo="Pago por lavado o compra de un bono de lavandería"}
En una lavandería, cada lavado cuesta $4{,}50$ euros. Alternativamente, los clientes pueden comprar una tarjeta por $10$ euros y luego pagar $3$ euros por lavado. Se busca el número mínimo de lavados a partir del cual resulta más económico usar la tarjeta.

Sea $x$ el número de lavados. Sin la tarjeta el coste es de $4{,}5\,x$ euros, y con la tarjeta es de $10 + 3x$ euros. La tarjeta cuesta menos si
$$
10 + 3x < 4{,}5\,x .
$$
Al transponer los términos se obtiene $3x - 4{,}5\,x < -10$, es decir, $-1{,}5\,x < -10$. Dividir entre $-1{,}5$ invierte el sentido de la desigualdad, y el cociente $\dfrac{-10}{-1{,}5}$ es positivo porque ambos números son negativos. Como $\dfrac{10}{1{,}5} = \dfrac{100}{15} = \dfrac{20}{3}$, se obtiene
$$
x > \frac{20}{3} .
$$
El número $\dfrac{20}{3}$ se encuentra entre $6$ y $7$ porque $6 \cdot 3 = 18$ y $7 \cdot 3 = 21$. El número de lavados es entero, por lo que la tarjeta **cuesta menos** a partir de $7$ lavados. Como comprobación, por $7$ lavados el coste es de $31{,}50$ euros sin la tarjeta y $31$ euros con ella. Para $6$ lavados es de $27$ euros sin la tarjeta y $28$ euros con ella.

El gráfico muestra el coste en euros en función del número $x$ de lavados. Las líneas se cruzan cuando $x = \dfrac{20}{3}$, donde ambos costes son de $10 + 3 \cdot \dfrac{20}{3} = 30$ euros. A la derecha de este punto, la recta que representa el coste con tarjeta queda por debajo de la otra recta.

::grafico{f="4.5*x;10+3*x" xmin=0 xmax=10 ymin=0 ymax=45 nomi="x,euro" punti="6.667,30,pieno" segmenti="6.667,0,6.667,30" legenda="\text{sin tarjeta de socio: } 4{,}5\,x;\text{con tarjeta de socio: } 10 + 3x" titolo="Con la tarjeta se paga menos si $x > \dfrac{20}{3}$, es decir, a partir de $7$ lavados"}

:::

:::esempio{titolo="Un problema con dos condiciones"}
Se buscan los números para los que, al restar $4$ a su triple, se obtiene más de $11$ y cuyo doble no supera $16$. Las dos condiciones deben cumplirse a la vez, por lo que se plantea un sistema:
$$
\begin{cases}
3x - 4 > 11 \\
2x \leq 16
\end{cases}
$$
La primera inecuación da $3x > 15$, es decir, $x > 5$. De la segunda se obtiene $x \leq 8$. Las soluciones son $5 < x \leq 8$, es decir, el intervalo $(5, 8]$. Si solo se buscan números enteros, las soluciones son $6$, $7$ y $8$.

::grafico{assi=0 uguale=1 linee="2.4,0 10.6,0;10.3,0.15 10.6,0 10.3,-0.15;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1;7,-0.1 7,0.1;8,-0.1 8,0.1;9,-0.1 9,0.1;10,-0.1 10,0.1" area="0.18;0;5;8" punti="5,0,vuoto;6,0,pieno;7,0,pieno;8,0,pieno" etichette="2.92,-0.5,3;3.92,-0.5,4;4.92,-0.5,5;5.92,-0.5,6;6.92,-0.5,7;7.92,-0.5,8;8.92,-0.5,9;9.82,-0.5,10" xmin=2 xmax=11 ymin=-0.8 ymax=0.6 titolo="Las soluciones del sistema forman el intervalo $(5, 8]$. Los números enteros de este intervalo son $6$, $7$ y $8$"}

:::
