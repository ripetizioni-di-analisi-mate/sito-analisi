---
titolo: "Cónicas y cuádricas"
sommario: "Cómo escribir la matriz de una cónica o de una cuádrica, clasificarla mediante sus invariantes y reducirla a la forma canónica con una rotación y una traslación a partir de los valores propios y los vectores propios."
---

## Elipse, hipérbola y parábola

:::definizione{#conica titolo="Cónica"}
Una **cónica** es el conjunto de puntos $(x, y)$ del plano que satisfacen una ecuación de segundo grado
$$
a_{11}x^2 + 2a_{12}xy + a_{22}y^2 + 2a_{13}x + 2a_{23}y + a_{33} = 0 ,
$$
con coeficientes reales, donde $a_{11}$, $a_{12}$ y $a_{22}$ no son todos nulos. Los factores $2$ que preceden a los términos mixtos y lineales permiten escribir la matriz asociada sin fracciones. El objetivo de este tema es reconocer a partir de la ecuación *qué* curva se tiene y *dónde* se encuentra. Para ello, se lleva la ecuación a una de las siguientes formas canónicas mediante un cambio de coordenadas.
:::

:::osservazione{#forme-canoniche-coniche titolo="Las formas canónicas"}
En un sistema de referencia adecuado, las cónicas no degeneradas tienen una de las siguientes ecuaciones, ya conocidas por la geometría analítica de la enseñanza secundaria.

- La **elipse** de ecuación $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ con $a \geq b > 0$ es el lugar geométrico de los puntos cuya suma de distancias a los focos $(\pm c, 0)$ es igual a $2a$, donde $c^2 = a^2 - b^2$. Los números $a$ y $b$ son las longitudes de los semiejes. Para $a = b$ se obtiene la circunferencia.
- La **hipérbola** de ecuación $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$ con $a, b > 0$ es el lugar geométrico de los puntos para los que la diferencia de las distancias a los focos $(\pm c, 0)$ es igual a $2a$ en valor absoluto, donde $c^2 = a^2 + b^2$. Las asíntotas son las rectas $y = \pm \dfrac{b}{a}\, x$.
- La **parábola** de ecuación $y^2 = 2px$ con $p > 0$ es el lugar geométrico de los puntos equidistantes del foco $\left( \dfrac{p}{2}, 0 \right)$ y de la directriz $x = -\dfrac{p}{2}$.

En la forma canónica, los ejes de simetría que se deducen de estas ecuaciones coinciden con ejes de coordenadas. En la elipse y en la hipérbola, el origen es el centro de simetría.

::grafico{curve="3*cos(t),2*sin(t),0,6.29" punti="2.236,0,pieno,F₁;-2.236,0,pieno,F₂" xmin=-4 xmax=4 ymin=-3 ymax=3 uguale=1 titolo="La elipse $\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1$, con semiejes $3$ y $2$ y focos $(\pm\sqrt{5}, 0)$"}

::grafico{curve="2/cos(t),tan(t),-1.5,4.65" segmenti="-5,-2.5,5,2.5;-5,2.5,5,-2.5" punti="2.236,0,pieno,F₁;-2.236,0,pieno,F₂" xmin=-5 xmax=5 ymin=-3 ymax=3 uguale=1 titolo="La hipérbola $\dfrac{x^2}{4} - y^2 = 1$, con focos $(\pm\sqrt{5}, 0)$ y asíntotas $y = \pm\dfrac{x}{2}$ (en línea discontinua)"}

::grafico{curve="t^2/4,t,-4,4" asintoti="x=-1" punti="1,0,pieno,F" xmin=-2 xmax=5 ymin=-4 ymax=4 uguale=1 titolo="La parábola $y^2 = 4x$, es decir, $p = 2$, con foco $(1, 0)$ y directriz $x = -1$ (en línea discontinua)"}

:::

## La matriz asociada a una cónica

:::definizione{#matrice-associata-conica titolo="Matriz asociada a una cónica"}
La **matriz asociada** a la cónica de ecuación $a_{11}x^2 + 2a_{12}xy + a_{22}y^2 + 2a_{13}x + 2a_{23}y + a_{33} = 0$ es la matriz simétrica de orden $3$
$$
A = \begin{pmatrix}
a_{11} & a_{12} & a_{13} \\
a_{12} & a_{22} & a_{23} \\
a_{13} & a_{23} & a_{33}
\end{pmatrix} ,
\qquad
A_0 = \begin{pmatrix}
a_{11} & a_{12} \\
a_{12} & a_{22}
\end{pmatrix} ,
$$
donde $A_0$ es el bloque $2 \times 2$ de la parte superior izquierda, que solo contiene los coeficientes de los términos de segundo grado. Mediante el producto de filas por columnas, la ecuación de la cónica se escribe
$$
\begin{pmatrix} x & y & 1 \end{pmatrix} A \begin{pmatrix} x \\ y \\ 1 \end{pmatrix} = 0 ,
$$
y esta expresión permite tratar los cambios de coordenadas como productos de matrices. En la matriz aparece la *mitad* de cada uno de los coeficientes de $xy$, de $x$ y de $y$.
:::

:::esempio
Para la cónica $2x^2 - 4xy + 5y^2 + 2x - 6y + 1 = 0$ se tiene $a_{12} = -2$, $a_{13} = 1$, $a_{23} = -3$, por lo que
$$
A = \begin{pmatrix}
2 & -2 & 1 \\
-2 & 5 & -3 \\
1 & -3 & 1
\end{pmatrix} ,
\qquad
A_0 = \begin{pmatrix}
2 & -2 \\
-2 & 5
\end{pmatrix} .
$$
Al desarrollar el producto $\begin{pmatrix} x & y & 1 \end{pmatrix} A \begin{pmatrix} x & y & 1 \end{pmatrix}^T$ se recupera la ecuación inicial. Esta es la forma más rápida de comprobar que se ha escrito correctamente la matriz.
:::

## Rotaciones, traslaciones e invariantes

:::definizione{#rototraslazione titolo="Composición de una rotación y una traslación"}
Una **rotación seguida de una traslación** en el plano es un cambio de coordenadas de la forma
$$
\begin{pmatrix} x \\ y \end{pmatrix} = R \begin{pmatrix} X \\ Y \end{pmatrix} + \begin{pmatrix} x_0 \\ y_0 \end{pmatrix} ,
$$
con $R \in M_2(\mathbb{R})$ ortogonal ($R^T R = I_2$) y $\det R = 1$. Las columnas de $R$ son los vectores unitarios de los nuevos ejes $X$ y $Y$, y el punto $(x_0, y_0)$ es el nuevo origen. La composición de una rotación y una traslación conserva las distancias y los ángulos, por lo que transforma una curva en otra **congruente** con ella. La forma de la cónica se mantiene y solo cambia la ecuación que la describe.
:::

:::osservazione{#matrice-dopo-rototraslazione titolo="La matriz tras una rotación y una traslación"}
Escribamos $A$ y la matriz del cambio de coordenadas por bloques, con $b = \begin{pmatrix} a_{13} \\ a_{23} \end{pmatrix}$ y $c = \begin{pmatrix} x_0 \\ y_0 \end{pmatrix}$.
$$
A = \begin{pmatrix} A_0 & b \\ b^T & a_{33} \end{pmatrix} ,
\qquad
T = \begin{pmatrix} R & c \\ 0 & 1 \end{pmatrix} ,
\qquad
\begin{pmatrix} x \\ y \\ 1 \end{pmatrix} = T \begin{pmatrix} X \\ Y \\ 1 \end{pmatrix} .
$$
Al sustituir en la expresión matricial de la ecuación se obtiene la matriz $A' = T^T A T$ de la cónica en las nuevas coordenadas. El cálculo por bloques da
$$
A' = \begin{pmatrix} R^T A_0 R & R^T (A_0 c + b) \\ (A_0 c + b)^T R & f(x_0, y_0) \end{pmatrix} ,
$$
donde $f(x, y)$ denota el primer miembro de la ecuación de la cónica. La fórmula muestra por separado el efecto de las dos transformaciones. La rotación $R$ actúa sobre el bloque $A_0$ y la traslación $c$ modifica los términos lineales y el término independiente.
:::

::::teorema{#invarianti-ortogonali titolo="Invariantes ortogonales"}
Sea $A$ la matriz de una cónica y sea $A'$ la matriz de la misma cónica tras una rotación y una traslación. Entonces
$$
\begin{cases}
\det A' = \det A \\[4pt]
\det A'_0 = \det A_0 \\[4pt]
\operatorname{tr} A'_0 = \operatorname{tr} A_0
\end{cases}
$$
Los tres números $I_3 = \det A$, $I_2 = \det A_0$ y $I_1 = \operatorname{tr} A_0$ se llaman **invariantes ortogonales** de la cónica. Como son independientes del sistema de referencia, se pueden calcular a partir de la ecuación dada y comparar con los de la forma canónica. En esta comparación se basan la clasificación y el cálculo directo de la forma canónica.

:::dimostrazione
La matriz $T$ es triangular por bloques, por lo que $\det T = \det R \cdot 1 = 1$. Por el **teorema de Binet**,
$$
\det A' = \det T^T \cdot \det A \cdot \det T = \det A .
$$
El bloque $2 \times 2$ de $A'$ es $A'_0 = R^T A_0 R$. Como $R$ es ortogonal, se tiene $R^T = R^{-1}$, por lo que $A'_0 = R^{-1} A_0 R$ es semejante a $A_0$. Las matrices semejantes tienen el mismo polinomio característico y, por tanto, el mismo determinante y la misma traza.
:::
::::

:::richiamo{titolo="Teorema de Binet"}
Si $A, B \in M_n(\mathbb{R})$, entonces $\det(AB) = \det A \cdot \det B$.
:::

:::richiamo{titolo="Matrices semejantes"}
Si $B = P^{-1} A P$ con $P$ invertible, entonces $p_B(\lambda) = p_A(\lambda)$, por lo que $\det B = \det A$ y $\operatorname{tr} B = \operatorname{tr} A$.
:::

## Reducción a la forma canónica

::::teorema{#forma-canonica-a-centro titolo="Forma canónica de las cónicas con centro"}
Dada una cónica con invariantes $I_3$ y $I_2 \neq 0$, sean $\lambda_1, \lambda_2$ los valores propios de $A_0$. Entonces existe una rotación seguida de una traslación que transforma la ecuación de la cónica en
$$
\lambda_1 X^2 + \lambda_2 Y^2 + \frac{I_3}{I_2} = 0 .
$$
Las columnas de la matriz de rotación son vectores propios de $A_0$ de norma $1$. La traslación lleva el origen al punto $(x_0, y_0)$ que satisface $A_0 c = -b$, llamado **centro** de la cónica. El teorema permite obtener la forma canónica calculando únicamente los invariantes y los valores propios, sin efectuar la sustitución.

:::dimostrazione
La matriz $A_0$ es simétrica, por lo que, según el **teorema espectral**, existe una base ortonormal de $\mathbb{R}^2$ formada por vectores propios $u_1, u_2$ de $A_0$ correspondientes a $\lambda_1$ y $\lambda_2$. La matriz $R$ cuyas columnas son $u_1$ y $u_2$ es ortogonal y su determinante vale $\pm 1$. Si vale $-1$, se sustituye $u_2$ por $-u_2$, que también es un vector propio. Entonces $R^T A_0 R$ es la matriz diagonal con elementos $\lambda_1$ y $\lambda_2$.

Como $\det A_0 = I_2 \neq 0$, el sistema $A_0 c = -b$ tiene una única solución $c$. Al elegir así $R$ y $c$, la fórmula de la matriz tras una rotación y una traslación da
$$
A' = \begin{pmatrix}
\lambda_1 & 0 & 0 \\
0 & \lambda_2 & 0 \\
0 & 0 & f(x_0, y_0)
\end{pmatrix} ,
$$
por lo que la ecuación en las nuevas coordenadas es $\lambda_1 X^2 + \lambda_2 Y^2 + f(x_0, y_0) = 0$. Por la invariancia del determinante, $I_3 = \det A' = \lambda_1 \lambda_2\, f(x_0, y_0) = I_2\, f(x_0, y_0)$, de modo que $f(x_0, y_0) = \dfrac{I_3}{I_2}$.
:::
::::

:::richiamo{titolo="Teorema espectral"}
Si $A_0 \in M_n(\mathbb{R})$ es simétrica, existe una base ortonormal de $\mathbb{R}^n$ formada por vectores propios de $A_0$. La matriz $R$ que tiene estos vectores como columnas es ortogonal y $R^T A_0 R$ es diagonal.
:::

::::teorema{#forma-canonica-parabola titolo="Forma canónica de la parábola"}
Consideremos una cónica con $I_2 = 0$ y $I_3 \neq 0$. Entonces $I_1 \neq 0$ y existe una rotación seguida de una traslación que transforma la ecuación en
$$
Y^2 = 2pX ,
\qquad
p = \sqrt{-\frac{I_3}{I_1^3}} ,
$$
es decir, la cónica es una **parábola**. El parámetro $p$ se deduce únicamente de los invariantes. Para determinar la posición del vértice y del eje se necesita el cálculo en coordenadas que se describe en la sección sobre la parábola.

:::dimostrazione
Como $\det A_0 = 0$ y $A_0$ no es nula, los valores propios de $A_0$ son $0$ y $I_1 \neq 0$. Una rotación cuya matriz tiene por columnas los vectores $u_1 \in V_0$ y $u_2 \in V_{I_1}$ de norma $1$ lleva la ecuación a la forma $I_1 Y^2 + 2\beta X + 2\gamma Y + \delta = 0$, con matriz
$$
\begin{pmatrix}
0 & 0 & \beta \\
0 & I_1 & \gamma \\
\beta & \gamma & \delta
\end{pmatrix} ,
\qquad
\det = -I_1 \beta^2 .
$$
Por la invariancia, $-I_1\beta^2 = I_3 \neq 0$, de modo que $\beta \neq 0$ y $\beta^2 = -\dfrac{I_3}{I_1}$. Al completar el cuadrado en $Y$ y sacar factor común $2\beta$ en los términos restantes, una traslación lleva la ecuación a $I_1 Y^2 + 2\beta X = 0$, es decir, $Y^2 = -\dfrac{2\beta}{I_1}\, X$. Si es necesario, se efectúa un giro de un ángulo llano, que cambia el signo de $X$ y de $Y$. Así, el coeficiente es positivo y vale
$$
2p = \frac{2|\beta|}{|I_1|} ,
\qquad
p = \frac{1}{|I_1|} \sqrt{-\frac{I_3}{I_1}} = \sqrt{-\frac{I_3}{I_1^3}} .
$$
:::
::::

:::osservazione{#procedura-riduzione titolo="Procedimiento de reducción"}
Para reducir una cónica a la forma canónica y dibujarla en el plano original, se siguen estos pasos.

- Se escriben $A$ y $A_0$ y se calculan $I_1$, $I_2$, $I_3$.
- Se calculan los valores propios de $A_0$ y, para cada uno, un vector propio de norma $1$. Con estos vectores se forma $R$, con $\det R = 1$.
- Si $I_2 \neq 0$, se resuelve el sistema que determina el centro y se escribe $\lambda_1 X^2 + \lambda_2 Y^2 + \dfrac{I_3}{I_2} = 0$. Al dividir entre $-\dfrac{I_3}{I_2}$ se identifican los semiejes.
- Si $I_2 = 0$, se escribe $Y^2 = 2pX$ y se determinan el eje y el vértice.

El nuevo eje $X$ es la recta que pasa por el centro (o por el vértice) y tiene la dirección de $u_1$. El nuevo eje $Y$ tiene la dirección de $u_2$.
:::

:::esempio{titolo="Una elipse girada y trasladada"}
Sea $5x^2 - 4xy + 8y^2 - 2x - 28y - 7 = 0$. Se tiene
$$
A = \begin{pmatrix}
5 & -2 & -1 \\
-2 & 8 & -14 \\
-1 & -14 & -7
\end{pmatrix} ,
\qquad
I_3 = -1296 ,
\qquad
I_2 = 36 ,
\qquad
I_1 = 13 .
$$
El polinomio característico de $A_0$ es $\lambda^2 - 13\lambda + 36 = (\lambda - 4)(\lambda - 9)$ y los subespacios propios son $V_4 = \langle (2, 1) \rangle$ y $V_9 = \langle (-1, 2) \rangle$. El sistema que determina el centro, $5x - 2y - 1 = 0$, $-2x + 8y - 14 = 0$, da $(1, 2)$ y se tiene $\dfrac{I_3}{I_2} = -36$. Por tanto, el cambio de coordenadas por rotación y traslación
$$
\begin{pmatrix} x \\ y \end{pmatrix}
= \frac{1}{\sqrt{5}} \begin{pmatrix} 2 & -1 \\ 1 & 2 \end{pmatrix} \begin{pmatrix} X \\ Y \end{pmatrix}
+ \begin{pmatrix} 1 \\ 2 \end{pmatrix}
$$
lleva la cónica a $4X^2 + 9Y^2 = 36$, es decir, a la **elipse** $\dfrac{X^2}{9} + \dfrac{Y^2}{4} = 1$, con semieje mayor $3$ sobre la recta $x - 2y + 3 = 0$ y semieje menor $2$ sobre la recta $2x + y - 4 = 0$.

::grafico{curve="1+(6*cos(t)-2*sin(t))/sqrt(5),2+(3*cos(t)+4*sin(t))/sqrt(5),0,6.29" segmenti="-2.13,0.43,4.13,3.57;0.105,3.79,1.895,0.21" vettori="1,2,1.894,2.447;1,2,0.553,2.894" etichette="1.55,1.95,u₁;0.3,2.45,u₂" punti="1,2,pieno" xmin=-2.5 xmax=4.5 ymin=-1 ymax=5 uguale=1 titolo="La elipse $5x^2 - 4xy + 8y^2 - 2x - 28y - 7 = 0$, con centro $(1, 2)$ y ejes de simetría (en línea discontinua) en las direcciones de los vectores propios $u_1 = \dfrac{(2, 1)}{\sqrt{5}}$ y $u_2 = \dfrac{(-1, 2)}{\sqrt{5}}$"}

:::

## Clasificación de las cónicas

:::definizione{#conica-degenere titolo="Cónica degenerada"}
Una cónica se llama **degenerada** si $I_3 = \det A = 0$ y **no degenerada** si $\det A \neq 0$. Las cónicas degeneradas son uniones de dos rectas, reales o complejas. Las no degeneradas son elipses, hipérbolas y parábolas. Por tanto, el determinante de la matriz $3 \times 3$ es el primer número que se debe calcular.
:::

::::teorema{#classificazione-coniche titolo="Clasificación de las cónicas no degeneradas"}
Consideremos una cónica con $I_3 \neq 0$.

- Si $I_2 > 0$, la cónica es una **elipse**, real si $I_1 \cdot I_3 < 0$ e imaginaria (sin puntos reales) si $I_1 \cdot I_3 > 0$.
- Si $I_2 < 0$, la cónica es una **hipérbola**.
- Si $I_2 = 0$, la cónica es una **parábola**.

El criterio solo utiliza los determinantes y la traza, por lo que permite identificar la cónica sin reducirla. Para $2x^2 - 4xy + 5y^2 + 2x - 6y + 1 = 0$ se tiene $I_3 = -5$, $I_2 = 6 > 0$ y $I_1 \cdot I_3 = 7 \cdot (-5) < 0$, de modo que la cónica es una **elipse real**.

:::dimostrazione
Si $I_2 \neq 0$, por la forma canónica de las cónicas con centro, la ecuación de la cónica es $\lambda_1 X^2 + \lambda_2 Y^2 = -\dfrac{I_3}{I_2}$, con $\lambda_1 \lambda_2 = I_2$ y con el segundo miembro distinto de cero.

Si $I_2 > 0$, los valores propios tienen el mismo signo, que es el de su suma $I_1$. Por tanto, el primer miembro tiene el signo de $I_1$ o es nulo. Hay puntos reales si y solo si $-\dfrac{I_3}{I_2}$ tiene el signo de $I_1$, es decir, dado que $I_2 > 0$, si y solo si $I_1 I_3 < 0$. En este caso, al dividir entre el segundo miembro se obtiene $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} = 1$.

Si $I_2 < 0$, los valores propios tienen signos opuestos. Al dividir entre el segundo miembro, los coeficientes de $X^2$ y $Y^2$ resultan uno positivo y otro negativo, y se obtiene una hipérbola cuyo eje transverso es $X$ o $Y$.

Si $I_2 = 0$, la conclusión se deduce de la forma canónica de la parábola.
:::
::::

:::osservazione{#circonferenza-iperbole-equilatera titolo="Circunferencias e hipérbolas equiláteras"}
Dos casos particulares se reconocen directamente a partir de los coeficientes.

- Una elipse es una **circunferencia** si y solo si $\lambda_1 = \lambda_2$, es decir, si $A_0$ es múltiplo de la identidad, lo que equivale a $a_{11} = a_{22}$ y $a_{12} = 0$.
- Una hipérbola es **equilátera** (asíntotas perpendiculares, $a = b$) si y solo si $\lambda_1 = -\lambda_2$, es decir, si $I_1 = a_{11} + a_{22} = 0$.

Por ejemplo, para $3x^2 - 8xy - 3y^2 + 2x + 14y - 13 = 0$ se tiene $I_3 = 125 \neq 0$, $I_2 = -25 < 0$ y $I_1 = 0$, por lo que es una hipérbola equilátera.
:::

## Centro, ejes y asíntotas

:::definizione{#centro-conica titolo="Centro de una cónica"}
Un punto $C$ es **centro** de una cónica si esta es simétrica respecto de $C$. Si $I_2 \neq 0$, la cónica tiene un único centro $(x_0, y_0)$, solución del sistema
$$
\begin{cases}
a_{11}x + a_{12}y + a_{13} = 0 \\[4pt]
a_{12}x + a_{22}y + a_{23} = 0
\end{cases}
$$
es decir, de $A_0 c = -b$. En efecto, al trasladar el origen a $(x_0, y_0)$, la fórmula de la matriz tras una rotación y una traslación, con $R$ igual a la matriz identidad, muestra que los términos lineales se anulan. La ecuación solo contiene entonces términos de grados $2$ y $0$ y es invariante bajo la simetría $(X, Y) \mapsto (-X, -Y)$. Por eso las elipses y las hipérbolas se llaman **cónicas con centro**, mientras que la parábola ($I_2 = 0$) carece de centro.
:::

:::osservazione{#assi-di-simmetria titolo="Ejes de simetría"}
Los ejes de una elipse que no sea una circunferencia, o de una hipérbola, son las rectas que pasan por el centro y son paralelas a los vectores propios de $A_0$. En la forma canónica son los ejes $X$ y $Y$, y la rotación seguida de la traslación los lleva de nuevo al plano original. Si $(l, m)$ es un vector propio, la ecuación del eje es $m(x - x_0) - l(y - y_0) = 0$. En la forma canónica $\lambda_1 X^2 + \lambda_2 Y^2 = -\dfrac{I_3}{I_2}$, el cuadrado de la longitud del semieje correspondiente a $\lambda_i$ es el valor absoluto de $-\dfrac{I_3}{I_2 \lambda_i}$. En la hipérbola, este cociente es positivo para el eje transverso y negativo para el conjugado. Por tanto, en la elipse, el eje que corresponde al valor propio de *menor* valor absoluto es el eje mayor. En la hipérbola, el eje transverso, que contiene los vértices, es el que corresponde al valor propio del mismo signo que $-\dfrac{I_3}{I_2}$.
:::

:::osservazione{#asintoti-iperbole titolo="Asíntotas de una hipérbola"}
Las asíntotas de una hipérbola de centro $(x_0, y_0)$ son las rectas que pasan por el centro y tienen una dirección $(l, m)$ tal que
$$
a_{11}l^2 + 2a_{12}lm + a_{22}m^2 = 0 ,
$$
es decir, las direcciones en las que se anula la parte de segundo grado. De forma equivalente, la ecuación del par de asíntotas es $f(x, y) - f(x_0, y_0) = 0$, una cónica degenerada con el mismo centro y los mismos términos de segundo grado. En forma canónica, esta regla da $\lambda_1 X^2 + \lambda_2 Y^2 = 0$, es decir, las rectas $Y = \pm \sqrt{-\dfrac{\lambda_1}{\lambda_2}}\, X$, que son las asíntotas $Y = \pm \dfrac{b}{a}\, X$ de la forma canónica.
:::

:::esempio{titolo="Una hipérbola equilátera"}
En la cónica $xy - 1 = 0$ se tiene $a_{12} = \dfrac{1}{2}$ y todos los demás coeficientes son nulos salvo $a_{33} = -1$. Por tanto, $I_3 = \dfrac{1}{4}$, $I_2 = -\dfrac{1}{4}$, $I_1 = 0$, de modo que se trata de una **hipérbola equilátera**. El centro es el origen. Los valores propios de $A_0$ son $\pm \dfrac{1}{2}$, con vectores propios $(1, 1)$ y $(-1, 1)$, por lo que los ejes son las bisectrices $y = x$ y $y = -x$. Como $\dfrac{I_3}{I_2} = -1$, la forma canónica es
$$
\frac{1}{2}X^2 - \frac{1}{2}Y^2 = 1 ,
\qquad
\frac{X^2}{2} - \frac{Y^2}{2} = 1 ,
$$
con semiejes $\sqrt{2}$. La condición que cumplen las asíntotas es $lm = 0$, por lo que las asíntotas son los ejes de coordenadas.

::grafico{f="1/x" segmenti="-3.2,-3.2,3.2,3.2;-3.2,3.2,3.2,-3.2" punti="1,1,pieno;-1,-1,pieno" xmin=-4 xmax=4 ymin=-3.5 ymax=3.5 uguale=1 titolo="La hipérbola equilátera $xy = 1$, con eje transverso $y = x$ y eje $y = -x$ (en línea discontinua), vértices $(1, 1)$ y $(-1, -1)$ y los ejes de coordenadas como asíntotas"}

:::

## Eje y vértice de la parábola

:::osservazione{#asse-e-vertice-parabola titolo="Eje y vértice de una parábola"}
Si $I_2 = 0$, la parte de segundo grado es un cuadrado y, multiplicando la ecuación por $-1$ si es necesario, se tiene $a_{11}x^2 + 2a_{12}xy + a_{22}y^2 = (\alpha x + \beta y)^2$. Se reescribe la ecuación en la forma
$$
(\alpha x + \beta y + t)^2 = \gamma x + \delta y + \varepsilon ,
$$
donde se elige $t$ de modo que las rectas $\alpha x + \beta y + t = 0$ y $\gamma x + \delta y + \varepsilon = 0$ sean perpendiculares, es decir, que $\alpha\gamma + \beta\delta = 0$. Entonces la primera recta es el **eje** de la parábola, la segunda es la tangente en el vértice y el **vértice** es su punto de intersección. Esto se debe a que las distancias con signo a las dos rectas,
$$
Y = \frac{\alpha x + \beta y + t}{\sqrt{\alpha^2 + \beta^2}} ,
\qquad
X = \frac{\gamma x + \delta y + \varepsilon}{\sqrt{\gamma^2 + \delta^2}} ,
$$
son coordenadas en un nuevo sistema de referencia cartesiano ortogonal en el que la ecuación se convierte en $(\alpha^2 + \beta^2)\, Y^2 = \sqrt{\gamma^2 + \delta^2}\; X$, es decir, $Y^2 = 2pX$.
:::

:::esempio{titolo="Una parábola cuyo eje es la bisectriz"}
Sea $x^2 - 2xy + y^2 - 4x - 4y = 0$. Se tiene $I_2 = 0$, $I_1 = 2$ y $I_3 = -16$, por lo que es una **parábola** con $p = \sqrt{\dfrac{16}{8}} = \sqrt{2}$. La parte de segundo grado es $(x - y)^2$ y la ecuación ya se puede escribir como
$$
(x - y)^2 = 4x + 4y ,
$$
donde las rectas $x - y = 0$ y $x + y = 0$ son perpendiculares, ya que $1 \cdot 4 + (-1) \cdot 4 = 0$. Por tanto, $t = 0$. El eje es la recta $y = x$, la tangente en el vértice es $y = -x$ y el vértice es el origen. Con $X = \dfrac{x + y}{\sqrt{2}}$ y $Y = \dfrac{x - y}{\sqrt{2}}$, la ecuación se convierte en $2Y^2 = 4\sqrt{2}\, X$, es decir, $Y^2 = 2\sqrt{2}\, X$, de acuerdo con el valor de $p$ obtenido a partir de los invariantes.

::grafico{curve="t^2/2+t,t^2/2-t,-5,5" segmenti="-1.5,-1.5,6.5,6.5;-2,2,2,-2" punti="0,0,pieno,V;4,0,pieno;0,4,pieno" xmin=-2.5 xmax=7 ymin=-2.5 ymax=7 uguale=1 titolo="La parábola $(x - y)^2 = 4(x + y)$, con eje $y = x$, tangente en el vértice $y = -x$ (en línea discontinua) y vértice en el origen"}

:::

## Cónicas degeneradas y cónicas con parámetro

::::teorema{#coniche-degeneri titolo="Clasificación de las cónicas degeneradas"}
Consideremos una cónica con $I_3 = 0$.

- Si $I_2 < 0$, la cónica es la unión de **dos rectas reales secantes** que se cortan en el centro.
- Si $I_2 > 0$, la cónica es la unión de dos rectas complejas conjugadas que se cortan en el centro, que es su *único* punto real.
- Si $I_2 = 0$, la cónica es la unión de **dos rectas paralelas**, que pueden ser reales y distintas, complejas conjugadas o coincidentes. Son coincidentes si y solo si $\operatorname{rk} A = 1$.

Para escribir las dos rectas se factoriza el polinomio, por ejemplo, resolviendo la ecuación como una ecuación de segundo grado en una de las dos variables, cuyo discriminante resulta ser un cuadrado perfecto.

:::dimostrazione
Si $I_2 \neq 0$, la forma canónica es $\lambda_1 X^2 + \lambda_2 Y^2 = 0$. Si los valores propios tienen signos opuestos, el primer miembro se factoriza como $\left( \sqrt{|\lambda_1|}\, X - \sqrt{|\lambda_2|}\, Y \right)\left( \sqrt{|\lambda_1|}\, X + \sqrt{|\lambda_2|}\, Y \right)$, producto de dos factores lineales reales. Si los valores propios tienen el mismo signo, la única solución real es $X = Y = 0$. Si $I_2 = 0$, con la rotación utilizada para la parábola, la ecuación se convierte en $I_1 Y^2 + 2\beta X + 2\gamma Y + \delta = 0$ con $-I_1 \beta^2 = I_3 = 0$, por lo que $\beta = 0$ y la ecuación $I_1 Y^2 + 2\gamma Y + \delta = 0$ solo contiene $Y$. Sus dos raíces, reales distintas, coincidentes o complejas, dan dos rectas $Y = \text{constante}$.
:::
::::

:::esempio{titolo="Dos rectas secantes"}
Para la cónica $x^2 - y^2 + 2x + 4y - 3 = 0$ se tiene
$$
A = \begin{pmatrix}
1 & 0 & 1 \\
0 & -1 & 2 \\
1 & 2 & -3
\end{pmatrix} ,
\qquad
I_3 = 0 ,
\qquad
I_2 = -1 < 0 ,
$$
por lo que está formada por dos rectas reales secantes. Al completar los cuadrados se obtiene $(x + 1)^2 - (y - 2)^2 = 0$ y la diferencia de cuadrados se factoriza como
$$
(x - y + 3)(x + y - 1) = 0 .
$$
Las dos rectas se cortan en el centro $(-1, 2)$.

::grafico{f="x+3;1-x" punti="-1,2,pieno" xmin=-5 xmax=3 ymin=-2 ymax=5 uguale=1 titolo="La cónica degenerada $x^2 - y^2 + 2x + 4y - 3 = 0$, formada por las rectas $x - y + 3 = 0$ (en color) y $x + y - 1 = 0$ (en línea discontinua), que se cortan en el centro $(-1, 2)$"}

:::

:::osservazione{#coniche-con-parametro titolo="Cónicas con parámetro"}
Cuando la ecuación depende de un parámetro $k$, los invariantes $I_3(k)$, $I_2(k)$ y $I_1(k)$ son polinomios en $k$. Se hallan los ceros de $I_3(k)$, que corresponden a las cónicas degeneradas. El estudio del signo de $I_2(k)$ permite distinguir entre elipses, parábolas e hipérbolas. Para los valores con $I_2 > 0$, el signo de $I_1 I_3$ distingue las elipses reales de las imaginarias. Los valores de $k$ que dan lugar a cónicas degeneradas se estudian por separado, sustituyéndolos en la ecuación.
:::

:::esempio
Para $x^2 + 2kxy + y^2 - 1 = 0$ se tiene
$$
I_3 = k^2 - 1 ,
\qquad
I_2 = 1 - k^2 ,
\qquad
I_1 = 2 .
$$
Para $k = \pm 1$, la cónica es degenerada y la ecuación se convierte en $(x \pm y)^2 = 1$, es decir, las dos rectas paralelas $x \pm y = 1$ y $x \pm y = -1$. Para $|k| < 1$ se tiene $I_2 > 0$ y $I_1 I_3 = 2(k^2 - 1) < 0$, por lo que se obtiene una **elipse real**, que para $k = 0$ es la circunferencia $x^2 + y^2 = 1$. Para $|k| > 1$ se tiene $I_2 < 0$, por lo que se obtiene una **hipérbola**.
:::

## Las cuádricas y su matriz

:::definizione{#quadrica titolo="Cuádrica y matriz asociada"}
Una **cuádrica** es el conjunto de puntos $(x, y, z)$ del espacio que satisfacen una ecuación de segundo grado
$$
\begin{aligned}
&a_{11}x^2 + a_{22}y^2 + a_{33}z^2 + 2a_{12}xy + 2a_{13}xz + 2a_{23}yz \\[4pt]
&\quad + 2a_{14}x + 2a_{24}y + 2a_{34}z + a_{44} = 0 .
\end{aligned}
$$
Al igual que en las cónicas, la **matriz asociada** es la matriz simétrica $A = (a_{ij})$ de orden $4$ y $A_0$ es el bloque $3 \times 3$ de los términos de segundo grado.
$$
A = \begin{pmatrix}
a_{11} & a_{12} & a_{13} & a_{14} \\
a_{12} & a_{22} & a_{23} & a_{24} \\
a_{13} & a_{23} & a_{33} & a_{34} \\
a_{14} & a_{24} & a_{34} & a_{44}
\end{pmatrix} .
$$
La cuádrica se llama **degenerada** si $\det A = 0$. Los invariantes respecto de las rotaciones y traslaciones del espacio son $\det A$ y los valores propios de $A_0$. La demostración es la misma que en el caso de las cónicas.
:::

:::teorema{#forma-canonica-quadriche titolo="Forma canónica de las cuádricas"}
Dada una cuádrica de matriz $A$, sean $\lambda_1, \lambda_2, \lambda_3$ los valores propios de $A_0$.

- Si $\det A_0 \neq 0$, la cuádrica tiene un único centro, solución de $A_0 c = -b$ con $b = (a_{14}, a_{24}, a_{34})^T$, y una rotación seguida de una traslación la lleva a la forma $\lambda_1 X^2 + \lambda_2 Y^2 + \lambda_3 Z^2 + \dfrac{\det A}{\det A_0} = 0$.
- Si $\det A_0 = 0$ y $\det A \neq 0$, entonces $\operatorname{rk} A_0 = 2$ y, si se denotan por $\lambda_1, \lambda_2$ los valores propios no nulos, una rotación seguida de una traslación la lleva a la forma $\lambda_1 X^2 + \lambda_2 Y^2 = 2qZ$, con $q^2 = -\dfrac{\det A}{\lambda_1 \lambda_2}$.

La demostración es la misma que para las cónicas, con una matriz de cambio de coordenadas por rotación y traslación de orden $4$. La rotación diagonaliza $A_0$ por el teorema espectral y la traslación suprime todos los términos lineales que se pueden eliminar. El segundo caso se deduce del cálculo $\det A' = -\lambda_1 \lambda_2\, q^2$ para la matriz de la forma $\lambda_1 X^2 + \lambda_2 Y^2 - 2qZ = 0$.
:::

## Clasificación de las cuádricas

:::definizione{#quadriche-non-degeneri titolo="Cuádricas no degeneradas"}
Las cuádricas no degeneradas en forma canónica, con $a, b, c > 0$, son las siguientes.

- El **elipsoide** tiene por ecuación $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} + \dfrac{Z^2}{c^2} = 1$. Las secciones por planos paralelos a los planos coordenados son elipses o bien, para los planos más alejados del centro, un solo punto o el conjunto vacío. Si dos semiejes son iguales, se trata de un elipsoide de revolución. Si los tres son iguales, es una esfera.
- El **hiperboloide de una hoja** tiene por ecuación $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} - \dfrac{Z^2}{c^2} = 1$. Las secciones por los planos $Z = \text{constante}$ son elipses y las secciones por $X = 0$ o $Y = 0$ son hipérbolas. Es una superficie conexa.
- El **hiperboloide de dos hojas** tiene por ecuación $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} - \dfrac{Z^2}{c^2} = -1$. No tiene puntos con $|Z| < c$, por lo que consta de dos partes separadas.
- El **paraboloide elíptico** tiene por ecuación $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} = 2Z$. Las secciones por los planos $Z = \text{constante} > 0$ son elipses.
- El **paraboloide hiperbólico** (silla de montar) tiene por ecuación $\dfrac{X^2}{a^2} - \dfrac{Y^2}{b^2} = 2Z$. Las secciones por los planos $X = 0$ y $Y = 0$ son parábolas con concavidades opuestas.

También existe el elipsoide imaginario $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} + \dfrac{Z^2}{c^2} = -1$, que carece de puntos reales.

::grafico{curve="1/cos(t),tan(t),-1.5,4.65;tan(t),1/cos(t),-1.5,4.65" segmenti="-3.5,-3.5,3.5,3.5;-3.5,3.5,3.5,-3.5" nomi="x,z" xmin=-4 xmax=4 ymin=-3.5 ymax=3.5 uguale=1 titolo="Las secciones por el plano $y = 0$ son la hipérbola $x^2 - z^2 = 1$ del hiperboloide de una hoja $x^2 + y^2 - z^2 = 1$ (en color) y la hipérbola $z^2 - x^2 = 1$ del hiperboloide de dos hojas $x^2 + y^2 - z^2 = -1$ (en línea discontinua). Las rectas $z = \pm x$ forman la sección del cono $x^2 + y^2 = z^2$"}

::grafico{f="x^2/2;-x^2/2" nomi="x,z" xmin=-3 xmax=3 ymin=-3.5 ymax=3.5 uguale=1 titolo="En el paraboloide hiperbólico $x^2 - y^2 = 2z$, la sección por $y = 0$ es la parábola $z = \dfrac{x^2}{2}$ (en color) y la sección por $x = 0$ es la parábola $z = -\dfrac{y^2}{2}$ (en línea discontinua, con $y$ en el eje horizontal)"}

:::

:::definizione{#coni-e-cilindri titolo="Conos y cilindros"}
Las cuádricas degeneradas con $\operatorname{rk} A = 3$ son conos y cilindros.

- Si $\det A_0 \neq 0$, se obtiene un **cono** de ecuación $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} - \dfrac{Z^2}{c^2} = 0$, con vértice en el centro. Si los valores propios de $A_0$ tienen el mismo signo, el único punto real de la ecuación $\lambda_1 X^2 + \lambda_2 Y^2 + \lambda_3 Z^2 = 0$ es el vértice.
- Si $\det A_0 = 0$, se obtiene un **cilindro**. La ecuación canónica no contiene $Z$ y es la de una cónica del plano $XY$, por lo que el cilindro es **elíptico** $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} = 1$, **hiperbólico** $\dfrac{X^2}{a^2} - \dfrac{Y^2}{b^2} = 1$ o **parabólico** $Y^2 = 2pX$, o bien es el cilindro imaginario $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} = -1$, que carece de puntos reales.

Si $\operatorname{rk} A \leq 2$, la cuádrica es un par de planos, reales o complejos, distintos o coincidentes.
:::

::::teorema{#riconoscimento-quadriche titolo="Identificación de las cuádricas no degeneradas"}
Consideremos una cuádrica con $\det A \neq 0$.

- Si $\det A_0 \neq 0$ y los valores propios de $A_0$ tienen el mismo signo, la cuádrica es un **elipsoide**, real si $\det A < 0$ e imaginario si $\det A > 0$.
- Si $\det A_0 \neq 0$ y los valores propios de $A_0$ no tienen todos el mismo signo, la cuádrica es un **hiperboloide**, de una hoja si $\det A > 0$ y de dos hojas si $\det A < 0$.
- Si $\det A_0 = 0$, la cuádrica es un **paraboloide**, elíptico si $\det A < 0$ e hiperbólico si $\det A > 0$.

Por tanto, el signo de $\det A$ y los signos de los valores propios bastan para identificar la cuádrica. Para $x^2 + 2y^2 + 2yz + 2z^2 - 4 = 0$, los valores propios de $A_0$ son $1, 1, 3$, todos del mismo signo, y se cumple $\det A = 3 \cdot (-4) = -12 < 0$. Así pues, la forma canónica es $X^2 + Y^2 + 3Z^2 = 4$, un **elipsoide real** de revolución.

:::dimostrazione
Si $\det A_0 \neq 0$, la forma canónica es $\lambda_1 X^2 + \lambda_2 Y^2 + \lambda_3 Z^2 = -h$ con $h = \dfrac{\det A}{\det A_0}$, por lo que $\det A = \lambda_1 \lambda_2 \lambda_3\, h$. Al cambiar de signo toda la ecuación, lo que no altera el signo de $\det A$ porque $A$ es de orden $4$, se puede suponer que al menos dos valores propios son positivos. Si los tres valores propios son positivos, $\det A < 0$ equivale a $h < 0$, es decir, a que el segundo miembro sea positivo, lo que da un elipsoide real. Si $\det A > 0$, el segundo miembro es negativo y no hay puntos reales. Con $\lambda_1, \lambda_2 > 0 > \lambda_3$, la condición $\det A > 0$ equivale a $h < 0$, es decir, a $\lambda_1 X^2 + \lambda_2 Y^2 - |\lambda_3| Z^2 = |h| > 0$, que es un hiperboloide de una hoja. Si $\det A < 0$, el segundo miembro es negativo, por lo que se obtiene un hiperboloide de dos hojas. Si $\det A_0 = 0$, de la forma canónica se deduce $\det A = -\lambda_1 \lambda_2\, q^2$, de modo que $\det A < 0$ equivale a $\lambda_1 \lambda_2 > 0$, caso del paraboloide elíptico, y $\det A > 0$ a $\lambda_1 \lambda_2 < 0$, caso del paraboloide hiperbólico.
:::
::::
