---
titolo: Superficies, flujos y teoremas de Gauss y Stokes
sommario: Superficies paramétricas regulares, vector normal y área, integrales de superficie y flujo de un campo, divergencia y rotacional, teorema de la divergencia y teorema de Stokes.
---

## Superficies paramétricas

:::definizione{#superficie-parametrica titolo="Superficie paramétrica"}
Una **superficie paramétrica** es una aplicación $\mathbf{r} : D \subseteq \mathbb{R}^2 \to \mathbb{R}^3$ de clase $C^1$,
$$
\mathbf{r}(u, v) = \bigl( x(u, v),\; y(u, v),\; z(u, v) \bigr), \qquad (u, v) \in D,
$$
donde $D$ es un conjunto cerrado y acotado, unión de un abierto conexo y su frontera. La imagen $\Sigma = \mathbf{r}(D)$ se llama **soporte** de la superficie. Una curva depende de un parámetro, por lo que su soporte es un objeto de una dimensión. Una superficie depende de dos parámetros y su soporte es un objeto de dos dimensiones en el espacio. Fijado $v = v_0$, la aplicación $u \mapsto \mathbf{r}(u, v_0)$ es una curva trazada sobre la superficie, llamada **línea coordenada**. Lo mismo ocurre al fijar $u = u_0$.
:::

:::esempio{titolo="Esfera y cilindro"}
La esfera con centro en el origen y radio $R$ se parametriza mediante las **coordenadas esféricas**
$$
\mathbf{r}(\varphi, \theta) = \bigl( R \sin\varphi \cos\theta,\; R \sin\varphi \sin\theta,\; R \cos\varphi \bigr),
\qquad (\varphi, \theta) \in [0, \pi] \times [0, 2\pi],
$$
donde $\varphi$ es la colatitud medida desde el eje $z$ y $\theta$ es la longitud. La superficie lateral del cilindro $x^2 + y^2 = R^2$ con $0 \leq z \leq h$ se parametriza mediante
$$
\mathbf{r}(\theta, t) = \bigl( R \cos\theta,\; R \sin\theta,\; t \bigr),
\qquad (\theta, t) \in [0, 2\pi] \times [0, h].
$$
Estas dos parametrizaciones aparecen en la mayoría de los ejercicios sobre áreas y flujos.

::grafico{xmin=-0.5 xmax=5.5 ymin=-0.6 ymax=7.3 nomi="φ,θ" area="6.2832;0;0;3.1416" segmenti="1.2,0,1.2,6.2832;0,2,3.1416,2;3.1416,0,3.1416,6.2832;0,6.2832,3.1416,6.2832" etichette="1.3,6.7,φ = φ₀;3.3,2.1,θ = θ₀" titolo="En el rectángulo de parámetros $[0, \pi] \times [0, 2\pi]$ de la esfera, el segmento $\varphi = \varphi_0$ se transforma en un paralelo y el segmento $\theta = \theta_0$ en un meridiano"}

:::

:::definizione{#superficie-regolare titolo="Superficie regular"}
Los vectores derivados de la parametrización son
$$
\mathbf{r}_u = \left( \frac{\partial x}{\partial u},\; \frac{\partial y}{\partial u},\; \frac{\partial z}{\partial u} \right),
\qquad
\mathbf{r}_v = \left( \frac{\partial x}{\partial v},\; \frac{\partial y}{\partial v},\; \frac{\partial z}{\partial v} \right).
$$
La superficie es **regular** si $\mathbf{r}$ es inyectiva en los puntos interiores de $D$ y si
$$
\mathbf{r}_u \wedge \mathbf{r}_v \neq \mathbf{0} \qquad \text{en los puntos interiores de } D.
$$
El vector $\mathbf{r}_u$ es tangente a la línea coordenada que se obtiene al fijar $v$, y el vector $\mathbf{r}_v$ a la que se obtiene al fijar $u$. La condición $\mathbf{r}_u \wedge \mathbf{r}_v \neq \mathbf{0}$ indica que los dos vectores tangentes *no* son paralelos, por lo que en cada punto interior la superficie posee un **plano tangente** bien definido, sin puntas ni aristas. Todas las fórmulas de este capítulo, desde la del área hasta la del flujo, se construyen con el vector $\mathbf{r}_u \wedge \mathbf{r}_v$, por lo que la regularidad es la hipótesis presente en todos los enunciados.
:::

:::esempio{titolo="Regularidad de la esfera"}
Para la esfera de radio $R$ se obtiene $\lVert \mathbf{r}_\varphi \wedge \mathbf{r}_\theta \rVert = R^2 \sin\varphi$, que se anula *solo* para $\varphi = 0$ y $\varphi = \pi$, es decir, en los dos polos, que son imágenes de puntos de la frontera del rectángulo de parámetros. En los puntos interiores **se cumple** la condición de regularidad.
:::

## Vector normal y plano tangente

:::definizione{#vettore-normale titolo="Vector normal"}
Sea $\Sigma$ una superficie regular y sea $P_0 = \mathbf{r}(u_0, v_0)$ el punto correspondiente a $(u_0, v_0)$, interior a $D$. El **vector normal** a $\Sigma$ en $P_0$ es
$$
\mathbf{N}(u_0, v_0) = \mathbf{r}_u(u_0, v_0) \wedge \mathbf{r}_v(u_0, v_0),
$$
y el **vector normal unitario** es $\mathbf{n} = \dfrac{\mathbf{N}}{\lVert \mathbf{N} \rVert}$. El producto vectorial es ortogonal a ambos factores, luego $\mathbf{N}$ es ortogonal a los dos vectores tangentes $\mathbf{r}_u$ y $\mathbf{r}_v$, por lo que es **ortogonal a la superficie** en $P_0$. El cálculo de $\mathbf{N}$ es el primer paso en casi todos los ejercicios, pues de su dirección se obtiene el plano tangente, de su norma el elemento de área y de su sentido la orientación en el cálculo de flujos.
:::

:::definizione{#piano-tangente titolo="Plano tangente a una superficie"}
El **plano tangente** a $\Sigma$ en $P_0 = (x_0, y_0, z_0)$ es el plano que pasa por $P_0$ y es ortogonal a $\mathbf{N} = (N_1, N_2, N_3)$, de ecuación
$$
N_1 (x - x_0) + N_2 (y - y_0) + N_3 (z - z_0) = 0 .
$$
El plano tangente contiene los vectores tangentes a *todas* las curvas trazadas sobre la superficie que pasan por $P_0$, por lo que aproxima la superficie cerca del punto del mismo modo que la recta tangente aproxima la gráfica de una función de una variable.
:::

:::esempio
Para $\mathbf{r}(u, v) = (u \cos v,\; u \sin v,\; 2v)$ en el punto $(u_0, v_0) = \left(1, \dfrac{\pi}{2}\right)$ se tiene $P_0 = (0, 1, \pi)$, $\mathbf{r}_u = (0, 1, 0)$, $\mathbf{r}_v = (-1, 0, 2)$, luego
$$
\mathbf{N} = \mathbf{r}_u \wedge \mathbf{r}_v = (2,\; 0,\; 1),
$$
y el **plano tangente** tiene por ecuación $2x + (z - \pi) = 0$, es decir, $2x + z = \pi$.
:::

:::definizione{#superficie-cartesiana titolo="Superficie cartesiana"}
La gráfica de una función $f : D \subseteq \mathbb{R}^2 \to \mathbb{R}$ de clase $C^1$ es una superficie, llamada **cartesiana**, con la parametrización
$$
\mathbf{r}(x, y) = \bigl( x,\; y,\; f(x, y) \bigr), \qquad (x, y) \in D .
$$
De $\mathbf{r}_x = (1, 0, f_x)$ y $\mathbf{r}_y = (0, 1, f_y)$ se obtiene
$$
\mathbf{N} = \mathbf{r}_x \wedge \mathbf{r}_y = \bigl( -f_x,\; -f_y,\; 1 \bigr),
\qquad
\lVert \mathbf{N} \rVert = \sqrt{1 + f_x^2 + f_y^2} .
$$
La tercera componente de $\mathbf{N}$ vale $1 > 0$, por lo que una superficie cartesiana es *siempre* **regular** y su vector normal **apunta hacia arriba**. El plano tangente resultante, $z = f(x_0, y_0) + f_x (x - x_0) + f_y (y - y_0)$, coincide con el plano tangente introducido en el capítulo sobre cálculo diferencial para las funciones diferenciables.

::grafico{xmin=-2 xmax=2.4 ymin=-0.6 ymax=2.8 uguale=1 nomi="x,z" f="2-x^2" vettori="0.7,1.51,1.4,2.01,N;0.7,1.51,1.2,0.81,rₓ" punti="0.7,1.51" titolo="Sección de la gráfica por el plano $y = 0$ para la función $f(x, y) = 2 - x^2$, con el vector tangente $\mathbf{r}_x$ y el vector normal $\mathbf{N}$, cuya tercera componente es $1$ y que apunta hacia arriba"}

:::

## Área de una superficie

:::definizione{#area-di-una-superficie titolo="Área de una superficie"}
El **área** de una superficie regular $\Sigma = \mathbf{r}(D)$ es
$$
\operatorname{Area}(\Sigma) = \iint_D \lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert \, du \, dv .
$$
La definición surge de la aproximación de la superficie mediante paralelogramos. Un rectángulo de lados $du$ y $dv$ en el plano de los parámetros se transforma, en una aproximación de primer orden, en el paralelogramo de lados $\mathbf{r}_u \, du$ y $\mathbf{r}_v \, dv$, cuya área es $\lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert \, du \, dv$ por la propiedad del producto vectorial. La cantidad $d\sigma = \lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert \, du \, dv$ se llama **elemento de área**. Por la fórmula del cambio de variables en las integrales dobles, el valor de la integral *no* depende de la parametrización elegida para la superficie.
:::

:::esempio{titolo="Área de la esfera"}
Para la esfera de radio $R$ se tiene $\lVert \mathbf{r}_\varphi \wedge \mathbf{r}_\theta \rVert = R^2 \sin\varphi$, luego
$$
\operatorname{Area} = \int_0^{2\pi} \! \int_0^{\pi} R^2 \sin\varphi \, d\varphi \, d\theta
= 2\pi R^2 \bigl[ -\cos\varphi \bigr]_0^{\pi} = 4\pi R^2 .
$$
:::

:::teorema{#area-superficie-cartesiana titolo="Área de una superficie cartesiana"}
Si $\Sigma$ es la gráfica de $f : D \to \mathbb{R}$ de clase $C^1$, entonces
$$
\operatorname{Area}(\Sigma) = \iint_D \sqrt{1 + f_x^2 + f_y^2} \; dx \, dy .
$$
La fórmula se deduce de la definición de área, puesto que para la parametrización cartesiana la norma del vector normal es $\sqrt{1 + f_x^2 + f_y^2}$. El factor bajo la raíz mide **cuánto se inclina la gráfica** respecto al plano $xy$. Donde $f$ es constante, la raíz vale $1$ y el área coincide con la de la proyección, mientras que donde la gráfica tiene una gran pendiente la raíz es grande.
:::

::::teorema{#area-superficie-di-rotazione titolo="Área de una superficie de revolución"}
Sea $\gamma$ la curva regular del semiplano $\{ x \geq 0,\, y = 0 \}$ de ecuaciones $x = g(t)$, $z = h(t)$ con $t \in [a, b]$, $g \geq 0$ y $g, h$ de clase $C^1$. La superficie que se obtiene al hacer girar $\gamma$ una vuelta completa alrededor del eje $z$ tiene área
$$
\operatorname{Area}(\Sigma) = 2\pi \int_a^b g(t) \, \sqrt{g'(t)^2 + h'(t)^2} \; dt .
$$
El área es la integral de la **longitud de la circunferencia** que describe cada punto de la curva, $2\pi g(t)$, respecto al elemento de longitud de la curva. La fórmula se aplica a conos, troncos de cono, paraboloides y casquetes esféricos sin repetir cada vez el cálculo del producto vectorial.

::grafico{xmin=-2.4 xmax=2.6 ymin=-0.4 ymax=3.4 uguale=1 nomi="x,z" curve="1+0.4*sin(2*t),t,0,3;-1-0.4*sin(2*t),t,0,3" segmenti="-1.2702,1.2,1.2702,1.2" punti="1.2702,1.2,pieno,P" etichette="0.35,1.32,g(t);1.15,2.6,γ" titolo="En la sección de una superficie de revolución por el plano $y = 0$, con $h(t) = t$, el punto $P = (g(t), h(t))$ de la curva $\gamma$ describe alrededor del eje $z$ una circunferencia de radio $g(t)$"}

:::dimostrazione
La superficie de revolución se parametriza mediante
$$
\mathbf{r}(t, \theta) = \bigl( g(t) \cos\theta,\; g(t) \sin\theta,\; h(t) \bigr),
\qquad (t, \theta) \in [a, b] \times [0, 2\pi].
$$
Los vectores derivados son $\mathbf{r}_t = (g' \cos\theta,\; g' \sin\theta,\; h')$ y $\mathbf{r}_\theta = (-g \sin\theta,\; g \cos\theta,\; 0)$, luego
$$
\mathbf{r}_t \wedge \mathbf{r}_\theta = \bigl( -g\, h' \cos\theta,\; -g\, h' \sin\theta,\; g\, g' \bigr),
\qquad
\lVert \mathbf{r}_t \wedge \mathbf{r}_\theta \rVert = g \sqrt{g'^2 + h'^2} .
$$
El integrando *no* depende de $\theta$, por lo que la integral doble de la definición de área se reduce al **producto** de $2\pi$ por la integral respecto de $t$, que es la fórmula del enunciado.
:::
::::

## Integrales de superficie de funciones escalares

:::definizione{#integrale-di-superficie titolo="Integral de superficie"}
Sea $\Sigma = \mathbf{r}(D)$ una superficie regular y sea $f : \Sigma \to \mathbb{R}$ una función continua. La **integral de superficie** de $f$ sobre $\Sigma$ es
$$
\iint_\Sigma f \, d\sigma = \iint_D f\bigl( \mathbf{r}(u, v) \bigr) \, \lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert \, du \, dv .
$$
El cálculo sigue siempre el mismo esquema. Se sustituye la parametrización en la función, se multiplica por la norma del vector normal y se integra sobre el dominio de los parámetros. Para $f = 1$ se recupera el área de la superficie. El valor no depende de la parametrización. Si $f$ es la densidad superficial de una lámina con la forma de $\Sigma$, la integral es la **masa** de la lámina. Con la misma integral se calculan baricentros y momentos de inercia de superficies materiales.
:::

:::esempio
Para $\Sigma$, porción del plano $z = 1 - x - y$ situada sobre el triángulo $T$ de vértices $(0,0)$, $(1,0)$, $(0,1)$, se tiene $d\sigma = \sqrt{1 + 1 + 1} \, dx \, dy = \sqrt{3} \, dx \, dy$, luego
$$
\iint_\Sigma z \, d\sigma = \sqrt{3} \iint_T (1 - x - y) \, dx \, dy = \frac{\sqrt{3}}{6} .
$$
:::

## Superficies orientadas y flujo

:::definizione{#superficie-orientata titolo="Superficie orientada"}
Una superficie regular $\Sigma$ está **orientada** cuando se ha elegido sobre ella un campo continuo de vectores normales unitarios $\mathbf{n}$. En cada punto hay dos vectores normales unitarios posibles, opuestos entre sí, por lo que una superficie orientable admite dos orientaciones. Una parametrización regular induce la orientación dada por
$$
\mathbf{n} = \frac{\mathbf{r}_u \wedge \mathbf{r}_v}{\lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert} .
$$
Para una superficie cerrada, es decir, una superficie que encierra una región acotada del espacio, como una esfera o el borde de un cubo, la orientación usual es la del **vector normal unitario exterior**, que apunta hacia fuera de la región encerrada. Para una superficie cartesiana la orientación inducida por la parametrización $\mathbf{r}(x,y) = (x, y, f(x,y))$ tiene tercera componente positiva y se denomina **orientación hacia arriba**.

::grafico{xmin=-2.2 xmax=2.8 ymin=-2 ymax=2.4 uguale=1 nomi="x,z" curve="1.5*cos(t),1.5*sin(t),0,6.29" vettori="0.964,1.149,1.607,1.915,n;0.964,1.149,0.321,0.383,−n" punti="0.964,1.149" titolo="Sección de una esfera por un plano que pasa por el centro. En cada punto hay dos vectores normales unitarios, opuestos entre sí. Para una superficie cerrada se elige $\mathbf{n}$, que apunta hacia fuera de la región encerrada"}

:::

:::osservazione
Existen **superficies no orientables**, en las que no es posible *ninguna* elección continua del vector normal unitario. El ejemplo clásico es la **banda de Möbius**, una tira cuyos extremos se pegan tras darle media vuelta y a lo largo de la cual el vector normal unitario, transportado de forma continua, vuelve al punto de partida con el sentido opuesto. Las superficies de los ejercicios, gráficas, esferas, cilindros y porciones de estas superficies, son todas orientables.
:::

:::definizione{#flusso titolo="Flujo de un campo vectorial"}
Sea $\Sigma$ una superficie regular orientada por el vector normal unitario $\mathbf{n}$ y sea $\mathbf{F} : A \subseteq \mathbb{R}^3 \to \mathbb{R}^3$ un campo vectorial continuo definido en un abierto que contiene a $\Sigma$. El **flujo** de $\mathbf{F}$ a través de $\Sigma$ es
$$
\Phi_\Sigma(\mathbf{F}) = \iint_\Sigma \mathbf{F} \cdot \mathbf{n} \; d\sigma
= \iint_D \mathbf{F}\bigl( \mathbf{r}(u, v) \bigr) \cdot \bigl( \mathbf{r}_u \wedge \mathbf{r}_v \bigr) \, du \, dv ,
$$
donde la segunda igualdad se cumple cuando la parametrización induce la orientación elegida. En caso contrario, el flujo **cambia de signo**. Al pasar de la primera expresión a la segunda, la norma $\lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert$ del elemento de área se simplifica con el denominador del vector unitario, por lo que en la práctica se integra el producto escalar del campo por el vector normal *no* normalizado. Si $\mathbf{F}$ es el campo de velocidades de un fluido, el flujo mide el volumen de fluido que atraviesa $\Sigma$ por unidad de tiempo, contado con signo positivo en el sentido de $\mathbf{n}$.
:::

:::teorema{#flusso-superficie-cartesiana titolo="Flujo a través de una superficie cartesiana"}
Si $\Sigma$ es la gráfica de $f : D \to \mathbb{R}$ de clase $C^1$ orientada hacia arriba y $\mathbf{F} = (F_1, F_2, F_3)$ es continuo, entonces
$$
\Phi_\Sigma(\mathbf{F}) = \iint_D \bigl( -F_1\, f_x - F_2\, f_y + F_3 \bigr) \, dx \, dy ,
$$
donde las componentes de $\mathbf{F}$ se evalúan en $(x, y, f(x, y))$. La fórmula se deduce de la definición de flujo, puesto que para la parametrización cartesiana el vector normal es $(-f_x, -f_y, 1)$. Reduce el flujo a través de una gráfica a una **integral doble sobre el dominio de la base**, sin escribir explícitamente la parametrización.
:::

## Divergencia y rotacional

:::definizione{#divergenza titolo="Divergencia"}
Sea $\mathbf{F} = (F_1, F_2, F_3)$ un campo vectorial de clase $C^1$ en un abierto $A \subseteq \mathbb{R}^3$. La **divergencia** de $\mathbf{F}$ es la función escalar
$$
\operatorname{div} \mathbf{F} = \frac{\partial F_1}{\partial x} + \frac{\partial F_2}{\partial y} + \frac{\partial F_3}{\partial z} .
$$
Un campo con divergencia idénticamente nula se llama **solenoidal**. El **teorema de la divergencia** da el significado geométrico de la divergencia. Su integral sobre una región es el flujo saliente a través del borde, por lo que $\operatorname{div} \mathbf{F}(P) > 0$ indica que de un entorno de $P$ sale más flujo del que entra. Para el campo radial $\mathbf{F}(x, y, z) = (x, y, z)$ se tiene $\operatorname{div} \mathbf{F} = 3$ en cada punto.

::grafico{xmin=-3.2 xmax=3.2 ymin=-3 ymax=3 uguale=1 curve="cos(t),sin(t),0,6.29" vettori="0.59,0.12,0.88,0.18;1,0.67,1.5,1;1.77,0.35,2.65,0.53;0.33,0.5,0.5,0.75;0.23,1.18,0.35,1.77;1,1.5,1.5,2.24;-0.12,0.59,-0.18,0.88;-0.67,1,-1,1.5;-0.35,1.77,-0.53,2.65;-0.5,0.33,-0.75,0.5;-1.18,0.23,-1.77,0.35;-1.5,1,-2.24,1.5;-0.59,-0.12,-0.88,-0.18;-1,-0.67,-1.5,-1;-1.77,-0.35,-2.65,-0.53;-0.33,-0.5,-0.5,-0.75;-0.23,-1.18,-0.35,-1.77;-1,-1.5,-1.5,-2.24;0.12,-0.59,0.18,-0.88;0.67,-1,1,-1.5;0.35,-1.77,0.53,-2.65;0.5,-0.33,0.75,-0.5;1.18,-0.23,1.77,-0.35;1.5,-1,2.24,-1.5" titolo="Campo radial $\mathbf{F}(x, y, z) = (x, y, z)$ en el plano $z = 0$. Las flechas salen de cada circunferencia centrada en el origen, en consonancia con $\operatorname{div} \mathbf{F} = 3 > 0$"}

:::

:::definizione{#rotore titolo="Rotacional"}
El **rotacional** de un campo $\mathbf{F} = (F_1, F_2, F_3)$ de clase $C^1$ es el campo vectorial
$$
\operatorname{rot} \mathbf{F} =
\left( \frac{\partial F_3}{\partial y} - \frac{\partial F_2}{\partial z},\;
\frac{\partial F_1}{\partial z} - \frac{\partial F_3}{\partial x},\;
\frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} \right),
$$
que se recuerda mediante el desarrollo formal del determinante
$$
\operatorname{rot} \mathbf{F} = \nabla \wedge \mathbf{F} =
\begin{vmatrix}
\mathbf{i} & \mathbf{j} & \mathbf{k} \\[4pt]
\dfrac{\partial}{\partial x} & \dfrac{\partial}{\partial y} & \dfrac{\partial}{\partial z} \\[6pt]
F_1 & F_2 & F_3
\end{vmatrix} .
$$
Un campo con rotacional idénticamente nulo se llama **irrotacional**. El **teorema de Stokes** da el significado del rotacional. El flujo del rotacional a través de una superficie es la circulación del campo a lo largo del borde, por lo que el rotacional mide la tendencia del campo a hacer girar localmente el fluido que lo sigue. Para el campo $\mathbf{F} = (-y, x, 0)$, que gira alrededor del eje $z$, se obtiene $\operatorname{rot} \mathbf{F} = (0, 0, 2)$, un vector dirigido a lo largo del eje de rotación.
:::

::::teorema{#proprieta-divergenza-rotore titolo="Propiedades de la divergencia y del rotacional"}
La divergencia y el rotacional son **lineales**. Además, para toda función $f$ de clase $C^2$ y todo campo $\mathbf{F}$ de clase $C^2$ en un abierto $A \subseteq \mathbb{R}^3$ se cumplen las identidades
$$
\operatorname{rot} \bigl( \nabla f \bigr) = \mathbf{0},
\qquad
\operatorname{div} \bigl( \operatorname{rot} \mathbf{F} \bigr) = 0 .
$$
La primera identidad indica que *todo* campo gradiente es **irrotacional**. Puesto que los campos conservativos son los campos gradiente, el cálculo del rotacional es la prueba preliminar que se utiliza en el capítulo sobre campos vectoriales para determinar si un campo es conservativo. La segunda indica que todo rotacional es **solenoidal**, por lo que un campo con divergencia no nula no es el rotacional de ningún campo $C^2$.

:::dimostrazione
Para la primera identidad, la primera componente de $\operatorname{rot}(\nabla f)$ es
$$
\frac{\partial}{\partial y} \frac{\partial f}{\partial z} - \frac{\partial}{\partial z} \frac{\partial f}{\partial y}
= f_{zy} - f_{yz} = 0 ,
$$
puesto que $f$ es de clase $C^2$ y se puede aplicar el **teorema de Schwarz**. Las otras dos componentes se anulan del mismo modo. Para la segunda identidad se calcula
$$
\operatorname{div} \bigl( \operatorname{rot} \mathbf{F} \bigr)
= \frac{\partial}{\partial x} \left( \frac{\partial F_3}{\partial y} - \frac{\partial F_2}{\partial z} \right)
+ \frac{\partial}{\partial y} \left( \frac{\partial F_1}{\partial z} - \frac{\partial F_3}{\partial x} \right)
+ \frac{\partial}{\partial z} \left( \frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} \right),
$$
y las seis derivadas segundas mixtas **se cancelan por pares**, de nuevo por el teorema de Schwarz.
:::
::::

:::richiamo{titolo="Teorema de Schwarz"}
Si $f$ es de clase $C^2$ en un abierto, entonces las derivadas segundas mixtas **coinciden**, es decir, $f_{xy} = f_{yx}$, y lo mismo ocurre para cada par de variables.
:::

:::attenzione
Un campo irrotacional *no* es necesariamente **conservativo**. El campo $\mathbf{F} = \left( \dfrac{-y}{x^2 + y^2},\, \dfrac{x}{x^2 + y^2},\, 0 \right)$ tiene rotacional nulo en su dominio, pero su circulación es $2\pi$ a lo largo de una circunferencia alrededor del eje $z$. La implicación recíproca requiere una hipótesis sobre el dominio y se remite al capítulo sobre campos vectoriales.
:::

## El teorema de la divergencia

:::definizione{#dominio-regolare titolo="Dominio regular del espacio"}
Un conjunto $V \subset \mathbb{R}^3$ cerrado y acotado es un **dominio regular** si su frontera $\partial V$ es la unión de un número finito de superficies regulares, orientadas mediante el vector normal unitario exterior $\mathbf{n}$, que apunta hacia fuera de $V$. Son dominios regulares la bola, el cubo, el cilindro sólido y las regiones comprendidas entre dos gráficas. En estos conjuntos se enuncia el teorema de la divergencia.
:::

::::teorema{#teorema-della-divergenza titolo="Teorema de la divergencia (Gauss)"}
Sea $V \subset \mathbb{R}^3$ un dominio regular con frontera $\partial V$ orientada mediante el vector normal unitario exterior, y sea $\mathbf{F}$ un campo vectorial de clase $C^1$ en un abierto que contiene a $V$. Entonces
$$
\iint_{\partial V} \mathbf{F} \cdot \mathbf{n} \; d\sigma
= \iiint_V \operatorname{div} \mathbf{F} \; dx \, dy \, dz .
$$
El teorema transforma un **flujo** en una **integral triple** y viceversa. En los ejercicios resulta útil cuando la superficie es cerrada y la divergencia es sencilla. El flujo del campo radial $\mathbf{F} = (x, y, z)$ saliente de una superficie cerrada *cualquiera* vale $3 \operatorname{Vol}(V)$ sin necesidad de parametrización alguna.

:::dimostrazione
Se demuestra la identidad para la tercera componente,
$$
\iint_{\partial V} F_3 \, \mathbf{k} \cdot \mathbf{n} \; d\sigma = \iiint_V \frac{\partial F_3}{\partial z} \, dx \, dy \, dz ,
$$
en el caso en que $V$ sea normal respecto al eje $z$, es decir,
$$
V = \bigl\{ (x, y, z) : (x, y) \in D,\; g(x, y) \leq z \leq h(x, y) \bigr\}
$$
con $g, h$ de clase $C^1$ en $D$. Por las fórmulas de reducción de las integrales triples, el segundo miembro es
$$
\iint_D \left( \int_{g(x,y)}^{h(x,y)} \frac{\partial F_3}{\partial z} \, dz \right) dx \, dy
= \iint_D \Bigl( F_3\bigl(x, y, h(x,y)\bigr) - F_3\bigl(x, y, g(x,y)\bigr) \Bigr) \, dx \, dy ,
$$
por el **teorema fundamental del cálculo** aplicado a la variable $z$. El primer miembro se descompone en las tres partes de la frontera. En la gráfica superior $z = h(x, y)$ el vector normal unitario exterior apunta hacia arriba, luego es paralelo a $(-h_x, -h_y, 1)$ y el flujo de $F_3 \mathbf{k}$ vale $\iint_D F_3(x, y, h(x,y)) \, dx \, dy$ por la fórmula del flujo a través de una superficie cartesiana. En la gráfica inferior $z = g(x, y)$ el vector normal unitario exterior apunta hacia abajo, por lo que el flujo vale $-\iint_D F_3(x, y, g(x,y)) \, dx \, dy$. En la superficie lateral, donde $(x, y)$ recorre la frontera de $D$, el vector normal unitario es horizontal, luego $\mathbf{k} \cdot \mathbf{n} = 0$ y la contribución es **nula**. La suma de las tres contribuciones **coincide con el segundo miembro**, lo que demuestra la identidad para la tercera componente. Si $V$ es normal también respecto a los ejes $x$ e $y$, las identidades análogas para $F_1$ y $F_2$ se demuestran del mismo modo y la suma de las tres da el teorema. Para un dominio regular cualquiera se descompone $V$ en un número finito de dominios normales. Los flujos a través de las superficies internas de corte se cancelan por pares, puesto que las dos partes adyacentes las atraviesan con vectores normales unitarios opuestos.
:::
::::

:::richiamo{titolo="Flujo a través de una superficie cartesiana"}
Si $\Sigma$ es la gráfica de $f$ sobre $D$ orientada hacia arriba, entonces $\Phi_\Sigma(\mathbf{F}) = \displaystyle\iint_D \bigl( -F_1 f_x - F_2 f_y + F_3 \bigr) \, dx \, dy$.
:::

:::osservazione
El teorema de la divergencia se aplica *también* a superficies no cerradas, **cerrándolas**. Si $\Sigma$ es una superficie con borde, se añade una **superficie auxiliar** $\Sigma'$ de modo que $\Sigma \cup \Sigma'$ encierre un dominio regular $V$. Entonces el flujo a través de $\Sigma$ es la integral de la divergencia sobre $V$ menos el flujo a través de $\Sigma'$, con las orientaciones exteriores. La técnica resulta útil cuando $\Sigma'$ es un disco plano, sobre el cual el flujo se calcula en pocas líneas.
:::

## El teorema de Stokes

:::definizione{#orientazione-coerente titolo="Orientación compatible de la superficie y el borde"}
Sea $\Sigma$ una superficie regular orientada por el vector unitario $\mathbf{n}$, cuyo borde $\partial\Sigma$ es una curva cerrada regular a trozos. El borde tiene una **orientación compatible** con $\Sigma$ si, para un observador orientado según $\mathbf{n}$ que recorre el borde en el sentido elegido, la superficie queda a su **izquierda**. Para una superficie cartesiana orientada hacia arriba, la orientación compatible del borde es la antihoraria vista desde arriba. La compatibilidad de las dos orientaciones es una hipótesis del teorema de Stokes, pues al invertir *una sola* de las dos cambia el signo de la igualdad.
:::

::::teorema{#teorema-di-stokes titolo="Teorema de Stokes (del rotacional)"}
Sea $\Sigma$ una superficie regular orientada con borde $\partial\Sigma$ de orientación compatible, y sea $\mathbf{F}$ un campo vectorial de clase $C^1$ en un abierto que contiene a $\Sigma$. Entonces
$$
\oint_{\partial\Sigma} \mathbf{F} \cdot d\mathbf{r}
= \iint_\Sigma \operatorname{rot} \mathbf{F} \cdot \mathbf{n} \; d\sigma .
$$
La **circulación** de un campo a lo largo de una curva cerrada en el espacio es el **flujo del rotacional** a través de una superficie orientada *cualquiera* que tenga esa curva como borde con orientación compatible. En los ejercicios se utiliza el teorema en ambos sentidos. Una circulación complicada se convierte en el flujo de un rotacional a menudo sencillo y se elige la superficie más conveniente entre las que tienen el mismo borde, normalmente una porción de plano.

:::dimostrazione
Para una superficie cartesiana $z = f(x, y)$ sobre un dominio $D$ del plano, al sustituir la parametrización del borde, la integral de línea a lo largo de $\partial\Sigma$ se reescribe como una integral de línea a lo largo de la frontera de $D$ en el plano $xy$. A esta última se le aplica el **teorema de Green** y un cálculo directo con la regla de la cadena muestra que el integrando obtenido coincide con $\operatorname{rot} \mathbf{F} \cdot (-f_x, -f_y, 1)$, es decir, con el integrando del flujo del rotacional. El caso general se obtiene descomponiendo la superficie en porciones cartesianas. A lo largo de los cortes internos las circulaciones se cancelan por pares, puesto que cada corte se recorre dos veces en sentidos opuestos. El desarrollo completo de los pasos solo requiere manipular derivadas, pero es largo y se remite a los textos de referencia del curso.
:::
::::

:::richiamo{titolo="Teorema de Green"}
Si $D \subset \mathbb{R}^2$ es un dominio regular con frontera $\partial D$ recorrida en sentido antihorario y $P, Q$ son de clase $C^1$ en un abierto que contiene a $D$, entonces
$$
\oint_{\partial D} P \, dx + Q \, dy = \iint_D \left( \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} \right) dx \, dy .
$$
:::

:::osservazione{#green-caso-particolare}
El teorema de Green es el **caso particular del teorema de Stokes** en el que la superficie es plana. Sea $\Sigma = D$ un dominio regular del plano $z = 0$ orientado mediante $\mathbf{n} = \mathbf{k}$, y sea $\mathbf{F} = (P, Q, 0)$ con $P$ y $Q$ independientes de $z$. El borde con orientación compatible es la frontera de $D$ recorrida en sentido antihorario, la circulación se reduce a $\oint_{\partial D} P \, dx + Q \, dy$ y el flujo del rotacional se reduce a
$$
\iint_D \operatorname{rot} \mathbf{F} \cdot \mathbf{k} \; d\sigma
= \iint_D \left( \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} \right) dx \, dy ,
$$
puesto que la tercera componente del rotacional de $(P, Q, 0)$ es $Q_x - P_y$. La igualdad de Stokes se convierte en la **fórmula de Green**.
:::

:::osservazione
El teorema de Stokes explica la relación entre campos irrotacionales y campos conservativos. Si $\operatorname{rot} \mathbf{F} = \mathbf{0}$ en un abierto en el que toda curva cerrada es el borde de una superficie contenida en el abierto, entonces *toda* circulación de $\mathbf{F}$ es nula, por lo que el campo es **conservativo**. La condición sobre el dominio y sus consecuencias se tratan en el capítulo sobre campos vectoriales.
:::
