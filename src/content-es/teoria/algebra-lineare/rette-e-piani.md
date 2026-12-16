---
titolo: "Rectas y planos en el espacio"
sommario: "Ecuaciones de planos y rectas en el espacio, posiciones relativas, ángulos, distancias, proyecciones ortogonales, haces de planos y recta de mínima distancia entre dos rectas que se cruzan."
---

## Ecuación cartesiana y vector normal de un plano

:::definizione{#piano-per-un-punto titolo="Plano que pasa por un punto y es ortogonal a un vector"}
Sean $P_0$ un punto del espacio y $\vec{n}$ un vector no nulo. El plano que pasa por $P_0$ y es ortogonal a $\vec{n}$ es el conjunto de los puntos $P$ para los que el vector $\overrightarrow{P_0 P}$ es ortogonal a $\vec{n}$, es decir,
$$
\pi = \{ P : \vec{n} \cdot \overrightarrow{P_0 P} = 0 \} .
$$
El vector $\vec{n}$ se llama **vector normal** al plano. Así, un plano queda determinado por un punto y una dirección ortogonal al plano. Como la condición $\vec{n} \cdot \overrightarrow{P_0 P} = 0$ no cambia al multiplicar $\vec{n}$ por un número no nulo, el vector normal queda determinado salvo un factor no nulo. El producto escalar y la ortogonalidad se estudian en el tema sobre vectores.

::grafico{f="2-x" vettori="1,1,2,2,n;1,1,3,-1;1,1,0.5,2.5,P₀Q" punti="1,1,pieno;3,-1,pieno,P;0.5,2.5,pieno,Q" etichette="3.45,-0.95,π;2.2,0.2,P₀P;0.5,0.72,P₀" xmin=-1 xmax=4 ymin=-2 ymax=3.2 uguale=1 nomi="x,z" titolo="Sección por el plano $y = 0$ del plano $\pi : x + z = 2$, cuyo vector normal es $\vec{n} = (1, 0, 1)$. El vector $\overrightarrow{P_0 P}$ con $P \in \pi$ es ortogonal a $\vec{n}$, mientras que para el punto $Q$ exterior al plano se tiene $\vec{n} \cdot \overrightarrow{P_0 Q} \neq 0$"}

:::

::::teorema{#equazione-cartesiana-piano titolo="Ecuación cartesiana del plano"}
Todo plano del espacio es el conjunto de soluciones de una ecuación de la forma
$$
ax + by + cz + d = 0 \qquad \text{con } (a, b, c) \neq (0, 0, 0),
$$
y el vector $(a, b, c)$ es normal al plano. Recíprocamente, toda ecuación de este tipo representa un plano con vector normal $(a, b, c)$. Por tanto, de la ecuación se obtienen directamente las componentes de un vector normal. Para escribir la ecuación basta conocer un punto y un vector normal. El plano que pasa por $P_0 = (1, 2, -1)$ con $\vec{n} = (2, -1, 3)$ tiene por ecuación $2(x - 1) - (y - 2) + 3(z + 1) = 0$, es decir, $2x - y + 3z + 3 = 0$.

:::dimostrazione
Sea $\pi$ el plano que pasa por $P_0 = (x_0, y_0, z_0)$ y es ortogonal a $\vec{n} = (a, b, c)$. Al escribir el producto escalar en términos de las componentes, la condición $\vec{n} \cdot \overrightarrow{P_0 P} = 0$ se convierte en
$$
a(x - x_0) + b(y - y_0) + c(z - z_0) = 0 ,
$$
es decir, $ax + by + cz + d = 0$ con $d = -(a x_0 + b y_0 + c z_0)$. Recíprocamente, consideremos la ecuación con $(a, b, c) \neq (0, 0, 0)$ y supongamos, por ejemplo, que $a \neq 0$. El punto $P_0 = \left( -\dfrac{d}{a}, 0, 0 \right)$ satisface la ecuación, por lo que $d = -(a x_0 + b y_0 + c z_0)$ con $(x_0, y_0, z_0) = P_0$. Al sustituir esta expresión de $d$, la ecuación se convierte en $a(x - x_0) + b(y - y_0) + c(z - z_0) = 0$, que equivale a la condición $\vec{n} \cdot \overrightarrow{P_0 P} = 0$. Por tanto, las soluciones forman el plano que pasa por $P_0$ y es ortogonal a $(a, b, c)$. Si $a = 0$, se procede del mismo modo utilizando uno de los coeficientes $b$ o $c$ que sea distinto de cero.
:::
::::

:::osservazione{#piano-per-tre-punti titolo="Plano que pasa por tres puntos"}
Tres puntos no alineados $A$, $B$ y $C$ determinan un único plano. Los vectores $\overrightarrow{AB}$ y $\overrightarrow{AC}$ son paralelos al plano y no son paralelos entre sí, por lo que su producto vectorial es un vector normal al plano. Así,
$$
\vec{n} = \overrightarrow{AB} \times \overrightarrow{AC} .
$$
De forma equivalente, el punto $P = (x, y, z)$ pertenece al plano si y solo si los vectores $\overrightarrow{AP}$, $\overrightarrow{AB}$ y $\overrightarrow{AC}$ son coplanarios, es decir, si y solo si su producto mixto es nulo. Esta condición se escribe como
$$
\begin{vmatrix}
x - x_A & y - y_A & z - z_A \\
x_B - x_A & y_B - y_A & z_B - z_A \\
x_C - x_A & y_C - y_A & z_C - z_A
\end{vmatrix} = 0 .
$$
Para $A = (1, 0, 0)$, $B = (0, 2, 0)$ y $C = (0, 0, 3)$ se tiene $\overrightarrow{AB} \times \overrightarrow{AC} = (-1, 2, 0) \times (-1, 0, 3) = (6, 3, 2)$, por lo que la ecuación del plano es $6x + 3y + 2z - 6 = 0$. Al dividir por $6$ se obtiene $\dfrac{x}{1} + \dfrac{y}{2} + \dfrac{z}{3} = 1$, forma que permite leer directamente las intersecciones del plano con los tres ejes.
:::

:::definizione{#equazioni-parametriche-piano titolo="Ecuaciones paramétricas del plano"}
Sean $P_0$ un punto y $\vec{u}$, $\vec{w}$ dos vectores no paralelos. El plano que pasa por $P_0$ y es paralelo a $\vec{u}$ y a $\vec{w}$ viene dado por las **ecuaciones paramétricas**
$$
P = P_0 + s\,\vec{u} + t\,\vec{w}, \qquad s, t \in \mathbb{R} .
$$
Para pasar a la forma cartesiana se necesita un vector normal. Se puede tomar $\vec{n} = \vec{u} \times \vec{w}$. El paso inverso consiste en resolver la ecuación cartesiana, que tiene dos incógnitas libres. Para el plano $x + y - z = 1$ se toma $y = s$, $z = t$ y se despeja $x = 1 - s + t$, de modo que $P = (1, 0, 0) + s\,(-1, 1, 0) + t\,(1, 0, 1)$.
:::

## Ecuaciones paramétricas y cartesianas de la recta

:::definizione{#equazioni-parametriche-retta titolo="Ecuaciones paramétricas de la recta"}
Sean $P_0 = (x_0, y_0, z_0)$ un punto y $\vec{v} = (v_1, v_2, v_3)$ un vector no nulo. La recta que pasa por $P_0$ y es paralela a $\vec{v}$ es el conjunto de los puntos $P = P_0 + t\,\vec{v}$ al variar $t \in \mathbb{R}$, es decir, de los puntos cuyas coordenadas satisfacen
$$
\begin{cases}
x = x_0 + v_1\, t \\[4pt]
y = y_0 + v_2\, t \\[4pt]
z = z_0 + v_3\, t
\end{cases}
\qquad t \in \mathbb{R} .
$$
El vector $\vec{v}$ se llama **vector director** de la recta y sus componentes se llaman **parámetros directores**. Al igual que el vector normal de un plano, el vector director queda determinado salvo un factor no nulo. La recta que pasa por dos puntos distintos $A$ y $B$ tiene como vector director $\overrightarrow{AB}$.
:::

:::esempio
La recta que pasa por $A = (1, -1, 2)$ y tiene vector director $\vec{v} = (2, 1, -3)$ tiene por ecuaciones paramétricas $x = 1 + 2t$, $y = -1 + t$ y $z = 2 - 3t$. El punto $(5, 1, -4)$ pertenece a la recta porque se obtiene para $t = 2$. El punto $(3, 0, 0)$ *no* pertenece a la recta porque las dos primeras ecuaciones dan $t = 1$, mientras que la tercera da $t = \dfrac{2}{3}$.
:::

:::definizione{#equazioni-cartesiane-retta titolo="Ecuaciones cartesianas de la recta"}
Una recta es la intersección de dos planos no paralelos, por lo que se describe mediante el sistema
$$
\begin{cases}
a_1 x + b_1 y + c_1 z + d_1 = 0 \\[4pt]
a_2 x + b_2 y + c_2 z + d_2 = 0
\end{cases}
\qquad \text{con } \operatorname{rk} \begin{pmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \end{pmatrix} = 2 .
$$
Las dos ecuaciones se llaman **ecuaciones cartesianas** de la recta. La condición sobre el rango indica que los vectores normales $\vec{n}_1$ y $\vec{n}_2$ no son paralelos. Por el **teorema de Rouché-Frobenius**, el sistema tiene entonces $\infty^1$ soluciones, que forman una recta. Las ecuaciones cartesianas de una recta *no* son únicas, ya que cualquier par de planos distintos que la contengan sirve para representarla. El conjunto de todos esos planos es el haz de planos cuyo eje es la recta.
:::

:::osservazione{#passaggio-tra-forme titolo="Paso de una forma a otra"}
- Para pasar **de las paramétricas a las cartesianas**, se despeja $t$ en una ecuación en la que su coeficiente sea distinto de cero y se sustituye en las otras dos. Para la recta del ejemplo anterior, de $t = y + 1$ se deducen $x = 2y + 3$ y $z = -3y - 1$, por lo que las ecuaciones cartesianas son
$$
\begin{cases}
x - 2y - 3 = 0 \\[4pt]
3y + z + 1 = 0
\end{cases}
$$
- Para pasar **de las cartesianas a las paramétricas**, se resuelve el sistema tomando como parámetro una incógnita libre o se calculan un punto y un vector director. La recta está contenida en ambos planos, de modo que su vector director es ortogonal a $\vec{n}_1$ y a $\vec{n}_2$, y se puede tomar
$$
\vec{v} = \vec{n}_1 \times \vec{n}_2 .
$$
Para la recta de ecuaciones $x + y - z = 1$ y $2x - y + z = 2$ se obtiene $\vec{v} = (1, 1, -1) \times (2, -1, 1) = (0, -3, -3)$, paralelo a $(0, 1, 1)$. Al sumar las dos ecuaciones se tiene $3x = 3$, de donde $x = 1$ y $y = z$. Un punto de la recta es $(1, 0, 0)$ y las ecuaciones paramétricas son $x = 1$, $y = t$ y $z = t$.
:::

## Posiciones relativas de dos planos y de una recta y un plano

::::teorema{#posizione-due-piani titolo="Posición relativa de dos planos"}
Sean $\pi_1 : a_1 x + b_1 y + c_1 z + d_1 = 0$ y $\pi_2 : a_2 x + b_2 y + c_2 z + d_2 = 0$ dos planos y sean $A$ y $(A \mid b)$ la matriz de coeficientes y la matriz ampliada del sistema formado por las dos ecuaciones, respectivamente.

- Si $\operatorname{rk} A = 2$, los planos son **secantes** y se cortan en una recta.
- Si $\operatorname{rk} A = 1$ y $\operatorname{rk} (A \mid b) = 2$, los planos son paralelos y distintos.
- Si $\operatorname{rk} A = \operatorname{rk} (A \mid b) = 1$, los planos son coincidentes.

En la práctica, los planos son *paralelos* cuando sus vectores normales son proporcionales y *coincidentes* cuando las ecuaciones completas son proporcionales. Los planos $x + 2y - z = 1$ y $2x + 4y - 2z = 5$ son paralelos y distintos, ya que $(2, 4, -2) = 2\,(1, 2, -1)$, mientras que $5 \neq 2 \cdot 1$.

:::dimostrazione
Los puntos comunes a los dos planos son las soluciones del sistema de dos ecuaciones con tres incógnitas. Si $\operatorname{rk} A = 2$, también se cumple $\operatorname{rk} (A \mid b) = 2$, ya que la matriz ampliada tiene dos filas. Por el **teorema de Rouché-Frobenius**, las soluciones dependen entonces de $3 - 2 = 1$ parámetro y forman una recta. Si $\operatorname{rk} A = 1$, las dos filas de $A$ son proporcionales, por lo que los vectores normales son paralelos. En este caso, si $\operatorname{rk} (A \mid b) = 2$, el sistema no tiene soluciones y los planos no tienen puntos en común. Si $\operatorname{rk} (A \mid b) = 1$, la segunda ecuación es un múltiplo de la primera y los dos planos coinciden.
:::
::::

:::richiamo{titolo="Teorema de Rouché-Frobenius"}
Sea $Ax = b$ un sistema lineal con $n$ incógnitas. El sistema tiene soluciones si y solo si $\operatorname{rk} A = \operatorname{rk} (A \mid b)$. En tal caso, las soluciones dependen de $n - \operatorname{rk} A$ parámetros libres.
:::

::::teorema{#posizione-retta-piano titolo="Posición relativa de una recta y un plano"}
Sean $r$ la recta $P = P_0 + t\,\vec{v}$ y $\pi$ el plano $ax + by + cz + d = 0$, con vector normal $\vec{n} = (a, b, c)$.

- Si $\vec{n} \cdot \vec{v} \neq 0$, la recta y el plano son **secantes** y se cortan en un único punto.
- Si $\vec{n} \cdot \vec{v} = 0$ y $P_0 \notin \pi$, la recta es paralela al plano y no tiene puntos en común con él.
- Si $\vec{n} \cdot \vec{v} = 0$ y $P_0 \in \pi$, la recta está contenida en el plano.

Para aplicar el criterio basta calcular un producto escalar. Si la recta y el plano son secantes, se halla el punto común sustituyendo las ecuaciones paramétricas en la ecuación del plano. Para $r : P = (1 + t,\ 2t,\ -1 + t)$ y $\pi : x - y + 2z = 1$ se tiene $\vec{n} \cdot \vec{v} = (1, -1, 2) \cdot (1, 2, 1) = 1 \neq 0$. La sustitución da $t - 1 = 1$, de donde $t = 2$, y el punto común es $(3, 4, 1)$.

:::dimostrazione
Sea $P_0 = (x_0, y_0, z_0)$. Al sustituir las coordenadas de $P_0 + t\,\vec{v}$ en la ecuación del plano se obtiene la ecuación de primer grado en la incógnita $t$
$$
(\vec{n} \cdot \vec{v})\, t + (a x_0 + b y_0 + c z_0 + d) = 0 .
$$
Si $\vec{n} \cdot \vec{v} \neq 0$, la ecuación tiene una única solución, por lo que la recta y el plano tienen un solo punto en común. Si $\vec{n} \cdot \vec{v} = 0$, la ecuación se reduce a $a x_0 + b y_0 + c z_0 + d = 0$, que no depende de $t$. Si $P_0 \in \pi$, esta igualdad es verdadera, por lo que todos los puntos de la recta pertenecen al plano. Si $P_0 \notin \pi$, la igualdad es falsa, por lo que ningún punto de la recta pertenece al plano.
:::
::::

## Posiciones relativas de dos rectas

:::definizione{#rette-sghembe titolo="Rectas coplanarias y rectas que se cruzan"}
Dos rectas del espacio son **coplanarias** si existe un plano que contiene a ambas. En caso contrario, se dice que **se cruzan**. Dos rectas coplanarias son *secantes* si tienen un único punto en común y *paralelas* si sus vectores directores son paralelos. Dos rectas paralelas con un punto en común coinciden. Dos rectas que se cruzan no tienen puntos en común y tampoco son paralelas, situación que no se da en el plano. El eje $x$ y la recta de ecuaciones $x = 0$, $z = 1$ se cruzan porque no tienen puntos en común (en el primero $z = 0$ y en la segunda $z = 1$) y sus vectores directores $(1, 0, 0)$ y $(0, 1, 0)$ no son paralelos.
:::

::::teorema{#criterio-complanarita-rette titolo="Criterio de coplanaridad de dos rectas"}
Sean $r$ la recta que pasa por $A$ con vector director $\vec{v}$ y $s$ la recta que pasa por $B$ con vector director $\vec{w}$. Las rectas $r$ y $s$ son coplanarias si y solo si
$$
\overrightarrow{AB} \cdot (\vec{v} \times \vec{w}) = 0 ,
$$
es decir, si y solo si es nulo el determinante de la matriz cuyas filas son las componentes de $\overrightarrow{AB}$, $\vec{v}$ y $\vec{w}$. El criterio permite decidir mediante un determinante de orden $3$ si dos rectas se cruzan, sin buscar puntos comunes.

:::dimostrazione
Si $\vec{v}$ y $\vec{w}$ son paralelos, el producto vectorial $\vec{v} \times \vec{w}$ es nulo y, por tanto, el producto mixto es nulo. Por otra parte, dos rectas paralelas son coplanarias, así que en este caso se cumple la equivalencia. Supongamos ahora que $\vec{v}$ y $\vec{w}$ no son paralelos. Si las rectas están en un plano $\pi$, los vectores $\overrightarrow{AB}$, $\vec{v}$ y $\vec{w}$ son paralelos a $\pi$, de modo que son coplanarios y su producto mixto es nulo por el **criterio de coplanaridad** de los vectores. Recíprocamente, supongamos que el producto mixto es nulo y sea $\pi$ el plano que pasa por $A$ con vector normal $\vec{n} = \vec{v} \times \vec{w}$, que es no nulo. El plano contiene a $r$, ya que $A \in \pi$ y $\vec{n} \cdot \vec{v} = 0$. También contiene a $B$, ya que $\vec{n} \cdot \overrightarrow{AB} = 0$. Como $\vec{n} \cdot \vec{w} = 0$, por el teorema sobre la posición relativa de una recta y un plano, el plano contiene toda la recta $s$. Por tanto, las rectas son coplanarias.
:::
::::

:::richiamo{titolo="Criterio de coplanaridad de tres vectores"}
Tres vectores $\vec{u}$, $\vec{v}$ y $\vec{w}$ del espacio son coplanarios si y solo si $\vec{u} \cdot (\vec{v} \times \vec{w}) = 0$.
:::

:::osservazione{#classificazione-due-rette titolo="Clasificación de dos rectas según su posición relativa"}
Si una de las rectas viene dada en forma cartesiana, primero se calculan un punto y un vector director de esa recta. A continuación, para clasificarlas hay que hacer dos comprobaciones.

- Si $\vec{v}$ y $\vec{w}$ son paralelos, las rectas son **paralelas**. Coinciden si $B \in r$.
- Si $\vec{v}$ y $\vec{w}$ no son paralelos y $\overrightarrow{AB} \cdot (\vec{v} \times \vec{w}) = 0$, las rectas son **secantes**. El punto común se obtiene resolviendo el sistema $A + t\,\vec{v} = B + u\,\vec{w}$ en las incógnitas $t$ y $u$.
- Si $\overrightarrow{AB} \cdot (\vec{v} \times \vec{w}) \neq 0$, las rectas **se cruzan**.
:::

:::esempio
Sean $r : P = (t,\ 1 + t,\ 1)$, con $A = (0, 1, 1)$ y $\vec{v} = (1, 1, 0)$, y $s : P = (1,\ u,\ 2u)$, con $B = (1, 0, 0)$ y $\vec{w} = (0, 1, 2)$. Los vectores directores no son paralelos y $\vec{v} \times \vec{w} = (2, -2, 1)$. Como $\overrightarrow{AB} \cdot (\vec{v} \times \vec{w}) = (1, -1, -1) \cdot (2, -2, 1) = 3 \neq 0$, las rectas **se cruzan**. En cambio, para la recta $s' : P = (2,\ 2 + u,\ -1 + 2u)$, paralela a $s$ y que pasa por $B' = (2, 2, -1)$, se obtiene $\overrightarrow{AB'} \cdot (\vec{v} \times \vec{w}) = (2, 1, -2) \cdot (2, -2, 1) = 0$, de modo que $r$ y $s'$ son **secantes**. El sistema $t = 2$, $1 + t = 2 + u$, $1 = -1 + 2u$ tiene por solución $t = 2$, $u = 1$, y el punto común es $(2, 3, 1)$.
:::

## Ángulos entre rectas y planos

Los ángulos se calculan mediante el producto escalar de los vectores directores y normales. Se toma siempre el ángulo nulo, agudo o recto, según el caso.

:::definizione{#angolo-tra-rette titolo="Ángulo entre dos rectas"}
Sean $r$ y $s$ dos rectas con vectores directores $\vec{v}$ y $\vec{w}$. El **ángulo** entre $r$ y $s$ es el número $\theta \in \left[0, \dfrac{\pi}{2}\right]$ tal que
$$
\cos\theta = \frac{|\vec{v} \cdot \vec{w}|}{\|\vec{v}\|\, \|\vec{w}\|} .
$$
El valor absoluto es necesario porque el signo del vector director se puede elegir libremente y sustituir $\vec{v}$ por $-\vec{v}$ transforma el ángulo entre los vectores en su suplementario. La definición también es válida para rectas que se cruzan. Para $\vec{v} = (1, 1, 0)$ y $\vec{w} = (1, 0, 0)$ se tiene $\cos\theta = \dfrac{1}{\sqrt{2}}$, por lo que $\theta = \dfrac{\pi}{4}$.
:::

:::definizione{#angolo-retta-piano titolo="Ángulo entre una recta y un plano"}
Sean $r$ una recta con vector director $\vec{v}$ y $\pi$ un plano con vector normal $\vec{n}$. El **ángulo** entre $r$ y $\pi$ es el ángulo $\theta \in \left[0, \dfrac{\pi}{2}\right]$ entre $r$ y su proyección ortogonal sobre $\pi$, con $\theta = \dfrac{\pi}{2}$ si $r$ es perpendicular a $\pi$. Como $\vec{n}$ es ortogonal al plano, el ángulo entre $r$ y la dirección de $\vec{n}$ es $\dfrac{\pi}{2} - \theta$, por lo que
$$
\sin\theta = \frac{|\vec{v} \cdot \vec{n}|}{\|\vec{v}\|\, \|\vec{n}\|} .
$$
En la fórmula aparece el *seno* porque el producto escalar permite calcular el ángulo con la normal. Para $\vec{v} = (1, 0, 1)$ y el plano $x + y = 2$, con $\vec{n} = (1, 1, 0)$, se tiene $\sin\theta = \dfrac{1}{2}$, de modo que $\theta = \dfrac{\pi}{6}$.

::grafico{f="0.5*x" vettori="0,0,0,2,n;0,0,2.4,1.2" etichette="1.0,0.85,v;1.3,0.2,θ;0.2,1.3,π/2 − θ;3,-0.4,π;-2.6,-1,r" xmin=-3 xmax=3.4 ymin=-1.6 ymax=2.5 uguale=1 nomi="x,z" titolo="Sección por el plano $y = 0$ del plano $\pi : z = 0$ y de la recta $r$ que pasa por el origen con $\vec{v} = (2, 0, 1)$. La recta $r$ forma con $\pi$ el ángulo $\theta$ y con $\vec{n} = (0, 0, 1)$ el ángulo $\dfrac{\pi}{2} - \theta$"}

:::

:::definizione{#angolo-tra-piani titolo="Ángulo entre dos planos"}
Sean $\pi_1$ y $\pi_2$ dos planos con vectores normales $\vec{n}_1$ y $\vec{n}_2$. El **ángulo** entre $\pi_1$ y $\pi_2$ es el número $\theta \in \left[0, \dfrac{\pi}{2}\right]$ tal que
$$
\cos\theta = \frac{|\vec{n}_1 \cdot \vec{n}_2|}{\|\vec{n}_1\|\, \|\vec{n}_2\|} .
$$
Si los planos son secantes, al cortarlos con un plano perpendicular a la recta común se obtienen dos rectas, y los vectores normales son ortogonales a las respectivas rectas. Por tanto, el ángulo entre las normales coincide con el ángulo entre las dos rectas de la sección. Para $\pi_1 : x - y = 0$ y $\pi_2 : y - z = 0$ se tiene $|\vec{n}_1 \cdot \vec{n}_2| = |(1, -1, 0) \cdot (0, 1, -1)| = 1$ y $\|\vec{n}_1\| = \|\vec{n}_2\| = \sqrt{2}$, de modo que $\cos\theta = \dfrac{1}{2}$ y $\theta = \dfrac{\pi}{3}$.

::grafico{f="x" vettori="0,0,0,1.8,n₁;0,0,-1.27,1.27,n₂" etichette="2.7,-0.4,π₁;2.1,2.5,π₂;0.6,0.22,θ;-0.35,1.05,θ" xmin=-2.4 xmax=3 ymin=-1.2 ymax=2.8 uguale=1 nomi="x,z" titolo="Sección por el plano $y = 0$ de los planos $\pi_1 : z = 0$ y $\pi_2 : x - z = 0$, que se cortan en el eje $y$. Las trazas forman el ángulo $\theta = \dfrac{\pi}{4}$, el mismo que forman los vectores normales $\vec{n}_1 = (0, 0, 1)$ y $\vec{n}_2 = (-1, 0, 1)$"}

:::

:::osservazione{#parallelismo-perpendicolarita titolo="Paralelismo y perpendicularidad"}
Las condiciones de paralelismo y perpendicularidad se expresan mediante los vectores directores y normales.

- Una recta $r$ es paralela al plano $\pi$ si y solo si $\vec{v} \cdot \vec{n} = 0$, y es perpendicular a $\pi$ si y solo si $\vec{v}$ y $\vec{n}$ son paralelos.
- Dos planos son paralelos si y solo si $\vec{n}_1$ y $\vec{n}_2$ son paralelos, y son perpendiculares si y solo si $\vec{n}_1 \cdot \vec{n}_2 = 0$.
- Dos rectas son perpendiculares si y solo si $\vec{v} \cdot \vec{w} = 0$, incluso cuando se cruzan.

Estas condiciones permiten escribir las ecuaciones de rectas y planos que cumplen las restricciones dadas. La recta que pasa por $P_0$ y es perpendicular al plano $\pi$ tiene vector director $\vec{n}$, y el plano que pasa por $P_0$ y es perpendicular a la recta $r$ tiene vector normal $\vec{v}$.
:::

## Distancias

::::teorema{#distanza-punto-piano titolo="Distancia de un punto a un plano"}
Sean $P_1 = (x_1, y_1, z_1)$ un punto y $\pi : ax + by + cz + d = 0$ un plano. La distancia de $P_1$ a $\pi$, es decir, la distancia mínima de $P_1$ a los puntos de $\pi$, es
$$
d(P_1, \pi) = \frac{|a x_1 + b y_1 + c z_1 + d|}{\sqrt{a^2 + b^2 + c^2}} ,
$$
y el mínimo se alcanza en el pie $H$ de la perpendicular a $\pi$ trazada desde $P_1$. La fórmula es análoga a la de la distancia de un punto a una recta en el plano. En el numerador se sustituyen las coordenadas del punto en el primer miembro de la ecuación y en el denominador aparece la norma del vector normal. Para $P_1 = (2, 1, -1)$ y $\pi : x + 2y + 2z - 6 = 0$ se obtiene $d = \dfrac{|2 + 2 - 2 - 6|}{3} = \dfrac{4}{3}$.

::grafico{f="2-x" vettori="3,-1,4,0,n;3,-1,3,3,P₀P₁" segmenti="3,3,1,1" punti="3,-1,pieno;1,1,pieno,H;3,3,pieno,P₁" etichette="-0.6,2.2,π;2.5,-1.35,P₀" xmin=-1 xmax=4.6 ymin=-1.8 ymax=3.6 uguale=1 nomi="x,z" titolo="Sección por el plano $y = 0$ del plano $\pi : x + z = 2$ y del punto $P_1 = (3, 0, 3)$. La distancia $\|\overrightarrow{H P_1}\| = 2\sqrt{2}$ es el valor absoluto de la componente de $\overrightarrow{P_0 P_1}$ en la dirección de $\vec{n} = (1, 0, 1)$"}

:::dimostrazione
Sea $\vec{n} = (a, b, c)$ y sea $H$ el punto en el que la recta que pasa por $P_1$ con vector director $\vec{n}$ corta a $\pi$. Este punto existe y es único por el teorema sobre la posición relativa de una recta y un plano, ya que $\vec{n} \cdot \vec{n} \neq 0$. Para todo $Q \in \pi$, el vector $\overrightarrow{HQ}$ es ortogonal a $\vec{n}$, mientras que $\overrightarrow{H P_1}$ es paralelo a $\vec{n}$. Por tanto, por el **teorema de Pitágoras** se tiene
$$
\|\overrightarrow{Q P_1}\|^2 = \|\overrightarrow{H P_1}\|^2 + \|\overrightarrow{Q H}\|^2 \geq \|\overrightarrow{H P_1}\|^2 ,
$$
y la igualdad solo se cumple para $Q = H$. Así, la distancia es $\|\overrightarrow{H P_1}\|$. Sea ahora $P_0$ un punto de $\pi$. Como $\overrightarrow{P_0 P_1} = \overrightarrow{P_0 H} + \overrightarrow{H P_1}$ y $\overrightarrow{P_0 H}$ es ortogonal a $\vec{n}$, se tiene $\vec{n} \cdot \overrightarrow{P_0 P_1} = \vec{n} \cdot \overrightarrow{H P_1}$, y este último producto vale $\pm \|\vec{n}\|\, \|\overrightarrow{H P_1}\|$ porque los dos vectores son paralelos. Por tanto,
$$
d(P_1, \pi) = \frac{|\vec{n} \cdot \overrightarrow{P_0 P_1}|}{\|\vec{n}\|} .
$$
Por último, $P_0$ satisface la ecuación del plano, por lo que $a x_0 + b y_0 + c z_0 = -d$ y $\vec{n} \cdot \overrightarrow{P_0 P_1} = a x_1 + b y_1 + c z_1 + d$, de donde se deduce la fórmula.
:::
::::

::::teorema{#distanza-punto-retta titolo="Distancia de un punto a una recta"}
Sean $r$ la recta que pasa por $A$ con vector director $\vec{v}$ y $P$ un punto. La distancia de $P$ a $r$ es
$$
d(P, r) = \frac{\|\overrightarrow{AP} \times \vec{v}\|}{\|\vec{v}\|} .
$$
También se puede hallar el pie $H$ de la perpendicular cortando $r$ con el plano que pasa por $P$ y es ortogonal a $r$, y calcular $\|\overrightarrow{HP}\|$. Este segundo método proporciona además la proyección de $P$ sobre $r$. Para $A = (1, 0, 0)$, $\vec{v} = (1, 2, 2)$ y $P = (2, 2, -1)$ se tiene $\overrightarrow{AP} \times \vec{v} = (1, 2, -1) \times (1, 2, 2) = (6, -3, 0)$, cuya norma es $3\sqrt{5}$, y como $\|\vec{v}\| = 3$, la distancia es $\sqrt{5}$.

::grafico{f="1+0*x" area="((x+2)/2+1+3-abs((x+2)/2+1-3))/2;(x/2+2+abs(x/2))/2;-2;4" vettori="-2,1,0,1,v;-2,1,2,3" segmenti="2,3,2,1" punti="-2,1,pieno;2,1,pieno,H;2,3,pieno,P" etichette="4.3,0.55,r;-0.6,2.2,AP;-2.6,1.2,A" xmin=-2.8 xmax=4.8 ymin=-0.6 ymax=3.6 uguale=1 titolo="En el plano $z = 0$ se representan la recta $r$ que pasa por $A = (-2, 1, 0)$ con $\vec{v} = (2, 0, 0)$ y el punto $P = (2, 3, 0)$. El paralelogramo construido sobre $\vec{v}$ y $\overrightarrow{AP}$ tiene base $\|\vec{v}\| = 2$ y altura $d(P, r) = \|\overrightarrow{HP}\| = 2$"}

:::dimostrazione
Se aplican los vectores $\vec{v}$ y $\overrightarrow{AP}$ en el punto $A$. Por la interpretación geométrica del producto vectorial, el área del paralelogramo que determinan es $\|\overrightarrow{AP} \times \vec{v}\|$. La misma área es el producto de la base por la altura. La base es el lado $\vec{v}$, de longitud $\|\vec{v}\|$, situado sobre $r$, y la altura relativa a esa base es la distancia de $P$ a la recta $r$. Al dividir el área por $\|\vec{v}\|$ se obtiene la fórmula.
:::
::::

:::osservazione{#distanze-tra-rette-e-piani titolo="Distancias entre rectas y planos"}
Las demás distancias se calculan a partir de las dos fórmulas anteriores.

- La distancia entre dos planos paralelos es la distancia de un punto cualquiera de uno de ellos al otro. Si las ecuaciones tienen los mismos coeficientes, $ax + by + cz + d_1 = 0$ y $ax + by + cz + d_2 = 0$, la distancia es $\dfrac{|d_1 - d_2|}{\sqrt{a^2 + b^2 + c^2}}$.
- La distancia de una recta a un plano paralelo a ella es la distancia de un punto cualquiera de la recta al plano.
- La distancia entre dos rectas paralelas es la distancia de un punto de una de ellas a la otra.
- Si dos rectas, dos planos o una recta y un plano tienen algún punto en común, su distancia es $0$.

La distancia entre los planos $x + 2y - 2z - 3 = 0$ y $x + 2y - 2z + 6 = 0$ es $\dfrac{|-3 - 6|}{3} = 3$. Queda el caso de las rectas que se cruzan, cuya distancia es positiva y se calcula mediante el teorema de la perpendicular común.
:::

## Proyecciones ortogonales y puntos simétricos

:::definizione{#proiezione-punto-piano titolo="Proyección ortogonal de un punto sobre un plano"}
Sean $P$ un punto y $\pi : ax + by + cz + d = 0$ un plano con vector normal $\vec{n}$. La **proyección ortogonal** de $P$ sobre $\pi$ es el punto $H \in \pi$ tal que $\overrightarrow{HP}$ es paralelo a $\vec{n}$, es decir, el pie de la perpendicular a $\pi$ trazada desde $P$. Para hallarla se calcula la intersección de $\pi$ con la recta $P + t\,\vec{n}$. Al resolver la ecuación en $t$ se obtiene
$$
H = P - \frac{a x_P + b y_P + c z_P + d}{a^2 + b^2 + c^2}\, \vec{n} .
$$
Para $P = (3, 1, 2)$ y $\pi : x + y + z = 0$, la recta $(3 + t,\ 1 + t,\ 2 + t)$ corta al plano cuando $6 + 3t = 0$, es decir, para $t = -2$, por lo que $H = (1, -1, 0)$.
:::

:::definizione{#punto-simmetrico titolo="Punto simétrico"}
El **simétrico** de un punto $P$ respecto de un plano o de una recta es el punto $P'$ tal que la proyección ortogonal $H$ de $P$ es el punto medio del segmento $P P'$. De la fórmula del punto medio se deduce
$$
P' = 2H - P ,
$$
donde la operación se efectúa con las coordenadas. El simétrico respecto de un punto $C$ se obtiene con la misma fórmula tomando $H = C$. En el caso del plano $x + y + z = 0$ y del punto $P = (3, 1, 2)$ se tiene $H = (1, -1, 0)$, por lo que $P' = (2, -2, 0) - (3, 1, 2) = (-1, -3, -2)$. Como comprobación, $\overrightarrow{P P'} = (-4, -4, -4)$ es paralelo a $\vec{n}$.

::grafico{f="1+0*x" segmenti="1,3,1,-1" vettori="-1.5,1,-1.5,2.2,n" punti="1,3,pieno,P;1,1,pieno,H;1,-1,pieno,P′" etichette="2.6,1.25,π" xmin=-2.5 xmax=3 ymin=-1.6 ymax=3.6 uguale=1 nomi="x,z" titolo="Sección por el plano $y = 0$ del plano $\pi : z = 1$ y del punto $P = (1, 0, 3)$. La proyección ortogonal $H = (1, 0, 1)$ es el punto medio del segmento $P P'$, con $P' = (1, 0, -1)$"}

:::

:::osservazione{#proiezione-punto-retta titolo="Proyección ortogonal de un punto sobre una recta"}
La proyección ortogonal de $P$ sobre la recta $r : A + t\,\vec{v}$ es el punto $H \in r$ tal que $\overrightarrow{HP}$ es ortogonal a $\vec{v}$. Hay dos métodos para hallarla.

- Se calcula la intersección de $r$ con el plano que pasa por $P$ y tiene vector normal $\vec{v}$.
- Se impone la condición $\left( P - A - t\,\vec{v} \right) \cdot \vec{v} = 0$, de donde se obtiene $t = \dfrac{\overrightarrow{AP} \cdot \vec{v}}{\|\vec{v}\|^2}$, y se sustituye el valor de $t$ en las ecuaciones de $r$.

Para la recta $r$ de ecuaciones paramétricas $x = 1 + t$, $y = t$ y $z = -t$, con $A = (1, 0, 0)$ y $\vec{v} = (1, 1, -1)$, y para el punto $P = (2, 3, 1)$ se tiene $\overrightarrow{AP} = (1, 3, 1)$ y $\overrightarrow{AP} \cdot \vec{v} = 1 + 3 - 1 = 3 = \|\vec{v}\|^2$. Por tanto, $t = 1$, $H = (2, 1, -1)$ y el simétrico de $P$ respecto de $r$ es $P' = (2, -1, -3)$. Además, $d(P, r) = \|\overrightarrow{HP}\| = \|(0, 2, 2)\| = 2\sqrt{2}$.
:::

:::osservazione{#proiezione-retta-piano titolo="Proyección ortogonal de una recta sobre un plano"}
Sea $r$ una recta que no es perpendicular al plano $\pi$. Las proyecciones ortogonales de los puntos de $r$ sobre $\pi$ forman una recta, que es la intersección de $\pi$ con el plano que contiene a $r$ y es perpendicular a $\pi$. El plano que contiene a $r$ y es perpendicular a $\pi$ se determina mediante el haz de planos de eje $r$. También se pueden proyectar dos puntos de $r$. Si $r$ corta a $\pi$, conviene elegir como primer punto el de intersección, que coincide con su propia proyección. Si $r$ es perpendicular a $\pi$, la proyección se reduce al punto de intersección. La proyección sobre el plano $z = 0$ se obtiene anulando la tercera coordenada, por lo que la recta $(1 + t,\ t,\ 2t)$ se proyecta sobre la recta $(1 + t,\ t,\ 0)$.
:::

## Haces de planos

:::definizione{#fascio-di-piani titolo="Haz de planos"}
El **haz propio** de eje $r$ es el conjunto de todos los planos que contienen la recta $r$. El **haz impropio** es el conjunto de los planos paralelos a un plano dado $ax + by + cz + d = 0$, es decir, de los planos $ax + by + cz + k = 0$ al variar $k \in \mathbb{R}$. Los haces permiten obtener la ecuación del plano que contiene una recta dada y cumple una condición adicional, como pasar por un punto o ser paralelo a una recta.

::grafico{f="0.5*x;-x;3*x" punti="0,0,pieno" xmin=-2.5 xmax=2.5 ymin=-2.5 ymax=2.5 uguale=1 nomi="x,z" titolo="Sección por el plano $y = 0$ de tres planos del haz cuyo eje es el eje $y$. Cada plano del haz aparece como una recta que pasa por el origen, punto en el que la sección corta al eje"}

:::

::::teorema{#piani-per-una-retta titolo="Planos que contienen una recta"}
Sea $r$ la recta de ecuaciones cartesianas $a_1 x + b_1 y + c_1 z + d_1 = 0$ y $a_2 x + b_2 y + c_2 z + d_2 = 0$, con vectores normales $\vec{n}_1$ y $\vec{n}_2$ no paralelos. Los planos que contienen a $r$ son exactamente los planos de ecuación
$$
\lambda\, (a_1 x + b_1 y + c_1 z + d_1) + \mu\, (a_2 x + b_2 y + c_2 z + d_2) = 0, \qquad (\lambda, \mu) \neq (0, 0) .
$$
Para hallar el plano del haz que cumple una condición adicional, se impone esa condición en la ecuación del haz. Se obtiene una ecuación lineal homogénea en $\lambda$ y $\mu$, y el par $(\lambda, \mu)$ queda determinado salvo un factor no nulo. Tomar $\lambda = 1$ desde el principio excluye el segundo plano, que corresponde a $\lambda = 0$. Para la recta de ecuaciones $x - y = 0$, $z - 1 = 0$ y el punto $P = (1, 0, 0)$, la sustitución da $\lambda - \mu = 0$. Con $\lambda = \mu = 1$ se obtiene el plano $x - y + z - 1 = 0$.

:::dimostrazione
En la ecuación del haz, el vector de coeficientes es $\lambda\,\vec{n}_1 + \mu\,\vec{n}_2$. Este vector no es nulo porque $\vec{n}_1$ y $\vec{n}_2$ son linealmente independientes y $(\lambda, \mu) \neq (0, 0)$. Por tanto, la ecuación representa un plano. Todo punto de $r$ anula tanto $a_1 x + b_1 y + c_1 z + d_1$ como $a_2 x + b_2 y + c_2 z + d_2$, de modo que también anula su combinación lineal y el plano contiene a $r$. Recíprocamente, sea $\sigma$ un plano que contiene a $r$ y tiene vector normal $\vec{n}$. Como $\sigma$ contiene a $r$, el vector $\vec{n}$ es ortogonal al vector director $\vec{v}$ de $r$. Los vectores ortogonales a $\vec{v}$ forman un subespacio de dimensión $2$, el complemento ortogonal de $\langle \vec{v} \rangle$. Este subespacio contiene los vectores linealmente independientes $\vec{n}_1$ y $\vec{n}_2$, que, por tanto, lo generan. Así, $\vec{n} = \lambda\,\vec{n}_1 + \mu\,\vec{n}_2$ para ciertos valores de $\lambda$ y $\mu$ que no son ambos nulos. El plano del haz con estos coeficientes y el plano $\sigma$ tienen el mismo vector normal y ambos pasan por un punto $P_0$ de $r$. Por la definición del plano que pasa por un punto y es ortogonal a un vector, son el mismo plano.
:::
::::

:::esempio{titolo="Plano que contiene una recta y es perpendicular a otro plano"}
Se busca el plano que contiene la recta $r$ de ecuaciones $x + z - 1 = 0$, $y - 2 = 0$ y es perpendicular al plano $\pi : x + y + 2z = 0$. El haz de eje $r$ tiene por ecuación $\lambda\,(x + z - 1) + \mu\,(y - 2) = 0$, con vector normal $(\lambda, \mu, \lambda)$. La perpendicularidad a $\pi$ exige que $(\lambda, \mu, \lambda) \cdot (1, 1, 2) = 3\lambda + \mu = 0$, por lo que se puede elegir $\lambda = 1$, $\mu = -3$. El plano buscado es
$$
x - 3y + z + 5 = 0 .
$$
La intersección de este plano con $\pi$ es la proyección ortogonal de $r$ sobre $\pi$.
:::

## Distancia y recta de mínima distancia entre dos rectas que se cruzan

::::teorema{#perpendicolare-comune titolo="Perpendicular común a dos rectas que se cruzan"}
Sean $r : A + t\,\vec{v}$ y $s : B + u\,\vec{w}$ dos rectas que se cruzan. Existe una única recta que corta perpendicularmente tanto a $r$ como a $s$. Se llama **perpendicular común** o **recta de mínima distancia**. Si $H \in r$ y $K \in s$ son los puntos en los que corta a las dos rectas, para todo $P \in r$ y todo $Q \in s$ se cumple
$$
\|\overrightarrow{PQ}\| \geq \|\overrightarrow{HK}\| ,
$$
y la igualdad solo se alcanza para $P = H$ y $Q = K$. La distancia entre $r$ y $s$ es, por tanto, $d(r, s) = \|\overrightarrow{HK}\|$. Para hallar $H$ y $K$ se escriben como puntos genéricos de las dos rectas y se impone que $\overrightarrow{HK}$ sea ortogonal a $\vec{v}$ y a $\vec{w}$.

::grafico{f="0.5*x;-x" punti="0,0,pieno" etichette="0.25,0.4,H e K;2.2,1.45,r;-2.2,2.6,s" xmin=-2.6 xmax=2.8 ymin=-2.6 ymax=3 uguale=1 titolo="Vista superior de las rectas $r : y = \dfrac{x}{2},\ z = 0$ y $s : y = -x,\ z = 2$, que se cruzan. Sus proyecciones sobre el plano $z = 0$ se cortan en el origen, donde se proyecta la perpendicular común, representada por el segmento del eje $z$ que va de $H = (0, 0, 0)$ a $K = (0, 0, 2)$"}

:::dimostrazione
Sean $H = A + t\,\vec{v}$ y $K = B + u\,\vec{w}$, de modo que $\overrightarrow{HK} = \overrightarrow{AB} + u\,\vec{w} - t\,\vec{v}$. Las condiciones $\overrightarrow{HK} \cdot \vec{v} = 0$ y $\overrightarrow{HK} \cdot \vec{w} = 0$ forman el sistema lineal en las incógnitas $t$ y $u$
$$
\begin{cases}
(\vec{v} \cdot \vec{v})\, t - (\vec{v} \cdot \vec{w})\, u = \overrightarrow{AB} \cdot \vec{v} \\[4pt]
(\vec{v} \cdot \vec{w})\, t - (\vec{w} \cdot \vec{w})\, u = \overrightarrow{AB} \cdot \vec{w}
\end{cases}
$$
cuyo determinante es $(\vec{v} \cdot \vec{w})^2 - \|\vec{v}\|^2 \|\vec{w}\|^2$. Como las rectas se cruzan, $\vec{v}$ y $\vec{w}$ no son paralelos y, por la **desigualdad de Cauchy-Schwarz**, el determinante es distinto de cero. El sistema tiene, por tanto, una única solución. Los puntos $H$ y $K$ son distintos porque las rectas no tienen puntos en común. Así, la recta $HK$ es la única que corta perpendicularmente a ambas. Sean ahora $P = A + t'\,\vec{v}$ y $Q = B + u'\,\vec{w}$ dos puntos cualesquiera de las dos rectas. Se tiene
$$
\overrightarrow{PQ} = \overrightarrow{HK} + \left[ (u' - u)\, \vec{w} - (t' - t)\, \vec{v} \right] ,
$$
y el vector $(u' - u)\, \vec{w} - (t' - t)\, \vec{v}$ es ortogonal a $\overrightarrow{HK}$ porque es combinación lineal de $\vec{v}$ y $\vec{w}$. Por el **teorema de Pitágoras** se tiene
$$
\|\overrightarrow{PQ}\|^2 = \|\overrightarrow{HK}\|^2 + \|(u' - u)\, \vec{w} - (t' - t)\, \vec{v}\|^2 \geq \|\overrightarrow{HK}\|^2 ,
$$
y la igualdad solo se cumple si la combinación lineal es nula, es decir, como $\vec{v}$ y $\vec{w}$ son linealmente independientes, solo para $t' = t$ y $u' = u$.
:::
::::

:::richiamo{titolo="Desigualdad de Cauchy-Schwarz"}
Para todo par de vectores $\vec{v}$, $\vec{w}$ se cumple $|\vec{v} \cdot \vec{w}| \leq \|\vec{v}\|\, \|\vec{w}\|$, con igualdad si y solo si $\vec{v}$ y $\vec{w}$ son paralelos.
:::

::::teorema{#distanza-rette-sghembe titolo="Distancia entre dos rectas que se cruzan"}
Sean $r : A + t\,\vec{v}$ y $s : B + u\,\vec{w}$ dos rectas que se cruzan. Entonces
$$
d(r, s) = \frac{|\overrightarrow{AB} \cdot (\vec{v} \times \vec{w})|}{\|\vec{v} \times \vec{w}\|} .
$$
La fórmula permite obtener la distancia sin calcular $H$ y $K$. En el numerador aparece el producto mixto del criterio de coplanaridad, de modo que la distancia es positiva precisamente cuando las rectas se cruzan. Para $r : P = (t,\ t,\ 0)$ y $s : P = (1,\ u,\ 2 + u)$ se tiene $\vec{v} \times \vec{w} = (1, 1, 0) \times (0, 1, 1) = (1, -1, 1)$ y $\overrightarrow{AB} \cdot (\vec{v} \times \vec{w}) = (1, 0, 2) \cdot (1, -1, 1) = 3$, por lo que $d(r, s) = \dfrac{3}{\sqrt{3}} = \sqrt{3}$.

:::dimostrazione
Sean $H = A + t\,\vec{v}$ y $K = B + u\,\vec{w}$ los puntos de corte de la perpendicular común con las dos rectas. Entonces $\overrightarrow{AB} = \overrightarrow{HK} + t\,\vec{v} - u\,\vec{w}$, y al multiplicar escalarmente por $\vec{v} \times \vec{w}$, que es ortogonal a $\vec{v}$ y a $\vec{w}$, se obtiene
$$
\overrightarrow{AB} \cdot (\vec{v} \times \vec{w}) = \overrightarrow{HK} \cdot (\vec{v} \times \vec{w}) .
$$
El vector $\overrightarrow{HK}$ es ortogonal a $\vec{v}$ y a $\vec{w}$, que son linealmente independientes, por lo que es paralelo a $\vec{v} \times \vec{w}$. El valor absoluto del producto escalar de ambos es $\|\overrightarrow{HK}\|\, \|\vec{v} \times \vec{w}\|$. Al dividir por $\|\vec{v} \times \vec{w}\|$ se obtiene $\|\overrightarrow{HK}\| = d(r, s)$.
:::
::::

:::osservazione{#metodi-retta-minima-distanza titolo="Dos métodos para hallar la recta de mínima distancia"}
- Con el **método de los puntos genéricos** se escriben $H = A + t\,\vec{v}$ y $K = B + u\,\vec{w}$, se imponen las condiciones $\overrightarrow{HK} \cdot \vec{v} = 0$ y $\overrightarrow{HK} \cdot \vec{w} = 0$ y se resuelve el sistema en $t$ y $u$. La recta buscada es la recta $HK$. Este método proporciona también los puntos de mínima distancia y la distancia.
- En el **método de los dos planos** se utiliza que la perpendicular común tiene vector director $\vec{n} = \vec{v} \times \vec{w}$. Por tanto, está contenida en el plano $\alpha$ que contiene a $r$ y es paralelo a $\vec{n}$ y en el plano $\beta$ que contiene a $s$ y es paralelo a $\vec{n}$. El plano $\alpha$ pasa por $A$ y tiene vector normal $\vec{v} \times \vec{n}$. El plano $\beta$ pasa por $B$ y tiene vector normal $\vec{w} \times \vec{n}$. Las ecuaciones de estos planos son las ecuaciones cartesianas de la perpendicular común.
:::

:::esempio{titolo="Recta de mínima distancia"}
Para las rectas $r : P = (t,\ t,\ 0)$ y $s : P = (1,\ u,\ 2 + u)$, los puntos genéricos son $H = (t, t, 0)$ y $K = (1, u, 2 + u)$, por lo que $\overrightarrow{HK} = (1 - t,\ u - t,\ 2 + u)$. Las dos condiciones de ortogonalidad son
$$
\begin{cases}
\overrightarrow{HK} \cdot (1, 1, 0) = 1 - 2t + u = 0 \\[4pt]
\overrightarrow{HK} \cdot (0, 1, 1) = 2 - t + 2u = 0
\end{cases}
$$
De la primera ecuación se deduce $u = 2t - 1$ y al sustituir en la segunda se obtiene $3t = 0$. Por tanto, $t = 0$, $u = -1$, $H = (0, 0, 0)$ y $K = (1, -1, 1)$. La recta de mínima distancia es $P = (\lambda,\ -\lambda,\ \lambda)$ con $\lambda \in \mathbb{R}$, y $\|\overrightarrow{HK}\| = \sqrt{3}$ confirma la distancia obtenida con la fórmula.
:::
