---
titolo: "Movimiento rectilíneo uniformemente acelerado"
sommario: "Aceleración, gráficas, ecuación de posición, detención de un vehículo y movimiento vertical bajo la acción de la gravedad."
---

## La aceleración

:::definizione{#accelerazione titolo="La variación de la velocidad"}
En todo el capítulo, el cuerpo se mueve a lo largo de una recta en la que se ha definido un **eje** al fijar un origen y elegir un sentido positivo. La **velocidad con signo** $v$ es positiva si el cuerpo se mueve en el sentido positivo y negativa si se mueve en el opuesto. El valor sin signo es el **módulo** de la velocidad, también llamado **rapidez**. Por ejemplo, la velocidad $-8\,\mathrm{m/s}$ tiene módulo $8\,\mathrm{m/s}$.

La **aceleración media** a lo largo del eje es la variación de la velocidad dividida entre el tiempo en que se produce. Se representa por $v_i$ la velocidad al principio del intervalo y por $v_f$ la velocidad al final (los subíndices $i$ y $f$ significan «inicial» y «final»). La letra griega $\Delta$, que se lee «delta», indica la diferencia entre un valor final y uno inicial. Por tanto, $\Delta t=t_f-t_i$ es la duración del intervalo, que siempre es positiva.
$$
a_m=\frac{v_f-v_i}{\Delta t}.
$$
La unidad de medida en el SI (Sistema Internacional, el del metro y el segundo) es el metro por segundo dividido entre el segundo, $\dfrac{\mathrm{m/s}}{\mathrm s}=\mathrm{m/s^2}$, que se lee «metros por segundo al cuadrado». Por ejemplo, un valor de $2\,\mathrm{m/s^2}$ significa que la velocidad aumenta en $2\,\mathrm{m/s}$ cada segundo si la aceleración se mantiene constante.

El signo de la aceleración es el signo de la variación $v_f-v_i$. Un ciclista puede moverse en el sentido negativo mientras su velocidad pasa de $-8$ a $-2\,\mathrm{m/s}$. En este caso la variación es positiva, por lo que la aceleración media es positiva. El módulo de la velocidad baja de $8$ a $2\,\mathrm{m/s}$, de modo que el ciclista reduce su rapidez.
:::

:::esempio{titolo="El signo de la aceleración se deduce de la pendiente"}
En la gráfica velocidad-tiempo, el tiempo se representa en el eje horizontal y la velocidad en el vertical. La **pendiente** de una recta es el cociente entre la variación vertical y la horizontal entre dos de sus puntos. En esta gráfica la pendiente es, por tanto, $\dfrac{v_f-v_i}{\Delta t}$, es decir, la aceleración media.

La velocidad pasa de $-8\,\mathrm{m/s}$ a $-2\,\mathrm{m/s}$ en $3\,\mathrm{s}$. La variación es
$$
-2-(-8)=-2+8=6\,\mathrm{m/s},
$$
por lo que $a_m=\dfrac{6}{3}=2\,\mathrm{m/s^2}$. Si la aceleración es constante, la velocidad aumenta de manera uniforme de $-8$ a $-2\,\mathrm{m/s}$ y sigue siendo negativa en todo el tramo. El cuerpo avanza, por tanto, en el sentido negativo y su rapidez disminuye. En la figura, la recta de A a B asciende porque la pendiente es positiva y se mantiene por debajo del eje del tiempo porque la velocidad es negativa.

::grafico{f="-8+2*x" xmin=0 xmax=3 ymin=-9 ymax=2 punti="0,-8,pieno,A;3,-2,pieno,B" nomi="t (s),v (m/s)" titolo="Pendiente positiva y velocidad negativa en todo el tramo."}
:::

:::attenzione
La aceleración media depende únicamente de las dos velocidades en los extremos del intervalo. Solo coincide con la aceleración en cada instante si esta es constante. Por ejemplo, un automóvil parte del reposo, se mueve y al final vuelve a detenerse. Entonces $v_i=0$ y $v_f=0$, por lo que la aceleración media de todo el viaje es nula, aunque durante el trayecto el automóvil haya acelerado y frenado.
:::

:::esempio{#letture-irregolari titolo="Intervalos de medida de distinta duración"}
Un sensor registra estos pares de tiempo y velocidad. Los tiempos se miden desde el encendido del sensor, que tiene lugar antes de la primera lectura. Por eso a la primera lectura le corresponde un tiempo $2\,\mathrm s$.

| Tiempo (s) | Velocidad (m/s) |
| ---: | ---: |
| 2 | −2 |
| 3 | 0 |
| 5 | 4 |
| 8 | 10 |

Para cada intervalo entre dos lecturas se divide el aumento de velocidad entre la duración correspondiente.

- de $2$ a $3\,\mathrm s$ se obtiene $\dfrac{0-(-2)}{3-2}=\dfrac{2}{1}=2\,\mathrm{m/s^2}$,
- de $3$ a $5\,\mathrm s$ se obtiene $\dfrac{4-0}{5-3}=\dfrac{4}{2}=2\,\mathrm{m/s^2}$,
- de $5$ a $8\,\mathrm s$ se obtiene $\dfrac{10-4}{8-5}=\dfrac{6}{3}=2\,\mathrm{m/s^2}$.

Los tres cocientes son iguales, por lo que los puntos están sobre una recta de pendiente $2\,\mathrm{m/s^2}$. Los datos son, por tanto, **compatibles**, es decir, concuerdan con un **modelo** de pendiente constante. Un modelo es la descripción simplificada del movimiento que se usa para hacer los cálculos, en este caso «aceleración siempre igual». Entre dos lecturas el sensor no registra datos y en esos intervalos la velocidad podría haber experimentado breves variaciones que las cuatro lecturas no muestran.
:::

:::osservazione{#stessi-estremi titolo="Dos perfiles con la misma aceleración media"}
Dos movimientos parten de $4\,\mathrm{m/s}$ y llegan a $8\,\mathrm{m/s}$ en $4\,\mathrm s$.

- En el primero, la velocidad aumenta en $1\,\mathrm{m/s}$ cada segundo.
- En el segundo, la velocidad permanece en $4\,\mathrm{m/s}$ durante $2\,\mathrm s$ y luego aumenta en $2\,\mathrm{m/s}$ cada segundo durante otros $2\,\mathrm s$.

La variación total es $8-4=4\,\mathrm{m/s}$ y la duración total es $4\,\mathrm s$ en ambos movimientos, por lo que la aceleración media vale $\dfrac44=1\,\mathrm{m/s^2}$ en los dos. Sin embargo, a mitad del intervalo, en $t=2\,\mathrm s$, el primer cuerpo se mueve a $4+1\cdot2=6\,\mathrm{m/s}$ y el segundo todavía a $4\,\mathrm{m/s}$. En la gráfica, el primer movimiento se representa con una sola recta y el segundo con un tramo horizontal seguido de otro de mayor pendiente.

::grafico{f="4+x+0*sqrt(4-x);4+max(0,2*x-4)+0*sqrt(4-x)" xmin=0 xmax=4.3 ymin=0 ymax=9 punti="0,4,pieno;2,4,pieno;2,6,pieno;4,8,pieno" nomi="t (s),v (m/s)" legenda="\text{Primer movimiento};\text{Segundo movimiento}" titolo="Los extremos coinciden. Las pendientes de los tramos interiores son distintas."}
:::

:::esempio{#conversione-accelerazione titolo="Velocidad en kilómetros por hora y tiempo en segundos"}
Una bicicleta pasa de $18$ a $36\,\mathrm{km/h}$ en $4\,\mathrm s$. Como $1\,\mathrm{km}=1000\,\mathrm m$ y $1\,\mathrm h=3600\,\mathrm s$, para convertir una velocidad de kilómetros por hora a metros por segundo se divide entre $3{,}6$.
$$
18\,\mathrm{km/h}=\frac{18\cdot1000\,\mathrm m}{3600\,\mathrm s}=\frac{18}{3{,}6}\,\mathrm{m/s}=5\,\mathrm{m/s},\qquad 36\,\mathrm{km/h}=\frac{36}{3{,}6}\,\mathrm{m/s}=10\,\mathrm{m/s}.
$$
El aumento es, por tanto, $10-5=5\,\mathrm{m/s}$ y la aceleración media vale $\dfrac54=1{,}25\,\mathrm{m/s^2}$. Se obtiene el mismo resultado convirtiendo solo la diferencia $36-18=18\,\mathrm{km/h}$, que pasa a ser $5\,\mathrm{m/s}$. En la conversión se dividen ambas velocidades entre el mismo número, por lo que se puede restar antes de convertir.
:::

:::osservazione{#tolleranza-pendenza titolo="Comprobación de la compatibilidad de una tercera lectura"}
Las velocidades registradas en $t=0$ y en $t=2\,\mathrm s$ valen $4$ y $8\,\mathrm{m/s}$. Si estas dos lecturas son exactas, determinan la pendiente $\dfrac{8-4}{2}=2\,\mathrm{m/s^2}$. Al prolongar el mismo modelo hasta $t=5\,\mathrm s$ se predice $4+2\cdot5=14\,\mathrm{m/s}$.

La tercera lectura es $13{,}5\,\mathrm{m/s}$ con una **incertidumbre absoluta** de $0{,}6\,\mathrm{m/s}$. Esto significa que el valor verdadero está entre $13{,}5-0{,}6=12{,}9$ y $13{,}5+0{,}6=14{,}1\,\mathrm{m/s}$. El intervalo contiene la predicción $14\,\mathrm{m/s}$, por lo que la medida es compatible con el modelo. Con una incertidumbre de $0{,}2\,\mathrm{m/s}$, el intervalo iría de $13{,}3$ a $13{,}7\,\mathrm{m/s}$. La predicción quedaría fuera y la medida sería incompatible con el modelo. En ambos casos la diferencia entre la medida y la predicción es $0{,}5\,\mathrm{m/s}$. La decisión depende de la amplitud del intervalo de medida.
:::

## La ecuación de la velocidad

:::teorema{#velocita titolo="Velocidad con aceleración constante"}
La aceleración es **constante** cuando la velocidad cambia en la misma cantidad cada segundo. En este caso, la aceleración $a$ coincide con la aceleración media en cualquier intervalo. Se representa por $v_0$ («uve cero») la velocidad en el instante $t=0$ y por $v(t)$ la velocidad en el instante $t$. En el intervalo de $0$ a $t$, la definición da
$$
a=\frac{v(t)-v_0}{t}.
$$
Al multiplicar ambos miembros por $t$ se obtiene $at=v(t)-v_0$. Sumando $v_0$ a ambos miembros se deduce
$$
v(t)=v_0+at.
$$
La gráfica velocidad-tiempo es, por tanto, una recta. La pendiente es $a$ y el valor en $t=0$, donde la recta corta el eje vertical, es $v_0$. Con $a=0$, la recta es horizontal, la velocidad se mantiene en $v_0$ y se recupera el movimiento uniforme. Cuando $v$ y $a$ tienen el mismo signo, el módulo de la velocidad aumenta. Cuando tienen signos opuestos, el módulo disminuye hasta que el cuerpo alcanza $v=0$, si llega a hacerlo.
:::

:::esempio{titolo="Una velocidad que cambia de signo"}
Para un carrito con $v_0=6\,\mathrm{m/s}$ y $a=-2\,\mathrm{m/s^2}$ se tiene $v=6-2t$ en unidades del SI, es decir, con $t$ en segundos y $v$ en metros por segundo. La velocidad se anula cuando $6-2t=0$, es decir, $2t=6$ y $t=3\,\mathrm s$. Hasta ese instante, la velocidad y la aceleración tienen signos opuestos, por lo que el carrito pierde rapidez. Si la aceleración se mantiene después de ese instante, el carrito avanza en el sentido negativo. En $t=5\,\mathrm{s}$ la velocidad es $6-2\cdot5=-4\,\mathrm{m/s}$. En este segundo tramo, el módulo aumenta porque la velocidad y la aceleración son ambas negativas. En la figura, el punto B, donde la recta cruza el eje del tiempo, corresponde a la **inversión del movimiento**, es decir, al instante en que el carrito cambia de sentido.

::grafico{f="6-2*x" xmin=0 xmax=5 ymin=-5 ymax=7 punti="0,6,pieno,A;3,0,pieno,B;5,-4,pieno,C" nomi="t (s),v (m/s)" titolo="B es el punto de inversión. Antes de B la rapidez disminuye y después de B aumenta."}
:::

:::esempio{#origine-tempi titolo="La duración se calcula desde el instante de la primera lectura"}
Un cronómetro ya está en marcha cuando, en $t_i=2\,\mathrm s$, se mide $v_i=-6\,\mathrm{m/s}$. A partir de ese momento, la aceleración se mantiene en $3\,\mathrm{m/s^2}$. El tiempo transcurrido desde la lectura es $t-2$, por lo que en unidades del SI la ecuación es
$$
v=-6+3(t-2).
$$
En el instante $t=5\,\mathrm s$ han transcurrido $5-2=3\,\mathrm s$ desde la lectura y la velocidad vale $-6+3\cdot3=3\,\mathrm{m/s}$. La velocidad es nula cuando $3(t-2)=6$, es decir, $t-2=2$. Esto sucede $2\,\mathrm s$ después de la lectura, cuando el cronómetro indica $4\,\mathrm s$.

::grafico{f="-6+3*(x-2)" xmin=2 xmax=5.2 ymin=-7 ymax=4 punti="2,-6,pieno,I;4,0,pieno;5,3,pieno,F" nomi="t (s),v (m/s)" legenda="v=-6+3(t-2)" titolo="El intervalo entre I y F dura 3 s. El cronómetro indica 5 s en F."}

La ecuación $v=-6+3t$ asignaría la velocidad de $-6\,\mathrm{m/s}$ al instante cero. Al sustituir $t=2\,\mathrm s$ en esa ecuación se obtendría $-6+6=0$, en desacuerdo con la medida de $-6\,\mathrm{m/s}$.
:::

:::osservazione{#orologio-sfasato titolo="Dos relojes pueden medir la misma aceleración"}
Un sensor registra $3\,\mathrm{m/s}$ en $7\,\mathrm s$ y $9\,\mathrm{m/s}$ en $9\,\mathrm s$. Se descubre que siempre indica cuatro segundos más que el reloj del laboratorio. Las lecturas corresponden, por tanto, a los instantes $7-4=3$ y $9-4=5\,\mathrm s$ del laboratorio. La duración entre las dos medidas sigue siendo $2\,\mathrm s$, por lo que ambos pares dan $\dfrac{9-3}{2}=3\,\mathrm{m/s^2}$ para la aceleración media. La corrección desplaza todos los puntos de la gráfica horizontalmente en la misma cantidad y mantiene invariable la pendiente. Sin embargo, es necesaria antes de comparar la velocidad con un suceso registrado por el reloj del laboratorio.
:::

:::osservazione{#area-accelerazione titolo="Cómo se suman las variaciones de velocidad"}
Dos intervalos consecutivos tienen aceleraciones constantes distintas. Según la ecuación de la velocidad, en cada intervalo la variación es $\Delta v=a\,\Delta t$, es decir, la duración multiplicada por la aceleración con su signo. Se consideran, por ejemplo, los siguientes intervalos.

- $a=4\,\mathrm{m/s^2}$ durante $1\,\mathrm s$ da $\Delta v=4\cdot1=4\,\mathrm{m/s}$,
- $a=-1\,\mathrm{m/s^2}$ durante $3\,\mathrm s$ da $\Delta v=(-1)\cdot3=-3\,\mathrm{m/s}$.

La variación total es $4+(-3)=1\,\mathrm{m/s}$, por lo que la velocidad final supera a la inicial en $1\,\mathrm{m/s}$. En una gráfica aceleración-tiempo, cada intervalo corresponde a un rectángulo de base $\Delta t$ y altura $a$, y su área es $a\,\Delta t$. Los incrementos son, por tanto, las **áreas con signo** de los dos rectángulos. Un área situada por debajo del eje del tiempo se cuenta como negativa. La aceleración media en todo el intervalo vale $\dfrac{1}{1+3}=\dfrac14\,\mathrm{m/s^2}$.
:::

## La ecuación de posición

::::teorema{#posizione titolo="Posición con aceleración constante"}
La **posición** $x$ es el número que indica dónde se encuentra el cuerpo en el eje. $x_0$ es la posición inicial. La **ecuación de posición** es la fórmula que da la posición en cada instante. En el intervalo de aceleración constante, la posición en el instante $t$ es
$$
x(t)=x_0+v_0t+\frac12at^2.
$$
Cada término es una longitud. En el último, por ejemplo, $\mathrm{m/s^2}$ multiplicado por $\mathrm{s^2}$ da metros. Con $a\neq0$, la fórmula contiene $t^2$, por lo que la gráfica posición-tiempo es una **parábola**, una curva en forma de arco simétrico con un punto más alto o un punto más bajo. La pendiente de esta gráfica en cada punto es la velocidad.

:::dimostrazione
El **desplazamiento** es la variación de la posición, $\Delta x=x-x_0$. En la gráfica velocidad-tiempo, el desplazamiento es el área comprendida entre la gráfica y el eje del tiempo, como en el movimiento uniforme, donde el área del rectángulo es la velocidad por el tiempo. El área tiene signo y las partes situadas debajo del eje, donde la velocidad es negativa, se cuentan como negativas.

Entre $0$ y $t$, la figura situada bajo la recta $v=v_0+at$ se divide en dos partes.

- Un rectángulo de base $t$ y altura $v_0$, de área $v_0t$.
- Un triángulo de base $t$ y altura $at$, que es la variación de velocidad, con área con signo $\dfrac12t(at)=\dfrac12at^2$.

La suma de ambas es $\Delta x=v_0t+\dfrac12at^2$. Como $x=x_0+\Delta x$, al sumar $x_0$ se obtiene la fórmula. El razonamiento también es válido cuando la gráfica cruza el eje, porque las áreas se suman con su signo.
:::
::::

:::esempio{titolo="Partida desde el reposo"}
Un patinador parte del reposo, por lo que $v_0=0$, con $a=2\,\mathrm{m/s^2}$. Después de $2\,\mathrm{s}$ la velocidad es $2\cdot2=4\,\mathrm{m/s}$ y el desplazamiento es el área del triángulo, $\dfrac12\cdot2\cdot4\,\mathrm m=4\,\mathrm m$. Después de $4\,\mathrm{s}$ la velocidad es $8\,\mathrm{m/s}$ y el desplazamiento es $\dfrac12\cdot4\cdot8\,\mathrm m=16\,\mathrm m$. Duplicar la duración duplica la velocidad alcanzada y cuadruplica la distancia recorrida desde el reposo. Esto se debe a que en la gráfica se duplican tanto la base como la altura del triángulo y el área se multiplica por $2\cdot2=4$.

::grafico{f="2*x" area="2*x;0;0;4" xmin=0 xmax=4.5 ymin=0 ymax=9 punti="2,4,pieno,A;4,8,pieno,B" nomi="t (s),v (m/s)" titolo="El área del triángulo en cuatro segundos es 16 m."}
:::

:::osservazione{#area-velocita titolo="Media de las velocidades en los extremos"}
La **velocidad media** en un intervalo es el desplazamiento dividido entre la duración. Con aceleración constante, la velocidad media es $\dfrac{v_0+v_f}{2}$, la media de las velocidades en los extremos. En efecto, el desplazamiento es el área de un trapecio de bases con signo $v_0$ y $v_f$ y altura $t$, es decir, $\dfrac{v_0+v_f}{2}\,t$. Se llega al mismo resultado sustituyendo $at=v_f-v_0$ en la ecuación de posición.
$$
\Delta x=v_0t+\frac12(v_f-v_0)t=\frac{v_0+v_f}{2}\,t.
$$
Si el cuerpo retrocede durante el intervalo, esta media suma contribuciones de signos opuestos. La **distancia recorrida** es, en cambio, la longitud total del trayecto y siempre es positiva. Para calcularla se halla el instante de inversión, en el que $v=0$, y se suman los módulos de los dos desplazamientos, antes y después de la inversión.
:::

:::esempio{#distanza-inversione titolo="Desplazamiento y distancia cuando hay un cambio de sentido"}
Un carrito parte de la posición $5\,\mathrm m$ con $v_0=6\,\mathrm{m/s}$ y mantiene $a=-2\,\mathrm{m/s^2}$ hasta $5\,\mathrm s$. La ecuación de posición es $x=5+6t+\dfrac12(-2)t^2=5+6t-t^2$. La velocidad $6-2t$ se anula en $3\,\mathrm s$, cuando la posición vale $5+6\cdot3-3^2=14\,\mathrm m$. En $5\,\mathrm s$ la posición es $5+6\cdot5-5^2=10\,\mathrm m$.

::grafico{f="5+6*x-x^2+0*sqrt(5-x)" xmin=0 xmax=5.2 ymin=0 ymax=16 punti="0,5,pieno,I;3,14,pieno,M;5,10,pieno,F" nomi="t (s),x (m)" legenda="x=5+6t-t^2" titolo="La pendiente de la gráfica posición-tiempo se anula en M y se vuelve negativa después de M."}

El desplazamiento solo compara las posiciones inicial y final y vale $10-5=5\,\mathrm m$. La distancia incluye los $14-5=9\,\mathrm m$ de la ida y los $14-10=4\,\mathrm m$ de la vuelta, con un total de $13\,\mathrm m$. En el punto M, el más alto de la parábola, la pendiente es nula porque la velocidad es nula. La **tangente** a la curva en M, es decir, la recta que toca la curva en ese único punto, es, por tanto, horizontal. La posición sigue siendo positiva durante el trayecto de vuelta. El sentido se deduce de la pendiente, que en ese tramo es negativa.
:::

:::esempio{#spostamenti-consecutivi titolo="Cálculo de la aceleración a partir de dos desplazamientos consecutivos"}
Un carrito se desplaza $10\,\mathrm m$ en los primeros $2\,\mathrm s$ y $18\,\mathrm m$ en los siguientes $2\,\mathrm s$. Se supone que la aceleración es constante. Se representa por $T$ la duración de cada intervalo y por $v_0$ la velocidad al principio del primero. La ecuación de posición da los dos desplazamientos.

- En el primer intervalo se obtiene $\Delta x_1=v_0T+\dfrac12aT^2$.
- En el segundo intervalo, que comienza con velocidad $v_0+aT$, se obtiene $\Delta x_2=(v_0+aT)T+\dfrac12aT^2$.

Al restar, los términos $v_0T$ y $\dfrac12aT^2$ se eliminan. La diferencia entre los desplazamientos es, por tanto, $\Delta x_2-\Delta x_1=(aT)T=aT^2$.

En este caso $a=\dfrac{18-10}{2^2}=\dfrac84=2\,\mathrm{m/s^2}$. Al sustituir en la ecuación del primer intervalo se obtiene $10=2v_0+\dfrac12\cdot2\cdot2^2=2v_0+4$, por lo que $2v_0=6$ y $v_0=3\,\mathrm{m/s}$. Al comienzo del segundo intervalo la velocidad es $3+2\cdot2=7\,\mathrm{m/s}$. El desplazamiento calculado en ese intervalo vale $7\cdot2+4=18\,\mathrm m$ y confirma la segunda lectura.
:::

## Una relación sin el tiempo

:::teorema{#senza-tempo titolo="Velocidad y desplazamiento"}
Cuando se conoce el desplazamiento pero falta el tiempo, se combinan dos fórmulas válidas con aceleración constante.

- De la ecuación de la velocidad se obtiene $v_f-v_0=at$.
- De la velocidad media se obtiene $\Delta x=\dfrac{v_0+v_f}{2}\,t$, es decir, $(v_f+v_0)\,t=2\Delta x$.

Se obtiene
$$
v_f^2-v_0^2=(v_f-v_0)(v_f+v_0)=at(v_f+v_0)=2a\Delta x.
$$
En el primer paso se aplica la diferencia de cuadrados, $A^2-B^2=(A-B)(A+B)$. En el segundo se sustituye $v_f-v_0=at$ y en el tercero se sustituye $(v_f+v_0)\,t=2\Delta x$. La relación también se escribe $v_f^2=v_0^2+2a\Delta x$. Proporciona el cuadrado de la velocidad y la raíz cuadrada da su módulo. Para elegir el signo hay que conocer el sentido del movimiento en ese instante. Se puede alcanzar una posición tanto a la ida como a la vuelta. En ambos pasos la relación da el mismo $v_f^2$ y, por tanto, el mismo módulo, con signos opuestos para las velocidades.
:::

:::esempio{titolo="Frenado con distancia conocida"}
Un vehículo circula a $12\,\mathrm{m/s}$ en el sentido positivo y su rapidez disminuye en $2\,\mathrm{m/s}$ cada segundo, por lo que $a=-2\,\mathrm{m/s^2}$. Tras un desplazamiento de $20\,\mathrm{m}$ durante el frenado, se tiene en unidades del SI
$$
v^2=12^2+2\cdot(-2)\cdot20=144-80=64.
$$
Como el vehículo aún avanza en el sentido positivo, la velocidad vale $\sqrt{64}=8\,\mathrm{m/s}$. Sustituyendo en la ecuación de la velocidad se obtiene $8=12-2t$, es decir, $t=2\,\mathrm{s}$. La ecuación de posición reproduce el desplazamiento dado, $12\cdot2-\dfrac12\cdot2\cdot2^2=24-4=20\,\mathrm m$.
:::

:::attenzione{#posizione-accessibile titolo="Un cuadrado permite comprobar si se puede alcanzar el punto"}
Se consideran de nuevo $v_0=12\,\mathrm{m/s}$ y $a=-2\,\mathrm{m/s^2}$. Para un desplazamiento positivo de $40\,\mathrm m$, la relación daría $v^2=144-4\cdot 40=144-160=-16$ en unidades del SI. El cuadrado de un número siempre es mayor o igual que cero, por lo que ninguna velocidad tiene como cuadrado $-16$. El punto situado a $40\,\mathrm m$ queda, por tanto, más allá de la posición máxima alcanzada por el carrito durante este movimiento. La posición más alejada corresponde a $v=0$, es decir, $0=144-4\Delta x$, de donde $\Delta x=\dfrac{144}{4}=36\,\mathrm m$.

::grafico{f="144-4*x+0*sqrt(36-x)" xmin=0 xmax=41 ymin=0 ymax=155 punti="0,144,pieno;20,64,pieno;36,0,pieno" nomi="Δx (m),v² (m²/s²)" legenda="v^2=144-4\Delta x" titolo="La parte físicamente accesible en el sentido inicial llega hasta Δx = 36 m."}

En la figura, $v^2$ está en el eje vertical y $\Delta x$ en el horizontal. La gráfica es la recta $v^2=v_0^2+2a\Delta x$, por lo que su pendiente vale $2a$. Así, se puede deducir $a$ a partir de dos puntos de la figura. Entre los desplazamientos $0$ y $20\,\mathrm m$, por ejemplo, el cuadrado disminuye de $144$ a $64$, es decir, en $80\,\mathrm{m^2/s^2}$. Al dividir $-80$ entre $20\,\mathrm m$ se obtiene $-4\,\mathrm{m/s^2}$ y, al dividir de nuevo entre dos, se recupera $a=-2\,\mathrm{m/s^2}$.
:::

## Frenado y tiempo de reacción

:::osservazione{#frenata titolo="El tramo hasta la detención"}
Se elige como positivo el sentido inicial del vehículo. La **deceleración** es el módulo de la aceleración durante un frenado. Se representa por $b>0$ y la aceleración con signo es $a=-b$. Si el frenado se produce con $a=-b$ constante hasta detenerse, el vehículo se para cuando $v=0$, es decir, $0=v_0-bt_a$. El **tiempo de frenado** es, por tanto,
$$
t_a=\frac{v_0}{b}.
$$
En el mismo tramo, la relación sin el tiempo, con $v_f=0$ y $a=-b$, da $0=v_0^2-2bs_f$. La **distancia de frenado** es, por tanto,
$$
s_f=\frac{v_0^2}{2b}.
$$
El modelo de frenado termina cuando el vehículo se detiene, salvo que después otra fuerza invierta el movimiento. Al prolongar la recta $v=v_0-bt$ más allá de $t_a$, la velocidad se volvería negativa, es decir, el modelo describiría una marcha atrás que los frenos no producen.

Antes de que actúen los frenos transcurre un **tiempo de reacción** $t_r$, es decir, el tiempo entre el instante en que el conductor ve el peligro y el instante en que los frenos empiezan a actuar. El modelo tiene dos fases.

- Durante la reacción, el vehículo mantiene la velocidad $v_0$ y recorre la **distancia de reacción** $s_r=v_0t_r$.
- Después frena y recorre la distancia de frenado $s_f$.

La distancia total de detención es $s_r+s_f$. Al duplicar $v_0$ manteniendo constantes $b$ y $t_r$, la distancia de reacción se duplica porque es proporcional a $v_0$. La distancia de frenado se cuadruplica porque contiene $v_0^2$ y $(2v_0)^2=4v_0^2$.
:::

:::esempio{titolo="Un rectángulo y un triángulo en la distancia total"}
Con $v_0=20\,\mathrm{m/s}$, $t_r=1\,\mathrm{s}$ y $b=5\,\mathrm{m/s^2}$, la distancia de reacción es $20\cdot1=20\,\mathrm m$. El frenado dura $\dfrac{20}{5}=4\,\mathrm s$ y la distancia de frenado es el área del triángulo, $\dfrac12\cdot4\cdot20\,\mathrm m=40\,\mathrm m$. El vehículo se detiene $1+4=5\,\mathrm s$ después de que el conductor observe el peligro y recorre $20+40=60\,\mathrm m$ en total. En la figura, la distancia de reacción es el área del rectángulo anterior a R y la de frenado es el área del triángulo de R a F.

::grafico{f="20-5*max(0,x-1)+0*sqrt(5-x)" area="20;0;0;1|25-5*x;0;1;5" xmin=0 xmax=5.5 ymin=0 ymax=23 punti="1,20,pieno,R;5,0,pieno" etichette="4.87,3,F" nomi="t (s),v (m/s)" titolo="Antes de R transcurre el tiempo de reacción. De R a F se produce el frenado."}
:::

:::esempio{#reazione-inversa titolo="Deducción de la duración de una fase a partir de una distancia total"}
En una prueba ideal, un vehículo circula a $16\,\mathrm{m/s}$ y frena con una aceleración de módulo $4\,\mathrm{m/s^2}$. Solo durante el frenado recorre $\dfrac{16^2}{2\cdot4}=\dfrac{256}{8}=32\,\mathrm m$. Si la distancia medida desde la señal hasta la detención es $48\,\mathrm m$, durante la reacción se han recorrido $48-32=16\,\mathrm m$. A una velocidad constante de $16\,\mathrm{m/s}$, estos metros corresponden a $\dfrac{16}{16}=1\,\mathrm s$.

::grafico{f="32+16*x" xmin=0 xmax=2.2 ymin=0 ymax=70 punti="0,32,pieno;1,48,pieno;2,64,pieno" nomi="tᵣ (s),s (m)" legenda="s=32+16t_r" titolo="La ordenada en el origen corresponde solo al frenado. La pendiente es la velocidad durante la fase de reacción."}

La figura muestra la distancia total $s=32+16t_r$ en función del tiempo de reacción. La **ordenada en el origen**, es decir, el valor para $t_r=0$, es la distancia recorrida durante el frenado propiamente dicho. Una distancia total inferior a $32\,\mathrm m$ daría un tiempo de reacción negativo, imposible en una prueba real. Por tanto, habría que verificar mediante una medida independiente alguna de las otras hipótesis del modelo, por ejemplo, que el módulo de la deceleración sea constante.
:::

## Caída y lanzamiento vertical

:::teorema{#caduta titolo="Movimiento vertical cerca de la Tierra"}
Se desprecian la resistencia del aire y la pequeña variación de la gravedad con la cota, es decir, con la altura. En esas condiciones, un cuerpo que se mueve verticalmente cerca de la Tierra tiene una aceleración constante dirigida hacia abajo. Su módulo es la **aceleración de la gravedad** $g$, igual para todos los cuerpos sea cual sea su masa. Cerca del suelo se usa $g\simeq9{,}81\,\mathrm{m/s^2}$ (el símbolo $\simeq$ se lee «aproximadamente igual a») o el valor indicado en el problema. Si se toma como positivo el sentido hacia arriba, $a=-g$. Al representar por $y$ la altura, por $y_0$ la altura inicial y por $v_0$ la velocidad inicial con signo, y sustituir $a=-g$ en las ecuaciones del movimiento, se obtiene
$$
v(t)=v_0-gt,\qquad y(t)=y_0+v_0t-\frac12gt^2.
$$
La relación sin el tiempo se convierte en $v^2=v_0^2-2g(y-y_0)$.

Para un cuerpo que se deja caer desde el reposo a una altura $h$ respecto al suelo, $v_0=0$, $y_0=h$ y en el suelo $y=0$. Se tiene, por tanto, $0=h-\dfrac12gt^2$, es decir, $t^2=\dfrac{2h}{g}$. La única duración positiva es $t=\sqrt{\dfrac{2h}{g}}$. La otra solución, $-\sqrt{\dfrac{2h}{g}}$, es anterior al instante en que se suelta el cuerpo.

En un lanzamiento hacia arriba, en el punto más alto, llamado **punto culminante**, $v=0$. La aceleración en ese instante sigue siendo $-g$, por lo que inmediatamente después la velocidad se vuelve negativa y el cuerpo comienza a descender. Al hacer $v=0$ en la ecuación de la velocidad se obtiene $0=v_0-gt$, por lo que el tiempo necesario para alcanzar el punto culminante es $\dfrac{v_0}{g}$. Al hacer $v=0$ en la relación sin el tiempo se obtiene $0=v_0^2-2g(y-y_0)$, por lo que la altura ganada es $\dfrac{v_0^2}{2g}$.
:::

:::esempio{titolo="Alturas iguales en instantes distintos"}
Una pelota parte de $y_0=0$ con $v_0=20\,\mathrm{m/s}$. Con $g=10\,\mathrm{m/s^2}$ se tiene $\dfrac12g=5$, por lo que $y=20t-5t^2$, en metros. Para determinar cuándo se alcanza la altura $15\,\mathrm m$ se resuelve $20t-5t^2=15$. Pasando todo al primer miembro y dividiendo entre $-5$ se obtiene $t^2-4t+3=0$, es decir, $(t-1)(t-3)=0$. Las soluciones son $t=1\,\mathrm s$ y $t=3\,\mathrm s$. La velocidad $v=20-10t$ en ambos instantes vale $+10$ y $-10\,\mathrm{m/s}$, respectivamente. Por tanto, en $1\,\mathrm s$ la pelota sube y en $3\,\mathrm s$ baja con la misma rapidez. El punto más alto corresponde a $t=\dfrac{20}{10}=2\,\mathrm s$ y $y=20\cdot2-5\cdot2^2=20\,\mathrm m$.

::grafico{f="20*x-5*x^2+0*sqrt(4-x)" xmin=0 xmax=4.5 ymin=0 ymax=22 punti="1,15,pieno,A;2,20,pieno,M;3,15,pieno,B" nomi="t (s),y (m)" titolo="A y B tienen la misma altura. La pendiente cambia de signo entre los dos puntos."}
:::

:::attenzione
La ecuación del movimiento vertical es válida hasta el contacto con el suelo. Tras el choque, el cuerpo se detiene o rebota, mientras que la parábola prolongada por debajo del suelo da alturas negativas y otras soluciones matemáticas que no describen el movimiento del cuerpo. Por tanto, en los problemas, antes de interpretar una solución de la ecuación se comprueba que el instante obtenido esté en el **dominio físico** del movimiento, es decir, entre el lanzamiento y el impacto.
:::

:::esempio{#radici-dominio titolo="Elección de la raíz que corresponde al movimiento observado"}
Se lanza un objeto hacia arriba desde una altura $15\,\mathrm m$ con velocidad $10\,\mathrm{m/s}$. Con $g=10\,\mathrm{m/s^2}$ y despreciando la resistencia del aire, la altura en metros vale $15+10t-5t^2$. En el suelo la altura es nula, por lo que $15+10t-5t^2=0$. Al dividir la ecuación entre $-5$ se obtiene $t^2-2t-3=0$. Los dos números cuyo producto es $-3$ y cuya suma es $-2$ son $1$ y $-3$, de modo que la ecuación se escribe $(t+1)(t-3)=0$. Sus **raíces**, es decir, las soluciones, son $t=-1\,\mathrm s$ y $t=3\,\mathrm s$.

La raíz $t=-1\,\mathrm s$ es anterior al lanzamiento y está fuera del intervalo del modelo. El impacto se produce después de $3\,\mathrm s$, con una velocidad $v=10-10\cdot3=-20\,\mathrm{m/s}$. El signo indica el descenso y la rapidez es $20\,\mathrm{m/s}$. El punto culminante se encuentra donde $10-10t=0$, es decir, en $1\,\mathrm s$, entre el lanzamiento y el impacto. Allí la velocidad se anula, pero la pendiente de la gráfica velocidad-tiempo, es decir, la aceleración, sigue siendo $-g$.

::grafico{f="10-10*x+0*sqrt(3-x)" xmin=0 xmax=3.2 ymin=-24 ymax=12 punti="0,10,pieno;1,0,pieno,M;3,-20,pieno" nomi="t (s),v (m/s)" legenda="v=10-10t" titolo="El movimiento físico comienza en t = 0 y termina en el suelo en t = 3 s. El punto M es el punto culminante."}
:::

:::osservazione{#asse-verticale titolo="La orientación del eje cambia los signos"}
Se lanza un objeto hacia arriba a $6\,\mathrm{m/s}$, con $g=10\,\mathrm{m/s^2}$. Si el eje es positivo hacia abajo, el lanzamiento se produce en el sentido negativo y la gravedad actúa en el positivo, por lo que se escribe $v_0=-6\,\mathrm{m/s}$ y $a=+10\,\mathrm{m/s^2}$. La velocidad vale $v=-6+10t$ y se anula para $10t=6$, es decir, $t=0{,}6\,\mathrm s$. Orientando el eje hacia arriba se tendría $v=6-10t$, que se anula para el mismo $t=0{,}6\,\mathrm s$. Los signos de las dos expresiones son opuestos y se llega a cero en el mismo instante.
:::
