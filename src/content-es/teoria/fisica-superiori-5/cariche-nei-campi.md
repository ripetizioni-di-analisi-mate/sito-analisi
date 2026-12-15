---
titolo: "Movimiento de las cargas en los campos eléctrico y magnético"
sommario: "Cómo se mueve una partícula cargada en un campo eléctrico uniforme y en un campo magnético uniforme (aceleración, desviación parabólica, movimiento circular y helicoidal) y cómo se usan estos movimientos en el selector de velocidades, el experimento de Thomson, el espectrómetro de masas, el ciclotrón y el efecto Hall."
---

## Movimiento en un campo eléctrico uniforme

:::richiamo{titolo="Campo eléctrico entre dos placas"}
Entre dos placas planas y paralelas, separadas por una distancia $d$ y con una diferencia de potencial $\Delta V$, el campo eléctrico es uniforme, perpendicular a las placas, dirigido desde la placa positiva hacia la negativa y de módulo $E = \dfrac{\Delta V}{d}$. Una carga $q$ en el campo experimenta la fuerza $\vec{F} = q\,\vec{E}$ y, cuando pasa de una placa a la otra, el campo realiza sobre ella el trabajo $W = q\,\Delta V$. El trabajo se representa con $W$.
:::

:::richiamo{titolo="Teorema de la energía cinética"}
El trabajo total de las fuerzas que actúan sobre un cuerpo de masa $m$ es igual a la variación de su energía cinética $K = \dfrac{1}{2} m v^2$.
:::

