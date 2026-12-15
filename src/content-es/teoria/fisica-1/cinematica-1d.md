---
titolo: Cinemática en una dimensión
sommario: Cómo se describe el movimiento de un punto a lo largo de una recta mediante la ecuación horaria, la velocidad y la aceleración, cómo se resuelven los problemas de movimiento uniforme, movimiento uniformemente acelerado y caída libre, y cómo se obtiene la posición a partir de las gráficas y de la aceleración.
---

## Sistema de referencia y ecuación horaria

:::definizione{#punto-materiale titolo="Punto material"}
Un cuerpo se describe como un **punto material** cuando sus dimensiones son despreciables frente a las distancias recorridas, de modo que un único punto determina su posición. Un automóvil que recorre $100\,\mathrm{km}$ por una autopista es un punto material. Ese mismo automóvil, al maniobrar en un aparcamiento de pocos metros de ancho, deja de serlo. La **cinemática** describe el movimiento del punto material mediante la posición, la velocidad y la aceleración, sin ocuparse de las causas del movimiento, que son el objeto de estudio de la dinámica (véase el tema de las leyes de Newton).
:::

:::definizione{#sistema-di-riferimento titolo="Sistema de referencia"}
Un movimiento es **rectilíneo** si el punto se mueve a lo largo de una recta. Para describirlo se fija un **sistema de referencia** formado por

- un eje $x$ que coincide con la recta del movimiento, con un origen $O$, un sentido positivo y una unidad de longitud, el metro,
- un reloj que mide el tiempo $t$ en segundos a partir de un instante inicial elegido.

La posición del punto en el instante $t$ es su coordenada $x$ en el eje, positiva o negativa según el lado de $O$ en que se encuentre. El origen, el sentido y el instante inicial se eligen libremente y una elección adecuada simplifica los cálculos. Para una piedra que cae se puede orientar el eje hacia arriba con el origen en el suelo o hacia abajo con el origen en el punto de partida. La posición, el desplazamiento, la velocidad y la aceleración son vectores y, en el movimiento rectilíneo, todos tienen la dirección del eje. Por tanto, cada uno se describe mediante su única componente a lo largo del eje, un número con signo. Para los vectores en el plano, véase el tema del movimiento en el plano.
:::

:::definizione{#legge-oraria titolo="Ecuación horaria"}
La **ecuación horaria** de un movimiento es la función $t \mapsto x(t)$ que asigna a cada instante la posición del punto. Su gráfica en el plano $(t, x)$, con el tiempo en abscisas y la posición en ordenadas, es la **gráfica posición-tiempo**. La gráfica posición-tiempo difiere de la trayectoria, que en el movimiento rectilíneo es un tramo del eje $x$. La gráfica indica además *cuándo* ocupa el punto cada posición. Por ejemplo, la ecuación $x(t) = 4t - t^2$, con $x$ en metros y $t$ en segundos, describe un punto que parte del origen, avanza hasta llegar a $x = 4\,\mathrm{m}$ en el instante $t = 2\,\mathrm{s}$ y luego retrocede, pasando de nuevo por el origen en el instante $t = 4\,\mathrm{s}$. En una ecuación escrita solo con números, los coeficientes tienen las unidades que hacen homogéneos los términos, en este caso $4\,\mathrm{m/s}$ y $1\,\mathrm{m/s^2}$.

::grafico{f="4*x-x^2+0*sqrt(x*(5-x))" punti="0,0,pieno;2,4,pieno;5,-5,pieno" segmenti="2,0,2,4;5,0,5,-5" xmin=-1 xmax=6 ymin=-6 ymax=5 nomi="t,x" titolo="Gráfica posición-tiempo de $x(t) = 4t - t^2$, con $x$ en metros y $t$ en segundos. El punto avanza hasta $x = 4\,\mathrm{m}$, está en reposo en el instante $t = 2\,\mathrm{s}$ y luego retrocede hasta $x = -5\,\mathrm{m}$"}

:::

:::definizione{#spostamento titolo="Desplazamiento y distancia recorrida"}
El **desplazamiento** del punto entre los instantes $t_1$ y $t_2$ es la diferencia entre las posiciones
$$
\Delta x = x(t_2) - x(t_1) .
$$
Es positivo si la posición final se encuentra en el sentido positivo del eje respecto de la inicial, negativo en el caso opuesto, y depende solo de las dos posiciones extremas. La **distancia recorrida** es la longitud total del camino y coincide con $|\Delta x|$ solo si el punto no invierte en ningún momento el sentido del movimiento entre $t_1$ y $t_2$. Para la ecuación $x(t) = 4t - t^2$, entre $0$ y $5\,\mathrm{s}$ el desplazamiento es $x(5) - x(0) = -5\,\mathrm{m}$, mientras que la distancia recorrida es de $4\,\mathrm{m}$ a la ida más $9\,\mathrm{m}$ a la vuelta, es decir, $13\,\mathrm{m}$.
:::

## Velocidad media y velocidad instantánea

:::definizione{#velocita-media titolo="Velocidad media"}
La **velocidad media** entre los instantes $t_1$ y $t_2 > t_1$ es el cociente entre el desplazamiento y el intervalo de tiempo
$$
v_m = \frac{\Delta x}{\Delta t} = \frac{x(t_2) - x(t_1)}{t_2 - t_1} .
$$
Se mide en $\mathrm{m/s}$. Para pasar de $\mathrm{km/h}$ a $\mathrm{m/s}$ se divide por $3{,}6$, puesto que $1\,\mathrm{km/h} = \dfrac{1000\,\mathrm{m}}{3600\,\mathrm{s}}$. El signo de $v_m$ indica el sentido del desplazamiento total y, en la gráfica posición-tiempo, $v_m$ es la pendiente de la recta secante que pasa por los puntos $(t_1, x(t_1))$ y $(t_2, x(t_2))$. El cociente entre la distancia recorrida y el tiempo empleado se denomina **rapidez media** y es siempre positivo. Para la ecuación $x(t) = 4t - t^2$, entre $0$ y $5\,\mathrm{s}$ se tiene $v_m = \dfrac{-5\,\mathrm{m}}{5\,\mathrm{s}} = -1\,\mathrm{m/s}$, mientras que la rapidez media vale $\dfrac{13\,\mathrm{m}}{5\,\mathrm{s}} = 2{,}6\,\mathrm{m/s}$.
:::

:::richiamo{titolo="Derivada"}
Una función $f$ es derivable en $t_0$ si existe y es finito el límite del cociente incremental
$$
f'(t_0) = \lim_{h \to 0} \frac{f(t_0 + h) - f(t_0)}{h} ,
$$
que es la pendiente de la recta tangente a la gráfica en el punto $(t_0, f(t_0))$. Para las reglas de derivación, véase el tema de cálculo diferencial de Cálculo I.
:::

:::definizione{#velocita-istantanea titolo="Velocidad instantánea"}
La **velocidad instantánea** en el instante $t$ es el límite de la velocidad media en intervalos de tiempo cada vez más cortos que comienzan en $t$,
$$
v(t) = \lim_{\Delta t \to 0} \frac{x(t + \Delta t) - x(t)}{\Delta t} = \frac{dx}{dt} ,
$$
es decir, la derivada de la ecuación horaria. En la gráfica posición-tiempo, $v(t)$ es la pendiente de la recta tangente. Por tanto, el punto se mueve en el sentido positivo del eje donde $x(t)$ crece ($v > 0$), en el sentido negativo donde $x(t)$ decrece ($v < 0$) y está momentáneamente en reposo donde la tangente es horizontal ($v = 0$). El módulo $|v|$ mide la rapidez del movimiento y es el valor que indica el velocímetro. Para $x(t) = 4t - t^2$ se tiene $v(t) = 4 - 2t$, por lo que $v(0) = 4\,\mathrm{m/s}$, $v(2) = 0$ y $v(5) = -6\,\mathrm{m/s}$. En el instante $t = 2\,\mathrm{s}$ el punto **invierte el sentido** del movimiento.

::grafico{f="x^2+0*sqrt(x);4*x-4;5*x-6" punti="2,4,pieno;3,9,pieno" etichette="2.12,3.1,P;3.12,8.1,Q" xmin=-1 xmax=4 ymin=-2 ymax=12 nomi="t,x" titolo="Para $x(t) = t^2$, la secante que pasa por $P$ y $Q$, en rojo, tiene pendiente $5$, la velocidad media entre $t = 2$ y $t = 3$. La tangente en $P$, de trazo discontinuo, tiene pendiente $4$, la velocidad instantánea $v(2)$"}

:::

## Aceleración

:::definizione{#accelerazione-media titolo="Aceleración media"}
La **aceleración media** entre los instantes $t_1$ y $t_2 > t_1$ es el cociente entre la variación de velocidad y el intervalo de tiempo
$$
a_m = \frac{\Delta v}{\Delta t} = \frac{v(t_2) - v(t_1)}{t_2 - t_1} .
$$
Se mide en $\mathrm{m/s^2}$ y una aceleración constante de $1\,\mathrm{m/s^2}$ corresponde a una variación de velocidad de $1\,\mathrm{m/s}$ cada segundo. Un automóvil que pasa del reposo a $100\,\mathrm{km/h}$, es decir, a $27{,}8\,\mathrm{m/s}$, en $10\,\mathrm{s}$ tiene una aceleración media de $2{,}78\,\mathrm{m/s^2}$.
:::

:::definizione{#accelerazione-istantanea titolo="Aceleración instantánea"}
La **aceleración instantánea** es la derivada de la velocidad respecto al tiempo y, por tanto, la derivada segunda de la ecuación horaria
$$
a(t) = \frac{dv}{dt} = \frac{d^2 x}{dt^2} .
$$
En la gráfica de $v(t)$, la aceleración es la pendiente de la tangente. En la gráfica posición-tiempo, el signo de $a$ determina la concavidad, dirigida hacia arriba donde $a > 0$ y hacia abajo donde $a < 0$. Para $x(t) = 4t - t^2$ se tiene $v(t) = 4 - 2t$ y $a(t) = -2\,\mathrm{m/s^2}$ para todo $t$ y, en efecto, la gráfica posición-tiempo es una parábola de concavidad dirigida hacia abajo.
:::

:::osservazione{#segno-accelerazione titolo="Movimiento acelerado y movimiento desacelerado"}
El signo de la aceleración depende del sentido elegido para el eje. Para determinar si el punto se mueve cada vez más deprisa o más despacio se comparan los signos de $v$ y de $a$. Puesto que
$$
\frac{d}{dt}\left(v^2\right) = 2\,v\,a ,
$$
el módulo de la velocidad aumenta donde $v$ y $a$ tienen el mismo signo, en cuyo caso el movimiento se denomina **acelerado**, y disminuye donde tienen signos opuestos, en cuyo caso el movimiento se denomina **desacelerado**. Para $x(t) = 4t - t^2$, en el intervalo $0 < t < 2\,\mathrm{s}$ se tiene $v > 0$ y $a < 0$, por lo que el punto se frena hasta detenerse. Para $t > 2\,\mathrm{s}$, la velocidad y la aceleración son ambas negativas, por lo que el punto retrocede cada vez más deprisa.
:::

## Movimiento rectilíneo uniforme

:::richiamo{titolo="Funciones con derivada nula"}
Si $f$ es derivable en un intervalo y $f'(t) = 0$ para todo $t$ del intervalo, entonces $f$ es constante en ese intervalo.
:::

:::definizione{#moto-rettilineo-uniforme titolo="Movimiento rectilíneo uniforme"}
Un movimiento rectilíneo es **uniforme** si la velocidad es constante, $v(t) = v$ para todo $t$, y, por tanto, la aceleración es nula. Si en el instante $t_0$ el punto se encuentra en $x_0$, la ecuación horaria es
$$
x(t) = x_0 + v\,(t - t_0) ,
$$
que para $t_0 = 0$ se convierte en $x(t) = x_0 + v\,t$. La fórmula se deduce de que la función $x(t) - v\,t$ tiene derivada $v - v = 0$, por lo que es constante, y su valor constante es $x_0 - v\,t_0$. La gráfica posición-tiempo es una recta de pendiente $v$ que pasa por el punto $(t_0, x_0)$ y un desplazamiento $\Delta x$ requiere un tiempo $\Delta t = \dfrac{\Delta x}{v}$. El movimiento rectilíneo uniforme describe el movimiento de un automóvil a velocidad de crucero, el de una cinta transportadora y la propagación del sonido en el aire en reposo.
:::

:::osservazione{#problemi-di-incontro titolo="Problemas de encuentro"}
Cuando dos puntos se mueven sobre una misma recta, ambos se describen en el *mismo* sistema de referencia, con ecuaciones horarias $x_A(t)$ y $x_B(t)$. Los dos puntos se encuentran en los instantes en que ocupan la misma posición, es decir, en las soluciones de la ecuación
$$
x_A(t) = x_B(t) ,
$$
y la posición de encuentro se obtiene sustituyendo el instante hallado en una de las dos ecuaciones. Un punto que se mueve en el sentido negativo del eje tiene velocidad negativa y un punto que parte con un retraso $t_0$ tiene una ecuación que contiene $t - t_0$ y es válida para $t \geq t_0$. Por ejemplo, con $x$ en metros y $t$ en segundos, el automóvil $A$ parte de $x = 0$ a $10\,\mathrm{m/s}$ y en el mismo instante el automóvil $B$ parte de $x = 300\,\mathrm{m}$ hacia $A$ a $5\,\mathrm{m/s}$. Entonces $x_A(t) = 10\,t$ y $x_B(t) = 300 - 5\,t$. La ecuación $10\,t = 300 - 5\,t$ tiene la solución $t = 20\,\mathrm{s}$ y el encuentro se produce en $x = 200\,\mathrm{m}$.

::grafico{f="10*x+0*sqrt(x);300-5*x+0*sqrt(x)" punti="20,200,pieno" segmenti="20,0,20,200" xmin=-5 xmax=45 ymin=-50 ymax=450 nomi="t,x" titolo="Ecuaciones horarias $x_A(t) = 10\,t$ y $x_B(t) = 300 - 5\,t$. Las dos rectas se cortan en el punto $(20, 200)$, por lo que el encuentro se produce al cabo de $20\,\mathrm{s}$ en la posición $x = 200\,\mathrm{m}$"}

:::

## Movimiento uniformemente acelerado

:::definizione{#moto-uniformemente-accelerato titolo="Movimiento uniformemente acelerado"}
Un movimiento rectilíneo es **uniformemente acelerado** si la aceleración es constante, $a(t) = a$ para todo $t$. En tal caso, la velocidad varía en la misma cantidad en intervalos de tiempo iguales y la aceleración media en cada intervalo coincide con $a$. El movimiento uniformemente acelerado describe con buena aproximación el arranque y el frenado de un vehículo, la caída de una piedra cuando la resistencia del aire es despreciable y el descenso de un cuerpo por un plano inclinado sin rozamiento. Para las fuerzas que producen una aceleración constante, véase el tema de las leyes de Newton.
:::

::::teorema{#leggi-del-moto-uniformemente-accelerato titolo="Leyes del movimiento uniformemente acelerado"}
Sea $a$ constante y sean $x_0$ y $v_0$ la posición y la velocidad en el instante $t = 0$. Entonces, para todo $t$,
$$
v(t) = v_0 + a\,t ,
\qquad
x(t) = x_0 + v_0\,t + \frac{1}{2}\,a\,t^2 .
$$
La gráfica de la velocidad es una recta de pendiente $a$ y la gráfica posición-tiempo es una parábola de concavidad dirigida hacia arriba si $a > 0$ y hacia abajo si $a < 0$. Las dos leyes permiten responder a cualquier pregunta sobre el movimiento expresando la magnitud buscada en función de $t$ e imponiendo la condición requerida. Un automóvil que circula a $v_0 = 20\,\mathrm{m/s}$ y frena con $a = -5{,}0\,\mathrm{m/s^2}$ se detiene cuando $v(t) = 0$, es decir, al cabo de $t = \dfrac{v_0}{|a|} = 4{,}0\,\mathrm{s}$, y en ese tiempo recorre $v_0\,t + \dfrac{1}{2}\,a\,t^2 = 80\,\mathrm{m} - 40\,\mathrm{m} = 40\,\mathrm{m}$.

::grafico{f="20*x-2.5*x^2+0*sqrt(x*(4-x))" punti="4,40,pieno" segmenti="0,40,4,40;4,0,4,40" xmin=-1 xmax=6 ymin=-5 ymax=45 nomi="t,x" titolo="Gráfica posición-tiempo del frenado, $x(t) = 20\,t - 2{,}5\,t^2$. La tangente a la parábola es horizontal en el instante en que se detiene el automóvil, $t = 4\,\mathrm{s}$, en la posición $x = 40\,\mathrm{m}$"}

:::dimostrazione
La función $v(t) - a\,t$ tiene derivada $a - a = 0$, por lo que es constante. Puesto que en $t = 0$ vale $v_0$, se tiene $v(t) = v_0 + a\,t$. Del mismo modo, la función
$$
x(t) - v_0\,t - \frac{1}{2}\,a\,t^2
$$
tiene derivada $v(t) - v_0 - a\,t = 0$, por lo que es constante e igual a su valor en $t = 0$, es decir, $x_0$. Por tanto, $x(t) = x_0 + v_0\,t + \dfrac{1}{2}\,a\,t^2$.
:::
::::

::::teorema{#relazione-velocita-spazio titolo="Relación entre velocidad y desplazamiento"}
En el movimiento uniformemente acelerado, con la notación de las leyes del movimiento, se cumple en todo instante
$$
v^2 = v_0^2 + 2\,a\,(x - x_0) ,
$$
donde $x$ y $v$ son la posición y la velocidad en el mismo instante. Además, la velocidad media entre el instante $0$ y el instante $t$ es la media aritmética de las velocidades inicial y final, $v_m = \dfrac{v_0 + v}{2}$. La primera fórmula no contiene el tiempo y se utiliza cuando este no es ni un dato ni una incógnita del problema. Por ejemplo, un avión que parte del reposo con aceleración $2{,}0\,\mathrm{m/s^2}$ y despega a $80\,\mathrm{m/s}$ necesita una pista cuya longitud sea como mínimo
$$
\frac{v^2}{2a} = \frac{(80\,\mathrm{m/s})^2}{2 \cdot 2{,}0\,\mathrm{m/s^2}} = 1600\,\mathrm{m} .
$$

:::dimostrazione
Si $a = 0$, la velocidad es constante y la fórmula se reduce a $v^2 = v_0^2$. Si $a \neq 0$, de la ecuación de la velocidad se deduce $t = \dfrac{v - v_0}{a}$ y, al sustituir en la ecuación horaria, se obtiene
$$
\begin{aligned}
x - x_0 &= v_0\,\frac{v - v_0}{a} + \frac{1}{2}\,a\,\frac{(v - v_0)^2}{a^2} \\[6pt]
&= \frac{2 v_0 (v - v_0) + (v - v_0)^2}{2a} \\[6pt]
&= \frac{(v - v_0)(v + v_0)}{2a} = \frac{v^2 - v_0^2}{2a} ;
\end{aligned}
$$
al multiplicar por $2a$ se obtiene la primera afirmación. Para la segunda, de la ecuación horaria se deduce $\dfrac{x - x_0}{t} = v_0 + \dfrac{1}{2}\,a\,t$ y, puesto que $a\,t = v - v_0$, esta velocidad media vale $v_0 + \dfrac{v - v_0}{2} = \dfrac{v_0 + v}{2}$.
:::
::::

## Caída libre y lanzamiento vertical

:::teorema{#legge-caduta-dei-gravi titolo="Ley de caída de los cuerpos"}
Según esta ley experimental establecida por Galileo, cerca de la superficie terrestre y cuando la resistencia del aire es despreciable, todos los cuerpos caen con la misma aceleración constante, dirigida hacia abajo, de módulo
$$
g = 9{,}81\,\mathrm{m/s^2} .
$$
El movimiento vertical de un cuerpo que se deja caer o se lanza hacia arriba es, por tanto, uniformemente acelerado y se aplican las leyes del movimiento uniformemente acelerado con $a = -g$ si el eje se orienta hacia arriba y con $a = +g$ si se orienta hacia abajo. La aceleración es la misma para cualquier masa, por lo que una piedra y una esfera de plomo que se dejan caer a la vez llegan al suelo al mismo tiempo, siempre que la resistencia del aire sea despreciable. El valor de $g$ varía poco con la latitud y la altitud. Para su origen, véase el tema de la gravitación. Un cuerpo que se deja caer desde el reposo a una altura $h = 20\,\mathrm{m}$ toca el suelo al cabo de $t = \sqrt{\dfrac{2h}{g}} = 2{,}0\,\mathrm{s}$ con una velocidad de módulo $\sqrt{2gh} = 19{,}8\,\mathrm{m/s}$.
:::

:::teorema{#lancio-verticale titolo="Leyes del lanzamiento vertical"}
Se orienta el eje $y$ verticalmente hacia arriba. Un cuerpo que en el instante $t = 0$ se encuentra a una altura $y_0$ con velocidad $v_0$, positiva si se lanza hacia arriba y negativa si se lanza hacia abajo, se mueve según las ecuaciones
$$
v(t) = v_0 - g\,t ,
\qquad
y(t) = y_0 + v_0\,t - \frac{1}{2}\,g\,t^2 ,
$$
hasta el instante en que toca el suelo. Las dos leyes son las del movimiento uniformemente acelerado con $a = -g$ y el caso $v_0 = 0$ corresponde a la caída desde el reposo. El instante en que el cuerpo llega al suelo es la solución positiva de la ecuación de segundo grado $y(t) = 0$ y la velocidad de llegada se obtiene también sin conocer el tiempo a partir de la relación $v^2 = v_0^2 + 2g\,y_0$.
:::

::::teorema{#altezza-massima titolo="Tiempo de subida y altura máxima"}
Un cuerpo que se lanza hacia arriba desde una altura $y_0$ con velocidad $v_0 > 0$, si la resistencia del aire es despreciable, alcanza el punto más alto en el instante $t_s$ y a la altura $h_{\max}$ dados por
$$
t_s = \frac{v_0}{g} ,
\qquad
h_{\max} = y_0 + \frac{v_0^2}{2g} .
$$
El movimiento es simétrico, es decir, el cuerpo vuelve a pasar por la altura de partida en el instante $2\,t_s$ con velocidad $-v_0$ y pasa dos veces por cada altura intermedia con velocidades opuestas. Para $v_0 = 15\,\mathrm{m/s}$ se tiene $t_s = 1{,}53\,\mathrm{s}$ y el cuerpo asciende $\dfrac{v_0^2}{2g} = 11{,}5\,\mathrm{m}$ por encima del punto de lanzamiento.

::grafico{f="15*x-4.905*x^2+0*sqrt(x*(3.0581-x))" punti="1.529,11.47,pieno" segmenti="1.529,0,1.529,11.47" xmin=-1 xmax=4 ymin=-2 ymax=14 nomi="t,y" titolo="Lanzamiento desde el suelo con $v_0 = 15\,\mathrm{m/s}$. La altura $y(t) = v_0\,t - \dfrac{1}{2}\,g\,t^2$ alcanza su máximo, $11{,}5\,\mathrm{m}$, en el instante $t_s = 1{,}53\,\mathrm{s}$ y la gráfica es simétrica respecto de la recta $t = t_s$"}

:::dimostrazione
En el punto más alto la velocidad pasa de positiva a negativa, por lo que se anula y la ecuación $v_0 - g\,t_s = 0$ da $t_s = \dfrac{v_0}{g}$. Al sustituir en la ecuación horaria se obtiene
$$
y(t_s) = y_0 + v_0\,\frac{v_0}{g} - \frac{1}{2}\,g\,\frac{v_0^2}{g^2} = y_0 + \frac{v_0^2}{2g} .
$$
Completando el cuadrado, la ecuación horaria se escribe como $y(t) = h_{\max} - \dfrac{1}{2}\,g\,(t - t_s)^2$, por lo que las alturas en los instantes $t_s - \tau$ y $t_s + \tau$ coinciden, mientras que las velocidades $v(t) = -g\,(t - t_s)$ en esos instantes son opuestas. Con $\tau = t_s$ se obtiene que el cuerpo vuelve a la altura $y_0$ en el instante $2\,t_s$ con velocidad $-g\,t_s = -v_0$.
:::
::::

## Gráficas en función del tiempo y áreas

:::osservazione{#grafici-orari titolo="Interpretación de las gráficas en función del tiempo"}
Las gráficas de $x(t)$, $v(t)$ y $a(t)$ de un mismo movimiento se relacionan mediante las derivadas. La pendiente de la gráfica de $x(t)$ es la velocidad y la pendiente de la gráfica de $v(t)$ es la aceleración. En el movimiento uniforme, la gráfica de $x(t)$ es una recta, la de $v(t)$ es una recta horizontal y la de $a(t)$ coincide con el eje de tiempos. En el movimiento uniformemente acelerado, la gráfica de $x(t)$ es una parábola, la de $v(t)$ una recta inclinada y la de $a(t)$ una recta horizontal. Por tanto, en la gráfica de la velocidad se identifican los instantes en que el punto está en reposo ($v = 0$), aquellos en que invierte el sentido del movimiento ($v$ cambia de signo) y las fases de velocidad constante (tramos horizontales). El paso inverso, de la gráfica de la velocidad a la posición, se realiza mediante las áreas.
:::

:::richiamo{titolo="Teorema fundamental del cálculo"}
Si $f$ es continua en $[a, b]$ y $F$ es una primitiva suya, entonces $\displaystyle\int_a^b f(t)\,dt = F(b) - F(a)$. Para una función positiva, la integral es el área de la región comprendida entre la gráfica y el eje de abscisas. Para el cálculo de integrales, véase el tema de cálculo integral de Cálculo I.
:::

::::teorema{#area-sotto-il-grafico-della-velocita titolo="Desplazamiento como área bajo la gráfica de la velocidad"}
Sea $v(t)$ continua en el intervalo $[t_1, t_2]$, con un número finito de cambios de signo. Entonces, el desplazamiento y la distancia recorrida entre $t_1$ y $t_2$ son
$$
\Delta x = \int_{t_1}^{t_2} v(t)\,dt ,
\qquad
d = \int_{t_1}^{t_2} |v(t)|\,dt .
$$
En la gráfica de la velocidad, el desplazamiento es el área con signo comprendida entre la gráfica y el eje de tiempos, en la que las partes situadas por encima del eje se cuentan con signo positivo y las situadas por debajo, con signo negativo. La distancia recorrida es la suma de las áreas tomadas todas con signo positivo. Del mismo modo, la variación de velocidad es el área con signo bajo la gráfica de la aceleración, $\Delta v = \displaystyle\int_{t_1}^{t_2} a(t)\,dt$. Cuando la gráfica de $v(t)$ está formada por tramos rectilíneos, las regiones son triángulos, rectángulos y trapecios, y sus áreas se calculan mediante la geometría elemental. Para la ecuación $x(t) = 4t - t^2$, cuya velocidad es $v(t) = 4 - 2t$, entre $0$ y $3\,\mathrm{s}$ se obtienen $\Delta x = 3\,\mathrm{m}$ y $d = 5\,\mathrm{m}$, en concordancia con $x(3) - x(0) = 3\,\mathrm{m}$.

::grafico{f="4-2*x+0*sqrt(x*(3-x))" area="4-2*x;0;0;2|0;4-2*x;2;3" xmin=-1 xmax=4 ymin=-3 ymax=5 nomi="t,v" titolo="Para $v(t) = 4 - 2t$, entre $0$ y $3\,\mathrm{s}$ el triángulo situado por encima del eje tiene área $4$ y el situado por debajo tiene área $1$. El desplazamiento es $4 - 1 = 3\,\mathrm{m}$ y la distancia recorrida, $4 + 1 = 5\,\mathrm{m}$"}

:::dimostrazione
Puesto que $\dfrac{dx}{dt} = v$, la ecuación horaria es una primitiva de la velocidad y, por el **teorema fundamental del cálculo**, $\displaystyle\int_{t_1}^{t_2} v(t)\,dt = x(t_2) - x(t_1) = \Delta x$. Para la distancia se divide $[t_1, t_2]$ en los intervalos en que $v$ no cambia de signo. En cada uno de ellos el punto no invierte el sentido del movimiento, por lo que la distancia recorrida es el valor absoluto del desplazamiento, es decir, $\left|\displaystyle\int v\,dt\right| = \displaystyle\int |v|\,dt$. Al sumar sobre los intervalos se obtiene la segunda fórmula. La fórmula para $\Delta v$ se demuestra del mismo modo, ya que $v$ es una primitiva de $a$.
:::
::::

:::esempio{titolo="Distancia recorrida por un ascensor"}
Un ascensor parte del reposo, acelera de manera uniforme durante $2{,}0\,\mathrm{s}$ hasta alcanzar $3{,}0\,\mathrm{m/s}$, sube a velocidad constante durante $6{,}0\,\mathrm{s}$ y luego se frena de manera uniforme hasta detenerse en $2{,}0\,\mathrm{s}$. La gráfica de la velocidad delimita con el eje de tiempos un trapecio y la distancia recorrida coincide con su área, con $3{,}0\,\mathrm{m}$ en la primera fase (triángulo), $18\,\mathrm{m}$ en la segunda (rectángulo) y $3{,}0\,\mathrm{m}$ en la tercera, en total $24\,\mathrm{m}$. Las aceleraciones de las tres fases son las pendientes de los tres tramos, es decir, $1{,}5\,\mathrm{m/s^2}$, $0$ y $-1{,}5\,\mathrm{m/s^2}$.

::grafico{f="min(1.5*x,3,1.5*(10-x))+0*sqrt(x*(10-x))" area="min(1.5*x,3,1.5*(10-x));0;0;10" xmin=-2 xmax=12 ymin=-1 ymax=4 nomi="t,v" titolo="Velocidad del ascensor en $\mathrm{m/s}$ en función del tiempo en segundos. El área del trapecio, $3 + 18 + 3 = 24$, es la distancia recorrida en metros"}

:::

## De la aceleración a la ecuación horaria

::::teorema{#integrazione-della-legge-oraria titolo="Ecuación horaria a partir de la aceleración"}
Sea $a(t)$ continua y sean $x_0$ y $v_0$ la posición y la velocidad en el instante $t_0$. Entonces el movimiento queda determinado de forma única y, para todo $t$,
$$
v(t) = v_0 + \int_{t_0}^{t} a(s)\,ds ,
\qquad
x(t) = x_0 + \int_{t_0}^{t} v(s)\,ds .
$$
Se integra dos veces, primero la aceleración para obtener la velocidad y luego la velocidad para obtener la ecuación horaria. En cada integración, la condición inicial correspondiente determina la constante. Por ejemplo, con $a(t) = 2t$ ($a$ en $\mathrm{m/s^2}$, $t$ en segundos), $v_0 = 1\,\mathrm{m/s}$ y $x_0 = 0$ en el instante $t_0 = 0$, se obtiene
$$
v(t) = 1 + t^2 ,
\qquad
x(t) = t + \frac{t^3}{3} ,
$$
por lo que en el instante $t = 3\,\mathrm{s}$ el punto se encuentra en $x = 12\,\mathrm{m}$ con velocidad $10\,\mathrm{m/s}$. Las leyes del movimiento uniformemente acelerado corresponden al caso particular en que $a$ es constante.

:::dimostrazione
La función $w(t) = v_0 + \displaystyle\int_{t_0}^{t} a(s)\,ds$ tiene derivada $a(t)$ por el **teorema fundamental del cálculo** y vale $v_0$ en $t_0$. La diferencia $v(t) - w(t)$ tiene, por tanto, derivada nula y es nula en $t_0$, por lo que es idénticamente nula y $v = w$. El mismo razonamiento aplicado a la ecuación horaria, que tiene derivada $v$ y vale $x_0$ en $t_0$, da la segunda fórmula. En particular, dos movimientos con la misma aceleración y las mismas condiciones iniciales coinciden.
:::
::::

:::osservazione{#condizioni-iniziali titolo="Condiciones iniciales"}
Dos puntos con la misma aceleración pueden partir de posiciones distintas con velocidades distintas y, en tal caso, tienen ecuaciones horarias distintas. Para determinar la ecuación horaria se necesitan, por tanto, además de la aceleración, dos datos, la posición $x_0$ y la velocidad $v_0$ en un instante $t_0$, denominados **condiciones iniciales**. En dinámica, las fuerzas determinan la aceleración mediante la segunda ley de Newton y el movimiento se obtiene integrando con las condiciones iniciales (véase el tema de las leyes de Newton). Cuando se conoce la aceleración en función del tiempo bastan dos integrales definidas. Cuando depende de la velocidad o de la posición se utilizan ecuaciones diferenciales.
:::

## Aceleración dependiente de la velocidad

:::richiamo{titolo="Ecuaciones diferenciales de variables separables"}
Si $f$ es continua y $f(v_0) \neq 0$, la solución de la ecuación $\dfrac{dv}{dt} = f(v)$ con $v(t_0) = v_0$ satisface, mientras $f(v)$ no se anule, la igualdad $\displaystyle\int_{v_0}^{v} \frac{du}{f(u)} = t - t_0$. Para la teoría, véase el tema de ecuaciones diferenciales de Cálculo I.
:::

::::teorema{#accelerazione-proporzionale-alla-velocita titolo="Movimiento con aceleración proporcional a la velocidad"}
Sea $a = -k\,v$ con $k > 0$ constante y sean $x_0$ y $v_0$ la posición y la velocidad en el instante $t = 0$. Entonces
$$
v(t) = v_0\,e^{-k t} ,
\qquad
x(t) = x_0 + \frac{v_0}{k}\left(1 - e^{-k t}\right) .
$$
Es el modelo de un cuerpo frenado por una resistencia viscosa, como una barca con el motor apagado o una pequeña esfera que se mueve lentamente en un líquido. La constante $k$ se mide en $\mathrm{s^{-1}}$. La velocidad disminuye de forma exponencial y se reduce a la mitad cada $\dfrac{\ln 2}{k}$ segundos, mientras que la posición tiende a $x_0 + \dfrac{v_0}{k}$. Por tanto, el cuerpo recorre en total la distancia finita $\dfrac{v_0}{k}$. Para una barca con $v_0 = 5{,}0\,\mathrm{m/s}$ y $k = 0{,}50\,\mathrm{s^{-1}}$, la velocidad se reduce a la mitad cada $1{,}4\,\mathrm{s}$ y la distancia total recorrida es $10\,\mathrm{m}$.

::grafico{f="5*exp(-0.5*x)+0*sqrt(x)" area="5*exp(-0.5*x);0;0;9" xmin=-1 xmax=9 ymin=-1 ymax=6 nomi="t,v" titolo="Velocidad de la barca, $v(t) = 5\,e^{-0{,}5\,t}$. La región situada bajo la gráfica, extendida a todos los tiempos positivos, tiene área $\dfrac{v_0}{k} = 10\,\mathrm{m}$, la distancia total recorrida"}

:::dimostrazione
Si $v_0 = 0$, la función constante $v = 0$ resuelve la ecuación $\dfrac{dv}{dt} = -k\,v$ con la condición inicial y el punto permanece en reposo. Si $v_0 \neq 0$, por la unicidad de la solución del problema de Cauchy, la velocidad nunca se anula y conserva el signo de $v_0$, por lo que se pueden separar las variables
$$
\int_{v_0}^{v} \frac{du}{u} = -\int_0^t k\,ds
\quad\Longrightarrow\quad
\ln\frac{v}{v_0} = -k\,t
\quad\Longrightarrow\quad
v(t) = v_0\,e^{-k t} .
$$
Al integrar la velocidad con la condición $x(0) = x_0$ se obtiene
$$
x(t) = x_0 + \int_0^t v_0\,e^{-k s}\,ds = x_0 + \frac{v_0}{k}\left(1 - e^{-k t}\right) .
$$
:::
::::

:::osservazione{#velocita-limite titolo="Velocidad límite"}
Si a la resistencia viscosa se añade una aceleración constante $A > 0$, como en el caso de un cuerpo que cae en un fluido, la aceleración es $a = A - k\,v$. Al partir del reposo, la separación de variables da $\displaystyle\int_0^{v} \frac{du}{A - k\,u} = t$, es decir, $-\dfrac{1}{k}\ln\dfrac{A - k\,v}{A} = t$, y por tanto
$$
v(t) = \frac{A}{k}\left(1 - e^{-k t}\right) .
$$
La velocidad aumenta y tiende a la **velocidad límite** $v_L = \dfrac{A}{k}$, el valor para el que se anula la aceleración. Transcurrido un tiempo de varias veces $\dfrac{1}{k}$, el movimiento es prácticamente uniforme. Para $A = 8{,}0\,\mathrm{m/s^2}$ y $k = 2{,}0\,\mathrm{s^{-1}}$ la velocidad límite es $4{,}0\,\mathrm{m/s}$ y, al cabo de $1{,}5\,\mathrm{s}$, la velocidad ha alcanzado el $95\%$ de ese valor.

::grafico{f="4*(1-exp(-2*x))+0*sqrt(x)" asintoti="y=4" segmenti="1.5,0,1.5,3.8" xmin=-1 xmax=4 ymin=-1 ymax=5 nomi="t,v" titolo="Con $a = A - k\,v$ y partiendo del reposo, la velocidad tiende a la velocidad límite $v_L = \dfrac{A}{k}$. Para $A = 8\,\mathrm{m/s^2}$ y $k = 2\,\mathrm{s^{-1}}$ se tiene $v_L = 4\,\mathrm{m/s}$"}

:::

:::osservazione{#accelerazione-funzione-della-posizione titolo="Aceleración en función de la posición"}
Cuando la aceleración viene dada en función de la posición, $a = a(x)$, o interesa conocer la velocidad en función de la posición, se utiliza la regla de la cadena. Si el punto no invierte el sentido del movimiento, la velocidad puede considerarse función de $x$ y se tiene
$$
a = \frac{dv}{dt} = \frac{dv}{dx}\,\frac{dx}{dt} = v\,\frac{dv}{dx} = \frac{d}{dx}\left(\frac{1}{2}\,v^2\right) .
$$
Al integrar entre $x_0$ y $x$ se obtiene
$$
\frac{1}{2}\,v^2 - \frac{1}{2}\,v_0^2 = \int_{x_0}^{x} a(\xi)\,d\xi ,
$$
que para $a$ constante es la relación $v^2 = v_0^2 + 2a\,(x - x_0)$ del movimiento uniformemente acelerado. Multiplicada por la masa, la misma igualdad expresa el teorema de la energía cinética, para el cual se remite al tema del trabajo y la energía. Con $a = -c\,v^2$ y $v > 0$ se obtiene $v\,\dfrac{dv}{dx} = -c\,v^2$, es decir, $\dfrac{dv}{dx} = -c\,v$, y por tanto $v = v_0\,e^{-c\,(x - x_0)}$.
:::
