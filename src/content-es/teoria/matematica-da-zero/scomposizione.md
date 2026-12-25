---
titolo: "Factorización y fracciones algebraicas"
sommario: "Cómo factorizar un polinomio mediante factores comunes, productos notables y la suma y el producto de dos números en un trinomio, cómo calcular el MCD y el mcm de polinomios y cómo simplificar y operar con fracciones algebraicas respetando las restricciones de su dominio."
---

## Qué significa factorizar

:::definizione{#scomposizione-in-fattori titolo="Factorización"}
**Factorizar** un polinomio significa escribirlo como producto de polinomios de menor grado. Cada polinomio en el producto se llama **factor**. El grado de un polinomio en $x$ es el máximo exponente de $x$, como vimos en el capítulo sobre monomios y polinomios.

En términos simples, convertimos una suma en un producto, al igual que factorizamos un número cuando escribimos $12 = 2^2 \cdot 3$. Por ejemplo,
$$
x^2 + 3x = x\,(x + 3) .
$$
El polinomio $x^2 + 3x$ tiene grado $2$, mientras que sus factores $x$ y $x + 3$ tienen grado $1$. Las dos formas dan el mismo valor para cualquier número sustituido por $x$. Con $x = 2$, se deduce que $4 + 6 = 10$ y también $2 \cdot 5 = 10$.

La factorización permite simplificar expresiones racionales, es decir, fracciones que contienen variables, y hallar los valores que anulan un polinomio.
:::

:::esempio{titolo="Comprobación de una factorización mediante el producto"}
Para comprobar que $(x - 2)(x + 5)$ es la factorización de $x^2 + 3x - 10$, multiplica los dos factores:
$$
\begin{aligned}
(x - 2)(x + 5) &= x^2 + 5x - 2x - 10 \\[6pt]
&= x^2 + 3x - 10 .
\end{aligned}
$$
El producto es igual al polinomio original, por lo que la factorización es correcta.
:::

:::definizione{#polinomio-irriducibile titolo="Polinomios irreducibles y factorización completa"}
Un polinomio que no puede escribirse como un producto de polinomios de grado inferior se llama **irreducible**. Cada polinomio lineal, como $x + 3$ o $2x - 5$, es irreducible. Una factorización es **completa** cuando todos sus factores distintos de los números son irreducibles.

Cada polinomio lineal es cero en exactamente un valor de su variable. Por ejemplo, $x - 2$ es igual a cero para $x = 2$, y $2x + 1$ es igual a cero para $x = -\dfrac{1}{2}$ porque $2 \cdot \left(-\dfrac{1}{2}\right) + 1 = 0$. Por tanto, un producto que contiene el factor $x - 2$ es cero para $x = 2$. El polinomio $x^2 + 4$, sin embargo, nunca es cero porque $x^2$ es mayor o igual que $0$, por lo que $x^2 + 4 \geq 4$. Por tanto, $x^2 + 4$ no tiene factores lineales y es irreducible.

::grafico{f="x^2-4;x^2+4" xmin=-4 xmax=4 ymin=-5 ymax=12 punti="-2,0,pieno;2,0,pieno" nomi="x,y" titolo="La gráfica de $y = x^2 - 4$ corta el eje $x$ en $x = -2$ y $x = 2$, donde se anulan los factores de $(x + 2)(x - 2)$. La gráfica de $y = x^2 + 4$ se mantiene por encima del eje $x$ y nunca alcanza el valor cero"}
:::

## Extracción de un factor común y factorización por agrupación

:::richiamo{titolo="Propiedad distributiva"}
Para todos los números $a$, $b$ y $c$, tenemos
$$
a \cdot (b + c) = a \cdot b + a \cdot c .
$$
:::

:::teorema{#raccoglimento-totale titolo="Extracción de un factor común"}
Si todos los términos de un polinomio comparten un factor, el polinomio es igual a ese factor multiplicado por el polinomio obtenido dividiendo cada término por el factor. Este método se llama **extracción de factor común** y consiste en sacar un factor común.

Esta es la propiedad distributiva leída de derecha a izquierda. Por ejemplo,
$$
3x + 6 = 3 \cdot x + 3 \cdot 2 = 3\,(x + 2) .
$$
Con $x = 1$ el polinomio es igual a $3 + 6 = 9$ y el producto es igual a $3 \cdot 3 = 9$.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,4 0,4;4,0 7,0 7,4 4,4" linee="0,0 7,0 7,4 0,4 0,0;4,0 4,4;0,4.6 7,4.6" etichette="1.55,1.9,x²;5.05,1.9,3x;1.85,-0.65,x;5.35,-0.65,3;-0.75,1.9,x;2.85,5.05,x + 3" xmin=-1.3 xmax=8 ymin=-1.3 ymax=5.7 titolo="El rectángulo de lados $x$ y $x + 3$ está formado por un cuadrado de área $x^2$ y un rectángulo de área $3x$, por lo que $x^2 + 3x = x\,(x + 3)$"}

:::

:::esempio{titolo="Elección del factor común"}
El factor común es el producto del máximo común divisor de los coeficientes por las variables presentes en *todos* los términos, cada una elevada a su menor exponente.

En el polinomio $6x^3 - 9x^2$ los coeficientes son $6$ y $9$, y $\operatorname{MCD}(6, 9) = 3$. La variable $x$ aparece en ambos términos, con el menor exponente $2$. Por tanto, el factor común es $3x^2$. Dividir los términos da $\dfrac{6x^3}{3x^2} = 2x$ y $\dfrac{9x^2}{3x^2} = 3$, así que
$$
6x^3 - 9x^2 = 3x^2\,(2x - 3) .
$$
De manera similar, $10x^2 y - 15xy^2 = 5xy\,(2x - 3y)$ porque $\operatorname{MCD}(10, 15) = 5$ y las variables $x$ y $y$ aparecen en ambos términos con el exponente $1$ más pequeño.
:::

:::attenzione
Cuando un término coincide con el factor común, en su lugar se escribe $1$ en el segundo factor, porque al dividir el término por sí mismo se obtiene $1$. Por ejemplo, $5x^2 + 5x = 5x\,(x + 1)$. Escribir $5x \cdot x$ es incorrecto. Para $x = 1$ el polinomio es igual a $5 + 5 = 10$, mientras que $5x \cdot x$ es igual a $5$.
:::

:::osservazione
El factor común puede ser un binomio. En $3x\,(x - 2) + 5\,(x - 2)$ ambos términos contienen $x - 2$, así que
$$
3x\,(x - 2) + 5\,(x - 2) = (x - 2)(3x + 5) .
$$
También se puede extraer un número negativo como factor común. Por ejemplo, $-2x - 6 = -2\,(x + 3)$ porque $-2 \cdot x = -2x$ y $-2 \cdot 3 = -6$.
:::

:::teorema{#raccoglimento-parziale titolo="Factorización por agrupación"}
Cuando no hay ningún factor común a todos los términos, se pueden agrupar los términos y extraer un factor común de cada grupo. Si en ambos grupos queda el mismo polinomio, este se extrae a su vez como factor común. Este método se llama **factorización por agrupación**. Por ejemplo,
$$
\begin{aligned}
ax + ay + 2x + 2y &= a\,(x + y) + 2\,(x + y) \\[6pt]
&= (x + y)(a + 2) .
\end{aligned}
$$
En el primer grupo se extrae $a$ y en el segundo, $2$, por lo que en ambos queda $x + y$. Con $a = 1$, $x = 3$ y $y = 4$ el polinomio es igual a $3 + 4 + 6 + 8 = 21$ y el producto es igual a $7 \cdot 3 = 21$.
:::

:::esempio{titolo="Factorización por agrupación con una variable"}
En el polinomio $x^3 - 2x^2 + 3x - 6$ se agrupan los dos primeros términos por un lado y los dos últimos por otro:
$$
\begin{aligned}
x^3 - 2x^2 + 3x - 6 &= x^2\,(x - 2) + 3\,(x - 2) \\[6pt]
&= (x - 2)(x^2 + 3) .
\end{aligned}
$$
La factorización es completa porque $x - 2$ tiene grado $1$ y $x^2 + 3$ nunca es igual a cero, dado que $x^2 + 3 \geq 3$.
:::

:::osservazione
A veces conviene extraer un factor negativo de un grupo para que quede el mismo polinomio que en el otro. En el polinomio $ax - ay - 2x + 2y$ se extrae $-2$ de los dos últimos términos porque $-2 \cdot x = -2x$ y $-2 \cdot (-y) = 2y$:
$$
\begin{aligned}
ax - ay - 2x + 2y &= a\,(x - y) - 2\,(x - y) \\[6pt]
&= (x - y)(a - 2) .
\end{aligned}
$$
:::

## Diferencia de cuadrados y cuadrado de un binomio

:::richiamo{titolo="Productos notables"}
Para todos los números $a$ y $b$, se mantienen las siguientes identidades:
$$
(a + b)(a - b) = a^2 - b^2 ,
$$
$$
(a + b)^2 = a^2 + 2ab + b^2 ,
\qquad
(a - b)^2 = a^2 - 2ab + b^2 .
$$
:::

:::teorema{#differenza-di-quadrati titolo="Diferencia de cuadrados"}
La **base** de un cuadrado es el número o monomio que, elevado al cuadrado, da ese resultado. Una diferencia de dos cuadrados es igual al producto de la suma de las bases y su diferencia:
$$
a^2 - b^2 = (a + b)(a - b) .
$$
Por ejemplo, la base de $9$ es $3$ y la base de $4x^2$ es $2x$. Por tanto
$$
x^2 - 9 = (x + 3)(x - 3) ,
\qquad
4x^2 - 25 = (2x + 5)(2x - 5) .
$$
La regla también es útil en cálculos numéricos. Por ejemplo, $10^2 - 3^2 = 13 \cdot 7 = 91$, y de hecho $100 - 9 = 91$.

::grafico{assi=0 uguale=1 poligoni="0,0 5,0 5,3 3,3 3,5 0,5;8,0 13,0 13,3 8,3;13,0 15,0 15,3 13,3" linee="0,0 5,0 5,3 3,3 3,5 0,5 0,0;0,3 3,3;8,0 15,0 15,3 8,3 8,0;13,0 13,3" segmenti="3,5,5,5;5,3,5,5" etichette="2.3,-0.7,a;-0.7,2.4,a;3.8,5.4,b;1.0,4.0,A;2.2,1.3,B;10.3,1.3,B;13.75,1.3,A;10.6,-0.7,a + b;15.3,1.3,a − b;6.1,1.5,→" xmin=-1.2 xmax=17.6 ymin=-1.3 ymax=6 titolo="Del cuadrado de lado $a$ se quita el cuadrado de lado $b$. Las piezas restantes $A$ y $B$ forman un rectángulo de lados $a + b$ y $a - b$, por lo que $a^2 - b^2 = (a + b)(a - b)$"}

:::

:::attenzione
Una suma de dos cuadrados, como $x^2 + 9$, difiere tanto de $(x + 3)(x - 3)$ como de $(x + 3)^2$. En efecto, $(x + 3)(x - 3) = x^2 - 9$ y $(x + 3)^2 = x^2 + 6x + 9$. Para $x = 1$, el binomio $x^2 + 9$ es igual a $10$, mientras que $(x + 3)(x - 3)$ es igual a $-8$ y $(x + 3)^2$ es igual a $16$. El binomio $x^2 + 9$ es irreducible porque $x^2 + 9 \geq 9$, por lo que nunca es igual a cero.
:::

:::teorema{#quadrato-di-binomio titolo="Trinomio cuadrado perfecto"}
Un trinomio en el que dos términos son cuadrados y el tercero es dos veces el producto de sus bases es el cuadrado de un binomio:
$$
a^2 + 2ab + b^2 = (a + b)^2 ,
\qquad
a^2 - 2ab + b^2 = (a - b)^2 .
$$
El signo dentro del binomio es el signo del doble del producto. En el trinomio $x^2 + 6x + 9$, los cuadrados son $x^2$ y $9 = 3^2$, y el doble del producto de las bases es $2 \cdot x \cdot 3 = 6x$, por lo que
$$
x^2 + 6x + 9 = (x + 3)^2 .
$$
En el trinomio $4x^2 - 20x + 25$ las bases son $2x$ y $5$, y $2 \cdot 2x \cdot 5 = 20x$. Dos veces el producto tiene un signo menos, por lo que $4x^2 - 20x + 25 = (2x - 5)^2$.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,4 0,4;4,0 7,0 7,4 4,4;0,4 4,4 4,7 0,7;4,4 7,4 7,7 4,7" linee="0,0 7,0 7,7 0,7 0,0;4,0 4,7;0,4 7,4" etichette="1.55,1.9,x²;5.05,1.9,3x;1.55,5.35,3x;5.3,5.35,9;1.85,-0.65,x;5.35,-0.65,3;-0.75,1.9,x;-0.75,5.35,3" xmin=-1.3 xmax=8 ymin=-1.3 ymax=7.7 titolo="El cuadrado de lado $x + 3$ está formado por un cuadrado de área $x^2$, dos rectángulos de área $3x$ cada uno y un cuadrado de área $9$, por lo que $(x + 3)^2 = x^2 + 6x + 9$"}

:::

:::attenzione
El trinomio $x^2 + 2x + 4$ difiere de $(x + 2)^2$. Los términos $x^2$ y $4$ son cuadrados con bases $x$ y $2$, pero el doble del producto de las bases es $2 \cdot x \cdot 2 = 4x$, y el término lineal del trinomio es $2x$. En efecto, $(x + 2)^2 = x^2 + 4x + 4$. Para $x = 1$ el trinomio es igual a $7$ y $(x + 2)^2$ es igual a $9$.
:::

## Factorización de un trinomio mediante una suma y un producto

:::teorema{#trinomio-somma-prodotto titolo="Factorización de un trinomio de segundo grado mediante una suma y un producto"}
Consideremos un trinomio $x^2 + sx + p$, en el que el coeficiente de $x^2$ es $1$. Si dos números $a$ y $b$ satisfacen
$$
\begin{cases}
a + b = s \\
a \cdot b = p
\end{cases}
$$
entonces
$$
x^2 + sx + p = (x + a)(x + b) .
$$
En otras palabras, se buscan dos números cuya *suma* sea el coeficiente de $x$ y cuyo *producto* sea el término sin $x$. La regla se deduce del producto
$$
(x + a)(x + b) = x^2 + bx + ax + ab = x^2 + (a + b)\,x + ab .
$$
Por ejemplo, $x^2 + 5x + 6 = (x + 2)(x + 3)$ porque $2 + 3 = 5$ y $2 \cdot 3 = 6$.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,4 0,4;4,0 7,0 7,4 4,4;0,4 4,4 4,6 0,6;4,4 7,4 7,6 4,6" linee="0,0 7,0 7,6 0,6 0,0;4,0 4,6;0,4 7,4" etichette="1.55,1.9,x²;5.05,1.9,3x;1.55,4.85,2x;5.3,4.85,6;1.85,-0.65,x;5.35,-0.65,3;-0.75,1.9,x;-0.75,4.85,2" xmin=-1.3 xmax=8 ymin=-1.3 ymax=6.7 titolo="El rectángulo de lados $x + 2$ y $x + 3$ tiene área $x^2 + 3x + 2x + 6 = x^2 + 5x + 6$. El término $6$ es el producto $2 \cdot 3$ y el coeficiente $5$ es la suma $2 + 3$"}

:::

:::esempio{titolo="Cálculo de los dos números"}
Se empieza por el producto porque hay pocos pares de enteros con un producto dado. Elegir los signos según la regla de los signos del capítulo sobre los números enteros.

En el trinomio $x^2 - 8x + 15$ el producto $15$ es positivo, por lo que los dos números tienen el mismo signo. La suma $-8$ es negativa, por lo que ambos números son negativos. De los pares $(-1, -15)$ y $(-3, -5)$, solo el segundo tiene la suma $-8$, así que
$$
x^2 - 8x + 15 = (x - 3)(x - 5) .
$$
En el trinomio $x^2 - x - 6$ el producto $-6$ es negativo, por lo que los dos números tienen signos opuestos. Los números $2$ y $-3$ tienen el producto $-6$ y la suma $-1$, por lo que $x^2 - x - 6 = (x + 2)(x - 3)$.

::grafico{f="x^2-8*x+15" xmin=0 xmax=8 ymin=-2 ymax=16 punti="3,0,pieno;5,0,pieno" nomi="x,y" titolo="El trinomio $x^2 - 8x + 15 = (x - 3)(x - 5)$ se anula para $x = 3$ y $x = 5$, que son los valores que anulan los dos factores"}
:::

:::osservazione
Si el coeficiente de $x^2$ es distinto de $1$ pero divide a todos los coeficientes, se extrae primero como factor común. Por ejemplo,
$$
2x^2 + 10x + 12 = 2\,(x^2 + 5x + 6) = 2\,(x + 2)(x + 3) .
$$
Si ningún par de enteros tiene la suma y el producto requeridos, como sucede con $x^2 + x + 1$, este método no se aplica.
:::

## Suma y diferencia de cubos

:::teorema{#somma-differenza-cubi titolo="Suma y diferencia de cubos"}
Para todos los números $a$ y $b$, se mantienen las siguientes identidades:
$$
a^3 + b^3 = (a + b)(a^2 - ab + b^2) ,
$$
$$
a^3 - b^3 = (a - b)(a^2 + ab + b^2) .
$$
La segunda identidad se puede verificar multiplicando porque los términos medios se cancelan en pares:
$$
\begin{aligned}
(a - b)(a^2 + ab + b^2) &= a^3 + a^2 b + ab^2 - a^2 b - ab^2 - b^3 \\[6pt]
&= a^3 - b^3 .
\end{aligned}
$$
La primera identidad se puede verificar de la misma manera. Por ejemplo,
$$
x^3 - 8 = (x - 2)(x^2 + 2x + 4) ,
\qquad
27x^3 + 1 = (3x + 1)(9x^2 - 3x + 1) ,
$$
porque $8 = 2^3$, $27x^3 = (3x)^3$ y $1 = 1^3$. Numéricamente, $3^3 - 1^3 = 27 - 1 = 26$ y $(3 - 1)(9 + 3 + 1) = 2 \cdot 13 = 26$.

::grafico{f="x^3-8" xmin=-3 xmax=4 ymin=-30 ymax=60 punti="2,0,pieno" nomi="x,y" titolo="La gráfica de $y = x^3 - 8 = (x - 2)(x^2 + 2x + 4)$ solo corta el eje $x$ en $x = 2$ porque el segundo factor nunca se anula"}
:::

:::osservazione{#falso-quadrato titolo="Factor de segundo grado en una suma o diferencia de cubos"}
El trinomio $a^2 + ab + b^2$, al igual que $a^2 - ab + b^2$, es el **factor de segundo grado de una diferencia o suma de cubos**. Se asemeja al cuadrado de un binomio, pero tiene el término $ab$ en lugar del doble del producto, $2ab$. Tal factor cuadrático es irreducible. Por ejemplo, $x^2 + 2x + 4$ se puede escribir como
$$
x^2 + 2x + 4 = x^2 + 2x + 1 + 3 = (x + 1)^2 + 3 .
$$
El cuadrado $(x + 1)^2$ es mayor o igual que $0$, por lo que $x^2 + 2x + 4 \geq 3$ para todo $x$. El trinomio nunca es cero por lo que no tiene factores lineales. Por tanto, la factorización $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$ está completa.
:::

:::osservazione{#scomposizione-completa titolo="Orden de aplicación de los métodos de factorización completa"}
Para obtener una factorización completa, se aplican los métodos en el siguiente orden.

1. Extraer el factor común si todos los términos comparten uno.
2. Si hay dos términos, aplicar la diferencia de cuadrados o la suma o diferencia de cubos.
3. Si hay tres términos, comprobar si forman el cuadrado de un binomio o factorizar el trinomio mediante una suma y un producto.
4. Para cuatro términos, factorizar por agrupación.

Volver al primer paso para cada factor obtenido hasta que todos sean irreducibles. Por ejemplo,
$$
2x^3 - 18x = 2x\,(x^2 - 9) = 2x\,(x + 3)(x - 3) ,
$$
$$
x^4 - 16 = (x^2 + 4)(x^2 - 4) = (x^2 + 4)(x + 2)(x - 2) .
$$
En el segundo ejemplo $x^4 = (x^2)^2$ y $16 = 4^2$, por lo que la diferencia de cuadrados se aplica dos veces. El factor $x^2 + 4$ es irreducible porque es $x^2 + 4 \geq 4$.
:::

## MCD y mcm de polinomios

:::richiamo{titolo="Cálculo del MCD y del mcm mediante factorización"}
Una vez que dos números se escriben como productos de números primos, el $\operatorname{MCD}$ es el producto de sus factores comunes, cada uno con su exponente más pequeño, y el $\operatorname{mcm}$ es el producto de todos sus factores, comunes o no, cada uno con su exponente más grande.
:::

:::definizione{#mcd-mcm-polinomi titolo="MCD y mcm de polinomios"}
El **máximo común divisor** y el **mínimo común múltiplo** de dos o más polinomios se calculan como en el caso de los números, después de factorizar por completo cada polinomio.

- El $\operatorname{MCD}$ es el producto de los factores comunes a todos los polinomios, cada uno elevado a su exponente más pequeño.
- El $\operatorname{mcm}$ es el producto de todos los factores, comunes o no, cada uno elevado a su máximo exponente.

Para los números $12 = 2^2 \cdot 3$ y $18 = 2 \cdot 3^2$, el resultado es $\operatorname{MCD}(12, 18) = 2 \cdot 3 = 6$ y $\operatorname{mcm}(12, 18) = 2^2 \cdot 3^2 = 36$. Para los polinomios $x^2 - 4 = (x + 2)(x - 2)$ y $x^2 + 4x + 4 = (x + 2)^2$, obtenemos
$$
\operatorname{MCD} = x + 2 ,
\qquad
\operatorname{mcm} = (x + 2)^2 (x - 2) .
$$
El $\operatorname{MCD}$ permite simplificar las expresiones racionales y el $\operatorname{mcm}$ proporciona el denominador común al sumarlas.
:::

:::esempio{titolo="MCD y mcm con un factor numérico"}
Considerar $6x^2 + 6x$ y $4x^2 - 4$. Las factorizaciones completas son
$$
6x^2 + 6x = 2 \cdot 3 \cdot x\,(x + 1) ,
\qquad
4x^2 - 4 = 2^2 \,(x + 1)(x - 1) .
$$
Los factores comunes son $2$ y $x + 1$, cada uno con el menor exponente $1$, por lo que $\operatorname{MCD} = 2\,(x + 1)$. El $\operatorname{mcm}$ incluye $2^2$, $3$, $x$, $x + 1$ y $x - 1$, por lo que $\operatorname{mcm} = 12x\,(x + 1)(x - 1)$.
:::

## Fracciones algebraicas y restricciones del dominio

:::definizione{#frazione-algebrica titolo="Fracción algebraica"}
Una **expresión racional** es un cociente $\dfrac{A}{B}$ en el que el numerador $A$ y el denominador $B$ son polinomios y $B$ contiene la variable. En términos simples, es una fracción que contiene variables. Por ejemplo,
$$
\frac{2x + 1}{x^2 - 4x}
$$
Es una expresión racional. Al sustituir la variable $x$ por un número se obtiene una fracción numérica. Con $x = 2$, se deduce que $\dfrac{4 + 1}{4 - 8} = \dfrac{5}{-4} = -\dfrac{5}{4}$.
:::

:::definizione{#condizioni-di-esistenza titolo="Restricciones del dominio"}
La división por cero no está definida, por lo que excluimos de una expresión racional los números que hacen que el denominador sea cero. Las **restricciones del dominio** son las condiciones que $x$ debe cumplir para que el denominador sea distinto de cero. En otras palabras, indican qué números pueden ocupar el lugar de $x$.

En la fracción $\dfrac{2x + 1}{x^2 - 4x}$, cuando $x = 4$ el denominador es igual a $16 - 16 = 0$ y el resultado es $\dfrac{9}{0}$, que no está definido. Por tanto, se excluye el valor $x = 4$.
:::

:::teorema{#legge-annullamento-prodotto titolo="Propiedad del producto nulo"}
Un producto es cero si y solo si al menos un factor es cero.

Por ejemplo, $3 \cdot 0 = 0$, mientras que un producto de números distintos de cero, tal como $2 \cdot (-5) = -10$, es distinto de cero. Esta propiedad nos ayuda a encontrar los valores excluidos porque un denominador factorizado es cero exactamente cuando uno de sus factores es cero.

En la fracción $\dfrac{2x + 1}{x^2 - 4x}$ se factoriza el denominador extrayendo el factor común y se obtiene $x^2 - 4x = x\,(x - 4)$. El factor $x$ es cero para $x = 0$, y el factor $x - 4$ es cero para $x = 4$ porque $4 - 4 = 0$. Ambos factores deben ser distintos de cero al mismo tiempo, por lo que las restricciones del dominio son
$$
\begin{cases}
x \neq 0 \\
x \neq 4
\end{cases}
$$

::grafico{assi=0 uguale=1 linee="-2.5,0 6.5,0;6.3,0.1 6.5,0 6.3,-0.1;-2,-0.08 -2,0.08;-1,-0.08 -1,0.08;0,-0.08 0,0.08;1,-0.08 1,0.08;2,-0.08 2,0.08;3,-0.08 3,0.08;4,-0.08 4,0.08;5,-0.08 5,0.08;6,-0.08 6,0.08" punti="0,0,vuoto;4,0,vuoto" etichette="-2.12,-0.4,−2;-1.12,-0.4,−1;-0.05,-0.4,0;0.95,-0.4,1;1.95,-0.4,2;2.95,-0.4,3;3.95,-0.4,4;4.95,-0.4,5;5.95,-0.4,6;6.45,0.25,x" xmin=-2.8 xmax=6.9 ymin=-0.7 ymax=0.5 titolo="En la fracción $\dfrac{2x + 1}{x^2 - 4x}$, los valores excluidos $x = 0$ y $x = 4$ se indican con círculos abiertos. Se admiten todos los demás números"}

:::

## Simplificación de fracciones algebraicas

:::richiamo{titolo="Fracciones equivalentes"}
Dividir el numerador y el denominador de una fracción por el mismo número distinto de cero da una fracción equivalente.
:::

:::teorema{#semplificazione-frazioni-algebriche titolo="Simplificación de una fracción algebraica"}
Para simplificar una expresión racional, factorizar el numerador y denominador, establecer las restricciones del dominio, y dividir numerador y denominador por sus factores comunes, es decir, por su $\operatorname{MCD}$. Por la propiedad de las fracciones equivalentes, la fracción obtenida es equivalente a la original para todos los valores admisibles de $x$. Por ejemplo,
$$
\frac{x^2 - 9}{x^2 + 3x} = \frac{(x + 3)(x - 3)}{x\,(x + 3)} = \frac{x - 3}{x} ,
\qquad
\begin{cases}
x \neq 0 \\
x \neq -3
\end{cases}
$$
El factor común $x + 3$ es distinto de cero para todos los valores permitidos, por lo que la división entre $x + 3$ es válida. Con $x = 1$ la fracción original es igual a $\dfrac{1 - 9}{1 + 3} = \dfrac{-8}{4} = -2$ y la fracción simplificada es igual a $\dfrac{1 - 3}{1} = -2$.
:::

:::attenzione
Determinar las restricciones del dominio de la fracción original antes de simplificar. La fracción $\dfrac{x - 3}{x}$ se define incluso para $x = -3$, pero la fracción $\dfrac{x^2 - 9}{x^2 + 3x}$ con $x = -3$ se convierte en $\dfrac{0}{0}$, que no está definida. Por tanto, la condición $x \neq -3$ todavía se mantiene después de la simplificación.
:::

:::attenzione
Solo los *factores* comunes al numerador y al denominador pueden ser cancelados, nunca los términos individuales en una suma. La fracción $\dfrac{x + 3}{x + 5}$ difiere de la $\dfrac{3}{5}$. Para $x = 1$ la fracción es igual a $\dfrac{4}{6} = \dfrac{2}{3}$, que difiere de $\dfrac{3}{5}$.
:::

## Operaciones con fracciones algebraicas

:::teorema{#somma-frazioni-algebriche titolo="Suma y diferencia de fracciones algebraicas"}
Dos expresiones racionales se suman o restan como fracciones numéricas. El denominador común es el $\operatorname{mcm}$ de los denominadores. Multiplicar cada numerador por el cociente del denominador común y su propio denominador. Para los números, tenemos
$$
\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6} .
$$
Con variables, para $x \neq 1$ y $x \neq -1$, el denominador común de $\dfrac{1}{x - 1}$ y $\dfrac{2}{x + 1}$ es $(x - 1)(x + 1)$, así que
$$
\begin{aligned}
\frac{1}{x - 1} + \frac{2}{x + 1} &= \frac{(x + 1) + 2\,(x - 1)}{(x - 1)(x + 1)} \\[6pt]
&= \frac{x + 1 + 2x - 2}{(x - 1)(x + 1)} \\[6pt]
&= \frac{3x - 1}{(x - 1)(x + 1)} .
\end{aligned}
$$
Para $x = 2$, la suma original es igual a $1 + \dfrac{2}{3} = \dfrac{5}{3}$ y el resultado es igual a $\dfrac{6 - 1}{1 \cdot 3} = \dfrac{5}{3}$.
:::

:::teorema{#prodotto-quoziente-frazioni-algebriche titolo="Producto y cociente de fracciones algebraicas"}
El producto de dos expresiones racionales tiene como numerador el producto de sus numeradores y como denominador el producto de sus denominadores. Para dividir, se multiplica la primera fracción por la **inversa** de la segunda, es decir, por la fracción que se obtiene al intercambiar su numerador y su denominador. Antes de multiplicar, se factorizan todos los polinomios y se cancelan los factores comunes. Por ejemplo, con $x \neq -2$ y $x \neq 1$,
$$
\begin{aligned}
\frac{x^2 - 1}{x + 2} \cdot \frac{3x + 6}{x - 1} &= \frac{(x + 1)(x - 1)}{x + 2} \cdot \frac{3\,(x + 2)}{x - 1} \\[6pt]
&= 3\,(x + 1) .
\end{aligned}
$$
En la división, el numerador de la segunda fracción también se convierte en un denominador, por lo que ese numerador debe ser distinto de cero también. En el cociente
$$
\frac{x}{x + 3} : \frac{x^2}{x^2 - 9}
$$
el denominador $x^2 - 9 = (x + 3)(x - 3)$ proporciona las condiciones $x \neq -3$ y $x \neq 3$, y el numerador $x^2$ de la segunda fracción proporciona la condición $x \neq 0$. Las restricciones del dominio son
$$
\begin{cases}
x \neq -3 \\
x \neq 3 \\
x \neq 0
\end{cases}
$$
y el cociente es igual a
$$
\frac{x}{x + 3} \cdot \frac{(x + 3)(x - 3)}{x^2} = \frac{x - 3}{x} .
$$
Para $x = 1$ el cociente original es $\dfrac{1}{4} : \left(-\dfrac{1}{8}\right) = \dfrac{1}{4} \cdot (-8) = -2$ y el resultado es $\dfrac{1 - 3}{1} = -2$.
:::
