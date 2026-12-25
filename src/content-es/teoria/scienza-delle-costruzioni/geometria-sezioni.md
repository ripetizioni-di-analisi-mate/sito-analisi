---
titolo: "Propiedades geométricas de las secciones transversales"
sommario: "Área, centroide, momentos de inercia de área y módulos resistentes de secciones macizas y huecas."
---

## Área y momentos estáticos de área

:::definizione{#momenti-statici titolo="Momentos estáticos de área"}
Cortar una viga con un plano perpendicular a su eje longitudinal $x$. La parte del plano ocupada por el material es la **sección transversal** $A$. En este capítulo las coordenadas en el plano de la sección transversal son $(z,y)$, con $z$ apuntando hacia la derecha y $y$ hacia arriba en las figuras. El elemento $dA$ representa un área infinitesimal. Si las coordenadas se miden en milímetros, su unidad es el milímetro cuadrado.

Para sumar las distancias firmadas de todos los elementos de área desde un eje, pondera cada distancia por el área de su elemento. Al integrar sobre la sección transversal se obtienen los **momentos estáticos de área**.

$$
A=\int_A dA,
\qquad
S_z=\int_A y\,dA,
\qquad
S_y=\int_A z\,dA.
$$

El momento respecto a $z$ utiliza la coordenada vertical $y$, dado que esta es la distancia firmada desde el eje horizontal. El momento respecto a $y$ usa la coordenada horizontal $z$. Las áreas en lados opuestos de un eje contribuyen con signos opuestos. Un resultado cero significa que las contribuciones positivas y negativas se cancelan. Los primeros momentos de área se miden en $\mathrm{mm^3}$.
:::

:::esempio{titolo="Momento estático de área respecto a un borde"}
Un rectángulo tiene una anchura $40\,\mathrm{mm}$ y una altura $60\,\mathrm{mm}$. El eje $z$ coincide con su borde inferior. A la altura $y$, una tira horizontal de espesor $dy$ tiene un área $40\,dy$. Por tanto

$$
S_z=\int_0^{60}40y\,dy
=40\,\frac{60^2}{2}\,\mathrm{mm^3}
=72\,000\,\mathrm{mm^3}.
$$

::struttura{riferimento=0 poligoni="0,0 40,0 40,60 0,60" linee="0,31 40,31;0,35 40,35" frecce="0,0,54,0,z;0,0,0,72,y" quote="0 60,40 60,40 mm,-8;40 0,40 60,60 mm,9" titolo="Una franja horizontal en el rectángulo"}

Si el origen se mueve hacia arriba por $30\,\mathrm{mm}$, la coordenada de la tira se convierte en $y-30\,\mathrm{mm}$. Dado que el área es $2\,400\,\mathrm{mm^2}$, el primer momento respecto al nuevo eje es $72\,000-30\cdot2\,400=0$, en $\mathrm{mm^3}$. La sección transversal es la misma. Solo ha cambiado la posición del eje de referencia.
:::

:::esempio{titolo="Momento estático de la parte superior únicamente"}
Consideremos un rectángulo de anchura $20\,\mathrm{mm}$ y altura $100\,\mathrm{mm}$ centrado en el origen. El primer momento de toda la sección transversal respecto a $z$ es cero. Si la integración se limita a $y\geq30\,\mathrm{mm}$, la porción tiene el área $20\cdot20=400\,\mathrm{mm^2}$ y la altura media $40\,\mathrm{mm}$. Su primer momento es $16\,000\,\mathrm{mm^3}$. En el capítulo sobre el problema de Saint-Venant, la fórmula de corte Jourawski utiliza precisamente este primer momento de área en un lado de un corte.

::struttura{riferimento=0 poligoni="-10,30 10,30 10,50 -10,50" linee="-10,-50 10,-50 10,50 -10,50 -10,-50" frecce="0,0,22,0,z;0,0,0,64,y" quote="-10 0,-10 30,30 mm,-8;10 -50,10 50,100 mm,22" titolo="El área sombreada es la porción utilizada para calcular el primer momento"}
:::

:::esempio{titolo="Alas y alma de un perfil laminado"}
El alma separa las dos alas. En la sección idealizada, las alas se encuentran lejos del eje centroide paralelo a ellas. El cuadrado de esta distancia entra en el cálculo del segundo momento de área alrededor de ese eje.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/profilo-h.webp" alt="Vista frontal de un perfil de acero en H con dos alas y un alma central" width="1211" height="1024" loading="lazy" decoding="async"><figcaption>Alas y alma de un perfil laminado. Fotografía redimensionada de <a href="https://commons.wikimedia.org/wiki/File:Balk6.jpg">Anders Lagerås</a>, <a href="https://creativecommons.org/licenses/by-sa/2.5/">CC BY-SA 2.5</a>.</figcaption></figure>
:::

## Centroide y simetría

:::definizione{#coordinate-baricentro titolo="Coordenadas del centroide"}
El **centroide** $G$ es el punto cuyas coordenadas son las medias ponderadas por área de las coordenadas de todos los puntos en la sección transversal. Para una sección de área positiva,

$$
z_G=\frac{S_y}{A},
\qquad
y_G=\frac{S_z}{A}.
$$

Esta definición describe la distribución geométrica del material. Si el cuerpo tiene densidad uniforme, el centroide de su sección transversal coincide con el centro de masa de la lámina correspondiente. Si la sección consta de varios materiales, los promedios ponderados en masa y por área pueden diferir.

El primer momento respecto a un eje paralelo a $z$ y que pasa a través de $G$ es cero, porque $\int_A(y-y_G)\,dA=S_z-Ay_G=0$. El mismo razonamiento se aplica al eje paralelo a $y$. Esta propiedad proporciona una manera de comprobar las coordenadas centroides utilizando los primeros momentos de las partes individuales.
:::

:::osservazione{#simmetria-sezioni titolo="El centroide se encuentra en un eje de simetría"}
Si la reflexión sobre una línea deja la sección transversal sin cambios, cada elemento de área en un lado tiene una contraparte idéntica a la misma distancia en el otro lado. Sus primeros momentos sobre la línea se cancelan en pares. El centroide se encuentra en la línea de simetría. Dos líneas de intersección distintas de simetría determinan ambas coordenadas de $G$.

En una sección en T con un ala centrada, el eje vertical es una línea de simetría y, por tanto, fija la coordenada horizontal. La coordenada vertical depende de las áreas del alma y el ala y las alturas de sus centroides. En un anillo concéntrico, cada diámetro pasa a través del centro. El centro es por tanto, el centroide del anillo aunque se encuentre en el agujero.

::struttura{riferimento=0 cerchi="0,0,30;0,0,17,foro" frecce="0,0,42,0,z;0,0,0,42,y" punti="0,0,G,baricentro" titolo="El centroide del anillo coincide con el centro del agujero"}
:::

## Sumar y restar áreas

::::teorema{#baricentro titolo="Centroide de una sección compuesta"}
Sea $A$ una sección ensamblada a partir de partes elementales cuyas áreas y centrosides son conocidos. Las piezas sólidas pueden compartir límites. Si se superponen sobre una región de área positiva, resta la intersección que se ha contado dos veces. Si $A_i$ es el área firmada de la parte $i$ y $(z_i,y_i)$ son sus coordenadas centroides, entonces

$$
A=\sum_i A_i,
\qquad
z_G=\frac{\sum_i A_i z_i}{\sum_i A_i},
\qquad
y_G=\frac{\sum_i A_i y_i}{\sum_i A_i}.
$$

Usar un área negativa para un agujero que se encuentra completamente dentro del límite exterior. Las coordenadas del centro del agujero conservan sus propios signos. El signo de la zona representa la eliminación de la región, mientras que los signos de las coordenadas especifican su posición en relación con el origen.

:::dimostrazione
Calcular el área y el primer momento por separado. Sumar las integrales de $1$ sobre las partes sólidas y restar las partes eliminadas. Las integrales de $y$ se suman o restan por la misma razón. Para cada parte, el primer momento es igual a su área por su altura media. $S_z=\sum_i A_i y_i$. Dividiendo por el área neta $\sum_i A_i$ da $y_G$. La integración $z$ da la expresión para $z_G$.
:::
::::

:::esempio{titolo="Alma y ala de una sección en T"}
Una banda de anchura $20\,\mathrm{mm}$ y altura $80\,\mathrm{mm}$ soporta un ala centrada de anchura $100\,\mathrm{mm}$ y grosor $20\,\mathrm{mm}$. Coloca el origen en la base del alma. Las áreas del alma y del ala son $1\,600$ y $2\,000\,\mathrm{mm^2}$, respectivamente. Sus alturas centroides son $40$ y $90\,\mathrm{mm}$. Por tanto

$$
y_G=\frac{1\,600\cdot40+2\,000\cdot90}{3\,600}\,\mathrm{mm}
=\frac{610}{9}\,\mathrm{mm}\simeq67{,}78\,\mathrm{mm}.
$$

El resultado se encuentra entre $40$ y $90\,\mathrm{mm}$ y está más cerca del centroide del ala, que tiene el área más grande. Simetría, $z_G=0$.

::struttura{riferimento=0 poligoni="-10,0 10,0 10,80 50,80 50,100 -50,100 -50,80 -10,80" tratteggi="-10,80 10,80" punti="0,40,G_a,centro;0,90,G_b,centro;0,67.778,G,baricentro" frecce="0,0,64,0,z;0,0,0,113,y" quote="-50 100,50 100,100 mm,-23;10 0,10 80,80 mm,11" titolo="Centroides del alma, ala y sección completa"}
:::

:::esempio{titolo="Orificio por debajo del centro de la sección maciza"}
Un rectángulo que mide $80\times60\,\mathrm{mm}$ contiene un agujero cuadrado del lado $20\,\mathrm{mm}$ centrado en $(30,20)\,\mathrm{mm}$. El origen está en la esquina inferior izquierda. El centroide del rectángulo sólido está en la altura $30\,\mathrm{mm}$, y su área es $4\,800\,\mathrm{mm^2}$. El agujero elimina un área de $400\,\mathrm{mm^2}$ en la altura $20\,\mathrm{mm}$. Esto da

$$
y_G=\frac{4\,800\cdot30-400\cdot20}{4\,800-400}\,\mathrm{mm}
=\frac{340}{11}\,\mathrm{mm}.
$$

Para establecer la dirección del desplazamiento, utilice el centro del rectángulo externo como referencia. En relación con este punto, el área eliminada por el agujero tenía una altura negativa. Restar su contribución negativa le da al área restante un primer momento positivo. Su centroide se encuentra por encima del centro del rectángulo exterior.

::struttura{riferimento=0 poligoni="0,0 80,0 80,60 0,60" fori="20,10 40,10 40,30 20,30" punti="30,20,C,centro;40.909,30.909,G,baricentro" frecce="0,0,95,0,z;0,0,0,71,y" quote="0 60,80 60,80 mm,-8;80 0,80 60,60 mm,9" titolo="El área eliminada se encuentra debajo del centro geométrico del límite exterior"}
:::

## Momentos de inercia de área

:::definizione{#momenti-inerzia titolo="Momento de inercia de área respecto a un eje"}
El **segundo momento de área** alrededor de un eje pondera cada elemento de área por el cuadrado de su distancia desde ese eje. Para los dos ejes de coordenadas,

$$
I_z=\int_A y^2\,dA,
\qquad
I_y=\int_A z^2\,dA.
$$

Debido a que la distancia es cuadrada, las partes a distancias iguales en lados opuestos contribuyen igualmente. Así, el primer momento respecto a un eje centroidal es cero, mientras que el segundo momento es positivo. Su unidad es $\mathrm{mm^4}$, dado que cada contribución es una distancia cuadrada por un área.

Para la misma área, mover el material más lejos del eje aumenta su contribución al segundo momento. En una sección en I, ambas alas se encuentran a cierta distancia del eje centroide horizontal. Sus contribuciones a $I_z$ dependen por tanto de la distancia entre cada centroide de ala y el eje de toda la sección. Esto también explica por qué girar un rectángulo a través de $90^\circ$ puede cambiar sustancialmente su segundo momento respecto a un eje fijo.
:::

::::teorema{#inerzia-rettangolo titolo="Momentos de inercia de un rectángulo respecto a sus ejes centroidales"}
Para un rectángulo con el lado $b$ paralelo al $z$ y el lado $h$ paralelo al $y$, los segundos momentos respecto a los dos ejes a través de su centro son

$$
I_z=\frac{bh^3}{12},
\qquad
I_y=\frac{hb^3}{12}.
$$

La dimensión al cubo es perpendicular al eje sobre el cual se calcula el momento. Si $h$ es dos veces $b$, entonces $I_z$ es cuatro veces $I_y$.

:::dimostrazione
Dividir el rectángulo en tiras horizontales de área $b\,dy$ entre las alturas $-\dfrac h2$ y $\dfrac h2$. Dado que $y^2$ es par, ambas mitades contribuyen igualmente. Por tanto

$$
I_z=2b\int_0^{h/2} y^2\,dy
=2b\,\frac{\left(\frac h2\right)^3}{3}
=\frac{bh^3}{12}.
$$

Tiras verticales de área $h\,dz$ y un ancho medio de $\dfrac b2$ dan la segunda fórmula.
:::
::::


:::esempio{titolo="Distribución del material en una sección en I"}
Una sección en I tiene una profundidad total de $100\,\mathrm{mm}$. Ambas alas son $60\,\mathrm{mm}$ anchas y $10\,\mathrm{mm}$ gruesas. El alma es de $12\,\mathrm{mm}$ de espesor y tiene una profundidad clara de $80\,\mathrm{mm}$. Por doble simetría, $G$ se encuentra en la intersección de las líneas centrales horizontales y verticales. La sección puede formarse a partir de un rectángulo que mide $60\times100\,\mathrm{mm}$ restando dos regiones rectangulares de anchura $24\,\mathrm{mm}$ y altura $80\,\mathrm{mm}$. Dado que ambas regiones eliminadas están centradas en la altura cero, sus segundos momentos respecto a sus propias líneas centrales horizontales son suficientes para el cálculo sobre el eje horizontal.

$$
I_z=\frac{60\cdot100^3-2\cdot24\cdot80^3}{12}\,\mathrm{mm^4}
=2\,952\,000\,\mathrm{mm^4}.
$$

Para el eje vertical es más fácil agregar los segundos momentos de las tres partes sólidas. El alma y ambas alas están centradas en la misma línea central vertical. Las dos alas pueden ser tratadas como rectángulos idénticos alrededor de sus ejes centroidales, aunque sus centroides estén a diferentes alturas. Esto da

$$
I_y=\frac{80\cdot12^3+2\cdot10\cdot60^3}{12}\,\mathrm{mm^4}
=371\,520\,\mathrm{mm^4}.
$$

::struttura{riferimento=0 poligoni="-30,-50 30,-50 30,-40 6,-40 6,40 30,40 30,50 -30,50 -30,40 -6,40 -6,-40 -30,-40" frecce="0,0,46,0,z;0,0,0,64,y" quote="-30 50,30 50,60 mm,-23;30 -50,30 50,100 mm,28;-6 -40,-6 40,80 mm,-34" titolo="Una sección en I con alas iguales y una alma centrada"}

Las posiciones de las alas con respecto a cada eje explican la diferencia entre los dos segundos momentos. respecto a $z$, las alas están lejos verticalmente y contribuyen sustancialmente además del alma. respecto a $y$, el espesor vertical de las alas aparece como un factor lineal, y todal alma se concentra cerca de la línea central. En comparación con el rectángulo exterior sólido, el material se ha eliminado a lo largo de toda la profundidad del alma y en gran parte del ancho. La relación de área eliminada al segundo momento eliminado depende por tanto de la elección del eje.

En el método de resta, los dos huecos tienen una anchura combinada de $48\,\mathrm{mm}$. En el método de adición, el alma tiene una anchura $12\,\mathrm{mm}$. Su suma da la anchura exterior de $60\,\mathrm{mm}$, confirmando que las tres porciones representan la anchura total en la línea central horizontal. Esta comprobación geométrica evita que el espesor del alma se utilice en el término para el vacío.
:::

## Traslado a un eje paralelo

::::teorema{#steiner titolo="Teorema del eje paralelo"}
Sea $z_G$ el eje horizontal a través del centroide $G$ de una sección. Un eje $z$ paralelo a $z_G$ se encuentra a una distancia $d$. El segundo momento de área alrededor de $z$ es

$$
I_z=I_{z,G}+Ad^2,
$$

donde $I_{z,G}$ es el segundo momento respecto a $z_G$. La misma fórmula se aplica a cualquier otro par de ejes paralelos. Para una dirección dada, el segundo momento es el más pequeño alrededor del eje a través del centroide. Cualquier desplazamiento paralelo añade la contribución positiva $Ad^2$.

:::dimostrazione
Mide la altura $\eta$ de cada elemento desde el eje centroide. Sea $d$ el desplazamiento con signo desde $z$ hasta el eje centroide. La altura relativa a $z$ es $y=\eta+d$. Expandir el cuadrado en la integral da

$$
\begin{aligned}
I_z
&=\int_A \eta^2\,dA+2d\int_A \eta\,dA+d^2\int_A dA\\[6pt]
&=I_{z,G}+Ad^2.
\end{aligned}
$$

La integral de $\eta$ es el primer momento respecto al eje centroide y es cero. La dirección del cambio aparece solo en este término lineal que se anula. El cuadrado de la distancia permanece.
:::
::::

:::esempio{titolo="Momento de inercia de un rectángulo respecto a un borde"}
Un rectángulo de anchura $30\,\mathrm{mm}$ y altura $40\,\mathrm{mm}$ tiene un área $1\,200\,\mathrm{mm^2}$. Su segundo momento respecto a su eje centroide horizontal es $160\,000\,\mathrm{mm^4}$. El borde inferior está a una distancia $20\,\mathrm{mm}$ de este eje. Así pues

$$
I_z=160\,000+1\,200\cdot20^2
=640\,000\,\mathrm{mm^4}.
$$

La integración directa sobre el rectángulo da $30\displaystyle\int_0^{40}y^2\,dy=640\,000$, en $\mathrm{mm^4}$. Los dos cálculos utilizan la misma geometría con diferentes referencias. El primero transfiere el segundo momento centroidal a un eje paralelo. El segundo mide todas las alturas desde el borde inferior.

::struttura{riferimento=0 poligoni="0,0 30,0 30,40 0,40" tratteggi="-7,20 41,20" etichette="46,20,z_G" frecce="0,0,49,0,z;0,0,0,52,y" quote="30 0,30 20,20 mm,10" titolo="Eje a lo largo del borde inferior y eje centroidal paralelo"}
:::

:::osservazione{titolo="Transferir las contribuciones de una sección hueca"}
Para una sección compuesta, todas las contribuciones deben referirse a un eje común. Transfiere cada segundo momento centroidal a ese eje, luego agrega las contribuciones de las partes sólidas y resta las de las partes eliminadas. Para un agujero excéntrico de área positiva $A_f$ cuyo centroide está a una distancia $d_f$ del eje común, resta $I_{z,f,G}+A_f d_f^2$. Si el agujero está centrado en el eje, la distancia $d_f$ es cero, dejando solo el término centroidal. Este cálculo distingue el efecto de la forma del agujero de la de su posición.
:::

## Producto de inercia

:::definizione{#prodotto-inerzia titolo="Producto de inercia y signos en los cuatro cuadrantes"}
El cálculo de segundos momentos sobre ejes inclinados también requiere productos de las dos coordenadas. El **producto de la inercia** es

$$
I_{yz}=\int_A yz\,dA.
$$

Según la convención utilizada aquí, el producto es positivo si los cuadrantes donde $y$ y $z$ tienen el mismo signo contribuyen más. Es negativo si los cuadrantes en los que difieren sus signos contribuyen más. Su unidad es $\mathrm{mm^4}$.

Si la sección transversal es simétrica alrededor del eje $y$, cada punto $(z,y)$ tiene una contraparte $(-z,y)$ con el mismo elemento de área. Las dos porciones contribuyen con productos de signos opuestos. $I_{yz}=0$. Lo mismo vale para la simetría de alrededor de $z$. En ambos casos, elija los ejes centroidales a lo largo del eje de simetría y perpendiculares a él.
:::

::::teorema{#trasporto-prodotto titolo="Transferir el producto de inercia a ejes paralelos"}
Sea $G=(z_G,y_G)$ el centroide de la sección en el sistema de coordenadas dado. Si $I_{yz,G}$ denota el producto de inercia alrededor de ejes paralelos a través de $G$, entonces

$$
I_{yz}=I_{yz,G}+Ay_Gz_G.
$$

El término de transferencia depende del cuadrante que contiene $G$. Para una sección compuesta, aplique la fórmula por separado a cada parte, midiendo todas las coordenadas centroides en el mismo pórtico.

:::dimostrazione
Escribir $y=\eta+y_G$ y $z=\zeta+z_G$, donde $\eta$ y $\zeta$ son coordenadas centroidales. Su producto contiene cuatro términos. La integración $\eta\zeta$ da $I_{yz,G}$. Los términos $z_G\eta$ y $y_G\zeta$ tienen cero integrales porque los medios de $\eta$ y $\zeta$ sobre la sección son cero. El término constante $y_Gz_G$ da $Ay_Gz_G$.
:::
::::

:::esempio{titolo="Signo del producto de inercia de una sección angular"}
Un ángulo de pata igual tiene una longitud de pata exterior de $60\,\mathrm{mm}$ y un grosor $10\,\mathrm{mm}$. Dividir en un rectángulo horizontal y la porción vertical encima de él. En relación con $G$, el centroide del primer rectángulo se encuentra a la derecha y por debajo, y el del segundo se encuentra a la izquierda y por encima. Cada rectángulo tiene un producto de inercia centroidal cero. Por tanto, ambos términos de transferencia son negativos. Para ejes centroidales paralelos a las patas, el producto de inercia del ángulo es negativo.

::struttura{riferimento=0 poligoni="0,0 60,0 60,10 10,10 10,60 0,60" tratteggi="0,10 10,10" punti="30,5,G_a,centro;5,35,G_b,centro;18.636,18.636,G,baricentro" frecce="18.636,18.636,74,18.636,z_G;18.636,18.636,18.636,71,y_G" titolo="Centroides de las dos partes en cuadrantes con un producto de coordenadas negativas"}
:::

## Rotación y ejes principales

::::teorema{#rotazione-assi titolo="Momento de inercia de área respecto a un eje girado"}
Considerar un sistema de coordenadas centroidales en el plano $(z,y)$. El eje $z^\prime$ se obtiene girando $z$ hacia $y$ a través de un ángulo $\theta$. Las coordenadas del punto en el nuevo sistema son $y^\prime=y\cos\theta-z\sin\theta$ y $z^\prime=z\cos\theta+y\sin\theta$. El segundo momento, alrededor de $z^\prime$

$$
I_{z^\prime}
=I_z\cos^2\theta+I_y\sin^2\theta
-2I_{yz}\sin\theta\cos\theta.
$$

La fórmula da $I_z$ para $\theta=0$ y $I_y$ para $\theta=90^\circ$. El signo del término cruzado depende tanto de la dirección de rotación como de la convención de signos para $I_{yz}$.

:::dimostrazione
La distancia firmada desde $z^\prime$ es la coordenada $y^\prime$. Cuadrados su expresión e integración, los términos en $y^2$ y $z^2$ dan los momentos $I_z$ y $I_y$. El doble del producto de $y\cos\theta$ y $-z\sin\theta$ da la contribución $-2I_{yz}\sin\theta\cos\theta$. El mismo procedimiento, integrando $y^\prime z^\prime$, da

$$
I_{y^\prime z^\prime}
=I_{yz}\cos(2\theta)
+\frac{I_z-I_y}{2}\sin(2\theta).
$$
:::
::::

:::esempio{titolo="Rotación en el plano de un rectángulo"}
Para un rectángulo de anchura $80\,\mathrm{mm}$ y altura $40\,\mathrm{mm}$, la simetría hace que el producto de inercia sea cero. Dado que $I_y=4I_z$, una rotación de $30^\circ$ desde $z$ hacia $y$ da $I_{z^\prime}=\dfrac34 I_z+\dfrac14 I_y=\dfrac74 I_z$. El resultado está más cerca del segundo momento respecto al eje horizontal porque el coseno cuadrado pondera la contribución de ese eje en tres cuartas partes.

::struttura{riferimento=0 poligoni="-40,-20 40,-20 40,20 -40,20" frecce="0,0,57,0,z;0,0,0,34,y;0,0,48,27.713,z′" quote="-40 -20,40 -20,80 mm,8;40 -20,40 20,40 mm,26" titolo="Rectángulo con un eje inclinado de 30° a z"}
:::

::::teorema{#assi-principali titolo="Ejes principales y momentos principales de inercia de área"}
Los **ejes principales** son ejes centroidales ortogonales para los cuales el producto de la inercia se anula. Los segundos momentos sobre estos dos ejes son el máximo y el mínimo sobre todos los ejes centroidales. Sus valores son

$$
I_{\max,\min}=\frac{I_y+I_z}{2}
\pm\sqrt{\left(\frac{I_y-I_z}{2}\right)^2+I_{yz}^2}.
$$

Para encontrar las direcciones, resuelve $I_{y^\prime z^\prime}=0$ y sustituye el ángulo en la expresión por $I_{z^\prime}$ para determinar qué valor da. Si es $I_y=I_z$ y $I_{yz}=0$, cada par de ejes centroidales ortogonales es principal.

:::dimostrazione
Reescribe la fórmula de rotación en términos de ángulos dobles. La parte variable es una combinación del seno y el coseno de $2\theta$,

$$
I_{z^\prime}-\frac{I_y+I_z}{2}
=\frac{I_z-I_y}{2}\cos(2\theta)-I_{yz}\sin(2\theta).
$$

El máximo de esta combinación es la raíz cuadrada de la suma de los coeficientes al cuadrado. Su mínimo es el negativo de ese valor. Si la raíz cuadrada es positiva, las dos direcciones difieren en $90^\circ$. Además, la derivada con respecto a $\theta$ es $-2I_{y^\prime z^\prime}$. El producto de la inercia se anula, por tanto, precisamente en las direcciones estacionarias.
:::
::::

## Momento polar y radios de giro

:::definizione{#momento-polare titolo="Momento polar de inercia"}
El **momento polar** $I_p$ alrededor del origen es la integral de la distancia al cuadrado desde el origen. Dado que esa distancia al cuadrado es $y^2+z^2$,

$$
I_p=\int_A(y^2+z^2)\,dA=I_y+I_z.
$$

Esta suma es invariante cuando los ejes giran alrededor del mismo origen. Para un anillo concéntrico con radio interior $r$ y radio exterior $R$, un anillo delgado de radio $\rho$ y grosor $d\rho$ tiene área $2\pi\rho\,d\rho$. Cada punto del anillo está a la misma distancia $\rho$ del centro. Se tiene

$$
I_p=2\pi\int_r^R\rho^3\,d\rho
=\frac{\pi}{2}(R^4-r^4).
$$

Dado que un anillo tiene el mismo segundo momento respecto a cada diámetro, $I_y=I_z=\dfrac{I_p}{2}$. Para las secciones circulares, el momento polar entra en el cálculo de torsión. Para otras formas, la constante de torsión debe obtenerse del modelo de torsión de Saint-Venant para esa sección transversal.
:::

:::definizione{#raggio-inerzia titolo="Radio de giro alrededor de un eje"}
El **radio de giro** $\rho_z$ es la distancia desde el eje en el que toda el área $A$ podría concentrarse para dar el mismo segundo momento $I_z$. La identidad $A\rho_z^2=I_z$ rinde

$$
\rho_z=\sqrt{\frac{I_z}{A}}.
$$

El resultado es una longitud. El área de una sección es la misma para ambos ejes principales, y, por tanto, el segundo momento más pequeño también corresponde al radio de giro más pequeño. Cuando las condiciones finales son las mismas en ambos planos de pandeo, esta es la primera dirección a examinar en el capítulo sobre estabilidad. Si las restricciones difieren, también se deben comparar las longitudes de pandeo efectivas en los dos planos.
:::

## Módulos resistentes en las fibras extremas y comprobación de unidades

:::definizione{#modulo-resistente titolo="Módulo resistente elástico"}
Sea $z_G$ un eje principal horizontal. Sea $c_{\mathrm{superior}}$ y $c_{\mathrm{inferior}}$ las distancias positivas de las fibras superior e inferior desde ese eje. Los dos **módulos de sección elástica** son

$$
W_{\mathrm{superior}}=\frac{I_z}{c_{\mathrm{superior}}},
\qquad
W_{\mathrm{inferior}}=\frac{I_z}{c_{\mathrm{inferior}}}.
$$

Si la sección es simétrica alrededor de $z_G$, las dos fibras extremas están igualmente distantes y sus módulos de sección son iguales. Para una sección asimétrica, la fibra más alejada tiene el módulo de sección más pequeño. La fórmula de flexión, discutida en el capítulo sobre el problema de Saint-Venant, utiliza el módulo de sección para la fibra en consideración. El módulo de sección se mide en $\mathrm{mm^3}$ porque es un segundo momento en $\mathrm{mm^4}$ dividido por una distancia en $\mathrm{mm}$.
:::

:::esempio{titolo="Distancias a las fibras extremas de una sección en T"}
Para la sección en T con la profundidad total $100\,\mathrm{mm}$ y la altura del centroide $\dfrac{610}{9}\,\mathrm{mm}$, las distancias son $c_{\mathrm{inferior}}=\dfrac{610}{9}\,\mathrm{mm}$ y $c_{\mathrm{superior}}=\dfrac{290}{9}\,\mathrm{mm}$. El mismo $I_z$ aparece en ambas proporciones. $\dfrac{W_{\mathrm{superior}}}{W_{\mathrm{inferior}}}=\dfrac{61}{29}$. Esta comparación puede hacerse tan pronto como se conozca $G$, antes de calcular el segundo momento.

::struttura{riferimento=0 poligoni="-10,0 10,0 10,80 50,80 50,100 -50,100 -50,80 -10,80" tratteggi="-54,67.778 54,67.778" punti="0,67.778,G,baricentro" frecce="0,0,68,0,z;0,0,0,114,y" quote="50 67.778,50 100,c_sup,13;50 0,50 67.778,c_inf,13" titolo="Diferentes distancias desde las fibras extremas hasta el eje centroidal"}
:::

:::osservazione{#scala-sezioni titolo="Similitud geométrica y conversión de unidades"}
Si todas las dimensiones lineales de una sección se multiplican por $\lambda>0$, su área se multiplica por $\lambda^2$. Cada primer momento se multiplica por $\lambda^3$ porque un área se pondera por una potencia de distancia. Cada segundo se multiplica por $\lambda^4$ porque la distancia es al cuadrado. El módulo de sección se multiplica por $\lambda^3$ y el radio de giro por $\lambda$. Estas leyes de escala se aplican cuando se comparan los ejes correspondientes en las dos geometrías.

Los mismos potencias rigen las conversiones unitarias. Dado que $1\,\mathrm{cm}=10\,\mathrm{mm}$, se sigue que $1\,\mathrm{cm^4}=10^4\,\mathrm{mm^4}$. Por ejemplo, $864\,\mathrm{cm^4}$ es equivalente a $8{,}64\cdot10^6\,\mathrm{mm^4}$. Si un área o longitud se va a utilizar con dimensiones en milímetros, conviértalo antes de aplicar el teorema del eje paralelo. Ambos términos en $I_{z,G}+Ad^2$ se expresarán entonces en las mismas unidades.
:::
