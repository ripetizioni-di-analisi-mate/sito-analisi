---
titolo: "Matrices y operaciones con matrices"
sommario: "Las matrices y sus tipos, la suma, el producto de filas por columnas, la traspuesta y las potencias, la matriz inversa, la reducción por filas a la forma escalonada y el cálculo de la inversa por el método de Gauss-Jordan."
---

## Matrices y notación

:::definizione{#matrice titolo="Matriz"}
Sean $m, n$ enteros positivos. Una **matriz** $m \times n$ de coeficientes reales es una tabla de $mn$ números reales dispuestos en $m$ filas y $n$ columnas.
$$
A =
\begin{pmatrix}
a_{11} & a_{12} & \cdots & a_{1n} \\
a_{21} & a_{22} & \cdots & a_{2n} \\
\vdots & \vdots & \ddots & \vdots \\
a_{m1} & a_{m2} & \cdots & a_{mn}
\end{pmatrix} .
$$
El número $a_{ij}$ es el **elemento que ocupa la posición** $(i, j)$. El primer índice indica la fila y el segundo, la columna. Se escribe de forma abreviada $A = (a_{ij})$ y el conjunto de las matrices $m \times n$ se denota por $M_{m,n}(\mathbb{R})$. Dos matrices son iguales si tienen las mismas dimensiones y coinciden los elementos que ocupan la misma posición. Por tanto, una igualdad entre matrices $m \times n$ equivale a $mn$ igualdades entre números. Las matrices reúnen en un solo objeto los coeficientes de un sistema lineal, de una aplicación lineal o de una forma cuadrática. Las operaciones con matrices permiten expresar las operaciones con estos objetos.
:::

:::esempio
La matriz
$$
A =
\begin{pmatrix}
1 & 2 & 0 \\
-1 & 3 & 4
\end{pmatrix}
\in M_{2,3}(\mathbb{R})
$$
tiene dos filas y tres columnas. El elemento que ocupa la posición $(2, 3)$ es $a_{23} = 4$, mientras que $a_{12} = 2$ y $a_{21} = -1$. La segunda fila es la matriz $1 \times 3$ dada por $(-1 \ \ 3 \ \ 4)$.
:::

:::definizione{#matrice-quadrata titolo="Matrices cuadradas, vectores fila y vectores columna"}
- Una matriz con $m = n$ se llama **cuadrada** de orden $n$. El conjunto de las matrices cuadradas de orden $n$ se denota por $M_n(\mathbb{R})$.
- En una matriz cuadrada, los elementos $a_{11}, a_{22}, \dots, a_{nn}$ forman la **diagonal principal**. Su suma es la **traza**, $\operatorname{tr} A = a_{11} + a_{22} + \dots + a_{nn}$.
- Una matriz $1 \times n$ es un vector fila y una matriz $m \times 1$ es un vector columna. En el cálculo matricial, los vectores de $\mathbb{R}^n$ se escriben en columna.
- Todos los elementos de la matriz nula $O$ son iguales a $0$.

En $A = \begin{pmatrix} 2 & 5 \\ -1 & 3 \end{pmatrix}$, la diagonal principal está formada por $2$ y $3$, por lo que $\operatorname{tr} A = 5$.
:::

## Matrices cuadradas especiales

:::definizione{#matrici-diagonali-e-triangolari titolo="Matrices diagonales, matrices triangulares y matriz identidad"}
Sea $A = (a_{ij}) \in M_n(\mathbb{R})$.

- $A$ es **triangular superior** si $a_{ij} = 0$ para $i > j$, es decir, si los elementos situados por debajo de la diagonal principal son nulos.
- $A$ es triangular inferior si $a_{ij} = 0$ para $i < j$, es decir, si los elementos situados por encima de la diagonal principal son nulos.
- $A$ es **diagonal** si $a_{ij} = 0$ para $i \neq j$. Se escribe $A = \operatorname{diag}(a_{11}, \dots, a_{nn})$.
- La **matriz identidad** $I_n$ es la matriz diagonal cuyos elementos diagonales son todos iguales a $1$.

Una matriz diagonal es a la vez triangular superior e inferior. El producto de dos matrices triangulares superiores del mismo orden es triangular superior. Lo mismo ocurre con las matrices diagonales. Con estos tipos de matrices se simplifican los cálculos. La reducción a la forma escalonada da lugar a matrices triangulares superiores y las potencias de una matriz diagonal se calculan elemento a elemento.
:::

:::esempio
$$
T =
\begin{pmatrix}
1 & 4 & -2 \\
0 & 3 & 5 \\
0 & 0 & 2
\end{pmatrix},
\qquad
D =
\begin{pmatrix}
2 & 0 & 0 \\
0 & -1 & 0 \\
0 & 0 & 0
\end{pmatrix},
\qquad
I_3 =
\begin{pmatrix}
1 & 0 & 0 \\
0 & 1 & 0 \\
0 & 0 & 1
\end{pmatrix} .
$$
$T$ es triangular superior y $D = \operatorname{diag}(2, -1, 0)$ es diagonal. Se admite que un elemento diagonal sea nulo, ya que la definición *solo* impone condiciones a los elementos situados fuera de la diagonal.
:::

:::definizione{#matrice-simmetrica titolo="Matrices simétricas y antisimétricas"}
Una matriz $A = (a_{ij}) \in M_n(\mathbb{R})$ se llama

- **simétrica** si $a_{ij} = a_{ji}$ para todo $i, j$,
- **antisimétrica** si $a_{ij} = -a_{ji}$ para todo $i, j$.

En una matriz simétrica, los elementos situados en posiciones simétricas respecto de la diagonal principal son iguales. En una matriz antisimétrica, al tomar $i = j$ se obtiene $a_{ii} = -a_{ii}$, de modo que los elementos diagonales son nulos. Las matrices simétricas describen las formas cuadráticas y las cónicas. El teorema espectral garantiza que siempre son diagonalizables. Estas cuestiones se estudian en los temas sobre el producto escalar y las cónicas.
:::

:::esempio
$$
S =
\begin{pmatrix}
1 & 2 & -3 \\
2 & 0 & 4 \\
-3 & 4 & 5
\end{pmatrix},
\qquad
K =
\begin{pmatrix}
0 & 1 & -2 \\
-1 & 0 & 3 \\
2 & -3 & 0
\end{pmatrix} .
$$
$S$ es simétrica, ya que $s_{12} = s_{21} = 2$, $s_{13} = s_{31} = -3$ y $s_{23} = s_{32} = 4$. $K$ es antisimétrica porque los elementos de la diagonal son nulos y los que ocupan posiciones simétricas son opuestos.
:::

## Suma y producto por un escalar

:::definizione{#somma-e-prodotto-per-scalare titolo="Suma y producto por un escalar"}
Sean $A = (a_{ij})$ y $B = (b_{ij})$ matrices de $M_{m,n}(\mathbb{R})$ y sea $k \in \mathbb{R}$. La **suma** y el **producto por un escalar** se realizan elemento a elemento.
$$
A + B = (a_{ij} + b_{ij}),
\qquad
kA = (k\, a_{ij}) .
$$
La suma *solo* está definida para matrices de las mismas dimensiones. Se definen $-A = (-1)A$ y $A - B = A + (-B)$. Una expresión como $2A - 3B$ se llama **combinación lineal** de $A$ y $B$.
:::

:::esempio
Con
$$
A =
\begin{pmatrix}
1 & -2 \\
0 & 3
\end{pmatrix},
\qquad
B =
\begin{pmatrix}
4 & 1 \\
2 & -1
\end{pmatrix}
$$
se obtiene
$$
A + B =
\begin{pmatrix}
5 & -1 \\
2 & 2
\end{pmatrix},
\qquad
2A - B =
\begin{pmatrix}
2 - 4 & -4 - 1 \\
0 - 2 & 6 + 1
\end{pmatrix}
=
\begin{pmatrix}
-2 & -5 \\
-2 & 7
\end{pmatrix} .
$$
:::

:::teorema{#proprieta-operazioni-lineari titolo="Propiedades de la suma y del producto por un escalar"}
Cualesquiera que sean $A, B, C \in M_{m,n}(\mathbb{R})$ y $h, k \in \mathbb{R}$, se cumplen las siguientes propiedades.

- $(A + B) + C = A + (B + C)$ y $A + B = B + A$,
- $A + O = A$ y $A + (-A) = O$,
- $k(A + B) = kA + kB$ y $(h + k)A = hA + kA$,
- $h(kA) = (hk)A$ y $1A = A$.

Al escribir cada propiedad elemento a elemento, se obtiene la propiedad correspondiente de los números reales, de la que se deduce. Estas reglas permiten resolver ecuaciones como $2X + A = B$ siguiendo los mismos pasos que en las ecuaciones numéricas, con lo que se obtiene $X = \dfrac{1}{2}(B - A)$. También indican que $M_{m,n}(\mathbb{R})$ es un espacio vectorial de dimensión $mn$, como se explica en el tema sobre espacios vectoriales.
:::

## Producto de filas por columnas

:::definizione{#prodotto-righe-per-colonne titolo="Producto de filas por columnas"}
Sean $A = (a_{ij}) \in M_{m,n}(\mathbb{R})$ y $B = (b_{jk}) \in M_{n,p}(\mathbb{R})$, de modo que el número de columnas de $A$ sea igual al número de filas de $B$. El **producto de filas por columnas** $AB$ es la matriz de $M_{m,p}(\mathbb{R})$ cuyo elemento en la posición $(i, k)$ viene dado por
$$
(AB)_{ik} = \sum_{j=1}^{n} a_{ij}\, b_{jk} = a_{i1} b_{1k} + a_{i2} b_{2k} + \dots + a_{in} b_{nk} .
$$
Así, el elemento $(i, k)$ del producto se obtiene multiplicando la fila $i$ de $A$ por la columna $k$ de $B$. Para ello, se multiplican los elementos correspondientes y se suman los resultados. Las dimensiones siguen el esquema $(m \times n) \cdot (n \times p) = m \times p$. Si las dimensiones interiores son distintas, el producto *no* está definido.
:::

:::esempio{titolo="Producto de una matriz 2 × 3 por una matriz 3 × 2"}
$$
A =
\begin{pmatrix}
1 & 2 & 0 \\
-1 & 3 & 1
\end{pmatrix},
\qquad
B =
\begin{pmatrix}
2 & 1 \\
0 & -1 \\
3 & 4
\end{pmatrix} .
$$
Como $A$ tiene tres columnas y $B$ tiene tres filas, el producto $AB$ está definido y es de tamaño $2 \times 2$.
$$
AB =
\begin{pmatrix}
1 \cdot 2 + 2 \cdot 0 + 0 \cdot 3 & 1 \cdot 1 + 2 \cdot (-1) + 0 \cdot 4 \\
-1 \cdot 2 + 3 \cdot 0 + 1 \cdot 3 & -1 \cdot 1 + 3 \cdot (-1) + 1 \cdot 4
\end{pmatrix}
=
\begin{pmatrix}
2 & -1 \\
1 & 0
\end{pmatrix} .
$$
También está definido $BA$, ya que $B$ tiene dos columnas y $A$ tiene dos filas, pero es una matriz $3 \times 3$. Por tanto, $AB$ y $BA$ son distintas.
:::

:::osservazione{#prodotto-per-colonne titolo="El producto columna a columna y los sistemas lineales"}
La columna $k$ de $AB$ es el producto de $A$ por la columna $k$ de $B$. El producto de $A \in M_{m,n}(\mathbb{R})$ por un vector columna $x \in \mathbb{R}^n$ es la **combinación lineal de las columnas** $A^1, \dots, A^n$ de $A$ cuyos coeficientes son las componentes de $x$.
$$
Ax = x_1 A^1 + x_2 A^2 + \dots + x_n A^n .
$$
Esta interpretación explica la definición del producto. Un sistema lineal de $m$ ecuaciones con $n$ incógnitas se puede escribir como una única ecuación matricial $Ax = b$, donde $A$ es la matriz de coeficientes y $b$ es la columna de términos independientes. El sistema
$$
\begin{cases}
2x_1 - x_2 = 3 \\[4pt]
x_1 + 4x_2 = 6
\end{cases}
$$
equivale a $\begin{pmatrix} 2 & -1 \\ 1 & 4 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \begin{pmatrix} 3 \\ 6 \end{pmatrix}$ y plantea con qué coeficientes se deben combinar las columnas $(2, 1)$ y $(-1, 4)$ para obtener $(3, 6)$. La solución es $x = (2, 1)$, como muestra la figura. Los sistemas escritos de esta forma se estudian en el tema sobre sistemas lineales y rango.

::grafico{vettori="0,0,2,1,A¹;0,0,-1,4,A²;0,0,3,6,b" segmenti="2,1,4,2;4,2,3,6" punti="4,2,vuoto" etichette="4.15,1.55,2A¹" xmin=-2 xmax=5.5 ymin=-0.8 ymax=6.8 uguale=1 titolo="El vector $b = (3, 6)$ es la combinación $2A^1 + A^2$ de las columnas $A^1 = (2, 1)$ y $A^2 = (-1, 4)$, por lo que $x = (2, 1)$ es solución de $Ax = b$"}

:::

::::teorema{#proprieta-del-prodotto titolo="Propiedades del producto de filas por columnas"}
Sean $A, B, C$ matrices y sea $k \in \mathbb{R}$. Supongamos que las dimensiones permiten efectuar las operaciones indicadas. Entonces se cumplen las siguientes propiedades.

- $(AB)C = A(BC)$ (propiedad asociativa),
- $A(B + C) = AB + AC$ y $(A + B)C = AC + BC$ (propiedades distributivas),
- $(kA)B = k(AB) = A(kB)$;
- $I_m A = A = A I_n$ para toda matriz $A \in M_{m,n}(\mathbb{R})$.

La propiedad asociativa permite escribir $ABC$ sin ambigüedad y definir las potencias. La identidad desempeña el papel del número $1$. En las propiedades distributivas importa el lado por el que se multiplica. En $A(B + C)$, la matriz $A$ queda a la izquierda en ambos términos.

:::dimostrazione
Sean $A \in M_{m,n}(\mathbb{R})$, $B \in M_{n,p}(\mathbb{R})$, $C \in M_{p,q}(\mathbb{R})$. Por la definición del producto, el elemento de la posición $(i, l)$ de $(AB)C$ es
$$
\big( (AB)C \big)_{il}
= \sum_{k=1}^{p} (AB)_{ik}\, c_{kl}
= \sum_{k=1}^{p} \sum_{j=1}^{n} a_{ij}\, b_{jk}\, c_{kl} .
$$
El elemento de la posición $(i, l)$ de $A(BC)$ es
$$
\big( A(BC) \big)_{il}
= \sum_{j=1}^{n} a_{ij}\, (BC)_{jl}
= \sum_{j=1}^{n} \sum_{k=1}^{p} a_{ij}\, b_{jk}\, c_{kl} .
$$
Las dos sumas dobles tienen los mismos sumandos en distinto orden, por lo que coinciden. Como las dos matrices tienen además las mismas dimensiones $m \times q$, son iguales. Las demás propiedades se comprueban del mismo modo. Para la primera propiedad distributiva se tiene $\sum_j a_{ij}(b_{jk} + c_{jk}) = \sum_j a_{ij} b_{jk} + \sum_j a_{ij} c_{jk}$. Para la identidad, basta observar que en la suma $\sum_j a_{ij}\, (I_n)_{jk}$ el único sumando que puede ser distinto de cero es el que corresponde a $j = k$ y vale $a_{ik}$.
:::
::::

## Falta de conmutatividad y divisores de cero

:::attenzione
El producto de matrices **no es conmutativo**. Incluso cuando $A$ y $B$ son cuadradas del mismo orden y, por tanto, $AB$ y $BA$ están definidos y tienen las mismas dimensiones, en general se cumple $AB \neq BA$.
$$
A =
\begin{pmatrix}
1 & 1 \\
0 & 1
\end{pmatrix},
\quad
B =
\begin{pmatrix}
1 & 0 \\
1 & 1
\end{pmatrix},
\qquad
AB =
\begin{pmatrix}
2 & 1 \\
1 & 1
\end{pmatrix},
\quad
BA =
\begin{pmatrix}
1 & 1 \\
1 & 2
\end{pmatrix} .
$$
:::

:::definizione{#matrici-che-commutano titolo="Matrices que conmutan"}
Dos matrices $A, B \in M_n(\mathbb{R})$ **conmutan** si $AB = BA$. Toda matriz conmuta con $I_n$, con la matriz nula y con sus propias potencias. Dos matrices diagonales del mismo orden siempre conmutan, ya que su producto es la matriz diagonal cuyos elementos diagonales son los productos de los elementos diagonales correspondientes. Para hallar *todas* las matrices que conmutan con una matriz dada $A$, se escribe $X$ con elementos desconocidos y se resuelve el sistema lineal que se obtiene de la igualdad $AX = XA$.
:::

:::osservazione{#prodotti-notevoli titolo="Productos notables de matrices"}
Por la propiedad distributiva, para cualesquiera $A, B \in M_n(\mathbb{R})$ se tiene
$$
(A + B)^2 = (A + B)(A + B) = A^2 + AB + BA + B^2 .
$$
La fórmula $(A + B)^2 = A^2 + 2AB + B^2$ se cumple si y solo si $AB + BA = 2AB$, es decir, *si y solo si* $A$ y $B$ conmutan. Análogamente, $(A + B)(A - B) = A^2 - AB + BA - B^2$, que coincide con $A^2 - B^2$ si y solo si $AB = BA$. Cuando $AB = BA$ también se cumple la **fórmula del binomio** $(A + B)^k = \sum_{j=0}^{k} \binom{k}{j} A^{k-j} B^j$, con la misma demostración por inducción que en el caso numérico.
:::

:::definizione{#divisori-dello-zero titolo="Divisores de cero"}
Una matriz $A \neq O$ se llama **divisor de cero** si existe una matriz $B \neq O$ tal que $AB = O$ o $BA = O$. En los números reales, un producto solo es nulo cuando alguno de sus factores es nulo. Para las matrices, esta propiedad del producto nulo *no* se cumple.
$$
\begin{pmatrix}
1 & 1 \\
1 & 1
\end{pmatrix}
\begin{pmatrix}
1 & -1 \\
-1 & 1
\end{pmatrix}
=
\begin{pmatrix}
0 & 0 \\
0 & 0
\end{pmatrix},
\qquad
\begin{pmatrix}
0 & 1 \\
0 & 0
\end{pmatrix}^2
=
\begin{pmatrix}
0 & 0 \\
0 & 0
\end{pmatrix} .
$$
En el primer producto, el factor de la izquierda transforma todo vector $(t, -t)$ en el vector nulo. Las columnas del factor de la derecha son de este tipo, como muestra la figura.

::grafico{f="-x;x" vettori="0,0,1,-1,c₁;0,0,-1,1,c₂" etichette="1.25,-1.75,y = −x;1.3,1.75,y = x" xmin=-2.2 xmax=2.2 ymin=-2.2 ymax=2.2 uguale=1 titolo="Las columnas $c_1 = (1, -1)$ y $c_2 = (-1, 1)$ del factor de la derecha pertenecen a la recta $y = -x$, que el factor de la izquierda transforma en el vector nulo. La imagen de cualquier vector por el factor de la izquierda pertenece a la recta $y = x$ (discontinua)"}

:::

:::attenzione
De $AB = AC$ con $A \neq O$ *no* se deduce $B = C$. Con
$$
A =
\begin{pmatrix}
1 & 1 \\
1 & 1
\end{pmatrix},
\qquad
C =
\begin{pmatrix}
2 & 1 \\
-1 & 0
\end{pmatrix}
$$
se tiene $AC = A = A I_2$ y, sin embargo, $C \neq I_2$. La cancelación es válida cuando $A$ es invertible. Al multiplicar ambos miembros por la izquierda por $A^{-1}$, se obtiene $B = C$.
:::

## Matriz traspuesta

:::definizione{#trasposta titolo="Matriz traspuesta"}
Sea $A = (a_{ij}) \in M_{m,n}(\mathbb{R})$. La **traspuesta** de $A$ es la matriz $A^T \in M_{n,m}(\mathbb{R})$ cuyo elemento en la posición $(i, j)$ es igual a $a_{ji}$, es decir, la matriz cuyas columnas son las filas de $A$. Una matriz cuadrada es simétrica si y solo si $A^T = A$ y es antisimétrica si y solo si $A^T = -A$. La traspuesta permite escribir el producto escalar en forma matricial, $u \cdot v = u^T v$ para $u, v \in \mathbb{R}^n$ escritos en columna, y pasar de las filas a las columnas de una matriz.
:::

:::esempio
$$
A =
\begin{pmatrix}
1 & 2 & 0 \\
-1 & 3 & 1
\end{pmatrix},
\qquad
A^T =
\begin{pmatrix}
1 & -1 \\
2 & 3 \\
0 & 1
\end{pmatrix},
\qquad
A A^T =
\begin{pmatrix}
5 & 5 \\
5 & 11
\end{pmatrix} .
$$
El producto $A A^T$ es una matriz cuadrada y simétrica, de acuerdo con las propiedades de la traspuesta.
:::

::::teorema{#proprieta-della-trasposta titolo="Propiedades de la traspuesta"}
Sean $A, B$ matrices y sea $k \in \mathbb{R}$. Supongamos que las dimensiones permiten efectuar las operaciones indicadas. Entonces se cumplen las siguientes propiedades.

- $(A^T)^T = A$;
- $(A + B)^T = A^T + B^T$ y $(kA)^T = k A^T$,
- $(AB)^T = B^T A^T$.

Al trasponer un producto, **se invierte el orden de los factores**. De ello se deduce que, para toda $A \in M_{m,n}(\mathbb{R})$, las matrices $A A^T$ y $A^T A$ son simétricas, ya que $(A A^T)^T = (A^T)^T A^T = A A^T$. Análogamente, para toda $A \in M_n(\mathbb{R})$, la matriz $A + A^T$ es simétrica y $A - A^T$ es antisimétrica.

:::dimostrazione
Las primeras propiedades se deducen de la definición, ya que al trasponer dos veces cada elemento vuelve a su posición y la trasposición de una suma o de un múltiplo se efectúa elemento a elemento. Para la última propiedad, sean $A \in M_{m,n}(\mathbb{R})$ y $B \in M_{n,p}(\mathbb{R})$. Las matrices $(AB)^T$ y $B^T A^T$ son ambas de tamaño $p \times m$. El elemento de la posición $(k, i)$ de $(AB)^T$ es el elemento de la posición $(i, k)$ de $AB$.
$$
\big( (AB)^T \big)_{ki} = (AB)_{ik} = \sum_{j=1}^{n} a_{ij}\, b_{jk} .
$$
Como $(B^T)_{kj} = b_{jk}$ y $(A^T)_{ji} = a_{ij}$, el elemento de la posición $(k, i)$ de $B^T A^T$ es
$$
\big( B^T A^T \big)_{ki} = \sum_{j=1}^{n} (B^T)_{kj}\, (A^T)_{ji} = \sum_{j=1}^{n} b_{jk}\, a_{ij} .
$$
Las dos sumas coinciden por la conmutatividad del producto de números reales, por lo que $(AB)^T = B^T A^T$.
:::
::::

:::attenzione
La fórmula $(AB)^T = A^T B^T$ es incorrecta. Con $A = \begin{pmatrix} 1 & 2 \\ 0 & -1 \end{pmatrix}$ y $B = \begin{pmatrix} 3 & 0 \\ 1 & 2 \end{pmatrix}$ resulta
$$
(AB)^T = B^T A^T =
\begin{pmatrix}
5 & -1 \\
4 & -2
\end{pmatrix},
\qquad
A^T B^T =
\begin{pmatrix}
3 & 1 \\
6 & 0
\end{pmatrix} .
$$
:::

## Potencias de una matriz

:::definizione{#potenze-di-una-matrice titolo="Potencias de una matriz cuadrada"}
Sea $A \in M_n(\mathbb{R})$. Se define $A^0 = I_n$ y, para todo entero $k \geq 1$, $A^k = A^{k-1} A$. Es decir, $A^k$ es el producto de $k$ factores iguales a $A$. Las **potencias** *solo* están definidas para matrices cuadradas, ya que el producto $AA$ exige que el número de columnas de $A$ sea igual al número de filas. Por la propiedad asociativa se cumplen $A^h A^k = A^{h+k}$ y $(A^h)^k = A^{hk}$. La regla $(AB)^k = A^k B^k$ se cumple cuando $A$ y $B$ conmutan.
:::

:::teorema{#potenze-di-matrici-diagonali titolo="Potencias de matrices diagonales y triangulares"}
Sea $D = \operatorname{diag}(d_1, \dots, d_n)$. Entonces, para todo entero $k \geq 0$ se tiene
$$
D^k = \operatorname{diag}(d_1^{\,k}, \dots, d_n^{\,k}) .
$$
El enunciado se demuestra por **inducción** sobre $k$. El producto de dos matrices diagonales es la matriz diagonal de los productos de los elementos correspondientes, por lo que de $D^{k-1} = \operatorname{diag}(d_1^{\,k-1}, \dots, d_n^{\,k-1})$ se deduce $D^k = D^{k-1} D = \operatorname{diag}(d_1^{\,k}, \dots, d_n^{\,k})$. Por ejemplo, $\operatorname{diag}(2, -1)^5 = \operatorname{diag}(32, -1)$. Las potencias de una matriz triangular superior siguen siendo triangulares superiores y tienen en la diagonal las potencias de los elementos diagonales. Los elementos situados por encima de la diagonal hay que calcularlos. Este teorema es la base del cálculo de potencias mediante la diagonalización, $A^k = P D^k P^{-1}$, que se estudia en el tema sobre valores propios.
:::

:::osservazione{#potenze-per-induzione titolo="Potencias mediante una fórmula conjeturada y su demostración por inducción"}
Si la matriz no es diagonal, se calculan las primeras potencias, se conjetura la expresión general de $A^k$ y se demuestra **por inducción**. Para $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ se obtienen $A^2 = \begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}$ y $A^3 = \begin{pmatrix} 1 & 6 \\ 0 & 1 \end{pmatrix}$, lo que lleva a la conjetura $A^k = \begin{pmatrix} 1 & 2k \\ 0 & 1 \end{pmatrix}$. Se cumple para $k = 1$. Si se cumple para $k$, entonces
$$
A^{k+1} = A^k A =
\begin{pmatrix}
1 & 2k \\
0 & 1
\end{pmatrix}
\begin{pmatrix}
1 & 2 \\
0 & 1
\end{pmatrix}
=
\begin{pmatrix}
1 & 2k + 2 \\
0 & 1
\end{pmatrix},
$$
por lo que también se cumple para $k + 1$. La segunda columna de $A^k$ es el resultado de aplicar $A^k$ al vector $(0, 1)$. La figura muestra cómo cada multiplicación por $A$ desplaza esa columna una distancia $2$ en horizontal.

::grafico{vettori="0,0,0,1;0,0,2,1;0,0,4,1;0,0,6,1" segmenti="-0.5,1,7,1" etichette="0.12,1.35,k = 0;1.8,1.35,k = 1;3.8,1.35,k = 2;5.8,1.35,k = 3" xmin=-1 xmax=7.5 ymin=-0.8 ymax=2 uguale=1 titolo="Las segundas columnas $(2k, 1)$ de $A^k$ para $k = 0, 1, 2, 3$ se encuentran sobre la recta $y = 1$, a una distancia $2$ una de otra"}

:::

:::definizione{#matrice-nilpotente titolo="Matriz nilpotente"}
Una matriz $N \in M_n(\mathbb{R})$ se llama **nilpotente** si existe un entero $k \geq 1$ tal que $N^k = O$. Por tanto, toda matriz nilpotente no nula es un divisor de cero. Las matrices triangulares superiores con diagonal nula son nilpotentes.
$$
N =
\begin{pmatrix}
0 & 1 & 0 \\
0 & 0 & 1 \\
0 & 0 & 0
\end{pmatrix},
\qquad
N^2 =
\begin{pmatrix}
0 & 0 & 1 \\
0 & 0 & 0 \\
0 & 0 & 0
\end{pmatrix},
\qquad
N^3 = O .
$$
En cada potencia, la diagonal de elementos iguales a $1$ se desplaza una posición hacia arriba y a la derecha, de modo que tras tres pasos se obtiene la matriz nula. Las matrices nilpotentes permiten calcular las potencias de matrices de la forma $\lambda I_n + N$. Como $I_n$ conmuta con $N$, se aplica la **fórmula del binomio**. La suma se interrumpe porque las potencias de $N$ son nulas a partir de cierto exponente.
:::

## Matriz inversa

:::definizione{#matrice-invertibile titolo="Matriz invertible"}
Una matriz $A \in M_n(\mathbb{R})$ se llama **invertible** si existe una matriz $B \in M_n(\mathbb{R})$ tal que
$$
AB = BA = I_n .
$$
La matriz $B$ se llama **inversa** de $A$ y se denota por $A^{-1}$. La inversa permite resolver ecuaciones matriciales de forma análoga a las numéricas. Si $A$ es invertible, la ecuación $AX = C$ tiene una única solución $X = A^{-1} C$, que se obtiene multiplicando ambos miembros por la izquierda por $A^{-1}$. En particular, el sistema lineal $Ax = b$ tiene una única solución $x = A^{-1} b$. La definición *solo* se aplica a matrices cuadradas.
:::

:::esempio
Para $A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$ y $B = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}$ se calcula
$$
AB =
\begin{pmatrix}
2 - 1 & -2 + 2 \\
1 - 1 & -1 + 2
\end{pmatrix}
= I_2,
\qquad
BA =
\begin{pmatrix}
2 - 1 & 1 - 1 \\
-2 + 2 & -1 + 2
\end{pmatrix}
= I_2,
$$
por lo que $A$ es **invertible** y $A^{-1} = B$. Al aplicarla a un vector, $A^{-1}$ deshace el efecto de $A$, como muestra la figura.

::grafico{vettori="0,0,1,1,x;0,0,3,2,Ax" xmin=-0.6 xmax=3.8 ymin=-0.6 ymax=2.8 uguale=1 titolo="$A$ transforma $x = (1, 1)$ en $Ax = (3, 2)$ y $A^{-1}$ lleva $(3, 2)$ de nuevo a $(1, 1)$, ya que $A^{-1}(Ax) = I_2\, x = x$"}

:::

::::teorema{#unicita-dell-inversa titolo="Unicidad de la inversa"}
Sea $A \in M_n(\mathbb{R})$ y sean $B, C \in M_n(\mathbb{R})$ tales que $BA = I_n$ y $AC = I_n$. Entonces $B = C$. En particular, si $A$ es invertible, su inversa es **única**, lo que justifica la notación $A^{-1}$.

:::dimostrazione
Por la propiedad asociativa del producto y las propiedades de la identidad,
$$
B = B I_n = B(AC) = (BA)C = I_n C = C .
$$
Si $B$ y $C$ son dos inversas de $A$, cumplen en particular $BA = I_n$ y $AC = I_n$, por lo que coinciden.
:::
::::

::::teorema{#proprieta-dell-inversa titolo="Propiedades de la matriz inversa"}
Sean $A, B \in M_n(\mathbb{R})$ invertibles y sea $k \in \mathbb{R}$ con $k \neq 0$. Entonces $A^{-1}$, $AB$, $A^T$ y $kA$ son invertibles y
$$
(A^{-1})^{-1} = A,
\qquad
(AB)^{-1} = B^{-1} A^{-1},
\qquad
(A^T)^{-1} = (A^{-1})^T,
\qquad
(kA)^{-1} = \frac{1}{k}\, A^{-1} .
$$
Al calcular la inversa de un producto, al igual que al calcular su traspuesta, **se invierte el orden de los factores**. Por inducción, el producto de un número cualquiera de matrices invertibles es invertible y se cumple $(A_1 A_2 \cdots A_r)^{-1} = A_r^{-1} \cdots A_2^{-1} A_1^{-1}$. Una matriz diagonal cuyos elementos diagonales son todos distintos de cero es invertible y se cumple $\operatorname{diag}(d_1, \dots, d_n)^{-1} = \operatorname{diag}\!\left( \dfrac{1}{d_1}, \dots, \dfrac{1}{d_n} \right)$.

:::dimostrazione
Por la unicidad de la inversa, en cada caso basta comprobar que al multiplicar por la matriz propuesta, tanto por la derecha como por la izquierda, se obtiene $I_n$. La igualdad $A A^{-1} = A^{-1} A = I_n$ indica que $A$ es la inversa de $A^{-1}$. Para el producto, aplicando la propiedad asociativa, se obtiene
$$
(AB)(B^{-1} A^{-1}) = A (B B^{-1}) A^{-1} = A I_n A^{-1} = A A^{-1} = I_n,
$$
y del mismo modo $(B^{-1} A^{-1})(AB) = B^{-1} (A^{-1} A) B = B^{-1} B = I_n$. Para la traspuesta, de la regla $(XY)^T = Y^T X^T$ se deduce
$$
A^T (A^{-1})^T = (A^{-1} A)^T = I_n^T = I_n,
\qquad
(A^{-1})^T A^T = (A A^{-1})^T = I_n .
$$
Por último, $(kA) \cdot \dfrac{1}{k} A^{-1} = \dfrac{k}{k}\, A A^{-1} = I_n$, y se obtiene lo mismo al intercambiar los factores.
:::
::::

:::richiamo{titolo="Unicidad de la inversa"}
Si $BA = I_n$ y $AC = I_n$, entonces $B = C$.
:::

::::teorema{#matrici-non-invertibili titolo="Condiciones suficientes para que una matriz no sea invertible"}
Sea $A \in M_n(\mathbb{R})$.

- Si $A$ tiene una fila nula o una columna nula, entonces $A$ no es invertible.
- Si existe $B \in M_n(\mathbb{R})$ con $B \neq O$ tal que $AB = O$ o $BA = O$, entonces $A$ no es invertible.

El segundo punto indica que un **divisor de cero no es invertible**. En particular, una matriz nilpotente no es invertible. Estas condiciones permiten descartar la invertibilidad sin hacer cálculos. La reducción a la forma escalonada permite decidir en todos los casos si una matriz es invertible.

:::dimostrazione
Si la fila $i$ de $A$ es nula, por la definición del producto, la fila $i$ de $AB$ es nula para toda $B$. Por tanto, $AB \neq I_n$ para toda $B$ y $A$ no tiene inversa. Si la columna $k$ de $A$ es nula, se razona del mismo modo con la columna $k$ de $BA$. Supongamos ahora que $AB = O$ con $B \neq O$ y, para llegar a una contradicción, que $A$ es invertible. Al multiplicar por la izquierda por $A^{-1}$ se obtiene
$$
B = I_n B = (A^{-1} A) B = A^{-1} (AB) = A^{-1} O = O,
$$
lo que contradice $B \neq O$. El caso $BA = O$ se trata multiplicando por la derecha por $A^{-1}$.
:::
::::

:::osservazione{#inversa-da-un-identita titolo="Cálculo de la inversa a partir de una identidad polinómica"}
Cuando una matriz satisface una identidad polinómica con término independiente no nulo, la inversa se obtiene sacando factor común $A$. Si, por ejemplo, $A^2 - 4A + 3I_n = O$, entonces $A(4I_n - A) = 3I_n$ y también $(4I_n - A)A = 3I_n$, ya que $A$ conmuta con $I_n$. Por tanto, $A$ es invertible y
$$
A^{-1} = \frac{1}{3}\,(4I_n - A) .
$$
Al sacar el mismo factor común, si $N$ es nilpotente y cumple $N^3 = O$, se obtiene $(I_n - N)(I_n + N + N^2) = I_n - N^3 = I_n$. Por tanto, $I_n - N$ es invertible y su inversa es $I_n + N + N^2$.
:::

## Reducción por filas a la forma escalonada

:::definizione{#operazioni-elementari titolo="Operaciones elementales por filas"}
Sea $A$ una matriz cuyas filas son $R_1, \dots, R_m$. Hay tres **operaciones elementales por filas**.

- Intercambiar dos filas, $R_i \leftrightarrow R_j$.
- Multiplicar una fila por un escalar no nulo, $R_i \to k R_i$ con $k \neq 0$.
- Sustituir una fila por la suma de esa fila y un múltiplo de otra, $R_i \to R_i + k R_j$ con $j \neq i$.

Cada operación elemental se deshace con otra del mismo tipo. La operación $R_i \leftrightarrow R_j$ se deshace con ella misma, $R_i \to k R_i$ con $R_i \to \dfrac{1}{k} R_i$ y $R_i \to R_i + k R_j$ con $R_i \to R_i - k R_j$. Al aplicar las operaciones elementales a la matriz ampliada de un sistema lineal, se obtiene un sistema con las **mismas soluciones**. Por eso se utilizan para resolver sistemas y calcular el rango y la inversa. En los cálculos, cada operación se escribe encima de la flecha, por ejemplo $\xrightarrow{R_2 \to R_2 - 2R_1}$.
:::

:::definizione{#matrice-a-scala titolo="Matriz escalonada y pivotes"}
Una matriz está en **forma escalonada por filas** si se cumplen las dos condiciones siguientes.

- Las filas nulas, si las hay, están al final de la matriz.
- En cada fila no nula, el primer elemento distinto de cero, llamado **pivote**, se encuentra en una columna estrictamente a la derecha del pivote de la fila anterior.

Por tanto, debajo de cada pivote solo hay ceros. Se dice que la forma escalonada de una matriz es **reducida** si, además, cada pivote es igual a $1$ y es el único elemento no nulo de su columna. Una matriz cuadrada en forma escalonada es triangular superior.
:::

:::esempio
$$
\begin{pmatrix}
2 & 1 & 0 & 3 \\
0 & 0 & -1 & 4 \\
0 & 0 & 0 & 5
\end{pmatrix},
\qquad
\begin{pmatrix}
1 & 0 & 2 \\
0 & 1 & -3 \\
0 & 0 & 0
\end{pmatrix} .
$$
La primera matriz está en forma escalonada y tiene los pivotes $2$, $-1$, $5$ en las columnas $1$, $3$, $4$. La segunda está en forma escalonada reducida, con dos pivotes y una fila nula. La matriz $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ *no* está en forma escalonada porque el pivote de la segunda fila está a la izquierda del de la primera. El intercambio $R_1 \leftrightarrow R_2$ la lleva a la forma escalonada.
:::

::::teorema{#algoritmo-di-gauss titolo="Algoritmo de Gauss"}
Toda matriz se puede llevar a la forma escalonada mediante un número finito de operaciones elementales por filas y, con algunas operaciones más, a la forma escalonada reducida. La reducción a la forma escalonada sirve para resolver sistemas lineales y calcular el rango y la inversa. El número de pivotes es independiente de las operaciones elegidas y coincide con el rango de la matriz, como se explica en el tema sobre sistemas lineales y rango.

:::dimostrazione
Se procede por inducción sobre el número $m$ de filas. Si la matriz es nula, ya está en forma escalonada. En caso contrario, sea $c$ la primera columna no nula. Mediante un intercambio, se coloca en primera posición una fila con un elemento no nulo $p$ en la columna $c$. Este elemento se convierte en el pivote. Para cada fila $R_i$ con $i \geq 2$ y elemento $a_{ic}$ en la columna $c$, la operación $R_i \to R_i - \dfrac{a_{ic}}{p} R_1$ anula dicho elemento. Tras estos pasos, las columnas situadas a la izquierda de $c$ son nulas y el único elemento no nulo de la columna $c$ es el pivote de la primera fila. Por la hipótesis de inducción, la submatriz formada por las filas a partir de la segunda se lleva a la forma escalonada mediante operaciones que no afectan a la primera fila. La matriz obtenida está en forma escalonada porque los pivotes de las filas siguientes están a la derecha de la columna $c$. Para obtener la forma reducida, se divide cada fila no nula por su pivote y, desde el último pivote hasta el primero, se anulan los elementos situados por encima de cada pivote mediante operaciones del tercer tipo.
:::
::::

:::esempio{titolo="Reducción de una matriz 3 × 4 a la forma escalonada"}
$$
\begin{pmatrix}
1 & 2 & -1 & 3 \\
2 & 4 & 1 & 0 \\
-1 & -2 & 2 & -5
\end{pmatrix}
\xrightarrow[R_3 \to R_3 + R_1]{R_2 \to R_2 - 2R_1}
\begin{pmatrix}
1 & 2 & -1 & 3 \\
0 & 0 & 3 & -6 \\
0 & 0 & 1 & -2
\end{pmatrix}
$$
$$
\xrightarrow{R_2 \leftrightarrow R_3}
\begin{pmatrix}
1 & 2 & -1 & 3 \\
0 & 0 & 1 & -2 \\
0 & 0 & 3 & -6
\end{pmatrix}
\xrightarrow{R_3 \to R_3 - 3R_2}
\begin{pmatrix}
1 & 2 & -1 & 3 \\
0 & 0 & 1 & -2 \\
0 & 0 & 0 & 0
\end{pmatrix}
$$
Tras el primer paso, la segunda columna solo tiene ceros por debajo de la primera fila, por lo que se busca el segundo pivote en la tercera columna. El intercambio de filas sitúa el pivote $1$ más arriba y evita las fracciones. La matriz final está en forma escalonada y tiene **dos pivotes**, en las columnas $1$ y $3$.
:::

::::teorema{#matrici-elementari titolo="Matrices elementales"}
Se llama **matriz elemental** de orden $m$ a la matriz $E$ que se obtiene al aplicar a $I_m$ una única operación elemental por filas. Se cumplen las siguientes propiedades.

- Para toda $A \in M_{m,n}(\mathbb{R})$, el producto $EA$ es la matriz que se obtiene al aplicar a $A$ esa misma operación.
- $E$ es invertible y $E^{-1}$ es la matriz elemental de la operación inversa.

Por tanto, reducir $A$ mediante las operaciones correspondientes a $E_1, E_2, \dots, E_r$ equivale a multiplicarla por la izquierda por el producto $E_r \cdots E_2 E_1$, que es invertible. Por ejemplo, en el caso de matrices de orden $3$, la operación $R_3 \to R_3 - 2R_1$ corresponde a
$$
E =
\begin{pmatrix}
1 & 0 & 0 \\
0 & 1 & 0 \\
-2 & 0 & 1
\end{pmatrix},
\qquad
E^{-1} =
\begin{pmatrix}
1 & 0 & 0 \\
0 & 1 & 0 \\
2 & 0 & 1
\end{pmatrix} .
$$

:::dimostrazione
La fila $i$ de $EA$ es el producto de la fila $i$ de $E$ por $A$, es decir, la combinación lineal de las filas de $A$ cuyos coeficientes son los elementos de la fila $i$ de $E$. Para la operación $R_i \to R_i + k R_j$, la fila $i$ de $E$ tiene un $1$ en la posición $i$ y un $k$ en la posición $j$. Por tanto, la fila $i$ de $EA$ es $R_i + k R_j$. Las demás filas de $E$ coinciden con las de $I_m$ y dejan inalteradas las demás filas de $A$. Los otros dos tipos de operaciones se comprueban del mismo modo. Sea ahora $E'$ la matriz elemental de la operación inversa. Por el primer punto, $E'E$ se obtiene al aplicar a $E$ la operación inversa de la que permitió obtener $E$ a partir de $I_m$, de modo que $E'E = I_m$. Por el mismo razonamiento, $EE' = I_m$ y, por tanto, $E' = E^{-1}$.
:::
::::

## Cálculo de la inversa por el método de Gauss-Jordan

::::teorema{#teorema-di-gauss-jordan titolo="Teorema de Gauss-Jordan"}
Sea $A \in M_n(\mathbb{R})$ y sea $R$ la matriz en forma escalonada reducida obtenida a partir de $A$ mediante operaciones elementales por filas. Entonces $A$ es invertible *si y solo si* $R = I_n$, es decir, si y solo si al reducir $A$ a la forma escalonada se obtienen $n$ pivotes. En ese caso, las mismas operaciones que transforman $A$ en $I_n$ transforman $I_n$ en $A^{-1}$.

El teorema proporciona a la vez un **criterio de invertibilidad** y un **método de cálculo** de la inversa. Por ejemplo, una matriz triangular superior cuyos elementos diagonales son todos distintos de cero tiene $n$ pivotes y, por tanto, es invertible.

:::dimostrazione
Sean $E_1, \dots, E_r$ las matrices elementales de las operaciones realizadas y sea $P = E_r \cdots E_1$, de modo que $R = PA$. Por el teorema sobre las matrices elementales y las propiedades de la inversa, $P$ es invertible. Si $R$ tiene $n$ pivotes, los índices de las columnas de los pivotes son $n$ números enteros estrictamente crecientes comprendidos entre $1$ y $n$. Por tanto, el pivote de la fila $i$ está en la columna $i$. Como cada pivote vale $1$ y es el único elemento no nulo de su columna, se tiene $R = I_n$. Si hay menos de $n$ pivotes, hay menos de $n$ filas no nulas y, como las filas nulas están al final, la última fila de $R$ es nula.

Si $R = I_n$, entonces $PA = I_n$. Al multiplicar por la izquierda por $P^{-1}$ se obtiene $A = P^{-1}$. Por tanto, $A$ es invertible, por ser la inversa de una matriz invertible, y $A^{-1} = (P^{-1})^{-1} = P = E_r \cdots E_1 I_n$. Así pues, la inversa se obtiene aplicando a $I_n$ las mismas operaciones en el mismo orden.

Si $R \neq I_n$, entonces la última fila de $R$ es nula y, por las condiciones suficientes de no invertibilidad, $R$ no es invertible. Si $A$ fuera invertible, también lo sería $R = PA$, por ser producto de matrices invertibles. Por tanto, $A$ no es invertible.
:::
::::

:::richiamo{titolo="Matrices elementales"}
Si $E$ es la matriz elemental de una operación por filas, entonces $EA$ es la matriz que se obtiene al aplicar a $A$ dicha operación y $E$ es invertible.
:::

:::osservazione{#metodo-di-gauss-jordan titolo="El método de Gauss-Jordan en la práctica"}
Se escribe la matriz $n \times 2n$ colocando $A$ y $I_n$ una al lado de la otra y se realizan operaciones por filas hasta que el bloque de la izquierda quede en forma escalonada reducida.
$$
\left( A \mid I_n \right) \longrightarrow \left( I_n \mid A^{-1} \right) .
$$
Las operaciones se aplican a filas completas, por lo que actúan a la vez sobre los dos bloques. Primero se hacen ceros por debajo de la diagonal. Después se hacen iguales a $1$ los pivotes. Por último, se hacen ceros por encima de la diagonal, desde la última columna hasta la primera. Si durante la reducción aparece una fila nula en el bloque de la izquierda, hay menos de $n$ pivotes y $A$ **no es invertible**. *Todas* las operaciones se realizan por filas, ya que una operación por columnas equivale a multiplicar por la derecha por una matriz elemental y el bloque de la derecha ya no daría $A^{-1}$. Al final del cálculo, basta comprobar el resultado con el producto $A A^{-1} = I_n$, por el teorema sobre la inversa por la derecha y la inversa por la izquierda.
:::

::::teorema{#inversa-unilaterale titolo="Inversa por la derecha e inversa por la izquierda"}
Sean $A, B \in M_n(\mathbb{R})$ tales que $AB = I_n$. Entonces $A$ es invertible y $B = A^{-1}$. En particular, también se cumple $BA = I_n$. Por tanto, para matrices cuadradas basta *una sola* de las dos igualdades de la definición de inversa. El criterio de invertibilidad mediante el determinante y la fórmula de la inversa mediante los cofactores se estudian en el tema sobre el determinante y la matriz inversa.

:::dimostrazione
Sea $R = PA$ la forma escalonada reducida de $A$, donde $P$ es una matriz invertible, producto de matrices elementales. Si $A$ no fuera invertible, por el teorema de Gauss-Jordan la última fila de $R$ sería nula y, en consecuencia, también sería nula la última fila de $RB$. Sin embargo, $RB = PAB = P$, que es una matriz invertible y, por las condiciones suficientes de no invertibilidad, carece de filas nulas. Por tanto, $A$ es invertible y al multiplicar $AB = I_n$ por la izquierda por $A^{-1}$ se obtiene $B = A^{-1}$.
:::
::::

:::esempio{titolo="Inversa de una matriz 3 × 3"}
Sea $A = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 1 \\ 1 & 2 & 1 \end{pmatrix}$.
$$
\left(\begin{array}{ccc|ccc}
1 & 2 & 0 & 1 & 0 & 0 \\
0 & 1 & 1 & 0 & 1 & 0 \\
1 & 2 & 1 & 0 & 0 & 1
\end{array}\right)
\xrightarrow{R_3 \to R_3 - R_1}
\left(\begin{array}{ccc|ccc}
1 & 2 & 0 & 1 & 0 & 0 \\
0 & 1 & 1 & 0 & 1 & 0 \\
0 & 0 & 1 & -1 & 0 & 1
\end{array}\right)
$$
$$
\xrightarrow{R_2 \to R_2 - R_3}
\left(\begin{array}{ccc|ccc}
1 & 2 & 0 & 1 & 0 & 0 \\
0 & 1 & 0 & 1 & 1 & -1 \\
0 & 0 & 1 & -1 & 0 & 1
\end{array}\right)
\xrightarrow{R_1 \to R_1 - 2R_2}
\left(\begin{array}{ccc|ccc}
1 & 0 & 0 & -1 & -2 & 2 \\
0 & 1 & 0 & 1 & 1 & -1 \\
0 & 0 & 1 & -1 & 0 & 1
\end{array}\right)
$$
El bloque de la izquierda se ha convertido en $I_3$, por lo que $A$ es **invertible** y
$$
A^{-1} =
\begin{pmatrix}
-1 & -2 & 2 \\
1 & 1 & -1 \\
-1 & 0 & 1
\end{pmatrix} .
$$
:::

:::esempio{titolo="Una matriz no invertible"}
Para $A = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$, al reducir $\left( A \mid I_2 \right)$ se obtiene
$$
\left(\begin{array}{cc|cc}
1 & 2 & 1 & 0 \\
2 & 4 & 0 & 1
\end{array}\right)
\xrightarrow{R_2 \to R_2 - 2R_1}
\left(\begin{array}{cc|cc}
1 & 2 & 1 & 0 \\
0 & 0 & -2 & 1
\end{array}\right) .
$$
En el bloque de la izquierda aparece una fila nula, por lo que la reducción da un único pivote y $A$ **no es invertible**. De acuerdo con las condiciones suficientes de no invertibilidad, $A$ es un divisor de cero.
$$
\begin{pmatrix}
1 & 2 \\
2 & 4
\end{pmatrix}
\begin{pmatrix}
2 & 0 \\
-1 & 0
\end{pmatrix}
=
\begin{pmatrix}
0 & 0 \\
0 & 0
\end{pmatrix} .
$$
:::

:::osservazione{#equazioni-matriciali titolo="Ecuaciones matriciales"}
Sea $A \in M_n(\mathbb{R})$ invertible. Las ecuaciones con incógnita $X$
$$
AX = B
\qquad \text{y} \qquad
XA = B
$$
tienen como únicas soluciones $X = A^{-1} B$ y $X = B A^{-1}$, respectivamente. En el primer caso se multiplica por la izquierda por $A^{-1}$ y en el segundo por la derecha. Los dos resultados son en general distintos porque el producto no es conmutativo. Para $AX = B$ se puede evitar el cálculo de $A^{-1}$ reduciendo la matriz ampliada $\left( A \mid B \right)$ hasta obtener $\left( I_n \mid X \right)$, por el mismo argumento del teorema de Gauss-Jordan. Cuando $A$ *no* es invertible, se escribe $X$ con elementos desconocidos y se resuelve el sistema lineal resultante. Puede que no haya solución o que haya infinitas soluciones.
:::
