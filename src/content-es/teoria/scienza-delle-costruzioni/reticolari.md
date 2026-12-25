---
titolo: "Cerchas planas"
sommario: "Hipótesis del modelo de cercha y determinación de los esfuerzos y las deformaciones de las barras mediante el equilibrio de nudos y secciones."
---

## De la estructura a las barras articuladas

:::definizione{#aste-due-forze titolo="Barras sometidas a dos fuerzas"}
Una **cercha plana ideal** consta de barras rectas unidas en sus extremos mediante articulaciones. Los ejes de las barras que se encuentran en un nudo pasan a través de un solo punto, donde también se aplican las cargas y las reacciones. Los pesos de las barras se descuidan o, como una aproximación explícita al modelado, se reemplazan por cargas conjuntas equivalentes. Un apoyo articulado permite que las barras conectadas giren unas con respecto a otras, y, por tanto, transmite fuerza sin transmitir un par.

Aislar una barra $AB$ sometida solo a fuerzas en sus extremos. El momento de la fuerza en $A$ respecto a $A$ es cero. El equilibrio requiere que la fuerza en $B$ tenga también un momento cero alrededor de ese punto, y, por tanto, su línea de acción pasa a través de $A$. Las dos fuerzas actúan por tanto a lo largo de $AB$ y deben ser iguales y opuestas para el equilibrio traslacional. Una barra cargada de este modo es una **barra sometida a dos fuerzas**.

Un corte a través de una sección transversal interior expone un esfuerzo axil $N_{AB}$ que es constante a lo largo de la barra porque no actúan otras cargas entre sus extremos. El esfuerzo cortante y el momento flector son cero. El signo $N_{AB}>0$ indica tensión. En este caso, la barra tira de ambas articulaciones hacia el interior hacia su centro. Con $N_{AB}<0$ la barra está a compresión y empuja sus juntas hacia fuera.
:::

:::esempio{titolo="Triangulación del tablero de un puente"}
En un tramo modelado con barras horizontales, verticales y diagonales, el **acorde superior** se puede distinguir del acorde inferior. Las barras verticales se llaman verticales. Una viga de piso puede entregar su parte de la carga de la cubierta al nudo donde se encuentran un cordón y una diagonal. El modelo recibe entonces la carga en un nudo, permitiendo que cada barra sea analizada en términos de su esfuerzo axil. La distancia entre los acordes es la profundidad de la cercha. En el método de las secciones proporciona el brazo de palanca entre dos fuerzas horizontales.

::struttura{nodi="A,0,0;B,4,0;C,8,0;D,0,3;E,4,3;F,8,3" aste="A-B;B-C;A-D;B-E;C-F;D-E;E-F;D-B;E-C" vincoli="A,cerniera;C,carrello" reticolare=1 forze="B,0,-1.1,P_B;C,0,-1.1,P_C" quote="A,B,4 m;B,C,4 m;8.55 3,8.55 0,3 m,-0.55" titolo="Dos paneles con fuerzas aplicadas en los nudos inferiores"}
:::

:::attenzione{titolo="Fuerza aplicada entre nudos"}
Una fuerza vertical aplicada a medio camino a lo largo de un cordón horizontal actúa directamente sobre la barra. Si el segmento de cordón se trata como una viga con extremo de espiga, una fuerza central de magnitud $P$ produce un momento de intervalo medio de magnitud $\dfrac{PL}{4}$, donde $L$ es el intervalo. Un modelo con esfuerzos axiles solamente no captura esta flexión local. Un modelo de cercha puede representar todavía la trayectoria de carga global si las barras que transportan cargas transversales entre juntas se analizan por separado para su respuesta local.
:::

:::esempio{titolo="Nudos y cordones de un puente ferroviario"}
La fotografía del puente sobre el río Gauley muestra los acordes a lo largo de los bordes superior e inferior de la cercha lateral. Las verticales y diagonales se encuentran en las articulaciones. Para el análisis global, las cargas de la plataforma se transfieren a los nudos y cada barra se representa por su eje.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/ponte-reticolare.webp" alt="Vista lateral de un puente de celosía de acero con sus cordones, montantes y diagonales" width="1280" height="960" loading="lazy" decoding="async"><figcaption>Nudos y cordones de un puente ferroviario. Fotografía redimensionada de <a href="https://commons.wikimedia.org/wiki/File:Railroad_Bridge-27527.jpg">Ken Thomas</a>, <a href="https://creativecommons.org/publicdomain/mark/1.0/">dominio público</a>.</figcaption></figure>
:::

## Estabilidad, apoyos y número de barras

:::osservazione{#stabilita-reticolare titolo="Número de barras y disposición de los nudos"}
Sea $j$ el número de uniones, $m$ el número de barras y $r$ el número de componentes de reacción escalares. Cada nudo da dos ecuaciones porque las fuerzas concurrentes en el plano tienen dos componentes. Cada barra introduce un esfuerzo axil desconocido, y, por tanto, el sistema de equilibrio tiene $2j$ filas y $m+r$ columnas.

Una estructura de entramado isostática requiere $m+r=2j$ y un conjunto completo de ecuaciones independientes. El primer cheque es un conteo. El segundo depende de la geometría real. Si los recuentos coinciden, la matriz de equilibrio es cuadrada y da una solución única para cada carga conjunta siempre que su rango sea $2j$. Una matriz singular admite una combinación distinta de cero de fuerzas internas y reacciones en equilibrio con cero carga aplicada. Algunas cargas conjuntas quedan entonces fuera del rango de la matriz y no pueden ser equilibradas por las acciones permitidas en el modelo.
:::

:::esempio{titolo="Paneles con y sin diagonal"}
Considérese un rectángulo formado por barras conectadas por apoyos articulados, con un apoyo articulado en $A$ y un apoyo móvil en $B$ sobre una superficie horizontal, y, por tanto, su reacción es vertical. La barra inferior $AB$ permanece estacionaria. Las dos verticales pueden girar juntas sin cambiar la longitud mientras que la barra superior se traslada paralela a la barra inferior. El rectángulo puede convertirse en paralelogramo. Para esta estructura $j=4$, $m=4$ y $r=3$, y, por tanto, $m+r=7<8=2j$.

::struttura{nodi="A,0,0;B,4,0;C,4,3;D,0,3" aste="A-B;B-C;C-D;D-A" vincoli="A,cerniera;B,carrello" reticolare=1 tratteggi="0,0 0.9,2.862 4.9,2.862 4,0" titolo="El cuadrilátero articulado puede deformarse en un paralelogramo"}

La adición de una diagonal entre $A$ y $C$ también fija la distancia $AC$. Los triángulos $ABC$ y $ACD$ tienen ahora longitudes de lado prescritas. Ambos son rígidos siempre que cada uno tenga tres vértices distintos, no colineales. El panel triangular tiene así $m=5$ y satisface $m+r=8$. Los tres componentes de reacción restringen los tres movimientos planos del cuerpo rígido: los fijadores $A$ de apoyo articulado y la reacción vertical en $B$ tiene un brazo $AB$ de momento respecto a $A$.

::struttura{nodi="A,0,0;B,4,0;C,4,3;D,0,3" aste="A-B;B-C;C-D;D-A;A-C" vincoli="A,cerniera;B,carrello" reticolare=1 titolo="La diagonal compartida divide el panel en dos triángulos"}
:::

:::esempio{titolo="Apoyo móvil con una dirección de reacción ineficaz"}
Mantenga las cinco barras del panel triangular, pero coloque el apoyo móvil en $B$ contra una guía vertical. Su reacción en $B$ es, por tanto, horizontal. Su línea de acción coincide con $AB$ y pasa a través del apoyo articulado en $A$. Todas las reacciones tienen cero momentos respecto a $A$. Sin embargo, una fuerza horizontal en el nudo superior tiene un brazo de palanca igual a la altura del panel. Equilibrar esa carga requiere un momento externo opuesto que las reacciones especificadas no pueden proporcionar. El recuento sigue siendo correcto, pero la matriz es singular. Cinemáticamente, una pequeña rotación alrededor de $A$ se mueve $B$ verticalmente, que es precisamente la dirección que la guía deja libre.
:::

## Equilibrio y desplazamiento admisible

:::definizione{#compatibilita-reticolare titolo="Alargamiento de la barra compatible con los desplazamientos de los nudos"}
Sean $\mathbf u_A$ y $\mathbf u_B$ los desplazamientos de las dos nudos de la barra $AB$. Para desplazamientos infinitesimales, el alargamiento es la proyección de $\mathbf u_B-\mathbf u_A$ sobre el vector unitario $\mathbf e_{AB}$ de la barra no deformada. Así,
$$
\delta L_{AB}=(\mathbf u_B-\mathbf u_A)\cdot \mathbf e_{AB}.
$$
Para derivar esta expresión, escriba la longitud del segmento desplazado como la norma de $L_{AB}\mathbf e_{AB}+\mathbf u_B-\mathbf u_A$. El término lineal en la expansión de esta norma es la proyección establecida. Debido a que solo se conserva el término lineal, la expresión describe el movimiento infinitesimal. Para un desplazamiento finito, calcule la nueva distancia entre los nudos directamente.

Si cada proyección se anula y los desplazamientos de la articulación satisfacen los apoyos, un vector de desplazamiento distinto de cero describe un mecanismo infinitesimal. Por ejemplo, el nudo $B$ puede estar entre los nudos fijas $A$ y $C$ en la misma línea horizontal. Un desplazamiento vertical infinitesimal de $B$ tiene proyección cero a lo largo de cualquier barra. Las longitudes cambian solo a segundo orden en el desplazamiento. Una barra vertical que une $B$ a un nudo estacionaria cambiaría la longitud al primer orden y evitaría este mecanismo en un modelo con barras inextensibles.
:::

:::osservazione{titolo="Direcciones de las barras en las ecuaciones de equilibrio"}
La columna de matriz de equilibrio para $AB$ contiene $\mathbf e_{AB}$ en las filas para $A$ y $-\mathbf e_{AB}$ en las filas para $B$. Su producto escalar con el vector de todos los desplazamientos de la articulación es por tanto, $-\delta L_{AB}$. Para una reacción de apoyo móvil, la columna tiene solo un par de componentes distintos de cero, dados por el vector unitario en la dirección de reacción. Su producto escalar con los desplazamientos da el desplazamiento en la dirección restringida. Si $Q$ es la matriz de equilibrio, la condición $Q^{\mathsf T}\mathbf u=\mathbf 0$ recoge todas las condiciones de compatibilidad para barras inextensibles y apoyos estacionarios. La transposición conecta así las descripciones estáticas y cinemáticas de la misma geometría.

Si el rango de $Q$ es $\rho$, hay $m+r-\rho$ combinaciones independientes de fuerzas de barra y reacciones que pueden equilibrarse sin cargas externas. El número de mecanismos infinitesimales independientes es $2j-\rho$. Ambos recuentos pueden ser positivos. Para el panel triangular con su apoyo móvil contra una guía vertical, las reacciones horizontales iguales y opuestas pueden equilibrarse mediante un esfuerzo axil en la barra inferior incluso sin cargas aplicadas. La misma geometría admite una rotación infinitesimal alrededor del apoyo articulado. Por tanto, hay tanto una fuerza interna redundante como un movimiento libre aunque $m+r=2j$.
:::

## Reacciones de apoyo y método de los nudos

::::teorema{#metodo-dei-nodi titolo="Método de los nudos"}
Considerar una cercha plana ideal en equilibrio. Para el nudo $A$, sea $\mathbf F_A$ el resultado de cargas y reacciones aplicadas directamente en $A$. Para cada barra $AB$, sea $L_{AB}$ su longitud y $\mathbf e_{AB}$ el vector unitario de $A$ a $B$. La barra ejerce la fuerza $N_{AB}\mathbf e_{AB}$ sobre el nudo $A$. Los componentes siguen de las coordenadas conjuntas, dando
$$
L_{AB}=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2},\qquad
\mathbf e_{AB}=\frac{(x_B-x_A,\ y_B-y_A)}{L_{AB}}.
$$
En el nudo $A$ las ecuaciones son
$$
\begin{cases}
\displaystyle \sum_B N_{AB} e_{AB,x}+F_{A,x}=0,\\[6pt]
\displaystyle \sum_B N_{AB} e_{AB,y}+F_{A,y}=0.
\end{cases}
$$

:::dimostrazione
Aislar la articulación y reemplazar cada barra por la fuerza que ejerce a lo largo de su eje. Todas las líneas de acción pasan a través de la articulación, y, por tanto, cada fuerza tiene cero momento a su alrededor. Las dos ecuaciones de equilibrio de fuerzas permanecen, obtenidas proyectando la suma de fuerzas sobre los ejes $x$ y $y$. En el nudo $B$ la misma barra tiene el vector de unidad opuesto a $\mathbf e_{BA}=-\mathbf e_{AB}$. La fuerza $N_{AB}$ escalar tiene sin embargo el mismo valor en ambos nudos, dado que su signo describe el estado de toda la barra.
:::
::::

:::osservazione{titolo="Elegir el orden de la solución"}
Primero aísle la estructura de entramado completa para determinar las reacciones externas. Las fuerzas internas se producen en pares colineales iguales, opuestos y, por tanto, se cancelan tanto en la fuerza como en el equilibrio de momentos. Con un apoyo articulado en $A$ y una reacción vertical del apoyo móvil en $B$, unos momentos respecto a $A$ dejan la reacción del apoyo móvil como el único desconocido siempre que su brazo de palanca sea distinto de cero. El equilibrio de fuerza da entonces las reacciones de apoyo articulado horizontal y vertical.

Una vez que se conozcan las reacciones, busque una articulación con como máximo dos fuerzas de barra desconocidas. Si dos fuerzas son desconocidas, sus direcciones de barra deben ser independientes. Si las barras son paralelas, las dos columnas de componentes de unidad-vector son proporcionales y el equilibrio de las articulaciones produce como máximo una condición escalar independiente en las dos incógnitas. Luego, muévase a un nudo adyacente, donde se conoce el esfuerzo axil recién determinada en la barra. Algunas cerchas requieren que las ecuaciones de equilibrio de varias articulaciones se resuelvan simultáneamente. El recuento local identifica una secuencia de solución corta cuando existe; el sistema completo aún se puede resolver si no existe.
:::

:::esempio{titolo="Nudo superior con dos barras diagonales"}
En una cercha triangular de luz $6\,\mathrm m$ y altura $4\,\mathrm m$, el nudo superior $C$ tiene una coordenada horizontal $3\,\mathrm m$. Aplicar una carga vertical de $40\,\mathrm{kN}$ a $C$. La carga tiene la mitad del brazo de palanca respecto a $A$ de la reacción en $B$, y, por tanto, ambas reacciones verticales son iguales a $20\,\mathrm{kN}$. Los vectores unitarios exteriores desde $C$ son $\left(-\dfrac35,-\dfrac45\right)$ hacia $A$ y $\left(\dfrac35,-\dfrac45\right)$ hacia $B$.

::struttura{nodi="A,0,0;B,6,0;C,3,4" aste="A-B;A-C;B-C" vincoli="A,cerniera;B,carrello" reticolare=1 forze="C,0,-1.25,40 kN" quote="A,3 0,3 m;3 0,B,3 m;6.5 4,6.5 0,4 m,-0.55" titolo="Geometría y carga de una cercha triangular isósceles cargada en el vértice"}

El equilibrio horizontal requiere $N_{AC}=N_{BC}$. El equilibrio vertical requiere $-\dfrac45(N_{AC}+N_{BC})-40\,\mathrm{kN}=0$. Se tiene $N_{AC}=N_{BC}=-25\,\mathrm{kN}$. En el nudo $A$, la diagonal comprimida ejerce una fuerza con la componente horizontal $-15\,\mathrm{kN}$. Debido a que la reacción horizontal es cero, el equilibrio requiere $N_{AB}=15\,\mathrm{kN}$. Por tanto, el cordón inferior tira del nudo $A$ hacia la derecha.

::struttura{nodi="C,0,0,-" reticolare=1 forze="C,0,-1.4,P" etichette="0.16,0.12,C" frecce="0,0,-1.8,-2.4,N_AC;0,0,1.8,-2.4,N_BC" titolo="Los vectores unitarios de los dos esfuerzos axiles apuntan inicialmente hacia fuera del nudo"}
:::

## Barras de esfuerzo nulo y transmisión de cargas

::::teorema{#aste-scariche titolo="Identificación de barras de esfuerzo nulo"}
Si un nudo no cargada sin reacción conecta dos barras no colineales, ambas tienen esfuerzo axil cero. Si tres barras se encuentran en un nudo sin fuerza externa y dos son colineales, la tercera lleva fuerza cero siempre que apunte en una dirección diferente.

:::dimostrazione
En el primer caso, una combinación lineal de vectores en dos direcciones independientes puede se anular solo cuando ambos coeficientes son cero. En el segundo caso, proyectar fuerzas sobre una normal a las dos barras colineales. Las proyecciones de ambas barras colineales se anulan. El vector unitario del tercer miembro tiene una proyección distinta de cero, y, por tanto, su coeficiente debe ser cero. Identificar una barra de esfuerzo nulo reduce el número de incógnitas en las articulaciones vecinas.
:::
::::

:::esempio{titolo="Montante de una cercha de cubierta"}
La figura muestra barras de cordón horizontales $AB$ y $BC$ y la barra vertical $BD$. En el nudo inferior $B$ descargada, el equilibrio vertical da $N_{BD}=0$ porque las otras dos barras son horizontales. Si una fuerza descendente de magnitud $P$ se suspende del nudo $B$ en su lugar, la ecuación se convierte en $N_{BD}-P=0$. La barra vertical está entonces a tracción y transfiere la carga al nudo $D$. La geometría es idéntica en ambos modelos; el resultado cambia porque cambia el vector de carga.

::struttura{nodi="A,0,0;B,4,0;C,8,0;D,4,3" aste="A-B;B-C;A-D;B-D;C-D" vincoli="A,cerniera;C,carrello" reticolare=1 forze="D,0,-1.1,P_D" quote="A,B,4 m;B,C,4 m" titolo="La barra vertical $BD$ lleva fuerza cero solo para este caso de carga"}

Una barra de esfuerzo nulo para un caso de carga particular sigue siendo parte de la geometría de la estructura. Para la cercha de techo, la retirada de la barra vertical permite que las dos barras colineales $AB$ y $BC$ se adapten a un desplazamiento vertical infinitesimal del nudo $B$. En un análisis de equilibrio se puede establecer $N_{BD}=0$ para el caso de carga especificado. En un análisis de estabilidad, la barra vertical importa porque evita ese movimiento.
:::

## Secciones de Ritter y elección del centro de momentos

::::teorema{#metodo-delle-sezioni titolo="Método de las secciones de Ritter"}
Elegir una sección que corte varias barras y separe la cercha en dos partes. En la parte aislada, cada barra de corte ejerce un esfuerzo axil a lo largo de su propia línea de acción. Si las líneas de acción de dos fuerzas desconocidas se cruzan en $O$, tomar momentos respecto a $O$ elimina ambas incógnitas. Un tercer desconocido se puede encontrar directamente si su línea de acción tiene un brazo de palanca distinto de cero alrededor de $O$. Si las dos líneas que se van a eliminar son paralelas, proyecte las fuerzas perpendiculares a su dirección común.

:::dimostrazione
Sumar las ecuaciones de equilibrio para todas las articulaciones en un lado del corte. Las fuerzas de barra internas a esa parte se cancelan en pares porque son iguales, opuestas y colineales. Las fuerzas restantes son las cargas externas y las reacciones en esa parte y las fuerzas en las barras que cruzan el corte. Una fuerza tiene cero momento sobre cualquier punto de su línea de acción, y, por tanto, tomar momentos respecto a $O$ elimina las dos primeras incógnitas. El coeficiente del tercer desconocido es su brazo de palanca firmado. Alternativamente, si dos líneas son paralelas, la proyección sobre su normal común elimina ambas fuerzas y da la tercera si su componente normal es distinto de cero.
:::
::::

:::esempio{titolo="Corte de tres barras en el mismo panel"}
La sección mostrada corta el cordón inferior $AB$, la diagonal $DB$ y el cordón superior $DE$. Las líneas de acción de $AB$ y $DB$ pasan a través de $B$. Por tanto, el equilibrio de momento respecto a $B$ da la fuerza en $DE$ directamente, con el brazo de palanca $3\,\mathrm m$. Dado que ambos acordes son horizontales, el equilibrio vertical da la fuerza diagonal. Una vez que se conoce su componente horizontal, el equilibrio horizontal también da la fuerza de cordón más baja. El método de juntas es necesario solo si se requieren fuerzas en barras adicionales.

::struttura{nodi="A,0,0;B,4,0;C,8,0;D,0,3;E,4,3;F,8,3" aste="A-B;B-C;A-D;B-E;C-F;D-E;E-F;D-B;E-C" vincoli="A,cerniera;C,carrello" reticolare=1 forze="E,0,-1.0,P_E;F,0,-1.0,P_F" tratteggi="2,-0.8 2,3.9" etichette="2.2,4,s" quote="A,B,4 m;B,C,4 m;8.55 3,8.55 0,3 m,-0.55" titolo="Sección cortada a través de dos cordones y una diagonal"}

Con $P_E=12\,\mathrm{kN}$ y $P_F=18\,\mathrm{kN}$, el resultado es $V_A=6\,\mathrm{kN}$. Aislar la parte izquierda y asumir las fuerzas en las barras de corte apuntan hacia la derecha a lo largo de sus respectivas líneas de acción. El momento de $V_A$, respecto a $B$, es en sentido horario e igual a $-4V_A$ en las unidades indicadas. El momento de la fuerza horizontal $N_{DE}$ es $-3N_{DE}$. $N_{DE}=-8\,\mathrm{kN}$. La componente vertical de la fuerza diagonal hacia fuera es $-\dfrac35 N_{DB}$, dando $6-\dfrac35N_{DB}=0$ y $N_{DB}=10\,\mathrm{kN}$. La componente horizontal de la fuerza diagonal es $8\,\mathrm{kN}$ y equilibra la fuerza en el cordón superior. El cordón inferior $AB$ lleva fuerza cero.

::struttura{nodi="A,0,0;D,0,3;B,4,0;U,2,0,-;V,2,1.5,-;W,2,3,-" aste="A-D;A-U;D-V;D-W" reazioni="A,0,0.85,V_A" frecce="2,0,3.05,0,N_AB;2,1.5,3.05,0.7125,N_DB;2,3,3.05,3,N_DE" tratteggi="2,-0.65 2,3.75;3.05,0.7125 4,0" punti="4,0,O,centro" titolo="Cuerpo libre izquierdo con las fuerzas de los barras cortados y el centro de momento $O=B$"}
:::

## Comprobación de los esfuerzos calculados en las barras

:::osservazione{titolo="Comprobación independiente mediante un diagrama de sólido libre"}
Sustituyendo un desconocido de nuevo en la ecuación utilizada para encontrarlo automáticamente satisface esa ecuación. Para comprobar el signo o la dirección unidad-vector, aísle un cuerpo libre diferente. Para la cercha triangular analizada por el método de los nudos, el nudo $C$ dio las fuerzas diagonales y el equilibrio horizontal en $A$ dio la fuerza de cordón. El nudo $B$ proporciona un control directo. El vector unitario de la diagonal $BC$ es $\left(-\dfrac35,\dfrac45\right)$ desde $B$ hacia $C$. Así,
$$
\begin{cases}
-15-\dfrac35(-25)=0,\\[6pt]
20+\dfrac45(-25)=0,
\end{cases}
$$
donde las fuerzas se expresan en $\mathrm{kN}$. La primera ecuación comprueba el equilibrio horizontal de las fuerzas del cordón y diagonal. El segundo comprueba la dirección de la componente vertical de la diagonal contra la reacción del apoyo móvil.

Para un cálculo de sección, un cheque similar utiliza un nudo de extremo de una barra de corte o la parte en el lado opuesto del corte. En el lado opuesto, los esfuerzos axiles retienen sus signos escalares calculados, pero los vectores unitarios invierten la dirección. Invertir el signo escalar también daría el mismo vector de fuerza en ambas mitades y violaría la acción y la reacción. Mantener la fuerza escalar firmada distinta de su vector unitario evita este error.
:::

:::esempio{titolo="Cuando la simetría proporciona un control"}
Con un apoyo articulado a la izquierda, una reacción de apoyo móvil vertical a la derecha, y solo cargas aplicadas verticales, la reacción horizontal es cero. En una cercha geométricamente simétrica bajo carga vertical simétrica, las reacciones verticales coinciden y las barras correspondientes llevan fuerzas iguales si la solución es única. Esto da un control porque reflejando el sistema de fuerza se produce otra solución consistente con las mismas reacciones de apoyo. Para una carga horizontal aplicada por encima de los apoyos, sin embargo, la altura de la carga entra en el equilibrio de momento. Incluso si la articulación cargada se encuentra en el centro del tramo, las dos reacciones verticales generalmente diferirán.
:::

## Tensiones y variaciones de longitud

:::osservazione{#variazione-lunghezza titolo="Del esfuerzo axil a la deformación axial"}
Una vez que se conoce el esfuerzo axil, se puede calcular el cambio en la longitud de la barra. Sea $A$ su área de sección transversal, $L$ su longitud original y $E$ módulo de Young. En una barra prismática bajo carga axial pura, la tensión normal promedio es $\sigma=\dfrac NA$. Para pequeñas deformaciones en un material linealmente elástico, la deformación longitudinal es $\varepsilon=\dfrac{\sigma}{E}$. Si estas cantidades permanecen constantes a lo largo de la barra, la deformación de integración a lo largo de su longitud da $\varepsilon L$. Así,
$$
\Delta L=\frac{NL}{EA}.
$$
El producto $EA$ es la rigidez axial y tiene las dimensiones de fuerza. El cambio de longitud es positivo a tracción y negativo a compresión. La fórmula da el cambio en la distancia entre las dos nudos medida a lo largo de la dirección de la barra original. Encontrar el desplazamiento vertical de un nudo también requiere relacionar ese cambio con las direcciones de las otras barras y los movimientos permitidos por los apoyos.

::struttura{nodi="A,0,0,-;B,6,0,-" aste="A-B" frecce="0,0,-1.2,0,N;6,0,7.2,0,N" etichette="0,0.38,A;6,0.38,B" quote="A,B,L" titolo="Miembro aislado en tensión con fuerzas opuestas en sus extremos"}
:::

:::esempio{titolo="Un tirante y un puntal"}
Si el cordón inferior de una cercha triangular tiene $L=6\,\mathrm m$, $N=24\,\mathrm{kN}$ y $EA=36\,000\,\mathrm{kN}$, su cambio en la longitud es
$$
\Delta L=\frac{24\cdot 6}{36\,000}\,\mathrm m
=0{,}004\,\mathrm m=4\,\mathrm{mm}.
$$
Con $N=-15\,\mathrm{kN}$, $L=2\,\mathrm m$ y $EA=30\,000\,\mathrm{kN}$, el resultado es en cambio $\Delta L=-1\,\mathrm{mm}$. El primer valor representa el alargamiento de un tirante. El segundo representa el acortamiento elástico de un puntal. Para un puntal delgado, el capítulo sobre la estabilidad elástica examina la carga a la que puede desarrollarse la flecha lateral. El cambio de longitud axial calculado aquí se refiere a la configuración recta.
:::
