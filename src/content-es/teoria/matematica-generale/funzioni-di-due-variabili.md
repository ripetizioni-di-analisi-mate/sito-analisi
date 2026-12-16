---
titolo: "Funciones de dos variables"
sommario: "Cómo se describen los puntos y los conjuntos del plano, cómo se determinan el dominio y las curvas de nivel de una función de dos variables, cómo se calculan las derivadas parciales, el gradiente, el plano tangente y la diferencial y cómo se utilizan para estudiar la producción, la utilidad y los rendimientos de escala."
---

## El plano ℝ², entornos y conjuntos

:::definizione{#piano-r2 titolo="El plano ℝ²"}
El conjunto $\mathbb{R}^2$ está formado por todos los **pares ordenados** $(x, y)$ de números reales. Una vez fijado un sistema de coordenadas cartesianas ortogonales en el plano, a cada par le corresponde un único punto $P = (x, y)$ y viceversa, por lo que $\mathbb{R}^2$ se identifica con el plano. El par es *ordenado*, de modo que $(1, 3)$ y $(3, 1)$ son puntos distintos. Una función de dos variables asigna un número a cada punto de una región del plano. Para describir estas regiones se necesitan los conceptos de distancia y de entorno.
:::

:::definizione{#distanza titolo="Distancia entre dos puntos"}
La **distancia** entre los puntos $P = (x_1, y_1)$ y $Q = (x_2, y_2)$ es
$$
d(P, Q) = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2} .
$$
Los valores absolutos de las diferencias $x_2 - x_1$ e $y_2 - y_1$ son las longitudes de los catetos de un triángulo rectángulo cuya hipotenusa es el segmento $PQ$, por lo que la fórmula se deduce del teorema de Pitágoras. Para $P = (1, 1)$ y $Q = (4, 5)$ se tiene $d(P, Q) = \sqrt{3^2 + 4^2} = 5$. La distancia de $P = (x, y)$ al origen $O$ es $\sqrt{x^2 + y^2}$ y los puntos que están a distancia $r$ de un punto $(x_0, y_0)$ forman la circunferencia de ecuación $(x - x_0)^2 + (y - y_0)^2 = r^2$.

::grafico{linee="1,1 4,5" segmenti="1,1,4,1;4,1,4,5" punti="1,1,pieno,P;4,5,pieno,Q" etichette="2.2,0.55,Δx = 3;4.2,3,Δy = 4;1.4,3.3,d = 5" xmin=-1 xmax=6 ymin=-1 ymax=6 uguale=1 titolo="La distancia entre $P = (1, 1)$ y $Q = (4, 5)$ es la longitud de la hipotenusa del triángulo rectángulo de catetos $3$ y $4$, por lo que vale $\sqrt{9 + 16} = 5$"}

:::

:::definizione{#intorno titolo="Entorno circular"}
Sean $P_0 = (x_0, y_0)$ un punto y $r > 0$ un número real. El **entorno circular** de centro $P_0$ y radio $r$ es el conjunto de los puntos cuya distancia a $P_0$ es menor que $r$, es decir,
$$
B(P_0, r) = \{ P \in \mathbb{R}^2 : d(P, P_0) < r \} = \{ (x, y) : (x - x_0)^2 + (y - y_0)^2 < r^2 \} .
$$
Es el disco de centro $P_0$ y radio $r$ sin la circunferencia que lo delimita. Los entornos desempeñan en el plano el mismo papel que los intervalos $(x_0 - r, x_0 + r)$ en la recta. Por ejemplo, $(2, 3)$ pertenece a $B((1, 2), 2)$ porque su distancia al centro es $\sqrt{2} < 2$, mientras que $(3, 4)$ no pertenece a ese entorno porque su distancia al centro es $\sqrt{8} > 2$.
:::

:::definizione{#punti-interni-frontiera titolo="Puntos interiores y de la frontera"}
Sean $A$ un subconjunto del plano y $P_0$ un punto.

- $P_0$ es **interior** a $A$ si existe un entorno $B(P_0, r)$ contenido en $A$.
- $P_0$ es **exterior** a $A$ si existe un entorno $B(P_0, r)$ que no contiene puntos de $A$.
- $P_0$ es un **punto de la frontera** de $A$ si *todo* entorno de $P_0$ contiene tanto puntos de $A$ como puntos que no pertenecen a $A$.

El conjunto de los puntos de la frontera se denomina **frontera** de $A$. Un punto de la frontera puede pertenecer o no a $A$. En el caso del disco $A = \{ (x, y) : x^2 + y^2 < 1 \}$, consideremos un punto $P_0$ tal que $x^2 + y^2 < 1$. Su distancia al origen es $d(P_0, O) < 1$, por lo que su distancia a la circunferencia es $1 - d(P_0, O)$. Por tanto, el disco abierto de centro $P_0$ y radio $r = 1 - d(P_0, O)$ está contenido en $A$ y $P_0$ es un punto interior. En cambio, los puntos de la circunferencia $x^2 + y^2 = 1$ pertenecen a la frontera porque todo disco centrado en uno de ellos contiene puntos más próximos al origen y puntos más alejados.

::grafico{f="NaN" curve="cos(t),sin(t),0,6.29" area="0.3+sqrt(abs(0.25-(x-0.3)^2));0.3-sqrt(abs(0.25-(x-0.3)^2));-0.2;0.8|-0.8+sqrt(abs(0.0625-(x-0.6)^2));-0.8-sqrt(abs(0.0625-(x-0.6)^2));0.35;0.85" punti="0.3,0.3,pieno,P₀;0.6,-0.8,pieno,Q" etichette="-0.55,-0.45,A" xmin=-2 xmax=2 ymin=-1.5 ymax=1.5 uguale=1 legenda=";x^2 + y^2 = 1" titolo="El disco abierto $x^2 + y^2 < 1$ con el borde de trazo discontinuo. El punto interior $P_0$ tiene un entorno contenido en el disco, mientras que todo entorno del punto de la frontera $Q$ contiene puntos de dentro y de fuera del disco"}

:::

:::definizione{#aperti-chiusi-limitati titolo="Conjuntos abiertos, cerrados y acotados"}
Sea $A$ un subconjunto del plano.

- $A$ es **abierto** si todos sus puntos son interiores, es decir, si no contiene ningún punto de su frontera.
- $A$ es **cerrado** si contiene todos los puntos de su frontera.
- $A$ es **acotado** si está contenido en un disco suficientemente grande, es decir, si existe $R > 0$ tal que $d(P, O) \leq R$ para todo $P \in A$.

El disco $x^2 + y^2 < 1$ es abierto y acotado. El disco $x^2 + y^2 \leq 1$ es cerrado y acotado. El semiplano $y > 0$ es abierto y no acotado. En general, las desigualdades estrictas entre funciones continuas dan lugar a conjuntos abiertos y las no estrictas, a conjuntos cerrados. En los conjuntos cerrados y acotados se cumple el teorema de Weierstrass. Volveremos a estudiarlos en el tema de máximos y mínimos libres y condicionados.
:::

:::attenzione
Un conjunto puede no ser ni abierto ni cerrado. La corona circular $A = \{ (x, y) : 1 \leq x^2 + y^2 < 4 \}$ contiene los puntos de la circunferencia $x^2 + y^2 = 1$, que pertenecen a su frontera, por lo que no es abierta. El punto $(2, 0)$ pertenece a la frontera y no pertenece a $A$ porque $2^2 + 0^2 = 4$, de modo que $A$ no es cerrada.
:::

## Funciones de dos variables y dominio

:::definizione{#funzione-due-variabili titolo="Función de dos variables"}
Sea $D$ un subconjunto de $\mathbb{R}^2$. Una **función de dos variables** $f : D \to \mathbb{R}$ asigna a *cada* punto $(x, y) \in D$ *un único* número real $f(x, y)$. El conjunto $D$ es el **dominio** y las variables $x$ e $y$ son independientes, es decir, se pueden variar por separado. Por ejemplo, el valor de $f(x, y) = x^2 y - 3y$ en $(2, 1)$ es $4 - 3 = 1$. Muchas magnitudes económicas dependen de más de una variable. Por ejemplo, la cantidad producida depende del capital y del trabajo empleados, y la utilidad de un consumidor depende de las cantidades de los bienes que adquiere.
:::

:::definizione{#dominio-due-variabili titolo="Dominio natural"}
Cuando una función de dos variables viene dada únicamente por su fórmula, su **dominio natural** es el conjunto de los puntos $(x, y)$ en los que la fórmula tiene sentido. Se aplican las mismas condiciones que para las funciones de una variable.

- Los denominadores deben ser distintos de cero.
- Los radicandos de las raíces de índice par deben ser mayores o iguales que cero.
- Los argumentos de los logaritmos deben ser estrictamente positivos.

La diferencia está en las soluciones, que son regiones del plano y se representan gráficamente. Las curvas que delimitan estas regiones suelen ser rectas, parábolas y circunferencias.

- La recta $ax + by + c = 0$ divide el plano en dos semiplanos. En uno se cumple $ax + by + c > 0$ y en el otro, $ax + by + c < 0$. Para identificar cada uno se sustituyen las coordenadas de un punto que no esté en la recta, generalmente el origen.
- La desigualdad $y > g(x)$ determina los puntos que están por encima de la gráfica de $g$.
- La desigualdad $(x - x_0)^2 + (y - y_0)^2 < r^2$ determina los puntos interiores al círculo de centro $(x_0, y_0)$ y radio $r$.

En los dibujos, las curvas del borde que pertenecen al dominio se representan con un trazo continuo y las que no pertenecen a él, con un trazo discontinuo.
:::

:::esempio{titolo="Dominio por encima de una parábola"}
Para $f(x, y) = \sqrt{y - x^2}$, la raíz exige que $y - x^2 \geq 0$, es decir, $y \geq x^2$. Por tanto, el dominio es la región situada por encima de la parábola $y = x^2$, incluida la propia parábola. El punto $(0, 1)$ pertenece al dominio porque $1 \geq 0$, mientras que $(2, 1)$ no pertenece a él porque $1 < 4$. El dominio contiene su frontera, que es la parábola, por lo que es cerrado. No es acotado porque contiene todos los puntos $(0, y)$ con $y \geq 0$.

::grafico{f="x^2" area="5;x^2;-2.24;2.24" punti="0,1,pieno;2,1,vuoto" xmin=-3 xmax=3 ymin=-1 ymax=5 legenda="y = x^2" titolo="El dominio de $\sqrt{y - x^2}$ es la región situada por encima de la parábola $y = x^2$, incluida la propia parábola"}

:::

:::esempio{titolo="Dominio con una raíz y un logaritmo"}
Para $f(x, y) = \sqrt{4 - x^2 - y^2} + \ln(y - x)$ deben cumplirse simultáneamente las dos condiciones
$$
\begin{cases}
4 - x^2 - y^2 \geq 0 \\[4pt]
y - x > 0
\end{cases}
\iff
\begin{cases}
x^2 + y^2 \leq 4 \\[4pt]
y > x
\end{cases}
$$
La primera condición determina el círculo de centro en el origen y radio $2$, incluida la circunferencia. La segunda determina el semiplano situado por encima de la recta $y = x$, excluida la propia recta. El dominio es la intersección de ambos, es decir, el semicírculo situado por encima de la recta $y = x$. El dominio es acotado porque está contenido en el círculo de radio $2$. No es abierto porque contiene puntos de la circunferencia y no es cerrado porque no contiene los puntos del diámetro situado en la recta $y = x$.

::grafico{curve="2*cos(t),2*sin(t),0,6.29;t,t,-3,3" area="sqrt(abs(4-x^2));max(x,-sqrt(abs(4-x^2)));-2;1.4142" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 legenda="x^2 + y^2 = 4;y = x" titolo="El dominio de $\sqrt{4 - x^2 - y^2} + \ln(y - x)$ es la parte del círculo de radio $2$ situada por encima de la recta $y = x$, con la circunferencia incluida y la recta excluida"}

:::

## Gráfica y curvas de nivel

:::definizione{#grafico-due-variabili titolo="Gráfica de una función de dos variables"}
La **gráfica** de $f : D \to \mathbb{R}$ es el conjunto de puntos del espacio
$$
G_f = \{ (x, y, z) : (x, y) \in D, \ z = f(x, y) \} .
$$
A cada punto $(x, y)$ del dominio se le asigna la altura $z = f(x, y)$ y los puntos así obtenidos forman una **superficie**. La gráfica de $f(x, y) = ax + by + c$ es un plano. La gráfica de $f(x, y) = x^2 + y^2$ es un paraboloide, una superficie en forma de cuenco cuyo punto más bajo es el origen, ya que $x^2 + y^2 \geq 0$ y solo vale $0$ en $(0, 0)$. Dibujar una superficie a mano es difícil, por lo que se estudian sus secciones horizontales.
:::

:::definizione{#curve-di-livello titolo="Curvas de nivel"}
Sea $k$ un número real. La **curva de nivel** $k$ de $f$ es el conjunto de los puntos del dominio en los que $f$ vale $k$. Se escribe
$$
L_k = \{ (x, y) \in D : f(x, y) = k \} .
$$
En la gráfica corresponde a la sección de la superficie por el plano horizontal $z = k$, proyectada sobre el plano $xy$, como las curvas de nivel de un mapa topográfico. El conjunto $L_k$ puede ser vacío. Dos curvas de distinto nivel no tienen puntos en común porque en cada punto $f$ toma un único valor. Para $f(x, y) = x^2 + y^2$, la curva de nivel $k$ es vacía si $k < 0$, se reduce al origen si $k = 0$ y es la circunferencia de centro en el origen y radio $\sqrt{k}$ si $k > 0$. Las curvas de nivel de las funciones de producción y de utilidad se denominan isocuantas y curvas de indiferencia, respectivamente.

::grafico{curve="cos(t),sin(t),0,6.29;2*cos(t),2*sin(t),0,6.29" punti="0,0,pieno" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 legenda="x^2 + y^2 = 1;x^2 + y^2 = 4" titolo="Las curvas de nivel $k = 1$ y $k = 4$ de $f(x, y) = x^2 + y^2$ son las circunferencias de radios $1$ y $2$. La curva de nivel $0$ se reduce al origen"}

:::

## Límites y continuidad

:::definizione{#limiti-continuita titolo="Límite y continuidad"}
Sean $f : D \to \mathbb{R}$ una función y $P_0$ un punto interior a $D$ o de la frontera de $D$. Se dice que $f$ tiene **límite** $\ell$ cuando $P \to P_0$ si para todo $\varepsilon > 0$ existe $\delta > 0$ tal que
$$
P \in D, \quad 0 < d(P, P_0) < \delta \implies |f(P) - \ell| < \varepsilon ,
$$
y se escribe $\displaystyle\lim_{(x, y) \to (x_0, y_0)} f(x, y) = \ell$. La definición es la misma que para las funciones de una variable, con la distancia en el plano en lugar de $|x - x_0|$. Exige que los valores de $f$ estén próximos a $\ell$ en *todos* los puntos suficientemente próximos a $P_0$, sea cual sea la dirección de aproximación. La función es **continua** en $P_0 \in D$ si $\displaystyle\lim_{P \to P_0} f(P) = f(P_0)$. Los polinomios en $x$ e $y$, las exponenciales, los logaritmos, las raíces y las funciones que se obtienen a partir de ellas mediante sumas, productos, cocientes y composiciones son continuos en su dominio, como las funciones de una variable estudiadas en el tema de límites y continuidad. Por ejemplo, $\displaystyle\lim_{(x, y) \to (1, 2)} (x^2 y + y) = 2 + 2 = 4$ porque el polinomio es continuo. Para la teoría completa, véase el tema de funciones de varias variables de Cálculo II.
:::

:::attenzione
Si al aproximarse a $P_0$ a lo largo de dos curvas distintas se obtienen dos límites distintos, el límite *no* existe. La función $f(x, y) = \dfrac{2xy}{x^2 + y^2}$, definida fuera del origen, toma en la recta $y = mx$ con $x \neq 0$ el valor
$$
f(x, mx) = \frac{2m x^2}{x^2 + m^2 x^2} = \frac{2m}{1 + m^2} ,
$$
que depende de la recta. En el eje $x$, con $m = 0$, la función vale $0$. En la recta $y = x$, con $m = 1$, vale $1$. Por tanto, no existe el límite de $f$ cuando $(x, y) \to (0, 0)$.
:::

:::teorema{#weierstrass-due-variabili titolo="Teorema de Weierstrass en dos variables"}
Sea $f$ continua en un conjunto $D$ del plano no vacío, cerrado y acotado. Entonces $f$ alcanza en $D$ un valor máximo y un valor mínimo.

Es la extensión del teorema de Weierstrass estudiado en el tema de límites y continuidad, en la que se sustituye el intervalo cerrado y acotado $[a, b]$ por un conjunto cerrado y acotado del plano. Para la demostración, véase Cálculo II. El teorema garantiza la existencia de los máximos y mínimos absolutos que se buscan en el tema de máximos y mínimos libres y condicionados. Si el conjunto no es cerrado, la conclusión puede dejar de cumplirse. En el disco abierto $x^2 + y^2 < 1$, la función $f(x, y) = x$ toma valores tan próximos a $1$ como se quiera, pero no alcanza el valor $1$ porque el punto $(1, 0)$ no pertenece al disco. Por tanto, el máximo no existe.
:::

## Derivadas parciales y gradiente

:::definizione{#derivate-parziali titolo="Derivadas parciales"}
Sea $(x_0, y_0)$ un punto interior al dominio de $f$. Si se mantiene fija $y = y_0$, la función $x \mapsto f(x, y_0)$ depende únicamente de $x$ y su derivada en $x_0$ es la **derivada parcial** de $f$ respecto de $x$, que viene dada por
$$
f_x(x_0, y_0) = \lim_{h \to 0} \frac{f(x_0 + h, y_0) - f(x_0, y_0)}{h} .
$$
Análogamente, si se mantiene fija $x = x_0$, se define
$$
f_y(x_0, y_0) = \lim_{h \to 0} \frac{f(x_0, y_0 + h) - f(x_0, y_0)}{h} .
$$
También se escriben $\dfrac{\partial f}{\partial x}$ y $\dfrac{\partial f}{\partial y}$. La derivada $f_x$ mide la tasa de variación de $f$ cuando solo varía $x$. En la gráfica, es la pendiente de la curva que se obtiene al cortar la superficie con el plano vertical $y = y_0$. Para calcularla, se deriva respecto de $x$ con las reglas del tema de derivadas y se considera $y$ como una constante. Para $f(x, y) = x^2 y + 3y^3$ se tiene
$$
f_x(x, y) = 2xy,
\qquad
f_y(x, y) = x^2 + 9y^2 ,
$$
por lo que en $(1, 2)$ los valores son $f_x(1, 2) = 4$ y $f_y(1, 2) = 1 + 36 = 37$.
:::

:::esempio{titolo="Derivadas parciales con las reglas de derivación"}
Para $f(x, y) = e^{xy} + \ln(x^2 + y)$, definida donde $x^2 + y > 0$, la regla de la cadena da
$$
f_x(x, y) = y\,e^{xy} + \frac{2x}{x^2 + y},
\qquad
f_y(x, y) = x\,e^{xy} + \frac{1}{x^2 + y} .
$$
En el cálculo de $f_x$, la derivada de $xy$ respecto de $x$ es $y$ porque $y$ es una constante. En el cálculo de $f_y$, la derivada de $x^2 + y$ respecto de $y$ es $1$ porque $x^2$ es una constante. En $(0, 1)$ se obtienen $f_x(0, 1) = 1 + 0 = 1$ y $f_y(0, 1) = 0 + 1 = 1$.
:::

:::definizione{#gradiente titolo="Gradiente"}
Si en $(x, y)$ existen las dos derivadas parciales, el **gradiente** de $f$ en $(x, y)$ es el vector que las tiene por componentes, es decir,
$$
\nabla f(x, y) = \big( f_x(x, y), \ f_y(x, y) \big) .
$$
El gradiente reúne en un solo vector las tasas de variación en las dos direcciones de los ejes. Se demuestra que, cuando no es nulo, indica la dirección en la que $f$ crece más rápidamente y es perpendicular a la curva de nivel que pasa por el punto. La primera propiedad se demuestra en Cálculo II y la segunda se deduce de la derivada a lo largo de una curva. Para $f(x, y) = x^2 y + 3y^3$ se tiene $\nabla f(1, 2) = (4, 37)$. Los puntos en los que el gradiente es el vector nulo se denominan **puntos estacionarios** y son los candidatos a máximos y mínimos que se estudian en el tema de máximos y mínimos libres y condicionados.
:::

:::attenzione
En las funciones de una variable, la derivabilidad implica la continuidad. En cambio, la existencia de las derivadas parciales *no* implica la continuidad. Se define $f(x, y) = \dfrac{2xy}{x^2 + y^2}$ para $(x, y) \neq (0, 0)$ y $f(0, 0) = 0$. En los ejes la función vale $0$, por lo que $f(h, 0) - f(0, 0) = 0$ y $f(0, h) - f(0, 0) = 0$ para todo $h$ y se obtiene $f_x(0, 0) = f_y(0, 0) = 0$. Sin embargo, la función no es continua en el origen porque no existe su límite en $(0, 0)$.
:::

## Derivadas segundas y teorema de Schwarz

:::definizione{#derivate-seconde titolo="Derivadas parciales de segundo orden"}
Las derivadas parciales $f_x$ y $f_y$ son a su vez funciones de dos variables y, si son derivables, sus derivadas parciales son las **derivadas segundas** de $f$. Se denotan por
$$
f_{xx} = (f_x)_x,
\qquad
f_{xy} = (f_x)_y,
\qquad
f_{yx} = (f_y)_x,
\qquad
f_{yy} = (f_y)_y .
$$
Las derivadas $f_{xy}$ y $f_{yx}$ se denominan **derivadas mixtas**. En $f_{xy}$ se deriva primero respecto de $x$ y después respecto de $y$. Para $f(x, y) = x^2 y + 3y^3$, a partir de las derivadas primeras $f_x = 2xy$ y $f_y = x^2 + 9y^2$ se obtiene
$$
f_{xx} = 2y,
\qquad
f_{xy} = 2x,
\qquad
f_{yx} = 2x,
\qquad
f_{yy} = 18y .
$$
Las derivadas segundas describen cómo varían las pendientes, al igual que $f''$ en las funciones de una variable.
:::

:::teorema{#teorema-di-schwarz titolo="Teorema de Schwarz"}
Sea $f$ una función definida en un conjunto abierto $A$ y supongamos que las derivadas mixtas $f_{xy}$ y $f_{yx}$ son continuas en $A$. Entonces
$$
f_{xy}(x, y) = f_{yx}(x, y) \qquad \text{para todo } (x, y) \in A .
$$
El teorema establece que, para las funciones que se emplean en las aplicaciones, el orden de derivación es indiferente, de modo que solo hay que calcular tres derivadas segundas distintas. Los polinomios, las exponenciales, los logaritmos y sus combinaciones satisfacen las hipótesis en sus respectivos dominios, que son abiertos. Calcular las dos derivadas mixtas también sirve para comprobar los cálculos, como en el ejemplo de la definición, en el que ambas valen $2x$. Para la demostración, véase el tema de cálculo diferencial de Cálculo II.
:::

:::definizione{#matrice-hessiana titolo="Matriz hessiana"}
Si $f$ tiene derivadas segundas en $(x, y)$, la **matriz hessiana** de $f$ en $(x, y)$ es la matriz cuadrada de orden $2$
$$
H(x, y) =
\begin{pmatrix}
f_{xx}(x, y) & f_{xy}(x, y) \\
f_{yx}(x, y) & f_{yy}(x, y)
\end{pmatrix} .
$$
Cuando se cumplen las hipótesis del teorema de Schwarz, los elementos situados fuera de la diagonal son iguales y la matriz hessiana es **simétrica** en el sentido del tema de matrices, determinantes y sistemas lineales. Para $f(x, y) = x^2 y + 3y^3$ se tiene
$$
H(1, 2) =
\begin{pmatrix}
4 & 2 \\
2 & 36
\end{pmatrix},
\qquad
\det H(1, 2) = 144 - 4 = 140 .
$$
Los signos de $\det H$ y de $f_{xx}$ en los puntos estacionarios permiten identificar máximos, mínimos y puntos de silla, como se verá en el tema de máximos y mínimos libres y condicionados.
:::

## Diferencial, plano tangente y aproximación lineal

:::definizione{#differenziabilita titolo="Función diferenciable"}
Sea $(x_0, y_0)$ un punto interior al dominio de $f$ en el que existen las derivadas parciales $f_x(x_0, y_0)$ y $f_y(x_0, y_0)$. La función $f$ es **diferenciable** en $(x_0, y_0)$ si
$$
f(x_0 + h, y_0 + k) = f(x_0, y_0) + f_x(x_0, y_0)\,h + f_y(x_0, y_0)\,k + R(h, k),
$$
con un resto $R(h, k)$ que satisface $\displaystyle\lim_{(h, k) \to (0, 0)} \frac{R(h, k)}{\sqrt{h^2 + k^2}} = 0$. En otras palabras, para desplazamientos pequeños, la variación de $f$ se aproxima mediante una expresión lineal en $h$ y $k$, con un error despreciable respecto de la distancia $\sqrt{h^2 + k^2}$ recorrida. Una función diferenciable en un punto es continua en ese punto porque el segundo miembro tiende a $f(x_0, y_0)$ cuando $(h, k) \to (0, 0)$. En la práctica se utiliza el **teorema de la diferencial total**, según el cual, si $f_x$ y $f_y$ existen y son continuas en un conjunto abierto, entonces $f$ es diferenciable en todos los puntos de ese conjunto (para la demostración, véase Cálculo II). Por tanto, las funciones construidas a partir de polinomios, exponenciales y logaritmos son diferenciables en los puntos interiores de su dominio.
:::

:::definizione{#piano-tangente titolo="Plano tangente"}
Sea $f$ diferenciable en $(x_0, y_0)$. El **plano tangente** a la gráfica de $f$ en el punto $(x_0, y_0, f(x_0, y_0))$ es el plano
$$
z = f(x_0, y_0) + f_x(x_0, y_0)\,(x - x_0) + f_y(x_0, y_0)\,(y - y_0) .
$$
Pasa por el punto de la gráfica y tiene en las direcciones de los ejes las mismas pendientes que la superficie, $f_x$ y $f_y$. Es el análogo de la recta tangente $y = f(x_0) + f'(x_0)\,(x - x_0)$ del tema de derivadas. Para $f(x, y) = x^2 + y^2$ en $(1, 2)$ se tiene $f(1, 2) = 5$, $f_x = 2x = 2$ y $f_y = 2y = 4$, por lo que el plano tangente es
$$
z = 5 + 2\,(x - 1) + 4\,(y - 2) = 2x + 4y - 5 .
$$
:::

:::teorema{#differenziale titolo="Diferencial y aproximación lineal"}
Sea $f$ diferenciable en $(x_0, y_0)$. La **diferencial** de $f$ en $(x_0, y_0)$ es
$$
df = f_x(x_0, y_0)\,dx + f_y(x_0, y_0)\,dy ,
$$
donde $dx$ y $dy$ son los incrementos de las variables. Para incrementos pequeños se puede utilizar la **aproximación lineal**
$$
f(x_0 + dx, y_0 + dy) \approx f(x_0, y_0) + f_x(x_0, y_0)\,dx + f_y(x_0, y_0)\,dy ,
$$
que se deduce de la definición de diferenciabilidad al despreciar el resto. El segundo miembro es la altura del plano tangente. Para $f(x, y) = x^2 + y^2$ con $(x_0, y_0) = (1, 2)$, $dx = 0{,}1$ y $dy = -0{,}1$ se tiene $df = 2 \cdot 0{,}1 + 4 \cdot (-0{,}1) = -0{,}2$, por lo que $f(1{,}1;\ 1{,}9) \approx 5 - 0{,}2 = 4{,}8$, frente al valor exacto $1{,}21 + 3{,}61 = 4{,}82$.
:::

## Derivada a lo largo de una curva

::::teorema{#derivata-lungo-curva titolo="Derivada a lo largo de una curva"}
Sea $f$ diferenciable en todos los puntos de un conjunto abierto $A$ y sean $x(t)$, $y(t)$ dos funciones derivables en un intervalo $I$, con $(x(t), y(t)) \in A$ para todo $t \in I$. Entonces la función de una variable $g(t) = f(x(t), y(t))$ es derivable en $I$ y
$$
g'(t) = f_x(x(t), y(t))\,x'(t) + f_y(x(t), y(t))\,y'(t) .
$$
Al variar $t$, el punto $(x(t), y(t))$ describe una curva en el plano y $g(t)$ es el valor de $f$ a lo largo de la curva. El segundo miembro es el **producto escalar** del gradiente $\nabla f$ por el vector velocidad $(x'(t), y'(t))$, es decir, la suma de los productos de las componentes correspondientes. Para $f(x, y) = x^2 y$ a lo largo de la curva $x(t) = t$, $y(t) = t^2$ se obtiene $g'(t) = 2xy \cdot 1 + x^2 \cdot 2t = 2t^3 + 2t^3 = 4t^3$, el mismo resultado que al derivar directamente $g(t) = t^4$.

:::dimostrazione
La idea es aplicar la definición de diferenciabilidad con los incrementos de las dos variables que produce un incremento $s$ de $t$. Se fijan $t \in I$ y $s \neq 0$ y se toman $h = x(t + s) - x(t)$ y $k = y(t + s) - y(t)$. Por la diferenciabilidad de $f$ en $(x(t), y(t))$ se tiene
$$
\frac{g(t + s) - g(t)}{s} = f_x\,\frac{h}{s} + f_y\,\frac{k}{s} + \frac{R(h, k)}{s} ,
$$
con las derivadas parciales calculadas en $(x(t), y(t))$. Cuando $s \to 0$, los cocientes $\dfrac{h}{s}$ y $\dfrac{k}{s}$ tienden a $x'(t)$ e $y'(t)$, respectivamente, por la definición de derivada. Queda por demostrar que el último término tiende a $0$. Cuando $(h, k) \neq (0, 0)$, se escribe como
$$
\frac{R(h, k)}{s} = \frac{R(h, k)}{\sqrt{h^2 + k^2}} \cdot \frac{\sqrt{h^2 + k^2}}{s} .
$$
Las funciones $x$ e $y$ son derivables y, por tanto, continuas, de modo que $(h, k) \to (0, 0)$ y el primer factor tiende a $0$. El valor absoluto del segundo factor es $\sqrt{\left( \dfrac{h}{s} \right)^2 + \left( \dfrac{k}{s} \right)^2}$, que tiende al número finito $\sqrt{x'(t)^2 + y'(t)^2}$. Por tanto, el producto tiende a $0$. Cuando $(h, k) = (0, 0)$, el resto es nulo porque $g(t + s) = g(t)$. Se sigue que el cociente incremental de $g$ tiende a $f_x\,x'(t) + f_y\,y'(t)$.
:::
::::

:::teorema{#gradiente-curve-di-livello titolo="Gradiente y curvas de nivel"}
Sea $f$ diferenciable en un conjunto abierto y sea $(x(t), y(t))$ una curva derivable contenida en la curva de nivel $f(x, y) = k$. Entonces en cada punto de la curva se cumple
$$
f_x\,x'(t) + f_y\,y'(t) = 0 ,
$$
es decir, el gradiente es perpendicular al vector velocidad, que es tangente a la curva de nivel. En efecto, a lo largo de la curva se tiene $g(t) = f(x(t), y(t)) = k$ para todo $t$, por lo que $g'(t) = 0$ y la fórmula de la derivada a lo largo de una curva da la igualdad. Para $f(x, y) = x^2 + y^2$, en el punto $(1, 1)$ de la circunferencia $x^2 + y^2 = 2$, el gradiente es $(2, 2)$, que tiene la dirección del radio y es perpendicular a la recta tangente $x + y = 2$. La misma igualdad permite obtener la pendiente de las curvas de nivel y es el punto de partida para estudiar la relación marginal de sustitución, que en estas fórmulas se denota por SMS, y el método de los multiplicadores de Lagrange del tema de máximos y mínimos libres y condicionados.

::grafico{curve="1.4142*cos(t),1.4142*sin(t),0,6.29" vettori="1,1,3,3,∇f" segmenti="-0.5,2.5,2.5,-0.5" punti="1,1,pieno" xmin=-2 xmax=4 ymin=-2 ymax=4 uguale=1 legenda="x^2 + y^2 = 2" titolo="El gradiente de $f(x, y) = x^2 + y^2$ en $(1, 1)$ es $(2, 2)$ y es perpendicular a la recta tangente $x + y = 2$ (de trazo discontinuo) a la curva de nivel $x^2 + y^2 = 2$"}

:::

## Funciones de producción y de utilidad

:::definizione{#cobb-douglas titolo="Función de Cobb-Douglas"}
Una **función de producción** $Q(K, L)$ indica la cantidad que produce una empresa que emplea una cantidad $K$ de capital y una cantidad $L$ de trabajo, con $K > 0$ y $L > 0$. La **función de Cobb-Douglas** es
$$
Q(K, L) = A\,K^{a} L^{b},
\qquad
A > 0, \quad a > 0, \quad b > 0 .
$$
La producción es positiva y aumenta al aumentar cualquiera de los dos factores porque las funciones potencia de exponente positivo son crecientes. Con $Q(K, L) = 2\,K^{\frac{1}{2}} L^{\frac{1}{2}}$, por ejemplo, $9$ unidades de capital y $4$ de trabajo producen $Q(9, 4) = 2 \cdot 3 \cdot 2 = 12$ unidades. La misma expresión $U(x, y) = x^{a} y^{b}$ se utiliza como **función de utilidad** de un consumidor que adquiere las cantidades $x$ e $y$ de dos bienes.
:::

:::definizione{#produttivita-marginali titolo="Productividades marginales"}
Las derivadas parciales $Q_K$ y $Q_L$ se denominan **productividades marginales** del capital y del trabajo. Según la aproximación lineal, $Q_L$ es aproximadamente el aumento de la producción que se obtiene al añadir una unidad de trabajo y mantener constante el capital. Para la función de Cobb-Douglas se tiene
$$
Q_K = a\,A\,K^{a - 1} L^{b} = \frac{a\,Q}{K},
\qquad
Q_L = b\,A\,K^{a} L^{b - 1} = \frac{b\,Q}{L} .
$$
Con $Q(K, L) = 2\,K^{\frac{1}{2}} L^{\frac{1}{2}}$ en $(9, 4)$ se tiene $Q_K = \dfrac{1}{2} \cdot \dfrac{12}{9} = \dfrac{2}{3}$ y $Q_L = \dfrac{1}{2} \cdot \dfrac{12}{4} = \dfrac{3}{2}$. Si $a < 1$, la productividad marginal del capital disminuye al aumentar $K$ porque $Q_{KK} = a(a - 1)\,A\,K^{a - 2} L^{b} < 0$. Se habla entonces de productividad marginal decreciente. De manera análoga, en las funciones de utilidad, las derivadas $U_x$ y $U_y$ son las **utilidades marginales** de los dos bienes.
:::

:::definizione{#isoquanti-indifferenza titolo="Isocuantas y curvas de indiferencia"}
Las curvas de nivel de una función de producción se denominan **isocuantas**. La isocuanta $Q(K, L) = Q_0$ está formada por las combinaciones de capital y trabajo que permiten producir la misma cantidad $Q_0$. Las curvas de nivel de una función de utilidad se denominan **curvas de indiferencia** porque al consumidor le resulta indiferente elegir entre cestas de bienes que le proporcionan la misma utilidad. Para $Q(K, L) = 2\,K^{\frac{1}{2}} L^{\frac{1}{2}}$, la isocuanta $Q = 12$ viene dada por $\sqrt{KL} = 6$, es decir, $K = \dfrac{36}{L}$, una rama decreciente de hipérbola.

::grafico{f="36/x+0*sqrt(x);18-2.25*x" punti="4,9,pieno" xmin=-2 xmax=18 ymin=-2 ymax=18 nomi="L,K" legenda="K = \dfrac{36}{L};K = 18 - \dfrac{9}{4}\,L" titolo="La isocuanta $Q = 12$ de $Q(K, L) = 2\,K^{\frac{1}{2}} L^{\frac{1}{2}}$ y su recta tangente en el punto $(L, K) = (4, 9)$, de pendiente $-\dfrac{9}{4}$"}

:::

:::teorema{#saggio-marginale-sostituzione titolo="Relación marginal de sustitución"}
Sea $Q(K, L)$ diferenciable con $Q_K \neq 0$ y supongamos que la isocuanta que pasa por el punto $(K, L)$ es la gráfica de una función derivable $K(L)$. Entonces la pendiente de la isocuanta es
$$
K'(L) = -\frac{Q_L}{Q_K} .
$$
El número $\mathrm{SMS} = \dfrac{Q_L}{Q_K}$ se denomina **relación marginal de sustitución** técnica e indica aproximadamente la cantidad de capital que se puede retirar al añadir una unidad de trabajo y mantener constante la producción. La fórmula se obtiene al aplicar la regla de derivación a lo largo de una curva a la curva $L \mapsto (K(L), L)$. A lo largo de la isocuanta se tiene $Q(K(L), L) = Q_0$, por lo que al derivar respecto de $L$ se obtiene $Q_K\,K'(L) + Q_L = 0$. Para la función de Cobb-Douglas se tiene $\mathrm{SMS} = \dfrac{b\,Q / L}{a\,Q / K} = \dfrac{b}{a} \cdot \dfrac{K}{L}$. Con $Q(K, L) = 2\,K^{\frac{1}{2}} L^{\frac{1}{2}}$ en $(9, 4)$ se obtiene $\mathrm{SMS} = \dfrac{9}{4}$, la pendiente de la tangente de la figura cambiada de signo. De forma análoga, para una función de utilidad $U(x, y)$, la relación marginal de sustitución entre los dos bienes es $\dfrac{U_x}{U_y}$.
:::

## Funciones homogéneas y rendimientos de escala

:::definizione{#funzioni-omogenee titolo="Funciones homogéneas"}
Sea $D$ un conjunto del plano tal que, si $(x, y) \in D$ y $t > 0$, también se cumple $(tx, ty) \in D$. Un ejemplo es el cuadrante $x > 0$, $y > 0$. La función $f : D \to \mathbb{R}$ es **homogénea de grado** $r$ si
$$
f(tx, ty) = t^{r} f(x, y) \qquad \text{para todo } (x, y) \in D \text{ y todo } t > 0 .
$$
Al multiplicar ambas variables por $t$, el valor de la función se multiplica por $t^{r}$. El polinomio $x^2 + 3xy$ es homogéneo de grado $2$ porque $(tx)^2 + 3\,(tx)(ty) = t^2 (x^2 + 3xy)$. El polinomio $x^2 + y$ no es homogéneo porque sus términos tienen grados distintos y, en efecto, $f(t, t) = t^2 + t$ no es de la forma $t^{r} f(1, 1) = 2\,t^{r}$. La función de Cobb-Douglas es homogénea de grado $a + b$ porque
$$
A\,(tK)^{a} (tL)^{b} = t^{a + b} A\,K^{a} L^{b} .
$$

::grafico{f="36/x+0*sqrt(x);144/x+0*sqrt(x)" segmenti="0,0,8,18" punti="4,9,pieno;8,18,pieno" xmin=-2 xmax=18 ymin=-3 ymax=24 nomi="L,K" legenda="Q = 12;Q = 24" titolo="Para $Q(K, L) = 2\,K^{\frac{1}{2}} L^{\frac{1}{2}}$, homogénea de grado $1$, al duplicar los factores de $(L, K) = (4, 9)$ a $(8, 18)$ se pasa de la isocuanta $Q = 12$ a la isocuanta $Q = 24$"}

:::

:::definizione{#rendimenti-di-scala titolo="Rendimientos de escala"}
Sea la función de producción $Q(K, L)$ homogénea de grado $r > 0$. Al multiplicar los dos factores por $t > 1$, la producción se multiplica por $t^{r}$. Los **rendimientos de escala** se clasifican según el grado de homogeneidad.

- Son **crecientes** si $r > 1$ porque en ese caso $t^{r} > t$ y la producción aumenta en mayor proporción que los factores.
- Son **constantes** si $r = 1$ porque la producción aumenta en la misma proporción que los factores.
- Son **decrecientes** si $r < 1$ porque $t^{r} < t$.

En la función de Cobb-Douglas, los rendimientos dependen de la suma de los exponentes $a + b$. La función $Q(K, L) = 5\,K^{\frac{1}{3}} L^{\frac{1}{2}}$ tiene grado $\dfrac{1}{3} + \dfrac{1}{2} = \dfrac{5}{6} < 1$ y, por tanto, presenta rendimientos decrecientes. Al duplicar el capital y el trabajo, la producción se multiplica por $2^{\frac{5}{6}} \approx 1{,}78$.
:::

::::teorema{#teorema-di-eulero titolo="Teorema de Euler"}
Sea $f$ diferenciable y homogénea de grado $r$ en un conjunto abierto $D$ como el de la definición de función homogénea. Entonces, para todo $(x, y) \in D$ se tiene
$$
x\,f_x(x, y) + y\,f_y(x, y) = r\,f(x, y) .
$$
Para $f(x, y) = x^2 + 3xy$, de grado $2$, se tiene $x\,(2x + 3y) + y \cdot 3x = 2x^2 + 6xy = 2\,f(x, y)$. En economía, para una función de producción con rendimientos constantes se cumple $r = 1$ y $K\,Q_K + L\,Q_L = Q$. Por tanto, si se remunera cada factor según su productividad marginal, las remuneraciones de los dos factores suman exactamente el producto total. Con $Q(K, L) = 2\,K^{\frac{1}{2}} L^{\frac{1}{2}}$ en $(9, 4)$ se obtiene $9 \cdot \dfrac{2}{3} + 4 \cdot \dfrac{3}{2} = 6 + 6 = 12 = Q(9, 4)$.

:::dimostrazione
La idea es derivar respecto de $t$ ambos miembros de la igualdad que define la homogeneidad. Se fija $(x, y) \in D$ y se define $g(t) = f(tx, ty)$ para $t > 0$. Por homogeneidad, $g(t) = t^{r} f(x, y)$, por lo que $g'(t) = r\,t^{r - 1} f(x, y)$. Por otro lado, $g$ es el valor de $f$ a lo largo de la curva $(tx, ty)$, cuyo vector velocidad es $(x, y)$. Por la fórmula de la derivada a lo largo de una curva se tiene
$$
g'(t) = f_x(tx, ty)\,x + f_y(tx, ty)\,y .
$$
Las dos expresiones de $g'(t)$ son iguales para todo $t > 0$. Para $t = 1$ se obtiene $x\,f_x(x, y) + y\,f_y(x, y) = r\,f(x, y)$.
:::
::::
