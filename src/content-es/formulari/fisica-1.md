---
titolo: "Formulario de Física I"
sommario: "Fórmulas de Física I con sus condiciones de validez para la cinemática y el movimiento de proyectiles, las leyes de Newton, el trabajo y la energía, las oscilaciones, los choques, el sólido rígido, la gravitación, los fluidos y la primera y la segunda ley de la termodinámica."
descrizione: "Formulario de Física I en PDF con el movimiento de proyectiles, las leyes de Newton, la energía, los choques, el momento de inercia, la ecuación de Bernoulli, el gas ideal, el ciclo de Carnot y la entropía."
---

## Unidades de medida y vectores

Las definiciones y los ejemplos se encuentran en el capítulo [Magnitudes físicas, unidades de medida y vectores](/es/fisica-1/grandezze-e-vettori/teoria).

:::formula{#unita-derivate titolo="Unidades derivadas del Sistema Internacional"}
$$
1\,\mathrm{N} = 1\,\mathrm{kg\cdot m/s^2},
\qquad
1\,\mathrm{J} = 1\,\mathrm{N\cdot m},
\qquad
1\,\mathrm{W} = 1\,\mathrm{J/s},
\qquad
1\,\mathrm{Pa} = 1\,\mathrm{N/m^2}
$$
$$
1\,\frac{\mathrm{km}}{\mathrm{h}} = \frac{1}{3{,}6}\,\frac{\mathrm{m}}{\mathrm{s}},
\qquad
1\,\mathrm{L} = 10^{-3}\,\mathrm{m^3},
\qquad
1\,\frac{\mathrm{g}}{\mathrm{cm^3}} = 10^{3}\,\frac{\mathrm{kg}}{\mathrm{m^3}},
\qquad
1\,\mathrm{kWh} = 3{,}6 \cdot 10^{6}\,\mathrm{J}
$$
Las unidades básicas de la mecánica son el metro, el kilogramo y el segundo. Antes de sustituir los datos en una fórmula, se convierten todos al Sistema Internacional.
:::

:::formula{#prefissi titolo="Prefijos"}
| Prefijo | Factor |
| --- | --- |
| giga $\mathrm{G}$, mega $\mathrm{M}$, kilo $\mathrm{k}$ | $10^{9}$, $10^{6}$, $10^{3}$ |
| centi $\mathrm{c}$, mili $\mathrm{m}$ | $10^{-2}$, $10^{-3}$ |
| micro $\mu$, nano $\mathrm{n}$, pico $\mathrm{p}$ | $10^{-6}$, $10^{-9}$, $10^{-12}$ |

El exponente también se aplica al prefijo, por lo que $1\,\mathrm{cm^2} = 10^{-4}\,\mathrm{m^2}$ y $1\,\mathrm{cm^3} = 10^{-6}\,\mathrm{m^3}$.
:::

:::formula{#analisi-dimensionale titolo="Análisis dimensional"}
$$
[v] = [L\,T^{-1}],
\qquad
[a] = [L\,T^{-2}],
\qquad
[F] = [M\,L\,T^{-2}],
\qquad
[E] = [M\,L^{2}\,T^{-2}]
$$
En una relación física correcta ambos miembros tienen las mismas dimensiones, solo se suman términos de las mismas dimensiones y el argumento de $\sin$, $\cos$, $\exp$ y $\ln$ es adimensional. Una fórmula homogénea puede tener un coeficiente numérico incorrecto.
:::

:::formula{#cifre-significative titolo="Cifras significativas"}
$$
(3{,}0 \cdot 10^{8}) \cdot (2{,}0 \cdot 10^{-3}) = 6{,}0 \cdot 10^{5},
\qquad
12{,}52 + 1{,}3 = 13{,}8
$$
En productos y cocientes el resultado tiene tantas cifras significativas como el dato que menos tenga. En sumas y diferencias el resultado tiene tantos decimales como el dato que menos tenga.
:::

:::formula{#componenti-cartesiane-e-polari titolo="Componentes cartesianas y polares, suma de vectores"}
$$
A_x = A\cos\theta,
\qquad
A_y = A\sin\theta
$$
$$
A = \sqrt{A_x^2 + A_y^2 + A_z^2},
\qquad
\tan\theta = \frac{A_y}{A_x}
$$
$$
\vec{A} + \vec{B} = (A_x + B_x,\ A_y + B_y,\ A_z + B_z),
\qquad
k\vec{A} = (kA_x,\ kA_y,\ kA_z)
$$
El ángulo $\theta$ se mide en sentido antihorario desde el semieje positivo de las $x$ para un vector del plano $xy$. La tangente determina $\theta$ salvo múltiplos de $180^\circ$, por lo que el cuadrante se elige a partir de los signos de $A_x$ y $A_y$. La fórmula requiere $A_x \neq 0$. La resultante de varias fuerzas se obtiene sumando por separado las componentes.
:::

:::formula{#prodotto-scalare titolo="Producto escalar"}
$$
\vec{A} \cdot \vec{B} = A B \cos\theta = A_x B_x + A_y B_y + A_z B_z
$$
$$
\cos\theta = \frac{\vec{A} \cdot \vec{B}}{A B}
$$
El ángulo $\theta \in [0^\circ, 180^\circ]$ es el que forman los dos vectores y la segunda fórmula es válida para vectores no nulos. El producto es nulo *solo si* los vectores son perpendiculares o uno de ellos es nulo. El producto $\vec{A} \cdot \hat{u}$ por un vector unitario es la componente de $\vec{A}$ en la dirección de $\hat{u}$.
:::

:::formula{#prodotto-vettoriale titolo="Producto vectorial"}
$$
\vec{A} \times \vec{B} = (A_y B_z - A_z B_y)\,\hat{\imath} + (A_z B_x - A_x B_z)\,\hat{\jmath} + (A_x B_y - A_y B_x)\,\hat{k}
$$
$$
|\vec{A} \times \vec{B}| = A B \sin\theta,
\qquad
\vec{B} \times \vec{A} = -\,\vec{A} \times \vec{B}
$$
El vector es perpendicular al plano de $\vec{A}$ y $\vec{B}$, con el sentido dado por la regla de la mano derecha. Se cumplen $\hat{\imath} \times \hat{\jmath} = \hat{k}$, $\hat{\jmath} \times \hat{k} = \hat{\imath}$ y $\hat{k} \times \hat{\imath} = \hat{\jmath}$.
:::

:::formula{#derivata-di-un-vettore titolo="Derivada de un vector"}
$$
\frac{d\vec{A}}{dt} = \frac{dA_x}{dt}\,\hat{\imath} + \frac{dA_y}{dt}\,\hat{\jmath} + \frac{dA_z}{dt}\,\hat{k},
\qquad
\frac{d}{dt}\big(\vec{A} \cdot \vec{B}\big) = \frac{d\vec{A}}{dt} \cdot \vec{B} + \vec{A} \cdot \frac{d\vec{B}}{dt}
$$
Los vectores unitarios $\hat{\imath}, \hat{\jmath}, \hat{k}$ son constantes, por lo que solo se derivan las componentes. Si $|\vec{A}|$ es constante, entonces $\vec{A} \cdot \dfrac{d\vec{A}}{dt} = 0$, es decir, la derivada es perpendicular al vector.
:::

## Cinemática en una dimensión

Las leyes del movimiento se deducen en el capítulo [Cinemática en una dimensión](/es/fisica-1/cinematica-1d/teoria).

:::formula{#velocita-e-accelerazione-1d titolo="Velocidad y aceleración"}
$$
v_m = \frac{\Delta x}{\Delta t},
\qquad
v(t) = \frac{dx}{dt},
\qquad
a_m = \frac{\Delta v}{\Delta t},
\qquad
a(t) = \frac{dv}{dt} = \frac{d^2 x}{dt^2}
$$
El desplazamiento $\Delta x = x(t_2) - x(t_1)$ coincide con la distancia recorrida *solo si* el sentido del movimiento no cambia. El movimiento es acelerado cuando $v$ y $a$ tienen el mismo signo y retardado cuando tienen signos opuestos.
:::

:::formula{#moto-rettilineo-uniforme titolo="Movimiento rectilíneo uniforme"}
$$
x(t) = x_0 + v\,(t - t_0)
$$
La fórmula es válida con velocidad $v$ constante y $x_0$ es la posición en el instante $t_0$. En los problemas de encuentro se escribe la ecuación horaria de cada cuerpo en el mismo sistema de referencia y se resuelve $x_A(t) = x_B(t)$.
:::

:::formula{#moto-uniformemente-accelerato titolo="Movimiento uniformemente acelerado"}
$$
v(t) = v_0 + a\,t,
\qquad
x(t) = x_0 + v_0\,t + \frac{1}{2}\,a\,t^2
$$
$$
v^2 = v_0^2 + 2\,a\,(x - x_0),
\qquad
v_m = \frac{v_0 + v}{2}
$$
Las fórmulas son válidas con aceleración $a$ constante y con $t$ medido a partir del instante en que la posición es $x_0$ y la velocidad es $v_0$. La relación entre velocidad y desplazamiento se utiliza cuando no se conoce el tiempo. Por ejemplo, un cuerpo que frena desde $v_0$ hasta detenerse recorre $\dfrac{v_0^2}{2|a|}$.
:::

:::formula{#caduta-libera-e-lancio-verticale titolo="Caída libre y lanzamiento vertical"}
$$
v(t) = v_0 - g\,t,
\qquad
y(t) = y_0 + v_0\,t - \frac{1}{2}\,g\,t^2,
\qquad
g = 9{,}81\,\mathrm{m/s^2}
$$
El eje $y$ está orientado hacia arriba y la resistencia del aire es despreciable. Un cuerpo que se deja caer desde el reposo a una altura $h$ llega al suelo al cabo de un tiempo $\sqrt{\dfrac{2h}{g}}$ con una velocidad de módulo $\sqrt{2gh}$.
:::

:::formula{#altezza-massima-lancio-verticale titolo="Tiempo de ascenso y altura máxima"}
$$
t_s = \frac{v_0}{g},
\qquad
h_{\mathrm{max}} = y_0 + \frac{v_0^2}{2g}
$$
Las fórmulas son válidas para un lanzamiento hacia arriba con $v_0 > 0$ y resistencia del aire despreciable. El cuerpo vuelve a la altura $y_0$ al cabo de un tiempo $2t_s$, con velocidad $-v_0$.
:::

:::formula{#area-sotto-il-grafico titolo="Desplazamiento y distancia recorrida a partir de la gráfica de la velocidad"}
$$
\Delta x = \int_{t_1}^{t_2} v(t)\,dt,
\qquad
d = \int_{t_1}^{t_2} |v(t)|\,dt
$$
El desplazamiento es el área con signo bajo la gráfica de $v(t)$ y la distancia recorrida es el área sin signo. Del mismo modo, la variación de la velocidad es el área bajo la gráfica de $a(t)$.
:::

:::formula{#legge-oraria-da-accelerazione titolo="Ecuación horaria a partir de la aceleración"}
$$
v(t) = v_0 + \int_{t_0}^{t} a(s)\,ds,
\qquad
x(t) = x_0 + \int_{t_0}^{t} v(s)\,ds
$$
Las fórmulas son válidas para $a(t)$ continua, siendo $v_0$ y $x_0$ los valores en el instante $t_0$. Se necesitan ambas condiciones iniciales, ya que cada integración introduce una constante.
:::

:::formula{#accelerazione-funzione-della-posizione titolo="Aceleración en función de la posición"}
$$
a = v\,\frac{dv}{dx},
\qquad
\frac{1}{2}\,v^2 - \frac{1}{2}\,v_0^2 = \int_{x_0}^{x} a(\xi)\,d\xi
$$
Se utiliza cuando la aceleración viene dada en función de la posición, $a = a(x)$, y $v_0$ es la velocidad en la posición $x_0$.
:::

:::formula{#accelerazione-proporzionale-alla-velocita titolo="Aceleración proporcional a la velocidad"}
$$
a = -k\,v
\quad\Longrightarrow\quad
v(t) = v_0\,e^{-k t},
\qquad
x(t) = x_0 + \frac{v_0}{k}\left(1 - e^{-k t}\right)
$$
Las fórmulas son válidas para $k > 0$ constante, siendo $v_0$ y $x_0$ los valores en $t = 0$. El cuerpo solo se detiene cuando $t \to +\infty$ y recorre en total la distancia $\dfrac{v_0}{k}$.
:::

:::formula{#velocita-limite titolo="Velocidad límite"}
$$
a = A - k\,v
\quad\Longrightarrow\quad
v(t) = \frac{A}{k}\left(1 - e^{-k t}\right),
\qquad
v_L = \frac{A}{k}
$$
Las fórmulas son válidas para $A > 0$ y $k > 0$ constantes y con partida desde el reposo, como en el caso de un cuerpo que cae en un fluido con una resistencia proporcional a la velocidad. La velocidad límite es el valor para el que se anula la aceleración.
:::

## Movimiento en el plano y movimiento circular

El capítulo [Movimiento en el plano, tiro parabólico y movimiento circular](/es/fisica-1/moto-nel-piano/teoria) contiene las demostraciones y los ejemplos.

:::formula{#velocita-e-accelerazione-vettoriali titolo="Posición, velocidad y aceleración en el plano"}
$$
\vec{r}(t) = x(t)\,\hat{\imath} + y(t)\,\hat{\jmath},
\qquad
\vec{v} = \frac{d\vec{r}}{dt},
\qquad
\vec{a} = \frac{d\vec{v}}{dt} = \frac{d^2\vec{r}}{dt^2}
$$
$$
\vec{v}(t) = \vec{v}_0 + \vec{a}\,t,
\qquad
\vec{r}(t) = \vec{r}_0 + \vec{v}_0\,t + \frac{1}{2}\,\vec{a}\,t^2
$$
Las ecuaciones horarias de la segunda fila son válidas con $\vec{a}$ constante. La velocidad es tangente a la trayectoria y cada componente sigue la ley del movimiento rectilíneo con su propia aceleración.
:::

:::formula{#leggi-orarie-del-proiettile titolo="Ecuaciones horarias del proyectil"}
$$
x(t) = v_0\cos\theta\; t,
\qquad
y(t) = v_0\sin\theta\; t - \frac{1}{2}\,g\,t^2
$$
$$
v_x = v_0\cos\theta,
\qquad
v_y(t) = v_0\sin\theta - g\,t
$$
El proyectil parte del origen con velocidad $v_0$ que forma un ángulo $\theta$ con la horizontal, el eje $y$ está orientado hacia arriba y la resistencia del aire es despreciable. El movimiento horizontal es uniforme y el vertical es uniformemente acelerado.
:::

:::formula{#traiettoria-parabolica titolo="Trayectoria parabólica"}
$$
y = \tan\theta\; x - \frac{g}{2\,v_0^2\cos^2\theta}\; x^2
$$
Se obtiene despejando $t$ de $x(t)$ y sustituyéndolo en $y(t)$, por lo que requiere que $\cos\theta \neq 0$. Se utiliza para determinar si el proyectil supera un obstáculo situado a una distancia horizontal $x$.
:::

:::formula{#altezza-massima-tempo-di-volo-gittata titolo="Altura máxima, tiempo de vuelo y alcance"}
$$
H = \frac{v_0^2\sin^2\theta}{2g},
\qquad
T = \frac{2\,v_0\sin\theta}{g},
\qquad
R = \frac{v_0^2\sin 2\theta}{g}
$$
El tiempo de vuelo y el alcance se refieren al instante en que se vuelve a la altura de partida. Para un mismo valor de $v_0$ el alcance es máximo para $\theta = 45^\circ$ y en ese caso vale $\dfrac{v_0^2}{g}$. Los ángulos complementarios $\theta$ y $90^\circ - \theta$ dan el mismo alcance.
:::

:::formula{#lancio-orizzontale titolo="Lanzamiento horizontal desde cierta altura"}
$$
t_c = \sqrt{\frac{2h}{g}},
\qquad
d = v_0\,\sqrt{\frac{2h}{g}},
\qquad
v_{\mathrm{suolo}} = \sqrt{v_0^2 + 2gh}
$$
El cuerpo parte de una altura $h$ con velocidad horizontal $v_0$ y la resistencia del aire es despreciable. El tiempo de caída es el mismo que el de un cuerpo que se deja caer desde el reposo a la misma altura.
:::

:::formula{#velocita-e-quota titolo="Velocidad en función de la altura"}
$$
v = \sqrt{v_0^2 - 2g\,(y - y_0)}
$$
La fórmula es válida para un cuerpo sometido únicamente a su peso, con el eje $y$ orientado hacia arriba, cualquiera que sea la dirección de lanzamiento. En los lanzamientos desde cierta altura con un ángulo cualquiera, el tiempo que se tarda en alcanzar la altura $y_f$ se obtiene a partir de la ecuación de segundo grado $y_0 + v_0\sin\theta\; t - \dfrac{1}{2}\,g\,t^2 = y_f$, eligiendo la raíz positiva que corresponde al movimiento descrito.
:::

:::formula{#moto-circolare-uniforme titolo="Movimiento circular uniforme"}
$$
s = R\,\theta,
\qquad
\omega = \frac{d\theta}{dt},
\qquad
v = \omega R
$$
$$
T = \frac{2\pi}{\omega} = \frac{2\pi R}{v},
\qquad
f = \frac{1}{T} = \frac{\omega}{2\pi},
\qquad
a_n = \frac{v^2}{R} = \omega^2 R
$$
El ángulo $\theta$ se expresa en radianes y $\omega$ es constante. La aceleración centrípeta $a_n$ está dirigida hacia el centro de la circunferencia y en forma vectorial se escribe $\vec{a} = -\omega^2\,\vec{r}$, con el origen en el centro.
:::

:::formula{#moto-circolare-uniformemente-accelerato titolo="Movimiento circular uniformemente acelerado"}
$$
\begin{aligned}
\omega(t) &= \omega_0 + \alpha\,t \\[4pt]
\theta(t) &= \theta_0 + \omega_0\,t + \frac{1}{2}\,\alpha\,t^2 \\[4pt]
\omega^2 &= \omega_0^2 + 2\alpha\,(\theta - \theta_0)
\end{aligned}
$$
Las fórmulas son válidas con aceleración angular $\alpha = \dfrac{d\omega}{dt}$ constante. Son las leyes del movimiento uniformemente acelerado con $\theta$ en lugar de $x$.
:::

:::formula{#accelerazione-tangenziale-e-centripeta titolo="Aceleración tangencial y centrípeta"}
$$
\vec{a} = a_t\,\hat{u}_t + a_n\,\hat{u}_n,
\qquad
a_t = \frac{dv}{dt} = \alpha R,
\qquad
a_n = \frac{v^2}{R},
\qquad
a = \sqrt{a_t^2 + a_n^2}
$$
Las fórmulas son válidas en el movimiento circular de radio $R$. El vector $\hat{u}_t$ es tangente en el sentido del movimiento y $\hat{u}_n$ se dirige hacia el centro. En una trayectoria cualquiera se sustituye $R$ por el radio de curvatura $\rho = \dfrac{v^2}{a_n}$ y se cumple $a_t = \dfrac{\vec{a} \cdot \vec{v}}{v}$.
:::

:::formula{#trasformazioni-di-galileo titolo="Transformaciones de Galileo y composición de velocidades"}
$$
\vec{r} = \vec{r}\,' + \vec{V}\,t,
\qquad
\vec{v} = \vec{v}\,' + \vec{V},
\qquad
\vec{a} = \vec{a}\,'
$$
Las fórmulas son válidas si $S'$ se traslada respecto a $S$ con velocidad $\vec{V}$ constante y los orígenes coinciden en $t = 0$, con velocidades pequeñas en comparación con la de la luz. Las magnitudes con prima se miden en $S'$.
:::

## Leyes de Newton y fuerzas

Los enunciados y los problemas resueltos se encuentran en el capítulo [Leyes de Newton y fuerzas](/es/fisica-1/leggi-di-newton/teoria).

:::formula{#secondo-principio-dinamica titolo="Segunda ley y equilibrio"}
$$
\vec{R} = m\,\vec{a},
\qquad
\begin{cases}
R_x = m\,a_x \\[4pt]
R_y = m\,a_y
\end{cases}
$$
$\vec{R}$ es la resultante de todas las fuerzas aplicadas al punto material en un sistema de referencia inercial. Las dos ecuaciones escalares se cumplen simultáneamente. Un punto en reposo permanece en equilibrio *si y solo si* $R_x = 0$ y $R_y = 0$.
:::

:::formula{#peso-e-terzo-principio titolo="Peso y tercera ley"}
$$
\vec{P} = m\,\vec{g},
\qquad
\vec{F}_{BA} = -\,\vec{F}_{AB}
$$
El peso vale $mg$ cerca de la superficie terrestre. Las dos fuerzas de la tercera ley tienen la misma recta de acción y actúan sobre cuerpos distintos, por lo que en la ecuación del movimiento de un solo cuerpo aparece únicamente una de ellas.
:::

:::formula{#leggi-dell-attrito titolo="Rozamiento por deslizamiento"}
$$
f_s \leq \mu_s\,N,
\qquad
f_d = \mu_d\,N
$$
$N$ es el módulo de la reacción normal. El rozamiento estático actúa mientras las superficies no se deslizan y toma el valor necesario para el equilibrio, hasta el máximo $\mu_s N$. El rozamiento cinético actúa durante el deslizamiento, en sentido opuesto a la velocidad relativa.
:::

:::attenzione
La fórmula $f_s = \mu_s N$ da el valor máximo del rozamiento estático. Un bloque de $2{,}0\,\mathrm{kg}$ en reposo sobre un suelo con $\mu_s = 0{,}50$, al que se aplica una fuerza horizontal de $5{,}0\,\mathrm{N}$, permanece en reposo y el rozamiento vale $5{,}0\,\mathrm{N}$, mientras que $\mu_s N = 9{,}8\,\mathrm{N}$.
:::

:::formula{#piano-inclinato titolo="Plano inclinado"}
$$
N = m g \cos\alpha,
\qquad
a = g \sin\alpha
$$
$$
a_{\mathrm{discesa}} = g\,(\sin\alpha - \mu_d \cos\alpha),
\qquad
a_{\mathrm{salita}} = g\,(\sin\alpha + \mu_d \cos\alpha)
$$
La primera fila es válida en un plano liso con inclinación $\alpha$, sin otras fuerzas perpendiculares al plano. Con rozamiento cinético, $a_{\mathrm{discesa}}$ es la aceleración de un cuerpo que baja y $a_{\mathrm{salita}}$ es el módulo de la desaceleración de un cuerpo que sube. En ambos casos la aceleración se dirige hacia abajo a lo largo del plano.
:::

:::formula{#angolo-limite titolo="Ángulo límite de rozamiento"}
$$
\tan\alpha \leq \mu_s
$$
Un cuerpo en reposo sobre un plano con inclinación $\alpha$ permanece en reposo *si y solo si* se cumple la desigualdad. El ángulo límite $\arctan\mu_s$ no depende de la masa.
:::

:::formula{#legge-di-hooke titolo="Ley de Hooke y muelles en serie y en paralelo"}
$$
F_x = -k\,x
$$
$$
k_{\mathrm{par}} = k_1 + k_2,
\qquad
\frac{1}{k_{\mathrm{ser}}} = \frac{1}{k_1} + \frac{1}{k_2}
$$
El muelle es ideal, es decir, de masa despreciable, y $x$ es el alargamiento respecto a la longitud en reposo. Los muelles en paralelo experimentan el mismo alargamiento y los muelles en serie transmiten la misma fuerza.
:::

:::formula{#forza-centripeta titolo="Fuerza centrípeta"}
$$
F_c = m\,\frac{v^2}{r} = m\,\omega^2 r
$$
$F_c$ es la componente de la resultante dirigida hacia el centro de la trayectoria circular de radio $r$. Es la suma de las componentes radiales de las fuerzas presentes, como la tensión, el rozamiento, la reacción normal y la gravedad.
:::

:::formula{#curve-stradali titolo="Curva plana y curva peraltada"}
$$
v_{\mathrm{max}} = \sqrt{\mu_s\,g\,r},
\qquad
v = \sqrt{g\,r \tan\alpha}
$$
La primera fórmula da la velocidad máxima en una curva horizontal de radio $r$, en la que el rozamiento estático proporciona la fuerza centrípeta. La segunda da la velocidad a la que se recorre una curva con un ángulo de peralte $\alpha$ sin necesidad de rozamiento.
:::

:::formula{#giro-della-morte titolo="Rizo vertical"}
$$
v_{\mathrm{alto}} \geq \sqrt{g\,r},
\qquad
N_{\mathrm{alto}} = m\,\frac{v^2}{r} - m g,
\qquad
N_{\mathrm{basso}} = m g + m\,\frac{v^2}{r}
$$
El cuerpo recorre el interior de una guía circular vertical de radio $r$. En cada fórmula $v$ es la velocidad en el punto considerado. La primera condición es necesaria y suficiente para mantener el contacto en el punto más alto. Si la guía es lisa, por la conservación de la energía mecánica se obtiene $v_{\mathrm{basso}}^2 = v_{\mathrm{alto}}^2 + 4gr$, por lo que en el punto más bajo se requiere $v \geq \sqrt{5gr}$.
:::

:::formula{#macchina-di-atwood titolo="Máquina de Atwood"}
$$
a = \frac{m_1 - m_2}{m_1 + m_2}\,g,
\qquad
T = \frac{2\,m_1 m_2}{m_1 + m_2}\,g
$$
El hilo y la polea son ideales, es decir, el hilo es inextensible y de masa despreciable y la polea tiene masa despreciable y gira sin rozamiento. La aceleración es positiva en el sentido en que desciende $m_1$.
:::

:::formula{#corpo-trainato titolo="Cuerpo sobre un plano arrastrado por un cuerpo suspendido"}
$$
a = \frac{m_2 - \mu_d\,m_1}{m_1 + m_2}\,g,
\qquad
T = \frac{(1 + \mu_d)\,m_1 m_2}{m_1 + m_2}\,g
$$
El cuerpo $m_1$ se desliza sobre un plano horizontal con coeficiente de rozamiento cinético $\mu_d$ y el cuerpo $m_2$ desciende suspendido de un hilo ideal que pasa por una polea ideal. El sistema se pone en movimiento desde el reposo *solo si* $m_2 > \mu_s\,m_1$.
:::

:::formula{#sistema-come-unico-corpo titolo="Sistema considerado como un solo cuerpo y polea móvil"}
$$
a = \frac{F_{\mathrm{est}}}{m_{\mathrm{tot}}},
\qquad
T = \frac{mg}{2}
$$
La primera fórmula es válida para cuerpos que tienen la misma aceleración, siendo $F_{\mathrm{est}}$ la resultante de las fuerzas externas únicamente en la dirección del movimiento. Las fuerzas internas de contacto se deducen después de la ecuación de un solo cuerpo. La segunda da la tensión de un hilo ideal en equilibrio con un cuerpo de masa $m$ suspendido de una polea móvil ideal.
:::

:::formula{#forze-apparenti titolo="Fuerzas aparentes y peso aparente"}
$$
\vec{R} + \vec{F}_{\mathrm{app}} = m\,\vec{a}\,',
\qquad
\vec{F}_{\mathrm{app}} = -\,m\,\vec{A}
$$
$$
N = m\,(g + a),
\qquad
F_{\mathrm{cf}} = m\,\omega^2 r
$$
La primera fila es válida en un sistema que se traslada con aceleración $\vec{A}$ respecto a un sistema inercial. $N$ es el peso aparente en un ascensor cuya aceleración $a$ se toma positiva hacia arriba. La fuerza centrífuga actúa sobre un cuerpo en reposo en un sistema que gira con $\omega$ constante, a una distancia $r$ del eje.
:::

## Trabajo, potencia y energía

Las definiciones y las demostraciones de los teoremas se encuentran en el capítulo [Trabajo y energía](/es/fisica-1/lavoro-ed-energia/teoria).

:::formula{#lavoro-forza-costante titolo="Trabajo de una fuerza constante"}
$$
L = \vec{F} \cdot \vec{s} = F\, s \cos\theta,
\qquad
L_{\mathrm{tot}} = L_1 + \dots + L_n = \vec{R} \cdot \vec{s}
$$
La fuerza es constante y el desplazamiento $\vec{s}$ es rectilíneo. El ángulo $\theta$ es el que forman la fuerza y el desplazamiento. El trabajo es positivo para $\theta < 90^\circ$, nulo para fuerzas perpendiculares al desplazamiento y negativo para $\theta > 90^\circ$.
:::

:::formula{#lavoro-forza-variabile titolo="Trabajo de una fuerza variable"}
$$
L = \int_{x_A}^{x_B} F_x(x)\, dx,
\qquad
L = \int_\gamma \vec{F} \cdot d\vec{r}
$$
La primera fórmula es válida para un movimiento rectilíneo a lo largo del eje $x$. El trabajo es el área con signo bajo la gráfica de $F_x(x)$. La segunda es válida a lo largo de una trayectoria curva $\gamma$.
:::

:::formula{#lavori-notevoli titolo="Trabajo del peso, de la fuerza elástica y del rozamiento"}
$$
L_P = mg\,(y_A - y_B),
\qquad
L_{\mathrm{el}} = \frac{1}{2} k x_A^2 - \frac{1}{2} k x_B^2,
\qquad
L_{\mathrm{att}} = -\mu_d\, N\, d
$$
El eje $y$ está orientado hacia arriba y $x$ es el alargamiento del muelle. Los trabajos del peso y de la fuerza elástica dependen únicamente de las posiciones inicial y final. La expresión del trabajo del rozamiento cinético es válida con $N$ constante y $d$ es la distancia recorrida.
:::

:::formula{#potenza titolo="Potencia y rendimiento"}
$$
P_m = \frac{L}{\Delta t},
\qquad
P = \frac{dL}{dt} = \vec{F} \cdot \vec{v} = F\,v\cos\theta,
\qquad
\eta = \frac{P_{\mathrm{u}}}{P_{\mathrm{ass}}}
$$
La potencia se mide en vatios. Una fuerza constante aplicada a un cuerpo con velocidad constante desarrolla una potencia constante $F v\cos\theta$. El rendimiento de un motor satisface $0 < \eta < 1$.
:::

:::formula{#teorema-energia-cinetica titolo="Teorema de la energía cinética"}
$$
K = \frac{1}{2} m v^2,
\qquad
L_{\mathrm{tot}} = K_B - K_A
$$
$L_{\mathrm{tot}}$ es el trabajo de *todas* las fuerzas aplicadas al punto material, tanto conservativas como no conservativas. Por ejemplo, la distancia de frenado en un plano horizontal con rozamiento cinético es $d = \dfrac{v_0^2}{2\mu_d\, g}$.
:::

:::formula{#energia-potenziale titolo="Energía potencial"}
$$
L_{A \to B} = U(A) - U(B),
\qquad
U = m g y,
\qquad
U = \frac{1}{2} k x^2
$$
La energía potencial se define para las fuerzas conservativas salvo una constante aditiva. La expresión $U = mgy$ es válida cerca de la superficie terrestre con el eje $y$ orientado hacia arriba y $U = \dfrac{1}{2} k x^2$ es válida para un muelle ideal cuyo alargamiento es $x$.
:::

:::formula{#forza-da-energia-potenziale titolo="Fuerza como derivada de la energía potencial"}
$$
F_x(x) = -\frac{dU}{dx},
\qquad
U(x) = -\int_{x_0}^{x} F_x(s)\,ds
$$
Las fórmulas son válidas para una fuerza conservativa que depende solo de la posición a lo largo del eje $x$. El punto $x_0$ es aquel en el que se fija $U = 0$.
:::

:::formula{#conservazione-energia-meccanica titolo="Conservación de la energía mecánica"}
$$
E = K + U,
\qquad
K_A + U_A = K_B + U_B
$$
La energía se conserva cuando sobre el cuerpo actúan fuerzas conservativas y, en su caso, fuerzas que no realizan trabajo, como la reacción de una superficie fija y lisa o la tensión de un hilo con un extremo fijo. Para un cuerpo que parte del reposo y desciende un desnivel $h$ a lo largo de una guía lisa se tiene $v = \sqrt{2gh}$, cualquiera que sea el perfil de la guía.
:::

:::formula{#lavoro-forze-non-conservative titolo="Trabajo de las fuerzas no conservativas"}
$$
L_{\mathrm{nc}} = E_B - E_A = (K_B + U_B) - (K_A + U_A)
$$
$L_{\mathrm{nc}}$ es el trabajo de las fuerzas no conservativas, como el rozamiento, y las fuerzas conservativas se tienen en cuenta en la energía potencial. Si la única fuerza no conservativa es el rozamiento cinético, $L_{\mathrm{nc}} = -\mu_d N d$ y la energía mecánica disminuye.
:::

:::formula{#curve-di-energia-potenziale titolo="Curvas de energía potencial y equilibrio"}
$$
U(x) \leq E,
\qquad
U'(x_0) = 0,
\qquad
U''(x_0) > 0 \implies \text{equilibrio estable}
$$
El movimiento con energía mecánica $E$ constante solo tiene lugar donde $U(x) \leq E$ y los puntos en los que $U(x) = E$ son puntos de retorno. Las posiciones de equilibrio son los puntos estacionarios de $U$. Si $U''(x_0) < 0$, el equilibrio es inestable. El criterio requiere que $U$ sea dos veces derivable y que $U''$ sea continua.
:::

## Oscilaciones y movimiento armónico

Las soluciones de las ecuaciones del movimiento se deducen en el capítulo [Oscilaciones y movimiento armónico](/es/fisica-1/oscillazioni/teoria).

:::formula{#moto-armonico-semplice titolo="Ecuación horaria del movimiento armónico"}
$$
x(t) = A\cos(\omega t + \varphi),
\qquad
T = \frac{2\pi}{\omega},
\qquad
f = \frac{1}{T} = \frac{\omega}{2\pi}
$$
$$
v(t) = -A\omega\sin(\omega t + \varphi),
\qquad
a(t) = -A\omega^2\cos(\omega t + \varphi) = -\omega^2 x(t)
$$
$A > 0$ es la amplitud, $\omega$ la frecuencia angular en $\mathrm{rad/s}$ y $\varphi$ la fase inicial. La velocidad alcanza su módulo máximo $A\omega$ en la posición de equilibrio y la aceleración alcanza su módulo máximo $A\omega^2$ en los extremos.
:::

:::formula{#velocita-in-funzione-della-posizione titolo="Velocidad en función de la posición"}
$$
|v| = \omega\sqrt{A^2 - x^2}
$$
La fórmula es válida para $|x| \leq A$ y no requiere conocer el instante. Se deduce de $\dfrac{x^2}{A^2} + \dfrac{v^2}{A^2\omega^2} = 1$.
:::

:::formula{#equazione-del-moto-armonico titolo="Ecuación del movimiento armónico"}
$$
\ddot{x} = -\omega^2 x
\quad\Longrightarrow\quad
x(t) = C_1\cos(\omega t) + C_2\sin(\omega t) = A\cos(\omega t + \varphi)
$$
Todo sistema cuya ecuación del movimiento tiene esta forma, con $\omega > 0$, realiza un movimiento armónico de frecuencia angular $\omega$. El período no depende de la amplitud.
:::

:::formula{#ampiezza-e-fase titolo="Amplitud y fase a partir de las condiciones iniciales"}
$$
A = \sqrt{x_0^2 + \frac{v_0^2}{\omega^2}},
\qquad
\begin{cases}
\cos\varphi = \dfrac{x_0}{A} \\[10pt]
\sin\varphi = -\dfrac{v_0}{A\omega}
\end{cases}
$$
$x_0$ y $v_0$ son la posición y la velocidad en $t = 0$ y las dos condiciones sobre $\varphi$ deben cumplirse simultáneamente. Con la tangente sola, la fase quedaría determinada salvo múltiplos de $\pi$.
:::

:::formula{#oscillatore-massa-molla titolo="Oscilador masa-muelle"}
$$
\omega = \sqrt{\frac{k}{m}},
\qquad
T = 2\pi\sqrt{\frac{m}{k}},
\qquad
\Delta\ell = \frac{mg}{k}
$$
El muelle es ideal y no hay rozamiento. Para un muelle vertical $\Delta\ell$ es el alargamiento en el equilibrio y el cuerpo oscila en torno a la nueva posición de equilibrio con la misma $\omega$. Si hay varios muelles, se utiliza la constante equivalente en serie o en paralelo.
:::

:::formula{#energia-oscillatore titolo="Energía del movimiento armónico"}
$$
K = \frac{1}{2}kA^2\sin^2(\omega t + \varphi),
\qquad
U = \frac{1}{2}kA^2\cos^2(\omega t + \varphi)
$$
$$
E = K + U = \frac{1}{2}kA^2 = \frac{1}{2}m\omega^2 A^2
$$
Las fórmulas son válidas para el oscilador masa-muelle sin rozamiento, con $U$ nula en la posición de equilibrio. La energía total es constante y proporcional al cuadrado de la amplitud.
:::

:::formula{#piccole-oscillazioni titolo="Pequeñas oscilaciones en torno a un mínimo"}
$$
\omega = \sqrt{\frac{U''(x_e)}{m}}
$$
La fórmula es válida cerca de un punto de equilibrio $x_e$ con $U''(x_e) > 0$, para oscilaciones de amplitud pequeña respecto a la escala en la que varía $U''$. Cerca de $x_e$ la fuerza es aproximadamente $-U''(x_e)\,(x - x_e)$, como la de un muelle.
:::

:::formula{#pendolo-semplice titolo="Péndulo simple"}
$$
\omega = \sqrt{\frac{g}{\ell}},
\qquad
T_0 = 2\pi\sqrt{\frac{\ell}{g}},
\qquad
T = mg\cos\theta + m\,\frac{v^2}{\ell}
$$
El período $T_0$ es válido para pequeñas oscilaciones, con amplitudes de hasta unos diez grados y un hilo inextensible de masa despreciable. Para una amplitud $\theta_0$ mayor, expresada en radianes, $T_0 \approx 2\pi\sqrt{\dfrac{\ell}{g}}\left(1 + \dfrac{\theta_0^2}{16}\right)$. La tercera fórmula da la tensión del hilo cuando forma un ángulo $\theta$ con la vertical. En un ascensor con aceleración $a$ hacia arriba se sustituye $g$ por $g + a$.
:::

:::formula{#pendolo-fisico-e-di-torsione titolo="Péndulo físico y péndulo de torsión"}
$$
T = 2\pi\sqrt{\frac{I}{mgd}},
\qquad
T = 2\pi\sqrt{\frac{I}{\kappa}}
$$
En el péndulo físico, para pequeñas oscilaciones, $I$ es el momento de inercia respecto al eje de suspensión y $d$ es la distancia del centro de masas al eje. En el péndulo de torsión $\kappa$ es la constante de torsión del hilo y la fórmula es válida mientras el momento recuperador sea proporcional al ángulo.
:::

:::formula{#oscillatore-smorzato titolo="Oscilador amortiguado"}
$$
m\ddot{x} + b\dot{x} + kx = 0,
\qquad
\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = 0
$$
$$
\omega_0 = \sqrt{\frac{k}{m}},
\qquad
\gamma = \frac{b}{2m}
$$
La fuerza viscosa es $-b\,\vec{v}$, con $b > 0$. La frecuencia angular propia del sistema sin amortiguamiento es $\omega_0$ y $\gamma$ es la constante de amortiguamiento en $\mathrm{s^{-1}}$.
:::

:::formula{#regimi-di-smorzamento titolo="Regímenes del oscilador amortiguado"}
$$
\begin{aligned}
&\gamma < \omega_0: && x(t) = A_0\,e^{-\gamma t}\cos(\omega_s t + \varphi), \quad \omega_s = \sqrt{\omega_0^2 - \gamma^2} \\[4pt]
&\gamma = \omega_0: && x(t) = (C_1 + C_2 t)\,e^{-\gamma t} \\[4pt]
&\gamma > \omega_0: && x(t) = C_1 e^{r_1 t} + C_2 e^{r_2 t}, \quad r_{1,2} = -\gamma \pm \sqrt{\gamma^2 - \omega_0^2}
\end{aligned}
$$
Solo en el primer caso el cuerpo oscila, con frecuencia angular $\omega_s < \omega_0$. El amortiguamiento crítico corresponde a $b = 2\sqrt{km}$ y da lugar al retorno al equilibrio más rápido entre los movimientos sin oscilaciones.
:::

:::formula{#energia-e-fattore-di-qualita titolo="Energía y factor de calidad"}
$$
E(t) \approx \frac{1}{2}kA_0^2\,e^{-2\gamma t},
\qquad
Q = \frac{\omega_0}{2\gamma},
\qquad
\gamma = \frac{1}{\Delta t}\ln\frac{A_1}{A_2}
$$
Las fórmulas son válidas para un amortiguamiento débil, con $\gamma$ mucho menor que $\omega_0$. La tercera permite obtener $\gamma$ a partir de dos amplitudes $A_1$ y $A_2$ medidas con un intervalo de tiempo $\Delta t$.
:::

:::formula{#oscillatore-forzato titolo="Oscilador forzado y régimen estacionario"}
$$
\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = \frac{F_0}{m}\cos(\Omega t)
$$
$$
x(t) = A(\Omega)\cos(\Omega t - \delta),
\qquad
A(\Omega) = \frac{F_0}{m\sqrt{(\omega_0^2 - \Omega^2)^2 + 4\gamma^2\Omega^2}}
$$
Para $\gamma > 0$ el régimen estacionario se alcanza tras el transitorio y es independiente de las condiciones iniciales. El desfase $\delta \in (0, \pi)$ satisface $\tan\delta = \dfrac{2\gamma\Omega}{\omega_0^2 - \Omega^2}$.
:::

:::formula{#risonanza titolo="Resonancia"}
$$
\Omega_r = \sqrt{\omega_0^2 - 2\gamma^2},
\qquad
A_{\mathrm{max}} = \frac{F_0}{2m\gamma\sqrt{\omega_0^2 - \gamma^2}} \approx Q\,\frac{F_0}{k}
$$
La amplitud presenta un máximo *solo si* $\gamma < \dfrac{\omega_0}{\sqrt{2}}$. La aproximación con el factor de calidad es válida para un amortiguamiento pequeño, en cuyo caso $\Omega_r \approx \omega_0$.
:::

## Cantidad de movimiento, centro de masas y choques

Las demostraciones y los ejemplos se encuentran en el capítulo [Sistemas de partículas, cantidad de movimiento y choques](/es/fisica-1/quantita-di-moto/teoria).

:::formula{#quantita-di-moto titolo="Cantidad de movimiento"}
$$
\vec{p} = m\,\vec{v},
\qquad
\vec{F} = \frac{d\vec{p}}{dt}
$$
$\vec{F}$ es la resultante de las fuerzas que actúan sobre el punto material en un sistema inercial. Para una masa constante, la segunda fórmula coincide con $\vec{F} = m\,\vec{a}$.
:::

:::formula{#impulso titolo="Impulso y fuerza media"}
$$
\vec{J} = \int_{t_1}^{t_2} \vec{F}(t)\,dt = \vec{p}(t_2) - \vec{p}(t_1),
\qquad
\vec{F}_m = \frac{\Delta\vec{p}}{\Delta t}
$$
$\vec{F}$ es la resultante de las fuerzas aplicadas. En un rebote la variación $\Delta\vec{p}$ se calcula teniendo en cuenta los signos de las velocidades. Para una pelota que vuelve en sentido contrario sin que cambie el módulo de su velocidad, $|\Delta p| = 2mv$.
:::

:::formula{#centro-di-massa titolo="Centro de masas"}
$$
\vec{r}_{\mathrm{cm}} = \frac{1}{M} \sum_{i=1}^{N} m_i\,\vec{r}_i,
\qquad
x_{\mathrm{cm}} = \frac{\sum_i m_i x_i}{M},
\qquad
\vec{r}_{\mathrm{cm}} = \frac{1}{M} \int \vec{r}\,dm
$$
$M$ es la masa total. Si un cuerpo homogéneo tiene un centro o un eje de simetría, el centro de masas coincide con dicho centro o se encuentra en dicho eje. Para una varilla de densidad lineal $\lambda(x)$ se tiene $x_{\mathrm{cm}} = \dfrac{\int_0^L x\,\lambda(x)\,dx}{\int_0^L \lambda(x)\,dx}$.
:::

:::formula{#centro-di-massa-composto titolo="Centro de masas de un cuerpo compuesto"}
$$
\vec{r}_{\mathrm{cm}} = \frac{M_1\,\vec{r}_1 + M_2\,\vec{r}_2}{M_1 + M_2}
$$
Cada parte se trata como un punto material situado en su propio centro de masas, $\vec{r}_1$ o $\vec{r}_2$. Un orificio en un cuerpo homogéneo se trata como una parte de masa negativa.
:::

:::formula{#moto-del-centro-di-massa titolo="Movimiento del centro de masas"}
$$
\vec{P} = \sum_i m_i\,\vec{v}_i = M\,\vec{v}_{\mathrm{cm}},
\qquad
M\,\vec{a}_{\mathrm{cm}} = \frac{d\vec{P}}{dt} = \vec{F}_{\mathrm{est}}
$$
$\vec{F}_{\mathrm{est}}$ es la resultante de las fuerzas externas únicamente, ya que las fuerzas internas se anulan por pares en virtud de la tercera ley de Newton. El centro de masas se mueve como un punto de masa $M$ sometido a $\vec{F}_{\mathrm{est}}$.
:::

:::formula{#conservazione-quantita-di-moto titolo="Conservación de la cantidad de movimiento"}
$$
\vec{P} = \sum_i m_i\,\vec{v}_i = \text{constante},
\qquad
m_1\,\Delta x_1 + m_2\,\Delta x_2 = 0
$$
La cantidad de movimiento se conserva cuando la resultante de las fuerzas externas es nula. Si solo se anula la componente $x$, únicamente se conserva $P_x$. La segunda fórmula es válida para dos cuerpos inicialmente en reposo en un sistema aislado en la dirección $x$, como en el caso de una persona que camina sobre una barca, ya que el centro de masas permanece en reposo.
:::

:::formula{#urto-completamente-anelastico titolo="Choque completamente inelástico"}
$$
V = \frac{m_1 v_1 + m_2 v_2}{m_1 + m_2},
\qquad
\Delta K = -\frac{1}{2}\,\frac{m_1 m_2}{m_1 + m_2}\,(v_1 - v_2)^2
$$
Los dos cuerpos permanecen unidos tras el choque en una dimensión y las fuerzas externas son despreciables durante el choque. La cantidad de movimiento se conserva, mientras que la energía cinética disminuye en $|\Delta K|$.
:::

:::formula{#pendolo-balistico titolo="Péndulo balístico"}
$$
v = \frac{m + M}{m}\,\sqrt{2 g h}
$$
El proyectil de masa $m$ se incrusta en el bloque de masa $M$, inicialmente en reposo y suspendido de hilos inextensibles, que asciende hasta la altura $h$. Durante el choque se conserva la cantidad de movimiento y en el ascenso posterior se conserva la energía mecánica.
:::

:::formula{#urto-elastico titolo="Choque elástico en una dimensión"}
$$
v_1' = \frac{(m_1 - m_2)\,v_1 + 2 m_2 v_2}{m_1 + m_2},
\qquad
v_2' = \frac{(m_2 - m_1)\,v_2 + 2 m_1 v_1}{m_1 + m_2}
$$
Se conservan la cantidad de movimiento y la energía cinética, y las velocidades son componentes con signo a lo largo de la recta del choque. De ello se deduce que $v_1' - v_2' = -(v_1 - v_2)$. Si $v_2 = 0$ y las masas son iguales, los cuerpos intercambian sus velocidades.
:::

:::formula{#coefficiente-di-restituzione titolo="Coeficiente de restitución"}
$$
e = -\frac{v_2' - v_1'}{v_2 - v_1},
\qquad
e = \sqrt{\frac{h'}{h}}
$$
Se cumple $e = 1$ en los choques elásticos, $e = 0$ en los completamente inelásticos y $0 < e < 1$ en los demás. La segunda fórmula es válida para una pelota que cae desde una altura $h$ sobre un suelo fijo y rebota hasta una altura $h'$, con resistencia del aire despreciable.
:::

:::formula{#urti-nel-piano titolo="Choques en el plano"}
$$
\begin{cases}
m_1 v_{1x} + m_2 v_{2x} = m_1 v_{1x}' + m_2 v_{2x}' \\[6pt]
m_1 v_{1y} + m_2 v_{2y} = m_1 v_{1y}' + m_2 v_{2y}'
\end{cases}
$$
Las dos componentes de la cantidad de movimiento se conservan simultáneamente si las fuerzas externas son despreciables durante el choque. En un choque elástico entre masas iguales con el cuerpo que recibe el impacto en reposo se cumple además $\vec{v}_1\,' \cdot \vec{v}_2\,' = 0$, por lo que, si el choque no es central, los cuerpos se separan siguiendo direcciones perpendiculares.
:::

:::formula{#teorema-di-konig titolo="Teorema de König"}
$$
K = \frac{1}{2}\,M v_{\mathrm{cm}}^2 + K^{*},
\qquad
K^{*} = \frac{1}{2}\,\mu\,(v_1 - v_2)^2,
\qquad
\mu = \frac{m_1 m_2}{m_1 + m_2}
$$
$K^{*}$ es la energía cinética en el sistema del centro de masas. La segunda fórmula es válida para dos cuerpos que se mueven a lo largo de una recta. En un choque con fuerzas externas despreciables el término $\dfrac{1}{2} M v_{\mathrm{cm}}^2$ no cambia, por lo que la energía que puede disiparse es, a lo sumo, $K^{*}$.
:::

:::formula{#sistemi-a-massa-variabile titolo="Sistemas de masa variable y ecuación del cohete"}
$$
M\,\frac{d\vec{v}}{dt} = \vec{F}_{\mathrm{est}} + \vec{u}\,\frac{dM}{dt},
\qquad
v_f = v_i + u \ln \frac{M_i}{M_f}
$$
$\vec{u}$ es la velocidad de la masa incorporada o expulsada *relativa* al cuerpo. La ecuación del cohete es válida en ausencia de fuerzas externas, con gases expulsados hacia atrás a una velocidad relativa de módulo $u$ constante. Para un lanzamiento vertical se añade $-g\,t$, siendo $t$ la duración de la combustión.
:::

## Dinámica del sólido rígido

Las definiciones y las demostraciones se encuentran en el capítulo [Dinámica del sólido rígido](/es/fisica-1/corpo-rigido/teoria).

:::formula{#grandezze-angolari titolo="Velocidad y aceleración de los puntos del sólido"}
$$
v = \omega r,
\qquad
a_t = \alpha r,
\qquad
a_c = \omega^2 r = \frac{v^2}{r}
$$
Las fórmulas son válidas para un sólido rígido que gira alrededor de un eje fijo, siendo $r$ la distancia del punto al eje. Todos los puntos tienen la misma $\omega$ y la misma $\alpha$. Si $\alpha$ es constante, se cumplen las leyes del movimiento circular uniformemente acelerado.
:::

:::formula{#momento-di-una-forza titolo="Momento de una fuerza"}
$$
\vec{\tau}_O = \vec{r} \times \vec{F},
\qquad
\tau_O = rF\sin\varphi = F b,
\qquad
\tau_z = x F_y - y F_x
$$
$\vec{r} = \overrightarrow{OP}$ va del polo $O$ al punto de aplicación y $b$ es el brazo de la fuerza, es decir, la distancia de $O$ a la recta de acción. Para fuerzas en un plano perpendicular al eje $z$ se tiene $\tau_z = \pm F b$, con signo positivo cuando la fuerza tiende a hacer girar el cuerpo en sentido antihorario.
:::

:::formula{#momento-angolare titolo="Momento angular"}
$$
\vec{L}_O = \vec{r} \times m\vec{v},
\qquad
L_z = I\omega
$$
La segunda fórmula es válida para un sólido rígido que gira en torno al eje fijo $z$, siendo $I$ el momento de inercia respecto a ese eje. Para un punto que describe un movimiento circular de radio $r$ se tiene $L_z = m r^2 \omega$.
:::

:::formula{#momento-di-inerzia titolo="Momento de inercia"}
$$
I = \sum_i m_i R_i^2,
\qquad
I = \int R^2\,dm
$$
$R_i$ es la distancia del punto $i$ al eje. El momento de inercia depende del eje y es aditivo, es decir, el de un cuerpo compuesto es la suma de los momentos de inercia de sus partes respecto al mismo eje.
:::

:::formula{#momenti-di-inerzia-notevoli titolo="Momentos de inercia de cuerpos homogéneos"}
| Cuerpo y eje | $I$ |
| --- | --- |
| varilla de longitud $L$, eje que pasa por el centro | $\dfrac{1}{12} M L^2$ |
| varilla de longitud $L$, eje que pasa por un extremo | $\dfrac{1}{3} M L^2$ |
| aro o cilindro hueco de pared delgada, eje de simetría | $M R^2$ |
| disco o cilindro macizo, eje de simetría | $\dfrac{1}{2} M R^2$ |
| esfera maciza, eje que pasa por el centro | $\dfrac{2}{5} M R^2$ |

Los ejes de las varillas son perpendiculares a ellas. Para otro eje se utiliza el teorema de Steiner.
:::

:::formula{#teorema-di-steiner titolo="Teorema de Steiner"}
$$
I = I_C + M d^2
$$
$I_C$ es el momento de inercia respecto a un eje que pasa por el centro de masas e $I$ es el momento de inercia respecto a un eje *paralelo* situado a una distancia $d$. Por ejemplo, para la varilla se tiene $\dfrac{1}{12} M L^2 + M\left(\dfrac{L}{2}\right)^2 = \dfrac{1}{3} M L^2$.
:::

:::formula{#equazione-rotazione-asse-fisso titolo="Segunda ecuación fundamental de la dinámica y rotación alrededor de un eje fijo"}
$$
\frac{d\vec{L}_O}{dt} = \vec{\tau}_O^{(e)},
\qquad
\tau_z = I\alpha
$$
$\vec{\tau}_O^{(e)}$ es el momento de las fuerzas externas únicamente, con el polo $O$ fijo o situado en el centro de masas. En la segunda fórmula $I$ se refiere al eje fijo y $\tau_z$ es el momento de las fuerzas externas respecto a dicho eje. Las reacciones de un eje sin rozamiento tienen momento nulo respecto al eje. En los problemas con hilos y poleas con masa se añade la condición de ligadura $a = \alpha R$ si el hilo no desliza.
:::

:::formula{#energia-cinetica-di-rotazione titolo="Energía, trabajo y potencia en las rotaciones"}
$$
K = \frac{1}{2} I\omega^2,
\qquad
W = \int_{\theta_1}^{\theta_2} \tau_z\,d\theta = \frac{1}{2} I\omega_2^2 - \frac{1}{2} I\omega_1^2,
\qquad
P = \tau_z\,\omega
$$
Las fórmulas son válidas para la rotación alrededor de un eje fijo. El trabajo se denota por $W$ para distinguirlo del momento angular $L$. La igualdad entre el trabajo y la variación de la energía cinética requiere un eje sin rozamiento.
:::

:::formula{#energia-corpo-rigido titolo="Energía cinética y potencial de un sólido rígido"}
$$
K = \frac{1}{2} M v_C^2 + \frac{1}{2} I_C\,\omega^2,
\qquad
U = M g z_C
$$
$I_C$ se refiere a un eje de dirección fija que pasa por el centro de masas $C$, y $z_C$ es la altura de $C$. Si las fuerzas que realizan trabajo son conservativas, $K + U$ se conserva. Para una varilla que cae desde el reposo a partir de la vertical girando alrededor de un extremo, en la posición horizontal se tiene $\omega = \sqrt{\dfrac{3g}{L}}$.
:::

:::formula{#conservazione-momento-angolare titolo="Conservación del momento angular"}
$$
I_1\,\omega_1 = I_2\,\omega_2
$$
La fórmula es válida si el momento de las fuerzas externas respecto al eje es nulo y el sistema gira como un sólido rígido alrededor del eje en cada instante, incluso cuando cambia el momento de inercia, como en el caso de una patinadora que recoge los brazos. En general, la energía cinética de rotación cambia.
:::

:::formula{#urti-con-asse-fisso titolo="Choque con un cuerpo sujeto a un eje"}
$$
m v_0 d = \left( I_O + m d^2 \right) \omega
$$
El proyectil de masa $m$ se incrusta en el cuerpo en reposo, articulado sin rozamiento, con velocidad $v_0$ perpendicular al eje y recta de acción a una distancia $d$ del eje. Se conserva el momento angular respecto al eje y la cantidad de movimiento cambia debido a la reacción impulsiva del eje.
:::

:::formula{#rotolamento-puro titolo="Rodadura sin deslizamiento"}
$$
v_C = \omega R,
\qquad
a_C = \alpha R,
\qquad
K = \frac{1}{2}\left( M + \frac{I_C}{R^2} \right) v_C^2
$$
El cuerpo de radio $R$ rueda sin deslizar, por lo que el punto de contacto tiene velocidad nula. El rozamiento estático actúa en el punto de contacto y no realiza trabajo.
:::

:::formula{#rotolamento-piano-inclinato titolo="Rodadura por un plano inclinado"}
$$
a_C = \frac{g\sin\beta}{1 + k},
\qquad
f = \frac{k}{1 + k}\,M g\sin\beta,
\qquad
v_C = \sqrt{\frac{2 g h}{1 + k}}
$$
El cuerpo tiene $I_C = k M R^2$, con $k = \dfrac{2}{5}$ para la esfera maciza, $\dfrac{1}{2}$ para el cilindro macizo y $1$ para el aro, y parte del reposo sobre un plano con inclinación $\beta$. La rodadura sin deslizamiento es posible *solo si* $\mu_s \geq \dfrac{k}{1 + k}\tan\beta$. $v_C$ es la velocidad tras descender un desnivel $h$.
:::

:::formula{#condizioni-di-equilibrio titolo="Equilibrio estático del sólido rígido"}
$$
\begin{cases}
\vec{R}^{(e)} = \vec{0} \\[4pt]
\vec{\tau}_O^{(e)} = \vec{0}
\end{cases}
$$
$$
F_1\,b_1 = F_2\,b_2
$$
Las dos condiciones deben cumplirse simultáneamente. Con fuerzas coplanarias se reducen a $R_x = 0$, $R_y = 0$ y $\tau_z = 0$. Si la resultante es nula, el momento tiene el mismo valor para cualquier polo, por lo que se puede elegir como polo el punto por el que pasan las fuerzas desconocidas. La segunda fórmula es la condición de equilibrio de una palanca, siendo $b_1$ y $b_2$ los brazos de las dos fuerzas respecto al punto de apoyo.
:::

## Gravitación

Las leyes y sus consecuencias se deducen en el capítulo [Gravitación](/es/fisica-1/gravitazione/teoria).

:::formula{#legge-di-gravitazione-universale titolo="Ley de gravitación universal"}
$$
F = G\,\frac{m_1 m_2}{r^2},
\qquad
G = 6{,}67 \cdot 10^{-11}\,\mathrm{N\cdot m^2/kg^2}
$$
La fórmula es válida para masas puntuales y para cuerpos con simetría esférica, siendo $r$ la distancia entre los centros. La fuerza es atractiva y actúa a lo largo de la recta que une los centros. Si hay varias masas, las fuerzas se suman vectorialmente.
:::

:::formula{#campo-gravitazionale titolo="Campo gravitatorio"}
$$
\vec{g} = \frac{\vec{F}}{m},
\qquad
g = \frac{GM}{r^2}
$$
La segunda fórmula da el módulo del campo de una masa puntual o esférica $M$ a una distancia $r$ del centro, en el exterior de la masa. El campo se dirige hacia $M$ y el campo de varias masas es la suma vectorial de los campos.
:::

:::formula{#energia-potenziale-gravitazionale titolo="Energía potencial gravitatoria y potencial gravitatorio"}
$$
U(r) = -\,\frac{G M m}{r},
\qquad
V(r) = -\,\frac{GM}{r},
\qquad
L_{A \to B} = G M m \left( \frac{1}{r_B} - \frac{1}{r_A} \right)
$$
El cero de la energía potencial se sitúa a una distancia infinita, por lo que $U < 0$ para todo $r$ finito. Para un sistema de varias masas se tiene $U = -\displaystyle\sum_{i < j} \frac{G m_i m_j}{r_{ij}}$, con un único par en cada término.
:::

:::formula{#guscio-e-sfera titolo="Capa esférica y esfera homogénea"}
$$
g_{\mathrm{guscio}}(r) =
\begin{cases}
\dfrac{GM}{r^2} & \text{si } r > R \\[10pt]
0 & \text{si } r < R
\end{cases}
\qquad
g_{\mathrm{sfera}}(r) =
\begin{cases}
\dfrac{GM}{r^2} & \text{si } r \geq R \\[10pt]
\dfrac{GM}{R^3}\,r & \text{si } r \leq R
\end{cases}
$$
La capa y la esfera son homogéneas, de masa $M$ y radio $R$. En el exterior del cuerpo el campo es el de una masa puntual situada en el centro.
:::

:::formula{#variazione-di-g titolo="Aceleración de la gravedad en la superficie, a cierta altura y a cierta profundidad"}
$$
g_0 = \frac{GM}{R^2},
\qquad
g(h) = g_0\,\frac{R^2}{(R + h)^2} \approx g_0 \left( 1 - \frac{2h}{R} \right),
\qquad
g(d) = g_0 \left( 1 - \frac{d}{R} \right)
$$
Para la Tierra, $M_T = 5{,}97 \cdot 10^{24}\,\mathrm{kg}$, $R_T = 6{,}37 \cdot 10^6\,\mathrm{m}$ y $g_0 = 9{,}81\,\mathrm{m/s^2}$, y se cumple $GM = g_0 R^2$. La aproximación en altura requiere que $h$ sea mucho menor que $R$. La fórmula en función de la profundidad es válida para un planeta homogéneo.
:::

:::formula{#orbita-circolare titolo="Velocidad y período en una órbita circular"}
$$
v = \sqrt{\frac{GM}{r}},
\qquad
T = 2\pi\,\sqrt{\frac{r^3}{GM}},
\qquad
\frac{T^2}{r^3} = \frac{4\pi^2}{GM}
$$
El satélite recorre una órbita circular de radio $r$, medido desde el centro del planeta, y la masa $M$ del cuerpo central es mucho mayor que la del satélite. La tercera fórmula es la tercera ley de Kepler, que para una órbita elíptica se cumple con el semieje mayor en lugar de $r$. Para un satélite geoestacionario se tiene $r = 4{,}21 \cdot 10^7\,\mathrm{m}$.
:::

:::formula{#energia-di-un-satellite titolo="Energía de un satélite en órbita circular"}
$$
K = \frac{GMm}{2r},
\qquad
U = -\,\frac{GMm}{r},
\qquad
E = -\,\frac{GMm}{2r}
$$
Las fórmulas son válidas en una órbita circular, con el cero de $U$ en el infinito. El trabajo necesario para llevar el satélite de la órbita $r_1$ a la órbita $r_2 > r_1$ es $\dfrac{GMm}{2}\left(\dfrac{1}{r_1} - \dfrac{1}{r_2}\right)$.
:::

:::formula{#velocita-di-fuga titolo="Velocidad de escape y movimientos ligados"}
$$
v_f = \sqrt{\frac{2GM}{R}} = \sqrt{2 g_0 R},
\qquad
r_{\mathrm{max}} = \frac{GMm}{|E|}
$$
La velocidad de escape se refiere a la superficie de un planeta de radio $R$, despreciando la atmósfera y la rotación. El movimiento es ligado si $E = \dfrac{1}{2} m v^2 - \dfrac{GMm}{r} < 0$ y, en tal caso, la distancia al centro no supera $r_{\mathrm{max}}$. Para $E \geq 0$ el cuerpo llega al infinito con velocidad $\sqrt{\dfrac{2E}{m}}$.
:::

:::formula{#seconda-legge-di-keplero titolo="Segunda ley de Kepler"}
$$
\frac{dA}{dt} = \frac{|\vec{L}|}{2m} = \text{constante},
\qquad
r_p v_p = r_a v_a
$$
La velocidad areolar es constante porque la fuerza gravitatoria es central y se conserva el momento angular respecto al centro de atracción. La segunda fórmula relaciona las distancias y las velocidades en el perihelio y el afelio, donde la velocidad es perpendicular al radio.
:::

:::attenzione
La fórmula $U = mgh$ solo es válida para alturas pequeñas en comparación con el radio del planeta. Para llevar un cuerpo desde la superficie terrestre hasta la altura $h = R_T$ se necesita $\Delta U = GM_T m\left(\dfrac{1}{R_T} - \dfrac{1}{2R_T}\right) = \dfrac{1}{2}\,m g_0 R_T$, es decir, la mitad del valor $m g_0 R_T$ que se obtiene con $mgh$.
:::

## Fluidos en reposo

Las leyes de la estática de fluidos se demuestran en el capítulo [Mecánica de fluidos](/es/fisica-1/fluidi/teoria).

:::formula{#densita-e-pressione titolo="Densidad, presión y unidades"}
$$
\rho = \frac{m}{V},
\qquad
p = \frac{F_\perp}{A}
$$
$$
1\,\mathrm{atm} = 1{,}013 \cdot 10^5\,\mathrm{Pa} = 760\,\mathrm{mmHg},
\qquad
1\,\mathrm{bar} = 10^5\,\mathrm{Pa}
$$
$F_\perp$ es la componente de la fuerza perpendicular a la superficie de área $A$. Para el agua se tiene $\rho = 1{,}00 \cdot 10^3\,\mathrm{kg/m^3}$ y para el mercurio, $13{,}6 \cdot 10^3\,\mathrm{kg/m^3}$.
:::

:::formula{#legge-di-stevino titolo="Ley de Stevin y presión relativa"}
$$
p_2 = p_1 + \rho g\,(y_1 - y_2),
\qquad
p = p_0 + \rho g h,
\qquad
p - p_0 = \rho g h
$$
La ley es válida para un fluido incompresible en reposo, con el eje $y$ orientado hacia arriba y $h$ la profundidad bajo la superficie libre, que se encuentra a la presión $p_0$. Los puntos del mismo fluido situados a la misma altura tienen la misma presión. La diferencia $p - p_0$ es la presión relativa, que miden los manómetros. En una pared con aire al otro lado la fuerza resultante se calcula únicamente con la presión relativa.
:::

:::formula{#tubo-a-u-e-barometro titolo="Tubo en U y barómetro"}
$$
\rho_1 h_1 = \rho_2 h_2,
\qquad
p_0 = \rho_{\mathrm{Hg}}\, g h
$$
En el tubo en U con dos líquidos inmiscibles, $h_1$ y $h_2$ son las alturas de las columnas por encima de la superficie de separación. En el barómetro de Torricelli, $h$ es la altura de la columna de mercurio sobre la superficie del líquido de la cubeta, unos $760\,\mathrm{mm}$ al nivel del mar.
:::

:::formula{#forza-su-una-parete titolo="Fuerza sobre una pared vertical"}
$$
F = \frac{1}{2}\,\rho g w H^2
$$
La pared es rectangular, de anchura $w$, y el líquido la moja hasta una altura $H$, con aire al otro lado. La fuerza se obtiene integrando la presión relativa $\rho g z$ sobre las franjas horizontales situadas a una profundidad $z$.
:::

:::formula{#torchio-idraulico titolo="Principio de Pascal y prensa hidráulica"}
$$
F_2 = \frac{A_2}{A_1}\, F_1,
\qquad
s_2 = \frac{A_1}{A_2}\, s_1
$$
El líquido es incompresible y los pistones, de masa despreciable, se encuentran a la misma altura. La fuerza se multiplica por el cociente de las áreas y el desplazamiento se divide por ese mismo cociente, por lo que $F_1 s_1 = F_2 s_2$.
:::

:::formula{#principio-di-archimede titolo="Principio de Arquímedes y peso aparente"}
$$
S = \rho_f\, V_{\mathrm{imm}}\, g,
\qquad
P_{\mathrm{app}} = P - S = (\rho_c - \rho_f)\, V g
$$
El empuje $S$ es vertical y se dirige hacia arriba, siendo $\rho_f$ la densidad del fluido y $V_{\mathrm{imm}}$ el volumen sumergido. La expresión del peso aparente es válida para un cuerpo homogéneo de densidad $\rho_c$ totalmente sumergido y de ella se deduce $\dfrac{\rho_c}{\rho_f} = \dfrac{P}{P - P_{\mathrm{app}}}$.
:::

:::formula{#condizione-di-galleggiamento titolo="Flotación"}
$$
\frac{V_{\mathrm{imm}}}{V} = \frac{\rho_c}{\rho_f}
$$
La fórmula es válida para un cuerpo homogéneo que flota, es decir, con $\rho_c < \rho_f$, despreciando las fuerzas que ejerce el aire. Si $\rho_c = \rho_f$, el cuerpo sumergido está en equilibrio a cualquier profundidad y si $\rho_c > \rho_f$, se hunde.
:::

## Fluidos en movimiento

El capítulo [Mecánica de fluidos](/es/fisica-1/fluidi/teoria) incluye también la dinámica de fluidos, con el teorema de Bernoulli y sus aplicaciones.

:::formula{#equazione-di-continuita titolo="Caudal y ecuación de continuidad"}
$$
Q = \frac{dV}{dt} = A v,
\qquad
A_1 v_1 = A_2 v_2
$$
Se supone que la velocidad es uniforme en la sección de área $A$ y la ecuación de continuidad es válida para un fluido incompresible en régimen estacionario. Si el diámetro de un tubo circular se reduce a la mitad, la velocidad se cuadruplica.
:::

:::formula{#teorema-di-bernoulli titolo="Teorema de Bernoulli"}
$$
p_1 + \frac{1}{2}\rho v_1^2 + \rho g y_1 = p_2 + \frac{1}{2}\rho v_2^2 + \rho g y_2
$$
El teorema es válido para un **fluido ideal**, es decir, incompresible, sin viscosidad y en régimen estacionario, entre dos secciones del mismo conducto o dos puntos de la misma línea de corriente. Con $v_1 = v_2 = 0$ se recupera la ley de Stevin.
:::

:::formula{#teorema-di-torricelli titolo="Teorema de Torricelli"}
$$
v = \sqrt{2 g h},
\qquad
Q = a\sqrt{2gh}
$$
El depósito está abierto y el orificio, de área $a$ mucho menor que la de la superficie libre, se encuentra a una profundidad $h$ bajo la superficie. El líquido es ideal. El chorro sigue el movimiento de un proyectil.
:::

:::formula{#tubo-di-venturi titolo="Tubo de Venturi"}
$$
v_1 = \sqrt{\frac{2\,\Delta p}{\rho\left( \dfrac{A_1^2}{A_2^2} - 1 \right)}},
\qquad
\Delta p = \rho g\, \Delta h
$$
El conducto es horizontal, de sección $A_1$ con un estrechamiento $A_2 < A_1$, y por él circula un fluido ideal. Se tiene $\Delta p = p_1 - p_2$. La segunda fórmula es válida cuando se mide la presión con dos tubos verticales abiertos llenos del mismo líquido, con un desnivel $\Delta h$.
:::

:::formula{#viscosita-e-poiseuille titolo="Viscosidad, ley de Poiseuille y número de Reynolds"}
$$
F = \eta\, A\, \frac{v}{d},
\qquad
Q = \frac{\pi R^4\, \Delta p}{8\, \eta L},
\qquad
\mathrm{Re} = \frac{\rho\, v D}{\eta}
$$
Las fórmulas son válidas para fluidos newtonianos, con $\eta$ en $\mathrm{Pa\cdot s}$. La ley de Poiseuille es válida para un tubo cilíndrico horizontal de radio $R$ y longitud $L$ en régimen laminar estacionario, es decir, para valores de $\mathrm{Re}$ inferiores a unos $2000$.
:::

## Temperatura, calor y calorimetría

Las definiciones y las leyes experimentales se encuentran en el capítulo [Temperatura, calor y primera ley de la termodinámica](/es/fisica-1/primo-principio/teoria).

:::formula{#scale-termometriche titolo="Escalas de temperatura"}
$$
T = t_C + 273{,}15,
\qquad
t_F = \frac{9}{5}\,t_C + 32,
\qquad
\Delta T = \Delta t_C
$$
$T$ se expresa en kelvin, $t_C$ en grados Celsius y $t_F$ en grados Fahrenheit. En las fórmulas que contienen $T$, como la ecuación de estado de los gases, la temperatura se expresa en kelvin. En las fórmulas con $\Delta T$ las dos escalas dan el mismo valor.
:::

:::formula{#dilatazione-termica titolo="Dilatación térmica"}
$$
\Delta L = \alpha\, L_0\, \Delta T,
\qquad
\Delta S = 2\alpha\, S_0\, \Delta T,
\qquad
\Delta V = \beta\, V_0\, \Delta T, \quad \beta = 3\alpha
$$
Las fórmulas son válidas para pequeñas variaciones de temperatura y para sólidos homogéneos e isótropos. Un orificio se dilata como si estuviera lleno del mismo material. Si un líquido llena un recipiente hasta el borde y se calienta junto con él, el volumen que se desborda es $(\beta_{\ell} - 3\alpha_r)\,V_0\,\Delta T$.
:::

:::formula{#calore-specifico titolo="Capacidad calorífica y calor específico"}
$$
C = \frac{Q}{\Delta T},
\qquad
Q = m\,c\,\Delta T,
\qquad
Q = m \int_{T_i}^{T_f} c(T)\, dT
$$
$Q$ es el calor absorbido, positivo si aumenta la temperatura, y no hay cambios de estado. La segunda fórmula es válida con $c$ constante. Para el agua se tiene $c_a = 4186\,\mathrm{J/(kg\cdot K)}$.
:::

:::formula{#temperatura-di-equilibrio titolo="Temperatura de equilibrio"}
$$
\sum_i Q_i = 0,
\qquad
T_e = \frac{m_1 c_1 T_1 + m_2 c_2 T_2}{m_1 c_1 + m_2 c_2}
$$
El sistema está térmicamente aislado y los $Q_i$ son las cantidades de calor absorbidas por cada cuerpo. La segunda fórmula es válida para dos cuerpos sin cambios de estado. Un calorímetro real se incluye como una masa de agua igual a su equivalente en agua $m_e$.
:::

:::formula{#calore-latente titolo="Calor latente"}
$$
Q = \pm\, m\,\lambda
$$
$$
\lambda_f = 3{,}33 \cdot 10^5\,\mathrm{J/kg},
\qquad
\lambda_v = 2{,}26 \cdot 10^6\,\mathrm{J/kg}
$$
El signo es positivo para la fusión y la vaporización y negativo para la solidificación y la condensación. Durante el cambio de estado a presión constante, la temperatura permanece constante. Los valores corresponden al agua a $1\,\mathrm{atm}$. En los balances con cambios de estado se comprueba primero si el calor disponible basta para completar la fusión.
:::

:::formula{#propagazione-del-calore titolo="Conducción y radiación"}
$$
P = \frac{Q}{\Delta t} = k\,A\,\frac{T_1 - T_2}{d},
\qquad
P = e\,\sigma\,A\,T^4
$$
La ley de Fourier es válida para una pared plana de espesor $d$ y área $A$ en régimen estacionario, siendo $k$ la conductividad térmica en $\mathrm{W/(m\cdot K)}$. La ley de Stefan-Boltzmann da la potencia emitida por un cuerpo a la temperatura absoluta $T$, con $\sigma = 5{,}67 \cdot 10^{-8}\,\mathrm{W/(m^2\cdot K^4)}$ y emisividad $0 \leq e \leq 1$.
:::

## Gas ideal y primera ley de la termodinámica

La primera ley y los procesos de un gas ideal se estudian en el capítulo [Temperatura, calor y primera ley de la termodinámica](/es/fisica-1/primo-principio/teoria).

:::formula{#equazione-di-stato titolo="Ecuación de estado del gas ideal"}
$$
pV = nRT,
\qquad
pV = N k_B T,
\qquad
n = \frac{m}{M}
$$
$$
R = 8{,}314\,\mathrm{J/(mol\cdot K)},
\qquad
N_A = 6{,}022 \cdot 10^{23}\,\mathrm{mol^{-1}},
\qquad
k_B = \frac{R}{N_A} = 1{,}38 \cdot 10^{-23}\,\mathrm{J/K}
$$
La ecuación es válida en los estados de equilibrio, con $p$ en pascales, $V$ en metros cúbicos y $T$ en kelvin. $M$ es la masa molar. A $0\,^\circ\mathrm{C}$ y $1\,\mathrm{atm}$ un mol ocupa $22{,}4\,\mathrm{L}$.
:::

:::formula{#leggi-dei-gas titolo="Leyes de Boyle y de Gay-Lussac"}
$$
pV = \text{constante},
\qquad
\frac{V}{T} = \text{constante},
\qquad
\frac{p}{T} = \text{constante}
$$
Las tres leyes son válidas para una cantidad fija de gas ideal a temperatura, presión y volumen constantes, respectivamente. Para dos estados se escriben en la forma $\dfrac{p_1 V_1}{T_1} = \dfrac{p_2 V_2}{T_2}$.
:::

:::attenzione
En la ecuación de estado y en las leyes de Gay-Lussac la temperatura se expresa en kelvin. Un gas a volumen constante que se calienta de $27\,^\circ\mathrm{C}$ a $54\,^\circ\mathrm{C}$ pasa de $300\,\mathrm{K}$ a $327\,\mathrm{K}$, por lo que la presión aumenta aproximadamente un $9\%$ y no se duplica.
:::

:::formula{#lavoro-termodinamico titolo="Trabajo termodinámico"}
$$
L = \int_{V_i}^{V_f} p\, dV,
\qquad
L = p\,(V_f - V_i) \ \text{ a presión constante}
$$
$L$ es el trabajo realizado por el sistema en un proceso cuasiestático, positivo en una expansión. En el plano $(V, p)$ el trabajo es el área bajo la curva del proceso, con el signo de $dV$.
:::

:::formula{#primo-principio titolo="Primera ley de la termodinámica"}
$$
\Delta U = Q - L,
\qquad
dU = \delta Q - \delta L
$$
$Q$ es el calor *absorbido* por el sistema y $L$ el trabajo *realizado* por el sistema, para un sistema cerrado entre dos estados de equilibrio. $U$ es una función de estado, mientras que $Q$ y $L$ dependen del proceso. En los procesos adiabáticos $\Delta U = -L$, en los procesos a volumen constante $\Delta U = Q$ y en un ciclo $Q = L$.
:::

:::formula{#energia-interna-e-calori-molari titolo="Energía interna y capacidades caloríficas molares del gas ideal"}
$$
\Delta U = n\,c_V\,(T_f - T_i),
\qquad
c_p - c_V = R,
\qquad
\gamma = \frac{c_p}{c_V}
$$
$$
\text{monoatómico: } c_V = \frac{3}{2}R, \ \gamma = \frac{5}{3};
\qquad
\text{diatómico: } c_V = \frac{5}{2}R, \ \gamma = \frac{7}{5}
$$
La energía interna del gas ideal depende solo de la temperatura, por lo que la primera fórmula es válida para *cualquier* proceso, incluso si el volumen no es constante. Los valores de los gases diatómicos son válidos a temperatura ambiente.
:::

:::formula{#trasformazione-isocora-isobara titolo="Procesos isocórico e isobárico"}
$$
\text{isócora:} \quad \frac{p}{T} = \text{constante}, \qquad L = 0, \qquad Q = n\,c_V\,\Delta T
$$
$$
\text{isóbara:} \quad \frac{V}{T} = \text{constante}, \qquad L = p\,\Delta V = nR\,\Delta T, \qquad Q = n\,c_p\,\Delta T
$$
Las fórmulas son válidas para $n$ moles de gas ideal en procesos cuasiestáticos. En ambos se cumple $\Delta U = n\,c_V\,\Delta T$.
:::

:::formula{#trasformazione-isoterma titolo="Proceso isotérmico"}
$$
pV = \text{constante},
\qquad
\Delta U = 0,
\qquad
Q = L = nRT \ln\frac{V_f}{V_i} = nRT \ln\frac{p_i}{p_f}
$$
Las fórmulas son válidas para un gas ideal en un proceso isotérmico cuasiestático a temperatura $T$. El gas absorbe calor en las expansiones y lo cede en las compresiones.
:::

:::formula{#trasformazione-adiabatica titolo="Proceso adiabático"}
$$
pV^{\gamma} = \text{constante},
\qquad
TV^{\gamma - 1} = \text{constante},
\qquad
T p^{\frac{1 - \gamma}{\gamma}} = \text{constante}
$$
$$
Q = 0,
\qquad
L = -\Delta U = n\,c_V\,(T_i - T_f) = \frac{p_i V_i - p_f V_f}{\gamma - 1}
$$
Las relaciones de la primera fila son válidas para un proceso adiabático cuasiestático (reversible) de un gas ideal. En un proceso adiabático irreversible siguen cumpliéndose $Q = 0$ y $L = n\,c_V\,(T_i - T_f)$. Para una expansión contra una presión externa constante $p_e$ se tiene $L = p_e\,(V_f - V_i)$.
:::

:::formula{#cicli-termodinamici titolo="Ciclos termodinámicos"}
$$
\Delta U = 0,
\qquad
Q_{\mathrm{tot}} = L_{\mathrm{tot}},
\qquad
L_{\mathrm{rett}} = (p_2 - p_1)(V_2 - V_1)
$$
Para un ciclo cuasiestático, $|L_{\mathrm{tot}}|$ es el área encerrada en el plano $(V, p)$ y $L_{\mathrm{tot}}$ es positivo si el ciclo se recorre en sentido horario y negativo si se recorre en sentido antihorario. La tercera fórmula es válida para el ciclo rectangular formado por dos isóbaras y dos isócoras, recorrido en sentido horario. El calor de cada tramo se obtiene de $Q = \Delta U + L$.
:::

## Segunda ley, máquinas térmicas y entropía

Los enunciados y las demostraciones se encuentran en el capítulo [Segunda ley de la termodinámica, máquinas térmicas y entropía](/es/fisica-1/secondo-principio/teoria).

:::formula{#macchina-termica titolo="Máquina térmica y rendimiento"}
$$
L = Q_{\mathrm{ass}} - Q_{\mathrm{ced}},
\qquad
\eta = \frac{L}{Q_{\mathrm{ass}}} = 1 - \frac{Q_{\mathrm{ced}}}{Q_{\mathrm{ass}}}
$$
$$
L = Q_1 + Q_2,
\qquad
\eta = 1 + \frac{Q_2}{Q_1} = 1 - \frac{|Q_2|}{Q_1}
$$
$Q_{\mathrm{ass}}$ y $Q_{\mathrm{ced}}$ son positivos y se refieren a un ciclo. En la segunda fila la máquina funciona entre dos focos térmicos a temperaturas $T_1 > T_2$ y las cantidades de calor $Q_1 > 0$ y $Q_2 < 0$ llevan el signo correspondiente al convenio de la primera ley.
:::

:::formula{#frigorifero-e-pompa-di-calore titolo="Refrigerador y bomba de calor"}
$$
|Q_1| = Q_2 + |L|,
\qquad
\varepsilon = \frac{Q_2}{|L|},
\qquad
\varepsilon_{\mathrm{pc}} = \frac{|Q_1|}{|L|} = \varepsilon + 1
$$
En cada ciclo la máquina absorbe $Q_2 > 0$ del foco frío, cede $|Q_1|$ al foco caliente y recibe el trabajo $|L|$. Las eficiencias pueden superar $1$.
:::

:::formula{#rendimento-di-carnot titolo="Ciclo de Carnot"}
$$
\frac{Q_2}{Q_1} = -\frac{T_2}{T_1},
\qquad
\eta_C = 1 - \frac{T_2}{T_1}
$$
$$
\varepsilon_C = \frac{T_2}{T_1 - T_2},
\qquad
\varepsilon_{\mathrm{pc},C} = \frac{T_1}{T_1 - T_2}
$$
El ciclo es reversible e intercambia calor únicamente con dos focos térmicos a temperaturas $T_1 > T_2$, expresadas en kelvin. Para un gas ideal las cantidades de calor en las isotermas son $Q_1 = nRT_1 \ln\dfrac{V_B}{V_A}$ y $Q_2 = -\,nRT_2 \ln\dfrac{V_C}{V_D}$, con $\dfrac{V_B}{V_A} = \dfrac{V_C}{V_D}$.
:::

:::formula{#teorema-di-carnot titolo="Teorema de Carnot y balance de una máquina"}
$$
\eta \leq 1 - \frac{T_2}{T_1},
\qquad
\frac{Q_1}{T_1} + \frac{Q_2}{T_2} \leq 0
$$
Las desigualdades son válidas para cualquier máquina que funcione entre dos focos térmicos a temperaturas $T_1 > T_2$, con igualdad *solo* para las máquinas reversibles. Si los datos de una máquina no satisfacen las desigualdades, la máquina infringe la segunda ley y, por tanto, no puede existir.
:::

:::attenzione
En el rendimiento de Carnot las temperaturas se expresan en kelvin. Entre $500\,^\circ\mathrm{C}$ y $20\,^\circ\mathrm{C}$ se tiene $\eta_C = 1 - \dfrac{293{,}15}{773{,}15} \approx 0{,}62$, mientras que el cociente de las temperaturas en grados Celsius daría $1 - \dfrac{20}{500} = 0{,}96$.
:::

:::formula{#disuguaglianza-di-clausius titolo="Desigualdad de Clausius"}
$$
\sum_{i=1}^{n} \frac{Q_i}{T_i} \leq 0,
\qquad
\oint \frac{\delta Q}{T} \leq 0
$$
El sistema realiza un ciclo, $Q_i$ es el calor que el sistema absorbe del foco a temperatura $T_i$ y $T$ es la temperatura del foco que suministra $\delta Q$. La igualdad se cumple para los ciclos reversibles.
:::

:::formula{#entropia titolo="Entropía"}
$$
S(B) - S(A) = \int_A^B \left( \frac{\delta Q}{T} \right)_{\mathrm{rev}},
\qquad
S(B) - S(A) \geq \int_A^B \frac{\delta Q}{T}
$$
En la definición, la integral se calcula a lo largo de cualquier proceso reversible de $A$ a $B$, por lo que, para un proceso irreversible, $\Delta S$ se calcula a lo largo de un proceso reversible elegido entre los mismos estados. En la desigualdad el proceso es cualquiera y $T$ es la temperatura de los focos. A lo largo de un proceso reversible, $Q = \displaystyle\int T\, dS$ es el área bajo la curva en el plano $(S, T)$.
:::

:::formula{#entropia-del-gas-perfetto titolo="Variación de entropía del gas ideal"}
$$
\Delta S = n c_V \ln\frac{T_B}{T_A} + nR \ln\frac{V_B}{V_A} = n c_p \ln\frac{T_B}{T_A} - nR \ln\frac{p_B}{p_A}
$$
La fórmula es válida entre dos estados de equilibrio para cualquier proceso, incluso irreversible, ya que $S$ es una función de estado. En la expansión libre de $n$ moles hasta duplicar el volumen se tiene $\Delta S = nR\ln 2$, aunque $Q = 0$.
:::

:::formula{#entropia-casi-particolari titolo="Entropía en los procesos del gas ideal"}
$$
\begin{aligned}
&\text{isoterma:} && \Delta S = nR \ln\frac{V_B}{V_A} = \frac{Q}{T} \\[4pt]
&\text{isócora:} && \Delta S = n c_V \ln\frac{T_B}{T_A} \\[4pt]
&\text{isóbara:} && \Delta S = n c_p \ln\frac{T_B}{T_A} \\[4pt]
&\text{adiabática reversible:} && \Delta S = 0
\end{aligned}
$$
Las fórmulas se deducen de la variación de entropía del gas ideal. La igualdad $\Delta S = \dfrac{Q}{T}$ en la isoterma requiere un proceso reversible.
:::

:::formula{#entropia-di-corpi-e-serbatoi titolo="Entropía en los focos térmicos, los cuerpos y los cambios de estado"}
$$
\Delta S_{\mathrm{serb}} = \frac{Q}{T},
\qquad
\Delta S_{\mathrm{corpo}} = m c \ln\frac{T_B}{T_A},
\qquad
\Delta S = \pm\,\frac{m \lambda}{T}
$$
$Q$ es el calor absorbido por el foco a temperatura constante $T$. La segunda fórmula es válida para un cuerpo con calor específico $c$ constante que pasa de $T_A$ a $T_B$ y la tercera para un cambio de estado a temperatura $T$, con signo positivo para la fusión y la vaporización.
:::

:::formula{#aumento-dell-entropia titolo="Principio del aumento de la entropía"}
$$
\Delta S_{\mathrm{u}} = \sum \Delta S \geq 0
$$
La desigualdad es válida para un sistema aislado, en particular para el universo formado por el sistema y todos los focos y cuerpos con los que interactúa. La igualdad se cumple *solo* para procesos reversibles. Para el calor $Q$ que pasa de un foco a temperatura $T_1$ a otro a temperatura $T_2 < T_1$ se tiene $\Delta S_{\mathrm{u}} = Q\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right) > 0$.
:::

:::formula{#lavoro-perso titolo="Entropía y trabajo perdido"}
$$
\Delta S_{\mathrm{u}} = -\frac{Q_1}{T_1} - \frac{Q_2}{T_2},
\qquad
L_{\mathrm{rev}} - L = T_2\, \Delta S_{\mathrm{u}}
$$
Las fórmulas son válidas para un motor que en un ciclo absorbe $Q_1 > 0$ del foco a temperatura $T_1$ e intercambia $Q_2 < 0$ con el foco a temperatura $T_2$. La entropía del fluido no varía en un ciclo. $L_{\mathrm{rev}} = Q_1\left(1 - \dfrac{T_2}{T_1}\right)$ es el trabajo de una máquina reversible que absorbe la misma cantidad de calor $Q_1$.
:::
