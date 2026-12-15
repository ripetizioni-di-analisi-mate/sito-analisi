---
titolo: Inducción electromagnética
sommario: Cómo la variación del flujo magnético concatenado con un circuito genera una fuerza electromotriz, cómo se calcula la f.e.m. de una varilla en movimiento y de una espira giratoria, qué son la inductancia y el circuito RL y dónde se encuentra la energía del campo magnético.
---

## Flujo concatenado y ley de Faraday-Neumann-Lenz

En todo este tema los circuitos se encuentran en el vacío (o en el aire) y las corrientes varían con suficiente lentitud para que en cada instante puedan aplicarse las leyes de los circuitos de corriente continua (régimen cuasiestacionario).

:::richiamo{titolo="Flujo de un campo vectorial"}
El flujo de un campo $\vec{F}$ a través de una superficie orientada $S$ cuyo vector unitario normal es $\hat{n}$ viene dado por $\displaystyle\iint_S \vec{F} \cdot \hat{n}\,dS$. Si el campo es uniforme y la superficie es plana y de área $A$, el flujo vale $F A\cos\theta$, donde $\theta$ es el ángulo entre $\vec{F}$ y $\hat{n}$. Véase el tema de superficies, flujos y teoremas de Gauss y Stokes de Cálculo II.
:::

