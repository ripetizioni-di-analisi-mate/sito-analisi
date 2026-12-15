---
titolo: "Movimiento rectilíneo uniforme y gráficas"
sommario: "Cómo obtener la posición, la velocidad y los tiempos de encuentro sobre una recta e interpretar las ecuaciones del movimiento en las gráficas."
---

## Posición y desplazamiento

:::definizione{#posizione titolo="Descripción de la posición de un cuerpo"}
Para describir un movimiento a lo largo de una carretera recta se deben elegir tres elementos.
- Un **origen**, es decir, un punto de la carretera desde el que se miden las distancias.
- Un **sentido positivo**, es decir, uno de los dos sentidos de marcha, indicado con una flecha.
- Una unidad de longitud, por lo general el metro ($\mathrm m$).

La carretera con estos tres elementos se llama **eje** y los tres elementos juntos forman el **sistema de referencia**. La **posición** $x$ de un cuerpo es su **coordenada** sobre este eje, un número con signo que indica a cuántos metros del origen se encuentra el cuerpo y a qué lado. Por ejemplo, $x=5\,\mathrm m$ indica un punto a $5$ metros del origen en el sentido positivo. Una coordenada negativa, como $x=-3\,\mathrm m$, indica que el cuerpo se encuentra al otro lado del origen, en el sentido opuesto al positivo.

La **ecuación de posición** asigna una posición a cada **instante** $t$, es decir, a cada lectura del reloj, medida en segundos ($\mathrm s$). La posición en un único instante no indica en qué sentido se mueve el cuerpo. Para determinar el sentido del movimiento se comparan las posiciones en al menos dos instantes o se usa la velocidad, si se conoce. Por ejemplo, un cuerpo situado en $-4\,\mathrm m$ puede desplazarse hacia $-1\,\mathrm m$ o hacia $-7\,\mathrm m$.
:::

:::definizione{#distanza titolo="Desplazamiento y distancia recorrida"}
En un intervalo de tiempo, el **desplazamiento** es
$$
\Delta x=x_f-x_i,
$$
donde $x_i$ es la posición inicial y $x_f$ la final (los subíndices $i$ y $f$ corresponden a «inicial» y «final»). El símbolo $\Delta$ es la letra griega delta mayúscula. Ante una magnitud, indica la diferencia entre el valor final y el inicial. El desplazamiento es positivo cuando la coordenada final es mayor que la inicial y negativo cuando es menor.

El desplazamiento depende del sistema de referencia de dos maneras.
- Si se desplaza el origen a lo largo del eje, las dos coordenadas cambian en la misma cantidad, por lo que su diferencia se mantiene.
- Si se invierte el sentido del eje, cada coordenada cambia de signo, por lo que también cambia de signo el desplazamiento.

La **distancia recorrida** es la longitud del trayecto, es decir, cuántos metros ha recorrido realmente el cuerpo. Es siempre positiva o nula. Si el cuerpo se mueve siempre en el mismo sentido, la distancia es $|\Delta x|$. Las barras indican el **valor absoluto** (o **módulo**), es decir, el número tomado sin signo, como en $|-12|=12$. Cuando el cuerpo invierte el sentido de la marcha, el recorrido se divide en tramos recorridos en un único sentido y la distancia es la suma de las longitudes de los tramos. En el desplazamiento, en cambio, los tramos en sentidos opuestos se cuentan con signos opuestos.
:::

:::esempio{titolo="Una entrega con regreso"}
Un repartidor parte de $x_i=-2\,\mathrm{m}$, llega a $x=6\,\mathrm{m}$ y vuelve a $x_f=1\,\mathrm{m}$. El primer tramo mide $6-(-2)=8\,\mathrm{m}$ y el segundo $6-1=5\,\mathrm{m}$. El desplazamiento total es
$$
\Delta x=x_f-x_i=1-(-2)=3\,\mathrm{m},
$$
mientras que la distancia recorrida es $8+5=13\,\mathrm{m}$. El desplazamiento también se obtiene sumando las contribuciones de los dos tramos con su signo. El tramo de ida aporta $+8\,\mathrm m$, el de vuelta $1-6=-5\,\mathrm{m}$ y $8+(-5)=3\,\mathrm m$. Al pasar de $-2\,\mathrm{m}$ a $1\,\mathrm{m}$ el repartidor también cruza el origen. La posición final se encuentra a un metro del origen, mientras que la distancia recorrida depende de toda la secuencia de tramos.

La gráfica representa el tiempo en horizontal y la posición en vertical, con dos segundos por tramo. La línea sube de P a Q y baja de Q a R.

::grafico{f="(-2+4*x)*(x<=2)+(11-2.5*x)*(x>2)" xmin=0 xmax=4 ymin=-3 ymax=7 punti="0,-2,pieno;2,6,pieno,Q;4,1,pieno,R" etichette="0.15,-2.25,P" nomi="t (s),x (m)" titolo="En el primer tramo la posición aumenta de −2 m a 6 m y en el segundo disminuye hasta 1 m."}
:::

:::esempio{titolo="Posiciones negativas respecto al mismo origen"}
Sobre una vía, un carrito va de $-18\,\mathrm m$ a $-6\,\mathrm m$ sin invertir el sentido del movimiento. El desplazamiento es la diferencia entre la lectura final y la inicial.
$$
\Delta x=-6-(-18)=-6+18=12\,\mathrm m.
$$
El desplazamiento es positivo, por lo que el carrito se mueve en el sentido positivo, aunque permanece en el lado negativo del origen.

Ahora se desplaza el origen $4\,\mathrm m$ en el sentido positivo sin cambiar el sentido del eje. Cada punto queda $4\,\mathrm m$ más atrás respecto al nuevo origen, por lo que a cada lectura se le resta $4\,\mathrm m$. Las dos lecturas pasan a ser $-18-4=-22\,\mathrm m$ y $-6-4=-10\,\mathrm m$. Su diferencia es $-10-(-22)=12\,\mathrm m$, porque se ha restado la misma corrección de las dos. Por tanto, el desplazamiento depende del movimiento del carrito y es independiente de la posición elegida para el origen.
:::

## Velocidad media y unidades de medida

:::definizione{#velocita titolo="Variación de la posición con el tiempo"}
La **velocidad media** es el desplazamiento dividido por el tiempo empleado en realizarlo. Para dos instantes $t_i<t_f$ se cumple
$$
v_m=\frac{x_f-x_i}{t_f-t_i}=\frac{\Delta x}{\Delta t},
$$
donde $\Delta t=t_f-t_i$ es la duración del intervalo y el subíndice $m$ corresponde a «media». Si un cuerpo pasa de $20\,\mathrm m$ a $8\,\mathrm m$ en $4\,\mathrm s$, se tiene
$$
v_m=\frac{8-20}{4}\,\mathrm{m/s}=\frac{-12}{4}\,\mathrm{m/s}=-3\,\mathrm{m/s}.
$$
La duración es positiva, por lo que el signo de $v_m$ coincide con el del desplazamiento. Así, una velocidad media negativa indica que la posición final es menor que la inicial. La velocidad media se refiere al intervalo completo y no indica cómo se ha movido el cuerpo dentro de ese intervalo.

La **rapidez** es la velocidad tomada sin signo, es decir, su módulo. Indica cuántos metros se recorren cada segundo, en cualquier sentido. La **rapidez media** es la distancia total recorrida dividida por la duración total. La distancia recorrida es siempre mayor o igual que $|\Delta x|$, por lo que la rapidez media también es mayor o igual que $|v_m|$. En un viaje con regreso al punto de partida el desplazamiento es cero, por lo que la velocidad media vale cero. En cambio, la rapidez media es positiva si la distancia recorrida es positiva.
:::

:::esempio{titolo="Cocientes con el mismo tiempo total"}
Una persona se aleja $60\,\mathrm{m}$ en $20\,\mathrm{s}$, se detiene durante $10\,\mathrm{s}$ y realiza el regreso en $30\,\mathrm{s}$. La duración total es $20+10+30=60\,\mathrm{s}$. La persona vuelve al punto de partida, por lo que el desplazamiento total vale cero y $v_m=0$. La distancia recorrida es $60+60=120\,\mathrm{m}$ y la rapidez media es
$$
\frac{120\,\mathrm m}{60\,\mathrm s}=2\,\mathrm{m/s}.
$$
La parada forma parte del intervalo pedido, por lo que sus $10\,\mathrm s$ se incluyen en la duración. Excluirla supondría responder a otra pregunta, referida únicamente a los periodos de movimiento.

En la gráfica, la posición aumenta hasta A, se mantiene en $60\,\mathrm m$ entre A y B durante la parada y vuelve a cero en C.

::grafico{linee="0,0 20,60 30,60 60,0" xmin=0 xmax=64 ymin=-7 ymax=67 punti="0,0,pieno;20,60,pieno,A;30,60,pieno,B;60,0,pieno" etichette="59,7,C" nomi="t (s),x (m)" titolo="Desplazamiento total nulo. La parada corresponde al tramo horizontal entre A y B."}
:::

:::osservazione{#conversione titolo="Conversión entre metros por segundo y kilómetros por hora"}
El **Sistema Internacional** de unidades de medida (abreviado **SI**) es el conjunto de unidades utilizado en física, con el metro para las longitudes y el segundo para los tiempos. La unidad de velocidad del SI es, por tanto, el metro por segundo ($\mathrm{m/s}$). En las carreteras se utiliza el kilómetro por hora ($\mathrm{km/h}$), que expresa los kilómetros recorridos en una hora. En la conversión se transforma tanto la longitud del numerador como el tiempo del denominador.
$$
54\,\frac{\mathrm{km}}{\mathrm{h}}
=\frac{54\cdot1000\,\mathrm{m}}{3600\,\mathrm{s}}
=15\,\mathrm{m/s}.
$$
Un kilómetro equivale a $1000\,\mathrm{m}$ y una hora a $3600\,\mathrm{s}$, por lo que pasar de kilómetros por hora a metros por segundo equivale a multiplicar por $\dfrac{1000}{3600}$, es decir, a dividir el valor numérico por $\dfrac{3600}{1000}=3{,}6$. La conversión inversa, de metros por segundo a kilómetros por hora, se realiza multiplicando por $3{,}6$, por ejemplo $12\,\mathrm{m/s}=12\cdot3{,}6\,\mathrm{km/h}=43{,}2\,\mathrm{km/h}$. El número en kilómetros por hora es siempre mayor porque el kilómetro por hora es una unidad más pequeña, pues $1\,\mathrm{km/h}$ corresponde a $\dfrac{1}{3{,}6}\,\mathrm{m/s}$.

Las dos expresiones describen la misma velocidad. Se comprueba calculando la distancia recorrida en un mismo tiempo. A $54\,\mathrm{km/h}$, en un minuto, que equivale a $\dfrac{1}{60}$ de hora, se recorren $\dfrac{54}{60}\,\mathrm{km}=0{,}9\,\mathrm{km}$. A $15\,\mathrm{m/s}$, en $60\,\mathrm{s}$ se recorren $15\cdot60=900\,\mathrm{m}$, es decir, la misma distancia.
:::

:::osservazione{titolo="Medidas compatibles con un intervalo de velocidades"}
Una **fotocélula** es un sensor que registra el paso de un objeto por un punto. Dos fotocélulas registran las posiciones $8\,\mathrm m$ y $18\,\mathrm m$ con una separación temporal de $2\,\mathrm s$. Cada posición puede diferir del valor real como máximo en $1\,\mathrm m$, mientras que la duración se considera exacta. La primera posición real está, por tanto, entre $7$ y $9\,\mathrm m$, y la segunda entre $17$ y $19\,\mathrm m$.
- El desplazamiento mínimo se obtiene con la segunda posición más pequeña posible y la primera más grande posible, lo que da $17-9=8\,\mathrm m$.
- El desplazamiento máximo se obtiene al contrario y vale $19-7=12\,\mathrm m$.

Al dividir por la misma duración de $2\,\mathrm s$, la velocidad media queda comprendida entre $\dfrac{8}{2}=4\,\mathrm{m/s}$ y $\dfrac{12}{2}=6\,\mathrm{m/s}$. El valor central $\dfrac{18-8}{2}=5\,\mathrm{m/s}$, por sí solo, no indica cuánto puede variar la velocidad.

Este cálculo es válido porque las dos lecturas son independientes y, por tanto, pueden encontrarse simultáneamente en los extremos indicados. Si en cambio las dos tuviesen el mismo error fijo, por ejemplo porque se ha colocado el metro con el cero desplazado (error de cero), ese error se cancelaría en la diferencia. Para construir el intervalo de velocidad se distingue, por tanto, la incertidumbre de cada lectura del error común a las dos mediciones.

En la gráfica, las dos barras verticales son los intervalos $[7,9]$ y $[17,19]$. Las tres rectas que los atraviesan tienen pendientes $4$, $5$ y $6\,\mathrm{m/s}$.

::grafico{f="4*x+9;5*x+8;6*x+7" xmin=0 xmax=2.4 ymin=4 ymax=22 linee="0,7 0,9;2,17 2,19" punti="0,8,pieno;2,18,pieno" etichette="0.12,11,[7, 9];1.75,21,[17, 19]" nomi="t (s),x (m)" titolo="Las bandas de las dos medidas permiten pendientes medias de 4 a 6 m/s."}
:::

## La ecuación del movimiento uniforme

::::teorema{#uniforme titolo="Posición a velocidad constante"}
El **movimiento rectilíneo uniforme** es el movimiento a lo largo de una recta con velocidad constante. La velocidad $v$ se toma con signo, es decir, como **componente** a lo largo del eje. Es positiva si el cuerpo se mueve en el sentido positivo y negativa en el sentido opuesto. Si el cuerpo ocupa la posición $x_0$ en el instante inicial $t_0$ (el subíndice $0$ indica los valores iniciales), entonces, durante todo el intervalo en que la velocidad se mantiene constante, se cumple
$$
x(t)=x_0+v(t-t_0).
$$
En esta fórmula se distinguen los siguientes términos.
- $t-t_0$ es el tiempo transcurrido desde el instante inicial.
- $v(t-t_0)$ es el desplazamiento realizado en ese tiempo.
- Al sumar el desplazamiento a $x_0$ se obtiene la coordenada en el instante $t$.

Por ejemplo, un carrito que parte de $3\,\mathrm m$ a $3\,\mathrm{m/s}$ se encuentra, al cabo de $2\,\mathrm s$, en $3+3\cdot2=9\,\mathrm m$. En intervalos de igual duración el cuerpo realiza desplazamientos iguales. Si en dos intervalos de igual duración se miden desplazamientos distintos, el movimiento no es uniforme. Si $t_0=0$, la fórmula se convierte en $x(t)=x_0+vt$.

La misma fórmula permite obtener la duración de un trayecto. El desplazamiento es $\Delta x=v\,\Delta t$. Al dividir por $v$ ambos miembros de la igualdad se obtiene $\Delta t=\dfrac{\Delta x}{v}$. Para un trayecto de longitud $d$ recorrido con rapidez $u$, la duración es $\dfrac{d}{u}$. Un ciclista que recorre $180\,\mathrm m$ a $6\,\mathrm{m/s}$ tarda $\dfrac{180}{6}\,\mathrm s=30\,\mathrm s$.

:::dimostrazione
Entre $t_0$ y $t$ la velocidad es constante, por lo que coincide con la velocidad media en ese intervalo. Para $t>t_0$, la definición de velocidad media da
$$
v=\frac{x(t)-x_0}{t-t_0}.
$$
Se multiplican ambos miembros por $t-t_0$, es decir, las expresiones a la izquierda y a la derecha del signo igual, y se obtiene $v(t-t_0)=x(t)-x_0$. Después se suma $x_0$ a ambos miembros y se obtiene $x(t)=x_0+v(t-t_0)$. Para $t=t_0$ la fórmula da $x(t_0)=x_0+v\cdot0=x_0$, como exige la condición inicial.
:::
::::

:::esempio{titolo="Un cuerpo que cruza el origen"}
Un carrito parte de $x_0=6\,\mathrm{m}$ con $v=-2\,\mathrm{m/s}$ en el instante $t_0=0$. La posición en metros, con $t$ en segundos, es
$$
x(t)=6-2t.
$$
El carrito cruza el origen cuando su posición es cero. Se iguala, por tanto, $6-2t=0$, es decir, $2t=6$, de donde $t=3\,\mathrm{s}$. Después de $5\,\mathrm{s}$ el carrito se encuentra en $6-2\cdot5=-4\,\mathrm{m}$. El paso por cero se refiere a la posición, mientras que la velocidad sigue siendo $-2\,\mathrm{m/s}$ también en ese instante.

En la gráfica la recta parte de A, alcanza la posición cero en Z y llega a B.

::grafico{f="6-2*x" xmin=0 xmax=6 ymin=-8 ymax=8 punti="0,6,pieno,A;3,0,pieno,Z;5,-4,pieno,B" nomi="t (s),x (m)" titolo="La recta cruza la posición cero en Z y continúa con la misma pendiente."}
:::

:::esempio{titolo="Un reloj que ya marca cinco segundos"}
Una fotocélula detecta el cuerpo en $x_0=4\,\mathrm{m}$ cuando el reloj marca $t_0=5\,\mathrm{s}$. La velocidad es $3\,\mathrm{m/s}$. En el instante $t=9\,\mathrm{s}$ han transcurrido $9-5=4$ segundos desde la medida, por lo que
$$
x(9)=4+3\cdot(9-5)=4+3\cdot4=16,
$$
en metros. La suma $4+3\cdot9=31$ también contaría los $5\,\mathrm s$ anteriores a $t_0$, mientras que $4\,\mathrm{m}$ es precisamente la posición registrada en $5\,\mathrm{s}$. Una comprobación inmediata consiste en sustituir $t=t_0$ en la fórmula. Se debe recuperar $x_0$.
:::

## La gráfica posición-tiempo

:::osservazione{#grafico-posizione titolo="La pendiente representa la velocidad"}
La **gráfica posición-tiempo** representa el tiempo en el eje horizontal (eje de tiempos) y la posición en el eje vertical. Cada punto de la gráfica tiene como abscisa, es decir, coordenada horizontal, un instante y como ordenada, es decir, coordenada vertical, la posición en ese instante. El movimiento uniforme se representa mediante una recta durante el periodo estudiado, porque la posición cambia en la misma cantidad en tiempos iguales.

La **pendiente** de la recta es la variación vertical dividida por la variación horizontal entre dos puntos distintos de la recta, cada una con su unidad. Entre $(t_1,x_1)$ y $(t_2,x_2)$ vale
$$
\frac{x_2-x_1}{t_2-t_1},
$$
es decir, un desplazamiento dividido por una duración, medido en metros por segundo. Por tanto, la pendiente es la velocidad.
- Una recta creciente indica velocidad positiva.
- Una recta decreciente indica velocidad negativa.
- Una recta horizontal indica reposo, es decir, que el cuerpo está parado.

La altura de un punto en la gráfica indica la posición, medida en metros. La pendiente indica la velocidad, medida en metros por segundo. La **ordenada en el origen** es la ordenada del punto en el que la recta corta al eje vertical, es decir, la posición en el instante $t=0$.

El ángulo con el que aparece la recta en la pantalla no basta para leer la velocidad, porque un cambio de escala en uno de los ejes modifica el ángulo aparente. La recta que pasa por $(0\,\mathrm s,0\,\mathrm m)$ y $(1\,\mathrm s,2\,\mathrm m)$ tiene pendiente $2\,\mathrm{m/s}$ tanto si un metro ocupa una cuadrícula como si ocupa dos. En el segundo dibujo la recta parece más inclinada. Además, una recta oblicua solo indica movimiento uniforme si en el eje vertical se representa la posición. En una gráfica velocidad-tiempo, la misma recta indica una velocidad que cambia.
:::

:::esempio{titolo="Lectura de la pendiente entre dos mediciones"}
Dos puntos de la gráfica son $A=(2\,\mathrm{s},7\,\mathrm{m})$ y $B=(6\,\mathrm{s},15\,\mathrm{m})$. Entre las dos lecturas el desplazamiento es $15-7=8\,\mathrm{m}$ y la duración es $6-2=4\,\mathrm{s}$, por lo que
$$
v=\frac{8\,\mathrm m}{4\,\mathrm s}=2\,\mathrm{m/s}.
$$
Si la ecuación del movimiento uniforme ya es válida en $t=0$, la posición en $t=0$ se obtiene retrocediendo $2\,\mathrm s$ desde A. Así se obtiene $x(0)=7-2\cdot2=3$, en metros. Este valor es la ordenada en el origen de la recta. Si la observación comienza en $t=2\,\mathrm{s}$, el valor obtenido para $t=0$ es una **extrapolación**, es decir, una estimación fuera del intervalo observado, y requiere suponer que el movimiento también era uniforme antes.

::grafico{f="2*x+3" xmin=0 xmax=7 ymin=0 ymax=19 punti="2,7,pieno,A;6,15,pieno,B" nomi="t (s),x (m)" titolo="Entre A y B, el cociente entre 8 m y 4 s es 2 m/s."}
:::

:::attenzione
La gráfica posición-tiempo no representa la forma de la carretera. Una recta descendente puede describir un vehículo que circula por una carretera llana a lo largo del eje hacia coordenadas decrecientes. Del mismo modo, dos rectas posición-tiempo paralelas a distintas alturas describen dos objetos con la misma velocidad a lo largo de la carretera y posiciones distintas.
:::

:::esempio{titolo="Comprobación de la velocidad entre tres medidas"}
Un sensor registra $x=1\,\mathrm m$ en $t=1\,\mathrm s$, $x=7\,\mathrm m$ en $t=3\,\mathrm s$ y $x=10\,\mathrm m$ en $t=5\,\mathrm s$. Las velocidades medias en los dos intervalos son
$$
\frac{7-1}{3-1}\,\mathrm{m/s}=3\,\mathrm{m/s},\qquad
\frac{10-7}{5-3}\,\mathrm{m/s}=1{,}5\,\mathrm{m/s}.
$$
En la gráfica, los tres puntos son A, B y C. Las pendientes de los segmentos AB y BC son distintas, por lo que ninguna recta pasa por los tres puntos y el movimiento no es uniforme. El segmento que une el primer punto con el último se llama **cuerda** AC. Su pendiente es
$$
\frac{10-1}{5-1}\,\mathrm{m/s}=\frac{9}{4}\,\mathrm{m/s}=2{,}25\,\mathrm{m/s},
$$
es decir, la velocidad media durante toda la observación. La pendiente de una cuerda da la velocidad media entre dos medidas incluso cuando se desconoce la **velocidad instantánea**, es decir, la velocidad en cada instante, entre esos puntos.

::grafico{linee="1,1 3,7 5,10" segmenti="1,1,5,10" punti="1,1,pieno;3,7,pieno,B;5,10,pieno,C" etichette="0.8,1.75,A" xmin=0 xmax=6 ymin=0 ymax=12 nomi="t (s),x (m)" titolo="B está por encima de la cuerda AC. Las pendientes de AB y BC son distintas."}
:::

## Encuentros y alcances

:::teorema{#incontri titolo="Misma posición en el mismo instante"}
Dos cuerpos se encuentran si ocupan la misma posición en el mismo instante. Por tanto, las dos ecuaciones de posición deben escribirse en el mismo sistema de referencia y con el mismo reloj. Si ambas son válidas a partir de $t=0$, con posiciones iniciales $x_{A0}$, $x_{B0}$ y velocidades $v_A$, $v_B$, el instante del encuentro es la solución de la ecuación
$$
x_{A0}+v_A t=x_{B0}+v_B t.
$$
Se pasan los términos con $t$ a la izquierda y los demás a la derecha, de modo que $(v_A-v_B)\,t=x_{B0}-x_{A0}$. Para $v_A\ne v_B$ se divide por $v_A-v_B$ y se obtiene
$$
t=\frac{x_{B0}-x_{A0}}{v_A-v_B}.
$$
El numerador es la **separación** inicial, es decir, la diferencia entre las dos posiciones. El denominador $v_A-v_B$ es la **velocidad relativa**, es decir, la cantidad en que disminuye la separación cada segundo. Para dos cuerpos que van uno hacia el otro se suman las rapideces y para dos cuerpos que van en el mismo sentido se restan. Dos cuerpos separados por $140\,\mathrm m$ que se aproximan a $4$ y $3\,\mathrm{m/s}$ se encuentran después de $\dfrac{140}{4+3}\,\mathrm s=20\,\mathrm s$.

Si un cuerpo parte en el instante $t_B$ desde la posición $x_{B0}$, su ecuación es $x_B=x_{B0}+v_B(t-t_B)$ para $t\geq t_B$. Para $t=t_B$ se obtiene $x_B=x_{B0}$, por lo que $x_{B0}$ es la coordenada de B en la salida. Si B está en reposo antes de partir, esa es también su posición hasta $t_B$.

Cada ecuación de posición solo es válida en un intervalo de tiempo, su **dominio**. El resultado de la ecuación debe pertenecer al intervalo de tiempo en el que ambas ecuaciones son válidas. Un valor negativo solo indica un encuentro anterior a $t=0$ si el movimiento se puede extender también a ese periodo. Dos cuerpos con la misma velocidad mantienen su separación, por lo que no se encuentran si parten de puntos distintos. Cuando parten de la misma posición con igual velocidad, las ecuaciones coinciden durante todo el movimiento y los cuerpos permanecen siempre juntos.
:::

:::esempio{titolo="Dos cuerpos que se aproximan"}
$A$ parte de $1\,\mathrm{m}$ con velocidad $2\,\mathrm{m/s}$ y $B$ parte de $7\,\mathrm{m}$ con velocidad $-1\,\mathrm{m/s}$. En el instante inicial la separación es $7-1=6\,\mathrm{m}$ y disminuye en $2+1=3\,\mathrm{m}$ cada segundo. Se igualan las dos ecuaciones.
$$
1+2t=7-t,\qquad 2t+t=7-1,\qquad 3t=6,\qquad t=2\,\mathrm{s}.
$$
El punto de encuentro, según la ecuación de $A$, es $x=1+2\cdot2=5\,\mathrm{m}$. Con la ecuación de $B$ se obtiene $7-2=5\,\mathrm m$, el mismo valor.

::grafico{f="2*x+1;-x+7" xmin=0 xmax=4 ymin=0 ymax=10 punti="2,5,pieno,I" nomi="t (s),x (m)" legenda="A;B" titolo="Las rectas se cortan en I. Los dos cuerpos tienen la misma posición a los 2 s."}
:::

:::esempio{titolo="Alcance con salida retrasada"}
$A$ parte de $x=0$ a $3\,\mathrm{m/s}$ en el instante $t=0$. $B$ parte del mismo punto a $5\,\mathrm{m/s}$ en el instante $t=4\,\mathrm{s}$. Cuando parte $B$, $A$ ya ha recorrido $3\cdot4=12\,\mathrm{m}$, que es su ventaja. A continuación, la ventaja disminuye en $5-3=2\,\mathrm{m}$ cada segundo, por lo que se anula al cabo de $\dfrac{12}{2}=6\,\mathrm{s}$ desde la salida de $B$. En el reloj común el encuentro se produce en $t=4+6=10\,\mathrm{s}$. Las ecuaciones de posición dan $x_A=3\cdot10=30\,\mathrm{m}$ y $x_B=5\cdot(10-4)=30\,\mathrm{m}$.

::grafico{f="3*x;5*max(0,x-4)" xmin=0 xmax=12 ymin=0 ymax=41 punti="4,0,pieno,B;10,30,pieno,I" nomi="t (s),x (m)" legenda="A;B" titolo="B permanece en el origen hasta los 4 s. I indica el encuentro posterior a la salida de B."}
:::

:::esempio{titolo="Dos cuerpos en el mismo lugar en instantes distintos"}
En $t=0$ dos carritos parten de las coordenadas $0$ y $10\,\mathrm m$ con velocidades respectivas $2$ y $3\,\mathrm{m/s}$ en el sentido positivo. El primero pasa por $x=20\,\mathrm m$ después de $\dfrac{20}{2}=10\,\mathrm s$ y el segundo después de $\dfrac{20-10}{3}=\dfrac{10}{3}\,\mathrm s$. Ambos pasan por ese punto en instantes distintos, así que no se encuentran allí. Al igualar las ecuaciones de posición se obtiene $2t=10+3t$, de donde $t=-10\,\mathrm s$. Este instante es anterior a la salida, por lo que solo corresponde a la prolongación de las rectas y no a un encuentro real. Después de la salida, la separación es $(10+3t)-2t=10+t$ en metros, por lo que crece durante todo el intervalo observado.
:::

:::esempio{titolo="El intervalo válido en un problema de alcance"}
En una pista, un carrito $A$ pasa por el origen en $t=0$ y mantiene $3\,\mathrm{m/s}$. El carrito $B$ espera en reposo en el origen, parte en $t=2\,\mathrm{s}$ con $5\,\mathrm{m/s}$ y se detiene en $t=4\,\mathrm{s}$ sobre una plataforma. Las dos ecuaciones $x_A=3t$ y $x_B=5(t-2)$, expresadas en metros, dan $3t=5t-10$, es decir, $t=5\,\mathrm{s}$. Este valor utiliza la ecuación de $B$ más allá del instante en que $B$ se detiene, por lo que no describe un encuentro. En efecto, en $t=4\,\mathrm{s}$, $B$ se encuentra en $5\cdot(4-2)=10\,\mathrm{m}$ y $A$ ya está en $3\cdot4=12\,\mathrm{m}$.

Se comprueban entonces los tramos uno a uno.
- Entre $2$ y $4\,\mathrm{s}$, la separación $x_A-x_B$ pasa de $6-0=6\,\mathrm m$ a $12-10=2\,\mathrm{m}$ y disminuye siempre en la misma cantidad cada segundo, por lo que se mantiene positiva en todo el tramo.
- Después de $4\,\mathrm{s}$ se compara $x_A$ con la coordenada fija $10\,\mathrm{m}$ de $B$. La ecuación $3t=10$ da $t=\dfrac{10}{3}\,\mathrm{s}$, que es anterior al inicio de la parada y, por tanto, no pertenece a este tramo.

Los dos carritos comparten el origen en el instante inicial y después de la salida de $B$ no se encuentran. Se debe comprobar el dominio en cada tramo, porque de un tramo a otro cambian tanto la pendiente como las ecuaciones válidas.

::grafico{f="3*x;5*min(max(0,x-2),2)" xmin=0 xmax=6 ymin=0 ymax=20 punti="2,0,pieno;4,10,pieno;4,12,pieno" segmenti="4,10,4,12" legenda="A;B" nomi="t (s),x (m)" titolo="Cuando B se detiene a los 4 s, A ya lleva 2 m de ventaja. Las gráficas válidas después de la salida de B no se cortan."}
:::

## Movimientos por tramos

:::osservazione{#tratti titolo="Un intervalo para cada velocidad"}
Un movimiento es **por tramos** cuando la velocidad se mantiene constante durante cierto tiempo, luego cambia y se mantiene constante en otro intervalo. En cada tramo, el desplazamiento es la velocidad multiplicada por la duración del tramo. El desplazamiento total es la suma de los desplazamientos con sus signos. La posición al final de un tramo es la posición inicial del siguiente, por lo que en la gráfica posición-tiempo los segmentos de recta se unen sin saltos y forman una **línea poligonal**.

En la **gráfica velocidad-tiempo**, el tiempo se representa en horizontal y la velocidad en vertical. Cada tramo de velocidad constante es un segmento horizontal. El desplazamiento del tramo corresponde al **área con signo** del rectángulo comprendido entre el segmento y el eje de tiempos. La base mide el tiempo y la altura mide la velocidad, por lo que el producto tiene como unidad $\mathrm{m/s}\cdot\mathrm s=\mathrm m$, es decir, una longitud. Un rectángulo bajo el eje de tiempos corresponde a una velocidad negativa y produce un desplazamiento negativo. En cambio, para obtener la distancia recorrida se suman las áreas sin signo, es decir, sus valores absolutos.
:::

:::esempio{titolo="Dos rectángulos por encima y por debajo del eje"}
Un vehículo mantiene $v_1=4\,\mathrm{m/s}$ durante $3\,\mathrm{s}$ y después $v_2=-2\,\mathrm{m/s}$ durante $4\,\mathrm{s}$. Las dos contribuciones son
$$
\Delta x_1=4\cdot3=12\,\mathrm{m},\qquad \Delta x_2=(-2)\cdot4=-8\,\mathrm{m},
$$
por lo que el desplazamiento total es $\Delta x=12+(-8)=4\,\mathrm{m}$. La distancia recorrida es $12+8=20\,\mathrm{m}$. La duración total es $3+4=7\,\mathrm{s}$, por lo que la velocidad media es $\dfrac{4}{7}\,\mathrm{m/s}$ y la rapidez media es $\dfrac{20}{7}\,\mathrm{m/s}$. La velocidad media es positiva, al igual que el desplazamiento total.

::grafico{linee="0,4 3,4;3,-2 7,-2" segmenti="3,0,3,4;3,0,3,-2;7,0,7,-2" etichette="1,2.15,+12 m;4.6,-1.23,−8 m" xmin=0 xmax=7 ymin=-3 ymax=5 nomi="t (s),v (m/s)" titolo="El área del primer rectángulo es +12 m. El segundo rectángulo aporta −8 m."}
:::

:::osservazione{#media-tratti titolo="Media en distancias o tiempos iguales"}
En los movimientos de dos tramos, la media siempre se calcula dividiendo el desplazamiento total (o la distancia total) por la duración total. Dos casos particulares tienen una fórmula propia.

**Tramos de igual duración.** Se representa por $\tau$ (letra griega tau) la duración común y por $v_1$, $v_2$ las velocidades con signo. El desplazamiento total es $v_1\tau+v_2\tau$ y la duración total es $2\tau$, por lo que
$$
v_m=\frac{v_1\tau+v_2\tau}{2\tau}=\frac{(v_1+v_2)\,\tau}{2\tau}=\frac{v_1+v_2}{2}.
$$
En este caso la velocidad media es la media aritmética de las dos velocidades. Para $6\,\mathrm{m/s}$ y $-2\,\mathrm{m/s}$ vale $\dfrac{6+(-2)}{2}=2\,\mathrm{m/s}$.

**Tramos de igual longitud.** Se representa por $d$ la longitud común y por $u_1$, $u_2$ las rapideces, ambas positivas. Como la duración es la distancia dividida por la rapidez, las duraciones de los tramos valen $\dfrac{d}{u_1}$ y $\dfrac{d}{u_2}$. La rapidez media es la distancia total $2d$ dividida por la suma de las duraciones.
$$
\frac{2d}{\frac{d}{u_1}+\frac{d}{u_2}}
=\frac{2u_1u_2}{u_1+u_2}.
$$
El segundo paso se obtiene escribiendo el denominador como $\dfrac{d\,u_2+d\,u_1}{u_1u_2}$ y simplificando $d$. Para dos tramos de longitud $100\,\mathrm{m}$ recorridos a $2$ y $4\,\mathrm{m/s}$, el primero dura $\dfrac{100}{2}=50\,\mathrm{s}$ y el segundo $\dfrac{100}{4}=25\,\mathrm{s}$. La rapidez media es
$$
\frac{200\,\mathrm m}{75\,\mathrm s}=\frac{8}{3}\,\mathrm{m/s}\approx2{,}67\,\mathrm{m/s},
$$
y la fórmula da el mismo valor, $\dfrac{2\cdot2\cdot4}{2+4}=\dfrac{16}{6}=\dfrac{8}{3}$. El resultado está más cerca de $2\,\mathrm{m/s}$ que de $4\,\mathrm{m/s}$, porque a $2\,\mathrm{m/s}$ se pasan $50$ segundos de un total de $75$, es decir, dos tercios del tiempo. Por tanto, en distancias iguales, la rapidez media es menor que la media aritmética $\dfrac{2+4}{2}=3\,\mathrm{m/s}$.

Cuando se conoce la rapidez media $u_m$ y una de las dos rapideces, la otra se obtiene a partir de los **recíprocos** (el recíproco de un número $a$ es $\dfrac{1}{a}$). Se divide por $d$ la igualdad entre las duraciones, $\dfrac{2d}{u_m}=\dfrac{d}{u_1}+\dfrac{d}{u_2}$, y se obtiene $\dfrac{2}{u_m}=\dfrac{1}{u_1}+\dfrac{1}{u_2}$. Al restar $\dfrac{1}{u_1}$ de ambos miembros resulta
$$
\frac{1}{u_2}=\frac{2}{u_m}-\frac{1}{u_1}.
$$
Con $u_1=8\,\mathrm{m/s}$ y $u_m=6\,\mathrm{m/s}$ resulta $\dfrac{1}{u_2}=\dfrac{2}{6}-\dfrac{1}{8}=\dfrac{8}{24}-\dfrac{3}{24}=\dfrac{5}{24}\,\mathrm{s/m}$, por lo que $u_2=\dfrac{24}{5}\,\mathrm{m/s}=4{,}8\,\mathrm{m/s}$.
:::

:::esempio{titolo="El semáforo incluido en la velocidad media"}
Un ciclista avanza durante $40\,\mathrm s$ a $5\,\mathrm{m/s}$, permanece parado durante $10\,\mathrm s$ y después sigue en el mismo sentido durante $20\,\mathrm s$ a $2\,\mathrm{m/s}$. Los desplazamientos de los tres tramos son $5\cdot40=200\,\mathrm m$, $0\,\mathrm m$ y $2\cdot20=40\,\mathrm m$, por lo que el desplazamiento total es $200+0+40=240\,\mathrm m$. La duración de toda la observación es $40+10+20=70\,\mathrm s$ y la velocidad media vale
$$
v_m=\frac{240}{70}\,\mathrm{m/s}=\frac{24}{7}\,\mathrm{m/s}.
$$
La parada se cuenta en la duración porque el intervalo pedido la incluye. Si se dividiera solo por los $60\,\mathrm s$ de marcha se obtendría $\dfrac{240}{60}=4\,\mathrm{m/s}$, que es la media limitada a los tiempos de marcha y responde a otra pregunta.

La tabla recoge la posición en cada instante en el que cambia el movimiento. Entre $40$ y $50\,\mathrm s$ dos filas consecutivas tienen la misma posición, $200\,\mathrm m$. Durante la parada, la duración aumenta en diez segundos mientras que la variación de la coordenada es nula. En la gráfica, la parada es el tramo horizontal entre dos tramos crecientes y la posición final $240\,\mathrm m$ se obtiene sumando las variaciones de los dos tramos ascendentes.

| Instante (s) | Posición (m) |
| ---: | ---: |
| 0 | 0 |
| 40 | 200 |
| 50 | 200 |
| 70 | 240 |

::grafico{linee="0,0 40,200 50,200 70,240" xmin=0 xmax=74 ymin=0 ymax=260 punti="0,0,pieno;40,200,pieno;50,200,pieno;70,240,pieno" etichette="41,206,200 m" nomi="t (s),x (m)" titolo="La posición es constante entre los 40 y los 50 s. El tramo final tiene pendiente de 2 m/s."}
:::
