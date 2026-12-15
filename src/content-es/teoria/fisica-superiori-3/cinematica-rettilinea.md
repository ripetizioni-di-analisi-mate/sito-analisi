---
titolo: "Cinemática rectilínea"
sommario: "Posición, velocidad y aceleración. Gráficas, ecuaciones del movimiento, frenadas y movimientos por tramos."
---

## Posición y desplazamiento

:::definizione{#posizione titolo="Coordenada e intervalo de tiempo"}
El cuerpo en movimiento se trata como un **punto material**, es decir, como un punto cuya forma y dimensiones se desprecian. El punto se mueve a lo largo de una recta. Para describir el movimiento se fijan tres elementos.

- El **origen** es el punto de la recta desde el que se miden las distancias.
- El **sentido positivo** es el sentido de recorrido en el que aumentan las coordenadas. La recta con el origen y el sentido positivo se llama eje $x$.
- El reloj indica el instante $t$, medido en segundos.

El origen, el sentido y el reloj forman el **sistema de referencia**. La **posición** $x(t)$, que se lee «$x$ de $t$», es la coordenada del punto material en el instante $t$. La coordenada es positiva si el punto está en el lado del sentido positivo respecto al origen y negativa si está en el lado opuesto. Si se desplaza el origen a lo largo del eje sin invertir su sentido, todas las coordenadas cambian en la misma cantidad. En cambio, la diferencia entre dos coordenadas permanece igual.

El símbolo $\Delta$ es la letra griega delta mayúscula e indica la diferencia entre un valor final y uno inicial. Los subíndices $i$ y $f$ significan «inicial» y «final». Entre los instantes $t_i$ y $t_f$, con $t_f>t_i$, se definen dos magnitudes.

- El **desplazamiento** es $\Delta x=x(t_f)-x(t_i)$, es decir, la coordenada final menos la inicial.
- El tiempo transcurrido es $\Delta t=t_f-t_i$.

El signo de $\Delta x$ indica de qué lado de la posición inicial se encuentra el punto al final. Si $\Delta x>0$, el punto termina en el lado del sentido positivo. Si $\Delta x<0$, termina en el lado opuesto. En cambio, la **distancia recorrida** es la suma de las longitudes efectivas de los tramos recorridos, cada una tomada con signo positivo.

Un punto va de $x=2\,\mathrm m$ a $x=9\,\mathrm m$ y luego vuelve a $x=5\,\mathrm m$. El desplazamiento total vale $\Delta x=5\,\mathrm m-2\,\mathrm m=3\,\mathrm m$. La ida mide $9-2=7\,\mathrm m$ y la vuelta $9-5=4\,\mathrm m$, por lo que la distancia recorrida es $7+4=11\,\mathrm m$. En la gráfica de posición frente al tiempo, con el tiempo en el eje horizontal y la posición en el vertical, el punto sube de $2\,\mathrm m$ a $9\,\mathrm m$ en los primeros $2\,\mathrm s$ y luego baja hasta $5\,\mathrm m$ en el instante $4\,\mathrm s$.

Al invertir la orientación del eje, el desplazamiento cambia de signo y lo mismo ocurre con la velocidad y la aceleración. La distancia y la duración no dependen de esta elección. Por eso en los cálculos se fija el sentido al principio y se mantiene hasta interpretar el resultado.
:::

::grafico{curve="t,2+3.5*t,0,2;t,13-2*t,2,4" punti="0,2,pieno;2,9,pieno;4,5,pieno" xmin=-0.2 xmax=4.4 ymin=0 ymax=10 nomi="t (s),x (m)" titolo="A los 2 s cambia el sentido. La distancia recorrida es de 11 m y el desplazamiento final es de 3 m"}

:::esempio{titolo="El mismo movimiento desde dos orígenes"}
Un sensor A registra el paso de un carrito de $x=3\,\mathrm m$ a $x=11\,\mathrm m$ en $4\,\mathrm s$. El sensor B tiene el origen en el punto que para A tiene la coordenada $5\,\mathrm m$ y utiliza el mismo sentido positivo. Por tanto, cada coordenada de B, indicada con la prima $x'$, es la de A menos $5\,\mathrm m$. En el sistema de referencia de B, el carrito va de $x'=3-5=-2\,\mathrm m$ a $x'=11-5=6\,\mathrm m$. Las coordenadas de los dos extremos cambian en $-5\,\mathrm m$ cada una. En cambio, al restar la coordenada inicial de la final se obtiene el mismo desplazamiento para los dos sensores.
$$
\Delta x=11\,\mathrm m-3\,\mathrm m=8\,\mathrm m,\qquad
\Delta x'=6\,\mathrm m-(-2\,\mathrm m)=8\,\mathrm m.
$$
Por tanto, la velocidad media, es decir, el desplazamiento dividido entre el tiempo transcurrido, es $\dfrac{8\,\mathrm m}{4\,\mathrm s}=2\,\mathrm{m/s}$ para ambos. Si B orienta su eje en sentido opuesto, cada coordenada pasa a ser $x'=5\,\mathrm m-x$ y se obtienen $x'_i=2\,\mathrm m$ y $x'_f=-6\,\mathrm m$. La velocidad media pasa a ser $\dfrac{-6-2}{4}\,\mathrm{m/s}=-2\,\mathrm{m/s}$ y describe el mismo movimiento con el convenio de signos del sensor B. En la gráfica, las tres rectas representan la ecuación del movimiento según A ($x_A$), según B con el mismo sentido ($x_B^{(+)}$) y según B con el sentido opuesto ($x_B^{(-)}$).

::grafico{curve="t,3+2*t,0,4;t,-2+2*t,0,4;t,2-2*t,0,4" legenda="x_A;x_B^{(+)};x_B^{(-)}" punti="0,3,pieno;0,-2,pieno;0,2,pieno;4,11,pieno;4,6,pieno;4,-6,pieno" xmin=0 xmax=4.55 ymin=-8 ymax=12 nomi="t (s),x (m)" titolo="Las tres rectas describen un solo movimiento. Al invertir el eje se invierte el signo de la pendiente."}
:::

## Velocidad media e instantánea

:::definizione{#velocita titolo="Variación de la posición"}
La **velocidad media** entre dos instantes es el desplazamiento dividido entre el tiempo transcurrido.
$$
v_m=\frac{\Delta x}{\Delta t}
$$
Se mide en metros por segundo, $\mathrm{m/s}$. En una gráfica de posición frente al tiempo, la velocidad media es la pendiente del segmento que une los dos puntos registrados. La **pendiente** de un segmento es el cociente entre la variación de la coordenada vertical y la variación de la horizontal, en este caso $\dfrac{\Delta x}{\Delta t}$. La recta que pasa por dos puntos de una gráfica se llama **secante**.

La **rapidez media** es la distancia recorrida dividida entre el tiempo transcurrido, por lo que nunca es negativa. En un recorrido de ida y vuelta, la velocidad media es cero porque el desplazamiento es cero, mientras que la rapidez media es positiva. En el movimiento de $2\,\mathrm m$ a $9\,\mathrm m$ y de vuelta a $5\,\mathrm m$, que ha durado $4\,\mathrm s$, la velocidad media vale $\dfrac{3}{4}\,\mathrm{m/s}=0{,}75\,\mathrm{m/s}$ y la rapidez media vale $\dfrac{11}{4}\,\mathrm{m/s}=2{,}75\,\mathrm{m/s}$.

La **velocidad instantánea** $v$ es la velocidad en un instante determinado, como la que indica el velocímetro. Se obtiene calculando la velocidad media en intervalos cada vez más pequeños alrededor del instante estudiado, cuando esos valores se aproximan a un único número. La velocidad instantánea es positiva si el punto se mueve en el sentido positivo y negativa en el sentido opuesto. Su valor sin signo se llama **módulo** de la velocidad o **rapidez**.

Geométricamente, la velocidad instantánea es la pendiente de la **tangente** a la gráfica de $x(t)$ en ese instante, es decir, de la recta que pasa por ese punto de la gráfica con la misma inclinación que la gráfica. Si la gráfica tiene un punto anguloso, es decir, un punto donde forma un ángulo, las pendientes de los tramos de la izquierda y de la derecha pueden ser distintas. Un **modelo** es una descripción simplificada del movimiento. Un modelo con un punto anguloso describe bien las posiciones antes y después de una maniobra rápida, pero no asigna una velocidad única al instante ideal del cambio.

Se considera $x(t)=2t^2$, con $x$ en metros y $t$ en segundos. Para evaluar la pendiente en $t=1\,\mathrm s$ se calcula la velocidad media entre el instante $1$ y el instante $1+h$, donde $h$ es una duración pequeña.
$$
\frac{x(1+h)-x(1)}{h}
=\frac{2(1+h)^2-2}{h}
=\frac{2+4h+2h^2-2}{h}
=\frac{4h+2h^2}{h}=4+2h.
$$
En el último paso se divide entre $h$ y la división es posible porque $h$ es pequeño pero distinto de cero. Cuando $h$ está cada vez más cerca de cero, el cociente $4+2h$ se aproxima a $4$, por lo que la velocidad instantánea en $1\,\mathrm s$ vale $4\,\mathrm{m/s}$. La gráfica muestra la parábola $x=2t^2$ y su tangente en el punto de coordenadas $1\,\mathrm s$ y $2\,\mathrm m$.
:::

::grafico{f="2*x^2;4*x-2" punti="1,2,pieno" xmin=0 xmax=2 ymin=0 ymax=8.5 nomi="t (s),x (m)" titolo="La tangente en el punto con t igual a 1 s tiene una pendiente de 4 m/s"}

:::esempio{titolo="Estimación de la velocidad a partir de un muestreo"}
Un sensor que registra la posición solo en algunos instantes realiza un **muestreo**. El sensor registra posiciones de $4\,\mathrm m$, $9\,\mathrm m$ y $16\,\mathrm m$ en los tiempos $2\,\mathrm s$, $3\,\mathrm s$ y $4\,\mathrm s$.

- La pendiente del tramo anterior a $3\,\mathrm s$ vale $\dfrac{9-4}{3-2}\,\mathrm{m/s}=5\,\mathrm{m/s}$.
- La pendiente del tramo siguiente vale $\dfrac{16-9}{4-3}\,\mathrm{m/s}=7\,\mathrm{m/s}$.
- Los dos puntos de los extremos dan la estimación centrada en el instante $3\,\mathrm s$, que vale $\dfrac{16-4}{4-2}\,\mathrm{m/s}=6\,\mathrm{m/s}$.

En el modelo con aceleración constante, la velocidad cambia linealmente, es decir, en cantidades iguales durante tiempos iguales. Por tanto, la velocidad media en el intervalo coincide con la velocidad en el instante central. En la gráfica esto se observa porque la secante que pasa por los puntos en $2\,\mathrm s$ y $4\,\mathrm s$ es paralela a la tangente en $3\,\mathrm s$. Para un movimiento cualquiera, el muestreo por sí solo proporciona únicamente velocidades medias. Una parada o un cambio de sentido entre dos lecturas podría no aparecer en los datos. Para determinar la fiabilidad de la estimación de la velocidad instantánea se necesitan medidas más próximas en el tiempo o un modelo del movimiento.

Otro fotograma, en $t=3{,}5\,\mathrm s$, da la posición $12{,}4\,\mathrm m$ con una **incertidumbre** de $0{,}2\,\mathrm m$. La incertidumbre indica que la posición verdadera está entre $12{,}4-0{,}2=12{,}2\,\mathrm m$ y $12{,}4+0{,}2=12{,}6\,\mathrm m$.

- El modelo $x=t^2$ predice $3{,}5^2=12{,}25\,\mathrm m$.
- La **interpolación** lineal, es decir, el segmento que une los datos en $3\,\mathrm s$ y en $4\,\mathrm s$, predice en la mitad del intervalo $\dfrac{9+16}{2}\,\mathrm m=12{,}5\,\mathrm m$.

Ambas predicciones están dentro del intervalo indicado, por lo que las dos son **compatibles** con la medición. El fotograma adicional reduce la separación temporal entre las lecturas, pero su precisión aún permite que ambos modelos sean compatibles en este breve intervalo.

Si cada lectura en los extremos, en $2\,\mathrm s$ y $4\,\mathrm s$, tiene un error máximo de posición de $0{,}2\,\mathrm m$, el desplazamiento estimado puede tener un error máximo de $0{,}2+0{,}2=0{,}4\,\mathrm m$. El mayor efecto se produce con una lectura por exceso y la otra por defecto. Por tanto, en $2\,\mathrm s$ el error en la velocidad media puede alcanzar $\dfrac{0{,}4}{2}\,\mathrm{m/s}=0{,}2\,\mathrm{m/s}$. Un error de cero, es decir, un desplazamiento del cero del instrumento que añade la misma cantidad a todas las lecturas, se elimina en la diferencia. La incertidumbre calculada corresponde a la medida de la velocidad media. Para identificarla con la velocidad instantánea en $3\,\mathrm s$ también se necesita el modelo.

::grafico{f="x^2" curve="t,6*t-8,2,4;t,6*t-9,2.3,3.88" legenda="\text{Movimiento};\text{Secante};\text{Tangente}" punti="2,4,pieno;3,9,pieno;4,16,pieno" segmenti="3,3,3,9" xmin=1.8 xmax=4.3 ymin=2 ymax=18.5 nomi="t (s),x (m)" titolo="La secante por los extremos es paralela a la tangente en el instante central."}
:::

## Movimiento uniforme

:::teorema{#uniforme titolo="Ecuación de posición a velocidad constante"}
Un movimiento es **uniforme** cuando la velocidad es constante. A velocidad constante, intervalos de tiempo iguales producen desplazamientos iguales. Si $x_0$ es la posición en el instante $t_0$, durante el tiempo $t-t_0$ el punto se desplaza $v(t-t_0)$, por lo que
$$
x(t)=x_0+v(t-t_0).
$$
Esta fórmula se llama **ecuación de posición** porque da la posición en cada instante. Por ejemplo, con $x_0=9\,\mathrm m$ en $t_0=3\,\mathrm s$ y $v=2\,\mathrm{m/s}$, en el instante $8\,\mathrm s$ se tiene $x=9+2\cdot(8-3)=19\,\mathrm m$.

En la gráfica de $x$ en función de $t$, la ecuación de posición corresponde a una recta de pendiente $v$. Con velocidad negativa, la recta desciende porque la coordenada disminuye. Una recta paralela al eje del tiempo tiene pendiente cero y representa el reposo. La **ordenada en el origen** es el valor de $x$ para $t=0$ y coincide con $x_0$ solo si $t_0=0$. En el ejemplo anterior, $x(t)=9+2(t-3)=3+2t$, por lo que la ordenada en el origen vale $3\,\mathrm m$ y no coincide con $x_0=9\,\mathrm m$.

Dos puntos se encuentran cuando tienen la misma posición en el mismo instante. Para determinar el encuentro se escriben ambas ecuaciones de posición en el mismo sistema de referencia y con el mismo reloj. Después se igualan las coordenadas. Las ecuaciones $x_A(t)=4+3t$ y $x_B(t)=22-t$ están escritas en **unidades del SI**, es decir, en las unidades del Sistema Internacional, con $x$ en metros y $t$ en segundos.
$$
4+3t=22-t\ \Longrightarrow\ 4t=18\ \Longrightarrow\ t=\frac{18}{4}\,\mathrm s=4{,}5\,\mathrm s.
$$
Al sustituir este instante en ambas ecuaciones se obtiene $x_A=4+3\cdot4{,}5=17{,}5\,\mathrm m$ y $x_B=22-4{,}5=17{,}5\,\mathrm m$. La comprobación evita confundir un encuentro con dos pasos por la misma posición en tiempos diferentes. El mismo instante se obtiene a partir de la distancia entre los dos puntos. Al principio vale $22-4=18\,\mathrm m$ y, como los puntos se acercan entre sí, disminuye cada segundo en $3+1=4\,\mathrm m$, es decir, en la suma de las dos rapideces. En la gráfica, el encuentro es el punto donde las dos rectas se cortan.
:::

::grafico{f="4+3*x;22-x" punti="4.5,17.5,pieno" xmin=0 xmax=6 ymin=0 ymax=26 nomi="t (s),x (m)" titolo="La intersección indica la misma posición en el mismo instante"}

:::osservazione{#moto-a-tratti titolo="Tramos sucesivos"}
Si el movimiento tiene varios tramos, cada uno tiene su propia duración y sus propios datos iniciales. El segundo tramo parte de la posición alcanzada en el primero. Un punto parte de $x=0$.

- Durante tres segundos a $4\,\mathrm{m/s}$ se desplaza $4\cdot3=12\,\mathrm m$.
- En los dos segundos siguientes, con velocidad $-2\,\mathrm{m/s}$, el desplazamiento es $(-2)\cdot2=-4\,\mathrm m$.

El desplazamiento total es $12-4=8\,\mathrm m$ en $5\,\mathrm s$, de modo que la velocidad media es $\dfrac{8}{5}\,\mathrm{m/s}=1{,}6\,\mathrm{m/s}$. En cambio, la media aritmética de las dos velocidades vale $\dfrac{4+(-2)}{2}\,\mathrm{m/s}=1\,\mathrm{m/s}$ porque les asigna el mismo peso, aunque se mantengan durante tiempos distintos.

Cuando la ecuación de posición de un tramo utiliza el tiempo medido desde el cambio de tramo, el segundo tramo comienza con $t-t_1$, donde $t_1$ es el instante del cambio. En el movimiento que se acaba de describir, $t_1=3\,\mathrm s$ y el segundo tramo tiene la ecuación $x=12-2(t-3)$, que en $t=5\,\mathrm s$ da $8\,\mathrm m$. La ecuación de un solo tramo se llama **rama**. Una solución obtenida con una rama representa un suceso solo si el tiempo calculado pertenece al intervalo de esa rama.
:::

:::esempio{titolo="Duraciones distintas para distancias iguales"}
Una ciclista recorre $600\,\mathrm m$ a $6\,\mathrm{m/s}$ y luego otros $600\,\mathrm m$ en el mismo sentido a $3\,\mathrm{m/s}$. En el primer tramo tarda $\dfrac{600}{6}\,\mathrm s=100\,\mathrm s$ y en el segundo $\dfrac{600}{3}\,\mathrm s=200\,\mathrm s$. En total recorre $1200\,\mathrm m$ en $300\,\mathrm s$, por lo que la velocidad media vale $\dfrac{1200}{300}\,\mathrm{m/s}=4\,\mathrm{m/s}$. La media aritmética de las dos velocidades sería $\dfrac{6+3}{2}\,\mathrm{m/s}=4{,}5\,\mathrm{m/s}$ y correspondería a tramos recorridos durante tiempos iguales. A igual distancia, el tramo más lento ocupa más tiempo y tiene más peso en la media. Si la ciclista recorriera el segundo tramo en sentido opuesto, volvería al punto de partida después de $300\,\mathrm s$. La rapidez media seguiría siendo $4\,\mathrm{m/s}$, mientras que la velocidad media sería cero.
:::

:::esempio{titolo="Un encuentro durante una parada"}
El carrito A parte de $2\,\mathrm m$ y avanza a $4\,\mathrm{m/s}$ hasta $3\,\mathrm s$, cuando alcanza $2+4\cdot3=14\,\mathrm m$. Permanece en reposo hasta $6\,\mathrm s$ y después vuelve hacia atrás a $-2\,\mathrm{m/s}$. El carrito B sigue $x_B(t)=26-3t$ en unidades del SI. Las ecuaciones de A forman tres ramas.

- En la ida, para $0\leq t\leq3$, se cumple $x_A=2+4t$.
- En la parada, para $3\leq t\leq6$, se cumple $x_A=14$.
- En la vuelta, para $t\geq6$, se cumple $x_A=14-2(t-6)=26-2t$.

Se iguala $x_B$ a cada rama y se comprueba el intervalo.

- En la ida, $2+4t=26-3t$ da $7t=24$, es decir, $t=\dfrac{24}{7}\,\mathrm s\simeq3{,}4\,\mathrm s$. El instante supera la duración del primer tramo de A, por lo que los dos carritos no se encuentran en ese tramo.
- En la parada, $14=26-3t$ da $3t=12$, es decir, $t=4\,\mathrm s$, que pertenece al intervalo de la parada.
- En la vuelta, $26-2t=26-3t$ da $t=0$, que queda fuera de la rama.

El único encuentro se produce a los cuatro segundos, con A detenido en $14\,\mathrm m$. Comprobar cada intervalo permite descartar también el aparente segundo encuentro obtenido al prolongar la recta de la vuelta. En la gráfica, la ecuación de A incluye el tramo horizontal de la parada y el punto I es el encuentro.

::grafico{f="2+4*x-2*((x-3)+abs(x-3))-((x-6)+abs(x-6));26-3*x" legenda="x_A;x_B" punti="3,14,pieno;4,14,pieno;6,14,pieno" segmenti="4,0,4,14" etichette="4.12,14.97,I" xmin=0 xmax=8.4 ymin=0 ymax=26.9 nomi="t (s),x (m)" titolo="A se detiene a los 3 s y vuelve a ponerse en marcha a los 6 s. La intersección I se produce a los 4 s, durante la parada."}
:::

## Aceleración

:::definizione{#accelerazione titolo="Variación de la velocidad"}
La **aceleración media** en el intervalo es la variación de velocidad dividida entre el tiempo transcurrido.
$$
a_m=\frac{v_f-v_i}{t_f-t_i}
$$
Su unidad es $\mathrm{m/s^2}$, que se lee «metros por segundo al cuadrado». Una aceleración de $2\,\mathrm{m/s^2}$ indica que la velocidad cambia en $2\,\mathrm{m/s}$ cada segundo. La **aceleración instantánea** $a$ es la pendiente de la tangente a la gráfica de velocidad frente al tiempo, con el tiempo en el eje horizontal y la velocidad en el vertical. Al pasar de $v_i=4\,\mathrm{m/s}$ a $v_f=-2\,\mathrm{m/s}$ en $3\,\mathrm s$ se obtiene
$$
a_m=\frac{-2-4}{3}\,\mathrm{m/s^2}=\frac{-6}{3}\,\mathrm{m/s^2}=-2\,\mathrm{m/s^2}.
$$
Si la velocidad es continua, es decir, si cambia sin saltos, pasa por cero dentro del intervalo porque va de un valor positivo a uno negativo. Sin embargo, el valor final no especifica en qué instante pasa por cero.

El signo de la aceleración describe cómo cambia la velocidad orientada, es decir, la velocidad con su signo.

- Si $v$ y $a$ tienen el mismo signo, el módulo de $v$ aumenta.
- Si tienen signos opuestos, el módulo disminuye y el cuerpo va más despacio. Una aceleración de sentido opuesto a la velocidad se llama **deceleración**. En los problemas de frenado se representa su módulo por $d$ y, con el eje en el sentido del movimiento, la aceleración vale $a=-d$.

Con $v<0$ y $a<0$, el punto aumenta su rapidez al moverse en sentido negativo. Por ejemplo, la velocidad puede pasar de $-3\,\mathrm{m/s}$ a $-9\,\mathrm{m/s}$. Un instante con $v=0$ puede corresponder a un cambio de sentido con aceleración no nula. En la gráfica de $v=4-2t$ la velocidad se anula en $2\,\mathrm s$, mientras que la aceleración vale siempre $-2\,\mathrm{m/s^2}$.
:::

::grafico{f="4-2*x" punti="2,0,pieno;3,-2,pieno" xmin=0 xmax=3.3 ymin=-3 ymax=5 nomi="t (s),v (m/s)" titolo="Antes de los 2 s la rapidez disminuye. Después aumenta en el sentido negativo"}

:::esempio{titolo="Aceleración constante a partir de tres posiciones"}
Para un carrito se cumple $x(0)=0\,\mathrm m$. Dos fotografías tomadas al cabo de $1\,\mathrm s$ y $2\,\mathrm s$ dan las posiciones $7\,\mathrm m$ y $20\,\mathrm m$.

- Los dos desplazamientos de un segundo valen $7-0=7\,\mathrm m$ y $20-7=13\,\mathrm m$, por lo que las velocidades medias son $7\,\mathrm{m/s}$ y $13\,\mathrm{m/s}$.
- Si la aceleración es constante, estas son las velocidades en los instantes centrales $0{,}5\,\mathrm s$ y $1{,}5\,\mathrm s$.
- La velocidad aumenta en $13-7=6\,\mathrm{m/s}$ durante $1\,\mathrm s$, por lo que $a=6\,\mathrm{m/s^2}$.
- Al retroceder medio segundo hasta $t=0$ se restan $6\cdot0{,}5=3\,\mathrm{m/s}$ y se obtiene $v_0=7-3=4\,\mathrm{m/s}$.

Con estos datos, la ecuación de posición, deducida en la sección sobre el movimiento uniformemente acelerado, es $x(t)=4t+3t^2$ en unidades del SI. Reproduce ambas fotografías porque $x(1)=4+3=7\,\mathrm m$ y $x(2)=8+12=20\,\mathrm m$. Una cuarta fotografía permitiría comprobar la validez del modelo en un nuevo intervalo.

Supongamos que la cuarta foto en $t=3\,\mathrm s$ da $38{,}7\,\mathrm m$ con una incertidumbre de $0{,}1\,\mathrm m$. En esta comprobación se toman como referencia para el modelo las lecturas anteriores, consideradas exactas.

| $t$ (s) | $x$ medida (m) | $x$ prevista (m) |
| ---: | ---: | ---: |
| 0 | 0 | 0 |
| 1 | 7 | 7 |
| 2 | 20 | 20 |
| 3 | $38{,}7\pm0{,}1$ | 39 |

El modelo predice $4\cdot3+3\cdot3^2=12+27=39\,\mathrm m$ para la nueva medida. La **desviación**, es decir, la diferencia entre el valor previsto y el valor medido, es $39-38{,}7=0{,}3\,\mathrm m$. Supera la incertidumbre declarada, por lo que $39\,\mathrm m$ queda fuera del intervalo entre $38{,}6\,\mathrm m$ y $38{,}8\,\mathrm m$. Si los instantes son correctos, la cuarta foto es incompatible con la **extrapolación**, es decir, con el uso del modelo fuera del intervalo de los datos de los que se ha obtenido. Al comprobar los relojes y añadir otras medidas se puede distinguir un error de tiempo de una variación de la aceleración. La gráfica amplía la zona próxima a $3\,\mathrm s$, con la lectura de $38{,}7\,\mathrm m$, su barra de incertidumbre y el valor previsto de $39\,\mathrm m$ indicado por el círculo vacío.

::grafico{f="4*x+3*x^2" legenda="x=4t+3t^2" punti="3,38.7,pieno;3,39,vuoto" linee="3,38.6 3,38.8;2.994,38.6 3.006,38.6;2.994,38.8 3.006,38.8" etichette="3.012,38.72,38,7 m;2.964,39.09,39 m" xmin=2.93 xmax=3.07 ymin=37.5 ymax=40.6 nomi="t (s),x (m)" titolo="Cerca de los 3 s, el modelo pasa por encima de la barra de incertidumbre de la cuarta lectura."}
:::

## Leyes del movimiento uniformemente acelerado

:::teorema{#uniformemente-accelerato titolo="Posición y velocidad con aceleración constante"}
Un movimiento con aceleración constante se llama **uniformemente acelerado**. Con $t$ medido desde el comienzo del tramo y con $x_0$ y $v_0$ como posición y velocidad en el instante $t=0$, se cumplen
$$
v=v_0+at,\qquad x=x_0+v_0t+\tfrac12at^2,\qquad
v^2=v_0^2+2a(x-x_0).
$$
La primera relación expresa el incremento de velocidad, que en $t$ segundos es $at$.

Para la segunda se observa que la velocidad varía linealmente, por lo que su valor medio es $\dfrac{v_0+v}{2}$. El desplazamiento es la velocidad media multiplicada por $t$. Al sustituir $v=v_0+at$ se obtiene
$$
x-x_0=\frac{v_0+v}{2}\,t=\frac{v_0+v_0+at}{2}\,t=v_0t+\tfrac12at^2.
$$
Para la tercera se multiplican miembro a miembro la primera relación, escrita como $v-v_0=at$, y el factor $v+v_0$. El primer miembro pasa a ser $v^2-v_0^2$ porque el producto de una suma por una diferencia es la diferencia de los cuadrados. En el segundo miembro aparece $(v+v_0)t$, que según la segunda relación vale $2(x-x_0)$.
$$
v^2-v_0^2=a\,(v+v_0)\,t=2a(x-x_0).
$$
Esta relación no contiene el tiempo y se llama ecuación sin tiempo.

En la última ecuación aparece $v^2$. Una raíz cuadrada determina el módulo, pero no el signo. Por ejemplo, $v^2=25\,\mathrm{m^2/s^2}$ se cumple tanto para $v=5\,\mathrm{m/s}$ como para $v=-5\,\mathrm{m/s}$. Un cuerpo lanzado hacia arriba pasa por la misma altura al subir y al bajar. Para distinguir los dos sucesos se necesita el tiempo u otra información sobre el sentido.

Para una frenada de $v_0=20\,\mathrm{m/s}$ a $v=0$, con aceleración $-5\,\mathrm{m/s^2}$, se realizan los dos cálculos siguientes.

- De la primera relación se obtiene $0=20-5t$, por lo que el tiempo de frenado es $t=4\,\mathrm s$.
- De la ecuación sin tiempo se obtiene $0=20^2+2\cdot(-5)\cdot(x-x_0)$, por lo que la distancia de frenado es $x-x_0=\dfrac{400}{10}\,\mathrm m=40\,\mathrm m$.

El **tiempo de reacción** es el que transcurre entre el momento en que el conductor ve el obstáculo y el inicio de la frenada. Si dura un segundo, durante ese tiempo el vehículo se mueve a velocidad constante y recorre otros $20\cdot1=20\,\mathrm m$. Después de la detención, si el vehículo permanece inmóvil, el modelo de frenado debe sustituirse por el tramo en reposo, con $v=0$. En la gráfica de velocidad frente al tiempo, el rectángulo corresponde al tiempo de reacción y el triángulo a la frenada.
:::

::grafico{curve="t,20,0,1;t,25-5*t,1,5" area="20;0;0;1|25-5*x;0;1;5" segmenti="1,0,1,20;5,0,6,0" punti="1,20,pieno;5,0,pieno" xmin=0 xmax=6.2 ymin=-0.5 ymax=24 nomi="t (s),v (m/s)" titolo="Antes de la frenada está el rectángulo del tiempo de reacción. El triángulo representa la frenada"}

:::esempio{titolo="Dos pasos por la misma altura"}
Una pelota sale del suelo con una velocidad $15\,\mathrm{m/s}$ hacia arriba. El símbolo $g$ indica el módulo de la aceleración de la gravedad, que cerca del suelo vale aproximadamente $9{,}81\,\mathrm{m/s^2}$. Aquí se utiliza $g=10\,\mathrm{m/s^2}$. Con el eje hacia arriba, la aceleración es $a=-10\,\mathrm{m/s^2}$, por lo que la altura en metros es $x(t)=15t-5t^2$ cuando el tiempo se expresa en segundos. Para saber cuándo alcanza $10\,\mathrm m$ se resuelve la ecuación, que en el segundo paso se divide entre $-5$.
$$
15t-5t^2=10,\qquad t^2-3t+2=0,\qquad (t-1)(t-2)=0.
$$
Los dos pasos se producen en $t=1\,\mathrm s$ y $t=2\,\mathrm s$. A partir de la ecuación de la velocidad $v(t)=15-10t$ se obtienen, respectivamente, $5\,\mathrm{m/s}$ hacia arriba y $-5\,\mathrm{m/s}$ en el sentido elegido. A la misma altura, los módulos son iguales, mientras que la pendiente de la curva cambia de signo, positiva en P y negativa en Q. La altura máxima A se alcanza cuando $v=0$, es decir, en $t=1{,}5\,\mathrm s$, y vale $15\cdot1{,}5-5\cdot1{,}5^2=11{,}25\,\mathrm m$. El instante $1{,}5\,\mathrm s$ está a medio camino entre los dos pasos porque la parábola es simétrica respecto al instante de altura máxima. Si se intercepta la pelota en el primer paso, el modelo de vuelo termina ahí y la segunda raíz solo describe la trayectoria que habría seguido sin la interceptación.

::grafico{curve="t,15*t-5*t^2,0,3" punti="1,10,pieno;2,10,pieno;1.5,11.25,pieno" segmenti="1,0,1,10;2,0,2,10;1,10,2,10" etichette="0.81,10.53,P;2.16,10.05,Q;1.52,11.8,A" xmin=0 xmax=3.32 ymin=0 ymax=12.8 nomi="t (s),x (m)" titolo="La altura es la misma en P y Q. La tangente sube en P y baja en Q."}
:::

## Lectura de gráficas y caída libre

:::osservazione{#grafici-caduta titolo="Pendientes y áreas"}
En la gráfica de velocidad frente al tiempo, el **área con signo** entre la curva y el eje del tiempo da el desplazamiento. El área por encima del eje, donde $v>0$, es positiva y la que queda por debajo del eje, donde $v<0$, es negativa. El motivo se aprecia en un tramo a velocidad constante, donde el desplazamiento $v\,\Delta t$ es el área del rectángulo de base $\Delta t$ y altura $v$. Para obtener la distancia recorrida se suman los valores absolutos de las áreas.

Si $v$ disminuye linealmente de $4$ a $-2\,\mathrm{m/s}$ en $3\,\mathrm s$, pierde $2\,\mathrm{m/s}$ cada segundo y, por tanto, pasa por cero en $2\,\mathrm s$.

- El triángulo positivo tiene un área de $\tfrac12\cdot2\cdot4=4\,\mathrm m$.
- El triángulo negativo tiene un área de $\tfrac12\cdot1\cdot(-2)=-1\,\mathrm m$.

El desplazamiento vale $4-1=3\,\mathrm m$ y la distancia $4+1=5\,\mathrm m$.

Cerca del suelo y despreciando la resistencia del aire, un cuerpo en **caída libre** acelera hacia abajo con un módulo $g$, que vale aproximadamente $9{,}81\,\mathrm{m/s^2}$ y en los cálculos se redondea a veces a $10\,\mathrm{m/s^2}$. Si el eje, representado por $y$, apunta hacia arriba, $a=-g$. Para un cuerpo que se suelta desde el reposo a una altura $h$, se toma $y(0)=h$ y $v_0=0$, por lo que $y(t)=h-\tfrac12gt^2$. En el suelo la altura es cero.
$$
0=h-\tfrac12gt^2\ \Longrightarrow\ t^2=\frac{2h}{g}\ \Longrightarrow\ t=\sqrt{\frac{2h}{g}}
$$
Se elige la raíz positiva porque el tiempo transcurrido desde que se suelta el cuerpo es positivo. Con $h=20\,\mathrm m$ y $g=10\,\mathrm{m/s^2}$ se obtiene $t=\sqrt{4}\,\mathrm s=2\,\mathrm s$. El modelo es válido hasta el contacto con el suelo.

Dos objetos que se dejan caer desde la misma altura con las mismas condiciones iniciales llegan juntos según el modelo porque la ecuación $y=h-\tfrac12gt^2$ no contiene la masa. Si uno parte un segundo después, al soltar el segundo el primero ya tiene una velocidad de módulo $g\cdot1\,\mathrm s$, aproximadamente $10\,\mathrm{m/s}$, y ya ha descendido unos $5\,\mathrm m$. A partir de ese momento, los dos tienen la misma aceleración, por lo que la diferencia entre sus velocidades, es decir, la **velocidad relativa**, permanece constante y la distancia entre ellos sigue aumentando. Comparar solo las aceleraciones no basta para concluir que la separación permanezca constante.
:::

:::esempio{titolo="Área con signo cuando se invierte la velocidad"}
Sobre una guía, la velocidad varía linealmente de $6\,\mathrm{m/s}$ a $-2\,\mathrm{m/s}$ en $4\,\mathrm s$. La variación es $-8\,\mathrm{m/s}$ en $4\,\mathrm s$, por lo que la velocidad pierde $2\,\mathrm{m/s}$ cada segundo y se anula a los tres segundos.

- El triángulo por encima del eje tiene base $3\,\mathrm s$ y altura $6\,\mathrm{m/s}$, lo que corresponde a un desplazamiento de $\tfrac12\cdot3\cdot6=9\,\mathrm m$.
- El triángulo por debajo del eje tiene base $1\,\mathrm s$ y una altura de módulo $2\,\mathrm{m/s}$, lo que corresponde a un desplazamiento de $-\tfrac12\cdot1\cdot2=-1\,\mathrm m$.

El desplazamiento total vale $9-1=8\,\mathrm m$ y la distancia recorrida $9+1=10\,\mathrm m$. También se obtiene $8\,\mathrm m$ multiplicando la media de las velocidades inicial y final, $\dfrac{6+(-2)}{2}\,\mathrm{m/s}=2\,\mathrm{m/s}$, por la duración de $4\,\mathrm s$, ya que la variación es lineal. En cambio, para obtener la distancia hay que dividir el cálculo en el punto donde se anula la velocidad.

El área da la posición final cuando se conoce la coordenada inicial. Si el punto parte de $x(0)=2\,\mathrm m$, termina en $2+8=10\,\mathrm m$. En el cambio de sentido, la coordenada es $2+9=11\,\mathrm m$ porque hasta ese instante se ha acumulado solo el triángulo positivo. Por tanto, la posición alcanza un máximo en $t=3\,\mathrm s$ con la aceleración aún constante.

::grafico{curve="t,6-2*t,0,4" area="6-2*x;0;0;3|0;6-2*x;3;4" punti="0,6,pieno;3,0,pieno;4,-2,pieno" segmenti="4,0,4,-2" etichette="0.91,1.25,+9 m;3.42,-0.38,−1 m" xmin=0 xmax=4.23 ymin=-3 ymax=7 nomi="t (s),v (m/s)" titolo="Los dos triángulos contribuyen al desplazamiento con 9 m y −1 m."}
:::
