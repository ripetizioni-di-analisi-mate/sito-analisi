---
titolo: "Apoyos y equilibrio de estructuras planas"
sommario: "Cálculo de las reacciones en vigas y pórticos mediante diagramas de sólido libre y condiciones de apoyo. Distinción entre estructuras inestables, isostáticas e hiperestáticas."
---

## De la estructura física a un modelo plano

:::definizione{#corpo-rigido titolo="Sólidos rígidos y grados de libertad"}
Al calcular las reacciones de una estructura isostática, su geometría inicial puede ser representada por cuerpos rígidos. Un **cuerpo rígido** conserva la distancia entre cada par de puntos. En un plano, las dos coordenadas de un punto $O$ y el ángulo de un segmento de línea de material a través de $O$ describen su configuración. Estas tres cantidades son los grados de libertad del cuerpo. Una restricción añade una condición que debe satisfacer una configuración admisible.

Un modelo plano se aplica cuando la geometría y las cargas bajo estudio pueden representarse en el mismo plano. Los $x$ puntos de eje a la derecha, el $y$ eje hacia arriba, y el $z$ eje fuera de la página. Una fuerza inclinada está representada por sus componentes $F_x$ y $F_y$. Una par es positiva si tiende a girar el cuerpo en sentido antihorario. Las distancias se miden en metros, las fuerzas en kilonewtons y los momentos en kilonewton-metros.
:::

:::definizione{#momento-forza-piana titolo="Momento de una fuerza respecto a un punto"}
El **momento** de una fuerza sobre el punto $O$ mide su efecto de giro sobre ese punto. Sea $P$ el punto de aplicación, y sean $(x_P,y_P)$ y $(x_O,y_O)$ las coordenadas de los dos puntos. El producto vectorial es el producto de $z$
$$
M_O(F)=(x_P-x_O)F_y-(y_P-y_O)F_x.
$$
Una fuerza descendente que actúa a la derecha de $O$ tiene un momento negativo porque tiende a girar el cuerpo en sentido horario. Para una fuerza horizontal aplicada por encima o por debajo del punto de referencia, el brazo de palanca es igual a la diferencia de altura. La fórmula sigue siendo válida si $P$ se mueve a lo largo de la línea de acción porque el desplazamiento adicional es paralelo a la fuerza y no contribuye en nada al producto vectorial.

::struttura{nodi="O,0,0;P,4,2" tratteggi="0,0 4,0 4,2" forze="P,1.4,-0.7,F" quote="0 0,4 0,4 m;4 0,4 2,2 m,0.65" titolo="Coordenadas del punto de aplicación en relación con O"}
:::

:::esempio{titolo="Una fuerza aplicada por encima del punto de referencia"}
Una fuerza con los componentes $F_x=6\,\mathrm{kN}$ y $F_y=-3\,\mathrm{kN}$ actúa en $P=(4,2)$, cuyas coordenadas están en metros. La componente vertical contribuye $4\cdot(-3)=-12\,\mathrm{kN\,m}$ al momento sobre el origen. La componente horizontal contribuye $-2\cdot6=-12\,\mathrm{kN\,m}$. El momento total es, por tanto, $-24\,\mathrm{kN\,m}$, en sentido horario. Si se toman momentos respecto a $P$, ambos componentes tienen un brazo de palanca cero, y el momento se anula.
:::

:::esempio{titolo="Traslado de una fuerza y adición de un par equivalente"}
Una fuerza descendente de $10\,\mathrm{kN}$ actos $3\,\mathrm{m}$ a la derecha de $O$. El sistema tiene una resultante hacia abajo de $10\,\mathrm{kN}$ y un momento respecto a $O$ igual a $-30\,\mathrm{kN\,m}$. Si la fuerza se aplica en $O$, la resultante no cambia, pero el momento de la fuerza respecto a $O$ se anula. Por tanto, la equivalencia requiere un par adicional de $30\,\mathrm{kN\,m}$ en sentido horario.

Esta transferencia es útil cuando una carga actúa a través de un apoyo saliente. La geometría del apoyo determina el brazo de palanca con respecto al eje de la viga. En el diagrama de cuerpo libre de la viga, la fuerza puede colocarse en el eje junto con el par correspondiente. La fuerza transferida y el par reproducen juntos la carga original. El resultado puede ser comprobado en cualquier punto distinto de $O$, dado que los dos sistemas tienen tanto el mismo resultado como el mismo momento respecto a $O$.
:::

:::esempio{titolo="Apoyo de rodillos de un puente"}
Los apoyos móviles permiten el desplazamiento en la dirección de laminación. El apoyo articulado permite la rotación relativa. Un modelo plano de un apoyo móvil ideal incluye una reacción normal a la guía. La fotografía muestra la base física de esta idealización.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/appoggio-rulli.webp" alt="Apoyo de acero con rodillos paralelos bajo el pasador de una articulación" width="1280" height="960" loading="lazy" decoding="async"><figcaption>Apoyo de rodillos de un puente. Fotografía redimensionada de <a href="https://commons.wikimedia.org/wiki/File:BridgeBearing.jpg">Douglas W. Jones</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0</a>.</figcaption></figure>
:::

## Apoyos exteriores y diagramas de sólido libre

:::definizione{#vincoli-piani titolo="Apoyo móvil, apoyo articulado y empotramiento"}
Un **apoyo ideal** ejerce una reacción asociada con el movimiento que restringe. Un apoyo móvil en un plano liso impide la traslación normal al plano. Su reacción por tanto introduce un único escalar desconocido. En un plano horizontal la reacción es vertical. En un plano inclinado sus componentes horizontal y vertical son proyecciones de la misma fuerza, y, por tanto, todavía hay una desconocida.

Un apoyo articulado restringe su punto en ambas direcciones, pero permite que el cuerpo gire alrededor de él. Para un apoyo articulado en $A$, introducir los componentes $H_A$ y $V_A$. Un empotramiento restringe ambas coordenadas del punto y la orientación de la sección transversal adjunta. Por tanto, suministra un par de reacción $M_A$ además de las dos componentes de fuerza.
:::

:::esempio{titolo="De la estructura apoyada al sólido libre"}
La viga en la figura tiene un apoyo articulado a la izquierda y un apoyo móvil sobre una superficie horizontal a la derecha. En el **diagrama de cuerpo libre**, los apoyos son reemplazados por sus reacciones. Las componentes de fuerza desconocidas se dibujan a lo largo de los ejes de coordenadas. El signo obtenido en el cálculo indica si la dirección real concuerda con la flecha.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="2 0,0,-1.1,P" quote="A,2 0,2 m;2 0,B,4 m" titolo="Viga apoyada con una carga concentrada"}

::struttura{nodi="A,0,0;B,6,0" aste="A-B" forze="2 0,0,-1.1,P" reazioni="A,0,1,V_A;A,0.9,0,H_A;B,0,1,V_B" titolo="Cuerpo libre con tres reacciones desconocidas"}

Un diagrama de todo el sistema muestra sus cargas externas. Cuando una parte está aislada, su diagrama también incluye las fuerzas y momentos transmitidos por las otras partes a través de sus conexiones. La elección del cuerpo libre determina, por tanto, qué fuerzas entran en las ecuaciones.
:::

:::osservazione{titolo="Normal a un apoyo móvil inclinado"}
Sea $\boldsymbol{n}=(n_x,n_y)$ la unidad elegida normal al plano de deslizamiento. La reacción del apoyo móvil en $B$ es $R_B\boldsymbol{n}$. Si es $\boldsymbol{n}=\left(-\dfrac{3}{5},\dfrac{4}{5}\right)$, sus dos componentes son $-\dfrac{3}{5} R_B$ y $\dfrac{4}{5} R_B$. El signo de $R_B$ determina el sentido a lo largo de la normal. Sustituir las dos proyecciones antes de escribir las ecuaciones de modo que el número de incógnitas coincida con el número de restricciones.
:::

## Ecuaciones de equilibrio y elección del centro de momentos

::::teorema{#equilibrio-piano titolo="Ecuaciones de equilibrio en el plano"}
Un cuerpo rígido plano está en equilibrio estático si la resultante de las fuerzas aplicadas es cero y el momento resultante alrededor de un punto $O$ es cero. El momento resultante incluye los momentos de las fuerzas y cualquier par aplicada directamente. Las condiciones son
$$
\begin{cases}
\sum F_x=0,\\[4pt]
\sum F_y=0,\\[4pt]
\sum M_O=0.
\end{cases}
$$

:::dimostrazione
Expresar un desplazamiento virtual de cuerpo rígido en términos de dos traslaciones independientes y una rotación infinitesimal independiente. Si $\delta u_O$ y $\delta v_O$ son traslaciones del punto de referencia y $\delta\varphi$ es la rotación en sentido antihorario, el desplazamiento del punto de aplicación de una fuerza es
$$
\delta x_P=\delta u_O-(y_P-y_O)\delta\varphi,\qquad
\delta y_P=\delta v_O+(x_P-x_O)\delta\varphi.
$$
El trabajo realizado por la fuerza es $F_x\delta x_P+F_y\delta y_P$. Incluyendo el trabajo realizado por los pares
$$
\delta L=\left(\sum F_x\right)\delta u_O+
\left(\sum F_y\right)\delta v_O+
\left(\sum M_O\right)\delta\varphi.
$$
Una vez que los apoyos han sido reemplazados por sus reacciones, el cuerpo libre está en equilibrio cuando este trabajo se anula para cada movimiento virtual del cuerpo rígido. Las tres variaciones son independientes. Por tanto, la obra se anula para cada elección si y solo si los tres coeficientes son cero.
:::
::::

:::esempio{titolo="Fuerza aplicada fuera del centro del vano"}
La viga de longitud $6\,\mathrm{m}$ en el diagrama de cuerpo libre lleva $P=18\,\mathrm{kN}$ a una distancia $2\,\mathrm{m}$ de $A$. Tomar momentos respecto a $A$ da a ambas reacciones de apoyo articulado cero brazo de palanca. Esto deja $6V_B-2\cdot18=0$, y, por tanto, $V_B=6\,\mathrm{kN}$. El equilibrio vertical da $V_A=18-6=12\,\mathrm{kN}$. La fuerza aplicada es vertical y el apoyo móvil se encuentra en un plano horizontal, y, por tanto, $H_A=0$.

La fuerza es más cercana a $A$ que a $B$. Su brazo de palanca respecto a $B$ es por tanto mayor, dando una reacción mayor en $A$. Tomando momentos respecto a $B$ da el saldo $-6\cdot12+4\cdot18=0$, en kilonewton-metros.
:::

:::osservazione{titolo="Fuerzas, pares y cambio del centro de momentos"}
El momento de un par es independiente del punto de referencia porque las dos fuerzas que lo forman tienen cero resultante. Para un sistema con el resultado $\boldsymbol R$, cambiar el punto de referencia de $O$ a $B$ da
$$
M_B=M_O-(x_B-x_O)R_y+(y_B-y_O)R_x.
$$
Así, si $\boldsymbol R=\boldsymbol 0$, los momentos sobre los dos puntos están de acuerdo. Elegir un punto adecuado puede simplificar el cálculo de las reacciones. Tomar momentos sobre un segundo punto también comprueba el momento brazos y signos utilizados en el cálculo original.
:::

## Cargas distribuidas y resultantes equivalentes

::::teorema{#risultante-carichi titolo="Resultante y punto de aplicación"}
El número $q(x)\geq0$ indica la intensidad de una carga vertical descendente en kilonewtons por metro. En el intervalo de $a$ a $b$, supóngase que $q$ es integrable y que su resultante tiene magnitud positiva. Con respecto al origen, la carga es equivalente a una fuerza descendente de magnitud $Q$ que actúa en la coordenada $x_Q$, donde
$$
Q=\int_a^b q(x)\,\mathrm{d}x,\qquad
x_Q=\frac{\int_a^b xq(x)\,\mathrm{d}x}{Q}.
$$

:::dimostrazione
Considerar la fuerza resultante y el momento sobre el origen. Un elemento de longitud $\mathrm{d}x$ aporta una fuerza vertical de magnitud $q(x)\,\mathrm{d}x$ y un momento $-xq(x)\,\mathrm{d}x$. La integración suma estas contribuciones, y, por tanto, el momento total es $-\int_a^b xq(x)\,\mathrm{d}x$. Una carga puntual de magnitud $Q$ tiene un momento $-Qx_Q$. Equiparar los momentos da la fórmula. La relación de cambio de punto de referencia garantiza la equivalencia sobre otros puntos también.
:::
::::

:::esempio{titolo="Un rectángulo y un triángulo en el mismo intervalo"}
La intensidad de carga aumenta linealmente de $2\,\mathrm{kN/m}$ a $8\,\mathrm{kN/m}$ sobre una longitud de $6\,\mathrm{m}$. Medida $x$ desde el comienzo del intervalo cargado. El diagrama es la suma de un rectángulo de altura $2\,\mathrm{kN/m}$ y un triángulo de altura $6\,\mathrm{kN/m}$. El primero contribuye con $12\,\mathrm{kN}$ en $3\,\mathrm{m}$. El segundo contribuye $18\,\mathrm{kN}$ en $4\,\mathrm{m}$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" carichi="A,B,0.35,1.4,q" quote="A,B,6 m" titolo="Carga trapezoidal que aumenta de 2 a 8 kN/m"}

El resultado total es $30\,\mathrm{kN}$. Su momento sobre el origen debe ser igual a la suma de los dos momentos, así que
$$
x_Q=\frac{12\cdot3+18\cdot4}{30}\,\mathrm{m}
=\frac{18}{5}\,\mathrm{m}=3{,}6\,\mathrm{m}.
$$
El punto de aplicación se encuentra a la derecha del punto medio porque la carga es más intensa a la derecha. Este resultado puede ser usado para el equilibrio global. Para encontrar fuerzas internas y momentos en una sección, incluya solo la carga en la parte aislada.
:::

:::osservazione{titolo="Sentido creciente de la carga y brazo de palanca de una distribución triangular"}
Para una carga que aumenta de cero a $q_{\max}$ sobre una longitud $\ell$, mida $x$ desde el extremo de intensidad cero. Luego $q(x)=\dfrac{q_{\max}}{\ell}x$. El resultado es $\dfrac{q_{\max}\ell}{2}$, mientras que el primer momento de la carga es
$$
\int_0^\ell xq(x)\,\mathrm{d}x
=\frac{q_{\max}}{\ell}\int_0^\ell x^2\,\mathrm{d}x
=\frac{q_{\max}\ell^2}{3}.
$$
Dividir el momento por la resultante da $x_Q=\dfrac{2\ell}{3}$. Si la carga en cambio disminuye de $q_{\max}$ a cero, la reflexión sobre el punto medio da su diagrama. El resultado no cambia y su punto de aplicación se convierte en $x_Q=\dfrac{\ell}{3}$.

Si la carga triangular comienza en una coordenada $a$ distinta de cero, sume la distancia medida desde el inicio de la carga a $a$. Por ejemplo, una carga triangular que aumenta por encima de $3\,\mathrm{m}$ y que comienza en $x=2\,\mathrm{m}$ tiene su resultado en $x_Q=2+2=4\,\mathrm{m}$. Su brazo de palanca sobre el origen es, por tanto, $4\,\mathrm{m}$. Distinguir la coordenada absoluta de la distancia medida desde el inicio de la carga afecta directamente a la reacción obtenida a partir del equilibrio de momentos.
:::

## Clasificación de las disposiciones de apoyo

:::definizione{#classificazione-vincoli titolo="Isostaticidad, hiperestaticidad e inestabilidad"}
Una estructura es **isostática** si sus apoyos impiden todo movimiento infinitesimal de cuerpo rígido y el equilibrio permite determinar todas las reacciones. Es **hiperestática** si se impiden los movimientos de cuerpo rígido, pero el equilibrio deja algunas reacciones indeterminadas. Es **inestable** si admite al menos un movimiento infinitesimal de cuerpo rígido compatible con sus restricciones. Una estructura inestable también puede tener restricciones redundantes. Por tanto, la comparación del número de restricciones y los grados de libertad solo da una indicación inicial. También se deben verificar las direcciones de las restricciones.
:::

::::teorema{#rango-vincoli titolo="Rango de las ecuaciones de restricción"}
Para un cuerpo rígido plano, sea $K$ la matriz que mapea tres movimientos infinitesimales del cuerpo rígido a sus componentes restringidos. Si hay $m$ restricciones escalares y el rango de $K$ es $r$, el espacio de movimientos compatibles tiene la dimensión $3-r$. El espacio de combinaciones auto-equilibradas de reacciones tiene dimensión $m-r$.

:::dimostrazione
Los movimientos compatibles satisfacen $K\boldsymbol d=\boldsymbol 0$, donde $\boldsymbol d$ contiene las dos traslaciones y la rotación. Según el teorema del rango y la nulidad, la dimensión del núcleo es el número de columnas menos el rango. El trabajo virtual de las reacciones es el producto de sus valores con $K\boldsymbol d$. Las fuerzas generalizadas equivalentes se obtienen así de la transposición $K^{\mathsf T}$. Dado que una matriz y su transpuesta tienen el mismo rango, el espacio nulo de la transpuesta tiene la dimensión $m-r$.
:::
::::

:::esempio{titolo="Tres apoyos móviles y una traslación libre"}
Tres apoyos móviles en superficies horizontales están situados en las coordenadas $0$, $2$ y $5\,\mathrm{m}$. El desplazamiento vertical infinitesimal de un punto con coordenadas $x$ es $\delta v_O+x\delta\varphi$. Las tres restricciones requieren que este valor desaparezca en cada apoyo. Los dos primeros imponen $\delta v_O=0$ y $\delta\varphi=0$. La tercera repite una condición ya satisfecha. La traslación $\delta u_O$ permanece libre, y, por tanto, el rango es dos y la estructura es inestable.

::struttura{nodi="A,0,0;C,2,0;B,5,0" aste="A-C;C-B" vincoli="A,carrello;C,carrello;B,carrello" frecce="1,0.9,3,0.9,u" titolo="Traslación horizontal compatible con tres apoyos móviles"}

Si un apoyo articulado reemplaza al primer apoyo móvil, se restringe el movimiento horizontal. Con tres restricciones verticales, una reacción vertical sigue siendo redundante. Si el apoyo móvil central también se retira, quedan tres restricciones independientes y la estructura se vuelve isostática.
:::

:::esempio{titolo="Reacciones concurrentes y rotación libre"}
Tres apoyos móviles pueden tener diferentes orientaciones pero dejar la estructura inestable. En la figura, los normales a las tres guías pasan todos por $O$. Durante una rotación infinitesimal alrededor de $O$, la velocidad de cada punto de apoyo es perpendicular al radio que lo une a $O$. Dado que este radio es paralelo a la normal de la guía, cada componente de velocidad normal se anula. Por tanto, la rotación satisface todas las restricciones.

::struttura{nodi="A,-3,0;B,0,-2;C,2,2;O,0,0" aste="A-B;B-C" vincoli="A,carrello,180;B,carrello,270;C,carrello,45" tratteggi="-3,0 0,0;0,-2 0,0;2,2 0,0" titolo="Las líneas de acción de las tres reacciones pasan a través de"}

El diagrama de cuerpo libre da la misma conclusión. Todas las reacciones tienen un momento cero alrededor de $O$, y, por tanto, no pueden equilibrar un par aplicada con un momento distinto de cero. La comprobación cinemática identifica el movimiento admisible, mientras que la comprobación estática identifica una carga que no puede equilibrarse. Girar una guía de modo que su normal falla $O$ da a esa reacción un brazo de palanca distinto de cero. Las otras dos guías restringen dos componentes de movimiento independientes, y, por tanto, la guía reorientada puede restringir la rotación restante.
:::

## Rótulas internas y vanos suspendidos

:::definizione{#cerniera-interna titolo="Fuerzas transmitidas en una rótula"}
Una **rótula interna** requiere que los cuerpos conectados tengan el mismo desplazamiento en su conexión y les permite girar uno con respecto al otro. Por tanto, puede transmitir una fuerza con dos componentes. Una rótula ideal transmite cero momento entre los cuerpos. Un par concentrado aplicado a un cuerpo en la conexión es una carga externa en las ecuaciones de equilibrio de ese cuerpo. El diagrama de cuerpo libre de un cuerpo muestra los componentes de fuerza ejercidos por el otro. En el segundo diagrama aparecen los mismos componentes con signos opuestos.

Una rótula interna une dos partes de la estructura, mientras que un apoyo articulado une la estructura al exterior. La fuerza transmitida se cancela en equilibrio global. Si las ecuaciones generales dejan una reacción indeterminada, el aislamiento de cualquiera de las partes proporciona una ecuación de momento respecto a la rótula en la que ambos componentes transmitidos tienen un brazo de palanca cero.
:::

:::esempio{titolo="Reacciones de una viga Gerber"}
Sea $AC$ un segmento de longitud $3\,\mathrm{m}$ fijado en $A$. El segmento $CB$, de longitud $4\,\mathrm{m}$, está articulado en $C$ y descansa en $B$ sobre un apoyo móvil sobre una superficie horizontal. Una fuerza descendente de $20\,\mathrm{kN}$ actúa a una distancia $1\,\mathrm{m}$ de $C$.

::struttura{nodi="A,0,0;C,3,0;B,7,0" aste="A-C;C-B" vincoli="A,incastro,180;B,carrello" cerniere="C" forze="4 0,0,-1.15,P" quote="A,C,3 m;C,4 0,1 m;4 0,B,3 m" titolo="Viga de Gerber con una fuerza en el tramo suspendido"}

Para el segmento $CB$, elija las fuerzas verticales desconocidas $Y_C$ y $V_B$, ambas positivas hacia arriba. Tomando momentos respecto a $C$ da $4V_B-20\cdot1=0$, por tanto, $V_B=5\,\mathrm{kN}$. El equilibrio vertical da $Y_C=15\,\mathrm{kN}$. Por tanto, el segmento $AC$ lleva una fuerza hacia abajo de $15\,\mathrm{kN}$. El empotramiento proporciona una fuerza hacia arriba de $15\,\mathrm{kN}$ y un par de $45\,\mathrm{kN\,m}$ en sentido antihorario. Dado que la carga es vertical, las reacciones horizontales son cero.

::struttura{nodi="C,0,0;B,4,0" aste="C-B" forze="1 0,0,-1.2,P" reazioni="C,0,0.9,Y_C;B,0,0.9,V_B" quote="C,1 0,1 m;1 0,B,3 m" titolo="Diagrama de cuerpo libre del tramo suspendido CB"}

Las fuerzas en $C$ se cancelan en equilibrio total. Tomando momentos respecto a $A$ da $45+5\cdot7-20\cdot4=0$. Este cálculo comprueba el brazo de palanca de carga, el momento de empotramiento y la reacción en $B$ juntos.
:::

:::osservazione{titolo="Recuento de restricciones en dos cuerpos unidos"}
Dos cuerpos rígidos planos tomados por separado tienen seis grados de libertad. En la viga Gerber mostrada, el empotramiento proporciona tres restricciones, la rótula interna dos y el apoyo móvil uno. Esto da seis restricciones, pero la determinación estática requiere que sean independientes. Para comprobar la independencia, primero considere el cuerpo $AC$. El empotramiento evita todos sus movimientos de cuerpo rígido. La rótula fija por tanto, el punto $C$ del cuerpo $CB$. El cuerpo $CB$ podría girar todavía alrededor de $C$. Dado que $B$ es una distancia horizontal positiva desde $C$, esta rotación causaría un desplazamiento vertical en $B$. El apoyo móvil evita ese desplazamiento y, por tanto, la rotación es cero.

Si el apoyo móvil en $B$ tuviera una normal horizontal, una rotación infinitesimal de $CB$ produciría todavía una velocidad vertical en $B$, ahora compatible con el apoyo. El número de restricciones sería el mismo, pero su independencia cambiaría, dejando un posible mecanismo. Por tanto, la posición de la rótula y la dirección de la reacción deben considerarse juntas.
:::

## Reacciones negativas y apoyo unilateral

:::osservazione{#controllo-reazioni titolo="Interpretación y comprobación de las reacciones de apoyo"}
Para comprobar las reacciones, vuelva al diagrama de cuerpo libre y compruebe las unidades, componentes y momentos por separado. Una reacción negativa actúa en oposición a su supuesta flecha. Para un apoyo bilateral, esto es consistente con el modelo. Para un apoyo de contacto unilateral, la reacción debe actuar en una dirección que el apoyo pueda proporcionar. Su signo determina por tanto si el contacto supuesto puede mantenerse.

En una viga sobresaliente, la fuerza puede tener un brazo de palanca más largo que el último apoyo. El equilibrio puede requerir entonces el apoyo opuesto para tirar de la viga hacia abajo. Esto distingue un cojinete simple de una conexión capaz de mantener la estructura hacia abajo.
:::

:::esempio{titolo="Un voladizo y pérdida de contacto"}
La viga mostrada tiene un apoyo articulado en $A$ y un apoyo móvil en $B$. Las distancias son $AB=4\,\mathrm{m}$ y $BD=2\,\mathrm{m}$. En el extremo $D$, una fuerza $P=10\,\mathrm{kN}$ actúa hacia abajo.

::struttura{nodi="A,0,0;B,4,0;D,6,0" aste="A-B;B-D" vincoli="A,cerniera;B,carrello" forze="D,0,-1.1,P" quote="A,B,4 m;B,D,2 m" titolo="Fuerza en el extremo libre del voladizo BD"}

Tomando momentos respecto a $A$ da $4V_B-6\cdot10$, y, por tanto, $V_B=15\,\mathrm{kN}$. El equilibrio vertical da $V_A=-5\,\mathrm{kN}$. Tomando momentos respecto a $B$ como comprobación rinde $(-4)(-5)+2(-10)=0$. El apoyo articulado en $A$ debe ejercer por tanto una fuerza hacia abajo. Una conexión bilateral puede proporcionarlo. Si $A$ se sostuviera simplemente por contacto desde abajo, el signo calculado requeriría una fuerza que el apoyo no podría ejercer. El problema tendría que ser entonces reformulado con una configuración de contacto diferente.
:::

## Fuerzas horizontales en pórticos

:::esempio{titolo="Brazo vertical de una fuerza horizontal"}
El pórtico de pórtico rígido mostrado tiene altura $3\,\mathrm{m}$ y anchura $6\,\mathrm{m}$. Una fuerza $P=12\,\mathrm{kN}$ actúa a la derecha en la altura $3\,\mathrm{m}$. Hay un apoyo articulado en $A$ y un apoyo móvil en una superficie horizontal en $B$. La fuerza aplicada es horizontal, pero su línea de acción se encuentra por encima de los apoyos. Por tanto, produce un momento en sentido horario alrededor de $A$.

::struttura{nodi="A,0,0;C,0,3;D,6,3;B,6,0" aste="A-C;C-D;D-B" vincoli="A,cerniera;B,carrello" forze="C,1.1,0,P" quote="A,C,3 m;C,D,6 m,-0.65" titolo="Fuerza horizontal aplicada en la parte superior del pórtico"}

Las ecuaciones de equilibrio de momentos y fuerza dan
$$
\begin{cases}
6V_B-3\cdot12=0,\\[4pt]
V_A+V_B=0,\\[4pt]
H_A+12=0.
\end{cases}
$$
Se tiene $V_B=6\,\mathrm{kN}$, $V_A=-6\,\mathrm{kN}$ y $H_A=-12\,\mathrm{kN}$. Las dos reacciones verticales tienen magnitudes iguales y direcciones opuestas, formando el par que equilibra el momento de la fuerza horizontal. El componente $H_A$ equilibra la fuerza aplicada en la dirección horizontal.

Una vez que se conocen las reacciones, corte el pórtico en una sección del travesaño y aísle una parte del pórtico. Las reacciones externas en ese cuerpo libre son entonces conocidas. El movimiento desde el equilibrio de toda la estructura al equilibrio de una parte da el esfuerzo axil, el esfuerzo cortante y el momento flector.
:::
