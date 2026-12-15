---
titolo: "Movimientos en el plano"
sommario: "Componentes y velocidad, lanzamientos en el vacío, trayectorias y aceleración en el movimiento circular."
---

## Descripción del movimiento en dos dimensiones

:::definizione{#componenti-moto titolo="Posición, velocidad y aceleración en el plano"}
Un **punto material** es un cuerpo del que solo interesa la posición porque sus dimensiones son pequeñas respecto a las distancias que recorre. En el plano se fijan dos ejes perpendiculares, el eje $x$, horizontal y orientado hacia la derecha, y el eje $y$, vertical y orientado hacia arriba. La posición del punto viene dada por sus dos **coordenadas**, la abscisa $x$ y la ordenada $y$. Durante el movimiento ambas dependen del mismo tiempo $t$. Las funciones $x(t)$ y $y(t)$ se llaman **ecuaciones de posición** y, para cada instante $t$, el par $(x(t),y(t))$ indica el punto en el que se encuentra el cuerpo. Con $x(t)=2t$ y $y(t)=t^2$, por ejemplo, en el instante $t=1\,\mathrm s$ el cuerpo está en el punto $(2\,;1)\,\mathrm m$.

La **trayectoria** es la curva formada por todos los puntos por los que pasa el cuerpo. Se obtiene eliminando $t$. Para ello, se despeja $t$ en una de las ecuaciones de posición y se sustituye el resultado en la otra. La trayectoria por sí sola no indica en qué instante pasa el cuerpo por cada punto ni en qué sentido recorre la curva.

La **velocidad** es un vector, es decir, una magnitud con un módulo (la longitud de la flecha), una dirección y un sentido. Sus **componentes** $v_x$ y $v_y$ indican con qué rapidez cambian $x$ y $y$. El símbolo $\Delta$ (delta) indica la variación de una magnitud. Así, $\Delta x$ es la abscisa final menos la inicial. El vector que va de la posición inicial a la final se llama **desplazamiento** y tiene componentes $\Delta x$ y $\Delta y$. En un intervalo de duración $\Delta t$, los cocientes $\dfrac{\Delta x}{\Delta t}$ y $\dfrac{\Delta y}{\Delta t}$ son las componentes de la **velocidad media**, es decir, del desplazamiento dividido por $\Delta t$. Al calcularlos en intervalos cada vez más cortos, esos mismos cocientes tienden a las **pendientes** instantáneas de las dos ecuaciones de posición, es decir, a las componentes $v_x$ y $v_y$ de la velocidad en el instante considerado. La velocidad es **tangente** a la trayectoria, es decir, tiene la dirección de la recta que toca la curva en ese punto, y apunta en el sentido del movimiento. Esto se cumple en los puntos donde la curva no forma esquinas y la velocidad no es nula.

Las dos componentes son perpendiculares, por lo que el módulo de la velocidad se calcula con el teorema de Pitágoras. Este módulo se llama **rapidez**.
$$
v=\sqrt{v_x^2+v_y^2}.
$$
A partir de $v_x=6\,\mathrm{m/s}$ y $v_y=-8\,\mathrm{m/s}$ se obtiene $v=\sqrt{36+64}\,\mathrm{m/s}=\sqrt{100}\,\mathrm{m/s}=10\,\mathrm{m/s}$. El signo de $v_x$ indica que la flecha apunta hacia la derecha y el de $v_y$ que apunta hacia abajo. Sumar $6$ y $-8$ mezclaría contribuciones a lo largo de ejes perpendiculares. En cambio, la **rapidez media** en un trayecto es la longitud del recorrido dividida por la duración. Supera al módulo de la velocidad media cuando el recorrido no es un segmento rectilíneo recorrido siempre en el mismo sentido.

La **aceleración** es la variación vectorial de la velocidad con el tiempo. En un intervalo $\Delta t$, la **aceleración media** se calcula componente a componente.
$$
\vec a_m=\left(\frac{\Delta v_x}{\Delta t}\,;\frac{\Delta v_y}{\Delta t}\right).
$$
Si en $0{,}5\,\mathrm s$ la velocidad pasa de $(4\,;0)\,\mathrm{m/s}$ a $(4\,;-5)\,\mathrm{m/s}$, se tiene $\Delta v_x=0$ y $\Delta v_y=-5\,\mathrm{m/s}$, por lo que se obtiene $\vec a_m=(0\,;-10)\,\mathrm{m/s^2}$, vertical y hacia abajo.

Una velocidad puede cambiar tanto de módulo como de dirección. La parte de la aceleración paralela a la velocidad, llamada **componente tangencial**, cambia la rapidez. La parte perpendicular a la velocidad, llamada **componente normal**, cambia la dirección. Por tanto, un movimiento de rapidez constante puede tener una aceleración distinta de cero, como ocurre cuando un punto describe una circunferencia. En un lanzamiento sin resistencia del aire, en cambio, la aceleración es vertical, dirigida hacia abajo y constante cerca del suelo.
:::

:::osservazione{titolo="Interpretación de un ángulo y una proyección"}
El ángulo $\theta$ (theta) de una velocidad se mide desde el semieje $x$ positivo y se considera positivo en sentido antihorario. El cociente $\dfrac{v_y}{v_x}$ es la tangente de $\theta$, por lo que el ángulo se obtiene con la función $\arctan$ (arcotangente), que devuelve el ángulo de tangente dada. Para la velocidad $(6\,;-8)\,\mathrm{m/s}$, el ángulo es
$$
\theta=\arctan\left(\frac{-8}{6}\right)=-\arctan\left(\frac{8}{6}\right)\simeq-53^\circ.
$$
El ángulo negativo se mide en sentido horario, de acuerdo con la componente horizontal positiva y la vertical negativa.

Un **vector unitario** es un vector de módulo $1$ que indica solo una dirección y un sentido. El vector $\hat e=\left(\dfrac35\,;\dfrac45\right)$ es unitario porque $\dfrac{9}{25}+\dfrac{16}{25}=1$. Una cámara orientada según $\hat e$ registra la componente de la velocidad en esa dirección, es decir, la proyección de la flecha $\vec v$ sobre la recta de $\hat e$. Se multiplican las componentes de la velocidad por las componentes correspondientes del vector unitario y se suman los dos productos. Esta operación se llama **producto escalar** y se representa con un punto.
$$
\vec v\cdot\hat e=\left(6\cdot\frac35-8\cdot\frac45\right)\,\mathrm{m/s}=\left(\frac{18}{5}-\frac{32}{5}\right)\,\mathrm{m/s}=-2{,}8\,\mathrm{m/s}.
$$
El signo indica que la proyección se mueve en sentido opuesto a $\hat e$.
:::

:::esempio{titolo="Una trayectoria recorrida a dos ritmos"}
Dos carritos idealizados siguen $A(t)=(2t\,;t^2)$ y $B(t)=(4t\,;4t^2)$ en unidades del SI (Sistema Internacional, con longitudes en metros y tiempos en segundos) para $t\geq0$. Para A, de $x=2t$ se obtiene $t=\dfrac{x}{2}$ y la ecuación de $y$ pasa a ser $y=\left(\dfrac x2\right)^2=\dfrac{x^2}{4}$. Para B, de $x=4t$ se obtiene $t=\dfrac{x}{4}$ y resulta $y=4\left(\dfrac x4\right)^2=\dfrac{4x^2}{16}=\dfrac{x^2}{4}$. Ambos cálculos dan, por tanto, $y=\dfrac{x^2}{4}$ para $x\geq0$, una parábola. El punto $P=(2\,;1)\,\mathrm m$ pertenece a la curva. A lo alcanza cuando $2t=2$, es decir, después de un segundo, y B cuando $4t=2$, es decir, después de medio segundo.

Las componentes de la velocidad son las pendientes instantáneas de $x(t)$ y $y(t)$. La pendiente de $2t$ vale $2$ en todo instante. Para $t^2$ se calcula el cociente en un intervalo breve $\delta$,
$$
\frac{(t+\delta)^2-t^2}{\delta}=\frac{2t\delta+\delta^2}{\delta}=2t+\delta,
$$
que tiende a $2t$ cuando $\delta$ se hace cada vez más pequeño. Análogamente, la pendiente de $4t^2$ es $8t$. Por tanto, en P las velocidades valen $(2\,;2\cdot1)\,\mathrm{m/s}=(2\,;2)\,\mathrm{m/s}$ para A y $(4\,;8\cdot0{,}5)\,\mathrm{m/s}=(4\,;4)\,\mathrm{m/s}$ para B. Las dos flechas tienen la misma dirección tangente y el módulo de la de B es el doble. Como la componente vertical crece según $2t$ para A y según $8t$ para B, las aceleraciones son verticales y tienen módulos respectivos $2$ y $8\,\mathrm{m/s^2}$. Por tanto, una misma curva se puede recorrer con velocidades y aceleraciones distintas.

::grafico{curve="t,t^2/4,0,3.7" punti="2,1,pieno" vettori="2,1,3,2;2,1,2.5,1.5" segmenti="2,0,2,1;0,1,2,1" etichette="1.73,1.24,P;2.46,1.81,v A;3.03,2.12,v B" xmin=-0.2 xmax=4.05 ymin=-0.3 ymax=3.8 uguale=1 nomi="x (m),y (m)" titolo="Los dos carritos recorren la misma parábola. En P, las longitudes de las flechas son proporcionales a las rapideces."}
:::

## El lanzamiento horizontal

:::teorema{#lancio-orizzontale titolo="Movimientos independientes a lo largo de los ejes"}
Se supone que la resistencia del aire es despreciable, que el suelo es horizontal y que la aceleración de la gravedad $g$ es uniforme, es decir, igual en todos los puntos, vertical y dirigida hacia abajo. Cerca de la superficie terrestre $g\simeq9{,}8\,\mathrm{m/s^2}$, valor que en los ejercicios suele redondearse a $10\,\mathrm{m/s^2}$. Se toma $x$ horizontal y $y$ hacia arriba. La gravedad actúa solo a lo largo de $y$, por lo que la componente $v_x$ se mantiene constante, mientras que $v_y$ disminuye en $g$ cada segundo. Si el cuerpo parte de $(0,h)$ con velocidad horizontal $v_0>0$, las ecuaciones son
$$
x(t)=v_0t,\qquad y(t)=h-\tfrac12gt^2.
$$
La primera es la ecuación del movimiento rectilíneo uniforme y la segunda la del movimiento uniformemente acelerado con velocidad inicial nula.

El movimiento vertical parte del reposo y determina el tiempo de llegada $t_f$. En el suelo $y=0$, por lo que
$$
h=\tfrac12gt_f^2\quad\Longrightarrow\quad t_f^2=\frac{2h}{g}\quad\Longrightarrow\quad t_f=\sqrt{\frac{2h}{g}},
$$
donde se toma la raíz positiva porque el tiempo de vuelo es positivo. El movimiento horizontal continúa sin aceleración durante ese mismo tiempo. La distancia horizontal entre el punto de lanzamiento y el de llegada se llama **alcance** y vale $R=v_0t_f=v_0\sqrt{\dfrac{2h}{g}}$. El alcance es, por tanto, proporcional a $v_0$ y a la raíz cuadrada de $h$. Cuadruplicar $h$ multiplica el tiempo por $\sqrt4=2$ y, con $v_0$ fija, duplica también la distancia.

Con $h=5\,\mathrm m$, $v_0=6\,\mathrm{m/s}$ y $g=10\,\mathrm{m/s^2}$ se tiene $t_f=\sqrt{\dfrac{2\cdot5}{10}}\,\mathrm s=1\,\mathrm s$ y $R=(6\cdot1)\,\mathrm m=6\,\mathrm m$. Justo antes del impacto $v_x=6\,\mathrm{m/s}$ y $v_y=-gt_f=-10\,\mathrm{m/s}$, por lo que la velocidad tiene componentes $(6,-10)\,\mathrm{m/s}$. Su dirección es oblicua porque la componente horizontal mantiene su valor inicial y la vertical aumenta en módulo. Al escribir $t=\dfrac{x}{v_0}$ en la ecuación vertical se obtiene la ecuación de la trayectoria, una parábola.
$$
y=h-\frac12g\left(\frac{x}{v_0}\right)^2=h-\frac{g}{2v_0^2}x^2.
$$
La parábola solo describe el movimiento en el tramo de $x=0$ a $x=R$, porque el vuelo termina al entrar en contacto con el suelo.
:::

::grafico{curve="6*t,5-5*t^2,0,1" punti="0,5,pieno;6,0,pieno" vettori="0,5,2,5,v_0" xmin=-0.6 xmax=7 ymin=-0.5 ymax=6.5 nomi="x (m),y (m)" titolo="El lanzamiento horizontal describe una parábola hasta el suelo"}

:::esempio{titolo="Estimación de la aceleración a partir de los fotogramas"}
Una cámara mide la posición de una esfera lanzada horizontalmente. Cada altura leída puede diferir de la real en aproximadamente $0{,}02\,\mathrm m$. Esta es la **incertidumbre** de la lectura. Se toma como referencia la primera lectura, con $x=0$ y $h=4{,}90\,\mathrm m$. Las abscisas aumentan un metro cada quinto de segundo, por lo que la rapidez horizontal es $\dfrac{1\,\mathrm m}{0{,}20\,\mathrm s}=5\,\mathrm{m/s}$. Las alturas previstas se calculan con $g=9{,}80\,\mathrm{m/s^2}$, es decir, con $y=4{,}90-4{,}90\,t^2$ en unidades del SI. Por ejemplo, en $t=0{,}20\,\mathrm s$ se tiene $y=4{,}90-4{,}90\cdot0{,}04=4{,}704$.

| $t$ (s) | $x$ (m) | $y$ leída (m) | $y$ prevista (m) |
| ---: | ---: | ---: | ---: |
| 0,00 | 0,00 | 4,90 | 4,900 |
| 0,20 | 1,00 | 4,70 | 4,704 |
| 0,40 | 2,00 | 4,10 | 4,116 |

El descenso $h-y$ vale $\tfrac12gt^2$. Por tanto, la gráfica del descenso en función de $t^2$ es una recta que pasa por el origen con pendiente $\dfrac g2$. La última lectura da $h-y=(4{,}90-4{,}10)\,\mathrm m=0{,}80\,\mathrm m$ en $t^2=0{,}16\,\mathrm{s^2}$, de donde
$$
\frac g2=\frac{0{,}80}{0{,}16}\,\mathrm{m/s^2}=5\,\mathrm{m/s^2},\qquad g\simeq10\,\mathrm{m/s^2}.
$$
Con $9{,}80\,\mathrm{m/s^2}$, el valor absoluto de la diferencia entre la altura leída y la prevista es como máximo $(4{,}116-4{,}10)\,\mathrm m=0{,}016\,\mathrm m$, menor que la incertidumbre. Con $10\,\mathrm{m/s^2}$, las alturas previstas, $4{,}70$ y $4{,}10\,\mathrm m$, coinciden con las leídas. Ambos valores de $g$ son, por tanto, compatibles con estas lecturas. Para distinguirlos se necesitarían alturas más precisas o fotogramas más separados en el tiempo, siempre antes del contacto.

La estimación también puede obtenerse con los dos últimos fotogramas. Al restar las ecuaciones $y_1=h-\tfrac12gt_1^2$ y $y_2=h-\tfrac12gt_2^2$ se elimina $h$ y queda $y_1-y_2=\tfrac12g\left(t_2^2-t_1^2\right)$. Esto resulta útil si el lanzamiento no aparece entre los fotogramas, pero se conoce el tiempo transcurrido desde la salida. La diferencia de alturas es $(4{,}70-4{,}10)\,\mathrm m=0{,}60\,\mathrm m$ y la de los cuadrados de los tiempos es $(0{,}16-0{,}04)\,\mathrm{s^2}=0{,}12\,\mathrm{s^2}$. El cociente $\dfrac{0{,}60}{0{,}12}\,\mathrm{m/s^2}=5\,\mathrm{m/s^2}$ es la mitad de $g$, por lo que también en este caso $g\simeq10\,\mathrm{m/s^2}$.

::grafico{f="4.9*x" punti="0,0,pieno;0.04,0.2,pieno;0.16,0.8,pieno" segmenti="0.04,0,0.04,0.2;0.16,0,0.16,0.8" etichette="0.032,-0.069,0,04;0.152,-0.069,0,16;0.043,0.268,0,20;0.146,0.873,0,80" xmin=0 xmax=0.188 ymin=0 ymax=1 nomi="t² (s²),h − y (m)" legenda="g=9{,}80\,\mathrm{m/s^2}" titolo="Las medidas de la caída en función del tiempo al cuadrado están próximas a la recta prevista."}
:::

## El lanzamiento oblicuo

:::teorema{#lancio-obliquo titolo="Tiempo de vuelo, altura máxima y alcance"}
Sea $\theta$ el ángulo entre la velocidad de lanzamiento y el semieje positivo $x$. La flecha $\vec v_0$ es la hipotenusa de un triángulo rectángulo cuyos catetos son las componentes iniciales, por lo que
$$
v_{0x}=v_0\cos\theta,\qquad v_{0y}=v_0\sin\theta,
$$
donde el coseno $\cos\theta$ y el seno $\sin\theta$ son, respectivamente, el cociente entre el cateto adyacente al ángulo $\theta$ y la hipotenusa y el cociente entre el cateto opuesto y la hipotenusa. Con $v_0=10\,\mathrm{m/s}$ y un ángulo de aproximadamente $37^\circ$, para el que $\cos\theta=0{,}8$ y $\sin\theta=0{,}6$, las componentes son $8\,\mathrm{m/s}$ y $6\,\mathrm{m/s}$. Con salida desde $(0,h)$ y sin resistencia del aire, las ecuaciones de posición son
$$
x=v_{0x}t,\qquad y=h+v_{0y}t-\tfrac12gt^2,
$$
y la componente vertical de la velocidad vale $v_y=v_{0y}-gt$. Si $v_{0y}>0$, el cuerpo sube hasta el punto más alto, llamado **vértice**, donde $v_y=0$. Esto ocurre en el instante $t_A=\dfrac{v_{0y}}{g}$. Al sustituir $t_A$ en la ecuación vertical se obtiene el aumento de altura
$$
H=v_{0y}\cdot\frac{v_{0y}}{g}-\frac12g\left(\frac{v_{0y}}{g}\right)^2=\frac{v_{0y}^2}{g}-\frac{v_{0y}^2}{2g}=\frac{v_{0y}^2}{2g}.
$$
En el vértice, la velocidad es horizontal y vale $v_{0x}$ si $v_{0x}$ no es nula.

Si la salida y la llegada están a la misma altura, se impone $y(t)=h$, es decir, $v_{0y}t-\tfrac12gt^2=0$. Al sacar $t$ como factor común se obtiene $t\left(v_{0y}-\tfrac12gt\right)=0$. La primera solución es el lanzamiento, $t=0$. La segunda es el tiempo de vuelo $t_f=\dfrac{2v_{0y}}{g}$, el doble del tiempo de subida. Al multiplicar por $v_{0x}$ y usar la fórmula del ángulo doble $\sin(2\theta)=2\sin\theta\cos\theta$ se obtiene el alcance
$$
R=\frac{2v_{0x}v_{0y}}g=\frac{2v_0^2\sin\theta\cos\theta}{g}=\frac{v_0^2\sin(2\theta)}g .
$$
Para $0<\theta<90^\circ$ y con $v_0$ fija, el seno vale como máximo $1$ y alcanza ese valor para $2\theta=90^\circ$. El alcance es, por tanto, máximo para $\theta=45^\circ$. Dos ángulos se llaman complementarios si su suma es $90^\circ$, como $30^\circ$ y $60^\circ$. En estas condiciones, los ángulos complementarios tienen el mismo alcance porque sus dobles suman $180^\circ$ y $\sin\alpha=\sin(180^\circ-\alpha)$. En cambio, los tiempos de vuelo y las alturas máximas son distintos porque dependen de la componente vertical.

Si la altura de llegada es distinta, se resuelve la ecuación vertical con la nueva altura. En el caso $x=8t$, $y=15+5t-5t^2$ en unidades del SI, el suelo $y=0$ da $5t^2-5t-15=0$, es decir, $t^2-t-3=0$. La solución positiva es
$$
t=\frac{1+\sqrt{1+12}}{2}\,\mathrm s=\frac{1+\sqrt{13}}{2}\,\mathrm s\simeq2{,}30\,\mathrm s,
$$
y el punto de impacto I tiene abscisa $x\simeq(8\cdot2{,}30)\,\mathrm m\simeq18{,}4\,\mathrm m$. La fórmula para la misma altura daría $t_f=\dfrac{2\cdot5}{10}\,\mathrm s=1\,\mathrm s$, que corresponde al regreso a la altura inicial de quince metros, en el punto P de abscisa $8\,\mathrm m$. En la gráfica, L es el punto de lanzamiento y A representa el vértice. Se alcanza en el instante $t=0{,}5\,\mathrm s$, en el punto $(4\,;16{,}25)\,\mathrm m$.
:::

::grafico{curve="8*t,15+5*t-5*t^2,0,2.302775638" punti="0,15,pieno,L;4,16.25,pieno,A;8,15,pieno,P;18.4222051,0,pieno" etichette="17.85,1.2,I" segmenti="0,15,8,15" xmin=-0.5 xmax=21 ymin=-0.5 ymax=18.5 nomi="x (m),y (m)" titolo="El regreso a la altura inicial precede al impacto contra el suelo"}

:::esempio{titolo="Dos pasos a la misma altura"}
Una pelota parte de una altura $1{,}5\,\mathrm m$ con rapidez horizontal $4\,\mathrm{m/s}$. A la altura $5{,}25\,\mathrm m$ se observan dos pasos al cabo de $0{,}5\,\mathrm s$ y $1{,}5\,\mathrm s$. Se desprecia el aire y se usa $g=10\,\mathrm{m/s^2}$. Dado que $v_y$ disminuye linealmente, los dos pasos a la misma altura son simétricos respecto al vértice. En efecto, al igualar las alturas $v_{0y}t_1-\tfrac12gt_1^2=v_{0y}t_2-\tfrac12gt_2^2$ se obtiene
$$
v_{0y}(t_2-t_1)=\frac12g\left(t_2^2-t_1^2\right)=\frac12g(t_2-t_1)(t_2+t_1),
$$
y al dividir por $t_2-t_1$
$$
v_{0y}=\frac{g(t_1+t_2)}{2}=\frac{10\cdot(0{,}5+1{,}5)}{2}\,\mathrm{m/s}=10\,\mathrm{m/s}.
$$
El vértice se alcanza en $t=\dfrac{v_{0y}}{g}=1\,\mathrm s$, a mitad de camino entre los dos pasos, por lo que la altura máxima es $(1{,}5+10\cdot1-5\cdot1^2)\,\mathrm m=6{,}5\,\mathrm m$. En la primera observación $x=(4\cdot0{,}5)\,\mathrm m=2\,\mathrm m$ y la pelota sube a $v_y=(10-10\cdot0{,}5)\,\mathrm{m/s}=5\,\mathrm{m/s}$. En la segunda $x=6\,\mathrm m$ y la pelota baja a $v_y=-5\,\mathrm{m/s}$. Así, dos lecturas de la misma altura pueden identificar lugares y sentidos distintos.

::grafico{curve="4*t,1.5+10*t-5*t^2,0,2.140175425" punti="0,1.5,pieno;2,5.25,pieno;4,6.5,pieno;6,5.25,pieno" segmenti="2,5.25,6,5.25;2,0,2,5.25;6,0,6,5.25" etichette="0.14,1.23,L;1.76,5.61,P;4.02,6.95,A;6.1,5.56,Q" xmin=-0.2 xmax=9.2 ymin=-0.5 ymax=8 nomi="x (m),y (m)" titolo="La misma altura corresponde a P en la subida y a Q en la bajada. A es el punto más alto."}
:::

:::osservazione{titolo="Comprobación de las dos coordenadas de un punto"}
En el lanzamiento anterior, los dos instantes observados dan la altura $5{,}25\,\mathrm m$. Se quiere saber si, a esa altura, la pelota atraviesa una abertura situada en $x=5\,\mathrm m$. La ecuación horizontal $x=4t$ da $t=\dfrac54\,\mathrm s=1{,}25\,\mathrm s$. En ese instante la pelota está a
$$
y=\left(1{,}5+10\cdot1{,}25-5\cdot1{,}25^2\right)\,\mathrm m\simeq6{,}19\,\mathrm m,
$$
por lo que pasa por encima de la abertura. Para alcanzar un punto dado, las dos coordenadas deben coincidir en el mismo instante.
:::

:::esempio{titolo="Mismo alcance y vértices distintos"}
Dos lanzamientos empiezan y terminan a altura cero. Las componentes iniciales son $(8\,;6)\,\mathrm{m/s}$ y $(6\,;8)\,\mathrm{m/s}$. Ambos se realizan a $\sqrt{64+36}\,\mathrm{m/s}=10\,\mathrm{m/s}$. Los ángulos son complementarios porque al intercambiar las componentes el seno de un ángulo se convierte en el coseno del otro. Con $g=10\,\mathrm{m/s^2}$, los tiempos de vuelo son
$$
t_A=\frac{2\cdot6}{10}\,\mathrm s=1{,}2\,\mathrm s,\qquad t_B=\frac{2\cdot8}{10}\,\mathrm s=1{,}6\,\mathrm s.
$$
El alcance es $(8\cdot1{,}2)\,\mathrm m=(6\cdot1{,}6)\,\mathrm m=9{,}6\,\mathrm m$ en ambos casos. El lanzamiento más inclinado asciende $\dfrac{8^2}{2\cdot10}\,\mathrm m=3{,}2\,\mathrm m$, mientras que el primero asciende $\dfrac{6^2}{2\cdot10}\,\mathrm m=1{,}8\,\mathrm m$. Para evaluar el paso por encima de un obstáculo también hay que conocer la forma de la trayectoria. El vértice se alcanza a la mitad del tiempo de vuelo, por lo que a la mitad del alcance, $x=4{,}8\,\mathrm m$, cada cuerpo está en su vértice. Un borde a la altura $2{,}5\,\mathrm m$ en esa posición queda, por tanto, superado por el segundo cuerpo y no por el primero.

::grafico{curve="8*t,6*t-5*t^2,0,1.2;6*t,8*t-5*t^2,0,1.6" punti="4.8,1.8,pieno;4.8,3.2,pieno;9.6,0,pieno" segmenti="4.8,0,4.8,3.2" etichette="4.98,1.98,A;4.98,3.38,B;9.65,0.27,I" xmin=0 xmax=10.55 ymin=-0.15 ymax=4 nomi="x (m),y (m)" legenda="A;B" titolo="Las dos trayectorias llegan a I. Los vértices se sitúan en la misma abscisa y a distintas alturas."}
:::

## Ángulos y velocidad angular

:::definizione{#radianti titolo="El radián"}
En una circunferencia de radio $r$, un ángulo con vértice en el centro abarca un arco de longitud $s$. La medida del ángulo en **radianes** (símbolo $\mathrm{rad}$) es el cociente entre el arco y el radio, $\theta=\dfrac{s}{r}$. El arco se considera con signo, positivo si se recorre en sentido antihorario. En una circunferencia de radio $4\,\mathrm m$, un arco de $6\,\mathrm m$ corresponde a $\dfrac64\,\mathrm{rad}=1{,}5\,\mathrm{rad}$. Una vuelta completa tiene un arco de $2\pi r$, por lo que mide $\dfrac{2\pi r}{r}=2\pi$ radianes, con $\pi\simeq3{,}14$. Por tanto, $360^\circ=2\pi\,\mathrm{rad}$ y $180^\circ=\pi\,\mathrm{rad}$. Un ángulo recto vale $\dfrac\pi2\,\mathrm{rad}$.

La **velocidad angular** $\omega$ (omega) es la variación de ángulo dividida por el tiempo, $\omega=\dfrac{\Delta\theta}{\Delta t}$, y se mide en $\mathrm{rad/s}$. Con el sentido antihorario positivo, una rotación horaria tiene $\omega$ negativa. Su módulo se llama rapidez angular. El **periodo** $T$ es el tiempo que dura una vuelta completa. La **frecuencia** $f$ es el número de vueltas por segundo y se mide en hercios ($1\,\mathrm{Hz}$ = una vuelta por segundo). Su valor es $f=\dfrac1T$. En el movimiento circular uniforme, es decir, con rapidez constante, en un periodo el ángulo aumenta en $2\pi$, por lo que la rapidez angular es
$$
\omega=\frac{2\pi}{T}=2\pi f.
$$
Si un rotor da treinta vueltas por minuto, la frecuencia es $\dfrac{30}{60}\,\mathrm{Hz}=0{,}5\,\mathrm{Hz}$, es decir, media vuelta por segundo, y el periodo es $2\,\mathrm s$. Por tanto, $\omega=2\pi\cdot0{,}5\,\mathrm{rad/s}=\pi\,\mathrm{rad/s}$.

De $s=r\theta$ se deduce que en un intervalo $\Delta t$ el punto recorre el arco $\Delta s=r\,\Delta\theta$. Al dividir por $\Delta t$ se obtiene la **velocidad tangencial**, es decir, la rapidez a lo largo de la circunferencia,
$$
v_t=\frac{\Delta s}{\Delta t}=r\,\frac{\Delta\theta}{\Delta t}=r\omega,
$$
válida cuando $\theta$ se mide en radianes. Con el doble de radio y la misma velocidad angular, el punto recorre un arco doble en el mismo tiempo. En un disco **rígido**, es decir, que no se deforma, todos los puntos giran el mismo ángulo en el mismo tiempo y completan una vuelta en el mismo periodo. Sin embargo, los más alejados del eje tienen mayor velocidad tangencial y un punto sobre el eje, con $r=0$, tiene velocidad tangencial nula. Dos discos que se tocan por los bordes y giran sin deslizar tienen la misma velocidad tangencial en el punto de contacto, por lo que $r_1\omega_1=r_2\omega_2$. Con $r_1=0{,}30\,\mathrm m$, $\omega_1=4\,\mathrm{rad/s}$ y $r_2=0{,}10\,\mathrm m$ se tiene $v_t=1{,}2\,\mathrm{m/s}$ y $\omega_2=\dfrac{1{,}2}{0{,}10}\,\mathrm{rad/s}=12\,\mathrm{rad/s}$. El ángulo mide cuánto gira el cuerpo y, multiplicado por el radio, da la distancia recorrida a lo largo de la circunferencia.
:::

:::esempio{titolo="Reconstrucción de una rotación a partir de dos fotos"}
Dos fotos separadas por $0{,}20\,\mathrm s$ muestran una marca en el borde del disco, primero a la derecha del centro (punto A) y después justo encima (punto B). El disco gira uniformemente en sentido antihorario. Entre las dos imágenes, la marca recorre al menos un cuarto de vuelta, es decir, $\dfrac\pi2\,\mathrm{rad}$, y puede haber dado también vueltas completas, cada una de $2\pi\,\mathrm{rad}$. La rotación es, por tanto, $\Delta\theta=\dfrac{\pi}{2}+2k\pi$, donde el entero $k=0,1,2,\ldots$ cuenta las vueltas completas adicionales.

Si una observación continua confirma que entre las dos fotos ha transcurrido menos de una vuelta, se tiene $k=0$. Al dividir el ángulo por la duración se obtiene
$$
\omega=\frac{\frac{\pi}{2}}{0{,}20}\,\mathrm{rad/s}=\frac{\pi}{2}\cdot\frac{1}{0{,}20}\,\mathrm{rad/s}=\frac{5\pi}{2}\,\mathrm{rad/s}.
$$
Con $k=1$, el ángulo aumenta en $2\pi$ y la velocidad angular en $\dfrac{2\pi}{0{,}20}\,\mathrm{rad/s}=10\pi\,\mathrm{rad/s}$. Por tanto, esta velocidad mayor produciría las mismas dos imágenes tras una vuelta adicional. Contar los pasos intermedios o tomar fotos con mayor frecuencia permite resolver esta ambigüedad.

Si, en cambio, solo se conocen las dos posiciones y se descarta una vuelta entera, queda por determinar el sentido de rotación. Una rotación horaria de tres cuartos de vuelta conecta los mismos dos puntos. Con ángulos positivos en sentido antihorario se tiene $\Delta\theta=-\dfrac{3\pi}{2}$ y, por tanto, $\omega=-\dfrac{3\pi}{2}\cdot\dfrac{1}{0{,}20}\,\mathrm{rad/s}=-\dfrac{15\pi}{2}\,\mathrm{rad/s}$. Ambos cálculos se refieren al mismo intervalo.

::grafico{curve="cos(t),sin(t),0,6.283185307;0.4*cos(t),0.4*sin(t),0,1.570796327" punti="1,0,pieno;0,1,pieno" segmenti="0,0,1,0;0,0,0,1" etichette="1.05,0.13,A;0.1,1.08,B;0.36,0.34,90°" xmin=-1.35 xmax=1.5 ymin=-1.35 ymax=1.48 uguale=1 nomi="x,y" titolo="Las dos fotos fijan A y B. El arco interior indica el cuarto de vuelta y la marca puede haber dado otras vueltas."}
:::

## Aceleración centrípeta

:::teorema{#centripeta titolo="Variación de la dirección de la velocidad"}
En una circunferencia, la velocidad es tangente y, por tanto, perpendicular al radio. En el movimiento circular uniforme, todas las flechas de velocidad tienen la misma longitud $v$, pero en instantes distintos tienen orientaciones distintas. Cuando el radio gira un ángulo $\Delta\theta$, la velocidad también gira ese mismo ángulo porque sigue siendo perpendicular al radio. Si se dibujan desde un mismo punto, dos velocidades próximas forman un triángulo isósceles con dos lados de longitud $v$ y un ángulo $\Delta\theta$ entre ellos. El tercer lado es la diferencia $\Delta\vec v$. Para un ángulo muy pequeño medido en radianes, el tercer lado es casi igual al arco de radio $v$ y ángulo $\Delta\theta$, por lo que $|\Delta\vec v|\simeq v\,|\Delta\theta|$. Al dividir por $\Delta t$ se obtiene $v\,\dfrac{|\Delta\theta|}{\Delta t}=v\omega$. Usando $\omega=\dfrac vr$ o bien $v=\omega r$, se obtiene
$$
a_c=v\omega=\frac{v^2}r=\omega^2r .
$$
Cuando el intervalo se hace cada vez más breve, la diferencia $\Delta\vec v$ tiende a ser perpendicular a la velocidad y apunta hacia el centro. Por eso la aceleración se llama **centrípeta**, es decir, dirigida hacia el centro. Cambia la dirección de la velocidad, que pasa a ser tangente a la circunferencia en la nueva posición, y la trayectoria se curva.

La expresión más conveniente depende de los datos. A velocidad lineal fija, una curva con la mitad de radio exige el doble de aceleración porque $\dfrac{v^2}{\frac r2}=2\,\dfrac{v^2}{r}$. En cambio, a velocidad angular fija, un punto de un disco situado al doble de radio tiene el doble de aceleración porque $\omega^2(2r)=2\,\omega^2r$. La diferencia aparente se debe a que en la segunda comparación también se duplica el módulo de la velocidad, dado que $v=\omega r$.
:::

::grafico{curve="2*cos(t),2*sin(t),0,6.2832" vettori="2,0,2,1.4,v;2,0,0.9,0,a_c" xmin=-2.5 xmax=2.8 ymin=-2.5 ymax=2.5 uguale=1 nomi="x (m),y (m)" titolo="En el punto de la derecha, la aceleración está dirigida hacia el centro"}

:::osservazione{titolo="Aproximación de la aceleración con dos medidas"}
Un punto gira con radio $3\,\mathrm m$ a $6\,\mathrm{m/s}$. Tras un cuarto de vuelta en sentido antihorario desde el punto situado más a la derecha, la velocidad cambia de $\vec v_1=(0\,;6)\,\mathrm{m/s}$ a $\vec v_2=(-6\,;0)\,\mathrm{m/s}$. La diferencia es $\Delta\vec v=(-6-0\,;0-6)\,\mathrm{m/s}=(-6\,;-6)\,\mathrm{m/s}$, con módulo $\sqrt{36+36}\,\mathrm{m/s}=6\sqrt2\,\mathrm{m/s}$. La velocidad angular es $\omega=\dfrac63\,\mathrm{rad/s}=2\,\mathrm{rad/s}$, por lo que el cuarto de vuelta dura $\dfrac{\pi}{2}\cdot\dfrac12\,\mathrm s=\dfrac{\pi}{4}\,\mathrm s$. Se obtiene una aceleración media de módulo
$$
\left|\vec a_m\right|=6\sqrt2\cdot\frac{4}{\pi}\,\mathrm{m/s^2}=\frac{24\sqrt2}{\pi}\,\mathrm{m/s^2}\simeq10{,}8\,\mathrm{m/s^2},
$$
mientras que el módulo instantáneo vale $a_c=\dfrac{6^2}{3}\,\mathrm{m/s^2}=12\,\mathrm{m/s^2}$.

Si entre las dos lecturas transcurre menos de una vuelta, la diferencia entre las dos velocidades es la base del triángulo isósceles con lados $v$ y ángulo $|\Delta\theta|$. Una **cuerda** es un segmento que une dos puntos de una circunferencia, y esta base es la cuerda de la circunferencia de radio $v$ descrita por las puntas de las flechas. Al dividir el triángulo en dos triángulos rectángulos se obtiene que la cuerda mide $2v\sin\left(\dfrac{|\Delta\theta|}{2}\right)$. Como la duración $\dfrac{|\Delta\theta|}{\omega}$ es proporcional al ángulo, el cociente entre el módulo de la aceleración media y el de la instantánea vale
$$
\frac{|\vec a_m|}{a_c}
=\frac{2\sin\left(\dfrac{|\Delta\theta|}{2}\right)}{|\Delta\theta|}.
$$
Para un cuarto de vuelta, con $|\Delta\theta|=\dfrac\pi2$, este cociente es aproximadamente $0{,}900$. En un arco de $10^\circ$ es aproximadamente $0{,}999$. La aproximación de la cuerda por el arco mejora al reducirse la separación entre las medidas.

::grafico{vettori="0,0,0,6;0,0,-6,0;0,6,-6,0" punti="0,6,pieno;-6,0,pieno" etichette="0.35,3.4,v₁;-4.55,-0.66,v₂;-3.88,3.2,Δv" xmin=-7 xmax=1.6 ymin=-1.15 ymax=7 uguale=1 nomi="vₓ (m/s),vᵧ (m/s)" titolo="Con las dos velocidades aplicadas en el origen, la variación es el vector que va de la primera punta a la segunda."}
:::

## Movimiento circular no uniforme

:::osservazione{#tangenziale titolo="Dos componentes de la aceleración"}
En el movimiento circular no uniforme también cambia el módulo de la velocidad. Se toma como sentido positivo de la tangente el del movimiento. La componente tangencial media vale $a_t=\dfrac{\Delta v}{\Delta t}$, donde $\Delta v$ es la variación de rapidez a lo largo del tramo. El valor instantáneo se obtiene en intervalos cada vez más cortos y es la pendiente de la gráfica rapidez-tiempo en ese instante. Un signo negativo indica que el cuerpo pierde rapidez. La componente radial sigue siendo $a_c=\dfrac{v^2}{r}$, dirigida hacia el centro.

Las dos direcciones son perpendiculares, por lo que, según el teorema de Pitágoras, $a=\sqrt{a_c^2+a_t^2}$. Con $v=4\,\mathrm{m/s}$, $r=4\,\mathrm m$ y $a_t=3\,\mathrm{m/s^2}$, la aceleración radial vale $\dfrac{4^2}{4}\,\mathrm{m/s^2}=4\,\mathrm{m/s^2}$ y el módulo total es $\sqrt{16+9}\,\mathrm{m/s^2}=5\,\mathrm{m/s^2}$. Si el cuerpo frena con $a_t=-3\,\mathrm{m/s^2}$, el módulo sigue siendo $5\,\mathrm{m/s^2}$, pero la aceleración está inclinada hacia atrás respecto al movimiento. El signo importa al dibujar la orientación.

Si la curva es siempre la misma circunferencia, en el instante en que el cuerpo tiene velocidad nula la componente radial $\dfrac{v^2}{r}$ es nula. Aun así, puede haber aceleración tangencial, como en una rueda que arranca aumentando su velocidad angular. Cuando la velocidad es distinta de cero y la aceleración tangencial es nula, queda una componente centrípeta de módulo positivo.
:::

::grafico{curve="4*cos(t),4*sin(t),0,6.2832" vettori="4,0,0.8,0,a_c;4,0,4,2.4,a_t;4,0,0.8,2.4,a" segmenti="0.8,0,0.8,2.4;0.8,2.4,4,2.4" xmin=-5 xmax=5.4 ymin=-5 ymax=5 uguale=1 nomi="x (m),y (m)" titolo="La resultante es la diagonal del paralelogramo de las componentes"}

:::osservazione{titolo="Aceleración angular entre imágenes sucesivas"}
La **aceleración angular** $\alpha$ (alfa) es la variación de la velocidad angular dividida por el tiempo, $\alpha=\dfrac{\Delta\omega}{\Delta t}$, y se mide en $\mathrm{rad/s^2}$. Como $v_t=r\omega$, la componente tangencial de la aceleración es $a_t=r\alpha$. Si $\alpha$ es constante, se pueden comparar las velocidades angulares medias en dos intervalos sucesivos de $0{,}20\,\mathrm s$. Para avances de $0{,}30\,\mathrm{rad}$ y $0{,}70\,\mathrm{rad}$, las dos medias son $\dfrac{0{,}30}{0{,}20}\,\mathrm{rad/s}=1{,}5\,\mathrm{rad/s}$ y $\dfrac{0{,}70}{0{,}20}\,\mathrm{rad/s}=3{,}5\,\mathrm{rad/s}$. Como la velocidad angular varía linealmente, cada media coincide con el valor instantáneo en el centro de su intervalo. Los dos centros están separados por $0{,}20\,\mathrm s$, por lo que
$$
\alpha=\frac{3{,}5-1{,}5}{0{,}20}\,\mathrm{rad/s^2}=10\,\mathrm{rad/s^2}.
$$
A un radio $0{,}40\,\mathrm m$, la aceleración tangencial es $r\alpha=(0{,}40\cdot10)\,\mathrm{m/s^2}=4\,\mathrm{m/s^2}$ en el sentido de los ángulos crecientes. Al mismo tiempo, la componente radial $\omega^2r$ cambia porque depende del cuadrado de la velocidad angular instantánea.
:::

:::esempio{titolo="Determinación de la rapidez y el frenado con un sensor"}
En el borde de un disco de radio $4\,\mathrm m$, un punto pasa por el extremo derecho de la circunferencia moviéndose hacia arriba. Un sensor reconstruye $\vec a=(-4\,;-3)\,\mathrm{m/s^2}$ con $x$ hacia la derecha y $y$ hacia arriba. En ese punto el centro está a la izquierda, por lo que la componente a lo largo de $x$ es la radial y da $a_c=4\,\mathrm{m/s^2}$. La tangente es vertical y el movimiento es hacia arriba, de modo que la componente a lo largo de $y$ es la tangencial y da $a_t=-3\,\mathrm{m/s^2}$. El signo negativo indica que el punto pierde rapidez. Al resolver $a_c=\dfrac{v^2}{r}$ para $v$ se obtiene $v=\sqrt{a_cr}=\sqrt{4\cdot4}\,\mathrm{m/s}=4\,\mathrm{m/s}$.

Si el frenado tangencial se mantiene constante, con $t$ contado desde el paso, la rapidez en unidades del SI es $v(t)=4-3t$. El punto se detiene cuando $4-3t=0$, es decir, en $t=\dfrac43\,\mathrm s$. La componente centrípeta decrece según $a_c(t)=\dfrac{(4-3t)^2}{4}$ y se anula al detenerse. Por tanto, el módulo de la aceleración $\sqrt{a_c^2+3^2}$ tiende a $3\,\mathrm{m/s^2}$ justo antes de que el punto se detenga. El modelo de frenado describe el intervalo en el que se conserva el sentido inicial del movimiento.

::grafico{curve="t,(4-3*t)^2/4,0,1.333333333;t,-3,0,1.333333333" punti="0,4,pieno;1.333333333,0,pieno;1.333333333,-3,pieno" segmenti="1.333333333,0,1.333333333,-3" etichette="1.28,0.57,4/3" xmin=0 xmax=1.58 ymin=-4 ymax=5 nomi="t (s),a (m/s²)" legenda="a_c;a_t" titolo="Durante el frenado, la componente tangencial se mantiene constante y la centrípeta disminuye hasta cero."}
:::
