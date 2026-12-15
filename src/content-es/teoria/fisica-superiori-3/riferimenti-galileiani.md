---
titolo: "Sistemas de referencia y relatividad galileana"
sommario: "Posiciones, velocidades y aceleraciones relativas. Persecuciones, navegación con corriente y balance de fuerzas en una cabina acelerada."
---

## Posición relativa

:::definizione{#posizioni-relative titolo="Dos observadores de un mismo movimiento"}
Un **sistema de referencia** es el conjunto formado por un punto elegido como origen, uno o varios ejes orientados (rectas en las que se fijan un sentido positivo y una unidad de medida) y un reloj que marca el instante de cada suceso. La **coordenada** de un punto es su posición leída en el eje. Es positiva en el lado del sentido positivo y negativa en el otro. Quien utiliza un determinado sistema de referencia para describir un movimiento se llama observador.

Un mismo movimiento se describe desde dos sistemas de referencia distintos. Se elige como sistema de referencia $S$ la estación y como sistema de referencia $S'$ el tren (la prima $'$, que se lee «prima», indica las magnitudes medidas en el tren). Desde el interior del vagón, la posición de un punto $P$ se mide a partir de la puerta, elegida como origen $O'$. Desde la estación, la posición del mismo punto se mide a partir de una señal fija $O$. Un pasajero sentado a dos metros de $O'$ tiene una coordenada constante en $S'$. Mientras el tren avanza, su coordenada en $S$ aumenta junto con la de la puerta.

Se eligen ejes paralelos y orientados en el mismo sentido (ejes *concordantes*). Se utiliza la siguiente notación.
- $X(t)$ es la coordenada de $O'$ en $S$ en el instante $t$.
- $x'(t)$ es la coordenada de $P$ en $S'$.
- $x$ es la coordenada de $P$ en $S$.

Para llegar de $O$ a $P$ se puede ir de $O$ a $O'$ y después de $O'$ a $P$. Por tanto, si ambas medidas se refieren al mismo instante, las longitudes de los dos tramos se suman con su signo.
$$
x=X(t)+x', \qquad x'=x-X(t).
$$
La segunda igualdad se obtiene de la primera restando $X(t)$ de ambos miembros. Con $X=15\,\mathrm m$ y $x'=2\,\mathrm m$ resulta $x=15+2=17\,\mathrm m$. En cambio, un punto con $x'=-2\,\mathrm m$ se encuentra dos metros detrás de la puerta, en la coordenada $x=15-2=13\,\mathrm m$. Por tanto, el signo de $x'$ indica a qué lado del origen móvil se encuentra el punto.

En la gráfica posición-tiempo, las dos rectas representan la puerta y el pasajero. En el mismo instante $t=3\,\mathrm s$, la puerta está en $15\,\mathrm m$ y el pasajero en $17\,\mathrm m$, por lo que el segmento vertical entre las dos rectas mide $x'=2\,\mathrm m$.
:::

::grafico{f="5*x;5*x+2" xmin=0 xmax=4 ymin=0 ymax=23 nomi="t (s),x (m)" punti="3,15,pieno;3,17,pieno" segmenti="3,15,3,17" etichette="2.78,14.25,O′;3.11,18.15,P" legenda="\text{origen móvil};\text{pasajero}" titolo="La separación vertical entre las dos rectas en un mismo instante da la coordenada del pasajero en el vagón"}