::::teorema{#accelerazione-tra-armature titolo="Partícula acelerada entre dos placas"}
Una partícula de masa $m$ y carga $q$ parte del reposo cerca de una placa y atraviesa la diferencia de potencial $\Delta V$ en el sentido en el que el campo eléctrico la acelera. Si la única fuerza es la eléctrica, la partícula describe un movimiento rectilíneo uniformemente acelerado, con aceleración y velocidad final
$$
a = \frac{|q|\,E}{m} = \frac{|q|\,\Delta V}{m\,d} ,
\qquad
v = \sqrt{\frac{2\,|q|\,\Delta V}{m}} .
$$
Las placas con un pequeño orificio sirven para producir haces de partículas de velocidad conocida, como en el tubo de rayos catódicos. Un electrón acelerado desde el reposo con $\Delta V = 100\,\mathrm{V}$ alcanza la velocidad
$$
v = \sqrt{\frac{2 \cdot 1{,}60 \cdot 10^{-19} \cdot 100}{9{,}11 \cdot 10^{-31}}}\,\mathrm{m/s} \approx 5{,}9 \cdot 10^6\,\mathrm{m/s} ,
$$
que es aproximadamente el $2\,\%$ de la velocidad de la luz.

::grafico{assi=0 uguale=1 linee="0,-1.5 0,1.5;3,-1.5 3,-0.15;3,0.15 3,1.5" vettori="0.6,1.0,2.4,1.0,E;0.6,-1.0,2.4,-1.0,E;0.3,0,1.3,0,F;3.2,0,4.4,0,v" punti="0.3,0,pieno" etichette="-0.45,1.1,+;-0.45,0.1,+;-0.45,-0.9,+;3.2,1.1,−;3.2,-0.9,−;0.15,-0.45,+q" xmin=-0.8 xmax=4.8 ymin=-1.8 ymax=1.8 titolo="Una carga positiva que se suelta en reposo cerca de la placa positiva experimenta la fuerza $q\vec{E}$, acelera hacia la placa negativa y sale por el orificio con velocidad $v = \sqrt{\dfrac{2\,|q|\,\Delta V}{m}}$"}

:::dimostrazione
La fuerza eléctrica $q\,\vec{E}$ es constante porque el campo es uniforme, por lo que, según la segunda ley de la dinámica, la aceleración es constante y vale $a = \dfrac{|q|\,E}{m}$. La partícula parte del reposo y la fuerza tiene la dirección del campo, de modo que el movimiento es rectilíneo uniformemente acelerado. Al sustituir $E = \dfrac{\Delta V}{d}$ se obtiene la primera fórmula.

Para hallar la velocidad final se usa el teorema de la energía cinética. El campo realiza el trabajo $W = |q|\,\Delta V$ y la energía cinética inicial es nula, por lo que
$$
|q|\,\Delta V = \frac{1}{2} m v^2
\quad\Longrightarrow\quad
v^2 = \frac{2\,|q|\,\Delta V}{m}
\quad\Longrightarrow\quad
v = \sqrt{\frac{2\,|q|\,\Delta V}{m}} .
$$
:::
::::

:::definizione{#elettronvolt titolo="Electronvoltio"}
El **electronvoltio** es la energía que adquiere una partícula de carga $e$ al atravesar una diferencia de potencial de $1\,\mathrm{V}$.
$$
1\,\mathrm{eV} = 1{,}60 \cdot 10^{-19}\,\mathrm{C} \cdot 1\,\mathrm{V} = 1{,}60 \cdot 10^{-19}\,\mathrm{J} .
$$
También se usan los múltiplos $1\,\mathrm{keV} = 10^3\,\mathrm{eV}$ y $1\,\mathrm{MeV} = 10^6\,\mathrm{eV}$. Las energías de las partículas se expresan con números muy pequeños en julios y con números más manejables en electronvoltios. Además, una partícula de carga $e$, acelerada desde el reposo con $\Delta V$ voltios, tiene una energía cinética de $\Delta V$ electronvoltios. Por ejemplo, un protón acelerado por $5{,}0\,\mathrm{kV}$ tiene $K = 5{,}0\,\mathrm{keV} = 5{,}0 \cdot 10^3 \cdot 1{,}60 \cdot 10^{-19}\,\mathrm{J} = 8{,}0 \cdot 10^{-16}\,\mathrm{J}$, mientras que una partícula alfa, de carga $2e$, acelerada por la misma diferencia de potencial tiene $K = 10\,\mathrm{keV}$.
:::

:::osservazione{#peso-trascurabile titolo="Peso despreciable y velocidades pequeñas en comparación con c"}
En todo el tema se desprecia el peso de las partículas. Para un electrón en un campo de $6{,}0 \cdot 10^3\,\mathrm{V/m}$, la fuerza eléctrica vale $e E = 1{,}60 \cdot 10^{-19} \cdot 6{,}0 \cdot 10^3\,\mathrm{N} = 9{,}6 \cdot 10^{-16}\,\mathrm{N}$, mientras que el peso vale $m_e\,g = 9{,}11 \cdot 10^{-31} \cdot 9{,}8\,\mathrm{N} \approx 8{,}9 \cdot 10^{-30}\,\mathrm{N}$, unas $10^{14}$ veces menos. También se supone que las velocidades son pequeñas en comparación con $c = 3{,}00 \cdot 10^8\,\mathrm{m/s}$, de modo que sean válidas las leyes de la mecánica clásica. Cuando $v$ supera unas décimas de $c$ se necesitan las fórmulas de la relatividad, que se estudian en el tema de dinámica y energía en la relatividad especial.
:::

## Desviación en un campo eléctrico

::::teorema{#deflessione-campo-elettrico titolo="Desviación en un campo eléctrico uniforme"}
Una partícula de masa $m$ y carga $q$ entra con velocidad $v_0$ entre dos placas de longitud $L$, paralelamente a las placas, es decir, perpendicularmente al campo uniforme $\vec{E}$. Se elige el eje $x$ en la dirección de $\vec{v}_0$ y el eje $y$ en la dirección de la fuerza eléctrica. Entonces la partícula describe un arco de **parábola** de ecuación
$$
y = \frac{|q|\,E}{2 m v_0^2}\, x^2 ,
$$
y a la salida de las placas, para $x = L$, se ha desplazado $y_L$ y su velocidad forma con la dirección inicial un ángulo $\theta$, con
$$
y_L = \frac{|q|\,E\,L^2}{2 m v_0^2} ,
\qquad
\tan\theta = \frac{|q|\,E\,L}{m v_0^2} .
$$
Es el mismo movimiento que el de un proyectil lanzado horizontalmente, con la fuerza eléctrica en lugar del peso. Un electrón entra con $v_0 = 2{,}0 \cdot 10^7\,\mathrm{m/s}$ entre placas de longitud $5{,}0\,\mathrm{cm}$, separadas por una distancia $1{,}5\,\mathrm{cm}$, con $\Delta V = 90\,\mathrm{V}$. El campo vale $E = \dfrac{90}{0{,}015}\,\mathrm{V/m} = 6{,}0 \cdot 10^3\,\mathrm{V/m}$ y, por tanto,
$$
y_L = \frac{1{,}60 \cdot 10^{-19} \cdot 6{,}0 \cdot 10^3 \cdot (0{,}050)^2}{2 \cdot 9{,}11 \cdot 10^{-31} \cdot (2{,}0 \cdot 10^7)^2}\,\mathrm{m} \approx 3{,}3 \cdot 10^{-3}\,\mathrm{m} ,
\qquad
\tan\theta \approx 0{,}13 ,
$$
es decir, $\theta \approx 7{,}5^\circ$. El desplazamiento de $3{,}3\,\mathrm{mm}$ es menor que la mitad de la distancia entre las placas, por lo que el electrón, que ha entrado a medio camino entre ellas, sale sin chocar con ellas.

::grafico{assi=0 uguale=1 linee="0,1 4,1;0,-1 4,-1;-1.4,0 0,0;7,-1.4 7,2.2" curve="t,0.0375*t^2,0,4;4+t,0.6+0.3*t,0,3" legenda=0 vettori="0,0,1,0,v₀;1.5,-0.25,1.5,-0.85,E;3,-0.25,3,-0.85;2.2,0.18,2.2,0.85,F" segmenti="0,0,7,0;4,0,4,0.6" punti="0,0,pieno" etichette="0.5,1.15,+;1.5,1.15,+;2.5,1.15,+;3.5,1.15,+;0.5,-1.4,−;1.5,-1.4,−;2.5,-1.4,−;3.5,-1.4,−;4.15,0.25,yₗ;1.9,-1.75,L;7.2,1.6,pantalla;-0.6,0.3,e⁻" xmin=-1.6 xmax=8.2 ymin=-2 ymax=2.4 titolo="Un electrón entra entre las placas con velocidad $\vec{v}_0$ perpendicular a $\vec{E}$. La fuerza es opuesta al campo, la trayectoria es un arco de parábola y, después de las placas, el movimiento continúa en línea recta hasta la pantalla"}

:::dimostrazione
La fuerza eléctrica tiene módulo constante $|q|\,E$ y se dirige a lo largo del eje $y$. A lo largo del eje $x$ no actúa ninguna fuerza, por lo que el movimiento a lo largo de $x$ es rectilíneo uniforme.
$$
x = v_0\, t .
$$
A lo largo del eje $y$, la aceleración es constante, $a = \dfrac{|q|\,E}{m}$, y la velocidad inicial es nula, por lo que el movimiento a lo largo de $y$ es uniformemente acelerado.
$$
y = \frac{1}{2}\, a\, t^2 = \frac{|q|\,E}{2m}\, t^2 ,
\qquad
v_y = a\, t = \frac{|q|\,E}{m}\, t .
$$
De la primera ecuación se obtiene $t = \dfrac{x}{v_0}$. Al sustituir en la segunda se obtiene $y = \dfrac{|q|\,E}{2 m v_0^2}\, x^2$, que es la ecuación de una parábola con vértice en el punto de entrada.

La partícula sale de las placas en el instante $t_L = \dfrac{L}{v_0}$. Al sustituir $x = L$ en la ecuación de la parábola se obtiene $y_L$. En ese instante, la componente de la velocidad a lo largo de $y$ es $v_y = \dfrac{|q|\,E\,L}{m v_0}$, mientras que la componente a lo largo de $x$ sigue siendo $v_0$, por lo que
$$
\tan\theta = \frac{v_y}{v_0} = \frac{|q|\,E\,L}{m v_0^2} .
$$
:::
::::

:::osservazione{#moto-dopo-le-armature titolo="El movimiento después de las placas y la pantalla"}
Fuera de las placas, el campo es nulo, por lo que la partícula continúa con movimiento rectilíneo uniforme en la dirección que tenía a la salida. En una pantalla situada a una distancia $D$ del extremo de las placas, el desplazamiento total es, por tanto,
$$
Y = y_L + D \tan\theta .
$$
En el ejemplo del electrón, con $D = 20\,\mathrm{cm}$, se tiene $Y \approx 3{,}3 \cdot 10^{-3}\,\mathrm{m} + 0{,}20 \cdot 0{,}132\,\mathrm{m} \approx 3{,}0 \cdot 10^{-2}\,\mathrm{m}$. El desplazamiento en la pantalla es proporcional a $E$ y, por tanto, a la tensión entre las placas. En este principio se basaban los osciloscopios de rayos catódicos, en los que el punto luminoso de la pantalla seguía la tensión que se quería medir.
:::

## Movimiento en un campo magnético uniforme

:::richiamo{titolo="Fuerza de Lorentz"}
Una carga $q$ que se mueve con velocidad $\vec{v}$ en un campo magnético $\vec{B}$ experimenta la fuerza $\vec{F} = q\,\vec{v} \times \vec{B}$, de módulo $F = |q|\,v B \sin\varphi$, donde $\varphi$ es el ángulo entre $\vec{v}$ y $\vec{B}$. La fuerza es perpendicular a $\vec{v}$ y a $\vec{B}$, con el sentido dado por la regla de la mano derecha para una carga positiva y el sentido opuesto para una carga negativa. Su trabajo es nulo, por lo que, si solo actúa la fuerza de Lorentz, el módulo de la velocidad permanece constante. Véase el tema sobre el campo magnético y la fuerza de Lorentz.
:::

:::osservazione{#velocita-parallela titolo="Velocidad paralela al campo"}
Si la velocidad es paralela o antiparalela a $\vec{B}$, el ángulo $\varphi$ vale $0$ o $180^\circ$ y $\sin\varphi = 0$. Por tanto, la fuerza de Lorentz es nula y la partícula continúa con movimiento rectilíneo uniforme, como si no hubiera campo. Un protón que se mueve a lo largo de las líneas de un campo uniforme de $0{,}50\,\mathrm{T}$ con $v = 1{,}0 \cdot 10^6\,\mathrm{m/s}$ mantiene esta velocidad, tanto en dirección como en módulo.
:::

:::richiamo{titolo="Movimiento circular uniforme"}
Un cuerpo de masa $m$ que recorre una circunferencia de radio $r$ con una velocidad de módulo constante $v$ tiene una aceleración centrípeta de módulo $\dfrac{v^2}{r}$, dirigida hacia el centro, y un período $T = \dfrac{2\pi r}{v}$. Si sobre un cuerpo actúa una fuerza de módulo constante, siempre perpendicular a la velocidad y contenida en un plano, el cuerpo describe un movimiento circular uniforme en ese plano.
:::

::::teorema{#moto-circolare-campo-magnetico titolo="Movimiento circular en un campo magnético uniforme"}
Una partícula de masa $m$ y carga $q$ entra con velocidad $\vec{v}$ en un campo magnético uniforme $\vec{B}$, con $\vec{v}$ perpendicular a $\vec{B}$, y sobre ella actúa solo la fuerza de Lorentz. Entonces la partícula describe un movimiento circular uniforme en un plano perpendicular a $\vec{B}$, a lo largo de una circunferencia de radio
$$
r = \frac{m v}{|q|\,B} .
$$
El radio es proporcional a la velocidad y a la masa e inversamente proporcional al valor absoluto de la carga y al campo. Para un electrón con $v = 1{,}0 \cdot 10^7\,\mathrm{m/s}$ en un campo de $2{,}0 \cdot 10^{-3}\,\mathrm{T}$ se tiene
$$
r = \frac{9{,}11 \cdot 10^{-31} \cdot 1{,}0 \cdot 10^7}{1{,}60 \cdot 10^{-19} \cdot 2{,}0 \cdot 10^{-3}}\,\mathrm{m} \approx 2{,}8 \cdot 10^{-2}\,\mathrm{m} .
$$

::grafico{assi=0 uguale=1 curve="2*cos(t),2*sin(t),0,6.29" legenda=0 vettori="0,-2,-1.4,-2,v;0,-2,0,-0.9,F;-1.73,1,-1.48,1.43" segmenti="0,0,1.414,1.414" punti="0,-2,pieno;0,0,pieno,C" etichette="0.3,-2.45,+q;0.85,0.5,r;-3.17,-3.17,⊙;-3.17,-1.67,⊙;-3.17,-0.17,⊙;-3.17,1.33,⊙;-3.17,2.53,⊙;-1.67,-0.17,⊙;-1.67,2.53,⊙;-0.17,-3.17,⊙;-0.17,1.33,⊙;-0.17,2.53,⊙;1.33,-3.17,⊙;1.33,-0.17,⊙;1.33,2.53,⊙;2.83,-3.17,⊙;2.83,-1.67,⊙;2.83,-0.17,⊙;2.83,1.33,⊙;2.83,2.53,⊙" xmin=-3.6 xmax=3.6 ymin=-3.5 ymax=3 titolo="Una carga positiva en un campo uniforme saliente del papel ($\odot$) recorre una circunferencia de radio $r = \dfrac{mv}{|q|\,B}$ en sentido horario. La fuerza de Lorentz está siempre dirigida hacia el centro $C$"}

:::dimostrazione
La fuerza de Lorentz es perpendicular a $\vec{B}$, por lo que no tiene componente en la dirección del campo. La velocidad inicial no tiene componente a lo largo de $\vec{B}$, de modo que esta componente sigue siendo nula y la partícula se mueve en el plano perpendicular a $\vec{B}$.

El trabajo de la fuerza de Lorentz es nulo, por lo que el módulo $v$ de la velocidad permanece constante. En todo instante, $\vec{v}$ es perpendicular a $\vec{B}$, de modo que $\sin\varphi = 1$ y la fuerza tiene módulo constante $|q|\,vB$. Además, la fuerza es siempre perpendicular a la velocidad. Según lo recordado sobre el movimiento circular uniforme, la partícula recorre entonces una circunferencia y la fuerza de Lorentz es la fuerza centrípeta. Por la segunda ley de la dinámica,
$$
|q|\,v B = m\,\frac{v^2}{r} .
$$
Se dividen ambos miembros por $v$ y se despeja $r$.
$$
|q|\,B = \frac{m v}{r}
\quad\Longrightarrow\quad
r = \frac{m v}{|q|\,B} .
$$
:::
::::

::::teorema{#periodo-frequenza-ciclotrone titolo="Período y frecuencia del movimiento circular"}
En las condiciones del movimiento circular en un campo magnético uniforme, el período y la frecuencia del movimiento son
$$
T = \frac{2\pi m}{|q|\,B} ,
\qquad
f = \frac{1}{T} = \frac{|q|\,B}{2\pi m} .
$$
La frecuencia $f$ se denomina **frecuencia de ciclotrón**. El período y la frecuencia dependen solo de la partícula y del campo, y *no* dependen de la velocidad. Una partícula más rápida recorre una circunferencia mayor, pero tarda el mismo tiempo en dar una vuelta. En esta propiedad se basa el ciclotrón. Para el electrón del ejemplo anterior,
$$
T = \frac{2\pi \cdot 9{,}11 \cdot 10^{-31}}{1{,}60 \cdot 10^{-19} \cdot 2{,}0 \cdot 10^{-3}}\,\mathrm{s} \approx 1{,}8 \cdot 10^{-8}\,\mathrm{s} ,
\qquad
f \approx 5{,}6 \cdot 10^7\,\mathrm{Hz} .
$$

:::dimostrazione
El movimiento es circular uniforme, por lo que el período es el tiempo necesario para recorrer la circunferencia, $T = \dfrac{2\pi r}{v}$. Se sustituye el radio $r = \dfrac{m v}{|q|\,B}$.
$$
T = \frac{2\pi}{v} \cdot \frac{m v}{|q|\,B} = \frac{2\pi m}{|q|\,B} .
$$
La velocidad $v$ aparece en el numerador y en el denominador y se simplifica. La frecuencia es el inverso del período.
:::
::::

:::osservazione{#verso-di-rotazione titolo="Sentido de rotación"}
El sentido de rotación se determina aplicando la regla de la mano derecha en un punto de la trayectoria, con la condición de que la fuerza esté dirigida hacia el centro. Al mirar el papel se obtienen los siguientes sentidos de giro.

- En un campo **entrante** ($\otimes$), una carga positiva gira en sentido antihorario y una carga negativa en sentido horario.
- En un campo **saliente** ($\odot$), una carga positiva gira en sentido horario y una carga negativa en sentido antihorario.

En la figura del movimiento circular, la carga positiva se mueve hacia la izquierda en el punto más bajo. Con el pulgar de la mano derecha a lo largo de $\vec{v}$ y los demás dedos hacia el observador, a lo largo de $\vec{B}$, la palma está orientada hacia el centro, por lo que la carga gira en sentido horario. Un electrón en la misma posición y con la misma velocidad experimentaría una fuerza hacia abajo y giraría en sentido antihorario.
:::

:::esempio{#raggio-ed-energia titolo="Radio de la trayectoria de una partícula acelerada"}
A menudo, la partícula entra en el campo magnético después de haber sido acelerada desde el reposo por la diferencia de potencial $\Delta V$. La velocidad es entonces $v = \sqrt{\dfrac{2\,|q|\,\Delta V}{m}}$ y, al sustituir en la fórmula del radio, se obtiene
$$
r = \frac{m}{|q|\,B}\sqrt{\frac{2\,|q|\,\Delta V}{m}} = \frac{1}{B}\sqrt{\frac{2 m\,\Delta V}{|q|}} ,
$$
donde, en el último paso, se han introducido $m$ y $|q|$ bajo la raíz como $m^2$ y $q^2$. Un electrón acelerado por $100\,\mathrm{V}$ en un campo de $1{,}0 \cdot 10^{-3}\,\mathrm{T}$ recorre una circunferencia de radio
$$
r = \frac{1}{1{,}0 \cdot 10^{-3}}\sqrt{\frac{2 \cdot 9{,}11 \cdot 10^{-31} \cdot 100}{1{,}60 \cdot 10^{-19}}}\,\mathrm{m} \approx 3{,}4 \cdot 10^{-2}\,\mathrm{m} .
$$
:::

## Movimiento helicoidal

::::teorema{#moto-elicoidale titolo="Movimiento helicoidal"}
Una partícula de masa $m$ y carga $q$ entra en un campo magnético uniforme $\vec{B}$ con velocidad $\vec{v}$ que forma con $\vec{B}$ un ángulo $\varphi$ distinto de $0$ y de $180^\circ$, y sobre ella actúa solo la fuerza de Lorentz. Se descompone la velocidad en las componentes paralela y perpendicular al campo,
$$
v_\parallel = v \cos\varphi ,
\qquad
v_\perp = v \sin\varphi .
$$
Entonces la partícula describe una **hélice** de eje paralelo a $\vec{B}$, con radio $r$, período $T$ y paso $p$ dados por
$$
r = \frac{m v_\perp}{|q|\,B} ,
\qquad
T = \frac{2\pi m}{|q|\,B} ,
\qquad
p = v_\parallel\, T = \frac{2\pi m\, v_\parallel}{|q|\,B} .
$$
El **paso** de la hélice es la distancia recorrida a lo largo del eje durante una vuelta. Para un protón con $v = 2{,}0 \cdot 10^6\,\mathrm{m/s}$ que forma un ángulo de $60^\circ$ con un campo de $0{,}20\,\mathrm{T}$ se tiene $v_\perp = 1{,}73 \cdot 10^6\,\mathrm{m/s}$ y $v_\parallel = 1{,}0 \cdot 10^6\,\mathrm{m/s}$, por lo que
$$
r = \frac{1{,}67 \cdot 10^{-27} \cdot 1{,}73 \cdot 10^6}{1{,}60 \cdot 10^{-19} \cdot 0{,}20}\,\mathrm{m} \approx 9{,}0\,\mathrm{cm} ,
\qquad
T \approx 3{,}3 \cdot 10^{-7}\,\mathrm{s} ,
\qquad
p \approx 33\,\mathrm{cm} .
$$

::grafico{assi=0 uguale=1 linee="0.000,1.000 0.129,0.991 0.256,0.966 0.380,0.924 0.500,0.866 0.614,0.793 0.720,0.707 0.818,0.609 0.906,0.500 0.984,0.383 1.051,0.259 1.107,0.131 1.150,0.000 1.182,-0.131 1.201,-0.259 1.209,-0.383 1.206,-0.500 1.193,-0.609 1.170,-0.707 1.139,-0.793 1.100,-0.866 1.055,-0.924 1.006,-0.966 0.954,-0.991 0.900,-1.000 0.846,-0.991 0.794,-0.966 0.745,-0.924 0.700,-0.866 0.661,-0.793 0.630,-0.707 0.607,-0.609 0.594,-0.500 0.591,-0.383 0.599,-0.259 0.618,-0.131 0.650,-0.000 0.693,0.131 0.749,0.259 0.816,0.383 0.894,0.500 0.982,0.609 1.080,0.707 1.186,0.793 1.300,0.866 1.420,0.924 1.544,0.966 1.671,0.991 1.800,1.000 1.929,0.991 2.056,0.966 2.180,0.924 2.300,0.866 2.414,0.793 2.520,0.707 2.618,0.609 2.706,0.500 2.784,0.383 2.851,0.259 2.907,0.131 2.950,0.000 2.982,-0.131 3.001,-0.259 3.009,-0.383 3.006,-0.500 2.993,-0.609 2.970,-0.707 2.939,-0.793 2.900,-0.866 2.855,-0.924 2.806,-0.966 2.754,-0.991 2.700,-1.000 2.646,-0.991 2.594,-0.966 2.545,-0.924 2.500,-0.866 2.461,-0.793 2.430,-0.707 2.407,-0.609 2.394,-0.500 2.391,-0.383 2.399,-0.259 2.418,-0.131 2.450,-0.000 2.493,0.131 2.549,0.259 2.616,0.383 2.694,0.500 2.782,0.609 2.880,0.707 2.986,0.793 3.100,0.866 3.220,0.924 3.344,0.966 3.471,0.991 3.600,1.000 3.729,0.991 3.856,0.966 3.980,0.924 4.100,0.866 4.214,0.793 4.320,0.707 4.418,0.609 4.506,0.500 4.584,0.383 4.651,0.259 4.707,0.131 4.750,0.000 4.782,-0.131 4.801,-0.259 4.809,-0.383 4.806,-0.500 4.793,-0.609 4.770,-0.707 4.739,-0.793 4.700,-0.866 4.655,-0.924 4.606,-0.966 4.554,-0.991 4.500,-1.000 4.446,-0.991 4.394,-0.966 4.345,-0.924 4.300,-0.866 4.261,-0.793 4.230,-0.707 4.207,-0.609 4.194,-0.500 4.191,-0.383 4.199,-0.259 4.218,-0.131 4.250,0.000 4.293,0.131 4.349,0.259 4.416,0.383 4.494,0.500 4.582,0.609 4.680,0.707 4.786,0.793 4.900,0.866 5.020,0.924 5.144,0.966 5.271,0.991 5.400,1.000" segmenti="-0.6,0,6.4,0;0,1.3,1.8,1.3;0.9,0,0.9,-1" vettori="3.4,1.9,5.4,1.9,B" etichette="0.75,1.45,p;1.05,-0.55,r" xmin=-1 xmax=6.6 ymin=-1.6 ymax=2.4 titolo="Con la velocidad oblicua con respecto a $\vec{B}$, la partícula describe una hélice de eje paralelo al campo, radio $r = \dfrac{m v_\perp}{|q|\,B}$ y paso $p = v_\parallel\, T$"}

:::dimostrazione
La idea es estudiar por separado el movimiento a lo largo del campo y el movimiento en el plano perpendicular al campo. La velocidad es la suma $\vec{v} = \vec{v}_\parallel + \vec{v}_\perp$, por lo que la fuerza de Lorentz es
$$
\vec{F} = q\,\vec{v}_\parallel \times \vec{B} + q\,\vec{v}_\perp \times \vec{B} = q\,\vec{v}_\perp \times \vec{B} ,
$$
porque $\vec{v}_\parallel$ es paralela a $\vec{B}$ y su producto vectorial con $\vec{B}$ es nulo.

- La fuerza es perpendicular a $\vec{B}$, por lo que la aceleración en la dirección del campo es nula. Por tanto, $v_\parallel$ permanece constante y el movimiento a lo largo del eje es rectilíneo uniforme.
- El módulo $v$ de la velocidad permanece constante porque el trabajo de la fuerza de Lorentz es nulo y también $v_\parallel$ es constante. Como $v_\perp^2 = v^2 - v_\parallel^2$, también $v_\perp$ es constante. Por tanto, en el plano perpendicular al campo, el movimiento es el de una partícula con velocidad $v_\perp$ perpendicular a $\vec{B}$, es decir, un movimiento circular uniforme de radio $\dfrac{m v_\perp}{|q|\,B}$ y período $\dfrac{2\pi m}{|q|\,B}$.

Un movimiento circular uniforme en el plano perpendicular a $\vec{B}$, combinado con un movimiento rectilíneo uniforme a lo largo de $\vec{B}$, da lugar a un movimiento helicoidal. En un período $T$, la partícula avanza a lo largo del eje una distancia $v_\parallel\,T$, que es el paso.
:::
::::

:::osservazione{#fasce-van-allen-aurore titolo="Cinturones de Van Allen y auroras polares"}
Las partículas cargadas que llegan del Sol, sobre todo electrones y protones, entran en el campo magnético terrestre con velocidades oblicuas con respecto a las líneas de campo y, por tanto, describen hélices alrededor de ellas. Para un electrón de $1{,}0\,\mathrm{keV}$, con $v \approx 1{,}9 \cdot 10^7\,\mathrm{m/s}$, en un campo de $5{,}0 \cdot 10^{-5}\,\mathrm{T}$, el radio es como máximo
$$
r = \frac{m_e v}{e B} = \frac{9{,}11 \cdot 10^{-31} \cdot 1{,}87 \cdot 10^7}{1{,}60 \cdot 10^{-19} \cdot 5{,}0 \cdot 10^{-5}}\,\mathrm{m} \approx 2{,}1\,\mathrm{m} ,
$$
muy pequeño en comparación con las dimensiones de la Tierra, por lo que el electrón sigue de cerca la línea de campo. Una parte de las partículas queda atrapada en los **cinturones de Van Allen**, dos regiones con forma de anillo alrededor de la Tierra, y en ellas se mueve en hélice de un lado a otro entre las zonas próximas a los polos, donde el campo es más intenso. Otras partículas siguen las líneas de campo que descienden hacia las regiones polares y llegan a la alta atmósfera, donde chocan con los átomos de oxígeno y nitrógeno y los excitan. Los átomos emiten luz y se observan las **auroras polares**.
:::

## Selector de velocidades

::::teorema{#selettore-di-velocita titolo="Selector de velocidades"}
En una región hay un campo eléctrico uniforme $\vec{E}$ y un campo magnético uniforme $\vec{B}$, perpendiculares entre sí (**campos cruzados**). Una partícula cargada entra en ella con velocidad $\vec{v}$ perpendicular a ambos campos, en el sentido en el que la fuerza eléctrica y la fuerza de Lorentz son opuestas. Entonces la partícula atraviesa la región en línea recta, sin desviarse, si y solo si
$$
v = \frac{E}{B} .
$$
Una rendija a la salida deja pasar únicamente las partículas con velocidad $\dfrac{E}{B}$, sean cuales sean su masa y su carga. Con placas separadas por una distancia $1{,}5\,\mathrm{cm}$ y con $\Delta V = 300\,\mathrm{V}$, el campo eléctrico es $E = \dfrac{300}{0{,}015}\,\mathrm{V/m} = 2{,}0 \cdot 10^4\,\mathrm{V/m}$. Con $B = 0{,}050\,\mathrm{T}$ pasan las partículas con
$$
v = \frac{2{,}0 \cdot 10^4}{0{,}050}\,\mathrm{m/s} = 4{,}0 \cdot 10^5\,\mathrm{m/s} .
$$

::grafico{assi=0 uguale=1 linee="0,1.2 6,1.2;0,-1.2 6,-1.2;7,-1.5 7,-0.15;7,0.15 7,1.5" curve="t,0.03*t^2,0,6;t,-0.03*t^2,0,6" legenda=0 segmenti="-1.4,0,8,0" vettori="-1.2,0,0,0,v;3,0,3,0.9,qvB;3,0,3,-0.9,qE" punti="3,0,pieno" etichette="0.6,1.4,+;1.8,1.4,+;3,1.4,+;4.2,1.4,+;5.4,1.4,+;0.6,-1.7,−;1.8,-1.7,−;3,-1.7,−;4.2,-1.7,−;5.4,-1.7,−;0.63,0.48,⊗;0.63,-0.82,⊗;1.73,0.48,⊗;1.73,-0.82,⊗;5.23,0.18,⊗;5.23,-0.52,⊗;7.2,1.2,rendija" xmin=-1.6 xmax=8.4 ymin=-2.1 ymax=1.9 titolo="En el selector de velocidades, la fuerza eléctrica $q\vec{E}$ y la fuerza de Lorentz $q\vec{v} \times \vec{B}$ son opuestas. Solo la partícula con $v = \dfrac{E}{B}$ continúa en línea recta hasta la rendija, mientras que las más rápidas se desvían hacia arriba y las más lentas hacia abajo"}

:::dimostrazione
Los vectores $\vec{v}$, $\vec{E}$ y $\vec{B}$ son perpendiculares dos a dos. Por tanto, la fuerza de Lorentz, perpendicular a $\vec{v}$ y a $\vec{B}$, tiene la dirección de $\vec{E}$ y módulo $|q|\,vB$, mientras que la fuerza eléctrica tiene módulo $|q|\,E$. Por la elección del sentido de $\vec{v}$, las dos fuerzas son opuestas. La partícula continúa en línea recta con velocidad constante si y solo si la fuerza total es nula, es decir,
$$
|q|\,E = |q|\,v B
\quad\Longleftrightarrow\quad
v = \frac{E}{B} .
$$
La carga $|q|$ se simplifica y la masa no aparece, por lo que la condición es la misma para todas las partículas. Si $v > \dfrac{E}{B}$, la fuerza magnética es mayor que la eléctrica y la partícula se desvía en el sentido de la fuerza magnética. Si $v < \dfrac{E}{B}$, ocurre lo contrario.
:::
::::

:::osservazione{#selettore-segno-carica titolo="El selector y el signo de la carga"}
En la figura del selector, para un protón que se mueve hacia la derecha con el campo entrante, la regla de la mano derecha da una fuerza de Lorentz hacia arriba. El campo eléctrico está dirigido hacia abajo, de la placa positiva a la negativa, por lo que la fuerza eléctrica apunta hacia abajo. Para un electrón con la misma velocidad, ambas fuerzas cambian de sentido y siguen siendo opuestas, de modo que el electrón también atraviesa el selector en línea recta si $v = \dfrac{E}{B}$.
:::

## Experimento de Thomson y relación entre carga y masa

:::osservazione{#esperimento-thomson titolo="El experimento de Thomson"}
En 1897, J. J. Thomson estudió los **rayos catódicos**, los haces que salen del cátodo de un tubo de vidrio en el que se ha hecho el vacío cuando hay una diferencia de potencial elevada entre el cátodo y el ánodo. El haz, acelerado por el ánodo, pasaba entre dos placas y por una región con un campo magnético perpendicular al campo eléctrico e incidía sobre una pantalla fluorescente.

Con este aparato, Thomson midió el cociente entre la carga y la masa de las partículas del haz. Obtuvo el mismo valor con cátodos de distintos metales y con distintos gases en el tubo, y ese valor era más de mil veces mayor que el cociente entre la carga y la masa del ion de hidrógeno. Concluyó que los rayos catódicos están formados por partículas de carga negativa, mucho más ligeras que los átomos y presentes en todos ellos. Estas partículas son los **electrones**.
:::

::::teorema{#misura-e-su-m titolo="Medición del cociente entre la carga y la masa del electrón"}
Un haz de electrones atraviesa una región de longitud $L$ con campos cruzados $\vec{E}$ y $\vec{B}$. Se ajustan los campos de modo que el haz no se desvíe. Después se desconecta el campo magnético y se mide el desplazamiento $y$ del haz a la salida de la región. Entonces
$$
\frac{e}{m_e} = \frac{2\, y\, E}{B^2 L^2} .
$$
Con $E = 1{,}0 \cdot 10^4\,\mathrm{V/m}$, $B = 5{,}0 \cdot 10^{-4}\,\mathrm{T}$, $L = 5{,}0\,\mathrm{cm}$ y $y = 5{,}5\,\mathrm{mm}$ se obtiene
$$
\frac{e}{m_e} = \frac{2 \cdot 5{,}5 \cdot 10^{-3} \cdot 1{,}0 \cdot 10^4}{(5{,}0 \cdot 10^{-4})^2 \cdot (0{,}050)^2}\,\mathrm{C/kg} \approx 1{,}76 \cdot 10^{11}\,\mathrm{C/kg} ,
$$
de acuerdo con el valor $\dfrac{1{,}60 \cdot 10^{-19}}{9{,}11 \cdot 10^{-31}}\,\mathrm{C/kg} \approx 1{,}76 \cdot 10^{11}\,\mathrm{C/kg}$ que se obtiene a partir de las constantes actuales.

:::dimostrazione
Cuando el haz no se desvía, los campos cruzados funcionan como un selector de velocidades, por lo que los electrones tienen velocidad $v = \dfrac{E}{B}$.

En presencia únicamente del campo eléctrico, los electrones entran perpendicularmente al campo y, según la fórmula de la desviación en un campo eléctrico uniforme, a la salida se han desplazado
$$
y = \frac{e\,E\,L^2}{2 m_e v^2} .
$$
Se sustituye $v^2 = \dfrac{E^2}{B^2}$.
$$
y = \frac{e\,E\,L^2}{2 m_e} \cdot \frac{B^2}{E^2} = \frac{e}{m_e} \cdot \frac{B^2 L^2}{2E} .
$$
Se multiplican ambos miembros por $\dfrac{2E}{B^2 L^2}$ y se obtiene la fórmula de $\dfrac{e}{m_e}$.
:::
::::

:::esempio{#e-su-m-con-il-raggio titolo="Cociente entre carga y masa a partir del radio de la trayectoria"}
También se puede desconectar el campo eléctrico y dejar conectado únicamente el campo magnético. Los electrones, con velocidad $v = \dfrac{E}{B}$, recorren entonces una circunferencia de radio $r = \dfrac{m_e v}{e B}$ y, al sustituir la velocidad, se tiene
$$
r = \frac{m_e E}{e B^2}
\quad\Longrightarrow\quad
\frac{e}{m_e} = \frac{E}{B^2 r} .
$$
Con los campos del ejemplo anterior se mide $r \approx 22{,}8\,\mathrm{cm}$ y se obtiene $\dfrac{e}{m_e} = \dfrac{1{,}0 \cdot 10^4}{(5{,}0 \cdot 10^{-4})^2 \cdot 0{,}228}\,\mathrm{C/kg} \approx 1{,}75 \cdot 10^{11}\,\mathrm{C/kg}$. Para el protón, el cociente es $\dfrac{e}{m_p} \approx 9{,}58 \cdot 10^{7}\,\mathrm{C/kg}$, unas $1800$ veces menor, porque $\dfrac{m_p}{m_e} \approx 1833$. La medición de la carga $e$, realizada posteriormente por Millikan, permitió obtener la masa del electrón a partir del cociente.
:::

## Espectrómetro de masas e isótopos

::::teorema{#spettrometro-di-massa titolo="Espectrómetro de masas"}
Unos iones de masa $m$ y carga $q$, que parten con velocidad despreciable, son acelerados por la diferencia de potencial $\Delta V$ y entran a través de una rendija en un campo magnético uniforme $\vec{B}$ perpendicular a su velocidad. Después de media vuelta, los iones inciden sobre una placa situada en el plano de la rendija, a una distancia $D = 2r$ de ella, donde
$$
r = \frac{1}{B}\sqrt{\frac{2 m\,\Delta V}{|q|}} ,
\qquad
m = \frac{|q|\,B^2 D^2}{8\,\Delta V} .
$$
El **espectrómetro de masas** mide, por tanto, la masa de un ion a partir de la posición del punto de impacto. Para una misma carga, los iones más pesados describen semicircunferencias mayores y los iones de masas distintas inciden en puntos distintos de la placa.

::grafico{assi=0 uguale=1 curve="1.8-1.8*cos(t),1.8*sin(t),0,3.1416;2.2-2.2*cos(t),2.2*sin(t),0,3.1416" legenda=0 linee="-1.2,0 -0.15,0;0.15,0 5.2,0;-0.8,-1.8 0.8,-1.8;-0.8,-0.9 -0.15,-0.9;0.15,-0.9 0.8,-0.9" vettori="0,-0.75,0,-0.1,v" punti="3.6,0,pieno,m₁;4.4,0,pieno,m₂;0,0,vuoto,O" segmenti="1.8,0,1.8,1.8" etichette="1.9,0.9,r₁;1,-1.45,ΔV;-0.97,0.33,⊙;-0.97,1.63,⊙;0.83,0.43,⊙;2.83,0.43,⊙;1.83,2.53,⊙;4.63,0.43,⊙;4.63,1.63,⊙;3.53,2.53,⊙;4.6,-0.5,placa" xmin=-1.4 xmax=5.4 ymin=-2.1 ymax=3 titolo="Espectrómetro de masas con campo saliente del papel ($\odot$). Los iones positivos, acelerados por $\Delta V$, entran en $O$ y, después de media vuelta, inciden sobre la placa a una distancia $2r$. El ion más pesado, $m_2 > m_1$, describe la semicircunferencia mayor"}

:::dimostrazione
Según el resultado para una partícula acelerada entre dos placas, el ion entra en el campo magnético con velocidad $v = \sqrt{\dfrac{2\,|q|\,\Delta V}{m}}$. En el campo magnético, la velocidad es perpendicular a $\vec{B}$, por lo que, según las leyes del movimiento circular en un campo magnético uniforme, el ion recorre una circunferencia de radio $r = \dfrac{m v}{|q|\,B}$. Al sustituir la velocidad, como en el ejemplo sobre el radio de la trayectoria de una partícula acelerada, se obtiene
$$
r = \frac{1}{B}\sqrt{\frac{2 m\,\Delta V}{|q|}} .
$$
Después de media vuelta, el ion se encuentra en el punto diametralmente opuesto a la rendija, por lo que está a una distancia $D = 2r$. Para obtener la masa se eleva al cuadrado $r = \dfrac{D}{2}$.
$$
\frac{D^2}{4} = \frac{2 m\,\Delta V}{|q|\,B^2}
\quad\Longrightarrow\quad
m = \frac{|q|\,B^2 D^2}{8\,\Delta V} .
$$
:::
::::

:::definizione{#isotopi titolo="Isótopos"}
Los **isótopos** de un elemento son átomos con el mismo número de protones en el núcleo y distinto número de neutrones. Tienen las mismas propiedades químicas, porque tienen el mismo número de electrones, y masas distintas. La suma del número de protones y el de neutrones se denomina número másico $A$ y la masa de un átomo es aproximadamente $A$ veces la **unidad de masa atómica**, $1\,\mathrm{u} = 1{,}66 \cdot 10^{-27}\,\mathrm{kg}$. Por ejemplo, el neón natural contiene principalmente los isótopos neón-20 y neón-22, con masas de aproximadamente $20\,\mathrm{u}$ y $22\,\mathrm{u}$. El espectrómetro de masas separa los isótopos porque el radio de la trayectoria depende de la masa.
:::

:::esempio{#separazione-isotopi titolo="Separación de los isótopos del neón"}
Los iones $^{20}\mathrm{Ne}^+$ y $^{22}\mathrm{Ne}^+$, de carga $e$, son acelerados por $\Delta V = 1{,}0\,\mathrm{kV}$ y entran en un campo de $0{,}20\,\mathrm{T}$. Para el neón-20, con $m = 20 \cdot 1{,}66 \cdot 10^{-27}\,\mathrm{kg} = 3{,}32 \cdot 10^{-26}\,\mathrm{kg}$,
$$
r_{20} = \frac{1}{0{,}20}\sqrt{\frac{2 \cdot 3{,}32 \cdot 10^{-26} \cdot 1{,}0 \cdot 10^3}{1{,}60 \cdot 10^{-19}}}\,\mathrm{m} \approx 10{,}19\,\mathrm{cm} ,
$$
y, del mismo modo, $r_{22} \approx 10{,}68\,\mathrm{cm}$. Los puntos de impacto están separados por una distancia $2\,(r_{22} - r_{20}) \approx 9{,}9\,\mathrm{mm}$. El radio es proporcional a $\sqrt{m}$, por lo que el cociente entre los radios es $\sqrt{\dfrac{22}{20}} \approx 1{,}05$.
:::

:::osservazione{#spettrometro-con-selettore titolo="Espectrómetro con selector de velocidades"}
Si los iones atraviesan primero un selector de velocidades, todos entran con $v = \dfrac{E}{B}$ en el segundo campo magnético $B'$ y el radio $r = \dfrac{m v}{|q|\,B'}$ es *directamente* proporcional a la masa. Con $v = 2{,}0 \cdot 10^5\,\mathrm{m/s}$ y $B' = 0{,}40\,\mathrm{T}$, los iones $^{16}\mathrm{O}^+$ y $^{18}\mathrm{O}^+$ tienen radios de $8{,}30\,\mathrm{cm}$ y $9{,}34\,\mathrm{cm}$, y los puntos de impacto están separados por una distancia $2{,}1\,\mathrm{cm}$.
:::

## Ciclotrón

:::definizione{#ciclotrone titolo="Ciclotrón"}
El **ciclotrón** es un acelerador de partículas formado por dos electrodos huecos en forma de D, llamados *des*, enfrentados a lo largo del diámetro y separados por una estrecha rendija, inmersos en un campo magnético uniforme $\vec{B}$ perpendicular a su plano. Entre los dos electrodos hay una diferencia de potencial alterna $\Delta V$. Los iones parten de una fuente próxima al centro.

- Dentro de cada electrodo, el campo eléctrico es nulo, por lo que el ion recorre media circunferencia únicamente bajo la acción del campo magnético.
- Cada vez que atraviesa la rendija, el ion es acelerado por el campo eléctrico y gana la energía $|q|\,\Delta V$. Por tanto, la siguiente semicircunferencia tiene un radio mayor.

Según las fórmulas del período y la frecuencia del movimiento circular, el tiempo de media vuelta es el mismo para cualquier radio. Por eso, si la tensión se invierte con la frecuencia de ciclotrón $f = \dfrac{|q|\,B}{2\pi m}$, en cada paso el campo en la rendija tiene el sentido que acelera el ion. La trayectoria es una espiral formada por semicircunferencias de radio creciente. Para protones en un campo de $1{,}0\,\mathrm{T}$, la tensión debe oscilar con $f = \dfrac{1{,}60 \cdot 10^{-19} \cdot 1{,}0}{2\pi \cdot 1{,}67 \cdot 10^{-27}}\,\mathrm{Hz} \approx 1{,}5 \cdot 10^{7}\,\mathrm{Hz}$, que es una radiofrecuencia.

::grafico{assi=0 uguale=1 unicolore=1 poligoni="0.150,2.100 0.315,2.094 0.479,2.074 0.640,2.042 0.799,1.997 0.954,1.940 1.103,1.871 1.247,1.791 1.384,1.699 1.514,1.597 1.635,1.485 1.747,1.364 1.849,1.234 1.941,1.097 2.021,0.953 2.090,0.804 2.147,0.649 2.192,0.490 2.224,0.329 2.244,0.165 2.250,0.000 2.244,-0.165 2.224,-0.329 2.192,-0.490 2.147,-0.649 2.090,-0.804 2.021,-0.953 1.941,-1.097 1.849,-1.234 1.747,-1.364 1.635,-1.485 1.514,-1.597 1.384,-1.699 1.247,-1.791 1.103,-1.871 0.954,-1.940 0.799,-1.997 0.640,-2.042 0.479,-2.074 0.315,-2.094 0.150,-2.100;-0.150,2.100 -0.315,2.094 -0.479,2.074 -0.640,2.042 -0.799,1.997 -0.954,1.940 -1.103,1.871 -1.247,1.791 -1.384,1.699 -1.514,1.597 -1.635,1.485 -1.747,1.364 -1.849,1.234 -1.941,1.097 -2.021,0.953 -2.090,0.804 -2.147,0.649 -2.192,0.490 -2.224,0.329 -2.244,0.165 -2.250,0.000 -2.244,-0.165 -2.224,-0.329 -2.192,-0.490 -2.147,-0.649 -2.090,-0.804 -2.021,-0.953 -1.941,-1.097 -1.849,-1.234 -1.747,-1.364 -1.635,-1.485 -1.514,-1.597 -1.384,-1.699 -1.247,-1.791 -1.103,-1.871 -0.954,-1.940 -0.799,-1.997 -0.640,-2.042 -0.479,-2.074 -0.315,-2.094 -0.150,-2.100" linee="0.150,0.620 0.231,0.615 0.310,0.599 0.387,0.573 0.460,0.537 0.527,0.492 0.588,0.438 0.642,0.377 0.687,0.310 0.723,0.237 0.749,0.160 0.765,0.081 0.770,0.000 0.765,-0.081 0.749,-0.160 0.723,-0.237 0.687,-0.310 0.642,-0.377 0.588,-0.438 0.527,-0.492 0.460,-0.537 0.387,-0.573 0.310,-0.599 0.231,-0.615 0.150,-0.620 -0.150,-0.620 -0.264,-0.612 -0.377,-0.590 -0.486,-0.553 -0.588,-0.503 -0.684,-0.439 -0.770,-0.363 -0.846,-0.277 -0.909,-0.182 -0.960,-0.079 -0.997,0.030 -1.019,0.142 -1.027,0.257 -1.019,0.371 -0.997,0.484 -0.960,0.592 -0.909,0.695 -0.846,0.791 -0.770,0.877 -0.684,0.952 -0.588,1.016 -0.486,1.067 -0.377,1.104 -0.264,1.126 -0.150,1.134 0.150,1.134 0.290,1.124 0.428,1.097 0.561,1.052 0.687,0.990 0.804,0.912 0.909,0.819 1.002,0.713 1.080,0.597 1.142,0.471 1.187,0.338 1.215,0.200 1.224,0.060 1.215,-0.080 1.187,-0.218 1.142,-0.351 1.080,-0.477 1.002,-0.594 0.909,-0.700 0.804,-0.792 0.687,-0.870 0.561,-0.932 0.428,-0.978 0.290,-1.005 0.150,-1.014 -0.150,-1.014 -0.312,-1.004 -0.471,-0.972 -0.625,-0.920 -0.770,-0.848 -0.905,-0.758 -1.027,-0.651 -1.134,-0.529 -1.224,-0.394 -1.296,-0.249 -1.348,-0.095 -1.379,0.064 -1.390,0.226 -1.379,0.388 -1.348,0.547 -1.296,0.700 -1.224,0.846 -1.134,0.981 -1.027,1.103 -0.905,1.210 -0.770,1.300 -0.625,1.371 -0.471,1.424 -0.312,1.455 -0.150,1.466 0.150,1.466 0.331,1.454 0.509,1.419 0.681,1.360 0.843,1.280 0.994,1.179 1.130,1.060 1.250,0.923 1.351,0.773 1.431,0.610 1.489,0.438 1.525,0.260 1.536,0.080 1.525,-0.101 1.489,-0.279 1.431,-0.451 1.351,-0.614 1.250,-0.764 1.130,-0.901 0.994,-1.020 0.843,-1.121 0.681,-1.201 0.509,-1.260 0.331,-1.295 0.150,-1.307 -0.150,-1.307 -0.348,-1.294 -0.543,-1.255 -0.731,-1.191 -0.909,-1.103 -1.075,-0.993 -1.224,-0.862 -1.355,-0.713 -1.465,-0.548 -1.553,-0.369 -1.617,-0.181 -1.656,0.014 -1.669,0.212 -1.656,0.410 -1.617,0.605 -1.553,0.793 -1.465,0.971 -1.355,1.136 -1.224,1.286 -1.075,1.417 -0.909,1.527 -0.731,1.615 -0.543,1.679 -0.348,1.718 -0.150,1.731 0.150,1.731 0.364,1.716 0.575,1.675 0.778,1.606 0.970,1.511 1.149,1.392 1.310,1.250 1.451,1.089 1.571,0.910 1.666,0.718 1.734,0.515 1.776,0.304 1.790,0.090 1.776,-0.124 1.734,-0.334 1.666,-0.538 1.571,-0.730 1.451,-0.908 1.310,-1.070 1.149,-1.211 0.970,-1.330 0.778,-1.425 0.575,-1.494 0.364,-1.536 0.150,-1.550 -0.150,-1.550" vettori="-0.150,-1.550,-1.3,-1.550,v" punti="0,0.62,pieno,S" etichette="1.6,1.8,D₁;-2.0,1.8,D₂;-0.35,2.35,ΔV" xmin=-2.6 xmax=2.6 ymin=-2.4 ymax=2.6 titolo="Ciclotrón visto desde arriba, con $\vec{B}$ perpendicular al papel. El ion parte de $S$, es acelerado cada vez que atraviesa la rendija entre los dos electrodos y recorre semicircunferencias de radio creciente, todas en el mismo tiempo $\dfrac{T}{2}$"}

:::

::::teorema{#energia-massima-ciclotrone titolo="Energía máxima de un ciclotrón"}
En un ciclotrón de radio $R$, con campo magnético $B$, un ion de masa $m$ y carga $q$ sale con una velocidad y una energía cinética
$$
v_{\max} = \frac{|q|\,B R}{m} ,
\qquad
K_{\max} = \frac{q^2 B^2 R^2}{2m} ,
$$
que no dependen de la tensión $\Delta V$. En una vuelta, el ion gana $2\,|q|\,\Delta V$, por lo que el número de vueltas necesarias para alcanzar $K_{\max}$ es $\dfrac{K_{\max}}{2\,|q|\,\Delta V}$. Para protones con $B = 1{,}0\,\mathrm{T}$ y $R = 0{,}30\,\mathrm{m}$ se obtiene
$$
v_{\max} = \frac{1{,}60 \cdot 10^{-19} \cdot 1{,}0 \cdot 0{,}30}{1{,}67 \cdot 10^{-27}}\,\mathrm{m/s} \approx 2{,}9 \cdot 10^7\,\mathrm{m/s} ,
\qquad
K_{\max} \approx 6{,}9 \cdot 10^{-13}\,\mathrm{J} \approx 4{,}3\,\mathrm{MeV} .
$$
Con $\Delta V = 20\,\mathrm{kV}$, cada vuelta aporta $40\,\mathrm{keV}$, por lo que se necesitan unas $108$ vueltas.

:::dimostrazione
La última semicircunferencia, antes de la salida, tiene el radio $R$ del ciclotrón. Según las leyes del movimiento circular en un campo magnético uniforme, $R = \dfrac{m v_{\max}}{|q|\,B}$, por lo que $v_{\max} = \dfrac{|q|\,B R}{m}$. La energía cinética correspondiente es
$$
K_{\max} = \frac{1}{2}\, m\, v_{\max}^2 = \frac{1}{2}\, m \cdot \frac{q^2 B^2 R^2}{m^2} = \frac{q^2 B^2 R^2}{2m} .
$$
En una vuelta, el ion atraviesa la rendija dos veces y, según el resultado para una partícula acelerada entre dos placas, cada paso le proporciona la energía $|q|\,\Delta V$. Por tanto, una vuelta aporta $2\,|q|\,\Delta V$.
:::
::::

:::osservazione{#limite-ciclotrone titolo="Límite relativista del ciclotrón"}
En el ejemplo, el protón sale con $v \approx 0{,}096\,c$, por lo que se aplica la mecánica clásica. A energías mayores, el período del movimiento aumenta con la energía, como predice la relatividad, y el ion llega a la rendija desfasado con respecto a la tensión. Por este motivo, un ciclotrón acelera los protones hasta un máximo de unas decenas de megaelectronvoltios. Los ciclotrones se usan en los hospitales para producir isótopos radiactivos y para el tratamiento de tumores con haces de protones.
:::

## Efecto Hall

:::richiamo{titolo="Corriente y velocidad de deriva"}
En un conductor con $n$ portadores de carga por unidad de volumen, cada uno con una carga de valor absoluto $e$, que se mueven con velocidad de deriva $v_d$, la corriente que atraviesa una sección de área $A$ es $I = n\, e\, v_d\, A$.
:::

::::teorema{#tensione-di-hall titolo="Efecto Hall"}
Una lámina conductora de anchura $w$ y espesor $s$, con $n$ portadores de carga por unidad de volumen, cada uno con una carga de valor absoluto $e$, está recorrida por una corriente $I$ a lo largo de su longitud y se encuentra inmersa en un campo magnético uniforme $\vec{B}$ perpendicular a la lámina. Entonces se establece entre los dos bordes de la lámina una diferencia de potencial, la **tensión de Hall**,
$$
\Delta V_H = \frac{I B}{n\, e\, s} .
$$
El fenómeno se denomina **efecto Hall**. La tensión es pequeña en los metales, donde $n$ es muy grande, y mucho mayor en los semiconductores. En una lámina de cobre, con $n = 8{,}5 \cdot 10^{28}\,\mathrm{m^{-3}}$ y $s = 0{,}20\,\mathrm{mm}$, recorrida por $10\,\mathrm{A}$ en un campo de $0{,}80\,\mathrm{T}$, se tiene
$$
\Delta V_H = \frac{10 \cdot 0{,}80}{8{,}5 \cdot 10^{28} \cdot 1{,}60 \cdot 10^{-19} \cdot 2{,}0 \cdot 10^{-4}}\,\mathrm{V} \approx 2{,}9 \cdot 10^{-6}\,\mathrm{V} .
$$
Con un material conocido, la medida de $\Delta V_H$ da el valor de $B$. En este principio se basan las **sondas de Hall** para medir los campos magnéticos.

::grafico{assi=0 uguale=1 poligoni="0,-1.1 6.4,-1.1 6.4,1.1 0,1.1" linee="-1.4,0 0,0;6.4,0 7.6,0" vettori="-1.3,0.25,-0.2,0.25,I;3,0,4.2,0,v;3,0,3,0.8,F;5,0.6,5,-0.4,Eₕ" punti="3,0,pieno" etichette="0.6,0.75,+;1.6,0.75,+;2.6,0.75,+;3.6,0.75,+;4.6,0.75,+;5.6,0.75,+;0.6,-0.95,−;1.6,-0.95,−;2.6,-0.95,−;3.6,-0.95,−;4.6,-0.95,−;5.6,-0.95,−;0.33,1.43,⊗;0.33,-1.77,⊗;1.83,1.43,⊗;1.83,-1.77,⊗;3.33,1.43,⊗;3.33,-1.77,⊗;4.83,1.43,⊗;4.83,-1.77,⊗;6.6,-0.6,w" xmin=-1.6 xmax=7.8 ymin=-2.1 ymax=2.1 titolo="Efecto Hall con portadores positivos en un campo entrante en el papel ($\otimes$). La fuerza de Lorentz empuja a los portadores hacia el borde superior, que se carga positivamente, y se forma el campo de Hall $\vec{E}_H$ dirigido hacia abajo"}

:::dimostrazione
Los portadores se mueven a lo largo de la lámina con velocidad de deriva $v_d$, perpendicular a $\vec{B}$, por lo que experimentan una fuerza de Lorentz de módulo $e\, v_d B$, dirigida a lo ancho de la lámina. Por tanto, los portadores se acumulan en un borde y en el borde opuesto queda una carga de signo contrario. Estas cargas producen entre los bordes un campo eléctrico $\vec{E}_H$, el **campo de Hall**, cuya fuerza sobre los portadores se opone a la fuerza de Lorentz. La acumulación continúa hasta que las dos fuerzas tienen el mismo módulo, por lo que, en la situación de equilibrio,
$$
e\, E_H = e\, v_d B
\quad\Longrightarrow\quad
E_H = v_d B .
$$
El campo de Hall es uniforme en toda la anchura $w$, por lo que la tensión entre los bordes es $\Delta V_H = E_H\, w = v_d B w$. La sección de la lámina tiene área $A = w s$, de modo que, según lo recordado sobre la velocidad de deriva, $v_d = \dfrac{I}{n\, e\, w s}$. Al sustituir se obtiene
$$
\Delta V_H = \frac{I}{n\, e\, w s} \cdot B w = \frac{I B}{n\, e\, s} .
$$
:::
::::

:::osservazione{#segno-dei-portatori titolo="Signo de los portadores de carga"}
Para una misma corriente, los portadores positivos se mueven en el sentido de la corriente y los negativos en sentido opuesto. En la fuerza de Lorentz $q\,\vec{v}_d \times \vec{B}$ cambian de signo tanto $q$ como $\vec{v}_d$, por lo que la fuerza tiene el *mismo* sentido en ambos casos y los portadores se acumulan en el mismo borde. El signo de la carga de ese borde es el de los portadores. En la figura del efecto Hall, el borde superior es positivo y está a mayor potencial si los portadores son positivos. Si los portadores son negativos, el borde superior es negativo y está a menor potencial. Por tanto, a partir del signo de la tensión de Hall se obtiene el signo de los portadores. En metales como el cobre, la medida indica portadores negativos, los electrones. En los semiconductores de tipo $p$ indica portadores positivos, llamados *huecos*.
:::
