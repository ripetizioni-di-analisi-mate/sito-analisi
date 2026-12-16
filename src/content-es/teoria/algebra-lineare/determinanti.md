---
titolo: "Determinante y matriz inversa"
sommario: "Cómo calcular el determinante de una matriz cuadrada, qué propiedades simplifican el cálculo y cómo usar el determinante para decidir si la matriz es invertible y obtener la fórmula de su inversa."
---

## Determinantes de orden 2 y 3

:::definizione{#determinante-ordine-2 titolo="Determinante de orden 2"}
Sea $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in M_2(\mathbb{R})$. El **determinante** de $A$ es el número real
$$
\det A =
\begin{vmatrix} a & b \\ c & d \end{vmatrix}
= ad - bc ,
$$
es decir, el producto de los elementos de la diagonal principal menos el producto de los elementos de la diagonal secundaria. El determinante asigna a cada matriz cuadrada un único número. Por el criterio de invertibilidad, este número determina si la matriz es invertible. Por ejemplo,
$$
\begin{vmatrix} 3 & -2 \\ 5 & 4 \end{vmatrix} = 3 \cdot 4 - (-2) \cdot 5 = 22 .
$$
:::

:::osservazione{#significato-geometrico titolo="Interpretación geométrica"}
Sean $u = (u_1, u_2)$ y $v = (v_1, v_2)$ dos vectores del plano. El **área del paralelogramo** cuyos lados consecutivos vienen dados por $u$ y $v$ es el valor absoluto del determinante de la matriz que tiene a $u$ y $v$ como filas. Se cumple
$$
\text{Área} = \left| \det \begin{pmatrix} u_1 & u_2 \\ v_1 & v_2 \end{pmatrix} \right| .
$$
El signo indica la orientación. El determinante es positivo cuando el giro más corto que orienta $u$ en el sentido de $v$ se realiza en sentido antihorario y negativo cuando se realiza en sentido horario. Para $u = (3, 1)$ y $v = (1, 2)$ se obtiene $\det = 3 \cdot 2 - 1 \cdot 1 = 5$, por lo que el área del paralelogramo es $5$. El triángulo de lados $u$ y $v$ ocupa la mitad del paralelogramo y su área es $\dfrac{5}{2}$.

::grafico{area="2*x;x/3;0;1|2+(x-1)/3;x/3;1;3|2+(x-1)/3;1+2*(x-3);3;4" vettori="0,0,3,1,u;0,0,1,2,v" segmenti="3,1,4,3;1,2,4,3" etichette="1.8,1.4,área 5" xmin=-0.5 xmax=4.6 ymin=-0.5 ymax=3.5 uguale=1 titolo="El paralelogramo de lados $u = (3, 1)$ y $v = (1, 2)$ tiene área $\left|\det \begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix}\right| = 5$"}

:::

:::attenzione
Si ambos vectores son no nulos, el determinante se anula exactamente cuando el paralelogramo degenera en un segmento, es decir, cuando $u$ y $v$ son **paralelos**. Para $u = (2, 1)$ y $v = (4, 2)$ se tiene $v = 2u$, por lo que las filas de la matriz son proporcionales y
$$
\begin{vmatrix} 2 & 1 \\ 4 & 2 \end{vmatrix} = 4 - 4 = 0 .
$$

::grafico{vettori="0,0,4,2;0,0,2,1" etichette="2.9,1.8,v = (4, 2);1.3,0.3,u = (2, 1)" xmin=-0.5 xmax=4.6 ymin=-0.5 ymax=2.6 uguale=1 titolo="Los vectores $u = (2, 1)$ y $v = (4, 2)$ están en la misma recta. El paralelogramo tiene área $0$ y el determinante es nulo"}

:::

:::definizione{#regola-di-sarrus titolo="Determinante de orden 3 y regla de Sarrus"}
Sea $A = (a_{ij}) \in M_3(\mathbb{R})$. El **determinante** de $A$ es
$$
\begin{aligned}
\det A ={}& a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32} \\[4pt]
&- a_{13}a_{22}a_{31} - a_{11}a_{23}a_{32} - a_{12}a_{21}a_{33} .
\end{aligned}
$$
La **regla de Sarrus** permite recordar los seis productos. Se copian a la derecha de la matriz las dos primeras columnas,
$$
\left(\begin{array}{ccc|cc}
a_{11} & a_{12} & a_{13} & a_{11} & a_{12} \\
a_{21} & a_{22} & a_{23} & a_{21} & a_{22} \\
a_{31} & a_{32} & a_{33} & a_{31} & a_{32}
\end{array}\right)
$$
se suman los productos de las tres diagonales que descienden hacia la derecha y se restan los productos de las tres diagonales que descienden hacia la izquierda. Por ejemplo,
$$
\begin{vmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 1 & 2 \end{vmatrix}
= (12 + 0 + 0) - (0 + 2 + 2) = 8 .
$$
:::

:::attenzione
La regla de Sarrus *solo* es válida para matrices de orden $3$. Para la matriz $J \in M_4(\mathbb{R})$ con $1$ en la diagonal secundaria y $0$ en las demás posiciones, el procedimiento análogo en el que se copian las tres primeras columnas da $-1$, mientras que el desarrollo de Laplace da $\det J = 1$. Para el orden $n \geq 4$ se utilizan el desarrollo de Laplace y las operaciones elementales.
:::

## Desarrollo de Laplace

:::definizione{#complemento-algebrico titolo="Menor complementario y cofactor"}
Sea $A = (a_{ij}) \in M_n(\mathbb{R})$ con $n \geq 2$. Para cada par de índices $(i, j)$ se denota por $A_{ij}$ la matriz de orden $n - 1$ que se obtiene al eliminar de $A$ la fila $i$ y la columna $j$. Su determinante $\det A_{ij}$ es el **menor complementario** del elemento $a_{ij}$. El **cofactor** de $a_{ij}$ es
$$
C_{ij} = (-1)^{i+j} \det A_{ij} .
$$
El signo $(-1)^{i+j}$ es $+$ cuando $i + j$ es par y $-$ cuando es impar. Los signos se alternan como en un tablero de ajedrez, con $+$ en la esquina superior izquierda, según el esquema
$$
\begin{pmatrix} + & - & + \\ - & + & - \\ + & - & + \end{pmatrix} .
$$
Para $A = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 1 & 2 \end{pmatrix}$ se tiene $C_{12} = -\begin{vmatrix} 1 & 1 \\ 0 & 2 \end{vmatrix} = -2$.
:::

:::definizione{#determinante titolo="Determinante de orden n"}
El determinante de una matriz de orden $1$ es su único elemento, es decir, $\det (a_{11}) = a_{11}$. Para $n \geq 2$ se define el **determinante** de $A \in M_n(\mathbb{R})$ mediante el siguiente desarrollo por la primera fila
$$
\det A = a_{11} C_{11} + a_{12} C_{12} + \dots + a_{1n} C_{1n} = \sum_{j=1}^{n} a_{1j} C_{1j} .
$$
La definición es recursiva. El cálculo de un determinante de orden $n$ se reduce al de $n$ determinantes de orden $n - 1$. Para $n = 2$ y $n = 3$ la fórmula da, respectivamente, $ad - bc$ y los seis productos de la regla de Sarrus.
:::

:::teorema{#teorema-di-laplace titolo="Teorema de Laplace"}
Sea $A \in M_n(\mathbb{R})$ con $n \geq 2$. Para *cada* fila $i$ y para *cada* columna $j$ se cumplen las igualdades
$$
\det A = \sum_{k=1}^{n} a_{ik} C_{ik}
\qquad \text{y} \qquad
\det A = \sum_{k=1}^{n} a_{kj} C_{kj} .
$$
Por tanto, el desarrollo del determinante por cualquier fila o columna da el mismo resultado. En la práctica se elige la fila o columna con **más ceros**, porque en los términos con $a_{ik} = 0$ no hace falta calcular el cofactor. Se omite la demostración, que utiliza la expresión del determinante como suma sobre todas las permutaciones de los índices.
:::

:::esempio{titolo="Desarrollo de un determinante de orden 4"}
$$
\det A =
\begin{vmatrix}
1 & 2 & 0 & 3 \\
0 & 1 & 0 & 2 \\
2 & 1 & 3 & 1 \\
0 & 0 & 0 & 2
\end{vmatrix}
= 2 \cdot (-1)^{4+4}
\begin{vmatrix}
1 & 2 & 0 \\
0 & 1 & 0 \\
2 & 1 & 3
\end{vmatrix}
= 2 \cdot 3 \cdot (-1)^{3+3}
\begin{vmatrix} 1 & 2 \\ 0 & 1 \end{vmatrix}
= 6 .
$$
La cuarta fila tiene un único elemento no nulo, por lo que al desarrollar por esa fila solo queda un determinante de orden $3$. En este determinante, la tercera columna tiene un único elemento no nulo, de modo que el desarrollo por la tercera columna se reduce a un determinante de orden $2$.
:::

## Propiedades del determinante

::::teorema{#proprieta-del-determinante titolo="Propiedades del determinante"}
Sea $A \in M_n(\mathbb{R})$.

- $\det A^T = \det A$. Por tanto, toda propiedad que se enuncie para las filas también se cumple para las columnas.
- Si una fila de $A$ es nula, entonces $\det A = 0$.
- Si se multiplica una fila de $A$ por $k \in \mathbb{R}$, el determinante se multiplica por $k$.
- Si una fila de $A$ es la suma de dos filas $r'$ y $r''$, entonces $\det A$ es la suma de los determinantes de las dos matrices que se obtienen al sustituir esa fila por $r'$ y por $r''$, respectivamente.
- Si se intercambian dos filas, el determinante cambia de signo.
- Si $A$ tiene dos filas iguales o proporcionales, entonces $\det A = 0$.
- Si a una fila se le suma un múltiplo de otra fila, el determinante no cambia.

Estas propiedades permiten calcular un determinante sin desarrollarlo y reconocer a simple vista cuándo es nulo. Por ejemplo, $\begin{vmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 5 & 1 & 7 \end{vmatrix} = 0$, ya que la segunda fila es el doble de la primera.

:::dimostrazione
La primera propiedad y la del intercambio de filas se deducen de la expresión del determinante mediante permutaciones y se admiten sin demostración. Al desarrollar por una fila nula, todos los términos son nulos por el **teorema de Laplace**. Si se desarrolla por la fila $i$ modificada, los cofactores $C_{i1}, \dots, C_{in}$ no dependen de los elementos de la fila $i$. Por tanto, si la nueva fila es $k$ veces la anterior, cada término $a_{ij} C_{ij}$ se multiplica por $k$, y si la fila es $r' + r''$, la suma se descompone en dos desarrollos. Si dos filas son iguales, al intercambiarlas la matriz sigue siendo la misma y el determinante cambia de signo. Por tanto, $\det A = -\det A$, es decir, $\det A = 0$. Si la fila $j$ es $k$ veces la fila $i$, se extrae el factor $k$ y queda una matriz con dos filas iguales, por lo que el determinante es nulo. Por último, si la fila $i$ se sustituye por $r_i + k\, r_j$, por la propiedad de la suma el nuevo determinante es $\det A$ más el determinante de una matriz cuya fila $i$ es $k\, r_j$, proporcional a la fila $j$. Este último determinante es nulo, por lo que el determinante inicial no cambia.
:::
::::

:::attenzione
Multiplicar por $k$ toda la matriz equivale a multiplicar por $k$ *cada una* de las $n$ filas, de modo que
$$
\det (kA) = k^n \det A .
$$
Para $A \in M_3(\mathbb{R})$ con $\det A = 5$ se obtiene $\det (2A) = 8 \cdot 5 = 40$, por lo que el valor $2 \cdot 5 = 10$ es incorrecto. Además, el determinante *no* es aditivo respecto a la suma de matrices. Con $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ y $B = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ se tiene $\det A + \det B = 0$, mientras que $\det (A + B) = \det I_2 = 1$.
:::

::::teorema{#determinante-triangolare titolo="Determinante de una matriz triangular"}
Sea $A \in M_n(\mathbb{R})$ una matriz triangular superior o inferior. Su determinante es el **producto de los elementos de la diagonal principal**, es decir,
$$
\det A = a_{11}\, a_{22} \cdots a_{nn} .
$$
En particular, $\det I_n = 1$. Una matriz triangular tiene determinante nulo si y solo si hay al menos un cero en la diagonal principal. El cálculo mediante operaciones elementales se basa en este teorema. Se reduce la matriz a forma triangular y se multiplican los elementos de la diagonal principal.

:::dimostrazione
Se procede por inducción sobre $n$. Para $n = 1$ el resultado es inmediato. Sea $A$ una matriz triangular superior de orden $n \geq 2$. El único elemento de la primera columna que puede ser distinto de cero es $a_{11}$. Por el **teorema de Laplace**, el desarrollo por la primera columna da $\det A = a_{11} \det A_{11}$. La matriz $A_{11}$ es triangular superior de orden $n - 1$ y los elementos de su diagonal principal son $a_{22}, \dots, a_{nn}$. Así, por la hipótesis de inducción, $\det A_{11} = a_{22} \cdots a_{nn}$, lo que demuestra el resultado. Si $A$ es triangular inferior, se desarrolla por la primera fila o se aplica el caso anterior a $A^T$, que es triangular superior y tiene los mismos elementos en la diagonal principal.
:::
::::

## Cálculo mediante operaciones elementales

:::teorema{#operazioni-elementari-e-determinante titolo="Efecto de las operaciones elementales"}
Sea $A \in M_n(\mathbb{R})$ y sea $A'$ la matriz obtenida a partir de $A$ mediante una sola operación elemental de fila. Las propiedades del determinante dan los siguientes resultados.

- Si la operación es $R_i \leftrightarrow R_j$ con $i \neq j$, entonces $\det A' = -\det A$.
- Si la operación es $R_i \to k R_i$ con $k \neq 0$, entonces $\det A' = k \det A$.
- Si la operación es $R_i \to R_i + k R_j$ con $i \neq j$, entonces $\det A' = \det A$.

En todos los casos se tiene $\det A' = c \det A$ con $c \neq 0$, por lo que las operaciones elementales conservan la propiedad $\det A \neq 0$. El **método de cálculo** consiste en reducir $A$ a una matriz triangular mediante operaciones elementales, teniendo en cuenta los cambios de signo y los factores, y multiplicar los elementos de la diagonal principal. Para el orden $n \geq 4$, este método requiere muchos menos cálculos que el desarrollo completo de Laplace.
:::

:::esempio{titolo="Reducción a forma triangular"}
$$
\begin{vmatrix} 0 & 2 & 4 \\ 1 & 3 & 2 \\ 2 & 1 & 1 \end{vmatrix}
\xrightarrow{R_1 \leftrightarrow R_2}
-\begin{vmatrix} 1 & 3 & 2 \\ 0 & 2 & 4 \\ 2 & 1 & 1 \end{vmatrix}
\xrightarrow{R_3 \to R_3 - 2R_1}
-\begin{vmatrix} 1 & 3 & 2 \\ 0 & 2 & 4 \\ 0 & -5 & -3 \end{vmatrix}
$$
$$
= -2\begin{vmatrix} 1 & 3 & 2 \\ 0 & 1 & 2 \\ 0 & -5 & -3 \end{vmatrix}
\xrightarrow{R_3 \to R_3 + 5R_2}
-2\begin{vmatrix} 1 & 3 & 2 \\ 0 & 1 & 2 \\ 0 & 0 & 7 \end{vmatrix}
= -2 \cdot 7 = -14 .
$$
El intercambio inicial introduce un signo menos. De la segunda fila se extrae el factor $2$ por la propiedad de la multiplicación de una fila por un escalar. Las operaciones del tipo $R_i \to R_i + k R_j$ no alteran el determinante. La matriz final es triangular, por lo que su determinante es el producto $1 \cdot 1 \cdot 7$.
:::

:::attenzione
La operación $R_i \to a R_i + b R_j$ con $a \neq 1$ multiplica el determinante por $a$. Por ejemplo, en $\begin{vmatrix} 2 & 1 \\ 3 & 4 \end{vmatrix} = 5$ la operación $R_2 \to 2R_2 - 3R_1$ da $\begin{vmatrix} 2 & 1 \\ 0 & 5 \end{vmatrix} = 10$, que es el doble del determinante inicial.
:::

:::osservazione{#laplace-e-operazioni titolo="Combinación de operaciones elementales y desarrollo de Laplace"}
Se pueden combinar las dos técnicas. Mediante operaciones del tipo $R_i \to R_i + k R_j$ se anulan todos los elementos de una columna salvo uno y luego se desarrolla por esa columna. Así, el cálculo de un determinante de orden $n$ se reduce al de un solo determinante de orden $n - 1$, sin que las operaciones modifiquen el valor del determinante inicial. Por las propiedades del determinante, las mismas operaciones se pueden efectuar con las columnas. Por ejemplo, si todas las filas tienen la misma suma, se pueden sumar a la primera columna todas las demás.
:::

:::esempio{titolo="Ceros en una columna y desarrollo por esa columna"}
$$
\begin{vmatrix} 2 & 1 & 3 \\ 4 & 3 & 5 \\ -2 & 1 & 1 \end{vmatrix}
\xrightarrow[R_3 \to R_3 + R_1]{R_2 \to R_2 - 2R_1}
\begin{vmatrix} 2 & 1 & 3 \\ 0 & 1 & -1 \\ 0 & 2 & 4 \end{vmatrix}
= 2 \begin{vmatrix} 1 & -1 \\ 2 & 4 \end{vmatrix}
= 2 \cdot 6 = 12 .
$$
Las dos operaciones anulan los elementos de la primera columna situados por debajo de $a_{11} = 2$ sin modificar el determinante. Por tanto, el desarrollo por la primera columna tiene un único término, con signo $(-1)^{1+1} = +1$.
:::

::::teorema{#determinante-matrici-elementari titolo="Determinante del producto por una matriz elemental"}
Sea $E \in M_n(\mathbb{R})$ una matriz elemental y sea $B \in M_n(\mathbb{R})$. Entonces
$$
\det (EB) = \det E \cdot \det B ,
$$
donde $\det E = -1$ para un intercambio de filas, $\det E = k$ para $R_i \to k R_i$ y $\det E = 1$ para $R_i \to R_i + k R_j$. En todos los casos, $\det E \neq 0$. Esta proposición es el caso particular del teorema de Binet que sirve de punto de partida para demostrar el caso general.

:::dimostrazione
Por el teorema sobre matrices elementales, $EB$ es la matriz que se obtiene al aplicar a $B$ la operación que define $E$. Por el efecto de las operaciones elementales, $\det (EB) = c \det B$, con $c = -1$, $c = k$ o $c = 1$ según el tipo de operación. Al tomar $B = I_n$ se obtiene $\det E = c \det I_n = c$, de modo que $\det (EB) = \det E \cdot \det B$.
:::
::::

:::richiamo{titolo="Matrices elementales"}
Si $E$ es la matriz elemental de una operación de fila, entonces $EA$ es la matriz que se obtiene al aplicar a $A$ dicha operación. Además, $E$ es invertible y su inversa también es elemental.
:::

## Determinante e invertibilidad

::::teorema{#invertibilita-e-determinante titolo="Criterio de invertibilidad"}
Sea $A \in M_n(\mathbb{R})$. Entonces
$$
A \text{ es invertible} \iff \det A \neq 0 .
$$
Las matrices con determinante nulo se llaman **singulares**. El criterio permite decidir si una matriz es invertible calculando un solo número y sirve de punto de partida para deducir la fórmula de la inversa y estudiar matrices con un parámetro. Por ejemplo, $\begin{pmatrix} 2 & 1 \\ 4 & 2 \end{pmatrix}$ **no es invertible**, ya que su determinante es $0$.

:::dimostrazione
Se lleva $A$ a su forma escalonada reducida mediante operaciones elementales de fila. Si $E_1, \dots, E_r$ son las matrices elementales de las operaciones utilizadas, se obtiene $R = E_r \cdots E_1 A$. Al aplicar $r$ veces la proposición sobre el producto por una matriz elemental se obtiene
$$
\det R = \det E_r \cdots \det E_1 \cdot \det A ,
$$
y como cada $\det E_i$ es distinto de cero, $\det R \neq 0$ si y solo si $\det A \neq 0$. Por el **teorema de Gauss-Jordan**, si $A$ es invertible, entonces $R = I_n$, de modo que $\det R = 1 \neq 0$ y, por tanto, $\det A \neq 0$. Si $A$ no es invertible, la última fila de $R$ es nula, de modo que $\det R = 0$ y, por tanto, $\det A = 0$.
:::
::::

:::richiamo{titolo="Teorema de Gauss-Jordan"}
Sea $A \in M_n(\mathbb{R})$ y sea $R$ la matriz escalonada reducida que se obtiene a partir de $A$ mediante operaciones elementales de fila. Si $A$ es invertible, entonces $R = I_n$. Si $A$ no es invertible, entonces la última fila de $R$ es nula.
:::

:::osservazione{#righe-dipendenti titolo="Determinante nulo y filas linealmente dependientes"}
Por las propiedades del determinante, si una fila de $A$ es combinación lineal de las demás, entonces $\det A = 0$, ya que las operaciones del tipo $R_i \to R_i + k R_j$ permiten anular esa fila sin alterar el determinante. El recíproco también es cierto. En los temas sobre sistemas lineales y espacios vectoriales se presenta el enunciado completo en términos del rango y de la independencia lineal. Para $A = \begin{pmatrix} 1 & 2 & 3 \\ 0 & 1 & 1 \\ 2 & 5 & 7 \end{pmatrix}$, la tercera fila es $2R_1 + R_2$, por lo que $\det A = 0$ y $A$ **no es invertible**.
:::

## Teorema de Binet

::::teorema{#teorema-di-binet titolo="Teorema de Binet"}
Sean $A, B \in M_n(\mathbb{R})$. Entonces
$$
\det (AB) = \det A \cdot \det B .
$$
El teorema permite calcular el determinante de un producto *sin* efectuar el producto. De él se deducen dos resultados de uso frecuente. Se tiene $\det (A^k) = (\det A)^k$ para todo entero $k \geq 1$ y, además, $\det (AB) = \det (BA)$ incluso cuando $AB \neq BA$. Con $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ y $B = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$ se obtiene
$$
AB = \begin{pmatrix} 4 & 3 \\ 10 & 7 \end{pmatrix},
\qquad
BA = \begin{pmatrix} 5 & 8 \\ 4 & 6 \end{pmatrix},
$$
dos matrices distintas, ambas con determinante $-2 = \det A \cdot \det B = (-2) \cdot 1$.

:::dimostrazione
Se distinguen dos casos.

- $A$ **es invertible**. Por el teorema de Gauss-Jordan, existen matrices elementales tales que $E_r \cdots E_1 A = I_n$. Al multiplicar por la izquierda por sus inversas se obtiene $A = F_1 F_2 \cdots F_r$, donde $F_i = E_i^{-1}$ también es elemental. Al aplicar $r$ veces la proposición sobre el producto por una matriz elemental se obtiene
$$
\det (AB) = \det (F_1 F_2 \cdots F_r B) = \det F_1 \cdots \det F_r \cdot \det B ,
$$
y con $B = I_n$ la misma igualdad da $\det A = \det F_1 \cdots \det F_r$. Al sustituir se obtiene $\det (AB) = \det A \cdot \det B$.
- $A$ **no es invertible**. Por el criterio de invertibilidad, $\det A = 0$. Tampoco es invertible $AB$, ya que si lo fuera, al tomar $C = B\,(AB)^{-1}$ se tendría $AC = I_n$, y toda matriz cuadrada con inversa por la derecha es invertible. Por tanto, $\det (AB) = 0 = \det A \cdot \det B$.
:::
::::

:::richiamo{titolo="Determinación de la inversa mediante una sola igualdad"}
Si $A, C \in M_n(\mathbb{R})$ y $AC = I_n$, entonces también se cumple $CA = I_n$. Por tanto, $A$ es invertible y $C = A^{-1}$.
:::

:::teorema{#determinante-dell-inversa titolo="Determinante de la inversa"}
Sea $A \in M_n(\mathbb{R})$ una matriz invertible. Entonces
$$
\det (A^{-1}) = \frac{1}{\det A} .
$$
En efecto, $A A^{-1} = I_n$, de modo que, por el **teorema de Binet**, $\det A \cdot \det (A^{-1}) = \det I_n = 1$. Junto con $\det A^T = \det A$ y $\det (kA) = k^n \det A$, esta fórmula permite calcular el determinante de expresiones como $2 A^T B^{-1}$ conociendo solo $\det A$ y $\det B$. Para $A, B \in M_3(\mathbb{R})$ con $\det A = 3$ y $\det B = -2$ se obtiene $\det (2 A^T B^{-1}) = 8 \cdot 3 \cdot \left(-\dfrac{1}{2}\right) = -12$.
:::

:::osservazione{#binet-geometrico titolo="Interpretación geométrica del teorema de Binet"}
Sea $A \in M_2(\mathbb{R})$. La aplicación $x \mapsto Ax$ transforma el cuadrado de lados $e_1 = (1, 0)$ y $e_2 = (0, 1)$ en el paralelogramo de lados $Ae_1$ y $Ae_2$, que son las columnas de $A$. Por la interpretación geométrica del determinante y la igualdad $\det A^T = \det A$, el área del paralelogramo es $|\det A|$. En general, $|\det A|$ es el factor por el que la aplicación multiplica las áreas. Al aplicar primero $B$ y luego $A$, las áreas se multiplican primero por $|\det B|$ y luego por $|\det A|$, de acuerdo con el teorema de Binet. Las aplicaciones lineales se estudian en el tema correspondiente.

::grafico{area="1;0;0;1" vettori="0,0,2,1,Ae₁;0,0,1,2,Ae₂" segmenti="2,1,3,3;1,2,3,3;1,0,1,1;0,1,1,1" etichette="0.25,0.35,1;1.4,1.55,3" xmin=-0.5 xmax=3.5 ymin=-0.5 ymax=3.4 uguale=1 titolo="Con $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$, el cuadrado de área $1$ (coloreado) se transforma en el paralelogramo de lados $Ae_1 = (2, 1)$ y $Ae_2 = (1, 2)$, cuya área es $\det A = 3$"}

:::

## Cálculo de la inversa mediante la matriz de cofactores

:::definizione{#matrice-dei-complementi-algebrici titolo="Matriz de cofactores"}
Sea $A \in M_n(\mathbb{R})$ con $n \geq 2$. La **matriz de cofactores** de $A$ es la matriz $\operatorname{cof} A = (C_{ij})$ que en la posición $(i, j)$ tiene el cofactor $C_{ij}$ de $a_{ij}$. Su traspuesta $(\operatorname{cof} A)^T$, que en la posición $(i, j)$ tiene $C_{ji}$, se llama **matriz adjunta** de $A$. Ambas matrices intervienen en la fórmula de la inversa.
:::

::::teorema{#formula-dell-inversa titolo="Fórmula de la inversa"}
Sea $A \in M_n(\mathbb{R})$ con $n \geq 2$ y $\det A \neq 0$. Entonces
$$
A^{-1} = \frac{1}{\det A}\, (\operatorname{cof} A)^T ,
$$
es decir, el elemento que ocupa la posición $(i, j)$ de $A^{-1}$ es $\dfrac{C_{ji}}{\det A}$. Para $n = 2$ la fórmula da
$$
\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1}
= \frac{1}{ad - bc}
\begin{pmatrix} d & -b \\ -c & a \end{pmatrix} .
$$
Por tanto, para el orden $2$ se intercambian los elementos de la diagonal principal, se cambia el signo de los otros dos y se divide por el determinante. Por ejemplo, $\begin{pmatrix} 3 & 1 \\ 5 & 2 \end{pmatrix}$ tiene determinante $1$ e inversa $\begin{pmatrix} 2 & -1 \\ -5 & 3 \end{pmatrix}$.

:::dimostrazione
Sea $P = A\, (\operatorname{cof} A)^T$. El elemento que ocupa la posición $(i, k)$ de $P$ es el producto de la fila $i$ de $A$ por la columna $k$ de $(\operatorname{cof} A)^T$, es decir,
$$
p_{ik} = \sum_{j=1}^{n} a_{ij}\, C_{kj} .
$$
Si $k = i$, la suma es el desarrollo de $\det A$ por la fila $i$, de modo que, por el **teorema de Laplace**, $p_{ii} = \det A$. Si $k \neq i$, sea $A'$ la matriz que se obtiene al sustituir en $A$ la fila $k$ por la fila $i$. Los cofactores $C_{k1}, \dots, C_{kn}$ no dependen de la fila $k$, por lo que coinciden en $A$ y en $A'$, y la suma es el desarrollo de $\det A'$ por la fila $k$. Como $A'$ tiene dos filas iguales, $p_{ik} = \det A' = 0$. Por tanto, $P = \det A \cdot I_n$, y al dividir por $\det A \neq 0$ se obtiene $A \cdot \dfrac{1}{\det A}(\operatorname{cof} A)^T = I_n$. Por el criterio que permite determinar la inversa mediante una sola igualdad, la matriz $\dfrac{1}{\det A}(\operatorname{cof} A)^T$ es la inversa de $A$.
:::
::::

:::esempio{titolo="Inversa de una matriz de orden 3"}
Sea $A = \begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}$. El desarrollo por la primera fila da $\det A = 1 \cdot (1 - 0) - 0 + 1 \cdot (1 - 0) = 2 \neq 0$, por lo que $A$ es invertible. Los nueve cofactores son
$$
\begin{aligned}
C_{11} &= +\begin{vmatrix} 1 & 0 \\ 1 & 1 \end{vmatrix} = 1, &
C_{12} &= -\begin{vmatrix} 1 & 0 \\ 0 & 1 \end{vmatrix} = -1, &
C_{13} &= +\begin{vmatrix} 1 & 1 \\ 0 & 1 \end{vmatrix} = 1, \\[6pt]
C_{21} &= -\begin{vmatrix} 0 & 1 \\ 1 & 1 \end{vmatrix} = 1, &
C_{22} &= +\begin{vmatrix} 1 & 1 \\ 0 & 1 \end{vmatrix} = 1, &
C_{23} &= -\begin{vmatrix} 1 & 0 \\ 0 & 1 \end{vmatrix} = -1, \\[6pt]
C_{31} &= +\begin{vmatrix} 0 & 1 \\ 1 & 0 \end{vmatrix} = -1, &
C_{32} &= -\begin{vmatrix} 1 & 1 \\ 1 & 0 \end{vmatrix} = 1, &
C_{33} &= +\begin{vmatrix} 1 & 0 \\ 1 & 1 \end{vmatrix} = 1 .
\end{aligned}
$$
Se colocan en $\operatorname{cof} A$, se traspone la matriz y se divide por $\det A = 2$ para obtener
$$
A^{-1} = \frac{1}{2}
\begin{pmatrix} 1 & 1 & -1 \\ -1 & 1 & 1 \\ 1 & -1 & 1 \end{pmatrix} .
$$
El producto $A A^{-1}$ da $I_3$, lo que confirma el resultado.
:::

:::attenzione
Hay que tomar la **traspuesta** de la matriz de cofactores. Para $A = \begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}$, con $\det A = 2$, se tiene $\operatorname{cof} A = \begin{pmatrix} 1 & -1 & 1 \\ 1 & 1 & -1 \\ -1 & 1 & 1 \end{pmatrix}$, y la primera fila de la matriz $\dfrac{1}{2}\operatorname{cof} A$ es $\left(\dfrac{1}{2}, -\dfrac{1}{2}, \dfrac{1}{2}\right)$. El producto de esta fila por la primera columna de $A$ vale $\dfrac{1}{2} - \dfrac{1}{2} + 0 = 0$, mientras que en $I_3$ ese elemento vale $1$. Entre las matrices invertibles, solo en el caso de las simétricas la trasposición deja inalterada $\operatorname{cof} A$.
:::

:::osservazione{#elemento-dell-inversa titolo="Un solo elemento de la inversa"}
Cuando solo se necesita un elemento de $A^{-1}$, se evita calcular toda la inversa mediante la fórmula
$$
(A^{-1})_{ij} = \frac{C_{ji}}{\det A} ,
$$
con los índices intercambiados. Para $A = \begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}$, con $\det A = 2$, se obtiene $(A^{-1})_{13} = \dfrac{C_{31}}{2} = -\dfrac{1}{2}$. En matrices de orden $n \geq 4$ se suele calcular la inversa completa mediante el método de Gauss-Jordan, descrito en el tema sobre matrices, ya que la fórmula exige calcular $n^2$ determinantes de orden $n - 1$.
:::

## Determinantes con un parámetro

:::osservazione{#determinanti-con-parametro titolo="Matrices con un parámetro"}
Si los elementos de $A_k$ dependen de forma polinómica de un parámetro real $k$, el determinante $\det A_k$ es un **polinomio** en $k$. Por el criterio de invertibilidad, $A_k$ es invertible para todos los valores de $k$ que *no* anulan ese polinomio. El método consta de los siguientes pasos.

- Calcula $\det A_k$ procurando obtenerlo ya **factorizado**. Para ello, utiliza operaciones elementales que permitan identificar factores comunes antes del desarrollo.
- Resuelve la ecuación $\det A_k = 0$.
- Concluye que $A_k$ es invertible para los valores de $k$ distintos de las raíces obtenidas.

El desarrollo directo da un polinomio de grado alto que hay que factorizar. En cambio, las operaciones del tipo $R_i \to R_i + h R_j$ con un valor numérico de $h$ no alteran el determinante y a menudo permiten identificar un factor común en una fila.
:::

:::esempio{titolo="Invertibilidad en función del parámetro"}
$$
\det A_k =
\begin{vmatrix} 1 & 1 & 1 \\ 1 & k & 1 \\ 1 & 1 & k \end{vmatrix}
\xrightarrow[R_3 \to R_3 - R_1]{R_2 \to R_2 - R_1}
\begin{vmatrix} 1 & 1 & 1 \\ 0 & k - 1 & 0 \\ 0 & 0 & k - 1 \end{vmatrix}
= (k - 1)^2 .
$$
Las dos operaciones conservan el determinante y dan una matriz triangular, cuyo determinante es el producto de los elementos de la diagonal principal. El determinante se anula solo para $k = 1$, por lo que $A_k$ es **invertible** para todo $k \neq 1$.
:::

:::attenzione
Una operación $R_i \to h R_i$ en la que $h$ depende del parámetro multiplica el determinante por $h$. Para los valores de $k$ que anulan $h$, la operación deja de ser invertible. Con $A_k = \begin{pmatrix} k & 1 \\ 1 & 1 \end{pmatrix}$, la operación $R_2 \to k R_2 - R_1$ da $\begin{pmatrix} k & 1 \\ 0 & k - 1 \end{pmatrix}$, cuyo determinante es $k(k - 1)$. El valor correcto es $\det A_k = k - 1$ y la raíz $k = 0$ se debe a la operación. Al efectuar operaciones que incluyen el parámetro hay que tener en cuenta el factor, o bien sustituirlas por operaciones con coeficientes numéricos.
:::
