---
titolo: "Cerchas, método de los nudos y método de las secciones de Ritter"
sommario: "Identificación de cerchas isostáticas y determinación de los esfuerzos en sus barras mediante el equilibrio de nudos y el método de las secciones de Ritter."
---

## El modelo de cercha

Las cerchas son estructuras ligeras hechas de barras delgadas dispuestas en triángulos. Ejemplos incluyen cerchas de techo, puentes, torres de celosía y grúas. El siguiente modelo reduce su análisis al equilibrio de puntos individuales.

:::definizione{#travatura-reticolare titolo="Cercha"}
Una **cercha** plana es un conjunto de barras unidas por sus extremos en puntos denominados **nudos**. El modelo hace las siguientes suposiciones.

- Los bares están rectos. Su peso propio es insignificante o ya se ha repartido entre las articulaciones.
- Los nudos son apoyos articulados ideales sin fricción, y, por tanto, cada barra puede girar libremente en sus extremos.
- Las cargas externas y las reacciones de apoyo actúan solo en las articulaciones.

Sea $n$ el número de nudos, $a$ el de barras y $v$ el de restricciones escalares externas (un apoyo articulado cuenta como $2$ y un apoyo móvil o una biela como $1$). Las cerchas reales tienen juntas soldadas o atornilladas. Aun así, el modelo de unión por apoyo articulado proporciona una buena estimación de las fuerzas de la barra cuando las barras son delgadas y se aplican cargas en los nudos, y forma la base para dimensionar las barras.

::struttura{nodi="A,0,0;B,3,0;C,6,0;D,9,0;E,12,0;F,3,4;G,6,4;H,9,4" aste="A-B;B-C;C-D;D-E;F-G;G-H;A-F;E-H;B-F;C-G;D-H;F-C;H-C" reticolare=1 vincoli="A,cerniera;E,carrello" forze="F,0,-1.5,P;G,0,-1.5,P;H,0,-1.5,P" quote="A,B,3 m,1.3;B,C,3 m,1.3;C,D,3 m,1.3;D,E,3 m,1.3;12 0,12 4,4 m,0.8" titolo="Cercha con $n = 8$ nudos, $a = 13$ barras y $v = 3$ restricciones escalares externas, cargado en los nudos de cordón superior"}

:::

::::teorema{#aste-solo-sforzo-normale titolo="Las barras de una cercha solo transmiten esfuerzo axil"}
Bajo los supuestos del modelo, cada barra de una estructura de entramado en equilibrio está sujeta a dos fuerzas iguales y opuestas. Estos actúan en sus extremos a lo largo de su eje. La barra está por tanto a tracción o compresión, y la única fuerza interna en cualquier sección es un esfuerzo axil que es constante a lo largo de la barra. Una barra de este tipo se denomina **barra sometida a dos fuerzas**. Un solo número describe su carga interna.

:::dimostrazione
Un cuerpo en equilibrio bajo solo dos fuerzas debe tener ambas fuerzas en la misma línea de acción. Aislar la barra $AB$. No hay cargas que actúen a lo largo de él y su peso es despreciable, y, por tanto, las únicas fuerzas sobre él provienen de los apoyos articulados $A$ y $B$. Debido a que los apoyos articulados no tienen fricción, no transmiten pares. Las dos fuerzas sobre la barra son por tanto, $\vec{F}_A$ en $A$ y $\vec{F}_B$ en $B$. El equilibrio de fuerzas da $\vec{F}_B = -\vec{F}_A$. Tomar momentos respecto a $A$ requiere que el momento de $\vec{F}_B$ alrededor de $A$ sea cero, y, por tanto, la línea de acción de $\vec{F}_B$ pasa a través de $A$. Ambas fuerzas actúan por tanto a lo largo de la línea $AB$, que es el eje de una barra recta. Si la barra se corta en cualquier sección, el equilibrio de cualquiera de las partes requiere un esfuerzo axil igual a $|\vec{F}_A|$ en el corte. El esfuerzo axil es, por tanto, la misma en cada sección.
:::
::::

:::definizione{#sforzo-nelle-aste titolo="Esfuerzo en una barra y convenio de signos"}
El **esfuerzo de la barra** $N_{AB}$ en la barra $AB$ es su esfuerzo axil constante, positivo a **tracción** y negativo a **compresión**. En la articulación $A$ la barra ejerce la fuerza
$$
\vec{N}_{AB} \text{ aplicado en } A = N_{AB}\,\hat{e}_{AB} ,
\qquad
\hat{e}_{AB} = \frac{\overrightarrow{AB}}{L_{AB}} ,
$$
donde $\hat{e}_{AB}$ es el vector unitario dirigido desde $A$ hacia $B$ y $L_{AB}$ es la longitud de la barra. Una barra a tracción *atrae* los nudos hacia sí, mientras que una barra a compresión los *empuja* en sentido contrario. Esta convención nos permite escribir las ecuaciones conjuntas con todas las fuerzas de barra desconocidas asumidas por tracción. El signo de cada resultado identifica entonces la tensión o la compresión. Por ejemplo, $N_{AB} = -20\,\mathrm{kN}$ significa que la barra $AB$ lleva una fuerza de compresión de magnitud $20\,\mathrm{kN}$.

::struttura{nodi="A,0,0;B,4,0" aste="A-B" reticolare=1 forze="-1.3 0,-1.3,0,;5.3 0,1.3,0," etichette="-1.1,0.35,N_AB;4.6,0.35,N_AB" riferimento=0 titolo="Barra a tracción. Los nudos tiran de sus extremos hacia fuera con fuerzas de magnitud $N_{AB} > 0$. La barra ejerce sobre cada nudo una fuerza igual y opuesta, dirigida hacia la barra"}

:::

## Recuento de barras y restricciones

Antes de encontrar las fuerzas de barra, compruebe si la cercha es isostática. El recuento se deriva de eso para un sistema de cuerpos rígidos.

:::richiamo{titolo="Recuento de restricciones en un sistema de sólidos rígidos"}
Un sistema plano de $c$ cuerpos rígidos tiene $3c$ grados de libertad antes de que se introduzcan restricciones. Si $s$ es el número de restricciones escalares, $l$ el grado de inestabilidad cinemática, y $i$ el grado de hiperestaticidad, entonces $3c - s = l - i$. Un apoyo articulado que conecta $k$ cuerpos proporciona el equivalente a $2(k - 1)$ restricciones escalares. El capítulo sobre restricciones y análisis cinemático utiliza $n$ para el número de órganos. Aquí $n$ denota el número de juntas.
:::

::::teorema{#regola-2n titolo="La condición 2n = a + v"}
Considerar una cercha con $n$ juntas, $a$ barras y $v$ restricciones escalares externas. Dejemos que $l$ y $i$ denoten sus grados de inestabilidad cinemática e hiperestaticidad. Entonces
$$
2n - (a + v) = l - i .
$$
Por tanto, la condición $2n = a + v$ es *necesaria* para que la cercha sea isostática ($l = i = 0$). Si es $2n > a + v$, la cercha es inestable. Si es $2n < a + v$, es hiperestático. Para la cercha Pratt de la luz $12\,\mathrm{m}$ que lleva tres fuerzas $P$, $2n = 16$ y $a + v = 13 + 3 = 16$, y, por tanto, la condición se mantiene.

:::dimostrazione
Trata cada barra como un cuerpo rígido. Hay $c = a$ cuerpos y $3a$ grados de libertad. Ahora cuenta las restricciones escalares. En el nudo $j$, las $k_j$ barras se encuentran en un apoyo articulado equivalente a $2(k_j - 1)$ restricciones escalares. También hay $v$ restricciones externas. Cada barra tiene dos extremos, y, por tanto, $\sum_j k_j = 2a$, dando
$$
s = \sum_{j = 1}^{n} 2(k_j - 1) + v = 4a - 2n + v .
$$
La sustitución en $3c - s = l - i$ da $3a - 4a + 2n - v = l - i$, o $2n - (a + v) = l - i$. Si es $2n > a + v$, entonces $l - i > 0$ y, por tanto, $l \geq 1$. Si es $2n < a + v$, entonces $i \geq 1$.
:::
::::

:::attenzione
La condición $2n = a + v$ no es suficiente. La cercha mostrada tiene $n = 6$, $a = 9$ y $v = 3$, dando $2n = a + v = 12$. El primer panel tiene dos diagonales y el segundo no tiene ninguna. El cuadrilátero $BCGE$ puede cambiar de forma a medida que sus barras giran en sus juntas, y, por tanto, la cercha es inestable ($l = 1$). Una barra en el primer panel es redundante, y, por tanto, la cercha también es hiperestática ($i = 1$). La disposición de las barras y apoyos debe verificarse junto con el recuento.

::struttura{nodi="A,0,0;B,3,0;C,6,0;D,0,3;E,3,3;G,6,3" aste="A-B;B-C;D-E;E-G;A-D;B-E;C-G;A-E;B-D" reticolare=1 vincoli="A,cerniera;C,carrello" quote="A,B,3 m,1.3;B,C,3 m,1.3" titolo="$2n = a + v$, pero el panel $BCGE$ es un cuadrilátero articulado. La cercha tiene a la vez un mecanismo y un vínculo redundante"}

:::

:::definizione{#travatura-semplice titolo="Cercha simple"}
Una **cercha simple** se construye a partir de tres barras que forman un triángulo, añadiendo un nudo cada vez y uniéndolo a los nudos existentes mediante dos barras *no alineadas*. El triángulo tiene $3$ articulaciones y $3$ barras. Cada paso añade una articulación y dos barras, y, por tanto, para una cercha simple
$$
a = 2n - 3 .
$$
Pratt, Howe y Warren, incluyendo la cercha de la luz $12\,\mathrm{m}$ que lleva tres fuerzas $P$, son armaduras simples. Pueden construirse a partir del triángulo en un apoyo y trabajando hacia el otro.
:::

::::teorema{#travatura-semplice-isostatica titolo="Isostaticidad de las cerchas simples"}
Una estructura de entramado simple actúa como un solo cuerpo rígido. Es isostática si tiene $v = 3$ restricciones escalares externas dispuestas adecuadamente, lo que significa que las líneas de acción de reacción no son ni paralelas ni concurrentes en un punto. La condición $2n = a + v$ se mantiene entonces porque $a + v = 2n - 3 + 3$.

:::dimostrazione
El triángulo inicial es rígido porque tres longitudes de lado fijas determinan un triángulo. Supóngase que la parte ya construida es rígida y se añade un nudo $P$ unido a dos de sus nudos $Q_1$ y $Q_2$ mediante barras no colineales. Cualquier desplazamiento de $P$ con respecto a la pieza existente que preserve la longitud de $PQ_1$ debe ser perpendicular a $PQ_1$. Un desplazamiento que conserve la longitud de $PQ_2$ debe ser igualmente perpendicular a $PQ_2$. Las barras no son colineales, y, por tanto, las dos direcciones perpendiculares difieren. Solo el desplazamiento cero satisface ambos requisitos. Por inducción, toda la cercha es rígida y, por tanto, tiene tres grados de libertad de cuerpo rígido. Tres restricciones escalares correctamente dispuestas lo hacen isostático, como para el cuerpo rígido en el capítulo sobre análisis cinemático.
:::
::::

## Reacciones de apoyo de una cercha

Una cercha simple con apoyos determinados estáticamente se comporta como un cuerpo rígido. Las reacciones de apoyo pueden calcularse por tanto antes de las fuerzas de barra, usando las ecuaciones de equilibrio para toda la estructura de entramado.

:::osservazione{#reazioni-travatura titolo="Ecuaciones de equilibrio de la cercha completa"}
Si una cercha es internamente rígida y tiene tres restricciones escalares externas, sus tres ecuaciones de equilibrio global determinan las tres reacciones de apoyo, al igual que para una viga. El capítulo sobre ecuaciones de equilibrio y reacciones de apoyo discute cómo elegir las ecuaciones y los puntos sobre los cuales tomar momentos. Las fuerzas de barra son internas y no aparecen en estas ecuaciones. Para la cercha Pratt de la luz $12\,\mathrm{m}$, con $P = 20\,\mathrm{kN}$, un apoyo articulado en $A$, y un apoyo móvil en $E$,
$$
\begin{cases}
H_A = 0 \\[4pt]
12\,V_E - 20 \cdot 3 - 20 \cdot 6 - 20 \cdot 9 = 0 \\[4pt]
V_A + V_E - 3 \cdot 20 = 0
\end{cases}
$$
son las ecuaciones para el equilibrio de fuerza horizontal, equilibrio de momentos respecto a $A$, y equilibrio de fuerza vertical, respectivamente. Los resultados son $V_E = 30\,\mathrm{kN}$ y $V_A = 30\,\mathrm{kN}$, ambos hacia arriba, como sugiere la simetría.

::struttura{nodi="A,0,0;B,3,0;C,6,0;D,9,0;E,12,0;F,3,4;G,6,4;H,9,4" aste="A-B;B-C;C-D;D-E;F-G;G-H;A-F;E-H;B-F;C-G;D-H;F-C;H-C" reticolare=1 forze="F,0,-1.5,P;G,0,-1.5,P;H,0,-1.5,P" reazioni="A,1.5,0,H_A;A,0,1.5,V_A;E,0,1.5,V_E" quote="A,B,3 m,1.3;B,C,3 m,1.3;C,D,3 m,1.3;D,E,3 m,1.3" titolo="Diagrama de cuerpo libre de la cercha con los apoyos reemplazados por las reacciones $H_A$, $V_A$ y $V_E$"}

:::

## Método de los nudos

Una vez que se conocen las reacciones, cada articulación es un punto de equilibrio bajo las fuerzas de sus barras conectadas y cualquier carga o reacción aplicada allí.

::::teorema{#equilibrio-del-nodo titolo="Equilibrio de los nudos"}
Sea $A$ una unión con las coordenadas $(x_A, y_A)$. Las barras $AB_1, \dots, AB_k$ se encuentran allí, y las cargas aplicadas y las reacciones de apoyo han resultado $(F_x, F_y)$. Las fuerzas de barra satisfacen las dos ecuaciones
$$
\begin{cases}
\displaystyle\sum_{j = 1}^{k} N_{AB_j}\,\frac{x_{B_j} - x_A}{L_{AB_j}} + F_x = 0 \\[12pt]
\displaystyle\sum_{j = 1}^{k} N_{AB_j}\,\frac{y_{B_j} - y_A}{L_{AB_j}} + F_y = 0
\end{cases}
$$
para el equilibrio de fuerzas horizontales y verticales. Las relaciones $\dfrac{x_{B_j} - x_A}{L_{AB_j}}$ y $\dfrac{y_{B_j} - y_A}{L_{AB_j}}$ son los cosenos de dirección de la barra desde $A$ hacia $B_j$. Para una barra con salientes $3\,\mathrm{m}$ y $4\,\mathrm{m}$ y longitud $5\,\mathrm{m}$, son $\pm\dfrac{3}{5}$ y $\pm\dfrac{4}{5}$.

:::dimostrazione
Aísla la articulación cortando las barras que se encuentran allí. Las fuerzas que actúan en el nudo son las fuerzas de barra, iguales a $N_{AB_j}\,\hat{e}_{AB_j}$ por definición, y las cargas y reacciones aplicadas en $A$. Todas estas fuerzas pasan a través de $A$, y, por tanto, sus momentos respecto a $A$ se anulan y la ecuación de momentos se mantiene idénticamente. Resolver las dos ecuaciones de equilibrio de fuerza restantes a lo largo de los ejes da el resultado indicado.
:::
::::

:::osservazione{#metodo-dei-nodi titolo="Método de los nudos"}
El **método de las articulaciones** aplica el equilibrio en una articulación tras otra. En cada paso, seleccione una articulación con como máximo dos incógnitas y, si se desconocen dos fuerzas de barra, con las dos barras no colineales. Las dos ecuaciones conjuntas pueden determinar las dos fuerzas. Un punto de partida habitual es una articulación soportada después de que se hayan calculado sus reacciones, o una articulación alejada de los apoyos donde solo se encuentran dos barras. Hay $2n$ ecuaciones conjuntas y $a + v$ incógnitas. En una cercha isostática, si ya se han obtenido las $v = 3$ reacciones mediante el equilibrio global, sobran tres ecuaciones de los nudos que sirven de **comprobación**. Este método es conveniente cuando se necesitan las fuerzas en todas las barras.
:::

:::esempio{titolo="Cercha triangular"}
La cercha mostrada tiene un apoyo articulado en $A$, un apoyo móvil en $B$, y una fuerza $P = 24\,\mathrm{kN}$ hacia abajo en $C$. Las barras $AC$ y $BC$ tienen una longitud $5\,\mathrm{m}$. Por simetría, $H_A = 0$ y $V_A = V_B = 12\,\mathrm{kN}$. En el nudo $A$, la barra $AB$ tiene un vector $(1, 0)$ unitario y la barra $AC$ tiene un vector $\left(\dfrac{4}{5}, \dfrac{3}{5}\right)$ unitario, de modo que:
$$
\begin{cases}
N_{AB} + \dfrac{4}{5}\,N_{AC} = 0 \\[8pt]
\dfrac{3}{5}\,N_{AC} + 12 = 0
\end{cases}
\qquad\Longrightarrow\qquad
N_{AC} = -20\,\mathrm{kN},
\quad
N_{AB} = 16\,\mathrm{kN} .
$$
La barra $AC$ está a **compresión** y el cordón $AB$ está a **tracción**. Simetría, $N_{BC} = -20\,\mathrm{kN}$. El nudo $C$ no se ha utilizado, y, por tanto, su equilibrio vertical da un control, $-\dfrac{3}{5}(-20) - \dfrac{3}{5}(-20) - 24 = 12 + 12 - 24 = 0$.

::struttura{nodi="A,0,0;B,8,0;C,4,3" aste="A-B;A-C;B-C" reticolare=1 vincoli="A,cerniera;B,carrello" forze="C,0,-1.6,P" quote="A,B,8 m,1;8 0,8 3,3 m,0.8" titolo="Cercha triangular con fuerza $P$ aplicada en el vértice $C$"}

:::

## Barras de esfuerzo nulo

En muchas cerchas, algunas barras tienen una fuerza cero en una condición de carga particular. Identificarlos antes del cálculo reduce el número de incógnitas.

::::teorema{#aste-scariche titolo="Barras de esfuerzo nulo"}
Considerar un nudo $K$ sin cargas aplicadas o apoyos externos.

- Si solo dos barras no colineales se encuentran en $K$, ambas son **barras de esfuerzo nulo**, y, por tanto, $N = 0$.
- Si tres barras se encuentran en $K$ y dos son colineales, la tercera lleva fuerza cero y las dos barras colineales llevan la misma esfuerzo axil.
- Si solo dos barras colineales se encuentran en $K$, llevan la misma esfuerzo axil.

Las mismas conclusiones se aplican si una carga o reacción de apoyo en la articulación actúa a lo largo de una de las barras. Trátalo como una barra adicional en esa dirección. Por ejemplo, en la cercha Pratt del tramo $12\,\mathrm{m}$, los nudos $B$ y $D$ conectan cada una dos barras horizontales colineales y una barra vertical, sin carga aplicada. Por tanto, las verticales $BF$ y $DH$ llevan una fuerza cero.

:::dimostrazione
En el primer caso, resuelva el equilibrio de la articulación perpendicular a la primera barra. Solo la segunda barra contribuye, con el coeficiente $\sin\theta \neq 0$, donde $\theta$ es el ángulo entre las dos barras. Por tanto, su fuerza debe ser cero. El mismo razonamiento da fuerza cero en la primera barra. En el segundo caso, proyectar perpendicular a las dos barras colineales. Solo la tercera barra contribuye, con un coeficiente distinto de cero porque no es colineal con las otras, y, por tanto, también lleva la fuerza cero. La proyección a lo largo de las dos barras colineales da entonces $N_1 - N_2 = 0$. En el tercer caso, simplemente sobresalga a lo largo del eje de barra común.
:::
::::

::struttura{nodi="K,0,0;A,-2.4,0;B,1.6,2.2;L,6,0;C,3.6,0;D,8.4,0;E,6,2.4" aste="K-A;K-B;L-C;L-D;L-E" reticolare=1 nomi=0 punti="0,0,K;6,0,K" etichette="-1.7,0.35,N_1 = 0;1.5,0.6,N_2 = 0;4.3,0.35,N_1;7.4,0.35,N_2 = N_1;6.4,1.6,N_3 = 0" riferimento=0 titolo="Nudos sin carga. A la izquierda concurren dos barras no alineadas. A la derecha concurren tres barras, dos de ellas alineadas"}

:::osservazione{#aste-scariche-necessarie titolo="Función de las barras de esfuerzo nulo"}
Una barra que lleva fuerza cero bajo una condición de carga puede llevar fuerza bajo otra. También, la eliminación de una barra de una cercha isostática reduce $a + v$ a $2n - 1$. La condición $2n = a + v$ muestra entonces que la estructura de entramado es inestable. Por ejemplo, en la cercha Pratt del tramo $12\,\mathrm{m}$, la retirada de la barra vertical $BF$ dejaría el nudo $B$ unida solo a dos barras colineales, permitiendo que se mueva verticalmente.
:::

## Método de las secciones de Ritter

Cuando solo se necesitan unas pocas fuerzas de barra, es conveniente encontrar cada una de una sola ecuación sin resolver los nudos en secuencia.

:::definizione{#sezione-di-ritter titolo="Secciones de Ritter y centros de momentos"}
Una **sección Ritter** es un corte que divide una estructura de entramado en dos partes al cruzar tres barras cuyas líneas de acción no son ni concurrentes ni todas paralelas. El **punto de Ritter** de cualquiera de las tres barras es la intersección de las líneas de las otras dos. Si estos dos son paralelos, su intersección es un punto del infinito. En la cercha Pratt de la luz $12\,\mathrm{m}$, el corte vertical entre $x = 3\,\mathrm{m}$ y $x = 6\,\mathrm{m}$ cruza las barras $FG$, $FC$ y $BC$. El punto de Ritter para $BC$ es $F$, el punto para $FG$ es $C$, y para $FC$ es el punto del infinito en la dirección horizontal.
:::

::::teorema{#metodo-di-ritter titolo="Método de las secciones de Ritter"}
Considerar una sección de Ritter y una de las dos partes en las que divide la cercha. La fuerza $N_k$ en una de las barras cortadas se deduce de una ecuación de un solo momento para esa parte alrededor del punto de Ritter $R_k$ del miembro:
$$
M_{R_k}^{\text{ext}} + M_{R_k}(N_k) = 0 ,
$$
donde los momentos en sentido antihorario son positivos, $M_{R_k}^{\text{ext}}$ es el momento respecto a $R_k$ de todas las cargas y reacciones que actúan sobre la parte aislada, y $M_{R_k}(N_k)$ es el momento del esfuerzo axil de corte en la barra, asumida por tracción y, por tanto, dirigida desde la parte aislada hacia el corte. Cada ecuación contiene solo un esfuerzo axil desconocido en la barra, y, por tanto, un error en una fuerza no se propaga a las otras.

:::dimostrazione
Elegir un centro de momento sobre el cual las otras dos incógnitas tengan el brazo de palanca cero. La parte aislada está en equilibrio, y, por tanto, las ecuaciones de equilibrio se mantienen alrededor de cualquier punto. Las fuerzas son las cargas y las reacciones de apoyo en sus articulaciones y las tres fuerzas ejercidas por las barras cortadas, cada una actuando a lo largo de su propia barra. Las líneas de las dos barras distintas de $k$ pasan a través de $R_k$, y, por tanto, sus momentos respecto a $R_k$ se anulan. Así, la ecuación de momentos respecto a $R_k$ contiene solo el desconocido $N_k$. Su brazo de palanca es distinto de cero porque su línea de acción no pasa a través de $R_k$.
:::
::::

:::osservazione{#ritter-aste-parallele titolo="Dos barras paralelas en una sección"}
Si dos de las tres barras de corte son paralelas, el punto de Ritter de la tercera barra está en el infinito. Sustituir la ecuación de momentos por el equilibrio de fuerza de la parte aislada *perpendicular* a las dos barras paralelas. Sus fuerzas se salen de esta ecuación, dejando solo la tercera. Para las cerchas con cuerdas horizontales, esta es la ecuación de equilibrio de fuerza vertical, que da la fuerza diagonal.
:::

:::esempio{titolo="Esfuerzos en las barras del segundo panel de la cercha original"}
Con $P = 20\,\mathrm{kN}$ y $V_A = 30\,\mathrm{kN}$, considerar la parte a la izquierda del corte, que contiene los nudos $A$, $B$ y $F$. Suponiendo tensión, las fuerzas de la barra de corte son $N_{FG}$ en $F$ dirigidas hacia la derecha, $N_{FC}$ en $F$ dirigidas hacia $C$ con el vector unitario $\left(\dfrac{3}{5}, -\dfrac{4}{5}\right)$, y $N_{BC}$ en $B$ dirigidas hacia la derecha. Tomando los momentos en sentido antihorario como positivos,
$$
\begin{cases}
-30 \cdot 3 + 4\,N_{BC} = 0 \\[6pt]
-30 \cdot 6 + 20 \cdot 3 - 4\,N_{FG} = 0 \\[6pt]
30 - 20 - \dfrac{4}{5}\,N_{FC} = 0
\end{cases}
$$
son las ecuaciones para el equilibrio de momentos respecto a $F$, el equilibrio de momentos respecto a $C$, y el equilibrio de fuerza vertical, respectivamente. Ellos dan $N_{BC} = 22{,}5\,\mathrm{kN}$ (tensión), $N_{FG} = -30\,\mathrm{kN}$ (compresión), y $N_{FC} = 12{,}5\,\mathrm{kN}$ (tensión).

::struttura{nodi="A,0,0;B,3,0;C,6,0;D,9,0;E,12,0;F,3,4;G,6,4;H,9,4" aste="A-B;B-C;C-D;D-E;F-G;G-H;A-F;E-H;B-F;C-G;D-H;F-C;H-C" reticolare=1 forze="F,0,-1.5,P;G,0,-1.5,P;H,0,-1.5,P" reazioni="A,0,1.5,V_A;E,0,1.5,V_E" tratteggi="4.6,-0.9 4.6,5.4" etichette="4.75,5.3,s" punti="3,4,,centro;6,0,,centro" titolo="Sección $s$ y sus puntos de Ritter: $F$ para la barra $BC$ y $C$ para la barra $FG$. El punto de Ritter para la diagonal $FC$ está en el infinito"}

:::

## Cerchas de cordones paralelos

En las cerchas de cordóns paralelas, las ecuaciones de sección toman una forma que identifica inmediatamente qué barras están a tracción y cuáles están a compresión.

::::teorema{#correnti-e-diagonali titolo="Esfuerzos en cordones y diagonales"}
Considerar una cercha bajo cargas verticales con cuerdas horizontales espaciadas $h$. Una sección vertical corta el cordón superior, el cordón inferior y una diagonal inclinada en ángulo $\alpha$ con respecto a la horizontal. Sea $V_s$ la suma de las fuerzas verticales externas (cargas y reacciones) a la izquierda del corte, positivas hacia arriba, y sea $M_R$ su momento respecto a un punto $R$, tomado como positivo *en sentido horario*. Entonces

- el cordón inferior lleva fuerza $N_{\text{inferior}} = \dfrac{M_{R_s}}{h}$, donde $R_s$ es el nudo de cordón superior de la diagonal cortada;
- el cordón superior lleva la fuerza $N_{\text{superior}} = -\dfrac{M_{R_i}}{h}$, donde $R_i$ es la unión del cordón inferior de la diagonal cortada;
- la diagonal lleva la fuerza $N_d = \dfrac{V_s}{\sin\alpha}$ si se inclina hacia abajo de izquierda a derecha, y $N_d = -\dfrac{V_s}{\sin\alpha}$ si se inclina hacia arriba.

Para una cercha simplemente apoyada bajo cargas hacia abajo, $M_R > 0$, y, por tanto, el cordón inferior está a tracción y el cordón superior está a compresión. La cantidad $M_R$ es igual al momento flector en una viga simplemente apoyada que tiene la misma luz y cargas, en la sección con la coordenada $x_R$. Como se discute en el capítulo sobre fuerzas y momentos internos, los cordones llevan el momento flector como un par de fuerzas con el brazo $h$ de momento, y la diagonal lleva las fuerzas verticales. El sentido horario es positivo bajo la convención de signos de ese capítulo: el momento flector positiva pone las fibras inferiores a tracción e iguala el momento en sentido horario alrededor de la sección de las fuerzas que actúan a su izquierda. Por tanto, $M_R$ denota un momento flector. El momento de reacción en un empotramiento se indica por $M_A$ y un par aplicado por $\mathcal{M}$.

:::dimostrazione
Aplicar el método de Ritter de secciones a la parte izquierda. El punto de Ritter para el acorde inferior es $R_s$, una altura $h$ por encima de ese acorde. La fuerza de tracción supuesta en el cordón inferior actúa a la derecha en la parte izquierda. respecto a $R_s$ produce un momento $h\,N_{\text{inferior}}$ en sentido antihorario, mientras que las fuerzas externas tienen un momento $-M_{R_s}$ en sentido antihorario. El equilibrio de momentos da $h\,N_{\text{inferior}} - M_{R_s} = 0$. Para el acorde superior, el punto de Ritter $R_i$ es una distancia $h$ por debajo del acorde. Su fuerza de tracción hacia la derecha tiene un momento en sentido antihorario $-h\,N_{\text{superior}}$, y la ecuación es $-h\,N_{\text{superior}} - M_{R_i} = 0$. Para la diagonal, los cordones son paralelas, y, por tanto, utilizan el equilibrio de fuerza vertical. La fuerza de tracción supuesta en la parte izquierda actúa a lo largo de la diagonal hacia la parte derecha. Su componente vertical es $-N_d \sin\alpha$ si la diagonal se inclina hacia abajo y $N_d \sin\alpha$ si se inclina hacia arriba. La ecuación correspondiente, $V_s - N_d\sin\alpha = 0$ o $V_s + N_d\sin\alpha = 0$, da el resultado establecido.
:::
::::

:::esempio{titolo="Comprobación en la cercha original"}
En la sección del ejemplo anterior, $h = 4\,\mathrm{m}$, $R_s = F$ y $R_i = C$. Las fuerzas de la izquierda dan $M_{R_s} = 30 \cdot 3 = 90\,\mathrm{kN\,m}$, $M_{R_i} = 30 \cdot 6 - 20 \cdot 3 = 120\,\mathrm{kN\,m}$ y $V_s = 30 - 20 = 10\,\mathrm{kN}$. Diagonal $FC$ se inclina hacia abajo a la derecha y $\sin\alpha = \dfrac{4}{5}$, por lo que
$$
N_{BC} = \frac{90}{4} = 22{,}5\,\mathrm{kN},
\qquad
N_{FG} = -\frac{120}{4} = -30\,\mathrm{kN},
\qquad
N_{FC} = \frac{10}{\frac{4}{5}} = 12{,}5\,\mathrm{kN},
$$
De acuerdo con el ejemplo usando el método de Ritter.
:::

## Configuraciones habituales de cerchas

Las configuraciones comúnmente usadas difieren en la disposición de sus diagonales. Para cada configuración, las relaciones de fuerza de cordón y diagonal identifican qué barras llevan tensión.

:::definizione{#travature-tipo titolo="Cerchas Pratt, Howe, Warren y en voladizo"}
Consideremos las cerchas de cordóns paralelas simplemente apoyadas en sus extremos y que llevan cargas simétricas hacia abajo, de tal manera que $V_s > 0$ en la mitad izquierda y $V_s < 0$ en la derecha. Según las relaciones entre los esfuerzos de los cordones y de las diagonales, una diagonal interior que *desciende* hacia el centro del vano trabaja a tracción y otra que *asciende* hacia el centro del vano trabaja a compresión.

- En una estructura de entramado **Pratt**, las diagonales interiores se inclinan hacia el centro del tramo y, por tanto, están a **tracción**. Las verticales están a compresión o tienen fuerza cero. Este es el diseño de la cercha del tramo $12\,\mathrm{m}$ en los ejemplos. Sus barras extremas inclinadas $AF$ y $EH$ están a compresión.
- En una cercha de **Howe**, las diagonales interiores se inclinan hacia el centro del tramo y, por tanto, están a **compresión**. Las verticales están a tracción o tienen fuerza cero.
- En una estructura de entramado **Warren**, diagonales sucesivas se inclinan alternativamente hacia arriba y hacia abajo, generalmente sin verticales. Al moverse desde un apoyo hacia el medio tramo, las diagonales alternan entre compresión y tensión.
- Una cercha **en voladizo** está unida a una pared por un extremo y tiene libre el otro. Bajo cargas descendentes su cordón superior está a tracción y su cordón inferior está a compresión.

El diseño Pratt es muy adecuado para el acero porque sus barras más largas, las diagonales, llevan tensión y, por tanto, no son susceptibles al pandeo de las barras de compresión.

::struttura{nodi="A,0,0;B,3,0;C,6,0;D,9,0;E,12,0;F,3,4;G,6,4;H,9,4" aste="A-B;B-C;C-D;D-E;F-G;G-H;A-F;E-H;B-F;C-G;D-H;B-G;D-G" reticolare=1 vincoli="A,cerniera;E,carrello" forze="F,0,-1.5,P;G,0,-1.5,P;H,0,-1.5,P" quote="A,B,3 m,1.3;B,C,3 m,1.3;C,D,3 m,1.3;D,E,3 m,1.3" titolo="Cercha Howe. Las diagonales $BG$ y $DG$ ascienden hacia el centro del vano"}

::struttura{nodi="A,0,0;B,3,0;C,6,0;D,9,0;E,1.5,2;G,4.5,2;H,7.5,2" aste="A-B;B-C;C-D;E-G;G-H;A-E;E-B;B-G;G-C;C-H;H-D" reticolare=1 vincoli="A,cerniera;D,carrello" forze="E,0,-1.2,P;G,0,-1.2,P;H,0,-1.2,P" quote="A,B,3 m,1.3;B,C,3 m,1.3;C,D,3 m,1.3;9 0,9 2,2 m,0.8" titolo="Cercha Warren con diagonales alternas y sin verticales"}

::struttura{nodi="A,0,0;B,0,3;C,4,3;D,4,0;E,8,0" aste="A-B;B-C;C-E;A-D;D-E;C-D;A-C" reticolare=1 vincoli="A,cerniera,180;B,carrello,180" forze="E,0,-1.6,P" quote="A,D,4 m,1;D,E,4 m,1;0 0,0 3,3 m,-1.4" titolo="Cercha en voladizo unida a la pared por el pasador $A$ y el apoyo móvil $B$"}

:::

:::osservazione{#montanti titolo="Esfuerzos en los montantes"}
La fuerza en una barra vertical se deriva del equilibrio de fuerza vertical de su nudo de extremo donde no se encuentran diagonales. En la cercha Pratt cargada en el cordón superior, la vertical $CG$ se encuentra con el nudo $G$, donde las dos barras colineales $FG$ y $GH$ y la carga $P$ también se encuentran, y, por tanto, $N_{CG} = -P$. Las verticales $BF$ y $DH$ llevan fuerza cero por las reglas de barra de esfuerzo nulo. Si las mismas cargas actúan sobre el cordón inferior, la vertical $BF$ soporta la carga en el nudo $B$ y está a tracción con $N_{BF} = P$.
:::
