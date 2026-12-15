---
titolo: "El átomo de Bohr, las ondas de materia y el principio de incertidumbre"
sommario: "Se estudia cómo los espectros de líneas y el experimento de Rutherford condujeron al modelo atómico de Bohr, cómo se deducen los radios y los niveles de energía del átomo de hidrógeno, qué son las ondas de materia de De Broglie, qué establece el principio de incertidumbre de Heisenberg y cómo se calculan los niveles de energía de una partícula en una caja."
---

## Espectros atómicos y fórmula de Rydberg

:::definizione{#spettro-emissione-assorbimento titolo="Espectros de emisión y de absorción"}
La luz que emite un gas a baja presión, excitado mediante una descarga eléctrica o por calentamiento, se descompone con un prisma o una red de difracción. Se obtiene un **espectro de líneas de emisión**, es decir, un conjunto de líneas luminosas separadas, cada una con una longitud de onda precisa. Si la luz blanca, que contiene todas las longitudes de onda, atraviesa el mismo gas frío, en el espectro continuo aparecen líneas oscuras. Este es el **espectro de absorción**. Las líneas oscuras se encuentran en las mismas longitudes de onda que las de emisión.

Cada elemento químico tiene su propio conjunto de líneas, por lo que el espectro permite identificar los elementos presentes en un gas, incluso en una estrella lejana. Por ejemplo, el hidrógeno emite cuatro líneas en la región visible, con longitudes de onda de $656\,\mathrm{nm}$ (roja), $486\,\mathrm{nm}$ (azul claro), $434\,\mathrm{nm}$ y $410\,\mathrm{nm}$ (violetas).

::grafico{assi=0 uguale=1 poligoni="3.4,0 7.2,0 7.2,1 3.4,1" linee="6.563,0 6.563,1;4.861,0 4.861,1;4.341,0 4.341,1;4.102,0 4.102,1;4,0 4,-0.12;5,0 5,-0.12;6,0 6,-0.12;7,0 7,-0.12" segmenti="3.646,0,3.646,1" etichette="6.45,1.2,Hα;4.75,1.2,Hβ;4.25,1.2,Hγ;3.95,1.45,Hδ;3.45,1.2,límite;3.7,-0.42,400 nm;4.7,-0.42,500 nm;5.7,-0.42,600 nm;6.7,-0.42,700 nm" xmin=3.2 xmax=7.4 ymin=-0.7 ymax=1.7 titolo="Líneas de la serie de Balmer del hidrógeno de $656{,}3\,\mathrm{nm}$, $486{,}1\,\mathrm{nm}$, $434{,}1\,\mathrm{nm}$ y $410{,}2\,\mathrm{nm}$. Las líneas se aproximan entre sí hacia el límite de la serie, situado en $364{,}6\,\mathrm{nm}$ (trazo discontinuo)"}

:::

:::teorema{#formula-di-rydberg titolo="Fórmula de Rydberg"}
Las longitudes de onda $\lambda$ de las líneas del espectro del hidrógeno cumplen la relación
$$
\frac{1}{\lambda} = R_H \left( \frac{1}{n_f^2} - \frac{1}{n_i^2} \right) ,
$$
donde $n_f$ y $n_i$ son números naturales tales que $n_i > n_f \geq 1$ y $R_H = 1{,}097 \cdot 10^{7}\,\mathrm{m^{-1}}$ es la **constante de Rydberg**. Esta ley experimental se descubrió al buscar una regularidad en los valores medidos. Puede deducirse a partir del modelo de Bohr.

Las líneas visibles se obtienen con $n_f = 2$ y forman la **serie de Balmer**. Por ejemplo, para $n_i = 3$ se obtiene
$$
\frac{1}{\lambda} = 1{,}097 \cdot 10^{7} \left( \frac{1}{4} - \frac{1}{9} \right) \mathrm{m^{-1}} = 1{,}524 \cdot 10^{6}\,\mathrm{m^{-1}} ,
\qquad
\lambda = 656{,}3\,\mathrm{nm} ,
$$
que corresponde a la línea roja $\mathrm{H}_\alpha$.
:::

:::osservazione{#serie-spettrali titolo="Series espectrales del hidrógeno"}
Las líneas que tienen el mismo valor de $n_f$ forman una **serie**.

- Para $n_f = 1$ se obtiene la serie de Lyman, en el ultravioleta. Su primera línea, con $n_i = 2$, tiene $\lambda = 121{,}5\,\mathrm{nm}$.
- Para $n_f = 2$ se obtiene la serie de Balmer, en el visible y el ultravioleta cercano.
- Para $n_f = 3$ se obtiene la serie de Paschen, en el infrarrojo. Su primera línea, con $n_i = 4$, tiene $\lambda = 1875\,\mathrm{nm}$.

Cuando $n_i$ aumenta, el término $\dfrac{1}{n_i^2}$ tiende a $0$, por lo que las líneas de cada serie se aproximan a una longitud de onda límite $\lambda_\infty = \dfrac{n_f^2}{R_H}$. Para la serie de Balmer, el límite es $\lambda_\infty = \dfrac{4}{1{,}097 \cdot 10^{7}}\,\mathrm{m} = 364{,}6\,\mathrm{nm}$.
:::

## Del modelo de Thomson al núcleo de Rutherford

:::osservazione{#modello-di-thomson titolo="Modelo atómico de Thomson"}
Tras el descubrimiento del electrón, Thomson propuso que el átomo era una esfera de carga positiva distribuida uniformemente, de radio aproximado $10^{-10}\,\mathrm{m}$, con los electrones incrustados en su interior. El átomo es neutro, por lo que la carga positiva total es igual en valor absoluto a la carga de los electrones. En este modelo, la carga positiva se distribuye por todo el volumen del átomo. Por tanto, el campo eléctrico en su interior es débil y una partícula cargada que se mueve a gran velocidad lo atraviesa sin apenas desviarse.
:::

:::osservazione{#esperimento-di-rutherford titolo="Experimento de Rutherford"}
En el experimento de Geiger, Marsden y Rutherford, un haz de partículas $\alpha$ incide sobre una lámina de oro muy fina. Estas partículas son núcleos de helio con carga $+2e$ y una energía cinética de varios $\mathrm{MeV}$. Una pantalla fluorescente registra la dirección en la que salen las partículas. Las medidas muestran que casi todas atraviesan la lámina sin desviarse, aunque algunas se desvían ángulos grandes y una fracción muy pequeña retrocede.

El modelo de Thomson no explica las grandes desviaciones porque el campo eléctrico que predice es demasiado débil. Rutherford dedujo que la carga positiva y casi toda la masa del átomo se concentran en una región diminuta situada en el centro, el **núcleo**, y que los electrones se encuentran a su alrededor, en un espacio casi vacío. Una partícula $\alpha$ que pasa cerca del núcleo experimenta una fuerte repulsión eléctrica y se desvía siguiendo una rama de hipérbola.

::grafico{assi=0 uguale=1 linee="-7.5,0.25 -4.84,0.25 -2.62,0.26 -1.65,0.28 -1.25,0.30 -0.95,0.36 -0.82,0.47 -0.85,0.68 -1.01,0.98 -1.36,1.54 -1.77,2.18 -2.22,2.86 -2.69,3.56 -3.17,4.28;-7.5,0.8 -4.84,0.81 -2.61,0.84 -1.62,0.89 -1.19,0.95 -0.81,1.06 -0.5,1.25 -0.22,1.53 0.05,1.88 0.45,2.5 0.86,3.18 1.28,3.9 1.56,4.4;-7.5,2 -4.84,2.01 -2.85,2.06 -1.77,2.13 -1.0,2.22 -0.26,2.38 0.47,2.61 1.21,2.89 1.97,3.21 2.74,3.56 3.53,3.92 4.32,4.29 4.86,4.54;-7.5,-2 -4.84,-2.01 -2.85,-2.06 -1.77,-2.13 -1.0,-2.22 -0.26,-2.38 0.47,-2.61 1.21,-2.89 1.97,-3.21 2.74,-3.56 3.53,-3.92 4.32,-4.29 4.86,-4.54" vettori="-7.5,-3.6,-5.5,-3.6,α" punti="0,0,pieno,núcleo" xmin=-8 xmax=6 ymin=-4.8 ymax=4.8 titolo="Trayectorias de partículas $\alpha$ repelidas por un núcleo. Cuanto más cerca del núcleo pasa la partícula, mayor es el ángulo de desviación"}

:::

:::richiamo{titolo="Energía potencial eléctrica de dos cargas puntuales"}
Dos cargas puntuales $q_1$ y $q_2$ separadas por una distancia $r$ en el vacío tienen una energía potencial eléctrica $U = \dfrac{1}{4\pi\varepsilon_0} \dfrac{q_1 q_2}{r}$, con $\dfrac{1}{4\pi\varepsilon_0} = 8{,}99 \cdot 10^{9}\,\mathrm{N\cdot m^2/C^2}$, y se atraen o se repelen con una fuerza de módulo $F = \dfrac{1}{4\pi\varepsilon_0} \dfrac{|q_1 q_2|}{r^2}$ (ley de Coulomb).
:::

:::esempio{titolo="Estimación del tamaño del núcleo"}
Una partícula $\alpha$ de energía cinética $K = 5{,}0\,\mathrm{MeV}$ se dirige de frente hacia un núcleo de oro, cuya carga es $Ze$ con $Z = 79$. El núcleo tiene mucha más masa que la partícula y se considera en reposo. La partícula se frena, se detiene a la distancia mínima $d$ y retrocede. Por conservación de la energía, la energía cinética inicial es igual a la energía potencial eléctrica en el punto en que se detiene, por lo que
$$
K = \frac{1}{4\pi\varepsilon_0} \frac{2e \cdot Ze}{d}
\qquad \Longrightarrow \qquad
d = \frac{1}{4\pi\varepsilon_0} \frac{2 Z e^2}{K} = 8{,}99 \cdot 10^{9} \cdot \frac{2 \cdot 79 \cdot \left( 1{,}60 \cdot 10^{-19} \right)^2}{5{,}0 \cdot 1{,}60 \cdot 10^{-13}}\,\mathrm{m} \approx 4{,}5 \cdot 10^{-14}\,\mathrm{m} ,
$$
donde $1\,\mathrm{MeV} = 1{,}60 \cdot 10^{-13}\,\mathrm{J}$. La partícula se aproxima hasta $4{,}5 \cdot 10^{-14}\,\mathrm{m}$ sin tocar el núcleo. Por tanto, el radio del núcleo de oro es menor que esta distancia, que ya es unas dos mil veces menor que el radio del átomo.
:::

:::osservazione{#instabilita-modello-planetario titolo="Inestabilidad del modelo planetario"}
En el modelo de Rutherford, los electrones giran alrededor del núcleo, atraídos por la fuerza de Coulomb, como los planetas alrededor del Sol. Un electrón en movimiento circular tiene una aceleración centrípeta y, según el electromagnetismo clásico, una carga acelerada emite ondas electromagnéticas, como se vio en el tema de las ecuaciones de Maxwell. El electrón debería, por tanto, perder energía de forma continua, acercarse al núcleo en espiral y caer sobre él en un tiempo del orden de $10^{-11}\,\mathrm{s}$. Durante la caída emitiría un espectro continuo. Sin embargo, los átomos son estables y emiten espectros de líneas, por lo que el modelo planetario clásico contradice los resultados experimentales.
:::

## Modelo de Bohr del átomo de hidrógeno

:::teorema{#postulati-di-bohr titolo="Postulados de Bohr"}
En 1913, Bohr describió el átomo de hidrógeno, formado por un protón y un electrón, mediante tres postulados.

1. El electrón se mueve alrededor del núcleo en órbitas circulares bajo la acción de la fuerza de Coulomb. Solo se permiten ciertas órbitas, denominadas **estados estacionarios**. En ellas el electrón *no* emite radiación y su energía permanece constante.
2. Las órbitas permitidas son aquellas en las que el producto de la masa, la rapidez y el radio es un múltiplo entero de $\dfrac{h}{2\pi}$, es decir, $m_e v r = n \dfrac{h}{2\pi}$ con $n = 1, 2, 3, \ldots$. El número natural $n$ se denomina **número cuántico principal**.
3. El átomo emite o absorbe radiación únicamente cuando el electrón pasa de una órbita permitida a otra. Si el electrón pasa de un nivel de energía $E_i$ a un nivel inferior $E_f$, se emite un fotón de frecuencia $f$ tal que $h f = E_i - E_f$.

Bohr eligió estos postulados para explicar la estabilidad de los átomos y los espectros de líneas. Sus consecuencias se contrastan con las medidas experimentales. El segundo postulado determina los radios y las energías de las órbitas, y el tercero relaciona las energías con las frecuencias de las líneas. Por ejemplo, un electrón que desciende entre dos niveles cuya diferencia de energía es $1{,}89\,\mathrm{eV}$ emite un fotón de frecuencia $f = \dfrac{1{,}89 \cdot 1{,}60 \cdot 10^{-19}}{6{,}63 \cdot 10^{-34}}\,\mathrm{Hz} \approx 4{,}56 \cdot 10^{14}\,\mathrm{Hz}$.
:::

:::richiamo{titolo="Movimiento circular uniforme"}
Un cuerpo de masa $m$ que recorre una circunferencia de radio $r$ con una velocidad de módulo constante $v$ tiene una aceleración centrípeta $a = \dfrac{v^2}{r}$ dirigida hacia el centro. Por la segunda ley de Newton, la resultante de las fuerzas que actúan sobre el cuerpo está dirigida hacia el centro y tiene módulo $F = \dfrac{m v^2}{r}$.
:::

::::teorema{#raggi-orbite-bohr titolo="Radios y velocidades de las órbitas de Bohr"}
En el modelo de Bohr, el radio y la velocidad de la órbita de número cuántico $n$ vienen dados por
$$
r_n = n^2 r_1 ,
\qquad
r_1 = \frac{\varepsilon_0 h^2}{\pi m_e e^2} \approx 5{,}3 \cdot 10^{-11}\,\mathrm{m} ,
\qquad
v_n = \frac{e^2}{2 \varepsilon_0 h\, n} = \frac{v_1}{n} ,
\qquad
v_1 \approx 2{,}2 \cdot 10^{6}\,\mathrm{m/s} .
$$
El radio $r_1$ de la órbita más pequeña se denomina **radio de Bohr** y su valor concuerda con las dimensiones de los átomos obtenidas por otros métodos. Los radios crecen en proporción a los cuadrados de los números naturales, por lo que $r_2 = 4 r_1 \approx 2{,}1 \cdot 10^{-10}\,\mathrm{m}$ y $r_3 = 9 r_1 \approx 4{,}8 \cdot 10^{-10}\,\mathrm{m}$. La velocidad $v_1$ es aproximadamente $\dfrac{1}{137}$ de la velocidad de la luz, por lo que $v \ll c$ y está justificado el uso de la mecánica clásica.

::grafico{assi=0 uguale=1 curve="0.5*cos(t),0.5*sin(t),0,6.29;2*cos(t),2*sin(t),0,6.29;4.5*cos(t),4.5*sin(t),0,6.29" vettori="0,4.5,0,2.1,hf" punti="0,0,pieno" etichette="0.35,0.55,n = 1;1.5,1.75,n = 2;3.3,3.35,n = 3" xmin=-5 xmax=5 ymin=-5 ymax=5 legenda=0 titolo="Las tres primeras órbitas de Bohr, de radios $r_1$, $4 r_1$ y $9 r_1$. La flecha indica el salto de la órbita $n = 3$ a la órbita $n = 2$, en el que se emite un fotón"}

:::dimostrazione
La idea es plantear un sistema formado por la ley del movimiento circular, con la fuerza de Coulomb como fuerza centrípeta, y la condición del segundo postulado. La fuerza que ejerce el protón sobre el electrón tiene módulo $\dfrac{1}{4\pi\varepsilon_0} \dfrac{e^2}{r^2}$ y está dirigida hacia el protón, por lo que
$$
\begin{cases}
\dfrac{1}{4\pi\varepsilon_0} \dfrac{e^2}{r^2} = \dfrac{m_e v^2}{r} \\[12pt]
m_e v r = n \dfrac{h}{2\pi}
\end{cases}
$$
Al multiplicar la primera ecuación por $r$ se obtiene $m_e v^2 = \dfrac{e^2}{4\pi\varepsilon_0 r}$. De la segunda se despeja $v = \dfrac{n h}{2\pi m_e r}$ y, al sustituir, se obtiene
$$
m_e \cdot \frac{n^2 h^2}{4\pi^2 m_e^2 r^2} = \frac{e^2}{4\pi\varepsilon_0 r}
\qquad \Longrightarrow \qquad
\frac{n^2 h^2}{\pi m_e r} = \frac{e^2}{\varepsilon_0} ,
$$
donde se han multiplicado ambos miembros por $4\pi r$. Al despejar $r$ se obtiene
$$
r_n = \frac{\varepsilon_0 h^2}{\pi m_e e^2}\, n^2 .
$$
Por último, $v_n = \dfrac{n h}{2\pi m_e r_n} = \dfrac{n h}{2\pi m_e} \cdot \dfrac{\pi m_e e^2}{\varepsilon_0 h^2 n^2} = \dfrac{e^2}{2 \varepsilon_0 h\, n}$. Al sustituir los valores de las constantes se obtiene
$$
r_1 = \frac{8{,}85 \cdot 10^{-12} \cdot \left( 6{,}63 \cdot 10^{-34} \right)^2}{\pi \cdot 9{,}11 \cdot 10^{-31} \cdot \left( 1{,}60 \cdot 10^{-19} \right)^2}\,\mathrm{m} \approx 5{,}3 \cdot 10^{-11}\,\mathrm{m} ,
\qquad
v_1 = \frac{\left( 1{,}60 \cdot 10^{-19} \right)^2}{2 \cdot 8{,}85 \cdot 10^{-12} \cdot 6{,}63 \cdot 10^{-34}}\,\mathrm{m/s} \approx 2{,}2 \cdot 10^{6}\,\mathrm{m/s} .
$$
:::
::::

::::teorema{#livelli-energia-idrogeno titolo="Niveles de energía del átomo de hidrógeno"}
En el modelo de Bohr, la energía total del electrón en la órbita de número cuántico $n$ es
$$
E_n = -\frac{m_e e^4}{8 \varepsilon_0^2 h^2} \cdot \frac{1}{n^2} = -\frac{13{,}6\,\mathrm{eV}}{n^2} .
$$
La energía solo puede tomar estos valores, denominados **niveles de energía**, y por eso se dice que está **cuantizada**. El nivel más bajo, $E_1 = -13{,}6\,\mathrm{eV}$, se denomina **estado fundamental**. Los demás se llaman estados excitados. La energía es negativa porque el electrón está ligado al protón y el cero corresponde al electrón en reposo a una distancia infinita. Por ejemplo, $E_2 = -\dfrac{13{,}6}{4}\,\mathrm{eV} = -3{,}40\,\mathrm{eV}$ y $E_3 = -\dfrac{13{,}6}{9}\,\mathrm{eV} \approx -1{,}51\,\mathrm{eV}$. En la demostración también se obtiene que la energía cinética y la potencial son $K_n = -E_n$ y $U_n = 2 E_n$. En el estado fundamental, $K_1 = 13{,}6\,\mathrm{eV}$ y $U_1 = -27{,}2\,\mathrm{eV}$.

:::dimostrazione
La energía total es la suma de la energía cinética del electrón y la energía potencial eléctrica del sistema protón-electrón, cuyas cargas son $+e$ y $-e$.
$$
E = \frac{1}{2} m_e v^2 - \frac{1}{4\pi\varepsilon_0} \frac{e^2}{r} .
$$
De la ley del movimiento circular que se utilizó para demostrar el teorema sobre los radios de las órbitas se obtiene $m_e v^2 = \dfrac{e^2}{4\pi\varepsilon_0 r}$. Por tanto, la energía cinética es $K = \dfrac{1}{2} \cdot \dfrac{e^2}{4\pi\varepsilon_0 r}$, es decir, la mitad del valor absoluto de la energía potencial. En consecuencia,
$$
E = \frac{e^2}{8\pi\varepsilon_0 r} - \frac{e^2}{4\pi\varepsilon_0 r} = -\frac{e^2}{8\pi\varepsilon_0 r} .
$$
De aquí se deduce que $K = -E$ y $U = 2E$. Al sustituir el radio $r_n = \dfrac{\varepsilon_0 h^2 n^2}{\pi m_e e^2}$ se obtiene
$$
E_n = -\frac{e^2}{8\pi\varepsilon_0} \cdot \frac{\pi m_e e^2}{\varepsilon_0 h^2 n^2} = -\frac{m_e e^4}{8 \varepsilon_0^2 h^2 n^2} .
$$
Con los valores de las constantes se obtiene $\dfrac{m_e e^4}{8 \varepsilon_0^2 h^2} \approx 2{,}17 \cdot 10^{-18}\,\mathrm{J}$, es decir, aproximadamente $13{,}5\,\mathrm{eV}$. Si se usan más cifras para las constantes, el cálculo da $13{,}6\,\mathrm{eV}$, que es también el valor medido. La pequeña diferencia se debe, por tanto, únicamente al redondeo de las constantes a tres cifras. En los cálculos se usa $13{,}6\,\mathrm{eV}$.
:::
::::

## Transiciones, líneas espectrales e ionización

:::teorema{#transizioni-righe-spettrali titolo="Fotones emitidos y absorbidos en las transiciones"}
El paso del electrón de un nivel a otro se denomina **transición**. Según el tercer postulado de Bohr y la expresión de los niveles de energía del hidrógeno, en una transición del nivel $n_i$ al nivel $n_f < n_i$ se emite un fotón de energía
$$
E_{\text{fotón}} = h f = \frac{h c}{\lambda} = E_{n_i} - E_{n_f} = 13{,}6\,\mathrm{eV} \left( \frac{1}{n_f^2} - \frac{1}{n_i^2} \right) .
$$
En la transición inversa entre dos estados ligados, el átomo absorbe un fotón solo si la energía de este coincide con la diferencia entre los dos niveles. En ese caso, el electrón asciende al nivel superior. Por eso las líneas de absorción coinciden con las de emisión.

En la transición de $n_i = 3$ a $n_f = 2$, el fotón emitido tiene una energía $13{,}6 \left( \dfrac{1}{4} - \dfrac{1}{9} \right) \mathrm{eV} \approx 1{,}89\,\mathrm{eV}$ y una longitud de onda
$$
\lambda = \frac{h c}{E_{\text{fotón}}} = \frac{6{,}63 \cdot 10^{-34} \cdot 3{,}00 \cdot 10^{8}}{1{,}89 \cdot 1{,}60 \cdot 10^{-19}}\,\mathrm{m} \approx 658\,\mathrm{nm} ,
$$
que concuerda, con una diferencia inferior al $0{,}3\%$, con la longitud de onda medida para la línea $\mathrm{H}_\alpha$, de $656{,}3\,\mathrm{nm}$.

::grafico{assi=0 linee="1,-13.6 9,-13.6;1,-3.4 9,-3.4;1,-1.51 9,-1.51;1,-0.85 9,-0.85;1,-0.544 9,-0.544;1,0 9,0" unicolore=1 vettori="2,-3.4,2,-13.6;3,-1.51,3,-13.6;4,-0.85,4,-13.6;6,-1.51,6,-3.4;7,-0.85,7,-3.4;8,-0.544,8,-3.4" etichette="4.4,-8.5,Lyman;6.1,-4.6,Balmer;9.2,-13.8,n = 1   −13,6 eV;9.2,-3.6,n = 2   −3,40 eV;9.2,-1.75,n = 3   −1,51 eV;9.2,-0.95,n = 4;9.2,0.25,E = 0" xmin=0 xmax=12.5 ymin=-14.5 ymax=1 titolo="Niveles de energía del átomo de hidrógeno. Las transiciones hacia $n = 1$ dan lugar a la serie de Lyman y las que terminan en $n = 2$, a la serie de Balmer"}

:::

:::definizione{#energia-di-ionizzazione titolo="Energía de ionización"}
La **energía de ionización** de un átomo es la energía mínima que hay que proporcionar al electrón para alejarlo hasta una distancia infinita, es decir, para llevarlo desde el nivel en el que se encuentra hasta la energía $E = 0$. Para el átomo de hidrógeno en el estado fundamental vale
$$
E_{\text{ion}} = 0 - E_1 = 13{,}6\,\mathrm{eV} ,
$$
en concordancia con el valor medido. Desde el nivel $n$, la energía de ionización es $\dfrac{13{,}6\,\mathrm{eV}}{n^2}$. Desde el nivel $n = 2$ es $3{,}40\,\mathrm{eV}$, que corresponde a un fotón de longitud de onda $\lambda = \dfrac{h c}{3{,}40\,\mathrm{eV}} \approx 366\,\mathrm{nm}$, cercana al límite de la serie de Balmer. Si la energía suministrada supera la energía de ionización, la diferencia se convierte en energía cinética del electrón liberado.
:::

::::teorema{#formula-rydberg-ricavata titolo="Deducción de la fórmula de Rydberg a partir del modelo de Bohr"}
El modelo de Bohr permite deducir la fórmula de Rydberg, con la constante
$$
R_H = \frac{m_e e^4}{8 \varepsilon_0^2 h^3 c} .
$$
Con los valores redondeados de las constantes se obtiene $R_H \approx 1{,}09 \cdot 10^{7}\,\mathrm{m^{-1}}$, que concuerda con el valor medido $1{,}097 \cdot 10^{7}\,\mathrm{m^{-1}}$. Al igual que en los niveles de energía, la diferencia se debe al redondeo de las constantes y en los cálculos se usa el valor medido. Esta concordancia, obtenida a partir únicamente de $m_e$, $e$, $\varepsilon_0$, $h$ y $c$, fue la principal confirmación del modelo. El modelo también explica el significado de los números $n_i$ y $n_f$, que son los números cuánticos de los niveles inicial y final.

:::dimostrazione
En una transición de $n_i$ a $n_f < n_i$, el fotón emitido tiene una energía $\dfrac{h c}{\lambda} = E_{n_i} - E_{n_f}$. Al usar la expresión de los niveles de energía se obtiene
$$
\frac{h c}{\lambda} = -\frac{m_e e^4}{8 \varepsilon_0^2 h^2 n_i^2} + \frac{m_e e^4}{8 \varepsilon_0^2 h^2 n_f^2} = \frac{m_e e^4}{8 \varepsilon_0^2 h^2} \left( \frac{1}{n_f^2} - \frac{1}{n_i^2} \right) .
$$
Al dividir ambos miembros por $h c$ se obtiene
$$
\frac{1}{\lambda} = \frac{m_e e^4}{8 \varepsilon_0^2 h^3 c} \left( \frac{1}{n_f^2} - \frac{1}{n_i^2} \right) ,
$$
que es la fórmula de Rydberg con la constante indicada en el enunciado.
:::
::::

:::osservazione{#esperimento-franck-hertz titolo="Experimento de Franck y Hertz"}
En 1914, Franck y Hertz aceleraron electrones en un tubo que contenía vapor de mercurio y midieron la corriente que llegaba al electrodo colector al variar la tensión de aceleración. Se observa que la corriente aumenta con la tensión, aunque disminuye bruscamente cada vez que esta aumenta unos $4{,}9\,\mathrm{V}$. Un electrón con una energía cinética inferior a $4{,}9\,\mathrm{eV}$ choca con los átomos de mercurio sin perder energía. Cuando su energía alcanza $4{,}9\,\mathrm{eV}$, se la cede a un átomo, que pasa al primer estado excitado. Al mismo tiempo, el vapor emite radiación ultravioleta de longitud de onda
$$
\lambda = \frac{h c}{4{,}9\,\mathrm{eV}} = \frac{6{,}63 \cdot 10^{-34} \cdot 3{,}00 \cdot 10^{8}}{4{,}9 \cdot 1{,}60 \cdot 10^{-19}}\,\mathrm{m} \approx 254\,\mathrm{nm} ,
$$
que procede de los átomos que vuelven al estado fundamental. El experimento confirma, sin necesidad de utilizar luz, que los átomos absorben energía solo en cantidades determinadas.
:::

## Ondas de materia

:::richiamo{titolo="Energía y cantidad de movimiento del fotón"}
Un fotón de frecuencia $f$ y longitud de onda $\lambda$ tiene una energía $E = h f$ y una cantidad de movimiento de módulo $p = \dfrac{h}{\lambda}$. Véase el tema sobre el cuerpo negro, el efecto fotoeléctrico y el efecto Compton.
:::

:::teorema{#ipotesi-di-de-broglie titolo="Hipótesis de De Broglie"}
En 1924, Louis de Broglie propuso que la dualidad onda-partícula también se aplica a las partículas materiales. A una partícula cuya cantidad de movimiento tiene módulo $p$ se le asocia una onda, denominada **onda de materia**, de longitud de onda
$$
\lambda = \frac{h}{p} .
$$
El experimento de Davisson y Germer confirmó esta hipótesis. Para velocidades mucho menores que $c$ se cumple $p = m v$. La longitud de onda de De Broglie determina si se pueden observar los efectos ondulatorios. Estos se manifiestan cuando la partícula interacciona con objetos de dimensiones comparables a $\lambda$. Para un electrón de velocidad $v = 1{,}0 \cdot 10^{6}\,\mathrm{m/s}$ se obtiene
$$
\lambda = \frac{h}{m_e v} = \frac{6{,}63 \cdot 10^{-34}}{9{,}11 \cdot 10^{-31} \cdot 1{,}0 \cdot 10^{6}}\,\mathrm{m} \approx 7{,}3 \cdot 10^{-10}\,\mathrm{m} ,
$$
que es del orden de las distancias entre los átomos de un cristal.
:::

:::esempio{titolo="Electrones acelerados y cuerpos macroscópicos"}
Un electrón inicialmente en reposo se acelera mediante una diferencia de potencial $V = 100\,\mathrm{V}$. Adquiere una energía cinética $K = eV$ y, como $K = \dfrac{p^2}{2 m_e}$, su cantidad de movimiento es $p = \sqrt{2 m_e e V}$. Por tanto,
$$
\lambda = \frac{h}{\sqrt{2 m_e e V}} = \frac{6{,}63 \cdot 10^{-34}}{\sqrt{2 \cdot 9{,}11 \cdot 10^{-31} \cdot 1{,}60 \cdot 10^{-19} \cdot 100}}\,\mathrm{m} \approx 1{,}23 \cdot 10^{-10}\,\mathrm{m} = 0{,}123\,\mathrm{nm} .
$$
En cambio, para una pelota de tenis de masa $0{,}15\,\mathrm{kg}$ lanzada a $30\,\mathrm{m/s}$ se obtiene
$$
\lambda = \frac{6{,}63 \cdot 10^{-34}}{0{,}15 \cdot 30}\,\mathrm{m} \approx 1{,}5 \cdot 10^{-34}\,\mathrm{m} ,
$$
un valor muchísimo menor que el tamaño de cualquier objeto con el que pueda interaccionar la pelota. Por esta razón no se observan los efectos ondulatorios de los cuerpos macroscópicos.
:::

::::teorema{#onde-stazionarie-bohr titolo="Órbitas de Bohr y ondas estacionarias"}
La condición del segundo postulado de Bohr, $m_e v r = n \dfrac{h}{2\pi}$, equivale a exigir que la circunferencia de la órbita contenga un número entero de longitudes de onda de De Broglie del electrón.
$$
2\pi r_n = n \lambda_n .
$$
La onda asociada al electrón se cierra sobre sí misma sin interferir de forma destructiva y forma una **onda estacionaria**, como en una cuerda vibrante cerrada en forma de anillo. Las órbitas permitidas son, por tanto, aquellas en las que la onda del electrón es estacionaria. Por ejemplo, en la órbita $n = 1$ se cumple $\lambda_1 = 2\pi r_1 \approx 2\pi \cdot 5{,}3 \cdot 10^{-11}\,\mathrm{m} \approx 3{,}3 \cdot 10^{-10}\,\mathrm{m}$.

::grafico{assi=0 uguale=1 curve="(3+0.45*sin(4*t))*cos(t),(3+0.45*sin(4*t))*sin(t),0,6.29;3*cos(t),3*sin(t),0,6.29" punti="0,0,pieno" xmin=-4 xmax=4 ymin=-4 ymax=4 legenda="\text{onda de De Broglie};\text{órbita } r_4" titolo="Onda estacionaria en la órbita $n = 4$. La circunferencia contiene exactamente cuatro longitudes de onda de De Broglie"}

:::dimostrazione
Según la hipótesis de De Broglie, el electrón de velocidad $v_n$ tiene una longitud de onda $\lambda_n = \dfrac{h}{m_e v_n}$ porque $v_n \ll c$. Por tanto, la condición $2\pi r_n = n \lambda_n$ se convierte en
$$
2\pi r_n = n \frac{h}{m_e v_n} .
$$
Al multiplicar ambos miembros por $\dfrac{m_e v_n}{2\pi}$ se obtiene $m_e v_n r_n = n \dfrac{h}{2\pi}$, que es la condición del segundo postulado. Los pasos también se pueden seguir en sentido inverso, de modo que las dos condiciones son equivalentes.
:::
::::

:::richiamo{titolo="Red de difracción"}
Si una onda plana de longitud de onda $\lambda$ incide perpendicularmente sobre una fila de rendijas o de centros dispersores equidistantes, con una separación $d$ entre dos consecutivos, las ondas dispersadas interfieren de forma constructiva en las direcciones que forman con la normal un ángulo $\theta$ tal que
$$
d \sin\theta = k \lambda , \qquad k = 1, 2, \ldots
$$
:::

:::osservazione{#esperimento-davisson-germer titolo="Experimento de Davisson y Germer"}
En 1927, Davisson y Germer dirigieron un haz de electrones, acelerados mediante una tensión de $54\,\mathrm{V}$, perpendicularmente a la superficie de un cristal de níquel y midieron el número de electrones dispersados en las distintas direcciones. Se observa un máximo bien definido de electrones dispersados a un ángulo $\theta = 50^\circ$ respecto a la normal a la superficie. Los átomos de la superficie forman filas separadas por una distancia $d = 0{,}215\,\mathrm{nm}$ y actúan como una red de difracción. Por tanto, el primer máximo corresponde a
$$
\lambda = d \sin\theta = 0{,}215 \cdot \sin 50^\circ\,\mathrm{nm} \approx 0{,}165\,\mathrm{nm} .
$$
La longitud de onda de De Broglie de los electrones de $54\,\mathrm{eV}$ es
$$
\lambda = \frac{h}{\sqrt{2 m_e e V}} = \frac{6{,}63 \cdot 10^{-34}}{\sqrt{2 \cdot 9{,}11 \cdot 10^{-31} \cdot 1{,}60 \cdot 10^{-19} \cdot 54}}\,\mathrm{m} \approx 0{,}167\,\mathrm{nm} ,
$$
en concordancia con el valor medido. Así pues, los electrones producen un patrón de difracción, como las ondas, lo que confirmó experimentalmente la hipótesis de De Broglie. El microscopio electrónico se basa en la difracción de los electrones y distingue detalles mucho más pequeños que los visibles con luz porque utiliza longitudes de onda mucho más cortas.

::grafico{assi=0 uguale=1 unicolore=1 linee="-1,0 7,0" vettori="2,4,2,0.15;4,4,4,0.15;2,0,4.45,2.06;4,0,6.45,2.06" segmenti="2,0.15,2,3.2;4,0,3.17,0.985" punti="0,0,pieno;2,0,pieno;4,0,pieno;6,0,pieno" etichette="2.2,2.7,θ;2.9,-0.45,d;2.55,0.12,d sin θ;1.2,3.5,e⁻" xmin=-1.5 xmax=7.5 ymin=-1.2 ymax=4.4 titolo="Electrones que inciden perpendicularmente sobre una fila de átomos separados por una distancia $d$. Las ondas que dos átomos vecinos dispersan con un ángulo $\theta$ presentan una diferencia de recorrido $d \sin\theta$"}

:::

## Principio de incertidumbre

:::teorema{#indeterminazione-posizione titolo="Principio de incertidumbre para la posición y la cantidad de movimiento"}
No es posible medir simultáneamente con precisión arbitraria la posición $x$ y la componente $p_x$ de la cantidad de movimiento de una partícula en la misma dirección. Si $\Delta x$ y $\Delta p_x$ son las incertidumbres de ambas magnitudes, se cumple
$$
\Delta x \cdot \Delta p_x \geq \frac{h}{4\pi} .
$$
Este es el **principio de incertidumbre de Heisenberg** (1927), un principio de la mecánica cuántica confirmado por todos los experimentos. La incertidumbre es una propiedad de la naturaleza ligada al carácter ondulatorio de las partículas y persiste incluso con instrumentos ideales. El límite se refiere al producto de ambas incertidumbres, por lo que cuanto más se reduce $\Delta x$, mayor es el valor mínimo que puede tomar $\Delta p_x$.

Un electrón de un átomo se encuentra en una región de dimensiones aproximadas $\Delta x = 1{,}0 \cdot 10^{-10}\,\mathrm{m}$. Por tanto,
$$
\Delta p_x \geq \frac{6{,}63 \cdot 10^{-34}}{4\pi \cdot 1{,}0 \cdot 10^{-10}}\,\mathrm{kg\cdot m/s} \approx 5{,}3 \cdot 10^{-25}\,\mathrm{kg\cdot m/s} ,
\qquad
\Delta v_x = \frac{\Delta p_x}{m_e} \geq 5{,}8 \cdot 10^{5}\,\mathrm{m/s} .
$$
La incertidumbre en la velocidad es aproximadamente una cuarta parte de la velocidad $v_1 \approx 2{,}2 \cdot 10^{6}\,\mathrm{m/s}$ de la órbita de Bohr. Por eso el electrón del átomo no sigue una trayectoria precisa y, en mecánica cuántica, una descripción probabilística sustituye a las órbitas de Bohr.
:::

:::esempio{titolo="El principio de incertidumbre para un cuerpo macroscópico"}
Se conoce la posición de un grano de masa $m = 1{,}0 \cdot 10^{-3}\,\mathrm{kg}$ con una incertidumbre $\Delta x = 1{,}0\,\mu\mathrm{m}$. La incertidumbre mínima en su velocidad es
$$
\Delta v_x = \frac{h}{4\pi\, m\, \Delta x} = \frac{6{,}63 \cdot 10^{-34}}{4\pi \cdot 1{,}0 \cdot 10^{-3} \cdot 1{,}0 \cdot 10^{-6}}\,\mathrm{m/s} \approx 5{,}3 \cdot 10^{-26}\,\mathrm{m/s} ,
$$
muy inferior a la precisión de cualquier medida. Para los cuerpos macroscópicos, los efectos del principio de incertidumbre son despreciables y la mecánica clásica describe el movimiento con muy buena aproximación.
:::

:::teorema{#indeterminazione-energia-tempo titolo="Principio de incertidumbre para la energía y el tiempo"}
Si un sistema permanece en un estado durante un intervalo de tiempo $\Delta t$, su energía en ese estado se determina con una incertidumbre $\Delta E$ tal que
$$
\Delta E \cdot \Delta t \geq \frac{h}{4\pi} .
$$
Esta relación de la mecánica cuántica también ha sido confirmada por los experimentos. Un estado excitado de un átomo dura, en promedio, un tiempo finito antes de que el electrón descienda a un nivel inferior. Por eso su energía presenta una incertidumbre y las líneas espectrales tienen una pequeña anchura en frecuencia. En cambio, el estado fundamental dura indefinidamente y su energía está determinada con precisión.

Un estado excitado de vida media $\Delta t = 1{,}0 \cdot 10^{-8}\,\mathrm{s}$ tiene una incertidumbre en la energía
$$
\Delta E \geq \frac{6{,}63 \cdot 10^{-34}}{4\pi \cdot 1{,}0 \cdot 10^{-8}}\,\mathrm{J} \approx 5{,}3 \cdot 10^{-27}\,\mathrm{J} \approx 3{,}3 \cdot 10^{-8}\,\mathrm{eV} ,
$$
muy pequeña en comparación con las diferencias entre niveles, que son de varios $\mathrm{eV}$. Por eso las líneas del hidrógeno se ven tan finas.
:::

## Función de onda e interpretación probabilística

:::definizione{#funzione-d-onda titolo="Función de onda"}
En mecánica cuántica, el estado de una partícula que se mueve a lo largo de una recta se describe mediante una función $\psi(x)$, denominada **función de onda**. El cuadrado de su valor absoluto está relacionado con la probabilidad de encontrar la partícula. La probabilidad de que, al medir su posición, se encuentre la partícula en un pequeño intervalo de anchura $\Delta x$ alrededor del punto $x$ es
$$
P = |\psi(x)|^2 \, \Delta x .
$$
Esta es la **interpretación probabilística** propuesta por Born en 1926. Es seguro que la partícula se encuentra en algún lugar, por lo que la suma de las probabilidades en todo el eje es igual a $1$. En los puntos donde $\psi = 0$ nunca se encuentra la partícula y donde $|\psi|^2$ es máximo se encuentra con mayor frecuencia. La mecánica cuántica predice con qué frecuencia se obtienen los distintos resultados al repetir la medida muchas veces, mientras que el resultado de cada medida individual es aleatorio. Por ejemplo, si en un intervalo de anchura $\Delta x = 0{,}010\,\mathrm{nm}$ alrededor de un punto se cumple $|\psi|^2 = 2{,}0\,\mathrm{nm^{-1}}$, la probabilidad de encontrar allí la partícula es $2{,}0 \cdot 0{,}010 = 0{,}020$, es decir, el $2\%$.
:::

:::osservazione{#doppia-fenditura-elettroni titolo="Electrones a través de una doble rendija"}
Cuando un haz de electrones muy débil atraviesa dos rendijas próximas, cada electrón deja un único punto en la pantalla, como una partícula. Tras la llegada de muchos electrones, los puntos se distribuyen en franjas claras y oscuras, como en el patrón de interferencia de la luz. La densidad de puntos sigue la distribución $|\psi|^2$, donde $\psi$ es la suma de las ondas procedentes de las dos rendijas. La posición a la que llega cada electrón es aleatoria, mientras que la distribución de muchas llegadas se puede predecir con precisión.
:::

## Partícula en una caja y efecto túnel

:::richiamo{titolo="Ondas estacionarias en una cuerda con los extremos fijos"}
En una cuerda de longitud $L$ con los extremos fijos, las ondas estacionarias tienen nodos en ambos extremos. Las longitudes de onda posibles son aquellas para las que la cuerda contiene un número entero de semilongitudes de onda, es decir, $L = n \dfrac{\lambda}{2}$, con $n = 1, 2, 3, \ldots$
:::

::::teorema{#particella-in-una-scatola titolo="Niveles de energía de una partícula en una caja"}
Una partícula de masa $m$ se mueve en línea recta entre dos paredes que no puede atravesar, separadas por una distancia $L$. La longitud $L$ se denomina anchura de la caja. En el interior, la energía potencial es nula y la velocidad es mucho menor que $c$. En estas condiciones, la energía de la partícula solo puede tomar los valores
$$
E_n = \frac{n^2 h^2}{8 m L^2} , \qquad n = 1, 2, 3, \ldots
$$
y la función de onda en el nivel $n$ es $\psi_n(x) = A \sin\left( \dfrac{n \pi x}{L} \right)$ para $0 \leq x \leq L$, con $A$ constante. También en este caso la energía está **cuantizada** porque la partícula está confinada en una región limitada. El nivel más bajo, $E_1 = \dfrac{h^2}{8 m L^2}$, es distinto de cero, de modo que la partícula no puede permanecer en reposo dentro de la caja. Esto concuerda con el principio de incertidumbre, pues con $\Delta x \leq L$ no se puede conocer con precisión la cantidad de movimiento.

Para un electrón en una caja de anchura $L = 0{,}50\,\mathrm{nm}$, de tamaño similar al de un átomo, se obtiene
$$
E_1 = \frac{\left( 6{,}63 \cdot 10^{-34} \right)^2}{8 \cdot 9{,}11 \cdot 10^{-31} \cdot \left( 0{,}50 \cdot 10^{-9} \right)^2}\,\mathrm{J} \approx 2{,}4 \cdot 10^{-19}\,\mathrm{J} \approx 1{,}5\,\mathrm{eV} ,
$$
y a continuación $E_2 = 4 E_1 \approx 6{,}0\,\mathrm{eV}$ y $E_3 = 9 E_1 \approx 13{,}6\,\mathrm{eV}$, valores del mismo orden que las energías atómicas.

::grafico{f="x<0||x>4?NaN:sin(pi*x/4);x<0||x>4?NaN:sin(pi*x/2)" linee="0,-1.4 0,1.4;4,-1.4 4,1.4" xmin=-1 xmax=5 ymin=-1.5 ymax=1.5 nomi="x,ψ" legenda="\psi_1;\psi_2" titolo="Funciones de onda de los niveles $n = 1$ y $n = 2$ en una caja de anchura $L$ (aquí, $L = 4$ unidades). En la caja caben una y dos semilongitudes de onda, respectivamente"}

:::dimostrazione
La partícula no puede encontrarse fuera de la caja, por lo que allí la función de onda es nula. Como la función de onda es continua, se anula también en las paredes, en $x = 0$ y en $x = L$. La onda de De Broglie de la partícula es, por tanto, una onda estacionaria con nodos en los extremos, como en una cuerda fija, y la caja contiene un número entero de semilongitudes de onda.
$$
L = n \frac{\lambda_n}{2}
\qquad \Longrightarrow \qquad
\lambda_n = \frac{2L}{n} .
$$
Se excluye el valor $n = 0$ porque daría una función de onda nula en todas partes, lo que equivaldría a la ausencia de la partícula. Según la hipótesis de De Broglie, la cantidad de movimiento tiene módulo $p_n = \dfrac{h}{\lambda_n} = \dfrac{n h}{2L}$. La energía potencial es nula, por lo que toda la energía es cinética y, dado que $v \ll c$,
$$
E_n = \frac{p_n^2}{2m} = \frac{n^2 h^2}{4 L^2} \cdot \frac{1}{2m} = \frac{n^2 h^2}{8 m L^2} .
$$
La función $A \sin\left( \dfrac{n\pi x}{L} \right)$ se anula en $x = 0$ y en $x = L$ porque $\sin(n\pi) = 0$, y tiene longitud de onda $\dfrac{2\pi}{\frac{n\pi}{L}} = \dfrac{2L}{n} = \lambda_n$.
:::
::::

:::esempio{titolo="Posición de la partícula en la caja"}
En el nivel $n = 2$, la probabilidad de encontrar la partícula es proporcional a $|\psi_2(x)|^2 = A^2 \sin^2\left( \dfrac{2\pi x}{L} \right)$. Esta función alcanza su máximo en $x = \dfrac{L}{4}$ y en $x = \dfrac{3L}{4}$ y se anula en el centro de la caja, en $x = \dfrac{L}{2}$. Una partícula clásica que rebotara entre las paredes con rapidez constante tendría, en cambio, la misma probabilidad de encontrarse en cualquier punto. Cuando $n$ es muy grande, los máximos de $|\psi_n|^2$ están muy próximos entre sí y la probabilidad media en un intervalo pequeño, aunque no microscópico, se vuelve uniforme, como en el caso clásico.

::grafico{f="x<0||x>4?NaN:sin(pi*x/2)^2;x<0||x>4?NaN:sin(pi*x/4)^2" linee="0,0 0,1.4;4,0 4,1.4" xmin=-1 xmax=5 ymin=-0.5 ymax=1.5 nomi="x,P" legenda="|\psi_2|^2;|\psi_1|^2" titolo="Densidad de probabilidad $|\psi|^2$ en los niveles $n = 2$ y $n = 1$ de una caja de anchura $L = 4$ unidades. En el nivel $n = 2$ nunca se encuentra la partícula en el centro"}

:::

:::osservazione{#effetto-tunnel titolo="Efecto túnel"}
Considérese una partícula que encuentra una barrera, es decir, una región en la que la energía potencial $U$ supera su energía total $E$. Según la mecánica clásica, la partícula no puede entrar en la barrera porque su energía cinética $E - U$ sería negativa, por lo que siempre se refleja. En mecánica cuántica, la función de onda dentro de la barrera es distinta de cero y decrece exponencialmente. Si la barrera es lo bastante delgada, la función de onda sigue siendo distinta de cero al otro lado. Existe, por tanto, una probabilidad pequeña y no nula de que la partícula atraviese la barrera. Este fenómeno se denomina **efecto túnel**.

La probabilidad de atravesar la barrera disminuye con gran rapidez al aumentar su espesor, la diferencia $U - E$ y la masa de la partícula. Por eso el efecto túnel solo es apreciable para partículas microscópicas y barreras de espesor atómico. En él se basan la desintegración $\alpha$ de los núcleos, en la que la partícula $\alpha$ sale del núcleo pese a tener una energía inferior a la barrera eléctrica, y el microscopio de efecto túnel, que mide la corriente de electrones que atraviesan el pequeño espacio vacío entre una punta y una superficie.

::grafico{f="x<0?cos(4*x+0.3588):(x<=1?0.9363*exp(-1.5*x):0.2231*cos(4*(x-1)+0.3588))" poligoni="0,0 1,0 1,1.2 0,1.2" xmin=-3 xmax=4 ymin=-1.5 ymax=1.5 nomi="x,ψ" legenda="\psi" titolo="Evolución cualitativa de la función de onda de una partícula que encuentra una barrera (recuadro de color). Dentro de la barrera la función decrece exponencialmente y al otro lado queda una onda de menor amplitud"}

:::
