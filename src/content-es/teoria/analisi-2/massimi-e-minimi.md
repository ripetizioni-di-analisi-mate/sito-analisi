---
titolo: Máximos y mínimos libres y condicionados
sommario: Dónde buscar los extremos de una función de varias variables, cómo clasificarlos mediante la matriz hessiana y cómo tratar los conjuntos compactos y las restricciones con los multiplicadores de Lagrange.
---

## Máximos y mínimos libres

:::definizione{#massimo-e-minimo titolo="Máximo y mínimo, locales y absolutos"}
Sea $f : A \to \mathbb{R}$ con $A \subseteq \mathbb{R}^2$ y sea $(x_0, y_0) \in A$.

- $(x_0, y_0)$ es un **punto de máximo absoluto** si $f(x, y) \leq f(x_0, y_0)$ para *todo* $(x, y) \in A$.
- $(x_0, y_0)$ es un **punto de máximo local** si existe $r > 0$ tal que $f(x, y) \leq f(x_0, y_0)$ para todo $(x, y) \in A$ con $\sqrt{(x - x_0)^2 + (y - y_0)^2} < r$.

Con las desigualdades opuestas se definen el mínimo absoluto y el mínimo local. Los máximos y mínimos se llaman **extremos**. Las definiciones son las mismas que en el caso de una variable, con el entorno circular en lugar del intervalo, y se extienden sin modificaciones a $\mathbb{R}^n$. Un extremo absoluto también es local. El recíproco *no* es cierto, por lo que las dos nociones requieren herramientas distintas, el cálculo diferencial para los extremos locales y una comparación de los valores en los puntos candidatos para los absolutos.
:::

:::esempio
$f(x, y) = x^2 + y^2$ tiene en $(0, 0)$ un **punto de mínimo absoluto**, puesto que $f(x, y) \geq 0 = f(0, 0)$ para todo $(x, y) \in \mathbb{R}^2$. La misma función **no tiene máximo**, porque a lo largo del eje $x$ se tiene $f(x, 0) = x^2 \to +\infty$.
:::

## Puntos críticos y teorema de Fermat

:::definizione{#punto-critico titolo="Punto crítico"}
Sea $f$ una función con derivadas parciales en $(x_0, y_0)$, punto interior del dominio. El punto $(x_0, y_0)$ es **crítico** (o **estacionario**) para $f$ si el gradiente se anula, es decir, si las dos condiciones se cumplen *simultáneamente*
$$
\begin{cases}
f_x(x_0, y_0) = 0 \\[4pt]
f_y(x_0, y_0) = 0
\end{cases}
$$
La búsqueda de los puntos críticos consiste en resolver este sistema de dos ecuaciones con dos incógnitas. En los puntos críticos el plano tangente a la gráfica es **horizontal**.
:::

::::teorema{#teorema-di-fermat titolo="Teorema de Fermat en varias variables"}
Sea $(x_0, y_0)$ un punto de extremo local de $f$, interior al dominio, y supongamos que $f$ tiene derivadas parciales en $(x_0, y_0)$. Entonces $(x_0, y_0)$ es un **punto crítico**
$$
\nabla f(x_0, y_0) = (0, 0) .
$$
El teorema indica que los extremos libres deben buscarse entre los **puntos críticos**, además de los posibles puntos interiores en los que $f$ no es derivable y de los puntos del borde del dominio. Para $f(x, y) = x^2 + y^2 - 4x$ el sistema $f_x = 2x - 4 = 0$, $f_y = 2y = 0$ tiene como *única* solución $(2, 0)$, por lo que cualquier posible extremo libre se encuentra en $(2, 0)$.

:::dimostrazione
Sea $(x_0, y_0)$ un punto de máximo local (para el mínimo se razona del mismo modo). La función de una variable $g(t) = f(t, y_0)$ está definida en un entorno de $t = x_0$, porque el punto es interior al dominio, y es derivable en $x_0$ con $g'(x_0) = f_x(x_0, y_0)$. Puesto que $f$ tiene un máximo local en $(x_0, y_0)$, la restricción $g$ tiene un máximo local en el punto interior $x_0$, por lo que, por el **teorema de Fermat en una variable**, $g'(x_0) = 0$, es decir, $f_x(x_0, y_0) = 0$. Aplicando el mismo argumento a $h(t) = f(x_0, t)$ se obtiene $f_y(x_0, y_0) = 0$.
:::
::::

:::richiamo{titolo="Teorema de Fermat en una variable"}
Si $x_0$ es un punto de extremo local de $g$, interior al dominio, y $g$ es derivable en $x_0$, entonces $g'(x_0) = 0$.
:::

:::definizione{#punto-di-sella titolo="Punto de silla"}
Un punto crítico que no es de extremo local se llama **punto de silla**. El nombre procede de la gráfica de $f(x, y) = x^2 - y^2$. El origen es un punto crítico, pero $f(x, 0) = x^2 > 0$ y $f(0, y) = -y^2 < 0$ para $x, y \neq 0$, por lo que en todo entorno del origen la función toma valores tanto mayores como menores que $f(0, 0) = 0$ y el origen **no es un extremo**. El teorema de Fermat proporciona una condición *necesaria* y no *suficiente*, por lo que, una vez hallados los puntos críticos, se necesita una herramienta para clasificarlos.

::grafico{area="abs(x);-abs(x);-2.5;2.5" segmenti="-2.3,-2.3,2.3,2.3;-2.3,2.3,2.3,-2.3" punti="0,0,pieno" etichette="1.3,0.3,f > 0;-2.1,0.3,f > 0;0.15,1.6,f < 0;0.15,-1.9,f < 0" xmin=-2.5 xmax=2.5 ymin=-2.3 ymax=2.3 uguale=1 titolo="$f(x, y) = x^2 - y^2$ es positiva en la región coloreada y negativa en el resto. En todo entorno del origen toma ambos signos"}

:::

## La matriz hessiana y la clasificación de los puntos críticos

:::definizione{#matrice-hessiana titolo="Matriz hessiana"}
Sea $f$ de clase $C^2$ en un abierto. La **matriz hessiana** de $f$ en $(x_0, y_0)$ es la matriz de las segundas derivadas
$$
H_f(x_0, y_0) =
\begin{pmatrix}
f_{xx}(x_0, y_0) & f_{xy}(x_0, y_0) \\[4pt]
f_{yx}(x_0, y_0) & f_{yy}(x_0, y_0)
\end{pmatrix} .
$$
Puesto que $f$ es de clase $C^2$, por el **teorema de Schwarz** las derivadas mixtas coinciden, por lo que la matriz es **simétrica**. La hessiana desempeña en dos variables el papel de la segunda derivada en una variable. Su signo, en el sentido que se define a continuación, permite clasificar los puntos críticos.
:::

:::definizione{#segno-matrice-simmetrica titolo="Signo de una matriz simétrica"}
Una matriz simétrica $H$ de orden $2$ se dice

- **definida positiva** si sus dos valores propios son positivos,
- **definida negativa** si sus dos valores propios son negativos,
- **indefinida** si tiene un valor propio positivo y otro negativo,
- semidefinida (caso degenerado) si *al menos un* valor propio es nulo, es decir, si $\det H = 0$.

Para una matriz de orden $2$ el signo se determina a partir del determinante y del primer elemento, *sin* calcular los valores propios. Puesto que $\det H$ es el producto de los valores propios, $\det H > 0$ significa que los valores propios tienen el mismo signo, dado por el signo de $f_{xx}$, mientras que $\det H < 0$ significa que tienen signos opuestos. En $n$ variables el mismo criterio utiliza los menores principales de la esquina superior izquierda (criterio de Sylvester) y se remite al curso de álgebra lineal.
:::

::::teorema{#criterio-della-hessiana titolo="Clasificación mediante la matriz hessiana"}
Sea $f$ de clase $C^2$ y sea $(x_0, y_0)$ un punto crítico con hessiana $H = H_f(x_0, y_0)$.

- Si $\det H > 0$ y $f_{xx}(x_0, y_0) > 0$, entonces $(x_0, y_0)$ es un **punto de mínimo local**.
- Si $\det H > 0$ y $f_{xx}(x_0, y_0) < 0$, entonces $(x_0, y_0)$ es un **punto de máximo local**.
- Si $\det H < 0$, entonces $(x_0, y_0)$ es un **punto de silla**.
- Si $\det H = 0$, el criterio *no* es concluyente y el punto debe estudiarse directamente.

Para aplicar el criterio en los cálculos se halla cada punto crítico resolviendo el sistema $\nabla f = (0, 0)$, se calculan las tres segundas derivadas en el punto y se examinan $\det H$ y $f_{xx}$.

:::dimostrazione
Cerca del punto crítico la diferencia $f(x_0 + h, y_0 + k) - f(x_0, y_0)$ tiene el signo de la forma cuadrática asociada a la hessiana. Sea
$$
q(h, k) = f_{xx}(x_0, y_0)\, h^2 + 2 f_{xy}(x_0, y_0)\, h k + f_{yy}(x_0, y_0)\, k^2 .
$$
En el punto crítico las primeras derivadas son nulas, por lo que la **fórmula de Taylor de segundo orden** da
$$
f(x_0 + h, y_0 + k) - f(x_0, y_0) = \frac{1}{2}\, q(h, k) + o\bigl(h^2 + k^2\bigr) \qquad \text{para } (h, k) \to (0, 0) .
$$
Sean $\lambda_1 \leq \lambda_2$ los valores propios de $H$. Por el álgebra lineal, una forma cuadrática satisface $\lambda_1 (h^2 + k^2) \leq q(h, k) \leq \lambda_2 (h^2 + k^2)$. Si $H$ es definida positiva, entonces $\lambda_1 > 0$ y
$$
f(x_0 + h, y_0 + k) - f(x_0, y_0) \geq \bigl(h^2 + k^2\bigr) \left( \frac{\lambda_1}{2} + \frac{o\bigl(h^2 + k^2\bigr)}{h^2 + k^2} \right) .
$$
El segundo factor tiende a $\dfrac{\lambda_1}{2} > 0$, por lo que, por la **conservación del signo**, es positivo en un entorno de $(0, 0)$. La diferencia es positiva para $(h, k) \neq (0, 0)$ suficientemente pequeño y el punto es de mínimo local. Si $H$ es definida negativa, se aplica el resultado a $-f$. Si $H$ es indefinida, sean $v_1$ y $v_2$ vectores propios de norma $1$ correspondientes a $\lambda_1 < 0$ y $\lambda_2 > 0$. A lo largo de las rectas que pasan por $(x_0, y_0)$ con las direcciones de $v_1$ y $v_2$ se tiene $q(t v_i) = \lambda_i t^2$, por lo que
$$
f\bigl((x_0, y_0) + t\, v_i\bigr) - f(x_0, y_0) = t^2 \left( \frac{\lambda_i}{2} + \frac{o(t^2)}{t^2} \right) ,
$$
que para $t$ pequeño y distinto de $0$ es negativa para $i = 1$ y positiva para $i = 2$. En todo entorno del punto la función toma valores tanto menores como mayores que $f(x_0, y_0)$, por lo que el punto es de silla.
:::
::::

:::esempio{titolo="Aplicación del criterio"}
$f(x, y) = x^2 + 3y^2 - 6y$. El sistema $f_x = 2x = 0$, $f_y = 6y - 6 = 0$ tiene como única solución $(0, 1)$. Las segundas derivadas son $f_{xx} = 2$, $f_{yy} = 6$, $f_{xy} = 0$, por lo que $\det H = 12 > 0$ y $f_{xx} = 2 > 0$. El punto $(0, 1)$ es **de mínimo local**, con $f(0, 1) = -3$.
:::

## Estudio directo del signo en el caso degenerado

:::osservazione{#caso-degenere titolo="Estudio directo del signo"}
Cuando $\det H = 0$ en el punto crítico, la clasificación se obtiene estudiando el signo de la diferencia
$$
f(x, y) - f(x_0, y_0)
$$
cerca del punto. Si la diferencia es $\geq 0$ en un entorno, el punto es **de mínimo local**. Si es $\leq 0$, es **de máximo local**. Si en *todo* entorno toma ambos signos, el punto es **de silla**. Para determinar el signo se utilizan dos técnicas, a menudo juntas, que consisten en reconocer una suma de cantidades no negativas (cuadrados, potencias pares) o en calcular la diferencia a lo largo de curvas que pasan por el punto (rectas, parábolas) en busca de signos distintos. Para $f(x, y) = x^2 + y^4$ el origen es un punto crítico con hessiana degenerada y, puesto que $f(x, y) \geq 0 = f(0, 0)$ en todas partes, el origen es un punto de mínimo absoluto.
:::

:::attenzione
A lo largo de las rectas el signo puede ser constante *incluso* en un punto de silla. Para $f(x, y) = (y - x^2)(y - 4x^2)$ el origen es un punto crítico con hessiana degenerada y la restricción a cada recta que pasa por el origen tiene un mínimo en $0$. En cambio, en la parábola $y = 2x^2$ se obtiene $f = -2x^4 < 0$, mientras que en el eje $y$ se obtiene $f = y^2 > 0$, por lo que el origen es un **punto de silla**. Un número finito de restricciones puede descartar el extremo, pero *no* basta nunca para demostrarlo. El extremo se demuestra con una estimación válida en todo un entorno.

::grafico{f="2*x^2" area="4*x^2;x^2;-1.2;1.2" segmenti="-0.6,-0.6,1.2,1.2" punti="0,0,pieno" xmin=-1.2 xmax=1.2 ymin=-0.6 ymax=3 titolo="$f(x, y) = (y - x^2)(y - 4x^2)$ es negativa entre las parábolas $y = x^2$ y $y = 4x^2$ (región coloreada). Cerca del origen toda recta, como $y = x$ (discontinua), queda fuera de la región, mientras que la parábola $y = 2x^2$ permanece dentro de ella"}

:::

## Extremos absolutos en conjuntos compactos

:::teorema{#weierstrass-in-piu-variabili titolo="Teorema de Weierstrass"}
Sea $K \subset \mathbb{R}^2$ un conjunto compacto, es decir, cerrado y acotado, y sea $f$ continua en $K$. Entonces $f$ tiene **máximo y mínimo absolutos** en $K$. El teorema garantiza que el problema tiene solución incluso *antes* de empezar los cálculos. En un rectángulo, un disco o un triángulo (con el borde) siempre existen los extremos absolutos de una función continua. El teorema se enuncia en $\mathbb{R}^n$ en el capítulo sobre funciones de varias variables. La demostración utiliza sucesiones en $\mathbb{R}^n$ y se omite.
:::

:::osservazione{#metodo-del-compatto titolo="Método para hallar los extremos absolutos en un compacto"}
Los extremos absolutos en $K$ se alcanzan en **puntos interiores** o en la **frontera**. En los puntos interiores de extremo se aplica el **teorema de Fermat**, por lo que hay tres tipos de candidatos

- los puntos críticos interiores a $K$,
- los posibles puntos interiores en los que $f$ no es derivable,
- los puntos de extremo de la restricción de $f$ a la frontera de $K$.

Se calculan los valores de $f$ en *todos* los candidatos y se comparan. El valor mayor es el máximo absoluto y el menor es el mínimo absoluto. En este método no hace falta la clasificación mediante la hessiana, ya que la comparación final de los valores lo determina todo. Incluso un punto de silla interior puede permanecer entre los candidatos sin dar lugar a errores.
:::

:::osservazione{#studio-della-frontiera titolo="Estudio de la frontera"}
La restricción de $f$ a la frontera es una función de una variable que se estudia con los métodos de Cálculo I. Las dos técnicas son la sustitución y la parametrización.

- **Sustitución**. En los tramos en los que la frontera es una gráfica, se despeja una variable en la ecuación del borde y se sustituye. En el segmento $y = 2$, $x \in [0, 3]$ se estudia $g(x) = f(x, 2)$ en $[0, 3]$. En la circunferencia $x^2 + y^2 = 1$ se puede sustituir $y^2 = 1 - x^2$ con $x \in [-1, 1]$, cuando $f$ depende de $y$ solo a través de $y^2$.
- **Parametrización**. Se describe el borde mediante un parámetro y se estudia la función compuesta. Para la circunferencia $x^2 + y^2 = r^2$ se toma $x = r\cos t$, $y = r\sin t$ con $t \in [0, 2\pi]$ y se estudia $g(t) = f(r\cos t, r\sin t)$.

Si la frontera consta de varios tramos, como los lados de un rectángulo o de un triángulo, cada tramo se estudia por separado y los **puntos de unión** (los vértices) deben incluirse entre los candidatos, porque son los extremos de los intervalos de las restricciones.
:::

:::esempio{titolo="Extremos absolutos en un cuadrado"}
$f(x, y) = xy$ en el cuadrado $K = [0, 1] \times [0, 1]$. La función es continua y $K$ es compacto, por lo que, por el **teorema de Weierstrass**, existen el máximo y el mínimo. El único punto crítico es el origen, que *no* es interior a $K$, por lo que los extremos están en la frontera. En los lados $x = 0$ e $y = 0$ se tiene $f = 0$. En el lado $x = 1$ la restricción es $g(y) = y$, creciente en $[0, 1]$, con valores de $0$ a $1$. En el lado $y = 1$ la restricción es $g(x) = x$, con los mismos valores. La comparación da un **máximo absoluto** de $1$ en $(1, 1)$ y un **mínimo absoluto** de $0$, que se alcanza en todos los puntos de los dos lados situados sobre los ejes.

::grafico{curve="(t+abs(t))/2,(abs(t)-t)/2,-1,1" area="1;0;0;1" punti="1,1,pieno,máximo 1" etichette="0.3,-0.27,mínimo 0" xmin=-0.4 xmax=1.6 ymin=-0.4 ymax=1.5 uguale=1 titolo="El cuadrado $K = [0, 1] \times [0, 1]$. La función $f(x, y) = xy$ tiene máximo $1$ en el vértice $(1, 1)$ y mínimo $0$ en los dos lados situados sobre los ejes (en color)"}

:::

## Extremos condicionados y multiplicadores de Lagrange

:::definizione{#estremo-vincolato titolo="Extremo condicionado"}
Sean $f$ y $g$ funciones de clase $C^1$ y sea $Z = \{ (x, y) : g(x, y) = 0 \}$ el conjunto de ceros de la restricción. Un punto $(x_0, y_0) \in Z$ es **de máximo condicionado** si $f(x_0, y_0) \geq f(x, y)$ para todo $(x, y) \in Z$ próximo a $(x_0, y_0)$. El mínimo se define de forma análoga. Se buscan, por tanto, los extremos de $f$ restringida a la curva de ecuación $g(x, y) = 0$. El teorema de Fermat **no se aplica**, porque los puntos de $Z$ no son interiores a $Z$. Hace falta una condición *necesaria* adecuada, que proporciona el **teorema de los multiplicadores de Lagrange**.
:::

::::teorema{#moltiplicatori-di-lagrange titolo="Teorema de los multiplicadores de Lagrange"}
Sean $f, g$ de clase $C^1$ y sea $(x_0, y_0)$ un punto de extremo condicionado de $f$ con la restricción $g(x, y) = 0$. Si $\nabla g(x_0, y_0) \neq (0, 0)$, entonces existe $\lambda \in \mathbb{R}$, llamado **multiplicador de Lagrange**, tal que
$$
\nabla f(x_0, y_0) = \lambda\, \nabla g(x_0, y_0) .
$$
En los puntos de extremo condicionado los dos gradientes son **paralelos**. Las curvas de nivel de $f$ son **tangentes** a la curva de la restricción, ya que si la cruzaran, el valor de $f$ a lo largo de la restricción seguiría creciendo.

:::dimostrazione
Puesto que $\nabla g(x_0, y_0) \neq (0, 0)$, una de las dos derivadas parciales de $g$ es distinta de cero. Sea $g_y(x_0, y_0) \neq 0$ (en el caso $g_x \neq 0$ se intercambian los papeles de las variables). Por el **teorema de Dini**, cerca de $(x_0, y_0)$ el conjunto $Z$ es la gráfica de una función $y = \varphi(x)$ de clase $C^1$ con $\varphi(x_0) = y_0$ y
$$
\varphi'(x_0) = -\frac{g_x(x_0, y_0)}{g_y(x_0, y_0)} .
$$
La función de una variable $h(x) = f(x, \varphi(x))$ tiene un extremo local en el punto interior $x_0$, por lo que, por el **teorema de Fermat** y la **regla de derivación de la función compuesta**,
$$
0 = h'(x_0) = f_x(x_0, y_0) + f_y(x_0, y_0)\, \varphi'(x_0)
= f_x(x_0, y_0) - f_y(x_0, y_0)\, \frac{g_x(x_0, y_0)}{g_y(x_0, y_0)} .
$$
Tomando $\lambda = \dfrac{f_y(x_0, y_0)}{g_y(x_0, y_0)}$, de la igualdad se deduce $f_x(x_0, y_0) = \lambda\, g_x(x_0, y_0)$ y de la definición de $\lambda$ se deduce $f_y(x_0, y_0) = \lambda\, g_y(x_0, y_0)$, es decir, la tesis.
:::
::::

:::richiamo{titolo="Teorema de Dini"}
Si $g$ es de clase $C^1$, $g(x_0, y_0) = 0$ y $g_y(x_0, y_0) \neq 0$, entonces cerca de $(x_0, y_0)$ el conjunto de ceros de $g$ es la gráfica de una función $y = \varphi(x)$ de clase $C^1$, con $\varphi'(x) = -\dfrac{g_x(x, \varphi(x))}{g_y(x, \varphi(x))}$.
:::

:::osservazione{#sistema-di-lagrange titolo="El sistema de Lagrange"}
El teorema transforma la búsqueda de los extremos condicionados en la resolución del **sistema de tres ecuaciones** con las tres incógnitas $x$, $y$, $\lambda$
$$
\begin{cases}
f_x(x, y) = \lambda\, g_x(x, y) \\[4pt]
f_y(x, y) = \lambda\, g_y(x, y) \\[4pt]
g(x, y) = 0
\end{cases}
$$
Las soluciones del sistema, junto con los posibles puntos de la restricción en los que $\nabla g = (0, 0)$, son los candidatos. Cuando la restricción es un conjunto compacto, por el **teorema de Weierstrass** el máximo y el mínimo existen y se hallan comparando los valores de $f$ en los candidatos. Cuando la restricción *no* es compacta, la existencia debe **justificarse por separado**, por ejemplo, estudiando el comportamiento de $f$ a lo largo de la restricción en el infinito. El valor de $\lambda$ solo sirve para resolver el sistema y, por lo general, no aparece en la respuesta.
:::

:::esempio{titolo="Máximo y mínimo en una circunferencia"}
Extremos de $f(x, y) = x + y$ con la restricción $g(x, y) = x^2 + y^2 - 2 = 0$. El gradiente $\nabla g = (2x, 2y)$ se anula *solo* en el origen, que no pertenece a la restricción, por lo que todos los candidatos satisfacen el sistema
$$
\begin{cases}
1 = 2\lambda x \\[4pt]
1 = 2\lambda y \\[4pt]
x^2 + y^2 = 2
\end{cases}
$$
De las dos primeras ecuaciones se obtiene $\lambda \neq 0$ y $x = y = \dfrac{1}{2\lambda}$. Sustituyendo en la tercera se obtiene $2x^2 = 2$, por lo que $x = \pm 1$. Los candidatos son $(1, 1)$ con $f = 2$ y $(-1, -1)$ con $f = -2$. Puesto que la circunferencia es compacta, el **máximo condicionado** es $2$ y el **mínimo condicionado** es $-2$.

::grafico{curve="sqrt(2)*cos(t),sqrt(2)*sin(t),0,6.29" segmenti="-0.4,2.4,2.4,-0.4;-2.2,2.2,2.2,-2.2;-2.4,0.4,0.4,-2.4" vettori="1,1,1.6,1.6,∇f" punti="1,1,pieno;-1,-1,pieno" etichette="1.65,0.55,x + y = 2;-2.45,-0.9,x + y = −2" xmin=-2.6 xmax=2.6 ymin=-2.5 ymax=2.5 uguale=1 titolo="La restricción $x^2 + y^2 = 2$ y las rectas de nivel $x + y = k$ para $k = -2, 0, 2$ (discontinuas). En el máximo $(1, 1)$ y en el mínimo $(-1, -1)$ la recta de nivel es tangente a la circunferencia y $\nabla f$ es ortogonal a ambas"}

:::

:::attenzione
La hipótesis $\nabla g \neq (0, 0)$ *no* se puede omitir. En la curva $g(x, y) = y^3 - x^2 = 0$ la función $f(x, y) = y$ tiene un **mínimo condicionado** en el origen, porque en la restricción $y = x^{\frac{2}{3}} \geq 0$. El sistema de Lagrange requiere $(0, 1) = \lambda\,(-2x, 3y^2)$, que en el origen se convierte en $(0, 1) = (0, 0)$ y no tiene solución. El sistema no detecta el punto porque $\nabla g(0, 0) = (0, 0)$. Los puntos de la restricción en los que se anula el gradiente de $g$ deben **añadirse a mano** a los candidatos.

::grafico{f="cbrt(x*x)" punti="0,0,pieno" xmin=-2 xmax=2 ymin=-0.6 ymax=2 titolo="La restricción $y^3 - x^2 = 0$, es decir, $y = \sqrt[3]{x^2}$. La función $f(x, y) = y$ tiene un mínimo condicionado en el origen, donde $\nabla g = (0, 0)$ y la curva tiene una cúspide"}

:::

## Dos restricciones en tres variables

:::teorema{#due-vincoli titolo="Multiplicadores con dos restricciones"}
Sean $f, g, h$ de clase $C^1$ en $\mathbb{R}^3$ y sea $(x_0, y_0, z_0)$ un punto de extremo de $f$ en el conjunto definido por las dos condiciones simultáneas
$$
\begin{cases}
g(x, y, z) = 0 \\[4pt]
h(x, y, z) = 0
\end{cases}
$$
que en general es una curva del espacio, intersección de dos superficies. Si $\nabla g$ y $\nabla h$ son **linealmente independientes** en el punto, entonces existen $\lambda, \mu \in \mathbb{R}$ tales que
$$
\nabla f(x_0, y_0, z_0) = \lambda\, \nabla g(x_0, y_0, z_0) + \mu\, \nabla h(x_0, y_0, z_0) .
$$
El sistema resultante tiene **cinco ecuaciones** con las cinco incógnitas $x$, $y$, $z$, $\lambda$, $\mu$. El caso típico es la intersección de una esfera con un plano. Cuando se puede despejar una variable en una de las restricciones, conviene sustituirla y reducir el problema a una sola restricción en dos variables.
:::

## Problemas geométricos de optimización

:::osservazione{#impostazione-problemi-geometrici titolo="Planteamiento de un problema geométrico"}
Un problema geométrico de optimización pide hallar la figura que maximiza o minimiza una magnitud (área, volumen, distancia, coste) bajo una condición dada. El planteamiento sigue *siempre* los mismos pasos.

- Se eligen las variables, es decir, las medidas que determinan la figura, con las limitaciones geométricas ($x > 0$ para una longitud).
- Se escriben la **función objetivo** que se ha de optimizar y la **ecuación de la restricción** que relaciona las variables.
- Se resuelve por sustitución, despejando una variable en la restricción para reducir el problema a una función de una variable, o mediante los multiplicadores de Lagrange. Con dos variables y una restricción en la que se puede despejar una variable, la sustitución suele ser más rápida.
- Se justifica que el extremo hallado es efectivamente absoluto mediante el teorema de Weierstrass si el dominio es compacto y, en caso contrario, mediante el estudio de la función objetivo en los extremos del dominio (por ejemplo, un volumen que tiende a $0$ en los bordes hace que el único punto crítico interior sea un máximo).

Para las distancias conviene optimizar el **cuadrado de la distancia**, que tiene los mismos puntos de extremo que la distancia y evita la raíz en los cálculos.
:::

:::esempio{titolo="Rectángulo de área máxima"}
Entre los rectángulos de perímetro $20$ se busca el de área máxima. Si $x$ e $y$ son las dimensiones, con $x, y > 0$, la restricción es $2x + 2y = 20$, es decir, $y = 10 - x$ con $x \in (0, 10)$, y la función objetivo se convierte en
$$
A(x) = x\,(10 - x) = 10x - x^2 .
$$
Puesto que $A'(x) = 10 - 2x$ se anula solo en $x = 5$, con $A$ creciente antes y decreciente después, el **máximo absoluto** en $(0, 10)$ es $A(5) = 25$, que alcanza el **cuadrado** de lado $5$. En los extremos del dominio el área tiende a $0$, lo que concuerda con el hecho de que el máximo sea interior.

::grafico{f="x*(10-x)" xmin=0 xmax=10 ymin=0 ymax=30 punti="5,25,pieno" nomi="x,A" legenda="A(x) = x(10 - x)" titolo="El área $A(x) = x(10 - x)$ de los rectángulos de perímetro $20$. El máximo está en el vértice, para $x = 5$"}

:::
