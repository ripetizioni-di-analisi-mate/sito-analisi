---
titolo: "Cinemática de una partícula y movimiento relativo"
sommario: "Descripción de la trayectoria, la velocidad y la aceleración de una partícula, descomposición de la aceleración en las direcciones tangente y normal a la trayectoria y transformación de la velocidad y la aceleración al pasar de un sistema de referencia fijo a uno móvil."
---

## Movimiento, trayectoria y ley horaria

:::definizione{#moto-di-un-punto titolo="Movimiento de una partícula, trayectoria y ecuaciones de movimiento"}
Fijar la trama $(O; x, y, z)$, con los vectores unitarios $\hat{\imath}$, $\hat{\jmath}$, $\hat{k}$ constantes en el tiempo. El **movimiento** de una partícula $P$ durante un intervalo de tiempo $I$ es la aplicación que asocia a cada instante $t \in I$ la posición de $P$, expresada como la diferencia entre el punto y el origen:
$$
P - O = x(t)\,\hat{\imath} + y(t)\,\hat{\jmath} + z(t)\,\hat{k} ,
$$
con $x$, $y$, $z$ dos veces diferenciables en $I$. Las tres funciones son las **ecuaciones de movimiento**, y el conjunto de las posiciones ocupadas por $P$ es la **trayectoria**.

Las ecuaciones de movimiento contienen dos piezas diferentes de información: la trayectoria indica a través de qué puntos del espacio $P$ pasa, mientras que la ley por la cual las coordenadas dependen del tiempo indica en qué instante $P$ pasa a través de cada uno de ellos. Una partícula que describe un círculo dado a velocidad constante y una partícula que lo describe mientras se ralentiza tienen la misma trayectoria y dos movimientos distintos.
:::

:::richiamo{titolo="Longitud de una curva regular"}
Sea $\gamma : [a, b] \to \mathbb{R}^3$ de la clase $C^1$ con $\gamma'(\tau) \neq \vec{0}$ por cada $\tau \in [a, b]$. Entonces la longitud de $\gamma$ es igual a
$$
L = \int_a^b \big| \gamma'(\tau) \big|\,d\tau .
$$
Vea el tema sobre curvas y líneas integrales en Análisis 2.
:::

:::definizione{#ascissa-curvilinea titolo="Coordenada curvilínea y ley horaria"}
Supongamos que la trayectoria es una curva regular y elegir en ella una dirección de viaje y un punto $P_0$ como el origen de los arcos. La **coordenada de longitud de arco** $s$ de un punto de la trayectoria es la longitud del arco que va desde $P_0$ hasta ese punto, tomada con el signo positivo en la dirección elegida y con el signo negativo en la opuesta. Durante el movimiento, la abscisa curvilínea pasa a ser una función del tiempo $s(t)$, llamada **ley horaria**, y la posición se obtiene componiendo la curva con la ley horaria.

La derivada $\dot{s}$ es la **velocidad escalar** de la partícula, y es positiva cuando $P$ avanza en la dirección elegida a lo largo de la trayectoria y negativa cuando retrocede. Para una partícula que se desplaza a lo largo de un círculo de radio $R$, con $\vartheta$ el ángulo central medido en sentido antihorario, el arco es igual a $s = R\,\vartheta$, por tanto, $\dot{s} = R\,\dot{\vartheta}$.
:::

:::definizione{#velocita-e-accelerazione titolo="Velocidad y aceleración"}
La **velocidad** y la **aceleración** de $P$ en el cuadro $(O; x, y, z)$ son la primera y segunda derivadas del vector de posición:
$$
\vec{v}_P = \frac{d}{dt}(P - O) = \dot{x}\,\hat{\imath} + \dot{y}\,\hat{\jmath} + \dot{z}\,\hat{k} ,
\qquad
\vec{a}_P = \frac{d\vec{v}_P}{dt} = \ddot{x}\,\hat{\imath} + \ddot{y}\,\hat{\jmath} + \ddot{z}\,\hat{k} .
$$
Los vectores unitarios de la trama son constantes, por tanto, la derivada del vector de posición se calcula diferenciando los componentes individuales. La velocidad se mide en $\mathrm{m/s}$ y la aceleración en $\mathrm{m/s^2}$.

Las dos cantidades se utilizan en toda la mecánica que sigue: el momento y la energía cinética se escriben con $\vec{v}_P$, las ecuaciones de Newton y las ecuaciones cardinales con $\vec{a}_P$. Para el movimiento del plano con $x = \ell\,\omega t$ y $y = \dfrac{1}{2}\,\ell\,\omega^2 t^2$ se obtiene $\vec{v}_P = \ell\omega\,\hat{\imath} + \ell\omega^2 t\,\hat{\jmath}$ y $\vec{a}_P = \ell\omega^2\,\hat{\jmath}$, por tanto, la aceleración es constante; eliminando el tiempo entre las dos ecuaciones, la trayectoria resulta ser la parábola $y = \dfrac{x^2}{2\ell}$.

::grafico{curve="0.7*t,0.9+sin(0.9*t),0,4.5" vettori="0.7,1.68,1.56,2.37,vₚ;0,0,0.7,1.68,P − O" punti="0.7,1.68,pieno,P;2.24,1.16,pieno,Q" etichette="1.9,1.3,s" uguale=1 xmin=-0.4 xmax=3.6 ymin=-0.4 ymax=2.9 legenda=0 titolo="El vector $P - O$ da la posición, la velocidad $\vec{v}_P$ es tangente a la trayectoria y $s$ es el arco recorrido de $P$ a $Q$"}
:::

## Triedro intrínseco y componentes de la aceleración

Los componentes cartesianos de la velocidad y de la aceleración dependen del marco elegido. A lo largo de la trayectoria existe en cambio una tríada de vectores unitarios que depende solo de la curva, y con respecto a ella la aceleración se divide en dos términos con significados diferentes.

:::definizione{#terna-intrinseca titolo="Vectores unitarios tangente, normal y binormal"}
Sea la trayectoria una curva regular parametrizada por la coordenada $s$ de longitud de arco. El **vector tangente unitario** es
$$
\hat{t} = \frac{d}{ds}(P - O) ,
$$
y tiene magnitud uno, porque la derivada con respecto a la coordenada de longitud de arco de una curva parametrizada por longitud de arco es un vector unitario. Dado que $\hat{t} \cdot \hat{t} = 1$, diferenciando con respecto a $s$ se obtiene $\hat{t} \cdot \dfrac{d\hat{t}}{ds} = 0$, por tanto, $\dfrac{d\hat{t}}{ds}$ es ortogonal a $\hat{t}$. En los puntos donde este vector no es cero uno establece
$$
\frac{d\hat{t}}{ds} = \frac{1}{\rho}\,\hat{n} ,
$$
donde $\hat{n}$ es el **vector normal unitario**, de módulo uno, y $\rho > 0$ es el **radio de curvatura** de la trayectoria en el punto considerado. Su inverso $\dfrac{1}{\rho}$ es la **curvatura**. El **vector binormal unitario** es $\hat{b} = \hat{t} \wedge \hat{n}$ y el triedro $(\hat{t}, \hat{n}, \hat{b})$ es el **triedro intrínseco**.

El radio de curvatura mide cuánto se aleja la trayectoria de una recta. El vector normal de la unidad apunta hacia el lado cóncavo de la curva, y el círculo con centro $C = P + \rho\,\hat{n}$ y radio $\rho$, llamado círculo osculante, es el círculo que mejor se aproxima a la trayectoria cerca de $P$. Para una recta $\hat{t}$ es constante, por tanto, $\dfrac{d\hat{t}}{ds} = \vec{0}$ y la curvatura es cero; para un círculo de radio $R$ el radio de curvatura es igual a $R$ en cada punto.

::grafico{curve="t,0.8*t*t,-1.5,1.5;-0.32+1.31*cos(t),1.23+1.31*sin(t),0,6.29" vettori="0.5,0.2,1.2,0.76;0.5,0.2,0.16,0.63" segmenti="0.5,0.2,-0.32,1.23" punti="0.5,0.2,pieno,P;-0.32,1.23,pieno,C" etichette="1.16,0.5,t;0.05,0.52,n;-0.62,0.92,ρ" uguale=1 xmin=-1.9 xmax=1.9 ymin=-0.35 ymax=2.75 legenda=0 titolo="Vector tangente unidad $\hat{t}$, vector normal unitario $\hat{n}$ y círculo osculante con centro $C$ y radio $\rho$"}
:::

::::teorema{#componenti-intrinseche titolo="Componentes tangenciales y normales de la aceleración"}
Sea el movimiento de $P$ de clase $C^2$, con $\vec{v}_P \neq \vec{0}$ y con radio de curvatura $\rho$ en el punto ocupado en el instante considerado. Entonces
$$
\vec{v}_P = \dot{s}\,\hat{t} ,
\qquad
\vec{a}_P = \ddot{s}\,\hat{t} + \frac{\dot{s}^2}{\rho}\,\hat{n} .
$$
Las dos componentes se denominan **aceleración tangencial** $a_t = \ddot{s}$ y **aceleración normal**, o aceleración centrípeta, $a_n = \dfrac{\dot{s}^2}{\rho}$; la componente a lo largo de $\hat{b}$ es cero, por tanto, la aceleración siempre pertenece al plano de $\hat{t}$ y $\hat{n}$.

La descomposición separa dos efectos: $a_t$ mide el cambio de la magnitud de la velocidad, $a_n$ mide el cambio de su dirección. Dado que $a_n \ge 0$, la aceleración siempre apunta hacia el lado cóncavo de la trayectoria. En un movimiento rectilíneo uno tiene $\dfrac{1}{\rho} = 0$, por tanto, $\vec{a}_P = \ddot{s}\,\hat{t}$ y es paralelo a la velocidad; en un movimiento con $|\vec{v}_P|$ constante uno tiene $\ddot{s} = 0$, por tanto, $\vec{a}_P = \dfrac{\dot{s}^2}{\rho}\,\hat{n}$ y es ortogonal a la velocidad.

::grafico{curve="t,0.35*t*t,-1,2.4" vettori="1,0.35,1.07,2.35;1,0.35,1.98,1.04;1,0.35,0.08,1.66" segmenti="1.98,1.04,1.07,2.35;0.08,1.66,1.07,2.35" punti="1,0.35,pieno,P" etichette="1.18,1.85,a;1.62,0.55,aₜ;0.08,1.28,aₙ" uguale=1 xmin=-1.3 xmax=2.7 ymin=-0.4 ymax=2.8 legenda=0 titolo="La aceleración se divide en $a_t\,\hat{t}$, que cambia la magnitud de la velocidad, y $a_n\,\hat{n}$, que cambia su dirección"}

:::dimostrazione
Escribir la posición como una función de la coordenada de longitud de arco y la coordenada de longitud de arco como una función del tiempo. Por la regla de la cadena
$$
\vec{v}_P = \frac{d}{dt}(P - O) = \frac{d}{ds}(P - O)\,\dot{s} = \dot{s}\,\hat{t} ,
$$
Esta es la primera igualdad. Diferenciar una vez más con respecto al tiempo que uno obtiene
$$
\vec{a}_P = \frac{d}{dt}\big( \dot{s}\,\hat{t} \big) = \ddot{s}\,\hat{t} + \dot{s}\,\frac{d\hat{t}}{dt} .
$$
El vector tangente unitario depende del tiempo a través de $s$, por tanto, $\dfrac{d\hat{t}}{dt} = \dfrac{d\hat{t}}{ds}\,\dot{s}$, y por la definición de vector $\dfrac{d\hat{t}}{ds} = \dfrac{1}{\rho}\,\hat{n}$ normal unitario. Sustituyendo uno tiene
$$
\vec{a}_P = \ddot{s}\,\hat{t} + \frac{\dot{s}^2}{\rho}\,\hat{n} ,
$$
que es la segunda igualdad.
:::
::::

::::teorema{#formula-raggio-curvatura titolo="Radio de curvatura a partir de la velocidad y la aceleración"}
Que el movimiento de $P$ sea tal que $\vec{v}_P \wedge \vec{a}_P \neq \vec{0}$ en el instante considerado. Entonces
$$
a_t = \frac{\vec{v}_P \cdot \vec{a}_P}{|\vec{v}_P|} ,
\qquad
a_n = \frac{|\vec{v}_P \wedge \vec{a}_P|}{|\vec{v}_P|} ,
\qquad
\rho = \frac{|\vec{v}_P|^3}{|\vec{v}_P \wedge \vec{a}_P|} .
$$
Las tres fórmulas permiten que los componentes intrínsecos y el radio de curvatura se calcule a partir de los componentes cartesianos del movimiento solo, sin determinar primero la coordenada de longitud de arco. Para el movimiento del plano con $x = v_0 t$ y $y = -\dfrac{1}{2}\,g t^2$, se tiene $\vec{v}_P \wedge \vec{a}_P = -v_0 g\,\hat{k}$ y $|\vec{v}_P| = \sqrt{v_0^2 + g^2t^2}$, por tanto
$$
\rho = \frac{\big( v_0^2 + g^2t^2 \big)^{\frac{3}{2}}}{v_0\,g} ,
$$
que en el instante $t = 0$ es igual a $\dfrac{v_0^2}{g}$.

:::dimostrazione
Por el teorema de los componentes intrínsecos de la aceleración uno tiene $\vec{v}_P = \dot{s}\,\hat{t}$, por tanto, $|\vec{v}_P| = |\dot{s}|$. El producto escalar de velocidad y aceleración es igual a
$$
\vec{v}_P \cdot \vec{a}_P = \dot{s}\,\hat{t} \cdot \left( \ddot{s}\,\hat{t} + \frac{\dot{s}^2}{\rho}\,\hat{n} \right) = \dot{s}\,\ddot{s} ,
$$
dado que $\hat{t} \cdot \hat{t} = 1$ y $\hat{t} \cdot \hat{n} = 0$; dividiendo por $|\vec{v}_P| = |\dot{s}|$ se obtiene $\ddot{s}$ hasta el signo de $\dot{s}$, y con la dirección de desplazamiento elegida de modo que $\dot{s} > 0$ se tiene la primera fórmula. El producto vectorial es igual
$$
\vec{v}_P \wedge \vec{a}_P = \dot{s}\,\hat{t} \wedge \left( \ddot{s}\,\hat{t} + \frac{\dot{s}^2}{\rho}\,\hat{n} \right) = \frac{\dot{s}^3}{\rho}\,\hat{b} ,
$$
Porque $\hat{t} \wedge \hat{t} = \vec{0}$ y $\hat{t} \wedge \hat{n} = \hat{b}$. Tomando las magnitudes se obtiene $|\vec{v}_P \wedge \vec{a}_P| = \dfrac{|\dot{s}|^3}{\rho}$, de la cual sigue la tercera fórmula, dividiendo por $|\vec{v}_P|^3 = |\dot{s}|^3$, y la segunda, dividiendo por $|\vec{v}_P| = |\dot{s}|$.
:::
::::

:::attenzione
Un movimiento con una magnitud constante de la velocidad tiene una aceleración cero solo si la trayectoria es una recta. En el movimiento circular uniforme del radio $R$ y la velocidad angular $\omega$, uno tiene $|\vec{v}_P| = R\,\omega$ constantes, por tanto, $a_t = 0$; el radio de curvatura es igual a $R$, por tanto
$$
|\vec{a}_P| = a_n = \frac{(R\omega)^2}{R} = R\,\omega^2 \neq 0 .
$$
La aceleración se dirige hacia el centro y cambia la dirección de la velocidad sin cambiar su magnitud.
:::

## Movimientos planos en coordenadas polares

Cuando la trayectoria es plana y el problema tiene una simetría con respecto a un punto, como en los movimientos centrales o para partículas restringidas a una guía giratoria, es conveniente resolver la velocidad y la aceleración a lo largo de la dirección del radio y a lo largo de la dirección ortogonal.

:::definizione{#coordinate-polari titolo="Coordenadas polares y vectores unitarios radial y transversal"}
Supóngase que el movimiento tiene lugar en el plano $Oxy$ y sea $P \neq O$. Establecer $r = |P - O| > 0$ y deje $\vartheta$ ser el ángulo que $P - O$ forma con el eje $x$, medido en sentido antihorario, y, por tanto, que $P - O = r\,\hat{u}_r$ con
$$
\hat{u}_r = \cos\vartheta\,\hat{\imath} + \sin\vartheta\,\hat{\jmath} ,
\qquad
\hat{u}_\vartheta = -\sin\vartheta\,\hat{\imath} + \cos\vartheta\,\hat{\jmath} .
$$
El **vector de unidad radial** $\hat{u}_r$ tiene la dirección y la orientación de $P - O$; el **vector de unidad transversal** $\hat{u}_\vartheta$ se obtiene girando $\hat{u}_r$ por $\dfrac{\pi}{2}$ en sentido antihorario, por tanto, el par $(\hat{u}_r, \hat{u}_\vartheta)$ es ortonormal. A lo largo del movimiento el ángulo depende del tiempo, por tanto los dos vectores unitarios cambian de dirección y sus derivadas son iguales
$$
\dot{\hat{u}}_r = \dot{\vartheta}\,\hat{u}_\vartheta ,
\qquad
\dot{\hat{u}}_\vartheta = -\,\dot{\vartheta}\,\hat{u}_r ,
$$
como uno comprueba diferenciando con respecto al tiempo las dos expresiones escritas anteriormente. Estas derivadas son la razón por la cual las fórmulas para velocidad y aceleración en coordenadas polares contienen términos que no aparecen en coordenadas cartesianas.

::struttura{nodi="O,0,0;P,2.01,1.41" punti="0,0;2.01,1.41" linee="0,0 2.01,1.41;0.7,0.0 0.7,0.05 0.69,0.11 0.68,0.16 0.67,0.21 0.65,0.26 0.63,0.31 0.6,0.36 0.57,0.4" frecce="0,0,3.2,0,x;0,0,0,2.6,y;2.01,1.41,2.83,1.98,u_r;2.01,1.41,1.44,2.23,u_ϑ" etichette="1.0,0.85,r;0.82,0.14,ϑ" riferimento=0 titolo="Coordenadas polares en el plano: el vector unitario radial $\hat{u}_r$ tiene la dirección de $P - O$, el vector unitario transversal $\hat{u}_\vartheta$ se hace girar $\dfrac{\pi}{2}$ en sentido antihorario"}
:::

::::teorema{#velocita-accelerazione-polari titolo="Velocidad y aceleración en coordenadas polares"}
Sea el movimiento de $P$ plano, de clase $C^2$, con $r(t) > 0$. Entonces
$$
\vec{v}_P = \dot{r}\,\hat{u}_r + r\,\dot{\vartheta}\,\hat{u}_\vartheta ,
\qquad
\vec{a}_P = \big( \ddot{r} - r\,\dot{\vartheta}^2 \big)\,\hat{u}_r + \big( r\,\ddot{\vartheta} + 2\,\dot{r}\,\dot{\vartheta} \big)\,\hat{u}_\vartheta .
$$
Los componentes se denominan velocidad radial $\dot{r}$ y velocidad transversal $r\dot{\vartheta}$, aceleración radial $\ddot{r} - r\dot{\vartheta}^2$ y aceleración transversal $r\ddot{\vartheta} + 2\dot{r}\dot{\vartheta}$. El término $-r\dot{\vartheta}^2$ es la aceleración centrípeta del movimiento circular y el término $2\dot{r}\dot{\vartheta}$ es el término de Coriolis, que aparece cada vez que la partícula se aleja del centro mientras el radio gira.

Para una partícula que se mueve sobre una guía recta giratoria, con $r = u t$ y $\vartheta = \omega t$, se obtiene $\vec{v}_P = u\,\hat{u}_r + u\omega t\,\hat{u}_\vartheta$ y $\vec{a}_P = -u\omega^2 t\,\hat{u}_r + 2u\omega\,\hat{u}_\vartheta$, por tanto, la aceleración tiene una componente transversal constante incluso aunque la partícula se mueva con movimiento uniforme a lo largo de la guía.

:::dimostrazione
Parta de $P - O = r\,\hat{u}_r$ y diferencie con respecto al tiempo el producto de la función $r$ y el vector unitario $\hat{u}_r$:
$$
\vec{v}_P = \dot{r}\,\hat{u}_r + r\,\dot{\hat{u}}_r = \dot{r}\,\hat{u}_r + r\,\dot{\vartheta}\,\hat{u}_\vartheta ,
$$
donde se ha utilizado la derivada $\dot{\hat{u}}_r = \dot{\vartheta}\,\hat{u}_\vartheta$. Diferenciar una segunda vez se obtiene
$$
\begin{aligned}
\vec{a}_P &= \ddot{r}\,\hat{u}_r + \dot{r}\,\dot{\hat{u}}_r + \dot{r}\,\dot{\vartheta}\,\hat{u}_\vartheta + r\,\ddot{\vartheta}\,\hat{u}_\vartheta + r\,\dot{\vartheta}\,\dot{\hat{u}}_\vartheta \\[6pt]
&= \ddot{r}\,\hat{u}_r + \dot{r}\,\dot{\vartheta}\,\hat{u}_\vartheta + \dot{r}\,\dot{\vartheta}\,\hat{u}_\vartheta + r\,\ddot{\vartheta}\,\hat{u}_\vartheta - r\,\dot{\vartheta}^2\,\hat{u}_r \\[6pt]
&= \big( \ddot{r} - r\,\dot{\vartheta}^2 \big)\,\hat{u}_r + \big( r\,\ddot{\vartheta} + 2\,\dot{r}\,\dot{\vartheta} \big)\,\hat{u}_\vartheta ,
\end{aligned}
$$
donde en la segunda línea se han sustituido las derivadas de los dos vectores unitarios y en la tercera se han recogido los términos a lo largo de $\hat{u}_r$ y a lo largo de $\hat{u}_\vartheta$.
:::
::::

:::definizione{#velocita-areolare titolo="Velocidad areolar"}
Sea el movimiento de $P$ plano y sea $A(t)$ el área barrida por el segmento $OP$ entre el instante inicial y el instante $t$. La **velocidad de área** con respecto al polo $O$ es
$$
\frac{dA}{dt} = \frac{1}{2}\,\big| (P - O) \wedge \vec{v}_P \big| = \frac{1}{2}\,r^2\,\big| \dot{\vartheta} \big| ,
$$
donde la segunda igualdad sigue sustituyendo $P - O = r\,\hat{u}_r$ y la expresión polar de la velocidad, dado que $\hat{u}_r \wedge \hat{u}_r = \vec{0}$ y $\hat{u}_r \wedge \hat{u}_\vartheta = \hat{k}$. El área barrida en un intervalo corto es la del triángulo con vértices $O$, $P(t)$ y $P(t + \Delta t)$, que equivale a $\dfrac{1}{2}\,|(P - O) \wedge \Delta P|$ hasta infinitesimales de orden superior.

La velocidad de área mide la velocidad con la que el vector de posición barre el área, por tanto, es grande donde la partícula está lejos del polo y gira rápidamente. Para el movimiento circular uniforme del radio $R$ y la velocidad angular $\omega$ es igual a $\dfrac{1}{2}\,R^2\omega$, constante.

::struttura{nodi="O,0,0;P,2.27,0.92;Q,2.01,1.41" punti="0,0;2.27,0.92;2.01,1.41" poligoni="0,0 2.27,0.92 2.01,1.41" linee="1.73,1.73 1.83,1.63 1.93,1.51 2.02,1.39 2.11,1.25 2.18,1.11 2.25,0.96 2.3,0.81 2.35,0.65 2.39,0.49 2.42,0.33" frecce="0,0,3.2,0,x;0,0,0,2.6,y" etichette="1.3,0.72,ΔA" riferimento=0 titolo="Área barrida por el tramo $OP$ entre dos instantes cercanos: la velocidad areolar es igual a $\dfrac{1}{2}\,r^2\,\dot{\vartheta}$"}
:::

:::osservazione{#accelerazione-trasversa titolo="Aceleración transversal y velocidad areolar"}
De la expresión polar de la aceleración sigue la identidad
$$
r\,\ddot{\vartheta} + 2\,\dot{r}\,\dot{\vartheta} = \frac{1}{r}\,\frac{d}{dt}\big( r^2\,\dot{\vartheta} \big) ,
$$
que se comprueba diferenciando el producto de la derecha. Dado que $r > 0$, la aceleración transversal es cero en cada instante si y solo si $r^2\dot{\vartheta}$ es constante, es decir si y solo si la velocidad de área es constante. Esta equivalencia es el contenido cinemático de la segunda ley de Kepler y se utilizará en el estudio de movimientos centrales, en el tema sobre la dinámica de una partícula.
:::

## Movimientos notables

:::esempio{#moto-rettilineo-uniformemente-accelerato titolo="Movimiento rectilíneo uniformemente acelerado"}
La trayectoria es una recta, que se toma como el eje $x$, y la aceleración es constante, $\ddot{x} = a_0$. Integrando dos veces con los datos iniciales $x(0) = x_0$ y $\dot{x}(0) = v_0$ se obtiene
$$
\dot{x}(t) = v_0 + a_0 t ,
\qquad
x(t) = x_0 + v_0 t + \frac{1}{2}\,a_0 t^2 ,
$$
y, eliminando el tiempo entre los dos, la relación $\dot{x}^2 = v_0^2 + 2\,a_0\,(x - x_0)$. El radio de curvatura es infinito, por tanto, $a_n = 0$ y la aceleración es completamente tangencial.
:::

:::definizione{#moto-armonico titolo="Movimiento armónico simple"}
Una partícula se mueve con **movimiento armónico simple** de frecuencia angular $\omega > 0$ a lo largo del eje $x$ cuando
$$
\ddot{x} = -\,\omega^2 x .
$$
La solución general de esta ecuación diferencial lineal de segundo orden es $x(t) = A\cos(\omega t + \varphi)$, con $A \ge 0$ la **amplitud** y $\varphi$ la **fase inicial**; el movimiento es periódico con el **período** $T = \dfrac{2\pi}{\omega}$ y la frecuencia $\nu = \dfrac{1}{T}$. De los datos iniciales $x(0) = x_0$ y $\dot{x}(0) = v_0$ se obtiene
$$
A = \sqrt{x_0^2 + \frac{v_0^2}{\omega^2}} ,
$$
y los valores máximos de la magnitud de la velocidad y de la aceleración son $A\omega$ y $A\omega^2$.

El movimiento armónico simple describe las oscilaciones de una partícula unida a un resorte y, más generalmente, las pequeñas oscilaciones de un sistema sobre una configuración de equilibrio estable, como se ve en el tema sobre equilibrio, estabilidad y pequeñas oscilaciones.

::grafico{f="2*cos(1.5*x-0.6)" segmenti="0,2,9,2;0,-2,9,-2;0.4,0,0.4,2;4.59,0,4.59,2" etichette="2.2,0.3,T;8.2,2.25,A;7.9,-2.5,−A" xmin=0 xmax=9 ymin=-2.7 ymax=2.7 nomi="t,x" legenda=0 titolo="Movimiento armónico simple con amplitud $A$ y período $T = \dfrac{2\pi}{\omega}$"}
:::

:::esempio{#moto-circolare titolo="Movimiento circular"}
La partícula se desplaza a lo largo del círculo con el centro $O$ y el radio $R$ en el plano $Oxy$, por tanto, en coordenadas polares $r = R$ es constante y la única coordenada que varía es $\vartheta(t)$. De las fórmulas en coordenadas polares, con $\dot{r} = \ddot{r} = 0$,
$$
\vec{v}_P = R\,\dot{\vartheta}\,\hat{u}_\vartheta ,
\qquad
\vec{a}_P = -R\,\dot{\vartheta}^2\,\hat{u}_r + R\,\ddot{\vartheta}\,\hat{u}_\vartheta .
$$
La velocidad es tangente al círculo, por tanto, $\hat{u}_\vartheta = \hat{t}$ si $\dot{\vartheta} > 0$, y $-\hat{u}_r = \hat{n}$; la comparación con los componentes intrínsecos da $a_t = R\ddot{\vartheta}$ y $a_n = R\dot{\vartheta}^2$, de acuerdo con $\rho = R$ y $\dot{s} = R\dot{\vartheta}$. El movimiento es uniforme cuando $\dot{\vartheta} = \omega$ es constante, y en ese caso la aceleración es igual a $-R\omega^2\,\hat{u}_r$.
:::

:::esempio{#moto-elicoidale titolo="Movimiento helicoidal"}
La partícula se desplaza a lo largo de la hélice circular del radio $R$ y el paso $2\pi h$:
$$
P - O = R\cos(\omega t)\,\hat{\imath} + R\sin(\omega t)\,\hat{\jmath} + h\,\omega t\,\hat{k} .
$$
Diferenciando uno se obtiene $\vec{v}_P = \omega\big( -R\sin(\omega t)\,\hat{\imath} + R\cos(\omega t)\,\hat{\jmath} + h\,\hat{k} \big)$ y $\vec{a}_P = -R\omega^2 \big( \cos(\omega t)\,\hat{\imath} + \sin(\omega t)\,\hat{\jmath} \big)$, por tanto
$$
|\vec{v}_P| = \omega\sqrt{R^2 + h^2} ,
\qquad
s(t) = \omega t \sqrt{R^2 + h^2} ,
\qquad
\rho = \frac{R^2 + h^2}{R} .
$$
La magnitud de la velocidad es constante, por tanto, $a_t = 0$ y la aceleración es completamente normal, dirigida hacia el eje de la hélice y de magnitud $R\omega^2$. El radio de curvatura es mayor que $R$ y depende solo de la geometría de la hélice, no de la ley de tiempo con la que se viaja.
:::

## Sistema de referencia móvil y derivada de un vector

Una partícula limitada a una guía que gira, u observada desde una plataforma en movimiento, se describe más fácilmente en el sistema de referencia que se mueve con la restricción. Para comparar las dos descripciones, uno necesita saber cómo cambia la derivada de un vector cuando se cambia la trama.

:::definizione{#riferimento-mobile titolo="Sistemas de referencia fijo y móvil"}
El triedro $(O; x, y, z)$ con vectores unitarios constantes $\hat{\imath}$, $\hat{\jmath}$, $\hat{k}$ se llama **sistema de referencia fijo**. Un triedro $(\Omega; \xi, \eta, \zeta)$ cuyo origen $\Omega$ y cuyos vectores unitarios $\hat{e}_1(t)$, $\hat{e}_2(t)$, $\hat{e}_3(t)$ dependen del tiempo y se mantienen ortonormales en todo instante se llama **sistema de referencia móvil**. La posición de un punto $P$ se divide como
$$
P - O = (\Omega - O) + (P - \Omega) ,
$$
donde $\Omega - O$ describe el movimiento del origen móvil y $P - \Omega = \xi\,\hat{e}_1 + \eta\,\hat{e}_2 + \zeta\,\hat{e}_3$ la posición de $P$ como se ve desde el bastidor móvil.

Las coordenadas $\xi$, $\eta$, $\zeta$ son las medidas por un observador unido al sistema móvil. Las derivadas de $\xi$, $\eta$, $\zeta$ dan el movimiento de $P$ para ese observador, mientras que las derivadas de $x$, $y$, $z$ dan el movimiento para el observador fijo; los dos movimientos son diferentes y el vínculo entre ellos es el objeto de los teoremas que siguen.

::struttura{nodi="O,0,0;Ω,2.6,1.1;P,4.3,2.5" punti="0,0;2.6,1.1;4.3,2.5" frecce="0,0,1.5,0,x;0,0,0,1.5,y;2.6,1.1,3.8,1.5,ξ;2.6,1.1,2.2,2.3,η;0,0,2.6,1.1;2.6,1.1,4.3,2.5;0,0,4.3,2.5" etichette="1.25,0.28,Ω − O;3.05,2.05,P − Ω;1.75,1.2,P − O" riferimento=0 titolo="Sistema de referencia fijo con origen $O$ y sistema de referencia móvil con origen $\Omega$: la posición de $P$ se divide en $(\Omega - O) + (P - \Omega)$"}
:::

::::teorema{#formule-di-poisson titolo="Velocidad angular de un sistema de referencia móvil"}
Sean $\hat{e}_1(t)$, $\hat{e}_2(t)$, $\hat{e}_3(t)$ los vectores unitarios de una trama en movimiento, diferenciables y ortonormales en cada instante. Entonces existe un y solo un vector $\vec{\omega}(t)$, llamado la **velocidad angular** del sistema móvil, de tal manera que
$$
\dot{\hat{e}}_h = \vec{\omega} \wedge \hat{e}_h ,
\qquad h = 1, 2, 3 ,
$$
igualdades conocidas como **fórmulas de Poisson**.

El teorema reduce las nueve derivadas de los vectores unitarios móvil a tres números, los componentes de $\vec{\omega}$. En problemas de plano, el bastidor móvil gira alrededor del eje $z$ un ángulo $\vartheta(t)$, y luego $\vec{\omega} = \dot{\vartheta}\,\hat{k}$. El mismo vector $\vec{\omega}$ es la velocidad angular del cuerpo rígido unido a la tríada móvil, como se ve en el tema de la cinemática de un cuerpo rígido.

:::dimostrazione
Escribir cada derivado en la base móvil, $\dot{\hat{e}}_h = \displaystyle\sum_{k=1}^{3} a_{kh}\,\hat{e}_k$ con $a_{kh} = \dot{\hat{e}}_h \cdot \hat{e}_k$. De las condiciones de ortonormalidad $\hat{e}_h \cdot \hat{e}_k = \delta_{hk}$, que diferencian con respecto al tiempo, se obtiene
$$
\dot{\hat{e}}_h \cdot \hat{e}_k + \hat{e}_h \cdot \dot{\hat{e}}_k = 0 ,
\qquad \text{es decir} \qquad
a_{kh} + a_{hk} = 0 ,
$$
Por tanto, la matriz de los coeficientes es asimétrica y sus entradas diagonales son cero. Quedan tres coeficientes independientes, que se llaman
$$
\omega_1 = a_{32} , \qquad \omega_2 = a_{13} , \qquad \omega_3 = a_{21} ,
$$
y uno establece $\vec{\omega} = \omega_1\,\hat{e}_1 + \omega_2\,\hat{e}_2 + \omega_3\,\hat{e}_3$. Con esta elección se calcula
$$
\vec{\omega} \wedge \hat{e}_1 = \omega_2\,(\hat{e}_2 \wedge \hat{e}_1) + \omega_3\,(\hat{e}_3 \wedge \hat{e}_1) = \omega_3\,\hat{e}_2 - \omega_2\,\hat{e}_3 ,
$$
mientras que a partir de la simetría de sesgo $\dot{\hat{e}}_1 = a_{21}\,\hat{e}_2 + a_{31}\,\hat{e}_3 = \omega_3\,\hat{e}_2 - \omega_2\,\hat{e}_3$; los dos vectores coinciden. De la misma manera se comprueban las igualdades para $\hat{e}_2$ y para $\hat{e}_3$. Por último, si $\vec{\omega}\,'$ también satisface las tres igualdades, se tiene $(\vec{\omega} - \vec{\omega}\,') \wedge \hat{e}_h = \vec{0}$ para $h = 1, 2, 3$, por lo que el vector $\vec{\omega} - \vec{\omega}\,'$ es paralelo a tres direcciones linealmente independientes. Por tanto, es nulo y la velocidad angular es única.
:::
::::

::::teorema{#derivata-relativa titolo="Derivada de un vector en los dos sistemas de referencia"}
Sea $\vec{u}(t)$ un vector y sea $u_1$, $u_2$, $u_3$ sus componentes en la base móvil, y, por tanto, $\vec{u} = u_1\hat{e}_1 + u_2\hat{e}_2 + u_3\hat{e}_3$. La **derivada relativa** de $\vec{u}$ es el vector
$$
\frac{d^{*}\vec{u}}{dt} = \dot{u}_1\,\hat{e}_1 + \dot{u}_2\,\hat{e}_2 + \dot{u}_3\,\hat{e}_3 ,
$$
es la derivada calculada por el observador en movimiento, para el cual los vectores unitarios $\hat{e}_h$ son constantes. Entonces
$$
\frac{d\vec{u}}{dt} = \frac{d^{*}\vec{u}}{dt} + \vec{\omega} \wedge \vec{u} .
$$
La fórmula es la herramienta con la que uno pasa de un marco al otro: la derivada absoluta difiere de la relativa por el término $\vec{\omega} \wedge \vec{u}$, debido a la rotación de la base móvil. Aplicado a $\vec{u} = \vec{\omega}$ da $\dot{\vec{\omega}} = \dfrac{d^{*}\vec{\omega}}{dt}$, dado que $\vec{\omega} \wedge \vec{\omega} = \vec{0}$, es decir la derivada de la velocidad angular es la misma en los dos cuadros.

:::dimostrazione
Diferenciar con respecto al tiempo la expresión de $\vec{u}$ en la base móvil, recordando que los vectores unitarios dependen del tiempo:
$$
\frac{d\vec{u}}{dt} = \sum_{h=1}^{3} \dot{u}_h\,\hat{e}_h + \sum_{h=1}^{3} u_h\,\dot{\hat{e}}_h .
$$
La primera suma es la derivada relativa. En el segundo, sustituye las fórmulas $\dot{\hat{e}}_h = \vec{\omega} \wedge \hat{e}_h$ de Poisson y saca $\vec{\omega}$ de la suma, lo cual es legítimo porque el producto vectorial es lineal en el segundo factor:
$$
\sum_{h=1}^{3} u_h\,\big( \vec{\omega} \wedge \hat{e}_h \big) = \vec{\omega} \wedge \sum_{h=1}^{3} u_h\,\hat{e}_h = \vec{\omega} \wedge \vec{u} .
$$
Sumando las dos contribuciones se obtiene la fórmula.
:::
::::

## Composición de las velocidades

:::definizione{#moti-assoluto-relativo-trascinamento titolo="Movimiento absoluto, movimiento relativo y movimiento de transporte"}
Sea $P$ una partícula en movimiento y sea $(\Omega; \xi, \eta, \zeta)$ un sistema móvil de velocidad angular $\vec{\omega}$. Los vectores
$$
\vec{v}_a = \frac{d}{dt}(P - O) ,
\qquad
\vec{v}_r = \frac{d^{*}}{dt}(P - \Omega) ,
\qquad
\vec{v}_\tau = \vec{v}_\Omega + \vec{\omega} \wedge (P - \Omega)
$$
se llaman, respectivamente, **velocidad absoluta**, **velocidad relativa** y **velocidad de arrastre** de $P$. La velocidad relativa es la medida por el observador en movimiento y se calcula diferenciando las coordenadas $\xi$, $\eta$, $\zeta$. La velocidad de arrastre es la velocidad que tendría $P$ si estuviera rígidamente unida al bastidor móvil en la posición ocupada en el instante considerado.

El punto en el que en el instante $t$ ocupa la posición de $P$ y está unido a la tríada móvil se denomina punto de transporte, y su velocidad se obtiene de la fórmula fundamental de cinemática rígida aplicada a la tríada móvil, tratada en el tema sobre la cinemática de un cuerpo rígido.
:::

::::teorema{#composizione-velocita titolo="Teorema sobre la composición de las velocidades"}
Para cada partícula $P$ en movimiento y por cada sistema móvil
$$
\vec{v}_a = \vec{v}_\tau + \vec{v}_r = \vec{v}_\Omega + \vec{\omega} \wedge (P - \Omega) + \vec{v}_r .
$$
El teorema se utiliza en ambas direcciones: para obtener la velocidad absoluta de una partícula cuyo movimiento relativo es simple, como un deslizador que corre a lo largo de una guía giratoria, y para obtener la velocidad relativa cuando se conoce el movimiento absoluto. Si el sistema móvil se mueve con movimiento de traslación, entonces $\vec{\omega} = \vec{0}$, por tanto, $\vec{v}_a = \vec{v}_\Omega + \vec{v}_r$ y las velocidades se suman como en la composición galileana.

:::dimostrazione
Diferenciar con respecto al tiempo, en el cuadro fijo, la descomposición $P - O = (\Omega - O) + (P - \Omega)$:
$$
\vec{v}_a = \frac{d}{dt}(\Omega - O) + \frac{d}{dt}(P - \Omega) = \vec{v}_\Omega + \frac{d}{dt}(P - \Omega) .
$$
Al vector $P - \Omega$ se aplica el teorema sobre la derivada de un vector en los dos marcos, lo que da
$$
\frac{d}{dt}(P - \Omega) = \frac{d^{*}}{dt}(P - \Omega) + \vec{\omega} \wedge (P - \Omega) = \vec{v}_r + \vec{\omega} \wedge (P - \Omega) .
$$
Sustituyendo en la igualdad anterior y recogiendo los términos que forman $\vec{v}_\tau$ se obtiene la tesis.
:::
::::

:::esempio{titolo="Corredera en una guía giratoria"}
Una guía recta gira en el plano $Oxy$ alrededor de $O$ con el ángulo $\vartheta = \omega t$, y una corredera $P$ corre a lo largo de él con $|P - O| = s_0 + u t$. Tomar el sistema móvil con origen en $O$ y el primer vector unitario $\hat{e}_1$ a lo largo de la guía, y, por tanto, eso $\vec{\omega} = \omega\,\hat{k}$ y $P - O = (s_0 + ut)\,\hat{e}_1$. Dado que $\vec{v}_\Omega = \vec{0}$ y $\hat{k} \wedge \hat{e}_1 = \hat{e}_2$,
$$
\vec{v}_r = u\,\hat{e}_1 ,
\qquad
\vec{v}_\tau = \omega\,(s_0 + ut)\,\hat{e}_2 ,
\qquad
\vec{v}_a = u\,\hat{e}_1 + \omega\,(s_0 + ut)\,\hat{e}_2 .
$$
Las dos componentes coinciden con la velocidad radial y la velocidad transversal del teorema en coordenadas polares, con $r = s_0 + ut$ y $\dot{\vartheta} = \omega$, porque $\hat{e}_1 = \hat{u}_r$ y $\hat{e}_2 = \hat{u}_\vartheta$.
:::

## Composición de aceleraciones y aceleración de Coriolis

::::teorema{#composizione-accelerazioni titolo="Teorema sobre la composición de las aceleraciones"}
Para cada partícula $P$ en movimiento y por cada sistema móvil
$$
\vec{a}_a = \vec{a}_\tau + \vec{a}_r + \vec{a}_c ,
$$
donde
$$
\vec{a}_\tau = \vec{a}_\Omega + \dot{\vec{\omega}} \wedge (P - \Omega) + \vec{\omega} \wedge \big( \vec{\omega} \wedge (P - \Omega) \big) ,
\qquad
\vec{a}_r = \frac{d^{*2}}{dt^2}(P - \Omega) ,
\qquad
\vec{a}_c = 2\,\vec{\omega} \wedge \vec{v}_r
$$
son la **aceleración de arrastre**, la **aceleración relativa** y la **aceleración de Coriolis**, también llamada aceleración complementaria.

Con respecto a la composición de velocidades aparece un término más, $\vec{a}_c$, que depende conjuntamente de la rotación del marco y de la velocidad relativa de la partícula. En problemas de plano con $\vec{\omega} = \omega\,\hat{k}$ constante, la aceleración de arrastre se reduce a $-\omega^2\,(P - \Omega)$ si $\Omega$ está en reposo, es decir, a la aceleración centrípeta sola.

:::dimostrazione
Diferenciar con respecto al tiempo, en el sistema fijo, la igualdad $\vec{v}_a = \vec{v}_\Omega + \vec{\omega} \wedge (P - \Omega) + \vec{v}_r$, tratando los tres sumarios por separado. El primero da $\vec{a}_\Omega$. El segundo, por la regla para diferenciar un producto vectorial y por el teorema sobre la derivada de un vector en los dos marcos, da
$$
\frac{d}{dt}\Big[ \vec{\omega} \wedge (P - \Omega) \Big] = \dot{\vec{\omega}} \wedge (P - \Omega) + \vec{\omega} \wedge \Big[ \vec{v}_r + \vec{\omega} \wedge (P - \Omega) \Big] .
$$
El tercero, aplicando el mismo teorema al vector $\vec{v}_r$, da
$$
\frac{d\vec{v}_r}{dt} = \frac{d^{*}\vec{v}_r}{dt} + \vec{\omega} \wedge \vec{v}_r = \vec{a}_r + \vec{\omega} \wedge \vec{v}_r .
$$
Sumando las tres contribuciones, los dos términos $\vec{\omega} \wedge \vec{v}_r$ se suman y dan $2\,\vec{\omega} \wedge \vec{v}_r$; los otros se agrupan en $\vec{a}_\tau$ y $\vec{a}_r$, por tanto,
$$
\vec{a}_a = \underbrace{\vec{a}_\Omega + \dot{\vec{\omega}} \wedge (P - \Omega) + \vec{\omega} \wedge \big( \vec{\omega} \wedge (P - \Omega) \big)}_{\vec{a}_\tau} + \vec{a}_r + \underbrace{2\,\vec{\omega} \wedge \vec{v}_r}_{\vec{a}_c} .
$$
:::
::::

:::osservazione{#annullamento-coriolis titolo="Cuando la aceleración de Coriolis es cero"}
El producto vectorial $2\,\vec{\omega} \wedge \vec{v}_r$ es cero en tres casos:
- el sistema móvil se mueve con movimiento de traslación, por tanto, $\vec{\omega} = \vec{0}$;
- la partícula está en reposo relativo, por tanto, $\vec{v}_r = \vec{0}$, y luego $\vec{a}_a = \vec{a}_\tau$;
- la velocidad relativa es paralela a la velocidad angular, como para una partícula que se mueve a lo largo del eje de rotación del sistema móvil.

Fuera de estos casos, la aceleración de Coriolis es diferente de cero, y es ortogonal tanto a $\vec{\omega}$ como a $\vec{v}_r$. Para una partícula que se mueve sobre una guía radial de una plataforma giratoria en un plano ortogonal a $\vec{\omega}$ su magnitud es igual a $2\,\omega\,|\vec{v}_r|$ y su orientación es la de $\hat{u}_\vartheta$ si la partícula se aleja del centro.
:::

:::esempio{titolo="Partícula en una guía radial de una plataforma giratoria"}
Una plataforma gira alrededor del eje $z$ con velocidad angular constante $\vec{\omega} = \omega\,\hat{k}$ y una partícula $P$ se mueve sobre una guía radial con $|P - O| = u t$, donde $u$ es constante. En el bastidor fijado a la plataforma, el movimiento es uniforme rectilíneo, por tanto, $\vec{v}_r = u\,\hat{e}_1$ y $\vec{a}_r = \vec{0}$. Se tiene
$$
\vec{a}_\tau = -\,\omega^2\,u t\,\hat{e}_1 ,
\qquad
\vec{a}_c = 2\,\omega u\,\hat{e}_2 ,
\qquad
\vec{a}_a = -\,\omega^2 u t\,\hat{e}_1 + 2\,\omega u\,\hat{e}_2 .
$$
El mismo resultado se obtiene a partir de las fórmulas en coordenadas polares con $r = ut$ y $\vartheta = \omega t$, dado que $\ddot{r} - r\dot{\vartheta}^2 = -\omega^2 u t$ y $r\ddot{\vartheta} + 2\dot{r}\dot{\vartheta} = 2\omega u$. El observador conectado a la plataforma ve un movimiento sin aceleración, mientras que el observador fijo ve una aceleración distinta de cero.

::struttura{cerchi="0,0,2.4" punti="0,0,O,centro;1.23,1.03,P" linee="0,0 1.84,1.54" frecce="1.23,1.03,1.84,1.54,v_r;1.23,1.03,0.62,1.76,a_c" coppie="-1.2 -1.1,1,ω" titolo="Guía radial en una plataforma que gira con velocidad angular $\omega$: la velocidad relativa es radial, la aceleración de Coriolis es transversal"}
:::

## Casos notables de movimiento relativo

:::osservazione{#riferimento-traslante titolo="Sistema de referencia móvil en traslación"}
Si los vectores de unidad $\hat{e}_1$, $\hat{e}_2$, $\hat{e}_3$ son constantes, entonces $\vec{\omega} = \vec{0}$ y los dos teoremas de composición se reducen a
$$
\vec{v}_a = \vec{v}_\Omega + \vec{v}_r ,
\qquad
\vec{a}_a = \vec{a}_\Omega + \vec{a}_r .
$$
En particular, si $\Omega$ se mueve con movimiento rectilíneo uniforme, entonces $\vec{a}_\Omega = \vec{0}$ y las aceleraciones medidas en los dos cuadros coinciden. Esta es la propiedad que hace que los marcos inerciales sean equivalentes en la dinámica de una partícula.
:::

:::osservazione{#traiettoria-relativa titolo="Trayectoria relativa y trayectoria absoluta"}
La **trayectoria relativa** es el conjunto de las posiciones que ocupa $P$ en el fotograma móvil, es decir la imagen de las funciones $\xi(t)$, $\eta(t)$, $\zeta(t)$; es una curva diferente de la trayectoria absoluta. Una partícula en reposo en el bastidor fijo, a una distancia $d$ del eje de rotación de una tríada móvil que gira con velocidad angular constante $\omega$, tiene $\vec{v}_a = \vec{0}$, por tanto
$$
\vec{v}_r = -\,\vec{v}_\tau = -\,\vec{\omega} \wedge (P - \Omega) ,
$$
y su trayectoria relativa es el círculo del radio $d$ recorrido con la velocidad angular $-\omega$. Una partícula en movimiento rectilíneo uniforme que pasa a través del origen tiene en cambio una trayectoria relativa en espiral, con $r = u t$ y ángulo relativo $-\omega t$.
:::
