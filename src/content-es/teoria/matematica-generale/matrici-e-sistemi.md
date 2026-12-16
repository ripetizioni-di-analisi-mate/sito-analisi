---
titolo: "Matrices, determinantes y sistemas lineales"
sommario: "Cómo operar con matrices, calcular el determinante, la inversa y el rango, determinar cuándo tiene solución un sistema lineal y hallar sus soluciones mediante la regla de Cramer, el teorema de Rouché-Frobenius y el método de Gauss, incluso en presencia de un parámetro. Aplicaciones al equilibrio de dos mercados y al modelo de Leontief."
---

## Matrices y operaciones

:::definizione{#matrice titolo="Matriz"}
Una **matriz** $m \times n$ es una tabla de números reales dispuestos en $m$ filas y $n$ columnas. Se escribe
$$
A = \begin{pmatrix}
a_{11} & a_{12} & \cdots & a_{1n} \\
a_{21} & a_{22} & \cdots & a_{2n} \\
\vdots & \vdots & & \vdots \\
a_{m1} & a_{m2} & \cdots & a_{mn}
\end{pmatrix} .
$$
El número $a_{ij}$ es el **elemento** de la posición $(i, j)$, es decir, de la fila $i$ y la columna $j$. La matriz también se escribe $A = (a_{ij})$. Una matriz $1 \times n$ es un **vector fila** y una matriz $m \times 1$ es un **vector columna**. Por ejemplo,
$$
A = \begin{pmatrix} 1 & 2 & 0 \\ 3 & -1 & 4 \end{pmatrix}
$$
es una matriz $2 \times 3$ con $a_{12} = 2$ y $a_{23} = 4$. Las matrices reúnen en un solo objeto los coeficientes de un sistema lineal o los datos dispuestos en una tabla.
:::

:::definizione{#somma-e-prodotto-per-scalare titolo="Suma y producto por un escalar"}
Sean $A = (a_{ij})$ y $B = (b_{ij})$ dos matrices $m \times n$ y sea $\lambda \in \mathbb{R}$. La **suma** $A + B$ y el **producto por el escalar** $\lambda$ se calculan elemento a elemento mediante las fórmulas
$$
A + B = (a_{ij} + b_{ij}),
\qquad
\lambda A = (\lambda\, a_{ij}) .
$$
La suma *solo* está definida para matrices de las mismas dimensiones y es conmutativa y asociativa. La matriz nula $O$ es el elemento neutro. Con la matriz $A$ de la definición anterior y $B = \begin{pmatrix} 2 & 0 & 1 \\ -1 & 1 & 2 \end{pmatrix}$ se tiene
$$
A + B = \begin{pmatrix} 3 & 2 & 1 \\ 2 & 0 & 6 \end{pmatrix},
\qquad
2A = \begin{pmatrix} 2 & 4 & 0 \\ 6 & -2 & 8 \end{pmatrix} .
$$
:::

:::definizione{#prodotto-righe-per-colonne titolo="Producto de filas por columnas"}
Sean $A$ una matriz $m \times n$ y $B$ una matriz $n \times p$, de modo que el número de columnas de $A$ sea igual al número de filas de $B$. El **producto** $AB$ es la matriz $m \times p$ cuyo elemento de la posición $(i, j)$ se obtiene multiplicando la fila $i$ de $A$ por la columna $j$ de $B$, elemento a elemento, y sumando los productos. Así,
$$
(AB)_{ij} = a_{i1} b_{1j} + a_{i2} b_{2j} + \dots + a_{in} b_{nj} = \sum_{k = 1}^{n} a_{ik}\, b_{kj} .
$$
Con $A = \begin{pmatrix} 1 & 2 & 0 \\ 3 & -1 & 4 \end{pmatrix}$, de dimensiones $2 \times 3$, y $C = \begin{pmatrix} 1 & 0 \\ 2 & 1 \\ -1 & 3 \end{pmatrix}$, de dimensiones $3 \times 2$, el producto $AC$ es de dimensiones $2 \times 2$. Se obtiene
$$
AC = \begin{pmatrix}
1 + 4 + 0 & 0 + 2 + 0 \\
3 - 2 - 4 & 0 - 1 + 12
\end{pmatrix}
= \begin{pmatrix} 5 & 2 \\ -3 & 11 \end{pmatrix} .
$$
En cambio, el producto $CA$ es una matriz $3 \times 3$.
:::

:::teorema{#proprieta-del-prodotto titolo="Propiedades del producto"}
Para matrices de dimensiones tales que estén definidos los productos y las sumas, y para todo $\lambda \in \mathbb{R}$, se cumplen las siguientes propiedades.

- Propiedad asociativa $(AB)C = A(BC)$.
- Propiedades distributivas $A(B + C) = AB + AC$ y $(A + B)C = AC + BC$.
- Compatibilidad con el producto por un escalar $(\lambda A)B = A(\lambda B) = \lambda\,(AB)$.

Estas propiedades se deducen escribiendo el elemento genérico de ambos miembros. Por la propiedad asociativa se escribe $ABC$ sin paréntesis y, para una matriz cuadrada, se definen las potencias $A^2 = AA$, $A^3 = AAA$ y así sucesivamente.
:::

:::attenzione
El producto de matrices *no* es conmutativo, incluso cuando $AB$ y $BA$ están definidos y tienen las mismas dimensiones. Por ejemplo,
$$
\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}
\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}
= \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix},
\qquad
\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}
\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}
= \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix} .
$$
Además, el producto de dos matrices no nulas puede ser la matriz nula, pues $\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix} \begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix} = O$. Por tanto, de $AB = O$ *no* se deduce que $A = O$ o $B = O$.
:::