:::definizione{#flusso-concatenato titolo="Flujo magnético concatenado"}
Sea $\gamma$ un circuito cerrado orientado y sea $S$ una superficie cuyo borde es $\gamma$, con la normal $\hat{n}$ vinculada al sentido de $\gamma$ por la regla de la mano derecha. El **flujo magnético concatenado** con $\gamma$ es
$$
\Phi_B = \iint_S \vec{B} \cdot \hat{n}\,dS .
$$
Por la ley de Gauss para el magnetismo, el flujo de $\vec{B}$ a través de una superficie cerrada es nulo (véase el tema de las fuentes del campo magnético). Por tanto, $\Phi_B$ es el mismo para todas las superficies cuyo borde es $\gamma$ y depende solo del circuito. La unidad de medida es el **weber**, $1\,\mathrm{Wb} = 1\,\mathrm{T \cdot m^2}$. Para una bobina de $N$ espiras iguales, el flujo concatenado es $N$ veces el flujo a través de una espira. En un campo uniforme, con espiras planas de área $A$, vale $\Phi_B = N B A\cos\theta$.

::grafico{assi=0 vettori="-0.5,1.2,-0.5,3.2,B;3,2,2.3,3.21" linee="0.6,0 0.6,4.2;1.5,0 1.5,4.2;2.4,0 2.4,4.2;3.6,0 3.6,4.2;4.5,0 4.5,4.2;5.4,0 5.4,4.2;1.79,1.3 4.21,2.7" segmenti="3,2,3,3.4" punti="3,2,pieno" etichette="2.84,2.72,θ;1.95,3.3,n̂" xmin=-1.0 xmax=6.2 ymin=-0.3 ymax=4.5 uguale=1 titolo="Espira plana vista de canto en un campo uniforme $\vec{B}$. El flujo concatenado es $B A\cos\theta$, donde $\theta$ es el ángulo entre $\vec{B}$ y la normal $\hat{n}$"}

:::

:::teorema{#legge-faraday titolo="Ley de Faraday-Neumann-Lenz"}
Es una ley experimental. Cuando el flujo magnético concatenado con un circuito varía con el tiempo, se genera en el circuito una **fuerza electromotriz inducida**
$$
\mathcal{E} = -\frac{d\Phi_B}{dt} ,
$$
donde $\mathcal{E}$ es positiva si actúa en el sentido de recorrido del circuito asociado a la normal $\hat{n}$ por la regla de la mano derecha. La f.e.m. viene determinada por la rapidez con que cambia el flujo, sea cual sea el valor de este. El signo menos expresa la ley de Lenz sobre el sentido de la corriente inducida. Si el flujo varía de manera uniforme en el intervalo $\Delta t$, la f.e.m. vale $-\dfrac{\Delta\Phi_B}{\Delta t}$. En general, este cociente es la **f.e.m. media**.

Por ejemplo, si el campo perpendicular a una bobina de $100$ espiras de área $20\,\mathrm{cm^2}$ aumenta de manera uniforme de $0$ a $0{,}60\,\mathrm{T}$ en $0{,}15\,\mathrm{s}$, el flujo concatenado aumenta en $100 \cdot 20 \cdot 10^{-4} \cdot 0{,}60\,\mathrm{Wb} = 0{,}12\,\mathrm{Wb}$ y el módulo de la f.e.m. es $\dfrac{0{,}12}{0{,}15}\,\mathrm{V} = 0{,}80\,\mathrm{V}$.
:::

:::osservazione{#modi-di-variare-il-flusso titolo="Formas de hacer variar el flujo"}
Para una espira plana en un campo uniforme se cumple $\Phi_B = B A\cos\theta$, de modo que el flujo varía si cambia al menos uno de los tres factores.

- Varía el módulo del campo, por ejemplo, porque varía la corriente que lo genera o porque se acerca un imán. La espira permanece en reposo.
- Varía el área de la espira, como cuando una varilla se desliza sobre dos raíles conductores. Se habla entonces de f.e.m. *de movimiento*.
- Varía el ángulo $\theta$, como en una espira que gira en el campo. Este es el principio de funcionamiento del alternador.

La ley de Faraday-Neumann-Lenz describe los tres casos mediante la misma fórmula. En el primer caso, la f.e.m. se debe a un campo eléctrico inducido y en los otros dos, a la fuerza de Lorentz que actúa sobre las cargas del conductor en movimiento.
:::

## Corriente inducida y ley de Lenz

:::definizione{#corrente-indotta titolo="Corriente inducida"}
Si el circuito en el que se genera la f.e.m. inducida $\mathcal{E}$ está cerrado, tiene una resistencia total $R$ y su autoinducción es despreciable, por él circula la **corriente inducida**
$$
i = \frac{\mathcal{E}}{R} = -\frac{1}{R}\,\frac{d\Phi_B}{dt} .
$$
La corriente inducida solo existe mientras varía el flujo. Si el circuito está abierto, entre los extremos de la interrupción se mide una diferencia de potencial cuyo módulo es igual a $\mathcal{E}$, mientras que la corriente es nula.
:::

::::teorema{#carica-indotta titolo="Carga inducida (ley de Felici)"}
Considérese un circuito de resistencia $R$ y autoinducción despreciable cuyo flujo concatenado pasa del valor $\Phi_1$ en el instante $t_1$ al valor $\Phi_2$ en el instante $t_2$. La carga que atraviesa una sección del circuito en el intervalo $[t_1, t_2]$ es
$$
q = \int_{t_1}^{t_2} i\,dt = -\frac{\Phi_2 - \Phi_1}{R} .
$$
La carga depende únicamente de la variación del flujo, sea cual sea la rapidez con que se produzca. Por este motivo, una medida de carga permite medir un campo magnético. Si se extrae una espira circular de radio $5{,}0\,\mathrm{cm}$ y resistencia $0{,}20\,\mathrm{\Omega}$ de un campo perpendicular de $0{,}40\,\mathrm{T}$, el módulo de la carga que la atraviesa es $\dfrac{0{,}40 \cdot \pi \cdot 0{,}050^2}{0{,}20}\,\mathrm{C} \approx 16\,\mathrm{mC}$, tanto si la extracción es lenta como si es rápida.

:::dimostrazione
Por la definición de corriente inducida, $i = -\dfrac{1}{R}\,\dfrac{d\Phi_B}{dt}$, y $R$ es constante. Al integrar entre $t_1$ y $t_2$, por el teorema fundamental del cálculo integral se obtiene
$$
q = -\frac{1}{R} \int_{t_1}^{t_2} \frac{d\Phi_B}{dt}\,dt = -\frac{\Phi_2 - \Phi_1}{R} .
$$
:::
::::

:::osservazione{#legge-di-lenz titolo="Sentido de la corriente inducida (ley de Lenz)"}
Debido al signo menos de la ley de Faraday-Neumann-Lenz, la corriente inducida circula en el sentido en que el campo magnético que ella misma genera se opone a la **variación** del flujo que la ha producido. En la práctica se procede en tres pasos. Primero se determina si el flujo a través del circuito aumenta o disminuye. Después se deduce el sentido del campo inducido en el interior del circuito, opuesto al del campo externo si el flujo aumenta y coincidente con él si disminuye. Por último, mediante la regla de la mano derecha se obtiene el sentido de la corriente.

La ley de Lenz es una consecuencia de la conservación de la energía. Si la corriente inducida reforzara la variación del flujo, esta variación aumentaría por sí sola y el circuito produciría energía eléctrica sin recibir trabajo del exterior.

::grafico{assi=0 curve="2*cos(t),2*sin(t),0,6.29" vettori="-0.7,2,0.7,2,i;0.7,-2,-0.7,-2" etichette="-1.1,1.0,⊙;1.1,1.0,⊙;-1.1,-1.0,⊙;1.1,-1.0,⊙;-2.9,1.6,⊙;2.9,1.6,⊙;-2.9,-1.6,⊙;2.9,-1.6,⊙;0,-0.05,⊗ B′;2.75,0.3,B ⊙" xmin=-3.4 xmax=3.4 ymin=-2.6 ymax=2.6 uguale=1 titolo="El campo externo $\vec{B}$, que sale del plano de la hoja, aumenta. La corriente inducida circula en sentido horario y genera en el interior de la espira el campo entrante $\vec{B}\,'$, que se opone al aumento del flujo"}

:::

:::attenzione{#lenz-variazione}
El campo inducido se opone a la *variación* del flujo y, por tanto, tiene el mismo sentido que el campo externo cuando este disminuye. Si el campo saliente de la figura disminuyera, el flujo saliente disminuiría. La corriente inducida circularía en sentido antihorario y generaría un campo saliente, del mismo sentido que $\vec{B}$, que compensaría en parte la disminución.
:::

## Fuerza electromotriz de movimiento

:::richiamo{titolo="Fuerza de Lorentz"}
Sobre una carga $q$ que se mueve con velocidad $\vec{v}$ en un campo magnético $\vec{B}$ actúa la fuerza $\vec{F} = q\,\vec{v} \times \vec{B}$. Sobre un hilo rectilíneo de longitud $\ell$ por el que circula una corriente $I$ en un campo uniforme actúa la fuerza $\vec{F} = I\,\vec{\ell} \times \vec{B}$, con $\vec{\ell}$ orientado en el sentido de la corriente. Véase el tema del campo magnético y la fuerza de Lorentz.
:::

::::teorema{#fem-mozionale titolo="F.e.m. de una varilla en movimiento"}
Una varilla conductora rectilínea de longitud $\ell$ se traslada con velocidad $\vec{v}$ constante en un campo magnético uniforme $\vec{B}$, de modo que $\vec{v}$, $\vec{B}$ y la varilla son perpendiculares dos a dos. Entonces, entre los extremos de la varilla se genera la fuerza electromotriz
$$
\mathcal{E} = B \ell v .
$$
Si la varilla cierra un circuito al deslizarse sobre dos raíles conductores, la misma f.e.m. se obtiene mediante la ley de Faraday-Neumann-Lenz, ya que el área del circuito cambia. Una varilla de longitud $20\,\mathrm{cm}$ que se mueve a $3{,}0\,\mathrm{m/s}$ en un campo de $0{,}50\,\mathrm{T}$ tiene entre sus extremos una f.e.m. $0{,}50 \cdot 0{,}20 \cdot 3{,}0\,\mathrm{V} = 0{,}30\,\mathrm{V}$.

::grafico{assi=0 linee="0,2 7,2;0,0 7,0;0,2 0,1.6 0.3,1.5 -0.3,1.3 0.3,1.1 -0.3,0.9 0.3,0.7 -0.3,0.5 0,0.4 0,0" poligoni="4.42,-0.3 4.58,-0.3 4.58,2.3 4.42,2.3" vettori="4.7,1.3,5.9,1.3,v;4.3,0.7,3.1,0.7,F;3.0,2.3,1.8,2.3,i" etichette="-0.75,1.0,R;1.4,1.4,⊗;2.6,1.4,⊗;1.4,0.6,⊗;2.6,0.6,⊗;5.6,0.5,⊗;6.6,1.5,⊗;6.6,0.5,⊗;4.85,-0.35,ℓ;6.8,2.4,B ⊗" xmin=-1.2 xmax=7.2 ymin=-0.7 ymax=2.8 uguale=1 titolo="Varilla sobre dos raíles en un campo $\vec{B}$ que entra en el plano de la hoja. La varilla se desplaza hacia la derecha, la corriente inducida circula en sentido antihorario y la fuerza magnética $\vec{F}$ sobre la varilla se opone al movimiento"}

:::dimostrazione
Sobre las cargas libres de la varilla, que se mueven con ella, actúa la **fuerza de Lorentz** $q\,\vec{v} \times \vec{B}$. Como $\vec{v}$ y $\vec{B}$ son perpendiculares, la fuerza tiene módulo $q v B$ y está dirigida a lo largo de la varilla. La f.e.m. es el trabajo por unidad de carga que realiza esta fuerza a lo largo de la varilla, por lo que
$$
\mathcal{E} = \frac{q v B\,\ell}{q} = B \ell v .
$$
En el circuito cerrado por los raíles, sea $x$ la distancia entre la varilla y el lado fijo. El área del circuito es $\ell x$ y, con la normal paralela a $\vec{B}$, el flujo es $\Phi_B = B \ell x$. Por la **ley de Faraday-Neumann-Lenz**, el módulo de la f.e.m. es $\left| \dfrac{d\Phi_B}{dt} \right| = B \ell \dfrac{dx}{dt} = B \ell v$, de acuerdo con el cálculo anterior.
:::
::::

:::osservazione{#fem-mozionale-generale titolo="Expresión general de la f.e.m. de movimiento"}
Si un circuito, o un tramo de este, se mueve en un campo magnético estático, la f.e.m. es la circulación de la fuerza de Lorentz por unidad de carga,
$$
\mathcal{E} = \oint_\gamma \left( \vec{v} \times \vec{B} \right) \cdot d\vec{\ell} ,
$$
donde $\vec{v}$ es la velocidad del tramo $d\vec{\ell}$. Solo contribuyen los tramos en movimiento. Para una barra de longitud $\ell$ que gira con velocidad angular $\omega$ alrededor de un extremo en un plano perpendicular a un campo uniforme, el tramo situado a una distancia $s$ del eje tiene velocidad $\omega s$, por lo que
$$
\mathcal{E} = \int_0^\ell B\,\omega s\,ds = \frac{1}{2} B \omega \ell^2 .
$$
Para $B = 0{,}40\,\mathrm{T}$, $\ell = 0{,}50\,\mathrm{m}$ y $\omega = 20\,\mathrm{rad/s}$ se obtiene $\mathcal{E} = 1{,}0\,\mathrm{V}$. El mismo resultado se aplica entre el centro y el borde del disco de Faraday, un disco conductor de radio $\ell$ que gira alrededor de su propio eje.
:::

## Fuerzas y balance energético de una varilla sobre raíles

:::richiamo{titolo="Ecuaciones diferenciales lineales de primer orden"}
La ecuación $y' + a\,y = b$, con $a \neq 0$ y $b$ constantes y con la condición inicial $y(0) = y_0$, tiene como única solución
$$
y(t) = \frac{b}{a} + \left( y_0 - \frac{b}{a} \right) e^{-a t} .
$$
Si $a > 0$, la solución tiende al valor $\dfrac{b}{a}$ cuando $t \to +\infty$. Véase el tema de las ecuaciones diferenciales de Cálculo I.
:::

::::teorema{#sbarretta-su-binari titolo="Varilla lanzada sobre raíles"}
Dos raíles conductores horizontales y paralelos, separados por una distancia $\ell$, están conectados por una resistencia $R$ y se encuentran en un campo uniforme $\vec{B}$ perpendicular a su plano. Una varilla conductora de masa $m$ se desliza sin rozamiento sobre los raíles, perpendicular a ellos, y en el instante $t = 0$ tiene velocidad $v_0$. Las resistencias de los raíles y de la varilla y la autoinducción son despreciables. Entonces, sobre la varilla actúa una fuerza magnética de frenado de módulo
$$
F = \frac{B^2 \ell^2 v}{R} ,
$$
y la velocidad decrece según la ley
$$
v(t) = v_0\,e^{-\frac{t}{\tau}} , \qquad \tau = \frac{m R}{B^2 \ell^2} .
$$
La varilla solo se detiene asintóticamente, tras recorrer la distancia $v_0 \tau$. Con $m = 0{,}10\,\mathrm{kg}$, $R = 0{,}50\,\mathrm{\Omega}$, $B = 0{,}50\,\mathrm{T}$, $\ell = 0{,}40\,\mathrm{m}$ y $v_0 = 2{,}0\,\mathrm{m/s}$ se tiene $\tau = 1{,}25\,\mathrm{s}$, y la distancia recorrida es $2{,}5\,\mathrm{m}$.

::grafico{f="exp(-x)+0*sqrt(x)" segmenti="0,1,1,0" punti="0,1,pieno;1,0.368,pieno" xmin=-0.3 xmax=4.6 ymin=-0.2 ymax=1.3 nomi="t,v" legenda="v(t) = v_0\,e^{-\frac{t}{\tau}}" titolo="Velocidad de la varilla en unidades de $v_0$, con el tiempo en unidades de $\tau$. La tangente en el instante inicial corta el eje de tiempos en $t = \tau$, donde $v = \dfrac{v_0}{e} \approx 0{,}37\,v_0$"}

:::dimostrazione
Por el teorema de la f.e.m. de una varilla en movimiento, en el circuito actúa la f.e.m. $B \ell v$, por lo que circula la corriente $I = \dfrac{B \ell v}{R}$. Sobre la varilla por la que circula la corriente actúa la fuerza $I\,\vec{\ell} \times \vec{B}$, de módulo $I \ell B = \dfrac{B^2 \ell^2 v}{R}$. Por la ley de Lenz, la fuerza se opone al movimiento, ya que la corriente inducida se opone al aumento del área del circuito. El peso y la reacción de los raíles son perpendiculares al movimiento, por lo que la **segunda ley de Newton** en la dirección de los raíles da
$$
m\,\frac{dv}{dt} = -\frac{B^2 \ell^2}{R}\,v
\quad\Longrightarrow\quad
\frac{dv}{dt} + \frac{1}{\tau}\,v = 0 .
$$
Es una ecuación lineal de primer orden con $a = \dfrac{1}{\tau}$ y $b = 0$, por lo que con $v(0) = v_0$ la solución es $v(t) = v_0\,e^{-\frac{t}{\tau}}$. La distancia recorrida es $\displaystyle\int_0^{+\infty} v_0\,e^{-\frac{t}{\tau}}\,dt = v_0 \tau$.
:::
::::

:::osservazione{#bilancio-energetico-sbarretta titolo="Balance energético"}
La potencia de la fuerza magnética de frenado es $-F v = -\dfrac{B^2 \ell^2 v^2}{R}$ y la potencia disipada en la resistencia por efecto Joule es $R I^2 = \dfrac{B^2 \ell^2 v^2}{R}$. Ambas potencias son iguales en módulo, por lo que toda la energía cinética que pierde la varilla se transforma en calor en la resistencia. Para la varilla lanzada, el calor total es $\dfrac{1}{2} m v_0^2$. Si, en cambio, una fuerza externa mantiene la varilla a velocidad constante, debe equilibrar la fuerza de frenado y su potencia $F v$ es igual a la potencia eléctrica $\mathcal{E} I$ suministrada al circuito.

En raíles verticales, cuando la varilla cae, el peso $mg$ es constante y la fuerza de frenado aumenta con la velocidad. La varilla alcanza la **velocidad límite** a la que las dos fuerzas se equilibran, $v_{\text{lim}} = \dfrac{m g R}{B^2 \ell^2}$.
:::

## Espira giratoria y alternador

::::teorema{#spira-rotante titolo="F.e.m. en una espira giratoria"}
Una bobina de $N$ espiras planas de área $A$ gira con velocidad angular constante $\omega$ alrededor de un eje perpendicular a un campo magnético uniforme $\vec{B}$, y en el instante $t = 0$ la normal a las espiras es paralela a $\vec{B}$. Entonces, la f.e.m. inducida en la bobina es
$$
\mathcal{E}(t) = N B A \omega \sin(\omega t) .
$$
La f.e.m. es **alterna**, con valor máximo $\mathcal{E}_{\max} = N B A \omega$ y frecuencia igual a la frecuencia de rotación $f = \dfrac{\omega}{2\pi}$. El valor máximo se alcanza cuando el plano de las espiras es paralelo a $\vec{B}$, es decir, cuando el flujo es nulo y varía con mayor rapidez. Para una bobina de $100$ espiras de área $0{,}010\,\mathrm{m^2}$ que gira a $50$ revoluciones por segundo en un campo de $0{,}20\,\mathrm{T}$ se tiene $\omega = 2\pi \cdot 50\,\mathrm{rad/s}$ y $\mathcal{E}_{\max} \approx 63\,\mathrm{V}$.

::grafico{f="cos(x);sin(x)" xmin=-0.4 xmax=13.2 ymin=-1.5 ymax=1.7 nomi="ωt,y" legenda="\dfrac{\Phi_B}{NBA};\dfrac{\mathcal{E}}{NBA\omega}" titolo="Flujo concatenado y f.e.m. en la espira giratoria, divididos por sus respectivos valores máximos. La f.e.m. es máxima en módulo cuando el flujo se anula"}

:::dimostrazione
En el instante $t$, el ángulo entre la normal y el campo es $\theta = \omega t$, por lo que el flujo concatenado es $\Phi_B(t) = N B A\cos(\omega t)$. Por la **ley de Faraday-Neumann-Lenz**
$$
\mathcal{E}(t) = -\frac{d\Phi_B}{dt} = N B A \omega \sin(\omega t) .
$$
:::
::::

:::osservazione{#alternatore titolo="Alternador"}
Un **alternador** es una bobina que una turbina o un motor hace girar en un campo magnético y cuyos extremos se conectan al circuito externo mediante contactos deslizantes. Si el circuito externo es una resistencia $R$ y la resistencia de la bobina es despreciable, la potencia instantánea es $\dfrac{\mathcal{E}^2}{R} = \dfrac{\mathcal{E}_{\max}^2}{R}\sin^2(\omega t)$. Como el valor medio de $\sin^2(\omega t)$ en un periodo es $\dfrac{1}{2}$, la potencia media vale
$$
P_m = \frac{\mathcal{E}_{\max}^2}{2 R} .
$$
Por la ley de Lenz, las fuerzas magnéticas sobre la bobina por la que circula la corriente se oponen a la rotación. Por tanto, el motor debe ejercer un par y la potencia mecánica que consume es igual a la potencia eléctrica suministrada. Para los valores eficaces y los circuitos de corriente alterna, véase el tema de las oscilaciones eléctricas y los circuitos de corriente alterna.
:::

## Campo eléctrico inducido

:::richiamo{titolo="Circulación y teorema de Stokes"}
La circulación de un campo $\vec{F}$ a lo largo de una curva cerrada $\gamma$ es la integral de línea $\displaystyle\oint_\gamma \vec{F} \cdot d\vec{\ell}$. Por el teorema de Stokes, si $S$ es una superficie de borde $\gamma$ orientada de forma compatible, se cumple $\displaystyle\oint_\gamma \vec{F} \cdot d\vec{\ell} = \iint_S (\nabla \times \vec{F}) \cdot \hat{n}\,dS$. Véanse los temas de curvas e integrales de línea y de superficies, flujos y teoremas de Gauss y Stokes de Cálculo II.
:::

:::teorema{#faraday-forma-integrale titolo="Ley de Faraday en forma integral"}
Es un postulado del electromagnetismo que extiende la ley de Faraday-Neumann-Lenz a cualquier línea cerrada, incluso en ausencia de conductores. Para toda curva cerrada orientada $\gamma$ en reposo, borde de una superficie $S$,
$$
\oint_\gamma \vec{E} \cdot d\vec{\ell} = -\frac{d}{dt} \iint_S \vec{B} \cdot \hat{n}\,dS .
$$
Por tanto, un campo magnético variable genera un **campo eléctrico inducido**, que existe incluso donde no hay cargas ni conductores. Un conductor situado a lo largo de $\gamma$ revela su presencia mediante una corriente. Por el teorema de Stokes, la ley equivale a la forma local $\nabla \times \vec{E} = -\dfrac{\partial \vec{B}}{\partial t}$, que es una de las ecuaciones de Maxwell. Véase el tema de las ecuaciones de Maxwell y las ondas electromagnéticas.
:::

:::attenzione{#campo-indotto-non-conservativo}
El campo eléctrico inducido *no* es conservativo y para él no está definido el potencial eléctrico. A lo largo de la circunferencia de radio $r$ coaxial con un solenoide en el que el campo varía, la circulación de $\vec{E}$ es distinta de cero. Por tanto, el trabajo del campo sobre una carga que va de un punto $P$ a un punto $Q$ de la circunferencia depende del arco recorrido y no existe una función $V$ tal que $\vec{E} = -\nabla V$. En cambio, el campo electrostático producido por cargas en reposo tiene circulación nula, como se ha visto en el tema del potencial eléctrico.
:::

::::teorema{#campo-indotto-solenoide titolo="Campo eléctrico inducido por un solenoide"}
Un solenoide rectilíneo de longitud infinita y radio $a$ contiene un campo magnético uniforme $B(t)$, paralelo al eje, que varía con el tiempo. En el exterior, el campo magnético es nulo. Entonces las líneas del campo eléctrico inducido son circunferencias coaxiales con el solenoide y, a una distancia $r$ del eje, el módulo del campo es
$$
E(r) =
\begin{cases}
\dfrac{r}{2} \left| \dfrac{dB}{dt} \right| & \text{si } r \leq a \\[10pt]
\dfrac{a^2}{2 r} \left| \dfrac{dB}{dt} \right| & \text{si } r \geq a
\end{cases}
$$
El campo crece linealmente en el interior, es máximo en la superficie del solenoide y decrece como $\dfrac{1}{r}$ en el exterior, donde el campo magnético es nulo. Con $a = 2{,}0\,\mathrm{cm}$ y $\left| \dfrac{dB}{dt} \right| = 0{,}50\,\mathrm{T/s}$, el campo vale $2{,}5\,\mathrm{mV/m}$ tanto a $1{,}0\,\mathrm{cm}$ como a $4{,}0\,\mathrm{cm}$ del eje, y $5{,}0\,\mathrm{mV/m}$ en la superficie.

::grafico{f="min(x,1/x)" segmenti="1,0,1,1" xmin=-0.3 xmax=4.6 ymin=-0.2 ymax=1.3 nomi="r,E" legenda=0 titolo="Módulo del campo eléctrico inducido en función de la distancia $r$ al eje, con $r$ en unidades del radio $a$ y $E$ en unidades de $\dfrac{a}{2} \left| \dfrac{dB}{dt} \right|$"}

:::dimostrazione
El sistema es invariante frente a rotaciones alrededor del eje y traslaciones a lo largo de este, por lo que las líneas del campo inducido son circunferencias coaxiales y el módulo $E$ depende solo de $r$. Se aplica la **ley de Faraday en forma integral** a la circunferencia de radio $r$, orientada de modo que la normal al círculo tenga el mismo sentido que $\vec{B}$. El campo $\vec{E}$ es tangente y tiene módulo constante a lo largo de la circunferencia, por lo que la circulación vale $2\pi r\,E$, salvo el signo. El flujo magnético es $\pi r^2 B$ si $r \leq a$, y $\pi a^2 B$ si $r \geq a$, ya que fuera del solenoide el campo es nulo. Al igualar los módulos se obtiene
$$
2\pi r\,E = \pi r^2 \left| \frac{dB}{dt} \right|
\quad \text{o} \quad
2\pi r\,E = \pi a^2 \left| \frac{dB}{dt} \right| ,
$$
de donde se deducen las dos expresiones de $E(r)$.
:::
::::

:::osservazione{#correnti-parassite titolo="Corrientes parásitas"}
En un bloque conductor que se mueve en un campo magnético o que se encuentra en un campo variable, el campo eléctrico inducido hace que circulen corrientes cerradas en el interior del material, denominadas **corrientes parásitas** o de Foucault. Por la ley de Lenz, estas se oponen a la causa que las genera, por lo que frenan el movimiento del conductor, y disipan energía por efecto Joule. El primer efecto se aprovecha en los frenos electromagnéticos y el segundo, en las placas de inducción. En los núcleos de los transformadores, las corrientes parásitas suponen un inconveniente y se reducen construyendo el núcleo con láminas aisladas entre sí.
:::

## Autoinducción e inductancia

:::definizione{#induttanza titolo="Inductancia"}
Un circuito por el que circula la corriente $i$ genera un campo magnético que, por la ley de Biot-Savart, es proporcional a $i$ en cada punto. Por tanto, el flujo de su propio campo concatenado con el circuito también es proporcional a $i$. La **inductancia** (o coeficiente de autoinducción) del circuito es la constante
$$
L = \frac{\Phi_B}{i} ,
$$
donde $\Phi_B$ es el flujo propio concatenado con el circuito. En el vacío, $L$ depende solo de la forma y de las dimensiones del circuito. La unidad de medida es el **henrio**, $1\,\mathrm{H} = 1\,\mathrm{Wb/A} = 1\,\mathrm{V \cdot s/A}$. Un componente diseñado para tener una inductancia apreciable, por lo general una bobina, se denomina inductor.
:::

::::teorema{#fem-autoindotta titolo="F.e.m. autoinducida"}
Si la corriente en un circuito rígido de inductancia $L$ varía con el tiempo, se genera en el circuito la f.e.m. autoinducida
$$
\mathcal{E}_L = -L\,\frac{di}{dt} .
$$
Por la ley de Lenz, la f.e.m. autoinducida se opone a la variación de la corriente. La inductancia es, por tanto, el análogo eléctrico de la masa, que se opone a la variación de la velocidad. Si la corriente en una bobina con $L = 0{,}20\,\mathrm{H}$ aumenta en $50\,\mathrm{A}$ por segundo, entre sus extremos se genera una f.e.m. de módulo $0{,}20 \cdot 50\,\mathrm{V} = 10\,\mathrm{V}$, de sentido opuesto al de la corriente.

:::dimostrazione
El flujo propio concatenado con el circuito es $\Phi_B = L i$, y $L$ es constante porque el circuito es rígido. Por la **ley de Faraday-Neumann-Lenz**
$$
\mathcal{E}_L = -\frac{d\Phi_B}{dt} = -\frac{d(L i)}{dt} = -L\,\frac{di}{dt} .
$$
:::
::::

:::richiamo{titolo="Campo magnético de un solenoide"}
En el interior de un solenoide rectilíneo de longitud infinita con $n$ espiras por unidad de longitud, por el que circula la corriente $i$, el campo magnético es uniforme, paralelo al eje y de módulo $B = \mu_0 n i$. En el exterior es nulo. Véase el tema de las fuentes del campo magnético.
:::

::::teorema{#induttanza-solenoide titolo="Inductancia de un solenoide"}
Un solenoide de longitud $\ell$, con $N$ espiras de área $A$, suficientemente largo en comparación con el radio de las espiras para que los efectos de borde sean despreciables, tiene una inductancia
$$
L = \frac{\mu_0 N^2 A}{\ell} = \mu_0 n^2 A \ell , \qquad n = \frac{N}{\ell} .
$$
La inductancia aumenta con el cuadrado del número de espiras, porque al duplicar $N$ se duplican tanto el campo como el número de espiras atravesadas por el flujo. Para un solenoide con $N = 400$, $\ell = 20\,\mathrm{cm}$ y espiras de radio $1{,}0\,\mathrm{cm}$ se tiene $L = \dfrac{4\pi \cdot 10^{-7} \cdot 400^2 \cdot \pi \cdot 0{,}010^2}{0{,}20}\,\mathrm{H} \approx 0{,}32\,\mathrm{mH}$.

:::dimostrazione
Con $n = \dfrac{N}{\ell}$ y corriente $i$, el campo en el interior es uniforme y vale $B = \mu_0 \dfrac{N}{\ell}\,i$. El flujo a través de una espira es $B A$, por lo que el flujo concatenado con las $N$ espiras es
$$
\Phi_B = N B A = \frac{\mu_0 N^2 A}{\ell}\,i .
$$
Por la definición de inductancia, $L = \dfrac{\Phi_B}{i} = \dfrac{\mu_0 N^2 A}{\ell}$.
:::
::::

## Circuito RL

:::osservazione{#maglia-con-induttore titolo="Ley de las mallas con un inductor"}
En un circuito con un inductor ideal, sin resistencia, la ley de las mallas se aplica considerando la f.e.m. autoinducida como un generador, es decir, igualando la suma de las f.e.m. a lo largo de la malla a la suma de las caídas de tensión $R i$. Por tanto, para una malla con un generador ideal $\mathcal{E}$, una resistencia $R$ y un inductor $L$ en serie se tiene
$$
\mathcal{E} - L\,\frac{di}{dt} = R\,i .
$$
De forma equivalente, entre los extremos del inductor hay una diferencia de potencial $L\,\dfrac{di}{dt}$ y una bobina real se representa mediante un inductor ideal en serie con su resistencia. Para las leyes de Kirchhoff, véase el tema de la corriente eléctrica y los circuitos de corriente continua.

::grafico{assi=0 curve="4+0.35*abs(sin(t)),2.2-0.35*t/pi,0,12.566" linee="0,0 0,1.4;-0.22,1.4 0.22,1.4;-0.45,1.6 0.45,1.6;0,1.6 0,3 1.2,3;1.2,3 1.9,3.4;2.0,3 2.4,3 2.5,3.2 2.7,2.8 2.9,3.2 3.1,2.8 3.3,3.2 3.5,2.8 3.6,3 4,3 4,2.2;4,0.8 4,0 0,0" punti="1.2,3,pieno;2.0,3,pieno" vettori="2.6,-0.3,1.4,-0.3,i" etichette="0.65,1.45,ℰ;-0.75,1.75,+;-0.75,1.2,−;3.0,3.55,R;4.85,1.5,L;1.55,3.7,T" xmin=-1.2 xmax=5.4 ymin=-0.7 ymax=4 uguale=1 titolo="Circuito RL. Al cerrar el interruptor $T$, la corriente aumenta gradualmente hasta el valor $\dfrac{\mathcal{E}}{R}$"}

:::

::::teorema{#circuito-rl-chiusura titolo="Cierre de un circuito RL"}
En un circuito formado por un generador ideal de f.e.m. $\mathcal{E}$ constante, una resistencia $R$ y un inductor $L$ en serie, se cierra el interruptor en el instante $t = 0$, cuando la corriente es nula. Entonces, para $t \geq 0$
$$
i(t) = \frac{\mathcal{E}}{R} \left( 1 - e^{-\frac{t}{\tau}} \right) , \qquad \tau = \frac{L}{R} .
$$
La magnitud $\tau$ es la **constante de tiempo** del circuito. En el instante del cierre, la corriente es nula y su derivada vale $\dfrac{\mathcal{E}}{L}$, porque la f.e.m. autoinducida compensa toda la f.e.m. del generador. Cuando $t \to +\infty$, la corriente tiende a $\dfrac{\mathcal{E}}{R}$, como en un circuito sin inductor. Con $\mathcal{E} = 6{,}0\,\mathrm{V}$, $R = 3{,}0\,\mathrm{\Omega}$ y $L = 0{,}12\,\mathrm{H}$ se tiene $\tau = 40\,\mathrm{ms}$, la corriente en régimen permanente es $2{,}0\,\mathrm{A}$ y al cabo de un tiempo $\tau$ la corriente vale $2{,}0 \cdot (1 - e^{-1})\,\mathrm{A} \approx 1{,}3\,\mathrm{A}$.

::grafico{f="1-exp(-x)+0*sqrt(x);exp(-x)+0*sqrt(x)" asintoti="y=1" segmenti="1,0,1,0.632;0,0.632,1,0.632" punti="1,0.632,pieno;1,0.368,pieno" xmin=-0.3 xmax=5.2 ymin=-0.2 ymax=1.35 nomi="t,i" legenda="\text{cierre: } 1 - e^{-\frac{t}{\tau}};\text{apertura: } e^{-\frac{t}{\tau}}" titolo="Corriente en el circuito RL en unidades de su valor en régimen permanente, con el tiempo en unidades de $\tau$. Al cabo de un tiempo $\tau$, la corriente ha alcanzado el $63\,\%$ del valor final en el cierre y se ha reducido al $37\,\%$ en la apertura"}

:::dimostrazione
Por la ley de las mallas con un inductor
$$
\mathcal{E} - L\,\frac{di}{dt} = R\,i
\quad\Longrightarrow\quad
\frac{di}{dt} + \frac{R}{L}\,i = \frac{\mathcal{E}}{L} .
$$
Es una ecuación lineal de primer orden con $a = \dfrac{R}{L}$ y $b = \dfrac{\mathcal{E}}{L}$, por lo que $\dfrac{b}{a} = \dfrac{\mathcal{E}}{R}$. Con la condición inicial $i(0) = 0$, la solución es
$$
i(t) = \frac{\mathcal{E}}{R} + \left( 0 - \frac{\mathcal{E}}{R} \right) e^{-\frac{R}{L} t} = \frac{\mathcal{E}}{R} \left( 1 - e^{-\frac{t}{\tau}} \right) .
$$
:::
::::

::::teorema{#circuito-rl-apertura titolo="Apertura de un circuito RL"}
En un circuito RL por el que circula la corriente de régimen permanente $I_0$, en el instante $t = 0$ se desconecta el generador mediante un conmutador y el inductor queda conectado a la resistencia $R$ en un circuito cerrado. Entonces, para $t \geq 0$
$$
i(t) = I_0\,e^{-\frac{t}{\tau}} , \qquad \tau = \frac{L}{R} .
$$
La corriente decrece gradualmente porque el inductor se opone a la variación de la corriente. El tiempo que tarda la corriente en reducirse a la mitad es $\tau \ln 2$. Con $L = 0{,}12\,\mathrm{H}$ y $R = 3{,}0\,\mathrm{\Omega}$, la corriente se reduce a la mitad en $40 \cdot 0{,}693\,\mathrm{ms} \approx 28\,\mathrm{ms}$.

:::dimostrazione
En la malla formada por el inductor y la resistencia, la única f.e.m. es la autoinducida, por lo que
$$
-L\,\frac{di}{dt} = R\,i
\quad\Longrightarrow\quad
\frac{di}{dt} + \frac{1}{\tau}\,i = 0 .
$$
Por la fórmula de resolución de las ecuaciones lineales de primer orden, con $b = 0$ e $i(0) = I_0$, la solución es $i(t) = I_0\,e^{-\frac{t}{\tau}}$.
:::
::::

:::osservazione{#costante-di-tempo-rl titolo="Significado de la constante de tiempo"}
La constante de tiempo $\tau = \dfrac{L}{R}$ se mide en segundos, ya que $1\,\mathrm{H/\Omega} = 1\,\mathrm{V \cdot s/A} \cdot 1\,\mathrm{A/V} = 1\,\mathrm{s}$. Al cabo de un tiempo $\tau$, la corriente de cierre ha alcanzado el $63\,\%$ de su valor en régimen permanente, ya que $1 - e^{-1} \approx 0{,}632$, y al cabo de $5\tau$ ha alcanzado más del $99\,\%$ de dicho valor. Por este motivo, una vez transcurridas varias constantes de tiempo, se considera que el circuito se encuentra en régimen permanente. Si se abre bruscamente un circuito con un inductor sin proporcionar a la corriente un camino alternativo, la corriente disminuye en un tiempo muy breve y la f.e.m. autoinducida $-L\,\dfrac{di}{dt}$ se hace muy grande. Este fenómeno da lugar a la chispa que se observa en los contactos de un interruptor.
:::

## Energía del campo magnético

::::teorema{#energia-induttore titolo="Energía almacenada en un inductor"}
Un inductor de inductancia $L$ por el que circula la corriente $I$ almacena la energía
$$
U = \frac{1}{2} L I^2 .
$$
La energía es el trabajo, representado por $W$ porque $L$ es la inductancia, que realiza el generador contra la f.e.m. autoinducida para que la corriente pase de $0$ a $I$. Cuando la corriente se anula, el inductor devuelve esa misma energía, que al abrir el circuito RL se disipa en la resistencia. Con $L = 0{,}12\,\mathrm{H}$ e $I = 2{,}0\,\mathrm{A}$ se tiene $U = \dfrac{1}{2} \cdot 0{,}12 \cdot 2{,}0^2\,\mathrm{J} = 0{,}24\,\mathrm{J}$.

:::dimostrazione
Se multiplican por $i$ ambos miembros de la ley de las mallas del circuito RL, $\mathcal{E} = R\,i + L\,\dfrac{di}{dt}$, y se obtiene
$$
\mathcal{E}\,i = R\,i^2 + L\,i\,\frac{di}{dt} = R\,i^2 + \frac{d}{dt} \left( \frac{1}{2} L i^2 \right) .
$$
La potencia $\mathcal{E}\,i$ suministrada por el generador es, por tanto, la suma de la potencia disipada por efecto Joule y de la rapidez con que aumenta la magnitud $\dfrac{1}{2} L i^2$. El trabajo realizado contra la f.e.m. autoinducida mientras la corriente pasa de $0$ a $I$ es
$$
W = \int L\,i\,\frac{di}{dt}\,dt = \int_0^I L\,i\,di = \frac{1}{2} L I^2 ,
$$
y este trabajo es la energía almacenada en el inductor.
:::
::::

::::teorema{#densita-energia-magnetica titolo="Densidad de energía del campo magnético"}
En una región del vacío en la que el campo magnético tiene módulo $B$, la energía magnética por unidad de volumen es
$$
u_B = \frac{B^2}{2 \mu_0} .
$$
Por tanto, la energía del inductor se encuentra en el campo magnético, distribuida en el espacio con densidad $u_B$. La fórmula, deducida para el solenoide, es válida para cualquier campo magnético, y la energía contenida en un volumen se obtiene integrando $u_B$. Un campo de $1{,}0\,\mathrm{T}$ tiene una densidad de energía $\dfrac{1}{2 \cdot 4\pi \cdot 10^{-7}}\,\mathrm{J/m^3} \approx 4{,}0 \cdot 10^5\,\mathrm{J/m^3}$. La fórmula análoga para el campo eléctrico, $u_E = \dfrac{1}{2} \varepsilon_0 E^2$, se encuentra en el tema de los conductores, los condensadores y los dieléctricos.

:::dimostrazione
Considérese un solenoide de longitud $\ell$, con $N$ espiras de área $A$, por el que circula la corriente $I$. Por el teorema de la **inductancia de un solenoide**, la energía vale
$$
U = \frac{1}{2} \frac{\mu_0 N^2 A}{\ell}\,I^2 = \frac{1}{2 \mu_0} \left( \mu_0 \frac{N}{\ell}\,I \right)^2 A \ell = \frac{B^2}{2 \mu_0}\,A \ell ,
$$
donde se ha utilizado $B = \mu_0 \dfrac{N}{\ell}\,I$. El campo es uniforme en el interior, en el volumen $A \ell$, y nulo en el exterior, por lo que la energía por unidad de volumen es $\dfrac{U}{A \ell} = \dfrac{B^2}{2 \mu_0}$.
:::
::::

## Inducción mutua

:::definizione{#mutua-induttanza titolo="Inductancia mutua"}
Sean dos circuitos rígidos y en reposo. El flujo $\Phi_{21}$ del campo generado por la corriente $i_1$ del primer circuito y concatenado con el segundo es proporcional a $i_1$, y la constante de proporcionalidad $M$ es la **inductancia mutua** de ambos circuitos,
$$
\Phi_{21} = M\,i_1 , \qquad \mathcal{E}_2 = -M\,\frac{di_1}{dt} .
$$
La segunda fórmula se deduce de la ley de Faraday-Neumann-Lenz e indica que una corriente variable en un circuito induce una f.e.m. en el otro. Se cumple la propiedad de reciprocidad, que aquí se admite sin demostración, según la cual el flujo concatenado con el primer circuito debido a la corriente $i_2$ del segundo es $M\,i_2$, con la *misma* constante $M$. La inductancia mutua se mide en henrios y depende de la forma de los circuitos y de su posición relativa. En este principio se basa el funcionamiento del transformador, que se estudia en el tema de las oscilaciones eléctricas y los circuitos de corriente alterna.
:::

::::teorema{#mutua-induttanza-solenoidi titolo="Inductancia mutua de dos solenoides coaxiales"}
Un solenoide largo, con $n_1$ espiras por unidad de longitud, contiene en su interior, lejos de los extremos, una bobina coaxial de $N_2$ espiras de área $A_2$. La inductancia mutua es
$$
M = \mu_0\,n_1 N_2 A_2 .
$$
Con $n_1 = 2000$ espiras por metro, $N_2 = 50$ y espiras interiores de radio $1{,}0\,\mathrm{cm}$, se tiene $M = 4\pi \cdot 10^{-7} \cdot 2000 \cdot 50 \cdot \pi \cdot 0{,}010^2\,\mathrm{H} \approx 3{,}9 \cdot 10^{-5}\,\mathrm{H}$. Si la corriente en el solenoide exterior varía en $100\,\mathrm{A}$ por segundo, en la bobina interior se induce una f.e.m. de aproximadamente $3{,}9\,\mathrm{mV}$.

:::dimostrazione
La corriente $i_1$ genera en el interior del solenoide exterior el campo uniforme $B_1 = \mu_0 n_1 i_1$, paralelo al eje. El flujo a través de cada espira de la bobina interior es $B_1 A_2$, por lo que el flujo concatenado con la bobina es
$$
\Phi_{21} = N_2 B_1 A_2 = \mu_0 n_1 N_2 A_2\,i_1 ,
$$
y por la definición de inductancia mutua, $M = \mu_0 n_1 N_2 A_2$.
:::
::::
