---
titolo: Sistemas de partículas, cantidad de movimiento y choques
sommario: Cómo describen la cantidad de movimiento, el impulso y el centro de masas los sistemas de varios cuerpos, por qué se conserva la cantidad de movimiento total en ausencia de fuerzas externas y cómo esta ley, junto con la energía, permite resolver problemas de choques, explosiones y movimiento de un cohete.
---

## Cantidad de movimiento de una partícula

:::definizione{#quantita-di-moto titolo="Cantidad de movimiento"}
Sea $P$ una partícula de masa $m$ que se mueve con velocidad $\vec{v}$. La **cantidad de movimiento** de $P$ es el vector
$$
\vec{p} = m\,\vec{v} .
$$
Tiene la dirección y el sentido de la velocidad y se mide en $\mathrm{kg\cdot m/s}$, unidad que coincide con $\mathrm{N\cdot s}$. Dos cuerpos con la misma velocidad tienen cantidades de movimiento proporcionales a sus masas. Por ejemplo, un automóvil de $1200\,\mathrm{kg}$ que circula a $15\,\mathrm{m/s}$ tiene $p = 1{,}8 \cdot 10^4\,\mathrm{kg\cdot m/s}$ y una pelota de tenis de $0{,}058\,\mathrm{kg}$ que se mueve a $30\,\mathrm{m/s}$ tiene $p \approx 1{,}7\,\mathrm{kg\cdot m/s}$. La cantidad de movimiento es la magnitud que intercambian los cuerpos cuando interaccionan y en los problemas de choques es la primera que se escribe.
:::

:::teorema{#secondo-principio-quantita-di-moto titolo="Segunda ley de Newton en términos de la cantidad de movimiento"}
La segunda ley de Newton, que es un principio experimental y para cuyo estudio se remite al tema de las leyes de Newton, se puede escribir en la forma
$$
\vec{F} = \frac{d\vec{p}}{dt} ,
$$
donde $\vec{F}$ es la resultante de las fuerzas que actúan sobre la partícula. Si la masa es constante, se tiene $\dfrac{d\vec{p}}{dt} = m\,\dfrac{d\vec{v}}{dt} = m\,\vec{a}$, por lo que esta expresión coincide con $\vec{F} = m\vec{a}$. La forma que incluye $\vec{p}$ indica que la fuerza mide la rapidez con que cambia la cantidad de movimiento y de ella se deducen el teorema del impulso y la ecuación de los sistemas de masa variable. Por ejemplo, si la cantidad de movimiento de un cuerpo aumenta uniformemente en $6{,}0\,\mathrm{kg\cdot m/s}$ cada $2{,}0\,\mathrm{s}$, la fuerza resultante tiene módulo $3{,}0\,\mathrm{N}$.
:::

## Impulso y teorema del impulso

:::definizione{#impulso titolo="Impulso de una fuerza"}
Sea $\vec{F}(t)$ una fuerza que actúa sobre una partícula en el intervalo de tiempo $[t_1, t_2]$. El **impulso** de la fuerza en ese intervalo es el vector
$$
\vec{J} = \int_{t_1}^{t_2} \vec{F}(t)\,dt ,
$$
calculado componente a componente. Para una fuerza constante el impulso es $\vec{J} = \vec{F}\,\Delta t$, con $\Delta t = t_2 - t_1$. Si la fuerza tiene dirección fija, el módulo del impulso es el área bajo la gráfica de $F(t)$, lo que permite calcularlo incluso cuando solo se conoce la fuerza en algunos puntos o a partir de una gráfica.

::grafico{f="3*sin(pi*min(max(x,0),4)/4)" area="3*sin(pi*x/4);0;0;4" segmenti="0,1.91,4,1.91;4,0,4,1.91" etichette="4.15,1.85,Fₘ" xmin=-0.3 xmax=5.2 ymin=-0.4 ymax=3.6 nomi="t,F" titolo="El impulso de la fuerza $F(t) = F_{\max} \sin \dfrac{\pi t}{\tau}$, con $F_{\max} = 3\,\mathrm{kN}$ y $\tau = 4\,\mathrm{ms}$, es el área coloreada $J = \dfrac{2 F_{\max} \tau}{\pi} \approx 7{,}6\,\mathrm{N\cdot s}$. El rectángulo de línea discontinua de base $\tau$ y altura $F_m \approx 1{,}9\,\mathrm{kN}$ tiene la misma área"}

:::

::::teorema{#teorema-dell-impulso titolo="Teorema del impulso"}
Sea $\vec{F}(t)$ la resultante de las fuerzas que actúan sobre una partícula en el intervalo $[t_1, t_2]$. Entonces el impulso de la resultante es igual a la variación de la cantidad de movimiento,
$$
\vec{J} = \vec{p}(t_2) - \vec{p}(t_1) = \Delta \vec{p} .
$$
El teorema relaciona una magnitud que depende de toda la evolución temporal de la fuerza, el impulso, con una diferencia entre dos instantes. Se utiliza cuando la fuerza es intensa, de breve duración y no se puede medir instante a instante, como en el golpe de una raqueta o en el choque contra una pared. En estos casos, de la variación de la velocidad se obtiene el impulso y, a partir de él, la fuerza media.

:::dimostrazione
Por la segunda ley de Newton en términos de la cantidad de movimiento, en cada instante se cumple $\vec{F}(t) = \dfrac{d\vec{p}}{dt}$. Al integrar ambos miembros entre $t_1$ y $t_2$, componente a componente, y aplicar el **teorema fundamental del cálculo integral** al segundo miembro se obtiene
$$
\int_{t_1}^{t_2} \vec{F}(t)\,dt = \int_{t_1}^{t_2} \frac{d\vec{p}}{dt}\,dt = \vec{p}(t_2) - \vec{p}(t_1) ,
$$
es decir, lo que se quería demostrar.
:::
::::

:::richiamo{titolo="Teorema fundamental del cálculo integral"}
Si $g$ tiene derivada continua en $[a, b]$, entonces $\displaystyle\int_a^b g'(t)\,dt = g(b) - g(a)$. Véase el tema de cálculo integral de Cálculo I.
:::

:::definizione{#forza-media titolo="Fuerza media"}
La **fuerza media** en el intervalo $[t_1, t_2]$ es la fuerza constante que produce el mismo impulso en ese mismo intervalo,
$$
\vec{F}_{m} = \frac{\vec{J}}{\Delta t} = \frac{\Delta \vec{p}}{\Delta t} .
$$
En la gráfica de $F(t)$ es la altura del rectángulo de base $\Delta t$ con la misma área. Para una misma variación de la cantidad de movimiento, la fuerza media es tanto menor cuanto mayor es el tiempo de contacto. Por eso un airbag o una colchoneta de gomaespuma reducen la fuerza sobre el cuerpo que se detiene.
:::

:::esempio{titolo="Pelota de tenis contra una pared"}
Una pelota de tenis de masa $m = 0{,}058\,\mathrm{kg}$ llega perpendicularmente a una pared con una velocidad de módulo $30\,\mathrm{m/s}$ y rebota en sentido contrario con una rapidez de $25\,\mathrm{m/s}$. El contacto dura $\Delta t = 4{,}0\,\mathrm{ms}$. Con el eje $x$ orientado desde la pared hacia fuera, $v_1 = -30\,\mathrm{m/s}$ y $v_2 = 25\,\mathrm{m/s}$, por lo que
$$
J_x = m\,(v_2 - v_1) = 0{,}058 \cdot 55\,\mathrm{kg\cdot m/s} \approx 3{,}2\,\mathrm{N\cdot s},
\qquad
F_m = \frac{J_x}{\Delta t} \approx 8{,}0 \cdot 10^{2}\,\mathrm{N} .
$$
La variación de velocidad es la suma de los dos módulos porque la velocidad cambia de sentido. La fuerza media que ejerce la pared es aproximadamente $1400$ veces el peso de la pelota, que vale $0{,}57\,\mathrm{N}$.
:::

:::osservazione{#forze-impulsive titolo="Fuerzas impulsivas"}
Se denominan **impulsivas** las fuerzas muy intensas que actúan durante un tiempo muy breve, como las de contacto en un choque. Durante un intervalo $\Delta t$ pequeño, una fuerza de módulo acotado, como el peso o el rozamiento, produce un impulso de módulo a lo sumo $F_{\max}\,\Delta t$, que tiende a cero con $\Delta t$. En cambio, las fuerzas impulsivas producen un impulso finito. Por tanto, durante el choque se pueden despreciar todas las fuerzas no impulsivas. En el ejemplo de la pelota de tenis, el impulso del peso durante el contacto vale $0{,}57 \cdot 0{,}004\,\mathrm{N\cdot s} \approx 2 \cdot 10^{-3}\,\mathrm{N\cdot s}$ frente a los $3{,}2\,\mathrm{N\cdot s}$ del impulso de la pared.
:::

## Sistemas de partículas y centro de masas

:::definizione{#sistema-di-punti titolo="Sistema de partículas"}
Un **sistema de partículas** es un conjunto de $N$ partículas $P_1, \dots, P_N$ con masas $m_1, \dots, m_N$, posiciones $\vec{r}_i$ y velocidades $\vec{v}_i$. La **masa total** es $M = m_1 + \dots + m_N$. Las fuerzas que actúan sobre la partícula $P_i$ se dividen en **fuerzas internas**, ejercidas por las demás partículas del sistema, y **fuerzas externas**, ejercidas por cuerpos que no forman parte del sistema. La **cantidad de movimiento total** del sistema es
$$
\vec{P} = \sum_{i=1}^{N} m_i\,\vec{v}_i .
$$
La distinción entre fuerzas internas y externas depende de la elección del sistema. Por ejemplo, en el choque de dos carritos, la fuerza que ejerce uno sobre el otro es interna si el sistema está formado por ambos y externa si el sistema consta de un solo carrito.
:::

:::definizione{#centro-di-massa titolo="Centro de masas"}
El **centro de masas** de un sistema de partículas es el punto cuyo vector de posición es
$$
\vec{r}_{cm} = \frac{1}{M} \sum_{i=1}^{N} m_i\,\vec{r}_i ,
$$
es decir, en componentes,
$$
x_{cm} = \frac{\sum_i m_i x_i}{M},
\qquad
y_{cm} = \frac{\sum_i m_i y_i}{M},
\qquad
z_{cm} = \frac{\sum_i m_i z_i}{M} .
$$
Cada coordenada del centro de masas es la media de las coordenadas de las partículas ponderada por sus masas, por lo que el centro de masas está más cerca de las partículas de mayor masa. Para dos partículas sobre el eje $x$, el centro de masas se encuentra en el segmento que las une y lo divide en partes inversamente proporcionales a las masas.

::grafico{punti="1,1,pieno,m₁ = 2 kg;5,1,pieno,m₂ = 1 kg;3,5,pieno,m₃ = 1 kg;2.5,2,vuoto,CM" segmenti="1,1,5,1;5,1,3,5;3,5,1,1" xmin=-0.6 xmax=6.4 ymin=-0.6 ymax=5.8 uguale=1 titolo="El centro de masas del sistema formado por $m_1 = 2\,\mathrm{kg}$ en $(1, 1)$, $m_2 = 1\,\mathrm{kg}$ en $(5, 1)$ y $m_3 = 1\,\mathrm{kg}$ en $(3, 5)$ tiene coordenadas $x_{cm} = \dfrac{2 + 5 + 3}{4} = 2{,}5\,\mathrm{m}$ y $y_{cm} = \dfrac{2 + 1 + 5}{4} = 2\,\mathrm{m}$, y está más cerca de la masa mayor"}

:::

:::definizione{#centro-di-massa-corpi-continui titolo="Centro de masas de un cuerpo continuo"}
Para un cuerpo extenso, la suma se convierte en una integral. Se divide el cuerpo en elementos de masa $dm$ y se define
$$
\vec{r}_{cm} = \frac{1}{M} \int \vec{r}\,dm .
$$
Para una varilla dispuesta sobre el eje $x$ entre $0$ y $L$, con densidad lineal $\lambda(x)$, se tiene $dm = \lambda(x)\,dx$, por lo que
$$
x_{cm} = \frac{\displaystyle\int_0^L x\,\lambda(x)\,dx}{\displaystyle\int_0^L \lambda(x)\,dx} .
$$
Para una varilla homogénea, con $\lambda$ constante, resulta $x_{cm} = \dfrac{L}{2}$. Para $\lambda(x) = kx$, con $k > 0$, el numerador vale $\dfrac{kL^3}{3}$ y el denominador $\dfrac{kL^2}{2}$, por lo que $x_{cm} = \dfrac{2L}{3}$, con el centro de masas desplazado hacia el extremo de mayor densidad. Si un cuerpo homogéneo tiene un centro o un eje de simetría, el centro de masas se encuentra en él, puesto que los elementos simétricos aportan contribuciones opuestas a las coordenadas medidas desde el centro o el eje. Por tanto, el centro de masas de una esfera, un disco o un rectángulo homogéneos es el centro geométrico.
:::

::::teorema{#centro-di-massa-corpi-composti titolo="Centro de masas de un cuerpo compuesto"}
Considérese un sistema dividido en dos partes de masas $M_1$ y $M_2$, con centros de masas $\vec{r}_1$ y $\vec{r}_2$. Entonces el centro de masas del sistema es
$$
\vec{r}_{cm} = \frac{M_1\,\vec{r}_1 + M_2\,\vec{r}_2}{M_1 + M_2} ,
$$
es decir, se obtiene tratando cada parte como una partícula situada en su centro de masas. La regla es válida para cualquier número de partes y permite calcular el centro de masas de láminas en forma de L, de cuerpos con orificios (restando la parte que falta mediante una masa negativa) y de sistemas formados por varillas y esferas.

::grafico{area="1;0;0;4|4;1;0;1" punti="2,0.5,pieno,C₁;0.5,2.5,pieno,C₂;1.357,1.357,vuoto,CM" segmenti="2,0.5,0.5,2.5" xmin=-0.6 xmax=4.6 ymin=-0.6 ymax=4.6 uguale=1 titolo="Lámina homogénea en forma de L constituida por un rectángulo $4 \times 1$ (centro $C_1$) y un rectángulo $1 \times 3$ (centro $C_2$). El centro de masas está en el segmento $C_1C_2$ y tiene coordenadas $x_{cm} = y_{cm} = \dfrac{4 \cdot 2 + 3 \cdot 0{,}5}{7} = \dfrac{19}{14}$"}

:::dimostrazione
Sean $I_1$ e $I_2$ los conjuntos de índices de las partículas de las dos partes. Por la definición del centro de masas de cada parte, se tiene $\sum_{i \in I_1} m_i\,\vec{r}_i = M_1\,\vec{r}_1$ y $\sum_{i \in I_2} m_i\,\vec{r}_i = M_2\,\vec{r}_2$. Al separar en dos partes la suma que define $\vec{r}_{cm}$ se obtiene
$$
\vec{r}_{cm} = \frac{1}{M_1 + M_2}\left( \sum_{i \in I_1} m_i\,\vec{r}_i + \sum_{i \in I_2} m_i\,\vec{r}_i \right) = \frac{M_1\,\vec{r}_1 + M_2\,\vec{r}_2}{M_1 + M_2} .
$$
Para un cuerpo continuo la demostración es la misma, con las integrales sobre las dos partes en lugar de las sumas.
:::
::::

## Movimiento del centro de masas

::::teorema{#quantita-di-moto-del-sistema titolo="Cantidad de movimiento total y velocidad del centro de masas"}
Para un sistema de partículas de masa total $M$ constante, la velocidad del centro de masas es $\vec{v}_{cm} = \dfrac{d\vec{r}_{cm}}{dt}$ y se cumple
$$
\vec{P} = M\,\vec{v}_{cm} .
$$
Por tanto, la cantidad de movimiento total del sistema es la de una única partícula de masa $M$ que se mueve con el centro de masas. Para dos carritos de $2{,}0\,\mathrm{kg}$ y $1{,}0\,\mathrm{kg}$ con velocidades $3{,}0\,\mathrm{m/s}$ y $0$ se tiene $P = 6{,}0\,\mathrm{kg\cdot m/s}$, por lo que $v_{cm} = 2{,}0\,\mathrm{m/s}$.

:::dimostrazione
Las masas son constantes, por lo que, al derivar respecto del tiempo la definición $M\,\vec{r}_{cm} = \sum_i m_i\,\vec{r}_i$, se obtiene $M\,\vec{v}_{cm} = \sum_i m_i\,\vec{v}_i = \vec{P}$.
:::
::::

::::teorema{#moto-del-centro-di-massa titolo="Teorema del movimiento del centro de masas"}
Considérese un sistema de partículas de masa total $M$ constante y sea $\vec{F}_{\mathrm{est}}$ la resultante de las fuerzas externas únicamente. Entonces
$$
\frac{d\vec{P}}{dt} = \vec{F}_{\mathrm{est}},
\qquad\text{es decir}\qquad
M\,\vec{a}_{cm} = \vec{F}_{\mathrm{est}} .
$$
Esta ecuación es la **primera ecuación fundamental** de la dinámica de los sistemas. El centro de masas se mueve como una partícula de masa $M$ sobre la que actúa la resultante de las fuerzas externas, cualesquiera que sean las fuerzas internas. Por ejemplo, el centro de masas de un proyectil que explota en el aire continúa describiendo la parábola que habría seguido sin la explosión hasta que algún fragmento toca el suelo, porque las fuerzas de la explosión son internas y la resultante de las fuerzas externas sigue siendo el peso total $M\vec{g}$.

:::dimostrazione
Sea $\vec{F}_i$ la resultante de las fuerzas externas sobre $P_i$ y sea $\vec{F}_{ij}$ la fuerza que la partícula $P_j$ ejerce sobre $P_i$, con $j \neq i$. La segunda ley de Newton aplicada a la partícula $P_i$ da
$$
m_i\,\vec{a}_i = \vec{F}_i + \sum_{j \neq i} \vec{F}_{ij} .
$$
Al sumar sobre todos los índices $i$ se obtiene
$$
\sum_i m_i\,\vec{a}_i = \sum_i \vec{F}_i + \sum_i \sum_{j \neq i} \vec{F}_{ij} .
$$
En la suma doble las fuerzas internas aparecen por pares $\vec{F}_{ij} + \vec{F}_{ji}$ y, por la **tercera ley de Newton**, $\vec{F}_{ji} = -\vec{F}_{ij}$, por lo que cada par tiene suma nula y la suma doble vale $\vec{0}$. El primer miembro es la derivada de $\sum_i m_i\,\vec{v}_i = \vec{P}$ y el primer sumando del segundo miembro es $\vec{F}_{\mathrm{est}}$. Por tanto, $\dfrac{d\vec{P}}{dt} = \vec{F}_{\mathrm{est}}$ y, puesto que $\vec{P} = M\,\vec{v}_{cm}$ con $M$ constante, se tiene $M\,\vec{a}_{cm} = \vec{F}_{\mathrm{est}}$.
:::
::::

:::richiamo{titolo="Tercera ley de Newton"}
Si el cuerpo $A$ ejerce sobre el cuerpo $B$ la fuerza $\vec{F}_{BA}$, entonces $B$ ejerce sobre $A$ la fuerza $\vec{F}_{AB} = -\vec{F}_{BA}$, con la misma recta de acción. Véase el tema de las leyes de Newton.
:::

:::esempio{titolo="Proyectil que explota en el aire"}
Se lanza un proyectil desde un terreno horizontal y, si se desprecia la resistencia del aire, su trayectoria llegaría al suelo a una distancia $R$ del punto de lanzamiento. En el punto más alto explota en dos fragmentos de igual masa. El primero, inmediatamente después de la explosión, tiene velocidad nula y cae en vertical, por lo que toca el suelo a una distancia $\dfrac{R}{2}$. Inmediatamente antes de la explosión la cantidad de movimiento es horizontal y se conserva porque el peso no es una fuerza impulsiva. Puesto que el primer fragmento está en reposo, el segundo tiene velocidad horizontal. Por tanto, los dos fragmentos caen desde la misma altura con velocidad vertical inicial nula y tocan el suelo en el mismo instante. En ese instante, el centro de masas, que sigue la parábola original, se encuentra a una distancia $R$. Puesto que las masas son iguales, $R = \dfrac{1}{2}\left(\dfrac{R}{2} + x_2\right)$, por lo que el segundo fragmento toca el suelo a $x_2 = \dfrac{3R}{2}$.

::grafico{curve="t,t-t^2/20,0,10;t,t-t^2/20,10,20;t,5-(t-10)^2/80,10,30" vettori="10,5,10,0.15" punti="10,5,pieno;10,0,vuoto,A;20,0,vuoto,CM;30,0,vuoto,B" xmin=-0.5 xmax=33 ymin=-0.6 ymax=7 titolo="Con $R = 20\,\mathrm{m}$, el fragmento $A$ cae en vertical y toca el suelo a $10\,\mathrm{m}$, el fragmento $B$ toca el suelo a $30\,\mathrm{m}$ y el centro de masas (curva discontinua) sigue la parábola hasta $20\,\mathrm{m}$, punto medio entre $A$ y $B$"}

:::

## Conservación de la cantidad de movimiento

::::teorema{#conservazione-quantita-di-moto titolo="Conservación de la cantidad de movimiento"}
Considérese un sistema de partículas sobre el que la resultante de las fuerzas externas es nula en cada instante de un intervalo de tiempo. Entonces, en ese intervalo la cantidad de movimiento total es constante,
$$
\vec{P} = \sum_i m_i\,\vec{v}_i = \text{constante},
\qquad
\vec{v}_{cm} = \text{constante} .
$$
Un sistema sobre el que no actúan fuerzas externas se denomina **aislado** y la conservación se cumple en particular para los sistemas aislados. La ley no requiere conocer las fuerzas internas, que en los choques y las explosiones son complejas y desconocidas. Basta con igualar la cantidad de movimiento total antes y después de la interacción. Las fuerzas internas pueden disipar energía, por lo que la energía cinética total puede cambiar incluso cuando $\vec{P}$ se conserva.

:::dimostrazione
Por el **teorema del movimiento del centro de masas**, $\dfrac{d\vec{P}}{dt} = \vec{F}_{\mathrm{est}} = \vec{0}$ en cada instante del intervalo. Una función vectorial cuya derivada es nula en un intervalo es constante porque lo es cada una de sus componentes. Por tanto, $\vec{P}$ es constante y, por la relación $\vec{P} = M\,\vec{v}_{cm}$, también $\vec{v}_{cm}$ es constante.
:::
::::

:::osservazione{#conservazione-per-componenti titolo="Conservación de una sola componente"}
Si la resultante de las fuerzas externas tiene componente nula en una dirección fija, por ejemplo $F_{\mathrm{est},x} = 0$, la primera ecuación fundamental en la dirección $x$ da $\dfrac{dP_x}{dt} = 0$, por lo que solo se conserva la componente $P_x$. En un plano horizontal liso, por ejemplo, el peso y la reacción normal son verticales, por lo que se conserva la componente horizontal de la cantidad de movimiento, mientras que la vertical puede cambiar. La conservación también se cumple de forma aproximada durante un choque o una explosión, porque las fuerzas externas no impulsivas, como el peso, producen en ese intervalo un impulso despreciable. Por tanto, $\vec{P}$ inmediatamente después es igual a $\vec{P}$ inmediatamente antes.
:::

:::esempio{titolo="Retroceso"}
Un fusil de masa $M = 4{,}0\,\mathrm{kg}$, que puede moverse libremente, dispara horizontalmente un proyectil de masa $m = 10\,\mathrm{g}$ a $v = 400\,\mathrm{m/s}$. Antes del disparo el sistema está en reposo y las fuerzas de los gases son internas, por lo que la componente horizontal de la cantidad de movimiento sigue siendo nula, $m\,v + M\,V = 0$, de donde
$$
V = -\frac{m}{M}\,v = -\frac{0{,}010}{4{,}0} \cdot 400\,\mathrm{m/s} = -1{,}0\,\mathrm{m/s} .
$$
El signo menos indica que el fusil **retrocede** en sentido opuesto al del proyectil, con una rapidez tanto menor cuanto mayor es su masa.
:::

:::esempio{titolo="Persona en una barca"}
Una persona de masa $m = 70\,\mathrm{kg}$ camina de un extremo al otro de una barca de masa $M = 140\,\mathrm{kg}$ y longitud $L = 3{,}0\,\mathrm{m}$, inicialmente en reposo. Se desprecia la resistencia horizontal del agua. Las fuerzas externas son verticales y el sistema parte del reposo, por lo que el centro de masas permanece en reposo en la dirección horizontal. Si la barca se desplaza $d$ en un sentido, la persona se desplaza $L - d$ respecto del agua en sentido opuesto y la posición del centro de masas no cambia si $m\,(L - d) - M\,d = 0$, es decir,
$$
d = \frac{m\,L}{m + M} = \frac{70 \cdot 3{,}0}{210}\,\mathrm{m} = 1{,}0\,\mathrm{m} .
$$
:::

## Choques en una dimensión

:::definizione{#urto titolo="Choque"}
Un **choque** es una interacción entre dos cuerpos que dura un tiempo muy breve, durante el cual los cuerpos ejercen fuerzas impulsivas entre sí. Se supone que durante el choque las posiciones no cambian. Si las fuerzas externas no son impulsivas, la cantidad de movimiento total inmediatamente después del choque es igual a la que había inmediatamente antes, por la **conservación de la cantidad de movimiento** en forma aproximada. Son una excepción los choques contra una superficie fija, como una pared o el suelo, cuya reacción es impulsiva. Según la energía cinética, los choques se dividen en tres clases.

- **Elásticos**, si la energía cinética total se conserva.
- **Inelásticos**, si la energía cinética total disminuye.
- **Completamente inelásticos**, si después del choque los dos cuerpos permanecen unidos y se mueven con la misma velocidad.

El choque entre dos bolas de billar es elástico con buena aproximación. Un proyectil que se incrusta en un bloque de madera da lugar a un choque completamente inelástico.
:::

::::teorema{#urto-completamente-anelastico titolo="Choque completamente inelástico"}
Dos cuerpos de masas $m_1$ y $m_2$ se mueven a lo largo de una recta con velocidades $v_1$ y $v_2$ (componentes con signo) y chocan quedando unidos, en ausencia de fuerzas externas impulsivas. Entonces la velocidad común después del choque y la variación de la energía cinética son
$$
V = \frac{m_1 v_1 + m_2 v_2}{m_1 + m_2},
\qquad
\Delta K = -\frac{1}{2}\,\frac{m_1 m_2}{m_1 + m_2}\,(v_1 - v_2)^2 .
$$
La velocidad $V$ es la del centro de masas, que el choque deja inalterada. La energía cinética siempre disminuye, salvo en el caso $v_1 = v_2$ en que no hay choque, y la pérdida depende solo de la velocidad relativa. Para un cuerpo de masa $m_1 = 2{,}0\,\mathrm{kg}$ que se mueve a $3{,}0\,\mathrm{m/s}$ y choca con otro de masa $m_2 = 1{,}0\,\mathrm{kg}$ en reposo, se obtiene $V = 2{,}0\,\mathrm{m/s}$ y la energía cinética pasa de $9{,}0\,\mathrm{J}$ a $6{,}0\,\mathrm{J}$, con $\Delta K = -3{,}0\,\mathrm{J}$.

:::dimostrazione
La conservación de la cantidad de movimiento da $m_1 v_1 + m_2 v_2 = (m_1 + m_2)\,V$, de donde se deduce la primera fórmula. Para la segunda, se sustituye $V$ en la energía final y se obtiene
$$
\begin{aligned}
\Delta K &= \frac{(m_1 v_1 + m_2 v_2)^2}{2\,(m_1 + m_2)} - \frac{1}{2}\,m_1 v_1^2 - \frac{1}{2}\,m_2 v_2^2 \\[6pt]
&= \frac{m_1^2 v_1^2 + 2 m_1 m_2 v_1 v_2 + m_2^2 v_2^2 - (m_1 + m_2)(m_1 v_1^2 + m_2 v_2^2)}{2\,(m_1 + m_2)} \\[6pt]
&= \frac{-m_1 m_2\,(v_1^2 - 2 v_1 v_2 + v_2^2)}{2\,(m_1 + m_2)} = -\frac{1}{2}\,\frac{m_1 m_2}{m_1 + m_2}\,(v_1 - v_2)^2 .
\end{aligned}
$$
:::
::::

::::teorema{#pendolo-balistico titolo="Péndulo balístico"}
Un proyectil de masa $m$ y velocidad horizontal $v$ se incrusta en un bloque de masa $M$ suspendido de hilos inextensibles de masa despreciable y en reposo en la posición de equilibrio. Después del choque, el bloque con el proyectil asciende hasta una altura máxima $h$ respecto a la posición inicial. Entonces, si se desprecia la resistencia del aire,
$$
v = \frac{m + M}{m}\,\sqrt{2 g h} .
$$
El péndulo balístico permite medir velocidades grandes, como la de un proyectil, a partir de una altura de pocos centímetros. Con $m = 10\,\mathrm{g}$, $M = 2{,}0\,\mathrm{kg}$ y $h = 5{,}0\,\mathrm{cm}$ se obtiene $v \approx 2{,}0 \cdot 10^{2}\,\mathrm{m/s}$. La energía cinética que queda después del choque es la fracción $\dfrac{m}{m + M} \approx 0{,}5\,\%$ de la energía cinética del proyectil.

::grafico{curve="1+2.4*t,4.5-3.2*t,0,1;1+4*sin(t),4.5-4*cos(t),0,0.6435" vettori="-1.6,0.5,0.6,0.5,v" segmenti="1,4.5,1,0.5;1,0.5,3.4,0.5;3.4,0.5,3.4,1.3" punti="1,4.5,vuoto;1,0.5,pieno;3.4,1.3,pieno" etichette="3.55,0.8,h;1.15,0.05,M" xmin=-2 xmax=4.6 ymin=-0.4 ymax=5 uguale=1 titolo="El proyectil se incrusta en el bloque en reposo (choque completamente inelástico) y después el sistema asciende a lo largo del arco discontinuo hasta la altura $h$ (conservación de la energía mecánica)"}

:::dimostrazione
El movimiento se divide en dos fases con leyes distintas. Durante el choque los hilos son verticales, por lo que las fuerzas externas, es decir, los pesos y las tensiones, no tienen componente horizontal y se conserva la componente horizontal de la cantidad de movimiento, $m v = (m + M)\,V$. Puesto que el choque es **completamente inelástico**, en esta fase la energía mecánica *no* se conserva. Después del choque la tensión es perpendicular a la velocidad y no realiza trabajo, y la única fuerza que realiza trabajo es el peso, que es una fuerza conservativa. Por tanto, se conserva la energía mecánica, $\dfrac{1}{2}\,(m + M)\,V^2 = (m + M)\,g h$, de donde se obtiene $V = \sqrt{2 g h}$. Al sustituir en la primera relación se obtiene $v = \dfrac{m + M}{m}\,\sqrt{2 g h}$.
:::
::::

:::richiamo{titolo="Conservación de la energía mecánica"}
Si las únicas fuerzas que realizan trabajo son conservativas, entonces $K + U$ es constante durante el movimiento. Véase el tema del trabajo y la energía.
:::

::::teorema{#urto-elastico titolo="Choque elástico en una dimensión"}
Dos cuerpos de masas $m_1$ y $m_2$ se mueven a lo largo de una recta con velocidades $v_1$ y $v_2$ y chocan elásticamente, en ausencia de fuerzas externas impulsivas. Entonces las velocidades después del choque son
$$
v_1' = \frac{(m_1 - m_2)\,v_1 + 2 m_2 v_2}{m_1 + m_2},
\qquad
v_2' = \frac{(m_2 - m_1)\,v_2 + 2 m_1 v_1}{m_1 + m_2} ,
$$
y la velocidad relativa cambia de signo, de modo que $v_2' - v_1' = -(v_2 - v_1)$. Las fórmulas dan directamente las velocidades finales. La relación entre las velocidades relativas, junto con la conservación de la cantidad de movimiento, forma un sistema lineal más sencillo de resolver a mano. Para un cuerpo de masa $m_1 = 1{,}0\,\mathrm{kg}$ que se mueve a $3{,}0\,\mathrm{m/s}$ y choca con otro de masa $m_2 = 2{,}0\,\mathrm{kg}$ en reposo se obtiene $v_1' = -1{,}0\,\mathrm{m/s}$ y $v_2' = 2{,}0\,\mathrm{m/s}$.

::grafico{f="min(3*x,8-x);x+4;max(6,2*x+2)" punti="2,6,pieno" etichette="4.7,2.0,cuerpo 1;3.9,11.2,cuerpo 2;4.9,8.0,CM" xmin=-0.3 xmax=5.6 ymin=-0.6 ymax=14 nomi="t,x" titolo="Posiciones en función del tiempo en el choque elástico entre una masa $m_1 = 1\,\mathrm{kg}$ con $v_1 = 3\,\mathrm{m/s}$ y otra masa $m_2 = 2\,\mathrm{kg}$ en reposo en $x = 6\,\mathrm{m}$. Después del choque $v_1' = -1\,\mathrm{m/s}$ y $v_2' = 2\,\mathrm{m/s}$, mientras que el centro de masas (recta discontinua) se mueve con velocidad constante $v_{cm} = 1\,\mathrm{m/s}$"}

:::dimostrazione
La conservación de la cantidad de movimiento y la de la energía cinética, tras agrupar los términos de cada cuerpo, se escriben
$$
\begin{cases}
m_1\,(v_1 - v_1') = m_2\,(v_2' - v_2) \\[6pt]
m_1\,(v_1 - v_1')(v_1 + v_1') = m_2\,(v_2' - v_2)(v_2' + v_2)
\end{cases}
$$
donde la segunda ecuación se obtiene multiplicando por $2$ la ecuación de conservación de la energía cinética, que se convierte en $m_1 v_1^2 + m_2 v_2^2 = m_1 v_1'^2 + m_2 v_2'^2$, y factorizando las diferencias de cuadrados. La solución $v_1' = v_1$, $v_2' = v_2$ corresponde a la ausencia de choque y se descarta. Por tanto, $v_1' \neq v_1$, el primer miembro de la primera ecuación es distinto de cero y se puede dividir la segunda ecuación por la primera, obteniéndose $v_1 + v_1' = v_2' + v_2$, es decir, $v_2' - v_1' = -(v_2 - v_1)$. Al despejar $v_2' = v_1 + v_1' - v_2$ y sustituir en la primera ecuación se obtiene $(m_1 + m_2)\,v_1' = (m_1 - m_2)\,v_1 + 2 m_2 v_2$, que es la fórmula de $v_1'$. La de $v_2'$ se deduce intercambiando los índices.
:::
::::

:::osservazione{#casi-particolari-urto-elastico titolo="Casos particulares del choque elástico"}
Con el segundo cuerpo en reposo, $v_2 = 0$, las fórmulas dan $v_1' = \dfrac{m_1 - m_2}{m_1 + m_2}\,v_1$ y $v_2' = \dfrac{2 m_1}{m_1 + m_2}\,v_1$, y se distinguen tres situaciones.

- Si las masas son iguales, $v_1' = 0$ y $v_2' = v_1$, por lo que los cuerpos intercambian sus velocidades, como en las bolas del péndulo de Newton.
- Si el cuerpo que recibe el impacto es mucho más pesado, $m_2 \gg m_1$, se tiene $v_1' \approx -v_1$ y $v_2' \approx 0$, por lo que el cuerpo ligero rebota con una velocidad de módulo casi inalterado, como una pelota contra una pared.
- Si el proyectil es mucho más pesado, $m_1 \gg m_2$, se tiene $v_1' \approx v_1$ y $v_2' \approx 2 v_1$, por lo que el cuerpo pesado sigue su movimiento casi sin alteraciones y el ligero sale con una velocidad casi doble.
:::

:::osservazione{#coefficiente-di-restituzione titolo="Coeficiente de restitución"}
Para un choque a lo largo de una recta se define el **coeficiente de restitución**
$$
e = -\frac{v_2' - v_1'}{v_2 - v_1} ,
$$
como el cociente entre la velocidad relativa de separación y la de aproximación. Vale $e = 1$ en los choques elásticos, por la relación entre las velocidades relativas, y $e = 0$ en los choques completamente inelásticos, porque $v_1' = v_2'$. En los choques inelásticos se tiene $0 < e < 1$. Para una bolita que choca contra el suelo fijo se tiene $e = \dfrac{v'}{v}$, cociente entre los módulos de las velocidades después y antes del choque. Si la bolita cae desde una altura $h$ y rebota hasta $h'$, la conservación de la energía mecánica durante el vuelo da $e = \sqrt{\dfrac{h'}{h}}$.
:::

## Choques en dos dimensiones

:::osservazione{#urti-nel-piano titolo="Choques en el plano"}
Cuando las velocidades no están sobre una misma recta, la conservación de la cantidad de movimiento es una igualdad entre vectores y en el plano equivale a dos ecuaciones escalares,
$$
\begin{cases}
m_1 v_{1x} + m_2 v_{2x} = m_1 v_{1x}' + m_2 v_{2x}' \\[6pt]
m_1 v_{1y} + m_2 v_{2y} = m_1 v_{1y}' + m_2 v_{2y}'
\end{cases}
$$
En un choque completamente inelástico las incógnitas son las dos componentes de la velocidad común, por lo que el sistema las determina. En un choque elástico hay cuatro incógnitas, las componentes de $\vec{v}_1'$ y de $\vec{v}_2'$, mientras que hay tres ecuaciones, las dos componentes de la cantidad de movimiento y la conservación de la energía cinética. Por tanto, se necesita un dato adicional, por lo general la dirección de uno de los dos cuerpos después del choque, que depende del punto en el que los cuerpos entran en contacto.
:::

::::teorema{#urto-elastico-masse-uguali titolo="Choque elástico oblicuo entre masas iguales"}
Un cuerpo de masa $m$ con velocidad $\vec{v}_1$ choca elásticamente con un cuerpo de igual masa en reposo, en ausencia de fuerzas externas impulsivas. Entonces, si después del choque ambos cuerpos se mueven, sus velocidades son perpendiculares,
$$
\vec{v}_1' \cdot \vec{v}_2' = 0 .
$$
Por tanto, las velocidades $\vec{v}_1'$ y $\vec{v}_2'$ son los catetos de un triángulo rectángulo de hipotenusa $\vec{v}_1$. Si el primer cuerpo se desvía un ángulo $\theta$, se tiene $v_1' = v_1 \cos\theta$ y $v_2' = v_1 \sin\theta$, y el segundo cuerpo sale formando un ángulo $\dfrac{\pi}{2} - \theta$ al otro lado de la dirección inicial. Las bolas de billar se separan aproximadamente en ángulo recto después de un choque oblicuo.

::grafico{vettori="0,0,4,0,v₁;0,0,1,1.732,v₁';0,0,3,-1.732,v₂'" segmenti="1,1.732,4,0" xmin=-0.6 xmax=4.8 ymin=-2.2 ymax=2.4 uguale=1 titolo="Con $v_1 = 4\,\mathrm{m/s}$ y una desviación $\theta = 60^\circ$ se tiene $v_1' = 2\,\mathrm{m/s}$ y $v_2' = 2\sqrt{3}\,\mathrm{m/s}$ a $30^\circ$ al otro lado de la dirección inicial. El segmento discontinuo es $\vec{v}_2'$ aplicado en el extremo de $\vec{v}_1'$, y $\vec{v}_1' + \vec{v}_2' = \vec{v}_1$"}

:::dimostrazione
Las masas son iguales, por lo que al dividir por $m$ las ecuaciones de conservación de la cantidad de movimiento y de la energía cinética se obtiene
$$
\begin{cases}
\vec{v}_1 = \vec{v}_1' + \vec{v}_2' \\[6pt]
v_1^2 = v_1'^2 + v_2'^2
\end{cases}
$$
Al efectuar el producto escalar de la primera ecuación por sí misma se tiene $v_1^2 = v_1'^2 + v_2'^2 + 2\,\vec{v}_1' \cdot \vec{v}_2'$ y, al comparar con la segunda ecuación, se obtiene $\vec{v}_1' \cdot \vec{v}_2' = 0$. Puesto que los dos vectores son no nulos, son perpendiculares.
:::
::::

## Teorema de König

:::definizione{#sistema-del-centro-di-massa titolo="Sistema del centro de masas"}
El **sistema del centro de masas** es el sistema de referencia con origen en el centro de masas y ejes paralelos a los de un sistema inercial. Se mueve por traslación con velocidad $\vec{v}_{cm}$. Por las transformaciones de Galileo, para cuyo estudio se remite al tema del movimiento en el plano, la velocidad de la partícula $P_i$ en este sistema es
$$
\vec{v}_i^{\,*} = \vec{v}_i - \vec{v}_{cm} .
$$
En el sistema del centro de masas la cantidad de movimiento total es nula, puesto que $\sum_i m_i\,\vec{v}_i^{\,*} = \vec{P} - M\,\vec{v}_{cm} = \vec{0}$. Por ello, los choques se describen de forma sencilla en el sistema del centro de masas. En particular, en un choque elástico en una dimensión cada cuerpo invierte su velocidad $\vec{v}_i^{\,*}$ sin cambiar el módulo.
:::

::::teorema{#teorema-di-konig titolo="Teorema de König para la energía cinética"}
Considérese un sistema de partículas de masa total $M$ cuyo centro de masas se mueve con velocidad $\vec{v}_{cm}$. Entonces la energía cinética del sistema es
$$
K = \frac{1}{2}\,M v_{cm}^2 + K^{*},
\qquad
K^{*} = \sum_i \frac{1}{2}\,m_i\,(v_i^{*})^2 ,
$$
donde $K^{*}$ es la energía cinética calculada en el sistema del centro de masas. La energía cinética se divide en una parte debida al movimiento del conjunto, como si toda la masa estuviera concentrada en el centro de masas, y otra parte debida al movimiento relativo al centro de masas. El teorema también se utiliza para el sólido rígido, donde $K^{*}$ es la energía cinética de rotación. Véase el tema de la dinámica del sólido rígido.

:::dimostrazione
Se sustituye $\vec{v}_i = \vec{v}_{cm} + \vec{v}_i^{\,*}$ en $K = \sum_i \dfrac{1}{2}\,m_i\,\vec{v}_i \cdot \vec{v}_i$ y se desarrolla el producto escalar,
$$
\begin{aligned}
K &= \sum_i \frac{1}{2}\,m_i\,\big( v_{cm}^2 + 2\,\vec{v}_{cm} \cdot \vec{v}_i^{\,*} + (v_i^{*})^2 \big) \\[6pt]
&= \frac{1}{2}\,M v_{cm}^2 + \vec{v}_{cm} \cdot \sum_i m_i\,\vec{v}_i^{\,*} + K^{*} .
\end{aligned}
$$
La suma $\sum_i m_i\,\vec{v}_i^{\,*}$ es la cantidad de movimiento total en el sistema del centro de masas, que es nula, por lo que el término central vale cero y queda demostrada la afirmación.
:::
::::

:::osservazione{#energia-disponibile-negli-urti titolo="Energía que puede disiparse en un choque"}
En un choque sin fuerzas externas impulsivas $\vec{v}_{cm}$ no cambia, por lo que, según el teorema de König, el término $\dfrac{1}{2}\,M v_{cm}^2$ es el mismo antes y después del choque y este solo puede modificar $K^{*}$. En un choque completamente inelástico los cuerpos permanecen unidos y en reposo respecto del centro de masas, por lo que $K^{*}$ es nula después del choque. Por tanto, la energía disipada es toda la $K^{*}$ inicial y constituye la máxima pérdida posible. Para dos cuerpos se obtiene
$$
K^{*} = \frac{1}{2}\,\mu\,(v_1 - v_2)^2,
\qquad
\mu = \frac{m_1 m_2}{m_1 + m_2} ,
$$
donde $\mu$ se denomina **masa reducida**. La fórmula coincide con la pérdida de energía del choque completamente inelástico. Para un cuerpo de masa $m_1 = 1{,}0\,\mathrm{kg}$ que se mueve a $3{,}0\,\mathrm{m/s}$ y otro de masa $m_2 = 2{,}0\,\mathrm{kg}$ en reposo se tiene $K = 4{,}5\,\mathrm{J}$, $v_{cm} = 1{,}0\,\mathrm{m/s}$ y $\dfrac{1}{2}\,M v_{cm}^2 = 1{,}5\,\mathrm{J}$, por lo que $K^{*} = 3{,}0\,\mathrm{J}$.
:::

## Sistemas de masa variable y cohete

::::teorema{#sistemi-a-massa-variabile titolo="Ecuación de los sistemas de masa variable"}
Un cuerpo de masa $M(t)$ se mueve con velocidad $\vec{v}$ y en cada intervalo $dt$ gana o pierde una masa $|dM|$, que tiene una velocidad $\vec{u}$ respecto del cuerpo. Sea $\vec{F}_{\mathrm{est}}$ la resultante de las fuerzas externas sobre el cuerpo. Entonces
$$
M\,\frac{d\vec{v}}{dt} = \vec{F}_{\mathrm{est}} + \vec{u}\,\frac{dM}{dt} .
$$
El término $\vec{u}\,\dfrac{dM}{dt}$ tiene las dimensiones de una fuerza y se denomina **empuje**. En un cohete los gases salen hacia atrás con una velocidad relativa de módulo $u$, mientras que $\dfrac{dM}{dt} < 0$, por lo que el empuje se dirige hacia delante y tiene módulo $u\,\left|\dfrac{dM}{dt}\right|$. Un vagón que recibe arena que cae en vertical tiene $\dfrac{dM}{dt} > 0$ y $\vec{u} = -\vec{v}$, por lo que para mantenerlo a velocidad constante se necesita una fuerza externa $\vec{v}\,\dfrac{dM}{dt}$.

:::dimostrazione
Se aplica el **teorema del impulso** al sistema formado por el cuerpo y la masa $|dM|$ intercambiada en el intervalo $dt$. Las fuerzas entre el cuerpo y esa masa son internas. En el caso en que el cuerpo gana masa ($dM > 0$), en el instante $t$ la cantidad de movimiento del sistema es $M\vec{v} + dM\,(\vec{v} + \vec{u})$ y en el instante $t + dt$ es $(M + dM)(\vec{v} + d\vec{v})$. Despreciando el producto $dM\,d\vec{v}$, que es un infinitésimo de orden superior, la variación es
$$
(M + dM)(\vec{v} + d\vec{v}) - M\vec{v} - dM\,(\vec{v} + \vec{u}) = M\,d\vec{v} - \vec{u}\,dM ,
$$
y, por el teorema del impulso, es igual a $\vec{F}_{\mathrm{est}}\,dt$. En el caso en que el cuerpo pierde masa ($dM < 0$), en el instante $t$ la cantidad de movimiento es $M\vec{v}$ y en el instante $t + dt$ es $(M + dM)(\vec{v} + d\vec{v}) + (-dM)(\vec{v} + \vec{u})$, y la variación tiene la misma expresión $M\,d\vec{v} - \vec{u}\,dM$. En ambos casos, al dividir por $dt$, se obtiene lo que se quería demostrar.
:::
::::

::::teorema{#equazione-del-razzo titolo="Ecuación del cohete"}
Un cohete expulsa gases con una velocidad relativa de módulo constante $u$, dirigida en sentido opuesto al movimiento, y no está sometido a fuerzas externas. Entonces, si la masa pasa de $M_i$ a $M_f$, la velocidad pasa de $v_i$ a
$$
v_f = v_i + u \ln \frac{M_i}{M_f} .
$$
El aumento de velocidad depende solo de la velocidad de expulsión y del cociente entre las masas. El cociente necesario aumenta exponencialmente con la velocidad requerida, puesto que $\dfrac{M_i}{M_f} = \exp\left(\dfrac{v_f - v_i}{u}\right)$. Con $u = 2{,}5\,\mathrm{km/s}$ y $\dfrac{M_i}{M_f} = 4$ se obtiene $v_f - v_i = 2{,}5 \ln 4\,\mathrm{km/s} \approx 3{,}5\,\mathrm{km/s}$. Para duplicar este valor, el cociente entre las masas debe pasar de $4$ a $16$. En presencia del peso, para un lanzamiento vertical se añade el término $-g\,t$, donde $t$ es la duración de la combustión.

:::dimostrazione
En la dirección del movimiento, la **ecuación de los sistemas de masa variable** con $\vec{F}_{\mathrm{est}} = \vec{0}$ y $u_x = -u$ da $M\,\dfrac{dv}{dt} = -u\,\dfrac{dM}{dt}$. Al dividir por $M$ e integrar respecto del tiempo desde el instante inicial hasta el final se obtiene
$$
v_f - v_i = -u \int_{M_i}^{M_f} \frac{dM}{M} = -u\,(\ln M_f - \ln M_i) = u \ln \frac{M_i}{M_f} .
$$
:::
::::

:::richiamo{titolo="Integral de una función y cambio de variable"}
Una primitiva de $\dfrac{1}{x}$ para $x > 0$ es $\ln x$. Además, con el cambio de variable $M = M(t)$ se tiene $\displaystyle\int_{t_1}^{t_2} \frac{1}{M(t)}\,\frac{dM}{dt}\,dt = \int_{M(t_1)}^{M(t_2)} \frac{dM}{M}$. Véase el tema de cálculo integral de Cálculo I.
:::