:::esempio{#origine-e-orologio titolo="Orígenes separados en el instante inicial"}
La **ecuación de posición** de un cuerpo es la fórmula que da su coordenada en función del tiempo. Si el origen móvil se mueve a lo largo de $x$ con velocidad constante $u$, su ecuación de posición es
$$
X(t)=X_0+ut,
$$
donde $X_0$ es la posición de $O'$ en el instante elegido como cero ($X_0$ es la **ordenada en el origen** de la recta en la gráfica posición-tiempo, es decir, el valor para $t=0$). En la física clásica, es decir, la de Galileo y Newton, los relojes de ambos sistemas de referencia avanzan al mismo ritmo. Si parten del mismo instante, marcan el mismo tiempo, $t'=t$. A lo largo de los ejes en los que no se desplaza el origen móvil, las coordenadas en ambos sistemas de referencia coinciden si los dos orígenes tienen el mismo valor inicial en esos ejes.

Si al principio los dos relojes indican lecturas distintas, con una diferencia $\tau$ (letra griega que se lee «tau»), se tiene $t'=t+\tau$. La duración $\Delta t$ de un intervalo es la misma para ambos relojes porque la diferencia $\tau$ se cancela al restar dos lecturas. En una ecuación de posición se introduce la lectura del reloj con el que se han dado la ordenada en el origen y la velocidad. Por ejemplo, con $t'=t+2\,\mathrm s$ y una ecuación escrita con el tiempo $t$ de la estación, la lectura $t'=7\,\mathrm s$ corresponde a $t=7-2=5\,\mathrm s$ y es $5\,\mathrm s$ el valor que debe sustituirse.

La puerta está inicialmente en $X_0=9\,\mathrm m$ y avanza a $u=3\,\mathrm{m/s}$. Una señal fija se encuentra en $30\,\mathrm m$. Después de $4\,\mathrm s$ la puerta está en $9+3\cdot4=21\,\mathrm m$, por lo que el pasajero mide para la señal
$$
x'=30-21=9\,\mathrm m.
$$
La señal pasa por el origen $O'$ cuando la puerta alcanza su coordenada, es decir, cuando $30=9+3t$. De $3t=30-9=21$ se deduce $t=7\,\mathrm s$. Antes de ese instante la señal está delante de la puerta. Después del paso, su coordenada relativa es negativa, aunque su coordenada respecto a la estación haya permanecido en $30\,\mathrm m$. En la gráfica, el paso corresponde al punto $I$ donde la recta de la puerta corta la recta horizontal de la señal.
:::

::grafico{f="9+3*x;30" xmin=0 xmax=9 ymin=0 ymax=39 nomi="t (s),x (m)" punti="7,30,pieno,I" legenda="\text{puerta};\text{señal}" titolo="La igualdad de las coordenadas permite identificar el paso de la señal por la puerta"}

:::esempio{#dati-due-riferimenti titolo="Dos posiciones medidas en el mismo instante"}
Una cámara de vídeo fija en el suelo mide la posición $X$ de la puerta y la posición $x$ de un carrito de servicio. Los dos movimientos son uniformes, es decir, a velocidad constante. En cada fila se usan dos coordenadas del mismo fotograma para hallar la coordenada relativa $x'=x-X$.

| $t$ (s) | $X$ (m) | $x$ (m) | $x'$ (m) |
| ---: | ---: | ---: | ---: |
| 0 | 8 | 14 | 6 |
| 2 | 12 | 12 | 0 |
| 4 | 16 | 10 | −6 |

La puerta avanza $4\,\mathrm m$ cada $2\,\mathrm s$ y el carrito retrocede $2\,\mathrm m$. Por tanto, la coordenada relativa disminuye en $4+2=6\,\mathrm m$ en el mismo intervalo. La velocidad del carrito en el tren es, pues,
$$
v'=\frac{-6\,\mathrm m}{2\,\mathrm s}=-3\,\mathrm{m/s}.
$$
En la fila $t=2\,\mathrm s$ coinciden las dos coordenadas respecto al suelo ($12\,\mathrm m$) y $x'=0$, por lo que en ese instante el carrito pasa por delante de la puerta.
:::

## Composición de velocidades

:::teorema{#velocita-relative titolo="Ley galileana de composición de velocidades"}
Un sistema de referencia **se traslada** cuando se desplaza sin girar, es decir, cuando sus ejes se mantienen paralelos a sí mismos. Cuando $S'$ se traslada con velocidad constante $\vec u$ respecto a $S$ y los ejes son paralelos y concordantes, la velocidad de $P$ en $S$ es la suma de su velocidad $\vec v'$ en $S'$ y la velocidad $\vec u$ de $S'$.
$$
\vec v=\vec v'+\vec u.
$$
La flecha sobre la letra indica un **vector**, es decir, una magnitud con módulo (intensidad), dirección y sentido.

La relación también es válida para la **velocidad media**, que es el desplazamiento dividido entre el tiempo empleado. Se parte de las coordenadas en dos instantes $t_1$ y $t_2$.
$$
x_1=X_1+x'_1,\qquad x_2=X_2+x'_2.
$$
Al restar la primera igualdad de la segunda se obtiene $\Delta x=\Delta X+\Delta x'$, donde $\Delta$ (se lee «delta») indica la diferencia entre el valor final y el inicial. Como la traslación es uniforme, $\Delta X=u\Delta t$. Al dividir todo entre $\Delta t$ se obtiene
$$
\frac{\Delta x}{\Delta t}=u+\frac{\Delta x'}{\Delta t},
$$
es decir, la velocidad media en $S$ es igual a $u$ más la velocidad media en $S'$. Para la velocidad instantánea se considera un intervalo cada vez más breve alrededor del instante de medida. El mismo razonamiento se aplica a las demás componentes (la **componente** de un vector a lo largo de un eje es su proyección sobre ese eje, con su signo).

Si el origen acelera manteniendo fijos los sentidos de los ejes, el cálculo anterior sigue siendo válido. A la velocidad media relativa se le suma la velocidad media del origen en el mismo intervalo. La relación instantánea utiliza la velocidad $\vec u(t)$ del origen en el mismo instante en el que se mide $\vec v'(t)$. Por tanto, la composición de velocidades sigue siendo la misma aun cuando el origen acelera. Solo se necesita una corrección para las aceleraciones.

La suma es **vectorial**. En un problema sobre una recta se elige de una vez el sentido positivo y se suman las componentes con signo. Un pasajero camina a $1{,}5\,\mathrm{m/s}$ hacia la parte delantera de un tren que avanza a $12\,\mathrm{m/s}$. Tomando como positivo el sentido del tren, desde la estación se mide $12+1{,}5=13{,}5\,\mathrm{m/s}$. Si el pasajero camina hacia la parte trasera, se tiene $v'=-1{,}5\,\mathrm{m/s}$, por lo que $v=12-1{,}5=10{,}5\,\mathrm{m/s}$. Las dos velocidades respecto al suelo son positivas, de modo que en ambos casos el observador en tierra ve al pasajero avanzar en el sentido del tren. La pendiente de una recta en una gráfica posición-tiempo es el desplazamiento dividido entre el tiempo, es decir, la velocidad. Por eso las tres rectas de la gráfica tienen pendientes $12$, $13{,}5$ y $10{,}5$.

Las velocidades dadas en kilómetros por hora se convierten en metros por segundo dividiendo entre $3{,}6$, porque
$$
1\,\mathrm{km/h}=\frac{1000\,\mathrm m}{3600\,\mathrm s}=\frac{1}{3{,}6}\,\mathrm{m/s};
$$
por ejemplo, $54\,\mathrm{km/h}=\dfrac{54}{3{,}6}\,\mathrm{m/s}=15\,\mathrm{m/s}$. Las velocidades se suman después de expresarlas todas en la misma unidad.
:::

::grafico{f="12*x;13.5*x;10.5*x" xmin=0 xmax=4 ymin=0 ymax=57 nomi="t (s),x (m)" legenda="\text{tren};\text{hacia la cabeza};\text{hacia la cola}" titolo="Las pendientes muestran las tres velocidades medidas desde la estación"}

:::osservazione{#catena-riferimenti titolo="Subíndices y transformación inversa"}
En la expresión $\vec v_{P/S}$, que se lee «velocidad de $P$ respecto a $S$», el subíndice anterior a la barra indica el cuerpo y el posterior a la barra indica el sistema de referencia. Con esta notación, la ley de composición de velocidades se convierte en una cadena en la que el sistema de referencia intermedio $S'$ aparece una vez después de la barra y otra antes.
$$
\vec v_{P/S}=\vec v_{P/S'}+\vec v_{S'/S}.
$$
Para invertir la relación, es decir, para hallar la velocidad en el vagón, se resta la velocidad del vagón y se obtiene $\vec v_{P/S'}=\vec v_{P/S}-\vec v_{S'/S}$. Si desde el suelo se mide $10{,}5\,\mathrm{m/s}$ y el tren avanza a $12\,\mathrm{m/s}$, la velocidad relativa es $10{,}5-12=-1{,}5\,\mathrm{m/s}$. Una vez fijado el sentido positivo, el signo menos indica que el pasajero camina hacia la parte trasera. Si se intercambia el orden de los dos sistemas de referencia, la velocidad cambia de signo, es decir, $\vec v_{S/S'}=-\vec v_{S'/S}$. Por ejemplo, si el tren se mueve a $+12\,\mathrm{m/s}$ respecto a la estación, la estación se mueve a $-12\,\mathrm{m/s}$ respecto al tren.

La cadena se alarga cuando hay más de dos sistemas de referencia. Un vehículo explorador mide la velocidad de un dron y obtiene $(1,2)\,\mathrm{m/s}$. Los dos números entre paréntesis son las componentes a lo largo de $x$ y de $y$. El vehículo está sobre un puente móvil y se mueve respecto al puente a $(2,-1)\,\mathrm{m/s}$. El puente se traslada respecto al suelo a $(-1,1)\,\mathrm{m/s}$. Con ejes paralelos y concordantes, las componentes se suman eje por eje.
$$
\vec v_{\text{dron/suelo}}=(1+2-1,\;2-1+1)\,\mathrm{m/s}=(2,2)\,\mathrm{m/s}.
$$

La composición galileana utiliza el mismo tiempo en ambos sistemas. Esta hipótesis se cumple con muy buena aproximación para trenes, barcos y objetos de laboratorio, cuyas velocidades son muy inferiores a la velocidad de la luz ($3\cdot10^8\,\mathrm{m/s}$).
:::

## Encuentros y persecuciones

:::teorema{#incontri titolo="Velocidad de acercamiento"}
Dos cuerpos $A$ y $B$ se mueven sobre el mismo eje. Ambos se encuentran cuando tienen la misma coordenada en el mismo instante.
$$
x_A(t)=x_B(t).
$$
Para movimientos uniformes, con $A$ que parte del origen y $B$ que parte a una distancia $d$ por delante de $A$, las ecuaciones de posición son $x_A=v_At$ y $x_B=d+v_Bt$. La **separación con signo** es la diferencia entre las coordenadas.
$$
x_B(t)-x_A(t)=d+(v_B-v_A)t.
$$
Si $d>0$ y $v_A>v_B$, la separación disminuye en $v_A-v_B$ cada segundo. La diferencia $v_A-v_B$ se llama **velocidad de acercamiento**. Al igualar la separación a cero se obtiene $(v_A-v_B)t=d$, por lo que
$$
t=\frac{d}{v_A-v_B}.
$$
El resultado es un tiempo, puesto que se divide una distancia entre una velocidad. Con $d=60\,\mathrm m$, $v_A=8\,\mathrm{m/s}$ y $v_B=5\,\mathrm{m/s}$, la distancia disminuye en $8-5=3\,\mathrm m$ por segundo. Por tanto, se necesitan $\dfrac{60}{3}=20\,\mathrm s$. Al sustituir en las dos ecuaciones de posición se tiene $x_A=8\cdot20=160\,\mathrm m$ y $x_B=60+5\cdot20=160\,\mathrm m$. En la gráfica corresponde al punto $I$ donde se cortan las dos rectas.

La misma fórmula abarca otros casos.
- En el eje orientado de $A$ hacia $B$, si los dos cuerpos se mueven uno hacia el otro se tiene $v_A>0$ y $v_B<0$. En este caso $v_A-v_B=\lvert v_A\rvert+\lvert v_B\rvert$, donde $\lvert v\rvert$ es el valor absoluto, es decir, el número sin signo. Por ejemplo, a $4\,\mathrm{m/s}$ y $3\,\mathrm{m/s}$ en sentidos opuestos, la distancia disminuye en $7\,\mathrm m$ por segundo.
- Si $v_A=v_B$ y la separación inicial es positiva, la distancia permanece constante y no se produce el encuentro.
- Si la solución de la ecuación cumple $t<0$, el punto de intersección de las rectas es anterior al instante inicial elegido, por lo que en el tramo estudiado no se produce el encuentro. Cada ecuación de posición solo describe el movimiento real en el intervalo de tiempo en el que las velocidades son las indicadas, de modo que hay que comparar la solución con ese intervalo.
:::

::grafico{f="8*x;60+5*x" xmin=0 xmax=24 ymin=0 ymax=200 nomi="t (s),x (m)" punti="20,160,pieno,I" legenda="\text{A};\text{B}" titolo="Las rectas se cortan a los 20 s y en la posición 160 m"}

:::esempio{#partenze-differite titolo="Modelo tras una salida retrasada"}
El cuerpo $B$ parte en el instante $t=0$ desde $8\,\mathrm m$ y avanza a $2\,\mathrm{m/s}$. $A$ no parte del origen hasta $t=3\,\mathrm s$ y avanza a $4\,\mathrm{m/s}$. En el instante $t$, el cuerpo $A$ lleva $t-3$ segundos en movimiento, por lo que su ecuación de posición es $x_A=4(t-3)$, válida para $t\geq3\,\mathrm s$. Con las coordenadas en metros y el tiempo en segundos, se igualan las dos ecuaciones.
$$
\begin{aligned}
4(t-3)&=8+2t\\[4pt]
4t-12&=8+2t\\[4pt]
2t&=20\\[4pt]
t&=10\,\mathrm s.
\end{aligned}
$$
El resultado es mayor que $3\,\mathrm s$, por lo que se encuentra en el intervalo en el que es válida la ecuación de $A$. Para $A$, el tiempo en movimiento es $10-3=7\,\mathrm s$ y la coordenada común es $x_B=8+2\cdot10=28\,\mathrm m$.

Se puede repetir el cálculo poniendo el reloj a cero cuando parte $A$. En ese instante, $B$ ya está en $8+2\cdot3=14\,\mathrm m$. La separación disminuye en $4-2=2\,\mathrm m$ por segundo y se anula después de $\dfrac{14}{2}=7\,\mathrm s$ desde el nuevo origen de tiempos, es decir, en $3+7=10\,\mathrm s$ según el reloj inicial. Los dos cálculos dan el mismo instante porque en cada uno las dos ecuaciones de posición usan el mismo instante inicial.
:::

::grafico{f="4*(x-3);8+2*x" xmin=3 xmax=12 ymin=0 ymax=38 nomi="t (s),x (m)" punti="10,28,pieno,I" legenda="\text{A};\text{B}" titolo="Las rectas se muestran a partir del instante en que ambos cuerpos están en movimiento"}

## Cruce de un río

:::osservazione{#moto-fiume titolo="Suma vectorial y deriva"}
Una barca que cruza un río tiene dos sistemas de referencia naturales, el agua, que fluye, y la orilla, que permanece fija. **Aguas abajo** es el sentido en el que fluye la corriente y **aguas arriba** es el opuesto. Se orienta el eje $x$ aguas abajo y el eje $y$ de una orilla a la otra. Se consideran las siguientes velocidades.
- La velocidad del agua respecto a la orilla, $(u,0)$, porque la corriente es paralela a las orillas.
- La velocidad de la barca respecto al agua, con componentes $(v'_x,v'_y)$.
- La velocidad de la barca respecto a la orilla, que según la ley de composición de velocidades es $(u+v'_x,\;v'_y)$.

La componente transversal $v'_y$ determina el tiempo necesario para recorrer la anchura $d$ del río, $t=\dfrac{d}{v'_y}$, porque la corriente no la modifica. La componente paralela a la orilla multiplicada por el mismo tiempo da el desplazamiento aguas abajo (o aguas arriba) entre el punto de partida y el de llegada. Este desplazamiento se llama **deriva**.

Si la barca apunta en dirección perpendicular a las orillas, $(v'_x,v'_y)=(0,v_b)$, donde $v_b$ es la velocidad de la barca respecto al agua. Con $d=40\,\mathrm m$, $v_b=4\,\mathrm{m/s}$ y $u=3\,\mathrm{m/s}$, el tiempo es
$$
t=\frac{d}{v_b}=\frac{40}{4}\,\mathrm s=10\,\mathrm s.
$$
El punto de llegada está $ut=3\cdot10=30\,\mathrm m$ aguas abajo del punto de partida. Las componentes de la velocidad respecto al suelo son $3\,\mathrm{m/s}$ y $4\,\mathrm{m/s}$ y forman los catetos de un triángulo rectángulo, como en la figura. La flecha $u$ es horizontal, la flecha $v'$ es vertical y la velocidad $v$ respecto al suelo es la hipotenusa. Por el teorema de Pitágoras, el **módulo** (la longitud del vector) es
$$
v=\sqrt{3^2+4^2}\,\mathrm{m/s}=\sqrt{25}\,\mathrm{m/s}=5\,\mathrm{m/s}.
$$
Como comprobación, la distancia recorrida a lo largo de la trayectoria rectilínea es $\sqrt{30^2+40^2}=50\,\mathrm m$. Al dividir entre $10\,\mathrm s$ se recupera $5\,\mathrm{m/s}$.
:::

::grafico{vettori="0,0,3,0,u;3,0,3,4,v′;0,0,3,4" etichette="1.24,2.2,v" xmin=-1 xmax=5 ymin=-1 ymax=5 uguale=1 nomi="vₓ (m/s),vᵧ (m/s)" titolo="La corriente solo modifica la componente paralela a las orillas"}

:::esempio{#rotta-attraversamento titolo="Llegada al punto situado justo enfrente"}
Para llegar justo enfrente del punto de partida, la deriva debe ser nula, por lo que la componente de la velocidad respecto al suelo paralela a la orilla debe valer cero, es decir, $u+v'_x=0$. De ello se deduce $v'_x=-u$, lo que significa que la barca apunta en parte aguas arriba. El motor mantiene una **rapidez** $v_b$ respecto al agua (la rapidez es el módulo de la velocidad, sin dirección). Como $v_b$ es la hipotenusa del triángulo de catetos $\lvert v'_x\rvert=u$ y $v'_y$, por el teorema de Pitágoras la componente que permite cruzar el río es
$$
v'_y=\sqrt{v_b^2-u^2}.
$$
La raíz solo es positiva si $v_b>u$, por lo que esta ruta solo es posible con una barca más rápida que la corriente. En el caso límite $v_b=u$, toda la rapidez de la barca se emplea en contrarrestar la corriente y la componente transversal se anula, de modo que la barca permanece en reposo respecto a la orilla.

Con $v_b=5\,\mathrm{m/s}$ y $u=3\,\mathrm{m/s}$ se obtiene $v'_y=\sqrt{25-9}=\sqrt{16}=4\,\mathrm{m/s}$, y un río de anchura $40\,\mathrm m$ se cruza en $\dfrac{40}{4}=10\,\mathrm s$. En la figura, la flecha $v'$ apunta hacia la izquierda y hacia arriba y la suma $v$ es vertical. En cambio, apuntando en dirección perpendicular a las orillas, la misma barca tiene $v'_y=5\,\mathrm{m/s}$ y cruza en $\dfrac{40}{5}=8\,\mathrm s$, con una deriva $3\cdot8=24\,\mathrm m$. La componente transversal nunca supera $v_b$, por lo que la ruta perpendicular da el tiempo de cruce más breve, mientras que la ruta orientada aguas arriba permite llegar justo enfrente. La elección depende de cuál de los dos datos se fije en el problema.
:::

::grafico{vettori="0,0,3,0,u;3,0,0,4,v′;0,0,0,4,v" xmin=-2 xmax=5 ymin=-1 ymax=5 uguale=1 nomi="vₓ (m/s),vᵧ (m/s)" titolo="Apuntar aguas arriba anula la componente de la velocidad respecto al suelo paralela a la orilla"}

## Sistemas de referencia inerciales

:::definizione{#inerziali titolo="Invariancia de la aceleración"}
Un cuerpo está **aislado** cuando no actúan fuerzas sobre él o cuando las fuerzas se compensan. Un **sistema de referencia inercial** es aquel en el que un cuerpo aislado conserva su velocidad (módulo, dirección y sentido), incluido el caso de reposo. Es el sistema en el que se cumple la primera ley de la dinámica. Un sistema de referencia que se traslada a velocidad constante respecto a uno inercial también es inercial.

Esto se debe a que la **aceleración**, es decir, la variación de velocidad dividida entre el tiempo, es la misma en ambos sistemas de referencia. Si $\vec v=\vec v'+\vec u$ y $\vec u$ es constante, al escribir la relación al principio y al final de un intervalo y restar se obtiene
$$
\Delta\vec v=\Delta\vec v'+\Delta\vec u=\Delta\vec v',
$$
porque $\Delta\vec u=\vec 0$. Al dividir entre el mismo tiempo se obtiene la misma aceleración media. Considerando intervalos breves se llega a $\vec a=\vec a'$ para la aceleración instantánea. Una magnitud que tiene el mismo valor en todos los sistemas de referencia se llama **invariante**. La aceleración es, por tanto, invariante para sistemas de referencia en traslación uniforme.

Como la velocidad es un vector, la aceleración también es distinta de cero cuando solo cambia la dirección de la velocidad. Por ejemplo, un origen que recorre una circunferencia con rapidez constante tiene una aceleración dirigida hacia el centro, por lo que un sistema de referencia con ese origen está acelerado aunque sus ejes permanezcan paralelos a los del suelo.

En cambio, la forma de la trayectoria puede cambiar incluso con la misma aceleración. Se deja caer una pelota desde el reposo respecto a un tren que avanza con velocidad constante $u$. Si se desprecia la resistencia del aire, se obtienen las siguientes observaciones.
- Desde el vagón se mide una velocidad horizontal nula y se observa una caída vertical.
- Desde el suelo se mide una componente horizontal $u$, constante, y la misma caída en la vertical, por lo que se observa un arco de parábola.

La pelota conserva la velocidad horizontal que tenía al soltarla, igual a la del tren, por lo que permanece sobre el mismo punto del vagón hasta chocar con el suelo de este. Ambos observadores miden una aceleración vertical $g$ hacia abajo ($g=9{,}8\,\mathrm{m/s^2}$ es la aceleración de la gravedad). En la figura, la pelota parte de $4{,}9\,\mathrm m$ de altura. Con $\dfrac12gt^2=4{,}9\,\mathrm m$, la caída dura $1\,\mathrm s$ y en ese segundo, respecto al suelo, la pelota avanza $6\,\mathrm m$ junto con el vagón.
:::

::grafico{f="4.9-4.9*x^2/36" xmin=0 xmax=7.3 ymin=0 ymax=6 nomi="x (m),y (m)" punti="0,4.9,pieno,P;6,0,pieno,I" titolo="Vista desde el suelo, una pelota que se suelta desde 4,9 m mientras el vagón avanza a 6 m/s describe un arco de parábola con g = 9,8 m/s²"}

:::osservazione{#principio-relativita titolo="Leyes en un mismo laboratorio"}
El **principio de relatividad galileana** establece que las leyes de la mecánica tienen la misma forma en todos los sistemas de referencia inerciales. La segunda ley de la dinámica afirma que, para un cuerpo de masa constante $m$, la suma de las fuerzas es $m\vec a$. Como la aceleración coincide en ambas descripciones, esta ley también es la misma en los dos sistemas de referencia. Por tanto, una medida realizada íntegramente dentro de un vagón cerrado que viaja a velocidad constante, como el tiempo de caída de un objeto entre dos marcas fijas en el vagón, da el mismo resultado que se obtendría en el suelo de la estación con la misma altura. En cambio, una medida que utiliza el mundo exterior, por ejemplo, el tiempo transcurrido entre los pasos por delante de dos señales de la estación, permite obtener la velocidad del tren respecto a la estación.

El mismo razonamiento distingue las magnitudes que cambian de un sistema de referencia a otro de las invariantes. Las velocidades de los distintos cuerpos cambian. La diferencia $\vec v_A-\vec v_B$ se mantiene igual porque a cada velocidad se le suma el mismo valor $\vec u$.
$$
(\vec v_A+\vec u)-(\vec v_B+\vec u)=\vec v_A-\vec v_B.
$$
Por eso dos observadores inerciales calculan la misma velocidad de acercamiento y el mismo tiempo transcurrido hasta el encuentro.
:::

## Sistemas acelerados

:::osservazione{#apparenti titolo="Fuerza aparente en una traslación"}
Se considera una cabina que acelera respecto al suelo manteniendo los ejes paralelos. El origen móvil tiene una aceleración $\vec A$ y el cuerpo tiene una aceleración $\vec a$ respecto al suelo. A partir de la ley de composición de velocidades $\vec v=\vec v'+\vec u$, con $\vec u$ ahora variable, se restan los valores del principio y del final de un intervalo y se divide entre el tiempo. Se obtiene $\vec a=\vec a'+\vec A$, es decir,
$$
\vec a'=\vec a-\vec A.
$$
En el sistema de referencia del suelo, que es inercial, se cumple $\sum\vec F=m\vec a$, donde $\sum\vec F$ (el símbolo $\sum$, «sigma», indica la suma) es la **resultante** de las fuerzas reales, es decir, la suma vectorial de las fuerzas ejercidas por otros cuerpos. Sustituyendo $\vec a=\vec a'+\vec A$ se tiene $\sum\vec F=m\vec a'+m\vec A$, por lo que
$$
m\vec a'=\sum\vec F-m\vec A.
$$
En el balance escrito en la cabina, el término $-m\vec A$ se llama **fuerza aparente**. Ningún cuerpo la ejerce y se añade a las fuerzas reales para tener en cuenta la aceleración de los ejes. Tiene la dirección de $\vec A$ y sentido opuesto. Los signos de sus componentes se obtienen proyectando $-\vec A$ sobre los ejes elegidos. Las fuerzas se miden en **newtons** (símbolo $\mathrm N$). $1\,\mathrm N$ es la fuerza que produce en $1\,\mathrm{kg}$ una aceleración de $1\,\mathrm{m/s^2}$.

Si la cabina acelera hacia la derecha a $1{,}5\,\mathrm{m/s^2}$ y la masa es $2{,}0\,\mathrm{kg}$, tomando como positivo el sentido hacia la derecha, el término aparente es
$$
-mA=-2{,}0\cdot1{,}5\,\mathrm N=-3{,}0\,\mathrm N.
$$
Un cuerpo libre de moverse horizontalmente (sin ninguna fuerza horizontal real) tiene $a=0$ en el sistema de referencia del suelo, por lo que $a'=0-1{,}5=-1{,}5\,\mathrm{m/s^2}$ y en la cabina el cuerpo retrocede. En la figura, la cabina avanza respecto al suelo según la ecuación $\dfrac12\cdot1{,}5\,t^2=0{,}75\,t^2$, mientras que el objeto en reposo respecto al suelo tiene en la cabina la ecuación opuesta, $-0{,}75\,t^2$. En cambio, una persona que permanece en reposo respecto a la cabina tiene $a'=0$. Sobre ella actúa una fuerza horizontal real hacia la derecha, ejercida por ejemplo por el suelo de la cabina, de módulo $mA$. En el balance de la cabina, la fuerza real $+mA$ y el término aparente $-mA$ se compensan.

El mismo balance es válido en la vertical, por ejemplo en un ascensor. Con el sentido positivo hacia arriba, sobre una persona en reposo respecto al ascensor actúan el peso $-mg$ y la fuerza $N$ de la báscula (la **fuerza normal**, perpendicular a la plataforma). Como $a'=0$,
$$
0=N-mg-mA,\qquad N=m(g+A).
$$
Con $m=40\,\mathrm{kg}$, $g$ redondeado a $10\,\mathrm{m/s^2}$ y el ascensor acelerando hacia abajo, $A=-2\,\mathrm{m/s^2}$, la báscula marca $N=40\cdot(10-2)=320\,\mathrm N$, menos que el peso de $400\,\mathrm N$.

La fórmula obtenida aquí se aplica a ejes en traslación pura. Para ejes que giran, el balance requiere otros términos que no se estudian aquí.

En una prueba de laboratorio se deja libre un disco sobre un plano horizontal con rozamiento despreciable. El disco parte de un punto situado sobre una marca en el suelo de la cabina, con la misma velocidad que la cabina. Si la cabina avanza a velocidad constante, el disco permanece sobre la marca. Si la cabina acelera a $0{,}80\,\mathrm{m/s^2}$ hacia la derecha, en la cabina el disco tiene $a'=-0{,}80\,\mathrm{m/s^2}$ y velocidad relativa inicial nula, por lo que su posición respecto a la marca es $x'=-\dfrac12 At^2$. Después de $2{,}0\,\mathrm s$ se obtiene
$$
x'=-\frac12\cdot0{,}80\cdot2{,}0^2\,\mathrm m=-1{,}6\,\mathrm m,
$$
es decir, el disco se encuentra $1{,}6\,\mathrm m$ a la izquierda de la marca.
:::

::grafico{f="0.75*x^2;-0.75*x^2" xmin=0 xmax=4.22 ymin=-15 ymax=15 nomi="t (s),posición (m)" legenda="\text{origen de la cabina respecto al suelo};\text{objeto en la cabina}" titolo="Un objeto libre en reposo respecto al suelo retrocede en el sistema de referencia de la cabina que acelera a 1,5 m/s²"}

:::esempio{#cabina-frenata titolo="Sentido durante un frenado"}
Una cabina avanza hacia la derecha, pero frena con una aceleración $A=-2\,\mathrm{m/s^2}$. La aceleración es negativa porque la velocidad, positiva, disminuye. Con el sentido positivo hacia la derecha, el término aparente sobre una bolsa de $3\,\mathrm{kg}$ es
$$
-mA=-3\cdot(-2)\,\mathrm N=+6\,\mathrm N,
$$
es decir, $6\,\mathrm N$ hacia la derecha. El suelo de la cabina es liso y la bolsa tiene inicialmente la misma velocidad que el vehículo, por lo que, vista desde tierra, ninguna fuerza horizontal la frena y la bolsa sigue a velocidad constante. En la cabina, la bolsa tiene $a'=0-(-2)=+2\,\mathrm{m/s^2}$. Parte del reposo y después de $1\,\mathrm s$ tiene una velocidad relativa $+2\,\mathrm{m/s}$. Su movimiento en la cabina tiene el sentido de la aceleración relativa, que en este caso apunta hacia la parte delantera de la cabina.

El sentido de la velocidad de la cabina y el sentido de su aceleración son, por tanto, dos datos distintos. En la gráfica velocidad-tiempo, el segundo se deduce del signo de la pendiente. En la figura, la recta de la cabina parte de $8\,\mathrm{m/s}$ y desciende en $2\,\mathrm{m/s}$ cada segundo, mientras que la recta de la bolsa se mantiene en $8\,\mathrm{m/s}$. Una velocidad positiva que disminuye da una pendiente negativa y una fuerza aparente positiva.
:::

::grafico{f="8-2*x;8" xmin=0 xmax=3 ymin=0 ymax=10 nomi="t (s),v (m/s)" legenda="\text{cabina};\text{bolsa}" titolo="La velocidad inicial de 8 m/s es un dato de ejemplo. Durante el frenado la bolsa conserva esta velocidad horizontal respecto al suelo."}

## Comparación entre dos descripciones

:::esempio{#confronto-due-descrizioni titolo="Alcance del origen móvil durante un frenado"}
Se considera un origen móvil cuya ecuación de posición es $X(t)=2+3t$ y una partícula cuya ecuación respecto al suelo es $x(t)=6+2t-\dfrac{1}{2}t^2$, con las coordenadas en metros y el tiempo en segundos. Los ejes son paralelos y los relojes marcan el mismo tiempo. La ecuación de la partícula corresponde a un movimiento uniformemente acelerado, $x=x_0+v_0t+\dfrac12at^2$, con $x_0=6\,\mathrm m$, $v_0=2\,\mathrm{m/s}$ y $a=-1\,\mathrm{m/s^2}$.

Al principio, la partícula está por delante del origen a una distancia de $6-2=4\,\mathrm m$. Su velocidad inicial respecto al suelo es positiva, $2\,\mathrm{m/s}$, mientras que la velocidad inicial relativa es $2-3=-1\,\mathrm{m/s}$. Por tanto, respecto al suelo la partícula comienza moviéndose hacia delante, mientras que en el vagón retrocede desde el inicio de la medida.

Para determinar el encuentro se puede igualar $x(t)$ a $X(t)$ o anular la coordenada relativa. Esta vale
$$
x'(t)=x(t)-X(t)=6+2t-\dfrac{1}{2}t^2-2-3t=4-t-\dfrac{1}{2}t^2.
$$
Al imponer $x'=0$ y multiplicar por $-2$ se obtiene la ecuación de segundo grado
$$
t^2+2t-8=0,\qquad t=\frac{-2\pm\sqrt{4+32}}{2}=\frac{-2\pm6}{2},
$$
con raíces $2$ y $-4$ en segundos. El tramo de movimiento considerado comienza en $t=0$, por lo que el encuentro se produce después de $2\,\mathrm s$. Al sustituir en la ecuación del origen móvil se obtiene la coordenada común $2+3\cdot2=8\,\mathrm m$.

La velocidad de la partícula respecto al suelo es $v=2-t$, por lo que en el encuentro vale $2-2=0\,\mathrm{m/s}$. La velocidad relativa es $v'=v-3=-3\,\mathrm{m/s}$. Por tanto, dos cuerpos pueden tener la misma posición en un instante y velocidades distintas, como la puerta que pasa por delante de una señal fija. En las dos ecuaciones de posición, el coeficiente de $t^2$ sigue siendo $-\dfrac{1}{2}$, por lo que la aceleración es $-1\,\mathrm{m/s^2}$ en ambos sistemas de referencia. El cambio de sistema solo ha modificado la ordenada en el origen (de $6$ a $4$) y el coeficiente del término en $t$ (de $2$ a $-1$). En la gráfica, en el punto $I$ coinciden las posiciones y son distintas las pendientes de las dos curvas.
:::

::grafico{f="2+3*x;6+2*x-0.5*x^2" xmin=0 xmax=4 ymin=0 ymax=15 nomi="t (s),x (m)" punti="2,8,pieno,I" legenda="\text{origen móvil};\text{partícula}" titolo="En el encuentro las posiciones coinciden y las pendientes son distintas"}
