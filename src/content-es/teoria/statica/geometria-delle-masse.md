---
titolo: "Geometría de áreas, centroides y momentos de inercia de área"
sommario: "Cálculo de áreas, momentos estáticos, centroides y momentos de inercia de las secciones transversales de vigas, incluidas las secciones compuestas y perforadas, y determinación de los ejes principales y de los momentos principales de inercia de área."
---

## Áreas planas y momentos estáticos

:::definizione{#figura-piana titolo="Sección transversal y área plana"}
La **sección transversal** de una viga es la región ocupada por el material cuando un plano perpendicular al eje de la viga lo atraviesa. Al estudiar sus propiedades geométricas tratamos la sección como una figura plana, denotada por $A$, el mismo símbolo utilizado para su área. Elegimos los ejes cartesianos $x$ y $y$ en su plano y dividimos la región en elementos de área $dA$ lo suficientemente pequeños como para ser identificados por sus posiciones $(x, y)$ solas.

Las cantidades estudiadas aquí dependen solo de la forma y dimensiones de la sección. La conexión con la geometría de masas proviene de la analogía con una placa homogénea, en la que la masa de cada parte es proporcional a su área. Las longitudes se miden en $\mathrm{cm}$ (o $\mathrm{mm}$), y las áreas en $\mathrm{cm^2}$.
:::

:::richiamo{titolo="Integral definida"}
Para una función $f$ continua $[a, b]$, la integral $\displaystyle\int_a^b f(t)\,dt$ es el límite de las sumas $\sum_k f(t_k)\,\Delta t_k$ ya que las anchuras de los intervalos $\Delta t_k$ tienden a cero. Si $F$ es una antiderivada de $f$, entonces $\displaystyle\int_a^b f(t)\,dt = F(b) - F(a)$. Vea el capítulo sobre cálculo integral en Análisis Matemático 1.
:::

:::definizione{#momento-statico titolo="Momento estático de área"}
Los **momentos estáticos de área** de la figura $A$ respecto a los ejes $x$ y $y$ son
$$
S_x = \int_A y\,dA ,
\qquad
S_y = \int_A x\,dA ,
$$
y se miden en $\mathrm{cm^3}$. Cada elemento contribuye su área multiplicada por su distancia firmada desde el eje. Para $S_x$, la coordenada relevante es la ordenada $y$, que es la distancia desde el eje $x$. Los elementos en lados opuestos del eje hacen contribuciones de signos opuestos, y, por tanto, un primer momento puede ser positivo, negativo o cero. El primer momento es **aditivo**: cuando una región se divide en partes no superpuestas, su primer momento es la suma de los primeros momentos de las partes.

Cuando el integrando depende solamente de $y$, divida la región en tiras delgadas paralelas al eje $x$. La tira en la altura $y$ tiene anchura $b(y)$ y altura $dy$, dando el área $dA = b(y)\,dy$. El área integral se convierte entonces en una integral en una variable. Para un rectángulo de base $b$ y altura $h$ con su base en el eje $x$, la anchura es constante, de modo que
$$
S_x = \int_0^h y\,b\,dy = \frac{b h^2}{2} .
$$
Para un rectángulo de anchura $6\,\mathrm{cm}$ y altura $10\,\mathrm{cm}$ esto da $S_x = 300\,\mathrm{cm^3}$. El primer momento se utiliza para localizar el centroide y, en Mecánica de Materiales, para calcular los esfuerzos de cortante debidos a un esfuerzo cortante transversal.

::struttura{poligoni="1,1 7,0.5 8.6,3.6 6,6.2 2,5.6" punti="5.5,3.2,dA;0,0,O" tratteggi="5.5,3.2 5.5,0;5.5,3.2 0,3.2" frecce="0,0,10,0,x;0,0,0,7.6,y" etichette="5.85,1.5,y;2.6,3.55,x" riferimento=0 titolo="Un elemento de área $dA$ en $(x, y)$ contribuye a $S_x$ por $y\,dA$ y a $S_y$ por $x\,dA$"}

:::

## Centroide

:::definizione{#baricentro titolo="Centroide"}
El **centroide** de un área plana es el punto $G$ con coordenadas
$$
x_G = \frac{S_y}{A} ,
\qquad
y_G = \frac{S_x}{A} .
$$
En otras palabras, toda la zona se puede concentrar a los $G$ sin cambiar sus primeros momentos, dado que $S_x = A\,y_G$ y $S_y = A\,x_G$. Para un rectángulo de base $6\,\mathrm{cm}$ y altura $10\,\mathrm{cm}$ con un vértice en el origen y sus lados a lo largo de los ejes $S_y = 180\,\mathrm{cm^3}$ y $S_x = 300\,\mathrm{cm^3}$, dando $G = (3, 5)\,\mathrm{cm}$, el centro del rectángulo. Los ejes a través de $G$ paralelos a $x$ y $y$ se denominan **ejes centroidales** y se indican por $x_G$ y $y_G$.
:::

::::teorema{#momento-statico-baricentro titolo="Momento estático respecto a un eje centroidal"}
Sea $r$ una línea en el plano de una figura y $d_G$ la distancia firmada de su centroide desde $r$. El primer momento de área alrededor de $r$ es
$$
S_r = A\,d_G .
$$
En particular, el primer momento respecto a una línea a través de $G$ es cero, y cualquier línea alrededor de la cual el primer momento es cero pasa a través de $G$. Esto da una comprobación inmediata de un centroide calculado: los primeros momentos de las áreas componentes sobre el eje centroidal calculado deben sumarse a cero.

:::dimostrazione
Elegir coordenadas con el eje $x$ en la línea $r$ y con distancias positivas correspondientes a $y > 0$. La distancia firmada de $G$ a $r$ es entonces $d_G = y_G$, y la definición del centroide da $S_r = S_x = A\,y_G = A\,d_G$. Si $r$ pasa a través de $G$, entonces $d_G = 0$, y, por tanto, $S_r = 0$. Por el contrario, si $S_r = 0$, entonces $A\,d_G = 0$. Dado que $A > 0$, se deduce que $d_G = 0$, y, por tanto, $G$ se encuentra en $r$.
:::
::::

::::teorema{#simmetria-baricentro titolo="Centroide de un área simétrica"}
Si un área plana tiene un eje de simetría, su centroide se encuentra en ese eje. Si tiene dos ejes de simetría, su intersección es el centroide. Así, el centroide de un rectángulo, un círculo, un anillo o una sección en I con alas iguales es su centro. Para una sección en T o una sección de canal, solo se necesita calcular una coordenada centroide.

:::dimostrazione
Tomar el eje $y$ a lo largo del eje de simetría. Para cada elemento $dA$ en $(x, y)$, la simetría suministra un elemento de igual área en $(-x, y)$. Sus contribuciones a $S_y$ son $x\,dA$ y $-x\,dA$, que suman cero, y, por tanto, $S_y = 0$. Por tanto, $x_G = \dfrac{S_y}{A} = 0$, y $G$ se encuentra en el eje $y$. Con dos ejes de simetría $G$ se encuentra en ambos y, por tanto, debe ser su intersección.
:::
::::

::::teorema{#baricentro-per-composizione titolo="Centroide de un área compuesta"}
Dividir la región en partes $A_1, \ldots, A_n$ que no se solapan y deje que $(x_i, y_i)$ sea el centroide de la parte $A_i$. Entonces
$$
x_G = \frac{\sum_i A_i\,x_i}{\sum_i A_i} ,
\qquad
y_G = \frac{\sum_i A_i\,y_i}{\sum_i A_i} .
$$
Trata un agujero como una parte con área negativa. La región restante es el área sólida menos el agujero, y, por tanto, restar tanto el área como el primer momento del agujero. Esta fórmula da el centroide de una sección compuesta por rectángulos sin integración.

:::dimostrazione
Por aditividad del primer momento, $S_x = \sum_i S_{x,i}$, y la definición del centroide aplicada a cada parte da $S_{x,i} = A_i\,y_i$. La superficie total es de $A = \sum_i A_i$, y, por tanto, $y_G = \dfrac{S_x}{A} = \dfrac{\sum_i A_i\,y_i}{\sum_i A_i}$. Para $x_G$ el mismo argumento usa $S_y$. Si la región es $A_1$ con un agujero $A_2$ retirado, la región sólida completa es la unión de la región restante y el agujero. Por tanto, se obtiene los primeros momentos de la región con el agujero restando los de $A_2$ de los de $A_1$.
:::
::::

:::esempio{titolo="Centroide de una sección en T"}
La sección en T mostrada consiste en un ala que mide $8 \times 2\,\mathrm{cm}$ y un alma que mide $2 \times 8\,\mathrm{cm}$. El eje $y$ es un eje de simetría, y, por tanto, $x_G = 0$. Tomando el eje $x$ a lo largo del borde inferior, el alma tiene el área $16\,\mathrm{cm^2}$ y centroide a la altura $4\,\mathrm{cm}$, mientras que el ala tiene el área $16\,\mathrm{cm^2}$ y centroide a la altura $9\,\mathrm{cm}$. Por tanto
$$
y_G = \frac{16 \cdot 4 + 16 \cdot 9}{16 + 16}\,\mathrm{cm} = \frac{208}{32}\,\mathrm{cm} = 6{,}5\,\mathrm{cm} .
$$
Como comprobación, los primeros momentos de las dos partes alrededor del eje $x_G$ son $16 \cdot (4 - 6{,}5) = -40\,\mathrm{cm^3}$ y $16 \cdot (9 - 6{,}5) = 40\,\mathrm{cm^3}$, y suman cero.

::struttura{poligoni="-1,0 1,0 1,8 4,8 4,10 -4,10 -4,8 -1,8" punti="0,6.5,G,baricentro" tratteggi="-5.5,6.5 5.5,6.5" frecce="-5.5,0,6,0,x;0,-0.6,0,11.6,y" etichette="6.1,6.8,x_G" quote="-4 10,4 10,8 cm,-1.9;-1 0,1 0,2 cm,1.1;4 0,4 10,10 cm,1.3;-4 8,-4 10,2 cm,-0.8" riferimento=0 titolo="La sección en T con el eje de simetría $y$. El centroide $G$ está a una distancia $y_G = 6{,}5\,\mathrm{cm}$ por encima del bordeinferior"}

:::

::::teorema{#baricentri-notevoli titolo="Centroides de un triángulo y un semicírculo"}
- El centroide de un triángulo se encuentra un tercio de la altitud correspondiente de cada lado, en la intersección de las medianas. Para un triángulo rectángulo con patas $b$ y $h$ a lo largo de los ejes $x$ y $y$ y su ángulo recto en el origen, $G = \left( \dfrac{b}{3}, \dfrac{h}{3} \right)$.
- El centroide de un semicírculo de radio $r$ se encuentra en su eje de simetría, a una distancia $\dfrac{4r}{3\pi}$ de su diámetro.

Para un triángulo en ángulo recto con patas de $6\,\mathrm{cm}$ a lo largo de $x$ y $9\,\mathrm{cm}$ a lo largo de $y$, el centroide es $G = (2, 3)\,\mathrm{cm}$. Para un semicírculo de radio $6\,\mathrm{cm}$, el centroide se encuentra $\dfrac{8}{\pi}\,\mathrm{cm} = 2{,}55\,\mathrm{cm}$ desde el diámetro. Estos resultados se aplican a secciones compuestas que contienen partes triangulares o semicirculares.

::struttura{poligoni="0,0 6,0 2,9" frecce="0,0,8,0,x;0,0,0,10.4,y" tratteggi="0.89,4 4.22,4;0.8,3.6 4.4,3.6;-0.6,3 6.6,3" punti="2.67,3,G,baricentro" etichette="2.55,4.35,b(y);4.9,3.85,dy" quote="0 0,6 0,b,0.8;6 0,6 9,h,1" riferimento=0 titolo="La tira a la altura $y$ tiene una anchura $b(y) = b\left(1 - \dfrac{y}{h}\right)$. El centroide está a una distancia $\dfrac{h}{3}$ de la base"}

:::dimostrazione
Coloque la base $b$ del triángulo en el eje $x$, con el vértice opuesto a la altura $h$. La tira en la altura $y$ es paralela a la base, y triángulos similares dan su anchura como $b(y) = b\left(1 - \dfrac{y}{h}\right)$. Por tanto
$$
S_x = \int_0^h y\,b\left(1 - \frac{y}{h}\right) dy = b\left( \frac{h^2}{2} - \frac{h^2}{3} \right) = \frac{b h^2}{6} ,
\qquad
y_G = \frac{S_x}{A} = \frac{\dfrac{b h^2}{6}}{\dfrac{b h}{2}} = \frac{h}{3} .
$$
El mismo cálculo se aplica cuando cualquiera de los tres lados se toma como la base. Coloque el diámetro del semicírculo en el eje $x$ con el centro en el origen. La tira en la altura $y$ tiene una anchura $2\sqrt{r^2 - y^2}$, de modo que
$$
S_x = \int_0^r 2y\sqrt{r^2 - y^2}\,dy = \left[ -\frac{2}{3}\,(r^2 - y^2)^{\frac{3}{2}} \right]_0^r = \frac{2r^3}{3} ,
\qquad
y_G = \frac{\dfrac{2r^3}{3}}{\dfrac{\pi r^2}{2}} = \frac{4r}{3\pi} .
$$
:::
::::

## Momentos de inercia de área

El centroide especifica la posición media de un área. Los segundos momentos miden qué tan lejos está esa área distribuida desde un eje.

:::definizione{#momenti-d-inerzia titolo="Momentos de inercia respecto a ejes, producto de inercia y momento polar"}
Los **segundos momentos de área** sobre los ejes $x$ y $y$, el **producto de la inercia** y el **momento polar** sobre el origen $O$ son:
$$
I_x = \int_A y^2\,dA ,
\qquad
I_y = \int_A x^2\,dA ,
\qquad
I_{xy} = \int_A x y\,dA ,
\qquad
I_p = \int_A (x^2 + y^2)\,dA = I_x + I_y ,
$$
y se miden en $\mathrm{cm^4}$. En $I_p$, el entero contiene el cuadrado de la distancia $\sqrt{x^2 + y^2}$ de cada elemento desde $O$. Los momentos $I_x$, $I_y$ y $I_p$ son siempre positivos porque sus enteros son cuadrados. El producto de inercia puede tener cualquiera de los signos. Como en los primeros momentos, todas estas cantidades son aditivas.

El segundo momento de área aumenta a medida que más área se encuentra lejos del eje porque cada elemento está ponderado por el cuadrado de su distancia. En Mecánica de Materiales, la rigidez a la flexión de una viga es proporcional al segundo momento de su sección alrededor del eje centroidal alrededor del cual gira la sección. Esta es la razón por la que las vigas en I de acero tienen gran parte de su área en las alas, lejos de ese eje. Para un rectángulo de base $b$ y altura $h$ con su base en el eje $x$, las tiras horizontales dan
$$
I_x = \int_0^h y^2\,b\,dy = \frac{b h^3}{3} .
$$
:::

::::teorema{#centrifugo-simmetria titolo="Producto de inercia y simetría"}
Si cualquiera de los ejes $x$ y $y$ es un eje de simetría, $I_{xy} = 0$. Así, para secciones en T, secciones en I y canales, cada uno de los cuales tiene un eje de simetría, el producto de inercia alrededor de ejes centroidales paralelos a sus lados es cero. Para las secciones L y Z sin ejes de simetría, debe calcularse.

:::dimostrazione
Supongamos que el eje $y$ es un eje de simetría. Para cada elemento $dA$ en $(x, y)$ hay un elemento de igual área en el punto simétrico $(-x, y)$. Sus contribuciones a $I_{xy}$ son $x y\,dA$ y $-x y\,dA$. Suma a cero, dando $I_{xy} = 0$. Si $x$ es el eje de simetría, se intercambian $x$ y $y$.
:::
::::

:::attenzione
El producto de inercia depende del par de ejes. Un rectángulo puede tener un producto de inercia distinto de cero alrededor de ejes que no son ejes de simetría. Para un rectángulo de base $b$ y altura $h$ con un vértice en el origen y lados a lo largo de los ejes positivos, la tira en la altura $y$ se extiende desde $x = 0$ hasta $x = b$, de manera que
$$
I_{xy} = \int_0^h y \left( \int_0^b x\,dx \right) dy = \frac{b^2}{2} \cdot \frac{h^2}{2} = \frac{b^2 h^2}{4} > 0 .
$$
:::

## Teorema del eje paralelo

El siguiente teorema relaciona el segundo momento sobre un eje arbitrario con el del eje centroide paralelo, que es conocido por las formas elementales.

::::teorema{#huygens-steiner titolo="Teorema del eje paralelo"}
Sea $G = (x_G, y_G)$ el centroide de una región del área $A$, y sean $x_G$ y $y_G$ los ejes centroidales paralelos a los $x$ y $y$ ejes. Entonces
$$
I_x = I_{x_G} + A\,y_G^2 ,
\qquad
I_y = I_{y_G} + A\,x_G^2 ,
\qquad
I_{xy} = I_{x_G y_G} + A\,x_G\,y_G .
$$
El segundo momento respecto a un eje es igual al segundo momento respecto al eje centroide paralelo más el área por el cuadrado de la distancia entre los ejes. Entre todos los ejes paralelos a una dirección dada, el eje centroide da el segundo momento más pequeño. Las coordenadas $x_G$ y $y_G$ en el término de eje paralelo para el producto de inercia están firmadas. Para un rectángulo de base $12\,\mathrm{cm}$ y altura $20\,\mathrm{cm}$, el momento respecto a la base es $I_x = 8000 + 240 \cdot 10^2 = 32\,000\,\mathrm{cm^4}$, que es igual a $\dfrac{b h^3}{3}$.

::struttura{poligoni="1,2 5,2 5,8 1,8" punti="3,5,G,baricentro" tratteggi="-0.5,5 7,5" frecce="-0.5,0,7.5,0,x" etichette="7.4,5.3,x_G" quote="6 0,6 5,y_G,0.8" riferimento=0 titolo="Los ejes $x$ y $x_G$ son paralelos y están separados una distancia $y_G$, de modo que $I_x = I_{x_G} + A\,y_G^2$"}

:::dimostrazione
Escribir las coordenadas de cada elemento como $x = x_G + u$ y $y = y_G + v$, donde $(u, v)$ son las coordenadas relativas a los ejes centroidales. Entonces
$$
I_x = \int_A (y_G + v)^2\,dA = y_G^2 \int_A dA + 2y_G \int_A v\,dA + \int_A v^2\,dA .
$$
El primer término es $A\,y_G^2$ y el último es $I_{x_G}$. La integral $\displaystyle\int_A v\,dA$ es el primer momento respecto al eje centroidal $x_G$. Este primer momento se anula por el teorema en los primeros momentos sobre ejes centroidales, y, por tanto, $I_x = I_{x_G} + A\,y_G^2$. Para $I_y$, el mismo cálculo usa $u$. Para el producto de la inercia,
$$
I_{xy} = \int_A (x_G + u)(y_G + v)\,dA = A\,x_G\,y_G + x_G \int_A v\,dA + y_G \int_A u\,dA + \int_A u v\,dA ,
$$
y las dos integrales medias se anulan porque son los primeros momentos sobre los ejes centroidales. Esto deja $I_{xy} = I_{x_G y_G} + A\,x_G\,y_G$.
:::
::::

:::attenzione
El teorema conecta un eje arbitrario a su eje centroide paralelo. Para moverse entre dos ejes paralelos ninguno de los cuales pasa a través de $G$, utilice el eje centroide como un paso intermedio. Para un rectángulo de base $b$ y altura $h$ el segundo momento respecto a su borde superior es $\dfrac{b h^3}{3}$, igual al segundo momento respecto a su base. Sumar $A h^2$ al momento sobre la base daría el valor incorrecto $\dfrac{4 b h^3}{3}$.
:::

## Momentos de inercia de figuras elementales

::::teorema{#momenti-notevoli titolo="Momentos de inercia de un rectángulo, un triángulo, un círculo y una corona circular"}
Los segundos momentos siguientes se refieren a los ejes centroidales indicados.

- Rectángulo de la base $b$ (a lo largo de $x$) y altura $h$: $I_{x_G} = \dfrac{b h^3}{12}$, $I_{y_G} = \dfrac{h b^3}{12}$, $I_{x_G y_G} = 0$. Sobre la base, $I = \dfrac{b h^3}{3}$.
- Triángulo de la base $b$ y altura $h$: el segundo momento respecto al eje centroidal paralelo a la base es $I = \dfrac{b h^3}{36}$, y alrededor de la base es $I = \dfrac{b h^3}{12}$. Para un triángulo en ángulo recto con la pata $b$ paralela a $x$, la pata $h$ paralela a $y$ y el ángulo recto en la parte inferior izquierda, $I_{x_G y_G} = -\dfrac{b^2 h^2}{72}$.
- Círculo de radio $r$: $I_{x_G} = I_{y_G} = \dfrac{\pi r^4}{4}$, con momento polar $I_p = \dfrac{\pi r^4}{2}$ alrededor de su centro.
- Anulo con radios $R$ y $r < R$: $I_{x_G} = I_{y_G} = \dfrac{\pi (R^4 - r^4)}{4}$.

Un rectángulo de base $12\,\mathrm{cm}$ y altura $20\,\mathrm{cm}$ tiene $I_{x_G} = \dfrac{12 \cdot 20^3}{12} = 8000\,\mathrm{cm^4}$ y $I_{y_G} = \dfrac{20 \cdot 12^3}{12} = 2880\,\mathrm{cm^4}$. La misma sección es casi tres veces más rígida cuando se dobla alrededor del eje paralelo a su lado más corto. Un anillo con radios $6\,\mathrm{cm}$ y $5\,\mathrm{cm}$ tiene $I_{x_G} = \dfrac{\pi (1296 - 625)}{4} = 527\,\mathrm{cm^4}$ y área $34{,}6\,\mathrm{cm^2}$, mientras que un círculo sólido de la misma área, con radio $3{,}32\,\mathrm{cm}$, tiene $I_{x_G} = 95\,\mathrm{cm^4}$.

::struttura{poligoni="0,0 4,0 4,6 0,6;9,0 13,0 9,6" cerchi="19,3,2.2;26.5,3,2.2;26.5,3,1.6,foro" punti="2,3,G,baricentro;10.33,2,G,baricentro;19,3,G,baricentro;26.5,3,G,baricentro" frecce="-0.6,3,5,3,x_G;2,-0.6,2,7.2,y_G;8.4,2,14,2,x_G;10.33,-0.6,10.33,7.2,y_G;16.3,3,21.9,3,x_G;19,0.3,19,6.2,y_G;23.8,3,29.4,3,x_G;26.5,0.3,26.5,6.2,y_G" quote="0 0,4 0,b,0.8;0 0,0 6,h,-0.8;9 0,13 0,b,0.8;9 0,9 6,h,-0.8" riferimento=0 titolo="Rectángulo, triángulo rectángulo, círculo y anillo con ejes centroidales paralelos a los ejes $x$ y $y$"}

:::dimostrazione
Para el rectángulo referido a ejes centroidales, la tira en altura $y$ tiene una anchura $b$, y, por tanto, $I_{x_G} = \displaystyle\int_{-\frac{h}{2}}^{\frac{h}{2}} y^2\,b\,dy = \dfrac{b h^3}{12}$. El intercambio $b$ y $h$ da $I_{y_G}$, y el teorema sobre el producto de la inercia y la simetría da $I_{x_G y_G} = 0$. Por el **teorema del eje paralelo**, el segundo momento sobre la base es $I = \dfrac{b h^3}{12} + b h \left( \dfrac{h}{2} \right)^2 = \dfrac{b h^3}{3}$.

Para un triángulo con su base en el eje $x$, la tira a la altura $y$ tiene una anchura $b\left(1 - \dfrac{y}{h}\right)$. Por tanto
$$
I_{\text{base}} = \int_0^h y^2\,b\left(1 - \frac{y}{h}\right) dy = b\left( \frac{h^3}{3} - \frac{h^3}{4} \right) = \frac{b h^3}{12} .
$$
El centroide está a una distancia $\dfrac{h}{3}$ de la base, y, por tanto, el teorema del eje paralelo da $I = \dfrac{b h^3}{12} - \dfrac{b h}{2} \cdot \dfrac{h^2}{9} = \dfrac{b h^3}{36}$. Para un triángulo en ángulo recto con su ángulo recto en el origen y sus patas a lo largo de los ejes positivos, la tira en la altura $y$ se extiende desde $x = 0$ hasta $x = b\left(1 - \dfrac{y}{h}\right)$. Por tanto
$$
I_{xy} = \int_0^h y\,\frac{b^2}{2}\left(1 - \frac{y}{h}\right)^2 dy = \frac{b^2}{2}\left( \frac{h^2}{2} - \frac{2h^2}{3} + \frac{h^2}{4} \right) = \frac{b^2 h^2}{24} ;
$$
El centroide es $\left( \dfrac{b}{3}, \dfrac{h}{3} \right)$, y el teorema del eje paralelo da $I_{x_G y_G} = \dfrac{b^2 h^2}{24} - \dfrac{b h}{2} \cdot \dfrac{b}{3} \cdot \dfrac{h}{3} = -\dfrac{b^2 h^2}{72}$.

Para el círculo, primero calcule el momento polar dividiendo la región en anillos delgados de radio $\rho$, grosor $d\rho$ y área $2\pi\rho\,d\rho$. Todos los puntos en cada anillo están a una distancia $\rho$ del centro:
$$
I_p = \int_0^r \rho^2 \cdot 2\pi\rho\,d\rho = \frac{\pi r^4}{2} .
$$
El círculo es simétrico en cada diámetro, y, por tanto, $I_{x_G} = I_{y_G}$. Dado que $I_{x_G} + I_{y_G} = I_p$, cada momento es $\dfrac{\pi r^4}{4}$. El anillo consiste en el círculo de radio $R$ con el círculo concéntrico del radio $r$ eliminado, y, por tanto, su segundo momento es la diferencia entre los dos.
:::
::::

## Secciones compuestas en T, L, I y U

La mayoría de las secciones transversales de vigas se pueden dividir en rectángulos. El mismo procedimiento se aplica a cada forma.

:::osservazione{#sezioni-composte titolo="Procedimiento para secciones compuestas"}
Para calcular el centroide y los segundos momentos centroidales de una sección compuesta, siga los siguientes pasos.

1. Dividir la sección en áreas elementales no superpuestas $A_i$. Trata los agujeros como áreas negativas.
2. Usar cualquier eje de simetría, y luego hallar el centroide $G$ de la fórmula para el centroide de un área compuesta.
3. Para cada parte, escriba sus momentos sobre sus propios ejes centroidales y use el teorema del eje paralelo para transferirlos a los ejes centroidales $x_G$ y $y_G$ de toda la sección, usando los desplazamientos $y_i - y_G$ y $x_i - x_G$.
4. Sumar las contribuciones de las partes constituyentes, restando las contribuciones de los agujeros.

Los desplazamientos en la etapa 3 se miden desde el centroide de toda la sección. Sus signos solo importan en el producto de la inercia.
:::

:::esempio{titolo="Momentos de inercia de la sección en T"}
Para la sección en T en el ejemplo de centroide, con $y_G = 6{,}5\,\mathrm{cm}$, el centroide del ala está a una distancia $9 - 6{,}5 = 2{,}5\,\mathrm{cm}$ del eje $x_G$ y el centroide del alma está a una distancia $4 - 6{,}5 = -2{,}5\,\mathrm{cm}$ de él. Por tanto
$$
\begin{aligned}
I_{x_G} &= \left( \frac{8 \cdot 2^3}{12} + 16 \cdot 2{,}5^2 \right) + \left( \frac{2 \cdot 8^3}{12} + 16 \cdot 2{,}5^2 \right) \\[6pt]
&= (5{,}33 + 100) + (85{,}33 + 100) = 290{,}67\,\mathrm{cm^4} ,
\end{aligned}
$$
mientras que para $y_G$, que pasa a través de los centroides de ambas partes, los términos del eje paralelo se anulan:
$$
I_{y_G} = \frac{2 \cdot 8^3}{12} + \frac{8 \cdot 2^3}{12} = 85{,}33 + 5{,}33 = 90{,}67\,\mathrm{cm^4} .
$$
:::

:::esempio{titolo="Sección en I como diferencia de rectángulos"}
Una sección en I de altura $16\,\mathrm{cm}$ con alas que miden $8 \times 2\,\mathrm{cm}$ y el grosor del alma $2\,\mathrm{cm}$ tiene dos ejes de simetría, y, por tanto, $G$ es su centro. respecto a $x_G$, la sección puede tratarse como el rectángulo $8 \times 16\,\mathrm{cm}$ completo menos los dos huecos rectangulares que miden $3 \times 12\,\mathrm{cm}$ a cada lado del alma. Sus centroides se encuentran en el eje $x_G$. Por tanto
$$
I_{x_G} = \frac{8 \cdot 16^3}{12} - 2 \cdot \frac{3 \cdot 12^3}{12} = 2730{,}67 - 864 = 1866{,}67\,\mathrm{cm^4} .
$$
Para $y_G$ los centroides de los huecos rectangulares están fuera del eje, y, por tanto, es más sencillo añadir las tres partes sólidas, cada una con su centroide $y_G$:
$$
I_{y_G} = 2 \cdot \frac{2 \cdot 8^3}{12} + \frac{12 \cdot 2^3}{12} = 170{,}67 + 8 = 178{,}67\,\mathrm{cm^4} .
$$
:::

:::esempio{titolo="Sección L"}
La sección en L mostrada consiste en un rectángulo horizontal que mide $10 \times 2\,\mathrm{cm}$ con el centroide $(5, 1)$ y un rectángulo vertical que mide $2 \times 10\,\mathrm{cm}$ con el centroide $(1, 7)$. Ambos tienen el área $20\,\mathrm{cm^2}$. Por tanto
$$
x_G = \frac{20 \cdot 5 + 20 \cdot 1}{40} = 3\,\mathrm{cm} ,
\qquad
y_G = \frac{20 \cdot 1 + 20 \cdot 7}{40} = 4\,\mathrm{cm} .
$$
Los desplazamientos de los centroides componentes desde $G$ son $(2, -3)\,\mathrm{cm}$ y $(-2, 3)\,\mathrm{cm}$, y cada rectángulo tiene cero producto de inercia alrededor de sus propios ejes centroidales. Por tanto
$$
\begin{aligned}
I_{x_G} &= \left( \frac{10 \cdot 2^3}{12} + 20 \cdot 3^2 \right) + \left( \frac{2 \cdot 10^3}{12} + 20 \cdot 3^2 \right) = \frac{1600}{3}\,\mathrm{cm^4} = 533{,}33\,\mathrm{cm^4} , \\[6pt]
I_{y_G} &= \left( \frac{2 \cdot 10^3}{12} + 20 \cdot 2^2 \right) + \left( \frac{10 \cdot 2^3}{12} + 20 \cdot 2^2 \right) = \frac{1000}{3}\,\mathrm{cm^4} = 333{,}33\,\mathrm{cm^4} , \\[6pt]
I_{x_G y_G} &= 20 \cdot 2 \cdot (-3) + 20 \cdot (-2) \cdot 3 = -240\,\mathrm{cm^4} .
\end{aligned}
$$
El producto de inercia es negativo porque la mayor parte del área se encuentra en el segundo y cuarto cuadrante de los ejes centroidales.

::struttura{poligoni="0,0 10,0 10,2 2,2 2,12 0,12" punti="3,4,G,baricentro" tratteggi="-1,4 11.5,4;3,-1 3,13.5" frecce="0,0,12.5,0,x;0,0,0,14,y" etichette="12,4.3,x_G;3.4,13.6,y_G" quote="0 0,10 0,10 cm,0.9;0 0,0 12,12 cm,-0.9;10 0,10 2,2 cm,0.8;0 12,2 12,2 cm,-0.8" riferimento=0 titolo="Sección en L con centroide $G = (3, 4)\,\mathrm{cm}$ y ejes centroidales $x_G$ y $y_G$"}

:::

## Rotación de ejes

:::richiamo{titolo="Fórmulas de doble ángulo"}
Para cada ángulo $\alpha$, las identidades $\cos^2\alpha = \dfrac{1 + \cos 2\alpha}{2}$, $\sin^2\alpha = \dfrac{1 - \cos 2\alpha}{2}$ y $2\sin\alpha\cos\alpha = \sin 2\alpha$ se mantienen. Ver el capítulo sobre funciones trigonométricas en el curso preparatorio.
:::

::::teorema{#rotazione-degli-assi titolo="Momentos de inercia de área respecto a ejes girados"}
Sean $\xi$ y $\eta$ ejes con el mismo origen que $x$ y $y$, girados en sentido antihorario a través de un ángulo $\alpha$. Entonces
$$
\begin{aligned}
I_\xi &= \frac{I_x + I_y}{2} + \frac{I_x - I_y}{2}\cos 2\alpha - I_{xy}\sin 2\alpha , \\[6pt]
I_\eta &= \frac{I_x + I_y}{2} - \frac{I_x - I_y}{2}\cos 2\alpha + I_{xy}\sin 2\alpha , \\[6pt]
I_{\xi\eta} &= \frac{I_x - I_y}{2}\sin 2\alpha + I_{xy}\cos 2\alpha .
\end{aligned}
$$
Sumar las dos primeras ecuaciones da $I_\xi + I_\eta = I_x + I_y$. La suma de los segundos momentos alrededor de dos ejes perpendiculares es independiente de la rotación porque es el momento polar sobre el origen. Las fórmulas dan el segundo momento respecto a un eje inclinado sin repetir las integraciones. Para un cuadrado del lado $a$ con ejes centroidales paralelos a sus lados, $I_x = I_y = \dfrac{a^4}{12}$ y $I_{xy} = 0$, dando $I_\xi = \dfrac{a^4}{12}$ por cada $\alpha$.

::struttura{poligoni="-3,-2 2.5,-2.6 4,0.5 2,3.2 -2.2,2.4" punti="0,0,O" frecce="0,0,5.5,0,x;0,0,0,5,y;0,0,4.76,2.75,ξ;0,0,-2.5,4.33,η" linee="1.6,0 1.6,0.08 1.59,0.17 1.58,0.25 1.57,0.33 1.55,0.41 1.52,0.49 1.49,0.57 1.46,0.65 1.43,0.73 1.39,0.8" etichette="1.95,0.45,α" riferimento=0 titolo="Los ejes $\xi$ y $\eta$ se giran en sentido antihorario $\alpha$ desde los ejes $x$ y $y$"}

:::dimostrazione
Las coordenadas de un elemento referido a los ejes girados son
$$
\xi = x\cos\alpha + y\sin\alpha ,
\qquad
\eta = -x\sin\alpha + y\cos\alpha .
$$
El segundo momento respecto al eje $\xi$ es la integral de la distancia al cuadrado desde ese eje, a saber $\eta^2$:
$$
I_\xi = \int_A (-x\sin\alpha + y\cos\alpha)^2\,dA = I_x\cos^2\alpha + I_y\sin^2\alpha - 2 I_{xy}\sin\alpha\cos\alpha .
$$
Las identidades de doble ángulo dan la primera fórmula. $I_\eta = \displaystyle\int_A \xi^2\,dA = I_x\sin^2\alpha + I_y\cos^2\alpha + 2 I_{xy}\sin\alpha\cos\alpha$ y finalmente
$$
I_{\xi\eta} = \int_A \xi\,\eta\,dA = (I_x - I_y)\sin\alpha\cos\alpha + I_{xy}(\cos^2\alpha - \sin^2\alpha) ,
$$
que da la tercera fórmula después de aplicar las identidades de doble ángulo.
:::
::::

## Ejes principales y momentos principales de inercia de área

:::definizione{#assi-principali titolo="Ejes principales"}
Dos ejes perpendiculares $\xi$ y $\eta$ son **ejes principales** si el producto de inercia alrededor de ellos es cero, $I_{\xi\eta} = 0$. Los ejes principales que pasan por el centro de gravedad se denominan **ejes principales centroidales**. Los momentos de inercia de área correspondientes son los **momentos principales de inercia de área**, que se denotan por $I_\xi$ y $I_\eta$, o por $I_1 \geq I_2$. Por el teorema de los productos de inercia y simetría, cualquier eje de simetría y el eje perpendicular a él forman un par de ejes principales. Para secciones en T, secciones en I y canales, los ejes centroidales principales son, por tanto, $x_G$ y $y_G$.
:::

::::teorema{#momenti-principali titolo="Direcciones de los ejes principales y valores de los momentos principales"}
Suponer que $I_x$, $I_y$ y $I_{xy}$ son conocidos para dos ejes perpendiculares a través de un punto $O$, con $I_x \neq I_y$. Los ejes principales a través de $O$ se hacen girar con relación a $x$ y $y$ en un ángulo $\alpha_0$ que satisface la Fig
$$
\tan 2\alpha_0 = -\frac{2 I_{xy}}{I_x - I_y} ,
$$
Los momentos principales son
$$
I_{1,2} = \frac{I_x + I_y}{2} \pm \sqrt{\left( \frac{I_x - I_y}{2} \right)^2 + I_{xy}^2} .
$$
Como la dirección del eje a través de $O$ varía, $I_1$ y $I_2$ son los segundos momentos máximos y mínimos de área. Si $I_x = I_y$ y $I_{xy} \neq 0$, los ejes principales son las bisectrices de ángulo $\alpha_0 = 45^\circ$. Si es $I_x = I_y$ y $I_{xy} = 0$, cada par de ejes perpendiculares a través de $O$ es principal. Para encontrar qué eje tiene el momento $I_1$, calcule $I_\xi$ usando $\alpha = \alpha_0$ en la fórmula de rotación.

:::dimostrazione
Mediante las fórmulas de rotación de eje, la condición $I_{\xi\eta} = 0$ puede escribirse $\dfrac{I_x - I_y}{2}\sin 2\alpha + I_{xy}\cos 2\alpha = 0$, que para $I_x \neq I_y$ da la fórmula para $\tan 2\alpha_0$. Diferenciar la fórmula para $I_\xi$ da
$$
\frac{dI_\xi}{d\alpha} = -(I_x - I_y)\sin 2\alpha - 2 I_{xy}\cos 2\alpha = -2 I_{\xi\eta} ,
$$
así $I_\xi$ alcanza su máximo y mínimo precisamente en aquellas direcciones para las que $I_{\xi\eta} = 0$. Set $C = \dfrac{I_x + I_y}{2}$ y $D = \dfrac{I_x - I_y}{2}$. Las fórmulas de rotación dan
$$
(I_\xi - C)^2 + I_{\xi\eta}^2 = (D\cos 2\alpha - I_{xy}\sin 2\alpha)^2 + (D\sin 2\alpha + I_{xy}\cos 2\alpha)^2 = D^2 + I_{xy}^2 ,
$$
porque los términos cruzados cancelan. Cuando $I_{\xi\eta} = 0$, se sigue que $I_\xi = C \pm \sqrt{D^2 + I_{xy}^2}$.
:::
::::

:::esempio{titolo="Ejes principales de la sección L"}
Para la sección en L en el ejemplo anterior, $I_{x_G} = 533{,}33\,\mathrm{cm^4}$, $I_{y_G} = 333{,}33\,\mathrm{cm^4}$ y $I_{x_G y_G} = -240\,\mathrm{cm^4}$. $C = 433{,}33\,\mathrm{cm^4}$, $D = 100\,\mathrm{cm^4}$ y
$$
\sqrt{D^2 + I_{x_G y_G}^2} = \sqrt{100^2 + 240^2} = 260\,\mathrm{cm^4} ,
\qquad
I_1 = 693{,}33\,\mathrm{cm^4} ,
\qquad
I_2 = 173{,}33\,\mathrm{cm^4} .
$$
La dirección se especifica por $\tan 2\alpha_0 = \dfrac{480}{200} = \dfrac{12}{5}$, y, por tanto, $2\alpha_0 = 67{,}38^\circ$ y $\alpha_0 = 33{,}69^\circ$. Con $\cos 2\alpha_0 = \dfrac{5}{13}$ y $\sin 2\alpha_0 = \dfrac{12}{13}$ la fórmula de rotación da $I_\xi = 433{,}33 + 100 \cdot \dfrac{5}{13} + 240 \cdot \dfrac{12}{13} = 693{,}33\,\mathrm{cm^4}$. Por tanto, el eje inclinado $\xi$ en $33{,}69^\circ$ es el eje del segundo momento máximo. La suma $I_1 + I_2 = 866{,}67\,\mathrm{cm^4}$ es igual a $I_{x_G} + I_{y_G}$.

::struttura{poligoni="0,0 10,0 10,2 2,2 2,12 0,12" punti="3,4,G,baricentro" tratteggi="-1,4 11,4;3,-1 3,13;-1.16,1.23 3,4;5.77,-0.16 3,4" frecce="3,4,8.82,7.88,ξ;3,4,-0.69,9.53,η" linee="5,4 5,4.12 4.99,4.23 4.97,4.35 4.94,4.47 4.91,4.58 4.88,4.69 4.83,4.8 4.78,4.91 4.73,5.01 4.66,5.11" etichette="5.6,4.55,α_0;11.4,4.3,x_G;3.4,13.2,y_G" riferimento=0 titolo="Los ejes centroidales principales $\xi$ y $\eta$ de la sección en L se hacen girar $\alpha_0 = 33{,}69^\circ$ con relación a los ejes $x_G$ y $y_G$"}

:::

## Círculo de Mohr para momentos de inercia de área

::::teorema{#cerchio-di-mohr titolo="Círculo de Mohr para momentos de inercia de área"}
En un plano con segundo momento de área en el eje horizontal y producto de inercia en el eje vertical, asocie cada eje $\xi$ girado a través de $\alpha$ desde $x$ con el punto $P(\alpha) = (I_\xi, I_{\xi\eta})$. Al variar $\alpha$, el punto $P(\alpha)$ describe una circunferencia de centro $\left( \dfrac{I_x + I_y}{2}, 0 \right)$ y radio $\sqrt{\left( \dfrac{I_x - I_y}{2} \right)^2 + I_{xy}^2}$, denominada **círculo de Mohr**. Las siguientes relaciones también se mantienen:

- el eje $x$ corresponde a $X = (I_x, I_{xy})$ y el eje $y$ al punto diametralmente opuesto $Y = (I_y, -I_{xy})$;
- si los ejes giran en sentido antihorario a través de $\alpha$, el punto se mueve en sentido antihorario a través de $2\alpha$ en el círculo;
- las intersecciones con el eje horizontal dan los momentos principales $I_1$ y $I_2$.

El círculo representa gráficamente las fórmulas de rotación. Gráficos $X$ y $Y$. El centro es el punto medio de $XY$, y el radio es la distancia desde el centro a $X$. Los momentos principales se pueden leer desde el eje horizontal. El ángulo central de $X$ a $(I_1, 0)$ es el doble del ángulo a través del cual el eje $x$ debe girar para convertirse en el eje del segundo momento máximo. Algunos textos trazan $-I_{\xi\eta}$ verticalmente. Con esta convención se invierte la dirección de rotación del círculo.

::struttura{linee="6.93,0 6.92,0.23 6.89,0.45 6.84,0.67 6.78,0.89 6.69,1.1 6.58,1.3 6.46,1.49 6.33,1.67 6.17,1.84 6,1.99 5.82,2.13 5.63,2.25 5.43,2.36 5.22,2.44 5.01,2.51 4.78,2.56 4.56,2.59 4.33,2.6 4.11,2.59 3.88,2.56 3.66,2.51 3.44,2.44 3.23,2.36 3.03,2.25 2.84,2.13 2.66,1.99 2.49,1.84 2.34,1.67 2.2,1.49 2.08,1.3 1.98,1.1 1.89,0.89 1.82,0.67 1.77,0.45 1.74,0.23 1.73,0 1.74,-0.23 1.77,-0.45 1.82,-0.67 1.89,-0.89 1.98,-1.1 2.08,-1.3 2.2,-1.49 2.34,-1.67 2.49,-1.84 2.66,-1.99 2.84,-2.13 3.03,-2.25 3.23,-2.36 3.44,-2.44 3.66,-2.51 3.88,-2.56 4.11,-2.59 4.33,-2.6 4.56,-2.59 4.78,-2.56 5.01,-2.51 5.22,-2.44 5.43,-2.36 5.63,-2.25 5.82,-2.13 6,-1.99 6.17,-1.84 6.33,-1.67 6.46,-1.49 6.58,-1.3 6.69,-1.1 6.78,-0.89 6.84,-0.67 6.89,-0.45 6.92,-0.23 6.93,0;4.64,-0.74 4.71,-0.7 4.78,-0.66 4.84,-0.62 4.9,-0.56 4.95,-0.51 5,-0.44 5.04,-0.38 5.07,-0.31 5.1,-0.23 5.12,-0.16 5.13,-0.08 5.13,0" frecce="0,0,8,0,I;0,-3.2,0,3.3,I_ξη" tratteggi="5.33,-2.4 3.33,2.4;5.33,-2.4 5.33,0;3.33,2.4 3.33,0" punti="5.33,-2.4,X;3.33,2.4,Y;4.33,0,C;6.93,0,I_1;1.73,0,I_2" etichette="5.55,-0.75,2α_0" riferimento=0 titolo="Círculo de Mohr para la sección L: $X = (I_{x_G}, I_{x_G y_G})$ y $Y = (I_{y_G}, -I_{x_G y_G})$, con el centro $C$ en la coordenada horizontal $\dfrac{I_{x_G} + I_{y_G}}{2}$"}

:::dimostrazione
Set $C = \dfrac{I_x + I_y}{2}$ y $D = \dfrac{I_x - I_y}{2}$. Las fórmulas de rotación de eje dan
$$
\begin{cases}
I_\xi - C = D\cos 2\alpha - I_{xy}\sin 2\alpha \\[4pt]
I_{\xi\eta} = D\sin 2\alpha + I_{xy}\cos 2\alpha
\end{cases}
$$
así que el vector $(I_\xi - C, I_{\xi\eta})$ es el vector $(D, I_{xy})$ girado en sentido antihorario a través de $2\alpha$. Dado que una rotación conserva la longitud, $P(\alpha)$ siempre está a una distancia $\sqrt{D^2 + I_{xy}^2}$ de $(C, 0)$. El ajuste $\alpha = 0$ da $X = (I_x, I_{xy})$. Para $\alpha = 90^\circ$, el vector $(D, I_{xy})$ gira a través de $180^\circ$, dando $Y = (I_y, -I_{xy})$. Los puntos con coordenada vertical cero corresponden a ejes principales, y sus coordenadas horizontales son $C \pm \sqrt{D^2 + I_{xy}^2}$.
:::
::::

## Radios de giro y la elipse de inercia centroidal

:::definizione{#raggi-d-inerzia titolo="Radios de giro"}
El **radio de giro** de un área plana alrededor de un eje $r$ es la longitud
$$
\rho_r = \sqrt{\frac{I_r}{A}} ,
\qquad\text{es decir}\qquad
I_r = A\,\rho_r^2 .
$$
Es la distancia desde el eje en el que toda el área podría concentrarse para dar el mismo segundo momento. Para los ejes $x$ y $y$, los radios están escritos $\rho_x$ y $\rho_y$, y para los ejes principales $\rho_\xi$ y $\rho_\eta$. Para un rectángulo de altura $h$, $\rho_{x_G} = \sqrt{\dfrac{b h^3}{12\,b h}} = \dfrac{h}{2\sqrt{3}}$, y cuando $h = 20\,\mathrm{cm}$ esto da $\rho_{x_G} = 5{,}77\,\mathrm{cm}$. El radio más pequeño de giro de una sección entra en la relación de esbeltez de las barras de compresión en el estudio de pandeo en Mecánica de Materiales.
:::

:::osservazione{#ellisse-centrale titolo="Elipse de inercia central"}
La **elipse de inercia centroidal** está centrada en el centroide $G$ y tiene sus ejes a lo largo de los ejes centroidales principales $\xi$ y $\eta$. Su semieje a lo largo de $\xi$ es $\rho_\eta$ y su semieje a lo largo de $\eta$ es $\rho_\xi$:
$$
\frac{\xi^2}{\rho_\eta^2} + \frac{\eta^2}{\rho_\xi^2} = 1 .
$$
Para cualquier línea $r$ a $G$, la distancia desde $r$ hasta la tangente a la elipse paralela a $r$ es igual al radio de giro $\rho_r$, y, por tanto, $I_r = A\,\rho_r^2$. La elipse representa todos los segundos momentos centroidales. Se alarga en la dirección a lo largo de la cual el área de la sección está más extendida. Para el rectángulo $12 \times 20\,\mathrm{cm}$, los semiejes son $\rho_{y_G} = 3{,}46\,\mathrm{cm}$ a lo largo del lado corto y $\rho_{x_G} = 5{,}77\,\mathrm{cm}$ a lo largo del lado largo.

::struttura{poligoni="-6,-10 6,-10 6,10 -6,10" tratteggi="3.46,0 3.45,0.5 3.41,1 3.35,1.49 3.26,1.97 3.14,2.44 3,2.89 2.84,3.31 2.65,3.71 2.45,4.08 2.23,4.42 1.99,4.73 1.73,5 1.46,5.23 1.18,5.43 0.9,5.58 0.6,5.69 0.3,5.75 0,5.77 -0.3,5.75 -0.6,5.69 -0.9,5.58 -1.18,5.43 -1.46,5.23 -1.73,5 -1.99,4.73 -2.23,4.42 -2.45,4.08 -2.65,3.71 -2.84,3.31 -3,2.89 -3.14,2.44 -3.26,1.97 -3.35,1.49 -3.41,1 -3.45,0.5 -3.46,0 -3.45,-0.5 -3.41,-1 -3.35,-1.49 -3.26,-1.97 -3.14,-2.44 -3,-2.89 -2.84,-3.31 -2.65,-3.71 -2.45,-4.08 -2.23,-4.42 -1.99,-4.73 -1.73,-5 -1.46,-5.23 -1.18,-5.43 -0.9,-5.58 -0.6,-5.69 -0.3,-5.75 0,-5.77 0.3,-5.75 0.6,-5.69 0.9,-5.58 1.18,-5.43 1.46,-5.23 1.73,-5 1.99,-4.73 2.23,-4.42 2.45,-4.08 2.65,-3.71 2.84,-3.31 3,-2.89 3.14,-2.44 3.26,-1.97 3.35,-1.49 3.41,-1 3.45,-0.5 3.46,0" frecce="-6.7,0,8.5,0,x_G;0,-10.5,0,12.5,y_G" punti="0,0,G,baricentro" quote="0 0,3.46 0,ρ_y,7;0 0,0 5.77,ρ_x,-4.5;-6 -10,6 -10,12 cm,0.9;-6 -10,-6 10,20 cm,-1.2" riferimento=0 titolo="Elipse de inercia central del rectángulo $12 \times 20\,\mathrm{cm}$, con semiejes $\rho_{y_G}$ a lo largo de $x_G$ y $\rho_{x_G}$ a lo largo de $y_G$"}

:::
