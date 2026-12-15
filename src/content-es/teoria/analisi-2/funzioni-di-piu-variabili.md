---
titolo: Funciones de varias variables
sommario: El espacio ℝⁿ con su norma, distancia y entornos, los conjuntos del plano, las funciones de dos o más variables con su dominio y sus conjuntos de nivel, los límites en dos variables, la continuidad y el teorema de Weierstrass.
---

## El espacio ℝⁿ

:::definizione{#spazio-rn titolo="El espacio ℝⁿ"}
$\mathbb{R}^n$ es el conjunto de las $n$-tuplas ordenadas de números reales $\mathbf{x} = (x_1, \dots, x_n)$. Para $n = 2$ los puntos se denotan por $(x, y)$ y para $n = 3$ por $(x, y, z)$. La suma y el producto por un escalar se efectúan **componente a componente**
$$
\mathbf{x} + \mathbf{y} = (x_1 + y_1, \dots, x_n + y_n),
\qquad
\lambda \mathbf{x} = (\lambda x_1, \dots, \lambda x_n) .
$$
Las funciones de varias variables están definidas en subconjuntos de $\mathbb{R}^n$. Las definiciones de este capítulo se enuncian para cualquier $n$ y en los ejercicios se utilizan casi siempre con $n = 2$.
:::

:::definizione{#norma-e-distanza titolo="Norma euclídea y distancia"}
La **norma euclídea** de $\mathbf{x} \in \mathbb{R}^n$ es
$$
\lVert \mathbf{x} \rVert = \sqrt{x_1^2 + \dots + x_n^2},
\qquad
\lVert (x, y) \rVert = \sqrt{x^2 + y^2} \ \text{ en } \mathbb{R}^2 .
$$
La **distancia** entre dos puntos $P$ y $Q$ es $d(P, Q) = \lVert P - Q \rVert$. En el plano, para $P = (x_1, y_1)$ y $Q = (x_2, y_2)$, se tiene
$$
d(P, Q) = \sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2} .
$$
Para $n = 1$ la norma coincide con el **valor absoluto**, por lo que extiende a $\mathbb{R}^n$ el instrumento con el que se mide la proximidad en Cálculo I. Así, cada condición del tipo $|x - x_0| < \delta$ se convierte en $\lVert P - P_0 \rVert < \delta$.
:::

:::definizione{#intorno-circolare titolo="Entorno circular"}
Para $P_0 \in \mathbb{R}^n$ y $r > 0$, el **entorno** de $P_0$ de radio $r$ es
$$
B(P_0, r) = \{ P \in \mathbb{R}^n : \lVert P - P_0 \rVert < r \} .
$$
En $\mathbb{R}^2$ es el **disco abierto** de centro $P_0$ y radio $r$, *sin* la circunferencia que lo delimita. En $\mathbb{R}^3$ es la **bola abierta**. El entorno circular sustituye al intervalo $(x_0 - r, x_0 + r)$ de Cálculo I y aparece en todas las definiciones que siguen, las de puntos interiores, conjuntos abiertos, límites y continuidad.

::grafico{f="NaN" curve="1+1.5*cos(t),1+1.5*sin(t),0,6.29" area="1+sqrt(abs(2.25-(x-1)^2));1-sqrt(abs(2.25-(x-1)^2));-0.5;2.5" segmenti="1,1,2.0607,2.0607" punti="1,1,pieno,P₀" etichette="1.3,1.68,r" xmin=-1.5 xmax=3.5 ymin=-1 ymax=3 uguale=1 titolo="El disco abierto $B(P_0, r)$ contiene los puntos cuya distancia es menor que $r$ respecto de $P_0$, sin la circunferencia que lo delimita (línea discontinua)"}

:::

## Puntos y conjuntos del plano

Las definiciones que siguen se enuncian para $A \subseteq \mathbb{R}^2$ y son igualmente válidas en $\mathbb{R}^n$.

:::definizione{#punti-interni-esterni-frontiera titolo="Punto interior, exterior y de frontera"}
Sean $A \subseteq \mathbb{R}^2$ y $P_0 \in \mathbb{R}^2$. El punto $P_0$ es

- **interior** a $A$ si existe un entorno $B(P_0, r)$ contenido en $A$
- **exterior** a $A$ si existe un entorno $B(P_0, r)$ contenido en el complementario de $A$
- **de frontera** de $A$ si *todo* entorno de $P_0$ contiene tanto puntos de $A$ como puntos de su complementario.

Cada punto del plano pertenece *exactamente* a uno de los tres tipos. El conjunto de los puntos interiores se denota por $\mathring{A}$ y el conjunto de los puntos de frontera por $\partial A$. La clasificación de los puntos permite reconocer los conjuntos abiertos y cerrados, que aparecen en las hipótesis de los teoremas de este capítulo.
:::

:::esempio{titolo="Puntos del disco"}
Sea $A = \{ (x, y) : x^2 + y^2 < 1 \}$ el disco abierto unitario. Sea $P_0$ un punto con $x^2 + y^2 < 1$. Su distancia al origen es $\lVert P_0 \rVert < 1$, por lo que su distancia a la circunferencia es $1 - \lVert P_0 \rVert$. El disco de centro $P_0$ y radio $r = 1 - \lVert P_0 \rVert$ está, por tanto, contenido en $A$, y $P_0$ es **interior**. Si, en cambio, $x^2 + y^2 > 1$, la distancia de $P_0$ a la circunferencia es $\lVert P_0 \rVert - 1$ y el disco de centro $P_0$ con este radio no contiene puntos de $A$, por lo que $P_0$ es **exterior**. Un punto de la circunferencia $x^2 + y^2 = 1$ es **de frontera**, puesto que todo entorno suyo contiene puntos dentro y fuera del disco. Por tanto, $\partial A$ es la circunferencia unitaria, que no pertenece a $A$.

::grafico{f="NaN" curve="cos(t),sin(t),0,6.29" area="0.2+sqrt(abs(0.1225-(x+0.3)^2));0.2-sqrt(abs(0.1225-(x+0.3)^2));-0.65;0.05|1+sqrt(abs(0.1225-(x-1.5)^2));1-sqrt(abs(0.1225-(x-1.5)^2));1.15;1.85|-0.643+sqrt(abs(0.1225-(x-0.766)^2));-0.643-sqrt(abs(0.1225-(x-0.766)^2));0.416;1.116" punti="-0.3,0.2,pieno,interior;1.5,1,pieno,exterior;0.766,-0.643,pieno,de frontera" etichette="-0.75,-0.45,A" xmin=-2 xmax=2.6 ymin=-1.5 ymax=1.7 uguale=1 titolo="En el disco abierto $A$, con el borde trazado en línea discontinua, un entorno de un punto interior está contenido en $A$, un entorno de un punto exterior queda fuera de $A$ y todo entorno de un punto de frontera contiene puntos de dentro y de fuera"}

:::

:::definizione{#punto-di-accumulazione titolo="Punto de acumulación"}
$P_0 \in \mathbb{R}^2$ es un punto **de acumulación** de $A$ si *todo* entorno de $P_0$ contiene *al menos un* punto de $A$ distinto de $P_0$. El punto puede pertenecer o no a $A$. Un punto de $A$ que no es de acumulación de $A$ se llama **aislado**. Como en una variable, el límite cuando $(x, y) \to (x_0, y_0)$ solo tiene sentido si $(x_0, y_0)$ es un punto de acumulación del dominio. En los ejercicios el caso típico es el origen, punto de acumulación de $\mathbb{R}^2 \setminus \{(0,0)\}$.
:::

:::definizione{#aperti-e-chiusi titolo="Conjunto abierto y conjunto cerrado"}
$A \subseteq \mathbb{R}^2$ es **abierto** si todos sus puntos son interiores, es decir, si $A = \mathring{A}$. Es **cerrado** si su complementario es abierto, condición equivalente a $\partial A \subseteq A$. El disco $x^2 + y^2 < 1$ es abierto y el disco $x^2 + y^2 \leq 1$ es cerrado. En la práctica, un conjunto definido por desigualdades estrictas entre funciones continuas es abierto, mientras que un conjunto definido por desigualdades no estrictas o por igualdades es cerrado. Este criterio permite clasificar los dominios obtenidos en los ejercicios.
:::

:::attenzione
Un conjunto que no es abierto *no* es necesariamente cerrado. La corona circular $\{ (x, y) : 1 \leq x^2 + y^2 < 4 \}$ contiene la circunferencia interior, cuyos puntos no son interiores, por lo que no es abierta. No contiene la circunferencia exterior, formada por puntos de frontera, por lo que no es cerrada. Los conjuntos $\mathbb{R}^2$ y $\varnothing$, en cambio, son *tanto* abiertos *como* cerrados.

::grafico{curve="cos(t),sin(t),0,6.29;2*cos(t),2*sin(t),0,6.29" area="sqrt(max(0,4-x^2));sqrt(max(0,1-x^2));-2;2|-sqrt(max(0,1-x^2));-sqrt(max(0,4-x^2));-2;2" xmin=-3 xmax=3 ymin=-2.5 ymax=2.5 uguale=1 titolo="En la corona circular $1 \leq x^2 + y^2 < 4$, la circunferencia interior pertenece al conjunto (línea continua) y la exterior no (línea discontinua)"}

:::

:::definizione{#limitati-e-compatti titolo="Conjunto acotado y conjunto compacto"}
$A \subseteq \mathbb{R}^2$ es **acotado** si está contenido en un disco centrado en el origen, es decir, si existe $R > 0$ tal que $\lVert P \rVert \leq R$ para todo $P \in A$. Un conjunto cerrado y acotado se llama **compacto**. El disco cerrado $x^2 + y^2 \leq 4$ es compacto. El semiplano $y \geq 0$ es cerrado pero no acotado, por lo que no es compacto. Los compactos son los conjuntos en los que se aplica el **teorema de Weierstrass** en varias variables y en los que se plantean los problemas de máximos y mínimos absolutos.
:::

:::definizione{#insiemi-connessi titolo="Conjunto conexo"}
$A \subseteq \mathbb{R}^2$ es **conexo por arcos** si cada par de puntos de $A$ se puede unir mediante una curva continua contenida por completo en $A$. Un disco y una corona circular son conexos. La unión de dos discos disjuntos no lo es. En un conjunto abierto y conexo, una función continua que no se anula en ningún punto tiene **signo constante**, por lo que la conexión interviene en el estudio del signo, que se determina en un punto de cada componente conexa.
:::

## Funciones de dos o más variables

:::definizione{#funzione-due-variabili titolo="Función de dos o más variables"}
Una **función de dos variables** es una aplicación $f : A \subseteq \mathbb{R}^2 \to \mathbb{R}$ que a cada punto $(x, y) \in A$ le asigna un número real $z = f(x, y)$. La **gráfica**
$$
G_f = \{ (x, y, f(x, y)) : (x, y) \in A \} \subset \mathbb{R}^3
$$
es, en general, una **superficie** del espacio. Para $f(x, y) = x^2 + y^2$ la gráfica es un paraboloide y para $f(x, y) = 2 - x + y$ es un plano. Con $n \geq 3$ variables la definición es idéntica, pero la gráfica se sitúa en $\mathbb{R}^{n+1}$ y no se dibuja. Para visualizar la función se utilizan los conjuntos de nivel, definidos en el apartado sobre curvas y superficies de nivel.
:::

:::definizione{#dominio-naturale titolo="Dominio natural"}
El **dominio natural** de $f(x, y)$ es el conjunto de puntos del plano en los que tiene sentido la expresión que define $f$. Se imponen las mismas condiciones que en Cálculo I

- denominadores distintos de cero
- radicandos de las raíces de índice par mayores o iguales que cero
- argumentos de los logaritmos mayores que cero
- argumentos de $\arcsin$ y $\arccos$ comprendidos entre $-1$ y $1$.

Las condiciones que deben cumplirse *simultáneamente* se reúnen en un **sistema**. El resultado es una región del plano que se describe mediante las desigualdades y se identifica geométricamente como un semiplano, un disco, una corona circular o una región delimitada por parábolas o hipérbolas. Después se precisa si el dominio es abierto o cerrado, acotado y conexo, porque estas propiedades determinan qué teoremas se pueden aplicar.
:::

:::esempio{titolo="Dominio con un logaritmo"}
$f(x, y) = \ln(xy)$ exige que $xy > 0$, por lo que el dominio es
$$
D = \{ (x, y) : xy > 0 \} ,
$$
la unión del primer y el tercer cuadrante abiertos, sin los ejes. La desigualdad es estricta y las funciones son continuas, por lo que $D$ es **abierto**. **No es acotado** y **no es conexo**, puesto que no se pueden unir los dos cuadrantes mediante una curva que evite los ejes.

::grafico{area="3;0;0;3.5|0;-3;-3.5;0" etichette="1.3,1.5,xy > 0;-2.2,-1.6,xy > 0" xmin=-3.5 xmax=3.5 ymin=-3 ymax=3 titolo="El dominio de $\ln(xy)$ comprende el primer y el tercer cuadrante, sin los ejes"}

:::

## Curvas y superficies de nivel

:::definizione{#curve-di-livello titolo="Curva de nivel"}
Para $f : A \subseteq \mathbb{R}^2 \to \mathbb{R}$ y $k \in \mathbb{R}$, la **curva de nivel** $k$ es el conjunto
$$
E_k = \{ (x, y) \in A : f(x, y) = k \} .
$$
Es la proyección sobre el plano $xy$ de los puntos de la gráfica de altura $z = k$, como las curvas de nivel de un mapa topográfico. Al variar $k$, las curvas de nivel describen la función sin necesidad de una representación tridimensional. Donde las curvas están más juntas, la función **varía rápidamente**. Para algunos valores de $k$, el conjunto $E_k$ puede reducirse a un punto o ser vacío, y el estudio de estos casos forma parte del ejercicio.
:::

:::esempio{titolo="Curvas de nivel del paraboloide"}
Para $f(x, y) = x^2 + y^2$ la curva de nivel $k$ es el conjunto de soluciones de $x^2 + y^2 = k$. Si $k > 0$, es la **circunferencia** de centro en el origen y radio $\sqrt{k}$. Si $k = 0$, se reduce al punto $(0, 0)$. Si $k < 0$, es **vacía**, puesto que una suma de cuadrados *no* es nunca negativa. Las circunferencias están cada vez más juntas a medida que se alejan del origen, lo que refleja el crecimiento cada vez más rápido del paraboloide.

::grafico{curve="cos(t),sin(t),0,6.29;sqrt(2)*cos(t),sqrt(2)*sin(t),0,6.29;sqrt(3)*cos(t),sqrt(3)*sin(t),0,6.29;2*cos(t),2*sin(t),0,6.29" punti="0,0,pieno,k = 0" etichette="0.1,1.04,k = 1;0.1,1.45,k = 2;0.1,1.77,k = 3;0.1,2.04,k = 4" xmin=-3 xmax=3 ymin=-2.5 ymax=2.5 uguale=1 titolo="Curvas de nivel de $f(x, y) = x^2 + y^2$ para $k = 0, 1, 2, 3, 4$. Las circunferencias están cada vez más juntas a medida que se alejan del origen"}

:::

:::definizione{#superfici-di-livello titolo="Superficie de nivel"}
Para una función de tres variables $f : A \subseteq \mathbb{R}^3 \to \mathbb{R}$, el conjunto de nivel $\{ (x, y, z) \in A : f(x, y, z) = k \}$ es en general una superficie del espacio y se llama **superficie de nivel**. Para $f(x, y, z) = x^2 + y^2 + z^2$ las superficies de nivel $k > 0$ son las **esferas** de centro en el origen y radio $\sqrt{k}$. Puesto que la gráfica de una función de tres variables no se dibuja, las superficies de nivel son el principal instrumento para visualizarla.
:::

## Límites en dos variables

:::definizione{#limite-due-variabili titolo="Límite en dos variables"}
Sea $f : A \subseteq \mathbb{R}^2 \to \mathbb{R}$ y sea $P_0 = (x_0, y_0)$ un punto de acumulación de $A$. Se escribe
$$
\lim_{(x, y) \to (x_0, y_0)} f(x, y) = L \in \mathbb{R}
$$
si para todo $\varepsilon > 0$ existe $\delta > 0$ tal que, para todo $(x, y) \in A$,
$$
0 < \lVert (x, y) - (x_0, y_0) \rVert < \delta \implies |f(x, y) - L| < \varepsilon .
$$
El límite es $+\infty$ si para todo $M > 0$ existe $\delta > 0$ tal que $f(x, y) > M$ en los mismos puntos. La estructura es la de Cálculo I con la **norma** en lugar del valor absoluto. Por ello, la unicidad del límite, los límites de la suma, el producto y el cociente y el teorema de comparación siguen siendo válidos con los mismos enunciados y las mismas demostraciones, para los que se remite al capítulo sobre límites de Cálculo I.
:::

:::osservazione
En una variable solo es posible acercarse a $x_0$ por dos lados, y el límite existe cuando los dos límites laterales coinciden. En el plano es posible acercarse a $P_0$ a lo largo de *infinitas* rectas e infinitas curvas. La definición exige que $f(x, y)$ esté cerca de $L$ en *todos* los puntos de un disco perforado alrededor de $P_0$, sea cual sea el camino por el que se llegue a ellos. Por tanto, la existencia del límite es una **condición más restrictiva** y su comprobación requiere dos herramientas distintas, el teorema de las restricciones para demostrar que un límite no existe y la comparación y las coordenadas polares para demostrar que existe.
:::

::::teorema{#teorema-delle-restrizioni titolo="Teorema de las restricciones"}
Supóngase que $\displaystyle\lim_{(x, y) \to P_0} f(x, y) = L$ y sea $\gamma(t)$ una curva con valores en el dominio de $f$ tal que $\gamma(t) \to P_0$ y $\gamma(t) \neq P_0$ cuando $t \to t_0$. Entonces
$$
\lim_{t \to t_0} f(\gamma(t)) = L .
$$
El límite a lo largo de *cada* restricción coincide con el límite de la función. El teorema se aplica **por contraposición**. Si dos restricciones dan límites distintos o si el límite de una restricción no existe, entonces el límite de $f$ **no existe**. Es la herramienta habitual para demostrar que un límite en dos variables no existe.

:::dimostrazione
Fijado $\varepsilon > 0$, por la definición de límite existe $\delta > 0$ tal que $|f(P) - L| < \varepsilon$ para todo $P$ del dominio con $0 < \lVert P - P_0 \rVert < \delta$. Puesto que $\gamma(t) \to P_0$ cuando $t \to t_0$ y $\gamma(t) \neq P_0$, para $t$ *suficientemente próximo* a $t_0$ se cumple $0 < \lVert \gamma(t) - P_0 \rVert < \delta$, por lo que $|f(\gamma(t)) - L| < \varepsilon$. Por tanto, $f(\gamma(t)) \to L$.
:::
::::

:::esempio{titolo="Inexistencia del límite comprobada a lo largo de los ejes"}
Para $f(x, y) = \dfrac{2x^2}{x^2 + y^2}$ en el origen, a lo largo del eje $x$, es decir, en la restricción $y = 0$, se tiene $f(x, 0) = \dfrac{2x^2}{x^2} = 2 \to 2$, y a lo largo del eje $y$ se tiene $f(0, y) = 0 \to 0$. Puesto que dos restricciones dan **límites distintos**, el límite cuando $(x, y) \to (0, 0)$ **no existe**.
:::

:::attenzione
Las restricciones demuestran la *inexistencia* de un límite, *no* su existencia. Para $f(x, y) = \dfrac{x^2 y}{x^4 + y^2}$ toda recta $y = mx$ da
$$
f(x, mx) = \frac{m x^3}{x^4 + m^2 x^2} = \frac{m x}{x^2 + m^2} \to 0 ,
$$
y el eje $y$ también da $0$. Sin embargo, a lo largo de la parábola $y = x^2$ se tiene $f(x, x^2) = \dfrac{x^4}{2x^4} = \dfrac{1}{2}$. El límite **no existe**, aunque todas las rectas den el mismo valor. Para demostrar que un límite existe hace falta una **cota superior**, ya sea mediante el teorema de comparación o mediante coordenadas polares.

::grafico{f="x^2" segmenti="-1.5,-1.5,2,2;-2,2,1.5,-1.5;-0.75,-1.5,1.25,2.5;-1.25,2.5,0.75,-1.5" punti="0,0,vuoto" xmin=-2.2 xmax=2.2 ymin=-1.5 ymax=2.5 uguale=1 titolo="Al acercarse al origen por las rectas $y = mx$ (líneas discontinuas) y la parábola $y = x^2$, a lo largo de las rectas $f$ tiende a $0$ y a lo largo de la parábola vale constantemente $\dfrac{1}{2}$"}

:::

## Cálculo de límites mediante comparación y coordenadas polares

:::teorema{#confronto-due-variabili titolo="Teorema de comparación en dos variables"}
Si en un entorno de $P_0$ (excluido a lo sumo $P_0$) se cumple
$$
|f(x, y) - L| \leq g(x, y)
\qquad \text{con} \qquad
\lim_{(x, y) \to P_0} g(x, y) = 0 ,
$$
entonces $f(x, y) \to L$ cuando $(x, y) \to P_0$. La demostración es idéntica a la de una variable y se remite al capítulo sobre límites de Cálculo I. Esta herramienta permite demostrar que un límite *existe* al acotar superiormente $|f - L|$ mediante una función más sencilla que tiende a $0$.
:::

:::proposizione{#maggiorazioni-utili titolo="Cotas superiores útiles"}
Para todo $(x, y) \in \mathbb{R}^2$ se cumplen las desigualdades
$$
|x| \leq \sqrt{x^2 + y^2},
\qquad
x^2 \leq x^2 + y^2,
\qquad
|xy| \leq \frac{x^2 + y^2}{2} ,
$$
y las análogas con $y$ en lugar de $x$. La tercera se deduce de $(|x| - |y|)^2 \geq 0$ al desarrollar el cuadrado. En los límites con denominador $x^2 + y^2$, estas desigualdades **eliminan el denominador**. Puesto que $x^2 \leq x^2 + y^2$, el cociente $\dfrac{x^2}{x^2 + y^2}$ está comprendido entre $0$ y $1$, por lo que todo factor de este tipo se acota superiormente por $1$.
:::

:::teorema{#limitata-per-infinitesima titolo="Producto de una función acotada y un infinitésimo"}
Si $|f(x, y)| \leq C$ en un entorno de $P_0$ y $g(x, y) \to 0$ cuando $(x, y) \to P_0$, entonces $f(x, y)\, g(x, y) \to 0$. Se deduce por **comparación**, puesto que $|f g| \leq C |g| \to 0$. Se utiliza con los **factores acotados** habituales, $\sin$ y $\cos$ de cualquier argumento y los cocientes del tipo $\dfrac{x^2}{x^2 + y^2}$ acotados superiormente por $1$.
:::

:::esempio{titolo="Límite mediante una cota superior"}
$$
\lim_{(x, y) \to (0, 0)} \frac{x y^3}{x^2 + y^2} = 0 .
$$
Puesto que $|xy| \leq \dfrac{x^2 + y^2}{2}$, se tiene
$$
\left| \frac{x y^3}{x^2 + y^2} \right|
= \frac{|xy|\, y^2}{x^2 + y^2}
\leq \frac{x^2 + y^2}{2} \cdot \frac{y^2}{x^2 + y^2}
= \frac{y^2}{2} ,
$$
y $\dfrac{y^2}{2} \to 0$, por lo que, mediante **comparación**, el límite es $0$.
:::

:::proposizione{#coordinate-polari titolo="Cálculo mediante coordenadas polares"}
El cambio de coordenadas centrado en $P_0 = (x_0, y_0)$ es
$$
x = x_0 + \rho \cos\theta,
\qquad
y = y_0 + \rho \sin\theta,
\qquad \rho > 0, \ \theta \in [0, 2\pi) ,
$$
donde $\rho = \lVert (x, y) - P_0 \rVert$ es la distancia al punto. Si existe una función $g(\rho)$, independiente de $\theta$, tal que
$$
\begin{cases}
|f(x_0 + \rho \cos\theta,\; y_0 + \rho \sin\theta) - L| \leq g(\rho) \ \text{ para todo } \theta \\[4pt]
g(\rho) \to 0 \ \text{ para } \rho \to 0^+
\end{cases}
$$
entonces $\displaystyle\lim_{(x, y) \to P_0} f(x, y) = L$. El método resulta conveniente cuando el **denominador** es $x^2 + y^2$. Con $P_0$ en el origen se convierte en $\rho^2$ y se simplifica, puesto que $\cos^2\theta + \sin^2\theta = 1$. La cota superior *independiente* de $\theta$ garantiza que la aproximación a $L$ es **uniforme** en todas las direcciones, como exige la definición de límite.

::grafico{curve="1+0.6*cos(t),1+0.6*sin(t),0,0.7" vettori="1,1,2.53,2.288" segmenti="1,1,3.3,1;2.53,1,2.53,2.288" punti="1,1,pieno,P₀;2.53,2.288,pieno,P" etichette="1.5,1.8,ρ;1.7,1.1,θ;1.45,0.78,ρ cos θ;2.62,1.55,ρ sin θ" xmin=-0.5 xmax=4 ymin=-0.5 ymax=3 uguale=1 titolo="Coordenadas polares centradas en $P_0$. $\rho$ es la distancia de $P$ a $P_0$, y $\theta$ es el ángulo con la dirección positiva del eje $x$"}

:::

:::esempio{titolo="Límite en coordenadas polares"}
$$
\lim_{(x, y) \to (0, 0)} \frac{x^3 + 2y^3}{x^2 + y^2} = 0 .
$$
En coordenadas polares el numerador es $\rho^3(\cos^3\theta + 2\sin^3\theta)$ y el denominador es $\rho^2$, por lo que
$$
\left| \frac{x^3 + 2y^3}{x^2 + y^2} \right|
= \rho\, |\cos^3\theta + 2 \sin^3\theta|
\leq 3\rho = g(\rho) ,
$$
puesto que $|\cos\theta| \leq 1$ y $|\sin\theta| \leq 1$. Dado que $g(\rho) = 3\rho \to 0$ cuando $\rho \to 0^+$ y $g$ *no* depende de $\theta$, el límite es $0$.
:::

:::attenzione
Calcular el límite cuando $\rho \to 0^+$ manteniendo fijo $\theta$ equivale a una **restricción** a lo largo de una semirrecta, por lo que *no* demuestra la existencia del límite. Para $f(x, y) = \dfrac{x^2 y}{x^4 + y^2}$, con cada $\theta$ fijo, el límite cuando $\rho \to 0^+$ vale $0$, pero el límite en dos variables no existe, como se ha mostrado con la parábola $y = x^2$. La conclusión solo es válida con una cota superior $g(\rho)$ que se cumpla para todos los valores de $\theta$ *simultáneamente*.
:::

## Continuidad

:::definizione{#continuita-due-variabili titolo="Función continua"}
Sea $f : A \subseteq \mathbb{R}^2 \to \mathbb{R}$ y sea $P_0 \in A$ un punto de acumulación de $A$. La función $f$ es **continua** en $P_0$ si
$$
\lim_{(x, y) \to P_0} f(x, y) = f(P_0) ,
$$
es decir, si el límite existe, es finito y coincide con el valor de la función. En los puntos aislados de $A$ la función se considera continua. La función $f$ es continua en $A$ si lo es en cada punto. Para una función continua, el límite se calcula **por sustitución**, por lo que en los ejercicios el trabajo se centra en los puntos en los que la forma de la expresión no garantiza la continuidad.
:::

:::teorema{#continuita-elementari-due-variabili titolo="Continuidad de las funciones elementales"}
Los polinomios en $x$ y $y$ son **continuos** en $\mathbb{R}^2$. La suma, el producto, el cociente con denominador no nulo y la composición de funciones continuas son continuos. En particular, al componer una función continua de una variable con una función continua de dos variables se obtiene una función continua. Así, $e^{x^2 + y^2}$, $\sin(xy)$ y $\ln(1 + x^2 + y^2)$ son continuas en $\mathbb{R}^2$. En consecuencia, la continuidad debe comprobarse mediante la definición *solo* en los **puntos de unión** de las funciones definidas a trozos, que es el caso típico de los ejercicios de examen.
:::

:::esempio{titolo="Continuidad que debe comprobarse en un solo punto"}
$$
f(x, y) =
\begin{cases}
\dfrac{x^3}{x^2 + y^2} & (x, y) \neq (0, 0) \\[8pt]
0 & (x, y) = (0, 0)
\end{cases}
$$
Fuera del origen, $f$ es un cociente de polinomios con denominador no nulo, por lo que es **continua**. En el origen la continuidad equivale a la condición $\displaystyle\lim_{(x,y) \to (0,0)} f(x, y) = f(0, 0) = 0$. Puesto que $\dfrac{x^2}{x^2 + y^2} \leq 1$, se tiene $|f(x, y)| = \dfrac{x^2}{x^2 + y^2}\, |x| \leq |x|$, y $|x| \to 0$. Por **comparación**, el límite vale $0$, por lo que $f$ también es continua en el origen.
:::

:::definizione{#prolungamento-continuita titolo="Prolongación por continuidad"}
Sea $f : A \to \mathbb{R}$ y sea $P_0 \notin A$ un punto de acumulación de $A$. Si existe y es finito el límite
$$
\lim_{(x, y) \to P_0} f(x, y) = L ,
$$
la función $\tilde{f}$ que coincide con $f$ en $A$ y vale $L$ en $P_0$ es continua en $P_0$ y se llama **prolongación por continuidad** de $f$. Si el límite no existe o es infinito, la prolongación continua **no es posible**. En el ejercicio típico se da una función definida en $\mathbb{R}^2 \setminus \{(0,0)\}$ y se pregunta si se puede prolongar en el origen. La respuesta se obtiene calculando el límite.
:::

:::esempio{titolo="Prolongación en el origen"}
$f(x, y) = \dfrac{\ln(1 + x^2 + y^2)}{x^2 + y^2}$ está definida en $\mathbb{R}^2 \setminus \{(0,0)\}$. En coordenadas polares la cantidad $x^2 + y^2$ se convierte en $\rho^2$, por lo que
$$
f = \frac{\ln(1 + \rho^2)}{\rho^2} \to 1 \qquad \text{para } \rho \to 0^+ ,
$$
por el **límite notable del logaritmo** con argumento $\rho^2 \to 0$. La expresión depende solo de $\rho$, por lo que la convergencia es uniforme en $\theta$. Por tanto, $f$ **se prolonga por continuidad** tomando $\tilde{f}(0, 0) = 1$.
:::

## El teorema de Weierstrass

:::teorema{#weierstrass-piu-variabili titolo="Teorema de Weierstrass en varias variables"}
Si $K \subset \mathbb{R}^n$ es compacto, es decir, cerrado y acotado, y $f : K \to \mathbb{R}$ es continua, entonces $f$ alcanza un **máximo y un mínimo absolutos** en $K$. Existen $P_m, P_M \in K$ tales que
$$
f(P_m) \leq f(P) \leq f(P_M) \qquad \text{para todo } P \in K .
$$
El enunciado generaliza el teorema de Weierstrass de Cálculo I, con el **compacto** $K$ en lugar del intervalo $[a, b]$. Garantiza que los problemas de máximos y mínimos absolutos en un compacto tienen solución. Los puntos en los que se debe buscar se determinan mediante las derivadas parciales y los multiplicadores de Lagrange, para lo que se remite al capítulo sobre máximos y mínimos. La demostración utiliza sucesiones en $\mathbb{R}^n$ y se omite.
:::

:::esempio{titolo="Comprobación de las hipótesis"}
Sea $f(x, y) = \dfrac{x + y}{1 + x^2 + y^2}$ en $K = \{ (x, y) : x^2 + y^2 \leq 4 \}$. La función es continua en $\mathbb{R}^2$, puesto que es un cociente de polinomios cuyo denominador nunca se anula. El conjunto $K$ es cerrado porque está definido por una desigualdad no estricta y es acotado porque está contenido en el disco de radio $2$. Se cumplen ambas hipótesis, por lo que se aplica el **teorema de Weierstrass** y $f$ alcanza un **máximo y un mínimo absolutos** en $K$.
:::

:::attenzione
Sin la **compacidad**, la conclusión *no* está garantizada. En el disco abierto $A = \{ x^2 + y^2 < 1 \}$, la función $f(x, y) = x$ es continua y acotada, pero **no alcanza un máximo**. El supremo es $1$ y solo se alcanzaría en el punto $(1, 0)$, que no pertenece a $A$. En $\mathbb{R}^2$, cerrado pero no acotado, la misma función ni siquiera está acotada.

::grafico{f="NaN" curve="cos(t),sin(t),0,6.29" area="sqrt(abs(1-x^2));-sqrt(abs(1-x^2));-1;1" punti="1,0,vuoto" etichette="1.1,0.15,(1, 0)" xmin=-1.6 xmax=1.8 ymin=-1.4 ymax=1.4 uguale=1 titolo="En el disco abierto $x^2 + y^2 < 1$ la función $f(x, y) = x$ se aproxima a $1$ al acercarse al punto $(1, 0)$, que no pertenece al disco, por lo que el máximo no existe"}

:::
