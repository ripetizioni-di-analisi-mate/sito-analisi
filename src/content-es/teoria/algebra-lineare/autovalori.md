---
titolo: "Valores propios, vectores propios y diagonalización"
sommario: "Cómo calcular los valores propios y los subespacios propios de una matriz o de un endomorfismo, determinar cuándo una matriz es diagonalizable y construir la matriz diagonalizadora, con aplicaciones al cálculo de potencias y al estudio de matrices con parámetros."
---

## Valores propios y vectores propios

:::definizione{#autovalore-autovettore titolo="Valor propio y vector propio de un endomorfismo"}
Sea $V$ un espacio vectorial real y sea $f : V \to V$ una aplicación lineal, llamada **endomorfismo** de $V$. Un número $\lambda \in \mathbb{R}$ es un **valor propio** de $f$ si existe un vector $v \in V$ que satisface *simultáneamente* las dos condiciones
$$
\begin{cases}
v \neq 0 \\[4pt]
f(v) = \lambda v
\end{cases}
$$
y todo vector $v$ con estas dos propiedades se llama **vector propio** de $f$ asociado al valor propio $\lambda$. Por tanto, un vector propio es un vector no nulo que $f$ transforma en un múltiplo de sí mismo, de modo que la recta $\langle v \rangle$ es invariante. La condición $v \neq 0$ es necesaria en la definición, ya que $f(0) = 0 = \lambda \cdot 0$ para *todo* $\lambda$. El valor propio sí puede ser $0$, lo que ocurre exactamente cuando $\ker f$ contiene vectores no nulos.
:::

:::definizione{#autovalori-di-una-matrice titolo="Valor propio y vector propio de una matriz"}
Sea $A \in M_n(\mathbb{R})$. Un número $\lambda \in \mathbb{R}$ es un valor propio de $A$ si existe un vector columna $v \in \mathbb{R}^n$, con $v \neq 0$, tal que $Av = \lambda v$. En ese caso, $v$ se llama vector propio de $A$ asociado a $\lambda$. Es la definición anterior aplicada al endomorfismo $v \mapsto Av$ de $\mathbb{R}^n$. Para comprobar si un vector dado es un vector propio, se calcula $Av$ y se comprueba si es múltiplo de $v$. El coeficiente de proporcionalidad es el valor propio.
:::

:::esempio
Sean
$$
A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}, \qquad v = \begin{pmatrix} 1 \\ 1 \end{pmatrix}, \qquad w = \begin{pmatrix} 1 \\ 0 \end{pmatrix} .
$$
Como $Av = (5, 5) = 5v$, el vector $v$ es un **vector propio** de $A$ asociado al valor propio $5$. En cambio, $Aw = (4, 2)$ *no* es múltiplo de $w$ porque la segunda componente de $w$ es nula y la de $Aw$ no lo es. Por tanto, $w$ no es un vector propio.

::grafico{vettori="0,0,5,5;0,0,1,1;0,0,1,0,w;0,0,4,2" etichette="1.9,2.6,Av;0.3,0.6,v;2.6,0.8,Aw" segmenti="-0.6,-0.6,5.8,5.8" xmin=-0.8 xmax=6 ymin=-0.8 ymax=6 uguale=1 titolo="$Av = 5v$ permanece en la recta determinada por $v$ (discontinua), de modo que la dirección de $v$ es invariante. En cambio, $Aw = (4, 2)$ queda fuera de la recta determinada por $w$, el eje $x$"}

:::

## El polinomio característico

:::definizione{#polinomio-caratteristico titolo="Polinomio característico"}
Sea $A \in M_n(\mathbb{R})$. El **polinomio característico** de $A$ es
$$
p_A(\lambda) = \det(A - \lambda I_n) ,
$$
un polinomio de grado $n$ en la variable $\lambda$, con coeficiente principal $(-1)^n$. Se obtiene restando $\lambda$ a cada elemento de la diagonal principal y calculando el determinante con las reglas del tema de determinantes. Para $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ se obtiene $p_A(\lambda) = (4 - \lambda)(3 - \lambda) - 2 = \lambda^2 - 7\lambda + 10$.
:::

::::teorema{#autovalori-e-polinomio-caratteristico titolo="Los valores propios como raíces del polinomio característico"}
Sea $A \in M_n(\mathbb{R})$ y sea $\lambda_0 \in \mathbb{R}$. Entonces $\lambda_0$ es un valor propio de $A$ *si y solo si*
$$
p_A(\lambda_0) = \det(A - \lambda_0 I_n) = 0 .
$$
El teorema reduce la búsqueda de los valores propios a la resolución de una **ecuación polinómica** de grado $n$. Para la matriz del ejemplo anterior se tiene $\lambda^2 - 7\lambda + 10 = (\lambda - 2)(\lambda - 5)$, por lo que los valores propios son $2$ y $5$. Una matriz de orden $n$ tiene *a lo sumo* $n$ valores propios distintos, porque un polinomio de grado $n$ tiene como máximo $n$ raíces.

:::dimostrazione
La igualdad $Av = \lambda_0 v$ equivale a $Av - \lambda_0 I_n v = 0$, es decir, a $(A - \lambda_0 I_n)v = 0$. Por tanto, $\lambda_0$ es un valor propio si y solo si el sistema lineal homogéneo $(A - \lambda_0 I_n)v = 0$ tiene una solución $v \neq 0$. Como la matriz de coeficientes es cuadrada, por el criterio que se recuerda a continuación, esto ocurre si y solo si $\det(A - \lambda_0 I_n) = 0$.
:::
::::

:::richiamo{titolo="Sistemas homogéneos cuadrados"}
Si $M \in M_n(\mathbb{R})$, el sistema $Mx = 0$ tiene soluciones no nulas si y solo si $\det M = 0$.
:::

:::osservazione{#autovalori-di-matrici-triangolari titolo="Matrices triangulares y desarrollo por una fila"}
Si $A$ es triangular, en particular si es diagonal, también $A - \lambda I_n$ es triangular. Su determinante es el producto de los elementos de la diagonal, de modo que
$$
p_A(\lambda) = (a_{11} - \lambda)(a_{22} - \lambda) \cdots (a_{nn} - \lambda) .
$$
Por tanto, los valores propios de una **matriz triangular** son los elementos de su diagonal, cada uno contado tantas veces como aparezca. Para $\begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$ el único valor propio es $2$, con $p_A(\lambda) = (2 - \lambda)^2$. Cuando la matriz no es triangular pero tiene una fila o una columna en la que todos los elementos situados fuera de la diagonal son nulos, conviene calcular $\det(A - \lambda I_n)$ mediante el **desarrollo de Laplace** por esa fila o columna, ya que así se obtiene el polinomio parcialmente factorizado.
:::

:::teorema{#traccia-e-determinante titolo="Traza, determinante y valores propios"}
Sea $A \in M_n(\mathbb{R})$. El término independiente de $p_A$ es $p_A(0) = \det A$ y el coeficiente de $\lambda^{n-1}$ es $(-1)^{n-1} \operatorname{tr} A$. Por tanto, para $n = 2$ se tiene
$$
p_A(\lambda) = \lambda^2 - (\operatorname{tr} A)\, \lambda + \det A .
$$
Si $p_A$ tiene $n$ raíces reales $\lambda_1, \dots, \lambda_n$, contadas con su multiplicidad, entonces
$$
\begin{aligned}
\operatorname{tr} A &= \lambda_1 + \lambda_2 + \dots + \lambda_n \\[4pt]
\det A &= \lambda_1 \lambda_2 \cdots \lambda_n .
\end{aligned}
$$
La primera afirmación se deduce tomando $\lambda = 0$ y observando que, en el desarrollo de $\det(A - \lambda I_n)$, las potencias $\lambda^n$ y $\lambda^{n-1}$ proceden únicamente del producto de los elementos de la diagonal. La segunda se deduce comparando los coeficientes con los de $p_A(\lambda) = (\lambda_1 - \lambda) \cdots (\lambda_n - \lambda)$. Las dos igualdades permiten **comprobar los cálculos**. Para $\begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ se tiene $\operatorname{tr} A = 7 = 2 + 5$ y $\det A = 10 = 2 \cdot 5$. Como $\det A = p_A(0)$, la matriz $A$ es invertible si y solo si $0$ *no* es un valor propio de $A$.
:::

## Matrices semejantes y endomorfismos

::::teorema{#invarianza-per-similitudine titolo="Las matrices semejantes tienen el mismo polinomio característico"}
Sean $A, B \in M_n(\mathbb{R})$ semejantes, es decir, tales que $B = P^{-1} A P$ para alguna matriz invertible $P \in M_n(\mathbb{R})$. Entonces
$$
p_B(\lambda) = p_A(\lambda) ,
$$
por lo que $A$ y $B$ tienen los **mismos valores propios**, con la misma multiplicidad como raíces, la misma traza y el mismo determinante. El teorema permite definir el polinomio característico de un endomorfismo y ofrece una forma rápida de descartar que dos matrices sean semejantes. Si difieren en la traza, en el determinante o en los valores propios, las matrices no son semejantes.

:::dimostrazione
Como $P^{-1} I_n P = I_n$, se tiene $B - \lambda I_n = P^{-1} A P - \lambda P^{-1} I_n P = P^{-1}(A - \lambda I_n) P$. Por el **teorema de Binet**
$$
\det(B - \lambda I_n) = \det(P^{-1}) \det(A - \lambda I_n) \det P = \det(A - \lambda I_n) ,
$$
ya que $\det(P^{-1}) \det P = \det(P^{-1} P) = \det I_n = 1$.
:::
::::

:::richiamo{titolo="Teorema de Binet"}
Si $A, B \in M_n(\mathbb{R})$, entonces $\det(AB) = \det A \cdot \det B$.
:::

:::attenzione
El recíproco del teorema es falso. Dos matrices con el mismo polinomio característico pueden *no* ser semejantes. Las matrices $A = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$ y $2I_2$ tienen ambas polinomio característico $(2 - \lambda)^2$. Sin embargo, $P^{-1}(2I_2)P = 2I_2$ para toda matriz invertible $P$, de modo que la única matriz semejante a $2I_2$ es la propia $2I_2$ y $A$ **no es semejante** a $2I_2$.
:::

:::osservazione{#autovalori-di-un-endomorfismo titolo="Valores propios de un endomorfismo a partir de su matriz asociada"}
Sea $f : V \to V$ un endomorfismo de un espacio de dimensión $n$, sea $\mathcal{B}$ una base de $V$ y sea $A = M^{\mathcal{B}}_{\mathcal{B}}(f)$. Como la matriz asociada transforma las coordenadas de $v$ en las de $f(v)$, la igualdad $f(v) = \lambda v$ equivale a la igualdad $AX = \lambda X$ entre los vectores de coordenadas. Por tanto, los valores propios de $f$ son los **valores propios de la matriz asociada** $A$ y los vectores propios de $f$ son los vectores cuyas coordenadas son vectores propios de $A$. Al cambiar de base se obtiene una matriz semejante a $A$, como se vio en el tema de aplicaciones lineales, por lo que el polinomio característico $p_f = p_A$ *no* depende de la base elegida. En los espacios de polinomios o de matrices se elige la base más cómoda, por ejemplo, $\{1, x, x^2\}$ en $\mathbb{R}_2[x]$.
:::

:::esempio{titolo="La simetría respecto de la bisectriz"}
El endomorfismo $f(x, y) = (y, x)$ de $\mathbb{R}^2$ tiene matriz $A = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ respecto de la base canónica y cumple $p_A(\lambda) = \lambda^2 - 1$, de modo que sus valores propios son $1$ y $-1$. Se tiene $f(1, 1) = (1, 1)$ y $f(1, -1) = (-1, 1) = -(1, -1)$, por lo que los vectores de la bisectriz $y = x$ permanecen fijos y los de la recta $y = -x$ cambian de sentido. En términos geométricos, $f$ es la **simetría** respecto de la recta $y = x$.

::grafico{vettori="0,0,1.5,1.5;0,0,1.5,-1.5,w;0,0,-1.5,1.5,f(w)" etichette="0.55,0.35,u = f(u)" segmenti="-2.4,-2.4,2.4,2.4;-2.4,2.4,2.4,-2.4" xmin=-2.5 xmax=2.5 ymin=-2.2 ymax=2.2 uguale=1 titolo="En la simetría respecto de $y = x$, los vectores de la bisectriz permanecen fijos (valor propio $1$) y los de la recta $y = -x$ cambian de sentido (valor propio $-1$)"}

:::

## Subespacios propios

:::definizione{#autospazio titolo="Subespacio propio"}
Sea $A \in M_n(\mathbb{R})$ y sea $\lambda$ un valor propio de $A$. El **subespacio propio** asociado a $\lambda$ es
$$
V_\lambda = \{ v \in \mathbb{R}^n : Av = \lambda v \} = \ker(A - \lambda I_n) .
$$
Es un subespacio de $\mathbb{R}^n$ porque es el núcleo de una matriz y contiene todos los vectores propios asociados a $\lambda$ junto con el vector nulo. Como $\lambda$ es un valor propio, $V_\lambda$ contiene un vector no nulo y, por tanto, $\dim V_\lambda \geq 1$. Para un endomorfismo $f$ la definición es la misma, con $V_\lambda = \ker(f - \lambda \operatorname{id}_V)$.
:::

:::osservazione{#calcolo-degli-autospazi titolo="Cálculo de un subespacio propio"}
El subespacio propio $V_\lambda$ es el conjunto de soluciones del sistema homogéneo $(A - \lambda I_n)v = 0$. Por el **teorema de Rouché-Frobenius**, el sistema tiene $n - \operatorname{rk}(A - \lambda I_n)$ parámetros libres, por lo que
$$
\dim V_\lambda = n - \operatorname{rk}(A - \lambda I_n) .
$$
En la práctica, se escribe $A - \lambda I_n$ sustituyendo $\lambda$ por su valor numérico, se calcula el rango de la matriz, se resuelve el sistema y se escribe una base de $V_\lambda$. Como $\det(A - \lambda I_n) = 0$, el rango es *siempre* menor que $n$. Si al reducir la matriz a forma escalonada se obtiene rango $n$, el valor de $\lambda$ utilizado **no es un valor propio** y hay un error en el cálculo anterior.
:::

:::esempio{titolo="Subespacios propios de una matriz de orden 2"}
Para $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$, con valores propios $2$ y $5$, se tiene
$$
A - 2I_2 = \begin{pmatrix} 2 & 1 \\ 2 & 1 \end{pmatrix},
\qquad
A - 5I_2 = \begin{pmatrix} -1 & 1 \\ 2 & -2 \end{pmatrix} .
$$
Ambas matrices tienen rango $1$, de modo que ambos subespacios propios tienen dimensión $1$. El primer sistema se reduce a la ecuación $2x + y = 0$ y el segundo a la ecuación $x = y$, por lo que
$$
V_2 = \langle (1, -2) \rangle, \qquad V_5 = \langle (1, 1) \rangle .
$$
Los dos subespacios propios son **rectas que pasan por el origen** y, en cada una de ellas, $A$ actúa como una multiplicación por el escalar correspondiente.

::grafico{f="x;-2*x" vettori="0,0,1,1,u;0,0,1,-2,w" etichette="1.85,1.3,V₅ : y = x;-2.5,2.2,V₂ : y = −2x" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="Los subespacios propios $V_5$ y $V_2$ de $A$ son dos rectas que pasan por el origen, generadas por $u = (1, 1)$ y por $w = (1, -2)$"}

:::

## Multiplicidad algebraica y geométrica

:::definizione{#molteplicita titolo="Multiplicidad algebraica y geométrica"}
Sea $\lambda_0$ un valor propio de $A \in M_n(\mathbb{R})$.

- La **multiplicidad algebraica** $m_a(\lambda_0)$ es la multiplicidad de $\lambda_0$ como raíz de $p_A$, es decir, el mayor entero $m$ tal que $(\lambda - \lambda_0)^m$ divide a $p_A(\lambda)$.
- La **multiplicidad geométrica** $m_g(\lambda_0)$ es la dimensión del subespacio propio, $m_g(\lambda_0) = \dim V_{\lambda_0} = n - \operatorname{rk}(A - \lambda_0 I_n)$.

La primera se obtiene directamente de la factorización del polinomio característico y la segunda requiere calcular un rango. De la comparación entre ambas depende la diagonalizabilidad, como establece el criterio de diagonalizabilidad.
:::

::::teorema{#relazione-tra-molteplicita titolo="Relación entre las multiplicidades"}
Sea $\lambda_0$ un valor propio de $A \in M_n(\mathbb{R})$. Entonces
$$
1 \leq m_g(\lambda_0) \leq m_a(\lambda_0) .
$$
En particular, si $m_a(\lambda_0) = 1$, entonces $m_g(\lambda_0) = 1$ sin necesidad de hacer cálculos, por lo que *solo* hay que calcular el rango de $A - \lambda_0 I_n$ para los valores propios múltiples.

:::dimostrazione
Sea $g = m_g(\lambda_0)$. Se tiene $g \geq 1$ porque $V_{\lambda_0}$ contiene un vector no nulo. Sea $v_1, \dots, v_g$ una base de $V_{\lambda_0}$. Por el **teorema de extensión a una base**, existen $v_{g+1}, \dots, v_n$ tales que $v_1, \dots, v_n$ es una base de $\mathbb{R}^n$. La matriz $P$ cuyas columnas son estos vectores es invertible y satisface $Pe_j = v_j$, donde $e_j$ es el $j$-ésimo vector de la base canónica, por lo que $P^{-1} v_j = e_j$. Para $j \leq g$, la $j$-ésima columna de $P^{-1}AP$ es
$$
P^{-1} A v_j = P^{-1}(\lambda_0 v_j) = \lambda_0 e_j ,
$$
por lo que
$$
P^{-1} A P = \begin{pmatrix} \lambda_0 I_g & B \\ 0 & C \end{pmatrix}
$$
con $C \in M_{n-g}(\mathbb{R})$. Al desarrollar $\det(P^{-1}AP - \lambda I_n)$ por la primera columna mediante la regla de Laplace, aplicándola $g$ veces en total, se obtiene $(\lambda_0 - \lambda)^g \det(C - \lambda I_{n-g})$. Como $A$ y $P^{-1}AP$ son semejantes, tienen el mismo polinomio característico, de modo que $p_A(\lambda) = (\lambda_0 - \lambda)^g\, p_C(\lambda)$. Se deduce que $(\lambda - \lambda_0)^g$ divide a $p_A$, es decir, $m_a(\lambda_0) \geq g$.
:::
::::

:::richiamo{titolo="Teorema de extensión a una base"}
Si $v_1, \dots, v_g$ son vectores linealmente independientes de un espacio $V$ de dimensión $n$, existen $v_{g+1}, \dots, v_n \in V$ tales que $v_1, \dots, v_n$ es una base de $V$.
:::

:::esempio{titolo="Multiplicidades distintas"}
Para $A = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$ se tiene $p_A(\lambda) = (2 - \lambda)^2$, por lo que $m_a(2) = 2$. La matriz $A - 2I_2 = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ tiene rango $1$, de modo que $m_g(2) = 2 - 1 = 1$ y $V_2 = \langle (1, 0) \rangle$. Por tanto, la desigualdad $m_g \leq m_a$ puede ser **estricta**. Geométricamente, $A$ transforma $e_1 = (1, 0)$ en $(2, 0)$ y $e_2 = (0, 1)$ en $(1, 2)$. El eje $x$ es la *única* recta invariante que pasa por el origen.

::grafico{vettori="0,0,2,0,Ae₁;0,0,1,2,Ae₂;0,0,0,1,e₂" segmenti="-0.6,0,2.8,0" xmin=-0.8 xmax=3 ymin=-0.6 ymax=2.6 uguale=1 titolo="La matriz $A$ duplica los vectores del eje $x$ (subespacio propio $V_2$) y transforma $e_2$ en $(1, 2)$, que queda fuera de su recta"}

:::

## Independencia de los vectores propios

::::teorema{#autovettori-indipendenti titolo="Vectores propios asociados a valores propios distintos"}
Sea $A \in M_n(\mathbb{R})$ y sean $v_1, \dots, v_k$ vectores propios de $A$ asociados a valores propios $\lambda_1, \dots, \lambda_k$ distintos dos a dos. Entonces $v_1, \dots, v_k$ son **linealmente independientes**. El teorema garantiza que, al elegir un vector propio de cada uno de varios subespacios propios distintos, no se producen dependencias lineales. Este es el punto de partida del criterio de diagonalizabilidad.

:::dimostrazione
Se procede por inducción sobre $k$. Para $k = 1$, la afirmación es cierta porque $v_1 \neq 0$. Supongamos que se cumple para $k - 1$ vectores propios y consideremos la igualdad
$$
c_1 v_1 + c_2 v_2 + \dots + c_k v_k = 0 . \qquad (1)
$$
Al multiplicar (1) por la izquierda por $A$ y usar $Av_i = \lambda_i v_i$, se obtiene $c_1 \lambda_1 v_1 + \dots + c_k \lambda_k v_k = 0$. Si a esta igualdad le restamos (1) multiplicada por $\lambda_k$, obtenemos
$$
c_1 (\lambda_1 - \lambda_k) v_1 + \dots + c_{k-1} (\lambda_{k-1} - \lambda_k) v_{k-1} = 0 .
$$
Por la hipótesis de inducción, $v_1, \dots, v_{k-1}$ son independientes, de modo que $c_i (\lambda_i - \lambda_k) = 0$ para $i = 1, \dots, k-1$. Como los valores propios son distintos, $\lambda_i - \lambda_k \neq 0$, por lo que $c_i = 0$ para $i < k$. La igualdad (1) se reduce a $c_k v_k = 0$ y, dado que $v_k \neq 0$, también $c_k = 0$.
:::
::::

:::osservazione{#unione-di-basi-di-autospazi titolo="Unión de bases de subespacios propios"}
Sean $\lambda_1, \dots, \lambda_r$ los valores propios distintos de $A$ y elijamos una base de cada subespacio propio $V_{\lambda_i}$. Entonces la **unión de estas bases** es un conjunto de vectores linealmente independientes. En efecto, en una combinación lineal de todos estos vectores que sea igual a cero, agrupamos los términos correspondientes a cada valor propio en un vector $w_i \in V_{\lambda_i}$ y obtenemos $w_1 + \dots + w_r = 0$. Si algún $w_i$ fuera no nulo, los $w_i$ no nulos serían vectores propios asociados a valores propios distintos cuya suma sería nula, en contradicción con el teorema anterior. Por tanto, cada $w_i$ es nulo y, como $w_i$ es combinación lineal de los vectores de una base de $V_{\lambda_i}$, todos los coeficientes son nulos. En particular, la suma de los subespacios propios es directa y tiene dimensión $m_g(\lambda_1) + \dots + m_g(\lambda_r)$.
:::

## Diagonalizabilidad

:::definizione{#matrice-diagonalizzabile titolo="Matrices y endomorfismos diagonalizables"}
Una matriz $A \in M_n(\mathbb{R})$ es **diagonalizable** si es semejante a una matriz diagonal, es decir, si existen una matriz invertible $P \in M_n(\mathbb{R})$ y una matriz diagonal $D$ tales que
$$
P^{-1} A P = D .
$$
La matriz $P$ se llama **matriz diagonalizadora**. Un endomorfismo $f : V \to V$ es diagonalizable si existe una base de $V$ respecto de la cual la matriz asociada a $f$ es diagonal. Una matriz diagonal representa un endomorfismo que estira o contrae cada eje coordenado o invierte su sentido sin mezclar las coordenadas. Diagonalizar consiste en encontrar ejes con esta propiedad.
:::

::::teorema{#base-di-autovettori titolo="Diagonalizabilidad y bases de vectores propios"}
Sea $A \in M_n(\mathbb{R})$. Entonces $A$ es diagonalizable si y solo si existe una **base de vectores propios** de $A$ en $\mathbb{R}^n$. En tal caso, si $v_1, \dots, v_n$ es una base de este tipo con $Av_j = \lambda_j v_j$, la matriz $P$ de columnas $v_1, \dots, v_n$ satisface
$$
P^{-1} A P = D = \begin{pmatrix} \lambda_1 & & \\ & \ddots & \\ & & \lambda_n \end{pmatrix} .
$$
El teorema indica cómo construir $P$ y $D$. Las columnas de $P$ son vectores propios y los elementos de la diagonal de $D$ son los valores propios correspondientes, en el mismo orden.

:::dimostrazione
Sea $P$ una matriz invertible de columnas $v_1, \dots, v_n$ y sea $D$ una matriz diagonal con elementos $d_1, \dots, d_n$ en la diagonal. La igualdad $P^{-1}AP = D$ equivale a $AP = PD$. La $j$-ésima columna de $AP$ es $Av_j$ y la $j$-ésima columna de $PD$ es $d_j v_j$, por lo que $AP = PD$ si y solo si $Av_j = d_j v_j$ para todo $j$. Las columnas de una matriz invertible son no nulas y forman una base de $\mathbb{R}^n$. Por tanto, $A$ es diagonalizable si y solo si existe una base $v_1, \dots, v_n$ con $Av_j = d_j v_j$, es decir, una base de vectores propios.
:::
::::

::::teorema{#criterio-di-diagonalizzabilita titolo="Criterio de diagonalizabilidad"}
Sea $A \in M_n(\mathbb{R})$. Entonces $A$ es diagonalizable si y solo si se cumplen las dos condiciones siguientes.
$$
\begin{cases}
p_A \text{ tiene } n \text{ raíces reales, contadas con su multiplicidad} \\[4pt]
m_g(\lambda) = m_a(\lambda) \text{ para cada valor propio } \lambda
\end{cases}
$$
El criterio se aplica en dos pasos. Primero se factoriza el polinomio característico. Si hay raíces no reales, la matriz **no es diagonalizable**. Después, para cada valor propio con $m_a \geq 2$, se calcula el rango de $A - \lambda I_n$. Los valores propios simples no requieren comprobaciones porque para ellos se cumple $m_g = m_a = 1$.

:::dimostrazione
Supongamos que $P^{-1}AP = D$, donde $D$ es una matriz diagonal con elementos $d_1, \dots, d_n$ en la diagonal. Las matrices $A$ y $D$ son semejantes, de modo que $p_A(\lambda) = p_D(\lambda) = (d_1 - \lambda) \cdots (d_n - \lambda)$, polinomio que tiene $n$ raíces reales. Para un valor propio $\lambda_0$, la multiplicidad $m_a(\lambda_0)$ es el número de índices $j$ tales que $d_j = \lambda_0$. Las columnas de $P$ con esos índices son vectores propios asociados a $\lambda_0$ y son independientes por ser columnas de una matriz invertible. Por tanto, $m_g(\lambda_0) \geq m_a(\lambda_0)$ y de la relación entre las multiplicidades se deduce la igualdad.

Recíprocamente, sean $\lambda_1, \dots, \lambda_r$ los valores propios distintos. Como $p_A$ tiene $n$ raíces reales, se cumple $m_a(\lambda_1) + \dots + m_a(\lambda_r) = n$ y, por la segunda condición, también $m_g(\lambda_1) + \dots + m_g(\lambda_r) = n$. Por la observación sobre la unión de bases de subespacios propios, la unión de las bases de los subespacios propios consta de $n$ vectores linealmente independientes. Por tanto, es una base de $\mathbb{R}^n$ formada por vectores propios y, por el teorema anterior, $A$ es diagonalizable.
:::
::::

:::teorema{#autovalori-distinti titolo="Valores propios reales distintos"}
Sea $A \in M_n(\mathbb{R})$ con $n$ valores propios reales distintos dos a dos. Entonces $A$ es **diagonalizable**. En efecto, para cada valor propio se tiene $m_a = 1$, por lo que $m_g = 1$ y se cumplen las dos condiciones del criterio. La condición es *suficiente* pero no *necesaria*, pues la matriz $I_n$ es diagonal y su único valor propio es $1$.
:::

:::attenzione
Una matriz real con valores propios no reales no es diagonalizable sobre $\mathbb{R}$. Para $A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, que representa un giro de un ángulo recto, se tiene $p_A(\lambda) = \lambda^2 + 1$, que carece de raíces reales. Ninguna recta que pase por el origen es invariante, por lo que **no existen vectores propios** en $\mathbb{R}^2$.

::grafico{vettori="0,0,2,1,v;0,0,-1,2,Av" segmenti="-2.6,-1.3,2.6,1.3" xmin=-2.6 xmax=2.6 ymin=-1.6 ymax=2.6 uguale=1 titolo="El giro de un ángulo recto transforma $v = (2, 1)$ en $Av = (-1, 2)$, ortogonal a la recta determinada por $v$ (discontinua). Lo mismo ocurre con cualquier vector no nulo"}

:::

:::osservazione{#matrici-simmetriche-diagonalizzabili titolo="Matrices simétricas"}
Toda **matriz simétrica** real es diagonalizable y se puede elegir una matriz diagonalizadora con columnas ortonormales. Este resultado es el teorema espectral, que se estudia en el tema sobre el producto escalar y el teorema espectral. En los ejercicios permite afirmar que una matriz simétrica es diagonalizable sin calcular los rangos.
:::

## La matriz diagonalizadora y las potencias

:::osservazione{#procedura-di-diagonalizzazione titolo="Procedimiento de diagonalización"}
Para determinar si $A \in M_n(\mathbb{R})$ es diagonalizable y, en caso afirmativo, hallar $P$ y $D$, se siguen tres pasos.

- Se calcula y se factoriza $p_A(\lambda)$. Si tiene raíces no reales, $A$ no es diagonalizable.
- Para cada valor propio $\lambda$ con $m_a(\lambda) \geq 2$ se calcula $m_g(\lambda) = n - \operatorname{rk}(A - \lambda I_n)$. Si para algún valor propio se cumple $m_g < m_a$, la matriz $A$ no es diagonalizable.
- Si todas las comprobaciones dan resultado positivo, se halla una base de cada subespacio propio, se colocan los vectores como columnas de $P$ y se escriben los valores propios correspondientes en la diagonal de $D$, en el mismo orden.

La matriz $P$ *no* es única. Cada vector propio se puede multiplicar por un escalar no nulo y se puede cambiar el orden de las columnas, siempre que se reordene $D$ de la misma manera. Para comprobar el resultado conviene verificar la igualdad $AP = PD$, que evita calcular $P^{-1}$.
:::

:::esempio{titolo="Una matriz de orden 3 con un valor propio doble"}
Sea
$$
A = \begin{pmatrix} 3 & 1 & 1 \\ 0 & 2 & 0 \\ 0 & 0 & 2 \end{pmatrix} .
$$
La matriz es triangular, por lo que $p_A(\lambda) = (3 - \lambda)(2 - \lambda)^2$, con $m_a(3) = 1$ y $m_a(2) = 2$. Para el valor propio doble, la matriz
$$
A - 2I_3 = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}
$$
tiene rango $1$, por lo que $m_g(2) = 3 - 1 = 2 = m_a(2)$ y $A$ es **diagonalizable**. El subespacio propio $V_2$ es el plano $x + y + z = 0$, con base $(1, -1, 0)$, $(1, 0, -1)$. Para $\lambda = 3$, el sistema $(A - 3I_3)v = 0$ da $y = 0$ y $z = 0$, de modo que $V_3 = \langle (1, 0, 0) \rangle$. De aquí se deduce que
$$
P = \begin{pmatrix} 1 & 1 & 1 \\ 0 & -1 & 0 \\ 0 & 0 & -1 \end{pmatrix},
\qquad
D = \begin{pmatrix} 3 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 2 \end{pmatrix} .
$$
:::

:::teorema{#potenze-di-matrici-diagonalizzabili titolo="Potencias de una matriz diagonalizable"}
Sea $A \in M_n(\mathbb{R})$ diagonalizable, con $P^{-1}AP = D$ y con $D$ diagonal de elementos $\lambda_1, \dots, \lambda_n$. Entonces, para todo entero $k \geq 1$,
$$
A^k = P D^k P^{-1},
\qquad
D^k = \begin{pmatrix} \lambda_1^k & & \\ & \ddots & \\ & & \lambda_n^k \end{pmatrix} .
$$
En efecto, $A = PDP^{-1}$ y en el producto $A^k = (PDP^{-1})(PDP^{-1}) \cdots (PDP^{-1})$ cada factor interno $P^{-1}P$ es igual a $I_n$, de modo que queda $PD^kP^{-1}$. Para calcular la potencia de una matriz diagonal se elevan a esa potencia los elementos de la diagonal. El cálculo de $A^k$ para un $k$ cualquiera, que mediante productos de filas por columnas requeriría $k - 1$ multiplicaciones, se reduce así a **dos productos de matrices**.
:::

:::esempio{titolo="Potencia de una matriz de orden 2"}
Para $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$, los subespacios propios son $V_2 = \langle (1, -2) \rangle$ y $V_5 = \langle (1, 1) \rangle$, por lo que
$$
P = \begin{pmatrix} 1 & 1 \\ -2 & 1 \end{pmatrix},
\qquad
P^{-1} = \frac{1}{3} \begin{pmatrix} 1 & -1 \\ 2 & 1 \end{pmatrix},
\qquad
D = \begin{pmatrix} 2 & 0 \\ 0 & 5 \end{pmatrix} .
$$
El producto $P D^k P^{-1}$ da
$$
A^k = \frac{1}{3} \begin{pmatrix} 2^k + 2 \cdot 5^k & 5^k - 2^k \\ 2 \cdot 5^k - 2^{k+1} & 2^{k+1} + 5^k \end{pmatrix} .
$$
Para $k = 1$ se vuelve a obtener $A$, lo que confirma el cálculo.
:::

## Matrices con un parámetro

:::osservazione{#matrici-con-parametro titolo="Diagonalizabilidad en función de un parámetro"}
Cuando $A$ depende de un parámetro real $k$, se estudia la diagonalizabilidad aplicando el **criterio de diagonalizabilidad** y distinguiendo varios casos.

- Se calcula $p_A(\lambda)$ y se intenta factorizarlo tratando $k$ como una constante. A menudo, el desarrollo de Laplace por una fila con muchos ceros permite aislar de inmediato un factor.
- Se determinan los valores de $k$ para los que hay raíces no reales, en cuyo caso la matriz no es diagonalizable, y aquellos para los que coinciden dos valores propios.
- Para los valores de $k$ que dan lugar a valores propios reales y distintos, la matriz es diagonalizable.
- Para cada valor de $k$ que da lugar a un valor propio múltiple, se sustituye $k$ en la matriz y se calcula $m_g$ a partir del rango.

Incluso cuando los valores propios no dependen de $k$, el rango de $A - \lambda I_n$ puede depender de $k$. En ese caso, *solo* hay que determinar el valor de $m_g$.
:::

:::esempio{titolo="Un parámetro fuera de la diagonal"}
Sea
$$
A = \begin{pmatrix} 2 & 0 & k \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}, \qquad k \in \mathbb{R} .
$$
La matriz es triangular, de modo que para todo $k$ los valores propios son $1$, simple, y $2$, con $m_a(2) = 2$. Se tiene
$$
A - 2I_3 = \begin{pmatrix} 0 & 0 & k \\ 0 & -1 & 0 \\ 0 & 0 & 0 \end{pmatrix} .
$$
Si $k \neq 0$, las dos primeras filas son independientes, de modo que el rango es $2$, $m_g(2) = 1 < 2$ y $A$ no es diagonalizable. Si $k = 0$, el rango es $1$, por lo que $m_g(2) = 2$ y $A$, que en este caso ya es diagonal, es diagonalizable. En conclusión, $A$ es **diagonalizable si y solo si** $k = 0$.
:::
