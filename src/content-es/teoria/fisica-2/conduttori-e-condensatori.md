---
titolo: Conductores, condensadores y dieléctricos
sommario: Por qué en un conductor en equilibrio el campo interior es nulo y la carga se sitúa en la superficie, cómo se calcula la capacidad de los condensadores planos, esféricos y cilíndricos y de sus asociaciones, cuánta energía almacena el campo eléctrico y cómo modifica un dieléctrico la capacidad, el campo y la energía.
---

## Conductores en equilibrio electrostático

En todo el tema las cargas están en reposo, los conductores son homogéneos y el espacio que los rodea está vacío, salvo en los apartados en que se introducen los dieléctricos. El trabajo se representa por $W$.

:::definizione{#conduttore-in-equilibrio titolo="Conductor en equilibrio electrostático"}
Un **conductor** es un material que contiene cargas que pueden moverse libremente en su interior, como los electrones de conducción de un metal. Un conductor está en **equilibrio electrostático** cuando ninguna carga de su interior ni de su superficie presenta movimiento macroscópico. Cuando se carga un conductor o se introduce en un campo externo, las cargas libres se desplazan y se alcanza el equilibrio en un tiempo muy breve, que se desprecia en los problemas de electrostática. Todas las propiedades que se exponen a continuación se cumplen en los conductores en equilibrio y permiten determinar dónde se encuentra la carga y cuánto vale el campo sin conocer el movimiento de las cargas durante la redistribución.
:::

::::teorema{#campo-interno-nullo titolo="Campo eléctrico en el interior de un conductor"}
En todos los puntos interiores del material de un conductor en equilibrio electrostático, el campo eléctrico es nulo:
$$
\vec{E} = \vec{0} .
$$
El campo interior también es nulo cuando el conductor se encuentra en un campo externo $\vec{E}_0$. En este caso, las cargas libres se redistribuyen sobre la superficie, de modo que la carga negativa se sitúa en el lado por el que llegan las líneas de $\vec{E}_0$ y la carga positiva en el lado opuesto. El campo que producen estas cargas, denominadas **cargas inducidas**, anula $\vec{E}_0$ en el interior del material. El fenómeno se llama inducción electrostática y la carga total de un conductor aislado y neutro sigue siendo nula.

:::dimostrazione
Supongamos que en un punto interior $P$ el campo es $\vec{E} \neq \vec{0}$. Sobre una carga libre $q$ situada en $P$ actúa la fuerza $q\vec{E} \neq \vec{0}$, por lo que la carga se pone en movimiento. Esto contradice la hipótesis de que el conductor está en equilibrio. Por tanto, $\vec{E} = \vec{0}$ en todo punto interior.
:::
::::

:::richiamo{titolo="Ley de Gauss"}
El flujo del campo eléctrico a través de una superficie cerrada $S$ es igual a la carga $Q_{\text{int}}$ encerrada por $S$ dividida por $\varepsilon_0$, es decir, $\Phi_E = \displaystyle\oint_S \vec{E} \cdot \hat{n}\,dA = \dfrac{Q_{\text{int}}}{\varepsilon_0}$. Véase el tema sobre la ley de Gauss y, para las integrales de superficie, el tema sobre superficies y flujos de Cálculo II.
:::

::::teorema{#carica-sulla-superficie titolo="Carga en la superficie de un conductor"}
En un conductor en equilibrio electrostático, la densidad volumétrica de carga es nula en todos los puntos interiores y la carga neta del conductor, si la hay, se distribuye sobre su superficie con densidad superficial $\sigma$.

Este resultado indica que para describir un conductor cargado basta con conocer $\sigma$ en la superficie. La distribución de $\sigma$ depende de la forma del conductor y de las cargas próximas. En una esfera aislada es uniforme por simetría, y para una esfera de radio $R$ con carga $Q$ se tiene $\sigma = \dfrac{Q}{4\pi R^2}$.

::grafico{unicolore=1 assi=0 uguale=1 poligoni="1.300,0.000 1.293,0.136 1.272,0.270 1.236,0.402 1.188,0.529 1.126,0.650 1.052,0.764 0.966,0.870 0.870,0.966 0.764,1.052 0.650,1.126 0.529,1.188 0.402,1.236 0.270,1.272 0.136,1.293 0.000,1.300 -0.136,1.293 -0.270,1.272 -0.402,1.236 -0.529,1.188 -0.650,1.126 -0.764,1.052 -0.870,0.966 -0.966,0.870 -1.052,0.764 -1.126,0.650 -1.188,0.529 -1.236,0.402 -1.272,0.270 -1.293,0.136 -1.300,0.000 -1.293,-0.136 -1.272,-0.270 -1.236,-0.402 -1.188,-0.529 -1.126,-0.650 -1.052,-0.764 -0.966,-0.870 -0.870,-0.966 -0.764,-1.052 -0.650,-1.126 -0.529,-1.188 -0.402,-1.236 -0.270,-1.272 -0.136,-1.293 -0.000,-1.300 0.136,-1.293 0.270,-1.272 0.402,-1.236 0.529,-1.188 0.650,-1.126 0.764,-1.052 0.870,-0.966 0.966,-0.870 1.052,-0.764 1.126,-0.650 1.188,-0.529 1.236,-0.402 1.272,-0.270 1.293,-0.136 1.300,-0.000" vettori="1.65,0.0,2.45,0.0,E;1.167,1.167,1.732,1.732;0.0,1.65,0.0,2.45;-1.167,1.167,-1.732,1.732;-1.65,0.0,-2.45,0.0;-1.167,-1.167,-1.732,-1.732;-0.0,-1.65,-0.0,-2.45;1.167,-1.167,1.732,-1.732" etichette="1.33,0.30,+;0.96,0.95,+;0.31,1.32,+;-0.45,1.32,+;-1.10,0.95,+;-1.47,0.30,+;-1.47,-0.46,+;-1.10,-1.11,+;-0.45,-1.48,+;0.31,-1.48,+;0.96,-1.11,+;1.33,-0.46,+;-0.4,-0.1,E = 0" xmin=-4 xmax=4 ymin=-2.6 ymax=2.6 titolo="Esfera conductora cargada en equilibrio. La carga se sitúa en la superficie, el campo interior es nulo y el campo exterior es perpendicular a la superficie"}

:::dimostrazione
Sea $P$ un punto interior del material y sea $S$ una superficie cerrada que encierra $P$ y está contenida por completo en el interior del material. Por el teorema sobre el campo en el interior de un conductor, $\vec{E} = \vec{0}$ en todos los puntos de $S$, por lo que el flujo a través de $S$ es nulo. Por la **ley de Gauss**, la carga encerrada por $S$ es entonces nula. Como $S$ puede elegirse tan pequeña como se quiera alrededor de $P$, la densidad volumétrica de carga en $P$ es nula. Por tanto, la carga neta, que se conserva, solo puede encontrarse en la superficie.
:::
::::

:::richiamo{titolo="Diferencia de potencial y campo eléctrico"}
El campo electrostático es conservativo y, para dos puntos $A$ y $B$, se cumple $V_A - V_B = \displaystyle\int_A^B \vec{E} \cdot d\vec{\ell}$ a lo largo de *cualquier* camino de $A$ a $B$. Véase el tema sobre el potencial eléctrico y, para las integrales de línea, el tema sobre curvas e integrales de línea de Cálculo II.
:::

::::teorema{#conduttore-equipotenziale titolo="Conductor equipotencial"}
Todos los puntos de un conductor en equilibrio electrostático, tanto interiores como de la superficie, tienen el mismo potencial. Por tanto, la superficie del conductor es una superficie equipotencial y el campo en los puntos inmediatamente exteriores es **perpendicular a la superficie**.

Por ello se asigna al conductor un único valor del potencial, el potencial del conductor. Dos conductores unidos mediante un hilo conductor forman un solo conductor y, por tanto, alcanzan el mismo potencial. Esta propiedad permite calcular cómo se reparte la carga entre conductores conectados.

:::dimostrazione
Sean $A$ y $B$ dos puntos del conductor unidos por un camino que discurre por el interior del material. A lo largo del camino se cumple $\vec{E} = \vec{0}$, por lo que $V_A - V_B = \displaystyle\int_A^B \vec{E} \cdot d\vec{\ell} = 0$. Si el campo justo fuera de la superficie tuviera una componente tangente a ella, las cargas libres de la superficie se moverían a lo largo de esta, en contradicción con la hipótesis de equilibrio. Por tanto, el campo exterior es perpendicular a la superficie, en concordancia con el hecho de que el campo es perpendicular a las superficies equipotenciales.
:::
::::

:::osservazione{#cavita-nel-conduttore titolo="Cavidades en un conductor y apantallamiento electrostático"}
Consideremos un conductor con una cavidad en su interior.

- Si la cavidad *no* contiene cargas, el campo en la cavidad es nulo y no hay carga en su pared. En efecto, una línea de campo en la cavidad iría de una carga positiva a una negativa de la pared y la integral del campo a lo largo de esa línea sería positiva, mientras que la pared es equipotencial. Por tanto, una envoltura conductora cerrada aísla el interior de los campos externos y se denomina **pantalla electrostática** o jaula de Faraday.
- Si la cavidad contiene una carga $q$, en su pared se induce la carga $-q$. En efecto, el flujo a través de una superficie cerrada contenida en el material y que rodea la cavidad es nulo, por lo que dicha superficie encierra una carga total nula. Si el conductor tiene una carga neta $Q$, en la superficie exterior se encuentra la carga $Q + q$.

Por ejemplo, una corteza esférica conductora neutra que contiene una carga $q = 5{,}0\,\mathrm{nC}$ tiene una carga $-5{,}0\,\mathrm{nC}$ en la superficie interior y $+5{,}0\,\mathrm{nC}$ en la exterior. En el exterior, el campo es el de una carga $q$ situada en el centro de la corteza, sea cual sea la posición de $q$ en la cavidad.
:::

## Campo en la superficie y poder de las puntas

::::teorema{#teorema-di-coulomb titolo="Teorema de Coulomb"}
Sea $\sigma$ la densidad superficial de carga en un punto de la superficie de un conductor en equilibrio y sea $\hat{n}$ el vector unitario normal a la superficie dirigido hacia el exterior. En los puntos inmediatamente exteriores el campo eléctrico es
$$
\vec{E} = \frac{\sigma}{\varepsilon_0}\,\hat{n} .
$$
El teorema permite obtener el campo cerca de un conductor a partir de la densidad de carga local y viceversa. El campo es saliente donde $\sigma > 0$ y entrante donde $\sigma < 0$. Por ejemplo, donde $\sigma = 1{,}0\,\mu\mathrm{C/m^2}$ el campo vale $E = \dfrac{1{,}0 \cdot 10^{-6}}{8{,}85 \cdot 10^{-12}}\,\mathrm{V/m} \approx 1{,}1 \cdot 10^{5}\,\mathrm{V/m}$.

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 6,2 0,2" linee="0,2 6,2;2.4,1.4 3.6,1.4 3.6,2.6 2.4,2.6 2.4,1.4" vettori="3,2.6,3,3.8,E" etichette="0.33,2.10,+;0.93,2.10,+;1.53,2.10,+;2.13,2.10,+;2.68,2.10,+;3.18,2.10,+;3.73,2.10,+;4.33,2.10,+;4.93,2.10,+;5.53,2.10,+;3.75,2.75,ΔA;0.5,0.8,E = 0;4.3,0.8,conductor" xmin=-0.2 xmax=6.2 ymin=-0.2 ymax=4.1 titolo="El pequeño cilindro con bases de área $\Delta A$ situadas a ambos lados de la superficie encierra la carga $\sigma\,\Delta A$ y el flujo solo sale por la base exterior"}

:::dimostrazione
Consideremos un pequeño cilindro de altura despreciable con bases de área $\Delta A$ paralelas a la superficie, una justo fuera y la otra justo dentro del conductor. El área de la base es tan pequeña que tanto $\sigma$ como el campo exterior pueden considerarse constantes en ella. En la base interior el campo es nulo. En la superficie lateral, de área despreciable, el flujo es despreciable. En la base exterior el campo es perpendicular a la superficie por el teorema sobre el conductor equipotencial, por lo que el flujo es $E_n\,\Delta A$, donde $E_n$ es la componente de $\vec{E}$ según $\hat{n}$. El cilindro encierra la carga $\sigma\,\Delta A$, por lo que la **ley de Gauss** da
$$
E_n\,\Delta A = \frac{\sigma\,\Delta A}{\varepsilon_0}
\quad\Longrightarrow\quad
E_n = \frac{\sigma}{\varepsilon_0} .
$$
:::
::::

:::osservazione{#confronto-piano-carico titolo="Comparación con el plano cargado"}
Un plano infinito aislado con densidad $\sigma$ produce a cada lado el campo $\dfrac{\sigma}{2\varepsilon_0}$, como se muestra en el tema sobre la ley de Gauss. Cerca de un conductor el campo es el doble, $\dfrac{\sigma}{\varepsilon_0}$, porque al campo de la carga local se suma el de todas las demás cargas del conductor. Estas cargas se distribuyen de manera que dentro del conductor las dos contribuciones se anulan y fuera se suman. El factor $2$ aparece también en la fuerza entre las placas de un condensador.
:::

::::teorema{#potere-delle-punte titolo="Poder de las puntas"}
Consideremos dos esferas conductoras de radios $R_1$ y $R_2$, separadas por una distancia mucho mayor que sus radios y unidas por un hilo conductor fino cuya carga es despreciable. En el equilibrio, las densidades superficiales de carga son inversamente proporcionales a los radios:
$$
\frac{\sigma_1}{\sigma_2} = \frac{R_2}{R_1} .
$$
Por el teorema de Coulomb, los campos en las superficies también guardan la misma proporción. El resultado se extiende cualitativamente a un conductor de forma cualquiera, en el que la densidad de carga y la intensidad del campo son mayores donde el radio de curvatura de la superficie es menor, es decir, cerca de las puntas y las aristas. Si el campo cerca de una punta supera la rigidez dieléctrica del aire, el aire se vuelve conductor y la punta se descarga. En este principio se basa el funcionamiento del pararrayos. Con $R_1 = 1\,\mathrm{cm}$ y $R_2 = 10\,\mathrm{cm}$ se obtiene $\sigma_1 = 10\,\sigma_2$.

::grafico{unicolore=1 assi=0 uguale=1 poligoni="0.662,1.346 0.551,1.395 0.436,1.435 0.318,1.466 0.198,1.487 0.077,1.498 -0.045,1.499 -0.166,1.491 -0.286,1.472 -0.405,1.444 -0.520,1.407 -0.632,1.360 -0.741,1.304 -0.844,1.240 -0.942,1.168 -1.033,1.088 -1.118,1.000 -1.195,0.906 -1.265,0.807 -1.326,0.702 -1.378,0.592 -1.422,0.478 -1.456,0.361 -1.480,0.242 -1.495,0.122 -1.500,0.000 -1.495,-0.122 -1.480,-0.242 -1.456,-0.361 -1.422,-0.478 -1.378,-0.592 -1.326,-0.702 -1.265,-0.807 -1.195,-0.906 -1.118,-1.000 -1.033,-1.088 -0.942,-1.168 -0.844,-1.240 -0.741,-1.304 -0.632,-1.360 -0.520,-1.407 -0.405,-1.444 -0.286,-1.472 -0.166,-1.491 -0.045,-1.499 0.077,-1.498 0.198,-1.487 0.318,-1.466 0.436,-1.435 0.551,-1.395 0.662,-1.346 3.4,0" vettori="0.0,1.6,0.0,2.25;-1.131,1.131,-1.591,1.591;-1.6,0.0,-2.25,0.0;-1.131,-1.131,-1.591,-1.591;-0.0,-1.6,-0.0,-2.25;2.075,0.763,2.472,1.57;2.075,-0.763,2.472,-1.57;3.5,0,5.2,0,E" etichette="-0.64,1.50,+;-1.65,0.49,+;-1.65,-0.65,+;-0.64,-1.66,+;2.17,0.68,+;2.17,-0.84,+;2.72,0.41,+;2.72,-0.57,+;3.13,0.21,+;3.13,-0.37,+;3.41,0.14,+" xmin=-2.6 xmax=5.6 ymin=-2.5 ymax=2.5 titolo="En un conductor puntiagudo, la densidad de carga y la intensidad del campo son mayores donde el radio de curvatura es menor, es decir, cerca de la punta"}

:::dimostrazione
Las dos esferas y el hilo forman un único conductor, por lo que, según el teorema sobre el conductor equipotencial, tienen el mismo potencial. Como las esferas están muy alejadas, el potencial de cada una es el de una esfera aislada con su propia carga, por lo que
$$
\frac{k Q_1}{R_1} = \frac{k Q_2}{R_2}
\quad\Longrightarrow\quad
\frac{Q_1}{Q_2} = \frac{R_1}{R_2} .
$$
Las densidades son $\sigma_i = \dfrac{Q_i}{4\pi R_i^2}$, por lo que $\dfrac{\sigma_1}{\sigma_2} = \dfrac{Q_1}{Q_2} \cdot \dfrac{R_2^2}{R_1^2} = \dfrac{R_2}{R_1}$.
:::
::::

## Capacidad de un conductor y condensadores

:::definizione{#capacita titolo="Capacidad de un conductor aislado"}
Consideremos un conductor aislado, alejado de otros cuerpos, con carga $Q$ y potencial $V$, tomando el infinito como referencia del potencial. La **capacidad** del conductor es
$$
C = \frac{Q}{V} .
$$
El cociente no depende de $Q$. En efecto, al multiplicar la carga por un número, la densidad $\sigma$ en cada punto, el campo y el potencial quedan multiplicados por el mismo número, ya que la ley de Coulomb es lineal en las cargas. Por tanto, $C$ solo depende de la forma y las dimensiones del conductor. La unidad de medida es el **faradio**, $1\,\mathrm{F} = 1\,\mathrm{C/V}$, y en la práctica se utilizan los submúltiplos $1\,\mu\mathrm{F} = 10^{-6}\,\mathrm{F}$, $1\,\mathrm{nF} = 10^{-9}\,\mathrm{F}$, $1\,\mathrm{pF} = 10^{-12}\,\mathrm{F}$. La capacidad mide la cantidad de carga necesaria para llevar el conductor a un potencial dado.
:::

::::teorema{#capacita-sfera titolo="Capacidad de una esfera conductora"}
Una esfera conductora aislada de radio $R$ tiene una capacidad
$$
C = 4\pi\varepsilon_0 R = \frac{R}{k} .
$$
Para una esfera de radio $10\,\mathrm{cm}$ se tiene $C = \dfrac{0{,}10}{8{,}99 \cdot 10^{9}}\,\mathrm{F} \approx 11\,\mathrm{pF}$ y, para la Tierra, con $R \approx 6{,}37 \cdot 10^{6}\,\mathrm{m}$, se tiene $C \approx 7{,}1 \cdot 10^{-4}\,\mathrm{F}$. Por tanto, el faradio es una unidad muy grande para los conductores aislados.

:::dimostrazione
La carga $Q$ se distribuye uniformemente sobre la superficie, por lo que, según la ley de Gauss, el campo exterior es el de una carga puntual $Q$ situada en el centro. Por tanto, el potencial en la superficie, tomando el infinito como referencia, es $V = \dfrac{kQ}{R}$ y se tiene $C = \dfrac{Q}{V} = \dfrac{R}{k} = 4\pi\varepsilon_0 R$.
:::
::::

:::definizione{#condensatore titolo="Condensador"}
Un **condensador** es un sistema de dos conductores, llamados **placas**, en inducción completa, es decir, dispuestos de tal forma que todas las líneas de campo que parten de una placa terminan en la otra. En estas condiciones las placas tienen cargas opuestas $+Q$ y $-Q$, y la capacidad del condensador es
$$
C = \frac{Q}{\Delta V} ,
$$
donde $\Delta V = V_+ - V_- > 0$ es la diferencia de potencial entre la placa positiva y la negativa y $Q > 0$ es la carga de la placa positiva. Al igual que en el caso del conductor aislado, $C$ solo depende de la geometría de las placas y del material situado entre ellas. Un condensador conectado a un generador que mantiene la diferencia de potencial $\Delta V$ adquiere una carga $Q = C\,\Delta V$. Los condensadores sirven para almacenar carga y energía en los circuitos. Para la carga y la descarga a través de una resistencia, véase el tema sobre la corriente eléctrica y los circuitos de corriente continua. En los circuitos se representa el condensador mediante dos segmentos paralelos.
:::

:::osservazione{#calcolo-capacita titolo="Cómo se calcula una capacidad"}
La capacidad de un condensador se obtiene en cuatro pasos.

1. Se asignan las cargas $+Q$ y $-Q$ a las placas.
2. Se calcula el campo entre las placas, normalmente mediante la ley de Gauss aprovechando la simetría.
3. Se calcula $\Delta V = \displaystyle\int_{+}^{-} \vec{E} \cdot d\vec{\ell}$ a lo largo de un camino desde la placa positiva hasta la negativa.
4. Se calcula $C = \dfrac{Q}{\Delta V}$. La carga $Q$ se simplifica, tal como se deduce de la definición.

Este procedimiento se aplica a los tres casos siguientes y puede repetirse para cualquier geometría con suficiente simetría.
:::

## Condensadores planos, esféricos y cilíndricos

::::teorema{#condensatore-piano titolo="Condensador plano"}
Consideremos dos placas planas y paralelas de área $A$, separadas por una distancia $d$ mucho menor que sus dimensiones, en el vacío, y despreciemos los efectos de borde. La capacidad es
$$
C = \frac{\varepsilon_0 A}{d} ,
$$
y entre las placas el campo es uniforme, perpendicular a ellas y de módulo
$$
E = \frac{\sigma}{\varepsilon_0} = \frac{\Delta V}{d} , \qquad \sigma = \frac{Q}{A} .
$$
La capacidad aumenta con el área y disminuye con la distancia. Con $A = 1{,}0\,\mathrm{m^2}$ y $d = 1{,}0\,\mathrm{mm}$ se obtiene $C = \dfrac{8{,}85 \cdot 10^{-12} \cdot 1{,}0}{1{,}0 \cdot 10^{-3}}\,\mathrm{F} = 8{,}85\,\mathrm{nF}$. Por tanto, para obtener capacidades del orden del microfaradio se necesitan áreas grandes, distancias pequeñas y un dieléctrico entre las placas.

::grafico{unicolore=1 assi=0 uguale=1 linee="1,0 1,3;5,0 5,3" vettori="1.4,0.6,4.6,0.6;1.4,1.2,4.6,1.2;1.4,1.8,4.6,1.8;1.4,2.4,4.6,2.4,E" segmenti="1,-0.35,5,-0.35" etichette="1.08,0.22,+;1.08,0.82,+;1.08,1.42,+;1.08,2.02,+;1.08,2.62,+;4.75,0.22,−;4.75,0.82,−;4.75,1.42,−;4.75,2.02,−;4.75,2.62,−;2.95,-0.75,d;0.6,3.25,+Q;4.75,3.25,−Q" xmin=-0.5 xmax=6.5 ymin=-1 ymax=3.5 titolo="En el condensador plano las cargas $+Q$ y $-Q$ se encuentran en las caras enfrentadas de las placas y el campo entre ellas es uniforme, $E = \dfrac{\sigma}{\varepsilon_0}$"}

:::dimostrazione
Las cargas $\pm Q$ se distribuyen sobre las caras enfrentadas de las placas con densidades uniformes $\pm\sigma$. Cada cara, considerada como un plano infinito, produce un campo de módulo $\dfrac{\sigma}{2\varepsilon_0}$, saliente de la cara positiva y entrante en la negativa. Entre las placas los dos campos tienen el mismo sentido y se suman, mientras que en el exterior tienen sentidos opuestos y se anulan. Por tanto, entre las placas se cumple $E = \dfrac{\sigma}{\varepsilon_0}$, de acuerdo con el **teorema de Coulomb**. El campo es uniforme, por lo que, a lo largo de un segmento perpendicular a las placas,
$$
\Delta V = \int_{+}^{-} \vec{E} \cdot d\vec{\ell} = E\,d = \frac{Q\,d}{\varepsilon_0 A}
\quad\Longrightarrow\quad
C = \frac{Q}{\Delta V} = \frac{\varepsilon_0 A}{d} .
$$
:::
::::

::::teorema{#condensatore-sferico titolo="Condensador esférico"}
Consideremos dos placas esféricas concéntricas, una esfera conductora de radio $R_1$ y una corteza conductora de radio interior $R_2 > R_1$, con vacío entre ellas. La capacidad es
$$
C = 4\pi\varepsilon_0\,\frac{R_1 R_2}{R_2 - R_1} .
$$
Para $R_2 \to +\infty$ se recupera la capacidad de la esfera aislada, $4\pi\varepsilon_0 R_1$. En cambio, si la distancia $d = R_2 - R_1$ es mucho menor que $R_1$, se tiene $R_1 R_2 \approx R_1^2$ y $C \approx \dfrac{\varepsilon_0 \cdot 4\pi R_1^2}{d}$, es decir, la fórmula del condensador plano con el área de la esfera. Con $R_1 = 10\,\mathrm{cm}$ y $R_2 = 11\,\mathrm{cm}$ se obtiene $C \approx 1{,}2 \cdot 10^{-10}\,\mathrm{F} = 120\,\mathrm{pF}$.

::grafico{f="4/x^2+0*sqrt((x-1)*(2.5-x))" punti="1,4,pieno;2.5,0.64,pieno;1,0,vuoto;2.5,0,vuoto" segmenti="1,0,1,4;2.5,0,2.5,0.64" xmin=0 xmax=3.6 ymin=-0.4 ymax=4.8 nomi="r,E" legenda="E(r)" titolo="Campo de un condensador esférico con $R_1 = 1$ y $R_2 = 2{,}5$. Vale $E = \dfrac{Q}{4\pi\varepsilon_0 r^2}$ entre las placas y es nulo para $r < R_1$ y para $r > R_2$"}

:::dimostrazione
Se asignan las cargas $+Q$ a la esfera interior y $-Q$ a la corteza. Para $R_1 < r < R_2$, la superficie esférica de radio $r$ encierra la carga $Q$, por lo que, según la **ley de Gauss** y por simetría esférica, el campo es radial y de módulo $E(r) = \dfrac{Q}{4\pi\varepsilon_0 r^2}$. Al integrar a lo largo de un radio,
$$
\Delta V = \int_{R_1}^{R_2} \frac{Q}{4\pi\varepsilon_0 r^2}\,dr = \frac{Q}{4\pi\varepsilon_0} \left( \frac{1}{R_1} - \frac{1}{R_2} \right) = \frac{Q}{4\pi\varepsilon_0}\,\frac{R_2 - R_1}{R_1 R_2} ,
$$
por lo que $C = \dfrac{Q}{\Delta V} = 4\pi\varepsilon_0\,\dfrac{R_1 R_2}{R_2 - R_1}$.
:::
::::

::::teorema{#condensatore-cilindrico titolo="Condensador cilíndrico"}
Consideremos dos placas cilíndricas coaxiales de longitud $\ell$, un cilindro conductor de radio $a$ y una envoltura cilíndrica de radio interior $b > a$, con vacío entre ambos y con $\ell$ mucho mayor que $b$, de modo que los efectos de borde sean despreciables. La capacidad es
$$
C = \frac{2\pi\varepsilon_0\,\ell}{\ln \dfrac{b}{a}} .
$$
La capacidad es proporcional a la longitud y la **capacidad por unidad de longitud** $\dfrac{C}{\ell}$ solo depende del cociente $\dfrac{b}{a}$. El modelo describe el cable coaxial. Con $b = 2a$ se obtiene $\dfrac{C}{\ell} = \dfrac{2\pi \cdot 8{,}85 \cdot 10^{-12}}{\ln 2}\,\mathrm{F/m} \approx 80\,\mathrm{pF/m}$.

:::dimostrazione
Se asignan las cargas $+Q$ al cilindro interior y $-Q$ a la envoltura, con densidad lineal $\lambda = \dfrac{Q}{\ell}$. Para $a < r < b$ se aplica la **ley de Gauss** a un cilindro coaxial de radio $r$ y longitud $h$. Por simetría, el campo es radial y el flujo solo atraviesa la superficie lateral, por lo que $E \cdot 2\pi r h = \dfrac{\lambda h}{\varepsilon_0}$ y $E(r) = \dfrac{\lambda}{2\pi\varepsilon_0 r}$. Al integrar a lo largo de un radio,
$$
\Delta V = \int_a^b \frac{\lambda}{2\pi\varepsilon_0 r}\,dr = \frac{\lambda}{2\pi\varepsilon_0} \ln\frac{b}{a} = \frac{Q}{2\pi\varepsilon_0\,\ell} \ln\frac{b}{a} ,
$$
por lo que $C = \dfrac{Q}{\Delta V} = \dfrac{2\pi\varepsilon_0\,\ell}{\ln \dfrac{b}{a}}$.
:::
::::

## Condensadores en serie y en paralelo

::::teorema{#condensatori-in-parallelo titolo="Condensadores en paralelo"}
Consideremos $n$ condensadores de capacidades $C_1, \dots, C_n$ conectados en **paralelo**, es decir, con las placas de un lado conectadas a un mismo hilo y las del otro lado a un segundo hilo. El sistema equivale a un único condensador de capacidad
$$
C_{\text{eq}} = C_1 + C_2 + \dots + C_n .
$$
Todos los condensadores tienen la misma diferencia de potencial $\Delta V$ y la carga se reparte en proporción a las capacidades, $Q_i = C_i\,\Delta V$. La capacidad equivalente es mayor que la capacidad de cada condensador. Dos condensadores de $2{,}0\,\mu\mathrm{F}$ y $3{,}0\,\mu\mathrm{F}$ en paralelo equivalen a uno de $5{,}0\,\mu\mathrm{F}$.

::grafico{assi=0 uguale=1 linee="0,0 0,1.35;-0.2,1.35 0.2,1.35;-0.4,1.65 0.4,1.65;0,1.65 0,3 6,3 6,1.65;5.6,1.65 6.4,1.65;5.6,1.35 6.4,1.35;6,1.35 6,0 0,0;3,3 3,1.65;2.6,1.65 3.4,1.65;2.6,1.35 3.4,1.35;3,1.35 3,0" punti="3,3,pieno;3,0,pieno" etichette="0.5,1.75,+;0.35,1.05,−;-1.05,1.4,ΔV;3.55,1.4,C₁;6.55,1.4,C₂" xmin=-1.4 xmax=7.4 ymin=-0.5 ymax=3.5 titolo="En los condensadores en paralelo las placas conectadas al mismo hilo están al mismo potencial, por lo que todos los condensadores tienen la misma $\Delta V$"}

:::dimostrazione
Las placas conectadas a un mismo hilo forman un único conductor, por lo que, según el teorema sobre el conductor equipotencial, están al mismo potencial. Por tanto, cada condensador tiene la misma $\Delta V$ y una carga $Q_i = C_i\,\Delta V$. La carga total suministrada por el generador es
$$
Q = Q_1 + \dots + Q_n = (C_1 + \dots + C_n)\,\Delta V ,
$$
y el cociente $\dfrac{Q}{\Delta V}$ es la suma de las capacidades.
:::
::::

::::teorema{#condensatori-in-serie titolo="Condensadores en serie"}
Consideremos $n$ condensadores, inicialmente descargados, de capacidades $C_1, \dots, C_n$ conectados en **serie**, es decir, uno a continuación de otro, con la placa negativa de cada uno conectada a la placa positiva del siguiente. El sistema equivale a un único condensador de capacidad $C_{\text{eq}}$ que cumple
$$
\frac{1}{C_{\text{eq}}} = \frac{1}{C_1} + \frac{1}{C_2} + \dots + \frac{1}{C_n} .
$$
Todos los condensadores tienen la misma carga $Q$ y la diferencia de potencial se reparte en proporción inversa a las capacidades, $\Delta V_i = \dfrac{Q}{C_i}$, por lo que el condensador de menor capacidad tiene la mayor tensión. La capacidad equivalente es menor que la más pequeña de las capacidades. Para dos condensadores se tiene $C_{\text{eq}} = \dfrac{C_1 C_2}{C_1 + C_2}$, y con $2{,}0\,\mu\mathrm{F}$ y $3{,}0\,\mu\mathrm{F}$ se obtiene $1{,}2\,\mu\mathrm{F}$.

::grafico{assi=0 uguale=1 linee="0,0 0,1.35;-0.2,1.35 0.2,1.35;-0.4,1.65 0.4,1.65;0,1.65 0,3 2.35,3;2.35,2.6 2.35,3.4;2.65,2.6 2.65,3.4;2.65,3 4.35,3;4.35,2.6 4.35,3.4;4.65,2.6 4.65,3.4;4.65,3 6,3 6,0 0,0" etichette="0.5,1.75,+;0.35,1.05,−;-1.05,1.4,ΔV;2.25,3.65,C₁;4.25,3.65,C₂;2.0,3.1,+;2.85,3.1,−;4.0,3.1,+;4.85,3.1,−" xmin=-1.4 xmax=7 ymin=-0.5 ymax=4.1 titolo="En los condensadores en serie las placas interiores, conectadas entre sí y aisladas, forman un conductor neutro, por lo que todos los condensadores tienen la misma carga $Q$"}

:::dimostrazione
La placa negativa de un condensador y la placa positiva del siguiente, junto con el hilo que las une, forman un conductor aislado, inicialmente descargado y, por tanto, con carga total nula por conservación de la carga. Si la placa positiva del primer condensador recibe la carga $Q$, por inducción completa su placa negativa tiene la carga $-Q$, por lo que la placa positiva del segundo tiene la carga $+Q$, y así sucesivamente. Por tanto, cada condensador tiene carga $Q$. Las diferencias de potencial se suman a lo largo de la serie,
$$
\Delta V = \Delta V_1 + \dots + \Delta V_n = Q \left( \frac{1}{C_1} + \dots + \frac{1}{C_n} \right) ,
$$
y de $\dfrac{\Delta V}{Q} = \dfrac{1}{C_{\text{eq}}}$ se deduce el resultado.
:::
::::

:::esempio{titolo="Reducción de una red de condensadores"}
Un condensador $C_1 = 3{,}0\,\mu\mathrm{F}$ está conectado en serie con la asociación en paralelo de $C_2 = 2{,}0\,\mu\mathrm{F}$ y $C_3 = 4{,}0\,\mu\mathrm{F}$, y entre los extremos de la red se aplica la diferencia de potencial $\Delta V = 12\,\mathrm{V}$. Primero se sustituye la asociación en paralelo por $C_{23} = C_2 + C_3 = 6{,}0\,\mu\mathrm{F}$ y luego la asociación en serie por
$$
C_{\text{eq}} = \frac{C_1 C_{23}}{C_1 + C_{23}} = \frac{3{,}0 \cdot 6{,}0}{9{,}0}\,\mu\mathrm{F} = 2{,}0\,\mu\mathrm{F} .
$$
La carga suministrada por el generador es $Q = C_{\text{eq}}\,\Delta V = 24\,\mu\mathrm{C}$, que es también la carga de $C_1$ y de la asociación en paralelo. Por tanto, $\Delta V_1 = \dfrac{24}{3{,}0}\,\mathrm{V} = 8{,}0\,\mathrm{V}$ y la asociación en paralelo tiene una tensión $\Delta V_{23} = 4{,}0\,\mathrm{V}$, de donde se obtienen $Q_2 = 8{,}0\,\mu\mathrm{C}$ y $Q_3 = 16\,\mu\mathrm{C}$. Es decir, se recorre la red en sentido inverso, desde el condensador equivalente hasta los condensadores individuales.
:::

## Energía del condensador y del campo eléctrico

::::teorema{#energia-condensatore titolo="Energía de un condensador cargado"}
Un condensador de capacidad $C$ con carga $Q$ y diferencia de potencial $\Delta V$ almacena la energía potencial eléctrica
$$
U = \frac{Q^2}{2C} = \frac{1}{2} C\,\Delta V^2 = \frac{1}{2} Q\,\Delta V .
$$
La energía es igual al trabajo necesario para cargar el condensador y se devuelve cuando este se descarga, por ejemplo, en el flash de una cámara fotográfica. De las tres expresiones conviene utilizar la que contiene la magnitud que permanece constante en el problema, $\dfrac{Q^2}{2C}$ para un condensador aislado y $\dfrac{1}{2} C\,\Delta V^2$ para un condensador conectado a un generador. Un condensador de $100\,\mu\mathrm{F}$ a $50\,\mathrm{V}$ almacena $U = \dfrac{1}{2} \cdot 100 \cdot 10^{-6} \cdot 50^2\,\mathrm{J} = 0{,}125\,\mathrm{J}$.

::grafico{f="2*x+0*sqrt(x*(3-x))" area="2*x;0;0;3" segmenti="3,0,3,6;0,6,3,6" punti="3,6,pieno" etichette="1.9,1.4,U" xmin=-0.4 xmax=4 ymin=-0.6 ymax=7.4 nomi="q,ΔV" legenda="\Delta V(q)" titolo="Durante la carga, $\Delta V = \dfrac{q}{C}$ crece linealmente con $q$. El trabajo para aumentar la carga de $0$ a $Q$ es el área del triángulo, $\dfrac{1}{2} Q\,\Delta V$"}

:::dimostrazione
Se carga el condensador trasladando pequeñas cantidades de carga $dq$ desde la placa negativa hasta la positiva. Cuando la carga de la placa positiva es $q$, la diferencia de potencial es $\dfrac{q}{C}$, por lo que el trabajo para trasladar $dq$ en contra de la fuerza eléctrica es $dW = \dfrac{q}{C}\,dq$. El trabajo total para pasar de $q = 0$ a $q = Q$ es
$$
W = \int_0^Q \frac{q}{C}\,dq = \frac{Q^2}{2C} ,
$$
y este trabajo queda almacenado en forma de energía potencial $U$. Las otras dos expresiones se obtienen sustituyendo $Q = C\,\Delta V$.
:::
::::

::::teorema{#densita-energia titolo="Densidad de energía del campo eléctrico"}
En una región del espacio vacío en la que existe un campo eléctrico $\vec{E}$, la energía por unidad de volumen es
$$
u = \frac{1}{2} \varepsilon_0 E^2 ,
$$
que se mide en $\mathrm{J/m^3}$. Por tanto, la energía de un sistema de cargas puede considerarse distribuida en el espacio donde existe el campo, con densidad $u$, y se obtiene integrando $u$ en el volumen. La fórmula se deduce para el condensador plano y es válida para cualquier campo electrostático en el vacío. Donde $E = 1{,}0 \cdot 10^{6}\,\mathrm{V/m}$ se tiene $u = \dfrac{1}{2} \cdot 8{,}85 \cdot 10^{-12} \cdot 10^{12}\,\mathrm{J/m^3} \approx 4{,}4\,\mathrm{J/m^3}$.

:::dimostrazione
En un condensador plano el campo es uniforme y se limita al volumen $A\,d$ comprendido entre las placas. Como $C = \dfrac{\varepsilon_0 A}{d}$ y $\Delta V = E\,d$, la energía del condensador es
$$
U = \frac{1}{2} \frac{\varepsilon_0 A}{d}\,(E\,d)^2 = \frac{1}{2} \varepsilon_0 E^2 \cdot A\,d ,
$$
por lo que la energía por unidad de volumen es $u = \dfrac{U}{A\,d} = \dfrac{1}{2} \varepsilon_0 E^2$.
:::
::::

::::teorema{#forza-tra-armature titolo="Fuerza entre las placas de un condensador plano"}
Las placas de un condensador plano con carga $Q$ se atraen con una fuerza de módulo
$$
F = \frac{Q^2}{2\varepsilon_0 A} = \frac{1}{2} \varepsilon_0 E^2 A .
$$
La fuerza es igual al producto de la densidad de energía por el área y corresponde al campo $\dfrac{\sigma}{2\varepsilon_0}$ producido por una sola placa, que actúa sobre la carga $Q$ de la otra. En efecto, el campo total $\dfrac{\sigma}{\varepsilon_0}$ también incluye la contribución de la placa sobre la que actúa la fuerza, y una placa no ejerce fuerza sobre sí misma. Con $A = 0{,}010\,\mathrm{m^2}$ y $Q = 0{,}10\,\mu\mathrm{C}$ se obtiene $F = \dfrac{(1{,}0 \cdot 10^{-7})^2}{2 \cdot 8{,}85 \cdot 10^{-12} \cdot 0{,}010}\,\mathrm{N} \approx 0{,}056\,\mathrm{N}$.

:::dimostrazione
Consideremos el condensador aislado, por tanto con $Q$ constante, y alejemos lentamente una placa una distancia $dx$ mediante una fuerza exterior que equilibra la atracción. La energía cuando las placas están separadas por una distancia $x$ es $U(x) = \dfrac{Q^2}{2C} = \dfrac{Q^2\,x}{2\varepsilon_0 A}$. El trabajo de la fuerza exterior, $F\,dx$, es igual al aumento de energía $dU$, porque el condensador está aislado y ningún generador realiza trabajo. Por tanto,
$$
F = \frac{dU}{dx} = \frac{Q^2}{2\varepsilon_0 A} ,
$$
y con $Q = \sigma A = \varepsilon_0 E A$ se obtiene $F = \dfrac{1}{2} \varepsilon_0 E^2 A$.
:::
::::

## Dieléctricos

:::teorema{#condensatore-con-dielettrico titolo="Condensador con dieléctrico"}
Se trata de una ley experimental. Si el espacio entre las placas de un condensador de capacidad $C_0$ en el vacío se llena *por completo* con un aislante homogéneo e isótropo, llamado **dieléctrico**, la capacidad pasa a ser
$$
C = \varepsilon_r\,C_0 , \qquad \varepsilon_r \geq 1 ,
$$
donde $\varepsilon_r$ es un número que solo depende del material, sea cual sea la forma del condensador. Esta ley permite obtener capacidades mayores con las mismas dimensiones y por ello los condensadores reales contienen un dieléctrico. Por ejemplo, un condensador de $10\,\mathrm{pF}$ en el vacío, lleno de teflón con $\varepsilon_r \approx 2{,}1$, tiene una capacidad $21\,\mathrm{pF}$.
:::

:::definizione{#costante-dielettrica-relativa titolo="Constante dieléctrica relativa"}
El número adimensional $\varepsilon_r$ de la ley del condensador con dieléctrico se denomina **constante dieléctrica relativa** del material y el producto $\varepsilon = \varepsilon_0\,\varepsilon_r$ se denomina constante dieléctrica absoluta. Para el vacío se tiene $\varepsilon_r = 1$, para el aire $\varepsilon_r \approx 1{,}0006$, para el polietileno $\varepsilon_r \approx 2{,}3$, para el vidrio valores comprendidos aproximadamente entre $4$ y $10$, y para el agua $\varepsilon_r \approx 80$. Como el valor de $\varepsilon_r$ del aire difiere de $1$ en menos de una milésima, en los problemas el aire se trata como el vacío. La capacidad de un condensador lleno de dieléctrico se obtiene sustituyendo $\varepsilon_0$ por $\varepsilon$. Por ejemplo, para un condensador plano lleno de dieléctrico se tiene $C = \dfrac{\varepsilon_0 \varepsilon_r A}{d}$.
:::

:::osservazione{#polarizzazione titolo="Polarización del dieléctrico"}
En un dieléctrico, las cargas *no* pueden desplazarse libremente a distancias macroscópicas. Sin embargo, en un campo eléctrico cada molécula se deforma o se orienta y se convierte en un pequeño dipolo alineado con el campo. Se dice que el dieléctrico está **polarizado**. En el interior de un dieléctrico homogéneo, las cargas de los dipolos vecinos se compensan, mientras que en las caras enfrentadas a las placas queda una capa de **cargas de polarización**, negativa junto a la placa positiva y positiva junto a la negativa. El campo de estas cargas se opone al de las cargas libres de las placas y lo reduce. Para el dipolo en un campo eléctrico, véase el tema sobre el campo eléctrico.
:::

::::teorema{#campo-nel-dielettrico titolo="Campo y cargas de polarización"}
Consideremos un condensador plano con densidad de carga libre $\sigma$ en las placas, completamente lleno de un dieléctrico de constante $\varepsilon_r$, y sea $E_0 = \dfrac{\sigma}{\varepsilon_0}$ el campo que habría en el vacío con la misma carga. En el dieléctrico, el campo y la densidad de las cargas de polarización son
$$
E = \frac{E_0}{\varepsilon_r} = \frac{\sigma}{\varepsilon_0 \varepsilon_r} ,
\qquad
\sigma_p = \sigma \left( 1 - \frac{1}{\varepsilon_r} \right) .
$$
La densidad $\sigma_p$ es menor que $\sigma$, por lo que el campo se reduce sin llegar a anularse. En el límite $\varepsilon_r \to +\infty$ se tendría $\sigma_p = \sigma$ y el campo sería nulo, como en un conductor. Por la misma razón, dos cargas puntuales inmersas en un dieléctrico se atraen o se repelen con una fuerza $\varepsilon_r$ veces menor que en el vacío, y la densidad de energía en el dieléctrico es $u = \dfrac{1}{2} \varepsilon_0 \varepsilon_r E^2$.

::grafico{unicolore=1 assi=0 uguale=1 poligoni="1,0 5,0 5,3 1,3" linee="1,0 1,3;5,0 5,3" vettori="1.85,0.3,4.15,0.3;1.85,1.5,4.15,1.5,E;1.85,2.7,4.15,2.7" etichette="1.08,0.22,+;1.08,0.82,+;1.08,1.42,+;1.08,2.02,+;1.08,2.62,+;4.75,0.22,−;4.75,0.82,−;4.75,1.42,−;4.75,2.02,−;4.75,2.62,−;1.43,0.52,−;1.43,1.12,−;1.43,1.72,−;1.43,2.32,−;4.41,0.52,+;4.41,1.12,+;4.41,1.72,+;4.41,2.32,+;0.7,3.3,σ;1.25,3.3,−σₚ;4.25,3.3,+σₚ;4.85,3.3,−σ" xmin=-0.5 xmax=6.5 ymin=-0.3 ymax=3.7 titolo="En el dieléctrico polarizado, las cargas de polarización $\mp\sigma_p$ de las caras enfrentadas a las placas reducen el campo a $E = \dfrac{E_0}{\varepsilon_r}$"}

:::dimostrazione
Para una misma carga $Q$, según la ley del condensador con dieléctrico, la diferencia de potencial es $\Delta V = \dfrac{Q}{\varepsilon_r C_0} = \dfrac{\Delta V_0}{\varepsilon_r}$. El campo es uniforme, por lo que $E = \dfrac{\Delta V}{d} = \dfrac{E_0}{\varepsilon_r}$. A continuación se aplica la **ley de Gauss** a un pequeño cilindro con una base dentro de la placa positiva y la otra en el dieléctrico. La carga encerrada por unidad de área es la carga libre de la placa, $\sigma$, más la carga de polarización de la cara del dieléctrico, $-\sigma_p$, por lo que
$$
E = \frac{\sigma - \sigma_p}{\varepsilon_0}
\quad\Longrightarrow\quad
\sigma_p = \sigma - \varepsilon_0 E = \sigma - \frac{\sigma}{\varepsilon_r} = \sigma \left( 1 - \frac{1}{\varepsilon_r} \right) .
$$
:::
::::

:::osservazione{#inserimento-del-dielettrico titolo="Introducción de un dieléctrico a carga constante y a tensión constante"}
Cuando se introduce un dieléctrico hasta llenar un condensador cargado, el efecto depende de qué magnitud se mantenga constante.

- En un condensador aislado, la carga $Q$ permanece constante, por lo que $\Delta V$ y $E$ se reducen en un factor $\varepsilon_r$ y la energía $U = \dfrac{Q^2}{2C}$ pasa a ser $\dfrac{U_0}{\varepsilon_r}$. La energía disminuye porque el campo atrae el dieléctrico hacia el interior y realiza un trabajo positivo sobre él.
- En un condensador conectado a un generador, la diferencia de potencial $\Delta V$ permanece constante, por lo que el campo $E = \dfrac{\Delta V}{d}$ no varía, la carga pasa a ser $\varepsilon_r Q_0$ y la energía $U = \dfrac{1}{2} C\,\Delta V^2$ pasa a ser $\varepsilon_r U_0$. El generador desplaza la carga $(\varepsilon_r - 1)\,Q_0$ y realiza un trabajo $W_{\text{gen}} = \Delta V\,(\varepsilon_r - 1)\,Q_0$, que es el doble del aumento de energía. La mitad del trabajo se transfiere al campo y la otra mitad corresponde al trabajo que realiza el campo sobre el dieléctrico al entrar.
:::

:::definizione{#rigidita-dielettrica titolo="Rigidez dieléctrica"}
La **rigidez dieléctrica** de un aislante es el módulo máximo $E_{\max}$ del campo eléctrico que el material soporta sin volverse conductor. Por encima de este valor se produce una descarga en el material y el condensador se daña o se descarga. Para el aire en condiciones ordinarias se tiene $E_{\max} \approx 3 \cdot 10^{6}\,\mathrm{V/m}$. En un condensador plano, la máxima diferencia de potencial que se puede aplicar es $\Delta V_{\max} = E_{\max}\,d$. Con $1{,}0\,\mathrm{mm}$ de aire se obtiene aproximadamente $3\,\mathrm{kV}$. Los dieléctricos sólidos utilizados en los condensadores suelen tener una rigidez mayor que la del aire y, por tanto, aumentan tanto la capacidad como la tensión de trabajo.
:::

## Condensadores parcialmente llenos de dieléctrico

::::teorema{#condensatore-parzialmente-riempito titolo="Lámina de dieléctrico paralela a las placas"}
En un condensador plano de área $A$ y separación $d$, con efectos de borde despreciables, introduzcamos una lámina de dieléctrico de constante $\varepsilon_r$, espesor $s < d$ y área $A$, paralela a las placas. La capacidad pasa a ser
$$
C = \frac{\varepsilon_0 A}{d - s + \dfrac{s}{\varepsilon_r}} .
$$
La capacidad solo depende del espesor de la lámina y es independiente de su posición entre las placas. El condensador equivale a dos condensadores en serie, uno de espesor $d - s$ en el vacío y otro de espesor $s$ lleno de dieléctrico. Con $s = \dfrac{d}{2}$ y $\varepsilon_r = 3$ se obtiene $C = \dfrac{\varepsilon_0 A}{\dfrac{d}{2} + \dfrac{d}{6}} = \dfrac{3}{2}\,C_0$.

::grafico{unicolore=1 assi=0 uguale=1 poligoni="3,0 5,0 5,3 3,3" linee="1,0 1,3;5,0 5,3" vettori="1.15,0.4,2.85,0.4;1.15,1.1,2.85,1.1;1.15,1.8,2.85,1.8;1.15,2.5,2.85,2.5,E₀;3.15,0.75,4.85,0.75;3.15,2.15,4.85,2.15,E" segmenti="1,-0.35,3,-0.35;3,-0.35,5,-0.35" etichette="1.75,-0.75,d − s;3.95,-0.75,s;3.9,1.35,εᵣ" xmin=-0.5 xmax=6.5 ymin=-1 ymax=3.4 titolo="Lámina de dieléctrico de espesor $s$ paralela a las placas. El campo vale $E_0$ en el vacío y $E = \dfrac{E_0}{\varepsilon_r}$ en la lámina"}

:::dimostrazione
La carga libre $\pm Q$ de las placas tiene densidad $\sigma = \dfrac{Q}{A}$. En el vacío el campo es $E_0 = \dfrac{\sigma}{\varepsilon_0}$ y en la lámina, por el teorema sobre el campo y las cargas de polarización, es $\dfrac{E_0}{\varepsilon_r}$. Sumando las contribuciones de los tramos en el vacío, de espesor total $d - s$, y del tramo en la lámina,
$$
\Delta V = E_0\,(d - s) + \frac{E_0}{\varepsilon_r}\,s = \frac{Q}{\varepsilon_0 A} \left( d - s + \frac{s}{\varepsilon_r} \right) ,
$$
y de $C = \dfrac{Q}{\Delta V}$ se deduce el resultado. La posición de la lámina solo modifica la forma en que se divide el tramo en el vacío, sin alterar su longitud total $d - s$.
:::
::::

::::teorema{#dielettrico-affiancato titolo="Dieléctrico que ocupa una parte del área"}
En un condensador plano de área $A$ y separación $d$, un dieléctrico de constante $\varepsilon_r$ llena todo el espesor en una parte $A_1$ del área, mientras que la parte restante $A_2 = A - A_1$ está vacía. La capacidad es
$$
C = \frac{\varepsilon_0 \left( A_2 + \varepsilon_r A_1 \right)}{d} .
$$
El condensador equivale a dos condensadores en paralelo. En las dos partes el campo es el mismo, $E = \dfrac{\Delta V}{d}$, mientras que la densidad de carga libre en las placas es $\varepsilon_0 E$ en la parte vacía y $\varepsilon_r \varepsilon_0 E$ en la parte con dieléctrico. Si el dieléctrico ocupa la mitad del área, $C = \dfrac{1 + \varepsilon_r}{2}\,C_0$.

:::dimostrazione
Las dos partes comparten las placas y, por tanto, tienen la misma diferencia de potencial $\Delta V$, por lo que son dos condensadores en paralelo, de capacidades $\dfrac{\varepsilon_0 \varepsilon_r A_1}{d}$ y $\dfrac{\varepsilon_0 A_2}{d}$. Por el teorema de los **condensadores en paralelo**, la capacidad es la suma de ambas.
:::
::::

:::osservazione{#lastra-conduttrice titolo="Lámina conductora entre las placas"}
Si entre las placas de un condensador plano se introduce una lámina *conductora* descargada de espesor $s$ y área $A$, paralela a las placas, el campo es nulo en la lámina y en sus caras se inducen las cargas $-Q$ y $+Q$. El condensador equivale a dos condensadores en el vacío conectados en serie, cuyos espesores suman $d - s$, por lo que
$$
C = \frac{\varepsilon_0 A}{d - s} ,
$$
sea cual sea la posición de la lámina. Se obtiene el mismo resultado a partir de la fórmula de la lámina de dieléctrico en el límite $\varepsilon_r \to +\infty$, de acuerdo con el hecho de que un conductor anula por completo el campo en su interior.
:::
