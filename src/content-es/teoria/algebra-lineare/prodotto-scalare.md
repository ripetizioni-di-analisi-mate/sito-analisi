---
titolo: "Producto escalar, ortogonalidad y teorema espectral"
sommario: "El producto escalar estándar, la norma y los ángulos, las bases ortonormales, las proyecciones ortogonales mediante el método de Gram-Schmidt, los mínimos cuadrados, las matrices ortogonales, la diagonalización ortogonal de matrices simétricas y las formas cuadráticas."
---

## Producto escalar estándar y norma

:::definizione{#prodotto-scalare-standard titolo="Producto escalar estándar"}
Dados $u = (u_1, \dots, u_n)$ y $v = (v_1, \dots, v_n)$ en $\mathbb{R}^n$, el **producto escalar estándar** de $u$ y $v$ es el número real
$$
\langle u, v \rangle = u_1 v_1 + u_2 v_2 + \dots + u_n v_n ,
$$
que también se denota por $u \cdot v$. Si escribimos los vectores en columna, obtenemos $\langle u, v \rangle = u^T v$, es decir, el producto de la fila $u^T$ por la columna $v$ según la regla de multiplicación de matrices. Esta expresión es la que se utiliza en los cálculos matriciales. Para $u = (1, 2, -1)$ y $v = (3, 0, 1)$ se obtiene $\langle u, v \rangle = 3 + 0 - 1 = 2$. En $\mathbb{R}^2$ y en $\mathbb{R}^3$ la definición coincide con la del producto escalar de vectores geométricos, que se estudia en el tema sobre vectores en el plano y en el espacio.
:::

:::teorema{#proprieta-prodotto-scalare titolo="Propiedades del producto escalar"}
Para cualesquiera $u, v, w \in \mathbb{R}^n$ y cualesquiera $\alpha, \beta \in \mathbb{R}$ se cumplen las siguientes propiedades.

- Por **simetría**, $\langle u, v \rangle = \langle v, u \rangle$.
- Por **bilinealidad**, $\langle \alpha u + \beta w, v \rangle = \alpha \langle u, v \rangle + \beta \langle w, v \rangle$, y lo mismo se cumple en el segundo argumento.
- El producto escalar es **definido positivo**, es decir, $\langle v, v \rangle = v_1^2 + \dots + v_n^2 \geq 0$, con igualdad *solo si* $v = 0$.

Las tres propiedades se deducen directamente de la definición, ya que el producto escalar es una suma de productos de componentes. La bilinealidad permite desarrollar los productos como en álgebra. Por ejemplo, $\langle u + v, u + v \rangle = \langle u, u \rangle + 2\langle u, v \rangle + \langle v, v \rangle$.
:::

:::osservazione{#prodotto-scalare-generale titolo="Productos escalares en un espacio vectorial"}
En cualquier espacio vectorial real $V$ se llama **producto escalar** a toda función $\langle \cdot, \cdot \rangle : V \times V \to \mathbb{R}$ simétrica, bilineal y definida positiva. Un ejemplo en $M_n(\mathbb{R})$ es $\langle A, B \rangle = \operatorname{tr}(A^T B)$, que se obtiene sumando los productos de los elementos que ocupan la misma posición. Las definiciones y los teoremas de este tema solo utilizan estas tres propiedades, por lo que son válidos para cualquier producto escalar. En los ejercicios de examen casi siempre se utiliza el producto escalar estándar de $\mathbb{R}^n$.
:::

:::definizione{#norma titolo="Norma y distancia"}
La **norma** de $v \in \mathbb{R}^n$ es el número
$$
\|v\| = \sqrt{\langle v, v \rangle} = \sqrt{v_1^2 + \dots + v_n^2} ,
$$
y la **distancia** entre $u$ y $v$ es $d(u, v) = \|u - v\|$. Como el producto escalar es definido positivo, la norma *solo* se anula para el vector nulo. De la bilinealidad se deduce que $\|\alpha v\| = |\alpha|\, \|v\|$. Un vector de norma $1$ se llama **vector unitario**. Si $v \neq 0$, el vector $\dfrac{v}{\|v\|}$ es un vector unitario con la misma dirección y el mismo sentido que $v$. El proceso de pasar de $v$ a su vector unitario se llama *normalización*. Para $v = (1, 2, -1)$ se tiene $\|v\| = \sqrt{6}$, por lo que el vector unitario es $\dfrac{1}{\sqrt{6}}\,(1, 2, -1)$.
:::

## Desigualdad de Cauchy-Schwarz y ángulo entre vectores

::::teorema{#cauchy-schwarz titolo="Desigualdad de Cauchy-Schwarz"}
Para cualesquiera $u, v \in \mathbb{R}^n$ se cumple
$$
|\langle u, v \rangle| \leq \|u\|\, \|v\| ,
$$
y se alcanza la igualdad *si y solo si* $u$ y $v$ son linealmente dependientes. La desigualdad garantiza que, si $u$ y $v$ son no nulos, el cociente $\dfrac{\langle u, v \rangle}{\|u\|\, \|v\|}$ pertenece a $[-1, 1]$. En este hecho se basa la definición de ángulo en $\mathbb{R}^n$.

:::dimostrazione
Si $v = 0$, ambos miembros son nulos y los vectores son dependientes. Supongamos que $v \neq 0$. Para todo $t \in \mathbb{R}$, como el producto escalar es definido positivo y bilineal, se tiene
$$
0 \leq \|u - t v\|^2 = \|v\|^2\, t^2 - 2 \langle u, v \rangle\, t + \|u\|^2 .
$$
El segundo miembro es un polinomio de segundo grado en $t$ con coeficiente principal positivo. Como el polinomio no toma valores negativos, su discriminante es menor o igual que cero, de modo que
$$
4 \langle u, v \rangle^2 - 4 \|u\|^2 \|v\|^2 \leq 0 ,
$$
es decir, $\langle u, v \rangle^2 \leq \|u\|^2 \|v\|^2$. Al extraer la raíz cuadrada se obtiene la desigualdad buscada. El discriminante es nulo si y solo si el polinomio tiene una raíz $t_0$, es decir, si y solo si $\|u - t_0 v\| = 0$. Como el producto escalar es definido positivo, esto equivale a que $u = t_0 v$, es decir, a que $u$ y $v$ sean linealmente dependientes.
:::
::::

::::teorema{#disuguaglianza-triangolare titolo="Desigualdad triangular"}
Para cualesquiera $u, v \in \mathbb{R}^n$ se cumple $\|u + v\| \leq \|u\| + \|v\|$. En términos de distancias, $d(u, w) \leq d(u, v) + d(v, w)$ para cualesquiera $u, v, w$. En un triángulo, la longitud de cada lado es menor o igual que la suma de las longitudes de los otros dos.

:::dimostrazione
Al desarrollar la expresión por bilinealidad y aplicar la **desigualdad de Cauchy-Schwarz** se obtiene
$$
\|u + v\|^2 = \|u\|^2 + 2 \langle u, v \rangle + \|v\|^2 \leq \|u\|^2 + 2 \|u\|\,\|v\| + \|v\|^2 = \left( \|u\| + \|v\| \right)^2 ,
$$
y basta con extraer la raíz cuadrada para obtener el resultado, ya que ambos miembros son no negativos.
:::
::::

:::definizione{#angolo-tra-vettori titolo="Ángulo entre dos vectores"}
Sean $u, v \in \mathbb{R}^n$ dos vectores no nulos. El **ángulo** entre $u$ y $v$ es el único $\theta \in [0, \pi]$ tal que
$$
\cos \theta = \frac{\langle u, v \rangle}{\|u\|\, \|v\|} .
$$
La desigualdad de Cauchy-Schwarz garantiza que la definición tiene sentido para todo $n$. En $\mathbb{R}^2$ y en $\mathbb{R}^3$ se obtiene el ángulo geométrico. Para dos vectores no nulos y no colineales, el signo del producto escalar determina el tipo de ángulo. El ángulo $\theta$ es agudo si $\langle u, v \rangle > 0$, recto si $\langle u, v \rangle = 0$ y obtuso si $\langle u, v \rangle < 0$. Para $u = (3, 1)$ y $v = (1, 2)$ se tiene $\langle u, v \rangle = 5$, $\|u\| = \sqrt{10}$ y $\|v\| = \sqrt{5}$, por lo que $\cos\theta = \dfrac{5}{\sqrt{50}} = \dfrac{1}{\sqrt{2}}$ y $\theta = \dfrac{\pi}{4}$.

::grafico{vettori="0,0,3,1;0,0,1,2" curve="0.9*cos(t),0.9*sin(t),0.3218,1.1071" etichette="1.05,0.75,θ;1.6,0.25,u;0.2,1.1,v" xmin=-0.6 xmax=3.6 ymin=-0.6 ymax=2.6 uguale=1 titolo="Los vectores $u = (3, 1)$ y $v = (1, 2)$ forman un ángulo de $\theta = \dfrac{\pi}{4}$, ya que $\cos\theta = \dfrac{1}{\sqrt{2}}$"}

:::

## Ortogonalidad y bases ortonormales

:::definizione{#vettori-ortogonali titolo="Vectores ortogonales"}
Dos vectores $u, v \in \mathbb{R}^n$ son **ortogonales**, y se escribe $u \perp v$, si $\langle u, v \rangle = 0$. Un conjunto de vectores $\{ v_1, \dots, v_k \}$ se dice **ortogonal** si sus vectores son ortogonales dos a dos, y **ortonormal** si, además, cada $v_i$ es un vector unitario, es decir, si
$$
\langle v_i, v_j \rangle =
\begin{cases}
1 & \text{si } i = j \\[4pt]
0 & \text{si } i \neq j
\end{cases}
$$
El vector nulo es ortogonal a cualquier vector. En $\mathbb{R}^4$, los vectores $(1, 1, 2, -1)$ y $(2, 1, -1, 1)$ son ortogonales porque $2 + 1 - 2 - 1 = 0$.
:::

:::teorema{#teorema-di-pitagora titolo="Teorema de Pitágoras"}
Si $u, v \in \mathbb{R}^n$ son ortogonales, entonces $\|u + v\|^2 = \|u\|^2 + \|v\|^2$. Esto se deduce del desarrollo $\|u + v\|^2 = \|u\|^2 + 2\langle u, v \rangle + \|v\|^2$, en el que el término central se anula por hipótesis. Por inducción, la fórmula se extiende a cualquier número de vectores ortogonales dos a dos. El teorema servirá para demostrar que la distancia mínima a un subespacio se alcanza en la proyección ortogonal.
:::

::::teorema{#ortogonali-indipendenti titolo="Independencia de los vectores ortogonales"}
Si $v_1, \dots, v_k \in \mathbb{R}^n$ son no nulos y ortogonales dos a dos, entonces son **linealmente independientes**. Por tanto, un conjunto ortogonal de $n$ vectores no nulos de $\mathbb{R}^n$ es una base, sin necesidad de calcular un rango ni un determinante.

:::dimostrazione
Supongamos que $\alpha_1 v_1 + \dots + \alpha_k v_k = 0$. Fijamos un índice $j$ y calculamos el producto escalar de ambos miembros con $v_j$. Por bilinealidad y dado que $\langle v_i, v_j \rangle = 0$ para $i \neq j$, se obtiene
$$
0 = \langle \alpha_1 v_1 + \dots + \alpha_k v_k, v_j \rangle = \alpha_j \langle v_j, v_j \rangle = \alpha_j \|v_j\|^2 .
$$
Como $v_j \neq 0$, se tiene $\|v_j\|^2 > 0$ y, por tanto, $\alpha_j = 0$. El índice $j$ es arbitrario, por lo que todos los coeficientes son nulos y los vectores son independientes.
:::
::::

:::definizione{#base-ortonormale titolo="Base ortonormal"}
Una base de un subespacio $W \subseteq \mathbb{R}^n$ se dice **ortogonal** si sus vectores son ortogonales dos a dos, y **ortonormal** si, además, son unitarios. La base canónica $e_1, \dots, e_n$ es ortonormal. Para obtener una base ortonormal a partir de una base ortogonal se divide cada vector por su norma. Por ejemplo, los vectores $(1, 1)$ y $(1, -1)$ son ortogonales, por lo que $\dfrac{1}{\sqrt{2}}\,(1, 1)$ y $\dfrac{1}{\sqrt{2}}\,(1, -1)$ forman una base ortonormal de $\mathbb{R}^2$. En una base ortonormal, cada coordenada se calcula mediante un producto escalar, como establece el siguiente teorema.
:::

::::teorema{#coordinate-base-ortonormale titolo="Coordenadas respecto de una base ortonormal"}
Sea $\{ e_1, \dots, e_k \}$ una base ortonormal del subespacio $W$. Entonces, para todo $w \in W$ se cumple
$$
w = \langle w, e_1 \rangle\, e_1 + \dots + \langle w, e_k \rangle\, e_k ,
$$
es decir, la coordenada $i$-ésima de $w$ es el producto escalar $\langle w, e_i \rangle$. Si la base solo es ortogonal y sus vectores son $w_1, \dots, w_k$, la coordenada $i$-ésima es $\dfrac{\langle w, w_i \rangle}{\langle w_i, w_i \rangle}$. En ambos casos se evita resolver un sistema lineal.

:::dimostrazione
Como $\{ e_1, \dots, e_k \}$ es una base de $W$, existen $\alpha_1, \dots, \alpha_k$ tales que $w = \alpha_1 e_1 + \dots + \alpha_k e_k$. Al calcular el producto escalar de ambos miembros con $e_j$ y utilizar que $\langle e_i, e_j \rangle = 0$ para $i \neq j$ y que $\langle e_j, e_j \rangle = 1$, se obtiene $\langle w, e_j \rangle = \alpha_j$. Para una base ortogonal, el mismo cálculo da $\langle w, w_j \rangle = \alpha_j \langle w_j, w_j \rangle$, de donde se deduce la segunda fórmula.
:::
::::

:::esempio{titolo="Coordenadas en una base ortonormal del plano"}
Respecto de la base ortonormal $e_1 = \dfrac{1}{\sqrt{2}}\,(1, 1)$, $e_2 = \dfrac{1}{\sqrt{2}}\,(1, -1)$, el vector $v = (3, 1)$ tiene por coordenadas
$$
\langle v, e_1 \rangle = \frac{4}{\sqrt{2}} = 2\sqrt{2},
\qquad
\langle v, e_2 \rangle = \frac{2}{\sqrt{2}} = \sqrt{2} .
$$
Para comprobar el resultado, basta observar que $2\sqrt{2}\, e_1 + \sqrt{2}\, e_2 = (2, 2) + (1, -1) = (3, 1)$.
:::

## Proyección ortogonal

:::definizione{#proiezione-su-un-vettore titolo="Proyección ortogonal sobre un vector"}
Sean $u, v \in \mathbb{R}^n$ con $u \neq 0$. La **proyección ortogonal** de $v$ sobre $u$ es el vector
$$
\operatorname{pr}_u(v) = \frac{\langle v, u \rangle}{\langle u, u \rangle}\, u .
$$
Es el único múltiplo de $u$ tal que la diferencia $v - \operatorname{pr}_u(v)$ es ortogonal a $u$. En efecto, $\langle v - t u, u \rangle = \langle v, u \rangle - t \langle u, u \rangle$ solo se anula para $t = \dfrac{\langle v, u \rangle}{\langle u, u \rangle}$. Así, $v$ se escribe como suma de un vector paralelo a $u$ y otro ortogonal a $u$. Para $u = (2, 1)$ y $v = (3, 4)$ se tiene $\langle v, u \rangle = 10$ y $\langle u, u \rangle = 5$, por lo que $\operatorname{pr}_u(v) = 2u = (4, 2)$ y $v - \operatorname{pr}_u(v) = (-1, 2)$. Este último vector es ortogonal a $u$.

::grafico{vettori="0,0,2,1;0,0,3,4;0,0,4,2;4,2,3,4,v − p" etichette="1.2,0.1,u;1.1,2.2,v;3,1,p" segmenti="-1,-0.5,5,2.5" xmin=-1 xmax=5 ymin=-0.8 ymax=4.5 uguale=1 titolo="La proyección $p = \operatorname{pr}_u(v) = (4, 2)$ de $v = (3, 4)$ sobre la recta generada por $u = (2, 1)$ (línea discontinua). La diferencia $v - p = (-1, 2)$ es ortogonal a la recta"}

:::

::::teorema{#proiezione-su-sottospazio titolo="Proyección ortogonal sobre un subespacio"}
Sea $W \subseteq \mathbb{R}^n$ un subespacio con base ortogonal $\{ w_1, \dots, w_k \}$ y sea $v \in \mathbb{R}^n$. El vector
$$
P_W(v) = \frac{\langle v, w_1 \rangle}{\langle w_1, w_1 \rangle}\, w_1 + \dots + \frac{\langle v, w_k \rangle}{\langle w_k, w_k \rangle}\, w_k
$$
pertenece a $W$ y la diferencia $v - P_W(v)$ es ortogonal a *todo* vector de $W$. Además, $P_W(v)$ es el único vector de $W$ con esta propiedad y se llama **proyección ortogonal** de $v$ sobre $W$. La fórmula suma las proyecciones de $v$ sobre los vectores de la base y *solo* es válida para una base ortogonal. Si la base de $W$ no es ortogonal, se ortogonaliza mediante el método de Gram-Schmidt.

:::dimostrazione
El vector $P_W(v)$ es combinación lineal de $w_1, \dots, w_k$, por lo que pertenece a $W$. Para cada índice $j$, como $\langle w_i, w_j \rangle = 0$ para $i \neq j$, se tiene
$$
\langle P_W(v), w_j \rangle = \frac{\langle v, w_j \rangle}{\langle w_j, w_j \rangle}\, \langle w_j, w_j \rangle = \langle v, w_j \rangle ,
$$
por lo que $\langle v - P_W(v), w_j \rangle = 0$. Todo vector de $W$ es combinación lineal de los $w_j$, de modo que, por bilinealidad, $v - P_W(v)$ es ortogonal a todo $W$. Para demostrar la unicidad, sean $p, p' \in W$ tales que tanto $v - p$ como $v - p'$ son ortogonales a $W$. Entonces $p - p' = (v - p') - (v - p)$ es ortogonal a $W$ y pertenece a $W$. Por tanto, es ortogonal a sí mismo y se cumple $\|p - p'\|^2 = 0$, es decir, $p = p'$.
:::
::::

::::teorema{#distanza-da-sottospazio titolo="Distancia a un subespacio"}
Sea $W \subseteq \mathbb{R}^n$ un subespacio y sea $v \in \mathbb{R}^n$. Para todo $w \in W$ se cumple
$$
\|v - P_W(v)\| \leq \|v - w\| ,
$$
con igualdad *solo si* $w = P_W(v)$. Por tanto, la proyección ortogonal es el punto de $W$ **más cercano** a $v$ y la **distancia** de $v$ a $W$ es $d(v, W) = \|v - P_W(v)\|$.

:::dimostrazione
Para todo $w \in W$ podemos escribir $v - w = \left( v - P_W(v) \right) + \left( P_W(v) - w \right)$. El primer sumando es ortogonal a $W$ y el segundo pertenece a $W$, por lo que los dos sumandos son ortogonales. Por el **teorema de Pitágoras** se tiene
$$
\|v - w\|^2 = \|v - P_W(v)\|^2 + \|P_W(v) - w\|^2 \geq \|v - P_W(v)\|^2 ,
$$
con igualdad si y solo si $\|P_W(v) - w\| = 0$, es decir, $w = P_W(v)$.
:::
::::

:::esempio{titolo="Proyección sobre un plano del espacio"}
Sean $W = \langle (1, 0, 1), (1, 1, -1) \rangle$ y $v = (2, 3, 2)$. Los dos generadores son ortogonales, ya que $1 + 0 - 1 = 0$, por lo que podemos aplicar directamente la fórmula y obtener
$$
P_W(v) = \frac{4}{2}\,(1, 0, 1) + \frac{3}{3}\,(1, 1, -1) = (3, 1, 1) .
$$
La diferencia $v - P_W(v) = (-1, 2, 1)$ es ortogonal a ambos generadores, como afirma el teorema, y la distancia de $v$ a $W$ es $\|(-1, 2, 1)\| = \sqrt{6}$.
:::

::::teorema{#matrice-di-proiezione titolo="Matriz de la proyección ortogonal"}
Sea $W \subseteq \mathbb{R}^n$ un subespacio con base ortonormal $\{ q_1, \dots, q_k \}$ y sea $Q$ la matriz de tamaño $n \times k$ cuyas columnas son $q_1, \dots, q_k$. Si escribimos los vectores en columna, se tiene
$$
P_W(v) = Q Q^T v \qquad \text{para todo } v \in \mathbb{R}^n ,
$$
es decir, la proyección ortogonal sobre $W$ es la aplicación lineal cuya matriz respecto de la base canónica es $P = Q Q^T$. La matriz $P$ es simétrica y cumple $P^2 = P$. Sus únicos valores propios posibles son $1$ y $0$. El subespacio propio asociado a $1$ es $W$ y el asociado a $0$ está formado por los vectores ortogonales a $W$. La matriz $P$ es diagonalizable. Para una recta $W = \langle u \rangle$, la fórmula se reduce a $P = \dfrac{u\, u^T}{u^T u}$. Si $W$ es el subespacio de los vectores ortogonales a un vector $n \neq 0$, es decir, el subespacio de ecuación $\langle n, x \rangle = 0$, la proyección se obtiene restando a $v$ su proyección sobre $n$, por lo que
$$
P = I_n - \frac{n\, n^T}{n^T n} .
$$

:::dimostrazione
Las componentes del vector $Q^T v$ son los productos escalares $\langle q_1, v \rangle, \dots, \langle q_k, v \rangle$, por lo que
$$
Q Q^T v = \langle v, q_1 \rangle\, q_1 + \dots + \langle v, q_k \rangle\, q_k ,
$$
que es la fórmula de la proyección sobre $W$ expresada en una base ortonormal, para la cual $\langle q_i, q_i \rangle = 1$. La matriz $P$ es simétrica porque $(Q Q^T)^T = Q Q^T$. Las columnas de $Q$ son ortonormales, por lo que $Q^T Q = I_k$ y $P^2 = Q\,(Q^T Q)\,Q^T = Q Q^T = P$. Si $w \in W$, su proyección sobre $W$ es el propio $w$, así que $P w = w$. Si $v$ es ortogonal a $W$, entonces $Q^T v = 0$ y $P v = 0$. Cualquier vector se puede expresar como $v = P_W(v) + \bigl( v - P_W(v) \bigr)$, suma de un vector de $W$ y otro ortogonal a $W$. Por tanto, los vectores propios asociados a $1$ y a $0$ generan $\mathbb{R}^n$ y la matriz $P$ es diagonalizable. Para demostrar la última fórmula, observamos que el vector $v - \operatorname{pr}_n(v)$ es ortogonal a $n$ y, por tanto, pertenece a $W$. La diferencia entre $v$ y este vector es $\operatorname{pr}_n(v)$, que es ortogonal a $W$. Por la unicidad de la proyección se tiene
$$
P_W(v) = v - \frac{\langle v, n \rangle}{\langle n, n \rangle}\, n = \left( I_n - \frac{n\, n^T}{n^T n} \right) v .
$$
:::
::::

:::esempio{titolo="Matriz de la proyección sobre un plano"}
Sea $W$ el plano de $\mathbb{R}^3$ de ecuación $x + y - 2z = 0$, con vector normal $n = (1, 1, -2)$ y $n^T n = 6$. Entonces
$$
P = I_3 - \frac{1}{6}
\begin{pmatrix} 1 & 1 & -2 \\ 1 & 1 & -2 \\ -2 & -2 & 4 \end{pmatrix}
= \frac{1}{6}
\begin{pmatrix} 5 & -1 & 2 \\ -1 & 5 & 2 \\ 2 & 2 & 2 \end{pmatrix} .
$$
Al valor propio $1$ le corresponde el subespacio propio $W = \langle (1, -1, 0), (2, 0, 1) \rangle$ y al valor propio $0$ le corresponde el subespacio propio $\langle (1, 1, -2) \rangle$. Si tomamos estos tres vectores como columnas, obtenemos la siguiente matriz que diagonaliza $P$.
$$
M = \begin{pmatrix} 1 & 2 & 1 \\ -1 & 0 & 1 \\ 0 & 1 & -2 \end{pmatrix} , \qquad
M^{-1} P\, M = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{pmatrix} .
$$
:::

## El método de Gram-Schmidt

::::teorema{#gram-schmidt titolo="Método de Gram-Schmidt"}
Sean $v_1, \dots, v_k \in \mathbb{R}^n$ vectores linealmente independientes. Los vectores definidos por las fórmulas
$$
\begin{aligned}
u_1 &= v_1 \\[6pt]
u_2 &= v_2 - \frac{\langle v_2, u_1 \rangle}{\langle u_1, u_1 \rangle}\, u_1 \\[6pt]
u_3 &= v_3 - \frac{\langle v_3, u_1 \rangle}{\langle u_1, u_1 \rangle}\, u_1 - \frac{\langle v_3, u_2 \rangle}{\langle u_2, u_2 \rangle}\, u_2
\end{aligned}
$$
y así sucesivamente, restando a cada $v_j$ sus proyecciones sobre los $u_i$ ya construidos, son no nulos y ortogonales dos a dos. Además, para todo $j$ se cumple $\langle u_1, \dots, u_j \rangle = \langle v_1, \dots, v_j \rangle$. Al dividir cada $u_j$ por su norma se obtiene una **base ortonormal** de $\langle v_1, \dots, v_k \rangle$. Este método permite construir bases ortonormales de un subespacio dado, calcular proyecciones ortogonales y, en la diagonalización ortogonal, ortonormalizar una base de un subespacio propio.

:::dimostrazione
Procedemos por inducción sobre $j$. Para $j = 1$ se tiene $u_1 = v_1 \neq 0$. Supongamos que $u_1, \dots, u_{j-1}$ son no nulos, son ortogonales dos a dos y generan $W_{j-1} = \langle v_1, \dots, v_{j-1} \rangle$. La suma que se resta a $v_j$ es la proyección ortogonal $P_{W_{j-1}}(v_j)$. Por el **teorema de la proyección ortogonal sobre un subespacio**, $u_j = v_j - P_{W_{j-1}}(v_j)$ es ortogonal a $W_{j-1}$ y, en particular, a $u_1, \dots, u_{j-1}$. El vector $u_j$ es no nulo, pues de lo contrario $v_j = P_{W_{j-1}}(v_j)$ pertenecería a $W_{j-1}$, lo que contradice la independencia de $v_1, \dots, v_j$. Por último, $u_j$ es combinación lineal de $v_j$ y de vectores de $W_{j-1}$ y, a la inversa, $v_j = u_j + P_{W_{j-1}}(v_j)$. Por tanto, los conjuntos $\{ u_1, \dots, u_j \}$ y $\{ v_1, \dots, v_j \}$ generan el mismo subespacio.
:::
::::

:::esempio{titolo="Gram-Schmidt en el plano y en el espacio"}
En $\mathbb{R}^2$, con $v_1 = (3, 1)$ y $v_2 = (2, 4)$, se tiene $\langle v_2, v_1 \rangle = 10$ y $\langle v_1, v_1 \rangle = 10$, por lo que $u_2 = (2, 4) - (3, 1) = (-1, 3)$. En $\mathbb{R}^3$, con $v_1 = (1, 1, 0)$ y $v_2 = (1, 0, 1)$, se obtiene
$$
u_2 = (1, 0, 1) - \frac{1}{2}\,(1, 1, 0) = \left( \frac{1}{2}, -\frac{1}{2}, 1 \right) ,
$$
y la base ortonormal de $\langle v_1, v_2 \rangle$ está formada por $\dfrac{1}{\sqrt{2}}\,(1, 1, 0)$ y $\dfrac{1}{\sqrt{6}}\,(1, -1, 2)$.

::grafico{vettori="0,0,3,1,v₁;0,0,2,4,v₂;0,0,-1,3,u₂" segmenti="3,1,2,4" xmin=-1.8 xmax=3.8 ymin=-0.6 ymax=4.4 uguale=1 titolo="Aplicación de Gram-Schmidt en $\mathbb{R}^2$. A $v_2 = (2, 4)$ se le resta su proyección sobre $v_1$, que es el propio $v_1$, y queda $u_2 = (-1, 3)$, ortogonal a $v_1$"}

:::

:::osservazione{#gram-schmidt-nei-calcoli titolo="Cálculos con el método de Gram-Schmidt"}
Las proyecciones no cambian al sustituir un vector $u_i$ por un múltiplo no nulo suyo, ya que el vector $\dfrac{\langle v, u_i \rangle}{\langle u_i, u_i \rangle}\, u_i$ sigue siendo el mismo. Por tanto, en cada paso se puede multiplicar $u_i$ por un número que elimine los denominadores. En el ejemplo en $\mathbb{R}^3$ se utiliza $u_2 = (1, -1, 2)$ en lugar de $\left( \dfrac{1}{2}, -\dfrac{1}{2}, 1 \right)$. La normalización se realiza una sola vez, al final. Si en algún paso se obtiene $u_j = 0$, el vector $v_j$ es combinación lineal de los anteriores. Así, cuando se aplica a vectores dependientes, el método permite detectar la dependencia.
:::

## Complemento ortogonal

:::definizione{#complemento-ortogonale titolo="Complemento ortogonal"}
Sea $W \subseteq \mathbb{R}^n$ un subespacio. El **complemento ortogonal** de $W$ es el conjunto
$$
W^\perp = \{ v \in \mathbb{R}^n : \langle v, w \rangle = 0 \ \text{ para todo } w \in W \} .
$$
Por la bilinealidad del producto escalar, es un subespacio de $\mathbb{R}^n$. Si $W = \langle w_1, \dots, w_k \rangle$, un vector es ortogonal a todo $W$ si y solo si es ortogonal a los generadores. Por tanto, $W^\perp$ es el conjunto de soluciones del sistema homogéneo $\langle v, w_1 \rangle = 0, \dots, \langle v, w_k \rangle = 0$, cuya matriz de coeficientes tiene por filas los generadores. Para $W = \langle (1, 1, 0) \rangle$ en $\mathbb{R}^3$ se tiene $W^\perp = \{ x + y = 0 \} = \langle (1, -1, 0), (0, 0, 1) \rangle$.
:::

::::teorema{#dimensione-complemento titolo="Dimensión del complemento ortogonal"}
Sea $W \subseteq \mathbb{R}^n$ un subespacio. Entonces se cumplen las siguientes propiedades.

- $\dim W^\perp = n - \dim W$;
- $\mathbb{R}^n = W \oplus W^\perp$, es decir, todo $v \in \mathbb{R}^n$ se escribe de manera única como $v = w + w'$ con $w \in W$ y $w' \in W^\perp$, y la componente en $W$ es $w = P_W(v)$.
- $(W^\perp)^\perp = W$.

La segunda propiedad permite calcular una proyección de dos formas equivalentes. Podemos calcular $P_W(v)$ directamente o utilizar la igualdad $P_W(v) = v - P_{W^\perp}(v)$, que resulta más cómoda cuando $W^\perp$ tiene menor dimensión. Por ejemplo, para un plano de $\mathbb{R}^3$, el complemento $W^\perp$ es la recta generada por un vector normal $n$ y se tiene $P_W(v) = v - \operatorname{pr}_n(v)$.

:::dimostrazione
Sea $\{ w_1, \dots, w_k \}$ una base de $W$ y sea $A$ la matriz de tamaño $k \times n$ cuyas filas son los vectores $w_1, \dots, w_k$. Como $W^\perp$ es el conjunto de soluciones del sistema homogéneo $Ax = 0$ y se cumple $\operatorname{rk} A = k$, el número de parámetros libres es $n - k$ y, por tanto, $\dim W^\perp = n - \dim W$. Para todo $v$, el teorema de la proyección ortogonal da $v = P_W(v) + \left( v - P_W(v) \right)$, con el primer sumando en $W$ y el segundo en $W^\perp$. Además, $W \cap W^\perp = \{ 0 \}$, ya que todo vector ortogonal a sí mismo es nulo. Por tanto, la suma es directa. Por último, cada vector de $W$ es ortogonal a todos los vectores de $W^\perp$, por lo que $W \subseteq (W^\perp)^\perp$. Al aplicar dos veces la primera propiedad se obtiene $\dim (W^\perp)^\perp = n - (n - k) = k = \dim W$, y si un subespacio está contenido en otro de la misma dimensión, ambos coinciden.
:::
::::

:::richiamo{titolo="Soluciones de un sistema homogéneo"}
Si $A \in M_{k,n}(\mathbb{R})$, el conjunto de soluciones del sistema $Ax = 0$ es un subespacio de $\mathbb{R}^n$ de dimensión $n - \operatorname{rk} A$.
:::

:::osservazione{#complemento-forma-cartesiana titolo="Complemento de un subespacio dado en forma cartesiana"}
Si $W$ viene dado en forma cartesiana, es decir, como conjunto de soluciones de $Ax = 0$, cada ecuación expresa que $x$ es ortogonal a una fila de $A$. Por tanto, $W$ es el complemento ortogonal del subespacio generado por las filas de $A$ y, por la propiedad $(W^\perp)^\perp = W$, se tiene
$$
W^\perp = \langle \text{filas de } A \rangle ,
$$
cuya dimensión es $\operatorname{rk} A$. Así, tanto el paso de la forma paramétrica a la cartesiana como el paso inverso se reducen al cálculo de complementos ortogonales. Por ejemplo, el plano $W = \{ x + y - z = 0 \}$ de $\mathbb{R}^3$ tiene por complemento ortogonal $W^\perp = \langle (1, 1, -1) \rangle$ y el vector $(1, 1, -1)$ es normal al plano.

::grafico{f="x/2;-2*x" vettori="0,0,2,1;0,0,-1,2,n" etichette="1.3,0.2,w;2.3,1.55,W;-0.7,2.7,W⊥" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="En $\mathbb{R}^2$, el complemento ortogonal de la recta $W = \langle (2, 1) \rangle$ es la recta $W^\perp = \langle (-1, 2) \rangle$, de ecuación $2x + y = 0$"}

:::

:::definizione{#minimi-quadrati titolo="Solución por mínimos cuadrados"}
Sean $A \in M_{m,n}(\mathbb{R})$ y $b \in \mathbb{R}^m$. Cuando el sistema $Ax = b$ no tiene solución, se busca el vector $x$ para el que $Ax$ esté lo más cerca posible de $b$. Un vector $\hat{x} \in \mathbb{R}^n$ es una **solución por mínimos cuadrados** del sistema si
$$
\|A\hat{x} - b\| \leq \|Ax - b\| \qquad \text{para todo } x \in \mathbb{R}^n .
$$
El nombre se debe a que $\|Ax - b\|^2$ es la suma de los cuadrados de las diferencias entre los dos miembros de cada una de las $m$ ecuaciones. Si el sistema es compatible, las soluciones por mínimos cuadrados coinciden con las soluciones del sistema, ya que para ellas el residuo es nulo.
:::

::::teorema{#equazioni-normali titolo="Ecuaciones normales"}
Sean $A \in M_{m,n}(\mathbb{R})$ y $b \in \mathbb{R}^m$, y sea $W$ el subespacio de $\mathbb{R}^m$ generado por las columnas de $A$. Un vector $\hat{x}$ es una solución por mínimos cuadrados de $Ax = b$ *si y solo si* es solución del sistema de **ecuaciones normales**
$$
A^T A\, \hat{x} = A^T b ,
$$
que siempre es compatible. Para toda solución de este sistema se cumple $A\hat{x} = P_W(b)$. Si las columnas de $A$ son linealmente independientes, la matriz $A^T A$ es invertible y la solución es única y viene dada por
$$
\hat{x} = (A^T A)^{-1} A^T b .
$$
Este teorema se utiliza para ajustar un modelo a datos experimentales. Los coeficientes desconocidos del modelo son las componentes de $x$, cada medición proporciona una ecuación y normalmente hay más mediciones que coeficientes.

:::dimostrazione
Los vectores $Ax$ que se obtienen al variar $x \in \mathbb{R}^n$ son las combinaciones lineales de las columnas de $A$, es decir, los vectores de $W$. Por el teorema de la **distancia a un subespacio**, el único vector de $W$ más cercano a $b$ es $P_W(b)$. Por tanto, $\hat{x}$ es una solución por mínimos cuadrados si y solo si $A\hat{x} = P_W(b)$, y existe un vector $\hat{x}$ con esta propiedad porque $P_W(b) \in W$. Por el teorema de la proyección, la igualdad $A\hat{x} = P_W(b)$ equivale a que $b - A\hat{x}$ sea ortogonal a $W$, es decir, a cada columna de $A$. Los productos escalares de las columnas de $A$ con $b - A\hat{x}$ son las componentes del vector $A^T (b - A\hat{x})$, por lo que la condición se escribe como $A^T (b - A\hat{x}) = 0$, es decir, $A^T A\, \hat{x} = A^T b$. Supongamos ahora que las columnas de $A$ son linealmente independientes y que $A^T A\, x = 0$. Entonces $\|Ax\|^2 = x^T A^T A\, x = 0$, de donde se deduce que $Ax = 0$ y, por la independencia de las columnas, $x = 0$. El sistema homogéneo $A^T A\, x = 0$ solo tiene la solución nula, por lo que la matriz cuadrada $A^T A$ es invertible.
:::
::::

:::richiamo{titolo="Distancia a un subespacio"}
Si $W \subseteq \mathbb{R}^n$ es un subespacio y $v \in \mathbb{R}^n$, entonces $\|v - P_W(v)\| \leq \|v - w\|$ para todo $w \in W$, con igualdad solo si $w = P_W(v)$.
:::

:::esempio{titolo="Recta de mínimos cuadrados"}
Buscamos la recta $y = c_0 + c_1 t$ que mejor se ajusta a los puntos $(0, 1)$, $(1, 2)$ y $(2, 4)$. Al imponer que pase por los tres puntos, obtenemos el siguiente sistema incompatible con incógnitas $c_0$ y $c_1$.
$$
\begin{cases}
c_0 = 1 \\
c_0 + c_1 = 2 \\
c_0 + 2c_1 = 4
\end{cases}
\qquad
A = \begin{pmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 2 \end{pmatrix} , \quad
b = \begin{pmatrix} 1 \\ 2 \\ 4 \end{pmatrix} .
$$
Calculamos $A^T A = \begin{pmatrix} 3 & 3 \\ 3 & 5 \end{pmatrix}$ y $A^T b = \begin{pmatrix} 7 \\ 10 \end{pmatrix}$, por lo que las ecuaciones normales son
$$
\begin{cases}
3c_0 + 3c_1 = 7 \\
3c_0 + 5c_1 = 10
\end{cases}
$$
Al restar la primera ecuación de la segunda se obtiene $2c_1 = 3$, por lo que $c_1 = \dfrac{3}{2}$ y $c_0 = \dfrac{7}{3} - \dfrac{3}{2} = \dfrac{5}{6}$. La recta de mínimos cuadrados es $y = \dfrac{5}{6} + \dfrac{3}{2}\, t$. El vector de residuos $A\hat{x} - b = \left( -\dfrac{1}{6}, \dfrac{1}{3}, -\dfrac{1}{6} \right)$ es ortogonal a las dos columnas de $A$, como afirma el teorema.

::grafico{f="5/6+3*x/2" xmin=-0.5 xmax=2.8 ymin=-0.5 ymax=5.2 punti="0,1,pieno;1,2,pieno;2,4,pieno" titolo="La recta $y = \dfrac{5}{6} + \dfrac{3}{2}\, t$ minimiza la suma de los cuadrados de las distancias verticales de los tres puntos $(0, 1)$, $(1, 2)$ y $(2, 4)$ a la recta"}

:::

## Matrices ortogonales

:::definizione{#matrice-ortogonale titolo="Matriz ortogonal"}
Una matriz $Q \in M_n(\mathbb{R})$ se dice **ortogonal** si
$$
Q^T Q = I_n ,
$$
es decir, si $Q$ es invertible y $Q^{-1} = Q^T$. El elemento que ocupa la posición $(i, j)$ de $Q^T Q$ es el producto escalar de la columna $i$ por la columna $j$ de $Q$. Por tanto, la condición equivale a que las **columnas** de $Q$ formen una base ortonormal de $\mathbb{R}^n$. Como también se cumple $Q Q^T = I_n$, lo mismo ocurre con las filas. Así, para comprobar la ortogonalidad basta con calcular productos escalares entre columnas, y la inversa se obtiene al trasponer la matriz.
:::

::::teorema{#proprieta-matrici-ortogonali titolo="Propiedades de las matrices ortogonales"}
Sea $Q \in M_n(\mathbb{R})$ una matriz ortogonal. Entonces se cumplen las siguientes propiedades.

- $\langle Qu, Qv \rangle = \langle u, v \rangle$ para cualesquiera $u, v \in \mathbb{R}^n$, por lo que $Q$ conserva normas, distancias y ángulos.
- $\det Q = 1$ o $\det Q = -1$.
- Todo valor propio real de $Q$ es $1$ o $-1$.
- El producto de dos matrices ortogonales y la inversa de una matriz ortogonal son matrices ortogonales.

Las matrices ortogonales representan los cambios de base entre bases ortonormales y describen los movimientos rígidos que dejan fijo el origen. Son rotaciones si $\det Q = 1$ y composiciones de rotaciones con una simetría si $\det Q = -1$.

:::dimostrazione
La primera propiedad se deduce de la igualdad $\langle Qu, Qv \rangle = (Qu)^T (Qv) = u^T Q^T Q\, v = u^T v = \langle u, v \rangle$. Para la segunda, del **teorema de Binet** y de la igualdad $\det Q^T = \det Q$ se deduce que $(\det Q)^2 = \det(Q^T Q) = \det I_n = 1$. Para la tercera, si $Qv = \lambda v$ con $v \neq 0$, la primera propiedad da $\|v\| = \|Qv\| = |\lambda|\, \|v\|$ y, por tanto, $|\lambda| = 1$. Para la cuarta, si $Q$ y $R$ son ortogonales, entonces $(QR)^T (QR) = R^T Q^T Q R = R^T R = I_n$ y $(Q^{-1})^T Q^{-1} = Q Q^T = I_n$.
:::
::::

:::richiamo{titolo="Teorema de Binet"}
Si $A, B \in M_n(\mathbb{R})$, entonces $\det(AB) = \det A \cdot \det B$.
:::

:::esempio{titolo="Rotaciones y simetrías del plano"}
Las matrices ortogonales de orden $2$ se obtienen haciendo variar $\theta \in [0, 2\pi)$ en las siguientes expresiones.
$$
R_\theta =
\begin{pmatrix}
\cos\theta & -\sin\theta \\
\sin\theta & \cos\theta
\end{pmatrix},
\qquad
S_\theta =
\begin{pmatrix}
\cos\theta & \sin\theta \\
\sin\theta & -\cos\theta
\end{pmatrix} .
$$
La matriz $R_\theta$ tiene determinante $1$ y representa la **rotación** de ángulo $\theta$ alrededor del origen. La matriz $S_\theta$ tiene determinante $-1$ y representa la **simetría** respecto de la recta que pasa por el origen y forma un ángulo de $\dfrac{\theta}{2}$ con el eje $x$. Las columnas de $R_\theta$ son las imágenes de los vectores $e_1$ y $e_2$ de la base canónica y siguen siendo dos vectores unitarios ortogonales.

::grafico{curve="cos(t),sin(t),0,6.29" vettori="0,0,1,0,e₁;0,0,0,1,e₂;0,0,0.866,0.5;0,0,-0.5,0.866,Re₂" etichette="0.9,0.55,Re₁" xmin=-1.4 xmax=1.5 ymin=-1.3 ymax=1.4 uguale=1 titolo="La rotación $R_\theta$ con $\theta = \dfrac{\pi}{6}$ transforma la base canónica en la base ortonormal formada por las columnas $\left( \dfrac{\sqrt{3}}{2}, \dfrac{1}{2} \right)$ y $\left( -\dfrac{1}{2}, \dfrac{\sqrt{3}}{2} \right)$"}

:::

## El teorema espectral

::::teorema{#matrici-simmetriche titolo="Valores y vectores propios de una matriz simétrica"}
Sea $A \in M_n(\mathbb{R})$ una matriz simétrica, es decir, $A^T = A$. Entonces se cumplen las siguientes propiedades.

- $\langle Au, v \rangle = \langle u, Av \rangle$ para cualesquiera $u, v \in \mathbb{R}^n$.
- Todas las raíces del polinomio característico $p_A(\lambda)$ son **reales**.
- Los vectores propios asociados a valores propios distintos son **ortogonales**.

La segunda propiedad garantiza que el polinomio característico de una matriz simétrica siempre se descompone en factores reales de primer grado. La tercera afirma que los subespacios propios son ortogonales dos a dos.

:::dimostrazione
La primera propiedad se deduce de la igualdad $\langle Au, v \rangle = (Au)^T v = u^T A^T v = u^T A v = \langle u, Av \rangle$. Para demostrar la segunda, sea $\lambda \in \mathbb{C}$ una raíz de $p_A$ y sea $z \in \mathbb{C}^n$ un vector no nulo tal que $Az = \lambda z$. Al tomar conjugados, como $A$ es real, se tiene $A \bar{z} = \bar{\lambda} \bar{z}$. Al calcular el número $\bar{z}^T A z$ de dos maneras se obtiene
$$
\lambda\, \bar{z}^T z = \bar{z}^T A z = (A^T \bar{z})^T z = (A \bar{z})^T z = \bar{\lambda}\, \bar{z}^T z ,
$$
y, como $\bar{z}^T z = |z_1|^2 + \dots + |z_n|^2 > 0$, resulta $\lambda = \bar{\lambda}$, es decir, $\lambda \in \mathbb{R}$. Para demostrar la tercera propiedad, supongamos que $Au = \lambda u$ y $Av = \mu v$ con $\lambda \neq \mu$. Por la primera propiedad se tiene
$$
\lambda \langle u, v \rangle = \langle Au, v \rangle = \langle u, Av \rangle = \mu \langle u, v \rangle ,
$$
por lo que $(\lambda - \mu) \langle u, v \rangle = 0$ y, como $\lambda \neq \mu$, se obtiene $\langle u, v \rangle = 0$.
:::
::::

::::teorema{#teorema-spettrale titolo="Teorema espectral real"}
Sea $A \in M_n(\mathbb{R})$. Las siguientes condiciones son equivalentes.

- $A$ es simétrica.
- Existe una base ortonormal de $\mathbb{R}^n$ formada por vectores propios de $A$.
- Existe una matriz ortogonal $P$ tal que $P^T A P = D$ es diagonal.

En particular, **toda matriz simétrica real es diagonalizable** y la matriz que la diagonaliza se puede elegir ortogonal, de modo que $P^{-1} = P^T$. Por tanto, para una matriz simétrica no hace falta comparar las multiplicidades algebraicas y geométricas. Sabemos de antemano que es diagonalizable y solo queda construir $P$.

:::dimostrazione
La segunda y la tercera condición son equivalentes, ya que las columnas de $P$ son los vectores propios de la base y una matriz es ortogonal si y solo si sus columnas son ortonormales. Si se cumple la tercera condición, entonces $A = P D P^T$ y $A^T = P D^T P^T = P D P^T = A$, por lo que $A$ es simétrica.

Queda por demostrar que una matriz simétrica cumple la tercera condición. Procedemos por inducción sobre $n$. Para $n = 1$ el resultado es inmediato. Supongamos que $n \geq 2$. Por el teorema sobre matrices simétricas, $A$ tiene un valor propio real $\lambda_1$. Sea $q_1$ un vector propio asociado de norma $1$. Completamos $q_1$ hasta obtener una base ortonormal $q_1, \dots, q_n$ de $\mathbb{R}^n$, por ejemplo, mediante el método de Gram-Schmidt. Sea $Q$ la matriz ortogonal cuyas columnas son los vectores de esta base. La matriz $B = Q^T A Q$ es simétrica y su primera columna es $Q^T A q_1 = \lambda_1 Q^T q_1 = \lambda_1 e_1$. Por simetría, la primera fila es $(\lambda_1, 0, \dots, 0)$, por lo que
$$
Q^T A Q =
\begin{pmatrix}
\lambda_1 & 0 \\
0 & A_1
\end{pmatrix}
$$
donde $A_1 \in M_{n-1}(\mathbb{R})$ es simétrica. Por la hipótesis de inducción, existe una matriz ortogonal $P_1$ de orden $n - 1$ tal que $P_1^T A_1 P_1 = D_1$ es diagonal. La matriz $P = Q \begin{pmatrix} 1 & 0 \\ 0 & P_1 \end{pmatrix}$ es ortogonal por ser producto de matrices ortogonales y $P^T A P = \begin{pmatrix} \lambda_1 & 0 \\ 0 & D_1 \end{pmatrix}$ es diagonal.
:::
::::

:::osservazione{#autospazi-ortogonali titolo="Consecuencias para los subespacios propios"}
Para una matriz simétrica $A$ con valores propios distintos $\lambda_1, \dots, \lambda_r$, del teorema espectral y de la tercera propiedad de las matrices simétricas se deduce que
$$
\mathbb{R}^n = V_{\lambda_1} \oplus \dots \oplus V_{\lambda_r},
\qquad
V_{\lambda_i} \perp V_{\lambda_j} \ \text{ para } i \neq j ,
$$
y $m_a(\lambda_i) = m_g(\lambda_i)$ para todo $i$. Cuando hay dos valores propios distintos, cada uno de los dos subespacios propios es el complemento ortogonal del otro, es decir, $V_{\lambda_2} = V_{\lambda_1}^\perp$. Por tanto, basta calcular el subespacio propio de menor dimensión y obtener el otro como su complemento ortogonal, sin resolver un segundo sistema. Para la matriz $\begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$, con valores propios $4$ y $1$, se tiene $V_4 = \langle (1, 1, 1) \rangle$ y, por tanto, $V_1 = \{ x + y + z = 0 \}$.
:::

:::osservazione{#interpretazione-geometrica-spettrale titolo="Interpretación geométrica"}
Una matriz simétrica actúa sobre $\mathbb{R}^n$ mediante una dilatación de factor $\lambda_i$ en cada una de las direcciones de la base de vectores propios, ortogonales dos a dos. En $\mathbb{R}^2$, si $A$ es invertible, es decir, si ningún valor propio es nulo, la circunferencia unidad se transforma en una elipse cuyos ejes siguen las direcciones de los vectores propios y cuyos semiejes miden los valores absolutos de los valores propios. Para $A = \begin{pmatrix} 3 & 1 \\ 1 & 3 \end{pmatrix}$ los valores propios son $4$, con vector propio $(1, 1)$, y $2$, con vector propio $(1, -1)$.

::grafico{curve="cos(t),sin(t),0,6.29;3*cos(t)+sin(t),cos(t)+3*sin(t),0,6.29" vettori="0,0,2.828,2.828,Ae₁;0,0,1.414,-1.414" etichette="0.15,-1.55,Ae₂" xmin=-3.8 xmax=3.8 ymin=-3.5 ymax=3.5 uguale=1 titolo="La matriz $A$ de filas $(3, 1)$ y $(1, 3)$ transforma la circunferencia unidad en una elipse de semiejes $4$ y $2$ en las direcciones de los vectores propios ortogonales $e_1 = \dfrac{1}{\sqrt{2}}\,(1, 1)$ y $e_2 = \dfrac{1}{\sqrt{2}}\,(1, -1)$"}

:::

## Diagonalización ortogonal

:::osservazione{#metodo-diagonalizzazione-ortogonale titolo="Método de diagonalización ortogonal"}
Dada una matriz simétrica $A \in M_n(\mathbb{R})$, para construir una matriz ortogonal $P$ y una matriz diagonal $D$ tales que $P^T A P = D$ se siguen estos pasos.

- Se calculan los valores propios como raíces de $p_A(\lambda) = \det(A - \lambda I)$, todas ellas reales por el teorema espectral.
- Para cada valor propio se calcula una base del subespacio propio $V_\lambda$ resolviendo el sistema homogéneo $(A - \lambda I) x = 0$.
- Si $\dim V_\lambda \geq 2$, se ortogonaliza la base de $V_\lambda$ mediante el **método de Gram-Schmidt**. Los vectores propios de subespacios propios distintos ya son ortogonales entre sí.
- Se normalizan todos los vectores y se colocan como columnas de $P$. En la diagonal de $D$ se escriben los valores propios en el mismo orden que las columnas.

Como $P$ es ortogonal, para comprobar que $P^T A P = D$ no hace falta calcular ninguna inversa. Basta verificar la igualdad $A p = \lambda p$ para cada columna.
:::

:::esempio{titolo="Una matriz de orden 2"}
Sea $A = \begin{pmatrix} 2 & 2 \\ 2 & 5 \end{pmatrix}$. El polinomio característico es $\lambda^2 - 7\lambda + 6 = (\lambda - 1)(\lambda - 6)$, por lo que los valores propios son $1$ y $6$. El sistema $(A - I)x = 0$ se reduce a la ecuación $x + 2y = 0$ y da $V_1 = \langle (2, -1) \rangle$. El sistema $(A - 6I)x = 0$ se reduce a $2x - y = 0$ y da $V_6 = \langle (1, 2) \rangle$. Los dos vectores propios son ortogonales, como cabía esperar, y al normalizarlos obtenemos
$$
P = \frac{1}{\sqrt{5}}
\begin{pmatrix}
2 & 1 \\
-1 & 2
\end{pmatrix},
\qquad
P^T A P =
\begin{pmatrix}
1 & 0 \\
0 & 6
\end{pmatrix} .
$$
:::

:::esempio{titolo="Una matriz de orden 3 con un valor propio doble"}
Sea $A = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$. El polinomio característico es $p_A(\lambda) = -(\lambda - 1)^2 (\lambda - 4)$. El subespacio propio $V_4$ está generado por $(1, 1, 1)$ y $V_1$ es el plano $x + y + z = 0$, con base $(1, -1, 0)$, $(1, 0, -1)$. Estos dos vectores *no* son ortogonales, por lo que aplicamos el método de Gram-Schmidt dentro de $V_1$ y obtenemos
$$
(1, 0, -1) - \frac{1}{2}\,(1, -1, 0) = \left( \frac{1}{2}, \frac{1}{2}, -1 \right) ,
$$
que sustituimos por su múltiplo $(1, 1, -2)$. Al normalizar se obtiene
$$
P =
\begin{pmatrix}
\dfrac{1}{\sqrt{2}} & \dfrac{1}{\sqrt{6}} & \dfrac{1}{\sqrt{3}} \\[10pt]
-\dfrac{1}{\sqrt{2}} & \dfrac{1}{\sqrt{6}} & \dfrac{1}{\sqrt{3}} \\[10pt]
0 & -\dfrac{2}{\sqrt{6}} & \dfrac{1}{\sqrt{3}}
\end{pmatrix},
\qquad
P^T A P =
\begin{pmatrix}
1 & 0 & 0 \\
0 & 1 & 0 \\
0 & 0 & 4
\end{pmatrix} .
$$
:::

:::attenzione
Una matriz cuyas columnas son ortogonales pero *no* están normalizadas no es ortogonal. En el ejemplo de orden $2$, la matriz $M = \begin{pmatrix} 2 & 1 \\ -1 & 2 \end{pmatrix}$ tiene columnas ortogonales, pero $M^T M = 5 I_2$, de modo que $M^T \neq M^{-1}$ y $M^T A M = \begin{pmatrix} 5 & 0 \\ 0 & 30 \end{pmatrix}$ no es la matriz diagonal de los valores propios. La normalización es el paso que hace que $P^T$ sea igual a $P^{-1}$.
:::

:::osservazione{#decomposizione-spettrale titolo="Descomposición espectral y signo de una matriz simétrica"}
Si $e_1, \dots, e_n$ son las columnas de $P$ y se cumple $A e_i = \lambda_i e_i$, la igualdad $A = P D P^T$ se escribe como
$$
A = \lambda_1\, e_1 e_1^T + \dots + \lambda_n\, e_n e_n^T ,
$$
donde $e_i e_i^T$ es la matriz de la proyección ortogonal sobre la recta $\langle e_i \rangle$. Esta fórmula permite reconstruir una matriz simétrica a partir de sus valores y vectores propios. Además, con el cambio de variables $y = P^T x$ se obtiene
$$
x^T A x = \lambda_1 y_1^2 + \dots + \lambda_n y_n^2 ,
$$
por lo que $x^T A x > 0$ para todo $x \neq 0$ si y solo si todos los valores propios son positivos. En este hecho se basan la clasificación de los puntos críticos mediante la matriz hessiana y la reducción a la forma canónica, que se estudia en el tema sobre cónicas y cuádricas.
:::

## Formas bilineales y formas cuadráticas

El producto escalar es un caso particular de forma bilineal simétrica. Las formas cuadráticas asociadas describen la parte de segundo grado de las ecuaciones de las cónicas y las cuádricas.

:::definizione{#forma-bilineare titolo="Forma bilineal y matriz asociada"}
Una **forma bilineal** en $\mathbb{R}^n$ es una función $\varphi : \mathbb{R}^n \times \mathbb{R}^n \to \mathbb{R}$ lineal en cada uno de sus dos argumentos, es decir, que cumple
$$
\begin{gathered}
\varphi(\alpha u + \beta w, v) = \alpha\, \varphi(u, v) + \beta\, \varphi(w, v) , \\[6pt]
\varphi(u, \alpha v + \beta w) = \alpha\, \varphi(u, v) + \beta\, \varphi(u, w) .
\end{gathered}
$$
La forma es **simétrica** si $\varphi(u, v) = \varphi(v, u)$ para cualesquiera $u, v$. La **matriz asociada** a $\varphi$ respecto de la base canónica $\{ e_1, \dots, e_n \}$ es la matriz $A$ cuyos elementos son $a_{ij} = \varphi(e_i, e_j)$. Al desarrollar $x = x_1 e_1 + \dots + x_n e_n$ y $y = y_1 e_1 + \dots + y_n e_n$ por bilinealidad se obtiene
$$
\varphi(x, y) = \sum_{i, j = 1}^{n} a_{ij}\, x_i\, y_j = x^T A\, y ,
$$
por lo que la forma queda determinada por su matriz y es simétrica *si y solo si* $A$ es simétrica. El producto escalar estándar es la forma bilineal simétrica cuya matriz es $I_n$. La forma $\varphi(x, y) = x_1 y_1 + 2 x_1 y_2 + 2 x_2 y_1 - 3 x_2 y_2$ en $\mathbb{R}^2$ tiene por matriz $\begin{pmatrix} 1 & 2 \\ 2 & -3 \end{pmatrix}$ y es simétrica.
:::

::::teorema{#cambio-di-base-forma-bilineare titolo="Cambio de base de una forma bilineal"}
Sea $\varphi$ una forma bilineal en $\mathbb{R}^n$ con matriz $A$ respecto de la base canónica y sea $\mathcal{B} = \{ v_1, \dots, v_n \}$ otra base. La matriz de $\varphi$ respecto de $\mathcal{B}$, es decir, la matriz cuyos elementos son $\varphi(v_i, v_j)$, es
$$
A' = P^T A\, P ,
$$
donde $P$ es la matriz invertible cuyas columnas son $v_1, \dots, v_n$. Dos matrices que satisfacen esta relación se dicen **congruentes**. La regla es distinta de la que se aplica a las aplicaciones lineales, cuya matriz pasa a ser $P^{-1} A\, P$. Ambas reglas coinciden cuando $P$ es ortogonal, ya que en ese caso $P^T = P^{-1}$. Por este motivo, el teorema espectral, que proporciona una matriz $P$ ortogonal, permite diagonalizar una matriz simétrica tanto si representa una aplicación lineal como si representa una forma bilineal.

:::dimostrazione
Si $x'$ y $y'$ son las columnas de coordenadas de dos vectores respecto de $\mathcal{B}$, sus coordenadas respecto de la base canónica son $x = P x'$ y $y = P y'$. Al sustituir se obtiene
$$
\varphi(x, y) = (P x')^T A\, (P y') = x'^T \left( P^T A\, P \right) y' ,
$$
por lo que, en las coordenadas respecto de $\mathcal{B}$, la matriz de la forma es $P^T A\, P$. Al tomar $x' = e_i$ y $y' = e_j$ se obtiene $x = v_i$ y $y = v_j$, de modo que el elemento que ocupa la posición $(i, j)$ de $P^T A\, P$ es $\varphi(v_i, v_j)$.
:::
::::

:::definizione{#forma-quadratica titolo="Forma cuadrática"}
La **forma cuadrática** asociada a una forma bilineal simétrica $\varphi$ de matriz $A$ es la función
$$
q(x) = \varphi(x, x) = x^T A\, x = \sum_{i = 1}^{n} a_{ii}\, x_i^2 + 2 \sum_{i < j} a_{ij}\, x_i\, x_j .
$$
Es un polinomio homogéneo de segundo grado en las componentes de $x$. Recíprocamente, todo polinomio homogéneo de segundo grado es una forma cuadrática. Para escribir su matriz simétrica se colocan en la diagonal los coeficientes de los cuadrados y, fuera de la diagonal, la *mitad* de los coeficientes de los términos mixtos, como en la siguiente expresión.
$$
q(x, y) = 2x^2 + 6xy + y^2 \qquad \text{tiene matriz} \qquad A = \begin{pmatrix} 2 & 3 \\ 3 & 1 \end{pmatrix} .
$$
La forma bilineal se recupera a partir de la forma cuadrática mediante la fórmula $\varphi(x, y) = \dfrac{1}{2} \bigl( q(x + y) - q(x) - q(y) \bigr)$. La parte de segundo grado de la ecuación de una cónica o una cuádrica es una forma cuadrática. En este hecho se basa su clasificación, que se estudia en el tema sobre cónicas y cuádricas.
:::

:::definizione{#segno-forma-quadratica titolo="Signo de una forma cuadrática"}
Para clasificar una forma cuadrática $q$ en $\mathbb{R}^n$ y la matriz simétrica $A$ que la representa se emplean las siguientes denominaciones.

- **Definida positiva** si $q(x) > 0$ para todo $x \neq 0$.
- **Semidefinida positiva** si $q(x) \geq 0$ para todo $x$.
- **Definida negativa** si $q(x) < 0$ para todo $x \neq 0$.
- **Semidefinida negativa** si $q(x) \leq 0$ para todo $x$.
- **Indefinida** si toma tanto valores positivos como negativos.

Una forma bilineal simétrica es un **producto escalar** *si y solo si* su forma cuadrática es definida positiva. En $\mathbb{R}^2$, la forma $x^2 + y^2$ es definida positiva. La forma $x^2$ es semidefinida positiva, pero no definida positiva, ya que se anula en los vectores $(0, y)$. La forma $x^2 - y^2$ es indefinida.
:::

::::teorema{#segno-e-autovalori titolo="Signo y valores propios"}
Sea $A$ una matriz simétrica real de orden $n$ con valores propios $\lambda_1, \dots, \lambda_n$ y sea $q(x) = x^T A\, x$. La forma $q$ se clasifica según los siguientes criterios.

- Es definida positiva *si y solo si* todos los valores propios son positivos.
- Es semidefinida positiva si y solo si todos los valores propios son $\geq 0$.
- Es definida negativa si y solo si todos los valores propios son negativos, y semidefinida negativa si y solo si todos son $\leq 0$.
- Es indefinida si y solo si $A$ tiene un valor propio positivo y otro negativo.

Así, el signo se determina a partir de las raíces del polinomio característico, sin calcular los vectores propios. Para una matriz de orden $2$ conviene empezar por el determinante, que es el producto de los dos valores propios. Si $\det A < 0$, los valores propios tienen signos opuestos y la forma es indefinida. Si $\det A > 0$, los valores propios tienen el mismo signo y de $a_{11}\, a_{22} > a_{12}^2 \geq 0$ se deduce que $a_{11}$ y $a_{22}$ tienen el mismo signo, que coincide con el de la traza $\lambda_1 + \lambda_2$. Por tanto, la forma es definida positiva si $a_{11} > 0$ y definida negativa si $a_{11} < 0$. En general se cumple el **criterio de los menores principales**, que enunciamos sin demostración. Sea $D_k$ el determinante de la submatriz formada por las primeras $k$ filas y las primeras $k$ columnas de $A$. La matriz $A$ es definida positiva si y solo si $D_1, \dots, D_n$ son todos positivos, y es definida negativa si y solo si los signos se alternan a partir de $D_1 < 0$, es decir, $D_1 < 0$, $D_2 > 0$, $D_3 < 0$ y así sucesivamente.

:::dimostrazione
Por el **teorema espectral**, existe una matriz ortogonal $P$ tal que $P^T A\, P = D$, donde $D$ es la matriz diagonal de los valores propios. Con el cambio de variables $x = P y$ se obtiene
$$
q(x) = y^T P^T A\, P\, y = \lambda_1 y_1^2 + \dots + \lambda_n y_n^2 ,
$$
y $x \neq 0$ si y solo si $y \neq 0$, ya que $P$ es invertible. Si todos los valores propios son positivos, la suma es positiva para todo $y \neq 0$, por lo que $q$ es definida positiva. Recíprocamente, si un valor propio $\lambda_i$ es $\leq 0$, el vector $x = P e_i$ es no nulo y para él se cumple $y = e_i$, de modo que $q(x) = \lambda_i \leq 0$ y $q$ no es definida positiva. Los demás casos se demuestran del mismo modo, eligiendo $y = e_i$ de forma que $\lambda_i$ tenga el signo deseado.
:::
::::

:::richiamo{titolo="Teorema espectral real"}
Si $A$ es una matriz simétrica real, existe una matriz ortogonal $P$ tal que $P^T A\, P$ es diagonal, con los valores propios de $A$ en la diagonal.
:::

:::teorema{#segnatura titolo="Signatura y teorema de Sylvester"}
Sea $q$ una forma cuadrática en $\mathbb{R}^n$ con matriz simétrica $A$. En todas las bases respecto de las cuales la matriz de $q$ es diagonal, el número $p$ de elementos diagonales positivos, el número $r$ de elementos diagonales negativos y el número de elementos diagonales nulos son los mismos (**teorema de Sylvester** o ley de inercia). El par $(p, r)$ es la **signatura** de $q$ y se cumple $p + r = \operatorname{rk} A$. La diagonalización ortogonal proporciona una de estas bases, por lo que $p$ y $r$ son, respectivamente, el número de valores propios positivos y el de valores propios negativos de $A$, contados con su multiplicidad. Se omite la demostración. Dos formas cuadráticas se transforman una en otra mediante un cambio de base si y solo si tienen la misma signatura. Una forma es definida positiva cuando su signatura es $(n, 0)$, e indefinida cuando $p \geq 1$ y $r \geq 1$.
:::

:::esempio{titolo="Signo, signatura y producto escalar no estándar"}
La matriz de la forma $q(x, y, z) = x^2 + 2y^2 + 5z^2$ es diagonal y sus elementos diagonales $1$, $2$ y $5$ son todos positivos. Por tanto, la forma es definida positiva y tiene signatura $(3, 0)$. La forma bilineal asociada
$$
\langle u, v \rangle_{A} = u_1 v_1 + 2 u_2 v_2 + 5 u_3 v_3
$$
es, por tanto, un producto escalar en $\mathbb{R}^3$ distinto del estándar. Con respecto a este producto escalar, los vectores $(2, 1, 0)$ y $(1, -1, 0)$ son ortogonales porque $2 \cdot 1 + 2 \cdot 1 \cdot (-1) + 0 = 0$, mientras que su producto escalar estándar vale $1$. La forma $q(x, y) = 2x^2 + 6xy + y^2$ tiene por matriz $\begin{pmatrix} 2 & 3 \\ 3 & 1 \end{pmatrix}$, de determinante $2 - 9 = -7 < 0$, por lo que los dos valores propios tienen signos opuestos y la forma es **indefinida**, con signatura $(1, 1)$.
:::