:::definizione{#trasposta titolo="Matriz traspuesta"}
La **traspuesta** de una matriz $A$ de dimensiones $m \times n$ es la matriz $A^{T}$ de dimensiones $n \times m$ cuyas filas son las columnas de $A$, es decir, $(A^{T})_{ij} = a_{ji}$. Se cumplen las igualdades
$$
(A + B)^{T} = A^{T} + B^{T},
\qquad
(\lambda A)^{T} = \lambda A^{T},
\qquad
(AB)^{T} = B^{T} A^{T} ,
$$
y en la última fórmula se invierte el orden de los factores. Por ejemplo, $\begin{pmatrix} 1 & 2 & 0 \\ 3 & -1 & 4 \end{pmatrix}^{T} = \begin{pmatrix} 1 & 3 \\ 2 & -1 \\ 0 & 4 \end{pmatrix}$.
:::

## Matrices cuadradas

:::definizione{#matrice-quadrata titolo="Matriz cuadrada y matriz identidad"}
Una matriz es **cuadrada** de orden $n$ si tiene $n$ filas y $n$ columnas. Los elementos $a_{11}, a_{22}, \dots, a_{nn}$ forman la **diagonal principal**. La **matriz identidad** $I_n$ es la matriz cuadrada de orden $n$ con $1$ en la diagonal principal y $0$ en las demás posiciones. Se escribe
$$
I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix},
\qquad
I_3 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix} .
$$
Para toda matriz $A$ cuadrada de orden $n$ se cumple $A I_n = I_n A = A$ porque el producto de $A$ por la columna $j$ de $I_n$ es la columna $j$ de $A$. Por tanto, en el producto de matrices la identidad desempeña el papel del número $1$.
:::

