---
titolo: "Movimientos en el plano y movimiento circular"
sommario: "Componentes de la posición y de la velocidad, lanzamiento horizontal, frecuencia, velocidad angular y aceleración centrípeta."
---

## Vectores y componentes

:::definizione{#componenti titolo="Descripción de dos direcciones"}
Para describir un movimiento en un plano (un suelo, una hoja, una pared) se eligen dos **ejes perpendiculares**, es decir, dos rectas orientadas que se cortan formando un ángulo recto. El eje $x$ suele ser horizontal y el eje $y$, vertical. La posición de un cuerpo viene dada por el par de números $(x,y)$, sus **coordenadas**. La primera se llama abscisa y la segunda, ordenada. Dos ejes perpendiculares con la misma unidad de medida en ambos se llaman **ejes cartesianos ortonormales**. En estos ejes, un metro en el eje $x$ tiene la misma longitud que un metro en el eje $y$.

El **desplazamiento** es el vector que va de la posición inicial a la posición final. Un vector es una magnitud representada por una flecha, con un módulo (la longitud de la flecha), una dirección (la recta sobre la que se encuentra) y un sentido (el lado hacia el que apunta). El desplazamiento se representa por $\Delta\vec r$. La flecha sobre la letra indica un vector y la letra griega $\Delta$ (se lee «delta») indica una variación, es decir, el valor final menos el valor inicial. Las **componentes** del desplazamiento son las variaciones de las dos coordenadas, $\Delta x=x_f-x_i$ y $\Delta y=y_f-y_i$, donde los subíndices $f$ e $i$ indican la posición final y la inicial. Una componente es negativa cuando el cuerpo se mueve en sentido opuesto al del eje, de modo que las dos componentes pueden tener signos distintos.

Las dos componentes son los **catetos** (los lados que forman el ángulo recto) de un triángulo rectángulo y el desplazamiento es la **hipotenusa** (el lado opuesto al ángulo recto). Por tanto, el **módulo** del desplazamiento, es decir, su longitud, se calcula mediante el teorema de Pitágoras, según el cual el cuadrado de la hipotenusa es igual a la suma de los cuadrados de los catetos. Las barras verticales indican el módulo.
$$
\lvert \Delta\vec r\rvert=\sqrt{(\Delta x)^2+(\Delta y)^2}.
$$
Si se recorren primero $4\,\mathrm{m}$ hacia el este y después $3\,\mathrm{m}$ hacia el norte, con el eje $x$ hacia el este y el eje $y$ hacia el norte, las componentes son $\Delta x=4\,\mathrm m$ y $\Delta y=3\,\mathrm m$. El módulo del desplazamiento es $\sqrt{4^2+3^2}\,\mathrm m=\sqrt{16+9}\,\mathrm m=\sqrt{25}\,\mathrm m=5\,\mathrm{m}$. En cambio, la **distancia recorrida**, es decir, la longitud del trayecto, es $4+3=7\,\mathrm{m}$. En la figura, las dos etapas siguen los ejes y la diagonal $\Delta\vec r$ une directamente los dos extremos. La longitud del trayecto depende de la **trayectoria**, es decir, de la línea que sigue el cuerpo, mientras que el desplazamiento depende solo del punto de partida y del punto de llegada.

Los ejes dividen el plano en cuatro zonas, los **cuadrantes**. Los signos de las componentes indican el cuadrante al que apunta la flecha. Por ejemplo, $\Delta x<0$ y $\Delta y>0$ indican el cuadrante superior izquierdo. En el módulo, las componentes aparecen elevadas al cuadrado y el cuadrado de un número negativo es positivo, como en $(-3)^2=9$. Por tanto, el módulo siempre es un número positivo o nulo.

::grafico{vettori="0,0,4,0,Δx;4,0,4,3,Δy;0,0,4,3" etichette="1.8,1.68,Δr" xmin=-1 xmax=6 ymin=-1 ymax=5 uguale=1 nomi="x (m),y (m)" titolo="Las dos etapas a lo largo de los ejes suman 7 m. La diagonal mide 5 m."}
:::

:::esempio{titolo="Cómo determinar el sentido a partir del par de componentes"}
La velocidad también es un vector, con componentes $v_x$ a lo largo del eje $x$ y $v_y$ a lo largo del eje $y$. Su módulo se llama **rapidez** e indica cuántos metros por segundo recorre el cuerpo, sea cual sea la dirección.

La velocidad de una bicicleta tiene componentes $v_x=-4\,\mathrm{m/s}$ y $v_y=3\,\mathrm{m/s}$. Si $x$ crece hacia el este y $y$ crece hacia el norte, la componente negativa indica un movimiento hacia el oeste y la positiva un movimiento hacia el norte, por lo que la bicicleta avanza hacia el noroeste. La rapidez es
$$
\sqrt{(-4)^2+3^2}\,\mathrm{m/s}=\sqrt{16+9}\,\mathrm{m/s}=5\,\mathrm{m/s}.
$$
Con $v_x=+4\,\mathrm{m/s}$, la bicicleta se dirigiría hacia el noreste y la rapidez seguiría siendo $5\,\mathrm{m/s}$ porque $(+4)^2=(-4)^2=16$. Por tanto, el módulo por sí solo indica la longitud de la flecha y el sentido del vector se deduce de los signos de las componentes.
:::

:::esempio{titolo="De las posiciones a la velocidad media"}
Un punto pasa de $A=(-2;1)\,\mathrm m$ a $B=(4;-2)\,\mathrm m$ en $3\,\mathrm s$. En los pares de coordenadas se utiliza el punto y coma porque la coma ya se usa para los números decimales. Se restan las coordenadas de $A$ de las de $B$ en el mismo orden.
$$
\Delta\vec r=\bigl(4-(-2);\,-2-1\bigr)\,\mathrm m=(6;-3)\,\mathrm m.
$$
La **velocidad media** es el desplazamiento dividido por la duración del movimiento. Se divide cada componente por $3\,\mathrm s$ y se obtiene la velocidad media $(2;-1)\,\mathrm{m/s}$, de módulo $\sqrt{2^2+(-1)^2}\,\mathrm{m/s}=\sqrt5\,\mathrm{m/s}\approx2{,}24\,\mathrm{m/s}$. Se obtiene la misma velocidad media recorriendo primero seis metros hacia la derecha y después tres metros hacia abajo (el trayecto discontinuo de la figura), siempre que la duración total sea de tres segundos, porque el desplazamiento y la duración son los mismos.

En el primer caso, si el trayecto es el segmento directo de $A$ a $B$, la distancia recorrida es $\sqrt{6^2+3^2}\,\mathrm m=\sqrt{45}\,\mathrm m\approx6{,}71\,\mathrm m$. En el segundo es $6+3=9\,\mathrm m$. La **rapidez media** es la distancia recorrida dividida por la duración, por lo que para el trayecto quebrado vale $\dfrac{9}{3}\,\mathrm{m/s}=3\,\mathrm{m/s}$. Fijada la duración, el vector velocidad media depende solo de las posiciones de partida y llegada. La rapidez media depende además de la longitud del trayecto que se recorre efectivamente.

::grafico{segmenti="-2,1,4,1;4,1,4,-2" vettori="-2,1,4,-2" punti="-2,1,pieno;4,-2,pieno" etichette="-2.45,1.42,A;4.16,-1.8,B;0.7,0.03,Δr" xmin=-3 xmax=5.2 ymin=-3 ymax=2 uguale=1 nomi="x (m),y (m)" titolo="El trayecto discontinuo y el directo unen los mismos puntos A y B."}
:::

## Composición de movimientos

:::teorema{#composizione titolo="Estudio de los ejes por separado"}
Un movimiento en el plano se estudia como dos movimientos rectilíneos simultáneos, uno a lo largo del eje $x$ y otro a lo largo del eje $y$. Las **ecuaciones de posición** $x(t)$ y $y(t)$ (se leen «$x$ de $t$» y «$y$ de $t$») dan las dos coordenadas en función del tiempo $t$. El desplazamiento a lo largo del eje $x$ se obtiene solo con los datos correspondientes a $x$, y el desplazamiento a lo largo de $y$, solo con los datos correspondientes a $y$. Las dos coordenadas se evalúan después en el **mismo instante** porque juntas describen una única posición del cuerpo.

Si las componentes de la velocidad son constantes, el desplazamiento a lo largo de cada eje es la componente de la velocidad multiplicada por la duración, como en el movimiento rectilíneo uniforme, es decir, el movimiento en línea recta con velocidad constante. Por ejemplo, con $v_x=3\,\mathrm{m/s}$ y $v_y=-2\,\mathrm{m/s}$, al cabo de $4\,\mathrm{s}$ se tiene
$$
\Delta x=3\cdot4\,\mathrm m=+12\,\mathrm m,\qquad \Delta y=(-2)\cdot4\,\mathrm m=-8\,\mathrm m.
$$
Las dos cantidades se reúnen después en el vector desplazamiento $(12;-8)\,\mathrm m$.
:::

:::esempio{titolo="Misma duración, distintas escalas"}
Un cuerpo tiene ecuaciones de posición $x=2+3t$ y $y=6-t^2$ en unidades del SI. SI es la sigla del Sistema Internacional de Unidades, por lo que las coordenadas se expresan en metros y el tiempo en segundos. Al cabo de $2\,\mathrm{s}$, las coordenadas valen $x=2+3\cdot2=8$ y $y=6-2^2=2$, por lo que el cuerpo se encuentra en $(8,2)$, en metros.

La gráfica de $x$ en función del tiempo es una recta creciente de **pendiente** $3\,\mathrm{m/s}$. La pendiente es el aumento de la magnitud del eje vertical por cada unidad del eje horizontal, por lo que aquí $x$ aumenta en $3\,\mathrm m$ cada segundo. La gráfica de $y$ en función del tiempo es una parábola porque $y$ contiene $t^2$. En la figura, las dos curvas tienen el mismo eje de tiempos. Tanto el punto $A$ de la recta como el punto $B$ de la parábola se leen en $t=2\,\mathrm s$ y dan el par $(8,2)$. La representación en el plano $xy$ que se obtiene al variar el instante es otra gráfica distinta. Muestra los puntos del espacio por los que pasa el cuerpo, con ambos ejes medidos en metros.

::grafico{f="2+3*x;6-x^2" punti="2,8,pieno,A;2,2,pieno,B" xmin=0 xmax=3 ymin=-4 ymax=12 nomi="t (s),componentes (m)" legenda="x(t);y(t)" titolo="A y B son componentes leídas a los 2 s en el mismo eje de tiempos."}
:::

:::esempio{titolo="Dos trayectorias que se cruzan"}
Dos sensores siguen los puntos $A$ y $B$ en el mismo sistema de referencia y con el mismo reloj, con $t\geq0$. Las posiciones son $A(t)=(t;2t)$ y $B(t)=(4-t;3)$, con las coordenadas en metros y los tiempos en segundos. Para $A$, la ordenada siempre es el doble de la abscisa, por lo que su trayectoria se encuentra en la recta $y=2x$. Para $B$, la ordenada siempre vale $3$, por lo que su trayectoria se encuentra en la recta horizontal $y=3$. En la primera recta, el punto con $y=3$ tiene $x=1{,}5$, por lo que ambas trayectorias pasan por el punto $P=(1{,}5;3)\,\mathrm m$.

Para conocer el instante de llegada a $P$ se vuelve a las dos ecuaciones de posición. El punto $A$ tiene abscisa $1{,}5\,\mathrm m$ en $t=1{,}5\,\mathrm s$. El punto $B$ tiene la misma abscisa cuando $4-t=1{,}5$, es decir, en $t=2{,}5\,\mathrm s$. Por tanto, el cruce de las trayectorias indica únicamente un lugar por el que pasan ambos puntos, incluso en instantes distintos. Los dos puntos se **encuentran** si están en el mismo lugar en el mismo instante, es decir, si existe un valor de $t$ que cumple a la vez las dos condiciones
$$
\begin{cases}
x_A(t)=x_B(t),\\
y_A(t)=y_B(t).
\end{cases}
$$
Aquí las abscisas son iguales cuando $t=4-t$, es decir, $2t=4$ y $t=2\,\mathrm s$. Las ordenadas son iguales cuando $2t=3$, es decir, $t=1{,}5\,\mathrm s$. Los dos instantes son distintos, de modo que ningún instante satisface ambas condiciones y los puntos no se encuentran. Con la ecuación $B(t)=(3-t;3)$, las abscisas serían iguales cuando $t=3-t$, es decir, en $t=1{,}5\,\mathrm s$, el mismo instante en el que coinciden las ordenadas. En ese caso, los dos puntos se encontrarían en $P$. La trayectoria de $B$ sigue siendo la recta $y=3$, por lo que cambiar la posición inicial de $B$ solo modifica el instante de paso por $P$.

::grafico{vettori="0,0,2.4,4.8;4,3,0.3,3" punti="0,0,pieno;4,3,pieno;1.5,3,pieno" etichette="0.27,0.87,A;3.64,3.34,B;1.66,2.73,P" xmin=-0.6 xmax=4.6 ymin=-0.6 ymax=5.5 uguale=1 nomi="x (m),y (m)" titolo="P pertenece a ambas trayectorias. A pasa a los 1,5 s y B a los 2,5 s."}
:::

## Lanzamiento horizontal

:::teorema{#lancio titolo="Desde el borde de una mesa"}
Una pelota sale de un borde situado a una altura $h$ con una velocidad inicial horizontal de módulo $u_0>0$ (se lee «u sub cero»). Se elige el eje $x$ en el sentido del lanzamiento y el eje $y$ hacia arriba, con cota cero en el suelo. La **cota** es la altura de la pelota sobre el suelo. Si se desprecia la resistencia del aire, sobre la pelota solo actúa el peso, que es vertical. La aceleración es la variación de la velocidad en cada segundo. Por tanto, la aceleración horizontal es cero y la vertical es la aceleración de la gravedad $g$, aproximadamente $9{,}81\,\mathrm{m/s^2}$, dirigida hacia abajo. Como el eje $y$ apunta hacia arriba, la componente vertical de la aceleración es $-g$.

A lo largo de $x$, el movimiento es, por tanto, rectilíneo uniforme, con velocidad constante $u_0$. A lo largo de $y$, el movimiento es uniformemente acelerado, es decir, la velocidad cambia en la misma cantidad cada segundo, y parte con velocidad vertical nula porque el lanzamiento es horizontal. Las ecuaciones de posición son
$$
x(t)=u_0t,\quad y(t)=h-\frac12gt^2,\qquad
v_x(t)=u_0,\quad v_y(t)=-gt.
$$
El impacto contra el suelo se produce cuando $y=0$. Se resuelve la ecuación $h-\dfrac12gt^2=0$ paso a paso.
$$
\frac12gt^2=h,\qquad t^2=\frac{2h}{g},\qquad t=\sqrt{\frac{2h}{g}}.
$$
De las dos soluciones se toma la raíz positiva porque el tiempo se cuenta a partir del lanzamiento. Esta es la duración del vuelo $t_f=\sqrt{\dfrac{2h}{g}}$. El **alcance** es el desplazamiento horizontal hasta el impacto y vale $R=u_0t_f$. La velocidad horizontal influye en el alcance, mientras que la duración del vuelo depende solo de $h$ y $g$. Si aumenta el módulo de $u_0$, la pelota permanece en el aire el mismo tiempo y recorre una distancia horizontal mayor cada segundo.
:::

:::osservazione{#traiettoria titolo="La parábola en el espacio"}
La forma de la trayectoria se obtiene eliminando el tiempo de las ecuaciones de posición. De la ecuación horizontal se despeja $t=\dfrac{x}{u_0}$ y se sustituye en la ecuación vertical.
$$
y=h-\frac12g\left(\frac{x}{u_0}\right)^2=h-\frac{g}{2u_0^2}x^2.
$$
La abscisa es ahora una coordenada espacial en metros y la curva es una parábola. La curva termina en el punto de impacto porque después del choque las ecuaciones de posición del vuelo dejan de ser válidas. Si desde la misma altura y en el mismo instante se deja caer una pelota y se lanza otra horizontalmente, ambas parten con velocidad vertical nula. Por tanto, tienen la misma coordenada $y(t)$ mientras ambas están en vuelo. La segunda recorre también una distancia horizontal. Si las superficies de llegada se encuentran a la misma altura, las dos pelotas las alcanzan en el mismo instante.
:::

:::esempio{titolo="Posición en el impacto y dirección de la velocidad"}
Desde $h=5\,\mathrm{m}$ se lanza una pelota a $3\,\mathrm{m/s}$, con $g=10\,\mathrm{m/s^2}$. El tiempo de vuelo es $t_f=\sqrt{\dfrac{2\cdot5}{10}}\,\mathrm s=\sqrt1\,\mathrm s=1\,\mathrm{s}$ y la abscisa del impacto es $x=3\cdot1\,\mathrm m=3\,\mathrm{m}$. En ese instante, $v_x=3\,\mathrm{m/s}$ y $v_y=-10\cdot1\,\mathrm{m/s}=-10\,\mathrm{m/s}$, por lo que la pelota impacta moviéndose hacia la derecha y hacia abajo. La rapidez en el impacto es
$$
\sqrt{3^2+(-10)^2}\,\mathrm{m/s}=\sqrt{9+100}\,\mathrm{m/s}=\sqrt{109}\,\mathrm{m/s}\approx10{,}4\,\mathrm{m/s}.
$$
El cálculo utiliza ambas componentes porque una sola es insuficiente para conocer el módulo. En la figura, la trayectoria va del punto de lanzamiento $L$, a una altura $5\,\mathrm m$, al punto de impacto $I$, a $3\,\mathrm m$ de la vertical del lanzamiento.

::grafico{curve="t,5-(5/9)*t^2,0,3" punti="0,5,pieno,L;3,0,pieno" etichette="3.04,0.57,I" xmin=0 xmax=3.5 ymin=0 ymax=6 nomi="x (m),y (m)" titolo="De L a I, la trayectoria es una parábola. El alcance es de 3 m."}
:::

:::esempio{titolo="Reconstrucción del lanzamiento a partir de las lecturas"}
Una canica lanzada horizontalmente tiene $x=4\,\mathrm m$ y una altura $y=15\,\mathrm m$ al cabo de $1\,\mathrm s$. La abscisa inicial es cero, la resistencia del aire es despreciable y $g=10\,\mathrm{m/s^2}$. De la ecuación $x=u_0t$ se obtiene $u_0=\dfrac{4\,\mathrm m}{1\,\mathrm s}=4\,\mathrm{m/s}$. En ese segundo, la canica ha perdido $\dfrac{1}{2} gt^2=\dfrac12\cdot10\cdot1^2\,\mathrm m=5\,\mathrm m$ de altura, por lo que ha partido de $15+5=20\,\mathrm m$. El tiempo de vuelo es $\sqrt{\dfrac{2\cdot20}{10}}\,\mathrm s=\sqrt4\,\mathrm s=2\,\mathrm s$. La tabla compara las coordenadas con la componente vertical de la velocidad en los tres instantes.

| t (s) | x (m) | y (m) | $v_y$ (m/s) |
| ---: | ---: | ---: | ---: |
| 0 | 0 | 20 | 0 |
| 1 | 4 | 15 | -10 |
| 2 | 8 | 0 | -20 |

La posición horizontal aumenta siempre cuatro metros en un segundo. En el primer segundo, la altura disminuye cinco metros y en el segundo disminuye quince. La gráfica de las velocidades explica la diferencia. En una gráfica velocidad-tiempo, el área comprendida entre la curva y el eje de tiempos es igual al desplazamiento y se cuenta con signo negativo cuando la velocidad es negativa. La curva de $v_x$ forma dos rectángulos iguales de área $4\cdot1=4\,\mathrm m$ cada uno. En cambio, las áreas entre la curva de $v_y$ y el eje de tiempos son negativas y tienen módulos distintos en los dos intervalos. Al tiempo de vuelo de dos segundos le corresponde un alcance de $4\cdot2=8\,\mathrm m$. Al cabo de $2\,\mathrm s$, la canica está en el suelo, de modo que las ecuaciones de posición del vuelo solo son válidas hasta ese instante.

Las áreas correspondientes a la componente vertical se comprueban con las velocidades medias de cada segundo. En un movimiento uniformemente acelerado, la velocidad media en un intervalo es la media de los valores al principio y al final. En el primer segundo, la media vale $\dfrac{0-10}{2}\,\mathrm{m/s}=-5\,\mathrm{m/s}$. En el segundo vale $\dfrac{-10-20}{2}\,\mathrm{m/s}=-15\,\mathrm{m/s}$. Al multiplicar por la duración de un segundo se recuperan las pérdidas de altura de $5\,\mathrm m$ y de $15\,\mathrm m$.

::grafico{curve="t,4,0,2;t,-10*t,0,2" punti="0,0,pieno;1,-10,pieno;2,-20,pieno" segmenti="1,0,1,-10;2,0,2,-20" xmin=0 xmax=2.12 ymin=-24 ymax=8 nomi="t (s),v (m/s)" legenda="v_x;v_y" titolo="La componente horizontal se mantiene en 4 m/s. La vertical disminuye 10 m/s cada segundo."}
:::

## Período y frecuencia

:::definizione{#periodo titolo="Recuento de vueltas"}
Un cuerpo tiene un **movimiento circular uniforme** cuando recorre una circunferencia con rapidez constante, como un punto del borde de una rueda que gira siempre al mismo ritmo. El **período** $T$ es la duración de una vuelta. La **frecuencia** $f$ es el número de vueltas que se completan en un segundo. Si el movimiento tiene frecuencia constante y se observan $N$ vueltas en un intervalo de tiempo $\Delta t$, se cumple que
$$
f=\frac{N}{\Delta t},\qquad T=\frac{\Delta t}{N},\qquad fT=1.
$$
La última igualdad se deduce de las dos primeras porque $\dfrac{N}{\Delta t}\cdot\dfrac{\Delta t}{N}=1$. Por tanto, $T=\dfrac1f$, es decir, el período es el recíproco de la frecuencia. La frecuencia se mide en hercios (Hz), con $\mathrm{Hz}=\mathrm{s^{-1}}$. El símbolo $\mathrm{s^{-1}}$ significa $\dfrac{1}{\mathrm s}$, por lo que $1\,\mathrm{Hz}$ equivale a una vuelta por segundo. Si la rueda da $24$ vueltas en $6\,\mathrm{s}$, entonces $f=\dfrac{24}{6}\,\mathrm{Hz}=4\,\mathrm{Hz}$ y $T=\dfrac{6}{24}\,\mathrm{s}=0{,}25\,\mathrm{s}$. Un dato en revoluciones por minuto se divide por $60$ porque un minuto contiene $60$ segundos. Por ejemplo, $120$ revoluciones por minuto corresponden a $\dfrac{120}{60}\,\mathrm{Hz}=2\,\mathrm{Hz}$. Si la frecuencia aumenta, el período disminuye porque cada vuelta requiere menos tiempo.
:::

:::esempio{titolo="La coordenada horizontal recupera su valor tras un período"}
Un punto del borde de un disco de radio $2\,\mathrm m$ parte de la posición situada más a la derecha y gira uniformemente en sentido antihorario (el sentido opuesto al de las agujas del reloj), dando una vuelta cada $4\,\mathrm{s}$. El centro del disco es el origen de los ejes. La coordenada horizontal $x$ del punto indica su **proyección** sobre el eje $x$, es decir, el punto del eje que está en su misma vertical.

Al cabo de un cuarto de período, es decir, de $1\,\mathrm s$, el punto ha dado un cuarto de vuelta y está en la parte más alta del disco, en el semieje vertical positivo. La coordenada horizontal, que al principio era $2\,\mathrm{m}$, vale por tanto cero en $1\,\mathrm{s}$. En $2\,\mathrm{s}$, el punto ha dado media vuelta y se encuentra en la posición más a la izquierda, con $x=-2\,\mathrm{m}$. En $4\,\mathrm{s}$ ha completado la vuelta y $x$ recupera su valor inicial. En la gráfica, los puntos $A$, $B$, $C$ y $D$ son las lecturas en $0$, $1$, $2$ y $4\,\mathrm s$.

::grafico{f="2*cos(PI*x/2)" punti="0,2,pieno,A;1,0,pieno,B;2,-2,pieno,C;4,2,pieno,D" xmin=0 xmax=4.3 ymin=-2.6 ymax=2.6 nomi="t (s),x (m)" titolo="La proyección horizontal se repite al cabo de 4 s."}
:::

:::esempio{titolo="Dos pasos por la misma vertical"}
En el disco de la gráfica anterior, en $1\,\mathrm s$ el punto ocupa la posición $(0;2)\,\mathrm m$. En $3\,\mathrm s$, tras tres cuartos de vuelta, está en $(0;-2)\,\mathrm m$. Un sensor que mide la proyección horizontal marca cero en ambos casos. Sin embargo, en el primer paso la proyección está disminuyendo porque el punto se desplaza hacia la izquierda, mientras que en el segundo está aumentando. Las dos lecturas tienen la misma abscisa y corresponden a dos posiciones distintas en la circunferencia, que se muestran en la figura.

El período es el tiempo que tarda el punto en volver a la misma posición con el mismo sentido de movimiento. Para medirlo se puede observar el paso por la misma posición durante la rotación o elegir dos máximos consecutivos de la proyección horizontal, aquí en $0\,\mathrm s$ y en $4\,\mathrm s$. Para un sensor que solo registra los instantes en que la proyección vale cero, se eligen dos pasos en los que la proyección varíe en el mismo sentido, ambos en descenso o ambos en ascenso. En este ejemplo, entre dos ceros consecutivos transcurren dos segundos, es decir, medio período, mientras que el período es de cuatro. Por tanto, el sentido de paso permite distinguir las dos mitades de la vuelta.

::grafico{curve="2*cos(t),2*sin(t),0,6.2831853" punti="2,0,pieno;0,2,pieno;0,-2,pieno" etichette="1.31,0.36,0 s;0.23,2.2,1 s;0.23,-2.3,3 s" xmin=-2.65 xmax=2.92 ymin=-2.7 ymax=2.7 uguale=1 nomi="x (m),y (m)" titolo="En los instantes 1 s y 3 s, la abscisa es la misma, x=0, y las ordenadas son opuestas."}
:::

## Velocidad tangencial y angular

:::teorema{#circolare titolo="La longitud de una vuelta"}
La longitud de una vuelta de radio $r$ es la longitud de la circunferencia, $2\pi r$, donde $\pi$ (se lee «pi») vale aproximadamente $3{,}14$. Aquí los ángulos se miden en **radianes** (símbolo $\mathrm{rad}$). Un ángulo central de $1\,\mathrm{rad}$ corresponde a un arco de longitud igual al radio. Por tanto, para un arco de longitud $s$, la amplitud del ángulo en radianes vale $\dfrac{s}{r}$. Para una vuelta completa, el arco es $2\pi r$ y el ángulo vale $\dfrac{2\pi r}{r}=2\pi$ radianes, es decir, $360^\circ$.

La **velocidad angular** $\omega$ (letra griega que se lee «omega») es el ángulo que barre el radio en un segundo y se mide en $\mathrm{rad/s}$. En el movimiento circular uniforme, el radio barre $2\pi$ radianes en un período, por lo que el módulo de la velocidad angular es $\omega=\dfrac{2\pi}{T}$. Como $\dfrac1T=f$, también se cumple $\omega=2\pi f$. La **velocidad tangencial** es la velocidad del punto a lo largo de la circunferencia. Su módulo es la longitud de una vuelta dividida por la duración de una vuelta y, como $\dfrac{2\pi}{T}=\omega$, se tiene
$$
v=\frac{2\pi r}{T}=\omega r.
$$
La dirección de la velocidad instantánea es tangente a la circunferencia y su sentido sigue el de la rotación. La **tangente** en un punto es la recta que toca la circunferencia solo en ese punto y es perpendicular al radio. Dos puntos solidarios con el mismo disco, es decir, fijados a él, recorren el mismo ángulo en el mismo tiempo, por lo que tienen el mismo valor de $\omega$. El punto más alejado del centro tiene mayor rapidez porque, para un mismo ángulo, su arco es más largo.
:::

:::esempio{titolo="Puntos a distintas distancias del centro"}
Un disco gira con $f=2\,\mathrm{Hz}$. Dos marcas están a distancias $0{,}20\,\mathrm{m}$ y $0{,}40\,\mathrm{m}$ del centro. Para ambas se cumple $\omega=2\pi\cdot2\,\mathrm{rad/s}=4\pi\,\mathrm{rad/s}$. Las rapideces son
$$
v_A=4\pi\cdot0{,}20\,\mathrm{m/s}=0{,}8\pi\,\mathrm{m/s},\qquad v_B=4\pi\cdot0{,}40\,\mathrm{m/s}=1{,}6\pi\,\mathrm{m/s},
$$
es decir, aproximadamente $2{,}51\,\mathrm{m/s}$ y $5{,}03\,\mathrm{m/s}$. El cociente entre las rapideces coincide con el de los radios porque $\dfrac{1{,}6\pi}{0{,}8\pi}=2$ y $\dfrac{0{,}40}{0{,}20}=2$. Por tanto, a frecuencia fija, la rapidez es directamente proporcional al radio, es decir, se duplica cuando el radio se duplica, y su gráfica en función de $r$ es una recta que pasa por el origen, como en la figura.

::grafico{f="4*PI*x" punti="0.2,2.513274,pieno;0.4,5.026548,pieno" segmenti="0.2,0,0.2,2.513274;0.4,0,0.4,5.026548" etichette="0.185,-0.48,0,2;0.385,-0.48,0,4;0.2,2.99,A;0.4,5.51,B" xmin=0 xmax=0.5 ymin=0 ymax=7 nomi="r (m),v (m/s)" titolo="La rapidez tangencial se duplica al pasar de A a B."}
:::

:::osservazione{titolo="Sentido de giro y longitud de arco"}
Un ángulo de giro se indica con $\Delta\theta$ ($\theta$ es la letra griega «theta»). Si se elige como positivo el sentido antihorario, un cuarto de vuelta en sentido horario corresponde a $\Delta\theta=-\dfrac{\pi}{2}\,\mathrm{rad}$ porque un cuarto de $2\pi$ es $\dfrac{\pi}{2}$. En una rueda de radio $0{,}60\,\mathrm m$, el punto recorre un arco de longitud $0{,}60\cdot\dfrac{\pi}{2}\,\mathrm m=0{,}30\pi\,\mathrm m\approx0{,}94\,\mathrm m$. Para calcular esa longitud se utiliza el valor absoluto del ángulo. El signo conserva la información sobre el sentido.

Con rotación uniforme, si el cuarto de vuelta dura $0{,}50\,\mathrm s$, la rapidez angular, es decir, el módulo de la velocidad angular, vale $\dfrac{\pi}{2}\cdot\dfrac{1}{0{,}50}\,\mathrm{rad/s}=\pi\,\mathrm{rad/s}$. La velocidad angular con signo es $-\pi\,\mathrm{rad/s}$ según la convención elegida porque la rotación es horaria. Una vuelta completa dura cuatro cuartos de vuelta, por lo que el período vale $4\cdot0{,}50\,\mathrm s=2\,\mathrm s$. Si se invierte el sentido manteniendo el mismo período, cambia el signo de la velocidad angular, mientras que el punto recorre un arco de la misma longitud con la misma rapidez tangencial.
:::

## Aceleración centrípeta

:::teorema{#centripeta titolo="La dirección de la velocidad cambia"}
La **aceleración** es la variación del vector velocidad dividida por el tiempo en que se produce. El vector velocidad cambia cuando varía su módulo, pero también cuando solo cambia su dirección. En el movimiento circular uniforme, la rapidez permanece constante, mientras que entre dos puntos de la circunferencia cambia la dirección de la velocidad, que es siempre tangente. Para hallar la variación se dibujan los dos vectores velocidad con el mismo origen y la variación es la flecha que va de la punta del primero a la punta del segundo. Cuando los dos puntos están muy próximos, esta flecha apunta casi hacia el centro de la circunferencia. En un instante dado, la dirección de la aceleración es exactamente **radial**, es decir, a lo largo del radio, y su sentido es hacia el centro. Por eso se llama **aceleración centrípeta** (que apunta al centro) y se representa por $a_c$. Su módulo es
$$
a_c=\frac{v^2}{r}=\omega^2r.
$$
La fórmula se obtiene del siguiente modo. En un intervalo pequeño $\Delta t$, el radio gira un ángulo $\Delta\theta$. Las dos velocidades son perpendiculares a los dos radios, por lo que también forman entre sí el ángulo $\Delta\theta$. Los dos vectores velocidad, ambos de longitud $v$, son los lados de un triángulo que parten de un mismo origen y el tercer lado es la variación de la velocidad. Cuando el ángulo es pequeño, el tercer lado es casi igual al arco de radio $v$ y amplitud $\lvert\Delta\theta\rvert$, por lo que el módulo de la variación de la velocidad es aproximadamente $v\lvert\Delta\theta\rvert$. Al dividir por $\Delta t$ se obtiene aproximadamente $v\omega$ porque $\dfrac{\lvert\Delta\theta\rvert}{\Delta t}=\omega$. Al tomar intervalos cada vez más pequeños, la aproximación se vuelve exacta y se obtiene $a_c=v\omega$. Como $\omega=\dfrac{v}{r}$, se tiene $v\omega=\dfrac{v^2}{r}$. Como $v=\omega r$, también se tiene $v\omega=\omega^2r$.

La misma relación expresa dos hechos distintos según el dato que se mantenga fijo. Para el mismo valor de $v$, un radio mayor da una aceleración menor porque $r$ está en el denominador de $\dfrac{v^2}{r}$. Para el mismo valor de $\omega$, un radio mayor da una aceleración mayor porque $r$ multiplica a $\omega^2$.
:::

:::esempio{titolo="Velocidad y aceleración en el mismo punto"}
Un punto recorre una circunferencia de radio $2\,\mathrm{m}$ con rapidez $4\,\mathrm{m/s}$. En el punto $P$ a la derecha del centro $O$, si el punto gira en sentido antihorario, la velocidad es tangente y se dirige hacia arriba. La aceleración apunta hacia el centro, es decir, hacia la izquierda, con módulo $\dfrac{4^2}{2}\,\mathrm{m/s^2}=\dfrac{16}{2}\,\mathrm{m/s^2}=8\,\mathrm{m/s^2}$. Las dos flechas de la figura son perpendiculares porque la tangente es perpendicular al radio. De una vuelta a la siguiente vuelven a tener las mismas direcciones.

::grafico{curve="2*cos(t),2*sin(t),0,6.2831853" vettori="2,0,2,1.6,v;2,0,0.85,0,a" punti="0,0,pieno;2,0,pieno,P" xmin=-2.8 xmax=3 ymin=-2.8 ymax=2.8 uguale=1 nomi="x (m),y (m)" titolo="A la derecha del centro, la velocidad es tangente y la aceleración apunta hacia O."}
:::

:::attenzione
La rapidez constante del movimiento circular uniforme puede hacer pensar que la aceleración es nula. Si el vector velocidad fuera constante, también tendría una dirección constante y el movimiento sería rectilíneo. En el movimiento circular, la dirección de la velocidad es tangente y cambia de un punto a otro, por lo que la aceleración es distinta de cero. Por ejemplo, a $2\,\mathrm{m}$ del centro y con una rapidez de $4\,\mathrm{m/s}$ vale $8\,\mathrm{m/s^2}$.
:::

:::esempio{titolo="Comparación del efecto del radio en dos condiciones"}
Se considera un punto a $r=2\,\mathrm m$ que se mueve a $v=4\,\mathrm{m/s}$. Su velocidad angular es $\omega=\dfrac{v}{r}=\dfrac{4}{2}\,\mathrm{rad/s}=2\,\mathrm{rad/s}$ y su aceleración centrípeta es $8\,\mathrm{m/s^2}$. En una segunda circunferencia de radio $4\,\mathrm m$ se puede mantener la rapidez inicial. La aceleración pasa entonces a ser $\dfrac{4^2}{4}\,\mathrm{m/s^2}=\dfrac{16}{4}\,\mathrm{m/s^2}=4\,\mathrm{m/s^2}$. La trayectoria se curva de forma menos pronunciada para el mismo número de metros recorridos cada segundo.

Si en cambio se mantiene $\omega=2\,\mathrm{rad/s}$ con un radio de $4\,\mathrm m$, el punto recorre el doble de longitud de arco en el mismo intervalo. Se obtiene $v=\omega r=2\cdot4\,\mathrm{m/s}=8\,\mathrm{m/s}$ y $a_c=\omega^2r=4\cdot4\,\mathrm{m/s^2}=16\,\mathrm{m/s^2}$. En la gráfica, la curva $a_c=\dfrac{16}{r}$ (rapidez fijada en $4\,\mathrm{m/s}$) y la recta $a_c=4r$ (velocidad angular fijada en $2\,\mathrm{rad/s}$) pasan por el mismo punto inicial, $r=2\,\mathrm m$ y $a_c=8\,\mathrm{m/s^2}$, pero evolucionan de forma distinta. Por tanto, para determinar si $a_c$ aumenta o disminuye cuando cambia el radio, hay que saber cuál de las dos magnitudes, $v$ o $\omega$, se mantiene fija.

::grafico{f="16/x;4*x" punti="2,8,pieno;4,4,pieno;4,16,pieno" segmenti="4,4,4,16" xmin=1 xmax=5 ymin=0 ymax=21 nomi="r (m),a_c (m/s²)" legenda="\text{Rapidez fija};\text{Velocidad angular fija}" titolo="Con un radio de 4 m se obtienen 4 m/s² a rapidez fija y 16 m/s² a velocidad angular fija."}
:::

:::osservazione{titolo="Aceleración media entre dos fases"}
La **aceleración media** es la variación del vector velocidad dividida por el tiempo transcurrido. Si un punto parte a la derecha del centro y gira en sentido antihorario, después de media vuelta está a la izquierda del centro y su velocidad se dirige hacia abajo. Si al principio valía $(0;4)\,\mathrm{m/s}$, al final vale $(0;-4)\,\mathrm{m/s}$. La variación es $(0;-4-4)\,\mathrm{m/s}=(0;-8)\,\mathrm{m/s}$ y se divide por la duración de la media vuelta. Después de una vuelta completa, la velocidad vuelve a ser igual a la inicial y la variación es $(0;0)$. Por tanto, la aceleración media durante esa vuelta es nula, mientras que la aceleración instantánea sigue apuntando hacia el centro.
:::
