---
titolo: "Sistemas lineales y rango"
sommario: "Cómo escribir un sistema lineal en forma matricial, calcular el rango, determinar si el sistema tiene soluciones y cuántas, resolverlo por el método de Gauss o la regla de Cramer y discutirlo en función de un parámetro."
---

## Sistemas lineales y forma matricial

:::definizione{#sistema-lineare titolo="Sistema lineal"}
Un **sistema lineal** de $m$ ecuaciones con $n$ incógnitas $x_1, \dots, x_n$ es un conjunto de ecuaciones que deben cumplirse simultáneamente
$$
\begin{cases}
a_{11} x_1 + a_{12} x_2 + \dots + a_{1n} x_n = b_1 \\[4pt]
a_{21} x_1 + a_{22} x_2 + \dots + a_{2n} x_n = b_2 \\[4pt]
\quad \vdots \\[4pt]
a_{m1} x_1 + a_{m2} x_2 + \dots + a_{mn} x_n = b_m
\end{cases}
$$
con coeficientes $a_{ij} \in \mathbb{R}$ y términos independientes $b_i \in \mathbb{R}$. Una **solución** es una $n$-tupla $(x_1, \dots, x_n) \in \mathbb{R}^n$ que satisface *todas* las $m$ ecuaciones. Resolver el sistema consiste en determinar el conjunto de todas sus soluciones. Las ecuaciones son lineales porque las incógnitas solo aparecen elevadas a la primera potencia y no se multiplican entre sí.
:::

:::definizione{#sistema-compatibile titolo="Sistemas compatibles e incompatibles"}
Un sistema lineal se clasifica como

- **compatible** si tiene *al menos una* solución e incompatible si no tiene ninguna,
- **determinado** si es compatible y tiene una única solución e indeterminado si es compatible y tiene más de una solución.

El sistema formado por $x + y = 1$ y $x + y = 3$ es incompatible porque una misma cantidad $x + y$ no puede valer a la vez $1$ y $3$. Del teorema de Rouché-Frobenius se deduce que un sistema indeterminado siempre tiene infinitas soluciones. Por tanto, ningún sistema lineal tiene exactamente dos soluciones.
:::

:::definizione{#forma-matriciale titolo="Forma matricial"}
El sistema se escribe de forma compacta como
$$
A x = b, \qquad
A = (a_{ij}) \in M_{m,n}(\mathbb{R}), \quad
x =
\begin{pmatrix}
x_1 \\ \vdots \\ x_n
\end{pmatrix}, \quad
b =
\begin{pmatrix}
b_1 \\ \vdots \\ b_m
\end{pmatrix},
$$
donde $A$ es la **matriz de coeficientes** y el producto se calcula multiplicando filas por columnas, como se explica en el tema de matrices. La **matriz ampliada** $(A \mid b) \in M_{m, n+1}(\mathbb{R})$ se obtiene añadiendo a $A$ la columna de términos independientes. La fila $i$ de la matriz ampliada contiene toda la información de la ecuación $i$, por lo que cada operación con las ecuaciones se traduce en una operación con las filas de $(A \mid b)$.
:::

:::esempio
El sistema
$$
\begin{cases}
x + 2y - z = 3 \\[4pt]
2x - y + z = 1
\end{cases}
$$
tiene $m = 2$ ecuaciones y $n = 3$ incógnitas, con
$$
A =
\begin{pmatrix}
1 & 2 & -1 \\
2 & -1 & 1
\end{pmatrix},
\qquad
(A \mid b) =
\left(\begin{array}{ccc|c}
1 & 2 & -1 & 3 \\
2 & -1 & 1 & 1
\end{array}\right).
$$
:::

## Interpretación geométrica

:::osservazione{#interpretazione-geometrica titolo="Interpretación geométrica"}
Una ecuación $a x + b y = c$ con $(a, b) \neq (0, 0)$ representa una recta en el plano. Por tanto, resolver un sistema de dos ecuaciones con dos incógnitas equivale a hallar los puntos comunes a dos rectas. Hay tres casos posibles.

- Las rectas son **secantes**. El sistema es determinado y la solución es el punto de intersección. Esto ocurre cuando los coeficientes de las incógnitas *no* son proporcionales, es decir, cuando $\det A \neq 0$.
- Las rectas son **paralelas y distintas**. El sistema es incompatible.
- Las rectas son **coincidentes**. Las dos ecuaciones son proporcionales y el sistema tiene infinitas soluciones, una por cada punto de la recta.

::grafico{f="3-x;x-1" punti="2,1,pieno" etichette="0.9,3.0,x + y = 3;3.3,1.7,x − y = 1" xmin=-1.5 xmax=5 ymin=-2 ymax=4 uguale=1 titolo="El sistema formado por $x + y = 3$ y $x - y = 1$ es determinado porque las dos rectas se cortan en un único punto $(2, 1)$"}

::grafico{f="3-x;1-x" etichette="2.1,1.5,x + y = 3;-1.4,0.55,x + y = 1" xmin=-1.5 xmax=5 ymin=-2 ymax=4 uguale=1 titolo="El sistema formado por $x + y = 3$ y $x + y = 1$ es incompatible porque las dos rectas son paralelas y distintas"}

Con tres incógnitas, cada ecuación con al menos un coeficiente no nulo representa un plano en el espacio. Tres planos pueden tener en común un punto, una recta, un plano o ningún punto. Las posiciones relativas se estudian en el tema de rectas y planos en el espacio.
:::

## Operaciones elementales y método de Gauss

:::definizione{#operazioni-elementari titolo="Operaciones elementales con filas"}
Hay tres **operaciones elementales** con las filas de una matriz.

- Intercambiar dos filas, $R_i \leftrightarrow R_j$.
- Multiplicar una fila por un número distinto de cero, $R_i \to c\, R_i$ con $c \neq 0$.
- Sumar a una fila un múltiplo de otra, $R_i \to R_i + c\, R_j$ con $j \neq i$.

Al aplicarlas a la matriz ampliada de un sistema, estas operaciones equivalen a intercambiar dos ecuaciones, multiplicar una ecuación por una constante no nula y sumar a una ecuación un múltiplo de otra. Son las mismas operaciones que se utilizan en el tema de matrices para obtener la forma escalonada y calcular la inversa.
:::

::::teorema{#sistemi-equivalenti titolo="Operaciones elementales y sistemas equivalentes"}
Si la matriz ampliada $(A' \mid b')$ se obtiene a partir de $(A \mid b)$ mediante una sucesión de operaciones elementales con filas, los sistemas $A x = b$ y $A' x = b'$ tienen las mismas soluciones. Dos sistemas con las mismas soluciones se llaman **equivalentes**. El teorema garantiza que el conjunto de soluciones se conserva al reducir la matriz a la forma escalonada, por lo que basta con resolver el sistema reducido en lugar del original.

:::dimostrazione
Basta con considerar una sola operación, ya que el caso de una sucesión se deduce aplicando el razonamiento en cada paso. Cada ecuación del nuevo sistema es combinación lineal de las ecuaciones del original, así que toda solución del sistema original satisface también el nuevo. Toda operación elemental se deshace con otra del mismo tipo. El intercambio $R_i \leftrightarrow R_j$ se deshace con el mismo intercambio, $R_i \to c\, R_i$ con $R_i \to \dfrac{1}{c}\, R_i$, que está definida porque $c \neq 0$, y $R_i \to R_i + c\, R_j$ con $R_i \to R_i - c\, R_j$. Por tanto, también se puede obtener el sistema original a partir del nuevo mediante una operación elemental. Por el mismo razonamiento, toda solución del nuevo sistema satisface el original.
:::
::::

:::attenzione
El teorema se refiere a operaciones realizadas una tras otra. Dos operaciones realizadas en un mismo paso dan lugar a un sistema equivalente si para modificar cada fila se emplean otras filas que permanecen invariables en ese paso. El sistema formado por $x + y = 2$ y $x - y = 0$ tiene como única solución $(1, 1)$. Al efectuar a la vez $R_1 \to R_1 - R_2$ y $R_2 \to R_2 - R_1$ se obtienen las ecuaciones $2y = 2$ y $-2y = -2$, que tienen las infinitas soluciones $(t, 1)$. El nuevo sistema **no es equivalente** al primero porque se ha perdido la información sobre $x$.
:::

:::osservazione{#sistema-a-scala titolo="Resolución de un sistema escalonado"}
Un sistema cuya matriz ampliada está en forma escalonada se resuelve de abajo arriba. El primer elemento no nulo de cada fila no nula se llama **pivote**.

- Si una fila es de la forma $(0 \ \cdots \ 0 \mid c)$ con $c \neq 0$, corresponde a la ecuación $0 = c$, por lo que el sistema es **incompatible**.
- En caso contrario, las incógnitas correspondientes a las columnas con pivote se calculan por sustitución hacia atrás, desde la última ecuación hasta la primera. Las incógnitas de las columnas sin pivote quedan libres y a cada una se le asigna un parámetro real.

Las filas de la forma $(0 \ \cdots \ 0 \mid 0)$ corresponden a la ecuación $0 = 0$ y se eliminan. Por tanto, el número de parámetros libres es igual al número de incógnitas menos el número de pivotes.
:::

:::osservazione{#metodo-di-gauss titolo="Método de eliminación de Gauss"}
El **método de Gauss** permite resolver un sistema en dos fases. Primero se reduce la matriz ampliada $(A \mid b)$ a la forma escalonada mediante operaciones elementales con filas y después se resuelve el sistema escalonado resultante. Por el teorema de los sistemas equivalentes, las soluciones obtenidas son las del sistema original. El método se aplica a sistemas con cualquier número de ecuaciones e incógnitas y permite determinar en el mismo cálculo si el sistema es compatible.
:::

:::esempio{titolo="Un sistema determinado"}
$$
\begin{cases}
x + y + z = 6 \\[4pt]
2x + 3y + z = 11 \\[4pt]
x - y + 2z = 5
\end{cases}
$$
$$
\left(\begin{array}{ccc|c}
1 & 1 & 1 & 6 \\
2 & 3 & 1 & 11 \\
1 & -1 & 2 & 5
\end{array}\right)
\xrightarrow[R_3 \to R_3 - R_1]{R_2 \to R_2 - 2R_1}
\left(\begin{array}{ccc|c}
1 & 1 & 1 & 6 \\
0 & 1 & -1 & -1 \\
0 & -2 & 1 & -1
\end{array}\right)
\xrightarrow{R_3 \to R_3 + 2R_2}
\left(\begin{array}{ccc|c}
1 & 1 & 1 & 6 \\
0 & 1 & -1 & -1 \\
0 & 0 & -1 & -3
\end{array}\right)
$$
De la última ecuación $-z = -3$ se obtiene $z = 3$. De la segunda, $y - z = -1$, se deduce $y = 2$ y de la primera se obtiene $x = 6 - y - z = 1$. Hay tres pivotes y tres incógnitas, por lo que ninguna incógnita queda libre y la **única solución** es $(1, 2, 3)$.
:::

## El rango de una matriz

:::definizione{#minore titolo="Menor de una matriz"}
Sea $A \in M_{m,n}(\mathbb{R})$ y sea $p \leq \min(m, n)$. Si se eligen $p$ filas y $p$ columnas de $A$ y se conservan los elementos de sus intersecciones en el orden en que aparecen, se obtiene una submatriz cuadrada de orden $p$. Su determinante se llama **menor** de orden $p$ de $A$. Los elementos de $A$ son los menores de orden $1$. El cálculo de determinantes se explica en el tema del determinante y la matriz inversa.
:::

:::definizione{#rango titolo="Rango"}
El **rango** de una matriz no nula $A \in M_{m,n}(\mathbb{R})$, denotado por $\operatorname{rk} A$, es el mayor orden de un menor no nulo de $A$. La matriz nula tiene rango $0$. Decir que $\operatorname{rk} A = r$ significa que existe un menor no nulo de orden $r$ y que *todos* los menores de orden $r + 1$ son nulos. De la definición se deducen tres propiedades.

- $\operatorname{rk} A \leq \min(m, n)$, porque no existen menores de orden superior.
- $\operatorname{rk} A^T = \operatorname{rk} A$, porque los menores de $A^T$ son los de $A$, ya que el determinante de una matriz cuadrada coincide con el de su traspuesta.
- Si $A \in M_n(\mathbb{R})$, entonces $\operatorname{rk} A = n$ si y solo si $\det A \neq 0$, porque el único menor de orden $n$ es $\det A$.

El rango coincide con el número máximo de filas o de columnas linealmente independientes. Esta interpretación se estudia en el tema de espacios vectoriales.
:::

:::esempio
Para
$$
A =
\begin{pmatrix}
1 & 2 & 3 \\
2 & 4 & 6 \\
1 & 0 & 1
\end{pmatrix}
$$
el determinante es nulo porque la segunda fila es el doble de la primera, de modo que $\operatorname{rk} A < 3$. El menor formado por las filas $1$, $3$ y las columnas $1$, $2$ vale
$$
\begin{vmatrix}
1 & 2 \\
1 & 0
\end{vmatrix}
= -2 \neq 0,
$$
por lo que $\operatorname{rk} A = 2$.
:::

::::teorema{#rango-e-riduzione-a-scala titolo="Rango y reducción a la forma escalonada"}
Las operaciones elementales con filas no modifican el rango de una matriz y el rango de una matriz escalonada es igual al número de pivotes. Por tanto, para calcular $\operatorname{rk} A$ se reduce $A$ a la forma escalonada y se cuentan los pivotes. En matrices con muchas filas y columnas, este cálculo es mucho más breve que examinar todos los menores.

:::dimostrazione
La invariancia del rango se deduce de las propiedades del determinante respecto de las operaciones elementales, que se estudian en el tema del determinante y la matriz inversa. Al intercambiar dos filas, los menores correspondientes cambian a lo sumo de signo. Al multiplicar una fila por $c \neq 0$ se multiplican por $c$ los menores que contienen esa fila. La suma $R_i \to R_i + c\, R_j$ deja invariables los menores que contienen ambas filas o ninguna de las dos. Si un menor solo contiene la fila $i$ de las dos, se transforma en la suma de ese menor y, salvo el signo, $c$ veces otro menor de la misma matriz, aquel en el que la fila $j$ sustituye a la fila $i$. Así, si todos los menores de orden $r + 1$ de $A$ son nulos, también lo son los de la nueva matriz. Como las operaciones son reversibles, el recíproco también es cierto.

Sea ahora $S$ una matriz escalonada con $r$ pivotes. El menor formado por las $r$ filas no nulas y las $r$ columnas de los pivotes es el determinante de una matriz triangular superior con los pivotes en la diagonal. Por tanto, es igual al producto de los pivotes y es distinto de cero. Toda submatriz de orden $r + 1$ contiene al menos una fila nula de $S$, pues solo hay $r$ filas no nulas. Así, todo menor de orden $r + 1$ es nulo. Se deduce que $\operatorname{rk} S = r$.
:::
::::

## El teorema de los menores orlados

:::definizione{#orlato titolo="Menor orlado"}
Sea $M$ un menor de orden $p$ de $A$ obtenido a partir de las filas $i_1, \dots, i_p$ y las columnas $j_1, \dots, j_p$. Un **menor orlado** de $M$ es un menor de orden $p + 1$ que se obtiene añadiendo a esas filas y columnas una fila y una columna de $A$ que aún no se hayan elegido. En una matriz $m \times n$, un menor de orden dado tiene exactamente $(m - p)(n - p)$ menores orlados si su orden es $p$, uno por cada par formado por una fila y una columna de las restantes.
:::

:::teorema{#teorema-degli-orlati titolo="Teorema de los menores orlados (de Kronecker)"}
Sea $A \in M_{m,n}(\mathbb{R})$ y sea $M$ un menor no nulo de orden $r$ de $A$. Si todos los menores orlados de $M$ son nulos, entonces $\operatorname{rk} A = r$. El teorema reduce el número de determinantes que hay que calcular. En lugar de examinar todos los menores de orden $r + 1$, basta con calcular los $(m - r)(n - r)$ menores orlados de un menor no nulo ya conocido. El procedimiento parte de un elemento no nulo y aumenta el orden en cada paso. Si un menor orlado es distinto de cero, el rango es al menos $r + 1$ y se repite la comprobación con los menores orlados del nuevo menor. Se omite la demostración, que se basa en la dependencia lineal entre las filas.
:::

:::esempio{titolo="Rango de una matriz 3 × 4"}
$$
A =
\begin{pmatrix}
1 & 2 & 0 & 1 \\
2 & 4 & 1 & 3 \\
3 & 6 & 1 & 4
\end{pmatrix}
$$
El menor formado por las filas $1$, $2$ y las columnas $1$, $3$ vale
$$
\begin{vmatrix}
1 & 0 \\
2 & 1
\end{vmatrix}
= 1 \neq 0,
$$
por lo que $\operatorname{rk} A \geq 2$. Hay $(3 - 2)(4 - 2) = 2$ menores orlados, que se obtienen añadiendo la fila $3$ y una de las columnas $2$ y $4$.
$$
\begin{vmatrix}
1 & 2 & 0 \\
2 & 4 & 1 \\
3 & 6 & 1
\end{vmatrix}
= 0,
\qquad
\begin{vmatrix}
1 & 0 & 1 \\
2 & 1 & 3 \\
3 & 1 & 4
\end{vmatrix}
= 1 \cdot 1 - 0 + 1 \cdot (-1) = 0 .
$$
El primero es nulo porque su segunda columna es el doble de la primera. Como ambos menores orlados son nulos, por el **teorema de los menores orlados** se tiene $\operatorname{rk} A = 2$. Con la definición por sí sola habría que haber calculado los cuatro menores de orden $3$.
:::

## El teorema de Rouché-Frobenius

::::teorema{#rouche-capelli titolo="Teorema de Rouché-Frobenius"}
Sea $A x = b$ un sistema lineal con $A \in M_{m,n}(\mathbb{R})$. El sistema es compatible si y solo si
$$
\operatorname{rk} A = \operatorname{rk} (A \mid b) .
$$
En ese caso, si llamamos $r$ al valor común de los dos rangos, las soluciones dependen de $n - r$ parámetros libres.

- Si $r = n$, el sistema tiene **una y solo una solución**.
- Si $r < n$, el sistema tiene **infinitas soluciones** y se dice que tiene $\infty^{n - r}$ soluciones.

El teorema responde, con solo calcular dos rangos, a las dos preguntas iniciales sobre un sistema, es decir, si tiene soluciones y cuántas tiene. Como $A$ es una submatriz de $(A \mid b)$, siempre se cumple $\operatorname{rk} A \leq \operatorname{rk} (A \mid b) \leq \operatorname{rk} A + 1$. Solo hay dos posibilidades. Los rangos son iguales o el rango de la matriz ampliada supera en una unidad al de la matriz de coeficientes.

:::dimostrazione
Se reduce $(A \mid b)$ a una matriz escalonada $(S \mid c)$ mediante operaciones elementales con filas. Las mismas operaciones, restringidas a las primeras $n$ columnas, reducen $A$ a la matriz escalonada $S$. Por el teorema de los sistemas equivalentes, el sistema $S x = c$ tiene las mismas soluciones que $A x = b$. Por el teorema sobre el rango y la reducción a la forma escalonada, $\operatorname{rk} A = \operatorname{rk} S$ y $\operatorname{rk} (A \mid b) = \operatorname{rk} (S \mid c)$, y estos rangos coinciden con los respectivos números de pivotes.

Los pivotes de $S$ son los de $(S \mid c)$ que no están en la última columna. Por tanto, $\operatorname{rk} (S \mid c) = \operatorname{rk} S + 1$ si y solo si la última columna contiene un pivote, es decir, si y solo si aparece una fila $(0 \ \cdots \ 0 \mid c_i)$ con $c_i \neq 0$. En ese caso, el sistema contiene la ecuación $0 = c_i$ y es incompatible.

Si, en cambio, ambos rangos son iguales a $r$, cada fila no nula tiene su pivote en una columna de $S$. Las $r$ incógnitas correspondientes a los pivotes se calculan por sustitución hacia atrás en función de las otras $n - r$, que quedan libres. A cada elección de valores de las incógnitas libres le corresponde exactamente una solución. Por tanto, la solución es única si $r = n$, mientras que si $r < n$ hay infinitas soluciones que dependen de $n - r$ parámetros.
:::
::::

:::richiamo{titolo="Operaciones elementales y sistemas equivalentes"}
Si $(A' \mid b')$ se obtiene a partir de $(A \mid b)$ mediante operaciones elementales con filas, entonces $A x = b$ y $A' x = b'$ tienen las mismas soluciones.
:::

:::richiamo{titolo="Rango y reducción a la forma escalonada"}
Las operaciones elementales con filas no modifican el rango. El rango de una matriz escalonada es el número de pivotes.
:::

:::esempio{titolo="Un sistema incompatible"}
$$
\begin{cases}
x + y + z = 2 \\[4pt]
x - y + 3z = 0 \\[4pt]
2x + 4z = 1
\end{cases}
$$
La tercera fila de $A$ es la suma de las dos primeras, por lo que $\det A = 0$, mientras que el menor $\begin{vmatrix} 1 & 1 \\ 1 & -1 \end{vmatrix} = -2$ es no nulo. Por tanto, $\operatorname{rk} A = 2$. En la matriz ampliada, el menor orlado que se obtiene añadiendo la tercera fila y la columna de términos independientes vale
$$
\begin{vmatrix}
1 & 1 & 2 \\
1 & -1 & 0 \\
2 & 0 & 1
\end{vmatrix}
= -1 - 1 + 4 = 2 \neq 0,
$$
de modo que $\operatorname{rk} (A \mid b) = 3 \neq \operatorname{rk} A$ y el sistema es **incompatible**. El motivo también se aprecia en las ecuaciones. Al sumar las dos primeras se obtiene $2x + 4z = 2$, lo que contradice la tercera.
:::

:::osservazione{#incognite-libere titolo="Elección de las incógnitas libres"}
Cuando se ha determinado el rango común $r$ mediante un menor no nulo $M$ de orden $r$, el sistema se resuelve en tres pasos.

- Se conservan las $r$ ecuaciones correspondientes a las filas de $M$. Las demás son consecuencia de estas y se eliminan.
- Las incógnitas correspondientes a las columnas de $M$ se mantienen en el primer miembro. Las otras $n - r$ pasan al segundo miembro y se convierten en parámetros.
- El sistema $r \times r$ resultante tiene determinante $M \neq 0$, por lo que tiene una única solución para cada elección de los valores de los parámetros.

Si en el sistema anterior se sustituye el término independiente de la tercera ecuación por $2$, ambos rangos son iguales a $2$ y hay $\infty^{3 - 2} = \infty^1$ soluciones. El menor utilizado contiene las columnas de $x$ y de $y$, por lo que $z = t$ queda libre. De las ecuaciones $x + y = 2 - t$ y $x - y = -3t$ se obtiene $x = 1 - 2t$, $y = 1 + t$. Las soluciones son $(1 - 2t, \, 1 + t, \, t)$ con $t \in \mathbb{R}$.
:::

## La regla de Cramer

::::teorema{#regola-di-cramer titolo="Regla de Cramer"}
Sea $A x = b$ un sistema de $n$ ecuaciones con $n$ incógnitas tal que $\det A \neq 0$. Entonces el sistema tiene **una y solo una solución**, dada por
$$
x_j = \frac{\det A_j}{\det A}, \qquad j = 1, \dots, n,
$$
donde $A_j$ es la matriz que se obtiene al sustituir en $A$ la columna $j$ por la columna $b$ de términos independientes. La regla permite calcular cada incógnita mediante un cociente de determinantes sin reducir la matriz a la forma escalonada. Resulta práctica para sistemas $2 \times 2$ y $3 \times 3$ y cuando solo interesa una incógnita. El cálculo completo exige hallar $n + 1$ determinantes de orden $n$, por lo que para $n \geq 4$ el método de Gauss requiere menos operaciones.

:::dimostrazione
Como $\det A \neq 0$, la matriz $A$ es invertible y el sistema equivale a $x = A^{-1} b$, que es su única solución. Mediante los cofactores $C_{ij}$ de los elementos $a_{ij}$, la inversa se escribe como $(A^{-1})_{ji} = \dfrac{C_{ij}}{\det A}$, de modo que
$$
x_j = \sum_{i=1}^{n} (A^{-1})_{ji}\, b_i = \frac{1}{\det A} \sum_{i=1}^{n} b_i\, C_{ij} .
$$
Por otra parte, $A_j$ solo difiere de $A$ en la columna $j$. Los cofactores de los elementos de esa columna no dependen de la propia columna, por lo que en $A_j$ siguen siendo los mismos $C_{ij}$. El desarrollo de Laplace de $\det A_j$ por la columna $j$ da, por tanto, $\det A_j = \sum_{i} b_i\, C_{ij}$. Al sustituir se obtiene el resultado.
:::
::::

:::richiamo{titolo="Cálculo de la inversa mediante cofactores"}
Si $A \in M_n(\mathbb{R})$ y $\det A \neq 0$, entonces $A$ es invertible y $(A^{-1})_{ji} = \dfrac{C_{ij}}{\det A}$, donde $C_{ij}$ es el cofactor de $a_{ij}$.
:::

:::richiamo{titolo="Desarrollo de Laplace por una columna"}
Para todo $A \in M_n(\mathbb{R})$ y toda columna $j$ se cumple $\det A = \sum_{i=1}^{n} a_{ij}\, C_{ij}$.
:::

:::esempio
$$
\begin{cases}
2x + y = 5 \\[4pt]
x - 3y = -1
\end{cases}
\qquad
\det A =
\begin{vmatrix}
2 & 1 \\
1 & -3
\end{vmatrix}
= -7 \neq 0
$$
$$
x = \frac{1}{-7}
\begin{vmatrix}
5 & 1 \\
-1 & -3
\end{vmatrix}
= \frac{-14}{-7} = 2,
\qquad
y = \frac{1}{-7}
\begin{vmatrix}
2 & 5 \\
1 & -1
\end{vmatrix}
= \frac{-7}{-7} = 1
$$
La solución es $(2, 1)$, como se comprueba al sustituir y obtener $4 + 1 = 5$ y $2 - 3 = -1$.
:::

:::attenzione
La regla exige que $\det A \neq 0$. Si $\det A = 0$, los cocientes no están definidos y el sistema puede ser incompatible o indeterminado. El sistema formado por $x + y = 1$ y $2x + 2y = 3$ es incompatible, mientras que el formado por $x + y = 1$ y $2x + 2y = 2$ tiene las infinitas soluciones $(1 - t, t)$. En ambos casos $\det A = 0$ y, para decidir cuál de los dos casos se da, se aplica el **teorema de Rouché-Frobenius**.
:::

## Sistemas homogéneos y estructura de las soluciones

:::definizione{#sistema-omogeneo titolo="Sistema homogéneo"}
El sistema $A x = b$ se llama **homogéneo** si $b = 0$, es decir, si todos los términos independientes son nulos. Un sistema homogéneo siempre es compatible porque $x = 0$ es una solución, llamada **solución trivial**. Denotamos por
$$
S_0 = \{ x \in \mathbb{R}^n : A x = 0 \}
$$
el conjunto de sus soluciones. Dado un sistema cualquiera $A x = b$, el sistema $A x = 0$ con la misma matriz de coeficientes se llama **sistema homogéneo asociado**.
:::

::::teorema{#soluzioni-non-banali titolo="Soluciones no triviales de un sistema homogéneo"}
Sea $A \in M_{m,n}(\mathbb{R})$. El sistema homogéneo $A x = 0$ tiene soluciones distintas de la trivial si y solo si $\operatorname{rk} A < n$. En tal caso hay $\infty^{n - \operatorname{rk} A}$ soluciones. Si $A$ es cuadrada, esto ocurre si y solo si $\det A = 0$. En particular, un sistema homogéneo con más incógnitas que ecuaciones, $n > m$, tiene *siempre* soluciones no triviales, ya que $\operatorname{rk} A \leq m < n$.

:::dimostrazione
Añadir una columna nula no modifica el rango porque todo menor que contiene esa columna es nulo. Por tanto, $\operatorname{rk} (A \mid 0) = \operatorname{rk} A$. Por el teorema de Rouché-Frobenius, la solución es única, y en ese caso es la trivial, si y solo si $\operatorname{rk} A = n$, mientras que hay $\infty^{n - \operatorname{rk} A}$ soluciones si $\operatorname{rk} A < n$. Para una matriz $A$ cuadrada de orden $n$, la condición $\operatorname{rk} A < n$ equivale a $\det A = 0$ por las propiedades del rango.
:::
::::

:::osservazione{#spazio-delle-soluzioni-omogenee titolo="El espacio de soluciones de un sistema homogéneo"}
Si $u$ y $v$ son soluciones de $A x = 0$ y se cumple $\alpha \in \mathbb{R}$, entonces $A(u + v) = Au + Av = 0$ y $A(\alpha u) = \alpha\, Au = 0$, de modo que $S_0$ es cerrado respecto de la suma y del producto por un escalar. Por tanto, $S_0$ es un **subespacio** de $\mathbb{R}^n$ de dimensión $n - \operatorname{rk} A$ y es el núcleo de la aplicación lineal $x \mapsto A x$. Estos conceptos se estudian en los temas de espacios vectoriales y aplicaciones lineales. En la práctica, las soluciones se escriben como combinaciones lineales de $n - \operatorname{rk} A$ vectores, uno por cada parámetro libre, que forman una base de $S_0$.
:::

:::esempio
$$
\begin{cases}
x + y - z = 0 \\[4pt]
2x - y + z = 0
\end{cases}
$$
Al sumar las dos ecuaciones se obtiene $3x = 0$, por lo que $x = 0$, y de la primera se deduce $y = z$. Si tomamos $z = t$, las soluciones son
$$
S_0 = \{ t\,(0, 1, 1) : t \in \mathbb{R} \} = \langle (0, 1, 1) \rangle,
$$
de acuerdo con el teorema, ya que $\operatorname{rk} A = 2$ y hay $\infty^{3 - 2} = \infty^1$ soluciones.
:::

::::teorema{#struttura-delle-soluzioni titolo="Estructura de las soluciones"}
Sea $A x = b$ un sistema compatible, sea $x_0$ una de sus soluciones, llamada **solución particular**, y sea $S_0$ el conjunto de soluciones del sistema homogéneo asociado. Entonces el conjunto $S$ de soluciones de $A x = b$ es
$$
S = x_0 + S_0 = \{ x_0 + y : y \in S_0 \} .
$$
Así, todas las soluciones se obtienen a partir de una sola, sumándole las soluciones del sistema homogéneo asociado. Por eso un sistema compatible tiene una solución o infinitas, pues tiene tantas soluciones como $A x = 0$.

:::dimostrazione
Sea $x \in S$. Entonces $A(x - x_0) = Ax - Ax_0 = b - b = 0$, por lo que $y = x - x_0$ pertenece a $S_0$ y $x = x_0 + y$. Recíprocamente, si $y \in S_0$, entonces $A(x_0 + y) = A x_0 + A y = b + 0 = b$, luego $x_0 + y \in S$. Las dos inclusiones demuestran la igualdad.
:::
::::

:::esempio
El sistema
$$
\begin{cases}
x + y - z = 1 \\[4pt]
2x - y + z = 2
\end{cases}
$$
tiene el mismo sistema homogéneo asociado que el del ejemplo anterior. Al sumar las ecuaciones se obtiene $3x = 3$, por lo que $x = 1$ y $y = z$. Las soluciones son
$$
(1, t, t) = (1, 0, 0) + t\,(0, 1, 1), \qquad t \in \mathbb{R},
$$
es decir, la solución particular $(1, 0, 0)$ más las soluciones del sistema homogéneo. Geométricamente, $S_0$ es una recta que pasa por el origen y $S$ es la recta paralela a ella que pasa por $(1, 0, 0)$. En el plano ocurre lo mismo con una sola ecuación con dos incógnitas, como muestra la figura para $x - 2y = 2$.

::grafico{f="x/2-1;x/2" vettori="0,0,2,0,x₀;0,0,2,1,v" punti="2,0,pieno" etichette="3.4,0.3,S;-2.6,-0.75,S₀" xmin=-3 xmax=5 ymin=-3 ymax=2.5 uguale=1 titolo="Las soluciones de $x - 2y = 2$ (en color) forman la recta paralela a la de las soluciones de $x - 2y = 0$ (discontinua) que pasa por la solución particular $x_0 = (2, 0)$, de modo que $S = \{ (2, 0) + t\,(2, 1) : t \in \mathbb{R} \}$"}

:::

## Sistemas con un parámetro

:::osservazione{#discussione-con-parametro titolo="Discusión de un sistema con un parámetro"}
**Discutir** un sistema que depende de un parámetro real $k$ consiste en determinar, para cada valor de $k$, si el sistema es compatible, cuántas soluciones tiene y cuáles son. Para un sistema cuadrado de $n$ ecuaciones con $n$ incógnitas, el procedimiento consta de tres pasos.

- Se calcula $\det A$ en función de $k$ y se hallan sus ceros.
- Para los valores de $k$ que cumplen $\det A \neq 0$ se tiene $\operatorname{rk} A = \operatorname{rk}(A \mid b) = n$, por lo que el sistema es determinado. Se halla la solución mediante la regla de Cramer o el método de Gauss.
- Para cada valor que cumple $\det A = 0$, se sustituye el parámetro por ese valor en el sistema y se aplica el teorema de Rouché-Frobenius al sistema numérico resultante.

Si el sistema no es cuadrado, se calculan los rangos de $A$ y de $(A \mid b)$ en función de $k$ mediante el teorema de los menores orlados o la reducción a la forma escalonada.
:::

:::esempio{titolo="Discusión completa"}
$$
\begin{cases}
x + y + z = 1 \\[4pt]
-x + ky + z = 1 \\[4pt]
x + y + kz = 1
\end{cases}
\qquad
\det A =
\begin{vmatrix}
1 & 1 & 1 \\
-1 & k & 1 \\
1 & 1 & k
\end{vmatrix}
= (k^2 - 1) + (k + 1) + (-1 - k) = k^2 - 1
$$
El determinante se anula para $k = 1$ y para $k = -1$.

- Si $k \neq \pm 1$, el sistema es **determinado**. Al restar la primera ecuación de la tercera se obtiene $(k - 1) z = 0$, de donde $z = 0$, ya que $k \neq 1$. Al sumar las dos primeras queda $(k + 1) y = 2$. La solución es
$$
\left( \frac{k - 1}{k + 1}, \ \frac{2}{k + 1}, \ 0 \right).
$$
- Si $k = 1$, la tercera ecuación coincide con la primera. El menor $\begin{vmatrix} 1 & 1 \\ -1 & 1 \end{vmatrix} = 2$ es no nulo, por lo que $\operatorname{rk} A = \operatorname{rk} (A \mid b) = 2$ y hay $\infty^1$ soluciones. Al restar la segunda ecuación de la primera se obtiene $2x = 0$, de modo que las soluciones son $(0, \, 1 - t, \, t)$ con $t \in \mathbb{R}$.
- Si $k = -1$, las columnas de $y$ y de $z$ en las dos primeras filas dan el menor $\begin{vmatrix} 1 & 1 \\ -1 & 1 \end{vmatrix} = 2 \neq 0$, por lo que $\operatorname{rk} A = 2$. Al orlarlo en la matriz ampliada con la tercera fila y la columna de términos independientes se obtiene $\begin{vmatrix} 1 & 1 & 1 \\ -1 & 1 & 1 \\ 1 & -1 & 1 \end{vmatrix} = 4 \neq 0$. Por tanto, $\operatorname{rk} (A \mid b) = 3$ y el sistema es **incompatible**.
:::

:::attenzione
Durante la reducción, para dividir por una expresión que contiene el parámetro hay que exigir que sea distinta de cero y estudiar por separado los valores que la anulan. En el ejemplo anterior, de la ecuación $(k - 1) z = 0$ se deduce $z = 0$ solo para $k \neq 1$. Para $k = 1$ se convierte en $0 = 0$, que se cumple para todo $z$. De hecho, para $k = 1$ las soluciones admiten un valor arbitrario de $z = t$. Del mismo modo, $R_i \to (k - 1)\, R_i$ es una operación elemental solo para $k \neq 1$.
:::

:::osservazione{#sistemi-sovradeterminati titolo="Sistemas con más ecuaciones que incógnitas"}
Si el sistema tiene $n + 1$ ecuaciones con $n$ incógnitas, la matriz ampliada $(A \mid b)$ es cuadrada de orden $n + 1$, mientras que $\operatorname{rk} A \leq n$. Por tanto, si $\det (A \mid b) \neq 0$, se tiene $\operatorname{rk} (A \mid b) = n + 1 > \operatorname{rk} A$ y el sistema es incompatible. Así, la condición $\det (A \mid b) = 0$ es *necesaria* para la compatibilidad y hay que estudiar uno a uno los valores del parámetro que la satisfacen. Para el sistema formado por $x + y = 1$, $x - y = 3$ y $x + 2y = k$ se tiene
$$
\det (A \mid b) =
\begin{vmatrix}
1 & 1 & 1 \\
1 & -1 & 3 \\
1 & 2 & k
\end{vmatrix}
= -2k,
$$
por lo que el sistema solo puede ser compatible para $k = 0$. Para $k = 0$, las dos primeras ecuaciones dan $(2, -1)$, que también satisface la tercera, y como $\operatorname{rk} A = 2$, esta es la **única solución**.

::grafico{f="1-x;x-3;-x/2" punti="2,-1,pieno" etichette="-1.9,3.4,x + y = 1;3.9,0.25,x − y = 3;-1.9,1.4,x + 2y = 0" xmin=-2 xmax=5 ymin=-3.5 ymax=4 uguale=1 titolo="Para $k = 0$, las rectas $x + y = 1$, $x - y = 3$ y $x + 2y = 0$ pasan todas por $(2, -1)$. Para $k \neq 0$, la tercera recta no pasa por ese punto y el sistema es incompatible"}

:::
