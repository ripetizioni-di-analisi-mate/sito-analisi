---
titolo: "Ecuaciones de primer grado y problemas"
sommario: "Qué es una ecuación y cómo se comprueba una solución, cómo se aplican los principios de equivalencia para resolver ecuaciones polinómicas de primer grado, ecuaciones con fracciones y ecuaciones racionales, cuándo una ecuación es incompatible o es una identidad, cómo se despejan variables en las fórmulas y cómo se resuelve un problema mediante una ecuación."
---

## Igualdades y ecuaciones

:::definizione{#uguaglianza-e-identita titolo="Igualdad e identidad"}
Una **igualdad** consiste en dos expresiones separadas por el signo $=$. La expresión situada a la izquierda del signo se denomina **primer miembro** y la situada a la derecha, segundo miembro. La igualdad entre los números puede ser verdadera o falsa. Por ejemplo, $3 + 4 = 7$ es verdadero, mientras que $2 \cdot 5 = 12$ es falso porque $2 \cdot 5 = 10$.

Una igualdad entre expresiones con letras que es verdadera para *cada* valor de las letras se llama **identidad**. En otras palabras, una identidad se cumple para cualesquiera números que se sustituyan en lugar de las letras. Por ejemplo, $2\,(x + 1) = 2x + 2$ es una identidad por la propiedad distributiva. Cuando $x = 5$, ambos miembros son iguales a $12$, y cuando $x = -3$, ambos miembros son iguales a $-4$.
:::

:::definizione{#equazione titolo="Ecuación"}
Una **ecuación** es una igualdad entre dos expresiones que involucran un número desconocido. El número desconocido se denomina **incógnita** y suele representarse con la letra $x$. En otras palabras, una ecuación es una igualdad en la que se busca el número que, al sustituir a $x$, hace que la igualdad se cumpla.

En la ecuación $2x + 3 = 9$, el primer miembro es $2x + 3$ y el segundo miembro es $9$. Cuando $x = 1$, el primer miembro es igual a $2 \cdot 1 + 3 = 5$, por lo que la igualdad $5 = 9$ es falsa. Cuando $x = 3$, el primer miembro es igual a $2 \cdot 3 + 3 = 9$, por lo que la igualdad $9 = 9$ es verdadera.
:::

:::definizione{#soluzione-e-verifica titolo="Solución y comprobación"}
Una **solución** de una ecuación es un número que, al sustituir a la incógnita, hace que se cumpla la igualdad. **Resolver** una ecuación es encontrar todas sus soluciones. Verificar que un número es solución se denomina **comprobar** la solución. Se sustituye la incógnita por ese número en ambos miembros, se calculan sus valores y se comprueba que coincidan.

Para la ecuación $2x + 3 = 9$, el número $3$ es una solución porque $2 \cdot 3 + 3 = 9$. El número $4$ no es una solución porque $2 \cdot 4 + 3 = 11$ y $11$ difieren de $9$. Esta comprobación permite verificar el resultado al final de cada ejercicio.
:::

:::esempio{titolo="Comprobación de una solución con la incógnita en ambos miembros"}
Se comprueba si $x = 3$ es solución de la ecuación $5x - 4 = 3x + 2$. El primer miembro es igual a $5 \cdot 3 - 4 = 15 - 4 = 11$. El segundo miembro es igual a $3 \cdot 3 + 2 = 9 + 2 = 11$. Los dos valores son iguales, por lo que $x = 3$ es una solución.

Cuando $x = 2$, el primer miembro es igual a $10 - 4 = 6$ y el segundo miembro es igual a $6 + 2 = 8$. Los dos valores difieren, por lo que $x = 2$ no es una solución.
:::

## Principios de equivalencia

:::definizione{#equazioni-equivalenti titolo="Ecuaciones equivalentes"}
Dos ecuaciones son **equivalentes** si tienen las mismas soluciones. Por ejemplo, $2x + 3 = 9$ y $x = 3$ son equivalentes porque ambas tienen como única solución el número $3$.

Para resolver una ecuación se transforma sucesivamente en ecuaciones equivalentes más sencillas. Se llega así a una expresión como $x = 3$, que permite leer directamente la solución. Los dos principios de equivalencia indican qué transformaciones se pueden aplicar.
:::

:::osservazione{#bilancia titolo="Una balanza de dos platillos"}
Una ecuación se puede representar mediante una balanza de dos platillos en equilibrio. El platillo izquierdo representa el primer miembro y el derecho, el segundo. El equilibrio corresponde al signo $=$. En la ecuación $2x + 3 = 9$, cada caja pesa $x$ kilogramos y cada cuadrado pequeño pesa $1$ kg.

::grafico{assi=0 uguale=1 poligoni="-0.6,0 0.6,0 0,2;-6.6,2.5 -5.6,2.5 -5.6,3.5 -6.6,3.5;-5.45,2.5 -4.45,2.5 -4.45,3.5 -5.45,3.5" linee="-2,0 2,0;-5,2 5,2;-4.5,2 -4.5,2.5;4.5,2 4.5,2.5;-6.8,2.5 -2.2,2.5;2.2,2.5 6.8,2.5;-6.6,2.5 -5.6,2.5 -5.6,3.5 -6.6,3.5 -6.6,2.5;-5.45,2.5 -4.45,2.5 -4.45,3.5 -5.45,3.5 -5.45,2.5;-4.3,2.5 -3.7,2.5 -3.7,3.1 -4.3,3.1 -4.3,2.5;-3.6,2.5 -3,2.5 -3,3.1 -3.6,3.1 -3.6,2.5;-2.9,2.5 -2.3,2.5 -2.3,3.1 -2.9,3.1 -2.9,2.5;2.76,2.5 3.36,2.5 3.36,3.1 2.76,3.1 2.76,2.5;3.48,2.5 4.08,2.5 4.08,3.1 3.48,3.1 3.48,2.5;4.2,2.5 4.8,2.5 4.8,3.1 4.2,3.1 4.2,2.5;4.92,2.5 5.52,2.5 5.52,3.1 4.92,3.1 4.92,2.5;5.64,2.5 6.24,2.5 6.24,3.1 5.64,3.1 5.64,2.5;3.12,3.1 3.72,3.1 3.72,3.7 3.12,3.7 3.12,3.1;3.84,3.1 4.44,3.1 4.44,3.7 3.84,3.7 3.84,3.1;4.56,3.1 5.16,3.1 5.16,3.7 4.56,3.7 4.56,3.1;5.28,3.1 5.88,3.1 5.88,3.7 5.28,3.7 5.28,3.1" etichette="-6.22,2.82,x;-5.07,2.82,x" xmin=-7.5 xmax=7.5 ymin=-0.5 ymax=4.3 titolo="La balanza está en equilibrio y representa la ecuación $2x + 3 = 9$. En el platillo izquierdo hay $2$ cajas de peso $x$ cada una y $3$ pesas de $1$ kg cada una, y en el derecho hay $9$ pesas de $1$ kg cada una"}

La balanza sigue en equilibrio si se realiza la misma operación en ambos platillos. Se pueden quitar $3$ pesas de $1$ kg cada una del platillo izquierdo y $3$ del derecho. En el platillo izquierdo quedan las dos cajas y en el derecho quedan $6$ kg, por lo que la ecuación se convierte en $2x = 6$.

::grafico{assi=0 uguale=1 poligoni="-0.6,0 0.6,0 0,2;-6.6,2.5 -5.6,2.5 -5.6,3.5 -6.6,3.5;-5.45,2.5 -4.45,2.5 -4.45,3.5 -5.45,3.5" linee="-2,0 2,0;-5,2 5,2;-4.5,2 -4.5,2.5;4.5,2 4.5,2.5;-6.8,2.5 -2.2,2.5;2.2,2.5 6.8,2.5;-6.6,2.5 -5.6,2.5 -5.6,3.5 -6.6,3.5 -6.6,2.5;-5.45,2.5 -4.45,2.5 -4.45,3.5 -5.45,3.5 -5.45,2.5;2.76,2.5 3.36,2.5 3.36,3.1 2.76,3.1 2.76,2.5;3.48,2.5 4.08,2.5 4.08,3.1 3.48,3.1 3.48,2.5;4.2,2.5 4.8,2.5 4.8,3.1 4.2,3.1 4.2,2.5;4.92,2.5 5.52,2.5 5.52,3.1 4.92,3.1 4.92,2.5;5.64,2.5 6.24,2.5 6.24,3.1 5.64,3.1 5.64,2.5;4.2,3.1 4.8,3.1 4.8,3.7 4.2,3.7 4.2,3.1" etichette="-6.22,2.82,x;-5.07,2.82,x" xmin=-7.5 xmax=7.5 ymin=-0.5 ymax=4.3 titolo="Al retirar de cada platillo $3$ pesas de $1$ kg cada una, la balanza sigue en equilibrio y representa la ecuación $2x = 6$"}

Ahora se puede reducir a la mitad el contenido de ambos platillos. Una caja permanece a la izquierda y $3$ kg permanecen a la derecha, por lo que cada caja pesa $3$ kg y la solución es $x = 3$.
:::

::::teorema{#primo-principio titolo="Primer principio de equivalencia"}
Sumar o restar el mismo número, o la misma expresión que involucra $x$, en ambos miembros de una ecuación da una ecuación equivalente.

Este principio permite eliminar un número de uno de los miembros. En la ecuación $x - 5 = 2$, sumar $5$ a ambos miembros da $x - 5 + 5 = 2 + 5$, es decir, $x = 7$.

:::dimostrazione
Considerar la ecuación $x - 5 = 2$ y su solución $x = 7$. Cuando $x = 7$, los dos miembros tienen el mismo valor que $7 - 5 = 2$. Sumar $5$ a dos números iguales da todavía dos números iguales, por lo que $7$ es también una solución de $x - 5 + 5 = 2 + 5$. Este razonamiento se aplica a cualquier solución y cualquier número añadido.

La operación también se puede invertir, ya que al restar $5$ de ambos miembros de la nueva ecuación se recupera la ecuación original. Por tanto, cada solución de la nueva ecuación también resuelve la original, y las dos ecuaciones son equivalentes.
:::
::::

:::teorema{#regola-del-trasporto titolo="Regla de transposición de términos"}
En una ecuación se puede pasar un término de un miembro al otro cambiándole el signo. En otras palabras, un término cambia de signo cuando se mueve a través del signo $=$.

La regla se deduce del primer principio. En la ecuación $5x - 4 = 3x + 2$ se suma $4$ a ambos miembros y se resta $3x$ de ambos miembros:
$$
\begin{aligned}
5x - 4 + 4 - 3x &= 3x + 2 + 4 - 3x \\[6pt]
5x - 3x &= 2 + 4 \\[6pt]
2x &= 6 .
\end{aligned}
$$
El término $-4$ ha desaparecido del primer miembro y aparece como $+4$ a la derecha. El término $3x$ ha desaparecido del segundo miembro y aparece como $-3x$ en el primero. La regla nos permite escribir la segunda línea directamente, sin pasar por la primera.
:::

:::teorema{#secondo-principio titolo="Segundo principio de equivalencia"}
Al multiplicar o dividir ambos miembros de una ecuación por el mismo número *distinto de cero* se obtiene una ecuación equivalente.

El principio se sostiene porque multiplicar dos números iguales por el mismo número aún da dos números iguales. Dividir por ese número entonces nos lleva de nuevo a la ecuación original. El principio nos permite eliminar el número que multiplica $x$. Si en la ecuación $2x = 6$ se dividen ambos miembros entre $2$, se obtiene $x = 3$.
:::

:::esempio{titolo="Cuatro ecuaciones resueltas mediante los principios de equivalencia"}
- En la ecuación $x + 7 = 12$ se resta $7$ de ambos miembros, por lo que $x = 12 - 7 = 5$.
- En la ecuación $4x = 20$, se dividen ambos miembros entre $4$, por lo que $x = \dfrac{20}{4} = 5$.
- En la ecuación $\dfrac{x}{2} = 6$, se multiplican ambos miembros por $2$, por lo que $x = 12$.
- En la ecuación $-3x = 12$, se dividen ambos miembros entre $-3$, por lo que $x = \dfrac{12}{-3} = -4$. Al comprobarlo se obtiene $-3 \cdot (-4) = 12$ por la regla de los signos.
:::

:::attenzione
Multiplicar ambos miembros por cero no da una ecuación equivalente. La ecuación $x = 3$ tiene solo una solución, el número $3$. Multiplicar por $0$ da $0 \cdot x = 0 \cdot 3$, es decir, $0 = 0$, lo que es cierto para todo $x$. Por ejemplo, $x = 5$ es una solución de la nueva ecuación pero no de la original.
:::

## Ecuaciones polinómicas de primer grado

:::definizione{#equazione-primo-grado titolo="Ecuación polinómica de primer grado"}
En este capítulo, una ecuación se denomina **polinómica** si la incógnita no aparece en ningún denominador. Una ecuación polinómica es **lineal** si, después de la simplificación, se puede escribir en la forma
$$
a\,x = b ,
$$
donde $a$ y $b$ son números. En otras palabras, después de simplificar, $x$ solo aparece con exponente $1$.

Por ejemplo, $5\,(x - 2) = 2\,(x + 4) + 3$ es una ecuación polinómica lineal. La ecuación $(x + 3)^2 = x^2 + 21$ contiene $x^2$ pero también es lineal porque el término $x^2$ aparece en ambos miembros y puede eliminarse usando el primer principio. La ecuación $\dfrac{3}{x} = 1$, sin embargo, no es polinómica porque $x$ está en el denominador.
:::

:::teorema{#risoluzione-equazione-intera titolo="Resolución de una ecuación polinómica"}
Una ecuación polinómica de primer grado se resuelve en cuatro pasos.

1. Desarrollar los productos mediante la propiedad distributiva y las identidades notables.
2. Usar la regla de transposición para mover los términos que contienen $x$ al primer miembro y los números al segundo miembro.
3. Reducir los términos semejantes para obtener la forma $a\,x = b$.
4. Si $a \neq 0$, dividir ambos miembros entre $a$ por el segundo principio para obtener $x = \dfrac{b}{a}$.

Por ejemplo, para la ecuación $7x - 5 = 4x + 10$ se tiene
$$
\begin{aligned}
7x - 4x &= 10 + 5 \\[6pt]
3x &= 15 \\[6pt]
x &= 5 .
\end{aligned}
$$
La comprobación da $7 \cdot 5 - 5 = 30$ y $4 \cdot 5 + 10 = 30$, por lo que la ecuación tiene como solución $x = 5$.
:::

:::esempio{titolo="Ecuación con productos"}
Se resuelve $5\,(x - 2) = 2\,(x + 4) + 3$. Se desarrollan los productos mediante la propiedad distributiva y después se transponen los términos:
$$
\begin{aligned}
5x - 10 &= 2x + 8 + 3 \\[6pt]
5x - 2x &= 11 + 10 \\[6pt]
3x &= 21 \\[6pt]
x &= 7 .
\end{aligned}
$$
La comprobación da $5 \cdot (7 - 2) = 25$ en el primer miembro y $2 \cdot (7 + 4) + 3 = 22 + 3 = 25$ en el segundo, por lo que la ecuación tiene como solución $x = 7$.
:::

:::esempio{titolo="Ecuación con un producto notable"}
Se resuelve $(x + 3)^2 = x^2 + 21$. El cuadrado de un binomio es $(x + 3)^2 = x^2 + 6x + 9$, como se explica en el capítulo sobre monomios y polinomios. Por tanto
$$
\begin{aligned}
x^2 + 6x + 9 &= x^2 + 21 \\[6pt]
6x &= 21 - 9 \\[6pt]
6x &= 12 \\[6pt]
x &= 2 .
\end{aligned}
$$
En el segundo paso se aplica el primer principio para restar el término $x^2$ de ambos miembros. La comprobación da $(2 + 3)^2 = 25$ y $4 + 21 = 25$.
:::

:::esempio{titolo="Una solución negativa o fraccionaria"}
La solución puede ser un número negativo o una fracción. Se resuelve $2x + 9 = 5x + 7$:
$$
\begin{aligned}
2x - 5x &= 7 - 9 \\[6pt]
-3x &= -2 \\[6pt]
x &= \frac{-2}{-3} = \frac{2}{3} .
\end{aligned}
$$
El cociente de dos números negativos es positivo por la regla de los signos. La comprobación da $2 \cdot \dfrac{2}{3} + 9 = \dfrac{4}{3} + \dfrac{27}{3} = \dfrac{31}{3}$ y $5 \cdot \dfrac{2}{3} + 7 = \dfrac{10}{3} + \dfrac{21}{3} = \dfrac{31}{3}$.

::grafico{f="2*x+9;5*x+7" punti="0.6667,10.3333,pieno" segmenti="0.6667,0,0.6667,10.3333" xmin=-2 xmax=4 ymin=-4 ymax=28 legenda="y = 2x + 9;y = 5x + 7" titolo="Las rectas $y = 2x + 9$ e $y = 5x + 7$ se cortan en un punto cuya abscisa, $\dfrac{2}{3}$, es la solución de la ecuación"}

:::

:::attenzione
Un signo menos antes de una expresión cambia el signo de *cada* término en la expresión. En la ecuación $12 - (x - 3) = 2x$ se deduce que $-(x - 3) = -x + 3$, por lo que $12 - x + 3 = 2x$, es decir, $15 = 3x$ y $x = 5$. En cambio, escribir $12 - x - 3 = 2x$ da $x = 3$, que falla la comprobación porque $12 - (3 - 3) = 12$ mientras $2 \cdot 3 = 6$.
:::

:::osservazione{#lettura-grafica titolo="Lectura de las soluciones en una gráfica"}
Cada miembro de una ecuación lineal, como $5x - 4$ o $3x + 2$, se puede representar mediante una recta, tal como se explica en el capítulo sobre el plano cartesiano y la recta. La solución es el valor de $x$ donde las dos rectas se cruzan porque los dos miembros tienen el mismo valor en ese punto.

::grafico{f="5*x-4;3*x+2" punti="3,11,pieno" segmenti="3,0,3,11" xmin=-1 xmax=6 ymin=-8 ymax=24 legenda="y = 5x - 4;y = 3x + 2" titolo="Las rectas $y = 5x - 4$ e $y = 3x + 2$ se cortan en $(3, 11)$, por lo que la ecuación $5x - 4 = 3x + 2$ tiene como solución $x = 3$"}

:::

## Ecuaciones con fracciones

:::teorema{#equazioni-con-denominatori titolo="Eliminación de denominadores"}
Si una ecuación polinómica contiene fracciones con denominadores numéricos, se multiplican *todos* los términos de ambos miembros por el mínimo común múltiplo de los denominadores. El mínimo común múltiplo es distinto de cero, por lo que, según el segundo principio, la ecuación resultante es equivalente a la original y ya no contiene fracciones.

Por ejemplo, en la ecuación
$$
\frac{x}{2} + \frac{x}{3} = 5
$$
el mínimo común múltiplo de los denominadores es $\operatorname{mcm}(2, 3) = 6$. Como $6 \cdot \dfrac{x}{2} = 3x$ y $6 \cdot \dfrac{x}{3} = 2x$, se obtiene
$$
\begin{aligned}
3x + 2x &= 30 \\[6pt]
5x &= 30 \\[6pt]
x &= 6 .
\end{aligned}
$$
La comprobación da $\dfrac{6}{2} + \dfrac{6}{3} = 3 + 2 = 5$.
:::

:::esempio{titolo="Numeradores con varios términos"}
Se resuelve
$$
\frac{x + 4}{3} - \frac{x - 1}{2} = 1 .
$$
El mínimo común múltiplo de los denominadores es $6$. Después de la multiplicación por $6$, el primer término se convierte en $2\,(x + 4)$ y el segundo en $3\,(x - 1)$. El factor $3$ multiplica ambos términos del numerador $x - 1$. El signo menos antes de la fracción cambia el signo de ambos términos:
$$
\begin{aligned}
2\,(x + 4) - 3\,(x - 1) &= 6 \\[6pt]
2x + 8 - 3x + 3 &= 6 \\[6pt]
-x &= 6 - 11 \\[6pt]
-x &= -5 \\[6pt]
x &= 5 .
\end{aligned}
$$
El último paso se obtiene al multiplicar ambos miembros por $-1$. La comprobación da $\dfrac{9}{3} - \dfrac{4}{2} = 3 - 2 = 1$.
:::

:::attenzione
El mínimo común múltiplo también multiplica los términos sin denominadores. En la ecuación $\dfrac{x}{2} + \dfrac{x}{3} = 5$, escribir $3x + 2x = 5$ da $x = 1$. La comprobación revela el error porque $\dfrac{1}{2} + \dfrac{1}{3} = \dfrac{5}{6}$, que difiere de $5$.
:::

## Ecuaciones con soluciones concretas, ecuaciones incompatibles e identidades

:::teorema{#tre-casi titolo="Ecuaciones con soluciones concretas, ecuaciones incompatibles e identidades"}
Después de la simplificación, una ecuación lineal toma la forma $a\,x = b$. Hay tres casos.

- Si $a \neq 0$, la ecuación es **determinada**. Tiene una solución única, $x = \dfrac{b}{a}$.
- Si $a = 0$ y $b \neq 0$, la ecuación es **incompatible**. Se deduce que $0 \cdot x = b$, y el primer miembro es igual a $0$ para todo $x$, por lo que nunca es igual a $b$. La ecuación no tiene soluciones.
- Si $a = 0$ y $b = 0$, la ecuación es una **identidad**. Se deduce que $0 \cdot x = 0$, que es cierto para todo $x$, por lo que cada número es una solución. En este caso, la ecuación original es una identidad.

Por ejemplo, $4x = 8$ es determinada y tiene la solución $x = 2$, la ecuación $0 \cdot x = 7$ es incompatible, y la ecuación $0 \cdot x = 0$ es una identidad.
:::

:::esempio{titolo="Una ecuación incompatible"}
Se resuelve $3\,(x + 2) - x = 2x + 1$:
$$
\begin{aligned}
3x + 6 - x &= 2x + 1 \\[6pt]
2x + 6 &= 2x + 1 \\[6pt]
2x - 2x &= 1 - 6 \\[6pt]
0 \cdot x &= -5 .
\end{aligned}
$$
La ecuación es **incompatible**. Cuando $x = 0$, el primer miembro es igual a $6$ y el segundo miembro es igual a $1$. Cuando $x = 10$, son iguales a $26$ y $21$. El primer miembro siempre supera al segundo en $5$.

::grafico{f="2*x+6;2*x+1" xmin=-4 xmax=4 ymin=-6 ymax=14 legenda="y = 2x + 6;y = 2x + 1" titolo="Las rectas $y = 2x + 6$ e $y = 2x + 1$ son paralelas y no tienen ningún punto en común, por lo que la ecuación $2x + 6 = 2x + 1$ no tiene solución"}

:::

:::esempio{titolo="Una identidad"}
Se resuelve $4\,(x - 1) + 6 = 2\,(2x + 1)$:
$$
\begin{aligned}
4x - 4 + 6 &= 4x + 2 \\[6pt]
4x + 2 &= 4x + 2 \\[6pt]
0 \cdot x &= 0 .
\end{aligned}
$$
La ecuación es una **identidad**, y cada número es una solución. Cuando $x = 1$, ambos miembros son iguales a $6$, y cuando $x = -2$, ambos miembros son iguales a $-6$.
:::

:::attenzione
Una ecuación con la solución $x = 0$ es determinada. En la ecuación $3x + 4 = x + 4$, el resultado es $2x = 0$, por lo que $x = \dfrac{0}{2} = 0$. La comprobación da $4 = 4$. Esta ecuación tiene la solución $0$, mientras que una ecuación incompatible no tiene soluciones.
:::

## Ecuaciones racionales

:::definizione{#equazione-fratta titolo="Ecuación racional"}
Una ecuación se llama **racional** si la incógnita aparece en al menos un denominador. Por ejemplo,
$$
\frac{3}{x} = \frac{1}{x - 2}
$$
Es una ecuación racional. Una fracción con cero en su denominador no está definida. Por tanto, como se explica en el capítulo sobre factorización, se escriben las **restricciones del dominio**, es decir, las condiciones que garantizan que todos los denominadores sean distintos de cero. En otras palabras, las restricciones del dominio indican qué números pueden sustituir a $x$.
:::

:::teorema{#risoluzione-equazione-fratta titolo="Resolución de una ecuación racional"}
Una ecuación racional se resuelve en cuatro pasos.

1. Escribir las restricciones del dominio.
2. Multiplicar ambos miembros por el mínimo común múltiplo de los denominadores, que es distinto de cero bajo las restricciones del dominio. Esto da una ecuación polinómica.
3. Resolver la ecuación polinómica.
4. Comprobar si la solución cumple las restricciones del dominio. Si una solución anula un denominador, se **descarta**, es decir, no es admisible.

Para la ecuación $\dfrac{3}{x} = \dfrac{1}{x - 2}$, los denominadores son $x$ y $x - 2$, y ambos deben ser distintos de cero:
$$
\begin{cases}
x \neq 0 \\
x \neq 2
\end{cases}
$$
Multiplicar ambos miembros por $x\,(x - 2)$ da
$$
\begin{aligned}
3\,(x - 2) &= x \\[6pt]
3x - 6 &= x \\[6pt]
2x &= 6 \\[6pt]
x &= 3 .
\end{aligned}
$$
El número $3$ difiere del $0$ y del $2$, por lo que es admisible. La comprobación da $\dfrac{3}{3} = 1$ y $\dfrac{1}{3 - 2} = 1$.

::grafico{assi=0 uguale=1 linee="-1.5,0 5.5,0;5.3,0.1 5.5,0 5.3,-0.1;-1,-0.08 -1,0.08;0,-0.08 0,0.08;1,-0.08 1,0.08;2,-0.08 2,0.08;3,-0.08 3,0.08;4,-0.08 4,0.08;5,-0.08 5,0.08" punti="0,0,vuoto;2,0,vuoto;3,0,pieno" etichette="-1.12,-0.4,−1;-0.05,-0.4,0;0.95,-0.4,1;1.95,-0.4,2;2.95,-0.4,3;3.95,-0.4,4;4.95,-0.4,5;5.45,0.25,x" xmin=-1.8 xmax=5.9 ymin=-0.7 ymax=0.5 titolo="En la ecuación $\dfrac{3}{x} = \dfrac{1}{x - 2}$ se excluyen los valores $x = 0$ y $x = 2$ (círculos abiertos). La solución $x = 3$ (punto relleno) es distinta de los valores excluidos y, por tanto, es admisible"}

:::

:::attenzione
La solución de la ecuación polinómica puede ser un valor excluido. En la ecuación $\dfrac{x}{x - 2} = \dfrac{2}{x - 2}$, la restricción del dominio es $x \neq 2$. Multiplicar por $x - 2$ da $x = 2$, que es precisamente el valor excluido. Al sustituir el número $2$ en la ecuación original se obtiene $\dfrac{2}{0}$, que no está definido. Por tanto, se descarta la solución y la ecuación racional es **incompatible**.
:::

:::richiamo{titolo="Diferencia de cuadrados"}
Para todos los valores de $a$ y $b$, se deduce que $a^2 - b^2 = (a + b)(a - b)$.
:::

:::esempio{titolo="Un denominador que hay que factorizar"}
Se resuelve
$$
\frac{1}{x - 1} + \frac{1}{x + 1} = \frac{6}{x^2 - 1} .
$$
Por la diferencia de cuadrados, $x^2 - 1 = (x - 1)(x + 1)$, por lo que el mínimo común múltiplo de los denominadores es $(x - 1)(x + 1)$. Este producto se anula si alguno de los factores es cero, por lo que las restricciones del dominio son
$$
\begin{cases}
x \neq 1 \\
x \neq -1
\end{cases}
$$
Cuando se multiplican ambos miembros por $(x - 1)(x + 1)$, el primer término se convierte en $x + 1$, el segundo se convierte en $x - 1$, y el segundo miembro se convierte en $6$:
$$
\begin{aligned}
(x + 1) + (x - 1) &= 6 \\[6pt]
2x &= 6 \\[6pt]
x &= 3 .
\end{aligned}
$$
El número $3$ satisface las restricciones del dominio, por lo que es admisible. La comprobación da $\dfrac{1}{2} + \dfrac{1}{4} = \dfrac{3}{4}$ y $\dfrac{6}{8} = \dfrac{3}{4}$.
:::

## Despeje de variables en fórmulas

:::definizione{#formule-inverse titolo="Fórmula despejada"}
Una fórmula es una igualdad que relaciona varias cantidades. Por ejemplo, la velocidad promedio $v$ en un viaje es la distancia recorrida $s$ dividida por el tiempo de viaje $t$:
$$
v = \frac{s}{t} .
$$
Cuando se conocen todas las magnitudes menos una, se toma como incógnita la que falta y se despeja mediante los principios de equivalencia. La fórmula resultante se denomina **fórmula despejada**. En otras palabras, una fórmula despejada da la cantidad deseada directamente.

Al multiplicar ambos miembros por $t$, que es distinto de cero, se obtiene $s = v \cdot t$. Entonces se dividen ambos miembros entre $v$, con $v \neq 0$, para obtener
$$
t = \frac{s}{v} .
$$
Un tren viaja $300$ km a una velocidad media de $120$ km/h. El tiempo de viaje es de $t = \dfrac{300}{120} = \dfrac{5}{2}$ horas, es decir, $2$ horas y $30$ minutos.
:::

:::esempio{titolo="Altura de un rectángulo"}
El área de un rectángulo con base $b$ y altura $h$ es $A = b \cdot h$. Al dividir ambos miembros entre $b$, que es distinto de cero, se obtiene la fórmula despejada $h = \dfrac{A}{b}$. Por tanto, un rectángulo de área $24$ cm² y base $6$ cm tiene una altura de $h = \dfrac{24}{6} = 4$ cm.

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 6,4 0,4" linee="0,0 6,0 6,4 0,4 0,0" etichette="2.2,-0.7,b = 6 cm;6.3,1.9,h;2,1.9,A = 24 cm²" xmin=-1 xmax=8 ymin=-1.3 ymax=4.6 titolo="El rectángulo tiene un área de $A = 24$ cm² y una base de $b = 6$ cm, por lo que su altura es de $h = \dfrac{24}{6} = 4$ cm"}

:::

:::esempio{titolo="Una fórmula con una cuota fija"}
Un taxi cobra $3$ euros al inicio de un viaje más $2$ euros por cada kilómetro. El coste de un viaje de $k$ kilómetros es de $C = 3 + 2k$. Para despejar $k$ se resta $3$ a ambos miembros y se obtiene $C - 3 = 2k$. Luego se dividen ambos miembros entre $2$:
$$
k = \frac{C - 3}{2} .
$$
Un viaje que cuesta $19$ euros es, por tanto, de $k = \dfrac{19 - 3}{2} = \dfrac{16}{2} = 8$ km de largo. La comprobación da $3 + 2 \cdot 8 = 19$.
:::

## Del enunciado a la ecuación

:::osservazione{#impostare-un-problema titolo="Planteamiento de un problema"}
Muchos problemas cotidianos se pueden resolver con una ecuación lineal. El procedimiento tiene cinco pasos.

1. Elegir la incógnita. Por lo general, $x$ representa la cantidad que se pide en el problema o una cantidad a partir de la cual se deducen directamente las demás. Indicar qué representa $x$ y cuál es su unidad de medida.
2. Expresar las otras cantidades en el problema en términos de $x$.
3. Traducir a una ecuación la frase que relaciona las cantidades.
4. Resolver la ecuación.
5. Comprobar que la solución tenga sentido en el contexto del problema y escribir la respuesta con una frase. Un recuento de personas u objetos es un número natural, una edad es positiva y los precios y la duración son positivos.

Por ejemplo, si el triple de un número más $8$ es igual a $35$, se representa el número mediante $x$ y se escribe $3x + 8 = 35$. Por tanto, $3x = 27$ y $x = 9$. La comprobación da $3 \cdot 9 + 8 = 35$.
:::

:::esempio{#traduzione-del-testo titolo="De las palabras a los símbolos"}
Ciertas expresiones aparecen con frecuencia en los enunciados de los problemas.

- Dos veces un número $x$, tres veces el número, y la mitad del número son $2x$, $3x$ y $\dfrac{x}{2}$.
- Un número aumentado en $5$ es $x + 5$, y un número disminuido en $4$ es $x - 4$.
- La frase «Anna tiene $7$ años más que Bruno» se traduce como $A = B + 7$ y la frase «Anna tiene el triple de edad que Bruno» se traduce como $A = 3B$.
- $30\%$ de un número $x$ es $\dfrac{30}{100}\,x$, como se explica en el capítulo sobre decimales y porcentajes.
:::

:::esempio{#numeri-consecutivi titolo="Números consecutivos"}
Dos números naturales se llaman **consecutivos** si el segundo es el primero aumentado en $1$, como en $15$ y $16$. Por tanto, tres números consecutivos se pueden escribir como $x$, $x + 1$ y $x + 2$.

Se buscan tres números consecutivos cuya suma sea $48$. La ecuación es
$$
\begin{aligned}
x + (x + 1) + (x + 2) &= 48 \\[6pt]
3x + 3 &= 48 \\[6pt]
3x &= 45 \\[6pt]
x &= 15 .
\end{aligned}
$$
Los números son $15$, $16$ y $17$, y de hecho $15 + 16 + 17 = 48$. Con una suma de $50$ se obtendría $3x = 47$, por lo que $x = \dfrac{47}{3}$, que no es un número natural. Por tanto, no hay tres números naturales consecutivos que tengan la suma $50$.
:::

## Problemas de edades, precios y desplazamientos

:::esempio{#problemi-eta titolo="Problemas de edades"}
Un padre tiene $30$ años y su hijo $6$. Se busca cuántos años deben pasar para que la edad del padre sea el triple de la del hijo. Sea $x$ el número de años. En $x$ años el padre tendrá $30 + x$ años y su hijo $6 + x$ porque ambas edades aumentan en la misma cantidad. La ecuación es
$$
\begin{aligned}
30 + x &= 3\,(6 + x) \\[6pt]
30 + x &= 18 + 3x \\[6pt]
30 - 18 &= 3x - x \\[6pt]
12 &= 2x \\[6pt]
x &= 6 .
\end{aligned}
$$
En $6$ años el padre tendrá $36$ años y su hijo $12$, y de hecho $36 = 3 \cdot 12$.
:::

:::esempio{#problemi-prezzi titolo="Problemas de precios"}
Un grupo compra $12$ entradas de cine por un total de $81$ euros. Una entrada de tarifa general cuesta $8$ euros y una de tarifa reducida, $5$ euros. Sea $x$ el número de entradas de tarifa general, por lo que el número de entradas de tarifa reducida es $12 - x$. El coste de cada tipo de entrada es el número de entradas multiplicado por el precio de una, por lo que
$$
\begin{aligned}
8x + 5\,(12 - x) &= 81 \\[6pt]
8x + 60 - 5x &= 81 \\[6pt]
3x &= 21 \\[6pt]
x &= 7 .
\end{aligned}
$$
El número $7$ es un número natural entre $0$ y $12$, por lo que la solución tiene sentido. Hay $7$ entradas de tarifa general y $5$ de tarifa reducida. En efecto, $56 + 25 = 81$. Si se elige como incógnita el número de entradas de tarifa reducida, se obtiene una ecuación distinta con la misma respuesta.

Los problemas de descuentos se resuelven con el mismo método. Después de un descuento de $30\%$, un par de zapatos cuesta $56$ euros. Si $x$ es el precio original, el descuento es $\dfrac{30}{100}\,x$ y el precio con descuento es $x - \dfrac{30}{100}\,x = \dfrac{70}{100}\,x$. De la ecuación $\dfrac{70}{100}\,x = 56$ el resultado es $x = 56 \cdot \dfrac{100}{70} = 80$ euros.
:::

:::esempio{#problemi-percorsi titolo="Problemas de desplazamientos"}
Dos ciudades A y B están a $15$ km de distancia. Anna sale de A a pie en dirección a B a $4$ km/h. Al mismo tiempo, Bruno sale de B en bicicleta en dirección a A a $16$ km/h. Se busca el tiempo que transcurre hasta que se encuentran. Sea $x$ el tiempo en horas. Por la fórmula $s = v \cdot t$, en $x$ horas Anna viaja $4x$ km y Bruno viaja $16x$ km. Cuando se encuentran, la suma de las distancias que han recorrido es igual a la distancia entre las ciudades, por lo que
$$
\begin{aligned}
4x + 16x &= 15 \\[6pt]
20x &= 15 \\[6pt]
x &= \frac{15}{20} = \frac{3}{4} .
\end{aligned}
$$
Se encuentran después de $\dfrac{3}{4}$ horas, es decir, después de $45$ minutos. Anna ha recorrido $4 \cdot \dfrac{3}{4} = 3$ km y Bruno $16 \cdot \dfrac{3}{4} = 12$ km, y de hecho $3 + 12 = 15$.

::grafico{assi=0 uguale=1 linee="0,0 15,0;0,-0.25 0,0.25;15,-0.25 15,0.25;3,-0.15 3,0.15" punti="0,0,pieno;15,0,pieno;3,0,pieno" vettori="0.3,1.3,2.6,1.3;14.7,1.3,4,1.3" etichette="-0.9,0.55,localidad A;13.6,0.55,localidad B;1.9,0.55,punto de encuentro;0.9,-0.7,3 km;8.0,-0.7,12 km;0.4,1.65,4 km/h;10.2,1.65,16 km/h" xmin=-1.5 xmax=16.5 ymin=-1.3 ymax=2.2 titolo="Anna sale de A a $4$ km/h y Bruno sale de B a $16$ km/h. Al cabo de $\dfrac{3}{4}$ de hora, Anna ha recorrido $3$ km y Bruno, $12$ km. En ese momento se encuentran"}

:::
