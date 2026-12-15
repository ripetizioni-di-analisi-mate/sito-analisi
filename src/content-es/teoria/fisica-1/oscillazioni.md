---
titolo: Oscilaciones y movimiento armónico
sommario: Qué es el movimiento armónico simple, cómo se reconoce a partir de la ecuación $\ddot{x} = -\omega^2 x$, cómo se calculan el período y la energía del muelle y de los péndulos y cómo el amortiguamiento y la fuerza excitadora dan lugar a la resonancia.
---

## Movimiento periódico y movimiento armónico simple

:::definizione{#moto-periodico titolo="Movimiento periódico, período y frecuencia"}
Un movimiento se dice **periódico** si existe un intervalo de tiempo $T > 0$ tal que, para todo instante $t$, la posición y la velocidad en el instante $t + T$ coinciden con las del instante $t$. El menor $T$ con esta propiedad es el **período**, y el número de ciclos completos que se realizan por unidad de tiempo es la **frecuencia**
$$
f = \frac{1}{T} ,
$$
que se mide en hercios ($1\,\mathrm{Hz} = 1\,\mathrm{s^{-1}}$). El período y la frecuencia se obtienen contando las oscilaciones. Por ejemplo, un péndulo que realiza $30$ oscilaciones completas en $45\,\mathrm{s}$ tiene $T = 1{,}5\,\mathrm{s}$ y $f = 0{,}67\,\mathrm{Hz}$.
:::

:::definizione{#moto-armonico-semplice titolo="Movimiento armónico simple"}
Un punto que se mueve a lo largo del eje $x$ describe un **movimiento armónico simple** si su ecuación horaria es
$$
x(t) = A\cos(\omega t + \varphi) ,
$$
con $A > 0$, $\omega > 0$ y $\varphi \in \mathbb{R}$ constantes. El número $A$ es la **amplitud**, es decir, la distancia máxima del punto a la posición de equilibrio $x = 0$. $\omega$ es la **frecuencia angular**, en $\mathrm{rad/s}$. El argumento $\omega t + \varphi$ es la fase y $\varphi$ es la fase inicial. Puesto que el coseno tiene período $2\pi$, el movimiento es periódico con
$$
T = \frac{2\pi}{\omega}, \qquad f = \frac{\omega}{2\pi} .
$$
El punto oscila entre $x = -A$ y $x = A$. Una ecuación expresada en función del seno describe el mismo movimiento con otra fase inicial, ya que $\sin\alpha = \cos\left(\alpha - \dfrac{\pi}{2}\right)$. En $x(t) = 0{,}20\cos(5t)\,\mathrm{m}$ se identifican $A = 0{,}20\,\mathrm{m}$ y $\omega = 5\,\mathrm{rad/s}$, por lo que $T = \dfrac{2\pi}{5}\,\mathrm{s} = 1{,}26\,\mathrm{s}$.

::grafico{f="2*cos(pi*x/2)" asintoti="y=2;y=-2" punti="0,2,pieno;4,2,pieno;8,2,pieno" segmenti="0,2.5,4,2.5;8.4,0,8.4,2" etichette="1.8,2.75,T;8.5,0.9,A" xmin=-0.6 xmax=9 ymin=-2.8 ymax=3.2 nomi="t,x" titolo="Ecuación horaria $x(t) = A\cos(\omega t)$ con $A = 2$ y $T = 4$. La gráfica está comprendida entre $-A$ y $A$ y se repite idénticamente al cabo de cada período"}

:::

:::teorema{#velocita-e-accelerazione titolo="Velocidad y aceleración en el movimiento armónico"}
En el movimiento armónico $x(t) = A\cos(\omega t + \varphi)$, la velocidad y la aceleración son
$$
v(t) = \frac{dx}{dt} = -A\omega\sin(\omega t + \varphi),
\qquad
a(t) = \frac{dv}{dt} = -A\omega^2\cos(\omega t + \varphi) = -\omega^2 x(t) .
$$
Las fórmulas se obtienen derivando dos veces la ecuación horaria mediante la regla de la cadena. Los valores máximos de los módulos son $v_{\max} = A\omega$, que se alcanza al pasar por el equilibrio, y $a_{\max} = A\omega^2$, que se alcanza en los extremos $x = \pm A$, donde la velocidad es nula. La relación $a = -\omega^2 x$ indica que la aceleración es proporcional al desplazamiento y de sentido opuesto, por lo que siempre se dirige hacia la posición de equilibrio. Para $x(t) = 0{,}20\cos(5t)\,\mathrm{m}$ se tiene $v_{\max} = 1{,}0\,\mathrm{m/s}$ y $a_{\max} = 5{,}0\,\mathrm{m/s^2}$.

::grafico{f="cos(pi*x/2);-(pi/2)*sin(pi*x/2);-(pi/2)^2*cos(pi*x/2)" xmin=-0.4 xmax=8.6 ymin=-2.8 ymax=2.8 nomi="t,x  v  a" titolo="Para $A = 1$ y $T = 4$ se representan la posición $x(t)$ (en color), la velocidad $v(t)$ (con línea discontinua) y la aceleración $a(t)$ (en rojo). La velocidad se anula donde $|x|$ es máximo y la aceleración siempre tiene signo opuesto al de $x$"}

:::

:::osservazione{#velocita-e-posizione titolo="Velocidad en función de la posición"}
Se elimina el tiempo de las ecuaciones de $x$ y de $v$. Si se toma $\alpha = \omega t + \varphi$, se tiene $\cos\alpha = \dfrac{x}{A}$ y $\sin\alpha = -\dfrac{v}{A\omega}$. Puesto que $\cos^2\alpha + \sin^2\alpha = 1$, resulta
$$
\frac{x^2}{A^2} + \frac{v^2}{A^2\omega^2} = 1,
\qquad\text{por tanto}\qquad
|v| = \omega\sqrt{A^2 - x^2} .
$$
La fórmula proporciona el módulo de la velocidad en cualquier posición sin conocer el instante. El sentido depende del tramo de la oscilación que recorre el punto. Para $A = 0{,}10\,\mathrm{m}$ y $\omega = 4\,\mathrm{rad/s}$, en la posición $x = 0{,}06\,\mathrm{m}$ se tiene $|v| = 4 \cdot 0{,}08\,\mathrm{m/s} = 0{,}32\,\mathrm{m/s}$.
:::

:::osservazione{#moto-circolare-e-armonico titolo="Movimiento armónico y movimiento circular uniforme"}
Sea $P$ un punto que recorre con movimiento circular uniforme, con velocidad angular $\omega$, la circunferencia de centro $O$ y radio $A$, y sea $\omega t + \varphi$ el ángulo que forma $\overrightarrow{OP}$ con el eje $x$ en el instante $t$. La proyección $Q$ de $P$ sobre el eje $x$ tiene abscisa $A\cos(\omega t + \varphi)$, por lo que describe un movimiento armónico simple. La frecuencia angular del movimiento armónico es la velocidad angular del movimiento circular, y la fase es el ángulo que determina la posición de $P$ en la circunferencia. También se recupera la expresión de la aceleración, puesto que la aceleración centrípeta de $P$ tiene módulo $\omega^2 A$ y se dirige hacia $O$, y por tanto su componente a lo largo de $x$ es $-\omega^2 A\cos(\omega t + \varphi) = -\omega^2 x$. Para el movimiento circular uniforme, véase el tema sobre el movimiento en el plano.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" vettori="0,0,1.414,1.414,A" segmenti="1.414,1.414,1.414,0" punti="1.414,1.414,pieno,P;1.414,0,pieno,Q" etichette="0.45,0.18,ωt + φ" xmin=-2.8 xmax=2.8 ymin=-2.6 ymax=2.6 uguale=1 titolo="El punto $P$ recorre la circunferencia de radio $A$ con velocidad angular $\omega$. Su proyección $Q$ sobre el eje $x$ tiene abscisa $A\cos(\omega t + \varphi)$"}

:::

## Ecuación del movimiento armónico

:::richiamo{titolo="Ecuaciones lineales de segundo orden con coeficientes constantes"}
La ecuación $y'' + a\,y' + b\,y = 0$, con $a, b \in \mathbb{R}$, tiene por ecuación característica $r^2 + ar + b = 0$, y la solución general depende de las raíces

- Si las raíces son reales y distintas, $r_1, r_2$, se obtiene $y = C_1 e^{r_1 t} + C_2 e^{r_2 t}$.
- Si la raíz real es doble, $r$, se obtiene $y = (C_1 + C_2 t)\,e^{r t}$.
- Si las raíces son complejas, $\lambda \pm i\mu$, se obtiene $y = e^{\lambda t}\bigl(C_1\cos(\mu t) + C_2\sin(\mu t)\bigr)$.

Dados $y(t_0)$ y $y'(t_0)$, el problema de Cauchy tiene una única solución. Véase el tema de Cálculo I sobre las ecuaciones diferenciales.
:::

::::teorema{#equazione-del-moto-armonico titolo="Ecuación del movimiento armónico"}
Sea $\omega > 0$ y denótense por $\dot{x} = \dfrac{dx}{dt}$ y $\ddot{x} = \dfrac{d^2 x}{dt^2}$ las derivadas primera y segunda con respecto al tiempo. Las soluciones de la ecuación diferencial
$$
\ddot{x} = -\omega^2 x
$$
son *todas y solo* las funciones $x(t) = A\cos(\omega t + \varphi)$ con $A \geq 0$ y $\varphi \in \mathbb{R}$. El teorema se aplica del siguiente modo. Si al aplicar la segunda ley de Newton a un sistema se llega a una ecuación de la forma $\ddot{x} = -\omega^2 x$, entonces el sistema describe un **movimiento armónico** cuya frecuencia angular es igual a la raíz cuadrada del coeficiente de $x$ y cuyo período es $T = \dfrac{2\pi}{\omega}$. Por ejemplo, $\ddot{x} = -25\,x$ describe un movimiento armónico con $\omega = 5\,\mathrm{rad/s}$ y $T = 1{,}26\,\mathrm{s}$. La misma conclusión es válida para cualquier magnitud, como un ángulo, que satisfaga una ecuación de esta forma.

:::dimostrazione
La ecuación se escribe $\ddot{x} + \omega^2 x = 0$ y es lineal de segundo orden con coeficientes constantes. La ecuación característica $r^2 + \omega^2 = 0$ tiene las raíces complejas conjugadas $\pm i\omega$, por lo que la solución general es $x(t) = C_1\cos(\omega t) + C_2\sin(\omega t)$ con $C_1, C_2 \in \mathbb{R}$. Se toma $A = \sqrt{C_1^2 + C_2^2}$. Si $A > 0$, el punto $\left(\dfrac{C_1}{A}, -\dfrac{C_2}{A}\right)$ pertenece a la circunferencia de radio $1$, por lo que existe $\varphi$ tal que $\cos\varphi = \dfrac{C_1}{A}$ y $\sin\varphi = -\dfrac{C_2}{A}$. Por la fórmula del coseno de una suma
$$
\begin{aligned}
A\cos(\omega t + \varphi) &= A\cos\varphi\cos(\omega t) - A\sin\varphi\sin(\omega t) \\[6pt]
&= C_1\cos(\omega t) + C_2\sin(\omega t) ,
\end{aligned}
$$
por tanto, toda solución tiene la forma indicada en el enunciado. Si $A = 0$, la solución es la nula. Recíprocamente, por el teorema sobre la **velocidad y la aceleración en el movimiento armónico**, toda función $A\cos(\omega t + \varphi)$ tiene derivada segunda $-\omega^2 A\cos(\omega t + \varphi)$ y, por tanto, satisface la ecuación.
:::
::::

:::teorema{#condizioni-iniziali titolo="Amplitud y fase a partir de las condiciones iniciales"}
Si en el instante $t = 0$ el punto se encuentra en $x_0$ con velocidad $v_0$, la amplitud y la fase inicial del movimiento armónico de frecuencia angular $\omega$ vienen determinadas por
$$
A = \sqrt{x_0^2 + \frac{v_0^2}{\omega^2}},
\qquad
\begin{cases}
\cos\varphi = \dfrac{x_0}{A} \\[10pt]
\sin\varphi = -\dfrac{v_0}{A\omega}
\end{cases}
$$
Las fórmulas se obtienen imponiendo $x(0) = A\cos\varphi = x_0$ y $v(0) = -A\omega\sin\varphi = v_0$, y sumando los cuadrados de las dos igualdades. Las dos condiciones sobre $\varphi$ deben cumplirse *simultáneamente*. En efecto, la tangente $\tan\varphi = -\dfrac{v_0}{\omega x_0}$ por sí sola determina $\varphi$ salvo un múltiplo de $\pi$, y el signo de $\cos\varphi$ permite elegir el valor correcto. Un cuerpo que se suelta en reposo en la posición $x_0 > 0$ tiene $A = x_0$ y $\varphi = 0$. Un cuerpo lanzado desde la posición de equilibrio con velocidad $v_0 > 0$ tiene $A = \dfrac{v_0}{\omega}$ y $\varphi = -\dfrac{\pi}{2}$.
:::

## Oscilador masa-muelle

::::teorema{#massa-molla titolo="Oscilador masa-muelle"}
Un cuerpo de masa $m$, unido a un muelle ideal (de masa despreciable) de constante elástica $k$, se mueve sobre un plano horizontal liso. El eje $x$ se orienta a lo largo del muelle, con origen en la posición en la que el muelle tiene su longitud en reposo. Entonces el cuerpo describe un movimiento armónico simple con
$$
\omega = \sqrt{\frac{k}{m}},
\qquad
T = 2\pi\sqrt{\frac{m}{k}} .
$$
El período depende únicamente de la masa y de la constante elástica y *no* depende de la amplitud, por lo que las oscilaciones de gran amplitud y las de pequeña amplitud duran el mismo tiempo (**isocronismo**). La amplitud y la fase, en cambio, dependen de las condiciones iniciales. Un cuerpo de $0{,}25\,\mathrm{kg}$ unido a un muelle con $k = 100\,\mathrm{N/m}$ oscila con $\omega = 20\,\mathrm{rad/s}$ y $T = 0{,}314\,\mathrm{s}$, tanto si se desplaza $1\,\mathrm{cm}$ como si se desplaza $5\,\mathrm{cm}$.

:::dimostrazione
Sobre el cuerpo actúan el peso, la reacción normal del plano y la fuerza elástica. El plano es liso, por lo que no hay rozamiento. El movimiento es horizontal, por lo que el peso y la normal se equilibran. A lo largo de $x$ queda la fuerza elástica, que por la ley de Hooke vale $F_x = -kx$ (véase el tema sobre las leyes de Newton). La segunda ley de Newton a lo largo de $x$ da
$$
m\ddot{x} = -kx,
\qquad\text{es decir}\qquad
\ddot{x} = -\frac{k}{m}\,x .
$$
La ecuación tiene la forma $\ddot{x} = -\omega^2 x$ con $\omega^2 = \dfrac{k}{m}$, por lo que, según la **ecuación del movimiento armónico**, el movimiento es armónico con $\omega = \sqrt{\dfrac{k}{m}}$ y período $T = \dfrac{2\pi}{\omega} = 2\pi\sqrt{\dfrac{m}{k}}$.
:::
::::

::::teorema{#molla-verticale titolo="Muelle vertical"}
Un cuerpo de masa $m$ cuelga de un muelle ideal vertical de constante elástica $k$. En la posición de equilibrio el alargamiento del muelle es
$$
\Delta\ell = \frac{mg}{k} ,
$$
y en torno a esa posición el cuerpo describe un movimiento armónico con la misma frecuencia angular $\omega = \sqrt{\dfrac{k}{m}}$ que en el caso del muelle horizontal. El peso desplaza el centro de la oscilación y deja inalterado el período. Puesto que $\dfrac{k}{m} = \dfrac{g}{\Delta\ell}$, el período también se obtiene a partir del alargamiento estático por sí solo, $T = 2\pi\sqrt{\dfrac{\Delta\ell}{g}}$. Para un muelle que se alarga $10\,\mathrm{cm}$ bajo el peso del cuerpo se obtiene $T = 0{,}634\,\mathrm{s}$.

:::dimostrazione
Se orienta el eje $x$ verticalmente hacia abajo, con origen en la posición del extremo libre del muelle en reposo. Sobre el cuerpo actúan el peso $mg$, dirigido hacia abajo, y la fuerza elástica $-kx$, por lo que la segunda ley de Newton da $m\ddot{x} = mg - kx$. En el equilibrio la aceleración es nula, por tanto, $k\,\Delta\ell = mg$. Con la variable $s = x - \Delta\ell$, que mide el desplazamiento respecto a la posición de equilibrio, se tiene $\ddot{s} = \ddot{x}$ y
$$
m\ddot{s} = mg - k\,(s + \Delta\ell) = -ks ,
$$
porque $mg - k\,\Delta\ell = 0$. La ecuación para $s$ coincide con la del muelle horizontal, por lo que $s$ varía según un movimiento armónico con $\omega = \sqrt{\dfrac{k}{m}}$.
:::
::::

:::teorema{#molle-in-serie-e-in-parallelo titolo="Muelles en paralelo y en serie"}
Dos muelles ideales de constantes $k_1$ y $k_2$ equivalen a un solo muelle de constante

- $k_p = k_1 + k_2$ si están en paralelo, es decir, si tienen el mismo alargamiento.
- $k_s = \dfrac{k_1 k_2}{k_1 + k_2}$, es decir, $\dfrac{1}{k_s} = \dfrac{1}{k_1} + \dfrac{1}{k_2}$, si están en serie, es decir, unidos uno a continuación del otro.

En paralelo, para un mismo alargamiento $x$, las fuerzas de los dos muelles se suman, por lo que $F = k_1 x + k_2 x$. En serie, la fuerza $F$ es la misma en los dos muelles y son los alargamientos los que se suman, por lo que $x = \dfrac{F}{k_1} + \dfrac{F}{k_2}$. El período del oscilador se calcula entonces con la constante equivalente. Dos muelles iguales de constante $k$ dan $2k$ en paralelo y $\dfrac{k}{2}$ en serie, y para el mismo cuerpo la razón entre los dos períodos es $1 : 2$.
:::

## Energía del movimiento armónico

::::teorema{#energia-oscillatore titolo="Energía del oscilador armónico"}
En el oscilador masa-muelle, con $x(t) = A\cos(\omega t + \varphi)$ y $\omega^2 = \dfrac{k}{m}$, la energía cinética $K = \dfrac{1}{2}mv^2$ y la energía potencial elástica $U = \dfrac{1}{2}kx^2$ valen
$$
K = \frac{1}{2}kA^2\sin^2(\omega t + \varphi),
\qquad
U = \frac{1}{2}kA^2\cos^2(\omega t + \varphi),
$$
y su suma es constante
$$
E = K + U = \frac{1}{2}kA^2 = \frac{1}{2}m\omega^2 A^2 .
$$
La **energía mecánica** es proporcional al cuadrado de la amplitud. Durante el movimiento, la energía pasa de la forma potencial, que representa toda la energía en los extremos $x = \pm A$, a la forma cinética, que representa toda la energía al pasar por el equilibrio, donde $\dfrac{1}{2}mv_{\max}^2 = \dfrac{1}{2}kA^2$. Con $k = 200\,\mathrm{N/m}$ y $A = 0{,}050\,\mathrm{m}$ la energía es $0{,}25\,\mathrm{J}$.

::grafico{f="x^2;4" punti="-2,4,pieno,−A;2,4,pieno,A;1,1,pieno" segmenti="1,0,1,1" vettori="1,1,1,4" etichette="1.15,2.4,K;1.15,0.35,U;-2.9,4.35,E" xmin=-3 xmax=3 ymin=-0.6 ymax=5.6 nomi="x,E" titolo="La gráfica de la energía potencial $U = \dfrac{1}{2}kx^2$ es una parábola. La recta $E = \dfrac{1}{2}kA^2$ la corta en $x = \pm A$, y en cada posición la energía cinética es la distancia $K = E - U$ entre la recta y la parábola"}

Con el tiempo, $K$ y $U$ oscilan con período $\dfrac{T}{2}$, la mitad del período del movimiento, y en un período tienen el mismo valor medio $\dfrac{E}{2}$, como muestra la gráfica.

::grafico{f="4*cos(pi*x/2)^2;4*sin(pi*x/2)^2;4" xmin=-0.4 xmax=8.6 ymin=-0.6 ymax=5 nomi="t,E" titolo="Para $T = 4$ se representan la energía potencial $U(t)$ (en color), la energía cinética $K(t)$ (con línea discontinua) y su suma constante $E$ (en rojo)"}

:::dimostrazione
Por el teorema sobre la velocidad y la aceleración en el movimiento armónico, $v = -A\omega\sin(\omega t + \varphi)$, por lo que
$$
K = \frac{1}{2}mA^2\omega^2\sin^2(\omega t + \varphi) = \frac{1}{2}kA^2\sin^2(\omega t + \varphi) ,
$$
donde se ha utilizado $m\omega^2 = k$. Sustituyendo $x(t)$ en $U = \dfrac{1}{2}kx^2$ se obtiene la segunda fórmula y, al sumar, puesto que $\sin^2\alpha + \cos^2\alpha = 1$, se obtiene $E = \dfrac{1}{2}kA^2$. El resultado es un caso de **conservación de la energía mecánica**, ya que la única fuerza que realiza trabajo es la fuerza elástica, que es conservativa, mientras que el peso y la normal son perpendiculares al desplazamiento. Véase el tema sobre el trabajo y la energía.
:::
::::

::::teorema{#piccole-oscillazioni titolo="Pequeñas oscilaciones en torno a un mínimo de la energía potencial"}
Una partícula de masa $m$ se mueve a lo largo del eje $x$ sometida a una fuerza conservativa cuya energía potencial $U(x)$ es dos veces derivable con continuidad. Si $x_e$ es un punto de mínimo de $U$ con $U''(x_e) > 0$, para pequeños desplazamientos respecto a $x_e$ el movimiento es aproximadamente armónico con
$$
\omega = \sqrt{\frac{U''(x_e)}{m}} .
$$
El teorema generaliza el oscilador masa-muelle a cualquier posición de equilibrio estable, y el número $U''(x_e)$ desempeña el papel de la constante elástica. Para una masa de $2{,}0\,\mathrm{kg}$ con energía potencial $U(x) = x^4 - 2x^2$ ($x$ en metros, $U$ en julios), los mínimos se encuentran en $x_e = \pm 1\,\mathrm{m}$, donde $U''(x_e) = 12 - 4 = 8\,\mathrm{N/m}$, por lo que $\omega = 2{,}0\,\mathrm{rad/s}$.

:::dimostrazione
Puesto que $x_e$ es un punto de mínimo interior, $U'(x_e) = 0$. Por tanto, la fuerza $F(x) = -U'(x)$ es nula en $x_e$, que es una posición de equilibrio. La fórmula de Taylor de primer orden para la función $U'$ en torno a $x_e$ (véase el tema de Cálculo I sobre las derivadas) da
$$
\begin{aligned}
F(x) &= -U'(x_e) - U''(x_e)\,(x - x_e) + o(x - x_e) \\[6pt]
&= -U''(x_e)\,(x - x_e) + o(x - x_e) .
\end{aligned}
$$
Para pequeños desplazamientos se desprecia el resto. Con la variable $s = x - x_e$, la segunda ley de Newton se convierte entonces en $m\ddot{s} = -U''(x_e)\,s$, que es la **ecuación del movimiento armónico** con $\omega^2 = \dfrac{U''(x_e)}{m}$. Para las curvas de energía potencial, véase el tema sobre el trabajo y la energía.
:::
::::

## Péndulo simple

:::definizione{#pendolo-semplice titolo="Péndulo simple"}
El **péndulo simple** es una partícula de masa $m$ suspendida de un hilo inextensible de masa despreciable y longitud $\ell$, cuyo otro extremo está fijo en un punto $O$. La partícula se mueve en un plano vertical y el rozamiento con el aire es despreciable. La posición se describe mediante el ángulo $\theta$ que forma el hilo con la vertical que pasa por $O$ y que se toma positivo en un sentido prefijado. La partícula recorre un arco de circunferencia de radio $\ell$, y su abscisa curvilínea, medida desde el punto más bajo, es $s = \ell\theta$ con $\theta$ en radianes. El modelo describe un cuerpo pequeño y pesado suspendido de un hilo ligero, como una esfera de metal suspendida de un hilo fino. En el péndulo, el período se denota por $T_0$, porque la letra $T$ indica el módulo de la tensión del hilo.
:::

::::teorema{#periodo-del-pendolo titolo="Período del péndulo para pequeñas oscilaciones"}
Para un péndulo simple de longitud $\ell$, el ángulo satisface la ecuación
$$
\ddot{\theta} = -\frac{g}{\ell}\sin\theta .
$$
Para pequeñas oscilaciones, es decir, para amplitudes angulares tales que $\sin\theta \approx \theta$, el movimiento es armónico con
$$
\omega = \sqrt{\frac{g}{\ell}},
\qquad
T_0 = 2\pi\sqrt{\frac{\ell}{g}} .
$$
El período *no* depende de la masa y, en el límite de las pequeñas oscilaciones, tampoco de la amplitud. La fórmula sirve tanto para calcular el período como para obtener, midiendo $T_0$ y $\ell$, la aceleración de la gravedad $g = \dfrac{4\pi^2 \ell}{T_0^2}$. Un péndulo de longitud $1{,}00\,\mathrm{m}$ tiene $T_0 = 2{,}01\,\mathrm{s}$.

::grafico{assi=0 curve="3.5*sin(t),-3.5*cos(t),-0.6,0.6" linee="-1,0 1.2,0;0,0 1.75,-3.031" segmenti="0,0,0,-3.9" vettori="1.75,-3.031,0.75,-1.299,T;1.75,-3.031,1.75,-5.431,mg;1.75,-3.031,0.711,-3.631;1.75,-3.031,2.789,-4.831,mg cosθ" punti="0,0,pieno,O;1.75,-3.031,pieno" etichette="0.12,-1.5,θ;-0.15,-3.95,mg sinθ" xmin=-1.6 xmax=4 ymin=-5.9 ymax=0.6 uguale=1 titolo="Sobre el péndulo actúan la tensión $\vec{T}$ a lo largo del hilo y el peso $m\vec{g}$, que se descompone en $mg\cos\theta$ a lo largo del hilo y $mg\sin\theta$ a lo largo de la tangente a la trayectoria, hacia la posición de equilibrio"}

:::dimostrazione
Sobre la partícula actúan el peso $m\vec{g}$ y la tensión del hilo $\vec{T}$. La tensión se dirige a lo largo del hilo, por lo que es perpendicular a la trayectoria y carece de componente tangencial. La componente del peso a lo largo de la tangente, en el sentido en que aumenta $\theta$, es $-mg\sin\theta$. La aceleración tangencial de un movimiento a lo largo de una circunferencia de radio $\ell$ es $\ddot{s} = \ell\ddot{\theta}$, por lo que la segunda ley de Newton a lo largo de la tangente da
$$
m\ell\ddot{\theta} = -mg\sin\theta,
\qquad\text{es decir}\qquad
\ddot{\theta} = -\frac{g}{\ell}\sin\theta .
$$
La masa se simplifica porque aparece tanto en el peso como en el producto de la masa por la aceleración. Para ángulos pequeños se sustituye $\sin\theta$ por $\theta$, puesto que $\sin\theta = \theta + o(\theta)$ cuando $\theta \to 0$, y se obtiene $\ddot{\theta} = -\dfrac{g}{\ell}\,\theta$. Por la **ecuación del movimiento armónico**, el ángulo oscila con $\omega = \sqrt{\dfrac{g}{\ell}}$, por lo que $T_0 = 2\pi\sqrt{\dfrac{\ell}{g}}$.
:::
::::

:::osservazione{#approssimazione-piccoli-angoli titolo="Validez de la aproximación"}
La aproximación $\sin\theta \approx \theta$ requiere que el ángulo se exprese en radianes. Para $10^\circ$, es decir, $0{,}1745\,\mathrm{rad}$, se tiene $\sin\theta = 0{,}1736$, con una desviación relativa del $0{,}5\%$. Por tanto, la fórmula del período es precisa para amplitudes de hasta unos diez grados. Para amplitudes mayores el movimiento sigue siendo periódico, pero deja de ser armónico, y el período aumenta con la amplitud $\theta_0$. El primer término de la corrección da
$$
T_0 \approx 2\pi\sqrt{\frac{\ell}{g}}\left(1 + \frac{\theta_0^2}{16}\right) .
$$
:::

:::osservazione{#tensione-del-filo titolo="Tensión del hilo"}
A lo largo del hilo, la componente del peso es $mg\cos\theta$, dirigida hacia fuera, y la aceleración es la centrípeta $\dfrac{v^2}{\ell}$, dirigida hacia $O$. La segunda ley de Newton a lo largo del hilo da
$$
T - mg\cos\theta = m\,\frac{v^2}{\ell},
\qquad\text{por tanto}\qquad
T = mg\cos\theta + m\,\frac{v^2}{\ell} .
$$
La tensión es máxima en el punto más bajo, donde $\cos\theta = 1$ y la velocidad es máxima, y mínima en los extremos, donde $v = 0$. Para un péndulo que parte del reposo desde el ángulo $\theta_0$, la conservación de la energía mecánica da la velocidad en el punto más bajo, $v^2 = 2g\ell\,(1 - \cos\theta_0)$. Para la fuerza centrípeta, véase el tema sobre las leyes de Newton.
:::

:::osservazione{#pendolo-in-un-sistema-accelerato titolo="Péndulo en un sistema acelerado"}
En un ascensor que sube con aceleración constante $a$, en el sistema de referencia del ascensor actúa también sobre la partícula la fuerza aparente $-m\vec{a}$, dirigida hacia abajo, que se suma al peso. Por tanto, el péndulo se comporta como en un campo gravitatorio de intensidad $g + a$, y el período para pequeñas oscilaciones pasa a ser
$$
T_0 = 2\pi\sqrt{\frac{\ell}{g + a}} ,
$$
más corto que con el ascensor en reposo. Si el ascensor tiene una aceleración $a < g$ dirigida hacia abajo, en lugar de $g + a$ se escribe $g - a$. Para las fuerzas aparentes, véase el tema sobre las leyes de Newton.
:::

## Péndulo físico y péndulo de torsión

:::richiamo{titolo="Segunda ecuación fundamental de la dinámica y teorema de Steiner"}
Para un sólido rígido que gira alrededor de un eje fijo se cumple $I\ddot{\theta} = M$, donde $I$ es el momento de inercia respecto al eje y $M$ es el momento de las fuerzas externas respecto al eje. El momento de inercia respecto a un eje situado a una distancia $d$ del centro de masas es $I = I_{\mathrm{cm}} + md^2$, donde $I_{\mathrm{cm}}$ es el momento de inercia respecto al eje paralelo que pasa por el centro de masas. Véase el tema sobre la dinámica del sólido rígido.
:::

::::teorema{#pendolo-fisico titolo="Péndulo físico"}
Un **péndulo físico** es un sólido rígido de masa $m$ que puede girar libremente sin rozamiento alrededor de un eje horizontal fijo que no pasa por su centro de masas $G$. Sean $I$ el momento de inercia respecto al eje y $d$ la distancia de $G$ al eje. Para pequeñas oscilaciones el movimiento es armónico con
$$
\omega = \sqrt{\frac{mgd}{I}},
\qquad
T = 2\pi\sqrt{\frac{I}{mgd}} .
$$
El péndulo físico oscila con el mismo período que un péndulo simple de longitud $\ell_r = \dfrac{I}{md}$, denominada **longitud reducida**. Para un péndulo simple de longitud $\ell$ se tiene $I = m\ell^2$ y $d = \ell$, y la fórmula da el período $2\pi\sqrt{\dfrac{\ell}{g}}$ del péndulo simple. Para una varilla homogénea de longitud $L$ suspendida de un extremo se tiene $I = \dfrac{1}{3}mL^2$ y $d = \dfrac{L}{2}$, por lo que $T = 2\pi\sqrt{\dfrac{2L}{3g}}$. Con $L = 1{,}00\,\mathrm{m}$ se obtiene $T = 1{,}64\,\mathrm{s}$, frente a los $2{,}01\,\mathrm{s}$ del péndulo simple de la misma longitud.

:::dimostrazione
Sea $\theta$ el ángulo entre la vertical que pasa por el eje y el segmento que une el eje con $G$. Las fuerzas externas son el peso, aplicado en $G$, y la reacción del eje, cuyo momento es nulo porque se aplica en el eje. El peso tiene un brazo $d\sin\theta$ y tiende a devolver el cuerpo a la posición $\theta = 0$, por lo que su momento es $M = -mgd\sin\theta$. La **segunda ecuación fundamental de la dinámica** da
$$
I\ddot{\theta} = -mgd\sin\theta .
$$
Para pequeñas oscilaciones $\sin\theta \approx \theta$, por tanto, $\ddot{\theta} = -\dfrac{mgd}{I}\,\theta$, que es la ecuación del movimiento armónico con $\omega^2 = \dfrac{mgd}{I}$.
:::
::::

:::osservazione{#pendolo-di-torsione titolo="Péndulo de torsión"}
Un sólido rígido suspendido de un hilo vertical y que puede girar libremente alrededor del eje del hilo está sometido a un momento recuperador proporcional al ángulo de torsión, $M = -\kappa\theta$, donde $\kappa$ es la constante de torsión del hilo, en $\mathrm{N\cdot m/rad}$. La segunda ecuación fundamental de la dinámica da $I\ddot{\theta} = -\kappa\,\theta$, por lo que el movimiento es armónico con
$$
T = 2\pi\sqrt{\frac{I}{\kappa}} .
$$
En este caso no se necesita la aproximación $\sin\theta \approx \theta$, y la fórmula es válida mientras el momento sea proporcional al ángulo. Midiendo el período con un cuerpo de momento de inercia conocido se obtiene $\kappa$. Con el mismo hilo se miden luego momentos de inercia desconocidos.
:::

## Oscilaciones amortiguadas

:::definizione{#oscillatore-smorzato titolo="Oscilador amortiguado"}
Un oscilador masa-muelle que se mueve en un fluido a baja velocidad está sometido también a una fuerza viscosa $\vec{F}_v = -b\,\vec{v}$, opuesta a la velocidad, donde $b > 0$ es el coeficiente de amortiguamiento en $\mathrm{kg/s}$. La segunda ley de Newton a lo largo de $x$ da la ecuación del **oscilador amortiguado**
$$
m\ddot{x} + b\dot{x} + kx = 0,
\qquad\text{es decir}\qquad
\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = 0,
$$
donde $\omega_0 = \sqrt{\dfrac{k}{m}}$ es la **frecuencia angular propia**, la que tendría el sistema sin amortiguamiento, y $\gamma = \dfrac{b}{2m}$ es la constante de amortiguamiento, en $\mathrm{s^{-1}}$. El factor $2$ delante de $\gamma$ simplifica las raíces de la ecuación característica. Para $m = 0{,}50\,\mathrm{kg}$, $k = 50\,\mathrm{N/m}$ y $b = 1{,}0\,\mathrm{kg/s}$ se tiene $\omega_0 = 10\,\mathrm{rad/s}$ y $\gamma = 1{,}0\,\mathrm{s^{-1}}$.
:::

::::teorema{#regimi-di-smorzamento titolo="Regímenes del oscilador amortiguado"}
Las soluciones de $\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = 0$ dependen de la relación entre $\gamma$ y $\omega_0$

- Con amortiguamiento débil, $\gamma < \omega_0$, se tiene $x(t) = A_0\,e^{-\gamma t}\cos(\omega_s t + \varphi)$, con $\omega_s = \sqrt{\omega_0^2 - \gamma^2}$.
- Con amortiguamiento crítico, $\gamma = \omega_0$, se tiene $x(t) = (C_1 + C_2 t)\,e^{-\gamma t}$.
- Con amortiguamiento fuerte, $\gamma > \omega_0$, se tiene $x(t) = C_1 e^{r_1 t} + C_2 e^{r_2 t}$, con $r_{1,2} = -\gamma \pm \sqrt{\gamma^2 - \omega_0^2}$, ambas raíces negativas.

En el primer caso, el cuerpo oscila con una frecuencia angular $\omega_s$, menor que $\omega_0$, y con una amplitud $A_0 e^{-\gamma t}$ que decrece exponencialmente. En cada intervalo de duración $\dfrac{1}{\gamma}$ la amplitud se reduce en un factor $e$. En los otros dos casos el cuerpo vuelve al equilibrio **sin oscilar**, y de estos movimientos el que permite el retorno más rápido es el de amortiguamiento crítico.

::grafico{f="exp(-0.25*x)*cos(2*x);exp(-0.25*x);-exp(-0.25*x)" xmin=-0.4 xmax=14 ymin=-1.2 ymax=1.2 nomi="t,x" titolo="Con amortiguamiento débil, $x(t) = e^{-\gamma t}\cos(\omega_s t)$ oscila entre las curvas $\pm e^{-\gamma t}$ (discontinua y en rojo), con una amplitud que se reduce en un factor $e$ cada $\dfrac{1}{\gamma}$"}

::grafico{f="exp(-0.5*x)*(cos(1.9365*x)+0.2582*sin(1.9365*x));(1+2*x)*exp(-2*x);1.0774*exp(-0.5359*x)-0.0774*exp(-7.4641*x)" xmin=-0.3 xmax=8 ymin=-0.8 ymax=1.3 nomi="t,x" titolo="Con $\omega_0 = 2$, partiendo del reposo en $x = 1$, se representan el amortiguamiento débil con $\gamma = \dfrac{1}{2}$ (en color), el crítico con $\gamma = 2$ (con línea discontinua) y el fuerte con $\gamma = 4$ (en rojo)"}

:::dimostrazione
La ecuación característica $r^2 + 2\gamma r + \omega_0^2 = 0$ tiene las raíces $r = -\gamma \pm \sqrt{\gamma^2 - \omega_0^2}$. Si $\gamma > \omega_0$, las raíces son reales y distintas y, puesto que $\sqrt{\gamma^2 - \omega_0^2} < \gamma$, ambas son negativas. Si $\gamma = \omega_0$, se tiene la raíz doble $-\gamma$. Si $\gamma < \omega_0$, las raíces son $-\gamma \pm i\omega_s$, por lo que la solución general es $e^{-\gamma t}\bigl(C_1\cos(\omega_s t) + C_2\sin(\omega_s t)\bigr)$, que se escribe $A_0 e^{-\gamma t}\cos(\omega_s t + \varphi)$ mediante el mismo paso que en la demostración de la **ecuación del movimiento armónico**.
:::
::::

:::osservazione{#energia-oscillatore-smorzato titolo="Energía disipada y factor de calidad"}
Derivando $E = \dfrac{1}{2}mv^2 + \dfrac{1}{2}kx^2$ y utilizando la ecuación del movimiento se obtiene $\dfrac{dE}{dt} = v\,(m\ddot{x} + kx) = -b\,v^2 \leq 0$, por lo que la energía mecánica disminuye debido al trabajo de la fuerza viscosa. Con amortiguamiento débil y $\gamma$ mucho menor que $\omega_0$, la energía es la de un oscilador armónico de amplitud $A_0 e^{-\gamma t}$, es decir,
$$
E(t) \approx \frac{1}{2}kA_0^2\,e^{-2\gamma t} ,
$$
y decrece con una constante $2\gamma$, el doble de la correspondiente a la amplitud. El **factor de calidad** $Q = \dfrac{\omega_0}{2\gamma}$ mide lo débil que es el amortiguamiento y es el número de radianes que recorre la fase mientras la energía se reduce en un factor $e$. Si la amplitud pasa de $A_1$ a $A_2$ en un intervalo $\Delta t$, entonces
$$
\gamma = \frac{1}{\Delta t}\ln\frac{A_1}{A_2} ,
$$
y así se mide $\gamma$ a partir de las oscilaciones registradas.
:::

## Oscilaciones forzadas y resonancia

:::definizione{#oscillatore-forzato titolo="Oscilador forzado"}
Un oscilador amortiguado sometido además a una fuerza externa sinusoidal $F(t) = F_0\cos(\Omega t)$ es un **oscilador forzado**. La frecuencia angular $\Omega$ de la fuerza excitadora es en general distinta de la frecuencia angular propia $\omega_0$. La ecuación del movimiento es
$$
m\ddot{x} + b\dot{x} + kx = F_0\cos(\Omega t),
\qquad\text{es decir}\qquad
\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = \frac{F_0}{m}\cos(\Omega t) .
$$
Es una ecuación lineal no homogénea, por lo que su solución general es la suma de la solución general de la homogénea asociada, que describe el movimiento amortiguado, y de una solución particular.
:::

:::teorema{#regime-stazionario titolo="Régimen estacionario"}
Para $\gamma > 0$, toda solución de la ecuación del oscilador forzado, tras un régimen transitorio, coincide con el movimiento
$$
x(t) = A(\Omega)\cos(\Omega t - \delta),
\qquad
A(\Omega) = \frac{F_0}{m\sqrt{(\omega_0^2 - \Omega^2)^2 + 4\gamma^2\Omega^2}},
$$
donde el desfase $\delta \in (0, \pi)$ satisface $\tan\delta = \dfrac{2\gamma\Omega}{\omega_0^2 - \Omega^2}$. El cuerpo oscila con la frecuencia angular de la fuerza excitadora, con una amplitud que depende de $\Omega$ y con un retraso respecto a la fuerza. El transitorio es la solución de la homogénea, que tiende a cero exponencialmente (como $e^{-\gamma t}$ en el caso de amortiguamiento débil). Por ello el **régimen estacionario** no depende de las condiciones iniciales. La solución particular se obtiene por el método de los coeficientes indeterminados en la forma $a\cos(\Omega t) + c\sin(\Omega t)$ (véase el tema de Cálculo I sobre las ecuaciones diferenciales). Cuando $\Omega \to 0$, la amplitud tiende a $\dfrac{F_0}{m\omega_0^2} = \dfrac{F_0}{k}$, el alargamiento estático producido por la fuerza $F_0$, y cuando $\Omega \to +\infty$, tiende a $0$. Si el amortiguamiento es despreciable se toma $\gamma = 0$, y para $\Omega \neq \omega_0$ la solución particular tiene amplitud $\dfrac{F_0}{m\,|\omega_0^2 - \Omega^2|}$.
:::

::::teorema{#risonanza titolo="Resonancia"}
Si $\gamma < \dfrac{\omega_0}{\sqrt{2}}$, la amplitud del régimen estacionario es máxima para
$$
\Omega_r = \sqrt{\omega_0^2 - 2\gamma^2},
\qquad
A_{\max} = \frac{F_0}{2m\gamma\sqrt{\omega_0^2 - \gamma^2}} .
$$
El fenómeno se denomina **resonancia**. Con un amortiguamiento pequeño, $\Omega_r$ está muy próxima a $\omega_0$ y $A_{\max} \approx \dfrac{F_0}{2m\gamma\omega_0} = Q\,\dfrac{F_0}{k}$, por lo que en la resonancia la fuerza excitadora produce una amplitud aproximadamente $Q$ veces mayor que el desplazamiento estático. Al disminuir $\gamma$, el pico se hace más alto y más estrecho. Si $\gamma \geq \dfrac{\omega_0}{\sqrt{2}}$, la amplitud decrece al aumentar $\Omega$ y no hay pico.

::grafico{f="16/sqrt((16-x^2)^2+0.64*x^2);16/sqrt((16-x^2)^2+4*x^2);16/sqrt((16-x^2)^2+16*x^2)" asintoti="x=4" xmin=-0.3 xmax=8 ymin=-0.4 ymax=5.8 nomi="Ω,A" titolo="Amplitud $A(\Omega)$ para $\omega_0 = 4$ y $\dfrac{F_0}{k} = 1$, con $\gamma = 0{,}4$ (en color), $\gamma = 1$ (con línea discontinua) y $\gamma = 2$ (en rojo). El pico se eleva y se acerca a $\omega_0$ al disminuir $\gamma$"}

:::dimostrazione
La amplitud es máxima donde el radicando del denominador es mínimo. Si se toma $u = \Omega^2 \geq 0$, se estudia $h(u) = (\omega_0^2 - u)^2 + 4\gamma^2 u$, cuya derivada es $h'(u) = 2u - 2\omega_0^2 + 4\gamma^2$. La derivada es creciente y se anula en $u = \omega_0^2 - 2\gamma^2$, que es, por tanto, el punto de mínimo de $h$. El punto es admisible, es decir, positivo, si y solo si $\gamma^2 < \dfrac{\omega_0^2}{2}$. Al sustituir,
$$
h(\omega_0^2 - 2\gamma^2) = 4\gamma^4 + 4\gamma^2(\omega_0^2 - 2\gamma^2) = 4\gamma^2(\omega_0^2 - \gamma^2) ,
$$
de donde se deduce la fórmula de $A_{\max}$. Si, en cambio, $\gamma^2 \geq \dfrac{\omega_0^2}{2}$, se tiene $h'(u) > 0$ para todo $u > 0$, por lo que $h$ es creciente y la amplitud es decreciente.
:::
::::

:::osservazione{#risonanza-senza-smorzamento titolo="Resonancia sin amortiguamiento"}
Si $\gamma = 0$ y la fuerza excitadora tiene exactamente la frecuencia angular propia, $\Omega = \omega_0$, la ecuación $\ddot{x} + \omega_0^2 x = \dfrac{F_0}{m}\cos(\omega_0 t)$ admite la solución particular
$$
x_p(t) = \frac{F_0}{2m\omega_0}\,t\sin(\omega_0 t) ,
$$
que se obtiene mediante la regla de resonancia del método de los coeficientes indeterminados. La amplitud crece *linealmente* con el tiempo, porque la fuerza excitadora cede energía al sistema en cada ciclo y ninguna fuerza la disipa. En los sistemas reales, un pequeño amortiguamiento limita el crecimiento al valor $A_{\max}$ del teorema sobre la resonancia.
:::
