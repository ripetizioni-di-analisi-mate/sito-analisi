---
titolo: "Diagramas de esfuerzos internos N, T y M"
sommario: "Definición del esfuerzo axil, el esfuerzo cortante y el momento flector en una sección de una viga, cálculo a partir del equilibrio de cualquiera de las dos partes y trazado de los diagramas en vigas, vigas Gerber, pórticos y arcos triarticulados."
---

## Esfuerzos y momentos internos en una viga

Las reacciones de apoyo encontradas usando las ecuaciones de equilibrio de la estática muestran cómo una estructura transfiere sus cargas a sus apoyos. Para dimensionar una viga, necesitamos conocer las fuerzas que transmiten sus partes a través de cada sección.

:::definizione{#trave-e-sezione titolo="Viga, eje y sección transversal"}
Una **viga** es un cuerpo con una dimensión, su longitud, mucho mayor que las otras dos. Su geometría se describe por su **eje**, la línea que une los centroides de sus secciones, y sus **secciones transversales**, las regiones planas perpendiculares a ese eje. El capítulo sobre la geometría de masas cubre los centroides y las propiedades de las secciones. En una estructura plana, el eje se encuentra en el plano $xy$ y las cargas actúan en ese plano. Para una viga horizontal recta, la posición viene dada por la coordenada $x$ de la sección centroide. Para una barra inclinada o vertical, la coordenada $s$ se mide a lo largo de su eje.

El tramo corto comprendido entre dos secciones próximas se denomina **elemento de viga**. Proporciona una manera de definir las direcciones positivas de las fuerzas y momentos internos.
:::

:::definizione{#caratteristiche-della-sollecitazione titolo="Resultante de los esfuerzos y momentos internos"}
Considerar una estructura en equilibrio. Una sección $S$ divide su viga en una parte izquierda y una derecha, que ejercen fuerzas distribuidas entre sí a través de $S$. La reducción de este sistema de fuerzas al centroide de la sección da una fuerza y un par equivalentes. Sus componentes son la **fuerza interna y el momento resultante** en $S$:

- el **esfuerzo axil** $N$, la componente de fuerza a lo largo del eje estructural de la viga;
- el **esfuerzo cortante** $T$, la componente de fuerza perpendicular al eje en el plano de la estructura;
- el **momento flector** $M$, momento del par respecto a un eje perpendicular a ese plano.

Por el principio de acción y reacción, la parte derecha ejerce fuerzas y momentos en la parte izquierda iguales y opuestos a los ejercidos por la parte izquierda en la derecha. Así, cada resultante interno tiene un único valor en la sección y actúa en direcciones opuestas en las dos caras. $N$ y $T$ se miden en $\mathrm{kN}$, y $M$ en $\mathrm{kN\,m}$.

::struttura{nodi="A,0,0;B,8,0" aste="A-3 0;5 0-B" vincoli="A,cerniera;B,carrello" forze="3.7 0,0.7,0,N;4.3 0,-0.7,0,N;3.05 -0.9,0,-0.8,T;4.95 -0.1,0,0.8,T" coppie="3 0,1,M;5 0,-1,M" etichette="1.5,-0.9,tramo izquierdo;6.5,-0.9,tramo derecho;4,0.9,S" titolo="Los dos tramos de viga separados por la sección $S$ y las fuerzas internas iguales y opuestas y los momentos que ejercen el uno sobre el otro"}

Estas resultantes se utilizan para evaluar las tensiones en el material: $N$ alarga o acorta la viga, $T$ tiende a deslizarse una sección más allá de la siguiente, y $M$ dobla la viga. Los controles de resistencia, cubiertos en Mecánica Estructural, comienzan con los valores máximos de estos resultados.
:::

## Convenio de signos

Las direcciones de $N$, $T$ y $M$ en la cara izquierda son opuestas a las de la cara derecha. Sus signos se definen por su efecto sobre el elemento de viga, que es el mismo para ambas caras.

:::definizione{#convenzione-di-segno titolo="Convenio de signos"}
Para una viga horizontal orientada de izquierda a derecha, con las fibras de referencia a lo largo de la parte inferior, use los siguientes signos:

- $N$ es positivo a **tracción**, cuando tiende a alargar el elemento;
- $T$ es positivo cuando tiende a girar el elemento *en sentido horario*;
- $M$ es positivo cuando pone a tracción las fibras *inferiores* y curva el elemento con la concavidad hacia arriba.

En la cara derecha del elemento, cuyo punto normal hacia fuera apunta en la dirección de aumento $x$, el positivo $N$ actúa hacia la derecha, $T$ hacia abajo y $M$ en sentido antihorario. En la cara izquierda, el positivo $N$ actúa hacia la izquierda, $T$ hacia arriba y $M$ en sentido horario.

::struttura{poligoni="0,0 1.2,0 1.2,0.8 0,0.8;3.2,0 4.4,0 4.4,0.8 3.2,0.8;6.4,0 7.6,0 7.6,0.8 6.4,0.8" tratteggi="0,0.12 1.2,0.12;3.2,0.12 4.4,0.12;6.4,0.12 7.6,0.12" forze="1.9 0.4,0.7,0,N;-0.7 0.4,-0.7,0,N;4.55 0.05,0,-0.7,T;3.05 0.75,0,0.7,T" coppie="7.75 0.4,1,M;6.25 0.4,-1,M" etichette="0.6,-0.6,N > 0;3.8,-0.6,T > 0;7,-0.6,M > 0" riferimento=0 titolo="Las direcciones positivas de $N$, $T$ y $M$ en las dos caras del elemento. El sombreado identifica las fibras inferiores, que están en tensión cuando $M$ es positivo"}

Con esta convención, en un segmento sujeto a una carga distribuida $q$ (positiva hacia abajo), se mantienen las relaciones $\dfrac{dT}{dx} = -q$ y $\dfrac{dM}{dx} = T$. Se derivan en el capítulo sobre las ecuaciones de equilibrio diferencial para una viga. Un momento flector positivo significa que la viga se hunde, como en una viga simplemente apoyada cargada desde arriba. Un momento flector negativo pone las fibras superiores a tracción, como en el extremo empotrado de un voladizo.
:::

:::definizione{#diagrammi-delle-sollecitazioni titolo="Diagramas de N, T y M"}
**Diagrama** de una fuerza interna o momento que traza su valor contra la posición utilizando el eje de la viga como línea de base. Usar las siguientes convenciones:

- dibujar el diagrama de $M$ en el lado de las **fibras a tracción**, por debajo del eje donde $M > 0$ y por encima de donde $M < 0$, sin etiquetas de signos;
- dibujar los diagramas de $N$ y $T$ con valores positivos por encima del eje y etiquetarlos con $+$ y $-$ signos;
- Marcar los valores al final de cada segmento y en máximos y mínimos.

Los diagramas identifican las secciones más cargadas de la viga y el lado a tracción. Esta información determina, por ejemplo, dónde se necesita acero de refuerzo en una viga de hormigón armado.
:::

## Análisis por secciones

Una vez conocidas las reacciones de apoyo, las fuerzas internas y los momentos se pueden encontrar tomando una parte de la estructura en equilibrio.

::::teorema{#calcolo-per-sezioni titolo="Cálculo de esfuerzos y momentos internos por secciones"}
Considerar una estructura en equilibrio bajo sus cargas y reacciones de apoyo, y deje que $S$ sea una sección a través de ella. Entonces $N$, $T$ y $M$ en $S$ son las resultantes internas que, aplicadas a la cara de corte de la parte izquierda, equilibran todas las fuerzas externas (cargas y reacciones) sobre esa parte. Tomando la parte derecha en equilibrio da los mismos valores.

Este resultado reduce el cálculo de $N$, $T$ y $M$ en una sección a tres ecuaciones de equilibrio con tres incógnitas, una por ecuación. La parte más simple de analizar es la que tiene menos fuerzas. Para un voladizo, elija la parte que contiene el extremo libre, dado que no hay reacciones de apoyo que actúen sobre él.

:::dimostrazione
Cada parte de un cuerpo en equilibrio está en equilibrio cuando las fuerzas transmitidas por el resto del cuerpo están incluidas. Sea $R^{\mathrm{izquierda}}_x$ y $R^{\mathrm{izquierda}}_y$ los componentes de la fuerza externa resultante sobre la parte izquierda y $M^{\mathrm{izquierda}}_S$ su momento respecto al centroide de $S$, positivo en sentido antihorario. En la cara derecha de la parte izquierda, el positivo $N$ actúa hacia la derecha, $T$ hacia abajo y $M$ en sentido antihorario. Tomando momentos sobre el centroide de $S$ da las siguientes ecuaciones de equilibrio para la parte izquierda:
$$
\begin{cases}
R^{\mathrm{izquierda}}_x + N = 0 \\[4pt]
R^{\mathrm{izquierda}}_y - T = 0 \\[4pt]
M^{\mathrm{izquierda}}_S + M = 0
\end{cases}
$$
y los momentos de $N$ y $T$ sobre ese punto se anulan porque ambas líneas de acción pasan a través de él. El sistema tiene una solución única, y, por tanto, se determinan $N$, $T$ y $M$.

En la parte derecha, el positivo $N$ actúa hacia la izquierda, $T$ hacia arriba y $M$ en sentido horario. Las mismas ecuaciones dan $N = R^{\mathrm{derecha}}_x$, $T = -R^{\mathrm{derecha}}_y$ y $M = M^{\mathrm{derecha}}_S$. Las fuerzas externas en las dos partes se combinan para dar todas las fuerzas externas en la estructura, que están en equilibrio. Por tanto, $R^{\mathrm{derecha}}_x = -R^{\mathrm{izquierda}}_x$, $R^{\mathrm{derecha}}_y = -R^{\mathrm{izquierda}}_y$ y $M^{\mathrm{derecha}}_S = -M^{\mathrm{izquierda}}_S$. Las dos partes dan por tanto, las mismas resultantes internas.
:::
::::

:::osservazione{#regole-pratiche titolo="Ecuaciones de cálculo para una viga horizontal"}
La prueba proporciona las fórmulas utilizadas en los ejercicios. Usando las fuerzas externas que actúan a la izquierda de la sección $S$ da
$$
N = -R^{\mathrm{izquierda}}_x ,
\qquad
T = R^{\mathrm{izquierda}}_y ,
\qquad
M = -M^{\mathrm{izquierda}}_S ;
$$
y el uso de las fuerzas externas a su derecha da
$$
N = R^{\mathrm{derecha}}_x ,
\qquad
T = -R^{\mathrm{derecha}}_y ,
\qquad
M = M^{\mathrm{derecha}}_S .
$$
En palabras, usando la parte izquierda, el cortante es igual a la suma de las componentes de la fuerza vertical, tomada como positiva hacia arriba. El momento flector es igual a la suma de sus momentos respecto a $S$, tomados como positivos *en sentido horario*. Por ejemplo, considérese una viga simplemente apoyada con una reacción hacia arriba $V_A = 8\,\mathrm{kN}$ en $A$ y sin carga sobre la primera $2\,\mathrm{m}$. A una distancia $1{,}5\,\mathrm{m}$ de $A$, los resultados son $T = 8\,\mathrm{kN}$ y $M = 8 \cdot 1{,}5 = 12\,\mathrm{kN\,m}$ porque $V_A$ produce un momento en sentido horario alrededor de la sección.
:::

## Fuerzas concentradas

Entre dos puntos donde la carga cambia, cada fuerza interna o momento se describe mediante una sola expresión. Estos intervalos se llaman **segmentos**, y los diagramas se construyen un segmento a la vez.

::::teorema{#andamento-nei-campi titolo="Variación a lo largo de un segmento cargado uniformemente"}
Sea $(a, b)$ un segmento de una viga horizontal que lleva solamente una carga descendente uniforme $q$, que puede ser cero. Sea $N_a$, $T_a$ y $M_a$ los valores inmediatamente a la derecha de $a$. Por $a < x < b$,
$$
N(x) = N_a ,
\qquad
T(x) = T_a - q\,(x - a) ,
\qquad
M(x) = M_a + T_a\,(x - a) - \frac{q\,(x - a)^2}{2} .
$$
En segmentos descargados, $T$ es constante y $M$ es lineal. En segmentos uniformemente cargados, $T$ es lineal y $M$ es parabólico. Además, la derivada de $M$ es $T$, y, por tanto, en cada punto la pendiente del diagrama $M$ es igual al esfuerzo cortante.

:::dimostrazione
Las fuerzas a la izquierda de la sección en $x$ son las que están a la izquierda de $a$ junto con la carga sobre el segmento de $a$ a $x$. Su resultante $q\,(x - a)$ actúa hacia abajo que pasa por el punto medio del segmento. La resultante horizontal no cambia, y, por tanto, las ecuaciones de trabajo dan $N$ igual a $N_a$. La resultante vertical disminuye en $q\,(x - a)$, y, por tanto, $T(x) = T_a - q\,(x - a)$. Por momentos, utilice la fórmula de cambio de momento-centro del capítulo sobre sistemas de fuerza. El momento respecto a $x$ de las fuerzas a la izquierda de $a$ es $M^{\mathrm{izquierda}}_a - (x - a)\,T_a$. La carga sobre el segmento tiene un brazo $\dfrac{x - a}{2}$ de momento y un momento $\dfrac{q\,(x - a)^2}{2}$ en sentido antihorario. La inversión del signo de acuerdo con la regla $M = -M^{\mathrm{izquierda}}_S$ da la expresión para $M(x)$, y la diferenciación da $T(x)$.
:::
::::

::::teorema{#salto-del-taglio titolo="Salto del cortante bajo una fuerza concentrada"}
En la coordenada $x_0$, supongamos que una fuerza concentrada actúa con los componentes $F_x$ y $F_y$. De izquierda a derecha, en el $x_0$.
$$
N(x_0^+) - N(x_0^-) = -F_x ,
\qquad
T(x_0^+) - T(x_0^-) = F_y ,
$$
$M$ es continua. Por tanto, una fuerza vertical hacia abajo $F$ hace descender el diagrama de cortante en $F$. El diagrama $M$ tiene una **esquina** en $x_0$, dado que los dos valores de cortante diferentes son las pendientes inmediatamente a la izquierda y a la derecha.

:::dimostrazione
Las fuerzas a la izquierda de una sección justo a la derecha de $x_0$ son las de una sección justo a su izquierda más la fuerza aplicada en $x_0$. Por las ecuaciones de trabajo, $N$ cambia por $-F_x$ y $T$ por $F_y$. El momento de la fuerza puntual alrededor de una sección que se aproxima a $x_0$ tiende a cero porque el brazo de palanca tiende a cero. $M$ no tiene salto.
:::
::::

:::esempio{titolo="Viga biapoyada bajo una carga puntual"}
La viga $AB$ tiene una longitud $6\,\mathrm{m}$ con un apoyo articulado en $A$ y un apoyo móvil en $B$. En $C$, una distancia $2\,\mathrm{m}$ desde $A$, lleva la fuerza hacia abajo $F = 12\,\mathrm{kN}$. Las reacciones son $H_A = 0$, $V_A = 8\,\mathrm{kN}$ y $V_B = 4\,\mathrm{kN}$, con ambas reacciones verticales hacia arriba. En el segmento $AC$ la única fuerza a la izquierda es $V_A$, dando $T = 8\,\mathrm{kN}$ y $M = 8x$. En el segmento $CB$ la parte derecha es más sencilla porque contiene solo $V_B$, dando $T = -4\,\mathrm{kN}$ y $M = 4\,(6 - x)$. En $C$, el cortante cae en $12\,\mathrm{kN}$, es decir, en $F$. El momento flector alcanza su máximo $M_C = 16\,\mathrm{kN\,m}$, igual a $\dfrac{F a b}{L}$ con $a = 2\,\mathrm{m}$, $b = 4\,\mathrm{m}$ y $L = 6\,\mathrm{m}$.

::struttura{nodi="A,0,0;C,2,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,2,0,8;2,0,6,0,-4" segni=1 titolo="Diagrama de cortante $T$ ($\mathrm{kN}$)"}

::struttura{nodi="A,0,0;C,2,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,2,0,8*s;2,0,6,0,-4*s+16" verso=-1 forze="C,0,-1.5,F" titolo="Diagrama de momentos flectores $M$ ($\mathrm{kN\,m}$)"}
:::

## Cargas distribuidas

Bajo una carga distribuida, el diagrama de momentos flectores es curvo, y su máximo generalmente se encuentra dentro de un segmento.

:::esempio{titolo="Viga biapoyada bajo una carga uniforme"}
La viga $AB$ de longitud $L = 6\,\mathrm{m}$ está simplemente apoyada en ambos extremos y soporta la carga uniforme $q = 4\,\mathrm{kN/m}$ en todo su tramo. Simetría, $V_A = V_B = \dfrac{qL}{2} = 12\,\mathrm{kN}$. La parte a la izquierda de una sección en la coordenada $x$ lleva la reacción $V_A$ y la carga $q x$ con el brazo de palanca $\dfrac{x}{2}$, dando
$$
T(x) = 12 - 4x ,
\qquad
M(x) = 12x - 4x \cdot \frac{x}{2} = 12x - 2x^2 .
$$
El cortante se anula en el entrehierro, donde el momento flector es $M(3) = 18\,\mathrm{kN\,m}$, o $\dfrac{qL^2}{8}$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,6,0,-2*s^2+12*s" verso=-1 carichi="A,B,0.6,0.6,q" titolo="Diagrama de momentos flectores $M$ ($\mathrm{kN\,m}$)"}
:::

:::osservazione{#momento-massimo titolo="Momento máximo donde se anula el cortante"}
Por el resultado para un segmento uniformemente cargado, la derivada de $M$ es $T$. Así, dentro de un segmento se produce un momento flector extremo en una sección donde se anula el cortante. Un extremo también puede ocurrir en un límite de segmento donde el cortante cambia de signo a través de un salto. Para encontrar el momento máximo dentro de un segmento, resolver $T(x) = 0$ y sustituir la coordenada resultante en $M(x)$. La relación $\dfrac{dM}{dx} = T$ se mantiene para cualquier carga distribuida, como se deriva en el capítulo sobre ecuaciones de equilibrio diferencial para una viga.
:::

:::esempio{titolo="Voladizo bajo una carga triangular"}
El voladizo $AB$, de longitud $L = 3\,\mathrm{m}$, está empotrado en $A$. Su carga triangular es $q_0 = 6\,\mathrm{kN/m}$ en $A$ y cero en el extremo libre $B$. Considerar la parte a la derecha de la sección en $x$, que no lleva reacciones de apoyo. La carga sobre ella forma un triángulo de base $3 - x$ y altura $2\,(3 - x)$. Su resultante $(3 - x)^2$ actúa hacia abajo un tercio de la longitud de la base desde la sección. Las ecuaciones de trabajo dan
$$
T(x) = (3 - x)^2 ,
\qquad
M(x) = -(3 - x)^2 \cdot \frac{3 - x}{3} = -\frac{(3 - x)^3}{3} .
$$
El esfuerzo cortante es cuadrático y el momento flector cúbico. En el empotramiento, $T = 9\,\mathrm{kN}$ y $M = -9\,\mathrm{kN\,m}$, con las fibras superiores a tracción. Las reacciones correspondientes son $V_A = 9\,\mathrm{kN}$ hacia arriba y $M_A = 9\,\mathrm{kN\,m}$ en sentido antihorario.
:::

## Pares concentrados y voladizos

::::teorema{#salto-del-momento titolo="Salto del momento en un par concentrado"}
En la sección con la coordenada $x_0$, supongamos que actúa un par concentrado $\mathcal{M}$, positivo en sentido antihorario. Entonces
$$
M(x_0^+) - M(x_0^-) = -\mathcal{M} ,
$$
mientras que $N$ y $T$ son continuos. Un par en sentido antihorario reduce el valor de $M$ por $\mathcal{M}$, mientras que un par en sentido horario lo aumenta. Las pendientes en cada lado coinciden porque el cortante no cambia.

:::dimostrazione
Las fuerzas a la izquierda de una sección justo a la derecha de $x_0$ son las que están justo a su izquierda más el par $\mathcal{M}$. La par tiene una fuerza resultante cero, y, por tanto, $N$ y $T$ no cambian. Su momento es $\mathcal{M}$ sobre cualquier punto. Por tanto, por la regla $M = -M^{\mathrm{izquierda}}_S$ el momento flector cambia en $-\mathcal{M}$.
:::
::::

:::esempio{titolo="Viga biapoyada bajo un par"}
La viga $AB$ de longitud $6\,\mathrm{m}$ está simplemente apoyada en sus extremos. En $C$, una distancia $2\,\mathrm{m}$ desde $A$, lleva el par $\mathcal{M} = 12\,\mathrm{kN\,m}$ en sentido antihorario. Tomando momentos respecto a $B$ da $V_A = \dfrac{\mathcal{M}}{L} = 2\,\mathrm{kN}$ hacia arriba, y el equilibrio de fuerza vertical da $V_B = -2\,\mathrm{kN}$, u $2\,\mathrm{kN}$ hacia abajo. El cortante es $2\,\mathrm{kN}$ a lo largo de la viga. El momento flector es $M = 2x$ en el segmento $AC$ y $M = 2x - 12$ en el segmento $CB$. En $C$, cae de $4\,\mathrm{kN\,m}$ a $-8\,\mathrm{kN\,m}$, y los dos segmentos lineales del diagrama son paralelos.

::struttura{nodi="A,0,0;C,2,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" diagramma="0,0,2,0,2*s;2,0,6,0,2*s-8" verso=-1 coppie="C,1,ℳ" titolo="Diagrama de momentos flectores $M$ ($\mathrm{kN\,m}$)"}
:::

:::esempio{titolo="Viga con voladizo"}
La viga $AC$, de longitud $6\,\mathrm{m}$, tiene un apoyo articulado en $A$ y un apoyo móvil en $B$ a una distancia $4\,\mathrm{m}$ de $A$. El tramo $BC$ es un **voladizo**. La carga uniforme $q = 3\,\mathrm{kN/m}$ actúa sobre $AB$ y la fuerza descendente $F = 4\,\mathrm{kN}$ actúa en el extremo libre $C$. El equilibrio de momentos respecto a $A$ da $4\,V_B - 12 \cdot 2 - 4 \cdot 6 = 0$, por tanto, $V_B = 12\,\mathrm{kN}$, y el equilibrio vertical da $V_A = 4\,\mathrm{kN}$. Ambas reacciones actúan hacia arriba. En el segmento $AB$,
$$
T(x) = 4 - 3x ,
\qquad
M(x) = 4x - \frac{3x^2}{2} ;
$$
mientras que en el voladizo, usando la parte derecha da $T = 4\,\mathrm{kN}$ y $M = -4\,(6 - x)$. En $B$, el cortante se eleva $12\,\mathrm{kN}$, o $V_B$, y el momento es igual a $-8\,\mathrm{kN\,m}$. El cortante se anula en $x = \dfrac{4}{3}\,\mathrm{m}$, donde el momento positivo alcanza su máximo $\dfrac{8}{3}\,\mathrm{kN\,m} \approx 2{,}67\,\mathrm{kN\,m}$. El voladizo hace que el momento sobre el apoyo sea negativo y pone las fibras superiores a tracción.

::struttura{nodi="A,0,0;B,4,0;C,6,0" aste="A-C" vincoli="A,cerniera;B,carrello" diagramma="0,0,4,0,-1.5*s^2+4*s;4,0,6,0,4*s-8" verso=-1 titolo="Diagrama de momentos flectores $M$ ($\mathrm{kN\,m}$)"}
:::

## Vigas Gerber

En una viga Gerber las reacciones y las fuerzas de articulación articuladas internas se pueden encontrar separando la viga en segmentos, como en el capítulo sobre estructuras compuestas. Una vez conocidas las reacciones, la viga puede analizarse como un conjunto continuo.

:::osservazione{#cerniera-interna titolo="Momento flector nulo en una rótula interna"}
Una rótula interna transmite fuerzas $X_C$ y $Y_C$ entre los dos segmentos, pero no par. El momento flector en la rótula es el momento transmitido entre los segmentos, y, por tanto, es cero, $M_C = 0$. Si no actúan fuerzas concentradas en la rótula, $N$ y $T$ son continuas, y el diagrama de momento pasa a través de la rótula sin un salto o una esquina. La condición $M_C = 0$ también proporciona una comprobación numérica.
:::

:::esempio{titolo="Viga Gerber bajo una carga uniforme"}
La viga $AB$, de longitud $6\,\mathrm{m}$, está empotrada en $A$, tiene una rótula interna en $C$ a una distancia $2\,\mathrm{m}$ de $A$, y descansa sobre un apoyo móvil en $B$. La carga uniforme $q = 2\,\mathrm{kN/m}$ actúa sobre toda la viga. El segmento $CB$, soportado en $C$ y $B$, lleva $8\,\mathrm{kN}$, y, por tanto, $V_B = 4\,\mathrm{kN}$ y el segmento $CB$ se apoya en el segmento $AC$ con una fuerza de $4\,\mathrm{kN}$. Para toda la viga, el equilibrio da $V_A = 8\,\mathrm{kN}$ hacia arriba y $M_A = 12\,\mathrm{kN\,m}$ en sentido antihorario. Usando la parte a la izquierda de una sección en $x$ da
$$
T(x) = 8 - 2x ,
\qquad
M(x) = -12 + 8x - x^2 ,
$$
una expresión única sobre toda la viga porque la carga distribuida es la misma en todas partes. El momento se anula en la rótula $C$ y alcanza su máximo positivo $4\,\mathrm{kN\,m}$ en $x = 4\,\mathrm{m}$, donde $T = 0$.

::struttura{nodi="A,0,0;C,2,0;B,6,0" aste="A-B" vincoli="A,incastro,180;B,carrello" cerniere="C" diagramma="0,0,2,0,-s^2+8*s-12;2,0,6,0,-s^2+4*s" verso=-1 titolo="Diagrama de momentos flectores $M$ ($\mathrm{kN\,m}$)"}
:::

## Pórticos con barras verticales e inclinadas

Las barras de un pórtico siguen distintas direcciones, por lo que *izquierda*, *derecha*, *arriba* y *abajo* deben interpretarse con respecto a cada barra.

:::definizione{#fibre-di-riferimento titolo="Orientación y fibras de referencia de las barras"}
Elegir una **orientación** para cada barra de pórtico para definir la coordenada $s$ a lo largo de su eje. Incuba las **fibras de referencia** de la derecha cuando mires en esa dirección. Gira el boceto hasta que la barra se extienda horizontalmente de izquierda a derecha. Las fibras rayadas están entonces en la parte inferior, y se aplican las ecuaciones de convención y trabajo de los signos de viga estructurales horizontales: $M > 0$ pone las fibras rayadas a tracción y $T > 0$ tiende a girar el elemento en sentido horario. La convención de esfuerzo axil es independiente de la orientación: $N > 0$ denota tensión.

Para un pórtico, la orientación habitual sigue la estructura de una base a la otra: arriba de la columna izquierda, a través de la viga y abajo de la columna derecha. Las fibras rayadas están entonces en el interior a lo largo del pórtico. En cuanto a una viga, el diagrama $M$ se dibuja en el lado de tensión.
:::

:::osservazione{#aste-inclinate titolo="Componentes paralelas y perpendiculares a una barra"}
Consideremos una barra que forma un ángulo $\alpha$ con el eje $x$, orientado a lo largo del vector unitario $\hat{t} = (\cos\alpha, \sin\alpha)$. Sea $\hat{n} = (-\sin\alpha, \cos\alpha)$ el vector unitario obtenido girando ese vector $90^\circ$ en sentido antihorario. Las ecuaciones de trabajo se convierten
$$
N = -\big( R^{\mathrm{izquierda}}_x \cos\alpha + R^{\mathrm{izquierda}}_y \sin\alpha \big) ,
\qquad
T = -R^{\mathrm{izquierda}}_x \sin\alpha + R^{\mathrm{izquierda}}_y \cos\alpha ,
\qquad
M = -M^{\mathrm{izquierda}}_S ,
$$
donde *izquierda* denota la porción que precede a la sección en la dirección elegida. En $\alpha = 0$ recuperamos las ecuaciones de viga horizontal. Para una columna orientada de abajo hacia arriba, con $\alpha = 90^\circ$, las relaciones son $N = -R^{\mathrm{izquierda}}_y$ y $T = -R^{\mathrm{izquierda}}_x$. Una fuerza vertical sobre una barra inclinada contribuye así tanto al esfuerzo axil como al cizallamiento.
:::

::::teorema{#nodo-rigido titolo="Continuidad del momento en un nudo rígido"}
Considerar un nudo rígida que conecta dos barras orientadas en sucesión, con las fibras de referencia rayadas a la derecha de esa orientación en ambas barras. Supongamos que a lo sumo una fuerza concentrada actúa en la articulación. El momento flector al final de la primera barra es entonces igual al inicio de la segunda. Si también se aplica un par $\mathcal{M}$ en sentido antihorario, el momento flector cambia en $-\mathcal{M}$, igual que en una viga recta.

Para un pórtico orientado de una base a la otra, el diagrama $M$ permanece por tanto en el mismo lado que cruza desde la columna a la viga. Si las fibras interiores de la columna están a tracción, las fibras interiores de la viga también están a tracción.

:::dimostrazione
Aísle la porción entre una sección en la primera barra y una en la segunda, cada una a una distancia $\varepsilon$ del nudo. La primera sección es una cara izquierda en la dirección elegida, con un momento $M_1$ en sentido horario. El segundo es una cara derecha, con un momento en sentido antihorario $M_2$. El equilibrio de momentos respecto a la articulación da $M_2 - M_1$ más los momentos de las fuerzas en las dos caras y de cualquier fuerza aplicada en la articulación, todos iguales a cero. Estas fuerzas tienen brazos de las fuerzas de como máximo $\varepsilon$, y, por tanto, como $\varepsilon \to 0$ el resultado es $M_2 = M_1$. Con un par $\mathcal{M}$ en el nudo, la ecuación se convierte en $M_2 - M_1 + \mathcal{M} = 0$.
:::
::::

:::esempio{titolo="Pórtico sometido a una fuerza horizontal"}
El pórtico de pórtico $ABCD$ tiene columnas $AB$ y $DC$ de altura $4\,\mathrm{m}$ y una viga transversal $BC$ de longitud $4\,\mathrm{m}$. Tiene un apoyo articulado en $A$ y un apoyo móvil en $D$ y lleva en $B$ una fuerza horizontal $F = 6\,\mathrm{kN}$ a la derecha. Las reacciones son $H_A = -6\,\mathrm{kN}$, o $6\,\mathrm{kN}$ a la izquierda, $V_A = -6\,\mathrm{kN}$, u $6\,\mathrm{kN}$ hacia abajo, y $V_D = 6\,\mathrm{kN}$ hacia arriba. Orientar el pórtico de $A$ a $D$, con las fibras de referencia rayadas en el interior.

- Columna $AB$, con $s$ medido a partir de $A$. La parte que precede a la sección lleva $H_A$ con el brazo de palanca $s$, dando $M = 6s$, un momento positivo que pone las fibras interiores a tracción. Las otras resultantes son $N = 6\,\mathrm{kN}$ a tracción y $T = 6\,\mathrm{kN}$.
- Travesaño $BC$, con $s$ medido desde $B$. La parte que sigue a la sección lleva solamente $V_D$, dando $M = 6\,(4 - s)$, desde $24\,\mathrm{kN\,m}$ en $B$ hasta cero en $C$. Los otros resultados son $T = -6\,\mathrm{kN}$ y $N = 0$.
- Columna $CD$. La fuerza $V_D$ actúa a lo largo del eje, y, por tanto, $M = 0$, $T = 0$, y $N = -6\,\mathrm{kN}$, con la columna a compresión.

En $B$, el momento flector es $24\,\mathrm{kN\,m}$ tanto en la parte superior de la columna como en el inicio del travesaño. Las fibras interiores están a tracción en ambas barras, como lo requiere el teorema de unión rígida.

::struttura{nodi="A,0,0;B,0,4;C,4,4;D,4,0" aste="A-B;B-C;C-D" vincoli="A,cerniera;D,carrello" diagramma="0,0,0,4,6*s;0,4,4,4,-6*s+24;4,4,4,0,0" verso=-1 scala=0.025 numeri=0 etichette="-0.35,3.7,24" titolo="Diagrama de momentos flectores $M$ ($\mathrm{kN\,m}$)"}
:::

## Arco triarticulado

Un arco triarticulado con segmentos rectos se puede analizar como un pórtico. El empuje horizontal que se encuentra en el capítulo sobre estructuras compuestas comprime el travesaño y produce momentos opuestos en signo a los de una viga simplemente apoyada.

:::osservazione{#asta-tra-due-cerniere titolo="Barra sin carga entre dos rótulas"}
Considerar una barra recta fijada al resto de la estructura en ambos extremos, sin cargas a lo largo de su longitud. La barra está en equilibrio bajo las dos fuerzas articuladas del nudo solas. Estas fuerzas son por tanto iguales y opuestas y actúan a lo largo de la línea que une las rótulas, que coincide con el eje de la barra. Así, en cada sección $T = 0$, $M = 0$ y $N$ es constante. La barra actúa como una barra de dos fuerzas. En un arco triarticulado compuesto por dos de tales barras rectas con una sola fuerza aplicada en la corona, ambas barras cumplen estas condiciones y solo llevan compresión.
:::

:::esempio{titolo="Pórtico triarticulado bajo carga uniforme"}
El pórtico está fijado en las bases $A$ y $B$. Las columnas $AD$ y $BE$ tienen una altura $4\,\mathrm{m}$, y la viga transversal $DE$ de longitud $6\,\mathrm{m}$ tiene un nudo $C$ articulado interna en el medio del tramo. La carga uniforme $q = 4\,\mathrm{kN/m}$ actúa sobre el travesaño. Simetría, $V_A = V_B = 12\,\mathrm{kN}$. La condición de momento cero en $C$ para la parte izquierda da un empuje hacia la derecha $H_A = \dfrac{9}{2}\,\mathrm{kN}$, y el equilibrio de fuerza horizontal da $H_B = -\dfrac{9}{2}\,\mathrm{kN}$, dirigido hacia la izquierda. Orientar el pórtico desde $A$ a $B$ con las fibras interiores rayadas.

- Columna $AD$: $M = -\dfrac{9}{2}\,s$, y, por tanto, las fibras exteriores están a tracción y en $D$ el momento es $M = -18\,\mathrm{kN\,m}$. El resto de los resultados son $N = -12\,\mathrm{kN}$.
- El travesaño $DE$, con $s$ medido desde $D$: $M = -18 + 12s - 2s^2$, que se anula a $C$ para $s = 3\,\mathrm{m}$ y vuelve a $-18\,\mathrm{kN\,m}$ en $E$. El esfuerzo axil es $N = -\dfrac{9}{2}\,\mathrm{kN}$, y, por tanto, el empuje pone el travesaño a compresión.
- Columna $EB$: por simetría, $M$ varía de $-18\,\mathrm{kN\,m}$ en $E$ a cero en $B$.

Sin el empuje, el travesaño actuaría como una viga simplemente apoyada con un momento máximo $\dfrac{qL^2}{8} = 18\,\mathrm{kN\,m}$ en el medio del tramo. El empuje desplaza el diagrama hacia las fibras exteriores y reduce el momento a cero en la rótula $C$.

::struttura{nodi="A,0,0;D,0,4;C,3,4;E,6,4;B,6,0" aste="A-D;D-E;E-B" vincoli="A,cerniera;B,cerniera" cerniere="C" diagramma="0,0,0,4,-4.5*s;0,4,3,4,-2*s^2+12*s-18;3,4,6,4,-2*s^2;6,4,6,0,4.5*s-18" verso=-1 titolo="Diagrama de momentos flectores $M$ ($\mathrm{kN\,m}$)"}
:::
