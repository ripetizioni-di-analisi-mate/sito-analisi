---
titolo: Espacios métricos y teorema del punto fijo de Banach
sommario: Distancia y espacios métricos, sucesiones de Cauchy y completitud, contracciones y teorema de Banach-Caccioppoli con las estimaciones del error y las aplicaciones a ecuaciones escalares, sistemas lineales y ecuaciones integrales.
---

## Distancia y espacio métrico

:::definizione{#distanza titolo="Distancia y espacio métrico"}
Sea $X$ un conjunto no vacío. Una **distancia** en $X$ es una función $d : X \times X \to [0, +\infty)$ que para todo $x, y, z \in X$ satisface las tres condiciones
$$
\begin{cases}
d(x, y) = 0 \iff x = y & \text{(identidad de los indiscernibles)} \\[4pt]
d(x, y) = d(y, x) & \text{(simetría)} \\[4pt]
d(x, y) \leq d(x, z) + d(z, y) & \text{(desigualdad triangular)}
\end{cases}
$$
El par $(X, d)$ se llama **espacio métrico** y los elementos de $X$ se llaman puntos, incluso cuando son vectores o funciones. Las tres condiciones son las propiedades del valor absoluto $|x - y|$ utilizadas en Cálculo I para definir los límites y la continuidad; con ellas las mismas nociones se extienden a conjuntos de vectores y de funciones. En los ejercicios la condición que requiere un cálculo es casi siempre la desigualdad triangular.
:::

:::esempio{titolo="La recta real y las tres distancias en ℝⁿ"}
En $\mathbb{R}$ la función $d(x, y) = |x - y|$ es una distancia. En $\mathbb{R}^n$, para $x = (x_1, \dots, x_n)$ e $y = (y_1, \dots, y_n)$, se utilizan la **distancia euclídea**, la **distancia de la suma** y la **distancia del máximo**:
$$
\begin{aligned}
d_2(x, y) &= \sqrt{\sum_{i=1}^{n} (x_i - y_i)^2} \\[4pt]
d_1(x, y) &= \sum_{i=1}^{n} |x_i - y_i| \\[4pt]
d_\infty(x, y) &= \max_{1 \leq i \leq n} |x_i - y_i|
\end{aligned}
$$
Para $P = (1, 2)$ y $Q = (4, 6)$ las diferencias de las coordenadas son $3$ y $4$, por lo que
$$
d_2(P, Q) = \sqrt{9 + 16} = 5, \qquad d_1(P, Q) = 7, \qquad d_\infty(P, Q) = 4 .
$$
Para $d_1$ y $d_\infty$ la desigualdad triangular se deduce de la del valor absoluto aplicada a cada coordenada; para $d_2$ se deduce de la desigualdad de Cauchy-Schwarz. Las tres distancias están relacionadas por las desigualdades
$$
d_\infty(x, y) \leq d_2(x, y) \leq d_1(x, y) \leq n \, d_\infty(x, y) .
$$
:::

:::esempio{titolo="Métrica discreta"}
En un conjunto arbitrario $X$ la función
$$
d(x, y) =
\begin{cases}
0 & \text{si } x = y \\[4pt]
1 & \text{si } x \neq y
\end{cases}
$$
es una distancia, llamada **métrica discreta**. Para la desigualdad triangular, si $x = y$ el primer miembro es $0$; si $x \neq y$, el punto $z$ es distinto de al menos uno de los puntos $x$ e $y$, por lo que $d(x, z) + d(z, y) \geq 1 = d(x, y)$. En este espacio la bola de centro $x_0$ y radio $1$ contiene solo el punto $x_0$, y una sucesión converge solo si es constante a partir de cierto índice.
:::

:::definizione{#spazio-normato titolo="Norma y distancia inducida"}
Sea $V$ un espacio vectorial real. Una **norma** en $V$ es una función $\| \cdot \| : V \to [0, +\infty)$ tal que, para todo $u, v \in V$ y todo $\lambda \in \mathbb{R}$,
$$
\begin{cases}
\|v\| = 0 \iff v = 0 \\[4pt]
\|\lambda v\| = |\lambda| \, \|v\| \\[4pt]
\|u + v\| \leq \|u\| + \|v\|
\end{cases}
$$
El par $(V, \|\cdot\|)$ se llama **espacio normado**. Todo espacio normado es un espacio métrico con la **distancia inducida** $d(u, v) = \|u - v\|$. La identidad de los indiscernibles se deduce de la primera propiedad, la simetría de la segunda con $\lambda = -1$, y la desigualdad triangular de la tercera:
$$
\|u - v\| = \|(u - w) + (w - v)\| \leq \|u - w\| + \|w - v\| .
$$
Las distancias $d_2$, $d_1$, $d_\infty$ en $\mathbb{R}^n$ están inducidas por las normas $\|x\|_2$, $\|x\|_1$, $\|x\|_\infty$. La métrica discreta en $\mathbb{R}$ no está inducida por ninguna norma, puesto que una distancia inducida satisface $d(2u, 2v) = 2\,d(u, v)$, mientras que en la métrica discreta $d(2, 0) = d(1, 0) = 1$.
:::

:::definizione{#distanze-su-c titolo="Distancia del supremo y distancia integral en C([a, b])"}
Sea $C([a, b])$ el espacio vectorial de las funciones continuas $f : [a, b] \to \mathbb{R}$. La **norma del supremo** y la **distancia del supremo** son
$$
\|f\|_\infty = \max_{x \in [a, b]} |f(x)|, \qquad
d_\infty(f, g) = \|f - g\|_\infty ,
$$
donde el máximo existe por el teorema de Weierstrass. La **distancia integral** es
$$
d_1(f, g) = \int_a^b |f(x) - g(x)| \, dx .
$$
Ambas están inducidas por una norma. Para la identidad de los indiscernibles de $d_1$ se utiliza la continuidad, puesto que una función continua no negativa con integral nula es idénticamente nula. El número $d_\infty(f, g)$ es la máxima separación vertical entre las dos gráficas, mientras que $d_1(f, g)$ es el área comprendida entre las dos gráficas. Por el criterio del supremo del capítulo sobre las sucesiones de funciones, $f_n \to f$ uniformemente en $[a, b]$ si y solo si $d_\infty(f_n, f) \to 0$.
:::

:::esempio{titolo="Dos distancias entre las mismas funciones"}
En $C([0, 1])$ sean $f(x) = x$ y $g(x) = x^2$. En $[0, 1]$ se tiene $x - x^2 \geq 0$ y la derivada $1 - 2x$ se anula en $x = \dfrac{1}{2}$, que es el punto de máximo. Por tanto,
$$
d_\infty(f, g) = \frac{1}{2} - \frac{1}{4} = \frac{1}{4}, \qquad
d_1(f, g) = \int_0^1 (x - x^2)\,dx = \frac{1}{6} .
$$

::grafico{f="x;x^2" legenda="y = x;y = x^2" area="x;x^2;0;1" xmin=0 xmax=1.15 ymin=0 ymax=1.15 uguale=1 segmenti="0.5,0.25,0.5,0.5" punti="0.5,0.25,pieno;0.5,0.5,pieno" titolo="El segmento a trazos tiene longitud $d_\infty(f, g) = \dfrac{1}{4}$; el área sombreada es igual a $d_1(f, g) = \dfrac{1}{6}$"}
:::

:::attenzione
La desigualdad triangular no se deduce de las otras dos condiciones. La función $d(x, y) = (x - y)^2$ en $\mathbb{R}$ es no negativa, simétrica y nula solo para $x = y$, pero
$$
d(0, 2) = 4 > 2 = d(0, 1) + d(1, 2) ,
$$
por lo que **no es una distancia**.
:::

## Bolas, conjuntos abiertos y conjuntos cerrados

:::definizione{#palla titolo="Bola abierta y bola cerrada"}
Sean $(X, d)$ un espacio métrico, $x_0 \in X$ y $r > 0$. La **bola abierta** y la **bola cerrada** de centro $x_0$ y radio $r$ son
$$
B(x_0, r) = \{ x \in X : d(x, x_0) < r \}, \qquad
\overline{B}(x_0, r) = \{ x \in X : d(x, x_0) \leq r \} .
$$
En la recta real la bola $B(x_0, r)$ es el intervalo $(x_0 - r, x_0 + r)$. En otro espacio su forma depende de la distancia. En $\mathbb{R}^2$ la bola $B(O, 1)$ centrada en el origen es el disco $x^2 + y^2 < 1$ para $d_2$, el cuadrado $|x| + |y| < 1$ para $d_1$ y el cuadrado $\max\{|x|, |y|\} < 1$ para $d_\infty$. En $C([a, b])$ con $d_\infty$ la bola $B(f, r)$ está formada por las funciones continuas cuya gráfica está contenida en la franja abierta comprendida entre $f - r$ y $f + r$.

::grafico{curve="cos(t),sin(t),0,6.29" legenda=0 linee="1,0 0,1 -1,0 0,-1 1,0;1,1 -1,1 -1,-1 1,-1 1,1" xmin=-1.7 xmax=1.7 ymin=-1.5 ymax=1.5 uguale=1 etichette="0.2,0.3,d₁;0.74,0.82,d₂;1.12,1.15,d∞" titolo="Frontera de la bola $B(O, 1)$ en $\mathbb{R}^2$: cuadrado con los vértices en los ejes para $d_1$, circunferencia para $d_2$, cuadrado con los lados paralelos a los ejes para $d_\infty$"}
:::

:::definizione{#aperti-e-chiusi titolo="Conjuntos abiertos, conjuntos cerrados, clausura"}
Sea $A$ un subconjunto de un espacio métrico $(X, d)$.

- $A$ es **abierto** si para todo $x \in A$ existe $r > 0$ tal que $B(x, r) \subseteq A$.
- $A$ es **cerrado** si el complementario $X \setminus A$ es abierto.
- Un punto $x \in X$ es un **punto de acumulación** de $A$ si toda bola $B(x, r)$ contiene un punto de $A$ distinto de $x$.
- La **clausura** $\overline{A}$ es la unión de $A$ y de sus puntos de acumulación.

En $\mathbb{R}$ con la distancia usual $(0, 1)$ es abierto, $[0, 1]$ es cerrado y $(0, 1]$ no es ni abierto ni cerrado; la clausura de $(0, 1)$ es $[0, 1]$. Un conjunto es cerrado si y solo si contiene todos sus puntos de acumulación. Los conjuntos cerrados intervienen en el teorema del punto fijo de Banach a través de la completitud, porque un subconjunto cerrado de un espacio completo es completo.
:::

:::proposizione{#palla-aperta-e-aperta titolo="La bola abierta es un conjunto abierto"}
En todo espacio métrico la bola abierta $B(x_0, r)$ es un conjunto abierto. En efecto, para $x \in B(x_0, r)$ se define $\rho = r - d(x, x_0)$, que es positivo. Para todo $y \in B(x, \rho)$ la desigualdad triangular da
$$
d(y, x_0) \leq d(y, x) + d(x, x_0) < \rho + d(x, x_0) = r ,
$$
por lo que $B(x, \rho) \subseteq B(x_0, r)$. El mismo razonamiento aplicado a los puntos con $d(x, x_0) > r$ demuestra que la bola cerrada $\overline{B}(x_0, r)$ es un conjunto cerrado. El capítulo sobre el teorema de existencia y unicidad de Cauchy aplica el teorema del punto fijo de Banach en una bola cerrada de $C([a, b])$.
:::

## Sucesiones convergentes y sucesiones de Cauchy

:::definizione{#successione-convergente titolo="Sucesión convergente"}
Una sucesión $(x_n)$ de puntos de $(X, d)$ **converge** a $x \in X$ si la sucesión numérica de las distancias tiende a cero,
$$
\lim_{n \to +\infty} d(x_n, x) = 0 ,
$$
es decir, si para todo $\varepsilon > 0$ existe $N$ tal que $d(x_n, x) < \varepsilon$ para todo $n \geq N$. Se escribe $x_n \to x$. La definición reduce la convergencia en un espacio arbitrario a un límite de números reales. En $\mathbb{R}^n$ con $d_\infty$ se obtiene la convergencia coordenada a coordenada y en $C([a, b])$ con $d_\infty$ la convergencia uniforme.
:::

::::teorema{#unicita-del-limite titolo="Unicidad del límite"}
Si $x_n \to x$ y $x_n \to y$ en $(X, d)$, entonces $x = y$. El teorema permite identificar dos puntos mostrando que son límites de la misma sucesión; de este modo la demostración del teorema del punto fijo de Banach muestra que $T(x^*) = x^*$.

:::dimostrazione
Para todo $n$ la desigualdad triangular y la simetría dan
$$
0 \leq d(x, y) \leq d(x, x_n) + d(x_n, y) .
$$
El segundo miembro tiende a $0$ cuando $n \to +\infty$, mientras que $d(x, y)$ no depende de $n$. Por tanto, $d(x, y) = 0$, y por la identidad de los indiscernibles $x = y$.
:::
::::

:::definizione{#successione-di-cauchy titolo="Sucesión de Cauchy"}
Una sucesión $(x_n)$ en $(X, d)$ es una **sucesión de Cauchy** si para todo $\varepsilon > 0$ existe $N$ tal que
$$
d(x_n, x_m) < \varepsilon \qquad \text{para todo } n, m \geq N .
$$
La condición se refiere a las distancias entre los términos de la sucesión y no contiene ningún límite. Por esta razón puede comprobarse incluso cuando el límite no se conoce, como ocurre con las iteradas de una contracción.
:::

::::teorema{#convergente-implica-cauchy titolo="Toda sucesión convergente es una sucesión de Cauchy"}
Si $x_n \to x$ en $(X, d)$, entonces $(x_n)$ es una sucesión de Cauchy. En consecuencia, una sucesión que no es de Cauchy no converge.

:::dimostrazione
Dado $\varepsilon > 0$, existe $N$ tal que $d(x_n, x) < \dfrac{\varepsilon}{2}$ para todo $n \geq N$. Para $n, m \geq N$ la desigualdad triangular da
$$
d(x_n, x_m) \leq d(x_n, x) + d(x, x_m) < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon .
$$
:::
::::

:::attenzione
Una sucesión de Cauchy puede no converger. En $X = (0, 1]$ con la distancia usual la sucesión $x_n = \dfrac{1}{n}$ es una sucesión de Cauchy, porque converge en $\mathbb{R}$ y las distancias en $X$ son las mismas que en $\mathbb{R}$. En $X$, sin embargo, **no converge**. En efecto, si convergiera a un punto $x \in (0, 1]$, convergería a $x$ también en $\mathbb{R}$, y por la unicidad del límite se tendría $x = 0$, que no pertenece a $X$.
:::

## Espacios métricos completos

:::definizione{#spazio-completo titolo="Espacio métrico completo"}
Un espacio métrico $(X, d)$ es **completo** si toda sucesión de Cauchy de puntos de $X$ converge a un punto de $X$. Un espacio normado que es completo respecto de la distancia inducida se llama **espacio de Banach**. En un espacio completo la condición de Cauchy, que se comprueba solo sobre los términos de la sucesión, garantiza la existencia del límite. En la demostración del teorema del punto fijo de Banach el punto fijo se obtiene de este modo, como límite de una sucesión de Cauchy.
:::

:::teorema{#completezza-di-rn titolo="Completitud de ℝⁿ"}
$\mathbb{R}$ con la distancia usual es completo por el criterio de Cauchy de Cálculo I, y $\mathbb{R}^n$ es completo respecto de cada una de las distancias $d_2$, $d_1$, $d_\infty$. En efecto, si $(P_k)$ es una sucesión de Cauchy para $d_\infty$, cada coordenada de $P_k$ es una sucesión de Cauchy en $\mathbb{R}$, por lo que converge, y el punto $P$ cuyas coordenadas son los límites satisface $d_\infty(P_k, P) \to 0$. Para las otras dos distancias se utilizan las desigualdades $d_\infty \leq d_2 \leq d_1 \leq n \, d_\infty$. El intervalo $(0, 1)$ no es completo, puesto que en él la sucesión de Cauchy $x_n = \dfrac{1}{n+1}$ tiene límite $0 \notin (0, 1)$, y tampoco lo es el conjunto $\mathbb{Q}$ de los números racionales, en el que la sucesión de los truncamientos decimales $1$, $1{,}4$, $1{,}41$, $1{,}414$, $\dots$ es una sucesión de Cauchy y tiene límite $\sqrt{2} \notin \mathbb{Q}$.
:::

::::teorema{#chiuso-di-un-completo titolo="Un subconjunto cerrado de un espacio completo es completo"}
Sean $(X, d)$ un espacio métrico completo y $C \subseteq X$ un subconjunto cerrado no vacío. Entonces $(C, d)$ es completo. El teorema proporciona los espacios en los que se aplica el teorema del punto fijo de Banach: los intervalos cerrados $[a, b]$ y $[a, +\infty)$ de $\mathbb{R}$, las bolas cerradas de $\mathbb{R}^n$ y de $C([a, b])$.

:::dimostrazione
Sea $(x_n)$ una sucesión de Cauchy de puntos de $C$. Es una sucesión de Cauchy también en $X$, que es completo, por lo que converge a un punto $x \in X$. Se demuestra que $x \in C$. Por reducción al absurdo, sea $x \in X \setminus C$. Puesto que $C$ es cerrado, $X \setminus C$ es abierto, por lo que existe $r > 0$ tal que $B(x, r) \subseteq X \setminus C$. Por la convergencia existe $N$ tal que $d(x_N, x) < r$, es decir, $x_N \in B(x, r)$. Entonces $x_N \notin C$, lo que contradice la hipótesis de que los términos de la sucesión pertenecen a $C$. Por tanto, $x \in C$ y la sucesión converge en $C$.
:::
::::

::::teorema{#completezza-di-c titolo="Completitud de C([a, b]) con la distancia del supremo"}
El espacio $C([a, b])$ con la distancia $d_\infty$ es completo. En este espacio se buscan las soluciones de las ecuaciones integrales y, en el capítulo sobre el teorema de existencia y unicidad de Cauchy, de las ecuaciones diferenciales.

:::dimostrazione
Sea $(f_n)$ una sucesión de Cauchy en $(C([a, b]), d_\infty)$. Dado $\varepsilon > 0$, existe $N$ tal que $d_\infty(f_n, f_m) < \varepsilon$ para $n, m \geq N$, es decir,
$$
|f_n(x) - f_m(x)| < \varepsilon \qquad \text{para todo } n, m \geq N \text{ y para todo } x \in [a, b] .
$$
Por la **condición de Cauchy para la convergencia uniforme**, $(f_n)$ converge uniformemente en $[a, b]$ a una función $f$. Por el teorema de **continuidad del límite uniforme**, $f$ es continua, por lo que $f \in C([a, b])$. Por el criterio del supremo la convergencia uniforme equivale a $d_\infty(f_n, f) \to 0$, por lo que $f_n \to f$ en el espacio $(C([a, b]), d_\infty)$.
:::
::::

:::richiamo{titolo="Condición de Cauchy y continuidad del límite uniforme"}
Si para todo $\varepsilon > 0$ existe $N$ tal que $|f_n(x) - f_m(x)| < \varepsilon$ para todo $n, m \geq N$ y para todo $x \in A$, entonces $(f_n)$ converge uniformemente en $A$. Si las $f_n$ son continuas en $A$ y $f_n \to f$ uniformemente en $A$, entonces $f$ es continua en $A$.
:::

::::teorema{#distanza-integrale-non-completa titolo="C([a, b]) con la distancia integral no es completo"}
El espacio $C([-1, 1])$ con la distancia $d_1$ no es completo. La sucesión
$$
f_n(x) =
\begin{cases}
0 & \text{si } -1 \leq x \leq 0 \\[4pt]
n x & \text{si } 0 < x < \dfrac{1}{n} \\[8pt]
1 & \text{si } \dfrac{1}{n} \leq x \leq 1
\end{cases}
$$
es una sucesión de Cauchy para $d_1$ y no converge a ninguna función continua respecto de $d_1$. La completitud depende, por tanto, de la distancia y no solo del conjunto.

::grafico{f="min(1,max(0,2*x));min(1,max(0,6*x))" legenda="y = f_2(x);y = f_6(x)" xmin=-1.1 xmax=1.25 ymin=-0.25 ymax=1.35 area="min(1,max(0,6*x));min(1,max(0,2*x));0;0.5" titolo="Las funciones $f_2$ y $f_6$: el área sombreada es $d_1(f_2, f_6) = \dfrac{1}{4} - \dfrac{1}{12} = \dfrac{1}{6}$"}

:::dimostrazione
Cada $f_n$ es continua y su integral en $[-1, 1]$, suma del área de un triángulo de base $\dfrac{1}{n}$ y de un rectángulo de base $1 - \dfrac{1}{n}$, ambos de altura $1$, es igual a $1 - \dfrac{1}{2n}$. Para $n \leq m$ se tiene $f_n \leq f_m$, por lo que
$$
d_1(f_n, f_m) = \int_{-1}^{1} (f_m - f_n)\,dx = \frac{1}{2n} - \frac{1}{2m} \leq \frac{1}{2n} ,
$$
y la sucesión es una sucesión de Cauchy. Por reducción al absurdo, supóngase que existe $f \in C([-1, 1])$ tal que $d_1(f_n, f) \to 0$. En $[-1, 0]$ cada $f_n$ es nula, por lo que
$$
\int_{-1}^{0} |f(x)|\,dx \leq d_1(f_n, f) \to 0 .
$$
La integral del primer miembro no depende de $n$, por lo que es nula; puesto que $|f|$ es continua y no negativa, $f = 0$ en $[-1, 0]$. Sea ahora $a \in (0, 1)$. Para $n \geq \dfrac{1}{a}$ se tiene $f_n = 1$ en $[a, 1]$, por lo que
$$
\int_{a}^{1} |1 - f(x)|\,dx \leq d_1(f_n, f) \to 0 ,
$$
y por la misma razón $f = 1$ en $[a, 1]$. Puesto que $a$ es arbitrario, $f = 1$ en $(0, 1]$. Entonces $f(0) = 0$ y $\displaystyle\lim_{x \to 0^+} f(x) = 1$, lo que contradice la continuidad de $f$ en $0$.
:::
::::

:::definizione{#compattezza titolo="Compacidad secuencial"}
Un espacio métrico $(X, d)$ es **compacto** si toda sucesión de puntos de $X$ tiene una subsucesión que converge a un punto de $X$. En $\mathbb{R}^n$ los conjuntos compactos son los conjuntos cerrados y acotados. Todo espacio métrico compacto es completo; el recíproco no es cierto, puesto que $\mathbb{R}$ es completo y la sucesión $x_n = n$ no tiene subsucesiones convergentes. El teorema del punto fijo de Banach requiere solo la completitud, y por esta razón se aplica también a espacios no compactos como $\mathbb{R}$ y $C([a, b])$.
:::

## Funciones continuas, funciones lipschitzianas y contracciones

:::definizione{#funzione-continua titolo="Función continua entre espacios métricos"}
Sean $(X, d_X)$ e $(Y, d_Y)$ espacios métricos. Una función $f : X \to Y$ es **continua** en $x_0 \in X$ si para todo $\varepsilon > 0$ existe $\delta > 0$ tal que
$$
d_X(x, x_0) < \delta \implies d_Y(f(x), f(x_0)) < \varepsilon .
$$
Es la definición de Cálculo I con las distancias en lugar de los valores absolutos. Como en la recta real, $f$ es continua en $x_0$ si y solo si $x_n \to x_0$ implica $f(x_n) \to f(x_0)$; en esta forma la continuidad permite intercambiar $f$ con el límite de una sucesión.
:::

:::definizione{#funzione-lipschitziana titolo="Función lipschitziana"}
Una función $f : X \to Y$ es **lipschitziana** si existe una constante $L \geq 0$, llamada **constante de Lipschitz**, tal que
$$
d_Y(f(x), f(y)) \leq L \, d_X(x, y) \qquad \text{para todo } x, y \in X .
$$
La condición acota el factor por el que $f$ puede dilatar las distancias. Una función lipschitziana es continua. En efecto, si $L > 0$ y $\varepsilon > 0$, con $\delta = \dfrac{\varepsilon}{L}$ la desigualdad $d_X(x, x_0) < \delta$ implica $d_Y(f(x), f(x_0)) \leq L \, d_X(x, x_0) < \varepsilon$; si $L = 0$ la función es constante. El recíproco no es cierto. Por ejemplo, $f(x) = \sqrt{x}$ es continua en $[0, 1]$, pero el cociente $\dfrac{\sqrt{x} - \sqrt{0}}{x - 0} = \dfrac{1}{\sqrt{x}}$ no está acotado cuando $x \to 0^+$, por lo que ninguna constante $L$ satisface la definición.
:::

:::definizione{#contrazione titolo="Contracción y punto fijo"}
Sea $(X, d)$ un espacio métrico. Una función $T : X \to X$ es una **contracción** si es lipschitziana con una constante *menor que* $1$, es decir, si existe $L \in [0, 1)$ tal que
$$
d(T(x), T(y)) \leq L \, d(x, y) \qquad \text{para todo } x, y \in X .
$$
Un punto $x^* \in X$ es un **punto fijo** de $T$ si $T(x^*) = x^*$. Resolver una ecuación de la forma $x = T(x)$ equivale a buscar un punto fijo de $T$, y las ecuaciones escalares, los sistemas lineales, las ecuaciones integrales y las ecuaciones diferenciales se escriben en esta forma. Por ejemplo, $T(x) = \dfrac{x}{2} + 1$ es una contracción de $\mathbb{R}$ con $L = \dfrac{1}{2}$, puesto que $|T(x) - T(y)| = \dfrac{1}{2}\,|x - y|$, y su punto fijo es $x^* = 2$. Partiendo de $x_0 = 0$ y aplicando $T$ repetidamente, se obtienen $1$, $\dfrac{3}{2}$, $\dfrac{7}{4}$, $\dfrac{15}{8}$, y en cada paso la distancia a $2$ se reduce a la mitad.
:::

## El teorema del punto fijo de Banach

::::teorema{#teorema-delle-contrazioni titolo="Teorema del punto fijo de Banach (Banach-Caccioppoli)"}
Sean $(X, d)$ un espacio métrico **completo** y $T : X \to X$ una **contracción** de constante $L \in [0, 1)$. Entonces:

- $T$ tiene un punto fijo $x^* \in X$, y este es *único*;
- para todo punto inicial $x_0 \in X$ la sucesión de las iteradas $x_{n+1} = T(x_n)$ converge a $x^*$.

El teorema da al mismo tiempo la existencia y la unicidad de la solución de $x = T(x)$ y un procedimiento para calcularla, llamado **método de las aproximaciones sucesivas**.

:::dimostrazione
Las distancias entre iteradas consecutivas están acotadas superiormente por una progresión geométrica de razón $L$, y de ello se deduce que la sucesión de las iteradas es una sucesión de Cauchy.

Paso 1, iteradas consecutivas. Para todo $n \geq 1$,
$$
d(x_{n+1}, x_n) = d(T(x_n), T(x_{n-1})) \leq L \, d(x_n, x_{n-1}) .
$$
Aplicando la desigualdad $n$ veces se obtiene $d(x_{n+1}, x_n) \leq L^n \, d(x_1, x_0)$.

Paso 2, condición de Cauchy. Para $m > n$ la desigualdad triangular, aplicada a lo largo de las iteradas intermedias, y la suma de la serie geométrica dan
$$
\begin{aligned}
d(x_m, x_n)
&\leq \sum_{k=n}^{m-1} d(x_{k+1}, x_k)
\leq d(x_1, x_0) \sum_{k=n}^{m-1} L^k \\[4pt]
&\leq d(x_1, x_0) \sum_{k=n}^{\infty} L^k
= \frac{L^n}{1 - L} \, d(x_1, x_0) .
\end{aligned}
$$
Puesto que $0 \leq L < 1$, se tiene $L^n \to 0$. Por tanto, para todo $\varepsilon > 0$ existe $N$ tal que la última expresión es menor que $\varepsilon$ para $n \geq N$, y $(x_n)$ es una sucesión de Cauchy.

Paso 3, existencia. Puesto que $X$ es completo, $(x_n)$ converge a un punto $x^* \in X$. La función $T$ es lipschitziana, luego continua, por lo que $T(x_n) \to T(x^*)$. Por otra parte, $T(x_n) = x_{n+1} \to x^*$. Por la **unicidad del límite**, $T(x^*) = x^*$.

Paso 4, unicidad. Si $x^*$ e $y^*$ son puntos fijos de $T$, entonces
$$
d(x^*, y^*) = d(T(x^*), T(y^*)) \leq L \, d(x^*, y^*) ,
$$
es decir, $(1 - L)\, d(x^*, y^*) \leq 0$. Puesto que $1 - L > 0$, se deduce que $d(x^*, y^*) = 0$, por lo que $x^* = y^*$.
:::
::::

::::teorema{#stime-dell-errore titolo="Estimaciones del error a priori y a posteriori"}
Bajo las hipótesis del teorema del punto fijo de Banach, para todo $n \geq 1$ se cumplen la **estimación a priori** y la **estimación a posteriori**:
$$
d(x_n, x^*) \leq \frac{L^n}{1 - L} \, d(x_1, x_0), \qquad
d(x_n, x^*) \leq \frac{L}{1 - L} \, d(x_n, x_{n-1}) .
$$
La primera utiliza solo la iterada $x_1$ y permite establecer, antes del cálculo, cuántas iteraciones garantizan una tolerancia dada. La segunda utiliza las dos últimas iteradas calculadas, suele ser más precisa y sirve como criterio de parada.

:::dimostrazione
Para la estimación a priori se utiliza la desigualdad del paso 2 de la demostración del teorema del punto fijo de Banach, válida para $m > n$. Con la desigualdad triangular se obtiene
$$
d(x_n, x^*) \leq d(x_n, x_m) + d(x_m, x^*) \leq \frac{L^n}{1 - L}\, d(x_1, x_0) + d(x_m, x^*) .
$$
Cuando $m \to +\infty$ con $n$ fijo se tiene $d(x_m, x^*) \to 0$, y se deduce la primera estimación. Para la segunda, puesto que $x_n = T(x_{n-1})$ y $x^* = T(x^*)$,
$$
d(x_n, x^*) \leq L \, d(x_{n-1}, x^*) \leq L \bigl[ d(x_{n-1}, x_n) + d(x_n, x^*) \bigr] .
$$
Pasando el término $L \, d(x_n, x^*)$ al primer miembro se obtiene $(1 - L)\, d(x_n, x^*) \leq L \, d(x_n, x_{n-1})$, y dividiendo por $1 - L > 0$ se obtiene la segunda estimación.
:::
::::

:::esempio{titolo="Iteradas y estimaciones del error"}
Sea $T(x) = 2 + \dfrac{1}{2}\cos x$ en $\mathbb{R}$, que es completo. Por el teorema del valor medio $|\cos x - \cos y| \leq |x - y|$, porque $|\sin c| \leq 1$ para todo $c$; por tanto, $T$ es una contracción con $L = \dfrac{1}{2}$ y la ecuación $x = 2 + \dfrac{1}{2}\cos x$ tiene **una sola solución** $x^*$. Partiendo de $x_0 = 0$ se obtiene
$$
x_1 = 2{,}5, \qquad x_2 \approx 1{,}5994, \qquad x_3 \approx 1{,}9857, \qquad x_4 \approx 1{,}7985 .
$$
Puesto que $d(x_1, x_0) = \dfrac{5}{2}$, la estimación a priori es
$$
|x_n - x^*| \leq \frac{\left(\frac{1}{2}\right)^n}{1 - \frac{1}{2}} \cdot \frac{5}{2} = \frac{5}{2^n} ,
$$
por lo que el error es menor que $10^{-3}$ para $n \geq 13$, dado que $2^{12} = 4096 < 5000 < 8192 = 2^{13}$. La estimación a posteriori con $n = 4$ da $|x_4 - x^*| \leq |x_4 - x_3| \approx 0{,}187$. El punto fijo es $x^* \approx 1{,}8582$ y el error efectivo de $x_4$ es aproximadamente $0{,}060$.

::grafico{f="2+cos(x)/2;x" legenda="y = 2 + \dfrac{1}{2}\cos x;y = x" linee="0,0 0,2.5 2.5,2.5 2.5,1.5994 1.5994,1.5994 1.5994,1.9857 1.9857,1.9857 1.9857,1.7985 1.7985,1.7985" punti="1.8582,1.8582,pieno" xmin=-0.4 xmax=3.3 ymin=-0.4 ymax=3.3 uguale=1 titolo="Las iteradas a partir de $x_0 = 0$: la poligonal va de la gráfica de $T$ a la recta $y = x$ y se enrolla alrededor del punto fijo $x^* \approx 1{,}86$"}
:::

## Las hipótesis del teorema: contraejemplos

Ninguna de las hipótesis del teorema del punto fijo de Banach puede omitirse, como muestran los ejemplos siguientes.

:::esempio{titolo="Espacio que no es completo"}
Sean $X = (0, 1]$ con la distancia usual y $T(x) = \dfrac{x}{2}$. La función $T$ aplica $X$ en sí mismo y es una contracción con $L = \dfrac{1}{2}$, pero la ecuación $x = \dfrac{x}{2}$ tiene la única solución $x = 0$, que no pertenece a $X$. Por tanto, $T$ **no tiene puntos fijos** en $X$. Las iteradas $x_n = \dfrac{x_0}{2^n}$ forman una sucesión de Cauchy cuyo límite $0$ no pertenece a $X$, que en efecto no es completo.
:::

:::esempio{titolo="Constante de Lipschitz igual a 1"}
Sean $X = \mathbb{R}$ y $T(x) = x + 1$. Se tiene $|T(x) - T(y)| = |x - y|$, por lo que la desigualdad de la definición se satisface con $L = 1$ y con ninguna constante menor. La ecuación $x = x + 1$ no tiene soluciones, por lo que $T$ **no tiene puntos fijos**. La función $T(x) = x$ satisface la misma igualdad y todo punto de $\mathbb{R}$ es un punto fijo suyo, por lo que con $L = 1$ ni siquiera la unicidad está garantizada.
:::

:::attenzione
La condición $d(T(x), T(y)) < d(x, y)$ para todo $x \neq y$ es más débil que la definición de contracción y **no garantiza** la existencia del punto fijo. Sean $X = [1, +\infty)$, que es completo porque es cerrado en $\mathbb{R}$, y $T(x) = x + \dfrac{1}{x}$, que aplica $X$ en sí mismo. Para $x \neq y$ en $X$ se tiene $xy > 1$, por lo que
$$
|T(x) - T(y)| = \left| (x - y) - \frac{x - y}{x y} \right| = |x - y| \left( 1 - \frac{1}{x y} \right) < |x - y| ,
$$
pero la ecuación $x = x + \dfrac{1}{x}$ no tiene soluciones. El factor $1 - \dfrac{1}{xy}$ tiende a $1$ cuando $x$ e $y$ tienden a $+\infty$, por lo que ninguna constante $L < 1$ satisface la definición de contracción.

::grafico{f="x+1/x;x" legenda="y = x + \dfrac{1}{x};y = x" xmin=0 xmax=8.5 ymin=0 ymax=8.5 uguale=1 punti="1,2,pieno" titolo="En $[1, +\infty)$ la gráfica de $T$ se acerca a la recta $y = x$ sin cortarla"}
:::

## Criterios basados en la derivada y contracciones de las iteradas

::::teorema{#criterio-della-derivata titolo="Criterio de la derivada"}
Sea $I \subseteq \mathbb{R}$ un intervalo cerrado, acotado o no acotado, y sea $f : I \to \mathbb{R}$ continua en $I$ y derivable en los puntos interiores, tal que
$$
\begin{cases}
f(I) \subseteq I \\[4pt]
|f'(x)| \leq L < 1 \ \text{ para todo } x \text{ del interior de } I
\end{cases}
$$
Entonces $f$ es una contracción de $I$ de constante $L$, y la ecuación $x = f(x)$ tiene una y solo una solución en $I$, límite de las iteradas $x_{n+1} = f(x_n)$ para todo $x_0 \in I$. La constante más pequeña es $L = \sup |f'|$, que se determina estudiando $f'$ en $I$. La primera condición es independiente de la segunda. Por ejemplo, $f(x) = \dfrac{x}{2} + 1$ tiene derivada $\dfrac{1}{2}$, pero aplica $[0, 1]$ en $\left[1, \dfrac{3}{2}\right]$ y no tiene puntos fijos en $[0, 1]$.

:::dimostrazione
Sean $x, y \in I$ con $x < y$. Por el **teorema del valor medio** existe $c \in (x, y)$ tal que $f(y) - f(x) = f'(c)(y - x)$. Puesto que $c$ pertenece al interior de $I$,
$$
|f(x) - f(y)| = |f'(c)| \, |x - y| \leq L \, |x - y| .
$$
Junto con la hipótesis $f(I) \subseteq I$, esto demuestra que $f : I \to I$ es una contracción. El intervalo $I$ es un subconjunto cerrado de $\mathbb{R}$, que es completo, por lo que $I$ es completo. El **teorema del punto fijo de Banach** da la conclusión.
:::
::::

:::richiamo{titolo="Teorema del valor medio de Lagrange"}
Si $f$ es continua en $[a, b]$ y derivable en $(a, b)$, existe $c \in (a, b)$ tal que $f(b) - f(a) = f'(c)(b - a)$.
:::

:::teorema{#criterio-della-jacobiana titolo="Criterio de la jacobiana en ℝⁿ"}
Sea $K \subseteq \mathbb{R}^n$ un conjunto cerrado y convexo y sea $F : K \to K$ la restricción de una función de clase $C^1$ en un conjunto abierto que contiene a $K$, con matriz jacobiana $J_F$. Si existe $L < 1$ tal que
$$
\|J_F(x)\|_\infty = \max_{1 \leq i \leq n} \, \sum_{j=1}^{n} \left| \frac{\partial F_i}{\partial x_j}(x) \right| \leq L \qquad \text{para todo } x \in K ,
$$
entonces $F$ es una contracción de $(K, d_\infty)$ de constante $L$ y tiene un único punto fijo en $K$. La cantidad $\|A\|_\infty$ es el máximo de las sumas de los valores absolutos de los elementos de cada fila de $A$. Con la distancia $d_1$ el criterio es válido con las sumas por columnas. La demostración, que se omite, aplica el teorema del valor medio a cada componente de $F$ a lo largo del segmento que une dos puntos de $K$.
:::

:::esempio{titolo="Una contracción de ℝ²"}
Sea $F(x, y) = \left( \dfrac{1}{3}\cos y, \ \dfrac{1}{2}\sin x + 1 \right)$ en $\mathbb{R}^2$. La matriz jacobiana es
$$
J_F(x, y) =
\begin{pmatrix}
0 & -\dfrac{1}{3}\sin y \\[8pt]
\dfrac{1}{2}\cos x & 0
\end{pmatrix} ,
$$
y las sumas por filas son $\dfrac{1}{3}|\sin y| \leq \dfrac{1}{3}$ y $\dfrac{1}{2}|\cos x| \leq \dfrac{1}{2}$. Por tanto, $F$ es una contracción de $(\mathbb{R}^2, d_\infty)$ con $L = \dfrac{1}{2}$, y el sistema $x = \dfrac{1}{3}\cos y$, $y = \dfrac{1}{2}\sin x + 1$ tiene **una sola solución**.
:::

::::teorema{#contrazione-delle-iterate titolo="Corolario para las iteradas"}
Sean $(X, d)$ un espacio métrico completo y $T : X \to X$ una función tal que, para un entero $m \geq 1$, la iterada $T^m = T \circ \dots \circ T$ ($m$ veces) es una contracción. Entonces $T$ tiene un punto fijo $x^*$, y este es único; además, las iteradas $x_{n+1} = T(x_n)$ convergen a $x^*$ para todo $x_0 \in X$. El corolario se aplica a funciones que no son contracciones y pasan a serlo después de algunas composiciones, como los operadores de las ecuaciones integrales de Volterra.

:::dimostrazione
Por el teorema del punto fijo de Banach, $T^m$ tiene un único punto fijo $x^*$. Puesto que $T^m \circ T = T \circ T^m$,
$$
T^m(T(x^*)) = T(T^m(x^*)) = T(x^*) ,
$$
por lo que $T(x^*)$ es un punto fijo de $T^m$. Por la unicidad, $T(x^*) = x^*$. Si $y^*$ es un punto fijo de $T$, aplicando $T$ $m$ veces se obtiene $T^m(y^*) = y^*$, por lo que $y^*$ es un punto fijo de $T^m$ e $y^* = x^*$. Para la convergencia, sea $r \in \{0, 1, \dots, m - 1\}$. Los términos $x_{km + r}$, con $k = 0, 1, 2, \dots$, son las iteradas de la contracción $T^m$ a partir de $x_r$, por lo que convergen a $x^*$ cuando $k \to +\infty$. La sucesión $(x_n)$ es la unión de estas $m$ subsucesiones, todas convergentes a $x^*$, por lo que $x_n \to x^*$.
:::
::::

:::esempio{titolo="El coseno en ℝ"}
La función $T(x) = \cos x$ en $\mathbb{R}$ no es una contracción. En efecto, $T'\!\left(\dfrac{\pi}{2}\right) = -1$, por lo que el cociente $\dfrac{|T(x) - T(y)|}{|x - y|}$ toma valores arbitrariamente próximos a $1$. La iterada $T^2(x) = \cos(\cos x)$ tiene derivada $\sin(\cos x)\,\sin x$. Puesto que $\cos x \in [-1, 1]$ y el seno es creciente en $[-1, 1]$, se tiene $|\sin(\cos x)| \leq \sin 1$, por lo que $|(T^2)'(x)| \leq \sin 1 \approx 0{,}84$. Por el **criterio de la derivada** $T^2$ es una contracción de $\mathbb{R}$, y por el corolario la ecuación $x = \cos x$ tiene **una sola solución** entre los números reales, $x^* \approx 0{,}7391$.
:::

## Aplicaciones: ecuaciones escalares y sistemas lineales

:::esempio{titolo="Aproximaciones sucesivas para una ecuación algebraica"}
La ecuación $x^3 + 4x - 1 = 0$ se reescribe en la forma $x = f(x)$ con $f(x) = \dfrac{1 - x^3}{4}$. En el intervalo cerrado $I = \left[0, \dfrac{1}{2}\right]$ la función $f$ es decreciente, por lo que $f(I) = \left[\dfrac{7}{32}, \dfrac{1}{4}\right] \subseteq I$. La derivada es $f'(x) = -\dfrac{3x^2}{4}$ y en $I$ se tiene $|f'(x)| \leq \dfrac{3}{16}$. Por el **criterio de la derivada** $f$ es una contracción de $I$ con $L = \dfrac{3}{16}$, por lo que la ecuación tiene una sola solución $x^*$ en $I$. Partiendo de $x_0 = 0$ se obtiene
$$
x_1 = 0{,}25, \qquad x_2 \approx 0{,}24609, \qquad x_3 \approx 0{,}24627 .
$$
La estimación a posteriori da
$$
|x_3 - x^*| \leq \frac{L}{1 - L}\,|x_3 - x_2| \approx \frac{3}{13} \cdot 0{,}00018 \approx 0{,}00004 .
$$
La forma $x = f(x)$ de una ecuación no es única. La misma ecuación, escrita como $x = 1 - x^3 - 3x$, conduce a una función con $|f'(x)| = 3x^2 + 3 \geq 3$, que no es una contracción en ningún intervalo.
:::

::::teorema{#sistemi-lineari titolo="Sistemas lineales en forma de punto fijo"}
Sean $A = (a_{ij})$ una matriz $n \times n$ y $b \in \mathbb{R}^n$. Si
$$
L = \|A\|_\infty = \max_{1 \leq i \leq n} \, \sum_{j=1}^{n} |a_{ij}| < 1 ,
$$
entonces $T(x) = Ax + b$ es una contracción de $(\mathbb{R}^n, d_\infty)$ de constante $L$. En consecuencia, el sistema lineal $x = Ax + b$ tiene una y solo una solución, límite de las iteradas de $T$ a partir de un vector inicial arbitrario. El criterio garantiza la resolubilidad del sistema sin calcular determinantes.

:::dimostrazione
Sean $x, y \in \mathbb{R}^n$. La componente $i$-ésima de $T(x) - T(y) = A(x - y)$ es $\displaystyle\sum_{j=1}^{n} a_{ij}(x_j - y_j)$. Puesto que $|x_j - y_j| \leq d_\infty(x, y)$ para todo $j$,
$$
\left| \sum_{j=1}^{n} a_{ij}(x_j - y_j) \right|
\leq \left( \sum_{j=1}^{n} |a_{ij}| \right) d_\infty(x, y)
\leq L \, d_\infty(x, y) .
$$
Tomando el máximo respecto de $i$ se obtiene $d_\infty(T(x), T(y)) \leq L \, d_\infty(x, y)$. El espacio $(\mathbb{R}^n, d_\infty)$ es completo, por lo que el **teorema del punto fijo de Banach** da la conclusión.
:::
::::

:::esempio{titolo="Un sistema lineal 2 × 2"}
En el sistema
$$
\begin{cases}
x = \dfrac{1}{2}\,y + 1 \\[8pt]
y = \dfrac{1}{4}\,x + 1
\end{cases}
$$
las sumas por filas de los coeficientes son $\dfrac{1}{2}$ y $\dfrac{1}{4}$, por lo que $L = \dfrac{1}{2}$. Partiendo de $P_0 = (0, 0)$ las iteradas son
$$
P_1 = (1, 1), \qquad P_2 = \left( \frac{3}{2}, \frac{5}{4} \right), \qquad P_3 = \left( \frac{13}{8}, \frac{11}{8} \right) .
$$
La solución exacta, calculada por sustitución, es $P^* = \left( \dfrac{12}{7}, \dfrac{10}{7} \right)$. Puesto que $d_\infty(P_1, P_0) = 1$, la estimación a priori da $d_\infty(P_3, P^*) \leq \dfrac{1}{4}$; el error efectivo es $\dfrac{12}{7} - \dfrac{13}{8} = \dfrac{5}{56}$.
:::

## Aplicaciones: ecuaciones integrales

En una ecuación integral la incógnita es una función $y$ que aparece bajo el signo de integral. El espacio en el que se trabaja es $C([a, b])$ con la distancia del supremo, que es completo.

::::teorema{#equazione-di-fredholm titolo="Ecuación integral de Fredholm"}
Sean $g \in C([a, b])$, $K$ una función continua en el cuadrado $[a, b] \times [a, b]$, $M = \max |K|$ y $\lambda \in \mathbb{R}$. Si
$$
|\lambda| \, M \, (b - a) < 1 ,
$$
la **ecuación de Fredholm**
$$
y(x) = g(x) + \lambda \int_a^b K(x, t)\, y(t)\,dt, \qquad x \in [a, b],
$$
tiene una y solo una solución $y \in C([a, b])$. Esta es el límite uniforme de las iteradas $y_{n+1} = T(y_n)$, donde $T(y)$ es el segundo miembro de la ecuación, a partir de una $y_0 \in C([a, b])$ arbitraria.

:::dimostrazione
Para $y \in C([a, b])$ sea $T(y)$ la función definida por el segundo miembro; las soluciones continuas de la ecuación son los puntos fijos de $T$. La función $T(y)$ es continua. En efecto, $K$ es uniformemente continua en el cuadrado por el teorema de Heine-Cantor. Dado $\varepsilon > 0$ existe, por tanto, $\delta > 0$ tal que $|K(x, t) - K(x', t)| < \varepsilon$ para $|x - x'| < \delta$ y para todo $t$, y entonces
$$
\left| \int_a^b \bigl[ K(x, t) - K(x', t) \bigr]\, y(t)\,dt \right| \leq \varepsilon \, (b - a)\, \|y\|_\infty .
$$
Puesto que también $g$ es continua, $T(y)$ es continua y $T$ aplica $C([a, b])$ en sí mismo. Para $y, z \in C([a, b])$ y para todo $x \in [a, b]$,
$$
|T(y)(x) - T(z)(x)|
\leq |\lambda| \int_a^b |K(x, t)|\,|y(t) - z(t)|\,dt
\leq |\lambda| \, M \, (b - a)\, d_\infty(y, z) .
$$
Tomando el máximo respecto de $x$ se obtiene $d_\infty(T(y), T(z)) \leq L\, d_\infty(y, z)$ con $L = |\lambda| \, M \, (b - a) < 1$. Puesto que $(C([a, b]), d_\infty)$ es completo, el **teorema del punto fijo de Banach** da la conclusión, y la convergencia respecto de $d_\infty$ es la convergencia uniforme.
:::
::::

:::esempio{titolo="Una ecuación de Fredholm y sus primeras iteradas"}
En la ecuación
$$
y(x) = x + \frac{1}{2}\int_0^1 x\,t\,y(t)\,dt, \qquad x \in [0, 1] ,
$$
se tiene $K(x, t) = x t$, $M = 1$, $\lambda = \dfrac{1}{2}$ y $b - a = 1$, por lo que $L = \dfrac{1}{2}$ y la solución existe y es única. Partiendo de $y_0 = 0$ se obtiene
$$
y_1(x) = x, \qquad
y_2(x) = x + \frac{x}{2}\int_0^1 t^2\,dt = \frac{7}{6}\,x, \qquad
y_3(x) = \frac{43}{36}\,x .
$$
Para la solución exacta se define $c = \displaystyle\int_0^1 t\,y(t)\,dt$, que es un número. La ecuación se convierte en $y(x) = \left(1 + \dfrac{c}{2}\right) x$, y sustituyendo en la definición de $c$ se obtiene $c = \dfrac{1}{3}\left(1 + \dfrac{c}{2}\right)$, de donde $c = \dfrac{2}{5}$ e $y(x) = \dfrac{6}{5}\,x$. Los coeficientes $1$, $\dfrac{7}{6} \approx 1{,}167$, $\dfrac{43}{36} \approx 1{,}194$ de las iteradas se acercan a $\dfrac{6}{5} = 1{,}2$.
:::

::::teorema{#equazione-di-volterra titolo="Ecuación integral de Volterra"}
Sean $g \in C([a, b])$, $K$ una función continua en el cuadrado $[a, b] \times [a, b]$, $M = \max|K|$ y $\lambda \in \mathbb{R}$. La **ecuación de Volterra**
$$
y(x) = g(x) + \lambda \int_a^x K(x, t)\, y(t)\,dt, \qquad x \in [a, b],
$$
tiene una y solo una solución $y \in C([a, b])$ para *todo* valor de $\lambda$, límite uniforme de las iteradas. Respecto de la ecuación de Fredholm, el extremo superior de integración es la variable $x$, y no se requiere ninguna condición sobre $\lambda$, $M$ y $b - a$.

:::dimostrazione
Sea $T(y)$ la función definida por el segundo miembro. Es continua como en el caso de Fredholm; la diferencia $T(y)(x) - T(y)(x')$ contiene además la integral entre $x'$ y $x$, acotada superiormente por $|\lambda| \, M \, \|y\|_\infty \, |x - x'|$. En general $T$ no es una contracción, y se demuestra que una de sus iteradas lo es. Para $y, z \in C([a, b])$, $x \in [a, b]$ y $m \geq 1$ se tiene
$$
|T^m(y)(x) - T^m(z)(x)| \leq \frac{(|\lambda| M)^m \, (x - a)^m}{m!}\; d_\infty(y, z) .
$$
La desigualdad se demuestra por inducción sobre $m$. Para $m = 1$,
$$
|T(y)(x) - T(z)(x)| \leq |\lambda| \int_a^x M \, |y(t) - z(t)|\,dt \leq |\lambda| M \,(x - a)\, d_\infty(y, z) .
$$
Si la desigualdad es válida para $m$, entonces
$$
\begin{aligned}
|T^{m+1}(y)(x) - T^{m+1}(z)(x)|
&\leq |\lambda| M \int_a^x |T^m(y)(t) - T^m(z)(t)|\,dt \\[4pt]
&\leq |\lambda| M \int_a^x \frac{(|\lambda| M)^m (t - a)^m}{m!}\,dt \; d_\infty(y, z) \\[4pt]
&= \frac{(|\lambda| M)^{m+1} (x - a)^{m+1}}{(m+1)!}\; d_\infty(y, z) .
\end{aligned}
$$
Tomando el máximo respecto de $x \in [a, b]$,
$$
d_\infty(T^m(y), T^m(z)) \leq \frac{\bigl[ |\lambda| M (b - a) \bigr]^m}{m!}\; d_\infty(y, z) .
$$
Puesto que $\dfrac{c^m}{m!} \to 0$ para todo $c \geq 0$, existe $m$ para el cual el coeficiente es menor que $1$, y para ese $m$ la iterada $T^m$ es una contracción. El **corolario para las iteradas** da la conclusión.
:::
::::

:::esempio{titolo="Una ecuación de Volterra y la función exponencial"}
En la ecuación
$$
y(x) = 1 + \int_0^x y(t)\,dt, \qquad x \in [0, b] ,
$$
las iteradas $y_{n+1}(x) = 1 + \displaystyle\int_0^x y_n(t)\,dt$ a partir de $y_0 = 1$ son
$$
y_1(x) = 1 + x, \qquad
y_2(x) = 1 + x + \frac{x^2}{2}, \qquad
y_3(x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} ,
$$
es decir, las sumas parciales de la serie exponencial. Convergen uniformemente en $[0, b]$ a $y(x) = e^x$, que es la solución, puesto que $1 + \displaystyle\int_0^x e^t\,dt = e^x$. Derivando la ecuación se obtiene $y' = y$ y poniendo $x = 0$ se obtiene $y(0) = 1$, por lo que la ecuación integral equivale al problema de Cauchy $y' = y$, $y(0) = 1$.
:::

:::osservazione
El problema de Cauchy $y' = f(x, y)$, $y(x_0) = y_0$ equivale a la ecuación integral $y(x) = y_0 + \displaystyle\int_{x_0}^{x} f(t, y(t))\,dt$, que tiene la estructura de una ecuación de Volterra con una dependencia de $y$ que en general es no lineal. En el capítulo sobre el teorema de existencia y unicidad de Cauchy el teorema del punto fijo de Banach, aplicado al operador definido por el segundo miembro en una bola cerrada de $C([x_0 - \delta, x_0 + \delta])$, da la existencia y la unicidad locales de la solución.
:::
