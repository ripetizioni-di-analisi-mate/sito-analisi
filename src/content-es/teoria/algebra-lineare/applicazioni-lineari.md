---
titolo: "Aplicaciones lineales"
sommario: "Las funciones entre espacios vectoriales que conservan las sumas y los productos por escalares, la matriz que las representa, el núcleo y la imagen, el teorema de la dimensión, los isomorfismos, la composición y el cambio de base."
---

## Definición y ejemplos

:::definizione{#applicazione-lineare titolo="Aplicación lineal"}
Sean $V$ y $W$ espacios vectoriales reales. Una función $f : V \to W$ es una **aplicación lineal** si para cualesquiera vectores $u, v \in V$ y para todo escalar $\lambda \in \mathbb{R}$ se cumplen simultáneamente las dos condiciones siguientes.
$$
\begin{cases}
f(u + v) = f(u) + f(v) \\[4pt]
f(\lambda v) = \lambda f(v)
\end{cases}
$$
Una aplicación lineal de $V$ en sí mismo se llama **endomorfismo** de $V$. Las dos condiciones equivalen a exigir que $f(\alpha u + \beta v) = \alpha f(u) + \beta f(v)$ para cualesquiera vectores $u, v \in V$ y cualesquiera escalares $\alpha, \beta \in \mathbb{R}$. Por inducción, $f$ transforma *cualquier* combinación lineal en la combinación lineal de las imágenes con los mismos coeficientes. En esta propiedad se basan la matriz asociada y la construcción de $f$ a partir de sus valores en una base.
:::

:::teorema{#proprieta-elementari titolo="Primeras propiedades"}
Sea $f : V \to W$ una aplicación lineal. Entonces $f(0_V) = 0_W$ y $f(-v) = -f(v)$ para todo $v \in V$. En efecto, tomando $\lambda = 0$ en la segunda condición se obtiene $f(0_V) = f(0 \cdot 0_V) = 0 \cdot f(0_V) = 0_W$, y tomando $\lambda = -1$ se obtiene la segunda igualdad. La primera propiedad permite hacer una comprobación inmediata, pues una aplicación que cumple $f(0_V) \neq 0_W$ **no es lineal**.
:::

:::esempio{titolo="Aplicaciones lineales habituales en los exámenes"}
- Para toda $A \in M_{m,n}(\mathbb{R})$, la función $f_A : \mathbb{R}^n \to \mathbb{R}^m$, $f_A(x) = Ax$, es lineal porque el producto de filas por columnas satisface $A(x + y) = Ax + Ay$ y $A(\lambda x) = \lambda\, Ax$. Son de este tipo todas las funciones como $f(x, y, z) = (x + 2y,\ y - z)$, en las que cada componente es un polinomio de primer grado sin término independiente.
- La derivación $D : \mathbb{R}_n[x] \to \mathbb{R}_{n-1}[x]$, $D(p) = p'$, es lineal porque la derivada de una suma es la suma de las derivadas y los factores constantes se pueden sacar fuera de la derivada.
- La trasposición $M_n(\mathbb{R}) \to M_n(\mathbb{R})$, $A \mapsto A^T$, y la traza $M_n(\mathbb{R}) \to \mathbb{R}$, $A \mapsto \operatorname{tr} A$, son lineales.
- El giro de un ángulo recto alrededor del origen, $R(x, y) = (-y, x)$, es lineal. Al girar el paralelogramo construido sobre $u$ y $v$ se obtiene el paralelogramo construido sobre $R(u)$ y $R(v)$, por lo que la diagonal $u + v$ se transforma en la diagonal $R(u) + R(v)$.

::grafico{vettori="0,0,2,1;0,0,1,2,v;0,0,3,3;0,0,-1,2;0,0,-2,1;0,0,-3,3" segmenti="2,1,3,3;1,2,3,3;-1,2,-3,3;-2,1,-3,3" etichette="1.3,0.3,u;2.95,3.25,u + v;-0.8,2.15,R(u);-1.8,0.35,R(v);-3.55,3.25,R(u + v)" xmin=-3.8 xmax=3.8 ymin=-0.6 ymax=3.7 uguale=1 titolo="El giro $R(x, y) = (-y, x)$ transforma el paralelogramo construido sobre $u = (2, 1)$ y $v = (1, 2)$ en el construido sobre $R(u)$ y $R(v)$, de modo que $R(u + v) = R(u) + R(v)$"}

:::

:::attenzione
La condición $f(0_V) = 0_W$ es *necesaria* pero no suficiente para la linealidad.

- $f(x, y) = (x + 1,\ y)$ no es lineal porque $f(0, 0) = (1, 0)$.
- $g(x, y) = (xy,\ x)$ cumple $g(0, 0) = (0, 0)$ y no es lineal porque $g(2, 2) = (4, 2)$ es distinto de $2\, g(1, 1) = (2, 2)$.

Para descartar la linealidad basta un contraejemplo numérico. Para demostrarla hay que comprobar ambas condiciones con vectores y escalares arbitrarios.
:::

## Aplicaciones definidas en los vectores de una base

::::teorema{#esistenza-e-unicita titolo="Existencia y unicidad a partir de los valores en una base"}
Sea $\mathcal{B} = (v_1, \dots, v_n)$ una base de $V$ y sean $w_1, \dots, w_n$ vectores cualesquiera de $W$. Entonces existe una y solo una aplicación lineal $f : V \to W$ tal que $f(v_i) = w_i$ para $i = 1, \dots, n$, dada por
$$
f(a_1 v_1 + \dots + a_n v_n) = a_1 w_1 + \dots + a_n w_n .
$$
Una aplicación lineal queda, por tanto, **determinada por sus valores en una base**, que pueden elegirse libremente. Para calcular $f(v)$ se escribe $v$ como combinación de los vectores de la base y se sustituye cada $v_i$ por $w_i$.

:::dimostrazione
Por la unicidad de las coordenadas, cada $v \in V$ se escribe de una sola manera como $v = a_1 v_1 + \dots + a_n v_n$, de modo que la fórmula define una función $f : V \to W$. Además, $f(v_i) = w_i$ porque las coordenadas de $v_i$ son $1$ en la posición $i$ y $0$ en las demás. Si $u = b_1 v_1 + \dots + b_n v_n$, entonces $\alpha u + \beta v = \sum_{i} (\alpha b_i + \beta a_i)\, v_i$, por lo que
$$
f(\alpha u + \beta v) = \sum_{i=1}^{n} (\alpha b_i + \beta a_i)\, w_i = \alpha f(u) + \beta f(v) ,
$$
es decir, $f$ es lineal. Si $g$ es otra aplicación lineal con $g(v_i) = w_i$, por linealidad se cumple $g(v) = \sum_i a_i\, g(v_i) = \sum_i a_i w_i = f(v)$ para todo $v$, de modo que $g = f$.
:::
::::

:::richiamo{titolo="Unicidad de las coordenadas"}
Si $\mathcal{B} = (v_1, \dots, v_n)$ es una base de $V$, cada $v \in V$ se escribe de una y solo una manera como $v = a_1 v_1 + \dots + a_n v_n$.
:::

:::esempio{titolo="Una aplicación definida en una base del plano"}
Se busca una aplicación lineal $f : \mathbb{R}^2 \to \mathbb{R}^3$ tal que $f(1, 1) = (2, 0, 1)$ y $f(1, 2) = (1, 1, 0)$. Los vectores $(1, 1)$ y $(1, 2)$ forman una base de $\mathbb{R}^2$ porque no son proporcionales, de modo que $f$ **existe y es única**. Se escribe $(x, y) = a\,(1, 1) + b\,(1, 2)$, es decir,
$$
\begin{cases}
a + b = x \\[4pt]
a + 2b = y
\end{cases}
\quad\Longrightarrow\quad
a = 2x - y, \quad b = y - x ,
$$
y por linealidad
$$
\begin{aligned}
f(x, y) &= (2x - y)\,(2, 0, 1) + (y - x)\,(1, 1, 0) \\[6pt]
&= (3x - y,\ -x + y,\ 2x - y) .
\end{aligned}
$$
:::

:::osservazione{#valori-su-vettori-dipendenti titolo="Valores asignados a vectores dependientes"}
Si se asignan valores a vectores $u_1, \dots, u_k$ *linealmente dependientes*, toda relación entre los vectores debe cumplirse también entre los valores. Por ejemplo, de $u_3 = u_1 + u_2$ se deduce que toda aplicación lineal $f$ cumple $f(u_3) = f(u_1) + f(u_2)$. Si se respetan todas las relaciones, $f$ existe. Si el codominio es distinto del espacio nulo, la aplicación así obtenida es única *si y solo si* $u_1, \dots, u_k$ generan $V$. Si alguna relación no se cumple, $f$ **no existe**. Por ejemplo, no existe ninguna aplicación lineal $f : \mathbb{R}^2 \to \mathbb{R}^2$ tal que $f(1, 0) = (1, 1)$, $f(0, 1) = (2, 0)$ y $f(1, 1) = (3, 2)$, pues de $(1, 1) = (1, 0) + (0, 1)$ se deduciría $f(1, 1) = (3, 1)$.
:::

## La matriz asociada

:::definizione{#matrice-associata titolo="Matriz asociada"}
Sean $\mathcal{B} = (v_1, \dots, v_n)$ una base de $V$, $\mathcal{C} = (w_1, \dots, w_m)$ una base de $W$ y $f : V \to W$ una aplicación lineal. Para cada vector $v$ se denota por $[v]_{\mathcal{B}}$ la columna de sus coordenadas respecto de $\mathcal{B}$. La **matriz asociada** a $f$ respecto de las bases $\mathcal{B}$ y $\mathcal{C}$ es la matriz $M^{\mathcal{B}}_{\mathcal{C}}(f) \in M_{m,n}(\mathbb{R})$ cuya columna $j$ es $[f(v_j)]_{\mathcal{C}}$, es decir, las coordenadas respecto de $\mathcal{C}$ de la imagen del vector que ocupa la posición $j$ en $\mathcal{B}$. El número de columnas de la matriz es la dimensión del dominio y el número de filas es la dimensión del codominio. Por el teorema de existencia y unicidad, la matriz contiene toda la información sobre $f$.
:::

::::teorema{#matrice-e-coordinate titolo="Coordenadas de la imagen"}
Bajo las hipótesis de la definición, para todo $v \in V$ se cumple
$$
[f(v)]_{\mathcal{C}} = M^{\mathcal{B}}_{\mathcal{C}}(f)\, [v]_{\mathcal{B}} .
$$
La matriz asociada transforma las coordenadas de $v$ en las de $f(v)$, de modo que cualquier cálculo con $f$ se convierte en un **cálculo con matrices**, incluso cuando $V$ y $W$ son espacios de polinomios o de matrices.

:::dimostrazione
Sean $[v]_{\mathcal{B}} = (a_1, \dots, a_n)$, es decir, $v = a_1 v_1 + \dots + a_n v_n$, y $M^{\mathcal{B}}_{\mathcal{C}}(f) = (c_{ij})$, de modo que $f(v_j) = \sum_{i=1}^{m} c_{ij} w_i$. Por linealidad,
$$
f(v) = \sum_{j=1}^{n} a_j f(v_j) = \sum_{j=1}^{n} a_j \sum_{i=1}^{m} c_{ij} w_i = \sum_{i=1}^{m} \Big( \sum_{j=1}^{n} c_{ij} a_j \Big) w_i ,
$$
por lo que la coordenada $i$ de $f(v)$ es $\sum_{j} c_{ij} a_j$, que es el elemento $i$ del producto $M^{\mathcal{B}}_{\mathcal{C}}(f)\, [v]_{\mathcal{B}}$.
:::
::::

:::osservazione{#matrice-rispetto-alle-basi-canoniche titolo="Matriz respecto de las bases canónicas"}
Para $f : \mathbb{R}^n \to \mathbb{R}^m$ con las bases canónicas, las coordenadas coinciden con las componentes, de modo que la matriz asociada $A$ tiene por columnas $f(e_1), \dots, f(e_n)$ y $f(x) = Ax$. En la práctica, la matriz se lee directamente a partir de los coeficientes, ya que la fila $i$ contiene los coeficientes de la componente $i$ de $f$. Para $f(x, y, z) = (x + 2y,\ y - z)$ se tiene
$$
A =
\begin{pmatrix}
1 & 2 & 0 \\
0 & 1 & -1
\end{pmatrix} .
$$
:::

:::esempio{titolo="Imagen de un cuadrado"}
El endomorfismo de $\mathbb{R}^2$ con matriz
$$
A =
\begin{pmatrix}
2 & 1 \\
1 & 2
\end{pmatrix}
$$
transforma $e_1$ en $(2, 1)$ y $e_2$ en $(1, 2)$. Cada punto del cuadrado $[0, 1] \times [0, 1]$ se escribe como $a e_1 + b e_2$ con $a, b \in [0, 1]$ y su imagen es $a\,(2, 1) + b\,(1, 2)$. Por tanto, el cuadrado se transforma en el **paralelogramo** construido sobre las columnas de $A$ y los lados opuestos siguen siendo paralelos.

::grafico{area="(5*x+3-abs(3*x-3))/4;(5*x/2-3+abs(3-3*x/2))/2;0;3" vettori="0,0,1,0,e₁;0,0,0,1,e₂;0,0,2,1;0,0,1,2" segmenti="1,0,1,1;0,1,1,1" etichette="2.05,0.72,f(e₁);0.45,2.1,f(e₂)" xmin=-0.5 xmax=3.6 ymin=-0.5 ymax=3.4 uguale=1 titolo="El cuadrado $[0, 1] \times [0, 1]$ (en línea discontinua) y su imagen mediante $A$, el paralelogramo coloreado construido sobre $f(e_1) = (2, 1)$ y $f(e_2) = (1, 2)$"}

:::

:::esempio{titolo="La derivación de polinomios"}
Sea $D : \mathbb{R}_2[x] \to \mathbb{R}_1[x]$, $D(p) = p'$, con las bases $(1, x, x^2)$ y $(1, x)$. Como $D(1) = 0$, $D(x) = 1$ y $D(x^2) = 2x$, las columnas de la matriz son las coordenadas de estos tres polinomios.
$$
M(D) =
\begin{pmatrix}
0 & 1 & 0 \\
0 & 0 & 2
\end{pmatrix} .
$$
Para $p(x) = 3 - x + 5x^2$, de coordenadas $(3, -1, 5)$, el producto $M(D)\,(3, -1, 5)^T = (-1, 10)^T$ da las coordenadas de $p'(x) = -1 + 10x$, como se comprueba derivando directamente.
:::

## Núcleo e imagen

:::definizione{#nucleo-e-immagine titolo="Núcleo e imagen"}
Sea $f : V \to W$ una aplicación lineal. El **núcleo** de $f$ es el conjunto de vectores de $V$ cuya imagen es nula,
$$
\ker f = \{ v \in V : f(v) = 0_W \} ,
$$
y la **imagen** de $f$ es el conjunto de valores que toma la aplicación,
$$
\operatorname{Im} f = \{ f(v) : v \in V \} \subseteq W .
$$
El núcleo reúne los vectores que $f$ anula y la imagen reúne los vectores de $W$ que se alcanzan. El primero permite determinar la inyectividad y la segunda, la sobreyectividad.
:::

::::teorema{#nucleo-e-immagine-sottospazi titolo="El núcleo y la imagen son subespacios"}
Sea $f : V \to W$ una aplicación lineal. Entonces $\ker f$ es un subespacio de $V$ y $\operatorname{Im} f$ es un subespacio de $W$. Por tanto, tiene sentido hallar una base y la dimensión de cada uno mediante los métodos del tema de espacios vectoriales.

:::dimostrazione
Se aplica el **criterio de subespacio**. Como $f(0_V) = 0_W$, el vector nulo pertenece a $\ker f$. Si $u, v \in \ker f$ y $\lambda \in \mathbb{R}$, entonces $f(u + v) = f(u) + f(v) = 0_W$ y $f(\lambda u) = \lambda f(u) = 0_W$, de modo que $u + v$ y $\lambda u$ pertenecen a $\ker f$. En cuanto a la imagen, $0_W = f(0_V) \in \operatorname{Im} f$. Si $w_1 = f(u)$ y $w_2 = f(v)$, entonces $w_1 + w_2 = f(u + v)$ y $\lambda w_1 = f(\lambda u)$ pertenecen a $\operatorname{Im} f$.
:::
::::

:::richiamo{titolo="Criterio de subespacio"}
Un subconjunto $U \subseteq V$ es un subespacio si y solo si $0 \in U$, $u + v \in U$ para cualesquiera vectores $u, v \in U$ y $\lambda u \in U$ para todo $u \in U$ y todo $\lambda \in \mathbb{R}$.
:::

:::teorema{#generatori-dell-immagine titolo="Generadores de la imagen y rango"}
Si $v_1, \dots, v_n$ generan $V$, entonces $f(v_1), \dots, f(v_n)$ generan $\operatorname{Im} f$. En efecto, todo vector de la imagen es de la forma $f(v)$ con $v = \sum_i a_i v_i$, de modo que $f(v) = \sum_i a_i f(v_i)$. Para $f(x) = Ax$ con las bases canónicas, los vectores $f(e_j)$ son las columnas de $A$, por lo que la imagen es el subespacio generado por las **columnas** de $A$ y se cumple
$$
\dim \operatorname{Im} f = \operatorname{rk} A .
$$
La igualdad se cumple para la matriz asociada respecto de bases cualesquiera, ya que sus columnas son las coordenadas de los generadores $f(v_j)$ y el paso a coordenadas conserva la independencia lineal. El número $\dim \operatorname{Im} f$ se llama **rango** de $f$.
:::

:::osservazione{#calcolo-di-nucleo-e-immagine titolo="Cálculo del núcleo y de la imagen"}
Sea $A \in M_{m,n}(\mathbb{R})$ la matriz de $f$ respecto de las bases canónicas.

- El núcleo es el conjunto de soluciones del sistema homogéneo $Ax = 0$, que se resuelve mediante la reducción a la forma escalonada. Hay $n - \operatorname{rk} A$ parámetros libres y cada uno proporciona un vector de una base del núcleo (véase el tema de sistemas lineales).
- Las columnas de $A$ generan la imagen. Una base está formada por las columnas de $A$ que corresponden a los pivotes de la forma escalonada. Para escribir la imagen en forma cartesiana se impone que el vector genérico $(x, y, z)$ sea combinación lineal de los vectores de la base, por ejemplo, igualando a cero un determinante.
:::

:::esempio{titolo="Núcleo e imagen en el espacio"}
Sea $f(x, y, z) = (x + y,\ y - z,\ x + z)$. Al reducir la matriz a la forma escalonada se obtiene
$$
\begin{pmatrix}
1 & 1 & 0 \\
0 & 1 & -1 \\
1 & 0 & 1
\end{pmatrix}
\xrightarrow{R_3 \to R_3 - R_1}
\begin{pmatrix}
1 & 1 & 0 \\
0 & 1 & -1 \\
0 & -1 & 1
\end{pmatrix}
\xrightarrow{R_3 \to R_3 + R_2}
\begin{pmatrix}
1 & 1 & 0 \\
0 & 1 & -1 \\
0 & 0 & 0
\end{pmatrix} ,
$$
por lo que el rango es $2$. Del sistema reducido se deduce $y = z$ y $x = -y = -z$, de modo que $\ker f = \langle (-1, 1, 1) \rangle$. Los pivotes están en las dos primeras columnas, por lo que $\operatorname{Im} f = \langle (1, 0, 1), (1, 1, 0) \rangle$, y la condición
$$
\begin{vmatrix}
1 & 1 & x \\
0 & 1 & y \\
1 & 0 & z
\end{vmatrix}
= -x + y + z = 0
$$
da la ecuación cartesiana $x - y - z = 0$ de la imagen, que es un plano que pasa por el origen.
:::

:::esempio{titolo="Núcleo e imagen en el plano"}
Sea $f(x, y) = (x - 2y,\ 2x - 4y)$. La segunda componente es el doble de la primera, por lo que $f(x, y) = (x - 2y)\,(1, 2)$. El núcleo viene dado por $x - 2y = 0$, es decir, $\ker f = \langle (2, 1) \rangle$, la recta $y = \dfrac{x}{2}$. La imagen es $\operatorname{Im} f = \langle (1, 2) \rangle$, la recta $y = 2x$. La aplicación transforma todo el plano en la recta $y = 2x$ y los puntos de cada recta paralela al núcleo tienen la misma imagen, ya que $f(v + t\,(2, 1)) = f(v)$ para todo $t$.

::grafico{f="2*x;x/2" vettori="0,0,2,1;0,0,1,2" etichette="1.2,3.2,Im f;2.7,0.9,ker f" xmin=-2 xmax=3.5 ymin=-1.5 ymax=3.6 uguale=1 titolo="La imagen $y = 2x$ y el núcleo $y = \dfrac{x}{2}$ (en línea discontinua) de $f(x, y) = (x - 2y,\ 2x - 4y)$"}

:::

## Inyectividad y sobreyectividad

::::teorema{#iniettivita-e-nucleo titolo="Inyectividad y núcleo"}
Sea $f : V \to W$ una aplicación lineal. Entonces $f$ es inyectiva si y solo si $\ker f = \{0_V\}$. Para determinar la inyectividad basta, por tanto, con comprobar que el sistema homogéneo asociado tenga **únicamente la solución nula**, sin tener que comparar las imágenes de todos los pares de vectores.

:::dimostrazione
Si $f$ es inyectiva y $v \in \ker f$, entonces $f(v) = 0_W = f(0_V)$, de modo que $v = 0_V$. Recíprocamente, sea $\ker f = \{0_V\}$ y sean $u, v \in V$ tales que $f(u) = f(v)$. Por linealidad, $f(u - v) = f(u) - f(v) = 0_W$, por lo que $u - v \in \ker f$, es decir, $u - v = 0_V$ y $u = v$.
:::
::::

:::teorema{#suriettivita titolo="Sobreyectividad y rango"}
Sea $f : V \to W$ una aplicación lineal con $\dim W = m$ y sea $A$ una matriz asociada a ella. Entonces $f$ es sobreyectiva si y solo si $\operatorname{rk} A = m$, es decir, si el rango es igual al número de filas. En efecto, $f$ es sobreyectiva cuando $\operatorname{Im} f = W$ y, como $\operatorname{Im} f$ es un subespacio de $W$, esto ocurre si y solo si $\dim \operatorname{Im} f = \dim W$. Para $f(x, y, z) = (x + y + z,\ x - y)$, el rango es $2$, de modo que $f$ es **sobreyectiva** sobre $\mathbb{R}^2$.
:::

::::teorema{#immagine-di-vettori-indipendenti titolo="Aplicaciones inyectivas y vectores independientes"}
Sea $f : V \to W$ una aplicación lineal e inyectiva. Si $v_1, \dots, v_k$ son linealmente independientes, entonces $f(v_1), \dots, f(v_k)$ también son linealmente independientes. En particular, una aplicación inyectiva transforma una base de $V$ en una base de $\operatorname{Im} f$ y, por tanto, $\dim \operatorname{Im} f = \dim V$.

:::dimostrazione
Sea $a_1 f(v_1) + \dots + a_k f(v_k) = 0_W$. Por linealidad, $f(a_1 v_1 + \dots + a_k v_k) = 0_W$, de modo que $a_1 v_1 + \dots + a_k v_k \in \ker f = \{0_V\}$. Como los vectores $v_i$ son independientes, $a_1 = \dots = a_k = 0$.
:::
::::

:::attenzione
Sin la inyectividad, la independencia *no* se conserva. La proyección $f(x, y) = (x, 0)$ transforma los vectores independientes $(1, 0)$ y $(1, 1)$ en el mismo vector $(1, 0)$, lo que concuerda con el hecho de que $\ker f$ es el eje $y$.
:::

## El teorema de la dimensión

::::teorema{#teorema-della-dimensione titolo="Teorema de la dimensión"}
Sea $V$ un espacio de dimensión finita y sea $f : V \to W$ una aplicación lineal. Entonces
$$
\dim V = \dim \ker f + \dim \operatorname{Im} f .
$$
Este resultado también se conoce como teorema del rango y la nulidad, ya que $\dim \ker f$ se llama nulidad de $f$. Una vez calculada una de las dos dimensiones, la otra se deduce sin más cálculos. Si $A \in M_{m,n}(\mathbb{R})$ es una matriz asociada a $f$, se obtiene $\dim \ker f = n - \operatorname{rk} A$, que es el número de parámetros libres del sistema $Ax = 0$.

:::dimostrazione
Sea $(u_1, \dots, u_k)$ una base de $\ker f$, con $k = 0$ si el núcleo es nulo. La completamos hasta obtener una base $(u_1, \dots, u_k, v_1, \dots, v_r)$ de $V$, de modo que $\dim V = k + r$. Basta con demostrar que $f(v_1), \dots, f(v_r)$ forman una base de $\operatorname{Im} f$. Las imágenes de los vectores de una base generan $\operatorname{Im} f$ y se cumple $f(u_i) = 0_W$, de modo que $f(v_1), \dots, f(v_r)$ generan $\operatorname{Im} f$. Para probar la independencia, supongamos que $b_1 f(v_1) + \dots + b_r f(v_r) = 0_W$. Entonces $b_1 v_1 + \dots + b_r v_r \in \ker f$, por lo que existen $a_1, \dots, a_k$ tales que
$$
b_1 v_1 + \dots + b_r v_r = a_1 u_1 + \dots + a_k u_k .
$$
Como $u_1, \dots, u_k, v_1, \dots, v_r$ son independientes, todos los coeficientes son nulos. En particular, $b_1 = \dots = b_r = 0$. Por tanto, $\dim \operatorname{Im} f = r = \dim V - \dim \ker f$.
:::
::::

:::richiamo{titolo="Ampliación de un conjunto independiente hasta una base"}
Si $\dim V = n$ y los vectores $u_1, \dots, u_k \in V$ son linealmente independientes, con $k < n$, entonces existen $v_1, \dots, v_{n-k} \in V$ tales que $(u_1, \dots, u_k, v_1, \dots, v_{n-k})$ es una base de $V$.
:::

:::teorema{#conseguenze-del-teorema-della-dimensione titolo="Consecuencias del teorema de la dimensión"}
Sea $f : V \to W$ una aplicación lineal con $\dim V = n$ y $\dim W = m$, y sea $A$ una matriz asociada a ella.

- $f$ es inyectiva si y solo si $\operatorname{rk} A = n$. Si $n > m$, $f$ **no es inyectiva**.
- $f$ es sobreyectiva si y solo si $\operatorname{rk} A = m$. Si $n < m$, $f$ **no es sobreyectiva**.
- Si $n = m$, $f$ es inyectiva si y solo si es sobreyectiva, y esto ocurre si y solo si $\det A \neq 0$.

Por el teorema, $\dim \ker f = 0$ equivale a $\dim \operatorname{Im} f = n$, es decir, a $\operatorname{rk} A = n$. Como $\operatorname{rk} A \leq m$, esto es imposible si $n > m$. El segundo punto se deduce del criterio de sobreyectividad y de la desigualdad $\operatorname{rk} A \leq n$. El tercero combina los dos primeros, pues una matriz cuadrada tiene rango máximo si y solo si su determinante es distinto de cero. Ninguna aplicación lineal $\mathbb{R}^3 \to \mathbb{R}^2$ es inyectiva y ninguna aplicación lineal $\mathbb{R}^2 \to \mathbb{R}^3$ es sobreyectiva.
:::

:::esempio{titolo="La derivación en los polinomios de grado a lo sumo tres"}
Sea $D : \mathbb{R}_3[x] \to \mathbb{R}_3[x]$, $D(p) = p'$. El núcleo está formado por los polinomios constantes, por lo que $\dim \ker D = 1$. La imagen es $\mathbb{R}_2[x]$, ya que todo polinomio de grado a lo sumo dos es la derivada de un polinomio de grado a lo sumo tres. Por tanto, $\dim \operatorname{Im} D = 3$. La suma $1 + 3 = 4$ es igual a $\dim \mathbb{R}_3[x]$, como establece el teorema. El endomorfismo $D$ **no es inyectivo** y, de acuerdo con la tercera consecuencia, tampoco es sobreyectivo.
:::

## Isomorfismos

:::definizione{#isomorfismo titolo="Isomorfismo"}
Una aplicación lineal biyectiva $f : V \to W$ se llama **isomorfismo** y dos espacios entre los que existe un isomorfismo se llaman **isomorfos**. La función inversa $f^{-1} : W \to V$ también es lineal. En efecto, si $w_1 = f(v_1)$ y $w_2 = f(v_2)$, de la linealidad de $f$ se deduce $f(\alpha v_1 + \beta v_2) = \alpha w_1 + \beta w_2$, por lo que
$$
f^{-1}(\alpha w_1 + \beta w_2) = \alpha v_1 + \beta v_2 = \alpha f^{-1}(w_1) + \beta f^{-1}(w_2) .
$$
Un isomorfismo transforma bases en bases y subespacios en subespacios de la misma dimensión. Por tanto, dos espacios isomorfos se estudian mediante los mismos cálculos.
:::

::::teorema{#isomorfismo-e-dimensione titolo="Espacios isomorfos y dimensión"}
Sean $V$ y $W$ dos espacios de dimensión finita. Entonces $V$ y $W$ son isomorfos si y solo si $\dim V = \dim W$. La dimensión es, por tanto, el *único* dato que distingue dos espacios vectoriales de dimensión finita salvo isomorfismo.

:::dimostrazione
Si $f : V \to W$ es un isomorfismo, entonces $\ker f = \{0_V\}$ y $\operatorname{Im} f = W$, de modo que, por el **teorema de la dimensión**, $\dim V = 0 + \dim W$. Recíprocamente, supongamos que $\dim V = \dim W = n$ y sean $(v_1, \dots, v_n)$ una base de $V$ y $(w_1, \dots, w_n)$ una base de $W$. Por el teorema de existencia y unicidad, existe una aplicación lineal $f$ tal que $f(v_i) = w_i$. Su imagen contiene una base de $W$, por lo que $f$ es sobreyectiva y, por las consecuencias del teorema de la dimensión, también es inyectiva.
:::
::::

:::esempio{#isomorfismo-delle-coordinate titolo="El isomorfismo de coordenadas"}
Sea $\mathcal{B}$ una base de $V$, con $\dim V = n$. La función $V \to \mathbb{R}^n$ que asigna a $v$ la columna de coordenadas $[v]_{\mathcal{B}}$ es la aplicación lineal que transforma la base $\mathcal{B}$ en la base canónica y es un **isomorfismo**. Por tanto, $\mathbb{R}_2[x]$ es isomorfo a $\mathbb{R}^3$ y $M_2(\mathbb{R})$ es isomorfo a $\mathbb{R}^4$. Las cuestiones sobre independencia, generadores y bases de polinomios o matrices se resuelven trabajando con las coordenadas en $\mathbb{R}^n$. Al polinomio $2 - x + 3x^2$ le corresponde $(2, -1, 3)$ y a la matriz $\begin{pmatrix} 1 & 0 \\ 4 & -2 \end{pmatrix}$ le corresponde $(1, 0, 4, -2)$.
:::

:::teorema{#isomorfismi-e-determinante titolo="Isomorfismos y determinante"}
Sea $f : V \to W$ una aplicación lineal con $\dim V = \dim W = n$ y sea $A$ una matriz asociada a ella. Entonces $f$ es un isomorfismo si y solo si $\det A \neq 0$. Esta es la tercera consecuencia del teorema de la dimensión, pues para $f$ la inyectividad y la sobreyectividad coinciden y equivalen a $\operatorname{rk} A = n$. Para $f(x, y) = (x + y,\ x + 2y)$, el determinante de la matriz es $1 \cdot 2 - 1 \cdot 1 = 1 \neq 0$, por lo que $f$ es un **isomorfismo** de $\mathbb{R}^2$.
:::

## Composición y producto de matrices

::::teorema{#composizione titolo="Matriz de la composición"}
Sean $f : U \to V$ y $g : V \to W$ aplicaciones lineales y sean $\mathcal{A}$, $\mathcal{B}$, $\mathcal{C}$ bases de $U$, $V$, $W$, respectivamente. Entonces $g \circ f : U \to W$ es lineal y
$$
M^{\mathcal{A}}_{\mathcal{C}}(g \circ f) = M^{\mathcal{B}}_{\mathcal{C}}(g)\, M^{\mathcal{A}}_{\mathcal{B}}(f) .
$$
Componer aplicaciones lineales equivale a **multiplicar las matrices** en el orden en que se escribe la composición, de modo que la matriz de la aplicación que se realiza primero queda a la derecha. La definición del producto de filas por columnas es la que hace que se cumpla esta regla.

:::dimostrazione
Para $u_1, u_2 \in U$ y $\alpha, \beta \in \mathbb{R}$, la linealidad de $f$ y luego la de $g$ dan
$$
g(f(\alpha u_1 + \beta u_2)) = g(\alpha f(u_1) + \beta f(u_2)) = \alpha\, g(f(u_1)) + \beta\, g(f(u_2)) ,
$$
por lo que $g \circ f$ es lineal. Al aplicar dos veces el teorema sobre las coordenadas de la imagen, para todo $u \in U$ se obtiene
$$
[g(f(u))]_{\mathcal{C}} = M^{\mathcal{B}}_{\mathcal{C}}(g)\, [f(u)]_{\mathcal{B}} = M^{\mathcal{B}}_{\mathcal{C}}(g)\, M^{\mathcal{A}}_{\mathcal{B}}(f)\, [u]_{\mathcal{A}} .
$$
Si $u$ es el vector que ocupa la posición $j$ en $\mathcal{A}$, la columna $[u]_{\mathcal{A}}$ es el vector que ocupa la posición $j$ en la base canónica. Por tanto, la columna $j$ de $M^{\mathcal{A}}_{\mathcal{C}}(g \circ f)$ coincide con la columna $j$ del producto.
:::
::::

:::esempio{titolo="Composición en ambos órdenes"}
Sean $f(x, y) = (x + y,\ y)$ y $g(x, y) = (2x,\ x - y)$. Con las matrices respecto de la base canónica se obtiene
$$
\begin{aligned}
M(g \circ f) &=
\begin{pmatrix} 2 & 0 \\ 1 & -1 \end{pmatrix}
\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}
=
\begin{pmatrix} 2 & 2 \\ 1 & 0 \end{pmatrix} , \\[8pt]
M(f \circ g) &=
\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}
\begin{pmatrix} 2 & 0 \\ 1 & -1 \end{pmatrix}
=
\begin{pmatrix} 3 & -1 \\ 1 & -1 \end{pmatrix} ,
\end{aligned}
$$
es decir, $(g \circ f)(x, y) = (2x + 2y,\ x)$ y $(f \circ g)(x, y) = (3x - y,\ x - y)$. Las dos composiciones son distintas, al igual que los dos productos de matrices, por lo que la composición de aplicaciones lineales **no es conmutativa**.
:::

:::teorema{#matrice-dell-inversa titolo="Matriz de la aplicación inversa"}
Sea $f : V \to W$ un isomorfismo y sea $A = M^{\mathcal{B}}_{\mathcal{C}}(f)$. Entonces $A$ es invertible y
$$
M^{\mathcal{C}}_{\mathcal{B}}(f^{-1}) = A^{-1} .
$$
En efecto, $f^{-1} \circ f = \operatorname{id}_V$ y la matriz de la aplicación identidad respecto de la misma base en el dominio y en el codominio es la matriz identidad. Por la fórmula de la matriz de la composición se tiene $M^{\mathcal{C}}_{\mathcal{B}}(f^{-1})\, A = I_n$ y, del mismo modo, de $f \circ f^{-1} = \operatorname{id}_W$ se deduce $A\, M^{\mathcal{C}}_{\mathcal{B}}(f^{-1}) = I_n$. Para $f(x, y) = (x + y,\ x + 2y)$ se obtiene
$$
\begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}^{-1}
=
\begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix} ,
\qquad
f^{-1}(x, y) = (2x - y,\ -x + y) .
$$
:::

## Cambio de base y matrices semejantes

:::definizione{#matrice-del-cambiamento-di-base titolo="Matriz de cambio de base"}
Sean $\mathcal{B}$ y $\mathcal{B}'$ dos bases de $V$. La **matriz de cambio de base** de $\mathcal{B}'$ a $\mathcal{B}$ es $P = M^{\mathcal{B}'}_{\mathcal{B}}(\operatorname{id}_V)$, la matriz de la identidad con la base $\mathcal{B}'$ en el dominio y la base $\mathcal{B}$ en el codominio. Sus columnas son las coordenadas respecto de $\mathcal{B}$ de los vectores de $\mathcal{B}'$ y, por el teorema sobre las coordenadas de la imagen,
$$
[v]_{\mathcal{B}} = P\, [v]_{\mathcal{B}'} ,
$$
de modo que $P$ transforma las coordenadas respecto de la base nueva en las coordenadas respecto de la base antigua. La matriz $P$ es invertible y su inversa es $M^{\mathcal{B}}_{\mathcal{B}'}(\operatorname{id}_V)$. En $\mathbb{R}^n$, si $\mathcal{B}$ es la base canónica, las columnas de $P$ son los vectores de $\mathcal{B}'$.
:::

::::teorema{#formula-del-cambiamento-di-base titolo="Fórmula del cambio de base"}
Sea $f : V \to W$ una aplicación lineal y sean $\mathcal{B}, \mathcal{B}'$ bases de $V$ y $\mathcal{C}, \mathcal{C}'$ bases de $W$. Si se toma $P = M^{\mathcal{B}'}_{\mathcal{B}}(\operatorname{id}_V)$ y $Q = M^{\mathcal{C}'}_{\mathcal{C}}(\operatorname{id}_W)$, se cumple
$$
M^{\mathcal{B}'}_{\mathcal{C}'}(f) = Q^{-1}\, M^{\mathcal{B}}_{\mathcal{C}}(f)\, P .
$$
Para un endomorfismo, con la misma base en el dominio y en el codominio, la fórmula se convierte en
$$
M^{\mathcal{B}'}_{\mathcal{B}'}(f) = P^{-1}\, M^{\mathcal{B}}_{\mathcal{B}}(f)\, P .
$$
En los cálculos, $\mathcal{B}$ y $\mathcal{C}$ son las bases canónicas, $P$ y $Q$ tienen por columnas los vectores de las bases nuevas y la fórmula da la matriz de $f$ respecto de las bases nuevas mediante dos productos y una inversa.

:::dimostrazione
Se escribe $f = \operatorname{id}_W \circ f \circ \operatorname{id}_V$, donde $\operatorname{id}_V$ va de $V$ con la base $\mathcal{B}'$ a $V$ con la base $\mathcal{B}$, $f$ va de $V$ con la base $\mathcal{B}$ a $W$ con la base $\mathcal{C}$ y $\operatorname{id}_W$ va de $W$ con la base $\mathcal{C}$ a $W$ con la base $\mathcal{C}'$. Por la fórmula de la **matriz de la composición** se tiene
$$
M^{\mathcal{B}'}_{\mathcal{C}'}(f) = M^{\mathcal{C}}_{\mathcal{C}'}(\operatorname{id}_W)\, M^{\mathcal{B}}_{\mathcal{C}}(f)\, M^{\mathcal{B}'}_{\mathcal{B}}(\operatorname{id}_V) ,
$$
y por la fórmula de la matriz de la aplicación inversa, $M^{\mathcal{C}}_{\mathcal{C}'}(\operatorname{id}_W) = \big( M^{\mathcal{C}'}_{\mathcal{C}}(\operatorname{id}_W) \big)^{-1} = Q^{-1}$.
:::
::::

:::richiamo{titolo="Matriz de la composición"}
Si $f : U \to V$ y $g : V \to W$ son lineales y $\mathcal{A}$, $\mathcal{B}$, $\mathcal{C}$ son bases de $U$, $V$, $W$, respectivamente, entonces $M^{\mathcal{A}}_{\mathcal{C}}(g \circ f) = M^{\mathcal{B}}_{\mathcal{C}}(g)\, M^{\mathcal{A}}_{\mathcal{B}}(f)$.
:::

:::esempio{titolo="Una base en la que la matriz es diagonal"}
Sea $f$ el endomorfismo de $\mathbb{R}^2$ con matriz $A$ respecto de la base canónica y sea $\mathcal{B}' = \big( (1, 1), (2, 1) \big)$. Entonces
$$
A =
\begin{pmatrix} 4 & -2 \\ 1 & 1 \end{pmatrix} ,
\qquad
P =
\begin{pmatrix} 1 & 2 \\ 1 & 1 \end{pmatrix} ,
\qquad
P^{-1} =
\begin{pmatrix} -1 & 2 \\ 1 & -1 \end{pmatrix} ,
$$
$$
P^{-1} A P =
\begin{pmatrix} -1 & 2 \\ 1 & -1 \end{pmatrix}
\begin{pmatrix} 2 & 6 \\ 2 & 3 \end{pmatrix}
=
\begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix} .
$$
El resultado se aprecia en los vectores de la base nueva, ya que $f(1, 1) = (2, 2) = 2\,(1, 1)$ y $f(2, 1) = (6, 3) = 3\,(2, 1)$. Respecto de $\mathcal{B}'$, la matriz es **diagonal**. La búsqueda de bases de este tipo se estudia en el tema de valores propios y diagonalización.

::grafico{vettori="0,0,6,3;0,0,2,2;0,0,2,1;0,0,1,1" etichette="3.3,1.05,f(b₂);0.75,1.55,f(b₁);1.25,0.22,b₂;0.3,0.65,b₁" segmenti="0,0,3.4,3.4;0,0,6.6,3.3" xmin=-0.5 xmax=6.9 ymin=-0.5 ymax=3.7 uguale=1 titolo="Los vectores $b_1 = (1, 1)$ y $b_2 = (2, 1)$ y sus imágenes $f(b_1) = 2\,b_1$ y $f(b_2) = 3\,b_2$. Cada vector permanece en la recta que lo une con el origen"}

:::

:::definizione{#matrici-simili titolo="Matrices semejantes"}
Dos matrices $A, A' \in M_n(\mathbb{R})$ son **semejantes** si existe una matriz invertible $P \in M_n(\mathbb{R})$ tal que $A' = P^{-1} A P$. Por la fórmula del cambio de base, las matrices asociadas a un mismo endomorfismo respecto de bases distintas son semejantes. Recíprocamente, si $A' = P^{-1} A P$, las columnas de $P$ forman una base de $\mathbb{R}^n$ respecto de la cual la matriz del endomorfismo $x \mapsto Ax$ es $A'$.
:::

::::teorema{#invarianti-per-similitudine titolo="Invariantes por semejanza"}
Si $A, A' \in M_n(\mathbb{R})$ son semejantes, tienen el mismo determinante, la misma traza y el mismo rango. Estas tres cantidades dependen, por tanto, solo del endomorfismo y sirven para demostrar que dos matrices **no son semejantes**. Las matrices $\begin{pmatrix} 3 & 1 \\ 2 & 0 \end{pmatrix}$ y $\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ tienen ambas traza $3$, pero sus determinantes son $-2$ y $2$, por lo que no son semejantes.

:::dimostrazione
Sea $A' = P^{-1} A P$. Por el **teorema de Binet**, $\det A' = \det P^{-1} \det A \det P = \det A$, ya que $\det P^{-1} \det P = \det I_n = 1$. Para la traza se utiliza la igualdad $\operatorname{tr}(XY) = \operatorname{tr}(YX)$, válida para $X, Y \in M_n(\mathbb{R})$ porque ambas trazas son iguales a $\sum_{i,j} x_{ij} y_{ji}$. Con $X = P^{-1}$ y $Y = AP$ se obtiene $\operatorname{tr} A' = \operatorname{tr}(A P P^{-1}) = \operatorname{tr} A$. Por último, $A$ y $A'$ son matrices del mismo endomorfismo $f$, por lo que el rango de ambas es $\dim \operatorname{Im} f$.
:::
::::

:::richiamo{titolo="Teorema de Binet"}
Si $A, B \in M_n(\mathbb{R})$, entonces $\det(AB) = \det A \det B$.
:::

:::attenzione
La igualdad del determinante, la traza y el rango *no* basta para garantizar la semejanza. Las matrices $I_2$ y $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ tienen determinante $1$, traza $2$ y rango $2$. Sin embargo, la única matriz semejante a $I_2$ es la propia $I_2$, ya que $P^{-1} I_2 P = I_2$ para toda matriz invertible $P$. Por tanto, las dos matrices **no son semejantes**.
:::

## Aplicaciones lineales con un parámetro

:::osservazione{#applicazioni-con-parametro titolo="Discusión en función del parámetro"}
Cuando la matriz $A_k$ de $f$ depende de un parámetro $k$, la discusión se basa en el rango de $A_k$.

- Si $A_k$ es cuadrada, se calcula $\det A_k$. Para los valores de $k$ tales que $\det A_k \neq 0$, la aplicación es un isomorfismo, con $\ker f = \{0\}$ y $\operatorname{Im} f = W$.
- Para cada valor que anula el determinante, se sustituye $k$ por ese valor en la matriz y se calculan el rango, el núcleo y la imagen como en una matriz numérica.
- Si $A_k$ no es cuadrada, se reduce a la forma escalonada manteniendo $k$ en los cálculos y se identifican los valores de $k$ para los que se anula una fila. También se pueden utilizar los menores y el teorema de los menores orlados.

Determinar si un vector $w$ pertenece a $\operatorname{Im} f$ equivale a decidir si el sistema $A_k x = w$ tiene solución. Para ello se aplica el **teorema de Rouché-Frobenius** (véase el tema de sistemas lineales).
:::

:::esempio{titolo="Un endomorfismo con un parámetro"}
Sea $f_k$ el endomorfismo de $\mathbb{R}^3$ con matriz
$$
A_k =
\begin{pmatrix}
1 & 2 & 0 \\
2 & k & 1 \\
0 & 1 & 1
\end{pmatrix} ,
\qquad
\det A_k = 1 \cdot (k - 1) - 2 \cdot (2 - 0) = k - 5 .
$$
Para $k \neq 5$, la aplicación es un **isomorfismo**. Para $k = 5$, la reducción $R_2 \to R_2 - 2R_1$ da la fila $(0, 1, 1)$, igual a la tercera, de modo que el rango es $2$. El sistema reducido $x + 2y = 0$, $y + z = 0$ da $\ker f_5 = \langle (2, -1, 1) \rangle$. Las dos primeras columnas generan la imagen, $\operatorname{Im} f_5 = \langle (1, 2, 0), (2, 5, 1) \rangle$, y al igualar a cero el determinante que se obtiene añadiendo la columna $(x, y, z)$ se deduce la ecuación cartesiana $2x - y + z = 0$.
:::
