---
titolo: Posición, desplazamiento y movimiento rectilíneo uniforme
sommario: Describir el movimiento a lo largo de una recta mediante posiciones, instantes, velocidades, ecuaciones horarias y gráficas, y resolver problemas sobre el encuentro de dos objetos.
---

## El sistema de referencia

:::definizione{#riferimento titolo="Sistema de referencia"}
Para describir el movimiento de un objeto, hay que especificar respecto de qué se miden sus posiciones. Un pasajero sentado está en reposo respecto del asiento del autobús. Respecto de la carretera, el pasajero se mueve con el autobús.

Un **sistema de referencia** reúne las elecciones necesarias para especificar posiciones y medir el tiempo. Para un movimiento a lo largo de una recta, se elige un punto como origen, un sentido positivo a lo largo del eje y una unidad de longitud. También se elige un instante al que se asigna $t=0$ y se mide el tiempo con un reloj.

Por ejemplo, en una carretera recta, una parada de autobús puede servir de origen, el sentido hacia la plaza del pueblo como sentido positivo y el instante en que una persona se pone en marcha como instante inicial. Todas las posiciones y todos los instantes del problema se refieren a estas elecciones.
:::

:::definizione{#posizione-e-traiettoria titolo="Posición y trayectoria"}
La **posición** $x$ indica dónde se encuentra el objeto respecto del origen. Si el sentido positivo es hacia la derecha, $x=5\,\mathrm{m}$ indica un punto situado $5\,\mathrm{m}$ a la derecha del origen, y $x=-3\,\mathrm{m}$ indica un punto situado $3\,\mathrm{m}$ a la izquierda.

La **trayectoria** es el conjunto de los puntos que ocupa el objeto mientras se mueve. El movimiento es **rectilíneo** cuando la trayectoria está sobre una recta. Para estudiar un carrito que se mueve a lo largo de un carril, se puede seguir un punto del carrito, despreciando las dimensiones del carrito frente a las distancias en juego.

La posición depende de la elección del origen. Si se traslada el origen, cambian las coordenadas, mientras que las distancias entre los mismos puntos no cambian.

::grafico{vettori="-5,0,7,0,x" punti="-3,0,pieno,A;0,0,pieno,O;5,0,pieno,B" etichette="-3,-0.8,−3 m;0,-0.8,0;5,-0.8,5 m" assi=0 uguale=1 xmin=-6 xmax=8 ymin=-2 ymax=2 titolo="La posición de $A$ es $-3\,\mathrm{m}$ y la de $B$ es $5\,\mathrm{m}$ respecto del origen $O$."}
:::

## Desplazamiento y distancia recorrida

:::definizione{#spostamento titolo="Desplazamiento a lo largo de una recta"}
Para saber cuánto ha cambiado la posición, se compara la posición final $x_f$ con la posición inicial $x_i$. El **desplazamiento** a lo largo del eje es la diferencia
$$
\Delta x=x_f-x_i.
$$
El símbolo $\Delta x$, que se lee «delta x», denota la variación de la posición. Si $x_i=2\,\mathrm{m}$ y $x_f=9\,\mathrm{m}$, el desplazamiento es $7\,\mathrm{m}$. Si el objeto se mueve de $9\,\mathrm{m}$ a $2\,\mathrm{m}$, el desplazamiento es $-7\,\mathrm{m}$.

El signo da el sentido del desplazamiento total. Su módulo es $|\Delta x|$, la distancia entre la posición inicial y la posición final. Estos dos extremos bastan para calcular el desplazamiento, aunque el objeto haya cambiado de sentido por el camino.
:::

:::definizione{#distanza-percorsa titolo="Distancia recorrida"}
La **distancia recorrida** $s$ es la longitud total del camino. Se obtiene sumando las longitudes de los tramos, cada una contada como positiva. Si el objeto se mueve a lo largo de la recta sin cambiar de sentido, entonces $s=|\Delta x|$.

Una persona parte de $x=0$, llega a $x=6\,\mathrm{m}$ y vuelve a $x=2\,\mathrm{m}$. El primer tramo mide $6\,\mathrm{m}$ y el segundo mide $4\,\mathrm{m}$, por lo que
$$
s=6\,\mathrm{m}+4\,\mathrm{m}=10\,\mathrm{m},
\qquad
\Delta x=2\,\mathrm{m}-0\,\mathrm{m}=2\,\mathrm{m}.
$$
La persona ha recorrido $10\,\mathrm{m}$ y se encuentra $2\,\mathrm{m}$ por delante del punto de partida. Si la persona volviera al punto de partida, el desplazamiento sería nulo y la distancia recorrida sería positiva.
:::

## Intervalos de tiempo

:::definizione{#intervallo-di-tempo titolo="Instante y duración"}
Un **instante** es una lectura del reloj elegido para el problema. Un **intervalo de tiempo**, o duración, es la diferencia entre dos lecturas sucesivas del reloj.
$$
\Delta t=t_f-t_i.
$$
Si un objeto empieza a moverse en $t_i=4\,\mathrm{s}$ y se detiene en $t_f=11\,\mathrm{s}$, se mueve durante $7\,\mathrm{s}$. La lectura final del reloj es $11\,\mathrm{s}$, mientras que el tiempo empleado en el movimiento es $7\,\mathrm{s}$.

Los intervalos de tiempo que se utilizan para calcular la velocidad son positivos. Las conversiones de unidades utilizan las relaciones $1\,\mathrm{min}=60\,\mathrm{s}$ y $1\,\mathrm{h}=3600\,\mathrm{s}$. Por tanto, un intervalo de $2\,\mathrm{min}$ y $30\,\mathrm{s}$ equivale a $150\,\mathrm{s}$. En minutos es $2{,}5\,\mathrm{min}$, ya que $30\,\mathrm{s}$ son medio minuto.
:::

## Velocidad media y rapidez media

:::definizione{#velocita-media titolo="Velocidad media"}
La **velocidad media** a lo largo de un eje compara el desplazamiento con el tiempo empleado. Se define mediante
$$
v_m=\frac{\Delta x}{\Delta t},
\qquad \Delta t>0.
$$
Su unidad en el Sistema Internacional de Unidades es el metro por segundo, $\mathrm{m/s}$. Un desplazamiento de $12\,\mathrm{m}$ en $4\,\mathrm{s}$ da $v_m=3\,\mathrm{m/s}$. Un desplazamiento de $-12\,\mathrm{m}$ en el mismo tiempo da $v_m=-3\,\mathrm{m/s}$.

La velocidad media tiene el mismo signo que el desplazamiento total, ya que el intervalo de tiempo es positivo. La velocidad media describe el intervalo completo. Por sí sola, no especifica cómo se ha movido el objeto en cada parte de ese intervalo.
:::

:::definizione{#rapidita-media titolo="Rapidez media"}
La **rapidez media** es un escalar igual a la distancia recorrida dividida entre el tiempo total.
$$
u_m=\frac{s}{\Delta t}.
$$
Aquí el símbolo $u_m$ la distingue de la velocidad media, que tiene signo. La rapidez media es no negativa. Para un recorrido de ida y vuelta de $20\,\mathrm{m}$ en total en $10\,\mathrm{s}$, se obtiene $u_m=2\,\mathrm{m/s}$. Si el punto final coincide con el punto inicial, la velocidad media es nula.

Cuando un recorrido incluye paradas, el tiempo total incluye el tiempo pasado en reposo. Si un objeto recorre $30\,\mathrm{m}$ en $20\,\mathrm{s}$ y después se detiene durante $10\,\mathrm{s}$, su rapidez media en los $30\,\mathrm{s}$ completos es $1\,\mathrm{m/s}$.
:::

:::attenzione{titolo="Promedio de rapideces"}
La rapidez media es, en general, distinta de la media aritmética de las rapideces en los distintos tramos. Un objeto recorre $12\,\mathrm{m}$ a $2\,\mathrm{m/s}$ y otros $12\,\mathrm{m}$ a $4\,\mathrm{m/s}$. Los dos tramos duran $6\,\mathrm{s}$ y $3\,\mathrm{s}$, respectivamente, por lo que
$$
u_m=\frac{24\,\mathrm{m}}{9\,\mathrm{s}}
=\frac{8}{3}\,\mathrm{m/s}
\approx2{,}67\,\mathrm{m/s}.
$$
La media aritmética sería $3\,\mathrm{m/s}$. El objeto pasa más tiempo en el tramo más lento, por lo que los dos tramos contribuyen de forma distinta al tiempo total.
:::

## Conversión de unidades de velocidad

:::teorema{#conversione-velocita titolo="Metros por segundo y kilómetros por hora"}
Puesto que un kilómetro contiene $1000$ metros y una hora contiene $3600$ segundos, se deduce que
$$
1\,\mathrm{km/h}
=\frac{1000\,\mathrm{m}}{3600\,\mathrm{s}}
=\frac{1}{3{,}6}\,\mathrm{m/s}.
$$
Por tanto, al dividir el valor numérico en $\mathrm{km/h}$ entre $3{,}6$ se obtiene el valor en $\mathrm{m/s}$. Para convertir en sentido contrario, se multiplica por $3{,}6$.

Por ejemplo, $36\,\mathrm{km/h}=10\,\mathrm{m/s}$ y $5\,\mathrm{m/s}=18\,\mathrm{km/h}$. Al multiplicar una velocidad en metros por segundo por un intervalo de tiempo en segundos se obtiene un desplazamiento en metros. Al multiplicar una velocidad en kilómetros por hora por un intervalo de tiempo en horas se obtiene un desplazamiento en kilómetros.
:::

## Movimiento rectilíneo uniforme

:::definizione{#moto-uniforme titolo="Movimiento rectilíneo uniforme"}
Un objeto describe un **movimiento rectilíneo uniforme** si se mueve a lo largo de una recta con velocidad constante. En intervalos de tiempo iguales, realiza desplazamientos iguales en el mismo sentido.

Por ejemplo, un carrito que avanza $2\,\mathrm{m}$ cada segundo tiene una velocidad constante $v=2\,\mathrm{m/s}$. Si se desplaza en el sentido negativo del eje, recorriendo $2\,\mathrm{m}$ cada segundo, su velocidad es $v=-2\,\mathrm{m/s}$. La velocidad con signo permanece constante durante todo el intervalo en el que el modelo es válido.

Este modelo puede describir un movimiento real cuando las variaciones de velocidad en el intervalo de interés son despreciables. El arranque y la frenada requieren una descripción distinta.
:::

::::teorema{#legge-oraria titolo="Ecuación horaria del movimiento uniforme"}
Si en el instante $t_0$ un objeto está en la posición $x_0$ y a partir de entonces mantiene una velocidad constante $v$, su posición en el instante $t$ es
$$
x=x_0+v(t-t_0).
$$
La ecuación que da la posición en función del tiempo se llama **ecuación horaria**. Si se elige $t_0=0$, se obtiene $x=x_0+vt$.

Un objeto que parte de $x_0=3\,\mathrm{m}$ con $v=2\,\mathrm{m/s}$ se encuentra en $x=11\,\mathrm{m}$ al cabo de $4\,\mathrm{s}$. El producto $vt$ da el desplazamiento de $8\,\mathrm{m}$. Al sumar la posición inicial se obtiene la posición final.

:::dimostrazione
El desplazamiento se puede deducir de la definición de velocidad media. Puesto que en el movimiento uniforme la velocidad es constante, la velocidad media en cualquier intervalo es igual a $v$. Por tanto, para $t>t_0$ se tiene
$$
v=\frac{x-x_0}{t-t_0}.
$$
Al multiplicar por $t-t_0$ se obtiene $x-x_0=v(t-t_0)$. Al sumar $x_0$ a ambos miembros se obtiene la ecuación horaria.
:::
::::

:::osservazione{#tempo-di-arrivo titolo="Instante de llegada"}
Para hallar el tiempo necesario para alcanzar una posición dada con una velocidad constante y no nula, se utiliza
$$
t-t_0=\frac{x-x_0}{v}.
$$
Un objeto que parte de $x_0=10\,\mathrm{m}$ y se mueve con $v=-2\,\mathrm{m/s}$ alcanza el origen al cabo de $5\,\mathrm{s}$, ya que su desplazamiento es $-10\,\mathrm{m}$ y el cociente de dos números negativos es positivo. El resultado debe estar dentro del intervalo en el que la ecuación horaria describe el movimiento.
:::

## Gráficas posición-tiempo

:::definizione{#grafico-orario titolo="Gráfica posición-tiempo"}
En una **gráfica posición-tiempo**, el tiempo está en el eje horizontal y la posición en el eje vertical. Cada punto muestra la posición ocupada en un instante determinado. La recta $x=x_0+vt$ representa un movimiento uniforme.

Una recta creciente corresponde a una velocidad positiva y una recta decreciente a una velocidad negativa. Una recta horizontal indica una posición constante, por lo que el objeto está en reposo. La altura de la gráfica en $t=0$ da $x_0$.

Para hallar la velocidad a partir de dos puntos, se divide la variación de la posición entre la variación del tiempo. Para una recta que pasa por $(0\,\mathrm{s},3\,\mathrm{m})$ y $(4\,\mathrm{s},11\,\mathrm{m})$, se obtiene $v=2\,\mathrm{m/s}$. La gráfica muestra cómo cambia la posición con el tiempo, mientras que un dibujo de la trayectoria muestra los puntos del espacio por los que pasa el objeto.

::grafico{f="3+2*x" punti="0,3;4,11" segmenti="0,3,4,3;4,3,4,11" xmin=0 xmax=6 ymin=0 ymax=16 nomi="t,x" legenda=0 titolo="Ecuación horaria $x=3+2t$, con $t$ en segundos y $x$ en metros. En $4\,\mathrm{s}$ la posición aumenta $8\,\mathrm{m}$."}

::grafico{f="10-2*x;4" xmin=0 xmax=5 ymin=0 ymax=12 nomi="t,x" legenda="x_A=10-2t;x_B=4" titolo="Tiempo en segundos y posición en metros. El objeto $A$ se mueve en el sentido negativo, mientras que $B$ permanece en la posición $4\,\mathrm{m}$."}
:::

## Encuentros y salidas retrasadas

:::teorema{#incontro titolo="Encuentro de dos objetos"}
Dos objetos situados en la misma recta se encuentran cuando ocupan la **misma posición en el mismo instante**. Sus ecuaciones horarias deben utilizar el mismo origen y el mismo reloj. Por tanto, el instante del encuentro se halla resolviendo
$$
x_A(t)=x_B(t).
$$
Si $A$ parte de $0$ con velocidad $2\,\mathrm{m/s}$ y $B$ parte de $12\,\mathrm{m}$ con velocidad $-1\,\mathrm{m/s}$, se tiene $2t=12-t$. Por tanto $3t=12$, y los objetos se encuentran al cabo de $4\,\mathrm{s}$ en la posición $8\,\mathrm{m}$. Las ecuaciones son válidas para $t\geq0$, por lo que el instante hallado es válido.

::grafico{f="2*x;12-x" punti="4,8,pieno,I" xmin=0 xmax=6 ymin=0 ymax=14 nomi="t,x" legenda="x_A=2t;x_B=12-t" titolo="Tiempo en segundos y posición en metros. La intersección de las rectas muestra que los objetos se encuentran en $t=4\,\mathrm{s}$ y $x=8\,\mathrm{m}$."}
:::

:::osservazione{#partenza-ritardata titolo="Salida retrasada"}
Si un objeto parte en el instante $t_0$, lleva en movimiento un tiempo $t-t_0$. El objeto $A$ parte del origen en $t=0$ con $v_A=1\,\mathrm{m/s}$. El objeto $B$ parte del mismo origen en $t=3\,\mathrm{s}$ con $v_B=2\,\mathrm{m/s}$. Después de la salida de $B$, las ecuaciones horarias son
$$
x_A=t,
\qquad x_B=2(t-3),
\qquad t\geq3\,\mathrm{s},
$$
con las posiciones en metros y $t$ en segundos. La ecuación $t=2(t-3)$ da $t=6\,\mathrm{s}$ y $x=6\,\mathrm{m}$. El segundo objeto ha estado en movimiento durante $3\,\mathrm{s}$, mientras que el primero lo ha estado durante $6\,\mathrm{s}$.

La comprobación $6\geq3$ confirma que los objetos se encuentran cuando ambas ecuaciones son válidas. El hecho de que al principio estén en el mismo punto, antes de la salida del segundo objeto, es un suceso distinto del encuentro que se busca después de la salida.
:::
