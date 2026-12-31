---
titolo: "Cinemática plana del sólido rígido y centro de rotación"
sommario: "Descripción de los desplazamientos infinitesimales de un sólido rígido plano y de una cadena de sólidos rígidos mediante centros de rotación absolutos y relativos, teoremas de las cadenas cinemáticas y diagramas de desplazamientos."
---

## Grados de libertad de un sólido rígido plano

:::definizione{#corpo-rigido-piano titolo="Sólido rígido plano"}
Un **cuerpo rígido plano** es un conjunto de puntos en el plano $xy$ cuyas distancias mutuas permanecen constantes bajo cualquier desplazamiento. Las vigas, columnas y placas de estructuras planas pueden modelarse como cuerpos rígidos cuando sus deformaciones son insignificantes en comparación con su desplazamiento total. Esta suposición se aplica a lo largo de este curso de estática. Los $x$ ejes apuntan horizontalmente hacia la derecha, los $y$ ejes verticalmente hacia arriba y los $z$ ejes hacia fuera de la página. Las rotaciones en sentido antihorario son positivas.
:::

:::definizione{#spostamento-rigido titolo="Desplazamiento de sólido rígido"}
Un desplazamiento mueve cada punto $P$ del cuerpo a la posición $P'$. El desplazamiento es **rígido** si hay un punto $O$ del cuerpo y un ángulo $\theta$ tal que, para cada punto $P$,
$$
P' = O' + R(\theta)\,(P - O) ,
\qquad
R(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix} .
$$
En otras palabras, el cuerpo se traslada con $O$ y gira a través del ángulo $\theta$ respecto a $O$. La matriz $R(\theta)$ representa la rotación alrededor del origen, como se discute en el capítulo sobre mapas lineales en Álgebra Lineal. Dado que $R(\theta)$ conserva longitudes, las distancias entre los puntos del cuerpo permanecen constantes. Cada desplazamiento que preserva la distancia que no voltea el cuerpo puede mostrarse que tiene esta forma. El vector $\vec{s}_P = P' - P$, con la componente horizontal $u_P$ y la componente vertical $v_P$, es el **desplazamiento** del punto $P$.
:::

:::definizione{#gradi-di-liberta titolo="Grados de libertad"}
Los **grados de libertad** de un sistema son los parámetros independientes que especifican sus desplazamientos. Un desplazamiento de cuerpo rígido plano está determinado por los componentes $u_O$ y $v_O$ del desplazamiento de un punto $O$ y por el ángulo de rotación. Así, un cuerpo rígido plano libre tiene **tres grados de libertad**, dos traslaciones y una rotación. Un sistema de $n$ cuerpos rígidos no conectados tiene $3n$ grados de libertad. Las restricciones como apoyos, rótulas y conexiones fijas imponen condiciones a los desplazamientos y reducen los grados de libertad. La clasificación de las restricciones y el recuento de las restricciones escalares se discuten en el capítulo sobre restricciones y análisis cinemático. Aquí consideramos solo cómo las restricciones afectan el centro de rotación.
:::

## Desplazamientos infinitesimales de un sólido rígido

Estudiamos estructuras que sufren desplazamientos pequeños en comparación con sus dimensiones. Para desplazamientos pequeños, las ecuaciones de desplazamiento de cuerpo rígido se vuelven lineales.

:::richiamo{titolo="Desarrollo de Taylor de primer orden"}
Para $\theta \to 0$, con el ángulo medido en radianes, $\sin\theta = \theta + o(\theta)$ y $\cos\theta = 1 + o(\theta)$. Véase el capítulo sobre cálculo diferencial y expansiones de Taylor en Análisis Matemático 1.
:::

:::richiamo{titolo="Producto vectorial con el vector unitario del eje z"}
Los vectores de unidad de coordenadas satisfacen $\hat{k} \times \hat{\imath} = \hat{\jmath}$ y $\hat{k} \times \hat{\jmath} = -\hat{\imath}$. Así, para un vector en el plano, $\hat{k} \times (a\,\hat{\imath} + b\,\hat{\jmath}) = -b\,\hat{\imath} + a\,\hat{\jmath}$ da que el vector girado en sentido antihorario a través de un ángulo recto. Vea el capítulo sobre vectores en el plano y en el espacio en Álgebra lineal.
:::

::::teorema{#spostamenti-infinitesimi titolo="Desplazamientos infinitesimales de un sólido rígido"}
Sea $O = (x_O, y_O)$ un punto del cuerpo con el desplazamiento $(u_O, v_O)$, y sea $\varphi$ la rotación del cuerpo. Descuidando términos de orden más altos que el primero en $\varphi$, el desplazamiento del punto $P = (x, y)$ es
$$
u = u_O - \varphi\,(y - y_O) ,
\qquad
v = v_O + \varphi\,(x - x_O) ,
$$
o, en forma de vector, $\vec{s}_P = \vec{s}_O + \varphi\,\hat{k} \times \overrightarrow{OP}$. Los desplazamientos de esta forma se llaman **desplazamientos infinitesimales de cuerpo rígido** (o movimientos instantáneos de cuerpo rígido). Son lineales en las coordenadas puntuales y en los tres parámetros $u_O$, $v_O$ y $\varphi$. La suma de dos desplazamientos infinitesimales de cuerpo rígido es, por tanto, otro de esos desplazamientos. Por ejemplo, si $O = (0, 0)$ tiene $u_O = 2\,\mathrm{mm}$ y $v_O = 0$ y el cuerpo gira a través de $\varphi = 0{,}001\,\mathrm{rad}$, entonces el punto $P = (3, 4)\,\mathrm{m}$ tiene $u = 2\,\mathrm{mm} - 0{,}001 \cdot 4\,\mathrm{m} = -2\,\mathrm{mm}$ y $v = 0{,}001 \cdot 3\,\mathrm{m} = 3\,\mathrm{mm}$.

:::dimostrazione
Escribir la definición de un desplazamiento rígido con $\theta = \varphi$ y resta $P$ de ambos lados. Dado que $O' = O + \vec{s}_O$, esto da
$$
\vec{s}_P = P' - P = \vec{s}_O + \big( R(\varphi) - I \big)(P - O) ,
\qquad
R(\varphi) - I = \begin{pmatrix} \cos\varphi - 1 & -\sin\varphi \\ \sin\varphi & \cos\varphi - 1 \end{pmatrix} .
$$
La expansión de Taylor da $\cos\varphi - 1 = o(\varphi)$ y $\sin\varphi = \varphi + o(\varphi)$, y, por tanto, a primer orden
$$
R(\varphi) - I = \begin{pmatrix} 0 & -\varphi \\ \varphi & 0 \end{pmatrix} .
$$
Multiplicar esta matriz por el vector $P - O$ con los componentes $x - x_O$ y $y - y_O$ da los componentes $-\varphi\,(y - y_O)$ y $\varphi\,(x - x_O)$. La adición $\vec{s}_O$ produce las fórmulas de dos componentes. Por la regla del producto vectorial recordada anteriormente, $\hat{k} \times \overrightarrow{OP}$ tiene precisamente los componentes $-(y - y_O)$ y $x - x_O$, que da la forma vectorial.
:::
::::

:::teorema{#proiezioni-uguali titolo="Desplazamientos de dos puntos a lo largo de la línea que los une"}
Bajo un desplazamiento infinitesimal del cuerpo rígido, dos puntos $P$ y $Q$ del cuerpo tienen componentes de desplazamiento iguales a lo largo de la línea $PQ$:
$$
(\vec{s}_P - \vec{s}_Q) \cdot \overrightarrow{QP} = 0 .
$$
Esto se deduce del teorema de los desplazamientos infinitesimales de cuerpo rígido con $O = Q$, dado que $\vec{s}_P - \vec{s}_Q = \varphi\,\hat{k} \times \overrightarrow{QP}$ es perpendicular a $\overrightarrow{QP}$. Es la forma infinitesimal de la condición de que la distancia de $P$ a $Q$ permanece constante. Así, todos los puntos de una viga horizontal tienen el mismo desplazamiento horizontal. Si un extremo tiene $u = 0$, toda la viga tiene $u = 0$.
:::

## Centro de rotación

Un desplazamiento de cuerpo rígido infinitesimal con $\varphi \neq 0$ es una rotación alrededor de un punto. Una vez que se conoce este punto, los desplazamientos de todos los demás puntos siguen directamente.

::::teorema{#centro-di-rotazione titolo="Existencia del centro de rotación"}
Consideremos un desplazamiento infinitesimal de cuerpo rígido con rotación $\varphi \neq 0$. Hay exactamente un punto $C$ en el plano con desplazamiento cero, llamado **centro de rotación**. Sus coordenadas son
$$
x_C = x_O - \frac{v_O}{\varphi} ,
\qquad
y_C = y_O + \frac{u_O}{\varphi} ,
$$
El desplazamiento de cada punto $P = (x, y)$ es
$$
u = -\varphi\,(y - y_C) ,
\qquad
v = \varphi\,(x - x_C) .
$$
El desplazamiento de $P$ es perpendicular al segmento $CP$, tiene magnitud $|\varphi|\,\overline{CP}$ y puntos en la dirección de rotación. El centro puede estar fuera del cuerpo porque las fórmulas de desplazamiento se aplican en todo el plano, como si el cuerpo estuviera extendido por una placa rígidamente unida a él.

:::dimostrazione
Un punto $(x, y)$ tiene desplazamiento cero si y solo si
$$
\begin{cases}
u_O - \varphi\,(y - y_O) = 0 \\
v_O + \varphi\,(x - x_O) = 0
\end{cases}
$$
Dado que $\varphi \neq 0$, la primera ecuación tiene la solución única $y = y_O + \dfrac{u_O}{\varphi}$ y la segunda la solución única $x = x_O - \dfrac{v_O}{\varphi}$. El punto $C$ así obtenido tiene un desplazamiento cero. Aplicando el teorema sobre los desplazamientos infinitesimales de cuerpo rígido con $C$ en lugar de $O$ da $\vec{s}_P = \varphi\,\hat{k} \times \overrightarrow{CP}$, lo que produce las fórmulas establecidas. El vector $\hat{k} \times \overrightarrow{CP}$ es $\overrightarrow{CP}$ girado en sentido antihorario en un ángulo recto, y, por tanto, es perpendicular a $CP$ y tiene la misma longitud.
:::
::::

:::esempio{titolo="Desplazamientos de una viga acodada"}
La viga curvada $ABD$ mostrada gira a través de $\varphi = 0{,}002\,\mathrm{rad}$ alrededor del centro $C = (1, 3)\,\mathrm{m}$. Las fórmulas de centro de rotación dan, en milímetros,
$$
\begin{aligned}
A = (0, 0) &: \quad u_A = -0{,}002 \cdot (0 - 3)\,\mathrm{m} = 6\,\mathrm{mm} , \quad v_A = 0{,}002 \cdot (0 - 1)\,\mathrm{m} = -2\,\mathrm{mm} \\[4pt]
B = (4, 0) &: \quad u_B = 6\,\mathrm{mm} , \quad v_B = 0{,}002 \cdot (4 - 1)\,\mathrm{m} = 6\,\mathrm{mm} \\[4pt]
D = (4, 2) &: \quad u_D = -0{,}002 \cdot (2 - 3)\,\mathrm{m} = 2\,\mathrm{mm} , \quad v_D = 6\,\mathrm{mm}
\end{aligned}
$$
Los puntos $A$ y $B$ tienen la misma coordenada vertical y, por tanto, la misma $u$. Los puntos $B$ y $D$ tienen la misma coordenada horizontal y, por tanto, la misma $v$. Como comprobación, $|\vec{s}_A| = \sqrt{6^2 + 2^2}\,\mathrm{mm} \approx 6{,}32\,\mathrm{mm}$ es igual a $\varphi\,\overline{CA} = 0{,}002 \cdot \sqrt{10}\,\mathrm{m} \approx 6{,}32\,\mathrm{mm}$.

::struttura{nodi="A,0,0;B,4,0;D,4,2" aste="A-B;B-D" punti="1,3,C,centro" linee="1,3 0,0;1,3 4,0;1,3 4,2" frecce="0,0,1.05,-0.35,s_A;4,0,4.9,0.9,s_B;4,2,4.3,2.9,s_D" tratteggi="0.36,-0.12 4.36,0.36 4.12,2.36" titolo="Los desplazamientos de $A$, $B$ y $D$ son perpendiculares a los tramos que los unen al centro $C$. El contorno de trazos muestra la configuración desplazada con desplazamientos exagerados"}

:::

:::definizione{#centro-improprio titolo="Traslación y centro en el infinito"}
Si es $\varphi = 0$, el desplazamiento infinitesimal del cuerpo rígido es una **traslación**. Todos los puntos tienen el mismo desplazamiento $(u_O, v_O)$, y si es distinto de cero, ningún punto es estacionario. Como $\varphi \to 0$ con $(u_O, v_O)$ fijo, el centro $C = O + \dfrac{1}{\varphi}(-v_O,\ u_O)$ retrocede hasta el infinito en la dirección del vector $(-v_O,\ u_O)$, que es perpendicular al desplazamiento. Por tanto, una traslación se describe como una rotación alrededor de un **centro en el infinito**, el punto del infinito en la dirección perpendicular a los desplazamientos. Por ejemplo, una viga que se traslada verticalmente tiene su centro en el infinito en la dirección horizontal. Con esta convención, todo desplazamiento infinitesimal de cuerpo rígido distinto de cero tiene un centro, ya sea finito o infinito. En construcciones geométricas, una línea a través de un centro en el infinito es paralela a la dirección de ese centro.
:::

## Localizar el centro de rotación

En una estructura, el centro de rotación se puede encontrar normalmente geométricamente a partir de las direcciones de desplazamiento permitidas por las restricciones.

:::teorema{#centro-da-due-direzioni titolo="Determinación del centro mediante las direcciones de desplazamiento de dos puntos"}
Sean $A$ y $B$ dos puntos del cuerpo con desplazamientos distintos de cero en direcciones conocidas. El centro de rotación se encuentra en la recta que pasa por $A$ perpendicular a $\vec{s}_A$ y en la recta que pasa por $B$ perpendicular a $\vec{s}_B$. Si las líneas son distintas, el centro es su intersección: un punto finito si las líneas se encuentran, o un punto del infinito si son paralelas. Esto se deduce del teorema de la existencia, dado que cada desplazamiento es perpendicular al segmento desde el punto hasta el centro. Cuando las dos líneas son paralelas, los desplazamientos son paralelos y el cuerpo se traslada. Si las dos líneas coinciden, lo que significa que $A$, $B$ y el centro son colineales, las direcciones por sí solas son insuficientes. También necesitamos la relación de las magnitudes de desplazamiento, que son proporcionales a las distancias desde el centro.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" punti="2,3,C,centro" frecce="0,0,1.2,-0.8,s_A;5,0,6,1,s_B" tratteggi="0,0 2.4,3.6;5,0 1.6,3.4" titolo="El centro $C$ es la intersección de las líneas a través de $A$ y $B$ perpendiculares a sus desplazamientos respectivos"}

:::

:::osservazione{#vincoli-e-centro titolo="Efecto de los apoyos exteriores sobre el centro"}
Un apoyo externo prescribe la dirección de desplazamiento de un punto y, por tanto, una línea sobre la que debe descansar el centro del cuerpo soportado.

- **Apoyo articulado fijo** en $A$: el desplazamiento de $A$ es cero, y, por tanto, si el cuerpo gira, su centro es $A$.
- **Apoyo móvil** en $A$: el punto $A$ se mueve a lo largo de la superficie de apoyo, y, por tanto, el centro se encuentra en la línea $A$ normal a esa superficie.
- **Biela** en $A$ (barra articulada en ambos extremos, con el otro extremo en un punto fijo). El punto $A$ se mueve en dirección perpendicular a la biela, por lo que el centro se encuentra sobre su eje.
- **Apoyo de bielas paralelas**: el cuerpo no puede girar y solo puede trasladarse perpendicularmente a las bielas, y, por tanto, el centro se encuentra en el infinito en la dirección de las bielas.

Con dos apoyos móviles, o un apoyo móvil y una biela, el centro es la intersección de las dos líneas. Con un apoyo articulado fijo en $A$ y un apoyo móvil en $B$, el centro tendría que coincidir con $A$ y estar sobre la normal a través de $B$. Si la normal a través de $B$ no pasa a través de $A$, el cuerpo permanece estacionario. Estas observaciones subyacen al análisis cinemático presentado en el capítulo sobre restricciones e inestabilidad.
:::

:::esempio{titolo="Barra apoyada en el suelo y en una pared"}
La barra $AB$ mostrada tiene un apoyo móvil en $A = (4, 0)$ que se mueve a lo largo del suelo horizontal y un apoyo móvil en $B = (0, 3)$ que se mueve a lo largo de la pared vertical. La normal al suelo a través $A$ es la línea $x = 4$, y la normal a la pared a través $B$ es la línea $y = 3$. El centro es, por tanto, $C = (4, 3)$. Si $A$ se mueve $u_A = 6\,\mathrm{mm}$ hacia la derecha, la fórmula $u_A = -\varphi\,(y_A - y_C) = 3\,\mathrm{m} \cdot \varphi$ da la rotación $\varphi = 0{,}002\,\mathrm{rad}$ en sentido antihorario. Entonces $v_B = \varphi\,(x_B - x_C) = 0{,}002 \cdot (-4)\,\mathrm{m} = -8\,\mathrm{mm}$, y, por tanto, $B$ se mueve hacia abajo por $8\,\mathrm{mm}$. Ambos desplazamientos tienen el mismo componente a lo largo de la barra, como lo requiere el teorema sobre los componentes a lo largo de la línea que une dos puntos: $(\vec{s}_A - \vec{s}_B) \cdot \overrightarrow{BA} = 6 \cdot 4 + 8 \cdot (-3) = 0$.

::struttura{nodi="A,4,0;B,0,3" aste="A-B" vincoli="A,carrello;B,carrello,180" punti="4,3,C,centro" tratteggi="4,0 4,3.5;0,3 4.5,3" frecce="4,0,5.3,0,s_A;0,3,0,1.6,s_B" titolo="Las normales a las direcciones de desplazamiento de los dos apoyos móviles se intersecan en el centro $C$"}

:::

## Sistemas de sólidos rígidos y centros relativos

Una estructura compuesta por varios cuerpos unidos por restricciones internas que pueden moverse se llama **cadena cinemática**. Cada cuerpo tiene su propio desplazamiento infinitesimal de cuerpo rígido, con su propia rotación y centro.

:::definizione{#centro-relativo titolo="Centro de rotación relativo"}
Sean $i$ y $j$ dos cuerpos en un sistema que experimenta desplazamientos infinitesimales de cuerpo rígido $\vec{s}_i$ y $\vec{s}_j$ con rotaciones $\varphi_i$ y $\varphi_j$, extendidas a todo el plano. El **centro de rotación relativo** $C_{ij}$ es el punto en el que coinciden los dos desplazamientos:
$$
\vec{s}_i(C_{ij}) = \vec{s}_j(C_{ij}) .
$$
La diferencia $\vec{s}_j - \vec{s}_i$ es un desplazamiento de cuerpo rígido infinitesimal con rotación $\varphi_j - \varphi_i$. Es el desplazamiento del cuerpo $j$ como se ve por un observador unido al cuerpo $i$, y su centro es $C_{ij}$. Por el teorema de existencia para el centro de rotación, $C_{ij}$ existe y es único si $\varphi_i \neq \varphi_j$, y está en el infinito si $\varphi_i = \varphi_j$. Además, $C_{ij} = C_{ji}$. Para distinguirlos de los centros relativos, los centros $C_1$, $C_2$, ... de los cuerpos individuales se llaman **centros absolutos**.
:::

:::osservazione{#vincoli-interni-e-centro titolo="Efecto de las restricciones internas en el centro relativo"}
- Una **rótula interna** en $B$ entre los cuerpos $i$ y $j$ requiere el mismo desplazamiento de $B$ visto como un punto de cada cuerpo, y, por tanto, $C_{ij} = B$.
- Una **biela interna** une los dos cuerpos y permite solo desplazamientos relativos perpendiculares al enlace. Por tanto, $C_{ij}$ se encuentra en el eje de conexión.
- Una **unión interna de bielas paralelas** impide el giro relativo, por lo que $\varphi_i = \varphi_j$, y $C_{ij}$ es el punto del infinito en la dirección de las bielas.
:::

## Teoremas de cadena cinemática

Los centros de una cadena se pueden encontrar usando dos teoremas de colinealidad que se derivan de la definición de un centro relativo.

::::teorema{#primo-teorema-catene titolo="Primer teorema de cadena cinemática"}
Sean $1$ y $2$ dos cuerpos rígidos con centros absolutos $C_1$ y $C_2$ y centro relativo $C_{12}$. Si sus rotaciones $\varphi_1$ y $\varphi_2$ no son ambas cero, entonces $C_1$, $C_2$ y $C_{12}$ son colineales. Cuando los centros absolutos son finitos, las rotaciones satisfacen
$$
\varphi_1\,\overrightarrow{C_1 C_{12}} = \varphi_2\,\overrightarrow{C_2 C_{12}} .
$$
El teorema localiza un centro cuando se conocen los otros dos, o cuando se conoce uno de los otros centros y una línea que contiene el tercero. La relación vectorial da la relación de las rotaciones. Si $C_{12}$ se encuentra dentro del segmento $C_1 C_2$, los cuerpos giran en direcciones opuestas. Si se encuentra fuera, giran en la misma dirección. Si un centro absoluto está en el infinito, la colinealidad significa que la línea que une $C_{12}$ al otro centro es paralela a la dirección del centro en el infinito.

:::dimostrazione
Escribir el desplazamiento de $C_{12}$ de dos maneras. Suponga primero que ambos centros absolutos son finitos. Visto como un punto del cuerpo $1$ que gira alrededor de $C_1$ y del cuerpo $2$ que gira alrededor de $C_2$, el punto $C_{12}$ tiene desplazamientos
$$
\vec{s}_1(C_{12}) = \varphi_1\,\hat{k} \times \overrightarrow{C_1 C_{12}} ,
\qquad
\vec{s}_2(C_{12}) = \varphi_2\,\hat{k} \times \overrightarrow{C_2 C_{12}} .
$$
Por la definición de un centro relativo, los dos desplazamientos son iguales, y, por tanto, $\hat{k} \times \big( \varphi_1\,\overrightarrow{C_1 C_{12}} - \varphi_2\,\overrightarrow{C_2 C_{12}} \big) = \vec{0}$. El producto vectorial $\hat{k} \times \vec{w}$ es el vector $\vec{w}$ girado en un ángulo recto, y se anula solo para $\vec{w} = \vec{0}$. Por tanto, $\varphi_1\,\overrightarrow{C_1 C_{12}} = \varphi_2\,\overrightarrow{C_2 C_{12}}$. Si ambas rotaciones son distintas de cero, los vectores $\overrightarrow{C_1 C_{12}}$ y $\overrightarrow{C_2 C_{12}}$ son paralelos y comparten el punto final $C_{12}$, y, por tanto, $C_1$, $C_2$ y $C_{12}$ son colineales. Si en su lugar $\varphi_2 = 0$, la relación da $\varphi_1\,\overrightarrow{C_1 C_{12}} = \vec{0}$ con $\varphi_1 \neq 0$. Por tanto, $C_{12} = C_1$ y los tres puntos son de nuevo colineales.

Ahora supongamos que el cuerpo $2$ se traduce por $\vec{d} \neq \vec{0}$, y, por tanto, $C_2$ está en el infinito. La igualdad de los desplazamientos en $C_{12}$ se convierte en $\varphi_1\,\hat{k} \times \overrightarrow{C_1 C_{12}} = \vec{d}$. Así, $\overrightarrow{C_1 C_{12}}$ es perpendicular a $\vec{d}$, y la línea $C_1 C_{12}$ es perpendicular a los desplazamientos del cuerpo $2$. Por tanto, es paralelo a la dirección del centro en el infinito $C_2$.
:::
::::

:::osservazione{#centri-non-allineati titolo="Centros no colineales"}
Si las restricciones requieren que $C_1$, $C_2$ y $C_{12}$ ocupen tres posiciones finitas no colineales, el primer teorema de cadena cinemática solo puede satisfacerse con $\varphi_1 = \varphi_2 = 0$, y, por tanto, como máximo, los dos cuerpos pueden traducir. Para un arco triarticulado con apoyos articulados fijos $A$ y $B$ y rótula interna $C$ no colineal, los centros son $C_1 = A$, $C_2 = B$ y $C_{12} = C$. El arco permanece estacionario porque los apoyos articulados fijos también impiden la traslación. Esta es la base del método de centros en análisis cinemático, discutido en el capítulo sobre restricciones e inestabilidad.
:::

:::esempio{titolo="Pórtico con una rótula interna"}
El pórtico mostrado consiste en el cuerpo $1$, que comprende la columna $AB$ y el segmento $BD$ de viga transversal, y el cuerpo $2$, que comprende el segmento $DE$ de viga transversal y la columna $EF$. En $A = (0, 0)$ hay un apoyo articulado fijo, en $D = (3, 4)$ una rótula interna y en $F = (6, 0)$ un apoyo móvil que se mueve a lo largo de una superficie horizontal. El apoyo articulado fijo da $C_1 = A$ y la rótula interna da $C_{12} = D$. El centro $C_2$ se encuentra en la línea vertical a través de $F$, normal a la superficie de apoyo, y, por el primer teorema de cadena cinemática, en la línea $AD$ con la ecuación $y = \dfrac{4}{3}x$. $C_2 = (6, 8)$. La relación entre las rotaciones da
$$
\varphi_1 \begin{pmatrix} 3 \\ 4 \end{pmatrix} = \varphi_2 \begin{pmatrix} 3 - 6 \\ 4 - 8 \end{pmatrix}
\quad\Longrightarrow\quad
\varphi_2 = -\varphi_1 .
$$
Los cuerpos giran en direcciones opuestas porque $D$ se encuentra dentro del segmento $C_1 C_2$. El apoyo móvil $F$ se mueve $u_F = -\varphi_2\,(y_F - y_{C_2}) = -8\,\mathrm{m} \cdot \varphi_1$, hacia la izquierda si $\varphi_1 > 0$.

::struttura{nodi="A,0,0;B,0,4;D,3,4;E,6,4;F,6,0" aste="A-B;B-D;D-E;E-F" cerniere="D" vincoli="A,cerniera;F,carrello" punti="6,8,C_2,centro" etichette="-1,0.5,C_1;2.4,4.6,C_12" tratteggi="0,0 6.3,8.4;6,0 6,8.5" titolo="El centro $C_2$ es donde la línea vertical que pasa por el apoyo móvil $F$ se encuentra con la unión de línea $C_1 = A$ y $C_{12} = D$"}

:::

::::teorema{#secondo-teorema-catene titolo="Segundo teorema de la cadena cinemática"}
Sean $1$, $2$ y $3$ tres cuerpos rígidos que experimentan un desplazamiento con rotaciones $\varphi_1$, $\varphi_2$ y $\varphi_3$ que no son todas iguales. Sus tres centros relativos $C_{12}$, $C_{13}$ y $C_{23}$ son colineales. El teorema da el centro relativo de dos cuerpos que no están directamente conectados, como las dos columnas de un pórtico. Junto con el primer teorema aplicado a cada par de cuerpos, da las líneas que contienen los centros de una cadena de tres cuerpos.

:::dimostrazione
Considérense los desplazamientos con relación al cuerpo $1$, es decir $\vec{s}_2 - \vec{s}_1$ y $\vec{s}_3 - \vec{s}_1$. Estos son desplazamientos de cuerpo rígido infinitesimales con rotaciones $\varphi_2 - \varphi_1$ y $\varphi_3 - \varphi_1$, que no son ambas cero. Por definición del centro relativo, el centro de $\vec{s}_2 - \vec{s}_1$ es $C_{12}$ y el centro de $\vec{s}_3 - \vec{s}_1$ es $C_{13}$. Los dos desplazamientos relativos coinciden en el punto donde $\vec{s}_2 - \vec{s}_1 = \vec{s}_3 - \vec{s}_1$, es decir, donde $\vec{s}_2 = \vec{s}_3$. Su centro relativo es, por tanto, $C_{23}$. La aplicación del primer teorema de la cadena cinemática a estos desplazamientos como si pertenecieran a dos cuerpos muestra que $C_{12}$, $C_{13}$ y $C_{23}$ son colineales.
:::
::::

:::esempio{titolo="Mecanismo de cuatro barras"}
En el pórtico mostrado, los cuerpos $1 = AB$, $2 = BC$ y $3 = CD$ están unidos por rótulas internas $B = (0, 4)$ y $C = (3, 4)$, y $A = (0, 0)$ y $D = (6, 0)$ son apoyos articulados fijos. Así, $C_1 = A$, $C_3 = D$, $C_{12} = B$ y $C_{23} = C$. Por el primer teorema de la cadena cinemática, $C_2$ se encuentra en la línea $C_1 C_{12}$, es decir, $x = 0$, y en la línea $C_3 C_{23}$ con la ecuación $y = -\dfrac{4}{3}(x - 6)$, dando $C_2 = (0, 8)$. El centro $C_{13}$ se encuentra en la línea $C_1 C_3$, es decir, $y = 0$, y, por el segundo teorema, en $C_{12} C_{23}$, es decir, $y = 4$. Las dos líneas son paralelas, y, por tanto, $C_{13}$ es el punto del infinito en la dirección horizontal y las dos columnas tienen la misma rotación, $\varphi_3 = \varphi_1$. La aplicación del primer teorema a los cuerpos $1$ y $2$ da $\varphi_1 \cdot (0, 4) = \varphi_2 \cdot (0, -4)$, por tanto, $\varphi_2 = -\varphi_1$.

::struttura{nodi="A,0,0;B,0,4;C,3,4;D,6,0" aste="A-B;B-C;C-D" cerniere="B;C" vincoli="A,cerniera;D,cerniera" punti="0,8,C_2,centro" tratteggi="0,4 0,8.4;6,0 -0.3,8.4" titolo="El centro transversal $C_2$ es donde se encuentran los dos ejes de columna. El centro relativo $C_{13}$ de las columnas se encuentra en el infinito porque $AD$ y $BC$ son paralelos"}

:::

## Diagramas de desplazamiento

Para cada cuerpo en una cadena, el desplazamiento vertical depende solo de la coordenada horizontal y el desplazamiento horizontal solo de la coordenada vertical. Ambos pueden ser representados como diagramas lineales por partes.

:::teorema{#diagrammi-spostamenti titolo="Desplazamientos verticales y horizontales de un cuerpo"}
Sea $i$ un cuerpo con centro finito $C_i = (x_{C_i}, y_{C_i})$ y rotación $\varphi_i$. El desplazamiento vertical de cualquier punto depende solo de su coordenada horizontal, y el desplazamiento horizontal solo de su coordenada vertical:
$$
v = \varphi_i\,(x - x_{C_i}) ,
\qquad
u = -\varphi_i\,(y - y_{C_i}) .
$$
Esto se deduce de las fórmulas de centro de rotación. En el **diagrama de desplazamiento vertical** $v(x)$ de una cadena, trazado a lo largo de una línea de base horizontal, cada cuerpo contribuye por tanto a un segmento de línea con pendiente $\varphi_i$ y valor cero en la línea vertical a través de su centro $C_i$. En el **diagrama de desplazamiento horizontal** $u(y)$, trazado a lo largo de una línea base vertical, cada segmento de cuerpo tiene pendiente $-\varphi_i$ y valor cero en la línea horizontal a través de su centro. Para un cuerpo en traslación, $u$ y $v$ son constantes. En una rótula interna, los diagramas son continuos porque la rótula tiene el mismo desplazamiento visto como un punto de cada cuerpo.
:::

:::osservazione{#spostamenti-di-una-catena titolo="Desplazamientos de una cadena de un grado de libertad"}
En una cadena de un grado de libertad todos los desplazamientos dependen de un único parámetro, normalmente la rotación $\varphi_1$ de un cuerpo. Una vez que se conocen los centros absoluto y relativo, utilice $\varphi_1$ en la relación $\varphi_i\,\overrightarrow{C_i C_{ij}} = \varphi_j\,\overrightarrow{C_j C_{ij}}$ del primer teorema de la cadena cinemática para encontrar las rotaciones de los otros cuerpos, trabajando de un cuerpo al siguiente. Las fórmulas de centro de rotación dan entonces los desplazamientos de punto. En una rótula interna, el desplazamiento encontrado de los dos cuerpos que conecta debe coincidir, lo que proporciona un control. El diagrama de desplazamiento vertical de un mecanismo da el trabajo virtual de cargas verticales y, por el método cinemático, líneas de influencia. Vea los capítulos sobre el principio del trabajo virtual y sobre las líneas de influencia.
:::

:::esempio{titolo="Viga de dos cuerpos"}
La viga mostrada tiene un apoyo articulado fijo en $A = (0, 0)$, una rótula interna en $B = (4, 0)$ y un apoyo móvil en $C = (7, 0)$ que se mueve a lo largo de una superficie horizontal. Los centros son $C_1 = A$ y $C_{12} = B$. El centro $C_2$ se encuentra en la vertical que pasa por $C$ y en la línea $AB$, dando $C_2 = C$. El primer teorema cinemático de cadena produce $\varphi_1 \cdot 4\,\mathrm{m} = \varphi_2 \cdot (4 - 7)\,\mathrm{m}$, de ahí $\varphi_2 = -\dfrac{4}{3}\varphi_1$. Los desplazamientos verticales son
$$
\begin{aligned}
v(x) &= \varphi_1\,x & &(0 \le x \le 4\,\mathrm{m}) \\[4pt]
v(x) &= -\frac{4}{3}\varphi_1\,(x - 7) & &(4\,\mathrm{m} \le x \le 7\,\mathrm{m})
\end{aligned}
\ ,
$$
y en la rótula $B$ ambos segmentos dan el mismo valor $v_B = 4\,\mathrm{m} \cdot \varphi_1$.

::struttura{nodi="A,0,0;B,4,0;C,7,0" aste="A-B;B-C" cerniere="B" vincoli="A,cerniera;C,carrello" tratteggi="0,0 4,1 7,0" titolo="Viga de dos cuerpos y configuración desplazada (con líneas) para $\varphi_1 > 0$"}

::struttura{nodi="A,0,0;B,4,0;C,7,0" aste="A-B;B-C" cerniere="B" vincoli="A,cerniera;C,carrello" diagramma="0,0,4,0,s;4,0,7,0,4-4*s/3" titolo="Diagrama de desplazamiento vertical $\dfrac{v}{\varphi_1}$ ($\mathrm{m}$)"}

:::

:::esempio{titolo="Viga con un apoyo de bielas paralelas"}
En la viga mostrada, el cuerpo $1$ tiene un apoyo articulado fijo en $A = (0, 0)$. La rótula interna $B = (4, 0)$ la une al cuerpo $2$, y en $C = (7, 0)$ el cuerpo $2$ tiene un apoyo de bielas paralelas con bielas horizontales. El apoyo impide que el cuerpo $2$ gire o se traslade horizontalmente, y, por tanto, $C_2$ es el punto del infinito en la dirección horizontal. La línea $C_1 C_{12}$ es la línea horizontal $AB$, y, por tanto, los tres centros son colineales y la cadena puede moverse. El cuerpo $1$ gira alrededor de $A$ y el cuerpo $2$ se traslada verticalmente con el desplazamiento de $B$, $v = 4\,\mathrm{m} \cdot \varphi_1$. El diagrama de desplazamiento vertical consiste en un segmento inclinado sobre $AB$ y un segmento horizontal sobre $BC$.

::struttura{nodi="A,0,0;B,4,0;C,7,0" aste="A-B;B-C" cerniere="B" vincoli="A,cerniera;C,doppio-pendolo,0" tratteggi="0,0 4,1 7,1" titolo="El cuerpo $BC$ tiene su centro en el infinito en la dirección horizontal y se traslada verticalmente (configuración desplazada mostrada discontinua)"}

:::
