---
titolo: "Dinámica de la partícula libre y de la partícula con vínculos"
sommario: "Planteamiento e integración de la ecuación del movimiento de una partícula, teorema de la energía cinética y conservación de la energía mecánica. Estudio del movimiento unidimensional, de una partícula obligada a desplazarse sobre una curva lisa, del movimiento central y del movimiento en un sistema de referencia no inercial."
---

## La ley fundamental y el problema del movimiento

:::definizione{#punto-materiale titolo="Partícula, masa y fuerza"}
Una **partícula** es un cuerpo cuyas dimensiones son despreciables con respecto a las distancias que recorre, por tanto, su configuración está determinada por la posición $P$ sola. Con la partícula se asocia un número positivo $m$, la **masa**, que mide su inercia, y se llama **fuerza** al vector $\vec{F}$ que describe la acción del entorno sobre él.

A lo largo de este tema, el marco $(O; x, y, z)$, con vectores unitarios $\hat{\imath}$, $\hat{\jmath}$ y $\hat{k}$, es **inercial**, es decir, es un marco en el que una partícula sometida a ninguna fuerza se mueve con movimiento rectilíneo uniforme. En problemas de plano el plano del movimiento es $Oxy$, con $x$ horizontal apuntando hacia la derecha y $y$ vertical apuntando hacia arriba, por tanto, el peso es $-mg\,\hat{\jmath}$, con $g = 9{,}81\,\mathrm{m/s^2}$.
:::

:::definizione{#equazione-fondamentale titolo="Ecuación fundamental de la dinámica"}
En un marco inercial, el movimiento de una partícula de masa $m$ sometida a la fuerza $\vec{F}$ satisface:
$$
m\,\vec{a}_P = \vec{F} .
$$
La fuerza se asigna como una función de la posición, de la velocidad y del tiempo, $\vec{F} = \vec{F}(P, \vec{v}_P, t)$: el peso es constante, la fuerza elástica depende de la posición, la resistencia de un fluido depende de la velocidad, el empuje de un motor puede depender del tiempo. Si la partícula está sometida a un vínculo, a la fuerza dada $\vec{F}$ se añade la **reacción del vínculo** $\vec{\Phi}$, que es desconocida, y la ecuación se convierte en
$$
m\,\vec{a}_P = \vec{F} + \vec{\Phi} .
$$
La reacción del vínculo se determina junto con el movimiento, agregando a la ecuación las propiedades de la restricción, tratada en el tema sobre restricciones y coordenadas de Lagrange.
:::

:::richiamo{titolo="Existencia y unicidad para un sistema de ecuaciones diferenciales"}
Sea $\vec{g}(\vec{z}, t)$ continuo en una vecindad de $(\vec{z}_0, t_0)$ y tenga derivadas parciales continuas con respecto a $\vec{z}$. Entonces el problema de Cauchy
$$
\begin{cases}
\dot{\vec{z}} = \vec{g}(\vec{z}, t) \\[4pt]
\vec{z}(t_0) = \vec{z}_0
\end{cases}
$$
admite una y solo una solución, definida en un barrio de $t_0$. Vea el tema sobre ecuaciones diferenciales en Análisis Matemático 1 y Análisis Matemático 2.
:::

:::osservazione{#problema-del-moto titolo="El problema del movimiento"}
En componentes, la ecuación fundamental es un sistema de tres ecuaciones diferenciales de segundo orden en las incógnitas $x(t)$, $y(t)$, $z(t)$. En el ajuste $\vec{z} = (P - O, \vec{v}_P)$, el sistema se reescribe en forma de primer orden
$$
\begin{cases}
\dot{\vec{z}}_1 = \vec{z}_2 \\[4pt]
\dot{\vec{z}}_2 = \dfrac{1}{m}\,\vec{F}(\vec{z}_1, \vec{z}_2, t)
\end{cases}
$$
Por tanto, si $\vec{F}$ es regular, se aplica el teorema de existencia y singularidad. Se tiene la posición y la velocidad en un instante $t_0$ determinan el movimiento. Los números $P(t_0)$ y $\vec{v}_P(t_0)$ son los **datos iniciales**.

Se encuentran dos problemas de tipo opuesto. En el problema directo se asigna la fuerza y se busca el movimiento, por tanto, se integra la ecuación; en el problema inverso se asigna el movimiento y se busca la fuerza, por tanto, la ley del movimiento se diferencia dos veces y se multiplica por $m$.
:::

## Fuerzas dependientes del tiempo y de la velocidad

Los primeros casos integrables por cuadratura son aquellos en los que la fuerza tiene un solo componente distinto de cero y depende del tiempo o de la velocidad.

::::teorema{#forza-costante titolo="Movimiento bajo una fuerza constante"}
Sea $\vec{F}$ constante y sean $P_0$ y $\vec{v}_0$ los datos iniciales en $t = 0$. Entonces
$$
\vec{v}_P(t) = \vec{v}_0 + \frac{\vec{F}}{m}\,t ,
\qquad
P(t) - O = (P_0 - O) + \vec{v}_0\,t + \frac{\vec{F}}{2m}\,t^2 .
$$
La trayectoria es una recta si $\vec{v}_0$ es paralela a $\vec{F}$ o es cero, y en cualquier otro caso es una parábola con eje paralelo a $\vec{F}$. El caso más frecuente es el movimiento de un cuerpo bajo gravedad, con $\vec{F} = -mg\,\hat{\jmath}$: la altura es $y(t) = y_0 + v_{0y}t - \dfrac{1}{2}g t^2$ y la coordenada horizontal crece uniformemente, $x(t) = x_0 + v_{0x}t$.

:::dimostrazione
La ecuación fundamental da $\vec{a}_P = \dfrac{\vec{F}}{m}$, que es un vector constante. Integrando una vez entre $0$ y $t$ se obtiene $\vec{v}_P(t) - \vec{v}_0 = \dfrac{\vec{F}}{m}\,t$, e integrando de nuevo se obtiene la segunda fórmula. Para encontrar la trayectoria se eligen los ejes con $\hat{\jmath}$ paralelos a $\vec{F}$ y $\vec{v}_0$ en el plano $Oxy$; luego $x = v_{0x}t$ y $y = v_{0y}t + \dfrac{F}{2m}t^2$, y si $v_{0x} \neq 0$ se elimina $t = \dfrac{x}{v_{0x}}$ entre las dos relaciones, obteniendo la ecuación de una parábola. Si $v_{0x} = 0$, el movimiento tiene lugar sobre la recta $x = 0$.
:::
::::

::::teorema{#resistenza-viscosa titolo="Movimiento con resistencia viscosa"}
Una partícula sometida a la resistencia viscosa $-h\,\vec{v}_P$ sola, con $h > 0$, y lanzada con velocidad $\vec{v}_0$ se mueve con movimiento rectilíneo con
$$
\vec{v}_P(t) = \vec{v}_0\,e^{-\frac{h}{m}t} ,
\qquad
P(t) - O = (P_0 - O) + \frac{m\,\vec{v}_0}{h}\Big( 1 - e^{-\frac{h}{m}t} \Big) ,
$$
por tanto, la velocidad tiende a cero sin se anular en ningún instante finito y la partícula recorre la distancia finita $\dfrac{m\,v_0}{h}$. Si además de la resistencia actúa una fuerza constante $\vec{F}$, la velocidad tiende a la **velocidad terminal** $\vec{v}_\ell = \dfrac{\vec{F}}{h}$, según la invención
$$
\vec{v}_P(t) = \vec{v}_\ell + (\vec{v}_0 - \vec{v}_\ell)\,e^{-\frac{h}{m}t} .
$$
Para un cuerpo que cae verticalmente bajo gravedad, la velocidad terminal es $v_\ell = \dfrac{mg}{h}$, y el tiempo $\dfrac{m}{h}$ mide la rapidez con que se alcanza.

::grafico{f="1-exp(-x)" xmin=0 xmax=5 ymin=-0.1 ymax=1.3 asintoti="y=1" nomi="t,v" titolo="Velocidad de un cuerpo bajo gravedad con resistencia viscosa, en unidades de $v_\ell = \dfrac{mg}{h}$ y de $\dfrac{m}{h}$: la velocidad terminal es una asíntota horizontal"}

:::dimostrazione
Con la resistencia sola la ecuación fundamental es $m\,\dot{\vec{v}}_P = -h\,\vec{v}_P$. Cada componente satisface la misma ecuación lineal $\dot{v} = -\dfrac{h}{m}v$, cuya solución con el dato inicial $v_0$ es $v_0\,e^{-\frac{h}{m}t}$; por tanto, $\vec{v}_P$ permanece paralelo a $\vec{v}_0$ y el movimiento es rectilíneo. Integrando la velocidad entre $0$ y $t$ se obtiene el desplazamiento, y pasando al límite como $t \to +\infty$ se obtiene la distancia recorrida $\dfrac{m\,v_0}{h}$.

Con la fuerza constante la ecuación es $m\,\dot{\vec{v}}_P = \vec{F} - h\,\vec{v}_P$. Uno establece $\vec{w} = \vec{v}_P - \dfrac{\vec{F}}{h}$, y, por tanto, que $\dot{\vec{w}} = \dot{\vec{v}}_P$ y la ecuación se convierte en $m\,\dot{\vec{w}} = -h\,\vec{w}$, ya resuelto. $\vec{w}(t) = \vec{w}(0)\,e^{-\frac{h}{m}t}$, que es la fórmula de la declaración.
:::
::::

## El oscilador armónico

:::richiamo{titolo="Ecuaciones lineales de segundo orden con coeficientes constantes"}
La ecuación $\ddot{x} + 2\gamma\,\dot{x} + \omega_0^2\,x = 0$ tiene como integral general una combinación lineal de $e^{\lambda_1 t}$ y $e^{\lambda_2 t}$, donde $\lambda_1$ y $\lambda_2$ son las raíces de $\lambda^2 + 2\gamma\lambda + \omega_0^2 = 0$; si las raíces coinciden las dos soluciones son $e^{\lambda t}$ y $t\,e^{\lambda t}$, y si son conjugadas complejas $-\gamma \pm i\,\mu$ las soluciones reales son $e^{-\gamma t}\cos\mu t$ y $e^{-\gamma t}\sin\mu t$. Véase el tema sobre ecuaciones diferenciales lineales en Análisis Matemático 2.
:::

::::teorema{#oscillatore-armonico titolo="Oscilador armónico"}
Dejemos que una partícula de masa $m$ se limite al eje $x$ y se someta a la fuerza elástica $-k\,x\,\hat{\imath}$, con $k > 0$. Configuración
$$
\omega_0 = \sqrt{\frac{k}{m}} ,
$$
el movimiento es $x(t) = A\cos(\omega_0 t + \varphi)$, con la amplitud $A$ y la fase $\varphi$ determinadas por los datos iniciales:
$$
A = \sqrt{x_0^2 + \frac{v_0^2}{\omega_0^2}} ,
\qquad
\tan\varphi = -\frac{v_0}{\omega_0\,x_0} .
$$
El movimiento es por tanto **periódico** con el periodo $T = \dfrac{2\pi}{\omega_0} = 2\pi\sqrt{\dfrac{m}{k}}$, y el periodo no depende de los datos iniciales. El oscilador armónico es el modelo de cada sistema que oscila ligeramente sobre una configuración de equilibrio estable, como se ve en el tema sobre equilibrio, estabilidad y oscilaciones pequeñas. Una masa de $0{,}50\,\mathrm{kg}$ unida a un muelle de constante $k = 200\,\mathrm{N/m}$ tiene $\omega_0 = 20\,\mathrm{rad/s}$ y $T = 0{,}31\,\mathrm{s}$.

:::dimostrazione
La ecuación fundamental a lo largo de $x$ es $m\,\ddot{x} = -k\,x$, es decir, $\ddot{x} + \omega_0^2\,x = 0$. La ecuación característica $\lambda^2 + \omega_0^2 = 0$ tiene raíces $\pm i\,\omega_0$, por tanto, la integral general es $x(t) = c_1\cos\omega_0 t + c_2\sin\omega_0 t$. Imponiendo $x(0) = x_0$ y $\dot{x}(0) = v_0$ se obtienen $c_1 = x_0$ y $c_2 = \dfrac{v_0}{\omega_0}$. Entonces se establece $A = \sqrt{c_1^2 + c_2^2}$ y se elige $\cos\varphi = \dfrac{c_1}{A}$ y $\sin\varphi = -\dfrac{c_2}{A}$; entonces
$$
A\cos(\omega_0 t + \varphi) = A\cos\varphi\,\cos\omega_0 t - A\sin\varphi\,\sin\omega_0 t = c_1\cos\omega_0 t + c_2\sin\omega_0 t ,
$$
que es la forma de la declaración. Finalmente $x(t + T) = x(t)$ para cada $t$ si y solo si $\omega_0 T$ es un múltiplo de $2\pi$, y el valor positivo más pequeño es $T = \dfrac{2\pi}{\omega_0}$.
:::
::::

::::teorema{#oscillatore-smorzato titolo="Oscilador armónico amortiguado"}
Dejemos que una partícula de masa $m$ en el eje $x$ se someta a la fuerza elástica $-k\,x$ y a la resistencia viscosa $-h\,\dot{x}$, con $h > 0$. En los puntos $\omega_0 = \sqrt{\dfrac{k}{m}}$ y $\gamma = \dfrac{h}{2m}$, la ecuación de movimiento es
$$
\ddot{x} + 2\gamma\,\dot{x} + \omega_0^2\,x = 0 ,
$$
y el movimiento depende de la comparación entre $\gamma$ y $\omega_0$.

- Si $\gamma < \omega_0$ (**amortiguamiento subcrítico**), $x(t) = A\,e^{-\gamma t}\cos(\omega_s t + \varphi)$ con $\omega_s = \sqrt{\omega_0^2 - \gamma^2}$. La partícula oscila con seudoperíodo $\dfrac{2\pi}{\omega_s}$ y una amplitud que decrece según $e^{-\gamma t}$.
- Si es $\gamma = \omega_0$ (**amortiguación crítica**), $x(t) = (c_1 + c_2\,t)\,e^{-\gamma t}$.
- Si $\gamma > \omega_0$ (**amortiguamiento supercrítico**), $x(t) = c_1\,e^{\lambda_1 t} + c_2\,e^{\lambda_2 t}$ con $\lambda_{1,2} = -\gamma \pm \sqrt{\gamma^2 - \omega_0^2}$, ambos negativos.

En los tres casos $x(t) \to 0$ como $t \to +\infty$, porque los exponenciales tienen exponente con parte real negativa. En los dos últimos casos, la partícula pasa a través del origen como máximo una vez, por tanto, el movimiento no es oscilatorio. El valor $h = 2\sqrt{mk}$ separa los dos comportamientos y es el buscado en los amortiguadores, porque devuelve la partícula al origen en el menor tiempo sin oscilaciones.

::grafico{f="exp(-0.3*x)*(cos(0.9539*x)+0.3145*sin(0.9539*x));(1+x)*exp(-x);1.0774*exp(-0.2679*x)-0.0774*exp(-3.732*x)" xmin=0 xmax=20 ymin=-0.5 ymax=1.15 nomi="t,x" titolo="Movimiento amortiguado con $x(0) = 1$ y $\dot{x}(0) = 0$, en unidades de $\dfrac{1}{\omega_0}$. Régimen subamortiguado $\gamma = 0{,}3\,\omega_0$ (línea continua de color), crítico $\gamma = \omega_0$ (línea discontinua) y sobreamortiguado $\gamma = 2\,\omega_0$ (rojo)"}

:::dimostrazione
La ecuación fundamental a lo largo de $x$ es $m\,\ddot{x} = -k\,x - h\,\dot{x}$, y dividiendo por $m$ se obtiene la forma de la sentencia. La ecuación característica es $\lambda^2 + 2\gamma\lambda + \omega_0^2 = 0$, con el discriminante $4(\gamma^2 - \omega_0^2)$. Si $\gamma < \omega_0$ las raíces son $-\gamma \pm i\,\omega_s$, por tanto, la integral general es $e^{-\gamma t}(c_1\cos\omega_s t + c_2\sin\omega_s t)$, que se reescribe en la forma con la amplitud y la fase como para el oscilador armónico. Si $\gamma = \omega_0$, la raíz $-\gamma$ es doble y las soluciones son $e^{-\gamma t}$ y $t\,e^{-\gamma t}$. Si $\gamma > \omega_0$ las raíces son reales y distintas, su producto es $\omega_0^2 > 0$ y su suma es $-2\gamma < 0$, por tanto, ambas son negativas.

En los dos últimos casos $x(t) = 0$ requiere $c_1 + c_2 t = 0$ en el caso crítico, es decir, un único valor de $t$, y $c_1\,e^{(\lambda_1 - \lambda_2)t} = -c_2$ en el caso de sobreamortiguación, es decir, de nuevo un único valor de $t$, porque $\lambda_1 \neq \lambda_2$ y el exponencial es inyectivo.
:::
::::

::::teorema{#oscillatore-forzato titolo="Oscilador forzado y resonancia"}
Supóngase que el oscilador subamortiguado está sometido también a la fuerza $F_0\cos\Omega t$. Entonces
$$
\ddot{x} + 2\gamma\,\dot{x} + \omega_0^2\,x = \frac{F_0}{m}\cos\Omega t ,
$$
y como $t \to +\infty$ cada solución tiende al **movimiento de estado estacionario**
$$
x_r(t) = A(\Omega)\cos(\Omega t - \delta) ,
\qquad
A(\Omega) = \frac{\dfrac{F_0}{m}}{\sqrt{(\omega_0^2 - \Omega^2)^2 + 4\gamma^2\Omega^2}} ,
\qquad
\tan\delta = \frac{2\gamma\Omega}{\omega_0^2 - \Omega^2} .
$$
Si $\gamma < \dfrac{\omega_0}{\sqrt{2}}$, la amplitud $A(\Omega)$ tiene un máximo a la **frecuencia angular resonante**
$$
\Omega_r = \sqrt{\omega_0^2 - 2\gamma^2} ,
\qquad
A(\Omega_r) = \frac{F_0}{2m\,\gamma\sqrt{\omega_0^2 - \gamma^2}} ,
$$
y el máximo crece más allá de cada límite como $\gamma \to 0$. La resonancia es la razón por la cual un forzamiento de pequeña intensidad produce amplias oscilaciones, siempre que su frecuencia angular esté cerca de la natural del sistema.

::grafico{f="1/sqrt((1-x^2)^2+0.04*x^2);1/sqrt((1-x^2)^2+0.25*x^2);1/sqrt((1-x^2)^2+x^2)" xmin=0 xmax=2.5 ymin=0 ymax=5.5 nomi="Ω,A" titolo="Amplitud de estado estacionario en función de $\Omega$, en unidades de $\omega_0$ y $\dfrac{F_0}{m\,\omega_0^2}$, para $\gamma = 0{,}1\,\omega_0$ (color sólido), $\gamma = 0{,}25\,\omega_0$ (rayado) y $\gamma = 0{,}5\,\omega_0$ (rojo)"}

:::dimostrazione
La integral general es la suma de la integral general de la ecuación homogénea y de una solución particular. La primera tiende a cero como $t \to +\infty$, porque el oscilador amortiguado tiene $x(t) \to 0$; por tanto, cada solución tiende a la solución particular, que se busca en la forma $x_r = A\cos(\Omega t - \delta)$. Sustituyendo y recogiendo se obtiene
$$
A\big[ (\omega_0^2 - \Omega^2)\cos(\Omega t - \delta) - 2\gamma\Omega\sin(\Omega t - \delta) \big] = \frac{F_0}{m}\cos\Omega t .
$$
Uno escribe $\cos\Omega t = \cos\big( (\Omega t - \delta) + \delta \big)$ y expande; igualando los coeficientes de $\cos(\Omega t - \delta)$ y de $\sin(\Omega t - \delta)$ se obtiene
$$
\begin{cases}
A\,(\omega_0^2 - \Omega^2) = \dfrac{F_0}{m}\cos\delta \\[6pt]
2\gamma\Omega\,A = \dfrac{F_0}{m}\sin\delta
\end{cases}
$$
El cociente de las dos ecuaciones da $\tan\delta$, y la suma de sus cuadrados da $A^2\big[ (\omega_0^2 - \Omega^2)^2 + 4\gamma^2\Omega^2 \big] = \dfrac{F_0^2}{m^2}$, de donde la expresión de $A(\Omega)$.

El máximo de $A$ se obtiene en el punto mínimo de la función $\Omega \mapsto (\omega_0^2 - \Omega^2)^2 + 4\gamma^2\Omega^2$. Su derivada es $4\Omega\,(\Omega^2 - \omega_0^2 + 2\gamma^2)$, que para $\Omega > 0$ se anula solo en $\Omega_r = \sqrt{\omega_0^2 - 2\gamma^2}$, siempre que elradicado sea positivo, es decir, $\gamma < \dfrac{\omega_0}{\sqrt{2}}$. La derivada es negativa antes de $\Omega_r$ y positiva después, por tanto, $\Omega_r$ es un punto mínimo. Sustituyendo $\Omega_r$ se obtiene $(\omega_0^2 - \Omega_r^2)^2 + 4\gamma^2\Omega_r^2 = 4\gamma^4 + 4\gamma^2(\omega_0^2 - 2\gamma^2) = 4\gamma^2(\omega_0^2 - \gamma^2)$, de donde el valor de $A(\Omega_r)$.
:::
::::

## Trabajo, energía cinética y potencial

::::teorema{#teorema-energia-cinetica titolo="Teorema de la energía cinética"}
Sea $T = \dfrac{1}{2}\,m\,v_P^2$ la **energía cinética** de la partícula y sea $\Pi = \vec{F} \cdot \vec{v}_P$ la **potencia** de la fuerza. Entonces en cada instante
$$
\frac{dT}{dt} = \Pi ,
$$
e integración entre dos instantes $t_1$ y $t_2$
$$
T(t_2) - T(t_1) = L ,
\qquad
L = \int_{t_1}^{t_2} \vec{F} \cdot \vec{v}_P\,dt = \int_{\gamma} \vec{F} \cdot d\vec{r} ,
$$
donde $L$ es el **trabajo** realizado por la fuerza a lo largo del arco de trayectoria $\gamma$ recorrida entre los dos instantes. El teorema vincula el cambio de la velocidad al trabajo, por tanto, da la velocidad sin integrar la ecuación de movimiento, siempre que el trabajo se pueda calcular de antemano. Si una reacción del vínculo también actúa sobre la partícula, su trabajo también debe incluirse.

:::dimostrazione
Se diferencia $T = \dfrac{1}{2}\,m\,\vec{v}_P \cdot \vec{v}_P$ con respecto al tiempo:
$$
\frac{dT}{dt} = m\,\vec{v}_P \cdot \dot{\vec{v}}_P = \vec{v}_P \cdot m\,\vec{a}_P .
$$
Por la ecuación fundamental $m\,\vec{a}_P = \vec{F}$, por tanto, $\dfrac{dT}{dt} = \vec{F} \cdot \vec{v}_P = \Pi$. Integrando entre $t_1$ y $t_2$ se obtiene $T(t_2) - T(t_1) = \displaystyle\int_{t_1}^{t_2}\Pi\,dt$; dado que $\vec{v}_P\,dt = d\vec{r}$ es el desplazamiento elemental a lo largo de la trayectoria, la integral se escribe como una integral de línea de $\vec{F}$ a lo largo de $\gamma$.
:::
::::

:::definizione{#forze-conservative titolo="Fuerzas conservativas, energía potencial y potencial"}
Una fuerza que depende de la posición $\vec{F} = \vec{F}(P)$ es **conservativa** si existe una función escalar $U(P)$, llamada **potencial**, tal que
$$
\vec{F} = \operatorname{grad} U .
$$
La **energía potencial** es $V = -U$, y a través de la mecánica racional se utiliza esta convención: el potencial es $U$ y la energía potencial es su opuesto. Los dos casos que aparecen en casi todos los problemas son el peso y el muelle:
$$
U_{\text{peso}} = -m g\,y_P ,
\qquad
U_{\text{muelle}} = -\frac{1}{2}\,k\,(\ell - \ell_0)^2 ,
$$
donde $y_P$ es la altura de la partícula, $\ell$ es la longitud del resorte y $\ell_0$ su longitud de reposo. El trabajo de una fuerza conservadora a lo largo de un arco de $P_1$ a $P_2$ es igual a $L = U(P_2) - U(P_1)$, por tanto, depende solo de los puntos finales y se calcula evaluando el potencial dos veces, sin llevar a cabo la integral de línea. Para un resorte de longitud constante $k = 100\,\mathrm{N/m}$ y de reposo cero, estirado de $0$ a $0{,}20\,\mathrm{m}$, el trabajo es $-\dfrac{1}{2} \cdot 100 \cdot 0{,}04 = -2\,\mathrm{J}$.
:::

::::teorema{#conservazione-energia titolo="Conservación de la energía mecánica"}
Considérese una partícula sometida a fuerzas conservativas de potencial $U$ y, si tiene un vínculo, a una reacción de potencia nula. Entonces la **energía mecánica**
$$
E = T + V = \frac{1}{2}\,m\,v_P^2 - U(P)
$$
es constante durante el movimiento. La igualdad $T + V = E$ es una **primera integral**: vincula la velocidad a la posición, por tanto da la velocidad en cada punto alcanzado por el movimiento una vez que $E$ se conoce a partir de los datos iniciales.

:::dimostrazione
Por el teorema de la energía cinética $\dfrac{dT}{dt} = \vec{F} \cdot \vec{v}_P + \vec{\Phi} \cdot \vec{v}_P$, y por la hipótesis $\vec{\Phi} \cdot \vec{v}_P = 0$. La fuerza es conservadora, por tanto, $\vec{F} = \operatorname{grad} U$ y, por la regla de la cadena,
$$
\vec{F} \cdot \vec{v}_P = \operatorname{grad} U \cdot \vec{v}_P = \frac{d}{dt}\,U\big( P(t) \big) .
$$
Por tanto, $\dfrac{d}{dt}(T - U) = 0$, es decir, $T - U = T + V$ es constante.
:::
::::

:::osservazione{#reazioni-lisce titolo="Cuándo es nula la potencia de la reacción vincular"}
Si el vínculo es **liso y fijo**, la reacción $\vec{\Phi}$ es perpendicular a la curva o superficie del vínculo, mientras que la velocidad es tangente a ella. Por tanto, $\vec{\Phi} \cdot \vec{v}_P = 0$ y se cumple la hipótesis del teorema de conservación. Lo mismo vale para una cuerda tensa e inextensible fijada en un extremo, porque la tensión se dirige a lo largo de la cuerda y la velocidad de la partícula es ortogonal a ella. Con una restricción en movimiento, o con rozamiento, la potencia de la reacción es en general distinto de cero.
:::

## Movimientos conservativos unidimensionales

Cuando la partícula se mueve en recta o en una curva asignada y las fuerzas son conservadoras, la conservación de energía es suficiente para describir el movimiento sin integrar la ecuación diferencial.

::::teorema{#moto-unidimensionale titolo="Estudio del movimiento conservativo unidimensional"}
Dejemos que una partícula de masa $m$ se limite al eje $x$ por una restricción sin rozamiento, fija y bilateral, sujeta a la fuerza $F(x)\,\hat{\imath}$ con energía potencial $V(x)$, es decir, $F = -V'(x)$. A partir de los datos iniciales $x_0$ y $v_0$ se calcula $E = \dfrac{1}{2}\,m\,v_0^2 + V(x_0)$ y se mantiene que
$$
\frac{1}{2}\,m\,\dot{x}^2 = E - V(x) .
$$
Luego se mantienen los siguientes hechos.

- El movimiento tiene lugar en el conjunto $\{ x : V(x) \leq E \}$, y la partícula permanece en el componente conectado que contiene $x_0$.
- Las configuraciones de **equilibrio** son las soluciones de $V'(x) = 0$: si $x_0$ es una de ellas y $v_0 = 0$, el movimiento es reposo.
- Un punto $\bar{x}$ con $V(\bar{x}) = E$ y $V'(\bar{x}) \neq 0$ es un **punto de inflexión**: la partícula llega allí con velocidad cero y vuelve atrás.
- Si $x_0$ se encuentra entre dos puntos de giro $x_1 < x_2$ y $V(x) < E$ para $x_1 < x < x_2$, el movimiento es periódico entre $x_1$ y $x_2$.

::grafico{f="x^4/4-x^2/2;-0.1;0.4" punti="-1.332,-0.1;-0.4748,-0.1;0.4748,-0.1;1.332,-0.1;-1.6163,0.4;1.6163,0.4" xmin=-2 xmax=2 ymin=-0.55 ymax=0.85 nomi="x,V" titolo="Energía potencial con dos pozos: en el nivel $E = -0{,}1$ el movimiento es periódico en uno de los dos pozos, en el nivel $E = 0{,}4$ cruza el origen y oscila entre los dos puntos de inflexión más externos"}

:::dimostrazione
La fuerza es conservadora con potencial $U = -V$, y la reacción del vínculo suave y fija tiene cero potencia; por tanto, por la conservación de la energía mecánica, $\dfrac{1}{2}\,m\,\dot{x}^2 + V(x) = E$, que es la relación de la declaración.

El lado izquierdo no es negativo, por tanto, $V(x) \leq E$ en cada posición alcanzada por el movimiento, por tanto, el movimiento tiene lugar en el conjunto indicado. La función $t \mapsto x(t)$ es continua, por tanto su imagen es un intervalo, y tal intervalo contiene $x_0$: la partícula permanece en el componente conectado de $x_0$.

Si $V'(x_0) = 0$ y $v_0 = 0$, la función constante $x(t) = x_0$ satisface la ecuación $m\,\ddot{x} = -V'(x)$ y los datos iniciales; por la unicidad de la solución es el movimiento buscado.

Sea $\bar{x}$ de tal manera que $V(\bar{x}) = E$ y $V'(\bar{x}) \neq 0$, y sea $\bar{t}$ un instante en el que $x(\bar{t}) = \bar{x}$. De la relación de energía se deduce que $\dot{x}(\bar{t}) = 0$, y de la ecuación de movimiento que $m\,\ddot{x}(\bar{t}) = -V'(\bar{x}) \neq 0$. Por tanto, $\bar{t}$ es un punto de máximo o mínimo estricto para $x(t)$, por tanto, la partícula invierte la dirección del movimiento.

En el último caso, mientras $x$ se encuentre entre $x_1$ y $x_2$, se tiene $\dot{x} \neq 0$ y la dirección del movimiento no cambia; por tanto, la partícula alcanza uno de los dos puntos finales en un tiempo finito, porque la velocidad tiene un módulo mínimo positivo en cada intervalo cerrado contenido en $(x_1, x_2)$, allí invierte el movimiento y por singularidad vuelve a trazar el camino simétricamente. Por tanto, el movimiento es periódico.
:::
::::

:::teorema{#periodo-unidimensionale titolo="Período de un movimiento unidimensional"}
Bajo las hipótesis del ítem anterior, con $x_1$ y $x_2$ puntos de inflexión consecutivos, el período es igual a
$$
T = \sqrt{2m}\,\int_{x_1}^{x_2} \frac{dx}{\sqrt{E - V(x)}} .
$$
La fórmula sigue de la relación de energía: se obtiene $\dot{x} = \sqrt{\dfrac{2}{m}\big( E - V(x) \big)}$ en el tramo en el que la partícula pasa de $x_1$ a $x_2$, se separan las variables e integra; el tiempo de retorno es igual al del viaje hacia el exterior, por tanto, el período es el doble de la integral entre $x_1$ y $x_2$ de la recíproca de la velocidad. Para $V = \dfrac{1}{2}\,k\,x^2$ y $E = \dfrac{1}{2}\,k\,A^2$, la integral se calcula con la sustitución $x = A\sin\vartheta$ y devuelve $T = 2\pi\sqrt{\dfrac{m}{k}}$, es decir, el período del oscilador armónico.
:::

:::attenzione
Un punto de inflexión en el que $V'$ se anula tampoco se alcanza en un tiempo finito. Sean, por ejemplo, $V(x) = -\dfrac{1}{2}\,k\,x^2$ y $E = 0$, con los datos iniciales $x_0 < 0$ y $v_0 = \sqrt{\dfrac{k}{m}}\,|x_0|$ hacia el origen. La ecuación de energía da $\dot{x} = \sqrt{\dfrac{k}{m}}\,|x|$, cuya solución es $x(t) = x_0\,e^{-\sqrt{k/m}\,t}$, que tiende a cero sin se anular en ningún instante finito. El máximo de la energía potencial se alcanza por tanto solo asintóticamente, y el movimiento no es periódico.
:::

## Partícula sobre una curva o una superficie lisa

:::richiamo{titolo="Triedro intrínseco y componentes de la aceleración"}
Sea $s$ la longitud del arco en una curva regular y sea $\hat{t}$ el vector unitario tangente, $\hat{n}$ el vector unitario normal principal y $\varrho$ el radio de curvatura. Entonces
$$
\vec{v}_P = \dot{s}\,\hat{t} ,
\qquad
\vec{a}_P = \ddot{s}\,\hat{t} + \frac{\dot{s}^2}{\varrho}\,\hat{n} ,
$$
y el vector unitario binormal es $\hat{b} = \hat{t} \wedge \hat{n}$. Ver el tema sobre la cinemática de una partícula y los movimientos relativos.

::grafico{f="0.18*x^2" legenda=0 uguale=1 vettori="2,0.72,3.22,1.59;2,0.72,1.125,1.936,n" etichette="2.98,1.0,t" punti="2,0.72,pieno,P" xmin=-3.2 xmax=4.0 ymin=-0.6 ymax=2.4 titolo="Vector de unidad tangente $\hat{t}$ y vector unitario normal principal $\hat{n}$ en el punto $P$ de una curva plana"}
:::

::::teorema{#equazioni-intrinseche titolo="Ecuaciones de movimiento en forma intrínseca"}
Se constriñe una partícula de masa $m$ a una curva lisa y fija, sujeta a la fuerza $\vec{F}$ asignada y a la reacción $\vec{\Phi}$. Dado que la restricción es suave, $\vec{\Phi}$ es ortogonal a la curva, por tanto, $\vec{\Phi} \cdot \hat{t} = 0$, y se proyecta la ecuación fundamental sobre la trama intrínseca que se obtiene
$$
\begin{cases}
m\,\ddot{s} = \vec{F} \cdot \hat{t} \\[4pt]
m\,\dfrac{\dot{s}^2}{\varrho} = \vec{F} \cdot \hat{n} + \vec{\Phi} \cdot \hat{n} \\[4pt]
0 = \vec{F} \cdot \hat{b} + \vec{\Phi} \cdot \hat{b}
\end{cases}
$$
La primera ecuación contiene el único desconocido $s(t)$, por tanto determina el movimiento; los otros dos dan entonces la reacción del vínculo, una vez que se conoce la ley del movimiento. Por tanto, la primera ecuación es la **ecuación pura del movimiento** y las otras dos son las **ecuaciones de las reacciones**.

::grafico{f="0.18*x^2" legenda=0 uguale=1 vettori="2,0.72,2,-0.38,mg;2,0.72,1.125,1.936,Φ" punti="2,0.72,pieno,P" xmin=-3.2 xmax=4.0 ymin=-0.9 ymax=2.4 titolo="Partícula restringida a una guía lisa: el peso $m g$ y la reacción $\vec{\Phi}$, ortogonal a la guía"}

:::dimostrazione
La ecuación fundamental para la partícula restringida es $m\,\vec{a}_P = \vec{F} + \vec{\Phi}$. Uno sustituye la expresión intrínseca de la aceleración y multiplica escalarmente por los tres vectores unitarios del marco, que son ortonormales. La componente tangencial de la aceleración es $\ddot{s}$, la normal es $\dfrac{\dot{s}^2}{\varrho}$ y la binormal es cero; la componente tangencial de $\vec{\Phi}$ es cero por la hipótesis de una restricción sin rozamiento. De esta manera se obtienen las tres ecuaciones de la sentencia.
:::
::::

:::osservazione{#distacco titolo="Vínculo unilateral y separación"}
Una restricción **unilateral**, como un soporte o una guía que empuja desde un solo lado, ejerce una reacción con la componente normal del signo asignado: si la superficie solo puede empujar la partícula, el componente de $\vec{\Phi}$ a lo largo de la normal exterior no es negativo. Uno entonces neto procede en dos pasos: uno resuelve el problema como si la restricción fuera bilateral, entonces uno impone la condición de signo en la reacción encontrada. El instante en que la reacción se anula es el instante de **desprendimiento**, y después de él el movimiento continúa como movimiento libre, con los datos iniciales dados por la posición y la velocidad en el instante de desprendimiento.
:::

## El péndulo simple y el plano inclinado

::::teorema{#pendolo-semplice titolo="Péndulo simple"}
Una partícula de masa $m$ cuelga de una cuerda tensa e inextensible de longitud $\ell$, fijada en $O$, y se mueve en el plano vertical $Oxy$. Sea $\vartheta$ el ángulo que la cuerda forma con la vertical hacia abajo. Entonces la ecuación pura del movimiento es
$$
\ddot{\vartheta} + \frac{g}{\ell}\sin\vartheta = 0 ,
$$
la energía mecánica $E = \dfrac{1}{2}\,m\,\ell^2\,\dot{\vartheta}^2 - m g \ell\cos\vartheta$ es constante y la tensión de la cuerda es igual a
$$
\Phi = m g\cos\vartheta + m\,\ell\,\dot{\vartheta}^2 .
$$
Si la partícula comienza desde el reposo en el ángulo $\vartheta_0 < \pi$, entonces $\ell^2\dot{\vartheta}^2 = 2 g \ell\,(\cos\vartheta - \cos\vartheta_0)$ y la tensión es igual a $\Phi = m g\,(3\cos\vartheta - 2\cos\vartheta_0)$; en el punto más bajo $\Phi = m g\,(3 - 2\cos\vartheta_0)$, que para $\vartheta_0 = \dfrac{\pi}{2}$ es igual a $3 m g$.

::struttura{nodi="O,0,3;P,1.491,0.869" catene="O-P" vincoli="O,cerniera,90" tratteggi="0,3 0,0.3" forze="P,0,-1,mg" reazioni="P,-0.52,0.74,Φ" etichette="0.33,2.35,ϑ" quote="O,P,ℓ,-0.5" punti="1.491,0.869" titolo="Péndulo simple: la tensión $\vec{\Phi}$ se dirige a lo largo de la cuerda hacia $O$ y el peso tiene un componente tangencial $-m g\sin\vartheta$"}

:::dimostrazione
La cuerda es tensa e inextensible, por tanto, la partícula se mueve sobre el círculo del centro $O$ y el radio $\ell$, con la longitud de arco $s = \ell\,\vartheta$ y el radio de curvatura $\varrho = \ell$. El vector unitario tangente, orientado en la dirección de aumento $\vartheta$, tiene la componente $-\sin\vartheta$ a lo largo de la vertical descendente, por tanto, $\vec{F} \cdot \hat{t} = -m g\sin\vartheta$; el vector unitario normal principal se dirige desde $P$ hacia $O$, y la componente del peso a lo largo de él es $-m g\cos\vartheta$, mientras que la tensión es $\Phi$, positiva porque la cuerda tira hacia $O$.

La primera ecuación intrínseca da $m\,\ell\,\ddot{\vartheta} = -m g\sin\vartheta$, es decir, la ecuación de la declaración. El segundo da
$$
m\,\frac{\ell^2\dot{\vartheta}^2}{\ell} = \Phi - m g\cos\vartheta ,
$$
De ahí la expresión de la tensión. El peso es conservador con potencial $U = -m g\,y_P = m g \ell\cos\vartheta$ y la tensión tiene potencia cero, por tanto, se conserva la energía mecánica. La imposición $\dot{\vartheta} = 0$ en $\vartheta_0$ obtiene $E = -m g \ell\cos\vartheta_0$, y la sustitución en la primera integral encuentra $\ell^2\dot{\vartheta}^2 = 2 g \ell\,(\cos\vartheta - \cos\vartheta_0)$. Sustituyendo esta expresión en la tensión se obtiene $\Phi = m g\cos\vartheta + 2 m g\,(\cos\vartheta - \cos\vartheta_0) = m g\,(3\cos\vartheta - 2\cos\vartheta_0)$.
:::
::::

:::osservazione{#piccole-oscillazioni-pendolo titolo="Pequeñas oscilaciones del péndulo"}
Para $|\vartheta|$ pequeños uno reemplaza $\sin\vartheta$ con $\vartheta$, porque la expansión de Taylor da $\sin\vartheta = \vartheta + o(\vartheta^2)$, y la ecuación del péndulo se convierte en la del oscilador armónico
$$
\ddot{\vartheta} + \frac{g}{\ell}\,\vartheta = 0 ,
\qquad
T = 2\pi\sqrt{\frac{\ell}{g}} .
$$
El período de las pequeñas oscilaciones no depende ni de la amplitud ni de la masa. Un péndulo de longitud $1{,}00\,\mathrm{m}$ tiene $T = 2{,}01\,\mathrm{s}$. Para amplitudes que no son pequeñas, el período crece con la amplitud y se calcula con la fórmula para el período de un movimiento unidimensional, que en este caso conduce a una integral elíptica.
:::

:::esempio{#piano-inclinato titolo="Partículas en un plano inclinado liso"}
Una partícula de masa $m$ se desliza hacia abajo en un plano inclinado liso y fijo, que forma el ángulo $\alpha$ con la horizontal. Uno toma la abscisa $\sigma$ a lo largo de la línea de pendiente más pronunciada, aumentando hacia abajo. El peso tiene componente tangencial $m g\sin\alpha$ y componente normal $-m g\cos\alpha$, de ahí las ecuaciones intrínsecas dan
$$
m\,\ddot{\sigma} = m g\sin\alpha ,
\qquad
\Phi = m g\cos\alpha ,
$$
porque la trayectoria es rectilínea y el término centrípeto es cero. Por tanto, el movimiento se acelera uniformemente con la aceleración $g\sin\alpha$, y partiendo del reposo, la partícula recorre el tramo $d$ en un tiempo $\sqrt{\dfrac{2 d}{g\sin\alpha}}$ que alcanza la velocidad $\sqrt{2 d g\sin\alpha}$. Con $d\sin\alpha = h$, es decir, con una diferencia de altura $h$, la velocidad es $\sqrt{2 g h}$, el mismo valor obtenido a partir de la conservación de energía mecánica y que no depende de la inclinación.

::struttura{linee="0,0 4,3 4,0 0,0" punti="2,1.5,P" forze="2 1.5,0,-1,mg" reazioni="2 1.5,-0.6,0.8,Φ" etichette="0.95,0.26,α" quote="0 0,4 3,d,-0.75" riferimento=0 titolo="Partícula en un plano inclinado liso: el peso $m g$ y la reacción $\vec{\Phi}$, normal al plano"}

:::

## Movimientos centrales

:::definizione{#moto-centrale titolo="Movimiento central"}
El movimiento de una partícula $P$ es **central** con el centro $O$ si la fuerza es paralela en cada instante a $P - O$, es decir,
$$
\vec{F} = f(P)\,\hat{u}_r ,
\qquad
\hat{u}_r = \frac{P - O}{|P - O|} ,
$$
con $f < 0$ si la fuerza es atractiva y $f > 0$ si es repulsiva. Las fuerzas centrales son la fuerza gravitatoria $f = -\dfrac{G M m}{r^2}$, la fuerza de Coulomb y la fuerza elástica $f = -k\,r$ de un resorte con un extremo en $O$ y longitud de reposo cero. El movimiento central es el modelo de los movimientos planetarios y, más en general, del movimiento de dos cuerpos que se atraen entre sí.
:::

::::teorema{#velocita-areolare titolo="Momento angular y velocidad areolar en un movimiento central"}
En un movimiento central con el centro $O$, el momento angular $\vec{K}_O = (P - O) \wedge m\,\vec{v}_P$ es constante. En consecuencia, se mantienen los siguientes hechos.

- Si $\vec{K}_O \neq \vec{0}$, el movimiento es plano y tiene lugar en el plano a través de $O$ ortogonal a $\vec{K}_O$.
- En las coordenadas polares $(r, \vartheta)$ de ese plano, la cantidad $c = r^2\,\dot{\vartheta}$ es constante y $|\vec{K}_O| = m\,|c|$.
- La **velocidad de área**, es decir, la derivada con respecto al tiempo del área barrida por el vector de posición, es igual a $\dfrac{c}{2}$ y es constante: esta es la segunda ley de Kepler.

:::dimostrazione
Se diferencia el momento angular respecto al tiempo:
$$
\frac{d\vec{K}_O}{dt} = \vec{v}_P \wedge m\,\vec{v}_P + (P - O) \wedge m\,\vec{a}_P = (P - O) \wedge \vec{F} .
$$
El primer sumando es cero porque es el producto vectorial de dos vectores paralelos. El segundo es cero porque la fuerza es paralela a $P - O$, siendo el movimiento central. $\vec{K}_O$ es constante.

Vamos $\vec{K}_O \neq \vec{0}$. De la definición se deduce que $(P - O) \cdot \vec{K}_O = 0$ en cada instante, por tanto, $P$ siempre pertenece al plano a través de $O$ ortogonal al vector constante $\vec{K}_O$. En coordenadas polares de ese plano $\vec{v}_P = \dot{r}\,\hat{u}_r + r\,\dot{\vartheta}\,\hat{u}_\vartheta$, por tanto,
$$
\vec{K}_O = r\,\hat{u}_r \wedge m\,( \dot{r}\,\hat{u}_r + r\,\dot{\vartheta}\,\hat{u}_\vartheta ) = m\,r^2\,\dot{\vartheta}\,\hat{k} ,
$$
y la constancia de $\vec{K}_O$ es equivalente a la de $c = r^2\dot{\vartheta}$. Finalmente, el área barrida entre los instantes $t$ y $t + dt$ es la del sector de radio $r$ y ángulo $d\vartheta$, es decir, $dA = \dfrac{1}{2}\,r^2\,d\vartheta$ hasta infinitesimales de orden superior; dividiendo por $dt$ se obtiene $\dot{A} = \dfrac{1}{2}\,r^2\,\dot{\vartheta} = \dfrac{c}{2}$.
:::
::::

::::teorema{#formula-di-binet titolo="La fórmula de Binet"}
Se debe dar un movimiento central plano con $c = r^2\dot{\vartheta} \neq 0$ y el conjunto $u = \dfrac{1}{r}$, considerado como una función de $\vartheta$. Entonces la componente radial de la fuerza es igual a
$$
f = -m\,c^2\,u^2\left( \frac{d^2 u}{d\vartheta^2} + u \right) .
$$
La fórmula se utiliza en el problema inverso: dada la órbita $r = r(\vartheta)$, da la fuerza que la produce, sin pasar por la ley del movimiento. Para una órbita circular de radio $r_0$ se tiene $u = \dfrac{1}{r_0}$ constante, por tanto, $f = -\dfrac{m\,c^2}{r_0^3}$, que con $c = r_0\,v$ se reduce a $f = -\dfrac{m\,v^2}{r_0}$, la fuerza centrípeta bien conocida.

:::dimostrazione
La aceleración radial en coordenadas polares es $a_r = \ddot{r} - r\,\dot{\vartheta}^2$, y la fuerza es radial, por tanto, $f = m\,(\ddot{r} - r\,\dot{\vartheta}^2)$. De $c = r^2\dot{\vartheta}$ se sigue que $\dot{\vartheta} = c\,u^2$. Se diferencia $r = \dfrac{1}{u}$ con respecto al tiempo usando $\dfrac{d}{dt} = \dot{\vartheta}\,\dfrac{d}{d\vartheta}$:
$$
\dot{r} = -\frac{1}{u^2}\,\frac{du}{d\vartheta}\,\dot{\vartheta} = -c\,\frac{du}{d\vartheta} ,
$$
$$
\ddot{r} = -c\,\frac{d^2u}{d\vartheta^2}\,\dot{\vartheta} = -c^2\,u^2\,\frac{d^2u}{d\vartheta^2} .
$$
$r\,\dot{\vartheta}^2 = \dfrac{1}{u}\,c^2u^4 = c^2u^3$. Sustituyendo en la expresión de $f$ se obtiene
$$
f = m\left( -c^2u^2\,\frac{d^2u}{d\vartheta^2} - c^2u^3 \right) = -m\,c^2\,u^2\left( \frac{d^2u}{d\vartheta^2} + u \right) .
$$
:::
::::

:::osservazione{#orbite-kepleriane titolo="Órbitas keplerianas"}
Para la fuerza newtoniana $f = -\dfrac{\mu\,m}{r^2}$, la fórmula de Binet da $\dfrac{d^2u}{d\vartheta^2} + u = \dfrac{\mu}{c^2}$, que es la ecuación del oscilador armónico con un término forzante constante. Su integralidad general es
$$
u = \frac{\mu}{c^2} + C\cos(\vartheta - \vartheta_0) ,
\qquad\text{es decir}\qquad
r = \frac{p}{1 + e\cos(\vartheta - \vartheta_0)} ,
\qquad
p = \frac{c^2}{\mu} ,
\qquad
e = \frac{C\,c^2}{\mu} .
$$
La órbita es por tanto una cónica con un foco en el centro de la fuerza, y es una elipse para $e < 1$, una parábola para $e = 1$ y una hipérbola para $e > 1$: esta es la primera ley de Kepler. Para la órbita circular del radio $r_0$, la velocidad es $\sqrt{\dfrac{\mu}{r_0}}$ y el período es $2\pi\sqrt{\dfrac{r_0^3}{\mu}}$, por tanto, $\dfrac{T^2}{r_0^3}$ tiene el mismo valor para todas las órbitas circulares alrededor del mismo centro: esta es la tercera ley de Kepler.

::grafico{curve="cos(t)/(1+0.5*cos(t)),sin(t)/(1+0.5*cos(t)),0,6.283" uguale=1 vettori="0,0,-0.667,1.1547,r" punti="0,0,pieno,O;-0.667,1.1547,pieno,P" xmin=-2.3 xmax=1.3 ymin=-1.5 ymax=1.5 titolo="Órbita elíptica $r = \dfrac{p}{1 + e\cos\vartheta}$ con $e = \dfrac{1}{2}$ y foco en el centro de fuerzas $O$"}

:::

## Dinámica relativa y fuerzas aparentes

:::richiamo{#teorema-di-coriolis titolo="Teorema sobre la composición de las aceleraciones"}
Sea $(O; x, y, z)$ un bastidor fijo y $(\Omega; \xi, \eta, \zeta)$ un bastidor móvil con velocidad angular $\vec{\omega}$. Entonces la aceleración absoluta de un punto $P$ se descompone como
$$
\vec{a}_a = \vec{a}_\tau + \vec{a}_r + \vec{a}_c ,
\qquad
\vec{a}_\tau = \vec{a}_\Omega + \dot{\vec{\omega}} \wedge (P - \Omega) + \vec{\omega} \wedge \big( \vec{\omega} \wedge (P - \Omega) \big) ,
\qquad
\vec{a}_c = 2\,\vec{\omega} \wedge \vec{v}_r ,
$$
donde $\vec{a}_\tau$ es la aceleración del transporte, $\vec{a}_r$ la relativa y $\vec{a}_c$ la de Coriolis. Ver el tema sobre la cinemática de una partícula y los movimientos relativos.
:::

::::teorema{#forze-apparenti titolo="Ecuación del movimiento en un sistema de referencia no inercial"}
Sea $(\Omega; \xi, \eta, \zeta)$ un bastidor en movimiento con respecto a un bastidor inercial, con velocidad angular $\vec{\omega}$. Entonces el movimiento relativo de una partícula de masa $m$ sujeta a la fuerza $\vec{F}$ satisface
$$
m\,\vec{a}_r = \vec{F} + \vec{F}_\tau + \vec{F}_c ,
\qquad
\vec{F}_\tau = -m\,\vec{a}_\tau ,
\qquad
\vec{F}_c = -m\,\vec{a}_c = -2m\,\vec{\omega} \wedge \vec{v}_r .
$$
Los dos vectores añadidos son la **fuerza de transporte** y la **fuerza de Coriolis**, llamadas fuerzas aparentes, porque no describen las acciones de otros cuerpos y aparecen solo en un marco no inercial. En el sistema móvil, la ecuación fundamental se mantiene en la misma forma, siempre que las fuerzas aparentes se agreguen a las verdaderas.

Si $\Omega$ es fijo, $\vec{\omega}$ es constante y paralelo a un eje fijo, la fuerza de transporte se reduce a la **fuerza centrífuga** $m\,\omega^2\,\vec{d}$, donde $\vec{d}$ es el vector que va desde el eje de rotación a $P$, ortogonal al eje. Tal fuerza es conservadora con el potencial $U_c = \dfrac{1}{2}\,m\,\omega^2 d^2$, por tanto en problemas sobre guías que giran con velocidad angular constante se conserva la energía mecánica relativa, calculada con el potencial total $U + U_c$. La fuerza de Coriolis tiene potencia cero en el movimiento relativo, porque es ortogonal a $\vec{v}_r$.

:::dimostrazione
En el bastidor inercial $m\,\vec{a}_a = \vec{F}$ se sujeta. Por el teorema de la composición de las aceleraciones $\vec{a}_a = \vec{a}_\tau + \vec{a}_r + \vec{a}_c$, por tanto
$$
m\,\vec{a}_r = \vec{F} - m\,\vec{a}_\tau - m\,\vec{a}_c ,
$$
que es la declaración. Si $\Omega$ está en el eje de rotación y $\vec{\omega}$ es constante, entonces $\vec{a}_\Omega = \vec{0}$ y $\dot{\vec{\omega}} = \vec{0}$, por tanto, $\vec{a}_\tau = \vec{\omega} \wedge \big( \vec{\omega} \wedge (P - \Omega) \big)$. Uno descompone $P - \Omega = \vec{d} + \vec{z}$ con $\vec{z}$ paralelos a $\vec{\omega}$ y $\vec{d}$ ortogonales; el producto de doble cruz da $\vec{\omega} \wedge (\vec{\omega} \wedge \vec{d}) = -\omega^2\,\vec{d}$, porque $\vec{\omega} \wedge \vec{z} = \vec{0}$. $-m\,\vec{a}_\tau = m\,\omega^2\,\vec{d}$.

Esta fuerza tiene la dirección de $\vec{d}$ y el módulo $m\,\omega^2 d$, y el gradiente de $\dfrac{1}{2}\,m\,\omega^2 d^2$ con respecto a la posición es $m\,\omega^2\,\vec{d}$; por tanto, la fuerza centrífuga es conservadora con ese potencial. Finalmente $\vec{F}_c \cdot \vec{v}_r = -2m\,(\vec{\omega} \wedge \vec{v}_r) \cdot \vec{v}_r = 0$, debido a que el producto vectorial es ortogonal a $\vec{v}_r$.
:::
::::

:::osservazione{#deviazione-verso-oriente titolo="Desviación hacia el este"}
El bastidor terrestre gira con velocidad angular $\omega_T = 7{,}29 \cdot 10^{-5}\,\mathrm{rad/s}$, por tanto no es inercial. La fuerza centrífuga se suma a la atracción gravitacional y da el peso efectivo, con el valor de $g$ medido en el lugar. La fuerza de Coriolis produce en cambio efectos que dependen de la velocidad: una partícula que cae desde una altura $h_0$ en el ecuador toca el suelo desplazado hacia el este por el viento
$$
d = \frac{\omega_T\,g\,t_c^3}{3} = \frac{2\sqrt{2}}{3}\,\omega_T\,\sqrt{\frac{h_0^3}{g}} ,
\qquad
t_c = \sqrt{\frac{2 h_0}{g}} ,
$$
que para $h_0 = 100\,\mathrm{m}$ es igual a $2{,}2\,\mathrm{cm}$. El mismo término explica la lenta rotación del plano de oscilación del péndulo de Foucault.
:::
