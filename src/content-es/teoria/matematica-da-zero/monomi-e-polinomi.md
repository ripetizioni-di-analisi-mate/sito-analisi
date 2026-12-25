---
titolo: "Monomios, polinomios y productos notables"
sommario: "Cómo se utilizan las letras para representar números, qué son los monomios y los polinomios, cómo se suman, se multiplican y se dividen y cómo se interpretan los productos notables como sumas de áreas."
---

## Letras en lugar de números

:::definizione{#espressione-letterale titolo="Expresión algebraica"}
Una **expresión algebraica** es una expresión en la que las letras representan algunos de los números, como $2a + 2b$ o $x^2 - 3x$. En otras palabras, cada letra representa un número que aún no se ha elegido. Los cálculos con expresiones algebraicas se llaman **manipulación algebraica**.

Un rectángulo de lados $a$ y $b$ tiene dos lados de longitud $a$ y dos de longitud $b$. Por tanto, su perímetro es $2p = 2a + 2b$, y esta fórmula es válida para *cada* rectángulo. Usar letras nos permite escribir un cálculo solo una vez y luego repetirlo con números diferentes.

::grafico{assi=0 uguale=1 poligoni="0,0 5,0 5,3 0,3" linee="0,0 5,0 5,3 0,3 0,0" etichette="2.4,-0.55,a;2.4,3.25,a;-0.55,1.4,b;5.2,1.4,b" xmin=-1 xmax=6 ymin=-1 ymax=4 titolo="Un rectángulo de lados $a$ y $b$ tiene perímetro $2p = 2a + 2b$. Si $a = 5$ cm y $b = 3$ cm, el perímetro es $2p = 16$ cm"}

:::

:::definizione{#valore-di-un-espressione titolo="Valor numérico de una expresión algebraica"}
Cuando se sustituye cada letra por un número, una expresión algebraica se convierte en una expresión numérica. Su resultado se llama el **valor** de la expresión para esos números. Por ejemplo, al sustituir $a = 5$ cm y $b = 3$ cm en la fórmula del perímetro del rectángulo se obtiene
$$
2p = 2 \cdot 5 + 2 \cdot 3 = 10 + 6 = 16 \text{ cm} .
$$
El signo de multiplicación generalmente se omite entre un número y una letra o entre dos letras. Así, $2a$ significa $2 \cdot a$, y $ab$ significa $a \cdot b$. Al sustituir las letras por números, se vuelve a escribir el punto de multiplicación $\cdot$.
:::

:::esempio{titolo="Valor numérico de una expresión con un número negativo"}
Se calcula el valor de $3x^2 - x$ para $x = -2$. En lugar de $x$ se escribe $(-2)$, de modo que el signo menos forma parte de la base de la potencia:
$$
\begin{aligned}
3 \cdot (-2)^2 - (-2) &= 3 \cdot 4 + 2 \\[6pt]
&= 12 + 2 = 14 .
\end{aligned}
$$
El orden de las operaciones requiere evaluar la potencia antes de multiplicarla. El cuadrado $(-2)^2$ es igual a $4$ porque el producto de dos números negativos es positivo, y $-(-2)$ es igual a $+2$ porque el opuesto de $-2$ es $2$.
:::

:::attenzione
Para $x = -2$, el valor de $x^2$ es $(-2)^2 = 4$. La notación $-2^2$ indica un número diferente, que es igual a $-4$ porque la potencia se evalúa antes de que se aplique el signo menos.
:::

:::osservazione{#lettere-al-denominatore titolo="Variables en el denominador"}
La división por cero no está definida. Por tanto, cuando una variable aparece en el denominador de una fracción, se excluyen los valores que anulan el denominador. Para $\dfrac{5}{x - 3}$ se requiere que $x - 3 \neq 0$, es decir, $x \neq 3$. Para $x = 4$, la expresión es igual a $\dfrac{5}{4 - 3} = \dfrac{5}{1} = 5$, mientras que para $x = 3$ no está definida.
:::

## Monomios

:::definizione{#monomio titolo="Monomio"}
Un **monomio** es una expresión algebraica formada únicamente multiplicando números y variables, con números naturales como exponentes de las variables. Ejemplos de monomios son $5x$, $-3a^2b$ y $\dfrac{1}{2}xy^3$. En otras palabras, un monomio contiene solo productos y potencias de variables, sin suma, resta o variables en el denominador. Por esta razón, $x + y$ y $\dfrac{3}{x}$ son expresiones algebraicas que no son monomios.

Los polinomios, que se estudian después de los monomios, son sumas de monomios. El monomio $4a$, por ejemplo, es el perímetro de un cuadrado de lado $a$, y para $a = 6$ cm su valor es $24$ cm.
:::

:::definizione{#forma-normale titolo="Forma reducida, coeficiente y parte literal"}
Un monomio está en **forma reducida** cuando contiene solo un factor numérico, escrito primero, y cada variable aparece solo una vez. El número se llama **coeficiente**, y el producto de las variables se llama **parte literal**. Por ejemplo, el monomio $2a \cdot 3ab$ en forma reducida es $6a^2b$ porque $2 \cdot 3 = 6$ y $a \cdot a = a^2$. El coeficiente de $6a^2b$ es $6$, y su parte literal es $a^2b$.

El monomio $x$ tiene un coeficiente $1$, y el monomio $-x$ tiene un coeficiente $-1$. Un número por sí mismo, como $7$, es un monomio sin parte literal. Un monomio con coeficiente $0$ es igual a $0$ para cada valor de sus variables y se llama monomio nulo.
:::

:::definizione{#grado-di-un-monomio titolo="Grado de un monomio"}
El grado de un monomio en una variable es el exponente de esa variable. El **grado** del monomio, también llamado su grado total, es la suma de los exponentes de todas sus variables. En otras palabras, el grado es el número de factores variables en el monomio, contando repeticiones. Para $4x^3y^2$:

- el grado en $x$ es $3$;
- el grado en $y$ es $2$;
- El grado total es $3 + 2 = 5$ porque $x^3y^2 = x \cdot x \cdot x \cdot y \cdot y$ contiene cinco factores variables.

Una variable escrita sin exponente tiene exponente $1$, por lo que $7ab$ tiene grado $2$. Un número distinto de cero, como $9$, es un monomio de grado $0$. El grado permite ordenar los términos de un polinomio y distinguir entre distintos tipos de ecuaciones, como se verá en el capítulo sobre ecuaciones de primer grado.
:::

:::definizione{#monomi-simili titolo="Monomios semejantes"}
Dos monomios en forma reducida son **términos semejantes** si tienen la misma parte literal. Los monomios $3x^2y$, $-x^2y$ y $\dfrac{2}{5}x^2y$ son términos semejantes porque su parte literal es $x^2y$ en cada caso. Los monomios $3x^2y$ y $3xy^2$ tienen el mismo coeficiente y el mismo grado. Sin embargo, no son semejantes porque en el primero se eleva al cuadrado $x$ y en el segundo se eleva al cuadrado $y$.

Dos monomios semejantes son **opuestos** si sus coeficientes son opuestos, como ocurre con $5ab$ y $-5ab$. Por la regla de la suma de monomios, la suma de dos monomios *solo* se puede expresar como un único monomio si son semejantes.
:::

## Operaciones con monomios

:::richiamo{titolo="Propiedades de los exponentes"}
Para dos números cualesquiera $a$ y $b$ y exponentes naturales $m$ y $n$, se cumplen las siguientes propiedades:
$$
a^m \cdot a^n = a^{m + n} , \qquad \left( a^m \right)^n = a^{m \cdot n} , \qquad (a \cdot b)^n = a^n \cdot b^n .
$$
Si $a \neq 0$ y $m \geq n$, también se cumplen las siguientes propiedades:
$$
\frac{a^m}{a^n} = a^{m - n} , \qquad a^0 = 1 .
$$
:::

:::richiamo{titolo="Propiedad distributiva"}
Para tres números cualesquiera $a$, $b$ y $c$ se cumple
$$
a \cdot (b + c) = a \cdot b + a \cdot c .
$$
:::

:::teorema{#somma-di-monomi titolo="Suma de monomios semejantes"}
La suma de dos o más monomios semejantes es un monomio con la misma parte literal y un coeficiente igual a la suma de sus coeficientes. Por ejemplo,
$$
3x^2 + 5x^2 = 8x^2 , \qquad 7ab - 9ab = -2ab .
$$
La regla se deduce de la **propiedad distributiva** porque $3x^2 + 5x^2 = (3 + 5) \cdot x^2$. En otras palabras, $3$ veces un número más $5$ veces el mismo número es igual a $8$ veces ese número. De hecho, para $x = 2$ se obtiene $3 \cdot 4 + 5 \cdot 4 = 12 + 20 = 32$ y $8 \cdot 4 = 32$.

La suma de dos monomios no semejantes, como $3x^2$ y $5x$, se deja indicada como $3x^2 + 5x$. La suma de dos monomios opuestos es $0$. Por ejemplo, $4y - 4y = 0$.
:::

:::teorema{#prodotto-di-monomi titolo="Producto de monomios"}
El producto de dos monomios es un monomio cuyo coeficiente es el producto de sus coeficientes y en el que el exponente de cada variable es la suma de sus exponentes en los dos factores. Por ejemplo,
$$
\begin{aligned}
\left( 2a^2b \right) \cdot \left( -3ab^4 \right) &= 2 \cdot (-3) \cdot a^2 \cdot a \cdot b \cdot b^4 \\[6pt]
&= -6a^3b^5 .
\end{aligned}
$$
Las propiedades conmutativas y asociativas de la multiplicación nos permiten agrupar factores numéricos y potencias de la misma variable. La primera propiedad de las potencias da entonces $a^2 \cdot a = a^{2 + 1} = a^3$ y $b \cdot b^4 = b^{1 + 4} = b^5$, y la regla de los signos determina el signo del coeficiente. El grado del producto es la suma de los grados de los factores. En el ejemplo, los factores tienen grados $3$ y $5$, y el producto tiene grado $8$.

El producto de dos monomios se puede interpretar como el área de un rectángulo. Un rectángulo de lados $3x$ y $2x$ puede dividirse en cuadrados con una longitud del lado $x$.

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 6,4 0,4" linee="0,0 6,0 6,4 0,4 0,0;2,0 2,4;4,0 4,4;0,2 6,2" etichette="0.8,0.85,x²;2.8,0.85,x²;4.8,0.85,x²;0.8,2.85,x²;2.8,2.85,x²;4.8,2.85,x²;0.9,-0.55,x;2.9,-0.55,x;4.9,-0.55,x;-0.55,0.85,x;-0.55,2.85,x" xmin=-1 xmax=7 ymin=-1 ymax=5 titolo="El rectángulo de lados $3x$ y $2x$ está formado por $6$ cuadrados de lado $x$, por lo que su área es $3x \cdot 2x = 6x^2$"}

:::

:::teorema{#potenza-di-un-monomio titolo="Potencia de un monomio"}
Para elevar un monomio a una potencia se eleva su coeficiente a esa potencia y se multiplica el exponente de cada variable por el exponente de la potencia. Por ejemplo,
$$
\left( -2x^3y \right)^2 = (-2)^2 \cdot \left( x^3 \right)^2 \cdot y^2 = 4x^6y^2 .
$$
La regla se deduce de las propiedades de los exponentes $(a \cdot b)^n = a^n \cdot b^n$ y $\left( a^m \right)^n = a^{m \cdot n}$. Escribir el producto da el mismo resultado porque $\left( -2x^3y \right) \cdot \left( -2x^3y \right) = 4x^6y^2$ por la regla para multiplicar monomios. Con un exponente impar, el coeficiente conserva su signo menos, por lo que $\left( -a^2 \right)^3 = -a^6$.
:::

:::teorema{#quoziente-di-monomi titolo="Cociente de monomios"}
Sea $B$ un monomio distinto de cero cuyas variables tengan valores distintos de cero. Si cada variable en $B$ también aparece en el monomio $A$ con un exponente igual o mayor, entonces el cociente $\dfrac{A}{B}$ es un monomio. Su coeficiente es el cociente de los coeficientes, y el exponente de cada variable es la diferencia de sus exponentes. Por ejemplo, para $x \neq 0$ y $y \neq 0$,
$$
\frac{12x^5y^3}{4x^2y} = \frac{12}{4} \cdot x^{5 - 2} \cdot y^{3 - 1} = 3x^3y^2 .
$$
Una variable con el mismo exponente en ambos monomios no aparece en el cociente porque $\dfrac{a^2}{a^2} = a^0 = 1$. Por ejemplo, $\dfrac{6a^2b}{2a^2} = 3b$ para $a \neq 0$. La división es la inversa de la multiplicación, y de hecho $3x^3y^2 \cdot 4x^2y = 12x^5y^3$. Cuando una variable tiene un exponente superior en el divisor, como en $\dfrac{x^2}{x^5}$, el cociente es una expresión racional, que se estudia en el capítulo sobre factorización.
:::

:::esempio{titolo="Expresión con monomios"}
Para $x \neq 0$ y $y \neq 0$ se simplifica la expresión $\dfrac{\left( 2x^2y \right)^3}{4x^4y} - 3x^2y^2$.
$$
\begin{aligned}
\frac{\left( 2x^2y \right)^3}{4x^4y} - 3x^2y^2 &= \frac{8x^6y^3}{4x^4y} - 3x^2y^2 \\[6pt]
&= 2x^2y^2 - 3x^2y^2 \\[6pt]
&= -x^2y^2 .
\end{aligned}
$$
Al igual que en las expresiones numéricas, primero se calcula la potencia, luego se divide y, por último, se resta. Los monomios $2x^2y^2$ y $3x^2y^2$ son términos semejantes, por lo que su diferencia es el monomio con coeficiente $2 - 3 = -1$.
:::

## Polinomios

:::definizione{#polinomio titolo="Polinomio"}
Un **polinomio** es una suma de monomios, llamados **términos** del polinomio. Los signos menos son parte de los coeficientes, por lo que $2x^2 - 3x + 1$ es la suma de los monomios $2x^2$, $-3x$ y $1$. Un polinomio con dos términos se llama un binomio, uno con tres términos un trinomio, y uno con cuatro términos un cuadrinomio. Un monomio es también un polinomio, con un solo término.

El valor numérico de un polinomio se calcula del mismo modo que el de cualquier expresión algebraica. Para $x = 2$, el trinomio $2x^2 - 3x + 1$ es igual a $2 \cdot 4 - 3 \cdot 2 + 1 = 8 - 6 + 1 = 3$.
:::

:::definizione{#riduzione-dei-termini-simili titolo="Reducción de términos semejantes"}
Un polinomio está **reducido** cuando no contiene términos semejantes. Para simplificarlo se suman los términos semejantes. Esta operación se llama **reducción de términos semejantes**. Por ejemplo,
$$
\begin{aligned}
4x^2 + 3x - x^2 + 5 - 7x &= \left( 4x^2 - x^2 \right) + (3x - 7x) + 5 \\[6pt]
&= 3x^2 - 4x + 5 .
\end{aligned}
$$
Antes de la simplificación, el polinomio tiene cinco términos, y después tiene tres. Los dos polinomios tienen el mismo valor para cada valor de $x$, y el polinomio simplificado requiere menos cálculos. De hecho, para $x = 1$ el primero es igual a $4 + 3 - 1 + 5 - 7 = 4$ y el segundo es igual a $3 - 4 + 5 = 4$.
:::

:::definizione{#grado-di-un-polinomio titolo="Grado de un polinomio"}
El **grado** de un polinomio simplificado es el grado más alto entre sus términos. El grado en una variable es el exponente más alto de esa variable. Para $x^3y + 5x^2y^3 - 2y$, los términos tienen grados $4$, $5$ y $1$, por lo que el polinomio tiene grado $5$. Su grado en $x$ es $3$, y su grado en $y$ también es $3$.

El grado se determina después de que se hayan combinado términos semejantes. En $x^2 + 3x - x^2$, los términos $x^2$ y $-x^2$ son opuestos y su suma es $0$, por lo que el polinomio simplificado es $3x$ y tiene grado $1$.
:::

:::definizione{#polinomio-ordinato titolo="Polinomios ordenados por grado decreciente y polinomios completos"}
Un polinomio en una variable está **en orden descendente** de potencias si sus términos se escriben de mayor a menor grado. Es **completo** si contiene todas las potencias de la variable desde el grado del polinomio hasta el grado $0$. El término de grado $0$, el número sin ninguna variable, se llama el **término independiente**.

- El polinomio $5x^3 - 2x^2 + x - 4$ está en orden descendente y está completo, con el término independiente $-4$.
- El polinomio $x^4 + 3x^2 - 1$ está en orden descendente pero es incompleto porque no contiene términos en $x^3$ o $x$.

En un polinomio ordenado de mayor a menor grado, el primer término indica el grado y el término independiente aparece en último lugar. Por esta razón, los resultados de los cálculos polinómicos generalmente se escriben en orden descendente.
:::

## Sumas y productos de polinomios

:::teorema{#somma-di-polinomi titolo="Suma y diferencia de polinomios"}
Para sumar dos polinomios se escriben todos sus términos uno a continuación de otro y se reducen los términos semejantes. Para restar un polinomio se cambia el signo de *cada* uno de sus términos y se suma el polinomio resultante. En otras palabras, un signo más antes de un polinomio deja los signos de sus términos sin cambios, y un signo menos los invierte todos. Con $A = 3x^2 - 2x + 1$ y $B = x^2 + 5x - 4$ se tiene
$$
\begin{aligned}
A + B &= 3x^2 - 2x + 1 + x^2 + 5x - 4 \\[6pt]
&= 4x^2 + 3x - 3 ,
\end{aligned}
$$
$$
\begin{aligned}
A - B &= 3x^2 - 2x + 1 - x^2 - 5x + 4 \\[6pt]
&= 2x^2 - 7x + 5 .
\end{aligned}
$$
Un signo menos antes de una expresión es equivalente a la multiplicación por $-1$. Por tanto, por la propiedad distributiva, el signo menos invierte el signo de cada término de la expresión.
:::

:::attenzione
En $10 - (x - 4)$, el signo menos cambia los signos de *ambos* términos, $x$ y $-4$, dando $10 - x + 4 = 14 - x$. Cambiar solo el signo de $x$ daría $10 - x - 4 = 6 - x$, que es una expresión diferente. De hecho, para $x = 2$ se obtiene $10 - (2 - 4) = 10 + 2 = 12$, mientras que $6 - 2 = 4$.
:::

:::teorema{#monomio-per-polinomio titolo="Producto de un monomio por un polinomio"}
Para multiplicar un monomio por un polinomio se multiplica el monomio por *cada* término del polinomio y se suman los productos obtenidos. Esta regla es la **propiedad distributiva**. Por ejemplo,
$$
\begin{aligned}
3x \left( 2x^2 - x + 4 \right) &= 3x \cdot 2x^2 + 3x \cdot (-x) + 3x \cdot 4 \\[6pt]
&= 6x^3 - 3x^2 + 12x .
\end{aligned}
$$
Cada producto se calcula usando la regla para multiplicar monomios. La propiedad distributiva también tiene una interpretación geométrica porque un rectángulo de lados $a$ y $b + c$ puede dividirse en dos rectángulos, uno de lados $a$ y $b$ y el otro de lados $a$ y $c$.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,3 0,3" linee="0,0 6,0 6,3 0,3 0,0;4,0 4,3" etichette="1.7,1.35,ab;4.75,1.35,ac;1.9,-0.55,b;4.9,-0.55,c;-0.55,1.35,a" xmin=-1 xmax=7 ymin=-1 ymax=4 titolo="El rectángulo de lados $a$ y $b + c$ está formado por dos rectángulos de áreas $ab$ y $ac$, por lo que $a(b + c) = ab + ac$. Si $a = 3$, $b = 4$ y $c = 2$, se obtiene $3 \cdot 6 = 12 + 6 = 18$"}

:::

:::teorema{#prodotto-di-polinomi titolo="Producto de polinomios"}
Para multiplicar dos polinomios se multiplica *cada* término del primero por *cada* término del segundo, se suman los productos y se reducen los términos semejantes. Por ejemplo,
$$
\begin{aligned}
(x + 2)(3x - 5) &= x \cdot 3x + x \cdot (-5) + 2 \cdot 3x + 2 \cdot (-5) \\[6pt]
&= 3x^2 - 5x + 6x - 10 \\[6pt]
&= 3x^2 + x - 10 .
\end{aligned}
$$
La regla se deduce de aplicar la propiedad distributiva dos veces porque $(x + 2)(3x - 5) = x\,(3x - 5) + 2\,(3x - 5)$ y cada uno de los dos sumandos es el producto de un monomio y un polinomio. Multiplicar dos binomios da cuatro productos, y multiplicar un binomio por un trinomio da seis. Para $x = 1$, el producto original es igual a $3 \cdot (-2) = -6$ y el resultado también es igual a $3 + 1 - 10 = -6$.

En la figura, los cuatro productos en $(x + 2)(x + 3)$ son las áreas de cuatro rectángulos.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,4 0,4" linee="0,0 7,0 7,6 0,6 0,0;4,0 4,6;0,4 7,4" etichette="1.65,1.85,x²;5.15,1.85,3x;1.65,4.85,2x;5.3,4.85,6;1.9,-0.55,x;5.4,-0.55,3;-0.55,1.85,x;-0.55,4.85,2" xmin=-1 xmax=8 ymin=-1 ymax=7 titolo="El rectángulo de lados $x + 3$ y $x + 2$ está formado por cuatro partes, por lo que $(x + 2)(x + 3) = x^2 + 3x + 2x + 6 = x^2 + 5x + 6$"}

:::

:::osservazione{#grado-del-prodotto titolo="Grado del producto"}
Para polinomios en una variable, el grado del producto es la suma de los grados de los factores porque el término de grado más alto del producto es el producto de los dos términos de grado más alto. Por ejemplo, $(x - 1)\left( x^2 + x + 1 \right)$ tiene grado $1 + 2 = 3$, y de hecho
$$
\begin{aligned}
(x - 1)\left( x^2 + x + 1 \right) &= x^3 + x^2 + x - x^2 - x - 1 \\[6pt]
&= x^3 - 1 .
\end{aligned}
$$
En este producto, los términos $x^2$ y $-x^2$ son opuestos, como lo son $x$ y $-x$, por lo que solo quedan $x^3$ y $-1$.
:::

## Cuadrado de un binomio y producto de una suma por una diferencia

:::definizione{#prodotti-notevoli titolo="Productos notables"}
Algunos productos de polinomios ocurren tan a menudo que hay una fórmula para su resultado. Estos productos se llaman **productos notables**. Las fórmulas se cumplen para todos los valores de las variables, que se pueden sustituir por números, monomios u otros polinomios. Las fórmulas nos permiten desarrollar un producto sin escribir los productos individuales de los términos. Leídas de derecha a izquierda, estas mismas fórmulas permiten escribir un polinomio como producto, como se verá en el capítulo sobre factorización.
:::

::::teorema{#quadrato-di-un-binomio titolo="Cuadrado de un binomio"}
Para todos los valores de $a$ y $b$, se cumplen las siguientes identidades:
$$
(a + b)^2 = a^2 + 2ab + b^2 , \qquad (a - b)^2 = a^2 - 2ab + b^2 .
$$
En otras palabras, el cuadrado de un binomio es la suma del cuadrado del primer término, el **doble del producto** de los dos términos, y el cuadrado del segundo término. El doble del producto tiene un signo menos cuando los dos términos tienen signos opuestos. Por ejemplo,
$$
(x + 3)^2 = x^2 + 6x + 9 , \qquad (2y - 5)^2 = 4y^2 - 20y + 25 ,
$$
donde $6x = 2 \cdot x \cdot 3$ y $-20y = 2 \cdot 2y \cdot (-5)$. En la figura, el cuadrado de lado $a + b$ se divide en cuatro partes.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,4 0,4;4,4 6,4 6,6 4,6" linee="0,0 6,0 6,6 0,6 0,0;4,0 4,6;0,4 6,4" etichette="1.65,1.85,a²;4.75,1.85,ab;1.65,4.85,ab;4.75,4.85,b²;1.9,-0.55,a;4.9,-0.55,b;-0.55,1.85,a;-0.55,4.85,b" xmin=-1 xmax=7 ymin=-1 ymax=7 titolo="El cuadrado de lado $a + b$ consta de dos cuadrados de áreas $a^2$ y $b^2$ y dos rectángulos de área $ab$ cada uno, por lo que $(a + b)^2 = a^2 + 2ab + b^2$. Si $a = 4$ y $b = 2$, las cuatro áreas son $16$, $8$, $8$ y $4$, y su suma es $36 = 6^2$"}

Para hallar el área del cuadrado de lado $a - b$ se parte de un cuadrado de lado $a$ y se restan dos rectángulos de lados $a$ y $b$. El cuadrado de lado $b$ se ha restado dos veces, por lo que se añade de nuevo una vez.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,3 0,3" linee="0,0 5,0 5,5 0,5 0,0;3,0 3,5;0,3 5,3" etichette="0.2,1.4,(a−b)²;3.3,1.4,b(a−b);0.2,3.9,b(a−b);3.7,3.9,b²;1.1,-0.6,a−b;3.8,-0.6,b;-1.2,1.4,a−b;-0.6,3.9,b" xmin=-2 xmax=6 ymin=-1 ymax=6 titolo="El cuadrado de lado $a$ consta del cuadrado de lado $a - b$, dos rectángulos de lados $b$ y $a - b$ y el cuadrado de lado $b$. Si $a = 5$ y $b = 2$, sus áreas son $9$, $6$, $6$ y $4$, y se cumple $9 = 25 - 2 \cdot 10 + 4$"}

:::dimostrazione
El cuadrado de un binomio es el producto del binomio y de sí mismo, por lo que se aplica la regla para multiplicar polinomios:
$$
\begin{aligned}
(a + b)^2 &= (a + b)(a + b) \\[6pt]
&= a^2 + ab + ba + b^2 \\[6pt]
&= a^2 + 2ab + b^2 .
\end{aligned}
$$
Los términos $ab$ y $ba$ son iguales por la propiedad conmutativa, por lo que su suma es $2ab$. Para $(a - b)^2$ se repite el cálculo con $-b$ en lugar de $b$. Los dos términos cruzados se convierten en $-ab$ y $-ba$, mientras que el cuadrado del segundo término sigue siendo $(-b)^2 = b^2$. Esto da $a^2 - 2ab + b^2$.
:::
::::

:::attenzione
El cuadrado de una suma difiere de la suma de los cuadrados. Con $a = 1$ y $b = 2$, se deduce que $(1 + 2)^2 = 3^2 = 9$, mientras que $1^2 + 2^2 = 1 + 4 = 5$. La diferencia entre los dos resultados es $4$, que es el doble del producto, $2 \cdot 1 \cdot 2$.
:::

::::teorema{#somma-per-differenza titolo="Producto de una suma por una diferencia"}
Para todos los valores de $a$ y $b$, se cumple la siguiente identidad:
$$
(a + b)(a - b) = a^2 - b^2 .
$$
En otras palabras, el producto de la suma de dos términos y su diferencia es igual a la **diferencia de los cuadrados** de los dos términos. Por ejemplo,
$$
(x + 4)(x - 4) = x^2 - 16 , \qquad (3a - 2b)(3a + 2b) = 9a^2 - 4b^2 .
$$
La misma fórmula se puede usar para calcular mentalmente algunos productos numéricos. Por ejemplo, $21 \cdot 19 = (20 + 1)(20 - 1) = 400 - 1 = 399$.

::grafico{assi=0 uguale=1 poligoni="0,0 5,0 5,3 3,3 3,5 0,5;7,0 14,0 14,3 7,3" linee="0,0 5,0 5,3 3,3 3,5 0,5 0,0;0,3 3,3;7,0 14,0 14,3 7,3 7,0;12,0 12,3" segmenti="3,5,5,5;5,5,5,3" etichette="2.3,1.3,I;1.2,3.85,II;3.75,3.85,b²;2.4,-0.6,a;-0.6,3.85,b;1.1,5.3,a − b;5.2,1.4,a − b;9.3,1.3,I;12.75,1.3,II;9.4,-0.6,a;12.9,-0.6,b;14.2,1.4,a − b" xmin=-1 xmax=16 ymin=-1 ymax=6 titolo="La figura de la izquierda se obtiene al quitar de un cuadrado de lado $a$ el cuadrado de lado $b$, por lo que su área es $a^2 - b^2$. Al girar la parte II y colocarla junto a la parte I se obtiene un rectángulo de lados $a + b$ y $a - b$. Si $a = 5$ y $b = 2$, se cumple $25 - 4 = 7 \cdot 3 = 21$"}

:::dimostrazione
Multiplicar cada término del primer binomio por cada término del segundo:
$$
\begin{aligned}
(a + b)(a - b) &= a^2 - ab + ba - b^2 \\[6pt]
&= a^2 - b^2 .
\end{aligned}
$$
Los términos $-ab$ y $ba$ son opuestos, por lo que su suma es $0$ y solo quedan los dos cuadrados.
:::
::::

## Cuadrado de un trinomio y cubo de un binomio

::::teorema{#quadrato-di-un-trinomio titolo="Cuadrado de un trinomio"}
Para todos los valores de $a$, $b$ y $c$, se cumple la siguiente identidad:
$$
(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc .
$$
En otras palabras, el cuadrado de un trinomio es la suma de los cuadrados de los tres términos y el doble del producto de cada par de términos. Hay tres productos de este tipo porque tres términos forman tres pares: $a$ y $b$, $a$ y $c$, y $b$ y $c$. El signo de cada doble producto está determinado por la regla de los signos. Por ejemplo,
$$
(x + y - 2)^2 = x^2 + y^2 + 4 + 2xy - 4x - 4y ,
$$
donde $2 \cdot x \cdot (-2) = -4x$ y $2 \cdot y \cdot (-2) = -4y$.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,3 0,3;3,3 5,3 5,5 3,5;5,5 6,5 6,6 5,6" linee="0,0 6,0 6,6 0,6 0,0;3,0 3,6;5,0 5,6;0,3 6,3;0,5 6,5" etichette="1.2,1.3,a²;3.7,1.3,ab;5.15,1.3,ac;1.2,3.85,ab;3.7,3.85,b²;5.15,3.85,bc;1.2,5.35,ac;3.7,5.35,bc;5.2,5.35,c²;1.4,-0.6,a;3.9,-0.6,b;5.4,-0.6,c;-0.6,1.3,a;-0.6,3.85,b;-0.6,5.35,c" xmin=-1 xmax=7 ymin=-1 ymax=7 titolo="El cuadrado de lado $a + b + c$ consta de tres cuadrados de áreas $a^2$, $b^2$ y $c^2$ y de seis rectángulos agrupados en tres pares de rectángulos congruentes. Si $a = 3$, $b = 2$ y $c = 1$, se tiene $9 + 4 + 1 + 12 + 6 + 4 = 36 = 6^2$"}

:::dimostrazione
Se multiplica el trinomio por sí mismo, multiplicando cada término por cada uno de los tres términos:
$$
\begin{aligned}
(a + b + c)(a + b + c) &= a^2 + ab + ac \\[6pt]
&\quad + ba + b^2 + bc \\[6pt]
&\quad + ca + cb + c^2 \\[6pt]
&= a^2 + b^2 + c^2 + 2ab + 2ac + 2bc .
\end{aligned}
$$
Los nueve productos son tres cuadrados y seis términos cruzados. Por la propiedad conmutativa, los términos cruzados son iguales en pares, por lo que dan los tres dobles productos $2ab$, $2ac$ y $2bc$.
:::
::::

::::teorema{#cubo-di-un-binomio titolo="Cubo de un binomio"}
Para todos los valores de $a$ y $b$, se cumplen las siguientes identidades:
$$
\begin{aligned}
(a + b)^3 &= a^3 + 3a^2b + 3ab^2 + b^3 , \\[6pt]
(a - b)^3 &= a^3 - 3a^2b + 3ab^2 - b^3 .
\end{aligned}
$$
En otras palabras, el cubo de un binomio es la suma de cuatro términos. Se suman el cubo del primero, el triple del cuadrado del primero por el segundo, el triple del primero por el cuadrado del segundo y el cubo del segundo. Por ejemplo,
$$
\begin{aligned}
(x + 2)^3 &= x^3 + 3 \cdot x^2 \cdot 2 + 3 \cdot x \cdot 2^2 + 2^3 \\[6pt]
&= x^3 + 6x^2 + 12x + 8 .
\end{aligned}
$$
La misma fórmula da $11^3 = (10 + 1)^3 = 1000 + 300 + 30 + 1 = 1331$.

:::dimostrazione
El cubo de un binomio es su cuadrado multiplicado por el binomio una vez más. Por tanto, se aplica primero la fórmula del cuadrado de un binomio y luego la regla de multiplicación de polinomios:
$$
\begin{aligned}
(a + b)^3 &= (a + b)^2 (a + b) \\[6pt]
&= \left( a^2 + 2ab + b^2 \right)(a + b) \\[6pt]
&= a^3 + a^2b + 2a^2b + 2ab^2 + ab^2 + b^3 \\[6pt]
&= a^3 + 3a^2b + 3ab^2 + b^3 .
\end{aligned}
$$
Para $(a - b)^3$ se sustituye $-b$ en lugar de $b$. Los términos $3a^2b$ y $b^3$ cambian de signo porque contienen $b$ a una potencia impar, mientras que $3ab^2$ sigue siendo positivo porque $(-b)^2 = b^2$.
:::
::::

:::attenzione
El cubo de una suma difiere de la suma de los cubos. Con $a = 1$ y $b = 2$, se deduce que $(1 + 2)^3 = 3^3 = 27$, mientras que $1^3 + 2^3 = 1 + 8 = 9$. La diferencia $18$ es la suma de los dos productos multiplicados por tres, ya que $3 \cdot 1^2 \cdot 2 + 3 \cdot 1 \cdot 2^2 = 6 + 12 = 18$.
:::

## División de un polinomio entre un monomio

:::teorema{#divisione-polinomio-monomio titolo="División de un polinomio entre un monomio"}
Sea $M$ un monomio distinto de cero. Para dividir un polinomio entre $M$, se divide *cada* término del polinomio entre $M$ y se suman los cocientes. El resultado es un polinomio cuando cada término es divisible por $M$, es decir, cuando cada variable en $M$ aparece en cada término con un exponente igual o mayor. Por ejemplo, para $x \neq 0$,
$$
\begin{aligned}
\frac{6x^3 - 9x^2 + 3x}{3x} &= \frac{6x^3}{3x} - \frac{9x^2}{3x} + \frac{3x}{3x} \\[6pt]
&= 2x^2 - 3x + 1 .
\end{aligned}
$$
Dividir por $3x$ equivale a multiplicar por $\dfrac{1}{3x}$, por lo que la regla es la **propiedad distributiva** aplicada a la división. La misma regla se aplica a los números. Por ejemplo, $\dfrac{12 + 18}{6} = \dfrac{12}{6} + \dfrac{18}{6} = 2 + 3 = 5$, y de hecho $\dfrac{30}{6} = 5$.
:::

:::esempio{titolo="División con dos variables"}
Para $a \neq 0$ y $b \neq 0$ se divide $8a^3b^2 - 12a^2b^3 + 4a^2b^2$ por $4a^2b$.
$$
\begin{aligned}
&\frac{8a^3b^2 - 12a^2b^3 + 4a^2b^2}{4a^2b} \\[6pt]
&= \frac{8a^3b^2}{4a^2b} - \frac{12a^2b^3}{4a^2b} + \frac{4a^2b^2}{4a^2b} \\[6pt]
&= 2ab - 3b^2 + b .
\end{aligned}
$$
Cada cociente se calcula usando la regla para dividir monomios. En el primero, por ejemplo, $\dfrac{8}{4} = 2$, $a^{3 - 2} = a$ y $b^{2 - 1} = b$. La multiplicación es el inverso de la división, por lo que el producto del cociente y el divisor es el polinomio original, y de hecho $4a^2b\,\left( 2ab - 3b^2 + b \right) = 8a^3b^2 - 12a^2b^3 + 4a^2b^2$.
:::

:::attenzione
Al dividir entre un monomio, se divide *cada* término del polinomio. Con $x = 2$ se deduce que $\dfrac{6x^3 - 9x^2 + 3x}{3x} = \dfrac{48 - 36 + 6}{6} = \dfrac{18}{6} = 3$, y de hecho $2x^2 - 3x + 1$ es igual a $8 - 6 + 1 = 3$. Dividir solo el primer término daría $2x^2 - 9x^2 + 3x$, que para $x = 2$ es igual a $8 - 36 + 6 = -22$.
:::
