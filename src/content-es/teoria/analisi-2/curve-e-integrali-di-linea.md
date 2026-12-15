---
titolo: Curvas e integrales de línea
sommario: Curvas paramétricas en el plano y en el espacio, regularidad y vector tangente, longitud y abscisa curvilínea, integrales de línea de primera y segunda especie con aplicaciones a la masa, el centro de masas y el trabajo.
---

## Curvas paramétricas

:::definizione{#curva-parametrica titolo="Curva paramétrica y traza"}
Una **curva paramétrica** es una función continua $\gamma : [a, b] \to \mathbb{R}^2$ (curva plana) o $\gamma : [a, b] \to \mathbb{R}^3$ (curva en el espacio). En componentes se escribe $\gamma(t) = (x(t), y(t))$ o $\gamma(t) = (x(t), y(t), z(t))$. La variable $t$ se denomina parámetro. La **traza** de $\gamma$ es la imagen $\gamma([a, b])$, es decir, el conjunto de los puntos recorridos. La curva es la *función* y se distingue del conjunto de puntos porque la parametrización también contiene el sentido y la ley con que se recorre la traza, y por ello dos curvas distintas pueden tener la misma traza. Todas las integrales de este capítulo se calculan a partir de una parametrización.
:::

:::esempio{titolo="Misma traza, parametrizaciones distintas"}
Las curvas
$$
\gamma(t) = (\cos t, \sin t), \quad t \in [0, 2\pi],
\qquad
\delta(t) = (\cos 2t, \sin 2t), \quad t \in [0, \pi],
$$
tienen la **misma traza**, la circunferencia unidad, recorrida en sentido antihorario a partir del punto $(1, 0)$. La segunda la recorre en la mitad de tiempo, por lo que su velocidad es el doble.

::grafico{xmin=-2.5 xmax=2.5 ymin=-1.5 ymax=2.5 uguale=1 curve="cos(t),sin(t),0,6.29" vettori="1,0,1,2,δ′(0);1,0,1,1,γ′(0)" punti="1,0" titolo="En el punto $(1, 0)$ de la circunferencia unidad, el vector velocidad de $\delta$ es el doble que el de $\gamma$"}

:::

:::definizione{#curva-semplice-chiusa titolo="Curvas simples y curvas cerradas"}
Una curva $\gamma : [a, b] \to \mathbb{R}^n$ es **cerrada** si $\gamma(a) = \gamma(b)$, es decir, si el punto final coincide con el inicial. Es **simple** si no pasa dos veces por el mismo punto, es decir, si $\gamma$ es inyectiva en $[a, b]$. Para una curva cerrada se exige la inyectividad en $[a, b)$, ya que la coincidencia de los extremos está prevista en la definición. La circunferencia $(\cos t, \sin t)$ en $[0, 2\pi]$ es cerrada y simple. Las curvas cerradas simples delimitan regiones del plano y aparecen en el capítulo sobre el teorema de Green.

::grafico{xmin=-5 xmax=5 ymin=-1.8 ymax=2.2 uguale=1 curve="-3.2+1.1*cos(t),1.1*sin(t),0,6.29;t-0.1,0.9*sin(2.5*t),-1,1;3.2+1.4*sin(t),1.1*sin(2*t),0,6.29" punti="-1.1,-0.539;0.9,0.539" etichette="-4.6,1.6,cerrada y simple;-1.7,1.6,no cerrada;1.8,1.6,cerrada, no simple" titolo="Una curva cerrada y simple, una curva no cerrada y una curva cerrada que pasa dos veces por el mismo punto"}

:::

:::osservazione
La gráfica de una función $f : [a, b] \to \mathbb{R}$ es la traza de la curva $\gamma(t) = (t, f(t))$, denominada **curva cartesiana**. Por tanto, todos los resultados sobre curvas paramétricas se aplican también a las gráficas. Para las curvas cartesianas, las fórmulas del capítulo adoptan una forma más sencilla, ya que $x'(t) = 1$.
:::

## Curvas regulares y vector tangente

:::definizione{#curva-regolare titolo="Curva regular"}
Una curva $\gamma : [a, b] \to \mathbb{R}^n$ es **regular** si es de clase $C^1$ y $\gamma'(t) \neq \mathbf{0}$ para *todo* $t \in (a, b)$, donde
$$
\gamma'(t) = (x'(t), y'(t)) \qquad \text{o} \qquad \gamma'(t) = (x'(t), y'(t), z'(t)).
$$
Si $\gamma(t)$ es la posición de un punto en el instante $t$, el vector $\gamma'(t)$ es su velocidad. La condición $\gamma'(t) \neq \mathbf{0}$ garantiza que en cada punto la curva tiene una dirección de avance bien definida y, por tanto, una recta tangente. Esta condición es la que permite construir las integrales de línea.
:::

:::definizione{#vettore-tangente titolo="Vector tangente y recta tangente"}
Sea $\gamma$ regular y sea $t_0 \in (a, b)$. El vector $\gamma'(t_0)$ se denomina **vector tangente** a $\gamma$ en $\gamma(t_0)$. El **vector tangente unitario** es
$$
T(t_0) = \frac{\gamma'(t_0)}{\lVert \gamma'(t_0) \rVert}.
$$
La **recta tangente** a la curva en el punto $\gamma(t_0)$ es la recta que pasa por $\gamma(t_0)$ con dirección $\gamma'(t_0)$, de ecuación paramétrica
$$
r(s) = \gamma(t_0) + s\, \gamma'(t_0), \qquad s \in \mathbb{R}.
$$
El vector tangente unitario indica la dirección y el sentido de recorrido. Aparece en la relación entre las dos especies de integrales de línea.

::grafico{xmin=-3 xmax=3.5 ymin=-1.5 ymax=2.2 uguale=1 curve="2*cos(t),sin(t),0,6.29;1.414-1.414*t,0.707+0.707*t,-1.2,1.6" vettori="1.414,0.707,0,1.414,γ′(t₀)" punti="1.414,0.707,pieno,γ(t₀)" titolo="La elipse $\gamma(t) = (2\cos t, \sin t)$ con el vector tangente y la recta tangente en el punto $\gamma(t_0)$, para $t_0 = \dfrac{\pi}{4}$"}

:::

:::esempio{titolo="La hélice circular"}
La curva $\gamma(t) = (\cos t, \sin t, t)$, $t \in [0, 2\pi]$, es la hélice circular. Su proyección sobre el plano $xy$ recorre la circunferencia unidad mientras que la altura crece linealmente. Puesto que
$$
\gamma'(t) = (-\sin t, \cos t, 1), \qquad \lVert \gamma'(t) \rVert = \sqrt{\sin^2 t + \cos^2 t + 1} = \sqrt{2},
$$
el vector tangente *no* se anula nunca, por lo que la curva es **regular**. La norma constante del vector velocidad hace de la hélice un ejemplo habitual en los ejercicios sobre longitudes e integrales de línea.
:::

:::definizione{#curva-regolare-a-tratti titolo="Curva regular a trozos"}
Una curva $\gamma : [a, b] \to \mathbb{R}^n$ continua es **regular a trozos** si existe una partición $a = t_0 < t_1 < \dots < t_k = b$ tal que la restricción de $\gamma$ a cada intervalo $[t_{i-1}, t_i]$ es regular. Son regulares a trozos las líneas poligonales, formadas por segmentos consecutivos, y las concatenaciones de arcos de curvas regulares. La longitud y las integrales de línea de una curva regular a trozos se calculan **sumando las contribuciones** de cada tramo. En los puntos de unión la curva puede tener un punto anguloso.
:::

:::esempio{titolo="Una cúspide"}
La curva $\gamma(t) = (t^2, t^3)$, $t \in [-1, 1]$, tiene derivada $\gamma'(t) = (2t, 3t^2)$, que se anula para $t = 0$. La curva **no es regular** en $[-1, 1]$, pero es **regular a trozos**, con la partición en los dos intervalos $[-1, 0]$ y $[0, 1]$. La traza presenta una cúspide en el origen. La curva llega al origen por la rama con $y < 0$ desplazándose hacia la izquierda, ya que $x'(t) = 2t < 0$ para $t < 0$, y sale por la rama con $y > 0$ desplazándose hacia la derecha, con una inversión del sentido de avance horizontal.

::grafico{xmin=-0.8 xmax=1.8 ymin=-1.2 ymax=1.2 uguale=1 curve="t^2,t^3,-1,1" vettori="0.72,-0.61,0.38,-0.18;0.72,0.61,1.06,1.05" punti="0,0;1,-1,pieno,γ(−1);1,1,pieno,γ(1)" titolo="En la curva $\gamma(t) = (t^2, t^3)$, la velocidad se anula para $t = 0$ y la traza tiene una cúspide en el origen"}

:::

:::attenzione
Que $\gamma'$ se anule en un punto *no* implica que la traza tenga allí un punto singular. Para la curva $\gamma(t) = (t^3, t^3)$, $t \in [-1, 1]$, se tiene $\gamma'(0) = (0, 0)$, pero su traza es el segmento de la recta $y = x$ entre $(-1, -1)$ y $(1, 1)$, sin puntos angulosos. El mismo segmento es la traza de la curva regular $\delta(t) = (t, t)$. La regularidad es una **propiedad de la parametrización** y no se atribuye a la traza.
:::

## Curvas equivalentes y orientación

:::definizione{#curve-equivalenti titolo="Curvas equivalentes"}
Dos curvas regulares $\gamma : [a, b] \to \mathbb{R}^n$ y $\delta : [c, d] \to \mathbb{R}^n$ son **equivalentes** si existe una función $\varphi : [c, d] \to [a, b]$ de clase $C^1$, biyectiva y con $\varphi'(u) \neq 0$ para todo $u$, tal que
$$
\delta(u) = \gamma(\varphi(u)) \qquad \text{para todo } u \in [c, d].
$$
La función $\varphi$ se denomina **cambio de parámetro** y la curva $\delta$ es una **reparametrización** de $\gamma$. Dos curvas equivalentes tienen la misma traza, recorrida según leyes distintas. Esta noción permite dar sentido a las integrales de línea. Las magnitudes geométricas y físicas del capítulo, como la longitud y la masa, *no* dependen de la parametrización elegida y es necesario comprobar esta independencia.
:::

:::definizione{#orientazione titolo="Orientación y curva opuesta"}
Puesto que $\varphi'$ es continua y no se anula nunca en un intervalo, su signo es constante. Si $\varphi' > 0$, las dos curvas equivalentes recorren la traza en el mismo sentido y se dice que tienen **la misma orientación**. Si $\varphi' < 0$, la recorren en sentidos opuestos. La **curva opuesta** a $\gamma : [a, b] \to \mathbb{R}^n$ es
$$
-\gamma(t) = \gamma(a + b - t), \qquad t \in [a, b],
$$
que recorre la misma traza desde el punto final hasta el inicial. La orientación es *irrelevante* para las integrales de primera especie y determina el signo de las de segunda especie.

::grafico{xmin=-1.8 xmax=1.8 ymin=-0.5 ymax=1.8 uguale=1 curve="cos(t),sin(t),0,3.1416" vettori="0.707,0.707,0,1.414,γ′;0.707,0.707,1.414,0,(−γ)′" punti="1,0,pieno,γ(a);-1,0,pieno,γ(b)" titolo="Una curva y su opuesta con la misma traza y vectores tangentes de sentidos opuestos"}

:::

## Longitud de una curva

:::definizione{#lunghezza-di-una-curva titolo="Longitud de una curva"}
Sea $\gamma : [a, b] \to \mathbb{R}^n$ una curva. A cada partición $a = t_0 < t_1 < \dots < t_k = b$ se asocia la poligonal de vértices $\gamma(t_0), \gamma(t_1), \dots, \gamma(t_k)$, cuya longitud es la suma de las longitudes de los segmentos. La curva es **rectificable** si el conjunto de las longitudes de estas poligonales está acotado superiormente y, en tal caso, su **longitud** $L(\gamma)$ es el supremo de dicho conjunto. La definición formaliza la idea de aproximar la curva mediante poligonales cada vez más finas. Para el cálculo efectivo se utiliza la fórmula de la longitud.

::grafico{xmin=-0.5 xmax=4 ymin=-0.5 ymax=3.6 uguale=1 curve="3*cos(t),3*sin(t),0,1.5708" segmenti="3,0,2.598,1.5;2.598,1.5,1.5,2.598;1.5,2.598,0,3" punti="3,0,pieno,γ(t₀);2.598,1.5,pieno,γ(t₁);1.5,2.598,pieno,γ(t₂);0,3,pieno,γ(t₃)" titolo="Un arco de circunferencia y una poligonal inscrita. La longitud de la curva es el supremo de las longitudes de estas poligonales"}

:::

:::teorema{#formula-della-lunghezza titolo="Fórmula de la longitud"}
Si $\gamma : [a, b] \to \mathbb{R}^n$ es regular a trozos, entonces $\gamma$ es **rectificable** y
$$
L(\gamma) = \int_a^b \lVert \gamma'(t) \rVert \, dt ,
$$
es decir, en componentes,
$$
L(\gamma) = \int_a^b \sqrt{x'(t)^2 + y'(t)^2} \, dt
\qquad \text{o} \qquad
L(\gamma) = \int_a^b \sqrt{x'(t)^2 + y'(t)^2 + z'(t)^2} \, dt .
$$
Para una curva cartesiana $\gamma(t) = (t, f(t))$, $t \in [a, b]$, la fórmula se convierte en
$$
L(\gamma) = \int_a^b \sqrt{1 + f'(t)^2} \, dt .
$$
La demostración compara la longitud de las poligonales inscritas con la integral de la velocidad y se remite a los textos de referencia. La fórmula indica que la longitud es la **integral del módulo de la velocidad**, de acuerdo con la interpretación cinemática según la cual el espacio recorrido es igual a la integral de la rapidez.
:::

:::esempio{titolo="Longitud de la circunferencia"}
Para la circunferencia de radio $r$, $\gamma(t) = (r \cos t, r \sin t)$ con $t \in [0, 2\pi]$, se tiene $\gamma'(t) = (-r \sin t, r \cos t)$, por lo que $\lVert \gamma'(t) \rVert = r$ y
$$
L(\gamma) = \int_0^{2\pi} r \, dt = 2\pi r ,
$$
de acuerdo con la geometría elemental.
:::

::::teorema{#invarianza-della-lunghezza titolo="Invariancia de la longitud por reparametrización"}
Si $\gamma$ y $\delta$ son curvas regulares equivalentes, entonces $L(\gamma) = L(\delta)$. Por tanto, la longitud es una **propiedad geométrica** de la curva, independiente de la parametrización y del sentido de recorrido, y se puede calcular con la parametrización más cómoda.

:::dimostrazione
Sea $\delta(u) = \gamma(\varphi(u))$ con $\varphi : [c, d] \to [a, b]$ un cambio de parámetro y $\varphi' > 0$. Por la **regla de la cadena** se tiene $\delta'(u) = \gamma'(\varphi(u))\, \varphi'(u)$, por lo que $\lVert \delta'(u) \rVert = \lVert \gamma'(\varphi(u)) \rVert\, \varphi'(u)$. Con la sustitución $t = \varphi(u)$, $dt = \varphi'(u)\, du$, se obtiene
$$
L(\delta) = \int_c^d \lVert \gamma'(\varphi(u)) \rVert\, \varphi'(u) \, du
= \int_a^b \lVert \gamma'(t) \rVert \, dt = L(\gamma).
$$
En el caso $\varphi' < 0$ se tiene $\lVert \delta'(u) \rVert = -\lVert \gamma'(\varphi(u)) \rVert\, \varphi'(u)$ y la misma sustitución intercambia los límites de integración, por lo que los dos signos menos se compensan y la **conclusión no cambia**.
:::
::::

:::attenzione
La fórmula mide el **camino recorrido** por la parametrización, *no* la longitud de la traza. La curva $\gamma(t) = (\cos t, \sin t)$ en $[0, 4\pi]$ recorre dos veces la circunferencia unidad y la fórmula da $4\pi$, el doble de la longitud de la traza. La igualdad entre las dos cantidades está garantizada para las **curvas simples**.
:::

## Abscisa curvilínea

:::definizione{#ascissa-curvilinea titolo="Abscisa curvilínea"}
Sea $\gamma : [a, b] \to \mathbb{R}^n$ regular. La **abscisa curvilínea** es la función
$$
s(t) = \int_a^t \lVert \gamma'(\tau) \rVert \, d\tau , \qquad t \in [a, b],
$$
es decir, la longitud del arco recorrido desde el instante inicial hasta el instante $t$. Por el teorema fundamental del cálculo se tiene $s'(t) = \lVert \gamma'(t) \rVert > 0$, por lo que $s$ es estrictamente creciente e invertible de $[a, b]$ sobre $[0, L(\gamma)]$. La reparametrización $\tilde{\gamma}(s) = \gamma(t(s))$, donde $t(s)$ es la inversa, se denomina **parametrización por longitud de arco** y tiene velocidad de módulo constante igual a $1$. El parámetro coincide con la distancia recorrida a lo largo de la curva. La expresión $ds = \lVert \gamma'(t) \rVert \, dt$ es el **elemento de longitud** y da nombre al símbolo $ds$ en las integrales de línea.
:::

:::esempio
Para la circunferencia de radio $r$, $\gamma(t) = (r\cos t, r\sin t)$, se tiene $\lVert \gamma'(t) \rVert = r$, por lo que $s(t) = rt$ y $t(s) = \dfrac{s}{r}$. La parametrización por longitud de arco es
$$
\tilde{\gamma}(s) = \left( r\cos \frac{s}{r},\; r\sin \frac{s}{r} \right), \qquad s \in [0, 2\pi r],
$$
y, en efecto, $\lVert \tilde{\gamma}'(s) \rVert = 1$ para *todo* $s$.
:::

## Integrales de línea de primera especie

:::definizione{#integrale-prima-specie titolo="Integral de línea de primera especie"}
Sean $\gamma : [a, b] \to \mathbb{R}^n$ una curva regular y $f$ una función escalar continua en la traza de $\gamma$. La **integral de línea de primera especie** de $f$ a lo largo de $\gamma$ es
$$
\int_\gamma f \, ds = \int_a^b f(\gamma(t))\, \lVert \gamma'(t) \rVert \, dt .
$$
Si $\gamma$ es regular a trozos, la integral es la suma de las integrales sobre cada tramo. El cálculo sigue siempre el mismo esquema. Se sustituyen las componentes de la parametrización en la función, se calcula $\lVert \gamma'(t) \rVert$ y se integra respecto de $t$. Para $f = 1$, la integral da la longitud de la curva. Con el mismo cambio de variable utilizado para la longitud se comprueba que la integral **no depende de la parametrización** elegida entre las equivalentes.
:::

:::esempio
Se calcula $\displaystyle\int_\gamma y \, ds$ sobre el segmento $\gamma(t) = (t, 2t)$, $t \in [0, 1]$, que une el origen con el punto $(1, 2)$. Puesto que $\gamma'(t) = (1, 2)$ y $\lVert \gamma'(t) \rVert = \sqrt{5}$, se obtiene
$$
\int_\gamma y \, ds = \int_0^1 2t \cdot \sqrt{5} \, dt = \sqrt{5}.
$$
:::

:::definizione{#massa-e-baricentro titolo="Masa y centro de masas de un hilo"}
Un hilo material se describe mediante una curva regular a trozos $\gamma$ con una densidad lineal $\delta(P) \geq 0$, continua en la traza. La **masa** del hilo es
$$
m = \int_\gamma \delta \, ds ,
$$
y el **centro de masas** es el punto $G = (\bar{x}, \bar{y})$ de coordenadas
$$
\bar{x} = \frac{1}{m} \int_\gamma x\, \delta \, ds , \qquad
\bar{y} = \frac{1}{m} \int_\gamma y\, \delta \, ds ,
$$
con una tercera coordenada análoga para las curvas en el espacio. Si el hilo es homogéneo, es decir, si $\delta$ es constante, la densidad se simplifica y las coordenadas pasan a ser $\bar{x} = \dfrac{1}{L} \displaystyle\int_\gamma x \, ds$, donde $L$ es la longitud de la curva. En general, el centro de masas de un hilo *no* pertenece a la traza. En una semicircunferencia homogénea se encuentra en el eje de simetría, en el interior del arco.

::grafico{xmin=-1.6 xmax=1.6 ymin=-0.4 ymax=1.4 uguale=1 curve="cos(t),sin(t),0,3.1416" punti="0,0.6366,pieno,G" titolo="En una semicircunferencia homogénea, el centro de masas $G$ pertenece al eje de simetría y no pertenece al arco"}

:::

:::osservazione
Las simetrías simplifican el cálculo del centro de masas. Si la traza de un hilo homogéneo es simétrica respecto de una recta, el centro de masas **pertenece a esa recta**, ya que en la integral se compensan las contribuciones simétricas de la coordenada ortogonal a la recta. En los ejercicios conviene identificar las simetrías antes de plantear las integrales.
:::

## Integrales de línea de segunda especie

:::definizione{#campo-vettoriale titolo="Campo vectorial"}
Un **campo vectorial** en $A \subseteq \mathbb{R}^2$ es una función $F : A \to \mathbb{R}^2$, $F(x, y) = \bigl( F_1(x, y),\, F_2(x, y) \bigr)$, que asigna a cada punto un vector. En el espacio, el campo tiene tres componentes. El campo es continuo (o de clase $C^1$) si lo son sus componentes. El ejemplo físico de referencia es un campo de fuerzas. En cada punto del espacio actúa una fuerza que depende del punto, como en el campo gravitatorio.
:::

:::definizione{#integrale-seconda-specie titolo="Integral de línea de segunda especie y trabajo"}
Sean $\gamma : [a, b] \to \mathbb{R}^n$ una curva regular y $F$ un campo vectorial continuo en la traza de $\gamma$. La **integral de línea de segunda especie** de $F$ a lo largo de $\gamma$ es
$$
\int_\gamma F \cdot d\gamma = \int_a^b F(\gamma(t)) \cdot \gamma'(t) \, dt ,
$$
donde el punto indica el producto escalar. En el plano, el integrando es $F_1(\gamma(t))\, x'(t) + F_2(\gamma(t))\, y'(t)$. Para una curva regular a trozos se suman las contribuciones de los tramos. Si $F$ es un campo de fuerzas, la integral es el **trabajo** realizado por el campo sobre el punto que recorre la curva. En cada instante cuenta *solo* la componente de la fuerza en la dirección del movimiento y, en efecto, el integrando es el producto escalar de la fuerza y la velocidad.
:::

:::definizione{#forma-differenziale titolo="Notación con formas diferenciales"}
La expresión $\omega = F_1 \, dx + F_2 \, dy$ se denomina **forma diferencial** asociada al campo $F = (F_1, F_2)$ y la integral de segunda especie también se escribe
$$
\int_\gamma F_1 \, dx + F_2 \, dy = \int_a^b \bigl( F_1(\gamma(t))\, x'(t) + F_2(\gamma(t))\, y'(t) \bigr) \, dt ,
$$
con el término adicional $F_3\, dz$ en el espacio. La notación recuerda la regla de cálculo, ya que $dx$ se sustituye por $x'(t)\, dt$ y $dy$ por $y'(t)\, dt$. Es la notación utilizada en el **teorema de Green** y en el estudio de las **formas exactas**, para el que se remite a los capítulos siguientes.
:::

:::esempio
Se calcula el trabajo del campo $F(x, y) = (y, x)$ a lo largo del segmento $\gamma(t) = (t, t)$, $t \in [0, 1]$. Puesto que $\gamma'(t) = (1, 1)$ y $F(\gamma(t)) = (t, t)$, se obtiene
$$
\int_\gamma F \cdot d\gamma = \int_0^1 (t \cdot 1 + t \cdot 1) \, dt = \int_0^1 2t \, dt = 1 .
$$
:::

:::osservazione
Las dos especies de integrales están relacionadas por el **vector tangente unitario**. Puesto que $\gamma'(t) = \lVert \gamma'(t) \rVert \, T(t)$, se tiene
$$
\int_\gamma F \cdot d\gamma = \int_a^b \bigl( F(\gamma(t)) \cdot T(t) \bigr) \lVert \gamma'(t) \rVert \, dt = \int_\gamma (F \cdot T) \, ds ,
$$
por lo que la integral de segunda especie es la integral de primera especie de la **componente tangencial** del campo. La dependencia del sentido de recorrido se debe a $T$, que cambia de signo con la orientación.

::grafico{xmin=-1 xmax=3 ymin=-0.4 ymax=3.4 uguale=1 curve="t,t^2,-0.6,1.8" vettori="1,1,0,2,F;1,1,2,3,γ′(1);1,1,1.2,1.4" segmenti="0,2,1.2,1.4" punti="1,1" titolo="Por ejemplo, para el campo $F(x, y) = (-y, x)$ en el punto $(1, 1)$ de la parábola $\gamma(t) = (t, t^2)$, en la integral de segunda especie solo cuenta la proyección de $F$ sobre la dirección tangente, en gris"}

:::

## Orientación y signo de las integrales

:::osservazione{#orientazione-e-segno titolo="Comportamiento respecto de la orientación"}
Los dos tipos de integral responden de distinta manera al cambio de orientación.

- La integral de primera especie es **invariante** frente a las reparametrizaciones, *incluso* si cambia el sentido. En el integrando aparece el módulo $\lVert \gamma'(t) \rVert$, al que no afecta el signo de $\varphi'$, y se aplica el mismo cambio de variable que para la longitud. En particular, $\displaystyle\int_{-\gamma} f \, ds = \int_\gamma f \, ds$. La masa de un hilo no depende del sentido en que se recorre.
- La integral de segunda especie **cambia de signo** en la curva opuesta. En el integrando aparece el vector $\gamma'(t)$, que se invierte al cambiar el sentido de recorrido, por lo que $\displaystyle\int_{-\gamma} F \cdot d\gamma = -\int_\gamma F \cdot d\gamma$. El trabajo realizado por el campo en el recorrido inverso es el opuesto del trabajo en el recorrido directo.

Por esta razón, una integral de segunda especie se plantea sobre una **curva orientada**. El enunciado del ejercicio especifica el sentido, por ejemplo, indicando el punto inicial y el punto final o el sentido antihorario en una curva cerrada.
:::
