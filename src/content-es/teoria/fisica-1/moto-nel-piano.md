---
titolo: "Movimiento en el plano: movimiento de proyectiles y movimiento circular"
sommario: Cómo se expresan la posición, la velocidad y la aceleración mediante vectores en el plano, cómo se describen el movimiento de un proyectil y el movimiento circular uniforme y no uniforme, y cómo cambian las velocidades y las trayectorias al pasar de un sistema de referencia a otro en movimiento de traslación.
---

## Vectores de posición, velocidad y aceleración

:::definizione{#vettore-posizione titolo="Vector de posición y trayectoria"}
En el plano del movimiento se fija un sistema de referencia cartesiano $Oxy$ con vectores unitarios $\hat{\imath}$ y $\hat{\jmath}$. La posición de una partícula $P$ en el instante $t$ viene determinada por el **vector de posición**
$$
\vec{r}(t) = \overrightarrow{OP} = x(t)\,\hat{\imath} + y(t)\,\hat{\jmath} .
$$
La función $t \mapsto \vec{r}(t)$ es la **ecuación horaria** del movimiento y las funciones escalares $x(t)$ e $y(t)$ son las ecuaciones horarias de las proyecciones de $P$ sobre los dos ejes. El conjunto de puntos que ocupa $P$ al variar $t$ es la **trayectoria**. Al eliminar $t$ entre $x(t)$ e $y(t)$ se obtiene la ecuación cartesiana de la trayectoria. Por ejemplo, con $x$ e $y$ en metros y $t$ en segundos, de $x = 2t$ e $y = t^2$ se deduce $t = \dfrac{x}{2}$, por lo que la trayectoria es la parábola $y = \dfrac{x^2}{4}$.
:::

:::definizione{#velocita-media titolo="Desplazamiento y velocidad media"}
El **desplazamiento** entre los instantes $t$ y $t + \Delta t$ es el vector $\Delta\vec{r} = \vec{r}(t + \Delta t) - \vec{r}(t)$, que va de la posición inicial a la posición final. La **velocidad media** en el intervalo es
$$
\vec{v}_m = \frac{\Delta\vec{r}}{\Delta t} ,
$$
un vector que tiene la misma dirección y el mismo sentido que el desplazamiento y se mide en $\mathrm{m/s}$. El desplazamiento solo depende de las posiciones inicial y final, por lo que su módulo es, en general, menor que la longitud del tramo de trayectoria recorrido. Tras una vuelta completa a lo largo de una circunferencia, el desplazamiento es nulo y, por tanto, la velocidad media también lo es.
:::

:::definizione{#velocita-istantanea titolo="Velocidad instantánea"}
La **velocidad** en el instante $t$ es el límite de la velocidad media cuando $\Delta t \to 0$, es decir, la derivada del vector de posición
$$
\vec{v}(t) = \lim_{\Delta t \to 0} \frac{\Delta\vec{r}}{\Delta t} = \frac{d\vec{r}}{dt} = \frac{dx}{dt}\,\hat{\imath} + \frac{dy}{dt}\,\hat{\jmath} .
$$
Cuando $\Delta t$ tiende a cero, la dirección de la cuerda $\Delta\vec{r}$ tiende a la de la recta tangente, por lo que la velocidad es **tangente a la trayectoria** en el punto que ocupa la partícula y tiene el sentido del movimiento. El módulo $v = |\vec{v}| = \sqrt{v_x^2 + v_y^2}$ es la rapidez, es decir, la derivada respecto del tiempo de la longitud del arco recorrido. Para $\vec{r}(t) = 2t\,\hat{\imath} + t^2\,\hat{\jmath}$ se tiene $\vec{v}(t) = 2\,\hat{\imath} + 2t\,\hat{\jmath}$ y, en el instante $t = 1\,\mathrm{s}$, la velocidad tiene módulo $\sqrt{8}\,\mathrm{m/s} \approx 2{,}83\,\mathrm{m/s}$.

::grafico{f="x^2/4" vettori="0,0,2,1,r(t);0,0,4,4,r(t+Δt);2,1,4,4,Δr;2,1,3.2,2.2,v" punti="2,1,pieno;4,4,pieno" xmin=-0.6 xmax=5 ymin=-0.6 ymax=5 uguale=1 titolo="En la trayectoria $y = \dfrac{x^2}{4}$, el desplazamiento $\Delta\vec{r}$ es la cuerda entre las posiciones correspondientes a los instantes $t = 1\,\mathrm{s}$ y $t = 2\,\mathrm{s}$. La velocidad $\vec{v}$ en $(2, 1)$ es tangente a la trayectoria"}

:::

:::richiamo{titolo="Derivada de un vector"}
Si $\vec{r}(t) = x(t)\,\hat{\imath} + y(t)\,\hat{\jmath}$, con vectores unitarios $\hat{\imath}$ y $\hat{\jmath}$ fijos y componentes derivables, entonces $\dfrac{d\vec{r}}{dt} = \dfrac{dx}{dt}\,\hat{\imath} + \dfrac{dy}{dt}\,\hat{\jmath}$, es decir, se deriva componente a componente. Para las reglas de derivación se remite al tema de las derivadas de Cálculo I y, para la derivada de un vector, al tema de las magnitudes físicas y los vectores.
:::

:::definizione{#accelerazione titolo="Aceleración"}
La **aceleración media** en el intervalo $[t, t + \Delta t]$ es $\vec{a}_m = \dfrac{\Delta\vec{v}}{\Delta t}$ y la **aceleración** en el instante $t$ es la derivada de la velocidad
$$
\vec{a}(t) = \frac{d\vec{v}}{dt} = \frac{d^2\vec{r}}{dt^2} = \frac{dv_x}{dt}\,\hat{\imath} + \frac{dv_y}{dt}\,\hat{\jmath} ,
$$
que se mide en $\mathrm{m/s^2}$. La aceleración mide toda variación del vector velocidad, tanto de su módulo como de su dirección. Por tanto, un punto que recorre una curva con rapidez constante tiene una aceleración distinta de cero. Para $\vec{r}(t) = 2t\,\hat{\imath} + t^2\,\hat{\jmath}$ se obtiene $\vec{a} = 2\,\hat{\jmath}\ \mathrm{m/s^2}$, que es constante, mientras que la velocidad cambia tanto de módulo como de dirección.
:::

:::osservazione{#indipendenza-dei-moti titolo="Movimientos de las proyecciones"}
Puesto que las derivadas se calculan componente a componente, en las relaciones $v_x = \dfrac{dx}{dt}$ y $a_x = \dfrac{dv_x}{dt}$ solo intervienen magnitudes a lo largo del eje $x$, y lo mismo ocurre en el eje $y$. Por tanto, el movimiento en el plano equivale a dos movimientos rectilíneos simultáneos, el de la proyección sobre $x$ y el de la proyección sobre $y$, que solo tienen en común el tiempo. En cada eje se cumplen las leyes de la cinemática en una dimensión, para las que se remite al tema de la cinemática en una dimensión. El tiempo es la variable que relaciona los dos movimientos, por lo que, en general, se despeja de una ecuación de un eje y se sustituye en la ecuación del otro.
:::

## Movimiento con aceleración constante

::::teorema{#moto-accelerazione-costante titolo="Ecuaciones horarias con aceleración constante"}
Sea $\vec{a}$ constante y sean $\vec{r}_0$ y $\vec{v}_0$ la posición y la velocidad en el instante $t = 0$. Entonces, para todo $t$,
$$
\vec{v}(t) = \vec{v}_0 + \vec{a}\,t, \qquad \vec{r}(t) = \vec{r}_0 + \vec{v}_0\,t + \frac{1}{2}\,\vec{a}\,t^2 .
$$
Por componentes se tienen dos movimientos uniformemente acelerados, $x(t) = x_0 + v_{0x}\,t + \dfrac{1}{2}\,a_x t^2$ e $y(t) = y_0 + v_{0y}\,t + \dfrac{1}{2}\,a_y t^2$, y en cada eje se cumple la relación independiente del tiempo $v_x^2 = v_{0x}^2 + 2a_x\,(x - x_0)$ y la análoga para $y$. Las fórmulas describen cualquier movimiento con aceleración constante. El caso más importante es el movimiento de los cuerpos cerca de la superficie terrestre, con $\vec{a} = -g\,\hat{\jmath}$.

:::dimostrazione
Por definición de aceleración, $\dfrac{dv_x}{dt} = a_x$, con $a_x$ constante. Por el **teorema fundamental del cálculo integral**
$$
v_x(t) - v_{0x} = \int_0^t a_x\,dt' = a_x\,t ,
$$
por lo que $v_x(t) = v_{0x} + a_x t$. Puesto que $\dfrac{dx}{dt} = v_x$, al integrar de nuevo se obtiene
$$
x(t) - x_0 = \int_0^t \left( v_{0x} + a_x t' \right) dt' = v_{0x}\,t + \frac{1}{2}\,a_x t^2 .
$$
El mismo cálculo es válido para la componente $y$ y, al recomponer las componentes con los vectores unitarios, se obtienen las fórmulas vectoriales. Para obtener la relación independiente del tiempo, si $a_x \neq 0$, se despeja $t = \dfrac{v_x - v_{0x}}{a_x}$ de la ecuación de la velocidad y se sustituye en la ecuación de la posición. Al efectuar los cálculos se obtiene $x - x_0 = \dfrac{v_x^2 - v_{0x}^2}{2a_x}$, que es lo que se quería demostrar. Si $a_x = 0$, la relación se reduce a $v_x = v_{0x}$, que se cumple.
:::
::::

:::richiamo{titolo="Teorema fundamental del cálculo integral"}
Si $f$ es continua en $[a, b]$ y $F$ es una primitiva suya, es decir, $F' = f$, entonces $\displaystyle\int_a^b f(t)\,dt = F(b) - F(a)$. Se remite al tema de las integrales de Cálculo I.
:::

:::osservazione{#forma-della-traiettoria titolo="Forma de la trayectoria"}
Con aceleración constante y no nula, la trayectoria es un segmento de recta o un arco de parábola. Si $\vec{v}_0$ es nula o paralela a $\vec{a}$, el movimiento tiene lugar a lo largo de la recta que pasa por el punto inicial con la dirección de $\vec{a}$ y es un movimiento rectilíneo uniformemente acelerado. Si $\vec{v}_0$ y $\vec{a}$ no son paralelos, se elige el eje $y$ paralelo a $\vec{a}$. Entonces $a_x = 0$ y $v_{0x} \neq 0$, por lo que $x$ es una función de primer grado de $t$ e $y$ una función de segundo grado. Al despejar $t$ de $x$ y sustituir, $y$ resulta ser un polinomio de segundo grado en $x$, por lo que la trayectoria es una **parábola** de eje paralelo a $\vec{a}$. El movimiento de un proyectil es el principal ejemplo de este caso.
:::

## Movimiento de un proyectil

:::definizione{#moto-del-proiettile titolo="Movimiento de un proyectil"}
Se llama **movimiento de un proyectil** al movimiento de un cuerpo lanzado cerca de la superficie terrestre bajo las siguientes hipótesis. El cuerpo puede considerarse una partícula, la resistencia del aire es despreciable y la aceleración de la gravedad $\vec{g}$ es constante, está dirigida hacia abajo y tiene módulo $g = 9{,}81\,\mathrm{m/s^2}$. La última hipótesis es aceptable cuando las distancias recorridas son pequeñas en comparación con el radio terrestre. Se elige el eje $x$ horizontal en el sentido del lanzamiento, el eje $y$ vertical hacia arriba y el origen en el punto de lanzamiento. La velocidad inicial $\vec{v}_0$ tiene módulo $v_0$ y forma un ángulo $\theta$ con la horizontal, por lo que
$$
v_{0x} = v_0\cos\theta, \qquad v_{0y} = v_0\sin\theta ,
$$
y la aceleración es $\vec{a} = -g\,\hat{\jmath}$ en todo instante del vuelo, tanto en el ascenso como en el descenso.
:::

:::teorema{#leggi-orarie-del-proiettile titolo="Ecuaciones horarias del proyectil"}
Bajo las hipótesis del movimiento de un proyectil, si el lanzamiento se efectúa desde el origen en el instante $t = 0$, se cumple que
$$
x(t) = v_0\cos\theta\; t, \qquad y(t) = v_0\sin\theta\; t - \frac{1}{2}\,g\,t^2 ,
$$
$$
v_x(t) = v_0\cos\theta, \qquad v_y(t) = v_0\sin\theta - g\,t .
$$
Las fórmulas se deducen de las **ecuaciones horarias con aceleración constante** con $a_x = 0$ y $a_y = -g$. La proyección horizontal describe un movimiento rectilíneo uniforme y la proyección vertical, un movimiento uniformemente acelerado, como el de un cuerpo lanzado verticalmente con velocidad $v_0\sin\theta$. Por tanto, la componente horizontal de la velocidad permanece constante durante todo el vuelo, mientras que la componente vertical disminuye en $9{,}81\,\mathrm{m/s}$ cada segundo.

::grafico{curve="6*t,8*t-4.905*t^2,0,1.631" vettori="0,0,1.5,2,v₀;4.893,3.262,6.393,3.262,v;9.786,0,11.286,-2,v" segmenti="4.893,0,4.893,3.262" punti="4.893,3.262,pieno;9.786,0,pieno" etichette="4.3,1.5,H" xmin=-0.8 xmax=12 ymin=-2.6 ymax=4.4 uguale=1 titolo="Proyectil con $v_{0x} = 6\,\mathrm{m/s}$ y $v_{0y} = 8\,\mathrm{m/s}$. Las velocidades se representan a escala. La componente horizontal permanece constante y la vertical se anula en el punto más alto y después se hace negativa"}

:::

::::teorema{#traiettoria-parabolica titolo="Trayectoria parabólica"}
Bajo las hipótesis del movimiento de un proyectil, con $-\dfrac{\pi}{2} < \theta < \dfrac{\pi}{2}$, la trayectoria es la parábola
$$
y = \tan\theta\; x - \frac{g}{2\,v_0^2\cos^2\theta}\; x^2 ,
$$
de eje vertical y concavidad hacia abajo. La ecuación da la altura del proyectil en función de la distancia horizontal al punto de lanzamiento, sin que intervenga el tiempo. Por tanto, permite determinar si el proyectil supera un obstáculo o alcanza un objetivo de coordenadas dadas. Para $\theta = \dfrac{\pi}{2}$, el lanzamiento es vertical y la trayectoria es un segmento del eje $y$.

:::dimostrazione
Puesto que $-\dfrac{\pi}{2} < \theta < \dfrac{\pi}{2}$, se tiene $\cos\theta > 0$ y de la ecuación horaria de $x$ se deduce $t = \dfrac{x}{v_0\cos\theta}$. Al sustituir en la ecuación horaria de $y$ se obtiene
$$
\begin{aligned}
y &= v_0\sin\theta\,\frac{x}{v_0\cos\theta} - \frac{1}{2}\,g\,\frac{x^2}{v_0^2\cos^2\theta} \\[6pt]
&= \tan\theta\; x - \frac{g}{2\,v_0^2\cos^2\theta}\; x^2 ,
\end{aligned}
$$
que es un polinomio de segundo grado en $x$ con coeficiente de $x^2$ negativo.
:::
::::

## Altura máxima, tiempo de vuelo y alcance

::::teorema{#altezza-massima titolo="Altura máxima"}
Bajo las hipótesis del movimiento de un proyectil, con $0 < \theta \le \dfrac{\pi}{2}$, el proyectil alcanza el punto más alto de la trayectoria en el instante $t_H = \dfrac{v_0\sin\theta}{g}$ y la **altura máxima** respecto al punto de lanzamiento es
$$
H = \frac{v_0^2\sin^2\theta}{2g} .
$$
La altura máxima solo depende de la componente vertical de la velocidad inicial, $H = \dfrac{v_{0y}^2}{2g}$, y es la misma que se obtendría al lanzar el cuerpo verticalmente con velocidad $v_{0y}$. Para $v_{0x} = 6\,\mathrm{m/s}$ y $v_{0y} = 8\,\mathrm{m/s}$ se obtienen $t_H = 0{,}815\,\mathrm{s}$ y $H = 3{,}26\,\mathrm{m}$.

:::dimostrazione
En el punto más alto, la altura $y(t)$ tiene un máximo, por lo que su derivada $v_y(t) = v_0\sin\theta - g\,t$ se anula. Esto ocurre para $t_H = \dfrac{v_0\sin\theta}{g}$, que es positivo porque $\sin\theta > 0$. Antes de $t_H$ se tiene $v_y > 0$ y el proyectil asciende, mientras que después se tiene $v_y < 0$ y desciende. Al sustituir $t_H$ en la ecuación horaria de $y$ se obtiene
$$
\begin{aligned}
H = y(t_H) &= v_0\sin\theta\,\frac{v_0\sin\theta}{g} - \frac{1}{2}\,g\,\frac{v_0^2\sin^2\theta}{g^2} \\[6pt]
&= \frac{v_0^2\sin^2\theta}{g} - \frac{v_0^2\sin^2\theta}{2g} = \frac{v_0^2\sin^2\theta}{2g} .
\end{aligned}
$$
:::
::::

::::teorema{#tempo-di-volo-e-gittata titolo="Tiempo de vuelo y alcance"}
Bajo las hipótesis del movimiento de un proyectil, con $0 < \theta < \dfrac{\pi}{2}$ y el punto de llegada a la misma altura que el de lanzamiento, el **tiempo de vuelo** y el **alcance**, es decir, la distancia horizontal entre los puntos de lanzamiento y de llegada, son
$$
T = \frac{2\,v_0\sin\theta}{g}, \qquad R = \frac{v_0^2\sin 2\theta}{g} .
$$
El tiempo de vuelo es el doble de $t_H$, por lo que el ascenso y el descenso tienen la misma duración y la trayectoria es simétrica respecto de la recta vertical que pasa por el punto más alto. Con $v_{0x} = 6\,\mathrm{m/s}$ y $v_{0y} = 8\,\mathrm{m/s}$ se tienen $T = 1{,}63\,\mathrm{s}$ y $R = v_{0x}\,T = 9{,}79\,\mathrm{m}$. Las fórmulas son válidas *solo* si la altura de llegada coincide con la de lanzamiento. En los demás casos, el instante de llegada se obtiene de la ecuación $y(t) = y_f$, donde $y_f$ es la altura de llegada.

:::dimostrazione
El proyectil vuelve a la altura de lanzamiento cuando $y(t) = 0$, es decir, cuando
$$
v_0\sin\theta\; t - \frac{1}{2}\,g\,t^2 = t \left( v_0\sin\theta - \frac{1}{2}\,g\,t \right) = 0 .
$$
La solución $t = 0$ es el instante del lanzamiento, por lo que el instante de llegada es $T = \dfrac{2\,v_0\sin\theta}{g}$. En ese instante, la coordenada horizontal vale
$$
R = x(T) = v_0\cos\theta\,\frac{2\,v_0\sin\theta}{g} = \frac{v_0^2 \cdot 2\sin\theta\cos\theta}{g} = \frac{v_0^2\sin 2\theta}{g} ,
$$
por la **fórmula del ángulo doble** $\sin 2\theta = 2\sin\theta\cos\theta$.
:::
::::

:::osservazione{#gittata-massima titolo="Alcance máximo y ángulos complementarios"}
Para un mismo valor de $v_0$, el alcance depende de $\theta$ a través de $\sin 2\theta$, cuyo valor máximo es $1$ para $2\theta = 90^\circ$. Por tanto, el **alcance máximo** se obtiene para $\theta = 45^\circ$ y vale $R_{\max} = \dfrac{v_0^2}{g}$. Además, $\sin(180^\circ - 2\theta) = \sin 2\theta$, por lo que los ángulos complementarios $\theta$ y $90^\circ - \theta$ dan el mismo alcance. En el lanzamiento con mayor ángulo, el proyectil alcanza una altura mayor y permanece en vuelo más tiempo, con una componente horizontal de la velocidad menor. Con $v_0 = 20\,\mathrm{m/s}$, los lanzamientos a $30^\circ$ y a $60^\circ$ tienen un alcance de $35{,}3\,\mathrm{m}$, mientras que el lanzamiento a $45^\circ$ llega a $40{,}8\,\mathrm{m}$.

::grafico{curve="14.142*t,14.142*t-4.905*t^2,0,2.8832;17.3205*t,10*t-4.905*t^2,0,2.0387;10*t,17.3205*t-4.905*t^2,0,3.5312" punti="35.31,0,pieno;40.77,0,pieno" etichette="21,11.2,45°;24,5.4,30°;19.5,15.8,60°" xmin=-5 xmax=45 ymin=-2 ymax=18 uguale=1 titolo="Lanzamientos con $v_0 = 20\,\mathrm{m/s}$ a $30^\circ$, $45^\circ$ y $60^\circ$. Los ángulos complementarios dan el mismo alcance de $35{,}3\,\mathrm{m}$ y el lanzamiento a $45^\circ$ llega más lejos"}

:::

## Lanzamientos desde cierta altura

:::osservazione{#lancio-orizzontale titolo="Lanzamiento horizontal"}
Si el cuerpo se lanza horizontalmente desde una altura $h$ sobre el suelo, se sitúa el origen en el suelo, en la vertical del punto de lanzamiento, y las ecuaciones horarias son
$$
x(t) = v_0\,t, \qquad y(t) = h - \frac{1}{2}\,g\,t^2 .
$$
El cuerpo toca el suelo cuando $y = 0$, por lo que el **tiempo de caída** y la distancia horizontal recorrida son
$$
t_c = \sqrt{\frac{2h}{g}}, \qquad d = v_0\,\sqrt{\frac{2h}{g}} .
$$
El tiempo de caída no depende de $v_0$ porque, en todos los casos, el movimiento vertical comienza con velocidad vertical nula. Un cuerpo lanzado horizontalmente y otro que se deja caer desde la misma altura en el mismo instante tocan el suelo a la vez. En el instante del impacto, $v_x = v_0$ y $v_y = -g\,t_c$, y el ángulo $\beta$ que forma la velocidad por debajo de la horizontal cumple $\tan\beta = \dfrac{|v_y|}{v_x}$. Para $h = 20\,\mathrm{m}$ y $v_0 = 8{,}0\,\mathrm{m/s}$ se tienen $t_c = 2{,}02\,\mathrm{s}$ y $d = 16{,}2\,\mathrm{m}$.

::grafico{curve="8*t,20-4.905*t^2,0,2.0193" punti="0,20,pieno;4,18.774,pieno;8,15.095,pieno;12,8.964,pieno;16,0.38,pieno" segmenti="4,18.774,4,0;8,15.095,8,0;12,8.964,12,0;16,0.38,16,0;4,18.774,0,18.774;8,15.095,0,15.095;12,8.964,0,8.964" xmin=-2 xmax=18 ymin=-3 ymax=24 uguale=1 titolo="Lanzamiento horizontal desde $h = 20\,\mathrm{m}$ con $v_0 = 8{,}0\,\mathrm{m/s}$ y posiciones cada $0{,}5\,\mathrm{s}$. Los desplazamientos horizontales son iguales y los verticales aumentan con el tiempo"}

:::

:::osservazione{#lancio-da-quota titolo="Lanzamiento desde cierta altura con un ángulo cualquiera"}
Si el punto de llegada está a una altura $y_f$ distinta de la de lanzamiento $y_0$, las fórmulas del tiempo de vuelo y del alcance no son aplicables. El instante de llegada se obtiene resolviendo la ecuación de segundo grado
$$
y_0 + v_0\sin\theta\; t - \frac{1}{2}\,g\,t^2 = y_f ,
$$
y al sustituir la solución en $x(t)$ se obtiene la distancia horizontal. Si el punto de llegada está por debajo del punto de lanzamiento, el producto de las soluciones es negativo, por lo que la ecuación tiene una única solución positiva, que es la que se busca. Si el punto de llegada está más alto y se puede alcanzar, hay dos soluciones positivas. La primera corresponde al paso durante el ascenso y la segunda, al paso durante el descenso. Cuando se conoce la distancia horizontal a un objetivo, la ecuación de la **trayectoria parabólica** da directamente la altura a la que pasa el proyectil.
:::

::::teorema{#velocita-e-quota titolo="Velocidad en función de la altura"}
Bajo las hipótesis del movimiento de un proyectil, si el cuerpo parte de la altura $y_0$ con una velocidad de módulo $v_0$, en el instante en que se encuentra a la altura $y$ el módulo de su velocidad es
$$
v = \sqrt{v_0^2 - 2g\,(y - y_0)} ,
$$
cualquiera que sea la dirección del lanzamiento. Por tanto, el módulo de la velocidad solo depende de la diferencia de altura. Un cuerpo lanzado desde $h = 20\,\mathrm{m}$ con $v_0 = 8{,}0\,\mathrm{m/s}$ llega al suelo con $v = \sqrt{64 + 2 \cdot 9{,}81 \cdot 20}\,\mathrm{m/s} = 21{,}4\,\mathrm{m/s}$, tanto si el lanzamiento es horizontal como si se realiza en cualquier otra dirección. La misma relación se obtiene a partir de la conservación de la energía mecánica, para la que se remite al tema del trabajo y la energía.

:::dimostrazione
La componente horizontal de la velocidad es constante, $v_x = v_{0x}$. Para la componente vertical se cumple la relación independiente del tiempo de las **ecuaciones horarias con aceleración constante** con $a_y = -g$, es decir, $v_y^2 = v_{0y}^2 - 2g\,(y - y_0)$. Al sumar los cuadrados de las componentes se obtiene
$$
v^2 = v_x^2 + v_y^2 = v_{0x}^2 + v_{0y}^2 - 2g\,(y - y_0) = v_0^2 - 2g\,(y - y_0) ,
$$
de donde se deduce el resultado al extraer la raíz cuadrada.
:::
::::

## Movimiento circular uniforme

:::definizione{#posizione-angolare titolo="Posición angular y abscisa curvilínea"}
Un punto describe un **movimiento circular** si su trayectoria es una circunferencia. Con el origen en el centro y radio $R$, la posición del punto viene determinada por el ángulo $\theta(t)$ que forma el vector de posición con el eje $x$, medido en radianes y positivo en sentido antihorario. Se tiene
$$
\vec{r}(t) = R\cos\theta(t)\,\hat{\imath} + R\sin\theta(t)\,\hat{\jmath} .
$$
La longitud del arco comprendido entre el eje $x$ y el punto es la **abscisa curvilínea** $s = R\,\theta$. Esta relación se cumple porque la medida de un ángulo en radianes es el cociente entre la longitud del arco y el radio. Así, un punto situado en una circunferencia de radio $2\,\mathrm{m}$ que gira un ángulo de $1\,\mathrm{rad}$ recorre un arco de $2\,\mathrm{m}$.

::grafico{curve="2*cos(t),2*sin(t),0,1;2*cos(t),2*sin(t),1,6.29" segmenti="0,0,2,0;0,0,1.081,1.683" punti="1.081,1.683,pieno,P" etichette="0.45,0.18,θ;2.02,1.08,s;0.2,1.05,R" xmin=-2.6 xmax=2.8 ymin=-2.6 ymax=2.6 uguale=1 titolo="La posición angular $\theta$ determina el punto $P$ en la circunferencia de radio $R$ y el arco coloreado tiene longitud $s = R\,\theta$"}

:::

:::definizione{#velocita-angolare titolo="Velocidad angular"}
La **velocidad angular** es la derivada de la posición angular,
$$
\omega = \frac{d\theta}{dt} ,
$$
que se mide en $\mathrm{rad/s}$. Para un movimiento en sentido antihorario, $\omega > 0$ y, al derivar $s = R\,\theta$, se obtiene la rapidez $v = \dfrac{ds}{dt} = \omega R$. En sentido horario, $\omega < 0$ y $v = |\omega|\,R$. El movimiento circular se denomina **uniforme** si $\omega$ es constante. En este caso, $\theta(t) = \theta_0 + \omega\,t$ y el punto recorre arcos iguales en tiempos iguales. Todos los puntos de un disco rígido en rotación tienen la misma velocidad angular, mientras que su rapidez aumenta en proporción a la distancia al eje.
:::

:::definizione{#periodo-e-frequenza titolo="Período y frecuencia"}
En el movimiento circular uniforme, el **período** $T$ es el tiempo que se tarda en dar una vuelta completa y la **frecuencia** $f$ es el número de vueltas que se dan en un segundo. Por tanto,
$$
T = \frac{2\pi}{\omega} = \frac{2\pi R}{v}, \qquad f = \frac{1}{T} = \frac{\omega}{2\pi} .
$$
La frecuencia se mide en hercios, con $1\,\mathrm{Hz} = 1\,\mathrm{s^{-1}}$. En las aplicaciones técnicas también se emplean las revoluciones por minuto y una revolución por minuto equivale a $\dfrac{1}{60}\,\mathrm{Hz}$. Un punto situado a $0{,}50\,\mathrm{m}$ del eje de una rueda que da una vuelta en $2{,}0\,\mathrm{s}$ tiene $f = 0{,}50\,\mathrm{Hz}$, $\omega = \pi\,\mathrm{rad/s} \approx 3{,}14\,\mathrm{rad/s}$ y $v = \omega R = 1{,}57\,\mathrm{m/s}$.
:::

::::teorema{#accelerazione-centripeta titolo="Aceleración centrípeta"}
En el movimiento circular uniforme de radio $R$ y velocidad angular $\omega$, la aceleración se dirige en todo instante hacia el centro de la circunferencia y tiene módulo
$$
a_n = \omega^2 R = \frac{v^2}{R} .
$$
En forma vectorial, con el origen en el centro, $\vec{a} = -\omega^2\,\vec{r}$. Esta aceleración se denomina **aceleración centrípeta**. El módulo de la velocidad permanece constante y la aceleración mide la rapidez con que gira la dirección de la velocidad. Para la rueda que da una vuelta en $2{,}0\,\mathrm{s}$, a $0{,}50\,\mathrm{m}$ del eje se tiene $a_n = \pi^2 \cdot 0{,}50\,\mathrm{m/s^2} = 4{,}93\,\mathrm{m/s^2}$. Un cuerpo describe un movimiento circular uniforme solo si la fuerza resultante que actúa sobre él está dirigida hacia el centro. Para este aspecto se remite al tema de las leyes de Newton.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" vettori="1.732,1,1.032,2.212,v;1.732,1,0.693,0.4,a" segmenti="0,0,1.732,1" punti="1.732,1,pieno,P;0,0,pieno" xmin=-2.6 xmax=2.8 ymin=-2.6 ymax=2.6 uguale=1 titolo="En el movimiento circular uniforme, la velocidad es tangente a la circunferencia y la aceleración se dirige a lo largo del radio hacia el centro"}

:::dimostrazione
Se toma $\varphi(t) = \omega t + \theta_0$, de modo que la ecuación horaria es $\vec{r}(t) = R\cos\varphi\,\hat{\imath} + R\sin\varphi\,\hat{\jmath}$. Al derivar componente a componente mediante la regla de la cadena se obtiene
$$
\vec{v}(t) = -\omega R\sin\varphi\,\hat{\imath} + \omega R\cos\varphi\,\hat{\jmath} ,
$$
cuyo módulo es $|\omega|\,R$ y que es ortogonal a $\vec{r}$, puesto que $\vec{r} \cdot \vec{v} = -\omega R^2\cos\varphi\sin\varphi + \omega R^2\sin\varphi\cos\varphi = 0$. Al derivar de nuevo se obtiene
$$
\vec{a}(t) = -\omega^2 R\cos\varphi\,\hat{\imath} - \omega^2 R\sin\varphi\,\hat{\jmath} = -\omega^2\,\vec{r}(t) .
$$
Por tanto, $\vec{a}$ tiene sentido opuesto a $\vec{r}$, es decir, apunta hacia el centro, y su módulo es $\omega^2 R$. Puesto que $v = |\omega|\,R$, también se tiene $\omega^2 R = \dfrac{v^2}{R}$.
:::
::::

:::richiamo{titolo="Derivadas de funciones compuestas con el seno y el coseno"}
Por la regla de la cadena, $\dfrac{d}{dt}\cos(\omega t + \theta_0) = -\omega\sin(\omega t + \theta_0)$ y $\dfrac{d}{dt}\sin(\omega t + \theta_0) = \omega\cos(\omega t + \theta_0)$. Se remite al tema de las derivadas de Cálculo I.
:::

## Movimiento circular no uniforme

:::definizione{#accelerazione-angolare titolo="Aceleración angular"}
Si la velocidad angular varía con el tiempo, el movimiento circular es **no uniforme** y la **aceleración angular** es
$$
\alpha = \frac{d\omega}{dt} = \frac{d^2\theta}{dt^2} ,
$$
y se mide en $\mathrm{rad/s^2}$. Si $\alpha$ tiene el mismo signo que $\omega$, la rotación se acelera y, si tiene signo opuesto, se ralentiza. Un disco que pasa de manera uniforme del reposo a $\omega = 12\,\mathrm{rad/s}$ en $4{,}0\,\mathrm{s}$ tiene una aceleración angular $\alpha = 3{,}0\,\mathrm{rad/s^2}$.
:::

:::teorema{#moto-circolare-uniformemente-accelerato titolo="Movimiento circular uniformemente acelerado"}
Si $\alpha$ es constante y en el instante $t = 0$ la posición angular es $\theta_0$ y la velocidad angular es $\omega_0$, entonces
$$
\begin{aligned}
\omega(t) &= \omega_0 + \alpha\,t \\[6pt]
\theta(t) &= \theta_0 + \omega_0\,t + \frac{1}{2}\,\alpha\,t^2 \\[6pt]
\omega^2 &= \omega_0^2 + 2\alpha\,(\theta - \theta_0) .
\end{aligned}
$$
Son las leyes del movimiento rectilíneo uniformemente acelerado con $\theta$, $\omega$, $\alpha$ en lugar de $x$, $v$, $a$, y se deducen mediante la misma integración que las **ecuaciones horarias con aceleración constante**. El número de vueltas efectuadas es $\dfrac{\theta - \theta_0}{2\pi}$. El disco que parte del reposo con $\alpha = 3{,}0\,\mathrm{rad/s^2}$ gira en $4{,}0\,\mathrm{s}$ un ángulo de $\dfrac{1}{2} \cdot 3{,}0 \cdot 4{,}0^2\,\mathrm{rad} = 24\,\mathrm{rad}$, es decir, da $3{,}8$ vueltas.
:::

::::teorema{#accelerazione-tangenziale-e-normale titolo="Aceleración tangencial y aceleración centrípeta"}
Considérese un punto que describe un movimiento circular de radio $R$ en sentido antihorario, con velocidad angular $\omega(t) > 0$ y aceleración angular $\alpha(t)$. Si $\hat{u}_t$ es el vector unitario tangente en el sentido del movimiento y $\hat{u}_n$ es el vector unitario dirigido desde el punto hacia el centro, la aceleración es
$$
\vec{a} = a_t\,\hat{u}_t + a_n\,\hat{u}_n, \qquad a_t = \frac{dv}{dt} = \alpha R, \qquad a_n = \frac{v^2}{R} = \omega^2 R ,
$$
y su módulo es $|\vec{a}| = \sqrt{a_t^2 + a_n^2}$. La **aceleración tangencial** $a_t$ mide la variación del módulo de la velocidad y la **aceleración centrípeta** $a_n$, la variación de su dirección. Para un punto situado a $R = 0{,}40\,\mathrm{m}$ del eje, en el instante en que $\omega = 5{,}0\,\mathrm{rad/s}$ y $\alpha = 2{,}0\,\mathrm{rad/s^2}$ se tienen $a_t = 0{,}80\,\mathrm{m/s^2}$, $a_n = 10\,\mathrm{m/s^2}$ y $|\vec{a}| = 10{,}0\,\mathrm{m/s^2}$.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" vettori="1,1.732,0.221,2.182,aₜ;1,1.732,0.25,0.433,aₙ;1,1.732,-0.529,0.883,a" segmenti="0.221,2.182,-0.529,0.883;0.25,0.433,-0.529,0.883" punti="1,1.732,pieno;0,0,pieno" xmin=-2.6 xmax=2.8 ymin=-2.6 ymax=2.6 uguale=1 titolo="En un movimiento circular que se acelera en sentido antihorario, la aceleración $\vec{a}$ es la suma de la componente tangencial $a_t$ y la componente centrípeta $a_n$"}

:::dimostrazione
Con el origen en el centro, el vector unitario radial es $\hat{u}_r = \cos\theta\,\hat{\imath} + \sin\theta\,\hat{\jmath}$, por lo que $\hat{u}_n = -\hat{u}_r$, y el vector unitario tangente en sentido antihorario es $\hat{u}_t = -\sin\theta\,\hat{\imath} + \cos\theta\,\hat{\jmath}$. Al derivar $\vec{r} = R\,\hat{u}_r$, con $R$ constante y $\theta = \theta(t)$, se obtiene $\vec{v} = R\,\omega\,\hat{u}_t = v\,\hat{u}_t$. Al derivar el producto $v\,\hat{u}_t$ se tiene
$$
\vec{a} = \frac{dv}{dt}\,\hat{u}_t + v\,\frac{d\hat{u}_t}{dt} ,
$$
y por la regla de la cadena
$$
\frac{d\hat{u}_t}{dt} = -\omega\cos\theta\,\hat{\imath} - \omega\sin\theta\,\hat{\jmath} = -\omega\,\hat{u}_r = \omega\,\hat{u}_n ,
$$
por lo que $\vec{a} = \dfrac{dv}{dt}\,\hat{u}_t + v\,\omega\,\hat{u}_n$. Por último, de $v = \omega R$ se deducen $\dfrac{dv}{dt} = \alpha R$ y $v\,\omega = \omega^2 R = \dfrac{v^2}{R}$. Puesto que $\hat{u}_t$ y $\hat{u}_n$ son ortogonales, el módulo se deduce del teorema de Pitágoras.
:::
::::

:::osservazione{#raggio-di-curvatura titolo="Componentes intrínsecas en una trayectoria cualquiera"}
La descomposición es válida para toda trayectoria plana regular y en cada punto se tiene $\vec{a} = \dfrac{dv}{dt}\,\hat{u}_t + \dfrac{v^2}{\rho}\,\hat{u}_n$, donde $\rho$ es el **radio de curvatura**, es decir, el radio de la circunferencia que mejor aproxima la trayectoria cerca del punto, y $\hat{u}_n$ está dirigido hacia el centro de esa circunferencia. En general, $a_t$ y $a_n$ se calculan proyectando $\vec{a}$ sobre la dirección de $\vec{v}$, con $a_t = \dfrac{\vec{a} \cdot \vec{v}}{v}$ y $a_n = \sqrt{|\vec{a}|^2 - a_t^2}$, y después se obtiene $\rho = \dfrac{v^2}{a_n}$. En el punto más alto de la trayectoria de un proyectil, la velocidad es horizontal y vale $v_{0x}$, mientras que la aceleración $g$ es vertical y, por tanto, enteramente centrípeta. Por ello, en ese punto $\rho = \dfrac{v_{0x}^2}{g}$, que para $v_{0x} = 6{,}0\,\mathrm{m/s}$ vale $3{,}67\,\mathrm{m}$.
:::

## Movimientos relativos y transformaciones de Galileo

:::definizione{#sistemi-in-moto-relativo titolo="Sistemas de referencia en movimiento relativo"}
La posición, la velocidad y la trayectoria de un punto dependen del **sistema de referencia** del observador. Se consideran dos sistemas, $S$ con origen $O$ y ejes $x$, $y$, y $S'$ con origen $O'$ y ejes $x'$, $y'$. Se dice que $S'$ está en **movimiento de traslación** respecto a $S$ si sus ejes permanecen paralelos a los de $S$. La velocidad $\vec{V}$ del origen $O'$ medida en $S$ se denomina **velocidad de arrastre**. El vagón de un tren en una vía rectilínea y el andén de la estación son dos sistemas de este tipo. Un pasajero sentado está en reposo en el sistema del vagón y en movimiento en el sistema del andén.
:::

::::teorema{#trasformazioni-di-galileo titolo="Transformaciones de Galileo"}
Supóngase que $S'$ se traslada respecto a $S$ con velocidad $\vec{V}$ constante y que los orígenes coinciden en el instante $t = 0$. Entonces un punto $P$ que en $S'$ tiene vector de posición $\vec{r}\,'$ tiene en $S$ el vector de posición
$$
\vec{r} = \vec{r}\,' + \vec{V}\,t, \qquad t = t' .
$$
Si $\vec{V}$ está dirigida a lo largo del eje $x$, las transformaciones por componentes son $x = x' + V t$ e $y = y'$. La igualdad $t = t'$ expresa la hipótesis de que el tiempo transcurre del mismo modo para los dos observadores. Esta hipótesis se cumple con muy buena aproximación para velocidades pequeñas frente a la velocidad de la luz, mientras que para velocidades comparables a ella las transformaciones de Galileo se sustituyen por las de la relatividad especial.

::grafico{vettori="0,0,3,1,V t;0,0,6,3.5,r;3,1,6,3.5,r'" segmenti="3,1,7.6,1;3,1,3,4.6" punti="6,3.5,pieno,P" etichette="7.35,0.62,x';2.55,4.45,y';2.45,0.62,O'" xmin=-0.5 xmax=8 ymin=-0.5 ymax=5 uguale=1 titolo="El punto $P$ tiene posición $\vec{r}$ en el sistema $S$ y $\vec{r}\,'$ en el sistema $S'$, cuyo origen se ha desplazado en $\vec{V}\,t$, por lo que $\vec{r} = \vec{r}\,' + \vec{V}\,t$"}

:::dimostrazione
Por la regla de la punta y la cola para la suma de vectores se tiene $\overrightarrow{OP} = \overrightarrow{OO'} + \overrightarrow{O'P}$. El vector $\overrightarrow{O'P}$ es la posición de $P$ en $S'$, es decir, $\vec{r}\,'$, porque los ejes de los dos sistemas son paralelos y, por tanto, un vector tiene las mismas componentes en $S$ y en $S'$. El origen $O'$ se mueve en $S$ con movimiento rectilíneo uniforme de velocidad $\vec{V}$ partiendo de $O$, por lo que $\overrightarrow{OO'} = \vec{V}\,t$. Al sustituir se obtiene el resultado.
:::
::::

::::teorema{#composizione-delle-velocita titolo="Composición de velocidades"}
Bajo las hipótesis de las transformaciones de Galileo, la velocidad y la aceleración de un punto medidas en $S$ y en $S'$ están relacionadas por
$$
\vec{v} = \vec{v}\,' + \vec{V}, \qquad \vec{a} = \vec{a}\,' .
$$
La velocidad respecto a $S$ es la suma vectorial de la velocidad respecto a $S'$ y la velocidad de arrastre. En particular, si $A$ y $B$ son dos cuerpos con velocidades $\vec{v}_A$ y $\vec{v}_B$, al elegir $S'$ solidario con $A$ se obtiene la **velocidad relativa** de $B$ respecto a $A$, $\vec{v}_{B,A} = \vec{v}_B - \vec{v}_A$. Un pasajero que camina hacia la parte delantera del tren a $1{,}5\,\mathrm{m/s}$ respecto al vagón, mientras el tren circula a $20\,\mathrm{m/s}$, tiene una velocidad de $21{,}5\,\mathrm{m/s}$ respecto a la vía.

:::dimostrazione
Se deriva respecto del tiempo la igualdad $\vec{r} = \vec{r}\,' + \vec{V}\,t$. Puesto que $\vec{V}$ es constante y $t' = t$, se obtiene $\dfrac{d\vec{r}}{dt} = \dfrac{d\vec{r}\,'}{dt} + \vec{V}$, es decir, $\vec{v} = \vec{v}\,' + \vec{V}$. Al derivar de nuevo, la derivada de $\vec{V}$ es nula, por lo que $\vec{a} = \vec{a}\,'$.
:::
::::

:::esempio{titolo="Barca que cruza un río"}
Una barca se dirige perpendicularmente a las orillas con velocidad $v' = 4{,}0\,\mathrm{m/s}$ respecto al agua y la corriente tiene una velocidad $V = 3{,}0\,\mathrm{m/s}$ paralela a las orillas. En el sistema de la orilla, la velocidad de la barca es $\vec{v} = \vec{v}\,' + \vec{V}$. Puesto que los dos vectores son ortogonales, el módulo es $v = \sqrt{4{,}0^2 + 3{,}0^2}\,\mathrm{m/s} = 5{,}0\,\mathrm{m/s}$ y la dirección forma con la perpendicular a las orillas un ángulo $\varphi$ tal que $\tan\varphi = \dfrac{3{,}0}{4{,}0}$, es decir, $\varphi \approx 36{,}9^\circ$. El tiempo que se tarda en cruzar solo depende de la componente de la velocidad perpendicular a las orillas, que es $v'$, mientras que la corriente desplaza el punto de llegada aguas abajo.

::grafico{vettori="0,0,0,4,v';0,4,3,4,V;0,0,3,4,v" etichette="0.25,1.5,φ" xmin=-0.8 xmax=4.2 ymin=-0.8 ymax=4.8 uguale=1 titolo="Velocidades en $\mathrm{m/s}$, con el eje $x$ en la dirección de la corriente. La velocidad $\vec{v}$ de la barca respecto a la orilla es la suma de $\vec{v}\,'$, respecto al agua, y de la velocidad $\vec{V}$ de la corriente"}

:::

:::osservazione{#invarianza-dell-accelerazione titolo="Invariancia de la aceleración"}
Dos sistemas en movimiento de traslación uniforme uno respecto al otro miden la misma aceleración para cada cuerpo, aunque midan velocidades y trayectorias distintas. Una piedra que deja caer un pasajero de un tren en movimiento rectilíneo uniforme cae verticalmente en el sistema del vagón y describe un arco de parábola en el sistema de la vía, con la misma aceleración $\vec{g}$ en los dos sistemas. En esta invariancia se basa el principio de relatividad de Galileo, para el que se remite al tema de las leyes de Newton y los sistemas inerciales. En cambio, si $S'$ se traslada con velocidad $\vec{V}(t)$ variable, sigue cumpliéndose $\vec{v} = \vec{v}\,' + \vec{V}(t)$ y al derivar se obtiene $\vec{a} = \vec{a}\,' + \dfrac{d\vec{V}}{dt}$. Las aceleraciones medidas en los dos sistemas difieren entonces en la aceleración de arrastre.
:::
