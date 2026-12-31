---
titolo: "Polinomios y expresiones algebraicas"
sommario: "Expresiones algebraicas, despeje de fórmulas, monomios y polinomios, identidades notables, factorización, división de polinomios mediante la regla de Ruffini y fracciones algebraicas."
---

## Expresiones algebraicas y despeje de fórmulas

:::definizione{#espressioni-letterali titolo="Expresión algebraica y valor numérico"}
Una **expresión algebraica** combina números y letras mediante operaciones. Cada letra representa un número cuyo valor no se ha fijado y se llama **variable**. Si una entrada cuesta $12$ euros y la reserva cuesta $3$ euros, el precio de $n$ entradas es $12n + 3$ euros. Entre un número y una letra se omite el signo de multiplicación, de modo que $12n$ significa $12 \cdot n$.

Para calcular el **valor numérico** de una expresión sustituimos cada letra por el número asignado y efectuamos las operaciones. Para $n = 5$ el coste es de $12 \cdot 5 + 3 = 63$ euros. Al sustituir un número negativo lo escribimos entre paréntesis. Para $x = -3$ la expresión $x^2 - 2x$ vale
$$
(-3)^2 - 2 \cdot (-3) = 9 + 6 = 15.
$$
:::

:::esempio{titolo="De la frase a la expresión"}
En algunas preguntas hay que traducir a una expresión algebraica una relación descrita con palabras. El orden de las palabras determina el orden de las operaciones.

| Frase | Expresión |
|---|---|
| el doble de $a$ aumentado en $3$ | $2a + 3$ |
| el doble de la suma de $a$ y $3$ | $2(a + 3)$ |
| el cuadrado de la diferencia entre $a$ y $b$ | $(a - b)^2$ |
| la diferencia entre los cuadrados de $a$ y $b$ | $a^2 - b^2$ |
| el precio $p$ con descuento del $20\%$ | $0{,}80\,p$ |
| la mitad del entero siguiente a $n$ | $\dfrac{n + 1}{2}$ |

Para $a = 5$ y $b = 2$, la tercera expresión vale $(5 - 2)^2 = 9$ y la cuarta vale $25 - 4 = 21$.
:::

:::teorema{#formule-inverse titolo="Despeje de fórmulas"}
Una **fórmula** es una igualdad que relaciona varias magnitudes. Las expresiones situadas a la izquierda y a la derecha del signo igual son los **miembros**. Despejar una letra consiste en reescribir la igualdad dejando esa letra sola en un miembro. Sumar o restar la misma cantidad a ambos miembros conserva la igualdad. También la conserva multiplicar o dividir ambos miembros por una misma cantidad distinta de cero.

En un régimen de interés simple, al invertir un capital $C$ durante $t$ años a un tipo de interés anual $i$ se obtiene un **capital final** $M$, con $M = C(1 + i\,t)$. Para despejar $t$, suponiendo que $C$ y $i$ son distintos de cero, dividimos ambos miembros entre $C$, restamos $1$ y dividimos entre $i$.
$$
\begin{aligned}
\frac{M}{C} &= 1 + i\,t\\[6pt]
\frac{M}{C} - 1 &= i\,t\\[6pt]
t &= \frac{1}{i}\left(\frac{M}{C} - 1\right) = \frac{M - C}{C\,i}.
\end{aligned}
$$
Con $C = 2\,000$ euros, $i = 0{,}05$ y $M = 2\,300$ euros obtenemos $t = \dfrac{300}{2\,000 \cdot 0{,}05} = \dfrac{300}{100} = 3$ años. Estas dos reglas son los principios de equivalencia que usamos en el capítulo sobre ecuaciones para resolverlas.
:::

## Monomios

:::definizione{#monomi titolo="Monomio"}
Un **monomio** es el producto de un número y de letras con exponentes naturales, como $-5a^2b$. El número es el **coeficiente** y las letras con sus exponentes forman la **parte literal**. Un coeficiente que no se escribe vale $1$, de modo que $x^3$ tiene coeficiente $1$ y $-x^3$ tiene coeficiente $-1$.

El **grado** de un monomio es la suma de los exponentes de sus letras. El monomio $-5a^2b$ tiene grado $2 + 1 = 3$ porque la letra $b$ tiene exponente $1$. Un número distinto de cero es un monomio de grado $0$.

Dos monomios son **semejantes** cuando tienen la misma parte literal. Los monomios $3a^2b$ y $-7a^2b$ son semejantes, mientras que $3a^2b$ y $3ab^2$ tienen partes literales distintas.
:::

:::teorema{#operazioni-monomi titolo="Operaciones con monomios"}
- **Suma.** Para sumar dos monomios semejantes sumamos los coeficientes y conservamos la parte literal. La suma de dos monomios no semejantes no se puede reducir a un solo monomio.
- **Producto.** Multiplicamos los coeficientes y sumamos los exponentes de cada letra.
- **Cociente.** Dividimos los coeficientes y restamos los exponentes de cada letra.
- **Potencia.** Elevamos el coeficiente a la potencia indicada y multiplicamos cada exponente por el exponente exterior.

$$
\begin{aligned}
3a^2b - 7a^2b &= -4a^2b\\[6pt]
\left(-2x^3y\right) \cdot \left(5xy^2\right) &= -10x^4y^3\\[6pt]
12a^5b^2 \div \left(4a^2b\right) &= 3a^3b\\[6pt]
\left(-2a^3b\right)^3 &= -8a^9b^3
\end{aligned}
$$
Sumar monomios semejantes equivale a contar. Si a $3$ veces $a^2b$ le restamos $7$ veces $a^2b$, quedan $-4$ veces $a^2b$. Las otras tres reglas se deducen de las propiedades de las potencias aplicadas a cada letra, como se explica en el capítulo sobre números, porcentajes, potencias y raíces. En el cociente, las letras del divisor representan números distintos de cero.
:::

## Polinomios

:::definizione{#polinomi titolo="Polinomio"}
Un **polinomio** es una suma de monomios llamados **términos**. Un polinomio de dos términos es un **binomio** y uno de tres términos es un **trinomio**. Al sumar los términos semejantes obtenemos el polinomio en **forma reducida**. Por ejemplo, $3x^2 + 5x - x^2 + 2$ se reduce a $2x^2 + 5x + 2$.

:::

:::definizione{#grado-di-un-polinomio titolo="Grado, coeficiente principal y término independiente"}
El **grado** de un polinomio reducido es el mayor de los grados de sus términos. Un polinomio de una sola variable $x$ se escribe con los exponentes en orden decreciente.
$$
P(x) = 4x^3 - 2x^2 + 7x - 5.
$$
La expresión $P(x)$ se lee «$P$ de $x$». Este polinomio tiene grado $3$. El coeficiente del término de mayor grado, en este caso $4$, es el **coeficiente principal**. El término sin variable, en este caso $-5$, es el **término independiente**. El valor del polinomio para $x = 2$ se representa por $P(2)$ y vale $4 \cdot 8 - 2 \cdot 4 + 7 \cdot 2 - 5 = 33$.
:::

:::teorema{#operazioni-polinomi titolo="Suma y producto de polinomios"}
Para calcular la **suma** de dos polinomios sumamos los términos semejantes. En la **resta**, el signo menos delante del segundo polinomio cambia el signo de *todos* sus términos.
$$
\begin{aligned}
\left(3x^2 - 2x + 1\right) - \left(x^2 - 5x + 4\right) &= 3x^2 - 2x + 1 - x^2 + 5x - 4\\[6pt]
&= 2x^2 + 3x - 3.
\end{aligned}
$$
Para calcular el **producto** de dos polinomios multiplicamos cada término del primero por cada término del segundo y sumamos los resultados. Así aplicamos varias veces la propiedad distributiva de la multiplicación respecto de la suma, $a(b + c) = ab + ac$.
$$
\begin{aligned}
(x + 3)(x + 2) &= x \cdot x + x \cdot 2 + 3 \cdot x + 3 \cdot 2\\[6pt]
&= x^2 + 5x + 6
\end{aligned}
$$
El grado del producto de dos polinomios no nulos es la suma de sus grados, porque el término de mayor grado del producto se obtiene multiplicando los términos de mayor grado de los factores. El producto $\left(2x^3 - 1\right)\left(x^2 + 4\right)$ tiene grado $3 + 2 = 5$ y su término de mayor grado es $2x^3 \cdot x^2 = 2x^5$.
:::

::grafico{assi=0 uguale=1 poligoni="0,2 4,2 4,6 0,6" linee="0,0 7,0 7,6 0,6 0,0;4,0 4,6;0,2 7,2" etichette="1.8,3.9,x²;5.3,3.9,3x;1.8,0.9,2x;5.4,0.9,6;1.9,6.3,x;5.4,6.3,3;-0.5,3.9,x;-0.5,0.9,2" xmin=-1.2 xmax=8 ymin=-0.6 ymax=7 titolo="Un rectángulo de lados $x + 3$ y $x + 2$ está formado por cuatro rectángulos de áreas $x^2$, $3x$, $2x$ y $6$: su área es $x^2 + 5x + 6$"}

:::teorema{#principio-di-identita titolo="Principio de identidad de polinomios"}
Una igualdad entre dos expresiones que se cumple para *todos* los valores de las variables se llama **identidad**. Dos polinomios reducidos en la misma variable coinciden para todos los valores de esa variable si y solo si los términos del mismo grado tienen los mismos coeficientes.

Este principio permite hallar coeficientes desconocidos. Supongamos que la igualdad
$$
(a - 1)x^2 + 3x + b = 2x^2 + 3x - 4
$$
se cumple para todo $x$. Deben coincidir los coeficientes de $x^2$ y los términos independientes, por lo que $a - 1 = 2$ y $b = -4$. De ahí se deduce que $a = 3$ y $b = -4$.
:::

## Identidades notables

:::teorema{#prodotti-notevoli titolo="Identidades notables"}
Los **productos notables** son productos de polinomios que aparecen con frecuencia y cuyo resultado podemos escribir sin multiplicar término a término. Las letras $a$, $b$ y $c$ representan números o expresiones cualesquiera.

| Nombre | Fórmula |
|---|---|
| Cuadrado de una suma | $(a + b)^2 = a^2 + 2ab + b^2$ |
| Cuadrado de una diferencia | $(a - b)^2 = a^2 - 2ab + b^2$ |
| Suma por diferencia | $(a + b)(a - b) = a^2 - b^2$ |
| Cubo de una suma | $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ |
| Cubo de una diferencia | $(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$ |
| Cuadrado de un trinomio | $(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$ |

Cada fórmula se obtiene al efectuar el producto. Para el cuadrado de una suma obtenemos $(a + b)(a + b) = a^2 + ab + ba + b^2$. Los términos $ab$ y $ba$ son iguales y su suma es $2ab$, que se llama **doble producto**. En el producto de una suma por una diferencia, los términos $-ab$ y $+ba$ se anulan entre sí y quedan los dos cuadrados.
:::

::grafico{assi=0 uguale=1 poligoni="0,2 4,2 4,6 0,6;4,0 6,0 6,2 4,2" linee="0,0 6,0 6,6 0,6 0,0;4,0 4,6;0,2 6,2" etichette="1.8,3.9,a²;4.8,3.9,ab;1.8,0.9,ab;4.8,0.9,b²;1.9,6.3,a;4.9,6.3,b;-0.5,3.9,a;-0.5,0.9,b" xmin=-1.2 xmax=7 ymin=-0.6 ymax=7 titolo="Un cuadrado de lado $a + b$ está formado por un cuadrado de área $a^2$, un cuadrado de área $b^2$ y dos rectángulos de área $ab$: su área es $a^2 + 2ab + b^2$"}

:::esempio{titolo="Uso de las identidades notables"}
En las fórmulas, $a$ y $b$ son los dos términos del binomio, cada uno con su coeficiente.
$$
\begin{aligned}
(3x - 2)^2 &= (3x)^2 - 2 \cdot 3x \cdot 2 + 2^2 = 9x^2 - 12x + 4\\[6pt]
(2x + 5y)(2x - 5y) &= (2x)^2 - (5y)^2 = 4x^2 - 25y^2\\[6pt]
(x + 2)^3 &= x^3 + 3 \cdot x^2 \cdot 2 + 3 \cdot x \cdot 2^2 + 2^3 = x^3 + 6x^2 + 12x + 8\\[6pt]
(x - y + 3)^2 &= x^2 + y^2 + 9 - 2xy + 6x - 6y
\end{aligned}
$$
En el último desarrollo los dobles productos son $2 \cdot x \cdot (-y) = -2xy$, $2 \cdot x \cdot 3 = 6x$ y $2 \cdot (-y) \cdot 3 = -6y$.

Los productos notables también permiten abreviar los cálculos numéricos. El producto $47 \cdot 53$ equivale a $(50 - 3)(50 + 3) = 2\,500 - 9 = 2\,491$ y se cumple $31^2 = (30 + 1)^2 = 900 + 60 + 1 = 961$.
:::

:::attenzione
El cuadrado de una suma y la suma de los cuadrados se diferencian en el doble producto. Con $a = 3$ y $b = 4$ obtenemos $(3 + 4)^2 = 49$, mientras que $3^2 + 4^2 = 25$. La diferencia entre ambos valores es el doble producto $2 \cdot 3 \cdot 4 = 24$.
:::

## Factorización

:::definizione{#scomposizione titolo="Factorización"}
**Factorizar** un polinomio consiste en escribirlo como producto de polinomios de menor grado. Es la operación inversa de la multiplicación. De $(x + 3)(x + 2) = x^2 + 5x + 6$ se deduce que $x^2 + 5x + 6$ se factoriza como $(x + 3)(x + 2)$. Un polinomio que no admite una descomposición en factores de menor grado se llama **irreducible**. Todos los polinomios de primer grado, como $x - 4$, son irreducibles.

La factorización permite simplificar fracciones algebraicas y calcular el máximo común divisor y el mínimo común múltiplo de varios polinomios. También sirve para resolver ecuaciones de grado superior a uno, que se estudian en el capítulo sobre ecuaciones.
:::

:::teorema{#raccoglimento titolo="Factor común y factorización por agrupación"}
Para **sacar factor común**, escribimos el polinomio como producto de un factor común a todos los términos y el polinomio restante. El factor común se forma con el máximo común divisor de los coeficientes y las variables presentes en todos los términos, cada una elevada a su menor exponente.
$$
6x^3y - 9x^2y^2 = 3x^2y\,(2x - 3y).
$$
Hemos dividido cada término por $3x^2y$. En efecto, $6x^3y \div 3x^2y = 2x$ y $9x^2y^2 \div 3x^2y = 3y$. Al efectuar el producto de la derecha recuperamos el polinomio original.

La **factorización por agrupación** se usa cuando no hay un factor común a todos los términos. Extraemos un factor común en cada grupo de términos de modo que aparezca el mismo polinomio en todos los grupos. Después extraemos ese polinomio como factor común.
$$
\begin{aligned}
ax + ay + 3x + 3y &= a(x + y) + 3(x + y)\\[6pt]
&= (x + y)(a + 3).
\end{aligned}
$$
:::

:::teorema{#scomposizione-prodotti-notevoli titolo="Factorización mediante identidades notables"}
Al leer las fórmulas de los productos notables de derecha a izquierda podemos factorizar los polinomios que tienen la forma del resultado.

| Polinomio | Factorización |
|---|---|
| Diferencia de cuadrados | $a^2 - b^2 = (a + b)(a - b)$ |
| Cuadrado de una suma | $a^2 + 2ab + b^2 = (a + b)^2$ |
| Cuadrado de una diferencia | $a^2 - 2ab + b^2 = (a - b)^2$ |
| Suma de cubos | $a^3 + b^3 = (a + b)\left(a^2 - ab + b^2\right)$ |
| Diferencia de cubos | $a^3 - b^3 = (a - b)\left(a^2 + ab + b^2\right)$ |

$$
\begin{aligned}
9x^2 - 16 &= (3x)^2 - 4^2 = (3x + 4)(3x - 4)\\[6pt]
x^2 - 10x + 25 &= x^2 - 2 \cdot x \cdot 5 + 5^2 = (x - 5)^2\\[6pt]
x^3 - 8 &= x^3 - 2^3 = (x - 2)\left(x^2 + 2x + 4\right)
\end{aligned}
$$
Un trinomio es el cuadrado de un binomio si dos términos son cuadrados y el tercero es el doble producto de sus raíces con los signos adecuados. En $x^2 - 10x + 25$ los cuadrados son $x^2$ y $5^2$, y se cumple $10x = 2 \cdot x \cdot 5$. Para comprobar las fórmulas de los cubos basta con multiplicar. En $(a + b)\left(a^2 - ab + b^2\right)$ los términos $-a^2b$ y $+a^2b$ se anulan entre sí, al igual que $ab^2$ y $-ab^2$, y quedan $a^3$ y $b^3$.

Si todos los términos tienen un factor común, lo extraemos primero. Así, $2x^3 - 18x = 2x\left(x^2 - 9\right) = 2x(x + 3)(x - 3)$.
:::

:::attenzione
La suma de dos cuadrados no se factoriza mediante estos productos notables. El polinomio $x^2 + 9$ es distinto tanto de $(x + 3)^2 = x^2 + 6x + 9$ como de $(x + 3)(x - 3) = x^2 - 9$. Para $x = 1$ los tres valen $10$, $16$ y $-8$. Además, $x^2 + 9$ no es producto de dos polinomios de primer grado con coeficientes reales. Un producto de ese tipo se anula para algún valor de $x$, mientras que $x^2 + 9$ vale al menos $9$ para todo $x$ real.
:::

:::teorema{#trinomio-di-secondo-grado titolo="Trinomio de segundo grado"}
El producto $(x + m)(x + n)$ vale $x^2 + (m + n)x + mn$. Por tanto, un trinomio $x^2 + sx + p$ se factoriza como $(x + m)(x + n)$ si encontramos dos números $m$ y $n$ cuya suma sea $s$ y cuyo producto sea $p$.
$$
\begin{cases}
m + n = s\\
m \cdot n = p
\end{cases}
$$
Para $x^2 - x - 12$ buscamos dos números de suma $-1$ y producto $-12$. Como el producto es negativo, los números tienen signos opuestos. Entre las parejas de producto $-12$, la que tiene suma $-1$ está formada por $3$ y $-4$. Por tanto,
$$
x^2 - x - 12 = (x + 3)(x - 4).
$$
Si el coeficiente de $x^2$ es un número $a$ distinto de $1$, buscamos dos números cuya suma sea el coeficiente de $x$ y cuyo producto sea $a$ por el término independiente. Con esos dos números descomponemos el término en $x$ en dos sumandos y factorizamos por agrupación. Para $2x^2 + 7x + 3$ la suma es $7$ y el producto es $2 \cdot 3 = 6$, por lo que los números son $1$ y $6$.
$$
\begin{aligned}
2x^2 + 7x + 3 &= 2x^2 + x + 6x + 3\\[6pt]
&= x(2x + 1) + 3(2x + 1)\\[6pt]
&= (2x + 1)(x + 3).
\end{aligned}
$$
El capítulo sobre ecuaciones explica cómo factorizar un trinomio mediante la fórmula general de la ecuación de segundo grado.
:::

## División de polinomios y regla de Ruffini

:::teorema{#divisione-con-resto titolo="División con resto"}
Al dividir $17$ por $5$ se obtiene cociente $3$ y resto $2$ porque $17 = 5 \cdot 3 + 2$ y el resto es menor que el divisor. Los polinomios en una variable cumplen una propiedad análoga. Dados un polinomio $A(x)$, llamado **dividendo**, y un polinomio no nulo $B(x)$, llamado **divisor**, existen un único **cociente** $Q(x)$ y un único **resto** $R(x)$ tales que
$$
A(x) = B(x) \cdot Q(x) + R(x),
$$
donde el resto es el polinomio nulo o tiene grado inferior al de $B(x)$. Cuando el resto es nulo, $A(x)$ es **divisible** por $B(x)$. Si el grado de $A(x)$ es mayor o igual que el de $B(x)$, el grado del cociente es la diferencia entre ambos grados.

Para dividir $A(x) = 2x^3 - 3x^2 + 4x - 5$ por $B(x) = x^2 - x + 1$, dividimos el término de mayor grado del dividendo por el de mayor grado del divisor, multiplicamos el resultado por el divisor y restamos el producto del dividendo. Repetimos el proceso con el polinomio obtenido hasta que sea nulo o su grado sea inferior al del divisor.
$$
\begin{aligned}
2x^3 \div x^2 &= 2x\\[6pt]
A(x) - 2x \cdot B(x) &= -x^2 + 2x - 5\\[6pt]
-x^2 \div x^2 &= -1\\[6pt]
\left(-x^2 + 2x - 5\right) - (-1) \cdot B(x) &= x - 4
\end{aligned}
$$
El cociente es $Q(x) = 2x - 1$ y el resto es $R(x) = x - 4$.
:::

:::teorema{#regola-di-ruffini titolo="Regla de Ruffini"}
La **regla de Ruffini** permite dividir un polinomio por un binomio de la forma $x - a$ usando solo los coeficientes. Para dividir $x^3 - 4x^2 + x + 8$ por $x - 2$, escribimos en una fila los coeficientes $1$, $-4$, $1$ y $8$ del dividendo y colocamos el número $a = 2$ a la izquierda de la segunda fila.
$$
\begin{array}{c|ccc|c}
 & 1 & -4 & 1 & 8\\
2 & & 2 & -4 & -6\\
\hline
 & 1 & -2 & -3 & 2
\end{array}
$$
Bajamos el primer coeficiente a la tercera fila. Multiplicamos cada número de la tercera fila por $2$ y escribimos el producto en la segunda fila de la columna siguiente. Sumamos los dos números de esa columna y anotamos el resultado en la tercera fila. Los tres primeros números de la tercera fila son los coeficientes del cociente, cuyo grado es una unidad menor que el del dividendo. El último número es el resto.
$$
x^3 - 4x^2 + x + 8 = (x - 2)\left(x^2 - 2x - 3\right) + 2.
$$
Si falta una potencia de $x$ en el dividendo, escribimos en su lugar el coeficiente $0$. Al dividir por $x + 3$ colocamos a la izquierda el número $a = -3$ porque $x + 3 = x - (-3)$.
:::

::::teorema{#teorema-del-resto titolo="Teorema del resto y divisibilidad por x − a"}
El resto de dividir un polinomio $P(x)$ por $x - a$ es el número $P(a)$, es decir, el valor del polinomio para $x = a$. En consecuencia, $P(x)$ es divisible por $x - a$ si y solo si $P(a) = 0$. Un número $a$ que cumple $P(a) = 0$ se llama **cero** o **raíz** del polinomio.

Para $P(x) = x^3 - 4x^2 + x + 8$ calculamos $P(2) = 8 - 16 + 2 + 8 = 2$, el mismo resto que obtuvimos con la regla de Ruffini. El teorema permite hallar el resto sin efectuar la división. El resto de dividir $x^4 - 3x + 1$ por $x + 1$ es el valor para $x = -1$, es decir, $1 + 3 + 1 = 5$.

:::dimostrazione
El divisor $x - a$ tiene grado $1$, así que el resto es un número $r$ y se cumple $P(x) = (x - a) \cdot Q(x) + r$. Al sustituir $x = a$, el producto $(a - a) \cdot Q(a)$ se anula y por tanto $P(a) = r$.
:::
::::

:::esempio{titolo="Factorización con la regla de Ruffini"}
Para factorizar un polinomio de grado $3$ o superior podemos buscar una raíz $a$ y dividir por $x - a$. Si el polinomio tiene coeficientes enteros, sus raíces enteras son divisores del término independiente. En efecto, si $a$ es una raíz entera, el término independiente es el opuesto de la suma de los demás términos, todos múltiplos de $a$. Para $P(x) = x^3 - 2x^2 - 5x + 6$ probamos los divisores positivos y negativos de $6$. Como $P(1) = 1 - 2 - 5 + 6 = 0$, el polinomio es divisible por $x - 1$.
$$
\begin{array}{c|ccc|c}
 & 1 & -2 & -5 & 6\\
1 & & 1 & -1 & -6\\
\hline
 & 1 & -1 & -6 & 0
\end{array}
$$
El cociente es $x^2 - x - 6$, un trinomio que se factoriza con los números $2$ y $-3$, de suma $-1$ y producto $-6$.
$$
x^3 - 2x^2 - 5x + 6 = (x - 1)\left(x^2 - x - 6\right) = (x - 1)(x + 2)(x - 3).
$$
Las raíces del polinomio son $1$, $-2$ y $3$, una por cada factor. En el plano cartesiano, la curva de ecuación $y = P(x)$ corta el eje $x$ en los puntos que tienen esos valores de $x$.
:::

::grafico{f="x^3-2*x^2-5*x+6" xmin=-3.2 xmax=4.2 ymin=-6 ymax=10 punti="-2,0,pieno;1,0,pieno;3,0,pieno" etichette="-2.95,1,x = −2;1.15,1,x = 1;2.2,1,x = 3" titolo="La curva $y = x^3 - 2x^2 - 5x + 6$ se encuentra con el eje $x$ para $x = -2$, $x = 1$ y $x = 3$, que son los ceros del polinomio"}

## MCD y mcm de polinomios

:::definizione{#mcd-e-mcm-polinomi titolo="MCD y mcm de polinomios"}
Para calcular el máximo común divisor ($\mathrm{MCD}$) y el mínimo común múltiplo ($\mathrm{mcm}$) de dos o más polinomios, primero descomponemos cada polinomio en factores irreducibles. Después procedemos como con los números naturales.

- El $\mathrm{MCD}$ es el producto de los factores *comunes*, cada uno con su menor exponente.
- El $\mathrm{mcm}$ es el producto de *todos* los factores, comunes y no comunes, cada uno con su mayor exponente.

Las factorizaciones de $x^2 - 4$ y $x^2 - 4x + 4$ son
$$
x^2 - 4 = (x + 2)(x - 2), \qquad x^2 - 4x + 4 = (x - 2)^2.
$$
El único factor común es $x - 2$, que aparece con los exponentes $1$ y $2$. Por tanto,
$$
\mathrm{MCD} = x - 2, \qquad \mathrm{mcm} = (x + 2)(x - 2)^2.
$$
En los monomios aplicamos la regla a los coeficientes y a cada variable. Para $6a^2b$ y $4ab^3$ obtenemos $\mathrm{MCD} = 2ab$ y $\mathrm{mcm} = 12a^2b^3$. Para simplificar una fracción algebraica, dividimos el numerador y el denominador por su $\mathrm{MCD}$. Para sumar fracciones algebraicas usamos como denominador común el $\mathrm{mcm}$ de sus denominadores.
:::

## Fracciones algebraicas

:::definizione{#frazioni-algebriche titolo="Fracciones algebraicas y condiciones de existencia"}
Una **fracción algebraica** es el cociente de dos polinomios, como $\dfrac{x + 1}{x - 3}$. Una expresión formada por fracciones algebraicas también se llama expresión racional fraccionaria. Como la división por cero no está definida, una fracción algebraica solo está definida para los valores de las variables que no anulan el denominador. Las **condiciones de existencia**, abreviadas C. E., indican esos valores.

La fracción $\dfrac{x + 1}{x - 3}$ está definida para $x \neq 3$. En la fracción $\dfrac{5}{x^2 - 4}$ factorizamos el denominador y obtenemos $x^2 - 4 = (x + 2)(x - 2)$. Un producto se anula si se anula al menos uno de sus factores, así que las condiciones de existencia son
$$
\begin{cases}
x \neq -2\\
x \neq 2
\end{cases}
$$
:::

:::teorema{#semplificazione-frazioni-algebriche titolo="Simplificación de una fracción algebraica"}
Para simplificar una fracción algebraica dividimos numerador y denominador por un factor común, igual que hacemos con $\dfrac{6}{8} = \dfrac{3}{4}$. Factorizamos el numerador y el denominador y cancelamos los factores comunes.
$$
\frac{x^2 - 9}{x^2 + 3x} = \frac{(x + 3)(x - 3)}{x(x + 3)} = \frac{x - 3}{x}.
$$
Las condiciones de existencia se deducen del denominador de la fracción original y son $x \neq 0$ y $x \neq -3$. La igualdad se cumple para los valores de $x$ que satisfacen ambas condiciones. Para $x = -3$ la fracción original no está definida, aunque sí podemos calcular la fracción simplificada.
:::

:::attenzione
Solo podemos cancelar *factores* comunes a todo el numerador y a todo el denominador. No podemos cancelar sumandos aislados. En la fracción $\dfrac{x + 6}{x + 2}$ la letra $x$ es un sumando y la fracción ya es irreducible. Para $x = 2$ la fracción vale $\dfrac{8}{4} = 2$, mientras que al eliminar $x$ obtendríamos $\dfrac{6}{2} = 3$.
:::

:::teorema{#operazioni-frazioni-algebriche titolo="Operaciones con fracciones algebraicas"}
Usamos las mismas reglas que con las fracciones numéricas.

- **Suma y resta.** Escribimos las fracciones con el mismo denominador, el $\mathrm{mcm}$ de los denominadores, y sumamos o restamos los numeradores.
- **Producto.** Multiplicamos los numeradores entre sí y los denominadores entre sí. Podemos cancelar los factores comunes a un numerador y a un denominador.
- **Cociente.** Multiplicamos la primera fracción por el **recíproco** de la segunda, que se obtiene intercambiando el numerador y el denominador. A las condiciones de existencia añadimos que el numerador de la segunda fracción debe ser distinto de cero.

$$
\begin{aligned}
\frac{1}{x - 1} + \frac{2}{x + 1} &= \frac{(x + 1) + 2(x - 1)}{(x - 1)(x + 1)} = \frac{3x - 1}{x^2 - 1}\\[6pt]
\frac{x^2 - 1}{x} \cdot \frac{3x}{x + 1} &= \frac{(x + 1)(x - 1) \cdot 3x}{x \cdot (x + 1)} = 3(x - 1)\\[6pt]
\frac{x}{x - 2} \div \frac{x^2}{x^2 - 4} &= \frac{x}{x - 2} \cdot \frac{(x + 2)(x - 2)}{x^2} = \frac{x + 2}{x}
\end{aligned}
$$
En la suma multiplicamos cada numerador por el factor que le falta a su denominador para obtener el denominador común $(x - 1)(x + 1)$. En el cociente, las condiciones de existencia son $x \neq 2$, $x \neq -2$ y $x \neq 0$.
:::

:::esempio{titolo="Coste medio de producción"}
Si producir $x$ unidades cuesta en total $4x + 500$ euros, el coste medio por unidad es el cociente entre el coste total y el número de unidades, con $x > 0$.
$$
\frac{4x + 500}{x} = \frac{4x}{x} + \frac{500}{x} = 4 + \frac{500}{x}.
$$
Una fracción con un solo término en el denominador puede escribirse como suma de fracciones, una por cada término del numerador. Para $x = 100$ unidades el coste medio es de $4 + 5 = 9$ euros.
:::

## Métodos rápidos para preguntas de opción múltiple

:::esempio{titolo="Verificación de una identidad con un valor numérico"}
Si dos expresiones coinciden para todos los valores de las variables, también coinciden para un número elegido al azar. Cuando las cinco respuestas son desarrollos o factorizaciones, basta con sustituir un número para descartar las que dan un valor distinto del original. Para $x = 1$ el polinomio $x^2 - x - 12$ vale $-12$. La respuesta $(x - 3)(x + 4)$ vale $(-2) \cdot 5 = -10$ y se descarta, mientras que $(x + 3)(x - 4)$ vale $4 \cdot (-3) = -12$.

Dos expresiones distintas pueden coincidir para un valor concreto. Por eso conviene comprobar las opciones restantes con otro valor o mediante el cálculo algebraico.
:::

:::esempio{titolo="Término de mayor grado y término independiente de un producto"}
Al multiplicar polinomios, el término de mayor grado se obtiene multiplicando los términos de mayor grado de los factores y el término independiente se obtiene multiplicando sus términos independientes. El desarrollo de $(2x - 3)(x + 5)(x - 1)$ tiene término de mayor grado $2x \cdot x \cdot x = 2x^3$ y término independiente $(-3) \cdot 5 \cdot (-1) = 15$. Por tanto, una respuesta con término independiente $-15$ es incorrecta.
:::

:::esempio{titolo="Suma de coeficientes"}
El valor $P(1)$ es la suma de los coeficientes del polinomio, pues cada potencia de $1$ vale $1$. La suma de los coeficientes de $x^3 + 2x^2 - 7x + 4$ es $1 + 2 - 7 + 4 = 0$. Por tanto, $P(1) = 0$ y el polinomio es divisible por $x - 1$.
:::

:::esempio{titolo="Resto y divisibilidad sin realizar la división"}
Si el divisor es $x - a$ y solo se pide el resto, basta con sustituir según el teorema del resto. El mismo cálculo permite hallar una letra que aparezca en los coeficientes. El polinomio $x^3 + kx - 6$ es divisible por $x - 2$ cuando su valor para $x = 2$ es cero, es decir, cuando $8 + 2k - 6 = 0$. Esta igualdad se cumple para $k = -1$.
:::

:::esempio{titolo="Condiciones de existencia y simplificación"}
Las condiciones de existencia de una fracción algebraica se determinan antes de simplificar. El denominador de $\dfrac{x - 2}{x^2 - 2x}$ es $x(x - 2)$, por lo que la fracción está definida para $x \neq 0$ y $x \neq 2$. Al simplificar obtenemos $\dfrac{1}{x}$, donde ya no aparece la condición $x \neq 2$.
:::
