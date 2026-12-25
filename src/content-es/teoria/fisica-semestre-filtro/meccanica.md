---
titolo: "Mecánica de partículas y sistemas"
sommario: "Posición y movimiento, fuerzas y vínculos, trabajo y energía, impulsos y choques, centro de masas y palancas. Modelos, hipótesis y comprobaciones."
---

:::osservazione
La mecánica estudia el movimiento de los cuerpos y sus causas. Responde a tres preguntas: dónde está un cuerpo en cada instante, qué fuerzas cambian su movimiento y qué cantidades, como la energía, permanecen iguales mientras el cuerpo se mueve. Todo problema comienza por elegir el **sistema**, es decir, el cuerpo o conjunto de cuerpos bajo estudio. Una fuerza es interna si es ejercida por un cuerpo del sistema sobre otro cuerpo del sistema, y externa si proviene del exterior. Entonces se fijan el marco de referencia, es decir, el origen y los ejes, y las suposiciones de simplificación, por ejemplo la ausencia de rozamiento.
:::

## Posición, velocidad y aceleración

:::definizione{#cinematica titolo="Descripción del movimiento"}
Una **partícula puntual** es un cuerpo tratado como un punto, porque su tamaño y sus rotaciones no importan para el problema. Un coche que viaja cien kilómetros puede ser tratado como una partícula puntual.

La **posición** del punto es el vector $\vec r$ desde el origen hasta el punto. La **ecuación del movimiento** $\vec r(t)$ da la posición en cada instante $t$. La **trayectoria** es la línea formada por todas las posiciones ocupadas.

El **desplazamiento** es la diferencia entre la posición final y la inicial, $\Delta\vec r=\vec r_f-\vec r_i$. Es un vector y depende solo de los dos puntos finales. La **distancia recorrida** $s$ es la longitud del camino real y siempre es positiva. Después de una vuelta completa de una pista, por ejemplo, el desplazamiento es cero y la distancia recorrida es la longitud de la pista.

La **velocidad** indica qué tan rápido cambia la posición y la **aceleración** qué tan rápido cambia la velocidad. Cada uno tiene un valor promedio, calculado sobre un intervalo de tiempo $\Delta t$, y un valor instantáneo, que es el límite del valor promedio a medida que el intervalo se hace muy pequeño, es decir, la derivada.

$$
\vec v_{\mathrm m}=\dfrac{\Delta\vec r}{\Delta t},\qquad
\vec v=\dfrac{d\vec r}{dt},\qquad
\vec a_{\mathrm m}=\dfrac{\Delta\vec v}{\Delta t},\qquad
\vec a=\dfrac{d\vec v}{dt}.
$$

La velocidad se mide en $\mathrm{m/s}$ y la aceleración en $\mathrm{m/s^2}$. El módulo de la velocidad, $|\vec v|$, se denomina **rapidez**. La rapidez media es la distancia recorrida dividida por el tiempo, $\dfrac{s}{\Delta t}$.

En movimiento a lo largo de una línea, el signo de la velocidad $v_x$ indica el sentido del movimiento. El signo de la aceleración $a_x$ por sí solo no dice si el cuerpo acelera o frena. Lo que importa es la comparación de los dos signos.

- Si $v_x$ y $a_x$ tienen el mismo signo, la rapidez aumenta.
- Si tienen signos opuestos, la rapidez disminuye.

Un cuerpo con $v_x=-5\,\mathrm{m/s}$ y $a_x=-2\,\mathrm{m/s^2}$, por ejemplo, se mueve en sentido negativo más y más rápido. En el movimiento curvilíneo hay aceleración incluso cuando la rapidez es constante, ya que cambia la dirección de la velocidad.
:::

:::osservazione
El movimiento a lo largo de una línea se lee de tres gráficos.

- En el gráfico **posición-tiempo** la pendiente es la velocidad. La pendiente de la línea que une dos puntos del gráfico es la velocidad media, y la pendiente de la tangente en un punto es la velocidad instantánea.
- En el gráfico **velocidad-tiempo** la pendiente es la aceleración y el área entre el gráfico y el eje de tiempo es el desplazamiento. Las áreas por debajo del eje cuentan como negativas. Sumando las áreas todas como positivas se obtiene la distancia recorrida.
- En el gráfico de **aceleración-tiempo**, el área es el cambio en la velocidad $\Delta v$.

![Recta velocidad-tiempo de 4 a −2 m/s, con áreas de +4 m y −1 m.](/figure/fisica-semestre-filtro/meccanica/grafici-moto-es.svg)

*En la figura, $v_x=4-2t$ en unidades del SI. La velocidad es cero en $t=2\,\mathrm{s}$, donde el cuerpo invierte su sentido. El área del primer triángulo es $\dfrac{2\cdot4}{2}=4\,\mathrm{m}$ y la del segundo es $\dfrac{1\cdot2}{2}=1\,\mathrm{m}$, debajo del eje. Entre $0$ y $3\,\mathrm{s}$, el desplazamiento es $4-1=3\,\mathrm{m}$ y la distancia recorrida es $4+1=5\,\mathrm{m}$.*
:::

## Movimiento rectilíneo y caída libre

:::teorema{#moti-rettilinei titolo="Aceleración constante y ámbito de validez del modelo"}
Los dos movimientos más simples a lo largo de una línea son los siguientes.

En **movimiento uniforme**, la velocidad es constante y la aceleración es cero. La posición crece en proporción al tiempo: $x=x_0+v_0t$, donde $x_0$ es la posición en el tiempo $t=0$.

En un **movimiento uniformemente acelerado**, la aceleración $a$ es constante. La velocidad cambia en la misma cantidad cada segundo, y la posición se obtiene del área bajo el gráfico velocidad-tiempo. Las cuatro fórmulas son:

$$
v=v_0+at,\qquad
x=x_0+v_0t+\dfrac12at^2.
$$
$$
x-x_0=\dfrac{v_0+v}{2}\,t,\qquad
v^2=v_0^2+2a(x-x_0).
$$

Los dos primeros dan velocidad y posición como funciones del tiempo. El tercero dice que el desplazamiento es la velocidad media $\dfrac{v_0+v}{2}$ multiplicada por el tiempo. Solo se mantiene con aceleración constante. El cuarto enlace velocidad y posición sin tiempo y se utiliza cuando el tiempo no se da ni se pide. Da $v^2$, y, por tanto, el signo de $v$ tiene que ser establecido desde el sentido del movimiento.
:::

:::osservazione
Un coche se desplaza a $v_0=12\,\mathrm{m/s}$ y frena con aceleración constante $a=-3\,\mathrm{m/s^2}$. Se detiene cuando $v=0$, es decir, cuando $12-3t=0$, y, por tanto, después de $t=4\,\mathrm{s}$. La distancia de frenado es $\dfrac{v_0+v}{2}\,t=\dfrac{12+0}{2}\cdot4=24\,\mathrm{m}$. Las fórmulas se mantienen hasta que el coche se detiene. Para $t>4\,\mathrm{s}$ darían una velocidad negativa, es decir, un coche que se pone en marcha hacia atrás. Si el conductor toma un tiempo de reacción $t_r=1\,\mathrm{s}$ antes de frenar, en ese tiempo el coche cubre $v_0t_r=12\,\mathrm{m}$ a velocidad constante, que se añaden al $24\,\mathrm{m}$.

La **caída libre** es el movimiento de un cuerpo sujeto solo a la fuerza de la gravedad, sin resistencia del aire. Cerca de la superficie de la Tierra, todos los cuerpos en caída libre tienen la misma aceleración, dirigida hacia abajo, de magnitud $g\simeq9{,}81\,\mathrm{m/s^2}$. No depende de la masa. Con el eje $y$ apuntando hacia arriba, se establecen $a_y=-g$ y usar las fórmulas de movimiento uniformemente acelerado. La aceleración es $-g$ en cada instante: mientras el cuerpo se eleva, en el punto más alto y mientras cae. En el punto más alto la velocidad es cero durante un instante y la aceleración es todavía $-g$. En el aire, una pluma cae más lentamente que una piedra debido a la resistencia del aire, que el modelo descuida.
:::

## Movimiento en el plano y movimiento circular

:::teorema{#moti-nel-piano titolo="Componentes independientes y tiempo común"}
Un cuerpo lanzado al aire con velocidad inicial $v_0$, inclinado en un ángulo $\theta$ por encima de la horizontal, realiza **movimiento de proyectil**. La resistencia del aire es descuidada. El movimiento se estudia separando las dos direcciones, con $x$ horizontales y $y$ hacia arriba.

- En la dirección horizontal no actúa ninguna fuerza, y, por tanto, el movimiento es uniforme con la velocidad $v_0\cos\theta$.
- En la dirección vertical actúa la gravedad, y, por tanto, el movimiento se acelera uniformemente con la aceleración $-g$ y la velocidad inicial $v_0\sin\theta$.

Los dos movimientos son independientes y comparten el tiempo $t$.

$$
\begin{cases}
x=x_0+v_0\cos\theta\,t,\\
y=y_0+v_0\sin\theta\,t-\dfrac12gt^2,
\end{cases}
\qquad
\begin{cases}
v_x=v_0\cos\theta,\\
v_y=v_0\sin\theta-gt.
\end{cases}
$$

La trayectoria es una parábola. En el punto más alto, el vértice, la componente vertical de la velocidad es cero y la velocidad es horizontal, igual a $v_0\cos\theta$. Si el cuerpo cae a la misma altura desde la que partió, el **tiempo de vuelo** $T$ y el **alcance** $R$, es decir, la distancia horizontal recorrida, vienen dados por

$$
T=\dfrac{2v_0\sin\theta}{g},\qquad
R=\dfrac{v_0^2\sin(2\theta)}{g}.
$$

El tiempo de vuelo se obtiene ajustando $y=y_0$ en la ecuación vertical, y el rango multiplicando la velocidad horizontal por el tiempo de vuelo. El rango es mayor para $\theta=45^\circ$, porque $\sin(2\theta)$ es como máximo 1. Dos ángulos que suman $90^\circ$, como $30^\circ$ y $60^\circ$, dan el mismo rango. Estas dos fórmulas se mantienen solo con las mismas alturas de inicio y aterrizaje. Si el cuerpo es lanzado desde un balcón, la ecuación vertical se resuelve con la altura de aterrizaje, se elige la solución con $t>0$ y se sustituye en la ecuación horizontal.
:::

:::osservazione
En **movimiento circular uniforme**, un cuerpo se desplaza alrededor de un círculo de radio $r$ a rapidez constante. La velocidad es tangente al círculo en cada punto, y, por tanto, cambia continuamente de dirección. El **período** $T$ es el tiempo que se tarda en dar un giro. La **velocidad angular** $\omega=\dfrac{2\pi}{T}$ es el ángulo cubierto en un segundo y se mide en radianes por segundo.

$$
v=\dfrac{2\pi r}{T}=\omega r,\qquad
a_c=\dfrac{v^2}{r}=\omega^2r.
$$

Dado que cambia la dirección de la velocidad, el cuerpo tiene aceleración aunque la rapidez se mantenga constante. Se llama **aceleración centrípeta**, $a_c$, y apunta hacia el centro del círculo. Depende del cuadrado de la rapidez, y, por tanto, en un radio fijo el doble de la rapidez da cuatro veces la aceleración.

Según la segunda ley de Newton, la suma de las fuerzas sobre el cuerpo apunta hacia el centro y tiene una magnitud de $\dfrac{mv^2}{r}$. Esta suma se llama **fuerza centrípeta**. Es el nombre dado a la resultante de las fuerzas presentes, como la tensión de una cuerda, el rozamiento de los neumáticos o la gravedad, y no es una fuerza adicional para agregar al dibujo.

![Parábola de un proyectil lanzado a 20 m/s y 30 grados, con altura máxima de 5,10 m y alcance de 35,31 m.](/figure/fisica-semestre-filtro/meccanica/proiettile-es.svg)

*En la figura se utiliza $g=9{,}81\,\mathrm{m/s^2}$ y las alturas de lanzamiento y de llegada son iguales. En el punto más alto, $v_x$ sigue siendo distinto de cero.*

![Velocidad tangencial y aceleración radial en una circunferencia de 0,80 m de radio.](/figure/fisica-semestre-filtro/meccanica/circolare-es.svg)

*Con $v=4\,\mathrm{m/s}$ y $r=0{,}80\,\mathrm{m}$, $a_c=20\,\mathrm{m/s^2}$. Las flechas de la velocidad y la aceleración representan magnitudes con unidades distintas, por lo que sus longitudes no se pueden comparar numéricamente.*
:::

## Las leyes de la dinámica

:::teorema{#newton titolo="Newton y la elección del cuerpo"}
Las tres leyes de Newton vinculan las fuerzas al movimiento. Se mantienen en un **marco de referencia inercial**, es decir, un marco en el que un cuerpo sujeto a ninguna fuerza permanece en reposo o se mueve en movimiento uniforme a lo largo de una línea. Un laboratorio en la Tierra es inercial a una buena aproximación. Un ascensor acelerado no lo es.

**Primera ley (principio de inercia)**: Si la suma de las fuerzas sobre un cuerpo es cero, su velocidad permanece constante. El cuerpo permanece en reposo si estaba en reposo y continúa en movimiento recto uniforme si se estaba moviendo. Por tanto, una fuerza sirve para cambiar la velocidad y no para mantenerla.

**Segunda ley.** La suma de las fuerzas, llamada **resultante**, es igual al producto de la masa por la aceleración. Es una ecuación entre vectores, y, por tanto, se mantiene separada a lo largo de cada eje.

$$
\sum\vec F=m\vec a,\qquad
\sum F_x=ma_x,\qquad \sum F_y=ma_y.
$$

Una fuerza de $1\,\mathrm{N}$ da una masa de $1\,\mathrm{kg}$ una aceleración de $1\,\mathrm{m/s^2}$.

**Tercera ley (acción y reacción)**: Si un cuerpo A ejerce una fuerza sobre un cuerpo B, entonces B ejerce sobre A una fuerza igual en magnitud y dirección y opuesta en sentido. Las dos fuerzas actúan sobre cuerpos diferentes, y, por tanto, no se anulan mutuamente cuando solo se estudia uno de los dos cuerpos. Un libro que descansa sobre una mesa, por ejemplo, está sujeto a dos fuerzas: su peso, ejercido por la Tierra, y la fuerza normal, ejercida por la mesa. Equilibran, pero no son un par de acción-reacción, porque ambos actúan sobre el libro. La reacción al peso es la fuerza con la que el libro atrae a la Tierra. La reacción a la fuerza normal es la fuerza con la que el libro presiona sobre la mesa.
:::

:::osservazione
Para aplicar la segunda ley se dibuja el **diagrama de cuerpo libre**: el cuerpo bajo estudio solo, con todas las fuerzas que otros cuerpos ejercen sobre él. Luego se eligen los ejes, cada fuerza se resuelve en sus componentes y $\sum F=ma$ se escribe para cada eje. Los componentes reemplazan la fuerza y no se añaden a ella. En un plano inclinado es conveniente elegir un eje a lo largo del plano y uno perpendicular al mismo.

Un cuerpo con cero resultante está en **equilibrio**, es decir, tiene aceleración cero. Tener velocidad cero en un instante es una condición diferente. Una bola lanzada hacia arriba, en su punto más alto, tiene velocidad cero y no está en equilibrio, porque su peso actúa sobre ella. En un problema con varios cuerpos conectados, la segunda ley se escribe para cada cuerpo. Las fuerzas que intercambian los cuerpos, como la tensión de una cuerda, aparecen en las ecuaciones de los cuerpos individuales y se eliminan al agregarlos.

![Fuerzas sobre un bloque del que se tira a 30 grados. Tracción de 24 N, peso de 39,24 N y normal de 27,24 N.](/figure/fisica-semestre-filtro/meccanica/corpo-libero-es.svg)

*Se tira de un bloque de $4\,\mathrm{kg}$ mediante una fuerza de $24\,\mathrm{N}$ inclinada $30^\circ$ sobre un suelo sin rozamiento. Verticalmente el bloque no se acelera, y, por tanto, $N+F\sin30^\circ-mg=0$ y $N=39{,}24-12=27{,}24\,\mathrm{N}$. La fuerza normal es menor que el peso porque la fuerza aplicada levanta parcialmente el bloque.*
:::

## Fuerzas habituales

:::definizione{#forze titolo="Identificación de interacciones"}
Las fuerzas que aparecen con mayor frecuencia en los problemas son seis.

La **fuerza de gravedad** es la atracción entre dos masas. Entre dos masas $m_1$ y $m_2$ a la distancia $r$ es igual a $F=\dfrac{Gm_1m_2}{r^2}$, con $G\simeq6{,}67\cdot10^{-11}\,\mathrm{N\,m^2/kg^2}$. Para dos esferas $r$ es la distancia entre los centros. La fuerza disminuye con el cuadrado de la distancia, y, por tanto, al doble de la distancia es un cuarto.

El **peso** es la fuerza de gravedad que la Tierra ejerce sobre un cuerpo cerca de su superficie. Es igual a $\vec P=m\vec g$ y apunta hacia abajo. Un cuerpo de $70\,\mathrm{kg}$ pesa $70\cdot9{,}81\simeq687\,\mathrm{N}$. En la Luna, el mismo cuerpo todavía tiene una masa de $70\,\mathrm{kg}$ y pesa alrededor de un sexto.

La **fuerza normal** $N$ es la fuerza con la que una superficie empuja un cuerpo que descansa sobre ella. Es perpendicular a la superficie. Una superficie empuja y no tira, y, por tanto, $N\ge0$. Si el cálculo da $N<0$, el cuerpo ha abandonado la superficie.

La **tensión** $T$ es la fuerza con la que una cuerda tensa tira de los cuerpos unidos a sus extremos. Apunta a lo largo de la cuerda. Si la cuerda tiene una masa despreciable, la tensión es la misma en ambos extremos, incluso cuando la cuerda pasa sobre una polea ideal, es decir, una sin masa ni rozamiento.

Las dos últimas fuerzas, el rozamiento y la fuerza elástica, se describen mediante las siguientes fórmulas.

$$
|F_s|\le\mu_sN,\qquad |F_d|=\mu_dN,\qquad F_{\mathrm{el},x}=-kx.
$$

El **rozamiento** es la fuerza paralela a la superficie de contacto que se opone al deslizamiento entre dos cuerpos. Es de dos tipos.

- El **rozamiento estático** $F_s$ actúa cuando el cuerpo está en reposo respecto a la superficie. No tiene valor fijo: es igual y opuesto a la fuerza que tiende a hacer que el cuerpo se deslice, hasta un valor máximo $\mu_sN$. Un cuerpo con un rozamiento estático máximo de $12\,\mathrm{N}$, empujado con $5\,\mathrm{N}$, permanece en reposo y el rozamiento es $5\,\mathrm{N}$. Si el empuje excede de $12\,\mathrm{N}$, el cuerpo se mueve.
- El **rozamiento cinético** $F_d$ actúa cuando el cuerpo se desliza. Tiene una magnitud constante $\mu_dN$ y se siente opuesta a la velocidad del cuerpo con respecto a la superficie.

Los números $\mu_s$ y $\mu_d$ se llaman coeficientes de rozamiento. Son números puros, dependen de las dos superficies y generalmente $\mu_d<\mu_s$.

La **fuerza elástica** es la fuerza ejercida por un muelle deformado. Según **la ley de Hooke** es proporcional a la deformación $x$, es decir, a cuánto más largo o más corto es el muelle que su longitud de reposo. El signo menos indica que la fuerza apunta en sentido opuesto a la deformación, y, por tanto, devuelve el muelle a su longitud de reposo. La constante de muelle $k$ se mide en $\mathrm{N/m}$ y es mayor para muelles más rígidos. Dos muelles conectados uno tras otro (en serie) son equivalentes a un muelle más suave, con $\dfrac{1}{k_{\mathrm{eq}}}=\dfrac1{k_1}+\dfrac1{k_2}$. Dos muelles uno al lado del otro (en paralelo) son equivalentes a un muelle más rígido, con $k_{\mathrm{eq}}=k_1+k_2$.
:::

:::osservazione
El **plano inclinado** une estas fuerzas. Un bloque de masa $m$ descansa sobre un plano inclinado en un ángulo $\theta$. El peso se resuelve en dos componentes: $mg\sin\theta$ a lo largo del plano, hacia abajo, y $mg\cos\theta$ perpendicular al plano. En la dirección perpendicular el bloque no acelera, y, por tanto, $N=mg\cos\theta$.

El bloque permanece en reposo si la componente del peso a lo largo del plano no excedel rozamiento estática máxima, es decir, si $mg\sin\theta\le\mu_smg\cos\theta$. Dividiendo por $mg\cos\theta$ la condición se convierte en $\tan\theta\le\mu_s$. Si el bloque se desliza hacia abajo, a lo largo del plano $mg\sin\theta$ actúa hacia abajo y el rozamiento cinético $\mu_dmg\cos\theta$ hacia arriba, y, por tanto, la aceleración es $a=g(\sin\theta-\mu_d\cos\theta)$.

![Bloque en un plano inclinado con peso vertical, fuerza normal perpendicular y rozamiento hacia arriba por la pendiente.](/figure/fisica-semestre-filtro/meccanica/piano-inclinato-es.svg)

*La fuerza de rozamiento representada se opone al deslizamiento hacia abajo o a la tendencia a deslizarse hacia abajo. Si el deslizamiento fuera cuesta arriba, el rozamiento cinético se revertiría. El diagrama indica las direcciones y los sentidos, pero no los módulos.*
:::

## Trabajo, potencia y energía cinética

:::teorema{#lavoro-energia titolo="De las fuerzas a las variaciones de energía cinética"}
El **trabajo** $W$ es la energía que una fuerza transfiere a un cuerpo mientras éste se mueve. Para una fuerza constante $F$ y un desplazamiento $\Delta r$ es igual a $W=F\,\Delta r\cos\theta$, donde $\theta$ es el ángulo entre la fuerza y el desplazamiento. Se mide en julios, $1\,\mathrm{J}=1\,\mathrm{N\,m}$. El signo depende del ángulo.

- El trabajo es positivo si la fuerza tiene un componente en el sentido del desplazamiento. La fuerza da energía al cuerpo.
- El trabajo es negativo si la fuerza tiene un componente opuesto al desplazamiento, como el rozamiento. La fuerza toma energía del cuerpo.
- El trabajo es cero si la fuerza es perpendicular al desplazamiento, como la fuerza normal en un plano.

Si la fuerza cambia a lo largo del camino, el trabajo es la integral de la fuerza a lo largo del desplazamiento, es decir, el área bajo el gráfico de fuerza contra posición. La **energía cinética** $K$ es la energía que tiene un cuerpo porque se está moviendo.

$$
W=\int_i^f\vec F\cdot d\vec r,\qquad
K=\dfrac12mv^2,\qquad W_{\mathrm{tot}}=K_f-K_i.
$$

La tercera fórmula expresa el **teorema del trabajo y la energía cinética**. El trabajo total de todas las fuerzas que actúan sobre un cuerpo es igual a la variación de su energía cinética. Si el trabajo total es positivo, el cuerpo se acelera, si es negativo, se ralentiza. Un cuerpo $2\,\mathrm{kg}$ en reposo que recibe un trabajo total de $16\,\mathrm{J}$, por ejemplo, alcanza una energía cinética de $16\,\mathrm{J}$, y, por tanto, $v=\sqrt{\dfrac{2K}{m}}=\sqrt{16}=4\,\mathrm{m/s}$. La energía cinética es escalar y siempre es positiva o cero.
:::

:::osservazione
Una fuerza crece con la posición según $F_x=(4\,\mathrm{N/m})\,x$. Entre $x=0$ y $x=3\,\mathrm{m}$, va de $0$ a $12\,\mathrm{N}$. El trabajo es el área del triángulo debajo del gráfico, $\dfrac{3\cdot12}{2}=18\,\mathrm{J}$. Es el trabajo que haría una fuerza constante igual al valor promedio, $6\,\mathrm{N}$.

La **potencia** $P$ es el trabajo realizado en un segundo. Se mide en vatios.

$$
P_{\mathrm m}=\dfrac{W}{\Delta t},\qquad P=\vec F\cdot\vec v,\qquad
1\,\mathrm{W}=1\,\mathrm{J/s}.
$$

La primera fórmula da la potencia media durante un intervalo de tiempo. El segundo da la potencia en un instante, como el producto de la fuerza y la velocidad. Un motor que hace $600\,\mathrm{J}$ de trabajo en $20\,\mathrm{s}$ tiene una potencia media de $30\,\mathrm{W}$.

Alguien que sostiene un peso con su brazo no trabaja en el peso, porque el desplazamiento es cero. Sin embargo, los músculos consumen energía para mantenerse contraídos. La **eficiencia** $\eta=\dfrac{E_{\mathrm{útil}}}{E_{\mathrm{ent}}}$ es la fracción de la energía suministrada que se convierte en energía útil. Es un número entre 0 y 1. Un músculo con eficiencia $0{,}25$ consume $400\,\mathrm{J}$ para hacer $100\,\mathrm{J}$ de trabajo, y el resto se convierte en calor.

![Fuerza que aumenta de 0 a 12 N a lo largo de 3 m. Área triangular de 18 J en la gráfica fuerza-posición.](/figure/fisica-semestre-filtro/meccanica/lavoro-es.svg)

*Para calcular el área se utiliza la componente de la fuerza en la dirección del desplazamiento. Aquí la fuerza aumenta linealmente, por lo que su media espacial es $6\,\mathrm{N}$.*
:::

## Energía potencial y conservación

:::teorema{#energia-meccanica titolo="Trabajo de las fuerzas conservativas y balance del sistema"}
Una fuerza es **conservativa** si el trabajo que realiza entre dos puntos depende únicamente de esos dos puntos y no del camino recorrido. El peso y la fuerza elástica son conservadores. El rozamiento no lo es, porque hace más trabajo en un camino más largo.

Cada fuerza conservativa tiene una **energía potencial** asociada $U$, que depende de la posición del cuerpo. Se define de manera que el trabajo de la fuerza es igual a la disminución de la energía potencial, $W_c=-\Delta U$. Cuando un cuerpo desciende, por ejemplo, su peso hace un trabajo positivo y la energía potencial disminuye. Solo el cambio en $U$ asuntos, y, por tanto, el nivel en el que $U=0$ se elige libremente.

$$
U_g=mgy,\qquad U_e=\dfrac12kx^2,\qquad
E_{\mathrm{mec}}=K+U.
$$
$$
\Delta(K+U)=W_{\mathrm{no\,cons}}.
$$

Las dos primeras fórmulas dan la energía potencial de peso, con $y$ la altura por encima del nivel elegido, y la energía potencial elástica de un muelle deformado por $x$. El muelle almacena la misma energía, ya sea estirada o comprimida, en la misma cantidad, porque $x$ es cuadrada.

La **energía mecánica** es la suma de la energía cinética y potencial. La última fórmula es el balance energético: el cambio en la energía mecánica es igual al trabajo de fuerzas no conservativas, como el rozamiento. El **principio de conservación de la energía mecánica** se deriva de él. Si las fuerzas no conservativas no funcionan, la energía mecánica permanece constante, es decir, $K_i+U_i=K_f+U_f$. Durante el movimiento, la energía pasa de potencial a cinética y viceversa.

Un cuerpo que cae del reposo desde una altura $h$, por ejemplo, tiene energía $mgh$ al inicio y energía $\dfrac12mv^2$ al final. Igualarlas da $v=\sqrt{2gh}$. Desde $h=5\,\mathrm{m}$ la rapidez final es $\sqrt{2\cdot9{,}81\cdot5}\simeq9{,}9\,\mathrm{m/s}$. El resultado es el mismo en un deslizamiento sin rozamiento de cualquier forma, porque la fuerza normal es perpendicular al movimiento y no funciona.
:::

:::osservazione
Cuando hay rozamiento, la energía mecánica disminuye. El trabajo de rozamiento cinético sobre un cuerpo que cubre un tramo de longitud $s$ sobre una superficie estacionaria es $W_d=-\mu_dNs$. Es negativo, porque el rozamiento es opuesto al desplazamiento.

Un cuerpo comienza desde el descanso en la parte superior de una pendiente con una energía potencial de $30\,\mathrm{J}$ con respecto a la parte inferior. A lo largo de la pendiente el rozamiento hace un trabajo de $-10\,\mathrm{J}$. A partir de la balanza, la energía cinética en la parte inferior es $30-10=20\,\mathrm{J}$. Los $10\,\mathrm{J}$ desaparecidos no han desaparecido: se han convertido en energía interna del cuerpo y del plano, que se han calentado. La energía total siempre se conserva.

El método de energía da la rapidez en un punto sin estudiar el movimiento instante a instante. No da el tiempo tomado o la dirección de la velocidad, para lo cual se necesitan las leyes del movimiento.

![Los 30 J de energía potencial inicial se transforman en 20 J de energía cinética y 10 J de energía interna.](/figure/fisica-semestre-filtro/meccanica/energie-es.svg)

*Se elige $U_g=0$ en la parte inferior. Las alturas de las barras son proporcionales a las energías. El sistema completo incluye el cuerpo, la Tierra y el plano.*
:::

## Impulso y cantidad de movimiento

:::teorema{#quantita-di-moto titolo="Fuerzas en función del tiempo y choques"}
La **cantidad de movimiento** de un cuerpo es el producto de su masa por su velocidad, $\vec p=m\vec v$. Es un vector, con la dirección y el sentido de la velocidad, y se mide en $\mathrm{kg\,m/s}$. El **impulso** $\vec J$ de una fuerza es el producto de la fuerza y el tiempo durante el cual actúa. Si la fuerza varía, es la integral de la fuerza a lo largo del tiempo, es decir, el área bajo el gráfico de fuerza-tiempo. El **teorema del impulso y la cantidad de movimiento** establece que el impulso de la fuerza resultante es igual a la variación de la cantidad de movimiento.

$$
\vec J_{\mathrm{ext}}=\int_{t_i}^{t_f}\vec F_{\mathrm{ext}}\,dt
=\Delta\vec p,\qquad
\vec F_{\mathrm m}=\dfrac{\vec J}{\Delta t}.
$$

La segunda fórmula define la fuerza media, es decir, la fuerza constante que daría el mismo impulso en el mismo tiempo. El teorema explica por qué una colisión más larga es menos violenta. Para detener un cuerpo el cambio en la cantidad de movimiento es fijo, y, por tanto, si el tiempo de colisión aumenta la fuerza media disminuye. Un airbag, por ejemplo, alarga el tiempo en el que se detiene la cabeza. Una bola $0{,}5\,\mathrm{kg}$ que llega a $10\,\mathrm{m/s}$ y se detiene tiene $\Delta p=-5\,\mathrm{kg\,m/s}$. Si se detiene en $0{,}01\,\mathrm{s}$, la fuerza media tiene magnitud $500\,\mathrm{N}$, si se detiene en $0{,}1\,\mathrm{s}$, tiene magnitud $50\,\mathrm{N}$.

En un sistema de varios cuerpos las fuerzas internas son pares de acción-reacción, iguales y opuestos, y, por tanto, sus impulsos se cancelan. De aquí se deduce el **principio de conservación de la cantidad de movimiento**. Si la resultante de las fuerzas externas es nula, la cantidad de movimiento total del sistema permanece constante. También se mantiene para una sola dirección, si no hay fuerzas externas actúan en esa dirección. Durante un choque, las fuerzas entre los cuerpos son mucho mayores que las externas, por lo que la cantidad de movimiento total es la misma justo antes y justo después del choque.
:::

:::osservazione
Las **colisiones** se clasifican según lo que sucede con la energía cinética. La cantidad de movimiento total se conserva en los tres casos.

- En un choque **elástico** también se conserva la energía cinética total. Los cuerpos rebotan sin deformación permanente.
- En un choque **inelástico**, parte de la energía cinética se transforma en calor o en energía de deformación.
- En un choque **perfectamente inelástico**, los dos cuerpos permanecen unidos tras el choque y se mueven con la misma velocidad $v_f$. Este es el caso en el que se pierde la mayor parte de la energía cinética.

Para la colisión perfectamente inelástica, la conservación de la cantidad de movimiento, $m_1v_1+m_2v_2=(m_1+m_2)v_f$, da:

$$
v_f=\dfrac{m_1v_1+m_2v_2}{m_1+m_2}.
$$

Un carro $2\,\mathrm{kg}$ en $3\,\mathrm{m/s}$ choca contra un carro estacionario $1\,\mathrm{kg}$ y permanece acoplado al mismo. La velocidad final es $\dfrac{2\cdot3+1\cdot0}{2+1}=2\,\mathrm{m/s}$. La energía cinética era $9\,\mathrm{J}$ antes de la colisión y es $6\,\mathrm{J}$ después, y, por tanto, $3\,\mathrm{J}$ se han convertido en calor y deformación.

Algunos problemas se resuelven en dos fases, con dos principios diferentes. En el **péndulo balístico** una bala se incrusta en un bloque colgante, que luego se eleva. Durante la colisión se conserva la cantidad de movimiento y la energía mecánica no, porque la colisión es perfectamente inelástica. Durante el ascenso se conserva la energía mecánica. La primera fase da la velocidad del bloque justo después de la colisión, la segunda da la altura alcanzada.

![Pulso triangular de fuerza neta con base de 0,10 s, altura de 100 N y área de 5 N·s.](/figure/fisica-semestre-filtro/meccanica/impulso-es.svg)

*El área del triángulo es $\dfrac{0{,}10\cdot100}{2}=5\,\mathrm{N\,s}$ y representa el impulso, que es igual a $\Delta p$. La fuerza media es $\dfrac{5}{0{,}10}=50\,\mathrm{N}$, la mitad del valor máximo. Para obtener $\Delta v$, se divide $\Delta p$ por la masa.*
:::

## Centro de masas y sistemas de cuerpos

:::definizione{#centro-di-massa titolo="Una posición ponderada por las masas para describir el sistema"}
El **centro de masas** de un sistema de cuerpos es el punto que representa su posición media, calculada dando a cada cuerpo un peso proporcional a su masa. Por tanto, está más cerca de los cuerpos de mayor masa. En un cuerpo simétrico homogéneo coincide con el centro geométrico. Puede estar en un punto donde no hay materia, como el centro de un anillo.

$$
\vec r_{\mathrm{CM}}=\dfrac{\sum_i m_i\vec r_i}{M},\qquad
M=\sum_i m_i.
$$
$$
\vec p_{\mathrm{tot}}=M\vec v_{\mathrm{CM}},\qquad
M\vec a_{\mathrm{CM}}=\sum\vec F_{\mathrm{ext}}.
$$

Las dos primeras fórmulas definen el centro de masas, con $M$ la masa total. Los otros dos describen su movimiento. La cantidad de movimiento total del sistema es igual a la masa total por la velocidad del centro de masas. Además, el centro de masas se mueve como un punto de masa $M$ sobre el que actúan las fuerzas externas resultantes. Las fuerzas internas cambian el movimiento de las partes individuales y no el del centro de masas. Un buzo que gira y se mete, por ejemplo, cambia de forma a través de fuerzas internas, y el centro de masas del buzo sigue una parábola.
:::

:::osservazione
Una masa $2\,\mathrm{kg}$ se encuentra en $x=0$ y una masa $1\,\mathrm{kg}$ en $x=3\,\mathrm{m}$. El centro de masas es $x_{\mathrm{CM}}=\dfrac{2\cdot0+1\cdot3}{2+1}=1\,\mathrm{m}$. Está más cerca de la masa más grande, y siempre se encuentra entre las dos masas. El punto medio, $1{,}5\,\mathrm{m}$, sería el centro de masas solo si las masas fueran iguales.

Si la resultante de las fuerzas externas es cero, el centro de masas tiene velocidad constante. Si además el sistema parte del reposo, el centro de masas permanece en reposo. Una persona que se encuentra en un carro estacionario, libre para rodar, comienza a caminar hacia la derecha. Horizontalmente no actúan fuerzas externas, y, por tanto, el centro de masas de la persona y el carro no se mueve, y el carro rueda hacia la izquierda.

La conservación de la cantidad de movimiento no implica la conservación de la energía cinética. Se liberan dos carros estacionarios, unidos entre sí con un muelle comprimido entre ellos. Se separan en sentidos opuestos con cantidades de movimiento del mismo módulo y sentidos opuestos, y la cantidad de movimiento total sigue siendo nula. La energía cinética total, por el contrario, va de cero a un valor positivo, a expensas de la energía elástica del muelle.

![Masas de 2 kg y 1 kg en 0 y 3 m, con centro de masas en 1 m.](/figure/fisica-semestre-filtro/meccanica/centro-massa-es.svg)

*Las distancias al centro de masas son $1\,\mathrm{m}$ y $2\,\mathrm{m}$. El producto de la masa por la distancia es igual en ambos lados.*
:::

## Equilibrio rotacional y palancas

:::teorema{#leve titolo="Fuerzas, momentos y sólidos rígidos"}
Un **cuerpo rígido** es un cuerpo que no se deforma: las distancias entre sus puntos permanecen constantes. A diferencia de una partícula puntual, puede girar y, por tanto, el punto donde se aplica cada fuerza también importa.

El efecto de giro de una fuerza se mide mediante su **momento** (par) respecto de un punto $O$, llamado pivote, alrededor del cual puede girar el cuerpo. La magnitud del memento es $\tau=Fb$, donde $b$ es el **brazo de palanca**, es decir, la distancia entre el pivote y la línea a lo largo de la cual actúa la fuerza. El momento se mide en $\mathrm{N\,m}$. Una fuerza cuya línea pasa a través del pivote tiene un brazo de palanca cero, por tanto, cero momento, y no hace que el cuerpo gire. En el plano se da un signo al momento: positivo si la fuerza tiende a girar el cuerpo en sentido antihorario, negativo si en sentido horario.

Un cuerpo rígido en reposo permanece en **equilibrio** si se cumplen dos condiciones juntas. La suma de las fuerzas es cero, y entonces el cuerpo no se traduce. La suma de los momentos alrededor de un pivote es cero, y luego el cuerpo no gira.

$$
\sum\vec F=0,\qquad \sum\vec\tau_O=0.
$$

Las dos condiciones son independientes. Dos fuerzas iguales y opuestas aplicadas en diferentes puntos, en líneas paralelas, tienen suma cero y un momento total distinto de cero. Forman una **pareja** y hacen que el cuerpo gire, como las manos en un volante. En problemas, el pivote se elige libremente. Es conveniente ponerlo en el punto donde actúa una fuerza desconocida, por ejemplo en una bisagra. Esa fuerza tiene un brazo de palanca cero y no aparece en la ecuación del momento. Aparece en la ecuación de fuerza.
:::

:::osservazione
Una **palanca** es una barra rígida que gira alrededor de un punto fijo, el fulcro. Es en equilibrio cuando los momentos de las dos fuerzas alrededor del fulcro son iguales y opuestos, es decir, $F_1b_1=F_2b_2$. La fuerza con el brazo de palanca más corto es, por tanto, la más fuerte.

El antebrazo es una palanca con su fulcro en el codo. Una carga de $40\,\mathrm{N}$ se sostiene en la mano, $0{,}30\,\mathrm{m}$ desde el codo, con el antebrazo horizontal. El músculo del bíceps tira hacia arriba $0{,}05\,\mathrm{m}$ desde el codo. El peso del antebrazo se descuida. De la balanza de momentos sobre el codo, $F_m\cdot0{,}05=40\cdot0{,}30$, y, por tanto, $F_m=\dfrac{12}{0{,}05}=240\,\mathrm{N}$. El músculo ejerce una fuerza seis veces mayor que la carga, porque su brazo de palanca es seis veces más corto.

Del equilibrio de fuerzas verticalmente se encuentra la fuerza $R_y$ que la articulación ejerce sobre el antebrazo: $R_y+240-40=0$, y, por tanto, $R_y=-200\,\mathrm{N}$. El signo menos indica que apunta hacia abajo. Si el músculo tira en una dirección inclinada, solo la componente de la fuerza perpendicular al antebrazo entra en el momento. Si se tiene en cuenta el peso del antebrazo, se aplica en su centro de masas y se añade su momento.

![Palanca horizontal con el codo en el origen, el músculo a 5 cm y la carga a 30 cm. La reacción articular apunta hacia abajo.](/figure/fisica-semestre-filtro/meccanica/leva-es.svg)

*Las posiciones a lo largo del antebrazo están a escala y las flechas son esquemáticas. El músculo y la carga producen momentos de sentido contrario respecto al codo.*
:::
