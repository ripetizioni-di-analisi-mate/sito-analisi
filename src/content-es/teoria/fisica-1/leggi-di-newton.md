---
titolo: Leyes de Newton y fuerzas
sommario: Los tres principios de la dinámica, las fuerzas que aparecen en los problemas de mecánica (peso, reacción de ligadura, tensión, rozamiento, fuerza elástica) y el método para plantear y resolver la ecuación del movimiento de un cuerpo o de un sistema de cuerpos, también en los movimientos circulares y en los sistemas de referencia no inerciales.
---

## Fuerzas y primer principio de la dinámica

:::definizione{#forza titolo="Fuerza"}
Una **fuerza** es una magnitud vectorial que describe la acción de un cuerpo sobre otro, capaz de modificar su estado de movimiento o de deformarlo. La determinan su módulo, dirección, sentido y punto de aplicación. En el Sistema Internacional el módulo se mide en newtons, con $1\,\mathrm{N} = 1\,\mathrm{kg\cdot m/s^2}$.

En este tema los cuerpos se tratan como **puntos materiales**, es decir, se desprecian sus dimensiones y rotaciones y se consideran todas las fuerzas aplicadas en el mismo punto. El caso en que importa el punto de aplicación se estudia en el tema de la dinámica del sólido rígido.
:::

:::teorema{#principio-di-sovrapposizione titolo="Principio de superposición de fuerzas"}
Si sobre un punto material actúan simultáneamente las fuerzas $\vec{F}_1, \vec{F}_2, \dots, \vec{F}_n$, el efecto sobre el movimiento es el mismo que produciría por sí sola la fuerza
$$
\vec{R} = \vec{F}_1 + \vec{F}_2 + \dots + \vec{F}_n ,
$$
denominada **resultante**. Es un principio experimental y establece que las fuerzas se comportan como vectores y se suman mediante la regla del paralelogramo. En componentes, $R_x = \sum_i F_{ix}$ y $R_y = \sum_i F_{iy}$. Por ejemplo, una fuerza de $3{,}0\,\mathrm{N}$ a lo largo de $x$ y otra de $4{,}0\,\mathrm{N}$ a lo largo de $y$ tienen una resultante de módulo $\sqrt{3{,}0^2 + 4{,}0^2}\,\mathrm{N} = 5{,}0\,\mathrm{N}$, que forma con el eje $x$ un ángulo de $\arctan \dfrac{4}{3} \approx 53^\circ$.

::grafico{vettori="0,0,3,0,F₁;0,0,0,4,F₂;0,0,3,4,R" segmenti="3,0,3,4;0,4,3,4" xmin=-0.8 xmax=4.6 ymin=-0.6 ymax=4.6 uguale=1 titolo="Las fuerzas $\vec{F}_1$ de $3\,\mathrm{N}$ y $\vec{F}_2$ de $4\,\mathrm{N}$ tienen por resultante $\vec{R}$ de módulo $5\,\mathrm{N}$, que es la diagonal del paralelogramo"}

:::

:::definizione{#sistema-inerziale titolo="Sistema de referencia inercial"}
Un punto material se denomina **aislado** si la resultante de las fuerzas que actúan sobre él es nula. Un sistema de referencia se denomina **inercial** si en él todo punto material aislado tiene velocidad constante, es decir, permanece en reposo o se desplaza con movimiento rectilíneo uniforme.

Un sistema que se traslada con velocidad constante respecto a un sistema inercial también es inercial, porque por las transformaciones de Galileo las aceleraciones en ambos sistemas coinciden. Un sistema solidario con el suelo es inercial con buena aproximación, puesto que la aceleración debida a la rotación terrestre es como máximo de $0{,}034\,\mathrm{m/s^2}$, aproximadamente el $0{,}34\%$ de $g$.
:::

:::teorema{#primo-principio titolo="Primer principio de la dinámica"}
Existen sistemas de referencia inerciales. En un sistema inercial, un punto material sometido a una resultante nula permanece en reposo, si estaba en reposo, o se desplaza con movimiento rectilíneo uniforme.

Es el **principio de inercia**, un principio de la mecánica, es decir, una afirmación que se acepta como verdadera porque los experimentos confirman todas sus consecuencias. Establece que se necesita una fuerza para *cambiar* la velocidad de un cuerpo, mientras que para mantenerla constante basta con que la resultante sea nula. En efecto, un disco de hockey sobre hielo pierde tanta menos velocidad cuanto menor es el rozamiento. El primer principio también determina los sistemas en los que se cumplen el segundo y el tercer principio.
:::

## Segundo principio, masa y peso

:::teorema{#secondo-principio titolo="Segundo principio de la dinámica"}
En un sistema de referencia inercial, un punto material de masa $m$ sometido a la resultante $\vec{R}$ tiene una aceleración $\vec{a}$ tal que
$$
\vec{R} = m\,\vec{a} .
$$
Es un principio de la mecánica confirmado por los experimentos. La **masa inercial** $m$, que se mide en kilogramos, expresa la resistencia del cuerpo a cambiar de velocidad y, en efecto, para una misma fuerza la aceleración es inversamente proporcional a la masa. La ecuación vectorial equivale a un sistema de ecuaciones que deben cumplirse simultáneamente, una por cada componente.
$$
\begin{cases}
R_x = m\,a_x \\[4pt]
R_y = m\,a_y
\end{cases}
$$
Por ejemplo, una caja de $3{,}0\,\mathrm{kg}$ sobre un suelo liso, empujada por una fuerza horizontal de $12\,\mathrm{N}$, tiene una aceleración de $a = \dfrac{12\,\mathrm{N}}{3{,}0\,\mathrm{kg}} = 4{,}0\,\mathrm{m/s^2}$ en la dirección y el sentido de la fuerza.
:::

:::richiamo{titolo="Derivada e integral en el movimiento"}
La aceleración es la derivada de la velocidad y la velocidad es la derivada de la posición, es decir, $\vec{a} = \dfrac{d\vec{v}}{dt}$, $\vec{v} = \dfrac{d\vec{r}}{dt}$. Por tanto, el segundo principio es una ecuación diferencial para la posición en función del tiempo. Si la fuerza es constante, al integrar dos veces respecto al tiempo se obtiene el movimiento uniformemente acelerado, $x(t) = x_0 + v_0 t + \dfrac{1}{2} a t^2$. Para las derivadas e integrales se remite a los temas de Cálculo I sobre derivadas e integrales y, para el movimiento uniformemente acelerado, al tema de cinemática en una dimensión.
:::

:::definizione{#peso titolo="Fuerza peso"}
En las proximidades de la superficie terrestre, todo cuerpo de masa $m$ está sometido a la **fuerza peso**
$$
\vec{P} = m\,\vec{g} ,
$$
dirigida verticalmente hacia abajo, con $g = 9{,}81\,\mathrm{m/s^2}$. La masa es un escalar y no depende del lugar. El peso es un vector y depende del valor local de $g$. Una persona de $70\,\mathrm{kg}$ pesa $687\,\mathrm{N}$ en la Tierra y $113\,\mathrm{N}$ en la Luna, donde $g = 1{,}62\,\mathrm{m/s^2}$. Puesto que el peso es proporcional a la masa, en ausencia de rozamiento con el aire *todos* los cuerpos caen con la misma aceleración $\vec{g}$. El origen del peso se estudia en el tema de la gravitación.
:::

:::teorema{#equilibrio-del-punto titolo="Equilibrio del punto material"}
Un punto material en reposo en un sistema inercial tiene aceleración nula, por lo que, según el segundo principio, la resultante de las fuerzas es nula. En componentes, la condición de equilibrio es
$$
\begin{cases}
R_x = 0 \\[4pt]
R_y = 0
\end{cases}
$$
Las dos ecuaciones permiten determinar fuerzas desconocidas, como tensiones y reacciones de ligadura. Un cuerpo de $2{,}0\,\mathrm{kg}$ suspendido en reposo de un hilo vertical está sometido al peso y a la tensión $T$ del hilo, por lo que del equilibrio en la vertical se obtiene $T - mg = 0$, es decir, $T = 19{,}6\,\mathrm{N}$.
:::

## Tercer principio y reacciones de ligadura

:::teorema{#terzo-principio titolo="Tercer principio de la dinámica"}
Si un cuerpo $A$ ejerce sobre un cuerpo $B$ la fuerza $\vec{F}_{AB}$, entonces $B$ ejerce sobre $A$ la fuerza
$$
\vec{F}_{BA} = -\,\vec{F}_{AB} ,
$$
con la misma recta de acción. Es el **principio de acción y reacción**, un principio de la mecánica confirmado por los experimentos. Las dos fuerzas del par actúan sobre cuerpos *distintos*, por lo que en la ecuación del movimiento de un solo cuerpo aparece únicamente una de ellas. Una manzana de $0{,}10\,\mathrm{kg}$ atrae a la Tierra con una fuerza de $0{,}98\,\mathrm{N}$, igual y opuesta a su peso. Dada la masa de la Tierra, $5{,}97 \cdot 10^{24}\,\mathrm{kg}$, la aceleración que adquiere la Tierra es del orden de $10^{-25}\,\mathrm{m/s^2}$.
:::

:::definizione{#reazione-vincolare titolo="Reacción de ligadura"}
Una **ligadura** es un cuerpo que limita los movimientos posibles de otro, como un plano de apoyo o una guía. La fuerza que ejerce la ligadura es la **reacción de ligadura**. Su módulo es el necesario para impedir los movimientos no permitidos y se deduce de las ecuaciones del movimiento.

Un plano **liso** ejerce una reacción perpendicular a la superficie, denominada reacción normal y representada por $\vec{N}$. Un plano de apoyo solo puede empujar, por lo que $N \geq 0$. La condición $N = 0$ indica que el cuerpo pierde el contacto con la superficie. Para un libro en reposo sobre una mesa horizontal, del equilibrio se obtiene $N = mg$.
:::

:::attenzione
El peso de un libro apoyado sobre una mesa y la reacción normal de la mesa *no* forman un par de acción y reacción, porque actúan sobre el mismo cuerpo. La reacción al peso del libro es la fuerza con la que el libro atrae a la Tierra. La reacción a $\vec{N}$ es la fuerza con la que el libro presiona la mesa. En un ascensor que acelera hacia arriba, la reacción normal supera el peso, mientras que las dos fuerzas de un par del tercer principio siempre tienen el mismo módulo.
:::

:::definizione{#diagramma-di-corpo-libero titolo="Diagrama de cuerpo libre"}
El **diagrama de cuerpo libre** es la representación de un solo cuerpo, considerado como un punto, con todas y solo las fuerzas que *actúan sobre él*. Las fuerzas que el cuerpo ejerce sobre otros cuerpos no aparecen.

Un carrito de $2{,}0\,\mathrm{kg}$ sobre un suelo horizontal liso recibe un empuje de $10\,\mathrm{N}$ inclinado $30^\circ$ hacia abajo. En la vertical la aceleración es nula, por lo que $N - mg - F \sin 30^\circ = 0$ y $N = 19{,}6\,\mathrm{N} + 5{,}0\,\mathrm{N} = 24{,}6\,\mathrm{N}$. En la horizontal $F \cos 30^\circ = m a$, de donde $a = 4{,}33\,\mathrm{m/s^2}$.

::grafico{assi=0 uguale=1 punti="0,0,pieno" vettori="0,0,0,-1.962,P;-0.866,0.5,0,0,F;0,0,0,2.462,N" segmenti="-1.4,0.808,-0.866,0.5;-1.5,0,0,0" etichette="-1.25,0.13,30°" riferimento="1.6,-1.6,0,0.9,x,y" xmin=-2.6 xmax=2.8 ymin=-2.3 ymax=2.8 titolo="Diagrama de cuerpo libre del carrito con las flechas a escala. Se cumple $N = mg + F \sin 30^\circ$, por lo que la reacción normal supera el peso"}

:::

:::osservazione{#metodo-equazione-del-moto titolo="Cómo se plantea un problema de dinámica"}
La resolución de un problema de dinámica sigue siempre los mismos pasos.

1. Se elige el cuerpo que se va a estudiar y un sistema de referencia inercial.
2. Se dibuja el diagrama de cuerpo libre con todas las fuerzas que actúan sobre el cuerpo.
3. Se eligen los ejes, con un eje en la dirección de la aceleración cuando esta se conoce (a lo largo del plano de apoyo, hacia el centro de una trayectoria circular).
4. Se escribe el segundo principio por componentes, con una ecuación por cada eje.
5. Se resuelve el sistema para las incógnitas, primero en forma simbólica y después con los valores numéricos.

Con estos ejes, una componente de la aceleración es nula y la ecuación correspondiente proporciona la reacción de ligadura.
:::

## Hilos ideales y poleas

:::definizione{#tensione titolo="Tensión de un hilo"}
Un hilo tenso ejerce sobre cada uno de los cuerpos a los que está unido una fuerza dirigida a lo largo del hilo, en el sentido que va del cuerpo hacia el hilo, porque un hilo solo puede tirar. El módulo de esta fuerza es la **tensión** $T$. Un **hilo ideal** es inextensible y de masa despreciable. Puesto que es inextensible, dos cuerpos unidos por un hilo tenso recorren distancias iguales a lo largo del hilo, por lo que tienen velocidades y aceleraciones de igual módulo.
:::

::::teorema{#tensione-filo-ideale titolo="Tensión a lo largo de un hilo ideal"}
En un hilo ideal tenso, la tensión tiene el mismo valor en todos los puntos. En particular, los dos extremos del hilo ejercen sobre los cuerpos unidos a ellos fuerzas de igual módulo, incluso cuando el sistema acelera.

Gracias a este resultado, en un problema con un hilo ideal aparece una sola incógnita $T$ para todo el hilo.

:::dimostrazione
Se considera un tramo de hilo rectilíneo de masa $m_f$, que se mueve con aceleración $a$ a lo largo del hilo. Sobre el tramo actúan las fuerzas que ejerce el resto del sistema en ambos extremos, de módulos $T_1$ y $T_2$ y sentidos opuestos, por lo que el segundo principio a lo largo del hilo da
$$
T_2 - T_1 = m_f\,a .
$$
Para un hilo ideal $m_f = 0$, por lo que $T_2 - T_1 = 0$ cualquiera que sea $a$. Puesto que el tramo es arbitrario, la tensión es la **misma** en todos los puntos del hilo.
:::
::::

:::definizione{#carrucola-ideale titolo="Polea ideal"}
Una **polea ideal** tiene masa despreciable y gira sin rozamiento alrededor de su eje. Un hilo ideal que pasa por una polea ideal cambia de dirección y conserva el módulo de la tensión. La justificación se basa en la segunda ecuación fundamental de la dinámica, para la cual se remite al tema de la dinámica del sólido rígido.

Una polea fija cambia, por tanto, la dirección de la fuerza y mantiene invariable su módulo. Cuando el cuerpo está suspendido de una polea móvil, *dos* tramos del mismo hilo sostienen la polea, por lo que en equilibrio $2T = mg$ y la fuerza necesaria se reduce a la mitad, $T = \dfrac{mg}{2}$.
:::

:::esempio{titolo="Cuerpo suspendido de dos hilos"}
Un cuerpo de $4{,}0\,\mathrm{kg}$ está suspendido en reposo de dos hilos ideales que forman ambos un ángulo de $30^\circ$ con la horizontal. Por simetría, los dos hilos tienen la misma tensión $T$, las componentes horizontales se anulan y del equilibrio en la vertical se obtiene
$$
2\,T \sin 30^\circ - mg = 0
\quad\Longrightarrow\quad
T = \frac{mg}{2 \sin 30^\circ} = mg = 39{,}2\,\mathrm{N} .
$$
Cuanto más se aproximan los hilos a la horizontal, tanto menor es el seno del ángulo que forman con ella y tanto mayor es la tensión.

::grafico{assi=0 uguale=1 linee="-4.83,2.5 4.83,2.5;0,0 -4.33,2.5;0,0 4.33,2.5" punti="0,0,pieno" vettori="0,0,-3.398,1.962,T;0,0,3.398,1.962,T;0,0,0,-3.924,P" segmenti="-1.8,0,1.8,0" etichette="-1.6,0.25,30°;1.1,0.25,30°" riferimento="3.2,-3.4,0,0.9,x,y" xmin=-5.0 xmax=5.0 ymin=-4.3 ymax=2.9 titolo="Las dos tensiones tienen componentes verticales $T \sin 30^\circ$ que juntas equilibran el peso"}

:::

## Rozamiento por deslizamiento

:::definizione{#attrito-radente titolo="Fuerza de rozamiento por deslizamiento"}
Cuando dos superficies rugosas están en contacto, cada una ejerce sobre la otra, además de la reacción normal $\vec{N}$, una fuerza paralela a la superficie de contacto, la **fuerza de rozamiento por deslizamiento**. Se distinguen dos situaciones.

- **Rozamiento estático**. Las superficies no se deslizan una sobre la otra. La fuerza de rozamiento $\vec{f}_s$ se opone al deslizamiento que tenderían a producir las demás fuerzas y su módulo adopta el valor necesario para mantener el cuerpo en reposo respecto a la superficie.
- **Rozamiento cinético**. Las superficies se deslizan. La fuerza de rozamiento $\vec{f}_d$ tiene sentido opuesto al de la velocidad del cuerpo respecto a la superficie.
:::

:::teorema{#leggi-dell-attrito titolo="Leyes del rozamiento por deslizamiento"}
El módulo de la fuerza de rozamiento satisface las relaciones
$$
f_s \leq \mu_s\,N ,
\qquad
f_d = \mu_d\,N ,
$$
donde $\mu_s$ y $\mu_d$ son los **coeficientes de rozamiento estático y cinético**, números adimensionales que dependen de los materiales y del estado de las superficies, con $\mu_d < \mu_s$ en general. Son leyes experimentales aproximadas. Con buena precisión, el rozamiento es independiente del área de contacto y, en el caso del rozamiento cinético, de la velocidad.

Las leyes permiten establecer si un cuerpo se mueve. Si el rozamiento estático necesario para el equilibrio no supera $\mu_s N$, el cuerpo permanece en reposo. En caso contrario, se desliza y el rozamiento vale $\mu_d N$. Para una caja de $5{,}0\,\mathrm{kg}$ sobre un suelo horizontal con $\mu_s = 0{,}40$ y $\mu_d = 0{,}30$ se tiene $N = mg = 49{,}1\,\mathrm{N}$, por lo que el rozamiento estático puede alcanzar $\mu_s N = 19{,}6\,\mathrm{N}$. Un empuje horizontal de $15\,\mathrm{N}$ no la desplaza y el rozamiento estático vale $15\,\mathrm{N}$. Un empuje de $25\,\mathrm{N}$ la pone en movimiento, el rozamiento pasa a ser $\mu_d N = 14{,}7\,\mathrm{N}$ y la aceleración es $\dfrac{25\,\mathrm{N} - 14{,}7\,\mathrm{N}}{5{,}0\,\mathrm{kg}} = 2{,}06\,\mathrm{m/s^2}$.

::grafico{f="x<=19.62?x:(x>19.7?14.715:NaN)" punti="19.62,19.62,pieno;19.62,14.715,vuoto" segmenti="19.62,0,19.62,14.715" etichette="20.2,20.6,μs·N;23,16.4,μd·N" nomi="F,f" xmin=0 xmax=30 ymin=0 ymax=24 titolo="Fuerza de rozamiento $f$ en función del empuje horizontal $F$, en newtons, para la caja con $\mu_s N = 19{,}6\,\mathrm{N}$ y $\mu_d N = 14{,}7\,\mathrm{N}$"}

:::

:::osservazione{#attrito-come-forza-motrice titolo="El rozamiento estático como fuerza motriz"}
El rozamiento se opone al deslizamiento *relativo* de las superficies y por eso puede tener el sentido del movimiento. El rozamiento estático de la plataforma de un camión que acelera arrastra hacia delante una caja apoyada sobre ella. Un automóvil acelera porque el suelo ejerce una fuerza de rozamiento estático hacia delante sobre los neumáticos, que empujan el asfalto hacia atrás.
:::

## Plano inclinado

::::teorema{#piano-inclinato titolo="Cuerpo sobre un plano inclinado liso"}
Un punto material de masa $m$ apoyado sobre un plano inclinado liso, de inclinación $\alpha$ respecto a la horizontal, está sometido únicamente al peso y a la reacción normal. Entonces
$$
N = m g \cos\alpha ,
\qquad
a = g \sin\alpha ,
$$
con la aceleración dirigida a lo largo del plano hacia abajo. La aceleración no depende de la masa y varía entre $0$ (plano horizontal) y $g$ (plano vertical, caída libre). En un plano liso inclinado $30^\circ$, cualquier cuerpo desciende con $a = 9{,}81 \cdot \dfrac{1}{2}\,\mathrm{m/s^2} = 4{,}91\,\mathrm{m/s^2}$.

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 0,3.464;1.949,2.339 2.555,1.989 2.905,2.595 2.299,2.945" vettori="2.427,2.467,2.427,0.467,P;2.427,2.467,3.293,3.967,N" segmenti="2.427,2.467,3.293,1.967;2.427,2.467,1.561,0.967;2.427,0.467,3.293,1.967;2.427,0.467,1.561,0.967" riferimento="4.1,3.3,-30,1.1,x,y" etichette="3.45,1.75,mg sin α;0.3,1.0,mg cos α;5.0,0.12,α" xmin=-0.4 xmax=6.4 ymin=-0.4 ymax=4.4 titolo="Con el eje $x$ a lo largo del plano y el eje $y$ perpendicular a él, el peso se descompone en $mg\sin\alpha$ a lo largo del plano y $mg\cos\alpha$ perpendicular al plano, componente que equilibra la reacción normal"}

:::dimostrazione
Se elige el eje $x$ a lo largo del plano, con sentido positivo hacia abajo, y el eje $y$ perpendicular al plano, con sentido hacia fuera. El ángulo entre el peso y la dirección perpendicular al plano es igual a $\alpha$, porque los dos ángulos tienen los lados respectivamente perpendiculares. Por tanto, las componentes del peso son $P_x = mg\sin\alpha$ y $P_y = -mg\cos\alpha$. La reacción normal solo tiene la componente $N_y = N$. El cuerpo permanece en el plano, por lo que $a_y = 0$, y el segundo principio por componentes da
$$
\begin{cases}
m g \sin\alpha = m\,a \\[4pt]
N - m g \cos\alpha = 0
\end{cases}
$$
de donde se deducen las dos fórmulas.
:::
::::

::::teorema{#piano-inclinato-con-attrito titolo="Plano inclinado con rozamiento"}
Un punto material se desliza a lo largo de un plano de inclinación $\alpha$, con coeficiente de rozamiento cinético $\mu_d$. Entonces la aceleración a lo largo del plano tiene módulo
$$
a_{\text{descenso}} = g\,(\sin\alpha - \mu_d \cos\alpha)
$$
si el cuerpo desciende y está dirigida hacia abajo. Tiene módulo
$$
a_{\text{ascenso}} = g\,(\sin\alpha + \mu_d \cos\alpha)
$$
si el cuerpo asciende y también en este caso está dirigida hacia abajo, por lo que el cuerpo pierde velocidad. En un plano de $30^\circ$ con $\mu_d = 0{,}20$, un cuerpo desciende con $a = 9{,}81\,(0{,}500 - 0{,}173)\,\mathrm{m/s^2} = 3{,}21\,\mathrm{m/s^2}$.

:::dimostrazione
Con los ejes del plano inclinado liso, la ecuación a lo largo de $y$ es la misma y da $N = mg\cos\alpha$, por lo que el rozamiento cinético tiene módulo $f_d = \mu_d N = \mu_d m g \cos\alpha$ y está dirigido a lo largo del plano, en sentido opuesto al de la velocidad. Si el cuerpo desciende, el rozamiento apunta hacia arriba y la ecuación a lo largo del eje $x$, orientado hacia abajo, es $mg\sin\alpha - \mu_d mg\cos\alpha = m a$. Si el cuerpo asciende, el rozamiento apunta hacia abajo al igual que la componente del peso, y la componente de la aceleración hacia abajo satisface $mg\sin\alpha + \mu_d mg\cos\alpha = m a$. Al dividir por $m$ se obtienen las dos fórmulas.
:::
::::

::::teorema{#angolo-limite titolo="Ángulo límite de rozamiento"}
Un cuerpo inicialmente en reposo sobre un plano de inclinación $\alpha$, con coeficiente de rozamiento estático $\mu_s$, permanece en reposo si y solo si
$$
\tan\alpha \leq \mu_s .
$$
El ángulo $\alpha_{\lim} = \arctan \mu_s$ no depende de la masa y permite medir $\mu_s$ inclinando gradualmente el plano hasta que el cuerpo comienza a moverse. Si el deslizamiento comienza a $22^\circ$, entonces $\mu_s = \tan 22^\circ = 0{,}40$.

:::dimostrazione
En equilibrio, la aceleración es nula. En la perpendicular al plano se tiene $N = mg\cos\alpha$. A lo largo del plano, el rozamiento estático debe equilibrar la componente del peso, por lo que $f_s = mg\sin\alpha$. Por la ley del rozamiento estático, el equilibrio es posible si y solo si $f_s \leq \mu_s N$, es decir, $mg\sin\alpha \leq \mu_s\,mg\cos\alpha$. Puesto que $\cos\alpha > 0$ para $0 \leq \alpha < 90^\circ$, al dividir por $mg\cos\alpha$ se obtiene $\tan\alpha \leq \mu_s$.
:::
::::

## Fuerza elástica

:::teorema{#legge-di-hooke titolo="Ley de Hooke"}
Un muelle ideal, de masa despreciable, estirado o comprimido una distancia $x$ respecto a su longitud en reposo, ejerce sobre el cuerpo unido a su extremo la fuerza
$$
F_x = -k\,x ,
$$
donde el eje $x$ se sitúa a lo largo del muelle, con el origen en la posición del extremo en reposo. La constante $k > 0$ es la **constante elástica** y se mide en $\mathrm{N/m}$. Es una ley experimental, válida mientras la deformación se mantenga dentro del límite de elasticidad del material.

El signo menos indica que la fuerza es recuperadora, porque el muelle estirado tira hacia la posición de reposo y el muelle comprimido empuja hacia ella. La ley es la base del **dinamómetro** y del movimiento armónico, para el cual se remite al tema de las oscilaciones. Un cuerpo de $0{,}50\,\mathrm{kg}$ suspendido de un muelle con $k = 200\,\mathrm{N/m}$ está en equilibrio cuando $kx = mg$, es decir, con un alargamiento $x = \dfrac{mg}{k} = 2{,}45\,\mathrm{cm}$.

::grafico{f="-2*x" nomi="x,F" etichette="0.15,-4.4,muelle estirado: F < 0;-2.45,1.2,muelle comprimido: F > 0" xmin=-2.5 xmax=2.5 ymin=-5.2 ymax=5.2 titolo="La fuerza elástica $F_x = -kx$ es proporcional a la deformación y de sentido opuesto"}

:::

::::teorema{#molle-in-serie-e-parallelo titolo="Muelles en serie y en paralelo"}
Dos muelles ideales de constantes $k_1$ y $k_2$ equivalen a un solo muelle de constante
$$
k_{\text{par}} = k_1 + k_2
$$
si están conectados en paralelo, es decir, uno al lado del otro y con el mismo alargamiento, y de constante $k_{\text{ser}}$ tal que
$$
\frac{1}{k_{\text{ser}}} = \frac{1}{k_1} + \frac{1}{k_2}
$$
si están conectados en serie, es decir, uno a continuación del otro. Dos muelles iguales de constante $k$ en paralelo equivalen a un muelle de constante $2k$ y en serie a un muelle de constante $\dfrac{k}{2}$.

:::dimostrazione
En paralelo, los dos muelles tienen el mismo alargamiento $x$ y la fuerza total sobre el cuerpo es la suma de las dos fuerzas elásticas, $k_1 x + k_2 x = (k_1 + k_2)\,x$. En serie, puesto que los muelles tienen masa despreciable, el razonamiento aplicado a la tensión a lo largo de un hilo ideal muestra que la misma fuerza $F$ tensa ambos muelles. Por tanto, los alargamientos son $x_1 = \dfrac{F}{k_1}$ y $x_2 = \dfrac{F}{k_2}$, y el alargamiento total es
$$
x = x_1 + x_2 = F \left( \frac{1}{k_1} + \frac{1}{k_2} \right) ,
$$
que es el de un muelle de constante $k_{\text{ser}}$.
:::
::::

## Dinámica del movimiento circular

::::teorema{#forza-centripeta titolo="Fuerza centrípeta"}
Un punto material de masa $m$ en movimiento circular uniforme, sobre una circunferencia de radio $r$ con velocidad de módulo $v$ y velocidad angular $\omega$, está sometido a una resultante dirigida hacia el centro, de módulo
$$
F_c = m\,\frac{v^2}{r} = m\,\omega^2 r .
$$
En el movimiento circular no uniforme, la componente radial de la resultante sigue teniendo módulo $m\dfrac{v^2}{r}$ y, además, la componente tangencial vale $m\,a_t$.

El nombre **fuerza centrípeta** designa la componente radial de la resultante, que siempre procede de fuerzas ya conocidas, como la tensión de un hilo, el rozamiento, la reacción de ligadura o el peso. Una piedra de $0{,}20\,\mathrm{kg}$ que gira sobre una mesa lisa, atada a un hilo de $0{,}80\,\mathrm{m}$, con una velocidad de $10\,\mathrm{m/s}$, requiere una tensión $T = 0{,}20 \cdot \dfrac{10^2}{0{,}80}\,\mathrm{N} = 25\,\mathrm{N}$.

:::dimostrazione
Por la cinemática del movimiento circular uniforme, la aceleración está dirigida hacia el centro y tiene módulo $a_c = \dfrac{v^2}{r} = \omega^2 r$. El segundo principio $\vec{R} = m\,\vec{a}$ establece que la resultante tiene la dirección y el sentido de la aceleración, por lo que apunta hacia el centro, y tiene módulo $m\,a_c$. En el movimiento no uniforme se aplica el mismo razonamiento componente a componente.
:::
::::

:::richiamo{titolo="Aceleración centrípeta"}
En el movimiento circular uniforme de radio $r$ la aceleración está dirigida hacia el centro y tiene módulo $a_c = \dfrac{v^2}{r} = \omega^2 r$, con $v = \omega r$. La demostración se encuentra en el tema del movimiento en el plano.
:::

::::teorema{#curva-piana titolo="Curva en una carretera horizontal"}
Un automóvil recorre con rapidez constante una curva circular de radio $r$ en una carretera horizontal, con coeficiente de rozamiento estático $\mu_s$ entre los neumáticos y el asfalto. La curva se recorre sin deslizar si y solo si
$$
v \leq v_{\max} = \sqrt{\mu_s\,g\,r} .
$$
La velocidad máxima no depende de la masa del automóvil y aumenta con el radio y la adherencia. Con $r = 50\,\mathrm{m}$ y $\mu_s = 0{,}80$ (asfalto seco) se obtiene $v_{\max} = \sqrt{0{,}80 \cdot 9{,}81 \cdot 50}\,\mathrm{m/s} = 19{,}8\,\mathrm{m/s}$, aproximadamente $71\,\mathrm{km/h}$.

:::dimostrazione
Las fuerzas sobre el automóvil son el peso, la reacción normal y el rozamiento estático. Los neumáticos no se deslizan lateralmente, por lo que el rozamiento es estático. Puesto que es la única fuerza horizontal, el rozamiento proporciona la fuerza centrípeta. El segundo principio en la vertical y en la dirección radial da
$$
\begin{cases}
N - m g = 0 \\[4pt]
f_s = m\,\dfrac{v^2}{r}
\end{cases}
$$
La ley del rozamiento estático exige $f_s \leq \mu_s N$, es decir, $m\dfrac{v^2}{r} \leq \mu_s m g$, lo que equivale a $v^2 \leq \mu_s g r$.
:::
::::

::::teorema{#curva-sopraelevata titolo="Curva peraltada"}
En una curva circular de radio $r$, la calzada está inclinada un ángulo $\alpha$ hacia el centro. En ausencia de rozamiento, un vehículo la recorre sin deslizarse hacia el interior ni hacia el exterior si y solo si su velocidad es
$$
v = \sqrt{g\,r \tan\alpha} .
$$
Es la velocidad de diseño de la curva. A otras velocidades, el rozamiento proporciona la diferencia. Con $r = 100\,\mathrm{m}$ y una velocidad de diseño de $20\,\mathrm{m/s}$ se necesita $\tan\alpha = \dfrac{v^2}{g r} = 0{,}408$, es decir, $\alpha = 22^\circ$.

::grafico{assi=0 uguale=1 poligoni="-2.6,-1.501 2,1.155 2,-2.4 -2.6,-2.4" vettori="0,0,0,-2,P;0,0,-1.155,2,N;0,0,-1.155,0,R" segmenti="-1.155,2,-1.155,0;0,0,1.6,0" punti="0,0,pieno" etichette="-3.3,-0.45,hacia el centro;1.05,0.18,α" xmin=-3.4 xmax=2.4 ymin=-2.6 ymax=2.6 titolo="En la curva peraltada, la resultante $\vec{R}$ de $\vec{P}$ y $\vec{N}$ es horizontal y está dirigida hacia el centro"}

:::dimostrazione
Las únicas fuerzas son el peso y la reacción normal, que es perpendicular a la calzada y, por tanto, forma el ángulo $\alpha$ con la vertical. La aceleración es centrípeta y horizontal, por lo que la resultante en la vertical es nula y en la horizontal vale $m\dfrac{v^2}{r}$.
$$
\begin{cases}
N \cos\alpha = m g \\[4pt]
N \sin\alpha = m\,\dfrac{v^2}{r}
\end{cases}
$$
Al dividir la segunda ecuación por la primera se obtiene $\tan\alpha = \dfrac{v^2}{g r}$, de donde se deduce la fórmula.
:::
::::

::::teorema{#giro-della-morte titolo="Rizo vertical"}
Un punto material recorre el interior de una guía circular vertical de radio $r$. En el punto más alto de la guía, el cuerpo permanece en contacto con ella si y solo si
$$
v \geq \sqrt{g\,r} .
$$
En el punto más bajo la reacción de la guía es $N = m g + m\dfrac{v^2}{r}$, mayor que el peso. El mismo resultado se aplica a un cuerpo que gira en un plano vertical atado a un hilo, con la tensión en lugar de la reacción normal. En un rizo vertical de radio $4{,}0\,\mathrm{m}$ la velocidad en el punto más alto debe ser como mínimo de $\sqrt{9{,}81 \cdot 4{,}0}\,\mathrm{m/s} = 6{,}26\,\mathrm{m/s}$. La relación entre las velocidades en los puntos inferior y superior se deduce en el tema del trabajo y la energía.

::grafico{assi=0 uguale=1 curve="2*cos(t),2*sin(t),0,6.29" vettori="-0.3,2,-0.3,1,P;0.3,2,0.3,1.2,N;-0.3,-2,-0.3,-3,P;0.3,-2,0.3,-0.2,N" punti="0,0,pieno,C;0,2,pieno;0,-2,pieno" xmin=-3.2 xmax=3.2 ymin=-3.3 ymax=2.6 titolo="En el punto más alto, $\vec{P}$ y $\vec{N}$ apuntan ambas hacia el centro $C$. En el punto más bajo, $\vec{N}$ supera el peso"}

:::dimostrazione
En el punto más alto, el peso y la reacción de la guía se dirigen ambos hacia abajo, es decir, hacia el centro. Su suma proporciona la fuerza centrípeta.
$$
N + m g = m\,\frac{v^2}{r}
\quad\Longrightarrow\quad
N = m\,\frac{v^2}{r} - m g .
$$
La guía solo puede empujar, por lo que hay contacto si y solo si $N \geq 0$, es decir, $v^2 \geq g r$. En el punto más bajo el centro está arriba, por lo que la componente de la resultante dirigida hacia el centro es $N - mg = m\dfrac{v^2}{r}$.
:::
::::

## Sistemas de cuerpos unidos entre sí

:::osservazione{#corpi-collegati titolo="Cuerpos unidos por un hilo"}
Cuando varios cuerpos están unidos por hilos ideales, se escribe el segundo principio para *cada* cuerpo por separado, en su propia dirección de movimiento. Las ecuaciones están relacionadas por dos condiciones.

- El hilo es inextensible, por lo que todos los cuerpos tienen aceleraciones de igual módulo $a$. Conviene elegir para cada cuerpo el sentido positivo coincidente con el sentido en que se mueve el hilo.
- El hilo y las poleas son ideales, por lo que la tensión $T$ es la misma a lo largo de todo el hilo.

Se obtiene un sistema con tantas ecuaciones como incógnitas, por lo general $a$ y $T$. Cuando hay rozamiento, se debe establecer el sentido del movimiento antes de escribir las ecuaciones, porque de él depende el sentido del rozamiento.
:::

:::osservazione{#blocchi-a-contatto titolo="Sistema tratado como un único cuerpo"}
Si varios cuerpos se mueven juntos con la misma aceleración, las fuerzas que ejercen unos sobre otros son fuerzas internas y, por el tercer principio, se anulan por pares en la suma. La aceleración común es entonces
$$
a = \frac{F_{\text{est}}}{m_{\text{tot}}} ,
$$
donde $F_{\text{est}}$ es la resultante de las fuerzas externas únicamente, en la dirección del movimiento. Las fuerzas internas se calculan después aplicando el segundo principio a un solo cuerpo. Dos bloques en contacto sobre un plano liso, de $2{,}0\,\mathrm{kg}$ y $1{,}0\,\mathrm{kg}$, empujados por una fuerza de $12\,\mathrm{N}$ aplicada al primero, aceleran con $a = 4{,}0\,\mathrm{m/s^2}$. El segundo bloque solo se acelera por el empuje del primero, que vale, por tanto, $1{,}0\,\mathrm{kg} \cdot 4{,}0\,\mathrm{m/s^2} = 4{,}0\,\mathrm{N}$.
:::

::::teorema{#macchina-di-atwood titolo="Máquina de Atwood"}
Dos cuerpos de masas $m_1 > m_2$ están suspendidos de los dos extremos de un hilo ideal que pasa por una polea ideal fija. Entonces el cuerpo de masa $m_1$ desciende y el sistema se mueve con
$$
a = \frac{m_1 - m_2}{m_1 + m_2}\,g ,
\qquad
T = \frac{2\,m_1 m_2}{m_1 + m_2}\,g .
$$
Los casos límite confirman las fórmulas. Con $m_1 = m_2$ se tiene $a = 0$ y $T = m g$, es decir, equilibrio. Con $m_2 = 0$ se tiene $a = g$ y $T = 0$, es decir, caída libre. Con $m_1 = 3{,}0\,\mathrm{kg}$ y $m_2 = 2{,}0\,\mathrm{kg}$ se obtiene $a = \dfrac{1}{5}\,g = 1{,}96\,\mathrm{m/s^2}$ y $T = 23{,}5\,\mathrm{N}$, un valor comprendido entre los dos pesos $19{,}6\,\mathrm{N}$ y $29{,}4\,\mathrm{N}$.

:::dimostrazione
Se orienta el movimiento en el sentido en que $m_1$ desciende y $m_2$ asciende. Sobre cada cuerpo actúan el peso y la tensión, por lo que
$$
\begin{cases}
m_1 g - T = m_1 a \\[4pt]
T - m_2 g = m_2 a
\end{cases}
$$
Al sumar las dos ecuaciones se elimina la tensión y se obtiene $(m_1 - m_2)\,g = (m_1 + m_2)\,a$, de donde se deduce $a$. Al sustituir en la segunda ecuación,
$$
T = m_2\,(g + a) = m_2\,g\,\frac{(m_1 + m_2) + (m_1 - m_2)}{m_1 + m_2} = \frac{2\,m_1 m_2}{m_1 + m_2}\,g .
$$
:::
::::

::::teorema{#corpo-trainato-da-massa-appesa titolo="Cuerpo sobre un plano arrastrado por un cuerpo suspendido"}
Un cuerpo de masa $m_1$ situado sobre un plano horizontal, con coeficiente de rozamiento cinético $\mu_d$, está unido mediante un hilo ideal, que pasa por una polea ideal fijada al borde del plano, a un cuerpo suspendido de masa $m_2$. Si el sistema está en movimiento y $m_2$ desciende, entonces
$$
a = \frac{m_2 - \mu_d\,m_1}{m_1 + m_2}\,g ,
\qquad
T = \frac{(1 + \mu_d)\,m_1 m_2}{m_1 + m_2}\,g .
$$
Partiendo del reposo, el sistema se pone en movimiento si y solo si el peso suspendido supera el rozamiento estático máximo, es decir, $m_2 > \mu_s m_1$. Con $m_1 = 4{,}0\,\mathrm{kg}$, $m_2 = 1{,}0\,\mathrm{kg}$ y $\mu_d = 0{,}10$ se tiene $a = \dfrac{1{,}0 - 0{,}40}{5{,}0} \cdot 9{,}81\,\mathrm{m/s^2} = 1{,}18\,\mathrm{m/s^2}$ y $T = 8{,}63\,\mathrm{N}$.

::grafico{assi=0 uguale=1 poligoni="-1.2,3.1 4.8,3.1 4.8,3.6 -1.2,3.6;1.25,3.6 1.95,3.6 1.95,4.3 1.25,4.3;5.1,1.6 5.7,1.6 5.7,2.2 5.1,2.2" curve="5.1+0.3*cos(t),3.65+0.3*sin(t),0,6.29" linee="1.95,3.95 5.1,3.95;5.4,3.65 5.4,2.2;4.8,3.65 5.1,3.65" punti="5.1,3.65,pieno" vettori="1.95,3.95,2.641,3.95,T;1.6,3.6,1.286,3.6,f;1.6,3.95,1.6,7.089,N₁;1.6,3.95,1.6,0.811,P₁;5.4,2.2,5.4,2.891,T;5.4,1.6,5.4,0.815,P₂" etichette="0.75,4.45,m₁;4.65,1.85,m₂" xmin=-1.4 xmax=6.6 ymin=0.5 ymax=7.6 titolo="Fuerzas a escala sobre los dos cuerpos con $m_1 = 4{,}0\,\mathrm{kg}$, $m_2 = 1{,}0\,\mathrm{kg}$ y $\mu_d = 0{,}10$. En el cuerpo apoyado, $\vec{N}_1$ equilibra $\vec{P}_1$ y a lo largo del hilo actúan la tensión y el rozamiento"}

:::dimostrazione
En la vertical el cuerpo apoyado tiene aceleración nula, por lo que $N_1 = m_1 g$ y el rozamiento cinético vale $\mu_d m_1 g$ y tiene sentido opuesto al movimiento. Se orienta el movimiento en el sentido en que $m_2$ desciende. El segundo principio a lo largo del hilo para los dos cuerpos da
$$
\begin{cases}
T - \mu_d\,m_1 g = m_1 a \\[4pt]
m_2 g - T = m_2 a
\end{cases}
$$
Al sumar se obtiene $(m_2 - \mu_d m_1)\,g = (m_1 + m_2)\,a$, de donde se deduce $a$. De la segunda ecuación se obtiene $T = m_2\,(g - a)$, que al simplificarse da la fórmula de la tensión.
:::
::::

## Sistemas no inerciales y fuerzas aparentes

:::definizione{#forze-apparenti titolo="Fuerzas aparentes"}
En un sistema de referencia que acelera respecto a un sistema inercial, el segundo principio, escrito únicamente con las fuerzas debidas a otros cuerpos, no se cumple. Para un sistema que se traslada con aceleración $\vec{A}$ respecto a un sistema inercial, la aceleración $\vec{a}'$ medida en el sistema acelerado satisface
$$
\vec{R} + \vec{F}_{\text{app}} = m\,\vec{a}' ,
\qquad
\vec{F}_{\text{app}} = -\,m\,\vec{A} .
$$
Ningún cuerpo ejerce la **fuerza aparente** $\vec{F}_{\text{app}}$ y, por tanto, esta no tiene una reacción según el tercer principio. La relación se deduce de las transformaciones de Galileo, $\vec{a} = \vec{a}' + \vec{A}$, al sustituirlas en el segundo principio $\vec{R} = m\,\vec{a}$.

Un péndulo suspendido del techo de un vagón que acelera con $A = 2{,}0\,\mathrm{m/s^2}$ permanece en reposo respecto al vagón, inclinado hacia atrás. En el vagón, la tensión equilibra el peso y la fuerza aparente $mA$, por lo que el hilo forma con la vertical un ángulo $\theta$ tal que $\tan\theta = \dfrac{A}{g} = 0{,}204$, es decir, $\theta = 11{,}5^\circ$.
:::

::::teorema{#peso-apparente titolo="Peso aparente en un ascensor"}
Una persona de masa $m$ está de pie sobre una báscula en un ascensor que tiene una aceleración vertical $a$, positiva hacia arriba. Entonces la báscula marca
$$
N = m\,(g + a) .
$$
La lectura de la báscula es el **peso aparente**. Los casos posibles son los siguientes.

- $a > 0$ (el ascensor arranca hacia arriba o frena durante el descenso). El peso aparente supera el peso.
- $a = 0$ (el ascensor está en reposo o en movimiento uniforme). El peso aparente coincide con el peso.
- $a < 0$ (el ascensor arranca hacia abajo o frena durante el ascenso). El peso aparente es menor que el peso y para $a = -g$, en caída libre, se anula.

Una persona de $60\,\mathrm{kg}$ en un ascensor que acelera hacia arriba con $a = 1{,}5\,\mathrm{m/s^2}$ lee $N = 60 \cdot 11{,}31\,\mathrm{N} = 679\,\mathrm{N}$. Una báscula graduada en kilogramos indicaría $69\,\mathrm{kg}$.

:::dimostrazione
En el sistema inercial del edificio, las fuerzas sobre la persona son el peso y la reacción $N$ de la báscula, que por el tercer principio es igual en módulo a la fuerza con la que la persona presiona la báscula, es decir, a la lectura. El segundo principio en la vertical da $N - m g = m a$, de donde se deduce la tesis. En el sistema del ascensor la persona está en reposo y el equilibrio entre $\vec{N}$, el peso y la fuerza aparente, de componente vertical $-m\,a$, conduce a la misma ecuación $N - mg - ma = 0$.
:::
::::

:::definizione{#forza-centrifuga titolo="Fuerza centrífuga"}
En un sistema de referencia que gira con velocidad angular constante $\omega$ respecto a un sistema inercial, sobre un cuerpo de masa $m$ en reposo respecto al sistema giratorio, a una distancia $r$ del eje, actúa la fuerza aparente
$$
F_{\text{cf}} = m\,\omega^2 r ,
$$
dirigida radialmente hacia fuera, denominada **fuerza centrífuga**. Para un cuerpo en movimiento respecto al sistema giratorio aparece otra fuerza aparente, la fuerza de Coriolis, que aquí se omite.

Un objeto apoyado sobre una plataforma que gira con $\omega = 2{,}0\,\mathrm{rad/s}$, con $\mu_s = 0{,}50$, permanece en reposo respecto a la plataforma mientras el rozamiento estático equilibre la fuerza centrífuga, es decir, mientras $m\,\omega^2 r \leq \mu_s m g$, por tanto, para $r \leq \dfrac{\mu_s g}{\omega^2} = 1{,}23\,\mathrm{m}$.
:::
