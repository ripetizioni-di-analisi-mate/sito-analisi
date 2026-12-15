---
titolo: Trabajo y energía
sommario: Cómo se calcula el trabajo de una fuerza constante o variable, qué mide la potencia, cómo permiten el teorema de la energía cinética y la conservación de la energía mecánica obtener las velocidades sin resolver las ecuaciones del movimiento y cómo describe una curva de energía potencial el movimiento y el equilibrio.
---

## Trabajo de una fuerza constante

En todo el tema se considera el cuerpo como una partícula y el sistema de referencia es inercial.

:::richiamo{titolo="Producto escalar"}
Para dos vectores $\vec{a}$ y $\vec{b}$ que forman un ángulo $\theta \in [0, \pi]$ se cumple $\vec{a} \cdot \vec{b} = a\,b\cos\theta = a_x b_x + a_y b_y + a_z b_z$. Véanse el tema de los vectores de Álgebra lineal y el de las magnitudes físicas y los vectores.
:::

:::definizione{#lavoro-forza-costante titolo="Trabajo de una fuerza constante"}
Considérese una partícula que experimenta un desplazamiento rectilíneo $\vec{s}$ mientras actúa sobre ella una fuerza constante $\vec{F}$. El **trabajo** realizado por la fuerza es el escalar
$$
L = \vec{F} \cdot \vec{s} = F\, s \cos\theta ,
$$
donde $\theta$ es el ángulo entre $\vec{F}$ y $\vec{s}$. En el Sistema Internacional el trabajo se mide en **julios**, $1\,\mathrm{J} = 1\,\mathrm{N \cdot m}$. En componentes cartesianas se tiene $L = F_x\,\Delta x + F_y\,\Delta y + F_z\,\Delta z$, donde $\Delta x$, $\Delta y$ y $\Delta z$ son las componentes del desplazamiento.

El trabajo depende solo de la componente $F\cos\theta$ de la fuerza paralela al desplazamiento, porque el producto escalar de la componente perpendicular por $\vec{s}$ es nulo. Por ejemplo, si se arrastra un carrito a lo largo de $10\,\mathrm{m}$ sobre un plano horizontal con una fuerza de $50\,\mathrm{N}$ inclinada un ángulo de $30^\circ$, la fuerza realiza sobre él un trabajo $L = 50 \cdot 10 \cdot \cos 30^\circ\,\mathrm{J} \approx 433\,\mathrm{J}$.

::grafico{assi=0 vettori="0,0,6,0,s;0,0,3.46,2,F" segmenti="3.46,0,3.46,2" etichette="0.75,0.18,θ;1.7,-0.4,F cos θ" xmin=-0.6 xmax=6.6 ymin=-0.9 ymax=2.6 uguale=1 titolo="Una fuerza constante $\vec{F}$ que forma un ángulo $\theta$ con el desplazamiento $\vec{s}$ realiza un trabajo $F s \cos\theta$, que solo depende de la proyección de $\vec{F}$ sobre la dirección de $\vec{s}$"}

:::

:::osservazione{#segno-del-lavoro titolo="Signo del trabajo"}
El signo del trabajo es el de $\cos\theta$.

- Si $0 \leq \theta < \dfrac{\pi}{2}$, el trabajo es positivo y la fuerza se denomina **motriz**. Por ejemplo, el peso realiza un trabajo positivo sobre un cuerpo que desciende.
- Si $\theta = \dfrac{\pi}{2}$, el trabajo es nulo. La reacción normal de un plano sobre el que se desliza el cuerpo y la fuerza centrípeta en el movimiento circular uniforme son perpendiculares al desplazamiento y *no* realizan trabajo.
- Si $\dfrac{\pi}{2} < \theta \leq \pi$, el trabajo es negativo y la fuerza se denomina **resistente**. Para la fuerza de rozamiento cinético, opuesta al desplazamiento, se tiene $\theta = \pi$ y el trabajo que realiza es $L = -f\,s$.

Por tanto, una fuerza puede actuar sobre un cuerpo en movimiento sin realizar trabajo cuando es perpendicular al desplazamiento.
:::

:::teorema{#lavoro-della-risultante titolo="Trabajo de la resultante"}
Si sobre la partícula actúan las fuerzas constantes $\vec{F}_1, \dots, \vec{F}_n$, cuya resultante es $\vec{R} = \vec{F}_1 + \dots + \vec{F}_n$, el trabajo total durante el desplazamiento $\vec{s}$ es
$$
L_{\text{tot}} = L_1 + \dots + L_n = \vec{R} \cdot \vec{s} .
$$
La igualdad se deduce de la propiedad distributiva del producto escalar respecto de la suma. Por tanto, el trabajo total se calcula de dos formas equivalentes, sumando los trabajos de las distintas fuerzas o calculando el trabajo de la resultante. La primera es más cómoda cuando también se pide la contribución de cada fuerza. El trabajo total es la magnitud que aparece en el teorema de la energía cinética.
:::

## Trabajo de una fuerza variable

:::richiamo{titolo="Integral definida"}
Para una función $f$ continua en $[a, b]$, la integral $\displaystyle\int_a^b f(x)\,dx$ es el límite de las sumas $\sum_i f(x_i)\,\Delta x_i$ cuando la longitud máxima de los subintervalos tiende a cero y mide el área con signo comprendida entre la gráfica de $f$ y el eje $x$. Véase el tema de las integrales de Cálculo I.
:::

:::definizione{#lavoro-forza-variabile titolo="Trabajo de una fuerza variable"}
Considérese una partícula que se mueve a lo largo del eje $x$ desde $x_A$ hasta $x_B$, sometida a una fuerza cuya componente $F_x(x)$ depende de la posición. Se divide el intervalo en tramos de longitud $\Delta x_i$ tan pequeños que en cada uno de ellos la fuerza pueda considerarse constante. El trabajo en el tramo $i$-ésimo es aproximadamente $F_x(x_i)\,\Delta x_i$ y la suma de estas contribuciones tiende a la integral a medida que se acortan los tramos. Por tanto, se define
$$
L = \int_{x_A}^{x_B} F_x(x)\, dx .
$$
El trabajo es el **área con signo** bajo la gráfica de $F_x$ en función de $x$ y, para una fuerza constante, la definición permite recuperar $L = F_x\,(x_B - x_A)$. Por ejemplo, con $F_x(x) = 4 + 2x$, donde $x$ se expresa en metros y $F_x$ en newtons, el trabajo entre $x = 0$ y $x = 3\,\mathrm{m}$ es $\left[ 4x + x^2 \right]_0^3 = 21\,\mathrm{J}$.

::grafico{f="4+2*x" area="4+2*x;0;0;3" segmenti="3,0,3,10" xmin=-0.6 xmax=4.2 ymin=-1 ymax=12 nomi="x,F" titolo="El trabajo de $F_x(x) = 4 + 2x$ entre $x = 0$ y $x = 3$ es el área del trapecio coloreado, $21\,\mathrm{J}$"}

:::

:::osservazione{#lavoro-lungo-una-curva titolo="Trabajo a lo largo de una trayectoria curva"}
Si la partícula describe una trayectoria curva $\gamma$ desde $A$ hasta $B$ y la fuerza depende de la posición, el trabajo es
$$
L = \int_\gamma \vec{F} \cdot d\vec{r} ,
$$
donde $d\vec{r}$ es el desplazamiento infinitesimal a lo largo de la trayectoria. La definición sigue el razonamiento anterior y suma las contribuciones $\vec{F} \cdot \Delta\vec{r}$ de los pequeños tramos en que se divide la curva. Se trata de una integral de línea, para cuyo estudio se remite al tema de las curvas e integrales de línea de Cálculo II. En los problemas de mecánica de la partícula, a menudo la trayectoria es rectilínea o la fuerza es conservativa y el cálculo se reduce a una integral en una variable o a una diferencia de energías potenciales.
:::

::::teorema{#lavoro-forza-elastica titolo="Trabajo de la fuerza elástica"}
Considérese un muelle ideal de constante elástica $k$, con un extremo fijo y el otro unido a un cuerpo que se mueve a lo largo del eje $x$, con el origen en la posición de reposo. Por la ley de Hooke, la fuerza elástica es $F_x = -kx$. Cuando la deformación pasa de $x_A$ a $x_B$, la fuerza elástica realiza el trabajo
$$
L = \frac{1}{2} k x_A^2 - \frac{1}{2} k x_B^2 .
$$
El trabajo es negativo cuando la deformación aumenta en valor absoluto, porque la fuerza se opone al desplazamiento, y positivo cuando el muelle tiende a recuperar su longitud natural. Para un muelle de constante $k = 200\,\mathrm{N/m}$ que recupera su longitud natural tras un alargamiento de $0{,}10\,\mathrm{m}$ se tiene $L = \dfrac{1}{2} \cdot 200 \cdot 0{,}10^2\,\mathrm{J} = 1{,}0\,\mathrm{J}$.

::grafico{f="-2*x" area="0;-2*x;0;2" segmenti="2,0,2,-4" xmin=-2.6 xmax=2.8 ymin=-5 ymax=5 nomi="x,F" etichette="0.9,-0.9,área" titolo="Fuerza elástica $F_x = -kx$. Cuando el muelle se estira desde $0$ hasta $x$, el trabajo es el área con signo del triángulo, $-\dfrac{1}{2} k x^2$"}

:::dimostrazione
Por la definición del trabajo de una fuerza variable,
$$
L = \int_{x_A}^{x_B} (-kx)\,dx = \left[ -\frac{1}{2} k x^2 \right]_{x_A}^{x_B} = \frac{1}{2} k x_A^2 - \frac{1}{2} k x_B^2 .
$$
El resultado depende solo de las deformaciones inicial y final.
:::
::::

## Potencia

:::definizione{#potenza titolo="Potencia"}
Si una fuerza realiza un trabajo $L$ en el intervalo de tiempo $\Delta t$, la **potencia media** es $P_m = \dfrac{L}{\Delta t}$. La **potencia instantánea** es la derivada del trabajo respecto del tiempo,
$$
P = \frac{dL}{dt} .
$$
La unidad de medida es el vatio, $1\,\mathrm{W} = 1\,\mathrm{J/s}$. La potencia mide la rapidez con que una fuerza realiza trabajo. Dos motores que elevan la misma carga hasta la misma altura realizan el mismo trabajo y el más potente emplea menos tiempo. De la definición se deduce que el producto de una potencia por un tiempo es una energía y, por ello, la energía eléctrica también se mide en kilovatios hora, $1\,\mathrm{kWh} = 1000\,\mathrm{W} \cdot 3600\,\mathrm{s} = 3{,}6 \cdot 10^6\,\mathrm{J}$.
:::

:::teorema{#potenza-e-velocita titolo="Potencia y velocidad"}
Si una fuerza $\vec{F}$ actúa sobre una partícula cuya velocidad es $\vec{v}$, la potencia instantánea de la fuerza es
$$
P = \vec{F} \cdot \vec{v} = F\,v\cos\theta .
$$
En efecto, en el intervalo $dt$ el desplazamiento es $d\vec{r} = \vec{v}\,dt$, por lo que el trabajo es $dL = \vec{F} \cdot \vec{v}\,dt$ y, al dividir por $dt$, se obtiene la fórmula. En un vehículo que avanza a velocidad constante, la fuerza motriz equilibra las fuerzas resistentes, por lo que la potencia que debe suministrar el motor es el producto de la fuerza resistente por la velocidad. Un automóvil que circula a $25\,\mathrm{m/s}$ contra una fuerza resistente de $600\,\mathrm{N}$ requiere $P = 600 \cdot 25\,\mathrm{W} = 15\,\mathrm{kW}$.
:::

:::definizione{#rendimento titolo="Rendimiento de un motor"}
Un motor absorbe una potencia $P_{\text{ass}}$ (eléctrica o química) y solo suministra una parte $P_{\text{u}}$ en forma de trabajo útil, porque el resto se disipa por rozamiento y en forma de calor. El **rendimiento** es el cociente
$$
\eta = \frac{P_{\text{u}}}{P_{\text{ass}}} , \qquad 0 < \eta < 1 .
$$
Un motor de rendimiento $\eta = 0{,}80$ que debe suministrar $4{,}0\,\mathrm{kW}$ absorbe $\dfrac{4{,}0}{0{,}80}\,\mathrm{kW} = 5{,}0\,\mathrm{kW}$. El rendimiento de las máquinas térmicas tiene la misma forma. Véase el tema del segundo principio de la termodinámica.
:::

## Energía cinética y teorema de la energía cinética

:::definizione{#energia-cinetica titolo="Energía cinética"}
La **energía cinética** de una partícula de masa $m$ que tiene una velocidad $\vec{v}$ es
$$
K = \frac{1}{2} m v^2 .
$$
Es un escalar positivo o nulo que depende del módulo de la velocidad y no de su dirección, y se mide en julios, puesto que $1\,\mathrm{kg \cdot m^2/s^2} = 1\,\mathrm{N \cdot m}$. La energía cinética es proporcional al cuadrado de la velocidad, por lo que al duplicar la velocidad se cuadruplica la energía cinética. Un automóvil de $1000\,\mathrm{kg}$ que circula a $20\,\mathrm{m/s}$ tiene $K = \dfrac{1}{2} \cdot 1000 \cdot 20^2\,\mathrm{J} = 2{,}0 \cdot 10^5\,\mathrm{J}$.
:::

::::teorema{#teorema-energia-cinetica titolo="Teorema de la energía cinética"}
Considérese una partícula de masa $m$ que se mueve desde $A$ hasta $B$ en un sistema de referencia inercial. El trabajo total $L_{\text{tot}}$ realizado por todas las fuerzas que actúan sobre ella es igual a la variación de su energía cinética,
$$
L_{\text{tot}} = K_B - K_A = \frac{1}{2} m v_B^2 - \frac{1}{2} m v_A^2 .
$$
El teorema relaciona las fuerzas con la velocidad sin pasar por la aceleración ni por el tiempo y se utiliza cuando los datos y las incógnitas son velocidades y desplazamientos. Un trabajo total positivo aumenta la rapidez y un trabajo total negativo la disminuye. El teorema también es válido para fuerzas variables y trayectorias curvas, en cuyo caso la segunda ley de Newton conduciría a una ecuación diferencial.

:::dimostrazione
Sea $\vec{R}$ la resultante de las fuerzas. En el intervalo de tiempo $dt$ la partícula experimenta un desplazamiento $d\vec{r} = \vec{v}\,dt$ y, por la **segunda ley de Newton**, $\vec{R} = m\,\dfrac{d\vec{v}}{dt}$. Por tanto,
$$
\vec{R} \cdot d\vec{r} = m\,\frac{d\vec{v}}{dt} \cdot \vec{v}\,dt .
$$
Puesto que $v^2 = \vec{v} \cdot \vec{v}$, la regla de derivación del producto escalar da $\dfrac{d}{dt}\left( v^2 \right) = 2\,\vec{v} \cdot \dfrac{d\vec{v}}{dt}$, por lo que
$$
m\,\frac{d\vec{v}}{dt} \cdot \vec{v} = \frac{d}{dt}\left( \frac{1}{2} m v^2 \right) .
$$
Al integrar entre el instante $t_A$ en el que la partícula está en $A$ y el instante $t_B$ en el que está en $B$ se obtiene
$$
L_{\text{tot}} = \int_{t_A}^{t_B} \frac{d}{dt}\left( \frac{1}{2} m v^2 \right) dt = \frac{1}{2} m v_B^2 - \frac{1}{2} m v_A^2 ,
$$
donde la última igualdad se deduce de la fórmula fundamental del cálculo integral.
:::
::::

:::richiamo{titolo="Segunda ley de Newton"}
En un sistema de referencia inercial, la resultante $\vec{R}$ de las fuerzas que actúan sobre una partícula de masa $m$ satisface $\vec{R} = m\vec{a} = m\,\dfrac{d\vec{v}}{dt}$. Véase el tema de las leyes de Newton y las fuerzas.
:::

:::esempio{titolo="Distancia de frenado"}
Un automóvil que circula a una velocidad $v_0$ por una carretera horizontal frena hasta bloquear las ruedas y el coeficiente de rozamiento cinético entre los neumáticos y el asfalto es $\mu_d$. Sobre el automóvil actúan el peso, la reacción normal $N = mg$ y la fuerza de rozamiento $f = \mu_d\,m g$, opuesta al desplazamiento. El peso y la normal son perpendiculares al desplazamiento, por lo que el trabajo total a lo largo de la distancia de frenado $d$ es el del rozamiento, $-\mu_d\,m g\,d$. El **teorema de la energía cinética**, con velocidad final nula, da
$$
-\mu_d\, m g\, d = 0 - \frac{1}{2} m v_0^2
\quad\Longrightarrow\quad
d = \frac{v_0^2}{2 \mu_d\, g} .
$$
La masa se simplifica y la distancia de frenado es proporcional al cuadrado de la velocidad inicial. Con $v_0 = 20\,\mathrm{m/s}$ y $\mu_d = 0{,}50$ se obtiene $d = \dfrac{400}{2 \cdot 0{,}50 \cdot 9{,}81}\,\mathrm{m} \approx 41\,\mathrm{m}$.
:::

## Fuerzas conservativas

:::definizione{#forza-conservativa titolo="Fuerza conservativa"}
Una fuerza que depende solo de la posición se denomina **conservativa** si el trabajo que realiza cuando la partícula se desplaza desde $A$ hasta $B$ depende solo de las posiciones $A$ y $B$ y no del camino seguido. De forma equivalente, una fuerza es conservativa si su trabajo a lo largo de *cualquier* camino cerrado es nulo.

Las dos formulaciones son equivalentes porque un camino cerrado que pasa por $A$ y $B$ se descompone en un camino $\gamma_1$ desde $A$ hasta $B$ y en un camino desde $B$ hasta $A$. Si se denota por $\gamma_2$ este último camino recorrido desde $A$ hacia $B$, cada desplazamiento cambia de signo y con él el trabajo, por lo que el trabajo a lo largo del camino cerrado es $L_{\gamma_1} - L_{\gamma_2}$. Esta diferencia es nula si y solo si coinciden los trabajos a lo largo de los dos caminos desde $A$ hasta $B$. El peso y la fuerza elástica son fuerzas conservativas. El rozamiento cinético no lo es.
:::

::::teorema{#lavoro-del-peso titolo="Trabajo del peso"}
Considérese una partícula de masa $m$ en las proximidades de la superficie terrestre, donde el peso $\vec{P} = -mg\,\hat{\jmath}$ es constante, con el eje $y$ vertical orientado hacia arriba. A lo largo de *cualquier* camino desde una posición de altura $y_A$ hasta otra de altura $y_B$, el peso realiza el trabajo
$$
L_P = -mg\,(y_B - y_A) = mg\,(y_A - y_B) .
$$
El trabajo es positivo cuando el cuerpo desciende y negativo cuando asciende, y solo depende del desnivel. Por tanto, el peso es una **fuerza conservativa**. Al llevar una caja de $20\,\mathrm{kg}$ desde el suelo hasta un estante situado a $1{,}5\,\mathrm{m}$ de altura, por una escalera o por una rampa, el peso realiza sobre ella el trabajo $-20 \cdot 9{,}81 \cdot 1{,}5\,\mathrm{J} \approx -294\,\mathrm{J}$.

::grafico{assi=0 curve="4*t,3-2*t,0,1;4*t,3-2*t+1.4*sin(pi*t),0,1" segmenti="0,3,4,3;4,3,4,1" punti="0,3,pieno,A;4,1,pieno,B" etichette="4.15,2.1,Δy;1.4,1.75,γ₁;1.6,3.85,γ₂" xmin=-0.6 xmax=5.2 ymin=0.4 ymax=4.5 uguale=1 titolo="A lo largo de los caminos $\gamma_1$ y $\gamma_2$ desde $A$ hasta $B$ el peso realiza el mismo trabajo $-mg\,\Delta y$, con $\Delta y = y_B - y_A$"}

:::dimostrazione
El desplazamiento infinitesimal a lo largo del camino es $d\vec{r} = dx\,\hat{\imath} + dy\,\hat{\jmath} + dz\,\hat{k}$, por lo que $\vec{P} \cdot d\vec{r} = -mg\,dy$. En el producto escalar solo intervienen los desplazamientos verticales. Por tanto, al sumar las contribuciones a lo largo del camino se obtiene
$$
L_P = \int_\gamma \vec{P} \cdot d\vec{r} = \int_{y_A}^{y_B} (-mg)\,dy = -mg\,(y_B - y_A) .
$$
:::
::::

:::osservazione{#forza-elastica-conservativa titolo="Carácter conservativo de la fuerza elástica"}
Por el teorema del trabajo de la fuerza elástica, el trabajo $\dfrac{1}{2} k x_A^2 - \dfrac{1}{2} k x_B^2$ depende solo de las deformaciones inicial y final, por lo que la fuerza elástica es conservativa. En particular, si el muelle recupera su deformación inicial, el trabajo total es nulo aunque entretanto el muelle se haya alargado y acortado varias veces. La fuerza de gravitación universal también es conservativa. Véase el tema de la gravitación.
:::

:::attenzione{#attrito-non-conservativo}
El rozamiento cinético *no* es una fuerza conservativa. Se arrastra una caja de masa $m = 2{,}0\,\mathrm{kg}$ sobre un suelo horizontal, con $\mu_d = 0{,}30$, a lo largo de $d = 5{,}0\,\mathrm{m}$ en un sentido y después a lo largo de $5{,}0\,\mathrm{m}$ en sentido opuesto, hasta el punto de partida. La fuerza de rozamiento tiene módulo $\mu_d\,mg$ y se opone siempre al desplazamiento, por lo que realiza un trabajo negativo en ambos tramos y se obtiene
$$
L_{\text{att}} = -2\,\mu_d\, m g\, d = -2 \cdot 0{,}30 \cdot 2{,}0 \cdot 9{,}81 \cdot 5{,}0\,\mathrm{J} \approx -59\,\mathrm{J} .
$$
El camino es cerrado y el trabajo es distinto de cero. Además, el trabajo del rozamiento es proporcional a la longitud del camino, por lo que depende de la trayectoria seguida.
:::

## Energía potencial

:::definizione{#energia-potenziale titolo="Energía potencial"}
Sea $\vec{F}$ una fuerza conservativa y sea $O$ una posición de referencia elegida arbitrariamente. La **energía potencial** asociada a $\vec{F}$ en la posición $A$ es
$$
U(A) = L_{A \to O} ,
$$
es decir, el trabajo que realiza la fuerza cuando la partícula va desde $A$ hasta la posición de referencia. La definición está bien planteada porque el trabajo de una fuerza conservativa no depende del camino. Al ir desde $A$ hasta $B$ pasando por $O$ se tiene $L_{A \to B} = L_{A \to O} + L_{O \to B} = U(A) - U(B)$, por lo que para cada par de posiciones
$$
L_{A \to B} = U(A) - U(B) = -\Delta U .
$$
Cambiar la posición de referencia añade a $U$ una constante que no modifica las diferencias. Por ello, solo tienen significado físico las **variaciones** de energía potencial.
:::

:::teorema{#energia-potenziale-gravitazionale titolo="Energía potencial gravitatoria"}
En las proximidades de la superficie terrestre, con el eje $y$ vertical orientado hacia arriba y la referencia a la altura $y = 0$, la energía potencial asociada al peso de un cuerpo de masa $m$ es
$$
U = m g y .
$$
La fórmula se deduce del trabajo del peso, ya que desde la altura $y$ hasta la altura de referencia el peso realiza el trabajo $mg\,(y - 0) = mgy$. La altura cero se elige donde convenga, por ejemplo, en el suelo o en el punto más bajo de la trayectoria, y $y$ es negativa por debajo de ese nivel. La fórmula es válida mientras el peso pueda considerarse constante, es decir, para desniveles pequeños respecto al radio terrestre. Para distancias mayores, véase el tema de la gravitación.
:::

:::teorema{#energia-potenziale-elastica titolo="Energía potencial elástica"}
Para un muelle ideal de constante $k$, tomando como referencia la longitud natural, la energía potencial elástica cuando la deformación es $x$ viene dada por
$$
U = \frac{1}{2} k x^2 .
$$
La fórmula se deduce del trabajo de la fuerza elástica con $x_A = x$ y $x_B = 0$. La energía potencial elástica es positiva tanto para un muelle estirado como para uno comprimido y crece con el cuadrado de la deformación. Un muelle de constante $k = 800\,\mathrm{N/m}$ comprimido una distancia de $0{,}10\,\mathrm{m}$ tiene $U = \dfrac{1}{2} \cdot 800 \cdot 0{,}10^2\,\mathrm{J} = 4{,}0\,\mathrm{J}$.
:::

::::teorema{#forza-da-energia-potenziale titolo="La fuerza como derivada de la energía potencial"}
Considérese una partícula que se mueve a lo largo del eje $x$ sometida a una fuerza conservativa de componente $F_x(x)$ continua, y sea $U(x)$ la energía potencial asociada. Entonces
$$
F_x(x) = -\frac{dU}{dx} .
$$
La fórmula permite obtener la fuerza a partir de la energía potencial y muestra que la fuerza se dirige hacia las posiciones en las que disminuye la energía potencial. Para $U = mgy$ se obtiene $F_y = -mg$, es decir, el peso, y para $U = \dfrac{1}{2} k x^2$ se obtiene $F_x = -kx$, es decir, la ley de Hooke. En el espacio, la relación se convierte en $\vec{F} = -\nabla U$. Para el estudio de los campos conservativos, véase el tema de los campos vectoriales de Cálculo II.

:::dimostrazione
Sea $x_0$ la posición de referencia. Por la definición de energía potencial y por la definición de trabajo de una fuerza variable,
$$
U(x) = L_{x \to x_0} = -\int_{x_0}^{x} F_x(s)\,ds .
$$
Puesto que $F_x$ es continua, por el **teorema fundamental del cálculo integral** la función integral es derivable con derivada $F_x(x)$ y, por tanto, $U'(x) = -F_x(x)$, que es lo que se quería demostrar.
:::
::::

:::richiamo{titolo="Teorema fundamental del cálculo integral"}
Si $f$ es continua en un intervalo $I$ y $x_0 \in I$, la función $G(x) = \displaystyle\int_{x_0}^{x} f(s)\,ds$ es derivable en todo punto de $I$ y se cumple $G'(x) = f(x)$. Véase el tema de las integrales de Cálculo I.
:::

## Conservación de la energía mecánica

:::definizione{#energia-meccanica titolo="Energía mecánica"}
La **energía mecánica** de una partícula es la suma de la energía cinética y las energías potenciales asociadas a las fuerzas conservativas que actúan sobre ella,
$$
E = K + U .
$$
Si actúan el peso y una fuerza elástica, $U = mgy + \dfrac{1}{2} k x^2$. El valor de $E$ depende de las posiciones de referencia elegidas para las energías potenciales, mientras que sus variaciones no dependen de ellas.
:::

::::teorema{#conservazione-energia-meccanica titolo="Conservación de la energía mecánica"}
Considérese una partícula sometida a fuerzas conservativas y, en su caso, a otras fuerzas que no realizan trabajo, como la reacción normal de una superficie fija lisa o la tensión de un hilo inextensible con un extremo fijo. Entonces la energía mecánica se conserva durante el movimiento, es decir, para todo par de posiciones $A$ y $B$
$$
K_A + U_A = K_B + U_B .
$$
El teorema proporciona la velocidad en función de la posición sin necesidad de conocer la forma de la trayectoria ni la duración del movimiento. Un cuerpo que se desliza desde el reposo a lo largo de una guía lisa con un desnivel $h$ llega al extremo inferior con $mgh = \dfrac{1}{2} m v^2$, es decir, con $v = \sqrt{2gh}$, cualquiera que sea el perfil de la guía. Para $h = 5{,}0\,\mathrm{m}$ se obtiene $v \approx 9{,}9\,\mathrm{m/s}$.

::grafico{assi=0 linee="0.00,5.000 0.25,4.395 0.50,3.828 0.75,3.301 1.00,2.812 1.25,2.363 1.50,1.953 1.75,1.582 2.00,1.250 2.25,0.957 2.50,0.703 2.75,0.488 3.00,0.312 3.25,0.176 3.50,0.078 3.75,0.020 4.00,0.000 6.8,0;-0.4,-0.12 6.8,-0.12" segmenti="-0.25,0,-0.25,5" vettori="5,0,6.4,0,v" punti="0,5,pieno,A;5,0,pieno,B" etichette="-0.55,2.6,h" xmin=-0.9 xmax=7 ymin=-0.6 ymax=5.8 uguale=1 titolo="A lo largo de una guía lisa, el cuerpo que parte del reposo en $A$ llega a $B$ con $v = \sqrt{2gh}$, cualquiera que sea la forma del perfil"}

:::dimostrazione
Las fuerzas que no realizan trabajo no contribuyen al trabajo total, por lo que $L_{\text{tot}}$ coincide con el trabajo $L_c$ de las fuerzas conservativas. Por la definición de energía potencial, $L_c = U_A - U_B$, y por el **teorema de la energía cinética**, $L_{\text{tot}} = K_B - K_A$. Al igualar las dos expresiones se obtiene
$$
K_B - K_A = U_A - U_B
\quad\Longrightarrow\quad
K_A + U_A = K_B + U_B .
$$
:::
::::

:::richiamo{titolo="Teorema de la energía cinética"}
Para una partícula que se mueve desde $A$ hasta $B$ en un sistema de referencia inercial, el trabajo total de las fuerzas que actúan sobre ella es $L_{\text{tot}} = K_B - K_A$.
:::

:::esempio{titolo="Intercambio entre energía cinética y potencial"}
Un cuerpo de masa $1{,}0\,\mathrm{kg}$ cae desde una altura $h_0 = 5{,}0\,\mathrm{m}$ partiendo del reposo, con una resistencia del aire despreciable. La energía mecánica vale $E = m g h_0 \approx 49\,\mathrm{J}$ y permanece constante. A la altura $h$ la energía potencial es $U = mgh$ y la energía cinética es $K = E - U = mg\,(h_0 - h)$. Por tanto, a medida que el cuerpo desciende, la energía potencial se transforma en energía cinética. En el suelo $K = 49\,\mathrm{J}$, es decir, $v = \sqrt{2 g h_0} \approx 9{,}9\,\mathrm{m/s}$.

::grafico{f="9.81*x+0*sqrt(x*(5-x));49.05-9.81*x+0*sqrt(x*(5-x));49.05+0*sqrt(x*(5-x))" segmenti="5,0,5,49.05" xmin=-0.5 xmax=6 ymin=-7 ymax=63 nomi="h,E" etichette="3.4,40,U = mgh;0.5,40,K;2.3,54,E = K + U" titolo="Energías en función de la altura $h$ durante la caída desde $h_0 = 5{,}0\,\mathrm{m}$. La suma de $K$ y $U$ sigue siendo igual a $E \approx 49\,\mathrm{J}$"}

:::

:::esempio{titolo="Velocidad de un péndulo"}
Se suelta un péndulo simple de longitud $\ell$ desde el reposo con el hilo inclinado un ángulo $\theta_0$ respecto de la vertical. La tensión del hilo es siempre perpendicular a la velocidad, por lo que no realiza trabajo y la energía mecánica se conserva. Al pasar de la posición inicial al punto más bajo, el cuerpo desciende un desnivel $\ell\,(1 - \cos\theta_0)$, por lo que
$$
mg\,\ell\,(1 - \cos\theta_0) = \frac{1}{2} m v^2
\quad\Longrightarrow\quad
v = \sqrt{2 g \ell\,(1 - \cos\theta_0)} .
$$
Para $\ell = 1{,}0\,\mathrm{m}$ y $\theta_0 = 60^\circ$ se obtiene $v = \sqrt{9{,}81}\,\mathrm{m/s} \approx 3{,}1\,\mathrm{m/s}$.
:::

:::esempio{titolo="Muelle que lanza un bloque"}
Se suelta un bloque de masa $0{,}50\,\mathrm{kg}$ apoyado en un muelle de constante $k = 800\,\mathrm{N/m}$ comprimido una distancia de $0{,}10\,\mathrm{m}$ sobre un plano horizontal liso. El peso y la normal no realizan trabajo, por lo que se conserva la suma de la energía cinética y la energía potencial elástica. Al principio el bloque está en reposo y, cuando el muelle recupera su longitud natural, la energía potencial elástica es nula. Por tanto,
$$
\frac{1}{2} k x^2 = \frac{1}{2} m v^2
\quad\Longrightarrow\quad
v = x\sqrt{\frac{k}{m}} = 0{,}10 \cdot \sqrt{\frac{800}{0{,}50}}\,\mathrm{m/s} = 4{,}0\,\mathrm{m/s} .
$$
:::

## Fuerzas no conservativas y trabajo del rozamiento

::::teorema{#lavoro-forze-non-conservative titolo="Trabajo de las fuerzas no conservativas"}
Considérese una partícula sometida a fuerzas conservativas, con energía potencial total $U$, y a otras fuerzas que realizan en conjunto un trabajo $L_{\text{nc}}$ cuando la partícula va desde $A$ hasta $B$. Entonces
$$
L_{\text{nc}} = E_B - E_A = (K_B + U_B) - (K_A + U_A) .
$$
Por tanto, la variación de la energía mecánica es igual al trabajo de las fuerzas no conservativas y la conservación de la energía mecánica es el caso particular $L_{\text{nc}} = 0$. El teorema se utiliza cuando el trabajo del rozamiento se calcula directamente, por ejemplo, cuando la fuerza de rozamiento tiene módulo constante a lo largo de un tramo de longitud conocida.

:::dimostrazione
El trabajo total es la suma del trabajo $L_c$ de las fuerzas conservativas y el trabajo $L_{\text{nc}}$ de las demás fuerzas. Por la definición de energía potencial, $L_c = U_A - U_B$, y por el **teorema de la energía cinética**, $L_c + L_{\text{nc}} = K_B - K_A$. Al sustituir $L_c$ se obtiene $L_{\text{nc}} = (K_B - K_A) + (U_B - U_A)$, que es lo que se quería demostrar.
:::
::::

:::osservazione{#energia-dissipata titolo="Energía disipada por el rozamiento"}
El rozamiento cinético se opone siempre a la velocidad del cuerpo respecto de la superficie, por lo que realiza un trabajo negativo y la energía mecánica **disminuye**. Si el cuerpo se desliza a lo largo de un tramo $d$ sobre una superficie fija con reacción normal constante $N$, la fuerza de rozamiento tiene módulo $\mu_d N$ y
$$
L_{\text{att}} = -\mu_d\, N\, d .
$$
Se dice que la energía mecánica perdida, igual a $|L_{\text{att}}|$, se ha **disipado**. Se manifiesta como un aumento de la energía interna de los cuerpos en contacto, que se calientan. Véase el tema del primer principio de la termodinámica. En ausencia de otras fuerzas perpendiculares a la superficie, la normal vale $mg$ en un plano horizontal y $mg\cos\alpha$ en un plano inclinado un ángulo $\alpha$.
:::

:::esempio{titolo="Descenso por un plano inclinado rugoso"}
Un bloque que se suelta en el extremo superior de un plano inclinado un ángulo $\alpha = 30^\circ$, de longitud $d = 4{,}0\,\mathrm{m}$, desciende con un coeficiente de rozamiento cinético $\mu_d = 0{,}20$. El desnivel es $h = d\sin\alpha = 2{,}0\,\mathrm{m}$, la normal vale $mg\cos\alpha$ y el rozamiento realiza el trabajo $-\mu_d\, mg\cos\alpha\, d$. Si se toma la altura cero en la base del plano, el teorema del trabajo de las fuerzas no conservativas da
$$
-\mu_d\, m g \cos\alpha\, d = \frac{1}{2} m v^2 - m g\, d \sin\alpha
\quad\Longrightarrow\quad
v = \sqrt{2 g d\,(\sin\alpha - \mu_d \cos\alpha)} ,
$$
y numéricamente $v = \sqrt{2 \cdot 9{,}81 \cdot 4{,}0 \cdot (0{,}50 - 0{,}20 \cdot 0{,}866)}\,\mathrm{m/s} \approx 5{,}1\,\mathrm{m/s}$. Sin rozamiento la velocidad sería $\sqrt{2gh} \approx 6{,}3\,\mathrm{m/s}$.

::grafico{assi=0 poligoni="0,0 6.93,0 6.93,4;3.20,1.85 3.72,2.15 3.42,2.67 2.90,2.37" vettori="3.31,2.26,2.21,4.17,N;3.31,2.26,3.31,-0.34,P;3.31,2.26,4.09,2.71,f" punti="3.31,2.26,pieno" etichette="1.3,0.25,α" xmin=-0.6 xmax=7.6 ymin=-0.8 ymax=4.8 uguale=1 titolo="Bloque que desciende por un plano inclinado rugoso. La normal $\vec{N}$ no realiza trabajo, el peso $\vec{P}$ realiza un trabajo positivo y la fuerza de rozamiento $\vec{f}$, dirigida hacia arriba, un trabajo negativo"}

:::

## Curvas de energía potencial y equilibrio

:::osservazione{#curve-energia-potenziale titolo="Interpretación de una curva de energía potencial"}
Considérese una partícula que se mueve a lo largo del eje $x$ sometida únicamente a una fuerza conservativa con energía potencial $U(x)$. Por la conservación de la energía mecánica, $K = E - U(x)$, y puesto que $K \geq 0$ el movimiento solo es posible donde
$$
U(x) \leq E .
$$
Los puntos en los que $U(x) = E$ se denominan **puntos de retorno**, porque en ellos la velocidad se anula y, si la fuerza no es nula, el sentido del movimiento se invierte. Si la región permitida que contiene la posición inicial es un intervalo acotado, el movimiento queda confinado entre dos puntos de retorno y la partícula oscila de un lado a otro. Si la región es ilimitada, la partícula puede alejarse indefinidamente. En la gráfica de $U$, la distancia vertical entre la recta horizontal de ordenada $E$ y la curva es la energía cinética, por lo que la rapidez es máxima donde $U$ es mínima.
:::

:::definizione{#posizione-di-equilibrio titolo="Posición de equilibrio"}
Una posición $x_0$ es de **equilibrio** si la fuerza en $x_0$ es nula, es decir, por la relación entre fuerza y energía potencial, si $U'(x_0) = 0$. Una partícula en reposo en una posición de equilibrio permanece en ella indefinidamente. El equilibrio se denomina **estable** si, al desplazar ligeramente la partícula, la fuerza tiende a hacerla volver hacia $x_0$, e *inestable* si tiende a alejarla.
:::

:::teorema{#stabilita-equilibrio titolo="Criterio de estabilidad del equilibrio"}
Sea $x_0$ una posición de equilibrio, con $U$ dos veces derivable y $U''$ continua.

- Si $U''(x_0) > 0$, es decir, si $x_0$ es un punto de mínimo local de $U$, el equilibrio es estable.
- Si $U''(x_0) < 0$, es decir, si $x_0$ es un punto de máximo local de $U$, el equilibrio es inestable.

El criterio se deduce del signo de la fuerza cerca de $x_0$. Si $U''(x_0) > 0$, la derivada $U'$ es creciente cerca de $x_0$ y se anula en $x_0$, por lo que $U' > 0$ a la derecha de $x_0$ y $U' < 0$ a la izquierda. Por tanto, $F_x = -U'$ es negativa a la derecha y positiva a la izquierda, es decir, está dirigida hacia $x_0$. El caso $U''(x_0) < 0$ es análogo, con los signos intercambiados. Cerca de un mínimo, la fuerza es aproximadamente $F_x \approx -U''(x_0)\,(x - x_0)$, como la de un muelle de constante $U''(x_0)$, y la partícula realiza pequeñas oscilaciones. Véase el tema de las oscilaciones y el movimiento armónico.
:::

:::esempio{titolo="Equilibrio en un potencial cúbico"}
Sea $U(x) = 2x^3 - 6x$, con $x$ en metros y $U$ en julios. La derivada $U'(x) = 6x^2 - 6$ se anula para $x = -1\,\mathrm{m}$ y para $x = 1\,\mathrm{m}$, y $U''(x) = 12x$. Puesto que $U''(1) = 12 > 0$, la posición $x = 1\,\mathrm{m}$ es de **equilibrio estable**, con $U(1) = -4\,\mathrm{J}$. Puesto que $U''(-1) = -12 < 0$, la posición $x = -1\,\mathrm{m}$ es de equilibrio inestable, con $U(-1) = 4\,\mathrm{J}$.

Una partícula de energía mecánica $E = 2\,\mathrm{J}$ que se encuentra cerca del mínimo queda confinada entre los puntos de retorno $x_1 \approx -0{,}35\,\mathrm{m}$ y $x_2 \approx 1{,}88\,\mathrm{m}$, soluciones de $2x^3 - 6x = 2$. Con $E > 4\,\mathrm{J}$ la partícula supera el máximo en $x = -1\,\mathrm{m}$ y continúa hacia la izquierda, donde $U$ decrece sin límite.

::grafico{f="2*x^3-6*x;2" punti="1,-4,pieno;-1,4,pieno;-0.347,2,vuoto,x₁;1.879,2,vuoto,x₂" etichette="-2.5,2.6,E" xmin=-2.6 xmax=2.6 ymin=-6 ymax=7 nomi="x,U" titolo="Energía potencial $U(x) = 2x^3 - 6x$ con un mínimo estable en $x = 1$ y un máximo inestable en $x = -1$. Con $E = 2\,\mathrm{J}$ el movimiento cerca del mínimo queda confinado entre $x_1$ y $x_2$"}

:::