:::definizione{#matrici-diagonali-e-triangolari titolo="Matrices diagonales y triangulares"}
Sea $A$ una matriz cuadrada de orden $n$.

- $A$ es **diagonal** si $a_{ij} = 0$ para todo $i \neq j$, es decir, si los elementos situados fuera de la diagonal principal son nulos.
- $A$ es **triangular superior** si $a_{ij} = 0$ para todo $i > j$, es decir, si los elementos situados por debajo de la diagonal principal son nulos.
- $A$ es **triangular inferior** si $a_{ij} = 0$ para todo $i < j$.

El producto de dos matrices diagonales es diagonal y se obtiene multiplicando los elementos correspondientes de la diagonal. Por tanto, las potencias de una matriz diagonal se calculan directamente mediante la fórmula
$$
\begin{pmatrix} 2 & 0 \\ 0 & -1 \end{pmatrix}^{3} = \begin{pmatrix} 8 & 0 \\ 0 & -1 \end{pmatrix} .
$$
El método de Gauss transforma una matriz cuadrada en una matriz triangular superior, cuyo determinante es el producto de los elementos de la diagonal.
:::

:::definizione{#matrice-simmetrica titolo="Matriz simétrica"}
Una matriz cuadrada $A$ es **simétrica** si $A^{T} = A$, es decir, si $a_{ij} = a_{ji}$ para todo $i$ y todo $j$. Los elementos se disponen simétricamente respecto a la diagonal principal. Por ejemplo, $\begin{pmatrix} 1 & 4 \\ 4 & -3 \end{pmatrix}$ es simétrica. Para toda matriz $B$, la matriz $B B^{T}$ es simétrica porque $(B B^{T})^{T} = (B^{T})^{T} B^{T} = B B^{T}$. Las matrices simétricas aparecen en el estudio de funciones de dos variables, donde la matriz hessiana es simétrica por el teorema de Schwarz.
:::

## Determinante

:::definizione{#determinante-2x2 titolo="Determinante de una matriz 2 × 2"}
El **determinante** de una matriz cuadrada de orden $2$ es el número
$$
\det \begin{pmatrix} a & b \\ c & d \end{pmatrix} = \begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc ,
$$
es decir, el producto de los elementos de la diagonal principal menos el producto de los elementos de la otra diagonal. Por ejemplo, $\begin{vmatrix} 4 & 1 \\ 1 & 3 \end{vmatrix} = 12 - 1 = 11$. El valor absoluto del determinante es el área del paralelogramo cuyos lados son los vectores fila $(a, b)$ y $(c, d)$. En particular, el determinante es nulo exactamente cuando las dos filas son proporcionales y el paralelogramo se reduce a un segmento o a un punto.

::grafico{area="3*x;x/4;0;1|3+(x-1)/4;x/4;1;4|3+(x-1)/4;1+3*(x-4);4;5" vettori="0,0,4,1,u;0,0,1,3,v" segmenti="4,1,5,4;1,3,5,4" etichette="2.1,1.9,área 11" xmin=-1 xmax=6 ymin=-1 ymax=5 uguale=1 titolo="El paralelogramo de lados $u = (4, 1)$ y $v = (1, 3)$ tiene área $\begin{vmatrix} 4 & 1 \\ 1 & 3 \end{vmatrix} = 11$"}

:::

:::definizione{#complemento-algebrico titolo="Menor complementario y cofactor"}
Sea $A$ una matriz cuadrada de orden $n \geq 2$. El **menor complementario** $M_{ij}$ del elemento $a_{ij}$ es el determinante de la matriz de orden $n - 1$ que se obtiene al eliminar de $A$ la fila $i$ y la columna $j$. El **cofactor** de $a_{ij}$ es
$$
A_{ij} = (-1)^{i + j}\, M_{ij} .
$$
El signo $(-1)^{i + j}$ vale $+1$ cuando $i + j$ es par y $-1$ cuando es impar. Los signos se alternan como en un tablero de ajedrez, empezando por $+$ en la esquina superior izquierda. Para $A = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 2 & 4 \end{pmatrix}$, al eliminar la primera fila y la segunda columna se obtiene $M_{12} = \begin{vmatrix} 1 & 1 \\ 0 & 4 \end{vmatrix} = 4$, por lo que $A_{12} = -4$.
:::

:::definizione{#determinante titolo="Determinante de una matriz cuadrada"}
El determinante de una matriz cuadrada de orden $n$ se define a partir del orden $n - 1$. Para $n = 1$ se toma $\det (a_{11}) = a_{11}$. Para $n \geq 2$ se tiene
$$
\det A = a_{11} A_{11} + a_{12} A_{12} + \dots + a_{1n} A_{1n} ,
$$
es decir, se multiplica cada elemento de la primera fila por su cofactor y se suman los productos. Para $n = 2$ se recupera $ad - bc$, ya que $A_{11} = d$ y $A_{12} = -c$. Para la matriz $A$ de la definición anterior se obtiene
$$
\det A = 2 \begin{vmatrix} 3 & 1 \\ 2 & 4 \end{vmatrix} - 1 \begin{vmatrix} 1 & 1 \\ 0 & 4 \end{vmatrix} + 0 = 2 \cdot 10 - 4 = 16 .
$$
:::

:::teorema{#regola-di-sarrus titolo="Regla de Sarrus"}
Para una matriz cuadrada de orden $3$ se copian a la derecha las dos primeras columnas. El determinante es la suma de los productos de las tres diagonales que descienden hacia la derecha menos la suma de los productos de las tres diagonales que ascienden hacia la derecha. Se tiene
$$
\det A = a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32} - a_{13}a_{22}a_{31} - a_{11}a_{23}a_{32} - a_{12}a_{21}a_{33} .
$$
La fórmula se obtiene desarrollando los tres determinantes $2 \times 2$ de la definición. Para $A = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 2 & 4 \end{pmatrix}$ se tiene $\det A = (24 + 0 + 0) - (0 + 4 + 4) = 16$, como al aplicar la definición. La regla *solo* es válida para el orden $3$. Para el orden $4$ se utiliza el desarrollo de Laplace.

::grafico{assi=0 uguale=1 etichette="0,2,2;1,2,1;2,2,0;3,2,2;4,2,1;0,1,1;1,1,3;2,1,1;3,1,1;4,1,3;0,0,0;1,0,2;2,0,4;3,0,0;4,0,2" linee="-0.3,2.3 2.3,-0.3;0.7,2.3 3.3,-0.3;1.7,2.3 4.3,-0.3" segmenti="-0.3,-0.3,2.3,2.3;0.7,-0.3,3.3,2.3;1.7,-0.3,4.3,2.3" xmin=-1 xmax=5 ymin=-1 ymax=3 titolo="En la regla de Sarrus se copian las dos primeras columnas a la derecha. Se suman los productos de las diagonales de trazo continuo ($24$, $0$, $0$) y se restan los de las diagonales de trazo discontinuo ($0$, $4$, $4$)"}

:::

:::teorema{#sviluppo-di-laplace titolo="Desarrollo de Laplace"}
Sea $A$ una matriz cuadrada de orden $n \geq 2$. Para toda fila $i$ y toda columna $j$ se cumple
$$
\det A = \sum_{k = 1}^{n} a_{ik}\, A_{ik} = \sum_{k = 1}^{n} a_{kj}\, A_{kj} ,
$$
es decir, el determinante se puede desarrollar por una fila *cualquiera* o por una columna *cualquiera*. En cambio, si se multiplican los elementos de una fila por los cofactores correspondientes de otra fila, la suma es cero. En efecto,
$$
\sum_{k = 1}^{n} a_{ik}\, A_{jk} = 0 \qquad \text{para } i \neq j .
$$
Conviene desarrollar por la fila o la columna con más ceros porque se evita calcular los términos con $a_{ik} = 0$. La segunda fórmula es el desarrollo del determinante de una matriz con dos filas iguales, en la que se repite la fila $i$ en lugar de la fila $j$ y cuyo determinante es nulo. La demostración se encuentra en el tema de determinantes de Álgebra lineal.
:::

:::esempio{titolo="Determinante de orden 4"}
En la matriz
$$
A = \begin{pmatrix} 1 & 0 & 2 & 0 \\ 3 & 1 & 0 & 0 \\ 0 & 2 & 1 & 0 \\ 1 & 0 & 1 & 2 \end{pmatrix}
$$
la cuarta columna tiene un único elemento no nulo, $a_{44} = 2$, con signo $(-1)^{4 + 4} = +1$. Al desarrollar por la cuarta columna y después por la primera fila se obtiene
$$
\begin{aligned}
\det A &= 2 \begin{vmatrix} 1 & 0 & 2 \\ 3 & 1 & 0 \\ 0 & 2 & 1 \end{vmatrix} \\[6pt]
&= 2 \left( 1 \cdot (1 - 0) - 0 + 2 \cdot (6 - 0) \right) \\[6pt]
&= 2 \cdot 13 = 26 .
\end{aligned}
$$
:::

:::teorema{#determinante-triangolare titolo="Determinante de una matriz triangular"}
El determinante de una matriz triangular, superior o inferior, y en particular el de una matriz diagonal, es el producto de los elementos de la diagonal principal. Se cumple
$$
\det A = a_{11}\, a_{22} \cdots a_{nn} .
$$
Para una matriz triangular superior se desarrolla por la primera columna, cuyo único elemento que puede ser no nulo es $a_{11}$. El menor complementario vuelve a ser el determinante de una matriz triangular superior y, al repetir el razonamiento, se obtiene el producto de los elementos de la diagonal. En particular, $\det I_n = 1$. Por ejemplo, $\begin{vmatrix} 2 & 5 & -1 \\ 0 & 3 & 7 \\ 0 & 0 & -1 \end{vmatrix} = -6$.
:::

## Propiedades del determinante

:::teorema{#proprieta-del-determinante titolo="Propiedades del determinante"}
Sea $A$ una matriz cuadrada de orden $n$. Se cumplen las siguientes propiedades.

- $\det A^{T} = \det A$. Por tanto, toda propiedad enunciada para las filas también se cumple para las columnas.
- Si $A$ tiene una fila nula o dos filas iguales o proporcionales, entonces $\det A = 0$.
- Al intercambiar dos filas, el determinante cambia de signo.
- Al multiplicar una fila por $\lambda$, el determinante se multiplica por $\lambda$. En consecuencia, $\det(\lambda A) = \lambda^{n} \det A$.
- Al sumar a una fila un múltiplo de otra fila, el determinante no cambia.

La última propiedad permite crear ceros en una columna sin alterar el determinante y llegar así a una matriz triangular. La demostración se encuentra en el tema de determinantes de Álgebra lineal.
:::

:::esempio{titolo="Cálculo mediante operaciones sobre las filas"}
En la matriz $\begin{pmatrix} 1 & 2 & 3 \\ 2 & 5 & 7 \\ 1 & 3 & 5 \end{pmatrix}$ se resta de la segunda fila el doble de la primera y de la tercera fila se resta la primera. Después se resta de la tercera fila la nueva segunda fila. Todas las operaciones son del tipo descrito en la última propiedad, por lo que
$$
\begin{vmatrix} 1 & 2 & 3 \\ 2 & 5 & 7 \\ 1 & 3 & 5 \end{vmatrix}
= \begin{vmatrix} 1 & 2 & 3 \\ 0 & 1 & 1 \\ 0 & 1 & 2 \end{vmatrix}
= \begin{vmatrix} 1 & 2 & 3 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{vmatrix}
= 1 .
$$
El último determinante corresponde a una matriz triangular y vale el producto $1 \cdot 1 \cdot 1$.
:::

:::teorema{#teorema-di-binet titolo="Teorema de Binet"}
Sean $A$ y $B$ matrices cuadradas del mismo orden. Entonces
$$
\det(AB) = \det A \cdot \det B .
$$
Se deduce que $\det(AB) = \det(BA)$, aunque en general $AB \neq BA$, y que $\det(A^{k}) = (\det A)^{k}$. Por ejemplo, con $\det A = 3$ y $\det B = -2$ se obtiene $\det(A^{2} B) = 9 \cdot (-2) = -18$. La demostración se encuentra en el tema de determinantes de Álgebra lineal.
:::

:::attenzione
El determinante *no* es aditivo. Con $A = B = I_2$ se tiene $\det(A + B) = \det(2 I_2) = 4$, mientras que $\det A + \det B = 2$. Del mismo modo, se cumple $\det(2A) = 2^{n} \det A$ y no $2 \det A$.
:::

## Matriz inversa

:::definizione{#matrice-inversa titolo="Matriz inversa"}
Una matriz cuadrada $A$ de orden $n$ es **invertible** si existe una matriz $B$ de orden $n$ tal que
$$
AB = BA = I_n .
$$
Si existe una matriz $B$ con esta propiedad, es única, se llama **inversa** de $A$ y se denota por $A^{-1}$. La unicidad se deduce de la propiedad asociativa, ya que, si $C$ también satisface $AC = CA = I_n$, entonces $C = C\,(AB) = (CA)\,B = B$. La inversa sirve para resolver ecuaciones matriciales. Por ejemplo, a partir de $AX = B$, al multiplicar por la izquierda por $A^{-1}$, se obtiene $X = A^{-1} B$.
:::

::::teorema{#esistenza-inversa titolo="Existencia y cálculo de la inversa"}
Una matriz cuadrada $A$ es invertible si y solo si $\det A \neq 0$. En ese caso,
$$
A^{-1} = \frac{1}{\det A}
\begin{pmatrix}
A_{11} & A_{21} & \cdots & A_{n1} \\
A_{12} & A_{22} & \cdots & A_{n2} \\
\vdots & \vdots & & \vdots \\
A_{1n} & A_{2n} & \cdots & A_{nn}
\end{pmatrix} ,
$$
es decir, el elemento de la posición $(i, j)$ de la inversa es $\dfrac{A_{ji}}{\det A}$. Por tanto, se calcula la matriz de cofactores, se traspone y se divide por $\det A$. Para $n = 2$, la fórmula se reduce a
$$
\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix},
\qquad ad - bc \neq 0 ,
$$
de modo que se intercambian los elementos de la diagonal principal y se cambia el signo de los otros dos. Por ejemplo, $\begin{pmatrix} 4 & 1 \\ 1 & 3 \end{pmatrix}^{-1} = \dfrac{1}{11} \begin{pmatrix} 3 & -1 \\ -1 & 4 \end{pmatrix}$.

:::dimostrazione
La idea es que en cada posición del producto de $A$ por la traspuesta de la matriz de cofactores, denotada por $\operatorname{adj} A$, aparece un desarrollo de Laplace. Si $A$ es invertible, por el **teorema de Binet** se tiene $\det A \cdot \det A^{-1} = \det I_n = 1$, por lo que $\det A \neq 0$. Recíprocamente, supongamos que $\det A \neq 0$. El elemento de la posición $(i, j)$ del producto $A \cdot \operatorname{adj} A$ es
$$
\sum_{k = 1}^{n} a_{ik}\, A_{jk} .
$$
Para $i = j$, esta suma es el desarrollo de $\det A$ por la fila $i$. Para $i \neq j$, la suma es nula por la segunda fórmula del **desarrollo de Laplace**. Por tanto, $A \cdot \operatorname{adj} A = \det A \cdot I_n$ y, al desarrollar por columnas, se obtiene del mismo modo $\operatorname{adj} A \cdot A = \det A \cdot I_n$. Al dividir por $\det A \neq 0$ se concluye que $\dfrac{1}{\det A} \operatorname{adj} A$ es la inversa de $A$.
:::
::::

:::esempio{titolo="Inversa de una matriz de orden 3"}
Para $A = \begin{pmatrix} 1 & 2 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}$, el desarrollo por la primera columna da $\det A = 1 \cdot (1 - 1) + 1 \cdot (2 - 1) = 1 \neq 0$, por lo que $A$ es invertible. Los cofactores son
$$
\begin{aligned}
&A_{11} = 0, \quad A_{12} = 1, \quad A_{13} = -1, \\[4pt]
&A_{21} = -1, \quad A_{22} = 0, \quad A_{23} = 1, \\[4pt]
&A_{31} = 1, \quad A_{32} = -1, \quad A_{33} = 1 ,
\end{aligned}
$$
y al trasponer la matriz de cofactores se obtiene
$$
A^{-1} = \begin{pmatrix} 0 & -1 & 1 \\ 1 & 0 & -1 \\ -1 & 1 & 1 \end{pmatrix} .
$$
Como comprobación, el producto de la primera fila de $A$ por la primera columna de $A^{-1}$ da $0 + 2 - 1 = 1$ y el de la primera fila de $A$ por la segunda columna da $-1 + 0 + 1 = 0$.
:::

:::teorema{#proprieta-dell-inversa titolo="Propiedades de la inversa"}
Sean $A$ y $B$ matrices cuadradas invertibles del mismo orden. Entonces $AB$, $A^{T}$ y $A^{-1}$ son invertibles y
$$
(AB)^{-1} = B^{-1} A^{-1},
\qquad
(A^{T})^{-1} = (A^{-1})^{T},
\qquad
\det(A^{-1}) = \frac{1}{\det A} .
$$
La primera fórmula se comprueba mediante el producto, ya que $(AB)(B^{-1}A^{-1}) = A\,(B B^{-1})\,A^{-1} = A A^{-1} = I_n$. Como en el caso de la traspuesta, se invierte el orden de los factores. La tercera se deduce del teorema de Binet aplicado a $A A^{-1} = I_n$.
:::

## Rango

:::definizione{#rango titolo="Menores y rango"}
Sea $A$ una matriz $m \times n$. Un **menor de orden** $k$ de $A$ es el determinante de una matriz cuadrada $k \times k$ que se obtiene eligiendo $k$ filas y $k$ columnas de $A$. El **rango** $\operatorname{rk} A$ es el mayor orden de un menor no nulo de $A$. La matriz nula tiene rango $0$. Siempre se cumple $\operatorname{rk} A \leq \min(m, n)$, y una matriz cuadrada de orden $n$ tiene rango $n$ si y solo si $\det A \neq 0$.
:::

:::esempio{titolo="Cálculo del rango mediante menores"}
Para $A = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 1 & 0 & 1 \end{pmatrix}$, el único menor de orden $3$ es $\det A$, que es nulo porque la segunda fila es el doble de la primera. El menor de orden $2$ formado por la primera y la tercera fila y por las dos primeras columnas es
$$
\begin{vmatrix} 1 & 2 \\ 1 & 0 \end{vmatrix} = -2 \neq 0 ,
$$
por lo que $\operatorname{rk} A = 2$.
:::

:::teorema{#teorema-degli-orlati titolo="Teorema de los menores orlados"}
Sea $M$ un menor no nulo de orden $r$ de una matriz $A$. Si todos los menores de orden $r + 1$ que contienen a $M$, llamados **menores orlados** de $M$, son nulos, entonces $\operatorname{rk} A = r$. Los menores orlados se obtienen añadiendo a $M$ una fila y una columna de $A$. Por ejemplo, para una matriz $3 \times 4$ con un menor no nulo de orden $2$ basta con examinar $2$ menores orlados en lugar de los $4$ menores de orden $3$. La demostración se encuentra en el tema de sistemas lineales y rango de Álgebra lineal.
:::

:::definizione{#matrice-a-scala titolo="Matriz escalonada"}
Una matriz está en **forma escalonada** por filas si el primer elemento no nulo de cada fila no nula, llamado **pivote**, se encuentra estrictamente a la derecha del pivote de la fila anterior y las posibles filas nulas están al final. Por tanto, debajo de cada pivote solo hay ceros. Por ejemplo,
$$
\begin{pmatrix} 1 & 2 & -1 & 3 \\ 0 & 0 & 3 & 1 \\ 0 & 0 & 0 & 0 \end{pmatrix}
$$
está en forma escalonada, con pivotes $1$ en la primera columna y $3$ en la tercera. El rango de una matriz escalonada es el **número de filas no nulas** porque las filas que contienen pivotes y las columnas de los pivotes forman una submatriz triangular con elementos diagonales no nulos, mientras que cualquier menor de orden superior contiene una fila nula.

::grafico{assi=0 uguale=1 etichette="0,2,1;1,2,2;2,2,-1;3,2,3;0,1,0;1,1,0;2,1,3;3,1,1;0,0,0;1,0,0;2,0,0;3,0,0" linee="-0.5,2.5 -0.5,1.5 1.5,1.5 1.5,0.5 3.5,0.5" xmin=-1 xmax=4 ymin=-1 ymax=3 titolo="En la matriz escalonada, los pivotes $1$ y $3$ quedan justo por encima de la línea escalonada y debajo de ella solo hay ceros. Hay dos filas no nulas, por lo que el rango es $2$"}

:::

:::teorema{#riduzione-a-scala titolo="Reducción a la forma escalonada"}
Hay tres **operaciones elementales** sobre las filas de una matriz.

- Intercambiar dos filas.
- Multiplicar una fila por un número distinto de cero.
- Sumar a una fila un múltiplo de otra fila.

Las operaciones elementales conservan el rango y, mediante un número finito de ellas, toda matriz se puede transformar en una matriz escalonada (**método de eliminación de Gauss**). Por ejemplo, en la matriz $\begin{pmatrix} 1 & 2 & -1 & 3 \\ 2 & 4 & 1 & 7 \\ 1 & 2 & 2 & 4 \end{pmatrix}$ se resta de la segunda fila el doble de la primera y de la tercera fila se resta la primera, con lo que se obtienen las filas $(0, 0, 3, 1)$ y $(0, 0, 3, 1)$. Al restar la segunda fila de la tercera se llega a la matriz escalonada de la definición anterior, por lo que el rango es $2$. La invariancia del rango se deduce de las propiedades del determinante. La demostración se encuentra en el tema de sistemas lineales y rango de Álgebra lineal.
:::

## Sistemas lineales y regla de Cramer

:::definizione{#sistema-lineare titolo="Sistema lineal en forma matricial"}
Un **sistema lineal** de $m$ ecuaciones con $n$ incógnitas $x_1, \dots, x_n$ tiene la forma
$$
\begin{cases}
a_{11} x_1 + a_{12} x_2 + \dots + a_{1n} x_n = b_1 \\[4pt]
a_{21} x_1 + a_{22} x_2 + \dots + a_{2n} x_n = b_2 \\[4pt]
\quad \vdots \\[4pt]
a_{m1} x_1 + a_{m2} x_2 + \dots + a_{mn} x_n = b_m
\end{cases}
$$
Los números $a_{ij}$ forman la **matriz de coeficientes** $A$, de dimensiones $m \times n$, y los términos independientes forman el vector columna $b$. Con el vector columna de las incógnitas $x$, el sistema se escribe en **forma matricial** como
$$
A x = b ,
$$
porque el producto de la fila $i$ de $A$ por la columna $x$ es el primer miembro de la ecuación $i$. La **matriz ampliada** $(A \mid b)$ se obtiene añadiendo a $A$ la columna de los términos independientes. El sistema es **compatible** si tiene al menos una solución e **incompatible** si no tiene ninguna. Un sistema compatible es **determinado** si la solución es única e **indeterminado** si tiene infinitas soluciones. El sistema es **homogéneo** si $b = 0$ y, en tal caso, siempre admite la solución nula.
:::

:::osservazione{#sistemi-in-due-incognite titolo="Sistemas de dos ecuaciones con dos incógnitas"}
Cada ecuación $a x + b y = c$, con $a$ y $b$ no ambos nulos, representa una recta del plano y las soluciones del sistema son los puntos comunes a las dos rectas.

- Si las rectas son secantes, el sistema es compatible determinado.
- Si las rectas son paralelas y distintas, el sistema es incompatible.
- Si las rectas coinciden, el sistema es compatible indeterminado y tiene infinitas soluciones.

Las rectas son paralelas o coincidentes exactamente cuando los coeficientes de las incógnitas son proporcionales, es decir, cuando el determinante de la matriz de coeficientes es nulo. Por ejemplo, el sistema formado por $x - 2y = 2$ y $x - 2y = -2$ tiene determinante $\begin{vmatrix} 1 & -2 \\ 1 & -2 \end{vmatrix} = 0$ y, con los mismos coeficientes, términos independientes distintos, por lo que es incompatible.

::grafico{f="(x-2)/2;(x+2)/2" etichette="4,-1,x − 2y = 2;-3.6,0.6,x − 2y = −2" xmin=-4 xmax=6 ymin=-3 ymax=4 uguale=1 titolo="Las rectas $x - 2y = 2$ y $x - 2y = -2$ son paralelas y distintas, por lo que el sistema formado por las dos ecuaciones es incompatible"}

:::

::::teorema{#regola-di-cramer titolo="Regla de Cramer"}
Sea $A x = b$ un sistema de $n$ ecuaciones con $n$ incógnitas tal que $\det A \neq 0$. Entonces el sistema tiene una única solución dada por
$$
x = A^{-1} b,
\qquad
x_j = \frac{\det A_j}{\det A}, \quad j = 1, \dots, n ,
$$
donde $A_j$ es la matriz que se obtiene de $A$ al sustituir la columna $j$ por la columna $b$ de los términos independientes. La regla resulta útil para sistemas de orden $2$ y $3$ y para sistemas con un parámetro.

:::dimostrazione
Como $\det A \neq 0$, la matriz $A$ es invertible. Si $x$ es una solución, al multiplicar $Ax = b$ por la izquierda por $A^{-1}$ se obtiene $x = A^{-1} b$. Recíprocamente, $x = A^{-1}b$ satisface $A x = A A^{-1} b = b$. Por tanto, la solución existe y es única. Por la fórmula de la **inversa**, la componente $j$ de $A^{-1} b$ es
$$
x_j = \frac{1}{\det A} \sum_{i = 1}^{n} A_{ij}\, b_i .
$$
La suma es el **desarrollo de Laplace** de $\det A_j$ por la columna $j$, porque $A_j$ contiene en esa columna los números $b_i$ y, fuera de ella, coincide con $A$, por lo que tiene los mismos cofactores $A_{ij}$. Por tanto, $x_j = \dfrac{\det A_j}{\det A}$.
:::
::::

:::esempio{titolo="Sistema de orden 2 resuelto con la regla de Cramer"}
Para el sistema
$$
\begin{cases}
2x + y = 5 \\[4pt]
x - y = 1
\end{cases}
$$
se tiene $\det A = \begin{vmatrix} 2 & 1 \\ 1 & -1 \end{vmatrix} = -3 \neq 0$, por lo que se puede aplicar la regla de Cramer y se obtiene
$$
x = \frac{\begin{vmatrix} 5 & 1 \\ 1 & -1 \end{vmatrix}}{-3} = \frac{-6}{-3} = 2,
\qquad
y = \frac{\begin{vmatrix} 2 & 5 \\ 1 & 1 \end{vmatrix}}{-3} = \frac{-3}{-3} = 1 .
$$

::grafico{f="5-2*x;x-1" punti="2,1,pieno" etichette="3.4,-1.1,2x + y = 5;4.3,2.4,x − y = 1" xmin=-2 xmax=6 ymin=-2 ymax=6 uguale=1 titolo="Las rectas $2x + y = 5$ y $x - y = 1$ se cortan en un único punto $(2, 1)$, la solución que proporciona la regla de Cramer"}

:::

## Teorema de Rouché-Frobenius y método de Gauss

:::teorema{#metodo-di-gauss titolo="Método de eliminación de Gauss"}
Las operaciones elementales sobre las filas de la matriz ampliada $(A \mid b)$ transforman el sistema en otro **equivalente**, es decir, con las mismas soluciones. En efecto, las tres operaciones corresponden a intercambiar dos ecuaciones, multiplicar una ecuación por un número no nulo y sumar a una ecuación un múltiplo de otra. Cada una se deshace con otra operación del mismo tipo. El **método de Gauss** reduce la matriz ampliada a la forma escalonada y después resuelve el sistema escalonado por sustitución hacia atrás, empezando por la última ecuación. Por ejemplo,
$$
\left( \begin{array}{ccc|c} 1 & 1 & 1 & 2 \\ 1 & 2 & 3 & 3 \\ 2 & 3 & 4 & 5 \end{array} \right)
\longrightarrow
\left( \begin{array}{ccc|c} 1 & 1 & 1 & 2 \\ 0 & 1 & 2 & 1 \\ 0 & 1 & 2 & 1 \end{array} \right)
\longrightarrow
\left( \begin{array}{ccc|c} 1 & 1 & 1 & 2 \\ 0 & 1 & 2 & 1 \\ 0 & 0 & 0 & 0 \end{array} \right),
$$
donde se ha restado la primera fila de la segunda, el doble de la primera de la tercera y, por último, la segunda de la tercera. Quedan las ecuaciones $x + y + z = 2$ y $y + 2z = 1$. Si se toma $z = t$, se obtiene $y = 1 - 2t$ y después $x = 2 - y - z = 1 + t$. Las soluciones son $(1 + t,\ 1 - 2t,\ t)$ con $t \in \mathbb{R}$.
:::

::::teorema{#rouche-capelli titolo="Teorema de Rouché-Frobenius"}
Un sistema lineal $A x = b$ con $n$ incógnitas es compatible si y solo si
$$
\operatorname{rk} A = \operatorname{rk}(A \mid b) .
$$
En este caso, si se denota por $r$ el valor común de los dos rangos, se distinguen dos posibilidades.

- Si $r = n$, el sistema es compatible determinado.
- Si $r < n$, el sistema es compatible indeterminado y sus soluciones dependen de $n - r$ parámetros libres. Se dice que hay $\infty^{n - r}$ soluciones.

El teorema permite saber si un sistema tiene soluciones y cuántas tiene sin necesidad de resolverlo. En el sistema del ejemplo del método de Gauss, tanto la matriz de coeficientes como la ampliada tienen rango $2$ y hay $3$ incógnitas, por lo que hay $\infty^{1}$ soluciones, de acuerdo con el parámetro $t$ obtenido.

:::dimostrazione
La idea es deducir la respuesta de la forma escalonada. Se reduce la matriz ampliada a la forma escalonada mediante el **método de Gauss** y se obtiene $(A' \mid b')$. El sistema $A' x = b'$ es equivalente al inicial y las mismas operaciones reducen $A$ a la matriz escalonada $A'$. La **reducción a la forma escalonada** conserva los rangos, por lo que $\operatorname{rk} A = \operatorname{rk} A'$ y $\operatorname{rk}(A \mid b) = \operatorname{rk}(A' \mid b')$, y cada rango es el número de filas no nulas. Los dos rangos son distintos exactamente cuando $(A' \mid b')$ tiene una fila de la forma $(0 \ \cdots \ 0 \mid c)$ con $c \neq 0$, que corresponde a la ecuación $0 = c$. En tal caso, el sistema es incompatible. Si ambos rangos son iguales a $r$, quedan $r$ ecuaciones, cada una con un pivote. Las $n - r$ incógnitas que no corresponden a un pivote se pueden elegir libremente. Empezando por la última ecuación y subiendo, cada ecuación determina de manera única la incógnita correspondiente a su pivote. Por tanto, las soluciones dependen de $n - r$ parámetros y hay una única solución cuando $r = n$.
:::
::::

:::osservazione{#sistemi-omogenei titolo="Sistemas homogéneos"}
En un sistema homogéneo $A x = 0$, la columna de los términos independientes es nula, por lo que $\operatorname{rk}(A \mid 0) = \operatorname{rk} A$ y el sistema siempre es compatible. Por el teorema de Rouché-Frobenius, tiene soluciones distintas de la nula si y solo si $\operatorname{rk} A < n$, es decir, para un sistema cuadrado, si y solo si $\det A = 0$. Por ejemplo, el sistema formado por $x + 2y = 0$ y $3x + 6y = 0$ tiene determinante nulo y sus soluciones son $(-2t, t)$ con $t \in \mathbb{R}$.
:::

## Sistemas con un parámetro

:::osservazione{#discussione-con-parametro titolo="Discusión de un sistema con un parámetro"}
Cuando los coeficientes o los términos independientes dependen de un parámetro $k$, *discutir* el sistema consiste en determinar para qué valores de $k$ es compatible determinado, compatible indeterminado o incompatible. Para un sistema cuadrado se procede del modo siguiente.

- Se calcula $\det A$ en función de $k$ y se hallan los valores que lo anulan.
- Para los valores de $k$ con $\det A \neq 0$, el sistema es compatible determinado y la solución se halla mediante la regla de Cramer.
- Para cada valor con $\det A = 0$, se sustituye $k$ por ese valor en el sistema y se comparan $\operatorname{rk} A$ y $\operatorname{rk}(A \mid b)$ mediante el teorema de Rouché-Frobenius.

Si el sistema no es cuadrado, se estudian directamente los rangos, por ejemplo, mediante los menores y el teorema de los menores orlados o mediante la reducción a la forma escalonada.
:::

:::esempio{titolo="Sistema de dos incógnitas con un parámetro"}
Estudiemos el sistema
$$
\begin{cases}
x + k y = 2 \\[4pt]
k x + 4 y = 4
\end{cases}
$$
El determinante es $\begin{vmatrix} 1 & k \\ k & 4 \end{vmatrix} = 4 - k^{2}$, que se anula para $k = 2$ y para $k = -2$.

- Para $k \neq \pm 2$, el sistema es compatible determinado. Tras simplificar el factor común en los cocientes, la regla de Cramer da $x = \dfrac{8 - 4k}{4 - k^{2}} = \dfrac{4}{k + 2}$ y $y = \dfrac{4 - 2k}{4 - k^{2}} = \dfrac{2}{k + 2}$. El factor simplificado es $2 - k \neq 0$.
- Para $k = 2$, la segunda ecuación, $2x + 4y = 4$, es el doble de la primera, por lo que $\operatorname{rk} A = \operatorname{rk}(A \mid b) = 1$ y el sistema es compatible indeterminado, con $\infty^{1}$ soluciones $(2 - 2t,\ t)$.
- Para $k = -2$, las ecuaciones son $x - 2y = 2$ y $-2x + 4y = 4$. La segunda equivale a $x - 2y = -2$. El menor $\begin{vmatrix} 1 & 2 \\ -2 & 4 \end{vmatrix} = 8$ de la matriz ampliada es no nulo, por lo que $\operatorname{rk}(A \mid b) = 2 > 1 = \operatorname{rk} A$ y el sistema es incompatible. Las dos ecuaciones representan las rectas paralelas y distintas $x - 2y = 2$ y $x - 2y = -2$.
:::

## Aplicaciones económicas

:::definizione{#equilibrio-due-beni titolo="Equilibrio de mercado con dos bienes"}
Cuando dos bienes están relacionados, la demanda de cada uno depende también del precio del otro. Con funciones de demanda y oferta lineales en los precios $p_1$ y $p_2$, el **equilibrio** es el par de precios para el que, en ambos mercados, la cantidad demandada es igual a la cantidad ofrecida. Se tiene
$$
\begin{cases}
q_{d1}(p_1, p_2) = q_{s1}(p_1, p_2) \\[4pt]
q_{d2}(p_1, p_2) = q_{s2}(p_1, p_2)
\end{cases}
$$
y las dos condiciones forman un sistema lineal de dos ecuaciones con incógnitas $p_1$ y $p_2$. Un coeficiente positivo de $p_2$ en la demanda del primer bien indica que los dos bienes son sustitutivos.
:::

:::esempio{titolo="Dos bienes sustitutivos"}
Las demandas y las ofertas de dos bienes son
$$
q_{d1} = 25 - 2p_1 + p_2, \quad q_{s1} = 2 + 2p_1, \qquad q_{d2} = 12 + p_1 - 2p_2, \quad q_{s2} = 4 + p_2 .
$$
Al igualar la demanda y la oferta en cada mercado, se obtiene el sistema
$$
\begin{cases}
4p_1 - p_2 = 23 \\[4pt]
-p_1 + 3p_2 = 8
\end{cases}
$$
con determinante $12 - 1 = 11 \neq 0$. La regla de Cramer da
$$
p_1 = \frac{23 \cdot 3 - (-1) \cdot 8}{11} = \frac{77}{11} = 7,
\qquad
p_2 = \frac{4 \cdot 8 - (-1) \cdot 23}{11} = \frac{55}{11} = 5 .
$$
Las cantidades de equilibrio son $q_1 = 2 + 14 = 16$ y $q_2 = 4 + 5 = 9$. Como comprobación, $25 - 14 + 5 = 16$ y $12 + 7 - 10 = 9$.

::grafico{f="4*x-23;(x+8)/3" punti="7,5,pieno" etichette="8.7,8.4,mercado 1;1,4.4,mercado 2" xmin=0 xmax=12 ymin=0 ymax=12 nomi="p₁,p₂" titolo="Los pares de precios que equilibran el primer mercado ($4p_1 - p_2 = 23$) y el segundo ($-p_1 + 3p_2 = 8$) se sitúan en dos rectas que se cortan en el punto de equilibrio $(7, 5)$"}

:::

:::definizione{#modello-di-leontief titolo="Modelo input-output de Leontief"}
Una economía se divide en $n$ sectores y cada sector utiliza como insumo una parte de la producción de los demás. El **coeficiente técnico** $a_{ij} \geq 0$ es la cantidad de producto del sector $i$ que se necesita para producir una unidad del sector $j$. Los coeficientes forman la **matriz tecnológica** $A$. Si $x$ es el vector de producción y $d$ el de **demanda final**, la producción del sector $i$ debe cubrir tanto los consumos intermedios $a_{i1} x_1 + \dots + a_{in} x_n$ como la demanda final $d_i$, por lo que
$$
x = A x + d
\iff
(I_n - A)\, x = d .
$$
Si $I_n - A$ es invertible, la producción que satisface la demanda final es
$$
x = (I_n - A)^{-1} d .
$$
Si la suma de los elementos de cada columna de $A$ es menor que $1$, se demuestra que $(I_n - A)^{-1}$ existe y que todos sus elementos son no negativos, por lo que a una demanda final no negativa le corresponden niveles de producción no negativos.
:::

:::esempio{titolo="Economía con dos sectores"}
La matriz tecnológica y la demanda final son
$$
A = \begin{pmatrix} 0{,}2 & 0{,}3 \\ 0{,}4 & 0{,}1 \end{pmatrix},
\qquad
d = \begin{pmatrix} 12 \\ 24 \end{pmatrix} .
$$
Las sumas de los elementos de las columnas de $A$ son $0{,}6$ y $0{,}4$, ambas menores que $1$. Se tiene
$$
I_2 - A = \begin{pmatrix} 0{,}8 & -0{,}3 \\ -0{,}4 & 0{,}9 \end{pmatrix},
\qquad
\det(I_2 - A) = 0{,}72 - 0{,}12 = 0{,}6 ,
$$
y, por la fórmula de la inversa de orden $2$, se obtiene
$$
x = \frac{1}{0{,}6} \begin{pmatrix} 0{,}9 & 0{,}3 \\ 0{,}4 & 0{,}8 \end{pmatrix} \begin{pmatrix} 12 \\ 24 \end{pmatrix}
= \frac{1}{0{,}6} \begin{pmatrix} 18 \\ 24 \end{pmatrix}
= \begin{pmatrix} 30 \\ 40 \end{pmatrix} .
$$
El primer sector debe producir $30$ unidades, de las que $0{,}2 \cdot 30 + 0{,}3 \cdot 40 = 18$ se destinan al consumo intermedio y $12$ a la demanda final.

::grafico{f="(0.8*x-12)/0.3;(24+0.4*x)/0.9" punti="30,40,pieno" etichette="44,60,sector 1;3,40,sector 2" xmin=0 xmax=72 ymin=0 ymax=72 nomi="x₁,x₂" titolo="Las ecuaciones $0{,}8\,x_1 - 0{,}3\,x_2 = 12$ y $-0{,}4\,x_1 + 0{,}9\,x_2 = 24$ representan dos rectas que se cortan en el primer cuadrante, en el punto $(30, 40)$"}

:::
