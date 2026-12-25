---
titolo: "Expresiones algebraicas y fracciones algebraicas"
sommario: "Operaciones con monomios y polinomios, identidades notables, división de polinomios y regla de Ruffini, factorización de polinomios y simplificación y suma de fracciones algebraicas en las preguntas del TIEC."
---

## Monomios

:::definizione{#monomio titolo="Monomio"}
Un **monomio** es un número multiplicado por variables elevadas a potencias enteras no negativas, como en $-5a^2b$ o $\dfrac{3}{4}x^3$. El número es el **coeficiente**, y el producto de las variables con sus exponentes es la **parte variable**. El **grado** de un monomio es la suma de los exponentes en sus variables. Por ejemplo, $-5a^2b$ tiene un grado $2 + 1 = 3$, mientras que su grado en $a$ solo es $2$. Un número distinto de cero es un monomio de grado $0$.

Las expresiones $\dfrac{2}{x}$ y $\sqrt{x}$ no son monomios porque la variable aparece en un denominador o bajo un radical. El grado nos ayuda a ordenar los términos de un polinomio y verificar los cálculos, como ilustran las siguientes reglas.
:::

:::definizione{#monomi-simili titolo="Términos semejantes y su suma"}
Dos monomios son **como términos** si tienen la misma parte variable, como en $3x^2y$ y $-7x^2y$. Para añadir términos similares, mantenga su parte variable y agregue sus coeficientes con sus signos.
$$
3x^2y - 7x^2y + x^2y = (3 - 7 + 1)\,x^2y = -3x^2y .
$$
Esta regla sigue aplicando la propiedad distributiva a la inversa para factorizar la parte de variable común. Dos términos diferentes, como $x^2$ y $x^3$, no pueden combinarse en un monomio, y, por tanto, su suma permanece $x^2 + x^3$.
:::

:::teorema{#operazioni-monomi titolo="Productos, cocientes y potencias de monomios"}
Para cada una de estas operaciones, trabaje por separado con los coeficientes y las variables. Usar las reglas $a^m \cdot a^n = a^{m+n}$, $a^m : a^n = a^{m-n}$ y $(a^m)^n = a^{m \cdot n}$ de exponente, revisadas en el capítulo sobre potencias, exponenciales y logaritmos.

- Para encontrar un **producto**, multiplica los coeficientes y suma los exponentes de cada variable, como en $(3a^2b) \cdot (-2ab^3) = -6a^3b^4$.
- Para encontrar un **cociente**, divida los coeficientes y reste los exponentes, con un divisor distinto de cero, como en $\dfrac{12x^5y^2}{4x^2y} = 3x^3y$. El resultado es un monomio solo si cada variable en el divisor aparece en el dividendo con un exponente al menos tan grande.
- Para encontrar una **potencia**, eleve el coeficiente a esa potencia y multiplique el exponente de cada variable por el exponente externo, como en $(-2a^2b)^3 = (-2)^3a^6b^3 = -8a^6b^3$.

El grado de un producto es la suma de los grados de sus factores. Por ejemplo, $3a^2b$ tiene grado $3$, $-2ab^3$ tiene grado $4$, y su producto $-6a^3b^4$ tiene grado $7$.
:::

:::attenzione
Cuando se eleva un monomio a una potencia, el exponente *también* se aplica al coeficiente, incluido su signo. Por ejemplo, $(2x)^3 = 8x^3$, y, por tanto, $2x^3$ es incorrecto. De hecho, el ajuste $x = 1$ da $2^3 = 8$ en lugar de $2$. Del mismo modo, $(-3x^2)^2 = 9x^4$ porque el cuadrado de un número negativo es positivo, mientras que $-(3x^2)^2 = -9x^4$.
:::

## Polinomios

:::definizione{#polinomio titolo="Polinomios y grado"}
Un **polinomio** es una suma de monomios con sus signos. Cada monomio es un **término** del polinomio. Simplificar un polinomio combinando términos similares. El **grado** de un polinomio simplificado es el mayor grado de sus términos. El término sin variables se llama **término independiente**. En un polinomio en una variable, como
$$
P(x) = 2x^3 - x + 5 ,
$$
el grado es $3$, el **coeficiente principal** (el coeficiente del término de mayor grado) es $2$ y el término independiente es $5$. El polinomio está **ordenado** por potencias descendentes de $x$ y tiene un **término que falta** porque no hay un término cuadrático.

El **valor** de $P(x)$ en $x = a$ se indica por $P(a)$ y se encuentra sustituyendo $a$ por $x$, dando $P(-1) = -2 + 1 + 5 = 4$. Los valores $P(0)$ y $P(1)$ dan el término independiente y la suma de los coeficientes, respectivamente, y proporcionan comprobaciones rápidas. El valor $P(a)$ aparecerá de nuevo en el teorema del resto.
:::

:::teorema{#operazioni-polinomi titolo="Sumar, restar y multiplicar polinomios"}
- Para **sumar o restar**, escriba los términos y combine términos similares. Un signo menos antes de un polinomio cambia el signo de *cada* término, como en $(3x^2 - x + 2) - (x^2 - 4x + 7) = 3x^2 - x + 2 - x^2 + 4x - 7 = 2x^2 + 3x - 5$.
- Para **multiplicar**, multiplica cada término del primer polinomio por cada término del segundo, luego combina términos similares. Por ejemplo,
$$
\begin{aligned}
(2x - 3)(x^2 + x - 1) &= 2x^3 + 2x^2 - 2x - 3x^2 - 3x + 3 \\[6pt]
&= 2x^3 - x^2 - 5x + 3 .
\end{aligned}
$$

Esta regla de multiplicación se deriva de la propiedad distributiva. El número de productos parciales es el producto de los números de términos, aquí $2 \cdot 3 = 6$, y el grado del producto es la suma de los grados, aquí $1 + 2 = 3$.
:::

:::osservazione{#grado-somma titolo="Grado de una suma"}
El grado de una suma de polinomios es como máximo el mayor de sus grados. Puede ser más pequeño si los términos de mayor grado se cancelan. Por ejemplo, $(x^2 + 3x) - (x^2 - 1) = 3x + 1$ tiene grado $1$, aunque ambos polinomios tienen grado $2$. Así, en las preguntas que piden el grado de una expresión, ampliar y simplificar antes de responder.
:::

## Identidades notables

::::teorema{#quadrato-binomio titolo="Cuadrado de un binomio"}
Para dos números cualquiera $a$ y $b$,
$$
(a + b)^2 = a^2 + 2ab + b^2 ,
\qquad
(a - b)^2 = a^2 - 2ab + b^2 .
$$
El cuadrado de un binomio es el cuadrado del primer término más el **doble del producto** de los dos términos más el cuadrado del segundo término. Por ejemplo, $(3x - 2y)^2 = 9x^2 - 12xy + 4y^2$, donde $-12xy = 2 \cdot 3x \cdot (-2y)$. La fórmula nos permite expandirnos sin multiplicar término por término. Leer al revés, ayuda a identificar un cuadrado perfecto al factorizar.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,3 0,3;3,3 5,3 5,5 3,5" linee="0,0 5,0 5,5 0,5 0,0;3,0 3,5;0,3 5,3" etichette="1.5,1.5,a²;4,4,b²;4,1.5,ab;1.5,4,ab;1.5,-0.5,a;4,-0.5,b;-0.5,1.5,a;-0.5,4,b" xmin=-1.2 xmax=6 ymin=-1.2 ymax=5.8 titolo="El cuadrado con la longitud del lado $a + b$ consiste en un cuadrado del área $a^2$, un cuadrado del área $b^2$, y dos rectángulos del área $ab$ cada uno."}

:::dimostrazione
Multiplicar $(a + b)(a + b)$ términos por términos da $a^2 + ab + ba + b^2 = a^2 + 2ab + b^2$. Sustituyendo $-b$ por $b$ se obtiene la segunda fórmula.
:::
::::

:::teorema{#somma-per-differenza titolo="Producto de una suma y una diferencia"}
Para dos números cualquiera $a$ y $b$,
$$
(a + b)(a - b) = a^2 - b^2 .
$$
Cuando multiplicamos el término por el término, los productos $-ab$ y $+ba$ son opuestos y cancelan. Por ejemplo, $(2x + 5)(2x - 5) = 4x^2 - 25$. La fórmula también ayuda con la aritmética mental, como en $41 \cdot 39 = (40 + 1)(40 - 1) = 1600 - 1 = 1599$.
:::

:::teorema{#quadrato-trinomio titolo="Cuadrado de un trinomio"}
Para tres números cualquiera $a$, $b$ y $c$,
$$
(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc .
$$
El cuadrado de un trinomio es la suma de los cuadrados de los tres términos más dos veces el producto de cada par, con cada producto llevando su propio signo. Por ejemplo,
$$
(x - y + 2)^2 = x^2 + y^2 + 4 - 2xy + 4x - 4y .
$$
El signo de cada término cruzado es el producto de los signos de los dos términos en el par, como en $2 \cdot x \cdot (-y) = -2xy$ y $2 \cdot (-y) \cdot 2 = -4y$.
:::

:::teorema{#cubo-binomio titolo="Cubo de un binomio"}
Para dos números cualquiera $a$ y $b$,
$$
(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3 ,
\qquad
(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3 .
$$
La fórmula sigue multiplicando $(a + b)^2 = a^2 + 2ab + b^2$ por $a + b$ y combinando términos similares. Los coeficientes $1$, $3$, $3$ y $1$ son los mismos en ambas fórmulas. En el cubo de una diferencia, los signos se alternan. Por ejemplo, $(x - 2)^3 = x^3 - 6x^2 + 12x - 8$.
:::

:::esempio{titolo="Aumentos sucesivos"}
Si un precio aumenta en $10\%$ en cada uno de dos años consecutivos, se multiplica por $(1 + 0{,}1)^2$. Usando el cuadrado de un binomio da
$$
(1 + 0{,}1)^2 = 1 + 2 \cdot 0{,}1 + 0{,}01 = 1{,}21 ,
$$
El incremento total es de $21\%$. El término $0{,}01$ es interés sobre interés, lo que explica por qué dos aumentos sucesivos de $10\%$ dan más de $20\%$. Los cambios porcentuales sucesivos se cubren en el capítulo sobre conjuntos, números y porcentajes.
:::

:::attenzione
El cuadrado de una suma *no* es la suma de los cuadrados. En el caso de $a = 3$ y $b = 2$, se deduce que $(3 + 2)^2 = 25$, mientras que $3^2 + 2^2 = 13$. La diferencia es el doble del producto, $2 \cdot 3 \cdot 2 = 12$. Del mismo modo, $(a + b)^3$ difiere de $a^3 + b^3$ porque $(1 + 1)^3 = 8$ y $1^3 + 1^3 = 2$.
:::

## División de polinomios y regla de Ruffini

:::teorema{#divisione-polinomi titolo="División de polinomios"}
Dados dos polinomios $A(x)$ y $B(x)$, con $B(x)$ distintos de cero, hay polinomios únicos $Q(x)$, el **cociente**, y $R(x)$, el **resto**, de tal manera que
$$
A(x) = B(x) \cdot Q(x) + R(x)
$$
y $R(x)$ es cero o tiene un grado menor que el grado de $B(x)$. Decimos que $A(x)$ es **divisible** por $B(x)$ si el resto es el polinomio cero. La división larga funciona como lo hace con los números, con los polinomios dispuestos en potencias descendentes.

- Dividir el plazo principal del dividendo por el plazo principal del divisor para obtener un término del cociente.
- Multiplicar este término por el divisor y resta el resultado del dividendo.
- Repetir con el polinomio resultante hasta que sea cero o su grado sea menor que el grado del divisor.

Por ejemplo, cuando se divide $x^3 - 2x^2 + 4x - 5$ por $x^2 + 1$, el primer término del cociente es $\dfrac{x^3}{x^2} = x$ y el segundo es $\dfrac{-2x^2}{x^2} = -2$. Dado que $(x^2 + 1)(x - 2) = x^3 - 2x^2 + x - 2$, se obtiene
$$
x^3 - 2x^2 + 4x - 5 = (x^2 + 1)(x - 2) + 3x - 3 ,
$$
Así que el cociente es $x - 2$ y el resto es $3x - 3$, de grado menor que $2$.
:::

:::teorema{#regola-ruffini titolo="Regla de Ruffini"}
Cuando el divisor es un binomio $x - a$, la división sintética (**regla de Ruffini**) da el cociente y el resto usando solo coeficientes. Escribir los coeficientes del dividendo en una fila, insertando $0$ para los términos que faltan, y pon $a$ a la izquierda. Baja el primer coeficiente. Luego multiplica cada nuevo número en la fila inferior por $a$, escribe el producto bajo el siguiente coeficiente y agrega. Para dividir $2x^3 - 3x^2 + 5$ por $x - 2$, establezca el cálculo de la siguiente manera.
$$
\begin{array}{c|ccc|c}
 & 2 & -3 & 0 & 5 \\
2 & & 4 & 2 & 4 \\ \hline
 & 2 & 1 & 2 & 9
\end{array}
$$
El último número es el resto, $R = 9$. Los otros números son los coeficientes del cociente, cuyo grado es uno menos que el grado del dividendo, dando $Q(x) = 2x^2 + x + 2$. Si el divisor es $x + a$, escribe $-a$ a la izquierda porque $x + a = x - (-a)$.
:::

:::attenzione
El $0$ por cada término faltante es esencial. Cuando se divide $2x^3 - 3x^2 + 5$ por $x - 2$, escribir solo los coeficientes $2$, $-3$ y $5$ en su lugar dividiría $2x^2 - 3x + 5$, dando el resto $7$ en lugar de $9$.
:::

::::teorema{#teorema-resto titolo="Teorema del resto"}
El resto cuando un polinomio $P(x)$ se divide por $x - a$ es $P(a)$. El teorema nos permite encontrar el resto sin realizar la división. Por ejemplo, el resto cuando $2x^3 - 3x^2 + 5$ se divide por $x - 2$ es
$$
P(2) = 16 - 12 + 5 = 9 ,
$$
De acuerdo con la división sintética. Para el divisor $x + 3$, calcule $P(-3)$ en su lugar.

:::dimostrazione
El divisor $x - a$ tiene un grado $1$, y, por tanto, cualquier resto distinto de cero tiene un grado $0$ y el resto es una constante $R$. $P(x) = (x - a)\,Q(x) + R$ por cada $x$. La sustitución $x = a$ hace cero el primer término y deja $P(a) = R$.
:::
::::

:::teorema{#teorema-ruffini titolo="Divisibilidad por x − a"}
Un polinomio $P(x)$ es divisible por $x - a$ si y solo si $P(a) = 0$. Esto se deduce del teorema del resto porque el resto después de la división por $x - a$ es exactamente $P(a)$. Un número $a$ para el cual $P(a) = 0$ es un **cero** (o **raíz**) del polinomio. Por ejemplo, $P(x) = x^3 - 2x^2 - 5x + 6$ es cero en $1$ porque $1 - 2 - 5 + 6 = 0$, y, por tanto, es divisible por $x - 1$. Cada cero da un punto donde el gráfico cumple con el eje $x$.

::grafico{f="x^3-2*x^2-5*x+6" punti="-2,0,pieno;1,0,pieno;3,0,pieno" xmin=-3.5 xmax=4.5 ymin=-10 ymax=10 nomi="x,y" legenda="y = x^3 - 2x^2 - 5x + 6" titolo="La gráfica de $P(x) = x^3 - 2x^2 - 5x + 6$ corta el eje $x$ en $-2$, $1$ y $3$, por lo que $P(x)$ es divisible por $x + 2$, $x - 1$ y $x - 3$."}

:::

:::osservazione{#zeri-razionali titolo="Cálculo de ceros"}
Si un polinomio tiene coeficientes enteros, busque sus ceros enteros entre los divisores positivos y negativos del término independiente. Para $x^3 - 2x^2 - 5x + 6$ los candidatos son $\pm 1$, $\pm 2$, $\pm 3$ y $\pm 6$. Si el coeficiente principal difiere de $1$, los posibles ceros racionales son fracciones $\dfrac{p}{q}$, donde $p$ divide el término independiente y $q$ divide el coeficiente principal. Por ejemplo, $2x^2 + x - 1$ es cero en $\dfrac{1}{2}$ porque $\dfrac{2}{4} + \dfrac{1}{2} - 1 = 0$.
:::

## Factorización

:::definizione{#scomposizione titolo="Factorización"}
**Factorizar** un polinomio consiste en escribirlo como producto de polinomios de menor grado. Un polinomio que no se puede factorizar de este modo es **irreducible**. Una factorización es completa cuando todos los factores son irreducibles. Por ejemplo, $x^3 - 4x = x(x - 2)(x + 2)$. El factoraje nos ayuda a simplificar expresiones racionales y resolver ecuaciones y inecuaciones, como se ilustra en el capítulo sobre ecuaciones, inecuaciones y sistemas.
:::

:::teorema{#raccoglimento titolo="Extracción de factor común y factorización por agrupación"}
- **Factorizar un factor común** utiliza la propiedad distributiva cuando cada término comparte un factor, como en $ab + ac = a(b + c)$. El factor común más grande es el máximo común divisor de los coeficientes por las variables comunes, cada uno elevado a su exponente más pequeño, como en $6x^3y - 9x^2y^2 = 3x^2y\,(2x - 3y)$.
- La **factorización por agrupación** empieza por ordenar los términos de modo que los de cada grupo tengan un factor común. Luego factoriza el polinomio común a los grupos.
$$
\begin{aligned}
ax + ay + 2x + 2y &= a(x + y) + 2(x + y) \\[6pt]
&= (x + y)(a + 2) .
\end{aligned}
$$

Comprobar el resultado multiplicando los factores y verificando que dan el polinomio original.
:::

:::teorema{#scomposizione-prodotti-notevoli titolo="Factorización mediante identidades notables"}
La lectura de las fórmulas especiales de los productos de derecha a izquierda da las siguientes factorizaciones.

- La **diferencia de cuadrados** se factoriza como $a^2 - b^2 = (a - b)(a + b)$, por ejemplo, $9x^2 - 25 = (3x - 5)(3x + 5)$.
- Un **trinomio cuadrado perfecto** se factoriza como $a^2 \pm 2ab + b^2 = (a \pm b)^2$, por ejemplo, $4x^2 - 12x + 9 = (2x - 3)^2$.
- Un **cubo perfecto** factores como $a^3 \pm 3a^2b + 3ab^2 \pm b^3 = (a \pm b)^3$.

Un trinomio es el cuadrado de un binomio solo si dos términos son cuadrados y el tercero es dos veces el producto de sus raíces cuadradas firmadas. En $4x^2 - 12x + 9$ se deduce que $4x^2 = (2x)^2$, $9 = 3^2$ y $12x = 2 \cdot 2x \cdot 3$. Una diferencia de cuadrados puede ocurrir más de una vez, como en $x^4 - 16 = (x^2 - 4)(x^2 + 4) = (x - 2)(x + 2)(x^2 + 4)$.
:::

:::attenzione
La suma de dos cuadrados $a^2 + b^2$ no se factoriza en factores lineales reales. Por ejemplo, $x^2 + 4$ es siempre mayor o igual que $4$, y, por tanto, no tiene cero real ni factor lineal. La factorización propuesta $(x + 2)^2$ es incorrecta porque es igual a $x^2 + 4x + 4$.
:::

:::teorema{#somma-differenza-cubi titolo="Suma y diferencia de cubos"}
Para dos números cualquiera $a$ y $b$,
$$
a^3 - b^3 = (a - b)(a^2 + ab + b^2) ,
\qquad
a^3 + b^3 = (a + b)(a^2 - ab + b^2) .
$$
Las fórmulas se pueden comprobar multiplicando los factores de la derecha. El segundo factor **se parece a un cuadrado perfecto**, pero su término central es el producto $ab$ en vez del doble de ese producto. Es irreductible aquí. Por ejemplo, $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$ y $27a^3 + 1 = (3a + 1)(9a^2 - 3a + 1)$.
:::

:::teorema{#trinomio-somma-prodotto titolo="Trinomio cuadrático con coeficiente principal 1"}
Si hay dos números $m$ y $n$ con la suma $s$ y el producto $p$, entonces
$$
x^2 + sx + p = (x + m)(x + n) .
$$
La regla se cumple porque $(x + m)(x + n) = x^2 + (m + n)x + mn$. Para el factor $x^2 - 7x + 10$, busque dos números con la suma $-7$ y el producto $10$. Son $-2$ y $-5$, y, por tanto, $x^2 - 7x + 10 = (x - 2)(x - 5)$. Comience con el producto. Si es positivo, ambos números tienen el mismo signo que su suma. Si es negativo, sus signos son opuestos.
:::

:::teorema{#trinomio-secondo-grado titolo="Trinomio cuadrático"}
Sea el $ax^2 + bx + c$ un trinomio cuadrático con el $a \neq 0$, y sea el $\Delta = b^2 - 4ac$ su discriminante.

- Si es $\Delta > 0$, la ecuación $ax^2 + bx + c = 0$ tiene raíces $x_1$ y $x_2$, y $ax^2 + bx + c = a(x - x_1)(x - x_2)$.
- Si $\Delta = 0$, las dos raíces coinciden y $ax^2 + bx + c = a(x - x_1)^2$.
- Si es $\Delta < 0$, el polinomio cuadrático es irreducible sobre los números reales.

Las raíces se pueden encontrar usando la fórmula de la ecuación de segundo grado, revisada en el capítulo sobre ecuaciones, inecuaciones y sistemas. Se deduce que la referencia $3x^2 - 5x - 2$ es $\Delta = 25 + 24 = 49$, y, por tanto, $x = \dfrac{5 \pm 7}{6}$, o $x_1 = 2$ y $x_2 = -\dfrac{1}{3}$. Por tanto
$$
3x^2 - 5x - 2 = 3(x - 2)\left(x + \frac{1}{3}\right) = (x - 2)(3x + 1) ,
$$
donde el coeficiente $3$ se ha multiplicado por el segundo factor para eliminar la fracción.

::grafico{f="3*x^2-5*x-2" punti="2,0,pieno;-0.3333,0,pieno" xmin=-2 xmax=3.5 ymin=-5 ymax=8 nomi="x,y" legenda="y = 3x^2 - 5x - 2" titolo="La parábola $y = 3x^2 - 5x - 2$ cruza el eje $x$ en $-\dfrac{1}{3}$ y $2$, los ceros de los factores $3x + 1$ y $x - 2$."}

:::

:::teorema{#scomposizione-ruffini titolo="Factorización mediante la regla de Ruffini"}
Si $a$ es un cero de $P(x)$, entonces $P(x) = (x - a)\,Q(x)$, donde $Q(x)$ es el cociente obtenido dividiendo por $x - a$ usando división sintética. Usar este método cuando los demás no se aplican. Para $P(x) = x^3 - 2x^2 - 5x + 6$ el cero $1$ da
$$
\begin{array}{c|ccc|c}
 & 1 & -2 & -5 & 6 \\
1 & & 1 & -1 & -6 \\ \hline
 & 1 & -1 & -6 & 0
\end{array}
$$
$P(x) = (x - 1)(x^2 - x - 6)$. Para factorizar el polinomio cuadrático $x^2 - x - 6$, necesitamos dos números con suma $-1$ y producto $-6$. Son $-3$ y $2$, y, por tanto, la factorización completa es $P(x) = (x - 1)(x - 3)(x + 2)$.
:::

:::osservazione{#ordine-scomposizione titolo="Elección de un método de factorización"}
Al factorizar un polinomio, primero busque un factor común a todos sus términos. Luego cuenta los términos.

- Con dos términos, busca una diferencia de cuadrados o una suma o diferencia de cubos.
- Con tres términos, busca un cuadrado perfecto o un trinomio cuadrático.
- Con cuatro términos, intenta agrupar o buscar un cubo perfecto.
- En otros casos, intente la división sintética.

Comprobar cada factor nuevamente porque puede tener un factor adicional, como en $2x^3 - 18x = 2x(x^2 - 9) = 2x(x - 3)(x + 3)$.
:::

## Máximo común divisor y mínimo común múltiplo de monomios y polinomios

:::definizione{#mcd-mcm titolo="Máximo común divisor y mínimo común múltiplo"}
Factorizar todos los monomios o polinomios dados.

- El **máximo común divisor** (MCD) es el producto de los factores *comunes a todas* las expresiones, cada uno elevado a su menor exponente.
- El **mínimo común múltiplo** (MC) es el producto de todos los factores que se producen en cualquier expresión, cada uno incluido *solo una vez* y elevado a su máximo exponente.

Para los coeficientes numéricos, tome su MCD o mcm, respectivamente. Los monomios $12a^3b$ y $18a^2b^2$ tienen MCD $= 6a^2b$ y mcm $= 36a^3b^2$. Para los polinomios
$$
x^2 - x = x(x - 1),
\qquad
x^2 - 1 = (x - 1)(x + 1),
\qquad
2x - 2 = 2(x - 1)
$$
el MCD es $x - 1$ y el mcm es $2x(x - 1)(x + 1)$. El mcm de los denominadores da el denominador menos común al agregar expresiones racionales.
:::

## Fracciones algebraicas

:::definizione{#frazione-algebrica titolo="Fracciones algebraicas y restricciones de dominio"}
Una **expresión racional** es un cociente $\dfrac{A(x)}{B(x)}$ de dos polinomios, donde $B(x)$ no es el polinomio cero. El cociente se define solo para valores de $x$ que no hacen su denominador cero. Estos requisitos son sus **restricciones de dominio**. Para encontrarlos, factoriza el denominador y requiere que cada factor sea distinto de cero. Por ejemplo, el denominador de $\dfrac{x + 1}{x^2 - 3x}$ es $x(x - 3)$, y, por tanto, la expresión se define para
$$
\begin{cases}
x \neq 0 \\
x \neq 3
\end{cases}
$$
El numerador no afecta a las restricciones de dominio. En $x = -1$, la expresión se define e iguala a $0$.
:::

:::teorema{#semplificazione-frazioni titolo="Simplificación"}
Dividir el numerador y el denominador de una expresión racional por el mismo factor distinto de cero conserva su valor dondequiera que se defina. Para simplificar, factorice el numerador y el denominador y cancele los factores comunes. Escribir las restricciones de dominio *antes* de simplificar. También se aplican después.
$$
\frac{x^2 - 1}{x - 1} = \frac{(x - 1)(x + 1)}{x - 1} = x + 1 ,
\qquad
x \neq 1 .
$$
Las dos expresiones coinciden por cada $x \neq 1$. En $x = 1$ la fracción original es indefinida, mientras que $x + 1$ es igual a $2$.

::grafico{f="x+1" punti="1,2,vuoto" xmin=-3 xmax=3.5 ymin=-2 ymax=4.5 nomi="x,y" legenda="y = \dfrac{x^2 - 1}{x - 1}" titolo="La gráfica de $y = \dfrac{x^2 - 1}{x - 1}$ es la recta $y = x + 1$ con el punto $(1;2)$ eliminado porque la fracción no está definida allí."}

:::

:::attenzione
Solo se pueden cancelar *factores*, nunca términos individuales de una suma. Por ejemplo, $\dfrac{x + 3}{x}$ difiere de $3$ porque en $x = 1$ la fracción es igual a $4$. Asimismo, $\dfrac{x^2 + 4}{x + 2}$ no puede simplificarse porque $x^2 + 4$ es irreducible y no tiene el factor $x + 2$.
:::

:::teorema{#operazioni-frazioni titolo="Operaciones con fracciones algebraicas"}
Sumar, multiplica y divide expresiones racionales usando las mismas reglas que para las fracciones numéricas, después de identificar las restricciones de dominio.

- Para **sumar o restar**, factoriza los denominadores y usa su mcm como denominador común. Multiplicar cada numerador por el mcm dividido por su denominador original. Por tanto, $x \neq \pm 1$, esto da
$$
\frac{1}{x - 1} - \frac{2}{x^2 - 1} = \frac{(x + 1) - 2}{(x - 1)(x + 1)} = \frac{x - 1}{(x - 1)(x + 1)} = \frac{1}{x + 1} .
$$
- Para **multiplicar**, multiplica los numeradores y los denominadores, primero cancelando factores comunes incluso a través de fracciones. Por ejemplo, $\dfrac{x^2 - 4}{3x} \cdot \dfrac{6}{x + 2} = \dfrac{2(x - 2)}{x}$ para $x \neq 0$ y $x \neq -2$.
- Para **dividir**, multiplica la primera fracción por el recíproco de la segunda. También se requiere que el numerador de la segunda fracción sea distinto de cero porque se convierte en un denominador.

Simplificar el resultado de una adición, como en el ejemplo, donde el numerador $x - 1$ se cancela con el mismo factor en el denominador.
:::

## Métodos abreviados para preguntas de opción múltiple

:::osservazione{#sostituzione-valori titolo="Sustitución de un valor"}
Una identidad entre expresiones algebraicas, como una fórmula de producto especial o una factorización, se mantiene para *cada* valor permisible de las variables. Por tanto, sustituya un número conveniente en la expresión dada y cada opción, y elimine las opciones que le dan un valor diferente. Para encontrar la opción equivalente a $x^3 - 8$, proceda de la siguiente manera.

- Con $x = 3$ la expresión dada es igual a $27 - 8 = 19$.
- La elección $(x - 2)(x^2 + 2x + 4)$ es igual a $1 \cdot 19 = 19$, mientras que $(x - 2)^3$ es igual a $1$ y $(x - 2)(x^2 + 4x + 4)$ es igual a $25$.

Los valores como $2$ o $3$ funcionan bien porque $0$ y $1$ dan el mismo valor para muchas expresiones diferentes. Para las fracciones el valor debe satisfacer las restricciones de dominio. Si dos opciones dan el mismo resultado en un valor, intente un segundo valor para distinguirlas.
:::

:::osservazione{#controlli-rapidi titolo="Comprobación de grados, coeficientes y signos"}
Muchas opciones incorrectas pueden ser eliminadas sin expandir completamente la expresión.

- Comprobar el **término principal y el término independiente**. En un producto, el coeficiente principal es el producto de los coeficientes principales de los factores, y el término independiente es el producto de sus términos independientes. La expansión de $(2x - 3)(x^2 + x - 1)$ comienza con $2x^3$ y termina con $+3$.
- Comprobar la **suma de los coeficientes**. El valor $P(1)$ es igual a esta suma y debe coincidir con la expresión dada y la elección correcta.
- Comprobar el **resto**. El resto de la división por $x - a$ es $P(a)$, y, por tanto, no hay necesidad de división sintética. Un polinomio es divisible por $x - a$ si $P(a) = 0$.
- Revisa las **restricciones de dominio**. Cuando las opciones difieren solo en sus restricciones, factoriza el denominador de la expresión original antes de cancelar cualquier factor.

Las opciones que difieren solo en un signo generalmente implican un término cruzado o un signo menos frente a un polinomio. Comprobar el coeficiente correspondiente es suficiente.
:::
