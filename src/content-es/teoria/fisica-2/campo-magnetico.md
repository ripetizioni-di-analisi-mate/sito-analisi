---
titolo: Campo magnético y fuerza de Lorentz
sommario: Cómo actúa un campo magnético sobre las cargas en movimiento y las corrientes, desde la fuerza de Lorentz hasta el movimiento circular y helicoidal de las partículas, el selector de velocidades, el espectrómetro de masas y el efecto Hall, así como la fuerza sobre un hilo y el momento de las fuerzas sobre una espira, descrito por el momento magnético.
---

## Campo magnético y líneas de campo

En todo el tema se considera un campo magnético conocido y constante en el tiempo, un sistema de referencia inercial y velocidades de las partículas pequeñas en comparación con la velocidad de la luz. Las corrientes que producen el campo se estudian en el tema sobre las fuentes del campo magnético.

:::definizione{#campo-magnetico titolo="Campo magnético"}
En una región del espacio existe un **campo magnético** si sobre una carga en movimiento actúa, además de la posible fuerza eléctrica, una fuerza que depende de su velocidad. Experimentalmente se observa que en cada punto existe una dirección en la que una carga en movimiento no experimenta esta fuerza. Cuando la velocidad es perpendicular a esa dirección, la fuerza alcanza su módulo máximo $F_{\max}$, proporcional a la carga $q$ y al módulo $v$ de la velocidad. El campo magnético $\vec{B}$ es el vector que tiene esa dirección y cuyo módulo es
$$
B = \frac{F_{\max}}{|q|\,v} ,
$$
mientras que la ley de la fuerza de Lorentz determina su sentido. En el Sistema Internacional el campo magnético se mide en **teslas**, $1\,\mathrm{T} = 1\,\mathrm{N \cdot s/(C \cdot m)} = 1\,\mathrm{N/(A \cdot m)}$. También se utiliza el gauss, $1\,\mathrm{G} = 10^{-4}\,\mathrm{T}$. El campo magnético terrestre tiene un módulo del orden de $5 \cdot 10^{-5}\,\mathrm{T}$, un imán de laboratorio produce cerca de los polos campos del orden de $0{,}1\,\mathrm{T}$ y los imanes de los equipos de resonancia magnética alcanzan varios teslas.
:::

:::definizione{#linee-di-campo-magnetico titolo="Líneas del campo magnético"}
Las **líneas del campo magnético** son curvas orientadas tangentes en cada punto a $\vec{B}$ y con su mismo sentido. El campo es más intenso donde las líneas están más juntas. Una pequeña aguja magnética que puede girar libremente se orienta a lo largo de la línea de campo y su polo norte indica el sentido de la línea. En el exterior de un imán, las líneas salen del polo norte y entran en el polo sur, y en el interior continúan desde el polo sur hasta el polo norte. Por tanto, las líneas del campo magnético son **cerradas**.

Las líneas del campo electrostático parten de las cargas positivas y terminan en las negativas. En cambio, las líneas cerradas del campo magnético corresponden a la ausencia de cargas magnéticas aisladas. En efecto, al partir un imán se obtienen dos imanes, cada uno con un polo norte y un polo sur. La expresión cuantitativa de esta propiedad, la ley de Gauss para el campo magnético, se estudia en el tema sobre las fuentes del campo magnético.

::grafico{assi=0 uguale=1 unicolore=1 poligoni="-0.45,-1.3 0.45,-1.3 0.45,1.3 -0.45,1.3" linee="0.461,0.625 0.586,0.697 0.724,0.758 0.871,0.805 1.026,0.835 1.185,0.847 1.344,0.838 1.5,0.809 1.648,0.76 1.785,0.69 1.907,0.603 2.011,0.5 2.094,0.382 2.155,0.255 2.19,0.121 2.2,-0.017 2.184,-0.155 2.142,-0.288 2.076,-0.413 1.987,-0.527 1.878,-0.627 1.752,-0.71 1.612,-0.774 1.461,-0.818 1.304,-0.842 1.145,-0.846 0.987,-0.829 0.833,-0.795 0.688,-0.744 0.554,-0.68 0.461,-0.625;-0.461,0.625 -0.586,0.697 -0.724,0.758 -0.871,0.805 -1.026,0.835 -1.185,0.847 -1.344,0.838 -1.5,0.809 -1.648,0.76 -1.785,0.69 -1.907,0.603 -2.011,0.5 -2.094,0.382 -2.155,0.255 -2.19,0.121 -2.2,-0.017 -2.184,-0.155 -2.142,-0.288 -2.076,-0.413 -1.987,-0.527 -1.878,-0.627 -1.752,-0.71 -1.612,-0.774 -1.461,-0.818 -1.304,-0.842 -1.145,-0.846 -0.987,-0.829 -0.833,-0.795 -0.688,-0.744 -0.554,-0.68 -0.461,-0.625;0.467,0.775 0.625,0.904 0.807,1.023 1.01,1.127 1.231,1.211 1.465,1.271 1.708,1.304 1.954,1.306 2.198,1.277 2.434,1.216 2.655,1.124 2.856,1.003 3.031,0.855 3.177,0.684 3.288,0.494 3.362,0.291 3.397,0.08 3.392,-0.133 3.347,-0.343 3.263,-0.543 3.143,-0.729 2.99,-0.894 2.808,-1.036 2.601,-1.15 2.376,-1.234 2.138,-1.287 1.893,-1.308 1.647,-1.298 1.405,-1.259 1.174,-1.192 0.957,-1.103 0.759,-0.995 0.583,-0.873 0.467,-0.775;-0.467,0.775 -0.625,0.904 -0.807,1.023 -1.01,1.127 -1.231,1.211 -1.465,1.271 -1.708,1.304 -1.954,1.306 -2.198,1.277 -2.434,1.216 -2.655,1.124 -2.856,1.003 -3.031,0.855 -3.177,0.684 -3.288,0.494 -3.362,0.291 -3.397,0.08 -3.392,-0.133 -3.347,-0.343 -3.263,-0.543 -3.143,-0.729 -2.99,-0.894 -2.808,-1.036 -2.601,-1.15 -2.376,-1.234 -2.138,-1.287 -1.893,-1.308 -1.647,-1.298 -1.405,-1.259 -1.174,-1.192 -0.957,-1.103 -0.759,-0.995 -0.583,-0.873 -0.467,-0.775;0.468,0.918 0.66,1.115 0.888,1.307 1.151,1.484 1.446,1.64 1.768,1.768 2.11,1.86 2.467,1.913 2.829,1.923 3.189,1.886 3.537,1.802 3.865,1.673 4.165,1.499 4.428,1.286 4.647,1.039 4.818,0.763 4.934,0.466 4.993,0.157 4.993,-0.157 4.934,-0.466 4.818,-0.763 4.647,-1.039 4.428,-1.286 4.165,-1.499 3.865,-1.673 3.537,-1.802 3.189,-1.886 2.829,-1.923 2.467,-1.913 2.11,-1.86 1.768,-1.768 1.446,-1.64 1.151,-1.484 0.888,-1.307 0.66,-1.115 0.468,-0.918 0.468,-0.918;-0.468,0.918 -0.66,1.115 -0.888,1.307 -1.151,1.484 -1.446,1.64 -1.768,1.768 -2.11,1.86 -2.467,1.913 -2.829,1.923 -3.189,1.886 -3.537,1.802 -3.865,1.673 -4.165,1.499 -4.428,1.286 -4.647,1.039 -4.818,0.763 -4.934,0.466 -4.993,0.157 -4.993,-0.157 -4.934,-0.466 -4.818,-0.763 -4.647,-1.039 -4.428,-1.286 -4.165,-1.499 -3.865,-1.673 -3.537,-1.802 -3.189,-1.886 -2.829,-1.923 -2.467,-1.913 -2.11,-1.86 -1.768,-1.768 -1.446,-1.64 -1.151,-1.484 -0.888,-1.307 -0.66,-1.115 -0.468,-0.918 -0.468,-0.918;0,1.3 0,3;0,-3 0,-1.3" vettori="2.2,0.35,2.2,-0.35;-2.2,0.35,-2.2,-0.35;3.4,0.35,3.4,-0.35;-3.4,0.35,-3.4,-0.35;5,0.35,5,-0.35;-5,0.35,-5,-0.35;0,2.0,0,2.6;0,-2.6,0,-2.0" etichette="-0.17,0.55,N;-0.15,-0.85,S" xmin=-5.6 xmax=5.6 ymin=-3.1 ymax=3.1 titolo="Las líneas del campo magnético de un imán de barra salen del polo norte, entran en el polo sur y se cierran en el interior del imán"}

:::

:::osservazione{#campo-perpendicolare-al-foglio titolo="Campo perpendicular al plano del papel"}
En los dibujos planos, un vector perpendicular al papel se representa mediante un símbolo. El símbolo $\otimes$ indica un vector **entrante** en el plano del papel, como la cola de una flecha que se aleja, y $\odot$ indica un vector **saliente**, como la punta de una flecha que se acerca. Por tanto, un campo uniforme entrante se dibuja como una cuadrícula regular de símbolos $\otimes$. Con el papel en el plano $xy$ y el eje $z$ dirigido hacia el lector, un campo entrante es $\vec{B} = -B\,\hat{k}$ y un campo saliente es $\vec{B} = B\,\hat{k}$.
:::

## Fuerza de Lorentz

:::richiamo{titolo="Producto vectorial"}
Dados dos vectores $\vec{a}$ y $\vec{b}$ que forman un ángulo $\varphi \in [0, \pi]$, su producto vectorial $\vec{a} \times \vec{b}$ es perpendicular a ambos, tiene módulo $a\,b\sin\varphi$ y su sentido viene dado por la regla de la mano derecha. Con el pulgar en la dirección y el sentido de $\vec{a}$ y el índice en los de $\vec{b}$, el dedo medio indica $\vec{a} \times \vec{b}$. Se cumplen $\hat{\imath} \times \hat{\jmath} = \hat{k}$, $\hat{\jmath} \times \hat{k} = \hat{\imath}$, $\hat{k} \times \hat{\imath} = \hat{\jmath}$ y $\vec{b} \times \vec{a} = -\,\vec{a} \times \vec{b}$. Véanse el tema sobre las magnitudes físicas y los vectores de Física I y el tema sobre los vectores de Álgebra lineal.
:::

:::teorema{#forza-di-lorentz titolo="Fuerza de Lorentz"}
Una carga puntual $q$ que se mueve con velocidad $\vec{v}$ en un campo magnético $\vec{B}$ experimenta la fuerza
$$
\vec{F} = q\,\vec{v} \times \vec{B} ,
\qquad
F = |q|\,v B \sin\varphi ,
$$
donde $\varphi$ es el ángulo entre $\vec{v}$ y $\vec{B}$. Se trata de una ley experimental que completa la definición de campo magnético al fijar el sentido de $\vec{B}$. La fuerza es perpendicular tanto a la velocidad como al campo. Es nula para una carga en reposo o que se mueve paralelamente a $\vec{B}$ y alcanza su valor máximo, $|q|\,vB$, cuando la velocidad es perpendicular al campo. El sentido se obtiene aplicando la regla de la mano derecha a $\vec{v} \times \vec{B}$ y se invierte si la carga es negativa.

Por ejemplo, un protón con velocidad $\vec{v} = 2{,}0 \cdot 10^6\,\hat{\imath}\,\mathrm{m/s}$ en un campo $\vec{B} = 0{,}50\,\hat{\jmath}\,\mathrm{T}$ experimenta la fuerza $\vec{F} = e v B\,(\hat{\imath} \times \hat{\jmath}) = 1{,}6 \cdot 10^{-13}\,\hat{k}\,\mathrm{N}$, mientras que un electrón con la misma velocidad experimenta la fuerza opuesta.

::grafico{assi=0 uguale=1 poligoni="0,0 2.6,0 3.986,0.8 1.386,0.8" vettori="0,0,2.6,0,v;0,0,1.386,0.8,B;0,0,0,2.4,F" punti="0,0,pieno" etichette="0.6,0.13,φ;-0.5,0.12,+q" xmin=-0.8 xmax=4.4 ymin=-0.6 ymax=2.8 titolo="La fuerza $\vec{F} = q\,\vec{v} \times \vec{B}$ sobre una carga positiva es perpendicular al plano de $\vec{v}$ y $\vec{B}$ y su sentido viene dado por la regla de la mano derecha"}

:::

:::osservazione{#forza-elettrica-e-magnetica titolo="Acción conjunta de las fuerzas eléctrica y magnética"}
Si en la región hay un campo eléctrico $\vec{E}$ y un campo magnético $\vec{B}$, la fuerza sobre una carga puntual es la suma de las fuerzas eléctrica y magnética,
$$
\vec{F} = q\,\left( \vec{E} + \vec{v} \times \vec{B} \right) ,
$$
y en muchos textos esta suma recibe el nombre de fuerza de Lorentz. La componente eléctrica actúa incluso sobre una carga en reposo, mientras que la componente magnética solo actúa sobre cargas en movimiento y depende de la velocidad. La comparación de ambos términos permite separar las partículas según su velocidad, como en el *selector de velocidades*.
:::

:::richiamo{titolo="Teorema de la energía cinética"}
Para una partícula de masa $m$ que se desplaza de $A$ a $B$ en un sistema de referencia inercial, el trabajo total de las fuerzas que actúan sobre ella es igual a la variación de la energía cinética $K = \dfrac{1}{2} m v^2$. Véase el tema sobre el trabajo y la energía de Física I.
:::

::::teorema{#lavoro-forza-magnetica titolo="Trabajo de la fuerza magnética"}
El trabajo de la fuerza magnética $q\,\vec{v} \times \vec{B}$ sobre una carga en movimiento es nulo a lo largo de cualquier trayectoria. En consecuencia, si sobre la carga solo actúa la fuerza magnética, la energía cinética y el módulo de la velocidad permanecen constantes y solo varía la dirección de la velocidad. Para modificar la energía de una partícula cargada se necesita un campo eléctrico, como en el acelerador que precede a un espectrómetro de masas. En esta asignatura el trabajo se representa por $W$, ya que la letra $L$ representa la inductancia.

:::dimostrazione
La potencia de la fuerza magnética es
$$
P = \vec{F} \cdot \vec{v} = q\,(\vec{v} \times \vec{B}) \cdot \vec{v} = 0 ,
$$
porque el producto vectorial $\vec{v} \times \vec{B}$ es perpendicular a $\vec{v}$. Por tanto, el trabajo en un intervalo de tiempo $[t_1, t_2]$ es $W = \displaystyle\int_{t_1}^{t_2} P\,dt = 0$. Si la fuerza magnética es la única que actúa, por el **teorema de la energía cinética** se tiene $K_2 - K_1 = W = 0$, por lo que $\dfrac{1}{2} m v^2$ es constante y también lo es el módulo $v$.
:::
::::

## Movimiento de una carga en un campo magnético uniforme

:::richiamo{titolo="Movimiento circular uniforme"}
Una partícula que recorre una circunferencia de radio $r$ con una velocidad de módulo constante $v$ tiene una aceleración dirigida hacia el centro, de módulo $\dfrac{v^2}{r}$, y un periodo $T = \dfrac{2\pi r}{v}$. Una partícula de masa $m$ que se mueve en un plano, sometida a una fuerza contenida en ese plano, de módulo constante $F$ y siempre perpendicular a la velocidad, recorre con velocidad de módulo constante una circunferencia de radio $r = \dfrac{m v^2}{F}$. Véase el tema sobre el movimiento en el plano de Física I.
:::

::::teorema{#moto-circolare-campo-magnetico titolo="Movimiento circular en un campo magnético uniforme"}
Considérese una partícula de masa $m$ y carga $q$ en un campo magnético uniforme $\vec{B}$, sometida únicamente a la fuerza magnética y con velocidad inicial $\vec{v}$ perpendicular a $\vec{B}$. Entonces la partícula recorre con velocidad de módulo constante una circunferencia, en un plano perpendicular a $\vec{B}$, cuyo radio y periodo son
$$
r = \frac{m v}{|q|\,B} ,
\qquad
T = \frac{2\pi m}{|q|\,B} .
$$
La frecuencia angular $\omega = \dfrac{|q|\,B}{m}$ se denomina **frecuencia angular de ciclotrón** y $f = \dfrac{1}{T}$ se denomina frecuencia de ciclotrón. El radio es proporcional a la cantidad de movimiento $mv$, mientras que el periodo *no* depende de la velocidad. Entre partículas idénticas, las más rápidas describen circunferencias mayores en el mismo tiempo. En un campo entrante en el plano del papel, una carga positiva gira en sentido antihorario y una carga negativa en sentido horario, como se comprueba al aplicar la regla de la mano derecha en un punto de la trayectoria.

Para un electrón con $v = 1{,}0 \cdot 10^7\,\mathrm{m/s}$ en un campo de $1{,}0 \cdot 10^{-3}\,\mathrm{T}$ se tiene $r = \dfrac{9{,}11 \cdot 10^{-31} \cdot 1{,}0 \cdot 10^7}{1{,}60 \cdot 10^{-19} \cdot 1{,}0 \cdot 10^{-3}}\,\mathrm{m} \approx 5{,}7\,\mathrm{cm}$ y $T \approx 3{,}6 \cdot 10^{-8}\,\mathrm{s}$.

::grafico{assi=0 uguale=1 curve="2*cos(t),2*sin(t),0,6.29" vettori="0,-2,1.6,-2,v;0,-2,0,-0.8,F;1.73,1,1.23,1.87" segmenti="0,0,-1.414,1.414" punti="0,-2,pieno;0,0,pieno,C" etichette="-0.6,-2.35,+q;-0.95,0.45,r;-3.17,-2.67,⊗;-3.17,-1.17,⊗;-3.17,0.33,⊗;-3.17,1.83,⊗;-1.67,-2.67,⊗;-1.67,-1.17,⊗;-1.67,0.33,⊗;-1.67,1.83,⊗;1.33,-2.67,⊗;1.33,-1.17,⊗;1.33,0.33,⊗;1.33,1.83,⊗;2.83,-2.67,⊗;2.83,-1.17,⊗;2.83,0.33,⊗;2.83,1.83,⊗;-0.17,2.43,⊗;-0.17,-3.27,⊗;-0.17,0.73,⊗" xmin=-3.6 xmax=3.6 ymin=-3.4 ymax=3 titolo="En un campo uniforme entrante en el plano del papel, una carga positiva recorre una circunferencia de radio $r = \dfrac{mv}{|q|\,B}$ en sentido antihorario. La fuerza se dirige siempre hacia el centro $C$"}

:::dimostrazione
Como el **trabajo de la fuerza magnética** es nulo, el módulo $v$ de la velocidad permanece constante. La fuerza $q\,\vec{v} \times \vec{B}$ es perpendicular a $\vec{B}$, de modo que la componente de la velocidad paralela al campo, inicialmente nula, sigue siendo nula. Por tanto, el movimiento tiene lugar en el plano perpendicular a $\vec{B}$ que contiene la posición inicial. En ese plano $\vec{v}$ es perpendicular a $\vec{B}$, de modo que la fuerza tiene módulo constante $|q|\,vB$, está contenida en el plano y es siempre perpendicular a la velocidad. Por las propiedades del movimiento circular uniforme, la trayectoria es una circunferencia y, al igualar la fuerza al producto de la masa por la aceleración centrípeta, se obtiene
$$
|q|\,v B = m\,\frac{v^2}{r}
\quad\Longrightarrow\quad
r = \frac{m v}{|q|\,B} .
$$
El periodo es el tiempo que se tarda en recorrer la circunferencia, $T = \dfrac{2\pi r}{v} = \dfrac{2\pi m}{|q|\,B}$.
:::
::::

:::osservazione{#raggio-ed-energia titolo="Radio, cantidad de movimiento y energía"}
Puesto que $r = \dfrac{m v}{|q|\,B}$, al medir el radio de la trayectoria en un campo conocido se obtiene la cantidad de movimiento de la partícula. Los detectores de partículas utilizan este principio. Si la partícula tiene energía cinética $K = \dfrac{1}{2} m v^2$, entonces $m v = \sqrt{2 m K}$ y
$$
r = \frac{\sqrt{2 m K}}{|q|\,B} .
$$
Para una partícula acelerada desde el reposo por una diferencia de potencial $\Delta V$ se tiene $K = |q|\,\Delta V$, como se explica en el tema sobre el potencial eléctrico y la energía electrostática. Las energías de las partículas se expresan a menudo en electronvoltios, $1\,\mathrm{eV} = 1{,}60 \cdot 10^{-19}\,\mathrm{J}$.
:::

::::teorema{#moto-elicoidale titolo="Movimiento helicoidal"}
Considérese una partícula de masa $m$ y carga $q$ sometida únicamente a la fuerza magnética en un campo uniforme $\vec{B}$, con velocidad inicial $\vec{v}$ que forma con $\vec{B}$ un ángulo $\varphi$ distinto de $0$ y de $\pi$, y sean
$$
v_\parallel = v\cos\varphi ,
\qquad
v_\perp = v\sin\varphi
$$
las componentes de la velocidad paralela y perpendicular al campo. Entonces la partícula describe una **hélice** de eje paralelo a $\vec{B}$, con periodo $T = \dfrac{2\pi m}{|q|\,B}$ y cuyo radio y paso son
$$
r = \frac{m v_\perp}{|q|\,B} ,
\qquad
p = v_\parallel\,T = \frac{2\pi m\, v_\parallel}{|q|\,B} ,
$$
donde el **paso** $p$ es el desplazamiento a lo largo del eje durante una vuelta. Las partículas cargadas procedentes del espacio que llegan al campo magnético terrestre giran de este modo en torno a las líneas de campo y cerca de los polos producen las auroras. Un protón, de masa $m_p = 1{,}67 \cdot 10^{-27}\,\mathrm{kg}$, con $v = 1{,}0 \cdot 10^6\,\mathrm{m/s}$ que forma un ángulo de $30^\circ$ con un campo de $0{,}20\,\mathrm{T}$, describe una hélice con $r \approx 2{,}6\,\mathrm{cm}$, $T \approx 3{,}3 \cdot 10^{-7}\,\mathrm{s}$ y $p \approx 28\,\mathrm{cm}$.

::grafico{assi=0 uguale=1 linee="0,1 0.126,0.986 0.249,0.944 0.369,0.876 0.482,0.784 0.588,0.669 0.684,0.536 0.77,0.388 0.843,0.228 0.905,0.063 0.954,-0.105 0.991,-0.269 1.015,-0.426 1.028,-0.571 1.031,-0.7 1.025,-0.809 1.011,-0.896 0.991,-0.957 0.968,-0.992 0.944,-0.999 0.92,-0.978 0.898,-0.93 0.882,-0.855 0.871,-0.757 0.869,-0.637 0.877,-0.5 0.896,-0.349 0.926,-0.187 0.969,-0.021 1.024,0.146 1.092,0.309 1.172,0.463 1.263,0.605 1.364,0.729 1.474,0.833 1.59,0.914 1.712,0.969 1.837,0.996 1.963,0.996 2.088,0.969 2.21,0.914 2.326,0.833 2.436,0.729 2.537,0.605 2.628,0.463 2.708,0.309 2.776,0.146 2.831,-0.021 2.874,-0.187 2.904,-0.349 2.923,-0.5 2.931,-0.637 2.929,-0.757 2.918,-0.855 2.902,-0.93 2.88,-0.978 2.856,-0.999 2.832,-0.992 2.809,-0.957 2.789,-0.896 2.775,-0.809 2.769,-0.7 2.772,-0.571 2.785,-0.426 2.809,-0.269 2.846,-0.105 2.895,0.063 2.957,0.228 3.03,0.388 3.116,0.536 3.212,0.669 3.318,0.784 3.431,0.876 3.551,0.944 3.674,0.986 3.8,1 3.926,0.986 4.049,0.944 4.169,0.876 4.282,0.784 4.388,0.669 4.484,0.536 4.57,0.388 4.643,0.228 4.705,0.063 4.754,-0.105 4.791,-0.269 4.815,-0.426 4.828,-0.571 4.831,-0.7 4.825,-0.809 4.811,-0.896 4.791,-0.957 4.768,-0.992 4.744,-0.999 4.72,-0.978 4.698,-0.93 4.682,-0.855 4.671,-0.757 4.669,-0.637 4.677,-0.5 4.696,-0.349 4.726,-0.187 4.769,-0.021 4.824,0.146 4.892,0.309 4.972,0.463 5.063,0.605 5.164,0.729 5.274,0.833 5.39,0.914 5.512,0.969 5.637,0.996 5.763,0.996 5.888,0.969 6.01,0.914 6.126,0.833 6.236,0.729 6.337,0.605 6.428,0.463 6.508,0.309 6.508,0.309" segmenti="-0.4,0,6.8,0;0,1.25,1.9,1.25;0.95,0,0.95,-1" vettori="4.4,2.3,6.4,2.3,B" etichette="0.8,1.45,p;1.07,-0.6,r" xmin=-0.8 xmax=7 ymin=-1.6 ymax=2.8 titolo="Con una velocidad oblicua respecto a $\vec{B}$, la carga describe una hélice de radio $r = \dfrac{m v_\perp}{|q|\,B}$ y paso $p = v_\parallel T$, de eje paralelo al campo"}

:::dimostrazione
Se elige el eje $z$ paralelo al campo, $\vec{B} = B\,\hat{k}$. La fuerza $q\,\vec{v} \times \vec{B}$ es perpendicular a $\hat{k}$, de modo que la aceleración a lo largo de $z$ es nula y $v_z = v_\parallel$ permanece constante. Por tanto, el movimiento a lo largo del eje es rectilíneo uniforme. En el producto vectorial la contribución de la componente $v_z\,\hat{k}$ es nula porque $\hat{k} \times \hat{k} = \vec{0}$. Por ello, la fuerza solo depende de la componente de la velocidad en el plano $xy$, cuyo módulo $v_\perp$ es constante, ya que tanto $v$ como $v_z$ son constantes. Así pues, el movimiento proyectado sobre el plano $xy$ es el de una partícula con velocidad $v_\perp$ perpendicular al campo y, por lo visto sobre el **movimiento circular en un campo magnético uniforme**, es un movimiento circular uniforme de radio $\dfrac{m v_\perp}{|q|\,B}$ y periodo $T$. La composición de un movimiento circular uniforme en el plano $xy$ y de un movimiento rectilíneo uniforme a lo largo de $z$ da lugar a una hélice. En un periodo, la partícula avanza una distancia $v_\parallel\,T$ a lo largo del eje.
:::
::::

## Selector de velocidades y espectrómetro de masas

::::teorema{#selettore-di-velocita titolo="Selector de velocidades"}
En una región hay un campo eléctrico uniforme $\vec{E}$ y un campo magnético uniforme $\vec{B}$ perpendiculares entre sí. En ella entra una partícula cargada con velocidad $\vec{v}$ perpendicular a ambos campos, en el sentido para el que las fuerzas eléctrica y magnética son opuestas, y el peso de la partícula es despreciable. Entonces la partícula atraviesa la región en línea recta si y solo si
$$
v = \frac{E}{B} .
$$
Las partículas más rápidas se desvían en el sentido de la fuerza magnética y las más lentas, en el de la fuerza eléctrica. Una rendija a la salida deja pasar únicamente las partículas con velocidad $\dfrac{E}{B}$, sean cuales sean su masa y su carga. El campo eléctrico suele obtenerse mediante dos placas planas paralelas separadas por una distancia $d$ y entre las que existe una diferencia de potencial $\Delta V$, por lo que $E = \dfrac{\Delta V}{d}$. Con $E = 2{,}0 \cdot 10^4\,\mathrm{V/m}$ y $B = 0{,}10\,\mathrm{T}$ pasan las partículas con $v = 2{,}0 \cdot 10^5\,\mathrm{m/s}$.

::grafico{assi=0 uguale=1 linee="0,1.2 6,1.2;0,-1.2 6,-1.2" segmenti="-1.4,0,7.4,0" vettori="2.6,0,4.1,0,v;2.6,0,2.6,0.95,qvB;2.6,0,2.6,-0.95,qE" punti="2.6,0,pieno" etichette="0.6,1.45,+;1.8,1.45,+;3,1.45,+;4.2,1.45,+;5.4,1.45,+;0.6,-1.75,−;1.8,-1.75,−;3,-1.75,−;4.2,-1.75,−;5.4,-1.75,−;0.63,0.38,⊗;0.63,-0.77,⊗;3.43,0.38,⊗;3.43,-0.77,⊗;4.83,0.38,⊗;4.83,-0.77,⊗" xmin=-1.5 xmax=7.5 ymin=-2.1 ymax=1.9 titolo="En el selector de velocidades, la fuerza eléctrica $q\vec{E}$ y la fuerza magnética $q\vec{v} \times \vec{B}$ son opuestas. Solo la partícula con $v = \dfrac{E}{B}$ sigue en línea recta"}

:::dimostrazione
Sobre la partícula actúa la fuerza $\vec{F} = q\,(\vec{E} + \vec{v} \times \vec{B})$. Los vectores $\vec{v}$, $\vec{E}$ y $\vec{B}$ son perpendiculares dos a dos, de modo que $\vec{v} \times \vec{B}$, perpendicular a $\vec{v}$ y a $\vec{B}$, es paralelo a $\vec{E}$ y la fuerza magnética tiene módulo $|q|\,vB$. Por el sentido elegido para $\vec{v}$, esta fuerza es opuesta a la fuerza eléctrica, de módulo $|q|\,E$. La partícula sigue en línea recta con velocidad constante si y solo si la fuerza total es nula, es decir,
$$
|q|\,E = |q|\,v B
\quad\Longleftrightarrow\quad
v = \frac{E}{B} .
$$
Si $v > \dfrac{E}{B}$ predomina la fuerza magnética y si $v < \dfrac{E}{B}$ predomina la fuerza eléctrica. En ambos casos la trayectoria se curva.
:::
::::

::::teorema{#spettrometro-di-massa titolo="Espectrómetro de masas"}
Unos iones de carga $q$ y masa $m$, con velocidad inicial despreciable, se aceleran mediante una diferencia de potencial $\Delta V$ y entran a través de una rendija en una región con un campo magnético uniforme $\vec{B}$ perpendicular a su velocidad. Tras media vuelta, inciden sobre una placa detectora situada en el plano de la rendija, a una distancia $2r$ de esta, con
$$
r = \frac{1}{B}\sqrt{\frac{2 m\,\Delta V}{|q|}} ,
\qquad
m = \frac{|q|\,B^2 r^2}{2\,\Delta V} .
$$
A igual carga, los iones más pesados describen semicircunferencias mayores. De este modo, el espectrómetro separa los **isótopos** de un elemento, que tienen la misma carga y distintas masas. Las masas atómicas se expresan en unidades de masa atómica, $1\,\mathrm{u} = 1{,}66 \cdot 10^{-27}\,\mathrm{kg}$. Los iones $^{12}\mathrm{C}^+$ y $^{14}\mathrm{C}^+$ acelerados mediante $\Delta V = 2{,}0\,\mathrm{kV}$ en un campo de $0{,}50\,\mathrm{T}$ describen semicircunferencias de radios $4{,}46\,\mathrm{cm}$ y $4{,}82\,\mathrm{cm}$, y sus puntos de impacto están separados por unos $7{,}2\,\mathrm{mm}$.

::grafico{assi=0 uguale=1 curve="-2.0+2.0*cos(t),2.0*sin(t),0,3.1416;-2.3+2.3*cos(t),2.3*sin(t),0,3.1416" linee="-5.6,0 -0.15,0;0.15,0 1.2,0" vettori="0,-1.6,0,-0.2,v" punti="-4.0,0,pieno,m₁;-4.6,0,pieno,m₂;0,0,vuoto,O" segmenti="-2.0,0,-2.0,2.0" etichette="-1.85,0.9,r₁;-5.57,0.53,⊗;-5.57,2.43,⊗;-3.57,0.53,⊗;-3.57,2.43,⊗;-1.37,0.53,⊗;-1.37,2.43,⊗;0.63,0.53,⊗;0.63,2.43,⊗;-2.47,0.93,⊗;0.3,-1.0,iones" xmin=-5.8 xmax=1.6 ymin=-1.8 ymax=3.0 titolo="En el espectrómetro de masas los iones entran por la rendija en $O$ y, tras media vuelta, inciden sobre la placa a una distancia $2r$. El ion más pesado, $m_2 > m_1$, describe la semicircunferencia mayor"}

:::dimostrazione
Durante la aceleración, el campo eléctrico realiza sobre el ion un trabajo $|q|\,\Delta V$, de modo que, por el **teorema de la energía cinética**, con velocidad inicial nula,
$$
|q|\,\Delta V = \frac{1}{2} m v^2
\quad\Longrightarrow\quad
v = \sqrt{\frac{2\,|q|\,\Delta V}{m}} .
$$
En el campo magnético la velocidad es perpendicular a $\vec{B}$, por lo que, según lo visto sobre el **movimiento circular en un campo magnético uniforme**, el ion recorre una circunferencia de radio $r = \dfrac{m v}{|q|\,B}$. Al sustituir la velocidad se obtiene
$$
r = \frac{m}{|q|\,B}\sqrt{\frac{2\,|q|\,\Delta V}{m}} = \frac{1}{B}\sqrt{\frac{2 m\,\Delta V}{|q|}} .
$$
Tras media vuelta, el ion vuelve al plano de la rendija en el punto diametralmente opuesto, a una distancia $2r$. Al elevar al cuadrado y despejar $m$ se obtiene la segunda fórmula.
:::
::::

## Efecto Hall

:::richiamo{titolo="Corriente y velocidad de deriva"}
En un conductor con $n$ portadores de carga $q$ por unidad de volumen que se mueven con velocidad de deriva $\vec{v}_d$, la densidad de corriente es $\vec{J} = n q\,\vec{v}_d$ y la corriente que atraviesa una sección de área $A$ perpendicular al movimiento es $I = n\,|q|\,v_d A$. Véase el tema sobre la corriente eléctrica y los circuitos de corriente continua.
:::

::::teorema{#effetto-hall titolo="Efecto Hall"}
Considérese una lámina conductora de anchura $w$ y espesor $s$, con $n$ portadores de carga $q$ por unidad de volumen, recorrida longitudinalmente por una corriente $I$ e inmersa en un campo magnético uniforme $\vec{B}$ perpendicular a las caras anchas. En régimen estacionario, entre los dos bordes de la lámina se establece la **tensión de Hall**
$$
\Delta V_H = \frac{I B}{n\,|q|\,s} .
$$
La tensión es tanto mayor cuanto menor es la densidad de portadores, por lo que es pequeña en los metales y mucho mayor en los semiconductores. El efecto se utiliza de dos maneras. Con un material conocido, la medida de $\Delta V_H$ permite obtener el campo $B$, y este es el principio de las *sondas de Hall*. Con un campo conocido, la medida permite obtener la densidad y el signo de los portadores. Una lámina de cobre, con $n = 8{,}5 \cdot 10^{28}\,\mathrm{m^{-3}}$ y $s = 0{,}10\,\mathrm{mm}$, recorrida por una corriente $5{,}0\,\mathrm{A}$ en un campo de $1{,}0\,\mathrm{T}$, presenta $\Delta V_H \approx 3{,}7\,\mu\mathrm{V}$.

::grafico{assi=0 uguale=1 poligoni="0,-1.1 6.4,-1.1 6.4,1.1 0,1.1" linee="-1.4,0 0,0;6.4,0 7.6,0" vettori="-1.3,0.25,-0.2,0.25,I;3,0,4.2,0,v;3,0,3,-0.75,F;5,-0.55,5,0.4,E" punti="3,0,pieno" etichette="0.6,-0.95,+;1.6,-0.95,+;2.6,-0.95,+;3.6,-0.95,+;4.6,-0.95,+;5.6,-0.95,+;0.6,0.65,−;1.6,0.65,−;2.6,0.65,−;3.6,0.65,−;4.6,0.65,−;5.6,0.65,−;0.33,1.53,⊙;0.33,-1.87,⊙;1.83,1.53,⊙;1.83,-1.87,⊙;3.33,1.53,⊙;3.33,-1.87,⊙;4.83,1.53,⊙;4.83,-1.87,⊙;6.7,-1.0,w" xmin=-1.6 xmax=7.8 ymin=-2.1 ymax=2.1 titolo="En el efecto Hall con portadores positivos y un campo saliente del plano del papel, la fuerza magnética empuja a los portadores hacia el borde inferior y se forma el campo de Hall $\vec{E}_H$"}

:::dimostrazione
Los portadores se mueven a lo largo de la lámina con velocidad de deriva $\vec{v}_d$ perpendicular a $\vec{B}$, por lo que experimentan una fuerza magnética $q\,\vec{v}_d \times \vec{B}$ de módulo $|q|\,v_d B$ y dirigida a lo ancho de la lámina. Los portadores se acumulan en un borde y dejan en el borde opuesto una carga de signo contrario. Estas cargas producen un campo eléctrico $\vec{E}_H$ a lo ancho de la lámina, cuya fuerza se opone a la fuerza magnética. La acumulación continúa hasta que las dos fuerzas se equilibran, por lo que en régimen estacionario
$$
|q|\,E_H = |q|\,v_d B
\quad\Longrightarrow\quad
E_H = v_d B .
$$
Si se considera uniforme el campo $E_H$ a lo largo de la anchura $w$, se tiene $\Delta V_H = E_H\, w = v_d B w$. La sección de la lámina es $A = w s$, de modo que, por la relación entre la corriente y la velocidad de deriva, $v_d = \dfrac{I}{n\,|q|\,w s}$ y, al sustituir,
$$
\Delta V_H = \frac{I}{n\,|q|\,w s}\, B\, w = \frac{I B}{n\,|q|\,s} .
$$
:::
::::

:::osservazione{#segno-dei-portatori titolo="Signo de los portadores de carga"}
Para una corriente dada, los portadores positivos se mueven en el sentido de la corriente y los negativos, en sentido opuesto. En ambos casos la fuerza magnética $q\,\vec{v}_d \times \vec{B}$ tiene el *mismo* sentido porque cambian de signo tanto $q$ como $\vec{v}_d$, por lo que los portadores se acumulan en el mismo borde. El signo de la carga acumulada en ese borde coincide con el de los portadores y determina qué borde está a mayor potencial. En la mayoría de los metales la medida indica que los portadores son negativos, los electrones. En los semiconductores de tipo $p$ indica que los portadores son positivos, los huecos.
:::

## Fuerza magnética sobre un hilo por el que circula una corriente

::::teorema{#forza-su-un-filo titolo="Fuerza sobre un hilo rectilíneo"}
Un hilo rectilíneo de longitud $\ell$, recorrido por una corriente $I$ e inmerso en un campo magnético uniforme $\vec{B}$, experimenta la fuerza
$$
\vec{F} = I\,\vec{\ell} \times \vec{B} ,
\qquad
F = I \ell B \sin\varphi ,
$$
donde $\vec{\ell}$ es el vector de módulo $\ell$ dirigido a lo largo del hilo en el sentido de la corriente y $\varphi$ es el ángulo entre el hilo y el campo. La fuerza es perpendicular al hilo y al campo, es nula si el hilo es paralelo a $\vec{B}$ y alcanza su valor máximo, $I \ell B$, si es perpendicular. En esta fuerza se basa el funcionamiento de los motores eléctricos y los altavoces. La fuerza entre dos hilos por los que circula corriente, utilizada en la definición histórica del amperio, se estudia en el tema sobre las fuentes del campo magnético. Un hilo de longitud $0{,}50\,\mathrm{m}$, recorrido por una corriente $3{,}0\,\mathrm{A}$ y perpendicular a un campo de $0{,}40\,\mathrm{T}$, experimenta una fuerza $F = 3{,}0 \cdot 0{,}50 \cdot 0{,}40\,\mathrm{N} = 0{,}60\,\mathrm{N}$.

:::dimostrazione
Sean $A$ la sección del hilo, $n$ la densidad de portadores, $q$ su carga y $\vec{v}_d$ la velocidad de deriva. Cada portador experimenta la fuerza $q\,\vec{v}_d \times \vec{B}$ y en el hilo hay $n A \ell$ portadores. La fuerza que experimentan se transmite a la red cristalina del conductor y, por tanto, al hilo. Así pues, la fuerza total es
$$
\vec{F} = n A \ell\; q\,\vec{v}_d \times \vec{B} .
$$
El vector $q\,\vec{v}_d$ tiene el sentido de la corriente, tanto para portadores positivos como para portadores negativos, y módulo $|q|\,v_d$, por lo que $n A \ell\, q\,\vec{v}_d = n\,|q|\,v_d A\;\vec{\ell} = I\,\vec{\ell}$, donde la última igualdad se deduce de la relación entre la corriente y la velocidad de deriva. Al sustituir se obtiene $\vec{F} = I\,\vec{\ell} \times \vec{B}$.
:::
::::

:::richiamo{titolo="Integral de línea de un desplazamiento"}
Si una curva regular $\gamma$ está parametrizada por $\vec{r}(t)$, con $t \in [t_1, t_2]$, la integral de los desplazamientos infinitesimales $d\vec{\ell} = \vec{r}\,'(t)\,dt$ se calcula componente a componente y, por el teorema fundamental del cálculo integral, $\displaystyle\int_\gamma d\vec{\ell} = \vec{r}(t_2) - \vec{r}(t_1)$. Para las integrales de línea, véase el tema sobre curvas e integrales de línea de Cálculo II.
:::

::::teorema{#forza-su-un-filo-curvo titolo="Fuerza sobre un hilo de forma arbitraria"}
Un hilo recorrido por una corriente $I$ en un campo magnético $\vec{B}$ experimenta, en cada tramo infinitesimal $d\vec{\ell}$ orientado en el sentido de la corriente, la fuerza $d\vec{F} = I\,d\vec{\ell} \times \vec{B}$, y la fuerza total es la integral a lo largo del hilo $\gamma$,
$$
\vec{F} = I \int_\gamma d\vec{\ell} \times \vec{B} .
$$
Si el campo es **uniforme** y el hilo va del punto $P$ al punto $Q$, entonces
$$
\vec{F} = I\,\overrightarrow{PQ} \times \vec{B} ,
$$
es decir, la fuerza coincide con la que actúa sobre un hilo rectilíneo de $P$ a $Q$ por el que circula la misma corriente. En particular, una espira cerrada en un campo uniforme experimenta una fuerza total **nula** porque $P = Q$. Sobre una semicircunferencia de radio $R$, perpendicular al campo, actúa una fuerza de módulo $2 I R B$, la misma que sobre el diámetro que une sus extremos.

::grafico{assi=0 uguale=1 curve="4*t,-1.4*sin(pi*t)+0.4*sin(3*pi*t),0,1" segmenti="0,0,4,0" vettori="1.6,-1.8,2.4,-1.8,I;2,0.15,2,1.6,F" punti="0,0,pieno,P;4,0,pieno,Q" etichette="-0.97,-2.77,⊗;-0.97,-1.17,⊗;-0.97,0.73,⊗;-0.97,2.03,⊗;0.43,-2.77,⊗;0.43,-1.17,⊗;0.43,0.73,⊗;0.43,2.03,⊗;1.23,-2.77,⊗;1.23,-1.17,⊗;1.23,0.73,⊗;1.23,2.03,⊗;2.43,-2.77,⊗;2.43,-1.17,⊗;2.43,0.73,⊗;2.43,2.03,⊗;3.23,-2.77,⊗;3.23,-1.17,⊗;3.23,0.73,⊗;3.23,2.03,⊗;4.63,-2.77,⊗;4.63,-1.17,⊗;4.63,0.73,⊗;4.63,2.03,⊗" xmin=-1.2 xmax=5.2 ymin=-2.8 ymax=2.6 titolo="En un campo uniforme, el hilo curvo de $P$ a $Q$ experimenta la misma fuerza $\vec{F} = I\,\overrightarrow{PQ} \times \vec{B}$ que el segmento de trazo discontinuo"}

:::dimostrazione
El tramo $d\vec{\ell}$ es aproximadamente rectilíneo, de modo que, por la expresión de la fuerza sobre un hilo rectilíneo, experimenta una fuerza $d\vec{F} = I\,d\vec{\ell} \times \vec{B}$ y la suma de las contribuciones es la integral. Si $\vec{B}$ es constante, se puede sacar de la integral por la linealidad del producto vectorial,
$$
\vec{F} = I \left( \int_\gamma d\vec{\ell} \right) \times \vec{B} = I\,\overrightarrow{PQ} \times \vec{B} ,
$$
ya que la integral de los desplazamientos infinitesimales a lo largo de una curva de $P$ a $Q$ es el desplazamiento total $\overrightarrow{PQ}$. Para una curva cerrada el desplazamiento total es nulo y, por tanto, la fuerza también lo es.
:::
::::

## Momento de las fuerzas sobre una espira

::::teorema{#momento-su-una-spira titolo="Momento de las fuerzas sobre una espira rectangular"}
Considérese una espira rectangular rígida de lados $a$ y $b$ y área $A = ab$, recorrida por una corriente $I$ e inmersa en un campo magnético uniforme $\vec{B}$ perpendicular a los lados de longitud $a$. Sea $\hat{n}$ el vector unitario normal al plano de la espira orientado según la regla de la mano derecha, es decir, con los dedos curvados en el sentido de la corriente y el pulgar en la dirección y el sentido de $\hat{n}$, y sea $\theta$ el ángulo entre $\hat{n}$ y $\vec{B}$. Entonces la fuerza total sobre la espira es nula y el momento de las fuerzas es
$$
\vec{\tau} = I A\,\hat{n} \times \vec{B} ,
\qquad
\tau = I A B \sin\theta .
$$
El momento tiende a hacer girar la espira hacia la posición en la que $\hat{n}$ es paralelo a $\vec{B}$ y tiene su mismo sentido. Es máximo cuando el campo está contenido en el plano de la espira y es nulo cuando el campo es perpendicular a la espira. Una espira cuadrada de lado $10\,\mathrm{cm}$, recorrida por una corriente $2{,}0\,\mathrm{A}$ en un campo de $0{,}50\,\mathrm{T}$ paralelo a su plano, experimenta un momento $\tau = 2{,}0 \cdot 0{,}010 \cdot 0{,}50\,\mathrm{N\cdot m} = 1{,}0 \cdot 10^{-2}\,\mathrm{N\cdot m}$.

::grafico{assi=0 uguale=1 unicolore=1 linee="1.149,-0.964 -1.149,0.964;-3.2,-2.6 3.2,-2.6;-3.2,2.6 3.2,2.6" vettori="-1.149,0.964,-1.149,2.264,F;1.149,-0.964,1.149,-2.264,−F;0,0,0.9,1.072,n̂;1.4,-2.6,3.1,-2.6,B;1.4,2.6,3.1,2.6" segmenti="0,0,2,0" punti="0,0,pieno" etichette="-1.769,0.814,⊙;1.399,-1.114,⊗;0.55,0.18,θ;-0.6,-0.45,O" xmin=-3.4 xmax=3.4 ymin=-2.9 ymax=2.9 titolo="En la espira rectangular vista en la dirección de los lados de longitud $a$, las fuerzas $\vec{F}$ y $-\vec{F}$ forman un par de brazo $b\sin\theta$ que hace girar $\hat{n}$ hacia $\vec{B}$"}

:::dimostrazione
Se elige un sistema de referencia con $\vec{B} = B\,\hat{\imath}$ y el eje $z$ paralelo a los lados de longitud $a$, con el origen $O$ en el centro de la espira. El vector unitario $\hat{n}$ está entonces en el plano $xy$ y forma un ángulo $\theta$ con el eje $x$. Por la expresión de la fuerza sobre un hilo de forma arbitraria, la fuerza total sobre la espira cerrada es nula, por lo que el momento de las fuerzas no depende del punto de referencia y se calcula respecto a $O$.

- Los lados de longitud $b$ son perpendiculares al eje $z$ y por ellos circulan corrientes opuestas. Las fuerzas que actúan sobre ellos son paralelas al eje $z$, opuestas y aplicadas en los puntos medios de los dos lados, situados ambos sobre el eje $z$. Por tanto, actúan a lo largo de la misma recta y su momento total es nulo.
- Los lados de longitud $a$ son paralelos al eje $z$ y por ellos circulan corrientes opuestas, de modo que, por la expresión de la fuerza sobre un hilo rectilíneo, experimentan las fuerzas $I a B\,\hat{\jmath}$ y $-I a B\,\hat{\jmath}$, que forman un par. El brazo del par es la distancia entre las dos rectas de acción, es decir, la proyección sobre el eje $x$ del lado de longitud $b$. Este lado es perpendicular a $\hat{n}$, por lo que la proyección vale $b\sin\theta$.

El momento del par tiene, por tanto, módulo $I a B \cdot b\sin\theta = I A B \sin\theta$ y está dirigido a lo largo del eje $z$. Al aplicar la regla de la mano derecha al par se comprueba que hace girar $\hat{n}$ hacia $\vec{B}$, es decir, que $\vec{\tau}$ tiene el sentido de $\hat{n} \times \vec{B}$.
:::
::::

## Momento magnético y energía de una espira

:::definizione{#momento-magnetico titolo="Momento magnético"}
Una espira plana de área $A$ recorrida por una corriente $I$ tiene un **momento magnético**
$$
\vec{\mu} = I A\,\hat{n} ,
$$
donde $\hat{n}$ es el vector unitario normal a la espira orientado según la regla de la mano derecha con respecto al sentido de la corriente. Una bobina de $N$ espiras iguales estrechamente arrolladas tiene $\vec{\mu} = N I A\,\hat{n}$. El momento magnético se mide en $\mathrm{A \cdot m^2}$. Con esta magnitud, el momento de las fuerzas en un campo uniforme se escribe
$$
\vec{\tau} = \vec{\mu} \times \vec{B} ,
\qquad
\tau = \mu B \sin\theta ,
$$
y la fórmula es válida para espiras planas de cualquier forma porque una espira se puede aproximar mediante muchas espiras rectangulares estrechas y contiguas cuyas corrientes en los lados comunes se anulan. Una bobina de $50$ espiras de $10\,\mathrm{cm} \times 5{,}0\,\mathrm{cm}$ recorrida por una corriente $2{,}0\,\mathrm{A}$ tiene $\mu = 50 \cdot 2{,}0 \cdot 5{,}0 \cdot 10^{-3}\,\mathrm{A\cdot m^2} = 0{,}50\,\mathrm{A\cdot m^2}$ y, en un campo de $0{,}30\,\mathrm{T}$, experimenta un momento máximo $0{,}15\,\mathrm{N\cdot m}$. Una aguja magnética también tiene un momento magnético, dirigido del polo sur al polo norte, y en un campo externo se orienta de modo que $\vec{\mu}$ sea paralelo a $\vec{B}$ y tenga su mismo sentido.
:::

::::teorema{#energia-momento-magnetico titolo="Energía de un momento magnético en un campo uniforme"}
Una espira rígida con momento magnético $\vec{\mu}$, libre de girar en un campo magnético uniforme $\vec{B}$, tiene una energía potencial
$$
U = -\vec{\mu} \cdot \vec{B} = -\mu B \cos\theta ,
$$
con el cero en la posición $\theta = \dfrac{\pi}{2}$. La energía es mínima, $-\mu B$, para $\theta = 0$, que es una posición de **equilibrio estable**, y máxima, $\mu B$, para $\theta = \pi$, que es una posición de equilibrio inestable. El trabajo que realiza un agente externo para girar lentamente la espira de $\theta_1$ a $\theta_2$ es $W = U(\theta_2) - U(\theta_1)$. Para invertir la orientación de la bobina con $\mu = 0{,}50\,\mathrm{A\cdot m^2}$, de $\theta = 0$ a $\theta = \pi$, en un campo de $0{,}30\,\mathrm{T}$, se requiere un trabajo $W = 2\mu B = 0{,}30\,\mathrm{J}$.

::grafico{f="-cos(x)" xmin=-0.4 xmax=6.8 ymin=-1.6 ymax=1.6 nomi="θ,U" legenda="U = -\mu B \cos\theta" punti="0,-1,pieno;3.1416,1,pieno;6.2832,-1,pieno" etichette="3.0,1.25,π;5.4,-1.4,estable;3.5,1.2,inestable;6.1,-0.75,2π" titolo="Energía $U = -\mu B\cos\theta$ de la espira en unidades de $\mu B$, con un mínimo en $\theta = 0$ (equilibrio estable) y un máximo en $\theta = \pi$ (equilibrio inestable)"}

:::dimostrazione
El momento de las fuerzas magnéticas es perpendicular al plano de $\hat{n}$ y $\vec{B}$ y, por tanto, está dirigido a lo largo del eje de rotación. Su componente sobre el eje, tomada como positiva en el sentido en que aumenta $\theta$, es $\tau_\theta = -\mu B \sin\theta$ porque el momento hace girar $\hat{n}$ hacia $\vec{B}$. En una rotación infinitesimal $d\theta$, el momento realiza el trabajo $\tau_\theta\,d\theta$, como se muestra en el tema sobre la dinámica del sólido rígido, de modo que de $\theta_1$ a $\theta_2$
$$
W_{\text{mag}} = \int_{\theta_1}^{\theta_2} (-\mu B \sin\theta)\,d\theta = \mu B \cos\theta_2 - \mu B \cos\theta_1 .
$$
El trabajo depende solo de los ángulos inicial y final, por lo que al momento magnético se le asocia una energía potencial $U$ con $W_{\text{mag}} = U(\theta_1) - U(\theta_2)$. La función $U(\theta) = -\mu B\cos\theta$ satisface esta igualdad y se anula en $\theta = \dfrac{\pi}{2}$. Se tiene $U'(\theta) = \mu B \sin\theta$, que se anula para $\theta = 0$ y $\theta = \pi$, y $U''(\theta) = \mu B\cos\theta$, que es positiva en $0$ y negativa en $\pi$. Por el criterio de estabilidad del equilibrio, estudiado en el tema sobre el trabajo y la energía de Física I, la primera posición es estable y la segunda inestable. Por último, en una rotación lenta la energía cinética no varía, de modo que el trabajo del agente externo es el opuesto al de las fuerzas magnéticas, $W = -W_{\text{mag}} = U(\theta_2) - U(\theta_1)$.
:::
::::

:::esempio{titolo="Momento magnético orbital del electrón"}
En el modelo de Bohr del átomo de hidrógeno, el electrón recorre una circunferencia de radio $r = 5{,}29 \cdot 10^{-11}\,\mathrm{m}$ con velocidad $v = 2{,}19 \cdot 10^6\,\mathrm{m/s}$. El movimiento equivale a una espira recorrida por una corriente $I = \dfrac{e}{T} = \dfrac{e v}{2\pi r}$, ya que en cada periodo la carga $e$ pasa una vez por cada punto de la órbita. El área de la espira es $\pi r^2$, de modo que
$$
\mu = I\,\pi r^2 = \frac{e v r}{2} = \frac{1{,}60 \cdot 10^{-19} \cdot 2{,}19 \cdot 10^6 \cdot 5{,}29 \cdot 10^{-11}}{2}\,\mathrm{A\cdot m^2} \approx 9{,}27 \cdot 10^{-24}\,\mathrm{A\cdot m^2} .
$$
Este valor es el **magnetón de Bohr**, la unidad natural de los momentos magnéticos atómicos. Puesto que la carga del electrón es negativa, la corriente circula en sentido opuesto al movimiento y el momento magnético es opuesto al momento angular orbital. Los momentos magnéticos atómicos dan origen a las propiedades magnéticas de los materiales, que se estudian en el tema sobre las fuentes del campo magnético.
:::

:::osservazione{#motore-e-galvanometro titolo="Motor eléctrico y galvanómetro"}
En un motor eléctrico de corriente continua una bobina gira en un campo magnético por efecto del momento $\vec{\mu} \times \vec{B}$. Si la corriente circulara siempre en el mismo sentido, la bobina oscilaría en torno a la posición de equilibrio estable. Un conmutador invierte la corriente cada media vuelta, cuando $\vec{\mu}$ pasa por la dirección de $\vec{B}$, de modo que el momento mantiene el mismo sentido de rotación.

En el **galvanómetro** de bobina móvil el campo es radial, de modo que el plano de la bobina contiene siempre la dirección del campo y el momento de las fuerzas magnéticas vale $N I A B$ en cualquier posición. Un muelle en espiral ejerce un momento recuperador $\kappa\,\phi$, proporcional al ángulo de rotación $\phi$. En el equilibrio se cumple $N I A B = \kappa\,\phi$, por lo que el ángulo $\phi = \dfrac{N A B}{\kappa}\, I$ es proporcional a la corriente.
:::
