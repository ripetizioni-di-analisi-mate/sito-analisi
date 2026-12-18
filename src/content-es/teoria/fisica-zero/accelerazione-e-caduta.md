---
titolo: Aceleración y caída libre
sommario: Cómo cambia la velocidad, cómo se calculan la posición y el tiempo en el movimiento con aceleración constante y cómo se describen la frenada, la caída y el lanzamiento vertical.
---

## Cambios de velocidad

:::definizione{#accelerazione-media titolo="Aceleración media"}
Un cuerpo puede desplazarse por una carretera recta mientras su velocidad cambia. Para describir el cambio, se comparan su velocidad final y su velocidad inicial y se tiene en cuenta cuánto tiempo ha transcurrido.

La **aceleración media** es la variación de velocidad dividida entre el intervalo de tiempo en el que se produce esa variación. Si $v_i$ es la velocidad inicial, $v_f$ la velocidad final y $\Delta t$ el tiempo transcurrido, entonces
$$
a_m = \frac{v_f-v_i}{\Delta t},
\qquad \Delta t>0.
$$
El símbolo $\Delta$ indica una diferencia. Las velocidades son componentes a lo largo de un eje con un sentido positivo elegido, por lo que pueden ser positivas o negativas. La aceleración se mide en $\mathrm{m/s^2}$, que se lee metros por segundo al cuadrado. Si una aceleración de $2\,\mathrm{m/s^2}$ se mantiene constante, la velocidad aumenta $2\,\mathrm{m/s}$ cada segundo.

Por ejemplo, la velocidad de un carrito pasa de $3\,\mathrm{m/s}$ a $11\,\mathrm{m/s}$ en $4\,\mathrm{s}$. La variación de velocidad es de $8\,\mathrm{m/s}$, por lo que
$$
a_m=\frac{11-3}{4}\,\mathrm{m/s^2}=2\,\mathrm{m/s^2}.
$$
Este valor describe la variación global en el intervalo. Para determinar cómo varía la velocidad durante esos cuatro segundos, se necesita más información sobre el movimiento.
:::

:::osservazione{#segni titolo="Signos de la velocidad y de la aceleración"}
El signo de la velocidad indica el sentido del movimiento. El signo de la aceleración indica el sentido de la variación de velocidad. Para determinar si un cuerpo acelera o frena, se comparan su velocidad y su aceleración en el mismo instante. Las reglas siguientes describen un intervalo completo si ambos signos se mantienen como se indica. La aceleración media por sí sola no describe todas las variaciones de velocidad dentro del intervalo.

- Si la velocidad y la aceleración tienen el mismo signo, el módulo de la velocidad aumenta.
- Si la velocidad y la aceleración tienen signos opuestos, el módulo de la velocidad disminuye hasta que el cuerpo se detiene, si llega a detenerse.

Un carrito cuya velocidad pasa de $-2\,\mathrm{m/s}$ a $-8\,\mathrm{m/s}$ en $3\,\mathrm{s}$ tiene una aceleración media de $-2\,\mathrm{m/s^2}$. El módulo de su velocidad aumenta de $2$ a $8\,\mathrm{m/s}$, por lo que su rapidez aumenta. Un signo negativo por sí solo no indica una frenada.
:::

## Movimiento con aceleración constante

:::definizione{#accelerazione-costante titolo="Movimiento uniformemente acelerado"}
Un movimiento rectilíneo es **uniformemente acelerado** si la aceleración se mantiene constante en el intervalo considerado. En ese caso, la velocidad varía en la misma cantidad en intervalos de tiempo iguales.

Se fija $t=0$ al comienzo del intervalo y se designa con $v_0$ la velocidad inicial. A partir de $a=\dfrac{v-v_0}{t}$ para $t>0$, al multiplicar por $t$ y sumar $v_0$ se obtiene
$$
v=v_0+at.
$$
La fórmula también es válida en $t=0$, donde da $v=v_0$. El producto $at$ tiene unidades de velocidad, ya que $\mathrm{m/s^2}$ multiplicado por $\mathrm{s}$ da $\mathrm{m/s}$.

Por ejemplo, con $v_0=2\,\mathrm{m/s}$ y $a=3\,\mathrm{m/s^2}$, las velocidades al cabo de $1$, $2$ y $3\,\mathrm{s}$ son $5$, $8$ y $11\,\mathrm{m/s}$, respectivamente. El aumento en cada segundo es de $3\,\mathrm{m/s}$. La gráfica velocidad-tiempo es una recta cuya pendiente da la aceleración.

::grafico{f="2+3*x+0*sqrt(x*(3-x))" punti="0,2,pieno;1,5,pieno;2,8,pieno;3,11,pieno" xmin=-1 xmax=4 ymin=-1 ymax=13 nomi="t,v" legenda="v=2+3t" titolo="Velocidad en $\mathrm{m/s}$ y tiempo en segundos. La velocidad aumenta $3\,\mathrm{m/s}$ cada segundo entre $0$ y $3\,\mathrm{s}$"}
:::

:::osservazione{#tempo-da-velocita titolo="Tiempo necesario para una variación de velocidad"}
Si $a$ es constante y distinta de cero, al despejar el tiempo de la ecuación de la velocidad se obtiene
$$
t=\frac{v-v_0}{a}.
$$
Para un cuerpo cuya velocidad pasa de $4\,\mathrm{m/s}$ a $10\,\mathrm{m/s}$ con una aceleración de $2\,\mathrm{m/s^2}$, el tiempo es $t=\dfrac{10-4}{2}\,\mathrm{s}=3\,\mathrm{s}$. Un tiempo negativo indicaría un instante anterior al origen de tiempos elegido. En un problema sobre el movimiento posterior a la salida, se consideran tiempos no negativos.
:::


:::osservazione{titolo="El origen de tiempos para un intervalo posterior"}
Cuando se estudia un movimiento que empieza en un instante $t_0$ distinto de cero, las fórmulas utilizan el tiempo transcurrido $t-t_0$. La velocidad inicial $v_0$ y la posición inicial $x_0$ se refieren ambas a ese instante inicial.
$$
v=v_0+a(t-t_0),
\qquad
x=x_0+v_0(t-t_0)+\frac{1}{2}a(t-t_0)^2.
$$
Por ejemplo, si la aceleración comienza cuando el reloj marca $5\,\mathrm{s}$, en el momento en que marca $8\,\mathrm{s}$ han transcurrido tres segundos de movimiento acelerado. Usar ocho segundos describiría un intervalo más largo que el dado. Si se pone el reloj a cero al comienzo de esta etapa, se puede escribir directamente $t$ en lugar de $t-t_0$. Las dos descripciones dan los mismos resultados si los datos iniciales se refieren a la misma situación física.
:::

## Posición en el movimiento acelerado

::::teorema{#legge-oraria titolo="Posición en función del tiempo con aceleración constante"}
Si en el instante $t=0$ un cuerpo tiene posición $x_0$ y velocidad $v_0$, y su aceleración $a$ es constante, entonces su posición en el instante $t$ es
$$
x=x_0+v_0t+\frac{1}{2}at^2.
$$
La diferencia $x-x_0$ es el desplazamiento. El término $v_0t$ da el desplazamiento que tendría el cuerpo si mantuviera su velocidad inicial. El término $\dfrac{1}{2}at^2$ tiene en cuenta la variación de velocidad.

:::dimostrazione
Se utiliza la velocidad media en un intervalo en el que la velocidad varía linealmente. En este caso, la velocidad media es la media aritmética de sus valores inicial y final,
$$
v_m=\frac{v_0+v}{2}.
$$
Esto se debe a que, en la gráfica velocidad-tiempo, el desplazamiento es el área con signo del trapecio comprendido entre la recta y el eje de tiempos. Al multiplicar la media de las dos alturas por la base se obtiene el área. Al sustituir $v=v_0+at$ se obtiene
$$
\begin{aligned}
x-x_0 &= v_m t \\[6pt]
&=\frac{v_0+v_0+at}{2}\,t \\[6pt]
&=v_0t+\frac{1}{2}at^2.
\end{aligned}
$$
Si la velocidad cambia de signo, se suman las áreas situadas por encima del eje y se restan las situadas por debajo, por lo que sigue siendo válida la misma ecuación del desplazamiento.
:::
::::

:::esempio{titolo="Un carrito que ya se mueve al principio"}
Un carrito se encuentra inicialmente en $x_0=1\,\mathrm{m}$, con velocidad $v_0=2\,\mathrm{m/s}$ y aceleración constante $a=2\,\mathrm{m/s^2}$. Al cabo de $3\,\mathrm{s}$, su posición es
$$
\begin{aligned}
x&=1\,\mathrm{m}+2\,\mathrm{m/s}\cdot3\,\mathrm{s}
+\frac{1}{2}\cdot2\,\mathrm{m/s^2}\cdot(3\,\mathrm{s})^2\\[6pt]
&=1\,\mathrm{m}+6\,\mathrm{m}+9\,\mathrm{m}\\[6pt]
&=16\,\mathrm{m}.
\end{aligned}
$$
El desplazamiento es $16-1=15\,\mathrm{m}$. La posición final y el desplazamiento son distintos porque el punto de partida del cuerpo no está en el origen.

::grafico{f="1+2*x+x^2+0*sqrt(x*(3-x))" punti="0,1,pieno;1,4,pieno;2,9,pieno;3,16,pieno" xmin=-1 xmax=4 ymin=-1 ymax=18 nomi="t,x" legenda="x=1+2t+t^2" titolo="Posición en metros y tiempo en segundos. Los desplazamientos en intervalos sucesivos de un segundo son $3$, $5$ y $7\,\mathrm{m}$"}
:::

## Velocidad y desplazamiento cuando no se conoce el tiempo

::::teorema{#velocita-spostamento titolo="Relación entre las dos velocidades y el desplazamiento"}
En un movimiento con aceleración constante, se pueden relacionar la velocidad inicial y la final con el desplazamiento aunque no se conozca el tiempo. La relación es
$$
v^2-v_0^2=2a\Delta x.
$$
Aquí $\Delta x=x-x_0$ indica el desplazamiento a lo largo del eje elegido. La velocidad y la aceleración conservan sus signos respecto de ese eje. Esta relación es útil, por ejemplo, cuando se conoce la distancia disponible para frenar y se quiere hallar la aceleración necesaria para detenerse.

:::dimostrazione
Se expresa el desplazamiento mediante la media aritmética de las velocidades, lo cual es válido porque la aceleración es constante. A continuación se multiplica por $2a$ y se utiliza $at=v-v_0$, con lo que se obtiene
$$
\begin{aligned}
\Delta x&=\frac{v_0+v}{2}\,t,\\[6pt]
2a\Delta x&=(v_0+v)at,\\[6pt]
&=(v_0+v)(v-v_0),\\[6pt]
&=v^2-v_0^2.
\end{aligned}
$$
Al desarrollar el último producto en cuatro términos, los dos términos cruzados $v_0v$ y $-vv_0$ se cancelan. Queda el cuadrado de la velocidad final menos el cuadrado de la velocidad inicial.
:::
::::

:::esempio{titolo="Aceleración necesaria para detenerse en una distancia dada"}
Un carrito que se mueve a $8\,\mathrm{m/s}$ se detiene tras recorrer $16\,\mathrm{m}$ con aceleración constante. Se toma como positivo el sentido del movimiento, por lo que el desplazamiento es positivo y la velocidad final es cero. Se obtiene
$$
\begin{aligned}
a&=\frac{v^2-v_0^2}{2\Delta x}\\[6pt]
&=\frac{0-(8\,\mathrm{m/s})^2}{2\cdot16\,\mathrm{m}}\\[6pt]
&=-2\,\mathrm{m/s^2}.
\end{aligned}
$$
El signo negativo es coherente con una frenada. A partir de la ecuación de la velocidad, el tiempo de detención es de $4\,\mathrm{s}$. La velocidad media es de $4\,\mathrm{m/s}$, por lo que su producto da la distancia indicada de $16\,\mathrm{m}$.
:::

:::osservazione{titolo="Elección del signo tras extraer una raíz cuadrada"}
Cuando la relación da $v^2$, al extraer su raíz cuadrada se obtiene el módulo de la velocidad. El sentido del movimiento determina entonces el signo de la componente $v$. Por ejemplo, si un cuerpo cae $5\,\mathrm{m}$ partiendo del reposo, con $g=10\,\mathrm{m/s^2}$ se obtiene una rapidez final de $10\,\mathrm{m/s}$. Con el eje positivo hacia abajo, se escribe $v=10\,\mathrm{m/s}$. Con el eje positivo hacia arriba, se escribe $v=-10\,\mathrm{m/s}$. Ambas descripciones representan el mismo movimiento. Los signos de las componentes cambian porque cambia el sentido positivo del eje elegido.
:::

## Desplazamiento a partir de una gráfica velocidad-tiempo

:::osservazione{#area-grafico titolo="Área con signo y desplazamiento"}
En una gráfica velocidad-tiempo, un rectángulo de base $\Delta t$ y altura $v$ tiene área $v\Delta t$. El producto tiene unidades de $\mathrm{m/s}\cdot\mathrm{s}=\mathrm{m}$, por lo que el área representa un desplazamiento. Con velocidad constante, el rectángulo da exactamente $\Delta x=v\Delta t$.

Si la velocidad aumenta linealmente desde cero, la región es un triángulo. Su área es la mitad del producto de la base por la altura. Un cuerpo cuya velocidad aumenta uniformemente de $0$ a $6\,\mathrm{m/s}$ en $3\,\mathrm{s}$ tiene un desplazamiento
$$
\Delta x=\frac{3\,\mathrm{s}\cdot6\,\mathrm{m/s}}{2}=9\,\mathrm{m}.
$$
Las regiones situadas por encima del eje de tiempos contribuyen positivamente y las situadas por debajo contribuyen negativamente. Para hallar la distancia recorrida, se suman los valores absolutos de las áreas de todos los tramos. Así se distingue el desplazamiento de la longitud del recorrido cuando el cuerpo vuelve sobre sus pasos.

::grafico{f="2*x+0*sqrt(x*(3-x))" area="2*x;0;0;3" punti="0,0,pieno;3,6,pieno" segmenti="3,0,3,6" xmin=-1 xmax=4 ymin=-1 ymax=8 nomi="t,v" legenda="v=2t" titolo="Con el tiempo en segundos y la velocidad en $\mathrm{m/s}$, el área del triángulo representa un desplazamiento de $9\,\mathrm{m}$"}
:::

## Frenada y detención

:::teorema{#frenata titolo="Tiempo de frenada y distancia de frenada"}
Se considera un cuerpo que inicialmente se mueve en el sentido positivo con velocidad $v_0>0$ y que frena con aceleración constante $a<0$. Su velocidad es cero cuando se detiene, por lo que
$$
0=v_0+at_{\mathrm{arresto}},
\qquad
 t_{\mathrm{arresto}}=-\frac{v_0}{a}.
$$
Durante la frenada, la velocidad media es $\dfrac{v_0}{2}$, por lo que la distancia de frenada es
$$
s_{\mathrm{frenata}}=\frac{v_0}{2}\,t_{\mathrm{arresto}}
=-\frac{v_0^2}{2a}.
$$
Ambos resultados son positivos porque $a$ es negativa. Con $v_0=12\,\mathrm{m/s}$ y $a=-3\,\mathrm{m/s^2}$, se obtiene $t_{\mathrm{arresto}}=4\,\mathrm{s}$ y $s_{\mathrm{frenata}}=24\,\mathrm{m}$. Estas relaciones describen la frenada *hasta el instante en que el cuerpo se detiene*.
:::

:::attenzione{titolo="El intervalo en el que se aplica la ecuación"}
Si se extiende la fórmula $v=12-3t$, con la velocidad en $\mathrm{m/s}$ y el tiempo en segundos, hasta $t=5\,\mathrm{s}$, se obtiene $v=-3\,\mathrm{m/s}$. Este valor describe un movimiento hacia atrás, mientras que un vehículo puede quedarse en reposo después de frenar. En ese caso, la ecuación de la frenada se aplica solo hasta $4\,\mathrm{s}$ y la velocidad es cero en todos los instantes posteriores. Las ecuaciones del movimiento se aplican en el intervalo en el que se cumplen las hipótesis dadas.
:::

## Caída desde el reposo

:::teorema{#caduta-libera titolo="Caída libre cerca de la superficie terrestre"}
Un cuerpo está en **caída libre** cuando la gravedad es la única fuerza que actúa sobre él. Cerca de la superficie terrestre, si la altura es pequeña en comparación con las dimensiones de la Tierra y la resistencia del aire es despreciable, la aceleración es constante, vertical y dirigida hacia abajo. Su módulo es aproximadamente $g=9{,}81\,\mathrm{m/s^2}$.

Se toma el eje dirigido hacia abajo, con el origen en el punto en que se suelta el cuerpo. Si el cuerpo parte del reposo, al cabo de un tiempo $t$ su velocidad y la distancia que ha caído son
$$
v=gt,
\qquad
h=\frac{1}{2}gt^2.
$$
La masa no aparece en estas relaciones. Dos cuerpos que se sueltan simultáneamente desde la misma altura caen del mismo modo si la resistencia del aire es despreciable para ambos. Una pluma que cae en el aire requiere un modelo que tenga en cuenta también la resistencia del aire.
:::

:::esempio{titolo="Tiempo de caída desde una altura dada"}
A partir de $h=\dfrac{1}{2}gt^2$, al multiplicar por $2$ y dividir entre $g$ se obtiene $t^2=\dfrac{2h}{g}$. El tiempo es no negativo, por lo que
$$
t=\sqrt{\frac{2h}{g}}.
$$
La raíz cuadrada de un número no negativo es el número no negativo cuyo cuadrado es el número de partida. Para $h=20\,\mathrm{m}$, con $g=10\,\mathrm{m/s^2}$ se obtiene $4\,\mathrm{s^2}$ para el cuadrado del tiempo, por lo que $t=2\,\mathrm{s}$. La velocidad justo antes de que el cuerpo llegue al suelo es $v=10\cdot2=20\,\mathrm{m/s}$ hacia abajo. El modelo termina en el primer contacto con el suelo.
:::

## Lanzamiento de un cuerpo hacia arriba

:::teorema{#lancio-verticale titolo="Subida y bajada con el mismo eje"}
Se toma el eje vertical positivo hacia arriba, con el origen en el punto de lanzamiento. Si la resistencia del aire es despreciable, un cuerpo lanzado hacia arriba con velocidad inicial $v_0>0$ tiene aceleración $a=-g$ durante todo el vuelo. Sus ecuaciones del movimiento son
$$
v=v_0-gt,
\qquad
 y=v_0t-\frac{1}{2}gt^2.
$$
Durante la subida, la velocidad es positiva y disminuye. Es cero en el punto más alto y negativa durante la bajada. La aceleración sigue siendo $-g$ incluso en el punto más alto, ya que la gravedad sigue actuando.

Al imponer $v=0$ se obtiene el tiempo necesario para alcanzar el punto más alto, $t_s=\dfrac{v_0}{g}$. Al sustituir este tiempo en la ecuación de la posición se obtiene la altura máxima sobre el punto de lanzamiento, $h_{\max}=\dfrac{v_0^2}{2g}$. El cuerpo vuelve a la altura de lanzamiento en $t_r=\dfrac{2v_0}{g}$, siempre que pueda llegar a esa altura sin encontrar ningún obstáculo.
:::

:::esempio{titolo="Un lanzamiento con una velocidad inicial de diez metros por segundo"}
Con $g=10\,\mathrm{m/s^2}$ y $v_0=10\,\mathrm{m/s}$ se obtiene un tiempo de subida de $1\,\mathrm{s}$ y una altura máxima de $5\,\mathrm{m}$. Al cabo de $2\,\mathrm{s}$, el cuerpo vuelve a su altura inicial con velocidad $-10\,\mathrm{m/s}$. En este intervalo, el desplazamiento total es cero, mientras que la distancia recorrida es $5+5=10\,\mathrm{m}$.

::grafico{f="10*x-5*x^2+0*sqrt(x*(2-x))" punti="0,0,pieno;1,5,pieno;2,0,pieno" xmin=-1 xmax=3 ymin=-1 ymax=7 nomi="t,y" legenda="y=10t-5t^2" titolo="Altura en metros y tiempo en segundos. El cuerpo alcanza $5\,\mathrm{m}$ en $1\,\mathrm{s}$ y vuelve a su altura inicial en $2\,\mathrm{s}$"}
:::
