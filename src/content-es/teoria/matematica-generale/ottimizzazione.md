---
titolo: "Máximos y mínimos libres y condicionados"
sommario: "Cómo localizar y clasificar los máximos y mínimos de una función de dos variables mediante los puntos estacionarios y la matriz hessiana, cómo hallar los extremos absolutos en un conjunto cerrado y acotado y los extremos sujetos a una restricción mediante la sustitución y los multiplicadores de Lagrange, y cómo aplicar estos métodos a los problemas de maximización del beneficio, elección del consumidor y minimización del coste."
---

## Máximos y mínimos relativos y absolutos

:::definizione{#estremi-relativi titolo="Máximos y mínimos relativos y absolutos"}
Sea $f$ una función de dos variables definida en un conjunto $D \subseteq \mathbb{R}^2$ y sea $P_0 = (x_0, y_0) \in D$. El punto $P_0$ es un **punto de máximo relativo** (o local) de $f$ si existe un disco $B$ de centro $P_0$ tal que
$$
f(x, y) \leq f(x_0, y_0) \qquad \text{para todo } (x, y) \in B \cap D ,
$$
y es un **punto de mínimo relativo** si se cumple la desigualdad contraria, $f(x, y) \geq f(x_0, y_0)$. Si la desigualdad se cumple para *todo* $(x, y) \in D$, el máximo o el mínimo se llama **absoluto**. Si la desigualdad es estricta para $(x, y) \neq (x_0, y_0)$, se habla de máximo o mínimo *estricto*. Los máximos y los mínimos reciben el nombre común de **extremos**.

En otras palabras, $P_0$ es un punto de mínimo relativo si en ningún punto cercano toma $f$ un valor menor, y de mínimo absoluto si esto se cumple en todo el dominio. Por ejemplo, $f(x, y) = x^2 + y^2$ tiene en $(0, 0)$ un mínimo absoluto estricto porque $f(0, 0) = 0$ y $x^2 + y^2 > 0$ para todo $(x, y) \neq (0, 0)$. Las nociones de disco, punto interior y conjunto cerrado y acotado son las del tema sobre funciones de dos variables.
:::

## Puntos estacionarios y condición de primer orden

:::richiamo{titolo="Teorema de Fermat"}
Sea $g$ una función definida en un intervalo $I$ y sea $t_0$ un punto interior de $I$ en el que $g$ tiene un máximo o un mínimo relativo. Si $g$ es derivable en $t_0$, entonces $g'(t_0) = 0$.
:::

::::teorema{#condizione-primo-ordine titolo="Teorema de Fermat en dos variables"}
Sea $P_0 = (x_0, y_0)$ un punto interior del dominio de $f$ en el que la función tiene un máximo o un mínimo relativo. Si en $P_0$ existen las derivadas parciales, entonces
$$
\begin{cases}
f_x(x_0, y_0) = 0 \\[4pt]
f_y(x_0, y_0) = 0
\end{cases}
\qquad \text{es decir} \qquad
\nabla f(x_0, y_0) = (0, 0) .
$$
El teorema reduce la búsqueda de extremos interiores a la resolución de un sistema de dos ecuaciones con dos incógnitas. Como en el caso de una variable, la condición es *necesaria* pero *no suficiente* y después hay que clasificar los puntos obtenidos.

:::dimostrazione
La idea es estudiar $f$ solo a lo largo de la recta horizontal que pasa por $P_0$, donde se convierte en una función de una variable. Se define $g(t) = f(x_0 + t, y_0)$. Como $P_0$ es un punto interior, $g$ está definida en un intervalo que contiene a $t = 0$ en su interior. Si $P_0$ es un punto de máximo relativo de $f$, entonces $g(t) \leq g(0)$ para $t$ próximo a $0$, de modo que $t = 0$ es un punto de máximo relativo de $g$. La derivada $g'(0)$ es el límite del cociente incremental $\dfrac{f(x_0 + t, y_0) - f(x_0, y_0)}{t}$, es decir, por definición, $f_x(x_0, y_0)$. El **teorema de Fermat** aplicado a $g$ da, por tanto, $f_x(x_0, y_0) = 0$. Al considerar la recta vertical y tomar $h(t) = f(x_0, y_0 + t)$, se obtiene del mismo modo $f_y(x_0, y_0) = 0$. El caso del mínimo es análogo.
:::
::::

:::definizione{#punto-stazionario titolo="Punto estacionario"}
Un punto interior $P_0$ en el que $\nabla f(P_0) = (0, 0)$ se llama **punto estacionario** (o crítico) de $f$. Si una función tiene derivadas parciales en todos los puntos de un dominio abierto, sus máximos y mínimos relativos deben buscarse *solo* entre los puntos estacionarios. Por ejemplo, para $f(x, y) = x^2 + y^2 - 2x + 4y$ se tiene
$$
\begin{cases}
f_x = 2x - 2 = 0 \\[4pt]
f_y = 2y + 4 = 0
\end{cases}
\iff
\begin{cases}
x = 1 \\[4pt]
y = -2
\end{cases}
$$
por lo que el único punto estacionario es $(1, -2)$. Al completar los cuadrados se obtiene $f(x, y) = (x - 1)^2 + (y + 2)^2 - 5$. La suma de los dos cuadrados es positiva en todo punto distinto de $(1, -2)$, por lo que $(1, -2)$ es un punto de mínimo absoluto y el valor mínimo es $-5$.
:::

:::definizione{#punto-di-sella titolo="Punto de silla"}
Un punto estacionario $P_0$ es un **punto de silla** si en todo disco de centro $P_0$ hay puntos en los que $f > f(P_0)$ y puntos en los que $f < f(P_0)$. Por tanto, un punto de silla no es un punto de máximo ni de mínimo relativo. El ejemplo típico es $f(x, y) = x^2 - y^2$ en el origen. El gradiente $(2x, -2y)$ se anula en $(0, 0)$, pero a lo largo del eje $x$ la función vale $x^2$, que es positiva para $x \neq 0$, y a lo largo del eje $y$ vale $-y^2$, que es negativa para $y \neq 0$. El nombre se debe a la forma de la gráfica cerca del origen, semejante a una silla de montar. La altura aumenta al alejarse del origen a lo largo del eje $x$ y disminuye al hacerlo a lo largo del eje $y$.

::grafico{f="x^2;-x^2" punti="0,0,pieno" xmin=-3 xmax=3 ymin=-5 ymax=5 nomi="t,z" legenda="z = f(t, 0) = t^2;z = f(0, t) = -t^2" titolo="Restricciones de $f(x, y) = x^2 - y^2$ a los dos ejes. En $t = 0$, la primera tiene un mínimo y la segunda un máximo, por lo que $(0, 0)$ es un punto de silla"}

:::

## Matriz hessiana y criterio de la hessiana

::::teorema{#test-hessiana titolo="Criterio de la hessiana"}
Sea $f$ una función con derivadas parciales de segundo orden continuas en un disco de centro $P_0$ y sea $P_0$ un punto estacionario de $f$. Se denota por $H(P_0)$ la matriz hessiana de $f$ en $P_0$, que es simétrica por el teorema de Schwarz, y por
$$
\det H(P_0) = f_{xx}(P_0)\,f_{yy}(P_0) - f_{xy}(P_0)^2
$$
su determinante, calculado mediante la regla para matrices $2 \times 2$.

- Si $\det H(P_0) > 0$ y $f_{xx}(P_0) > 0$, entonces $P_0$ es un punto de **mínimo relativo**.
- Si $\det H(P_0) > 0$ y $f_{xx}(P_0) < 0$, entonces $P_0$ es un punto de **máximo relativo**.
- Si $\det H(P_0) < 0$, entonces $P_0$ es un **punto de silla**.
- Si $\det H(P_0) = 0$, el criterio no permite llegar a una conclusión.

La matriz hessiana y el teorema de Schwarz son los del tema sobre funciones de dos variables. El criterio permite clasificar un punto estacionario calculando tres números, $f_{xx}$, $f_{xy}$ y $f_{yy}$ en $P_0$, y desempeña en dos variables el mismo papel que el criterio de la segunda derivada en una variable. Cuando $\det H(P_0) > 0$, el producto $f_{xx} f_{yy}$ es mayor que $f_{xy}^2 \geq 0$, por lo que $f_{xx}$ y $f_{yy}$ tienen el mismo signo y se puede utilizar cualquiera de las dos derivadas. Para $f(x, y) = x^2 - y^2$ en $(0, 0)$ se tiene $\det H = 2 \cdot (-2) - 0 = -4 < 0$, en consonancia con el punto de silla que vimos antes.

:::dimostrazione
La idea es que, cerca de un punto estacionario, el signo de $f(x_0 + h, y_0 + k) - f(x_0, y_0)$ es el de la forma cuadrática
$$
Q(h, k) = a h^2 + 2 b h k + c k^2,
\qquad
a = f_{xx}(P_0),\ \ b = f_{xy}(P_0),\ \ c = f_{yy}(P_0) .
$$
Este resultado se deduce de la fórmula de Taylor de segundo orden, que se estudia en el tema de cálculo diferencial de Cálculo II. Al aplicarla se obtiene
$$
f(x_0 + h, y_0 + k) = f(x_0, y_0) + f_x(P_0)\,h + f_y(P_0)\,k + \frac{1}{2}\,Q(h, k) + R(h, k),
$$
donde el resto $R$, dividido por $h^2 + k^2$, tiende a $0$. En un punto estacionario, los términos de primer orden son nulos, por lo que la diferencia vale $\dfrac{1}{2}\,Q(h, k) + R(h, k)$. Para $(h, k)$ suficientemente pequeño, su signo es el de $Q$ siempre que $Q$ sea positiva para todos los $(h, k) \neq (0, 0)$ o negativa para todos ellos.

Estudiemos entonces el signo de $Q$. Si $a \neq 0$, al extraer el factor común $a$ y completar el cuadrado se obtiene
$$
Q(h, k) = a \left[ \left( h + \frac{b}{a}\,k \right)^2 + \frac{ac - b^2}{a^2}\,k^2 \right] .
$$

- Si $ac - b^2 > 0$, entonces $a \neq 0$ y la expresión entre corchetes es la suma de dos términos no negativos que se anulan simultáneamente *solo* para $h = k = 0$. Por tanto, $Q$ tiene el signo de $a$ y $P_0$ es un punto de mínimo si $a > 0$ y de máximo si $a < 0$.
- Si $ac - b^2 < 0$ y $a \neq 0$, para $k = 0$ se tiene $Q = a h^2$, que tiene el signo de $a$. Para $h = -\dfrac{b}{a}\,k$ con $k \neq 0$ se tiene $Q = \dfrac{ac - b^2}{a}\,k^2$, que tiene el signo contrario. Si, en cambio, $a = 0$, entonces $b \neq 0$ y $Q(h, 1) = 2bh + c$ toma valores positivos y negativos al variar $h$. A lo largo de la recta que pasa por $P_0$ y tiene dirección $(h, k)$, con $Q(h, k) \neq 0$, la diferencia $f - f(P_0)$ tiene el signo de $Q(h, k)$ en los puntos suficientemente próximos a $P_0$ porque el resto es despreciable frente al término de segundo orden. En ambos casos, la función toma valores mayores que $f(P_0)$ en unas direcciones y menores en otras, de modo que $P_0$ es un punto de silla.
:::
::::

:::esempio{titolo="Una función con un mínimo y un punto de silla"}
Buscamos y clasificamos los puntos estacionarios de $f(x, y) = x^3 + y^3 - 3xy$. El sistema de primer orden es
$$
\begin{cases}
f_x = 3x^2 - 3y = 0 \\[4pt]
f_y = 3y^2 - 3x = 0
\end{cases}
\iff
\begin{cases}
y = x^2 \\[4pt]
x^4 - x = 0
\end{cases}
$$
y, como $x^4 - x = x\,(x^3 - 1)$, las soluciones son $x = 0$ y $x = 1$, es decir, los puntos $(0, 0)$ y $(1, 1)$. Las derivadas de segundo orden son $f_{xx} = 6x$, $f_{xy} = -3$ y $f_{yy} = 6y$, por lo que
$$
H(0, 0) = \begin{pmatrix} 0 & -3 \\ -3 & 0 \end{pmatrix},
\qquad
H(1, 1) = \begin{pmatrix} 6 & -3 \\ -3 & 6 \end{pmatrix} .
$$
En $(0, 0)$ se tiene $\det H = -9 < 0$, de modo que el origen es un **punto de silla**. En $(1, 1)$ se tiene $\det H = 36 - 9 = 27 > 0$ y $f_{xx} = 6 > 0$, por lo que $(1, 1)$ es un punto de **mínimo relativo**, con $f(1, 1) = -1$. El mínimo no es absoluto porque a lo largo del eje $x$ la función vale $x^3$, que tiende a $-\infty$ cuando $x \to -\infty$.

::grafico{f="2*x^3-3*x^2;3*x^2" punti="0,0,pieno;1,-1,pieno" xmin=-1 xmax=2 ymin=-2 ymax=4 nomi="t,z" legenda="z = f(t, t) = 2t^3 - 3t^2;z = f(t, -t) = 3t^2" titolo="A lo largo de la recta $y = x$, la función $x^3 + y^3 - 3xy$ tiene un máximo relativo en $t = 0$ y un mínimo relativo en $t = 1$. A lo largo de $y = -x$ tiene un mínimo en $t = 0$"}

:::

## Casos en los que el criterio no es concluyente

:::osservazione{#casi-indecisi titolo="El caso del determinante nulo"}
Cuando $\det H(P_0) = 0$, el punto estacionario puede ser un punto de mínimo, de máximo o de silla. Se estudia directamente el signo de la diferencia $f(x, y) - f(P_0)$ cerca de $P_0$. Para las tres funciones
$$
f_1(x, y) = x^4 + y^4,
\qquad
f_2(x, y) = x^4 - y^4,
\qquad
f_3(x, y) = x^2 + y^3
$$
el origen es un punto estacionario y en los tres casos se cumple $\det H(0, 0) = 0$, ya que las hessianas son, respectivamente, la matriz nula, la matriz nula y $\begin{pmatrix} 2 & 0 \\ 0 & 0 \end{pmatrix}$.

- $f_1(x, y) > 0 = f_1(0, 0)$ para $(x, y) \neq (0, 0)$, por lo que el origen es un **mínimo** absoluto.
- $f_2(x, 0) = x^4 > 0$ para $x \neq 0$ y $f_2(0, y) = -y^4 < 0$ para $y \neq 0$, por lo que el origen es un **punto de silla**.
- $f_3(0, y) = y^3$ es positiva para $y > 0$ y negativa para $y < 0$, de modo que también en este caso el origen es un **punto de silla**.

Para demostrar que un punto es de silla basta encontrar dos curvas que pasen por $P_0$ y a lo largo de las cuales la diferencia $f - f(P_0)$ tenga signos opuestos. Para demostrar que es un extremo hay que comprobar el signo en *todos* los puntos de un disco, a menudo escribiendo $f - f(P_0)$ como suma de cuadrados.
:::

:::attenzione
El signo de $f_{xx}$ y el de $f_{yy}$ no bastan para clasificar un punto estacionario. También se necesita el determinante. La función $f(x, y) = x^2 + 4xy + y^2$ tiene un punto estacionario en el origen, con $f_{xx} = f_{yy} = 2 > 0$, pero $\det H(0, 0) = 4 - 16 = -12 < 0$. En efecto, a lo largo de la recta $y = -x$ se tiene $f(x, -x) = x^2 - 4x^2 + x^2 = -2x^2$, que es negativa para $x \neq 0$, mientras que a lo largo del eje $x$ se tiene $f(x, 0) = x^2$, que es positiva para $x \neq 0$. Por tanto, el origen es un **punto de silla** aunque a lo largo de los dos ejes sea un punto de mínimo.
:::

## Máximos y mínimos absolutos en conjuntos cerrados y acotados

:::richiamo{titolo="Teorema de Weierstrass en dos variables"}
Sea $K \subseteq \mathbb{R}^2$ un conjunto cerrado y acotado y sea $f$ continua en $K$. Entonces $f$ alcanza en $K$ un máximo absoluto y un mínimo absoluto, es decir, existen $P_1, P_2 \in K$ tales que $f(P_1) \leq f(x, y) \leq f(P_2)$ para todo $(x, y) \in K$.
:::

:::osservazione{#metodo-insiemi-compatti titolo="Método para hallar los extremos absolutos"}
Sea $f$ una función continua en un conjunto $K$ cerrado y acotado, con derivadas parciales en los puntos interiores. Un punto de máximo o de mínimo absoluto es interior a $K$ o está en la frontera. Si es interior, es un punto estacionario por el teorema de Fermat en dos variables. Por tanto, se procede del siguiente modo.

- Se hallan los puntos estacionarios interiores a $K$. No es necesario clasificarlos.
- Se estudia $f$ en la frontera. Cada tramo de la frontera se describe mediante una sola variable (por ejemplo, $y = 0$ con $x \in [0, 4]$, o bien $x = 2\cos t$, $y = 2\sin t$ con $t \in [0, 2\pi]$) y se buscan el máximo y el mínimo de la función de una variable que se obtiene, teniendo en cuenta también los extremos del intervalo.
- Se añaden los vértices de la frontera, donde se unen dos tramos.
- Se calcula $f$ en todos los puntos obtenidos. El mayor valor es el máximo absoluto y el menor es el mínimo absoluto.

El **teorema de Weierstrass** garantiza que existen el máximo y el mínimo. Si el método proporciona un número finito de valores candidatos, basta compararlos para identificar ambos extremos. Si el conjunto no está acotado, la conclusión puede dejar de ser válida. Por ejemplo, $f(x, y) = x + y$ es continua en el conjunto cerrado $\{(x, y) : x \geq 0,\ y \geq 0\}$ y no tiene máximo porque $f(t, t) = 2t$ crece sin límite.
:::

:::esempio{titolo="Extremos absolutos en un triángulo"}
Buscamos el máximo y el mínimo absolutos de $f(x, y) = x^2 + y^2 - 2x - 4y$ en el triángulo $T$ de vértices $(0, 0)$, $(4, 0)$ y $(0, 4)$, es decir, en el conjunto definido por $x \geq 0$, $y \geq 0$, $x + y \leq 4$. El triángulo es cerrado y acotado y $f$ es continua, por lo que los extremos existen por el teorema de Weierstrass.

El sistema $f_x = 2x - 2 = 0$, $f_y = 2y - 4 = 0$ da el punto $(1, 2)$, que es interior porque $1 + 2 < 4$, con $f(1, 2) = -5$. En los tres lados se obtienen las siguientes funciones de una variable.
$$
\begin{aligned}
y = 0,\ x \in [0, 4]: &\quad f = x^2 - 2x, \ \text{ mínima en } x = 1, \\[6pt]
x = 0,\ y \in [0, 4]: &\quad f = y^2 - 4y, \ \text{ mínima en } y = 2, \\[6pt]
y = 4 - x,\ x \in [0, 4]: &\quad f = 2x^2 - 6x, \ \text{ mínima en } x = \frac{3}{2} .
\end{aligned}
$$
Por tanto, los candidatos son los puntos $(1, 2)$, $(1, 0)$, $(0, 2)$, $\left( \dfrac{3}{2}, \dfrac{5}{2} \right)$ y los vértices, con valores
$$
-5, \quad -1, \quad -4, \quad -\frac{9}{2}, \qquad f(0, 0) = 0, \quad f(4, 0) = 8, \quad f(0, 4) = 0 .
$$
El **mínimo absoluto** es $-5$ y se alcanza en el punto interior $(1, 2)$. El **máximo absoluto** es $8$ y se alcanza en el vértice $(4, 0)$.

::grafico{poligoni="0,0 4,0 0,4" punti="1,2,pieno,mínimo;4,0,pieno,máximo;1,0,vuoto;0,2,vuoto;1.5,2.5,vuoto" xmin=-1 xmax=5 ymin=-1 ymax=5 uguale=1 legenda=0 titolo="En el triángulo $T$ se indican los candidatos, que son el punto estacionario interior $(1, 2)$, los mínimos en los lados $(1, 0)$, $(0, 2)$, $\left( \dfrac{3}{2}, \dfrac{5}{2} \right)$ y el vértice $(4, 0)$"}

:::

## Restricciones de igualdad y método de sustitución

:::definizione{#estremo-vincolato titolo="Extremo condicionado"}
Sean $f$ y $g$ funciones de dos variables. La **restricción** $g(x, y) = 0$ determina un conjunto de puntos del plano, por lo general una curva. Un punto $P_0$ que satisface la restricción es un **punto de máximo condicionado** de $f$ si existe un disco $B$ de centro $P_0$ tal que $f(x, y) \leq f(P_0)$ para todo $(x, y) \in B$ que satisface $g(x, y) = 0$. El mínimo condicionado se define de forma análoga. Por tanto, el valor de $f$ en el punto se compara *solo* con los valores que toma la función en los puntos que satisfacen la restricción. Por ejemplo, $f(x, y) = x + y$ no tiene puntos estacionarios, pero en la circunferencia $x^2 + y^2 = 2$ alcanza el máximo $2$ en $(1, 1)$, pues de la desigualdad $(x - y)^2 \geq 0$ se deduce que $(x + y)^2 \leq 2(x^2 + y^2) = 4$. Los problemas económicos de elección con una renta o un coste fijados son de este tipo.
:::

:::osservazione{#metodo-di-sostituzione titolo="Método de sustitución"}
Cuando la restricción permite despejar una variable en función de la otra, por ejemplo, $y = h(x)$ con $x$ en un intervalo $I$, el problema con restricciones se reduce al estudio de la función de una variable
$$
\varphi(x) = f(x, h(x)), \qquad x \in I ,
$$
mediante los métodos del tema sobre derivadas, funciones marginales y elasticidad. Lo mismo ocurre cuando la restricción se describe mediante un parámetro, como en la circunferencia $x = r\cos t$, $y = r\sin t$. Busquemos el mínimo de $f(x, y) = x^2 + y^2$ en la recta $x + 2y = 5$. De la restricción se deduce que $x = 5 - 2y$, por lo que
$$
\varphi(y) = (5 - 2y)^2 + y^2 = 5y^2 - 20y + 25,
\qquad
\varphi'(y) = 10y - 20 .
$$
La derivada se anula para $y = 2$, es negativa antes y positiva después, de modo que en $y = 2$ se alcanza el mínimo absoluto de $\varphi$. El punto de mínimo condicionado es $(1, 2)$, con $f(1, 2) = 5$. No hay máximo porque $\varphi(y) \to +\infty$ cuando $y \to \pm\infty$. Como $x^2 + y^2$ es el cuadrado de la distancia de $(x, y)$ al origen, la distancia de la recta al origen es $\sqrt{5}$.

::grafico{f="(5-x)/2" curve="sqrt(5)*cos(t),sqrt(5)*sin(t),0,6.29" punti="1,2,pieno" xmin=-3 xmax=5 ymin=-3 ymax=4 uguale=1 legenda="x + 2y = 5;x^2 + y^2 = 5" titolo="Bajo la restricción $x + 2y = 5$, el mínimo de $x^2 + y^2$ se alcanza en el punto $(1, 2)$, donde la curva de nivel $x^2 + y^2 = 5$ es tangente a la recta"}

:::

## Multiplicadores de Lagrange

:::richiamo{titolo="Derivada a lo largo de una curva"}
Sea $f$ una función con derivadas parciales continuas y sean $x(t)$ e $y(t)$ funciones derivables. Entonces la función $\varphi(t) = f(x(t), y(t))$ es derivable y
$$
\varphi'(t) = f_x(x(t), y(t))\,x'(t) + f_y(x(t), y(t))\,y'(t) = \nabla f(x(t), y(t)) \cdot (x'(t), y'(t)) .
$$
:::

::::teorema{#moltiplicatori-di-lagrange titolo="Teorema de los multiplicadores de Lagrange"}
Sean $f$ y $g$ funciones con derivadas parciales continuas en un conjunto abierto que contiene a todos los puntos que satisfacen la restricción $g(x, y) = 0$ y sea $P_0$ un punto de máximo o de mínimo de $f$ bajo dicha restricción. Si $\nabla g(P_0) \neq (0, 0)$, entonces existe un número real $\lambda$, llamado **multiplicador de Lagrange**, tal que
$$
\nabla f(P_0) = \lambda\,\nabla g(P_0) .
$$
El teorema da una condición *necesaria* para los extremos condicionados que no exige despejar una variable en la restricción. Los puntos que satisfacen la restricción y en los que $\nabla g = (0, 0)$ deben examinarse por separado. Para $f(x, y) = x + y$ y $g(x, y) = x^2 + y^2 - 2$, la condición es $(1, 1) = \lambda\,(2x, 2y)$, de modo que $x = y = \dfrac{1}{2\lambda}$. Al imponer la restricción se obtienen los puntos $(1, 1)$ y $(-1, -1)$, donde $f$ vale $2$ y $-2$, respectivamente.

:::dimostrazione
La idea es recorrer la curva definida por la restricción y aplicar el teorema de Fermat a lo largo de ella. Como $\nabla g(P_0) \neq (0, 0)$, el teorema de la función implícita (teorema de Dini, que se estudia en el tema sobre funciones implícitas de Cálculo II) garantiza que cerca de $P_0$ los puntos que satisfacen la restricción forman una curva $\big( x(t), y(t) \big)$, con $t$ en un intervalo abierto que contiene a $0$. La curva es derivable, con $\big( x(0), y(0) \big) = P_0$ y vector tangente $\vec{v} = \big( x'(0), y'(0) \big) \neq (0, 0)$.

La función $\varphi(t) = f(x(t), y(t))$ tiene en $t = 0$ un máximo o un mínimo relativo porque $P_0$ es un punto extremo de $f$ bajo la restricción. Por el teorema de Fermat, $\varphi'(0) = 0$, lo que, por la fórmula de la derivada a lo largo de una curva, significa que $\nabla f(P_0) \cdot \vec{v} = 0$. Además, $g(x(t), y(t)) = 0$ para todo $t$, de modo que su derivada también es nula y en $t = 0$ se obtiene $\nabla g(P_0) \cdot \vec{v} = 0$. Todos los vectores del plano perpendiculares al vector no nulo $\vec{v}$ están en una misma recta que pasa por el origen, por lo que $\nabla f(P_0)$ y $\nabla g(P_0)$ son paralelos. Como $\nabla g(P_0) \neq (0, 0)$, existe $\lambda$ tal que $\nabla f(P_0) = \lambda\,\nabla g(P_0)$.
:::
::::

:::definizione{#funzione-lagrangiana titolo="Función lagrangiana"}
La **función lagrangiana** del problema de hallar los extremos de $f$ con la restricción $g = 0$ es la función de tres variables
$$
\mathcal{L}(x, y, \lambda) = f(x, y) - \lambda\,g(x, y) .
$$
Al igualar a cero sus derivadas parciales se obtienen a la vez la condición del teorema de Lagrange y la restricción.
$$
\begin{cases}
\mathcal{L}_x = f_x - \lambda\,g_x = 0 \\[4pt]
\mathcal{L}_y = f_y - \lambda\,g_y = 0 \\[4pt]
\mathcal{L}_\lambda = -g(x, y) = 0
\end{cases}
$$
Las soluciones del sistema proporcionan los puntos candidatos. Si el conjunto definido por la restricción es cerrado y acotado, como una circunferencia o una elipse, los extremos existen por el teorema de Weierstrass. Se hallan comparando los valores de $f$ en los candidatos y en los puntos que satisfacen la restricción y en los que $\nabla g = (0, 0)$. Una estrategia habitual para resolver el sistema consiste en despejar $\lambda$ en las dos primeras ecuaciones e igualar las expresiones obtenidas.
:::

:::esempio{titolo="Máximo y mínimo de xy en una circunferencia"}
Buscamos los extremos de $f(x, y) = xy$ en la circunferencia $x^2 + y^2 = 8$. Con $g(x, y) = x^2 + y^2 - 8$, el sistema de Lagrange es
$$
\begin{cases}
y = 2\lambda x \\[4pt]
x = 2\lambda y \\[4pt]
x^2 + y^2 = 8
\end{cases}
$$
Al sustituir la segunda ecuación en la primera se obtiene $y = 4\lambda^2 y$. Si fuera $y = 0$, la segunda ecuación daría $x = 0$ y el origen no satisface la restricción. Por tanto, $y \neq 0$ y $\lambda^2 = \dfrac{1}{4}$. Para $\lambda = \dfrac{1}{2}$ se tiene $x = y$ y la restricción da $2x^2 = 8$, es decir, los puntos $(2, 2)$ y $(-2, -2)$, donde $f = 4$. Para $\lambda = -\dfrac{1}{2}$ se tiene $x = -y$ y se obtienen los puntos $(2, -2)$ y $(-2, 2)$, donde $f = -4$. El gradiente $\nabla g = (2x, 2y)$ solo se anula en el origen, que no satisface la restricción. La circunferencia es cerrada y acotada, de modo que el **máximo** condicionado es $4$ y el **mínimo** es $-4$.
:::

:::osservazione{#interpretazione-geometrica titolo="Interpretación geométrica"}
Por el teorema sobre el gradiente y las curvas de nivel, visto en el tema sobre funciones de dos variables, el gradiente de $f$ en un punto donde no se anula es perpendicular a la curva de nivel de $f$ que pasa por ese punto. Lo mismo ocurre con $\nabla g$ y la curva definida por la restricción, que es la curva de nivel $0$ de $g$. Cuando ambos gradientes son no nulos, la condición $\nabla f(P_0) = \lambda\,\nabla g(P_0)$ indica entonces que en $P_0$ la curva de nivel de $f$ y la curva definida por la restricción tienen la misma recta normal y, por tanto, la misma recta tangente. Así, en un extremo condicionado que cumple estas hipótesis, la curva de nivel de $f$ es **tangente a la curva definida por la restricción**. En cambio, en un punto en el que la curva de nivel cruza la curva de la restricción, al desplazarse sobre esta de un lado al otro del punto se pasa de valores de $f$ mayores a valores menores, por lo que el punto no es un extremo.

::grafico{f="4/x" curve="sqrt(8)*cos(t),sqrt(8)*sin(t),0,6.29" vettori="2,2,4,4,∇f" punti="2,2,pieno;-2,-2,pieno" xmin=-5 xmax=5 ymin=-5 ymax=5 uguale=1 legenda="xy = 4;x^2 + y^2 = 8" titolo="En los puntos de máximo $(2, 2)$ y $(-2, -2)$, la curva de nivel $xy = 4$ es tangente a la circunferencia $x^2 + y^2 = 8$ y $\nabla f(2, 2) = (2, 2)$ es perpendicular a ambas"}

:::

:::attenzione
La hipótesis $\nabla g(P_0) \neq (0, 0)$ del teorema de Lagrange no se puede omitir. En la curva $y^2 - x^3 = 0$, que tiene una cúspide en el origen, se cumple $x^3 = y^2 \geq 0$, es decir, $x \geq 0$, por lo que $f(x, y) = x$ alcanza su mínimo $0$ en el punto $(0, 0)$. El sistema de Lagrange
$$
\begin{cases}
1 = -3\lambda x^2 \\[4pt]
0 = 2\lambda y \\[4pt]
y^2 = x^3
\end{cases}
$$
*no* tiene soluciones. En efecto, la primera ecuación exige $\lambda \neq 0$ y $x \neq 0$, la segunda da entonces $y = 0$ y la restricción da $x = 0$, lo que contradice la primera ecuación. El mínimo se alcanza en el origen, donde $\nabla g = (-3x^2, 2y) = (0, 0)$. Por esta razón, siempre hay que añadir a los candidatos los puntos en los que se anula el gradiente de la función que define la restricción.

::grafico{curve="t^2,t^3,-1.4,1.4" vettori="0,0,1,0,∇f" punti="0,0,pieno" xmin=-2 xmax=4 ymin=-3 ymax=3 uguale=1 legenda="y^2 = x^3" titolo="En la curva $y^2 = x^3$, la función $f(x, y) = x$ alcanza el mínimo en la cúspide $(0, 0)$, donde $\nabla g = (0, 0)$ y no se cumple la condición de Lagrange"}

:::

## Aplicaciones económicas

:::esempio{#profitto-due-beni titolo="Beneficio máximo con dos bienes"}
Una empresa en competencia perfecta produce dos bienes en cantidades $q_1$ y $q_2$, que vende a precios de $40$ y $50$ euros, respectivamente, con coste $C(q_1, q_2) = q_1^2 + q_1 q_2 + q_2^2$. El beneficio es la diferencia entre el ingreso y el coste,
$$
\pi(q_1, q_2) = 40\,q_1 + 50\,q_2 - q_1^2 - q_1 q_2 - q_2^2 .
$$
Las condiciones de primer orden igualan el precio de cada bien a su coste marginal.
$$
\begin{cases}
\pi_{q_1} = 40 - 2q_1 - q_2 = 0 \\[4pt]
\pi_{q_2} = 50 - q_1 - 2q_2 = 0
\end{cases}
\iff
\begin{cases}
q_1 = 10 \\[4pt]
q_2 = 20
\end{cases}
$$
La hessiana es constante, $H = \begin{pmatrix} -2 & -1 \\ -1 & -2 \end{pmatrix}$, con $\det H = 3 > 0$ y $\pi_{q_1 q_1} = -2 < 0$, por lo que, según el **criterio de la hessiana**, el punto es de máximo. El beneficio máximo es de $\pi(10, 20) = 400 + 1000 - 100 - 200 - 400 = 700$ euros. El término $q_1 q_2$ del coste hace que las dos decisiones dependan una de otra. Sin él se estudiaría cada bien por separado, como en el tema sobre el estudio de funciones.
:::

:::definizione{#problema-del-consumatore titolo="Problema del consumidor"}
Un consumidor con renta $m$ adquiere las cantidades $x$ e $y$ de dos bienes, a precios $p_1$ y $p_2$, y sus preferencias se describen mediante una función de utilidad $U(x, y)$. El **problema del consumidor** consiste en
$$
\max\, U(x, y) \qquad \text{con la restricción presupuestaria} \qquad p_1 x + p_2 y = m, \quad x, y > 0 .
$$
Las dos primeras ecuaciones del sistema de Lagrange son $U_x = \lambda p_1$ y $U_y = \lambda p_2$. Al dividirlas se obtiene
$$
\frac{U_x}{U_y} = \frac{p_1}{p_2} ,
$$
es decir, en la elección óptima, la **relación marginal de sustitución**, que en las fórmulas del curso se denota por SMS, es igual al cociente de los precios. Geométricamente, la curva de indiferencia es tangente a la recta presupuestaria. El multiplicador $\lambda$ se llama **utilidad marginal de la renta**. En efecto, se demuestra que $\lambda$ es la derivada de la utilidad máxima respecto a $m$, por lo que mide cuánto aumenta la utilidad máxima por cada euro adicional de renta.
:::

:::esempio{titolo="Elección óptima con utilidad xy"}
Sea $U(x, y) = xy$, con $p_1 = 2$, $p_2 = 4$ y $m = 80$ euros. El sistema de Lagrange es
$$
\begin{cases}
y = 2\lambda \\[4pt]
x = 4\lambda \\[4pt]
2x + 4y = 80
\end{cases}
$$
Las dos primeras ecuaciones dan $x = 2y$ y la restricción se convierte en $8y = 80$, por lo que $y = 10$, $x = 20$ y $\lambda = 5$. La utilidad máxima es $U(20, 10) = 200$. Con el mismo procedimiento y una renta $m$ cualquiera se obtiene $x = \dfrac{m}{4}$, $y = \dfrac{m}{8}$, de modo que la utilidad máxima es $\dfrac{m^2}{32}$ y su derivada en $m = 80$ vale $\dfrac{80}{16} = 5 = \lambda$. Bajo la restricción, con $x, y > 0$, la gráfica de la utilidad $x \cdot \dfrac{80 - 2x}{4}$ es una parábola cóncava hacia abajo, por lo que en el punto obtenido se alcanza el máximo.

::grafico{f="20-x/2+0*sqrt(x*(40-x));200/x+0*sqrt(x)" punti="20,10,pieno" segmenti="20,0,20,10;0,10,20,10" xmin=-5 xmax=45 ymin=-4 ymax=36 legenda="2x + 4y = 80;xy = 200" titolo="La curva de indiferencia $xy = 200$ es tangente a la recta presupuestaria $2x + 4y = 80$ en la cesta óptima $(20, 10)$"}

:::

:::esempio{#minimo-costo titolo="Coste mínimo de la empresa"}
Una empresa utiliza trabajo $L$ y capital $K$, por los que paga $w = 2$ y $r = 8$ euros por unidad, respectivamente. Su función de producción es $Q = \sqrt{LK}$ y desea producir $Q = 4$ unidades al menor coste posible. El problema consiste en minimizar el coste $C = 2L + 8K$ en la isocuanta $\sqrt{LK} = 4$, es decir, $LK = 16$, con $L, K > 0$. El sistema de Lagrange, con la restricción $LK - 16 = 0$, es
$$
\begin{cases}
2 = \lambda K \\[4pt]
8 = \lambda L \\[4pt]
LK = 16
\end{cases}
$$
Al dividir la segunda ecuación por la primera se obtiene $L = 4K$ y la restricción da $4K^2 = 16$, de modo que $K = 2$, $L = 8$ y el coste mínimo es de $C = 16 + 16 = 32$ euros. La condición $\dfrac{w}{r} = \dfrac{K}{L}$ es un caso particular de la regla general que iguala el cociente de las productividades marginales al cociente de los precios de los factores. Al sustituir $K = \dfrac{16}{L}$ se obtiene $C = 2L + \dfrac{128}{L}$, que tiende a $+\infty$ cuando $L \to 0^+$ y cuando $L \to +\infty$, de modo que en el punto obtenido se alcanza el mínimo.

::grafico{f="16/x+0*sqrt(x);4-x/4+0*sqrt(x*(16-x))" punti="8,2,pieno" xmin=-2 xmax=18 ymin=-1 ymax=9 nomi="L,K" legenda="LK = 16;2L + 8K = 32" titolo="La isocuanta $LK = 16$ es tangente a la recta de isocoste $2L + 8K = 32$ en la combinación de coste mínimo $(8, 2)$"}

:::
