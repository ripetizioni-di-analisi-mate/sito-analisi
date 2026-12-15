---
titolo: Carga eléctrica y ley de Coulomb
sommario: Qué es la carga eléctrica y qué propiedades tiene, cómo se electrizan los conductores y los aislantes, cómo se obtiene mediante la ley de Coulomb y el principio de superposición la fuerza entre cargas puntuales en una y dos dimensiones y cuándo está en equilibrio un sistema de cargas.
---

## Carga eléctrica

En todo el tema, salvo que se indique lo contrario, las cargas están en reposo en un sistema de referencia inercial y se encuentran en el vacío.

:::definizione{#carica-elettrica titolo="Carga eléctrica"}
La **carga eléctrica** es la magnitud escalar que mide la capacidad de un cuerpo para ejercer y experimentar fuerzas eléctricas. Existen dos tipos de carga, que por convenio se denominan positiva y negativa. Dos cuerpos con cargas del mismo signo se repelen y dos cuerpos con cargas de signo opuesto se atraen. La carga de un cuerpo es la suma algebraica de las cargas de sus componentes, y se dice que un cuerpo con carga total nula es **neutro**.

La materia ordinaria está formada por átomos, con un núcleo de protones y neutrones rodeado de electrones. El protón tiene carga $+e$, el electrón tiene carga $-e$ y el neutrón es neutro, donde
$$
e = 1{,}60 \cdot 10^{-19}\,\mathrm{C} .
$$
Un cuerpo está cargado negativamente si tiene más electrones que protones y positivamente si tiene menos. La unidad de medida en el Sistema Internacional es el **culombio**, ligado al amperio, unidad de intensidad de corriente, por la relación $1\,\mathrm{C} = 1\,\mathrm{A \cdot s}$. La corriente se estudia en el tema sobre la corriente eléctrica y los circuitos de corriente continua. Las cargas de los cuerpos que se utilizan en el laboratorio son mucho menores que un culombio, por lo que se emplean los submúltiplos $1\,\mu\mathrm{C} = 10^{-6}\,\mathrm{C}$ y $1\,\mathrm{nC} = 10^{-9}\,\mathrm{C}$.
:::

:::teorema{#quantizzazione-della-carica titolo="Cuantización de la carga"}
Es un hecho experimental, que Robert Millikan midió con precisión por primera vez en su experimento de las gotas de aceite, que la carga de todo cuerpo aislado es un múltiplo entero de la carga elemental,
$$
q = n\,e , \qquad n \in \mathbb{Z} .
$$
Los quarks que constituyen los protones y los neutrones tienen cargas $\pm\dfrac{1}{3}\,e$ y $\pm\dfrac{2}{3}\,e$ y no se observan aislados. Por tanto, las cargas que se pueden medir son múltiplos de $e$.

Esta ley permite contar las cargas elementales transferidas en un proceso de electrización. Un cuerpo con carga $q = -3{,}2\,\mathrm{nC}$ tiene
$$
n = \frac{|q|}{e} = \frac{3{,}2 \cdot 10^{-9}}{1{,}60 \cdot 10^{-19}} = 2{,}0 \cdot 10^{10}
$$
electrones en exceso. Como $e$ es muy pequeña, en los cuerpos macroscópicos $n$ es enorme y la carga se trata como una magnitud que varía de forma continua.
:::

:::teorema{#conservazione-della-carica titolo="Conservación de la carga"}
Es un principio experimental, verificado en todos los procesos conocidos, incluidas las reacciones entre partículas elementales, según el cual en un sistema aislado la suma algebraica de las cargas permanece constante en el tiempo,
$$
\sum_i q_i = \text{constante} .
$$
La carga se desplaza de un cuerpo a otro y su suma algebraica sigue siendo la misma. Solo aparecen cargas nuevas por pares de signo opuesto, como en la creación de un electrón y un positrón a partir de un fotón de alta energía.

Este principio determina la carga total en los problemas de contacto y de frotamiento. Si dos cuerpos con cargas $+5{,}0\,\mathrm{nC}$ y $-1{,}0\,\mathrm{nC}$ se tocan y luego se separan, la suma de sus cargas finales es $+4{,}0\,\mathrm{nC}$, sea cual sea el reparto.
:::

## Conductores y aislantes

:::definizione{#conduttori-e-isolanti titolo="Conductores y aislantes"}
Un **conductor** es un material en cuyo interior parte de las cargas, denominadas cargas de conducción, se desplazan libremente. En los metales son los electrones más externos de los átomos, que no están ligados a un único núcleo. Un **aislante**, o dieléctrico, es un material en el que cada electrón permanece ligado a su átomo o a su molécula. Los metales, el grafito, las disoluciones salinas y el cuerpo humano son conductores. El vidrio, el plástico, el caucho, la cerámica y el aire seco son aislantes. Los semiconductores, como el silicio, presentan un comportamiento intermedio que depende de la temperatura y de las impurezas.

Esta distinción determina dónde se encuentra la carga de un cuerpo electrizado. En un aislante, la carga permanece en la zona en la que se ha depositado. En un conductor, las cargas en exceso se repelen y se desplazan hasta alcanzar una configuración de equilibrio, en la que se sitúan en la superficie exterior. Las propiedades de los conductores en equilibrio se estudian en el tema sobre conductores, condensadores y dieléctricos.
:::

:::osservazione{#messa-a-terra titolo="Conexión a tierra"}
La Tierra es un conductor muy grande que puede ceder o absorber electrones sin que su estado eléctrico cambie de forma apreciable. Conectar un conductor a tierra mediante un hilo metálico permite que las cargas de conducción pasen del conductor a la Tierra o a la inversa. Por tanto, un conductor conectado a tierra y alejado de otros cuerpos cargados se descarga. La conexión a tierra se utiliza en la electrización por inducción y, en las instalaciones eléctricas, evita que las carcasas metálicas de los aparatos queden cargadas.
:::

## Electrización

:::definizione{#elettrizzazione-per-strofinio titolo="Electrización por frotamiento"}
Cuando se frotan entre sí dos cuerpos neutros de materiales distintos, parte de los electrones pasan de un cuerpo al otro. El cuerpo que gana electrones se carga negativamente y el que los cede se carga positivamente, con cargas iguales en valor absoluto por la **conservación de la carga**. Una varilla de vidrio que se frota con un paño de seda se carga positivamente. Una varilla de plástico que se frota con un paño de lana se carga negativamente. Cuál de los dos materiales cede electrones depende de la pareja de materiales.

La electrización por frotamiento es la forma más sencilla de cargar un aislante y explica la descarga que se siente al tocar una manilla metálica después de caminar sobre una alfombra sintética.
:::

:::definizione{#elettrizzazione-per-contatto titolo="Electrización por contacto"}
Si un conductor cargado toca un conductor neutro, parte de las cargas de conducción pasan de uno a otro y, tras separarlos, ambos tienen carga del mismo signo. El reparto depende de la forma y de las dimensiones de los dos conductores, mientras que la suma de las cargas sigue siendo la inicial. Al tocar un conductor con un aislante cargado solo se transfiere la carga de la zona de contacto.
:::

:::osservazione{#contatto-sfere-uguali titolo="Contacto entre dos esferas conductoras iguales"}
Si dos esferas conductoras idénticas, con cargas $q_A$ y $q_B$, se tocan y después se separan y se alejan una de otra, cada una tiene una carga
$$
q_A' = q_B' = \frac{q_A + q_B}{2} .
$$
En efecto, la suma de las cargas se conserva y las dos esferas son idénticas, por lo que, por simetría, la carga se reparte a partes iguales. La fórmula también es válida si las cargas iniciales son de signo opuesto. Con $q_A = +5{,}0\,\mathrm{nC}$ y $q_B = -1{,}0\,\mathrm{nC}$, cada esfera queda con $+2{,}0\,\mathrm{nC}$. Por tanto, la esfera $B$ ha cedido a la esfera $A$ electrones cuya carga total tiene un valor absoluto de $3{,}0\,\mathrm{nC}$, es decir, $\dfrac{3{,}0 \cdot 10^{-9}}{1{,}60 \cdot 10^{-19}} \approx 1{,}9 \cdot 10^{10}$ electrones.
:::

:::definizione{#induzione-elettrostatica titolo="Inducción electrostática"}
Si se acerca un cuerpo cargado a un conductor aislado y neutro sin tocarlo, las cargas de conducción del conductor se desplazan. Si el cuerpo está cargado positivamente, los electrones se acumulan en el lado más próximo y en el lado más alejado queda una carga positiva de igual valor absoluto. Esta separación de cargas se denomina **inducción electrostática**. La carga total del conductor sigue siendo nula y, si se aleja el cuerpo cargado, las cargas recuperan su distribución inicial.

::grafico{assi=0 uguale=1 poligoni="0,-0.22 2,-0.22 2,0.22 0,0.22" curve="4+1.3*cos(t),1.3*sin(t),0,6.29" etichette="0.25,-0.09,+;0.75,-0.09,+;1.25,-0.09,+;1.7,-0.09,+;3.0,0.5,−;2.85,-0.1,−;3.0,-0.7,−;4.85,0.5,+;5.05,-0.1,+;4.85,-0.7,+;0,0.45,varilla;3.3,1.5,conductor" xmin=-0.4 xmax=6 ymin=-1.7 ymax=1.85 legenda=0 titolo="En la inducción electrostática, la varilla cargada positivamente atrae los electrones de conducción hacia el lado más próximo de la esfera conductora y en el lado opuesto queda una carga positiva del mismo valor absoluto"}

Para la **electrización por inducción** se conecta a tierra el conductor mientras el cuerpo con carga positiva está cerca. Los electrones atraídos por el cuerpo cargado pasan de la Tierra al conductor y neutralizan la carga positiva del lado más alejado. Después se interrumpe la conexión y solo entonces se aleja el cuerpo cargado. El conductor queda cargado negativamente, es decir, con carga de signo opuesto a la del cuerpo inductor, y este conserva su propia carga.
:::

:::osservazione{#polarizzazione-isolanti titolo="Polarización de los aislantes"}
En un aislante, los electrones permanecen ligados a las moléculas. Un cuerpo cargado cercano desplaza ligeramente la nube electrónica de cada molécula con respecto a los núcleos u orienta las moléculas que ya presentan una separación de cargas, como las del agua. En la superficie del aislante orientada hacia el cuerpo cargado aparece una carga de signo opuesto y en la superficie más alejada, una carga del mismo signo. Como la fuerza eléctrica disminuye con la distancia, la atracción sobre la carga más próxima supera la repulsión sobre la más alejada y la fuerza total es atractiva. Por eso un peine electrizado atrae trocitos de papel neutros.

De ello se deduce que un cuerpo cargado también atrae a los cuerpos neutros. Por tanto, la atracción entre dos cuerpos *no* basta para determinar que ambos están cargados, mientras que la repulsión sí lo demuestra. Los dieléctricos se estudian en el tema sobre conductores, condensadores y dieléctricos.
:::

## Ley de Coulomb

:::definizione{#carica-puntiforme titolo="Carga puntual"}
Una **carga puntual** es un cuerpo cargado cuyas dimensiones son despreciables frente a las distancias a los demás cuerpos cargados considerados y que, por tanto, se describe únicamente mediante su posición y el valor de su carga. Es el análogo eléctrico del punto material de la mecánica. Dos pequeñas esferas cargadas de radio $1\,\mathrm{mm}$ situadas a $30\,\mathrm{cm}$ una de otra se tratan como cargas puntuales.
:::

:::teorema{#legge-di-coulomb titolo="Ley de Coulomb"}
Es una ley experimental que Charles-Augustin de Coulomb estableció en 1785 con una balanza de torsión. Sean dos cargas puntuales $q_1$ y $q_2$, en reposo en el vacío en las posiciones $\vec{r}_1$ y $\vec{r}_2$, separadas por una distancia $r = |\vec{r}_2 - \vec{r}_1|$. La fuerza que $q_1$ ejerce sobre $q_2$ es
$$
\vec{F}_{12} = k\,\frac{q_1 q_2}{r^2}\,\hat{r}_{12} , \qquad \hat{r}_{12} = \frac{\vec{r}_2 - \vec{r}_1}{r} ,
$$
donde $\hat{r}_{12}$ es el vector unitario dirigido desde $q_1$ hacia $q_2$ y
$$
k = \frac{1}{4\pi\varepsilon_0} = 8{,}99 \cdot 10^{9}\,\mathrm{N\cdot m^2/C^2} , \qquad \varepsilon_0 = 8{,}85 \cdot 10^{-12}\,\mathrm{C^2/(N\cdot m^2)} .
$$
La constante $\varepsilon_0$ se denomina **permitividad del vacío**. La fuerza tiene la dirección de la recta que une las dos cargas y su módulo es
$$
F = k\,\frac{|q_1|\,|q_2|}{r^2} .
$$
Si $q_1 q_2 > 0$, la fuerza sobre $q_2$ tiene el sentido de $\hat{r}_{12}$ y las cargas se repelen. Si $q_1 q_2 < 0$, tiene el sentido opuesto y las cargas se atraen. Cuando las posiciones se dan en coordenadas, la expresión equivalente
$$
\vec{F}_{12} = k\,\frac{q_1 q_2}{|\vec{r}_2 - \vec{r}_1|^3}\,(\vec{r}_2 - \vec{r}_1)
$$
proporciona directamente las componentes, con su signo incluido. Por ejemplo, dos cargas de $+2{,}0\,\mu\mathrm{C}$ y $-3{,}0\,\mu\mathrm{C}$ situadas a $0{,}20\,\mathrm{m}$ una de otra se atraen con una fuerza de módulo $F = 8{,}99 \cdot 10^{9} \cdot \dfrac{2{,}0 \cdot 10^{-6} \cdot 3{,}0 \cdot 10^{-6}}{0{,}20^2}\,\mathrm{N} \approx 1{,}3\,\mathrm{N}$.

::grafico{assi=0 uguale=1 punti="0,1.6,pieno;4,1.6,pieno;0,0,pieno;4,0,pieno" vettori="0,1.6,-1.4,1.6,F₂₁;4,1.6,5.4,1.6,F₁₂;0,0,1.4,0,F₂₁;4,0,2.6,0,F₁₂" segmenti="0,-0.9,4,-0.9" etichette="-0.25,1.15,+q₁;3.75,1.15,+q₂;-0.25,-0.45,+q₁;3.75,-0.45,−q₂;1.95,-1.25,r" xmin=-1.9 xmax=5.9 ymin=-1.5 ymax=2.2 titolo="Las cargas del mismo signo se repelen (arriba) y las de signo opuesto se atraen (abajo). En ambos casos $\vec{F}_{21} = -\vec{F}_{12}$ y el módulo es $k\,\dfrac{|q_1|\,|q_2|}{r^2}$"}

:::

:::osservazione{#azione-e-reazione titolo="Acción y reacción entre dos cargas"}
Al intercambiar los índices se obtiene $\hat{r}_{21} = -\hat{r}_{12}$, por lo que
$$
\vec{F}_{21} = -\vec{F}_{12} .
$$
Las fuerzas que dos cargas en reposo ejercen entre sí tienen el mismo módulo, la misma recta de acción y sentidos opuestos, como exige la tercera ley de Newton. Esto también se cumple para cargas muy distintas, por ejemplo, $1\,\mathrm{nC}$ y $1\,\mu\mathrm{C}$. Si las masas son distintas, las aceleraciones también lo son. Las fuerzas entre cargas en movimiento se estudian en el tema sobre el campo magnético y la fuerza de Lorentz.
:::

:::osservazione{#inverso-del-quadrato titolo="Dependencia de la distancia"}
El módulo de la fuerza es inversamente proporcional al cuadrado de la distancia, como en la ley de gravitación universal. Si la distancia se duplica, la fuerza se reduce a la cuarta parte, y si se triplica, a la novena parte. En cambio, si una de las cargas se duplica, la fuerza también se duplica. Por tanto, dos situaciones se comparan mediante un cociente, sin calcular $k$,
$$
\frac{F'}{F} = \frac{|q_1'|\,|q_2'|}{|q_1|\,|q_2|} \cdot \frac{r^2}{r'^2} .
$$

::grafico{f="1/x^2" punti="1,1,pieno;2,0.25,pieno;3,0.1111,pieno" segmenti="1,0,1,1;0,1,1,1;2,0,2,0.25;3,0,3,0.1111" xmin=0 xmax=4.2 ymin=0 ymax=4.4 nomi="r,F" legenda="F = \dfrac{k\,|q_1|\,|q_2|}{r^2}" titolo="Módulo de la fuerza de Coulomb en función de la distancia, en unidades tales que $F = 1$ para $r = 1$. Al duplicar la distancia, la fuerza vale $\dfrac{1}{4}$, y al triplicarla, $\dfrac{1}{9}$"}

La ley es válida para cargas puntuales. En el caso de una esfera con carga distribuida uniformemente, también es válida en el exterior de la esfera, con $r$ igual a la distancia al centro, como se estudia en el tema sobre el flujo del campo eléctrico y la ley de Gauss.
:::

:::osservazione{#confronto-con-la-gravita titolo="Comparación con la fuerza gravitatoria"}
En el átomo de hidrógeno, la distancia media entre el electrón y el protón es de unos $r = 5{,}3 \cdot 10^{-11}\,\mathrm{m}$. El módulo de la fuerza eléctrica es
$$
F_e = k\,\frac{e^2}{r^2} = 8{,}99 \cdot 10^{9} \cdot \frac{\left(1{,}60 \cdot 10^{-19}\right)^2}{\left(5{,}3 \cdot 10^{-11}\right)^2}\,\mathrm{N} \approx 8{,}2 \cdot 10^{-8}\,\mathrm{N} ,
$$
mientras que la fuerza gravitatoria, con $G = 6{,}67 \cdot 10^{-11}\,\mathrm{N\cdot m^2/kg^2}$, $m_e = 9{,}11 \cdot 10^{-31}\,\mathrm{kg}$ y una masa del protón de $m_p = 1{,}67 \cdot 10^{-27}\,\mathrm{kg}$, vale $F_g = G\,\dfrac{m_e m_p}{r^2} \approx 3{,}6 \cdot 10^{-47}\,\mathrm{N}$. Ambas fuerzas dependen de $\dfrac{1}{r^2}$, por lo que su cociente $\dfrac{F_e}{F_g} \approx 2{,}3 \cdot 10^{39}$ es independiente de la distancia. En los fenómenos atómicos y moleculares, la gravedad es, por tanto, despreciable. En cambio, a escala astronómica predomina la gravedad porque los cuerpos celestes son casi neutros y las fuerzas eléctricas de las cargas positivas y negativas se compensan. La gravitación se estudia en el tema de gravitación de Física I.
:::

:::osservazione{#coulomb-nella-materia titolo="Cargas en un medio aislante"}
Si las cargas se encuentran en un aislante homogéneo que llena el espacio, la fuerza entre ellas se reduce en un factor $\varepsilon_r \geq 1$, la **permitividad relativa** del medio,
$$
F = \frac{1}{4\pi\varepsilon_0\,\varepsilon_r}\,\frac{|q_1|\,|q_2|}{r^2} .
$$
Para el aire $\varepsilon_r \approx 1{,}0006$, por lo que en el aire se utiliza la ley del vacío. Para el agua a temperatura ambiente $\varepsilon_r \approx 80$, lo que explica por qué las sales se disuelven en el agua, donde la atracción entre los iones es mucho más débil. La reducción se debe a la polarización del medio, que se estudia en el tema sobre conductores, condensadores y dieléctricos.
:::

## Principio de superposición

:::teorema{#principio-di-sovrapposizione titolo="Principio de superposición"}
Es un principio experimental. Si las cargas puntuales $q_1, \dots, q_n$ actúan sobre la carga puntual $q_0$, la fuerza total sobre $q_0$ es la suma vectorial de las fuerzas que cada carga ejercería sobre $q_0$ si estuviera presente ella sola,
$$
\vec{F} = \sum_{i=1}^{n} \vec{F}_{i0} = \sum_{i=1}^{n} k\,\frac{q_i q_0}{r_{i0}^2}\,\hat{r}_{i0} ,
$$
donde $r_{i0}$ es la distancia entre $q_i$ y $q_0$ y $\hat{r}_{i0}$ es el vector unitario dirigido desde $q_i$ hacia $q_0$. En particular, la fuerza entre dos cargas *no* cambia por la presencia de otras cargas.

Este principio reduce todo problema con varias cargas puntuales a una suma de fuerzas entre pares de cargas, cada una de ellas dada por la **ley de Coulomb**. Junto con la ley de Coulomb permite calcular la fuerza que ejerce cualquier conjunto de cargas en reposo en el vacío, incluso si se distribuyen de forma continua, en cuyo caso la suma se convierte en una integral. Este caso se estudia en el tema sobre el campo eléctrico.
:::

:::richiamo{titolo="Suma de vectores por componentes"}
Si $\vec{F}_i = F_{ix}\,\hat{\imath} + F_{iy}\,\hat{\jmath}$, la suma $\vec{F} = \sum_i \vec{F}_i$ tiene componentes $F_x = \sum_i F_{ix}$ y $F_y = \sum_i F_{iy}$, tiene módulo $F = \sqrt{F_x^2 + F_y^2}$ y forma con el eje $x$ un ángulo $\varphi$ tal que $\tan\varphi = \dfrac{F_y}{F_x}$, elegido en el cuadrante que indican los signos de las componentes. Véase el tema sobre magnitudes físicas y vectores de Física I.
:::

:::osservazione{#metodo-delle-componenti titolo="Cálculo de la fuerza resultante"}
La fuerza total sobre una carga $q_0$ se calcula en cuatro pasos.

1. Se elige un sistema de ejes y se escriben las posiciones de las cargas.
2. Para cada carga $q_i$ se calcula el módulo $F_{i0} = k\,\dfrac{|q_i|\,|q_0|}{r_{i0}^2}$ y se determina el sentido a lo largo de la recta que une las cargas, alejándose de $q_i$ si tienen el mismo signo y hacia $q_i$ si tienen signo opuesto.
3. Se descompone cada fuerza según los ejes mediante el ángulo que forma la recta que une las cargas con el eje $x$.
4. Se suman las componentes y se obtienen el módulo y la dirección de la resultante.

Otra posibilidad es aplicar la forma vectorial de la ley de Coulomb en coordenadas, que proporciona las componentes con el signo correcto. Si la configuración es simétrica respecto a una recta que pasa por $q_0$, las componentes perpendiculares a esa recta se anulan por pares y basta con sumar las componentes paralelas.
:::

## Fuerzas sobre cargas alineadas

:::osservazione{#cariche-allineate titolo="Cargas en una recta"}
Si todas las cargas están en el eje $x$, cada fuerza está dirigida a lo largo del eje y la fuerza total sobre $q_0$, situada en $x_0$, tiene una única componente
$$
F_x = \sum_{i} k\,\frac{q_i q_0}{(x_0 - x_i)^2}\,\operatorname{sgn}(x_0 - x_i) ,
$$
donde $\operatorname{sgn}(x_0 - x_i)$ vale $+1$ si $q_0$ está a la derecha de $q_i$ y $-1$ si está a la izquierda. La fórmula expresa la regla de los signos, según la cual la contribución de $q_i$ es positiva si empuja a $q_0$ hacia la derecha. Así, el problema se reduce a una suma de números con signo y el signo de $F_x$ da el sentido de la fuerza total.
:::

:::esempio{titolo="Carga exterior al segmento que une dos cargas de signo opuesto"}
En el eje $x$ se encuentran $q_1 = +1{,}0\,\mu\mathrm{C}$ en $x = 0$ y $q_2 = -2{,}0\,\mu\mathrm{C}$ en $x = 0{,}20\,\mathrm{m}$, y la carga $q_0 = +1{,}0\,\mu\mathrm{C}$ en $x = 0{,}30\,\mathrm{m}$. La carga $q_1$ repele a $q_0$ hacia la derecha y $q_2$ la atrae hacia la izquierda, por lo que
$$
\begin{aligned}
F_x &= k\,\frac{q_1 q_0}{0{,}30^2} - k\,\frac{|q_2|\,q_0}{0{,}10^2} \\[6pt]
&= 8{,}99 \cdot 10^{9} \cdot \left( \frac{1{,}0 \cdot 1{,}0}{0{,}090} - \frac{2{,}0 \cdot 1{,}0}{0{,}010} \right) \cdot 10^{-12}\,\mathrm{N} \\[6pt]
&\approx (0{,}10 - 1{,}80)\,\mathrm{N} \approx -1{,}7\,\mathrm{N} .
\end{aligned}
$$
La fuerza total está dirigida hacia la izquierda. La carga $q_2$ está más cerca de $q_0$ y su valor absoluto es el doble, por lo que su contribución es $18$ veces la de $q_1$.
:::

:::osservazione{#somma-forze-interne titolo="Suma de las fuerzas internas"}
En un sistema de cargas, las fuerzas que las cargas ejercen entre sí se presentan en pares $\vec{F}_{ij} = -\vec{F}_{ji}$, por el principio de acción y reacción entre dos cargas. Por tanto, la suma de las fuerzas eléctricas sobre *todas* las cargas del sistema es nula. El resultado sirve para comprobar los cálculos. Si se calculan las fuerzas sobre cada una de tres cargas, su suma debe ser cero. También permite reducir los cálculos, pues si dos de las tres cargas están en equilibrio bajo la sola acción de las fuerzas que se ejercen entre sí las tres cargas, la fuerza sobre la tercera es nula.
:::

## Fuerzas sobre cargas en el plano

:::esempio{titolo="Dos cargas dispuestas en ángulo recto"}
La carga $q_0 = +1{,}0\,\mu\mathrm{C}$ se encuentra en el origen, $q_1 = +4{,}0\,\mu\mathrm{C}$ en el punto $(-0{,}20\,\mathrm{m};\,0)$ y $q_2 = -3{,}0\,\mu\mathrm{C}$ en el punto $(0;\,0{,}30\,\mathrm{m})$. La carga $q_1$ repele a $q_0$ en el sentido positivo del eje $x$ y $q_2$ la atrae en el sentido positivo del eje $y$, con fuerzas de módulos
$$
F_1 = 8{,}99 \cdot 10^{9} \cdot \frac{4{,}0 \cdot 10^{-12}}{0{,}20^2}\,\mathrm{N} \approx 0{,}899\,\mathrm{N} ,
\qquad
F_2 = 8{,}99 \cdot 10^{9} \cdot \frac{3{,}0 \cdot 10^{-12}}{0{,}30^2}\,\mathrm{N} \approx 0{,}300\,\mathrm{N} .
$$
Las dos fuerzas son perpendiculares, por lo que la resultante tiene módulo $F = \sqrt{F_1^2 + F_2^2} \approx 0{,}95\,\mathrm{N}$ y forma con el eje $x$ un ángulo $\varphi$ con $\tan\varphi = \dfrac{F_2}{F_1} \approx 0{,}33$, es decir, $\varphi \approx 18^\circ$.

::grafico{assi=0 uguale=1 punti="0,0,pieno;-2,0,pieno,q₁;0,3,pieno,q₂" vettori="0,0,2.7,0,F₁;0,0,0,0.9,F₂;0,0,2.7,0.9,F" segmenti="2.7,0,2.7,0.9;0,0.9,2.7,0.9" etichette="-0.45,-0.45,q₀" xmin=-2.6 xmax=3.4 ymin=-0.7 ymax=3.4 titolo="Fuerzas sobre $q_0$, con $\vec{F}_1$ debida a $q_1 = +4{,}0\,\mu\mathrm{C}$, $\vec{F}_2$ debida a $q_2 = -3{,}0\,\mu\mathrm{C}$ y la resultante $\vec{F}$, diagonal del rectángulo construido sobre las dos fuerzas"}

:::

::::teorema{#forza-asse-due-cariche titolo="Fuerza en la mediatriz de dos cargas iguales"}
Dos cargas puntuales iguales $Q$ están fijas en los puntos $(-a, 0)$ y $(a, 0)$, con $a > 0$, y la carga $q_0$ se encuentra en el punto $(0, y)$ de la mediatriz del segmento que las une. La fuerza total sobre $q_0$ es
$$
\vec{F} = \frac{2kQq_0\,y}{\left(a^2 + y^2\right)^{\frac{3}{2}}}\,\hat{\jmath} .
$$
La fuerza está dirigida a lo largo de la mediatriz y la fórmula es válida para cualquier signo de $Q$, de $q_0$ y de $y$. En el punto medio $y = 0$ la fuerza es nula. Para $y \gg a$ se tiene $\left(a^2 + y^2\right)^{\frac{3}{2}} \approx y^3$, por lo que $F_y \approx k\,\dfrac{2Q\,q_0}{y^2}$, y a gran distancia las dos cargas actúan como una única carga $2Q$ situada en el origen. El resultado se utiliza en todas las configuraciones simétricas, por ejemplo, en cuadrados y triángulos isósceles de cargas.

::grafico{assi=0 uguale=1 punti="-3,0,pieno,Q;3,0,pieno,Q;0,2.5,pieno" vettori="0,2.5,1.152,3.46,F₁;0,2.5,-1.152,3.46,F₂;0,2.5,0,4.42,F" segmenti="-3,0,0,2.5;3,0,0,2.5;-3,0,3,0;0,0,0,2.5" etichette="1.4,-0.5,a;0.15,1.2,y;0.25,2.05,q₀" xmin=-4 xmax=4 ymin=-0.8 ymax=4.8 titolo="Dos cargas iguales $Q$ separadas por una distancia $2a$. En la mediatriz del segmento, las componentes horizontales de las fuerzas sobre $q_0$ se anulan y la resultante está dirigida a lo largo de la mediatriz"}

:::dimostrazione
La carga $q_0$ está a la misma distancia $r = \sqrt{a^2 + y^2}$ de las dos cargas. El vector que va de la carga situada en $(-a, 0)$ a $q_0$ es $a\,\hat{\imath} + y\,\hat{\jmath}$ y el que va de la carga situada en $(a, 0)$ a $q_0$ es $-a\,\hat{\imath} + y\,\hat{\jmath}$. Por la forma vectorial de la **ley de Coulomb**, las dos fuerzas son
$$
\vec{F}_1 = \frac{kQq_0}{r^3}\,\left( a\,\hat{\imath} + y\,\hat{\jmath} \right) ,
\qquad
\vec{F}_2 = \frac{kQq_0}{r^3}\,\left( -a\,\hat{\imath} + y\,\hat{\jmath} \right) .
$$
Por el **principio de superposición**, la fuerza total es la suma. Las componentes según $\hat{\imath}$ son opuestas y se anulan, mientras que las componentes según $\hat{\jmath}$ son iguales, por lo que
$$
\vec{F} = \vec{F}_1 + \vec{F}_2 = \frac{2kQq_0\,y}{r^3}\,\hat{\jmath} = \frac{2kQq_0\,y}{\left(a^2 + y^2\right)^{\frac{3}{2}}}\,\hat{\jmath} .
$$
Los signos de $Q$, $q_0$ y $y$ están incluidos en las fórmulas, por lo que el resultado es válido en todos los casos.
:::
::::

:::osservazione{#forza-massima-sull-asse titolo="Fuerza máxima en la mediatriz"}
Para $Q q_0 > 0$ y $y > 0$, la función $F_y(y)$ es nula en $y = 0$, tiende a cero para $y \to +\infty$ y, por tanto, tiene un máximo. Al igualar a cero la derivada se obtiene que el máximo se alcanza en
$$
y = \frac{a}{\sqrt{2}} ,
$$
donde $F_y = \dfrac{4kQq_0}{3\sqrt{3}\,a^2}$. Para el estudio de la función, véase el tema sobre derivadas de Cálculo I.

::grafico{f="2*x/(1+x^2)^1.5;2/x^2" punti="0.7071,0.7698,pieno" segmenti="0.7071,0,0.7071,0.7698" xmin=-0.3 xmax=4.2 ymin=-0.15 ymax=1.1 nomi="y,F" legenda="F_y;\dfrac{2}{y^2}" titolo="Componente $F_y$ en la mediatriz, con $y$ en unidades de $a$ y $F_y$ en unidades de $\dfrac{kQq_0}{a^2}$. Es nula en el punto medio, máxima para $y = \dfrac{a}{\sqrt{2}}$ y para $y \gg a$ se aproxima a la curva discontinua correspondiente a una carga $2Q$ situada en el origen"}

:::

:::osservazione{#coppia-di-cariche-opposte titolo="Dos cargas opuestas"}
Si las cargas son $+Q$ en $(-a, 0)$ y $-Q$ en $(a, 0)$, el mismo cálculo de la fuerza en la mediatriz de dos cargas iguales da, para la carga $q_0$ situada en $(0, y)$,
$$
\vec{F} = \frac{2kQq_0\,a}{\left(a^2 + y^2\right)^{\frac{3}{2}}}\,\hat{\imath} .
$$
Ahora se anulan las componentes según el eje $y$ y quedan las componentes según $\hat{\imath}$, por lo que la fuerza es paralela al segmento que une las cargas. Para $y \gg a$, el módulo es aproximadamente $\dfrac{2kQ|q_0|\,a}{|y|^3}$ y decrece como $\dfrac{1}{|y|^3}$, más deprisa que la fuerza de una sola carga, porque las contribuciones de las dos cargas casi se compensan. Este par de cargas constituye el dipolo eléctrico, que se estudia en el tema sobre el campo eléctrico.
:::

## Equilibrio de cargas

:::definizione{#equilibrio-di-una-carica titolo="Equilibrio de una carga"}
Una carga puntual en reposo está en **equilibrio** si la resultante de todas las fuerzas que actúan sobre ella, eléctricas y de otro tipo, es nula. En el plano, la condición $\vec{F} = \vec{0}$ equivale al sistema
$$
\begin{cases}
F_x = 0 \\[4pt]
F_y = 0
\end{cases}
$$
Por ejemplo, una pequeña esfera de masa $m$ y carga $q$ permanece suspendida a una altura $h$ sobre una carga fija $Q$ del mismo signo si la repulsión eléctrica equilibra el peso, es decir, si $k\,\dfrac{Qq}{h^2} = mg$, de donde $h = \sqrt{\dfrac{kQq}{mg}}$. Como en mecánica, el equilibrio es **estable** si, al desplazar ligeramente la carga, la fuerza tiende a devolverla a la posición de equilibrio, e *inestable* si tiende a alejarla de ella. Véase el tema sobre trabajo y energía de Física I.
:::

::::teorema{#equilibrio-tra-due-cariche titolo="Posición de equilibrio entre dos cargas fijas"}
Dos cargas puntuales $q_1$ y $q_2$ del mismo signo están fijas en $x = 0$ y en $x = d$. Una tercera carga $q_0$, sometida únicamente a las fuerzas eléctricas de $q_1$ y de $q_2$, solo está en equilibrio en el punto del eje
$$
x_0 = \frac{\sqrt{|q_1|}}{\sqrt{|q_1|} + \sqrt{|q_2|}}\,d .
$$
El punto está entre las dos cargas, más cerca de la de menor valor absoluto, y no depende del valor ni del signo de $q_0$. Con $q_1 = 1{,}0\,\mu\mathrm{C}$, $q_2 = 4{,}0\,\mu\mathrm{C}$ y $d = 0{,}30\,\mathrm{m}$ se obtiene $x_0 = \dfrac{1}{1 + 2} \cdot 0{,}30\,\mathrm{m} = 0{,}10\,\mathrm{m}$.

::grafico{assi=0 uguale=1 punti="0,0,pieno;3,0,pieno,q₂;1,0,pieno" vettori="1,0,1.72,0,F₁;1,0,0.28,0,F₂" segmenti="0,-0.8,1,-0.8;1,-0.8,3,-0.8" etichette="-0.2,0.3,q₁;0.85,-0.45,q₀;0.4,-1.15,x₀;1.75,-1.15,d − x₀" xmin=-0.6 xmax=3.6 ymin=-1.4 ymax=0.8 titolo="La carga $q_0$ está en equilibrio donde las fuerzas debidas a $q_1$ y a $q_2$, cargas del mismo signo, tienen igual módulo. Con $q_2 = 4\,q_1$, la distancia del punto a $q_1$ es la mitad de la distancia a $q_2$"}

:::dimostrazione
Fuera del eje, las fuerzas de $q_1$ y de $q_2$ sobre $q_0$ tienen las direcciones de las rectas que unen $q_0$ con $q_1$ y con $q_2$, que son distintas. Dos vectores no nulos con direcciones distintas tienen suma no nula, por lo que fuera del eje no hay equilibrio. En el eje, para $x_0 < 0$, los vectores unitarios dirigidos desde $q_1$ y desde $q_2$ hacia $q_0$ coinciden y, como $q_1 q_0$ y $q_2 q_0$ tienen el mismo signo, las dos fuerzas tienen el mismo sentido y no se anulan. Para $x_0 > d$, el razonamiento es idéntico. Para $0 < x_0 < d$, las dos fuerzas tienen sentidos opuestos y la fuerza total es nula si y solo si los módulos son iguales,
$$
k\,\frac{|q_1|\,|q_0|}{x_0^2} = k\,\frac{|q_2|\,|q_0|}{(d - x_0)^2}
\quad\Longleftrightarrow\quad
\frac{d - x_0}{x_0} = \sqrt{\frac{|q_2|}{|q_1|}} ,
$$
donde se ha tomado la raíz positiva porque $x_0$ y $d - x_0$ son positivos. Al despejar $x_0$ se obtiene $x_0 = \dfrac{\sqrt{|q_1|}}{\sqrt{|q_1|} + \sqrt{|q_2|}}\,d$. El factor $k\,|q_0|$ se simplifica, por lo que el resultado no depende de $q_0$.
:::
::::

:::osservazione{#equilibrio-cariche-opposte titolo="Equilibrio cerca de dos cargas de signo opuesto"}
Si $q_1$ y $q_2$ tienen signo opuesto, entre las dos cargas las fuerzas sobre $q_0$ tienen el mismo sentido porque una carga repele a $q_0$ y la otra la atrae hacia sí, por lo que allí no hay equilibrio. El equilibrio se alcanza en el eje, fuera del segmento, del lado de la carga de menor valor absoluto. En esa región, las fuerzas tienen sentidos opuestos y la carga menor está más cerca y puede compensar a la mayor. Si $|q_2| < |q_1|$, el punto de equilibrio está más allá de $q_2$, a una distancia $s$ de $q_2$ dada por
$$
\frac{|q_1|}{(d + s)^2} = \frac{|q_2|}{s^2}
\quad\Longrightarrow\quad
s = \frac{\sqrt{|q_2|}}{\sqrt{|q_1|} - \sqrt{|q_2|}}\,d .
$$
Si $|q_1| = |q_2|$, el denominador se anula y *no* existe ninguna posición de equilibrio.
:::

::::teorema{#equilibrio-tre-cariche titolo="Equilibrio de tres cargas alineadas"}
Dos cargas puntuales positivas $q_1$ y $q_2$ se encuentran en $x = 0$ y en $x = d$ y pueden moverse libremente. Las tres cargas $q_1$, $q_2$ y $q_3$ están todas en equilibrio bajo la sola acción de sus fuerzas mutuas si y solo si $q_3$ se encuentra en la posición de equilibrio entre dos cargas $x_0 = \dfrac{\sqrt{q_1}}{\sqrt{q_1} + \sqrt{q_2}}\,d$ y
$$
q_3 = -\frac{q_1 q_2}{\left( \sqrt{q_1} + \sqrt{q_2} \right)^2} .
$$
La carga $q_3$ es negativa y su valor absoluto es menor que los de $q_1$ y de $q_2$. Si $q_1$ y $q_2$ son negativas, se cambian todos los signos, pues las fuerzas dependen de los productos de las cargas tomadas de dos en dos. Con $q_1 = 1{,}0\,\mu\mathrm{C}$, $q_2 = 4{,}0\,\mu\mathrm{C}$ y $d = 0{,}30\,\mathrm{m}$ se obtiene $q_3 = -\dfrac{4{,}0}{9{,}0}\,\mu\mathrm{C} \approx -0{,}44\,\mu\mathrm{C}$ en $x_0 = 0{,}10\,\mathrm{m}$.

:::dimostrazione
Por la condición de equilibrio entre dos cargas, la carga $q_3$ solo está en equilibrio en $x_0$, sea cual sea su valor. La carga $q_1$ es repelida por $q_2$ hacia la izquierda. Para estar en equilibrio debe ser atraída hacia la derecha por $q_3$, por lo que $q_3 < 0$, y los módulos de las dos fuerzas deben ser iguales,
$$
k\,\frac{q_1 q_2}{d^2} = k\,\frac{q_1\,|q_3|}{x_0^2}
\quad\Longrightarrow\quad
|q_3| = q_2\,\frac{x_0^2}{d^2} = \frac{q_1 q_2}{\left( \sqrt{q_1} + \sqrt{q_2} \right)^2} .
$$
Por último, por la propiedad de la suma de las fuerzas internas, la suma de las fuerzas sobre las tres cargas es nula. Como las fuerzas sobre $q_1$ y sobre $q_3$ son nulas, también es nula la fuerza sobre $q_2$.
:::
::::

:::richiamo{titolo="Suma de las fuerzas internas"}
En un sistema de cargas puntuales, la suma de las fuerzas eléctricas que las cargas ejercen entre sí es nula porque $\vec{F}_{ij} = -\vec{F}_{ji}$ para cada par.
:::

:::osservazione{#stabilita-equilibrio-cariche titolo="Estabilidad del equilibrio electrostático"}
Considérese la posición de equilibrio entre dos cargas fijas positivas. Si $q_0$ también es positiva, un desplazamiento a lo largo del eje acerca $q_0$ a una de las cargas, que la repele más que la otra y la hace retroceder, por lo que el equilibrio es estable a lo largo del eje. En cambio, un desplazamiento perpendicular al eje da a ambas fuerzas una componente que aleja a $q_0$ del eje, por lo que en esa dirección el equilibrio es inestable. Si $q_0$ es negativa, los dos comportamientos se intercambian.

En cualquier caso, existe al menos una dirección de inestabilidad. El **teorema de Earnshaw** afirma que una carga sometida únicamente a las fuerzas electrostáticas de cargas fijas no tiene posiciones de equilibrio estable en todas las direcciones. La demostración utiliza la ley de Gauss, que se estudia en el tema sobre el flujo del campo eléctrico y la ley de Gauss. El equilibrio de tres cargas alineadas también es inestable. Las configuraciones estables se obtienen añadiendo fuerzas de otra naturaleza, como el peso y la tensión de un hilo.
:::

::::teorema{#pendolini-carichi titolo="Equilibrio de dos péndulos cargados"}
Dos esferas pequeñas iguales de masa $m$, con la misma carga $q$, cuelgan de un mismo punto mediante dos hilos aislantes inextensibles de longitud $\ell$ y masa despreciable. En el equilibrio, cada hilo forma con la vertical un ángulo $\theta$ tal que
$$
\tan\theta = \frac{F}{mg} , \qquad F = k\,\frac{q^2}{r^2} , \qquad r = 2\ell\sin\theta .
$$
Si el ángulo es pequeño, $\tan\theta \approx \sin\theta = \dfrac{r}{2\ell}$, y la distancia entre las esferas es
$$
r \approx \left( \frac{2kq^2\ell}{mg} \right)^{\frac{1}{3}} .
$$
Las fórmulas permiten obtener la carga a partir de la medida del ángulo y en este principio se basa el funcionamiento de los electroscopios de láminas, en los que la apertura de las láminas aumenta con la carga.

::grafico{assi=0 uguale=1 linee="-1.3,3 1.3,3;0,3 -0.776,0.102;0,3 0.776,0.102" punti="-0.776,0.102,pieno;0.776,0.102,pieno" vettori="0.776,0.102,0.776,-1.098,P;0.776,0.102,1.098,0.102,F;0.776,0.102,0.455,1.302,T;-0.776,0.102,-0.776,-1.098;-0.776,0.102,-1.098,0.102;-0.776,0.102,-0.455,1.302" segmenti="0,3,0,0.102;-0.776,0.102,0.776,0.102" etichette="0.05,2.35,θ;0.5,1.9,ℓ;-0.08,-0.22,r" xmin=-3.4 xmax=3.4 ymin=-1.4 ymax=3.3 titolo="Dos péndulos con la misma carga. Sobre cada esfera actúan el peso $\vec{P}$, la tensión $\vec{T}$ del hilo y la fuerza eléctrica $\vec{F}$, y en el equilibrio $\tan\theta = \dfrac{F}{mg}$"}

:::dimostrazione
Sobre la esfera de la derecha actúan el peso $mg$ hacia abajo, la tensión $T$ a lo largo del hilo y la fuerza eléctrica $F$ de la otra esfera, horizontal y dirigida hacia fuera porque las cargas se repelen. La esfera está en equilibrio, por lo que tanto la suma de las componentes horizontales como la de las componentes verticales son nulas,
$$
\begin{cases}
F - T\sin\theta = 0 \\[4pt]
T\cos\theta - mg = 0
\end{cases}
\quad\Longrightarrow\quad
\tan\theta = \frac{T\sin\theta}{T\cos\theta} = \frac{F}{mg} .
$$
La distancia entre las esferas es $r = 2\ell\sin\theta$ porque cada una dista $\ell\sin\theta$ de la vertical del punto de suspensión y, por la **ley de Coulomb**, $F = k\,\dfrac{q^2}{r^2}$. Para ángulos pequeños $\tan\theta \approx \sin\theta = \dfrac{r}{2\ell}$, por lo que
$$
k\,\frac{q^2}{r^2} = mg\,\frac{r}{2\ell}
\quad\Longrightarrow\quad
r^3 = \frac{2kq^2\ell}{mg} ,
$$
que es lo que se quería demostrar.
:::
::::
