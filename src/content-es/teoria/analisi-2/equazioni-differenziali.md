---
titolo: Ecuaciones diferenciales
sommario: Qué son las ecuaciones diferenciales y el problema de Cauchy, y cuáles son los métodos de resolución para las ecuaciones de primer orden y para las de segundo orden con coeficientes constantes.
---

## Ecuaciones diferenciales y problema de Cauchy

:::definizione{#equazione-differenziale titolo="Ecuación diferencial, orden y solución"}
Una **ecuación diferencial** es una ecuación cuya incógnita es una *función* $y(x)$ y en la que aparecen una o varias derivadas de $y$. El **orden** de la ecuación es el mayor de los órdenes de las derivadas que aparecen en ella. La ecuación $y' = 2y$ es de orden $1$ y $y'' + y = 0$ es de orden $2$. Una **solución** (o integral) en un intervalo $I$ es una función $y : I \to \mathbb{R}$, derivable en $I$ tantas veces como exija el orden, que al sustituirse en la ecuación la convierte en una identidad para todo $x \in I$. Para comprobar que una función es solución se calculan sus derivadas y se sustituyen en la ecuación.
:::

:::esempio{titolo="Comprobación de una solución"}
$y = e^{3x}$ es solución de $y' = 3y$ en $\mathbb{R}$, puesto que $y' = 3e^{3x} = 3y$. También $y = C e^{3x}$ es solución para *toda* constante $C \in \mathbb{R}$, ya que $y' = 3Ce^{3x} = 3y$.
:::

:::definizione{#integrale-generale titolo="Solución general y solución particular"}
La **solución general** de una ecuación diferencial es la familia de *todas* sus soluciones. Para las ecuaciones de orden $n$ que se tratan en este capítulo depende de $n$ constantes arbitrarias. Una **solución particular** es la solución concreta que se obtiene al asignar un valor a cada constante. La solución general de $y' = 3y$ es $y = Ce^{3x}$ con $C \in \mathbb{R}$. Para $C = 1$ se obtiene la solución particular $y = e^{3x}$.
:::

:::definizione{#problema-di-cauchy titolo="Problema de Cauchy"}
Un **problema de Cauchy** para una ecuación de primer orden es el sistema
$$
\begin{cases}
y' = f(x, y) \\[4pt]
y(x_0) = y_0
\end{cases}
$$
formado por la ecuación y una **condición inicial**. La condición inicial permite seleccionar, entre las infinitas soluciones de la familia general, aquella cuya gráfica pasa por el punto $(x_0, y_0)$. Se sustituyen $x_0$ y $y_0$ en la solución general y se despeja la constante.
:::

:::esempio{titolo="Resolución de un problema de Cauchy"}
Para el problema $y' = 3y$ con $y(0) = 2$, la solución general es $y = Ce^{3x}$. Al imponer la condición inicial se obtiene $y(0) = C = 2$, por lo que la **solución** es $y = 2e^{3x}$.

::grafico{f="2*exp(3*x);exp(3*x);-exp(3*x)" punti="0,2,pieno" xmin=-2 xmax=1.2 ymin=-4 ymax=6 titolo="Tres soluciones de $y' = 3y$: $y = 2e^{3x}$ en color, $y = e^{3x}$ de trazos y $y = -e^{3x}$ en rojo. La condición $y(0) = 2$ selecciona la solución que pasa por $(0, 2)$"}

:::

## Existencia y unicidad local

:::teorema{#esistenza-unicita titolo="Existencia y unicidad local"}
Sea $f(x, y)$ una función definida en un rectángulo abierto del plano que contiene el punto $(x_0, y_0)$. Si $f$ y la derivada parcial $\dfrac{\partial f}{\partial y}$ son continuas en el rectángulo, entonces el problema de Cauchy $y' = f(x, y)$ con $y(x_0) = y_0$ tiene **una y solo una solución**, definida en un entorno de $x_0$. El teorema garantiza que el problema está bien planteado antes de efectuar cualquier cálculo. El adjetivo *local* indica que la existencia de la solución está garantizada *solo* cerca de $x_0$. El intervalo maximal en el que está definida puede ser más pequeño que aquel en el que está definida $f$, como se ve en los ejercicios sobre el intervalo de existencia. La demostración requiere el estudio de las sucesiones de funciones y se deja para cursos posteriores.
:::

:::attenzione
Sin la continuidad de $\dfrac{\partial f}{\partial y}$, la unicidad **puede no cumplirse**. El problema de Cauchy $y' = 2\sqrt{|y|}$ con $y(0) = 0$ tiene *al menos dos* soluciones en $\mathbb{R}$, la función nula $y \equiv 0$ y la función $y = x\,|x|$, para la cual $y' = 2|x| = 2\sqrt{|y|}$. La función $f(x, y) = 2\sqrt{|y|}$ es continua, pero su derivada parcial respecto de $y$ no está acotada cerca de $y = 0$, por lo que la hipótesis del teorema **no se cumple**.

::grafico{f="x*abs(x);0" punti="0,0,pieno" xmin=-2 xmax=2 ymin=-2.5 ymax=2.5 titolo="Dos soluciones del problema $y' = 2\sqrt{|y|}$, $y(0) = 0$: $y = x|x|$ en color y $y = 0$ de trazos, ambas pasan por el origen"}

:::

## Ecuaciones de variables separables

:::definizione{#variabili-separabili titolo="Ecuación de variables separables"}
Una ecuación de primer orden es **de variables separables** si se puede escribir en la forma
$$
y' = g(x)\, h(y)
$$
con $g$ continua en un intervalo y $h$ de clase $C^1$. El segundo miembro es el **producto** de una función que depende *solo* de $x$ y de otra que depende solo de $y$. La ecuación $y' = x y^2$ es de variables separables con $g(x) = x$ y $h(y) = y^2$, mientras que $y' = x + y$ no lo es.
:::

::::teorema{#metodo-di-separazione titolo="Método de separación de variables"}
Para la ecuación $y' = g(x)\,h(y)$ se cumplen las siguientes propiedades.

- Si $h(\bar{y}) = 0$, la función constante $y \equiv \bar{y}$ es **solución**.
- En las regiones en las que $h(y) \neq 0$, las soluciones satisfacen
$$
H(y(x)) = G(x) + C ,
$$
donde $H$ es una primitiva de $\dfrac{1}{h}$ y $G$ es una primitiva de $g$. De esta igualdad se despeja $y(x)$.

En la práctica, se escribe $\dfrac{dy}{h(y)} = g(x)\,dx$ y se integran los dos miembros, cada uno respecto de su variable. Las **soluciones constantes** deben buscarse *por separado*, ya que la división por $h(y)$ las excluye.

:::dimostrazione
La función constante $y \equiv \bar{y}$ tiene derivada nula y, puesto que $h(\bar{y}) = 0$, el segundo miembro también es nulo, por lo que se satisface la ecuación. Sea ahora $y$ una solución con $h(y(x)) \neq 0$ en un intervalo. Al dividir la ecuación por $h(y(x))$ se obtiene
$$
\frac{y'(x)}{h(y(x))} = g(x) .
$$
Por la **regla de la cadena**, el primer miembro es la derivada de $H(y(x))$, dado que $\dfrac{d}{dx} H(y(x)) = H'(y(x))\, y'(x) = \dfrac{y'(x)}{h(y(x))}$. Por tanto, $H(y(x))$ y $G(x)$ tienen la misma derivada en el intervalo, de modo que **difieren en una constante**.
:::
::::

:::esempio{titolo="Separación de variables con solución constante"}
$y' = -2xy$. La función nula $y \equiv 0$ es **solución**. Para $y \neq 0$ se separan las variables:
$$
\int \frac{dy}{y} = \int (-2x)\, dx
\quad\implies\quad
\ln |y| = -x^2 + c
\quad\implies\quad
y = C e^{-x^2}
$$
con $C = \pm e^{c} \neq 0$. El valor $C = 0$ permite recuperar la solución nula, por lo que la **solución general** es $y = Ce^{-x^2}$ con $C \in \mathbb{R}$.

::grafico{f="exp(-x*x)" xmin=-3 xmax=3 ymin=-0.3 ymax=1.3 titolo="La solución con $C = 1$, es decir, $y = e^{-x^2}$"}

:::

:::osservazione
El **intervalo de existencia** de la solución de un problema de Cauchy es el mayor intervalo que contiene a $x_0$ en el que la función hallada es derivable y satisface la ecuación. Puede estar acotado *incluso* cuando $f$ está definida en todo el plano. El problema $y' = 1 + y^2$ con $y(0) = 0$ tiene como solución $y = \tan x$. La solución está definida en $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$, el intervalo que contiene a $0$ en el que la tangente es derivable, y en los extremos tiende a infinito.

::grafico{f="tan(x)+0*sqrt(2.4674-x*x)" asintoti="x=-1.5708;x=1.5708" punti="0,0,pieno" xmin=-3 xmax=3 ymin=-5 ymax=5 titolo="La solución $y = \tan x$ del problema $y' = 1 + y^2$, $y(0) = 0$, está definida solo en $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$, aunque la ecuación tiene sentido en todo el plano"}

:::

## Ecuaciones lineales de primer orden

:::definizione{#lineari-primo-ordine titolo="Ecuación lineal de primer orden"}
Una ecuación de primer orden es **lineal** si se puede escribir en la forma
$$
y' + a(x)\, y = b(x)
$$
con $a$ y $b$ continuas en un intervalo $I$. Si $b \equiv 0$, la ecuación se denomina **homogénea**. La ecuación $y' + a(x)\,y = 0$ es la **homogénea asociada**. La incógnita y su derivada aparecen en *primer grado*. La ecuación $y' + x y = e^x$ es lineal y $y' = y^2$ no lo es.
:::

::::teorema{#fattore-integrante titolo="Fórmula de resolución mediante el factor integrante"}
Sea $A(x)$ una primitiva de $a(x)$ en $I$. La solución general de la ecuación $y' + a(x)\,y = b(x)$ es
$$
y(x) = e^{-A(x)} \left( C + \int b(x)\, e^{A(x)}\, dx \right), \qquad C \in \mathbb{R},
$$
donde la integral representa una primitiva de $b(x)\,e^{A(x)}$. Todas las soluciones están definidas en *todo* $I$. En la práctica, se multiplica la ecuación por el **factor integrante** $e^{A(x)}$, se reconoce en el primer miembro la derivada de $e^{A(x)} y$ y se integra.

:::dimostrazione
El factor integrante $e^{A(x)}$ nunca se anula, por lo que al multiplicar por él se obtiene una **ecuación equivalente**. Por la **regla de derivación del producto**,
$$
\left( e^{A(x)}\, y \right)' = e^{A(x)} y' + a(x)\, e^{A(x)} y = e^{A(x)} \bigl( y' + a(x)\, y \bigr),
$$
por lo que la ecuación equivale a
$$
\left( e^{A(x)}\, y \right)' = e^{A(x)}\, b(x) .
$$
Dos primitivas de la misma función en un intervalo difieren en una constante, por lo que $e^{A(x)} y = \displaystyle\int b(x)\, e^{A(x)}\, dx + C$. Al dividir por $e^{A(x)}$ se obtiene la fórmula. Todos los pasos son equivalencias, por lo que la fórmula proporciona **todas y solo** las soluciones.
:::
::::

:::teorema{#struttura-primo-ordine titolo="Estructura de la solución general"}
La solución general de $y' + a(x)\,y = b(x)$ es
$$
y = C e^{-A(x)} + y_p(x) ,
$$
donde $Ce^{-A(x)}$ es la **solución general de la homogénea asociada** y para $y_p$ se toma *cualquier* **solución particular** de la ecuación completa. Esta estructura se observa en la fórmula de resolución al separar el término que contiene la constante $C$ del término que contiene la primitiva. La misma estructura es válida para toda ecuación lineal, sea cual sea su orden, y se retoma para el segundo orden.
:::

:::esempio
$y' + y = x$. Aquí $a(x) = 1$, por lo que $A(x) = x$ y el factor integrante es $e^{x}$:
$$
\left( e^{x} y \right)' = x e^{x}
\quad\implies\quad
e^{x} y = (x - 1)e^{x} + C
\quad\implies\quad
y = x - 1 + Ce^{-x} ,
$$
donde la primitiva de $xe^{x}$ se calcula **por partes**. El término $Ce^{-x}$ es solución de la homogénea asociada y el término $x - 1$ es una **solución particular** de la ecuación completa.

::grafico{f="x-1;x-1+3*exp(-x);x-1-3*exp(-x)" xmin=-1.5 xmax=6 ymin=-5 ymax=6 titolo="Soluciones de $y' + y = x$: la solución particular $y = x - 1$ en color y las correspondientes a $C = 3$ (de trazos) y $C = -3$ (en rojo). Cuando $x \to +\infty$, el término $Ce^{-x}$ tiende a $0$ y las gráficas se acercan a la recta"}

:::

## Ecuaciones de Bernoulli

:::teorema{#bernoulli titolo="Ecuación de Bernoulli"}
Una **ecuación de Bernoulli** tiene la forma
$$
y' + a(x)\, y = b(x)\, y^{\alpha}
$$
con $a$, $b$ continuas y $\alpha \in \mathbb{R}$, $\alpha \neq 0$, $\alpha \neq 1$ (para $\alpha = 0$ la ecuación es lineal y para $\alpha = 1$ es lineal homogénea). Si $\alpha > 0$, la función nula $y \equiv 0$ es **solución**. En las regiones en las que $y \neq 0$ (con $y > 0$ si $\alpha$ no es entero), la sustitución
$$
z = y^{1 - \alpha}
$$
transforma la ecuación en la **ecuación lineal**
$$
z' + (1 - \alpha)\, a(x)\, z = (1 - \alpha)\, b(x) .
$$
En efecto, al dividir la ecuación inicial por $y^{\alpha}$ se obtiene $y^{-\alpha} y' + a(x)\, y^{1-\alpha} = b(x)$ y, puesto que $z' = (1 - \alpha)\, y^{-\alpha} y'$, al multiplicar por $1 - \alpha$ se obtiene la ecuación lineal anterior. Se resuelve la ecuación lineal mediante el factor integrante y se despeja $y$ a partir de la sustitución.
:::

:::esempio
$y' - y = -y^2$, ecuación de Bernoulli con $\alpha = 2$. Las constantes $y \equiv 0$ y $y \equiv 1$ son **soluciones**. Para $y \neq 0$, la sustitución $z = y^{-1}$ da $z' + z = 1$, ecuación lineal con solución general $z = 1 + Ce^{-x}$, por lo que
$$
y = \frac{1}{1 + Ce^{-x}} .
$$
Para $C = 0$ se recupera la **solución constante** $y \equiv 1$.

::grafico{f="1/(1+exp(-x));1;1/(1-0.5*exp(-x))+0*sqrt(x+0.6931)" xmin=-5 xmax=5 ymin=-0.5 ymax=3 titolo="Soluciones de $y' - y = -y^2$: $C = 1$ en color y $C = -\dfrac{1}{2}$ en rojo. Cuando $x \to +\infty$, ambas se acercan a la solución constante $y = 1$ (de trazos), una por debajo y otra por encima"}

:::

## Ecuaciones homogéneas de segundo orden con coeficientes constantes

:::definizione{#secondo-ordine-omogenea titolo="Ecuación de segundo orden con coeficientes constantes"}
Una **ecuación lineal de segundo orden con coeficientes constantes** tiene la forma
$$
y'' + a\, y' + b\, y = f(x)
$$
con $a, b \in \mathbb{R}$ y $f$ continua en un intervalo $I$. Si $f \equiv 0$, la ecuación se denomina **homogénea**. La ecuación $y'' + a\, y' + b\, y = 0$ es la homogénea asociada. Estas ecuaciones describen los sistemas oscilantes de la física, como el muelle con rozamiento y el circuito eléctrico, en los que $f$ representa la excitación externa.
:::

::::teorema{#equazione-caratteristica titolo="Ecuación característica"}
A la ecuación homogénea $y'' + a y' + b y = 0$ se le asocia la **ecuación característica**
$$
r^2 + a r + b = 0 ,
$$
que se obtiene buscando soluciones de la forma $y = e^{rx}$. Si se toma $\Delta = a^2 - 4b$, la solución general depende del *tipo de raíces*:

- si $\Delta > 0$, las raíces $r_1 \neq r_2$ son reales distintas y $y = C_1 e^{r_1 x} + C_2 e^{r_2 x}$;
- si $\Delta = 0$, la raíz $r$ es real doble y $y = (C_1 + C_2\, x)\, e^{r x}$;
- si $\Delta < 0$, las raíces son complejas conjugadas $\lambda \pm i\mu$ con $\mu > 0$ y $y = e^{\lambda x} \bigl( C_1 \cos(\mu x) + C_2 \sin(\mu x) \bigr)$;

en todos los casos, $C_1, C_2 \in \mathbb{R}$ son constantes arbitrarias.

:::dimostrazione
Al sustituir $y = e^{rx}$ en la ecuación se obtiene $(r^2 + ar + b)\, e^{rx} = 0$ y, puesto que $e^{rx} > 0$, la función $e^{rx}$ es solución *si y solo si* $r$ es **raíz de la ecuación característica**. Para $\Delta > 0$ se obtienen así las dos soluciones no proporcionales $e^{r_1 x}$ y $e^{r_2 x}$. Para $\Delta = 0$ la raíz doble es $r = -\dfrac{a}{2}$ y $x e^{rx}$ también es solución. Al sustituir se obtiene $(r^2 + ar + b)\, x e^{rx} + (2r + a)\, e^{rx} = 0$, donde $r^2 + ar + b = 0$ porque $r$ es raíz y $2r + a = 0$ por la elección de $r$. Para $\Delta < 0$ las raíces son $\lambda \pm i\mu$ y por la **fórmula de Euler**
$$
e^{(\lambda + i\mu)x} = e^{\lambda x} \bigl( \cos(\mu x) + i \sin(\mu x) \bigr) ;
$$
la parte real $e^{\lambda x}\cos(\mu x)$ y la parte imaginaria $e^{\lambda x}\sin(\mu x)$ son soluciones reales, ya que la ecuación tiene coeficientes reales. En todos los casos, las combinaciones $C_1 y_1 + C_2 y_2$ son soluciones por linealidad y, por el **teorema sobre la estructura del espacio de soluciones**, *no* hay otras.
:::
::::

:::teorema{#spazio-delle-soluzioni titolo="Estructura del espacio de soluciones"}
Las soluciones de la ecuación homogénea $y'' + ay' + by = 0$ forman un **espacio vectorial de dimensión** $2$. Si $y_1$ y $y_2$ son soluciones *no proporcionales*, toda solución se escribe de una y solo una forma como $C_1 y_1 + C_2 y_2$. La solución general de la ecuación completa $y'' + ay' + by = f(x)$ es
$$
y = C_1 y_1 + C_2 y_2 + y_p ,
$$
donde $y_p$ es una solución particular cualquiera de la ecuación completa. Por tanto, la resolución consta de **dos pasos**. Primero se obtiene la solución general de la homogénea mediante la ecuación característica y luego una solución particular mediante el método de los coeficientes indeterminados o la variación de las constantes. La demostración se basa en el teorema de existencia y unicidad para el segundo orden y se deja para cursos posteriores.
:::

:::esempio
Para $y'' - y = 0$, la ecuación característica $r^2 - 1 = 0$ tiene raíces $\pm 1$, por lo que $y = C_1 e^{x} + C_2 e^{-x}$. Para $y'' + 4y = 0$, la ecuación característica $r^2 + 4 = 0$ tiene raíces $\pm 2i$, por lo que $y = C_1 \cos(2x) + C_2 \sin(2x)$. Para $y'' + 2y' + 5y = 0$, la ecuación característica $r^2 + 2r + 5 = 0$ tiene raíces $-1 \pm 2i$, por lo que $y = e^{-x} \bigl( C_1 \cos(2x) + C_2 \sin(2x) \bigr)$.

::grafico{f="exp(-x)*cos(2*x);exp(-x);-exp(-x)" xmin=-0.5 xmax=5 ymin=-1.2 ymax=1.2 titolo="Para $y'' + 2y' + 5y = 0$ las raíces son $-1 \pm 2i$. La solución $y = e^{-x}\cos(2x)$ oscila entre $y = e^{-x}$ (de trazos) y $y = -e^{-x}$ (en rojo), con una amplitud que tiende a $0$"}

:::

## Ecuaciones no homogéneas y método de los coeficientes indeterminados

:::teorema{#somiglianza titolo="Método de los coeficientes indeterminados"}
Si el término independiente $f(x)$ de $y'' + ay' + by = f(x)$ tiene una de las formas de la tabla, la ecuación admite una **solución particular de la forma indicada**. Los coeficientes de la solución propuesta se determinan *sustituyéndola* en la ecuación e igualando los coeficientes de los términos correspondientes.

| $f(x)$ | solución propuesta $y_p$ |
| --- | --- |
| polinomio $p_n(x)$ de grado $n$ | polinomio $q_n(x)$ de grado $n$ |
| $A\, e^{\gamma x}$ | $a_0\, e^{\gamma x}$ |
| $A \cos(\omega x) + B \sin(\omega x)$ | $a_0 \cos(\omega x) + b_0 \sin(\omega x)$ |
| $p_n(x)\, e^{\gamma x}$ | $q_n(x)\, e^{\gamma x}$ |
| $e^{\gamma x} \bigl( A\cos(\omega x) + B\sin(\omega x) \bigr)$ | $e^{\gamma x} \bigl( a_0\cos(\omega x) + b_0\sin(\omega x) \bigr)$ |

**Regla de resonancia**: a cada fila se le asocia un número, es decir, $0$ para los polinomios, $\gamma$ para la exponencial, $\pm i\omega$ para el seno y el coseno, $\gamma \pm i\omega$ para los productos. Si este número es raíz de la ecuación característica, la solución propuesta en la tabla **debe multiplicarse por** $x$. Si es raíz *doble*, por $x^2$. Si $f$ es una suma de términos de distintas filas, se busca una solución particular para cada término y se suman los resultados, por la **linealidad** de la ecuación.
:::

:::esempio{titolo="Un caso de resonancia"}
$y'' + y = \cos x$. La ecuación característica $r^2 + 1 = 0$ tiene raíces $\pm i$, que coinciden con el número asociado a $\cos x$, por lo que la solución propuesta $a_0 \cos x + b_0 \sin x$ **debe multiplicarse por** $x$. Al sustituir $y_p = x\,(a_0 \cos x + b_0 \sin x)$ se obtiene $a_0 = 0$ y $b_0 = \dfrac{1}{2}$, por lo que $y_p = \dfrac{x \sin x}{2}$ y la **solución general** es
$$
y = C_1 \cos x + C_2 \sin x + \frac{x \sin x}{2} .
$$

::grafico{f="x*sin(x)/2" xmin=-25 xmax=25 ymin=-13 ymax=13 titolo="$y = \dfrac{x \sin x}{2}$: la amplitud de las oscilaciones crece al aumentar $|x|$ (resonancia)"}

:::

:::teorema{#variazione-delle-costanti titolo="Variación de las constantes"}
Sean $y_1$ y $y_2$ soluciones no proporcionales de la homogénea asociada y sea
$$
W(x) = y_1(x)\, y_2'(x) - y_1'(x)\, y_2(x)
$$
su **wronskiano**, que *no* se anula nunca. Una solución particular de $y'' + ay' + by = f(x)$ es
$$
y_p(x) = -\,y_1(x) \int \frac{y_2(x)\, f(x)}{W(x)}\, dx \;+\; y_2(x) \int \frac{y_1(x)\, f(x)}{W(x)}\, dx .
$$
El método se aplica a *toda* función $f$ continua, incluso si no figura en la tabla del método de los coeficientes indeterminados, por ejemplo, a $y'' + y = \dfrac{1}{\cos x}$. El nombre procede de la forma de la solución propuesta $y_p = c_1(x)\, y_1 + c_2(x)\, y_2$, en la que las constantes de la solución general de la homogénea se **sustituyen por funciones**. La fórmula se comprueba por sustitución directa en la ecuación.
:::

## Problema de Cauchy de segundo orden y ecuaciones de orden n

:::teorema{#cauchy-secondo-ordine titolo="Problema de Cauchy de segundo orden"}
El problema
$$
\begin{cases}
y'' + a\, y' + b\, y = f(x) \\[4pt]
y(x_0) = y_0 \\[4pt]
y'(x_0) = v_0
\end{cases}
$$
con $f$ continua en $I$ y $x_0 \in I$, tiene **una y solo una solución**, definida en *todo* $I$. Hay dos condiciones iniciales porque la solución general contiene **dos constantes**. Fijan en un mismo punto el valor de la función y el de su derivada, es decir, la posición y la velocidad en los modelos mecánicos. En la práctica, se escribe la solución general, se calcula su derivada, se imponen las dos condiciones y se resuelve el sistema lineal cuyas incógnitas son las constantes $C_1$ y $C_2$.
:::

:::esempio
Para el problema $y'' + y = 0$ con $y(0) = 0$ y $y'(0) = 1$, la solución general es $y = C_1 \cos x + C_2 \sin x$. De la primera condición se obtiene $y(0) = C_1 = 0$. Puesto que $y' = C_2 \cos x$, de la segunda condición se obtiene $y'(0) = C_2 = 1$. La **solución** es $y = \sin x$.

::grafico{f="sin(x);x;2*sin(x)" punti="0,0,pieno" xmin=-1 xmax=7 ymin=-2.5 ymax=2.5 titolo="La solución $y = \sin x$ (en color) parte de $y(0) = 0$ con pendiente $y'(0) = 1$, la de la recta de trazos $y = x$. Con $y'(0) = 2$ la solución es $y = 2\sin x$ (en rojo)"}

:::

:::teorema{#ordine-n titolo="Ecuaciones lineales de orden n con coeficientes constantes"}
Para la ecuación $y^{(n)} + a_{n-1}\, y^{(n-1)} + \cdots + a_1\, y' + a_0\, y = 0$ se sigue el *mismo esquema* que para el segundo orden. La ecuación característica es $r^n + a_{n-1} r^{n-1} + \cdots + a_1 r + a_0 = 0$ y las soluciones forman un **espacio vectorial de dimensión** $n$. Cada raíz real $r$ de **multiplicidad** $m$ proporciona las soluciones $e^{rx},\, x e^{rx},\, \dots,\, x^{m-1} e^{rx}$. Cada par de raíces complejas $\lambda \pm i\mu$ de multiplicidad $m$ proporciona $x^{k} e^{\lambda x} \cos(\mu x)$ y $x^{k} e^{\lambda x} \sin(\mu x)$ para $k = 0, \dots, m-1$. La solución general es la combinación lineal de las $n$ soluciones así obtenidas. Para $y''' - y'' = 0$, la ecuación característica $r^3 - r^2 = 0$ tiene la raíz doble $0$ y la raíz simple $1$, por lo que $y = C_1 + C_2\, x + C_3\, e^{x}$.
:::

## Sistemas lineales de ecuaciones diferenciales

:::definizione{#sistema-lineare-costante titolo="Sistema lineal homogéneo con coeficientes constantes"}
En el sistema $Y'=AY$, $Y(x)$ es el vector de las funciones incógnitas y $A$ es la matriz constante de los coeficientes. Para el problema de Cauchy se da el vector inicial $Y(x_0)=Y_0$. Si $Av=\lambda v$, con $v\neq 0$, entonces $Y(x)=e^{\lambda(x-x_0)}v$ es una solución, ya que derivar el factor exponencial equivale a multiplicar el vector $v$ por $A$.
:::

:::teorema{#sistema-per-diagonalizzazione titolo="Resolución de un sistema lineal mediante diagonalización"}
Si $A=PDP^{-1}$ con $D=\operatorname{diag}(\lambda_1,\dots,\lambda_n)$, las columnas de $P$ forman una base de vectores propios. Al hacer $Z=P^{-1}Y$ se obtiene $Z'=DZ$, por lo que cada coordenada satisface $z_i'=\lambda_i z_i$. Con $Z_0=P^{-1}Y_0$, la solución se obtiene a partir de $z_i(x)=e^{\lambda_i(x-x_0)}(Z_0)_i$ y $Y(x)=PZ(x)$. Las coordenadas iniciales deben expresarse en la base de vectores propios antes de aplicar las exponenciales.
:::

:::esempio{titolo="Condiciones iniciales arbitrarias en dos dimensiones"}
Para $A=\begin{pmatrix}3&1\\1&3\end{pmatrix}$, los vectores propios $(1,1)$ y $(1,-1)$ tienen valores propios $4$ y $2$. Si $Y(0)=(a,b)$, se escribe
$$
(a,b)=\frac{a+b}{2}(1,1)+\frac{a-b}{2}(1,-1).
$$
Al multiplicar las dos componentes por las exponenciales correspondientes se obtiene
$$
Y(x)=\frac{a+b}{2}e^{4x}(1,1)+\frac{a-b}{2}e^{2x}(1,-1).
$$
:::

## Exponencial de una matriz

:::definizione{#esponenziale-di-matrice titolo="Exponencial de una matriz"}
Para una matriz cuadrada $A$ se define
$$
e^{tA}=I+tA+\frac{t^2A^2}{2!}+\cdots.
$$
La serie converge para todo $t\in\mathbb R$. Al derivarla término a término se obtiene $(e^{tA})'=Ae^{tA}$, con $e^{0A}=I$. Por tanto, la solución del problema de Cauchy es $Y(x)=e^{(x-x_0)A}Y_0$. Las columnas de $e^{tA}$ se obtienen resolviendo el sistema con los vectores de la base canónica como condiciones iniciales.
:::

:::teorema{#calcolo-esponenziale-matrice titolo="Cálculo de la exponencial de una matriz"}
Si $A=PDP^{-1}$ con $D$ diagonal, para todo $k\ge 0$ se cumple $A^k=PD^kP^{-1}$. Al sustituir en la serie se obtiene
$$
e^{tA}=P\,\operatorname{diag}(e^{t\lambda_1},\dots,e^{t\lambda_n})\,P^{-1}.
$$
Si $A=\lambda I+N$ y $N^2=0$, los dos sumandos conmutan y la serie de $e^{tN}$ termina en $I+tN$. Por tanto, $e^{tA}=e^{t\lambda}(I+tN)$, incluso cuando no existe una base de vectores propios.
:::
