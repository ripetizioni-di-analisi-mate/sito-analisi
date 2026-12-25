---
titolo: "El problema de Saint-Venant"
sommario: "Tensiones en vigas prismáticas sometidas a esfuerzo axil, flexión, cortante y torsión, con secciones macizas, huecas y de pared delgada."
---

## De los esfuerzos y momentos internos a las tensiones

:::definizione{#sezione-prismatica titolo="Vigas prismáticas y resultantes en la sección"}
En una viga prismática, las secciones transversales tienen formas idénticas y la misma orientación a lo largo del eje de la viga. Sea $x$ la coordenada longitudinal. En el plano de la sección transversal, tome $y$ hacia arriba y $z$ fuera de la página, con el origen en el centroide $G$. Estos ejes forman un sistema diestro. En las vistas en sección transversal las flechas muestran las direcciones de las coordenadas directamente.

En la cara con normal positivo $x$, el vector de tracción tiene un componente normal $\sigma_x$ y dos componentes de cortante $\tau_{xy}$ y $\tau_{xz}$, dirigidos a lo largo de $y$ y $z$, respectivamente. La integración de cada componente sobre el área $A$ da la fuerza resultante. Dado que el vector de posición de cada fuerza elemental comienza en $G$, el momento resultante es la integral del producto vectorial de ese vector de posición con la fuerza.

$$
\begin{aligned}
N &= \int_A \sigma_x\,\mathrm dA,\\[4pt]
M_z &= -\int_A y\,\sigma_x\,\mathrm dA,\\[4pt]
M_y &= \int_A z\,\sigma_x\,\mathrm dA,\\[4pt]
M_t &= \int_A(y\tau_{xz}-z\tau_{xy})\,\mathrm dA.
\end{aligned}
$$

El esfuerzo axil $N$ es positiva a tracción. El momento $M_z$ de flexión es positivo cuando pone las fibras inferiores a tracción. El par $M_t$ es positivo por la regla de la derecha alrededor de $x$. Estas relaciones también se pueden utilizar para comprobar un campo de tensiones. Si el campo es correcto, la integración de sus esfuerzos recupera las fuerzas internas y los momentos especificados.
:::

:::osservazione{#principio-saint-venant titolo="El principio de Saint-Venant"}
Consideremos un prisma homogéneo, linealmente elástico, con una superficie lateral libre de tracción y cargas aplicadas a sus extremos. Dos distribuciones de carga en el mismo extremo son estáticamente equivalentes si tienen la misma fuerza resultante y el mismo momento resultante alrededor de un punto. Su diferencia es, por tanto, una carga auto-equilibrada. El campo de tensión causado por esa diferencia disminuye con la distancia desde la región cargada. La distancia requerida depende de la geometría y de cómo se transmite la carga.

::struttura{nodi="A,0,0,-;B,7,0,-" poligoni="0,-0.65 7,-0.65 7,0.65 0,0.65" tratteggi="1.2,-0.65 1.2,0.65;5.8,-0.65 5.8,0.65" forze="0 0.35,-0.45,0;0 0,-0.45,0;0 -0.35,-0.45,0;7 0,1.35,0,N" etichette="3.5,1.05,lejos de los extremos" titolo="Cargas finales y la región en la que se examina la distribución de tensiones"}

Un tirante mantenido en un agarre recibe carga a través de regiones de contacto concentradas. Un tirante idéntico con una tracción distribuida por todo su extremo recibe el mismo resultado de una manera diferente. Las tensiones en los dos modelos difieren cerca del agarre. Lejos del final, una distribución uniforme representa el tirante a tracción concéntrica.

Los agujeros, muescas y cambios bruscos en la sección transversal también causan disturbios locales. La tensión estructural nominal de la viga proporciona la referencia para evaluar el efecto de un detalle. En el detalle mismo se necesita un modelo que represente su geometría.
:::

:::esempio{titolo="Sección transversal de una barra de acero"}
En este tipo de sección transversal, las alas y el alma tienen diferentes anchuras cuando se muestran a la misma escala. En la fórmula de corte de Jourawski, el ancho local es el ancho del elemento intersectado por el corte. El primer momento de área se calcula para la parte de la sección transversal separada por ese corte.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/profilo-h.webp" alt="Vista frontal de un perfil de acero en la que se aprecian las alas y el alma" width="1211" height="1024" loading="lazy" decoding="async"><figcaption>Sección transversal de un elemento de acero. Fotografía redimensionada de <a href="https://commons.wikimedia.org/wiki/File:Balk6.jpg">Anders Lagerås</a>, <a href="https://creativecommons.org/licenses/by-sa/2.5/">CC BY-SA 2.5</a>.</figcaption></figure>
:::

## Tracción y compresión centradas

::::teorema{#sforzo-normale-centrato titolo="Tensión y deformación axiales"}
Para un prisma homogéneo, isotrópico, linealmente elástico con una superficie lateral libre, sometido solo a un esfuerzo axil concéntrica $N$, la tensión normal lejos de los extremos es $\sigma_x=\dfrac{N}{A}$. Si $E$ es el módulo de Young y $L$ la longitud del segmento, la deformación longitudinal es $\varepsilon_x=\dfrac{N}{EA}$ y el cambio en la longitud es $\Delta L=\dfrac{NL}{EA}$, siempre que $N$, $E$ y $A$ sean constantes.

:::dimostrazione
La distribución uniforme satisface el equilibrio local porque todos sus derivados se anulan. La superficie lateral está libre de tracción porque se anulan tanto las tensiones normales transversales como las de cortante. La fuerza resultante es $\sigma_x A$. Los momentos resultantes se anulan porque los primeros momentos de área alrededor de los ejes centroidales son cero. La ley de Hooke entonces da $\varepsilon_x=\dfrac{\sigma_x}{E}$. La integración de la deformación constante a lo largo del segmento da $\Delta L$.
:::
::::

:::esempio{titolo="Elongación y contracción lateral"}
Una unión de sección transversal rectangular con los lados $30\,\mathrm{mm}$ y $40\,\mathrm{mm}$ y la longitud $1\,200\,\mathrm{mm}$ lleva una fuerza de tracción de $48\,\mathrm{kN}$. El módulo de Young es $200\,000\,\mathrm{MPa}$ y la coeficiente de Poisson es $\nu=0{,}30$. La tensión es $\dfrac{48\,000}{1\,200}\,\mathrm{MPa}=40\,\mathrm{MPa}$ y la deformación axial es $2\cdot10^{-4}$. El cambio de longitud es, por tanto, $0{,}24\,\mathrm{mm}$.

::struttura{nodi="A,0,0,-;B,8,0,-" poligoni="0,-0.5 8,-0.5 8,0.5 0,0.5" forze="A,-1.45,0,N;B,1.45,0,N" quote="A,B,1 200 mm,0.95" titolo="Corbata prismática en tensión concéntrica"}

Dado que las tensiones transversales son cero, la ley isotrópica de Hooke da $\varepsilon_y=\varepsilon_z=-\nu\varepsilon_x$. El lado que originalmente medía $40\,\mathrm{mm}$ se acorta en $0{,}0024\,\mathrm{mm}$. El cambio lateral es por tanto pequeño en comparación con el alargamiento axial, aunque es parte del estado de deformación tridimensional.

El mismo cálculo se aplica a la compresión concéntrica con $N<0$. Si la barra es delgada, su configuración recta se vuelve inestable a una carga que depende de su rigidez a la flexión y de las restricciones finales. Esta condición se aborda en el análisis de estabilidad elástica.
:::

## Flexión respecto a un eje principal y fórmula de la flexión

::::teorema{#navier titolo="Fórmula de flexión de Navier"}
Consideremos una viga prismática homogénea, linealmente elástica. Los ejes $y$ y $z$ son ejes centroidales principales. Si solo $N$ y $M_z$ actúan, la tensión es

$$
\sigma_x(y)=\frac{N}{A}-\frac{M_z y}{I_z},
\qquad
I_z=\int_A y^2\,\mathrm dA.
$$

:::dimostrazione
Comienza por la deformación longitudinal de las fibras. En la flexión pura, las secciones transversales pueden girar mientras permanecen en el plano, y la deformación axial varía linealmente con $y$. Bajo la convención de signos utilizada aquí, un momento positivo acorta las fibras a alturas positivas. Sea $\varepsilon_0$ la deformación axial en el centroide y $\kappa$ el coeficiente que especifica el gradiente de deformación. Luego $\varepsilon_x=\varepsilon_0-\kappa y$. Dado que el material es homogéneo y linealmente elástico, la tensión es $E(\varepsilon_0-\kappa y)$.

La integral del término lineal en $y$ se anula porque el eje es centroidal. $N=EA\varepsilon_0$. En el momento respecto a $z$, el término constante no hace ninguna contribución y el término lineal da $M_z=EI_z\kappa$. Sustituir estas dos expresiones da la fórmula.
:::

Si es $N=0$ y $M_z\ne0$, el eje neutro es $y=0$. Para $M_z>0$, la fibra superior está a compresión y la fibra inferior a tracción. En una sección transversal sin simetría alrededor de $z$, las magnitudes de tensión en las dos fibras extremas pueden diferir porque sus distancias desde $z$ difieren.
::::

:::esempio{titolo="Tensiones en las fibras extremas de una sección rectangular"}
Una sección transversal de anchura $60\,\mathrm{mm}$ y profundidad $100\,\mathrm{mm}$ tiene $I_z=\dfrac{60\cdot100^3}{12}\,\mathrm{mm^4}=5\cdot10^6\,\mathrm{mm^4}$. El módulo de sección es igual a $I_z$ dividido por la distancia a la fibra extrema, aquí $W_z=100\,000\,\mathrm{mm^3}$. Con $M_z=2\,\mathrm{kN\,m}$, la tensión superior es $-20\,\mathrm{MPa}$ y la tensión inferior es $20\,\mathrm{MPa}$.

::grafico{curve="t,-0.4*t,-50,50" xmin=-55 xmax=55 ymin=-25 ymax=25 nomi="y,σ" legenda="\sigma_x=-0{,}4y\quad(y\ \text{en mm},\ \sigma_x\ \text{en MPa})" punti="-50,20;0,0;50,-20" titolo="Distribución normal de tensiones en sección rectangular"}

La adición de una fuerza de compresión concéntrica de $30\,\mathrm{kN}$ a la misma sección da una contribución $\dfrac{N}{A}$ igual a $-5\,\mathrm{MPa}$. La pendiente del diagrama de tensiones no cambia, pero cada ordenada disminuye en $5\,\mathrm{MPa}$. El eje neutro se mueve hasta la altura $-12{,}5\,\mathrm{mm}$. Más de la mitad de la profundidad de la sección está ahora a compresión.
:::

## Flexión asimétrica y compresión excéntrica

:::teorema{#flessione-deviata titolo="Flexión respecto a dos ejes principales"}
Cuando se superpone la flexión alrededor de los dos ejes centroidales principales $y$ y $z$, la tensión normal es una función afín de las coordenadas de sección transversal:

$$
\sigma_x(y,z)=\frac{N}{A}-\frac{M_z y}{I_z}+\frac{M_y z}{I_y},
\qquad
I_y=\int_A z^2\,\mathrm dA.
$$

El signo del término en $z$ se deduce de la definición $M_y=\int_A z\sigma_x\,\mathrm dA$. Dado que los ejes son principales, $\int_A yz\,\mathrm dA=0$. Cada término de flexión produce, por tanto, solo su propio momento. Establecer $\sigma_x=0$ para encontrar el eje neutro. Esta línea puede quedar fuera de la sección si la contribución uniforme es suficientemente grande para que todas las tensiones tengan el mismo signo.

::struttura{poligoni="-20,-30 20,-30 20,30 -20,30" tratteggi="-20,-20 20,20" frecce="-25,0,25,0,z;0,-35,0,35,y" punti="20,15,P" quote="-20 -30,20 -30,40 mm,5;20 -30,20 30,60 mm,13" riferimento=0 titolo="Eje neutro inclinado y punto P en la sección"}

Por ejemplo, con $N=0$, $I_z=720\,000\,\mathrm{mm^4}$, $I_y=320\,000\,\mathrm{mm^4}$, $M_z=1{,}44\,\mathrm{kN\,m}$ y $M_y=0{,}64\,\mathrm{kN\,m}$, los dos coeficientes tienen magnitudes iguales. El eje neutro es, por tanto, $y=z$. En el punto $P$ con $y=15\,\mathrm{mm}$ y $z=20\,\mathrm{mm}$, la tensión es $-30\,\mathrm{MPa}+40\,\mathrm{MPa}=10\,\mathrm{MPa}$. Para una sección poligonal, los extremos de esta función afín se producen en los vértices porque la tensión varía linealmente en cada segmento de línea que une dos puntos.
:::

:::osservazione{titolo="Cálculos sobre ejes centroidales no principales"}
Para una sección angular, los ejes centroidales paralelos a las patas generalmente tienen un producto de inercia distinto de cero. Una aproximación es girar a los ejes principales y resolver el momento en ese sistema de coordenadas. Alternativamente, escriba $\sigma_x=\dfrac{N}{A}+a y+b z$ directamente y determine los coeficientes $a$ y $b$ juntos. Si $I_{yz}=\int_A yz\,\mathrm dA$, las condiciones del momento se convierten en

$$
\begin{cases}
a I_z+b I_{yz}=-M_z,\\
a I_{yz}+b I_y=M_y.
\end{cases}
$$

El término $I_{yz}$ acopla las dos ecuaciones. Para una sección transversal de área positiva que se extiende en dos direcciones, la desigualdad Cauchy-Schwarz da $I_y I_z>I_{yz}^2$. El sistema tiene una solución única. Para los ejes principales, $I_{yz}=0$, y, por tanto, los coeficientes se pueden encontrar por separado y se recupera la fórmula de flexión asimétrica. Las coordenadas en las que se evalúa la tensión deben referirse a los mismos ejes que los momentos y segundos momentos de área.
:::

:::esempio{#nocciolo titolo="Compresión excéntrica y núcleo central"}
Una fuerza de compresión de magnitud $P$ tiene una línea de acción a través de $y=e_y$, $z=e_z$. El resultado axial es $N=-P$. La transferencia de la fuerza al centroide conserva los momentos $M_z=Pe_y$ y $M_y=-Pe_z$. Para un rectángulo con una profundidad $h$ a lo largo de $y$ y una anchura $b$ a lo largo de $z$, la tensión máxima se produce en la esquina opuesta al punto de aplicación. Sustituyendo $I_z=\dfrac{Ah^2}{12}$ y $I_y=\dfrac{Ab^2}{12}$ da

$$
\sigma_{\max}=\frac{P}{A}
\left(-1+\frac{6|e_y|}{h}+\frac{6|e_z|}{b}\right).
$$

::struttura{poligoni="-60,-90 60,-90 60,90 -60,90" linee="0,30 20,0 0,-30 -20,0 0,30" frecce="-75,0,75,0,z;0,-103,0,103,y" punti="10,15,P" riferimento=0 titolo="Núcleo de un rectángulo con lados de 120 mm y 180 mm"}

El **kern** es el conjunto de puntos en los que se puede aplicar una fuerza de compresión mientras se mantiene la compresión en toda la sección. Para un rectángulo es el rombo definido por $\dfrac{6|e_y|}{h}+\dfrac{6|e_z|}{b}\le1$. Si la excentricidad es puramente vertical, la condición se reduce a $|e_y|\le\dfrac{h}{6}$. Si la carga pasa a través de un borde del rombo, al menos una esquina tiene cero tensión. Una sección sin resistencia a la tracción puede requerir un modelo de contacto parcial si la línea de acción se encuentra fuera del kern.
:::

## Cortante transversal y fórmula de Jourawski

::::teorema{#jourawski titolo="Flujo de cortante y tensión tangencial media"}
Consideremos una viga prismático delgado simétrico alrededor de $y$ y sujeto a cizallamiento vertical. Dejemos que $V_y$ denote el cortante resultante en la cara con la normal positiva $x$. Con la convención de signos utilizada en este curso para el diagrama de esfuerzo cortante, $V_y=-T$. En la altura $y$, sea $b(y)$ la anchura del material a lo largo de una tira horizontal y $S_z(y)$ el primer momento, respecto a $z$, del área por encima de la tira. La tensión tangencial promedio a través de la tira es

$$
\overline{\tau}_{xy}(y)=\frac{V_y S_z(y)}{I_z b(y)}.
$$

:::dimostrazione
En el área por encima de la tira, la tensión de flexión produce una resultante axial $-\dfrac{M_z S_z}{I_z}$. Entre dos secciones separadas una distancia $\mathrm dx$, esta resultante cambia en $-\dfrac{T S_z}{I_z}\,\mathrm dx$, dado que $M_z'=T$. Para que el elemento superior esté en equilibrio, su cara inferior debe llevar una fuerza longitudinal opuesta a este cambio. La cara inferior tiene $-y$ normales. Por simetría de las tensiones tangenciales, la tracción longitudinal en esa cara tiene el signo opuesto a $\tau_{xy}$. Dividir la fuerza por $b\,\mathrm dx$ y usar $V_y=-T$ da la fórmula.
:::

El producto $q_V=b\overline{\tau}_{xy}$ es el **flujo cortante**, medido en $\mathrm{N/mm}$. La división por la anchura local da una tensión media en $\mathrm{MPa}$. La fórmula determina cuánta fuerza longitudinal debe transmitir una conexión a lo largo de la viga.
::::

:::esempio{titolo="Cortante en una sección rectangular"}
En un rectángulo de anchura $b$ y profundidad $h$, el área por encima de la altura $y$ es un rectángulo de altura $\dfrac h2-y$. Su centroide está en $\dfrac{\frac h2+y}{2}$, y, por tanto, $S_z(y)=\dfrac b2(\dfrac{h^2}{4}-y^2)$. Sustituyendo $I_z=\dfrac{bh^3}{12}$ da

$$
\overline{\tau}_{xy}(y)=\frac{3V_y}{2A}
\left(1-\frac{4y^2}{h^2}\right).
$$

::grafico{curve="t,1.875*(1-t^2/120^2),-120,120" xmin=-130 xmax=130 ymin=-0.15 ymax=2.3 nomi="y,τ" legenda="|\tau_{xy}|=1{,}875\left(1-\dfrac{y^2}{120^2}\right)\quad(y\ \text{en mm},\ \tau_{xy}\ \text{en MPa})" punti="-120,0;0,1.875;60,1.40625;120,0" titolo="Tensión tangencial media en una sección de 120 × 240 mm sometida a una fuerza de 36 kN"}

La parábola es cero en ambas fibras extremas y alcanza su máximo en media profundidad. El promedio en toda la sección transversal es $\dfrac{V_y}{A}$, mientras que el valor en el centroide es una vez y media ese promedio. Para $b=120\,\mathrm{mm}$, $h=240\,\mathrm{mm}$ y $|V_y|=36\,\mathrm{kN}$, las magnitudes en el centroide y en $60\,\mathrm{mm}$ son $1{,}875\,\mathrm{MPa}$ y $1{,}40625\,\mathrm{MPa}$, respectivamente.
:::

:::osservazione{titolo="Cortante en el ala y en el alma"}
En una sección en I, el primer momento de área se aproxima al mismo valor desde ambos lados de la unión ala-alma superior. La anchura cambia desde la anchura del ala hasta el espesor del alma, y, por tanto, el flujo de cizallamiento permanece continuo en el modelo mientras que la tensión tangencial media cambia. Por ejemplo, con la anchura $100\,\mathrm{mm}$ de ala y el grosor $8\,\mathrm{mm}$ del alma, la relación de las dos magnitudes de tensión promedio es $12{,}5$, con la tensión más alta en el alma.

::struttura{poligoni="-50,-50 50,-50 50,-38 4,-38 4,38 50,38 50,50 -50,50 -50,38 -4,38 -4,-38 -50,-38" tratteggi="-50,38 50,38" frecce="-61,0,61,0,z;0,-58,0,58,y" etichette="37,24,unión superior" riferimento=0 titolo="Cambio en el ancho local en la unión ala-alma"}

El modelo da promedios sobre dos tiras diferentes. En una sección real el filete tiene su propia geometría y el campo local es tridimensional. La relación de los promedios compara por tanto, el ala y el alma, mientras que la tensión en un punto individual en el filete requiere un modelo local.
:::

## Torsión de secciones circulares

::::teorema{#torsione-circolare titolo="Torsión de una sección circular"}
En un eje homogéneo, isotrópico de sección circular sólida o anular, las secciones transversales giran como cuerpos rígidos bajo torsión pura. Sea $R$ el radio exterior, $r$ el radio interior, $\rho$ la distancia desde el eje, $G$ el módulo de elasticidad transversal, y $\vartheta(x)$ el ángulo de torsión de la sección transversal alrededor de $x$. Para un segmento con rigidez torsional constante,

$$
\begin{aligned}
J&=\frac{\pi}{2}(R^4-r^4),\\[4pt]
|\tau(\rho)|&=\frac{|M_t|\rho}{J},\\[4pt]
\vartheta'(x)&=\frac{M_t}{GJ}.
\end{aligned}
$$

:::dimostrazione
Un punto a una distancia $\rho$ del eje se mueve a través $\rho\,\mathrm d\vartheta$ entre secciones transversales adyacentes. La división por su separación $\mathrm dx$ da la deformación por cizallamiento $\gamma=\rho\vartheta'$. La ley elástica da $\tau=G\rho\vartheta'$. Cada tensión tangencial actúa tangencialmente a un círculo y, por tanto, tiene un brazo de palanca $\rho$ alrededor del eje. La integración da $M_t=G\vartheta'\int_A\rho^2\,\mathrm dA$. Para un anillo el elemento de área integrado alrededor de la circunferencia es $2\pi\rho\,\mathrm d\rho$. $J=\int_r^R2\pi\rho^3\,\mathrm d\rho=\dfrac{\pi}{2}(R^4-r^4)$.
:::

La tensión en el material aumenta linealmente con el radio. En un eje sólido se anula en el eje, mientras que la pared interior de un eje hueco ya se encuentra en el radio $r$. El máximo está en la superficie exterior. La torsión relativa de los extremos de un segmento de longitud $L$ es $\varphi=\dfrac{M_t L}{GJ}$, el producto del par y la longitud dividido por la rigidez torsional.
::::

:::esempio{titolo="Tubo sometido a un par torsor"}
Un tubo de radios $30\,\mathrm{mm}$ y $20\,\mathrm{mm}$ tiene $J=325\,000\pi\,\mathrm{mm^4}$. Bajo $M_t=260\,\mathrm{N\,m}$, la tensión tangencial en la superficie exterior tiene magnitud $\dfrac{24}{\pi}\,\mathrm{MPa}$. Sobre una longitud $400\,\mathrm{mm}$ con $G=80\,000\,\mathrm{MPa}$, la torsión relativa es $\dfrac{0{,}004}{\pi}\,\mathrm{rad}$.

::struttura{cerchi="0,0,30;0,0,20,foro" frecce="-38,0,43,0,z;0,-38,0,38,y" punti="20,0,P_i;30,0,P_e" riferimento=0 titolo="Puntos en las superficies interior y exterior del tubo circular"}

En la superficie interior la magnitud es dos tercios del valor exterior porque el radio interior es dos tercios del radio exterior. El orificio reduce la rigidez torsional en comparación con un eje sólido. La reducción se obtiene restando la contribución de cuarta potencia del radio interior, porque el material más alejado del eje contribuye más a transmitir el par.
:::

## Secciones cerradas de pared delgada

::::teorema{#bredt titolo="Fórmula de Bredt para una celda cerrada"}
Una pared delgada tiene un grosor $t(s)$ pequeño en comparación con las dimensiones de la sección transversal. La coordenada $s$ mide la distancia a lo largo de la línea central de la pared, y $A_m$ es el área encerrada por esa línea. Para la torsión pura de una sola celda cerrada de material homogéneo, el flujo $q_t$ de cizallamiento y la constante $J_t$ de torsión son:

$$
q_t=\frac{M_t}{2A_m},
\qquad
\overline{\tau}_t(s)=\frac{q_t}{t(s)},
\qquad
J_t=\frac{4A_m^2}{\displaystyle\oint\frac{\mathrm ds}{t(s)}}.
$$

:::dimostrazione
El equilibrio longitudinal de un elemento de pared sin fuerzas de cortante externas requiere que los flujos en secciones adyacentes del contorno sean iguales. $q_t$ es constante. La fuerza elemental de magnitud $q_t\,\mathrm ds$ es tangente a la línea central de la pared. Su momento respecto a $x$ es $q_t(y\,\mathrm dz-z\,\mathrm dy)$. La integración alrededor del contorno orientado da una integral geométrica igual a $2A_m$. Se tiene $M_t=2A_m q_t$.

La energía elástica por unidad de longitud es $\oint\dfrac{q_t^2}{2Gt(s)}\,\mathrm ds$, dado que la tensión tangencial promedio es $\dfrac{q_t}{t(s)}$ y el elemento de área es $t(s)\,\mathrm ds$. Al sustituir el flujo cortante que se acaba de hallar y comparar con $\dfrac{M_t^2}{2GJ_t}$, se obtiene la constante de torsión.
:::
::::

:::esempio{titolo="Paredes de diferentes espesores"}
Para una celda con una línea central rectangular de los lados $80\,\mathrm{mm}$ y $60\,\mathrm{mm}$, el área cerrada es $4\,800\,\mathrm{mm^2}$. Si el par es $480\,\mathrm{N\,m}$, el flujo de cizallamiento es $50\,\mathrm{N/mm}$. Las paredes verticales de espesor $2\,\mathrm{mm}$ tienen una tensión tangencial media $25\,\mathrm{MPa}$. Las paredes horizontales de espesor $4\,\mathrm{mm}$ tienen una tensión $12{,}5\,\mathrm{MPa}$. La diferencia se deduce del espesor local, mientras que el flujo de cizallamiento es el mismo.

::struttura{poligoni="-41,-32 41,-32 41,32 -41,32" fori="-39,-28 39,-28 39,28 -39,28" tratteggi="-40,-30 40,-30 40,30 -40,30 -40,-30" frecce="-52,0,52,0,z;0,-40,0,40,y" quote="-40 -30,40 -30,80 mm,7;40 -30,40 30,60 mm,23" riferimento=0 titolo="Celda cerrada con dimensiones medidas a lo largo de la línea central de la pared discontinua"}

Calcular la integral $\oint\dfrac{\mathrm ds}{t(s)}$ sumando la longitud de cada pared dividida por su espesor. En el ejemplo esto da $\dfrac{2\cdot80}{4}+\dfrac{2\cdot60}{2}=100$, por tanto, $J_t=921\,600\,\mathrm{mm^4}$. Para una sección multicelular, introduzca un flujo de cizallamiento circulante en cada celda y requiera igual torsión por unidad de longitud.
:::

## Secciones abiertas de pared delgada

:::teorema{#torsione-aperta titolo="Constante de torsión de una sección abierta"}
Una sección de pared delgada abierta puede ser aproximada por tiras de longitud $b_i$ de línea central y espesor $t_i$, con $t_i$ pequeñas con relación a $b_i$. Para una torsión uniforme con alabeo libre, la constante de torsión de la sección es

$$
J_t\simeq\sum_i\frac{b_i t_i^3}{3}.
$$

El **alabeo** es el desplazamiento longitudinal que hace que la sección transversal deformada salga de su plano. En una tira delgada, alejada de los bordes cortos y de las uniones, la magnitud de la tensión tangencial aumenta con la distancia $|n|$ desde la línea central de la pared. El modelo da $|\tau(n)|\simeq2G|\vartheta'||n|$. En las dos caras de la pared, las tensiones tangenciales apuntan en direcciones opuestas, y la magnitud máxima es $G|\vartheta'|t_i=\dfrac{|M_t|t_i}{J_t}$.

Para obtener $J_t$, integrar la densidad de energía elástica $\dfrac{\tau^2}{2G}$ a través del espesor. La tira contribuye $\dfrac{G\vartheta'^2 b_i t_i^3}{6}$ por unidad de longitud. Sumar las contribuciones da $\dfrac{GJ_t\vartheta'^2}{2}$. La rigidez torsional crece por tanto con el cubo del espesor. Una pared muy delgada contribuye poco, incluso cuando su línea central es larga.
:::

:::esempio{titolo="Una celda cerrada y la misma sección con una ranura"}
Considérese un rectángulo cerrado con lados $80\,\mathrm{mm}$ y $60\,\mathrm{mm}$ de línea central y un grosor uniforme $2\,\mathrm{mm}$. El perímetro de la línea central es $280\,\mathrm{mm}$, y la fórmula de Bredt da $J_t\simeq658\,286\,\mathrm{mm^4}$. Ahora introduzca una ranura longitudinal estrecha que rompa la continuidad de una pared. La longitud total de la tira permanece aproximadamente $280\,\mathrm{mm}$, y la fórmula de sección abierta da $J_t\simeq747\,\mathrm{mm^4}$.

::struttura{linee="-40,-30 40,-30 40,30 5,30;-5,30 -40,30 -40,-30" frecce="-49,0,49,0,z;0,-39,0,39,y" etichette="28,42,corte longitudinal" riferimento=0 titolo="Línea central de la pared de la sección abierta por una hendidura longitudinal"}

La relación de las dos constantes es aproximadamente $882$. Para el mismo par y material, la torsión por unidad de longitud es inversamente proporcional a $J_t$, y, por tanto, la sección abierta se retuerce más por el mismo factor en el modelo. Esta comparación explica por qué las secciones de peso similar pueden diferir en gran medida en rigidez torsional. Cerca de un empotramiento que impida el alabeo pueden aparecer tensiones longitudinales adicionales. Las fórmulas de torsión uniforme se aplican en regiones donde este efecto es insignificante.
:::

## Combinación de tensiones en un punto

:::teorema{#von-mises-flessione-torsione titolo="Tensión de von Mises para una componente normal y dos tangenciales"}
Dado que el problema elástico es lineal, las tensiones debidas a fuerzas internas individuales y momentos añaden componente por componente. Para un estado con solo $\sigma_x$, $\tau_{xy}$ y $\tau_{xz}$ distintos de cero, la tensión equivalente de von Mises es

$$
\sigma_{\mathrm{eq}}=
\sqrt{\sigma_x^2+3(\tau_{xy}^2+\tau_{xz}^2)}.
$$

Las dos componentes de cizallamiento forman un vector en el plano de la sección transversal. Girar los ejes alrededor de $x$ puede alinear un eje con ese vector y reducir el otro componente a cero. La magnitud del vector es $\sqrt{\tau_{xy}^2+\tau_{xz}^2}$, y el criterio de von Mises es invariante bajo la rotación del eje. Esto da la fórmula de tensión plana con un solo componente de cizallamiento equivalente.

Sumar las tensiones **en el mismo punto**. Cuando una viga lleva tanto cortante vertical como par, la contribución torsional puede actuar con o contra la contribución de cortante transversal, dependiendo del punto. Sumar los componentes firmados primero, luego calcule la tensión equivalente.
:::

:::esempio{titolo="Flexión y cortante en un rectángulo"}
En un rectángulo bajo flexión y cortante vertical solamente, la tensión de flexión tiene su mayor magnitud en las fibras extremas, donde la tensión tangencial de Jourawski se anula. En el centroide la tensión normal se anula y la tensión tangencial alcanza su máximo. Supongamos que las tensiones extremas de la fibra son $\pm30\,\mathrm{MPa}$ y la tensión tangencial máxima es $12\,\mathrm{MPa}$. En las fibras extremas, la tensión equivalente es $30\,\mathrm{MPa}$. En el centro de la ciudad es $12\sqrt3\,\mathrm{MPa}$.

El ajuste $\eta=\dfrac{2y}{h}$ da la tensión equivalente al cuadrado como $900\eta^2+432(1-\eta^2)^2$ en $\mathrm{MPa^2}$. $432+36\eta^2+432\eta^4$. El tiempo de respuesta. Dado que todos los coeficientes no constantes son positivos, la expresión aumenta en $|\eta|$ y alcanza su máximo en las fibras extremas. La combinación de la tensión normal máxima y la tensión tangencial máxima en un punto daría en cambio $\sqrt{1\,332}\,\mathrm{MPa}$, un valor nunca alcanzado en esta sección.
:::
