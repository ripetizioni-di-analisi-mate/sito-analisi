---
titolo: "Campo magnético y fuerza de Lorentz"
sommario: "Qué son los imanes y el campo magnético, cómo se mide el campo mediante la fuerza sobre un hilo por el que circula una corriente, cómo se deduce de ella la fuerza de Lorentz sobre una carga en movimiento, por qué la fuerza de Lorentz no realiza trabajo y cómo el momento de las fuerzas sobre una espira explica el funcionamiento del motor eléctrico y del amperímetro de bobina móvil."
---

## Imanes y líneas de campo

:::definizione{#magneti-e-poli titolo="Imanes y polos magnéticos"}
Un **imán** es un cuerpo que atrae el hierro, el níquel y el cobalto. Un imán en forma de barra, suspendido por el centro y con libertad para girar en un plano horizontal, se orienta en la dirección norte-sur geográfica. El extremo orientado hacia el norte geográfico se llama **polo norte** del imán y el otro, **polo sur**. Al acercar dos imanes se observa que los polos del mismo nombre se repelen y los de distinto nombre se atraen.

Los polos de un imán no se separan. Si se parte un imán por la mitad, cada mitad tiene un polo norte y un polo sur, y ocurre lo mismo si se siguen dividiendo los trozos. En esto los polos magnéticos se diferencian de las cargas eléctricas, porque una carga positiva y una carga negativa sí se pueden separar.
:::

:::definizione{#linee-di-campo titolo="Campo magnético y líneas de campo"}
En la región del espacio que rodea a un imán y en la que otro imán experimenta fuerzas se dice que existe un **campo magnético**. El campo magnético en un punto es un vector $\vec{B}$ cuya dirección y sentido son los que adopta una pequeña aguja magnética, desde el polo sur hasta el polo norte de la aguja. El módulo de $\vec{B}$ se define mediante la fuerza sobre un hilo por el que circula una corriente, como se verá en la definición operativa del campo magnético.

Las **líneas de campo** son líneas orientadas que en cada punto son tangentes a $\vec{B}$ y tienen su mismo sentido. Se visualizan con limaduras de hierro porque cada partícula se comporta como una pequeña aguja magnética y se alinea con el campo. Donde las líneas están más juntas, el campo es más intenso. Fuera de un imán, las líneas salen del polo norte y entran en el polo sur. Dentro del imán continúan desde el polo sur hasta el polo norte. Por tanto, las líneas del campo magnético son **líneas cerradas** y esta propiedad se corresponde con el hecho de que los polos no se separan.

::grafico{assi=0 uguale=1 unicolore=1 poligoni="-1,-0.25 1,-0.25 1,0.25 -1,0.25" linee="1.01,0.04 1.28,0.1 1.55,0.17 1.82,0.24 2.09,0.31 2.36,0.39 2.63,0.47 2.9,0.55 3.16,0.64 3.39,0.71;-3.39,0.71 -3.13,0.62 -2.86,0.54 -2.59,0.45 -2.32,0.37 -2.05,0.3 -1.78,0.23 -1.51,0.16 -1.24,0.1 -1.01,0.04;1.01,-0.04 1.28,-0.1 1.55,-0.17 1.82,-0.24 2.09,-0.31 2.36,-0.39 2.63,-0.47 2.9,-0.55 3.16,-0.64 3.39,-0.71;-3.39,-0.71 -3.13,-0.62 -2.86,-0.54 -2.59,-0.45 -2.32,-0.37 -2.05,-0.3 -1.78,-0.23 -1.51,-0.16 -1.24,-0.1 -1.01,-0.04;1.01,0.12 1.25,0.27 1.48,0.42 1.71,0.58 1.93,0.76 2.14,0.94 2.35,1.13 2.55,1.32 2.74,1.53 2.92,1.74 3.09,1.96 3.27,2.19;-3.27,2.19 -3.1,1.97 -2.93,1.75 -2.74,1.54 -2.55,1.33 -2.36,1.13 -2.15,0.94 -1.94,0.76 -1.72,0.59 -1.49,0.43 -1.25,0.27 -1.01,0.12;1.01,-0.12 1.25,-0.27 1.48,-0.42 1.71,-0.58 1.93,-0.76 2.14,-0.94 2.35,-1.13 2.55,-1.32 2.74,-1.53 2.92,-1.74 3.09,-1.96 3.27,-2.19;-3.27,-2.19 -3.1,-1.97 -2.93,-1.75 -2.74,-1.54 -2.55,-1.33 -2.36,-1.13 -2.15,-0.94 -1.94,-0.76 -1.72,-0.59 -1.49,-0.43 -1.25,-0.27 -1.01,-0.12;0.97,0.26 1.12,0.49 1.25,0.74 1.35,1 1.43,1.27 1.48,1.55 1.51,1.83 1.49,2.2;-1.49,2.2 -1.51,1.92 -1.49,1.64 -1.45,1.36 -1.38,1.09 -1.28,0.83 -1.16,0.57 -0.97,0.26;0.97,-0.26 1.12,-0.49 1.25,-0.74 1.35,-1 1.43,-1.27 1.48,-1.55 1.51,-1.83 1.49,-2.2;-1.49,-2.2 -1.51,-1.92 -1.49,-1.64 -1.45,-1.36 -1.38,-1.09 -1.28,-0.83 -1.16,-0.57 -0.97,-0.26;0.82,0.26 0.82,0.54 0.78,0.82 0.69,1.08 0.54,1.32 0.33,1.49 0.06,1.57 -0.22,1.54 -0.46,1.41 -0.64,1.2 -0.76,0.94 -0.82,0.67 -0.83,0.39 -0.82,0.26;0.82,-0.26 0.82,-0.54 0.78,-0.82 0.69,-1.08 0.54,-1.32 0.33,-1.49 0.06,-1.57 -0.22,-1.54 -0.46,-1.41 -0.64,-1.2 -0.76,-0.94 -0.82,-0.67 -0.83,-0.39 -0.82,-0.26;0.65,0.26 0.48,0.48 0.26,0.65 -0.01,0.71 -0.28,0.64 -0.5,0.46 -0.65,0.26;0.65,-0.26 0.48,-0.48 0.26,-0.65 -0.01,-0.71 -0.28,-0.64 -0.5,-0.46 -0.65,-0.26" vettori="2.09,0.31,2.43,0.41;-2.32,0.37,-1.98,0.28;2.25,1.03,2.5,1.27;-2.25,1.04,-1.99,0.81;1.4,1.14,1.48,1.48;-1.42,1.22,-1.32,0.89;0.06,1.57,-0.29,1.53;0.12,0.7,-0.23,0.69;2.09,-0.31,2.43,-0.41;-2.32,-0.37,-1.98,-0.28;2.25,-1.03,2.5,-1.27;-2.25,-1.04,-1.99,-0.81;1.4,-1.14,1.48,-1.48;-1.42,-1.22,-1.32,-0.89;0.06,-1.57,-0.29,-1.53;0.12,-0.7,-0.23,-0.69" etichette="0.6,-0.08,N;-0.8,-0.08,S" xmin=-3.4 xmax=3.4 ymin=-2.2 ymax=2.2 titolo="Líneas de campo de un imán de barra. Fuera del imán van del polo norte $N$ al polo sur $S$ y están más juntas cerca de los polos, donde el campo es más intenso"}

:::

:::osservazione{#campo-magnetico-terrestre titolo="Campo magnético terrestre"}
La Tierra produce un campo magnético similar al de un gran imán de barra situado en su interior. La aguja de una brújula indica el norte geográfico porque su polo norte es atraído por un polo sur magnético. Por tanto, cerca del polo norte geográfico se encuentra el **polo sur magnético** de la Tierra. El eje magnético está inclinado unos $10^\circ$ respecto al eje de rotación, por lo que la brújula solo indica el norte geográfico de forma aproximada.

En la superficie terrestre, el campo tiene un módulo comprendido entre unos $2{,}5 \cdot 10^{-5}\,\mathrm{T}$ y $6{,}5 \cdot 10^{-5}\,\mathrm{T}$, donde $\mathrm{T}$ es el símbolo del tesla, la unidad de medida del campo magnético. En Italia, el campo vale unos $4{,}5 \cdot 10^{-5}\,\mathrm{T}$ y no es horizontal. Apunta hacia el norte y hacia abajo y forma con el plano horizontal un ángulo llamado **inclinación magnética**, de unos $55^\circ$. La brújula se orienta en la dirección de la componente horizontal del campo porque su aguja solo gira en un plano horizontal.

::grafico{assi=0 uguale=1 unicolore=1 curve="cos(t),sin(t),0,6.29" segmenti="0,-1.7,0,1.7" linee="0.78,0.64 0.99,0.65 1.19,0.62 1.37,0.54 1.52,0.42 1.63,0.27 1.69,0.1 1.7,-0.07 1.64,-0.25 1.54,-0.4 1.4,-0.52 1.22,-0.61 1.02,-0.65 0.78,-0.64;-0.78,0.64 -0.99,0.65 -1.19,0.62 -1.37,0.54 -1.52,0.42 -1.63,0.27 -1.69,0.1 -1.7,-0.07 -1.64,-0.25 -1.54,-0.4 -1.4,-0.52 -1.22,-0.61 -1.02,-0.65 -0.78,-0.64;0.63,0.79 0.9,0.91 1.19,0.98 1.51,1 1.81,0.94 2.09,0.82 2.33,0.65 2.49,0.42 2.59,0.16 2.59,-0.11 2.52,-0.38 2.36,-0.61 2.14,-0.8 1.86,-0.93 1.56,-0.99 1.25,-0.99 0.94,-0.93 0.63,-0.79;-0.63,0.79 -0.9,0.91 -1.19,0.98 -1.51,1 -1.81,0.94 -2.09,0.82 -2.33,0.65 -2.49,0.42 -2.59,0.16 -2.59,-0.11 -2.52,-0.38 -2.36,-0.61 -2.14,-0.8 -1.86,-0.93 -1.56,-0.99 -1.25,-0.99 -0.94,-0.93 -0.63,-0.79;0.52,0.86 0.83,1.1 1.21,1.29 1.63,1.42 2.09,1.46 2.54,1.41 2.96,1.26 3.32,1.02 3.59,0.7 3.76,0.33 3.8,-0.07 3.72,-0.46 3.52,-0.81 3.21,-1.11 2.83,-1.32 2.39,-1.44 1.94,-1.46 1.49,-1.39 1.07,-1.23 0.72,-1.02 0.52,-0.86;-0.52,0.86 -0.83,1.1 -1.21,1.29 -1.63,1.42 -2.09,1.46 -2.54,1.41 -2.96,1.26 -3.32,1.02 -3.59,0.7 -3.76,0.33 -3.8,-0.07 -3.72,-0.46 -3.52,-0.81 -3.21,-1.11 -2.83,-1.32 -2.39,-1.44 -1.94,-1.46 -1.49,-1.39 -1.07,-1.23 -0.72,-1.02 -0.52,-0.86" vettori="1.7,-0.3,1.7,0.3;-1.7,-0.3,-1.7,0.3;2.6,-0.3,2.6,0.3;-2.6,-0.3,-2.6,0.3;3.8,-0.3,3.8,0.3;-3.8,-0.3,-3.8,0.3" etichette="0.12,1.55,norte geográfico;0.12,-1.75,sur geográfico" xmin=-4 xmax=4 ymin=-2 ymax=2 titolo="Líneas del campo magnético terrestre, con el eje magnético dibujado a lo largo del eje de rotación. Fuera de la Tierra, el campo va del hemisferio sur hacia el hemisferio norte, donde se encuentra el polo sur magnético"}

:::

:::osservazione{#versi-perpendicolari-al-foglio titolo="Vectores perpendiculares al papel"}
En los dibujos planos, un vector perpendicular al papel se representa mediante un símbolo. El símbolo $\otimes$ indica un vector **entrante** en el papel y representa la cola de una flecha que se aleja del observador. El símbolo $\odot$ indica un vector **saliente** y representa la punta de una flecha que se acerca. Los mismos símbolos se usan para una corriente que entra en el papel o sale de él. Por tanto, un campo magnético uniforme entrante se dibuja como una cuadrícula regular de símbolos $\otimes$, todos iguales, porque el campo tiene el mismo módulo, la misma dirección y el mismo sentido en todos los puntos.
:::

## Los experimentos de Oersted, Faraday y Ampère

:::osservazione{#esperienza-oersted titolo="Experimento de Oersted"}
En 1820, Oersted colocó un hilo rectilíneo sobre una aguja magnética, paralelo a la aguja. Cuando circula corriente por el hilo, la aguja gira y tiende a situarse perpendicularmente al hilo. Si se invierte el sentido de la corriente, la aguja gira en sentido opuesto. Cuando se interrumpe la corriente, la aguja vuelve a la dirección norte-sur. De este experimento se concluye que **una corriente eléctrica produce un campo magnético**. El campo producido por las corrientes se estudia en el tema sobre las fuentes del campo magnético.
:::

:::osservazione{#esperienza-faraday titolo="Experimento de Faraday"}
En 1821, Faraday observó el efecto inverso. Un hilo por el que circula corriente y que puede moverse libremente cerca de un imán experimenta una fuerza. En su dispositivo, el hilo giraba continuamente alrededor del polo de un imán. Un hilo tenso entre los polos de un imán de herradura es empujado hacia fuera del imán o hacia su interior, según el sentido de la corriente. De este experimento se concluye que **un campo magnético ejerce una fuerza sobre un hilo por el que circula corriente**. En esta fuerza se basan la definición operativa del campo magnético y el motor eléctrico.
:::

:::osservazione{#esperienza-ampere titolo="Experimento de Ampère"}
También en 1820, Ampère estudió dos hilos rectilíneos paralelos, próximos entre sí, por los que circulaba corriente. Los hilos se atraen si las corrientes tienen el mismo sentido y se repelen si tienen sentidos opuestos. Si por uno de los dos hilos no circula corriente, no hay fuerza alguna. De este experimento se concluye que dos corrientes interactúan entre sí incluso en ausencia de imanes, porque cada una produce un campo magnético que actúa sobre la otra.

Los tres experimentos muestran que los fenómenos magnéticos están relacionados con las cargas eléctricas en movimiento. Ampère planteó la hipótesis de que el campo de un imán también lo producen corrientes que circulan en el interior de la materia a escala microscópica. La fuerza entre dos hilos paralelos se calcula en el tema sobre las fuentes del campo magnético, donde sirve para definir el amperio.
:::

## Definición operativa del campo magnético

:::definizione{#campo-magnetico titolo="Definición operativa del campo magnético"}
Se coloca un tramo de hilo rectilíneo de longitud $\ell$, por el que circula la corriente $I$, en un punto donde hay un campo magnético y se mide la fuerza sobre el hilo al variar su orientación. Las medidas dan los siguientes resultados.

- Existe una dirección para la que la fuerza es nula y es la que indica una aguja magnética.
- Cuando el hilo es perpendicular a esa dirección, la fuerza tiene el módulo máximo $F_{\max}$ y $F_{\max}$ es directamente proporcional tanto a $I$ como a $\ell$.

Por tanto, el cociente $\dfrac{F_{\max}}{I \ell}$ no depende del hilo y mide la intensidad del campo en el punto. El campo magnético $\vec{B}$ es el vector que tiene la dirección y el sentido de la aguja magnética y cuyo módulo es
$$
B = \frac{F_{\max}}{I \ell} .
$$
En el Sistema Internacional, el campo magnético se mide en **teslas**, $1\,\mathrm{T} = 1\,\mathrm{N/(A\cdot m)}$. Un campo de $1\,\mathrm{T}$ ejerce una fuerza de $1\,\mathrm{N}$ sobre un hilo de longitud $1\,\mathrm{m}$ por el que circula una corriente de $1\,\mathrm{A}$ y que es perpendicular al campo. Por ejemplo, un hilo de longitud $20\,\mathrm{cm}$ por el que circula una corriente de $3{,}0\,\mathrm{A}$ y que es perpendicular al campo experimenta una fuerza $0{,}36\,\mathrm{N}$. Por tanto,
$$
B = \frac{0{,}36\,\mathrm{N}}{3{,}0\,\mathrm{A} \cdot 0{,}20\,\mathrm{m}} = 0{,}60\,\mathrm{T} .
$$
:::

:::esempio{titolo="Órdenes de magnitud del campo magnético"}
El tesla es una unidad grande. El campo terrestre vale unos $5 \cdot 10^{-5}\,\mathrm{T}$, un imán de laboratorio produce cerca de los polos campos del orden de $0{,}1\,\mathrm{T}$ y los imanes de los equipos de resonancia magnética alcanzan varios teslas. Por tanto, un hilo de longitud $1{,}0\,\mathrm{m}$ por el que circula una corriente de $10\,\mathrm{A}$ y que es perpendicular al campo terrestre experimenta la fuerza
$$
F = B I \ell = 5 \cdot 10^{-5} \cdot 10 \cdot 1{,}0\,\mathrm{N} = 5 \cdot 10^{-4}\,\mathrm{N} ,
$$
igual al peso de un cuerpo de unos $0{,}05\,\mathrm{g}$. Por este motivo, en los experimentos de laboratorio se utilizan imanes o bobinas que producen campos miles de veces más intensos.
:::

## Fuerza sobre un hilo por el que circula corriente

:::richiamo{titolo="Producto vectorial"}
Sean $\vec{a}$ y $\vec{b}$ dos vectores que forman un ángulo $\alpha$, con $0 \leq \alpha \leq 180^\circ$. El producto vectorial $\vec{a} \times \vec{b}$ es el vector perpendicular tanto a $\vec{a}$ como a $\vec{b}$, de módulo $a\,b \sin\alpha$, cuyo sentido viene dado por la regla de la mano derecha. Además, $\vec{b} \times \vec{a} = -\,\vec{a} \times \vec{b}$ y el producto es nulo si los dos vectores son paralelos.
:::

:::teorema{#forza-su-un-filo titolo="Fuerza sobre un hilo rectilíneo"}
Un hilo rectilíneo de longitud $\ell$, por el que circula la corriente $I$ y que está inmerso en un campo magnético uniforme $\vec{B}$, experimenta la fuerza
$$
\vec{F} = I\,\vec{\ell} \times \vec{B} ,
\qquad
F = I \ell B \sin\alpha ,
$$
donde $\vec{\ell}$ es el vector de módulo $\ell$ dirigido a lo largo del hilo en el sentido de la corriente y $\alpha$ es el ángulo entre el hilo y el campo. Es una ley experimental que extiende la definición operativa del campo magnético a un hilo de orientación cualquiera. La fuerza es perpendicular tanto al hilo como al campo. Es nula cuando el hilo es paralelo a $\vec{B}$, porque $\sin 0^\circ = 0$, y es máxima, $I \ell B$, cuando el hilo es perpendicular a $\vec{B}$.

La ley permite calcular la fuerza sobre cada tramo rectilíneo de un circuito inmerso en un campo uniforme. Por ejemplo, un hilo de longitud $0{,}50\,\mathrm{m}$, por el que circula una corriente de $2{,}0\,\mathrm{A}$ y que está inclinado $30^\circ$ respecto a un campo de $0{,}20\,\mathrm{T}$, experimenta la fuerza
$$
F = 2{,}0 \cdot 0{,}50 \cdot 0{,}20 \cdot \sin 30^\circ\,\mathrm{N} = 0{,}10\,\mathrm{N} .
$$

::grafico{assi=0 uguale=1 linee="-3,0 3,0" vettori="-1.6,0.3,-0.2,0.3,I;0.6,0,0.6,1.6,F" etichette="-2.7,-1.9,⊗;-2.7,-0.9,⊗;-2.7,1.1,⊗;-2.7,2.1,⊗;-1.7,-1.9,⊗;-1.7,-0.9,⊗;-1.7,1.1,⊗;-1.7,2.1,⊗;-0.6,-1.9,⊗;-0.6,-0.9,⊗;-0.6,1.1,⊗;-0.6,2.1,⊗;0.4,-1.9,⊗;0.4,-0.9,⊗;1.4,-1.9,⊗;1.4,-0.9,⊗;1.4,1.1,⊗;1.4,2.1,⊗;2.4,-1.9,⊗;2.4,-0.9,⊗;2.4,1.1,⊗;2.4,2.1,⊗" xmin=-3.2 xmax=3.2 ymin=-2.2 ymax=2.4 titolo="Hilo por el que circula la corriente $I$ hacia la derecha en un campo uniforme entrante en el papel ($\otimes$). La fuerza $\vec{F} = I\,\vec{\ell} \times \vec{B}$ es perpendicular al hilo y se dirige hacia arriba"}

:::

:::osservazione{#regola-mano-destra titolo="Regla de la mano derecha"}
El sentido de $\vec{\ell} \times \vec{B}$ se determina con la mano derecha abierta. Se coloca el pulgar en el sentido de la corriente y los demás dedos en el sentido del campo. La fuerza sale de la palma perpendicularmente a la mano. En la figura del hilo, la corriente va hacia la derecha y el campo entra en el papel. Con el pulgar hacia la derecha y los dedos dirigidos hacia el interior del papel, la palma mira hacia arriba, por lo que la fuerza se dirige hacia arriba. Si se invierte la corriente o el campo, la fuerza cambia de sentido. Si se invierten ambos, la fuerza sigue siendo la misma.
:::

:::attenzione
La fuerza magnética sobre un hilo es perpendicular al campo. Esto la distingue de la fuerza eléctrica sobre una carga positiva, que tiene la dirección del campo eléctrico. Por ejemplo, un hilo horizontal por el que circula corriente hacia el este, en un campo dirigido hacia el norte, experimenta una fuerza vertical hacia arriba y *ninguna* fuerza en la dirección norte-sur.
:::

## Fuerza de Lorentz

:::richiamo{titolo="Intensidad de corriente"}
Si a través de una sección de un conductor pasa la carga $\Delta q$ en el intervalo de tiempo $\Delta t$, la intensidad de corriente es $I = \dfrac{\Delta q}{\Delta t}$. El sentido de la corriente es aquel en el que se mueven las cargas positivas y es opuesto al movimiento de los electrones.
:::

::::teorema{#forza-di-lorentz titolo="Fuerza de Lorentz"}
Una carga puntual $q$ que se mueve con velocidad $\vec{v}$ en un campo magnético $\vec{B}$ experimenta la fuerza
$$
\vec{F} = q\,\vec{v} \times \vec{B} ,
\qquad
F = |q|\,v B \sin\alpha ,
$$
donde $\alpha$ es el ángulo entre $\vec{v}$ y $\vec{B}$. Esta fuerza se llama **fuerza de Lorentz**. Es perpendicular tanto a la velocidad como al campo. Es nula para una carga en reposo y para una carga que se mueve paralelamente a $\vec{B}$, y es máxima, $|q|\,vB$, cuando la velocidad es perpendicular al campo. Para una carga positiva, el sentido se determina con la regla de la mano derecha, con el pulgar a lo largo de $\vec{v}$. Para una carga negativa, el sentido es el opuesto.

La fuerza de Lorentz sirve para describir el movimiento de las partículas cargadas en los campos magnéticos, que se estudia en el tema sobre el movimiento de las cargas en los campos eléctrico y magnético. Por ejemplo, un protón que se mueve a $3{,}0 \cdot 10^5\,\mathrm{m/s}$ perpendicularmente a un campo de $0{,}40\,\mathrm{T}$ experimenta la fuerza
$$
F = e v B = 1{,}60 \cdot 10^{-19} \cdot 3{,}0 \cdot 10^5 \cdot 0{,}40\,\mathrm{N} = 1{,}9 \cdot 10^{-14}\,\mathrm{N} ,
$$
con $e = 1{,}60 \cdot 10^{-19}\,\mathrm{C}$.

:::dimostrazione
La idea es considerar la fuerza sobre el hilo como la suma de las fuerzas sobre las cargas que se mueven en él. Se considera un tramo de hilo de longitud $\ell$, perpendicular al campo, que contiene $N$ portadores de carga $q > 0$, todos con velocidad $v$ a lo largo del hilo.

Un portador tarda un tiempo $\Delta t = \dfrac{\ell}{v}$ en recorrer el tramo. En ese tiempo, los $N$ portadores del tramo atraviesan la sección final, por lo que pasa la carga $\Delta q = N q$. Por la definición de intensidad de corriente se tiene, por tanto,
$$
I = \frac{\Delta q}{\Delta t} = \frac{N q}{\dfrac{\ell}{v}} = \frac{N q v}{\ell} ,
\qquad
\text{es decir}
\qquad
I \ell = N q v .
$$
Según la ley de la **fuerza sobre un hilo rectilíneo**, el tramo experimenta la fuerza $F = I \ell B = N q v B$. Esta fuerza es la suma de las fuerzas sobre los $N$ portadores, que son iguales entre sí, por lo que cada portador experimenta la fuerza
$$
\frac{F}{N} = q v B .
$$
Si el hilo forma un ángulo $\alpha$ con el campo, el mismo cálculo con $F = I \ell B \sin\alpha$ da $q v B \sin\alpha$. También la dirección y el sentido coinciden porque la velocidad de los portadores positivos tiene el sentido de la corriente. Por tanto, $I\,\vec{\ell} = N q\,\vec{v}$ y la fuerza sobre un portador es $\dfrac{1}{N}\,I\,\vec{\ell} \times \vec{B} = q\,\vec{v} \times \vec{B}$.

Si los portadores son negativos, como los electrones en los metales, se mueven en sentido opuesto a la corriente. El producto $q\,\vec{v}$ vuelve a tener entonces el sentido de la corriente, por lo que la fórmula $\vec{F} = q\,\vec{v} \times \vec{B}$ también es válida para ellos.
:::
::::

:::esempio{titolo="Sentido de la fuerza sobre un protón y sobre un electrón"}
Un protón se mueve en el plano del papel hacia la derecha con velocidad $v = 2{,}0 \cdot 10^6\,\mathrm{m/s}$, en un campo uniforme de $5{,}0\,\mathrm{mT}$ entrante en el papel. Con el pulgar hacia la derecha y los dedos hacia el interior del papel, la palma de la mano derecha mira hacia arriba, por lo que la fuerza sobre el protón se dirige hacia arriba y vale
$$
F = e v B = 1{,}60 \cdot 10^{-19} \cdot 2{,}0 \cdot 10^6 \cdot 5{,}0 \cdot 10^{-3}\,\mathrm{N} = 1{,}6 \cdot 10^{-15}\,\mathrm{N} .
$$
Un electrón con la misma velocidad tiene carga $-e$, por lo que experimenta una fuerza del mismo módulo dirigida hacia abajo. La masa del electrón es $m_e = 9{,}11 \cdot 10^{-31}\,\mathrm{kg}$, de modo que su aceleración es $a = \dfrac{F}{m_e} \approx 1{,}8 \cdot 10^{15}\,\mathrm{m/s^2}$, mientras que su peso, de unos $9 \cdot 10^{-30}\,\mathrm{N}$, es totalmente despreciable frente a la fuerza magnética.

::grafico{assi=0 uguale=1 vettori="0,0,1.8,0,v;0,0,0,1.5,F" punti="0,0,pieno" etichette="-0.5,-0.4,+e;-2.4,-1.6,⊗;-2.4,-0.5,⊗;-2.4,0.9,⊗;-2.4,2,⊗;-1.3,-1.6,⊗;-1.3,-0.5,⊗;-1.3,0.9,⊗;-1.3,2,⊗;1,-1.6,⊗;1,0.9,⊗;1,2,⊗;2.3,-1.6,⊗;2.3,-0.5,⊗;2.3,0.9,⊗;2.3,2,⊗" xmin=-2.8 xmax=2.8 ymin=-2 ymax=2.4 titolo="Protón con velocidad $\vec{v}$ hacia la derecha en un campo entrante en el papel ($\otimes$). La fuerza de Lorentz $\vec{F} = e\,\vec{v} \times \vec{B}$ es perpendicular a $\vec{v}$ y se dirige hacia arriba"}

:::

:::attenzione
Un campo magnético no actúa sobre una carga en reposo. Por ejemplo, una pequeña esfera cargada que cuelga de un hilo aislante entre los polos de un imán permanece en reposo en su posición de equilibrio porque $v = 0$ y, por tanto, $q\,\vec{v} \times \vec{B} = \vec{0}$. En cambio, un campo eléctrico actúa sobre una carga en reposo con la fuerza $q\vec{E}$.
:::

## Trabajo de la fuerza de Lorentz

:::richiamo{titolo="Trabajo y teorema de la energía cinética"}
Una fuerza constante $\vec{F}$ que actúa sobre un cuerpo durante un desplazamiento $\Delta\vec{s}$ realiza el trabajo $W = F\,\Delta s \cos\theta$, donde $\theta$ es el ángulo entre la fuerza y el desplazamiento. El trabajo total de las fuerzas que actúan sobre un cuerpo de masa $m$ es igual a la variación de su energía cinética $K = \dfrac{1}{2} m v^2$, es decir, $W = \Delta K$.
:::

::::teorema{#lavoro-forza-lorentz titolo="Trabajo nulo de la fuerza de Lorentz"}
La fuerza de Lorentz sobre una carga que se mueve en un campo magnético realiza un trabajo nulo a lo largo de cualquier trayectoria. En consecuencia, si sobre la carga solo actúa la fuerza de Lorentz, la energía cinética y el módulo de la velocidad permanecen constantes y solo varía la dirección de la velocidad. En este tema, el trabajo se representa por $W$ porque en esta materia la letra $L$ indica la inductancia.

El teorema permite entender que un campo magnético curva la trayectoria de las partículas cargadas sin aumentar ni reducir su rapidez. Por ejemplo, un electrón con velocidad $1{,}0 \cdot 10^7\,\mathrm{m/s}$ tiene una energía cinética
$$
K = \frac{1}{2} m_e v^2 = \frac{1}{2} \cdot 9{,}11 \cdot 10^{-31} \cdot \left( 1{,}0 \cdot 10^7 \right)^2\,\mathrm{J} \approx 4{,}6 \cdot 10^{-17}\,\mathrm{J} ,
$$
es decir, unos $285\,\mathrm{eV}$, con $1\,\mathrm{eV} = 1{,}60 \cdot 10^{-19}\,\mathrm{J}$. Tras atravesar un campo magnético, el electrón tiene la misma energía cinética y el mismo módulo de la velocidad, con una dirección distinta. Para cambiar la energía de una partícula cargada se necesita un campo eléctrico.

:::dimostrazione
Se divide la trayectoria en tramos recorridos en intervalos de tiempo $\Delta t$ muy pequeños. En cada intervalo, la velocidad es prácticamente constante, por lo que el desplazamiento es $\Delta\vec{s} = \vec{v}\,\Delta t$ y tiene la dirección y el sentido de la velocidad.

La fuerza de Lorentz $q\,\vec{v} \times \vec{B}$ es perpendicular a $\vec{v}$ por la definición de producto vectorial, por lo que también es perpendicular a $\Delta\vec{s}$. El ángulo entre la fuerza y el desplazamiento es, por tanto, $\theta = 90^\circ$ y el trabajo en el tramo es
$$
W = F\,\Delta s \cos 90^\circ = 0 .
$$
El trabajo a lo largo de toda la trayectoria es la suma de los trabajos en cada tramo y, por tanto, es nulo. Si la fuerza de Lorentz es la única fuerza, por el **teorema de la energía cinética** se tiene $\Delta K = W = 0$, por lo que $\dfrac{1}{2} m v^2$ permanece constante y, con ella, el módulo $v$ de la velocidad.
:::
::::

## Momento de las fuerzas sobre una espira

:::richiamo{titolo="Momento de un par de fuerzas"}
Dos fuerzas con el mismo módulo $F$, sentidos opuestos y rectas de acción paralelas separadas por una distancia $d$ forman un **par de fuerzas**. La resultante del par es nula y su momento tiene módulo $M = F d$, donde $d$ se llama brazo del par.
:::

::::teorema{#momento-su-una-spira titolo="Momento de las fuerzas sobre una espira rectangular"}
Por una espira rectangular rígida, de lados $a$ y $b$ y área $S = ab$, circula la corriente $I$. La espira puede girar alrededor de un eje que pasa por su centro y es paralelo a los lados de longitud $a$. La espira está inmersa en un campo magnético uniforme $\vec{B}$ perpendicular al eje. Sea $\hat{n}$ el vector unitario perpendicular al plano de la espira, orientado según la regla de la mano derecha. Con los dedos curvados en el sentido de la corriente, el pulgar indica $\hat{n}$. Sea $\theta$ el ángulo entre $\hat{n}$ y $\vec{B}$. Entonces la fuerza total sobre la espira es nula y el momento de las fuerzas $\vec{M}$ tiene módulo
$$
M = I S B \sin\theta .
$$
El momento hace girar la espira hacia la posición en la que $\hat{n}$ tiene la dirección y el sentido de $\vec{B}$. Es máximo, $I S B$, cuando el campo es paralelo al plano de la espira ($\theta = 90^\circ$) y es nulo cuando el campo es perpendicular a la espira ($\theta = 0^\circ$ o $\theta = 180^\circ$). El momento de las fuerzas se representa por $\vec{M}$ porque en esta materia la letra $\tau$ indica la constante de tiempo. En este momento se basan el motor eléctrico y el amperímetro de bobina móvil. Por ejemplo, una espira de $10\,\mathrm{cm} \times 5{,}0\,\mathrm{cm}$ por la que circula una corriente de $2{,}0\,\mathrm{A}$ en un campo de $0{,}40\,\mathrm{T}$ paralelo a su plano está sometida al momento
$$
M = 2{,}0 \cdot 0{,}10 \cdot 0{,}050 \cdot 0{,}40\,\mathrm{N\cdot m} = 4{,}0 \cdot 10^{-3}\,\mathrm{N\cdot m} .
$$

::grafico{assi=0 uguale=1 linee="-0.75,1.3 0.75,-1.3" vettori="-0.75,1.3,-0.75,2.3,F;0.75,-1.3,0.75,-2.3,−F;0,0,1.21,0.7,n̂;-2.6,-2.3,-1.2,-2.3,B" segmenti="0,0,1.6,0;-0.75,1.3,-0.75,-0.4;0.75,-1.3,0.75,0.4" punti="0,0,pieno" etichette="-1.25,1.2,⊙;0.95,-1.45,⊗;0.62,0.06,θ" xmin=-2.8 xmax=2.8 ymin=-2.6 ymax=2.6 titolo="Espira vista a lo largo del eje de rotación. La corriente sale del papel ($\odot$) en un lado y entra ($\otimes$) en el otro. Las fuerzas $\vec{F}$ y $-\vec{F}$ forman un par de brazo $b \sin\theta$ que hace girar $\hat{n}$ hacia $\vec{B}$"}

:::dimostrazione
La idea es calcular la fuerza sobre cada uno de los cuatro lados con la ley de la **fuerza sobre un hilo rectilíneo** y después sumar sus efectos.

Por los dos lados de longitud $b$ circulan corrientes opuestas, por lo que experimentan fuerzas opuestas. Cada una de estas fuerzas es perpendicular al lado y al campo, de modo que es paralela al eje de rotación. Las dos fuerzas están aplicadas en los puntos medios de los lados, que se encuentran ambos sobre el eje, por lo que tienen la misma recta de acción. En consecuencia, su suma es nula y su momento total es nulo.

Los dos lados de longitud $a$ son paralelos al eje y, por tanto, perpendiculares al campo. Cada uno experimenta una fuerza de módulo
$$
F = I a B ,
$$
perpendicular al campo. Las corrientes en los dos lados tienen sentidos opuestos, por lo que las dos fuerzas son opuestas y forman un par, como muestra la figura. Por tanto, la resultante de las fuerzas sobre la espira es nula.

El brazo del par es la distancia entre las rectas de acción de las dos fuerzas, es decir, la proyección del lado de longitud $b$ sobre la dirección de $\vec{B}$. El lado $b$ es perpendicular a $\hat{n}$ y $\hat{n}$ forma un ángulo $\theta$ con $\vec{B}$. Por tanto, el lado $b$ forma un ángulo $90^\circ - \theta$ con $\vec{B}$ y su proyección vale $b \cos(90^\circ - \theta) = b \sin\theta$. Para el momento de un par se obtiene así
$$
M = F \cdot b \sin\theta = I a B \cdot b \sin\theta = I S B \sin\theta .
$$
:::
::::

:::definizione{#momento-magnetico titolo="Momento magnético"}
El **momento magnético** de una espira plana de área $S$ por la que circula la corriente $I$ es el vector
$$
\vec{\mu} = I S\,\hat{n} ,
$$
donde $\hat{n}$ es el vector unitario normal a la espira orientado según la regla de la mano derecha. Una bobina de $N$ espiras iguales estrechamente arrolladas tiene un momento magnético $\vec{\mu} = N I S\,\hat{n}$ porque los momentos de las espiras individuales se suman. El momento magnético se mide en $\mathrm{A\cdot m^2}$. Con esta magnitud, el momento de las fuerzas sobre una espira en un campo uniforme se escribe
$$
\vec{M} = \vec{\mu} \times \vec{B} ,
\qquad
M = \mu B \sin\theta ,
$$
y la fórmula es válida para espiras planas de cualquier forma, incluidas las circulares. El momento magnético reúne en un solo vector las propiedades de la espira que intervienen en el campo, es decir, corriente, área, número de espiras y orientación. Por ejemplo, una bobina de $50$ espiras circulares de radio $2{,}0\,\mathrm{cm}$ por la que circula una corriente de $0{,}50\,\mathrm{A}$ tiene
$$
\mu = N I \pi r^2 = 50 \cdot 0{,}50 \cdot \pi \cdot \left( 0{,}020 \right)^2\,\mathrm{A\cdot m^2} \approx 3{,}1 \cdot 10^{-2}\,\mathrm{A\cdot m^2} ,
$$
y en un campo de $0{,}20\,\mathrm{T}$ está sometida como máximo al momento $\mu B \approx 6{,}3 \cdot 10^{-3}\,\mathrm{N\cdot m}$.
:::

:::osservazione{#equilibrio-spira titolo="Posiciones de equilibrio y aguja magnética"}
El momento de las fuerzas se anula para $\theta = 0^\circ$ y para $\theta = 180^\circ$, por lo que en estas dos posiciones la espira está en equilibrio. Para $\theta = 0^\circ$, el momento magnético tiene el sentido del campo. Si se gira la espira ligeramente, el momento de las fuerzas la hace volver a su posición porque siempre hace girar $\vec{\mu}$ hacia $\vec{B}$, por lo que el equilibrio es **estable**. Para $\theta = 180^\circ$, el momento magnético es opuesto al campo. Un pequeño giro aleja la espira de esta posición y el equilibrio es **inestable**. Por ejemplo, la bobina con $\mu = 3{,}1 \cdot 10^{-2}\,\mathrm{A\cdot m^2}$ girada $10^\circ$ respecto a la posición estable, en un campo de $0{,}20\,\mathrm{T}$, está sometida a un momento recuperador $\mu B \sin 10^\circ \approx 1{,}1 \cdot 10^{-3}\,\mathrm{N\cdot m}$.

Una aguja magnética también tiene un momento magnético dirigido desde su polo sur hasta su polo norte. En un campo externo, la aguja gira hasta la posición de equilibrio estable, con $\vec{\mu}$ en el sentido de $\vec{B}$. Este es el motivo por el que la aguja de una brújula indica la dirección y el sentido del campo magnético.
:::

## Motor eléctrico y amperímetro de bobina móvil

:::osservazione{#motore-elettrico titolo="Motor eléctrico de corriente continua"}
Un **motor eléctrico de corriente continua** transforma energía eléctrica en energía mecánica. Está formado por una bobina de $N$ espiras que puede girar en un campo magnético producido por un imán fijo y por un **conmutador**. El conmutador es un anillo dividido en dos mitades soldadas a los extremos de la bobina, sobre las que se deslizan dos contactos fijos conectados al generador.

Con la corriente siempre en el mismo sentido, la bobina giraría hasta la posición de equilibrio estable y oscilaría alrededor de ella porque, al sobrepasar esa posición, el momento de las fuerzas cambia de sentido. El conmutador invierte la corriente en la bobina cada media vuelta, en el instante en que $\vec{\mu}$ pasa por la dirección de $\vec{B}$. Así, $\vec{\mu}$ también cambia de sentido, el momento de las fuerzas mantiene siempre el mismo sentido de giro y su módulo vale $N I S B\,|\sin\theta|$.

Por ejemplo, una bobina de $100$ espiras de área $20\,\mathrm{cm^2}$ por la que circula una corriente de $3{,}0\,\mathrm{A}$ en un campo de $0{,}50\,\mathrm{T}$ está sometida a un momento máximo
$$
M_{\max} = N I S B = 100 \cdot 3{,}0 \cdot 20 \cdot 10^{-4} \cdot 0{,}50\,\mathrm{N\cdot m} = 0{,}30\,\mathrm{N\cdot m} .
$$
En los motores reales hay varias bobinas inclinadas entre sí, de modo que el momento total es casi constante durante el giro.

::grafico{f="sin(x);abs(sin(x))" xmin=-0.5 xmax=7 ymin=-1.5 ymax=1.5 nomi="θ,M" legenda="M = \mu B \sin\theta;M = \mu B\,|\sin\theta|" etichette="3,-0.3,π;6.15,-0.3,2π" titolo="Momento de las fuerzas sobre la bobina en función del ángulo, en unidades de $\mu B$. Sin conmutador cambia de signo cada media vuelta y con el conmutador tiene siempre el mismo sentido"}

:::

:::osservazione{#amperometro-bobina-mobile titolo="Amperímetro de bobina móvil"}
En el **amperímetro de bobina móvil**, una bobina de $N$ espiras de área $S$ gira alrededor de un eje entre las piezas polares de un imán, que tienen la forma de dos superficies cilíndricas cóncavas. En el interior de la bobina hay un cilindro fijo de hierro. Con esta forma, el campo en el espacio donde se mueven los lados de la bobina es **radial**, es decir, está dirigido a lo largo de los radios del cilindro y tiene el mismo módulo $B$ en cualquier posición de la bobina.

El campo radial es siempre paralelo al plano de la bobina, por lo que $\theta = 90^\circ$ y el momento de las fuerzas tiene el valor máximo $N I S B$ para cualquier ángulo de giro. A la bobina están unidos una aguja indicadora y un muelle en espiral que ejerce un momento recuperador proporcional al ángulo de giro $\varphi$, de módulo $k \varphi$, con $\varphi$ en radianes. La constante $k$ se llama constante de torsión del muelle y se mide en $\mathrm{N\cdot m/rad}$. La aguja se detiene cuando los dos momentos son iguales en módulo, es decir, cuando
$$
N I S B = k \varphi
\qquad
\Longrightarrow
\qquad
\varphi = \frac{N S B}{k}\,I .
$$
Por tanto, el ángulo de giro es directamente proporcional a la corriente y la escala del instrumento tiene marcas equidistantes. Por ejemplo, con $N = 100$, $S = 1{,}0\,\mathrm{cm^2}$, $B = 0{,}20\,\mathrm{T}$ y $k = 1{,}0 \cdot 10^{-6}\,\mathrm{N\cdot m/rad}$, una corriente de $0{,}20\,\mathrm{mA}$ hace girar la aguja un ángulo de
$$
\varphi = \frac{100 \cdot 1{,}0 \cdot 10^{-4} \cdot 0{,}20}{1{,}0 \cdot 10^{-6}} \cdot 2{,}0 \cdot 10^{-4}\,\mathrm{rad} = 0{,}40\,\mathrm{rad} \approx 23^\circ .
$$

::grafico{assi=0 uguale=1 unicolore=1 poligoni="0.85,0 0.83,0.19 0.77,0.37 0.66,0.53 0.53,0.66 0.37,0.77 0.19,0.83 0,0.85 -0.19,0.83 -0.37,0.77 -0.53,0.66 -0.66,0.53 -0.77,0.37 -0.83,0.19 -0.85,0 -0.83,-0.19 -0.77,-0.37 -0.66,-0.53 -0.53,-0.66 -0.37,-0.77 -0.19,-0.83 0,-0.85 0.19,-0.83 0.37,-0.77 0.53,-0.66 0.66,-0.53 0.77,-0.37 0.83,-0.19;-1,1.43 -1.24,1.24 -1.43,1 -1.59,0.74 -1.69,0.45 -1.74,0.15 -1.74,-0.15 -1.69,-0.45 -1.59,-0.74 -1.43,-1 -1.24,-1.24 -1,-1.43 -3,-1.45 -3,1.45;1,-1.43 1.24,-1.24 1.43,-1 1.59,-0.74 1.69,-0.45 1.74,-0.15 1.74,0.15 1.69,0.45 1.59,0.74 1.43,1 1.24,1.24 1,1.43 3,1.45 3,-1.45" vettori="-1.68,0.61,-0.92,0.34;-1.68,-0.61,-0.92,-0.34;0.92,-0.34,1.68,-0.61;0.92,0.34,1.68,0.61;-1.22,0.44,-1.02,1,F;1.22,-0.44,1.02,-1,F" segmenti="-1.22,0.44,1.22,-0.44" etichette="-2.5,-0.1,N;2.3,-0.1,S;-1.6,0.55,⊙;1.3,-0.3,⊗" xmin=-3 xmax=3 ymin=-1.8 ymax=1.8 titolo="Amperímetro de bobina móvil visto desde arriba. Entre las piezas polares $N$ y $S$ y el cilindro de hierro, el campo es radial, por lo que siempre es paralelo al plano de la bobina (línea discontinua) y el momento de las fuerzas vale $N I S B$ en cualquier posición"}

:::
