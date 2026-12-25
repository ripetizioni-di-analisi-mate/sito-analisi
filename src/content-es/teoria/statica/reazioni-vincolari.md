---
titolo: "Ecuaciones de equilibrio estático y reacciones de apoyo"
sommario: "Condiciones de equilibrio de un sólido rígido plano, elección de las ecuaciones y los centros de momentos, diagramas de sólido libre y cálculo de reacciones en vigas biapoyadas, vigas en voladizo, vigas con voladizos, apoyos inclinados y vigas acodadas."
---

## Ecuaciones de equilibrio estático

Dos tipos de fuerza actúan sobre una estructura: las cargas especificadas y las reacciones desconocidas en sus apoyos. Las ecuaciones de equilibrio estático relacionan las cargas con las reacciones y permiten calcular las reacciones.

:::richiamo{titolo="Cambiar el punto de referencia para los momentos"}
Consideremos un sistema de fuerzas $\vec{F}_i$ que actúe en los puntos $P_i$ con el $\vec{R} = \sum_i \vec{F}_i$ resultante. Los momentos resultantes alrededor de dos puntos $O$ y $O'$ están relacionados por
$$
\vec{M}_{O'} = \vec{M}_O + (O - O') \times \vec{R} .
$$
Vea el capítulo sobre vectores aplicados, momentos y sistemas de fuerza equivalentes.
:::

:::richiamo{titolo="Ecuaciones de movimiento"}
Para un sistema de partículas con masa total $m$ y centro de masa $G$, cuyas fuerzas internas actúan en pares a lo largo de las líneas que unen las partículas,
$$
m\,\vec{a}_G = \vec{R}^{(e)} ,
\qquad
\frac{d\vec{L}_G}{dt} = \vec{M}_G^{(e)} ,
$$
donde $\vec{L}_G$ es el momento angular alrededor de $G$ y el superíndice $(e)$ denota solamente fuerzas externas. Para un cuerpo rígido en movimiento plano, $\vec{L}_G = I_G\,\vec{\omega}$, donde $I_G > 0$ es su momento de inercia másico alrededor del eje a través de $G$ perpendicular al plano. Véase el capítulo sobre dinámica de cuerpo rígido en Física 1.
:::

::::teorema{#equazioni-cardinali titolo="Ecuaciones de equilibrio estático"}
Considerar un cuerpo rígido inicialmente en reposo. Las fuerzas externas que actúan sobre él, incluyendo las cargas aplicadas y las reacciones de apoyo, tienen el momento resultante $\vec{R}$ y el momento resultante $\vec{M}_O$ alrededor de un punto $O$. El cuerpo permanece en equilibrio si y solo si
$$
\begin{cases}
\vec{R} = \vec{0} \\[4pt]
\vec{M}_O = \vec{0}
\end{cases}
$$
Para un cuerpo plano cargado en su propio plano $xy$, la fuerza resultante tiene solo los componentes $R_x$ y $R_y$, y el momento tiene solo un componente a lo largo de $z$, positivo en sentido antihorario. El sistema se reduce a tres **ecuaciones escalares de equilibrio**:
$$
\begin{cases}
\sum F_x = 0 \\[4pt]
\sum F_y = 0 \\[4pt]
\sum M_O = 0
\end{cases}
$$
correspondiente al equilibrio de fuerza horizontal, equilibrio de fuerza vertical y equilibrio de momento respecto a $O$. Las ecuaciones son lineales en las fuerzas, y, por tanto, con tres reacciones desconocidas forman un sistema de tres ecuaciones lineales en tres incógnitas. Para una viga de longitud $L$ soportada en los extremos $A$ y $B$ y que lleva una fuerza de entrehierro vertical $F$, el equilibrio de momento respecto a $A$ proporciona $V_B\,L - F\,\dfrac{L}{2} = 0$, por tanto, $V_B = \dfrac{F}{2}$. El equilibrio de fuerzas vertical da $V_A = F - V_B = \dfrac{F}{2}$.

:::dimostrazione
Las fuerzas internas se cancelan en pares, y, por tanto, el equilibrio depende solo de las fuerzas externas.

Supongamos que el cuerpo permanece en reposo. Entonces $\vec{a}_G = \vec{0}$ y $\vec{L}_G = \vec{0}$ en cada instante, y, por tanto, $\dfrac{d\vec{L}_G}{dt} = \vec{0}$ también se mantiene. Las ecuaciones de movimiento dan $\vec{R} = \vec{0}$ y $\vec{M}_G = \vec{0}$. Cambiar el punto de referencia da $\vec{M}_O = \vec{M}_G + (G - O) \times \vec{R} = \vec{0}$.

Por el contrario, supongamos $\vec{R} = \vec{0}$ y $\vec{M}_O = \vec{0}$. Cambiar el punto de referencia da $\vec{M}_G = \vec{M}_O + (O - G) \times \vec{R} = \vec{0}$. La primera ecuación de movimiento produce $\vec{a}_G = \vec{0}$. Dado que $G$ está inicialmente en reposo, permanece en reposo. Por la segunda ecuación, $\vec{L}_G$ es constante e inicialmente cero porque el cuerpo comienza desde el reposo. Por tanto, $I_G\,\vec{\omega} = \vec{0}$ en cada instante, y dado que $I_G > 0$, $\vec{\omega} = \vec{0}$. La velocidad de cualquier punto $P$ del cuerpo rígido es $\vec{v}_P = \vec{v}_G + \vec{\omega} \times (P - G)$, y, por tanto, cada punto tiene velocidad cero y el cuerpo permanece en reposo.
:::
::::

:::osservazione{#indipendenza-dal-polo titolo="Elección del centro del momento"}
Si $\vec{R} = \vec{0}$, la fórmula de cambio de punto de referencia da $\vec{M}_{O'} = \vec{M}_O$ para cada punto $O'$. El equilibrio de momentos puede escribirse, por tanto, sobre cualquier punto del plano, incluso fuera del cuerpo. La solución es la misma, pero la elección determina cuántas incógnitas aparecen en la ecuación. Para la viga soportada simplemente, las reacciones $H_A$ y $V_A$ actúan a través de $A$ y, por tanto, caen fuera del equilibrio de momento respecto a $A$.
:::

## Formas equivalentes de las ecuaciones de equilibrio

Las dos ecuaciones de equilibrio de fuerza pueden ser reemplazadas por equilibrios de momento sobre diferentes puntos.

::::teorema{#forme-equivalenti titolo="Formas equivalentes de las ecuaciones de equilibrio"}
Un sistema de fuerza planar tiene cero fuerza resultante y cero momento resultante si y solo si se satisface cualquiera de los siguientes tres sistemas:

- dos ecuaciones de equilibrio de fuerza a lo largo de direcciones no paralelas y un equilibrio de momentos sobre un punto arbitrario;
- un equilibrio de fuerza a lo largo de la dirección $r$ y dos equilibrios de momento respecto a los puntos $A$ y $B$, con la línea $AB$ no perpendicular al $r$;
- tres equilibrios de momento respecto a tres puntos no colineales $A$, $B$ y $C$:
$$
\begin{cases}
\sum M_A = 0 \\[4pt]
\sum M_B = 0 \\[4pt]
\sum M_C = 0
\end{cases}
$$

Usando más de un equilibrio de momentos hace posible elegir los centros de momento para que cada ecuación contenga una única desconocida. Para la viga simplemente apoyada con una carga $F$ de entrehierro vertical, el equilibrio de momento respecto a $A$ contiene solamente $V_B$ y el equilibrio de momento respecto a $B$ contiene solamente $V_A$.

:::dimostrazione
Los equilibrios de dos momentos, junto con la fórmula de cambio de punto de referencia, requieren que la fuerza resultante sea paralela a la línea que une los centros de momento.

Las condiciones son necesarias porque si $\vec{R} = \vec{0}$ y $\vec{M}_O = \vec{0}$, todos los componentes de $\vec{R}$ se anulan y, por la libertad de elección del punto de referencia, y, por tanto, hacen los momentos respecto a cada punto.

En el primer caso, las componentes de $\vec{R}$ en dos direcciones no paralelas son cero, dando $\vec{R} = \vec{0}$, y el momento respecto al punto elegido es cero.

En el segundo caso, la fórmula de cambio de punto de referencia da $\vec{M}_B = \vec{M}_A + (A - B) \times \vec{R}$. Dado que $\vec{M}_A = \vec{M}_B = \vec{0}$, se deduce que $(A - B) \times \vec{R} = \vec{0}$, y, por tanto, $\vec{R}$ es cero o paralelo a $AB$. El componente de $\vec{R}$ a lo largo de $r$ se anula, lo que significa que $\vec{R}$ es cero o perpendicular a $r$. Una resultante distinta de cero tendría que ser paralela a $AB$ y perpendicular a $r$, contrariamente a la hipótesis. $\vec{R} = \vec{0}$ y $\vec{M}_A = \vec{0}$.

En el tercer caso, como en el segundo, $\vec{M}_A = \vec{M}_B = \vec{0}$ requiere que $\vec{R}$ sea cero o paralelo a $AB$, y $\vec{M}_A = \vec{M}_C = \vec{0}$ requiere que sea cero o paralelo a $AC$. Dado que los tres puntos no son colineales, las líneas $AB$ y $AC$ no son paralelas, y, por tanto, $\vec{R} = \vec{0}$.
:::
::::

## Reacciones de apoyo y diagramas de cuerpo libre

:::definizione{#reazione-vincolare titolo="Reacción de apoyo"}
Un apoyo restringe ciertos desplazamientos del cuerpo al que está unido. Ejerce una fuerza o par en el cuerpo, llamada **reacción de apoyo**, para prevenir estos desplazamientos. Se suponen apoyos *sin rozamiento* y *bilaterales*. Esto último significa que el desplazamiento se impide en ambos sentidos. Los cuerpos son rígidos y los desplazamientos infinitesimales. Un apoyo ejerce entonces un componente de fuerza en cada dirección en la que restringe la traslación y un par si restringe la rotación. El número de componentes desconocidos es su *multiplicidad*. Un apoyo móvil sobre una superficie horizontal restringe solamente el desplazamiento vertical del punto soportado y, por tanto, ejerce solamente una fuerza vertical.
:::

:::richiamo{#reazioni-dei-vincoli titolo="Reacciones en los apoyos exteriores"}
- **Apoyo móvil** (apoyo móvil): una fuerza normal a la superficie de contacto que pasa por el punto soportado, con uno desconocido, $R_B$ o $V_B$ si la superficie es horizontal.
- **Biela** (barra articulada en ambos extremos). Actúa una fuerza en la dirección del eje de la biela, con una incógnita.
- **Apoyo articulado**: una fuerza en una dirección arbitraria que pasa por el punto soportado, con dos componentes desconocidos $H_A$ y $V_A$.
- **Apoyo de bielas paralelas** (dos bielas paralelos): una fuerza paralela a las bielas a lo largo de una línea de acción arbitraria, equivalente a una fuerza que pasa por el punto soportado más un par. Hay dos incógnitas.
- **Empotramiento**: una fuerza de dirección y línea de acción arbitrarias, representada en el punto soportado por dos componentes de fuerza y un par. Hay tres incógnitas, $H_A$, $V_A$ y $M_A$.

Los apoyos se clasifican en el capítulo sobre restricciones y análisis cinemático.

:::

:::definizione{#diagramma-di-corpo-libero titolo="Diagrama de cuerpo libre"}
Un **diagrama de cuerpo libre** muestra el cuerpo con cada apoyo reemplazado por sus reacciones y todas las cargas aplicadas incluidas. Dibujar las reacciones en las direcciones positivas supuestas: $H$ a la derecha, $V$ hacia arriba, $M_A$ en sentido antihorario y $R_B$ en la dirección elegida a lo largo de su línea de acción. El cuerpo está ahora libre de apoyos, y, por tanto, las ecuaciones de equilibrio se aplican a las fuerzas mostradas. Las cargas distribuidas pueden ser reemplazadas por sus resultantes.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" reazioni="A,1.3,0,H_A;A,0,1.3,V_A;B,0,1.3,V_B" forze="3 0,0,-1.5,qL" quote="A,3 0,3 m;3 0,B,3 m" titolo="Diagrama de cuerpo libre de una viga simplemente apoyada de longitud $6\,\mathrm{m}$ bajo una carga uniforme $q$, reemplazada por su $qL$ resultante en el centro del tramo"}
:::

## Elección de ecuaciones y centros de momentos

:::osservazione{#scelta-dei-poli titolo="Una incógnita por ecuación"}
Las tres ecuaciones pueden resolverse como un sistema simultáneo. Una elección apropiada de ecuaciones y centros de momento, sin embargo, puede dejar solo uno desconocido en cada ecuación.

- Solo la tercera reacción desconocida aparece en un momento de equilibrio alrededor de la intersección de las líneas de acción de las otras dos. Ambos componentes de una reacción de apoyo articulado pasan a través del apoyo articulado y, por tanto, toman momentos sobre ese punto.
- Solo la tercera reacción desconocida aparece en un equilibrio de fuerzas perpendicular a dos reacciones paralelas desconocidas. Con dos reacciones verticales, usar el equilibrio de fuerza horizontal.

Primero resuelve una ecuación que contenga una desconocida, luego sustituye el resultado en las ecuaciones restantes.
:::

:::esempio{titolo="Viga biapoyada bajo una fuerza inclinada"}
La viga $AB$ de longitud $5\,\mathrm{m}$ tiene un apoyo articulado en $A$ y un apoyo móvil en una superficie horizontal en $B$. Una distancia $2\,\mathrm{m}$ desde $A$, una fuerza $F = 20\,\mathrm{kN}$ actúa hacia abajo y hacia la derecha, con la componente horizontal $12\,\mathrm{kN}$ y la componente vertical $16\,\mathrm{kN}$.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="2 0,0.9,-1.2,F" quote="A,2 0,2 m;2 0,B,3 m" titolo="Viga simplemente apoyada bajo la fuerza inclinada $F = 20\,\mathrm{kN}$"}

::struttura{nodi="A,0,0;B,5,0" aste="A-B" reazioni="A,1.1,0,H_A;A,0,1.1,V_A;B,0,1.1,V_B" forze="2 0,1.2,0,12 kN;2 0,0,-1.6,16 kN" quote="A,2 0,2 m;2 0,B,3 m" titolo="Diagrama de cuerpo libre con la fuerza resuelta en sus componentes"}

El apoyo móvil en $B$ ejerce solamente una reacción vertical $V_B$, y, por tanto, el equilibrio de fuerza horizontal contiene solamente $H_A$. El balance de momentos respecto a $A$ contiene solo $V_B$:
$$
\begin{cases}
H_A + 12 = 0 \\[4pt]
V_A + V_B - 16 = 0 \\[4pt]
5\,V_B - 16 \cdot 2 = 0
\end{cases}
$$
La tercera ecuación da $V_B = \dfrac{32}{5} = 6{,}4\,\mathrm{kN}$, la segunda $V_A = 16 - 6{,}4 = 9{,}6\,\mathrm{kN}$ y la primera $H_A = -12\,\mathrm{kN}$. Las reacciones verticales apuntan hacia arriba. La reacción horizontal $H_A$ tiene magnitud $12\,\mathrm{kN}$ y apunta a la izquierda, opuesta a la componente horizontal de la carga.
:::

## Cargas distribuidas y pares concentrados

:::richiamo{#risultante-carico-distribuito titolo="Resultante de una carga distribuida"}
Una carga $q(x)$ distribuida sobre el intervalo $a \leq x \leq b$ tiene una resultante igual al área del diagrama de carga, con una línea de acción a través del centroide de ese diagrama:
$$
Q = \int_a^b q(x)\,dx ,
\qquad
x_Q = \frac{1}{Q}\int_a^b x\,q(x)\,dx .
$$
Una carga uniforme $q$ sobre la longitud $\ell$ tiene el resultado $q\ell$ en el punto medio. Una carga triangular con intensidad máxima $q_0$ tiene como resultado $\dfrac{q_0\ell}{2}$ a una distancia $\dfrac{\ell}{3}$ desde el extremo donde la carga es $q_0$. Una carga trapezoidal puede dividirse en un rectángulo y un triángulo. La carga distribuida y su resultante son sistemas equivalentes, y, por tanto, la resultante puede reemplazar la carga distribuida en las ecuaciones de equilibrio del cuerpo que la transporta. Vea el capítulo sobre vectores aplicados, momentos y sistemas de fuerza equivalentes.
:::

:::attenzione
Aplicar el resultado en el centroide del diagrama de carga sobre el *segmento cargado*. Para una viga simplemente apoyada de longitud $6\,\mathrm{m}$ con $q = 3\,\mathrm{kN/m}$ sobre la primera $4\,\mathrm{m}$, el resultado es $Q = 12\,\mathrm{kN}$ a una distancia $2\,\mathrm{m}$ de $A$. Tomar momentos respecto a $A$ da $6\,V_B - 12 \cdot 2 = 0$, por tanto, $V_B = 4\,\mathrm{kN}$ y $V_A = 8\,\mathrm{kN}$. Colocar la resultante en el centro del tramo daría $V_A = V_B = 6\,\mathrm{kN}$, lo que corresponde a una carga diferente.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" carichi="A,4 0,0.6,0.6,q" forze="2 0,0,-1.5,Q" quote="A,2 0,2 m;2 0,4 0,2 m;4 0,B,2 m" titolo="El $Q = 12\,\mathrm{kN}$ resultante de la carga sobre el primer $4\,\mathrm{m}$ actúa a través del punto medio del tramo cargado"}
:::

:::osservazione{#coppie-concentrate titolo="Pares concentrados"}
Un par concentrado $\mathcal{M}$ tiene fuerza resultante cero y, por tanto, no aparece en ecuaciones de equilibrio de fuerza. Su momento es el mismo en cada punto, y, por tanto, entra en cada momento en equilibrio como $\mathcal{M}$, positivo en sentido antihorario, independientemente de su ubicación. Para una viga simplemente apoyada de longitud $6\,\mathrm{m}$ bajo un par $\mathcal{M} = 12\,\mathrm{kN\,m}$ en sentido horario, el equilibrio de momento respecto a $A$ da $6\,V_B - 12 = 0$, y, por tanto, la reacción es $V_B = 2\,\mathrm{kN}$ hacia arriba. El equilibrio de fuerza vertical da $V_A = -2\,\mathrm{kN}$, o $2\,\mathrm{kN}$ hacia abajo. Las reacciones forman un par en sentido antihorario con el brazo $6\,\mathrm{m}$ y el momento $12\,\mathrm{kN\,m}$, equilibrando el par aplicado. Sus valores son independientes de la posición de $\mathcal{M}$ a lo largo de la viga.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" coppie="2 0,-1,ℳ" reazioni="A,0,-1.2,V_A;B,0,1.2,V_B" quote="A,2 0,2 m;2 0,B,4 m" titolo="El par en sentido horario $\mathcal{M}$ se equilibra por el par formado por las reacciones $V_A$ y $V_B$, mostrado en sus direcciones reales"}
:::

## Vigas en voladizo y vigas con tramos en voladizo

:::esempio{titolo="Voladizo con una carga uniforme y un par"}
El voladizo $AB$ de longitud $3\,\mathrm{m}$ está empotrado en $A$ y lleva una carga uniforme $q = 4\,\mathrm{kN/m}$ y un par $\mathcal{M} = 6\,\mathrm{kN\,m}$ en sentido antihorario en su extremo libre $B$.

::struttura{nodi="A,0,0;B,3,0" aste="A-B" vincoli="A,incastro,180" carichi="A,B,0.3,0.3,q" coppie="B,1,ℳ" quote="A,B,3 m" titolo="Voladizo con una carga uniforme $q$ y un par $\mathcal{M}$ en el extremo libre"}

El empotramiento ejerce $H_A$, $V_A$ y $M_A$. La resultante de la carga distribuida es $q \cdot 3 = 12\,\mathrm{kN}$ a una distancia $1{,}5\,\mathrm{m}$ de $A$. Todas las reacciones actúan a los $A$, y, por tanto, el balance de momento respecto a $A$ contiene solo $M_A$:
$$
\begin{cases}
H_A = 0 \\[4pt]
V_A - 12 = 0 \\[4pt]
M_A - 12 \cdot 1{,}5 + 6 = 0
\end{cases}
$$
Los resultados son $V_A = 12\,\mathrm{kN}$ hacia arriba y $M_A = 12\,\mathrm{kN\,m}$ en sentido antihorario. El par aplicado reduce el momento en que el empotramiento debe suministrarse para equilibrar la carga.
:::

:::osservazione{#segno-delle-reazioni titolo="Signos de las reacciones"}
En las ecuaciones las reacciones se asumen positivas a lo largo de los ejes de coordenadas, y, por tanto, el signo de cada resultado da su dirección real. Un valor negativo indica una dirección opuesta a la asumida. Las ecuaciones no necesitan ser reescritas. Indicar la dirección real en palabras con el resultado. Las reacciones negativas son frecuentes en las **vigas con voladizos**, en las que una carga situada más allá de un apoyo tiende a levantar la viga en el apoyo opuesto. Un apoyo bilateral puede ejercer una reacción descendente para mantener la viga en su lugar.
:::

:::esempio{titolo="Viga con voladizo"}
La viga $AC$ tiene un apoyo articulado en $A$ y un apoyo móvil en $B$, una distancia $4\,\mathrm{m}$ desde $A$. El voladizo $BC$ tiene una longitud $2\,\mathrm{m}$ y soporta una fuerza vertical $F = 12\,\mathrm{kN}$ en $C$.

::struttura{nodi="A,0,0;B,4,0;C,6,0" aste="A-C" vincoli="A,cerniera;B,carrello" forze="C,0,-1.5,F" quote="A,B,4 m;B,C,2 m" titolo="Viga con voladizo cargada en su extremo libre $C$"}

El balance de momentos respecto a $A$ da $4\,V_B - 12 \cdot 6 = 0$, y, por tanto, la reacción es $V_B = 18\,\mathrm{kN}$ hacia arriba. El equilibrio de fuerza vertical da $V_A = 12 - 18 = -6\,\mathrm{kN}$, o $6\,\mathrm{kN}$ hacia abajo. La carga saliente tiende a girar la viga alrededor de $B$ y elevarla en $A$, y, por tanto, el apoyo articulado la mantiene hacia abajo. La reacción a $B$ excede la carga porque también equilibra $V_A$.
:::

## Apoyos inclinados y vigas acodadas

:::osservazione{#appoggio-inclinato titolo="Apoyo móvil sobre una superficie inclinada"}
Un apoyo móvil sobre una superficie inclinada en ángulo $\alpha$ con respecto a la horizontal ejerce una reacción $R_B$ normal a esa superficie y, por tanto, inclinada en $\alpha$ con respecto a la vertical. Sus componentes horizontales y verticales son $R_B\sin\alpha$ y $R_B\cos\alpha$. Solo queda una desconocida. Con un apoyo articulado en el extremo opuesto, el equilibrio de momento respecto al apoyo articulado contiene solamente $R_B$, y la componente horizontal de $R_B$ produce una reacción horizontal en el apoyo articulado incluso si todas las cargas aplicadas son verticales.
:::

:::esempio{titolo="Viga con un apoyo móvil inclinado"}
La viga $AB$ de longitud $4\,\mathrm{m}$ tiene un apoyo articulado en $A$ y, en $B$, un apoyo móvil sobre una superficie inclinada en $\tan\alpha = \dfrac{3}{4}$, con $\sin\alpha = 0{,}6$ y $\cos\alpha = 0{,}8$. Una fuerza vertical $F = 10\,\mathrm{kN}$ actúa a mitad del intervalo. La reacción $R_B$ es normal a la superficie de apoyo y apunta hacia arriba y hacia la izquierda.

::struttura{nodi="A,0,0;B,4,0" aste="A-B" vincoli="A,cerniera;B,carrello,306.87" forze="2 0,0,-1,F" reazioni="B,-0.6,0.8,R_B" quote="A,2 0,2 m;2 0,B,2 m" titolo="El rodillo en una superficie inclinada: $R_B$ hace un ángulo $\alpha$ con el vertical"}

$$
\begin{cases}
H_A - 0{,}6\,R_B = 0 \\[4pt]
V_A + 0{,}8\,R_B - 10 = 0 \\[4pt]
0{,}8\,R_B \cdot 4 - 10 \cdot 2 = 0
\end{cases}
$$
La tercera ecuación da $R_B = \dfrac{20}{3{,}2} = 6{,}25\,\mathrm{kN}$, luego $H_A = 3{,}75\,\mathrm{kN}$ a la derecha y $V_A = 10 - 5 = 5\,\mathrm{kN}$ hacia arriba. En el momento de la balanza, respecto a $A$, la componente horizontal de $R_B$ se desprende porque su línea de acción pasa a través $A$.
:::

:::osservazione{#trave-ad-asse-spezzato titolo="Vigas en forma de codo y vigas con cambios en la dirección"}
Una viga con un cambio de dirección, tal como una viga en forma de L o un pórtico hecho de segmentos soldados, es un cuerpo rígido. Sus ecuaciones de equilibrio son por tanto, las mismas que para una viga recta. Calcular el momento de cada fuerza usando su brazo de palanca, la distancia perpendicular desde el punto de referencia a su línea de acción. Para una fuerza horizontal, el brazo de palanca es la diferencia de elevación entre el punto de referencia y el punto de aplicación.
:::

:::esempio{titolo="Viga en forma de L bajo una fuerza horizontal"}
La viga $ACB$ consiste en la columna $AC$ de altura $3\,\mathrm{m}$ y la viga transversal $CB$ de longitud $4\,\mathrm{m}$. Tiene un apoyo articulado en la base $A$ y un apoyo móvil en una superficie horizontal en $B$. En $C$, una fuerza horizontal $F = 6\,\mathrm{kN}$ actúa a la derecha.

::struttura{nodi="A,0,0;C,0,3;B,4,3" aste="A-C;C-B" vincoli="A,cerniera;B,carrello" forze="C,1.2,0,F" quote="A,C,3 m,0.8;C,B,4 m,-0.8" titolo="Viga en forma de L con fuerza horizontal $F$ en el nudo $C$"}

La línea de acción de $F$ es horizontal en la elevación $3\,\mathrm{m}$. Su brazo de palanca alrededor de $A$ es por tanto, $3\,\mathrm{m}$, y su momento es en sentido horario:
$$
\begin{cases}
H_A + 6 = 0 \\[4pt]
V_A + V_B = 0 \\[4pt]
4\,V_B - 6 \cdot 3 = 0
\end{cases}
$$
Los resultados son $V_B = 4{,}5\,\mathrm{kN}$ hacia arriba, $V_A = -4{,}5\,\mathrm{kN}$ o $4{,}5\,\mathrm{kN}$ hacia abajo, y $H_A = -6\,\mathrm{kN}$ o $6\,\mathrm{kN}$ hacia la izquierda. Una carga horizontal puede producir reacciones verticales. La par formada por estas reacciones equilibra el momento de $F$.
:::

:::osservazione{#carichi-su-aste-inclinate titolo="Cargas distribuidas en una barra inclinada"}
Para una barra de longitud $\ell$ inclinada en ángulo $\alpha$ con respecto a la horizontal, distinga tres tipos de carga uniforme.

- El peso propio $g$, especificado por unidad de longitud de barra, es vertical y tiene como resultado $g\,\ell$.
- Una carga $q$ especificada por unidad de proyección horizontal, tal como nieve en un techo inclinado, es vertical y tiene como resultado $q\,\ell\cos\alpha$ porque la proyección horizontal dla barra es $\ell\cos\alpha$ de largo.
- Una carga $p$ perpendicular a la barra y especificada por unidad de longitud de barra, tal como la presión del viento, tiene como resultado $p\,\ell$ perpendicular a la barra.

En cada caso, el resultado pasa que pasa por el punto medio dla barra. Para una barra de $(0, 0)$ a $(4, 3)$ de longitud $5\,\mathrm{m}$ con $\cos\alpha = 0{,}8$, un autopeso de $2\,\mathrm{kN/m}$ da $10\,\mathrm{kN}$ y una carga de $2\,\mathrm{kN/m}$ por unidad de proyección horizontal da $8\,\mathrm{kN}$.
:::

## Comprobación del equilibrio

:::osservazione{#verifica-equilibrio titolo="Verificación de equilibrio independiente"}
Una vez que las reacciones se han encontrado a partir de tres ecuaciones independientes, una cuarta ecuación de equilibrio, como un equilibrio de momentos sobre otro punto, se sigue de las tres primeras por las formas equivalentes de las ecuaciones de equilibrio. Con las reacciones correctas debe dar $0$. Un resultado distinto de cero indica un error en la aritmética, un brazo de palanca o un signo. Para la viga simplemente apoyada bajo la fuerza inclinada, el equilibrio de momentos respecto a $B$ da
$$
-5\,V_A + 16 \cdot 3 = -5 \cdot 9{,}6 + 48 = 0 ,
$$
donde $H_A$ y la componente horizontal de la carga caen porque sus líneas de acción coinciden con el eje estructural de la viga a través de $B$. Para la viga sobresaliente, tomar momentos respecto a $C$ da $-6\,V_A - 2\,V_B = -6 \cdot (-6) - 2 \cdot 18 = 0$.
:::

## Estructuras inestables e hiperestáticas

Las estructuras consideradas hasta ahora tienen tres restricciones escalares dispuestas de modo que tres ecuaciones determinan las reacciones. Las restricciones insuficientes, mal organizadas o redundantes cambian este resultado.

:::richiamo{titolo="Teorema de Rouché-Capelli"}
El sistema lineal $A\,\mathbf{r} = \mathbf{b}$, donde $A$ es una matriz $3 \times s$, tiene soluciones si y solo si $\operatorname{rango} A = \operatorname{rango}\,(A \mid \mathbf{b})$. Cuando existen soluciones, dependen de $s - \operatorname{rango} A$ parámetros. Vea el capítulo sobre sistemas lineales y rango en Álgebra lineal.
:::

::::teorema{#reazioni-determinate titolo="Determinación de reacciones"}
Considérese un cuerpo rígido plano con $s$ componentes de reacción escalares $r_1, \dots, r_s$. Las tres ecuaciones de equilibrio forman el sistema lineal $A\,\mathbf{r} = \mathbf{b}$, donde la matriz $A$ es de tamaño $3 \times s$ y depende solo de las ubicaciones y direcciones de los apoyos y el vector $\mathbf{b}$ depende solo de las cargas.

- Si es $s = 3$ y $\det A \neq 0$, existe un conjunto único de reacciones para cada carga. La estructura es **isostática**.
- Si es $\operatorname{rango} A < 3$, algunos sistemas de carga no tienen solución. La estructura es **inestable** y está en equilibrio solo bajo cargas particulares.
- Si $s > 3$ y $\operatorname{rango} A = 3$, las reacciones existen para cada carga y dependen de $s - 3$ parámetros. La estructura es *hiperestática* y la estática por sí sola no permite determinar las reacciones.

:::dimostrazione
Aplicar el teorema de Rouché-Capelli. Si $s = 3$ y $\det A \neq 0$, entonces $\operatorname{rango} A = 3 = \operatorname{rango}\,(A \mid \mathbf{b})$ para cada $\mathbf{b}$, y, por tanto, hay una solución única porque depende de $3 - 3 = 0$ parámetros. Si es $\operatorname{rango} A < 3$, las columnas de $A$ abarcan un subespacio apropiado de $\mathbb{R}^3$. Para un vector de carga $\mathbf{b}$ fuera de este subespacio, $\operatorname{rango}\,(A \mid \mathbf{b}) > \operatorname{rango} A$, y, por tanto, no hay solución. Si $\operatorname{rango} A = 3$, la matriz aumentada, que tiene tres filas, también tiene el rango $3$. Así, existe una solución para cada $\mathbf{b}$ y depende de $s - 3$ parámetros.
:::
::::

:::osservazione{#caso-labile titolo="Estructura inestable"}
La viga $AB$ que descansa sobre dos apoyos móviles con direcciones de desplazamiento horizontales tiene dos reacciones verticales, $V_A$ y $V_B$. El equilibrio de fuerza horizontal no contiene incógnitas y se reduce a la condición de carga $\sum F_x = 0$. Por tanto, el equilibrio requiere que la carga resultante sea vertical. Ninguna reacción equilibra una fuerza horizontal $H$ aplicada a la viga, y, por tanto, se traslada. En el sistema $A\,\mathbf{r} = \mathbf{b}$, la fila de $A$ correspondiente al equilibrio de fuerza horizontal es cero, y, por tanto, $\operatorname{rango} A < 3$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,carrello;B,carrello" forze="2 0,0,-1.5,F;B,1.5,0,H" quote="A,2 0,2 m;2 0,B,4 m" titolo="Viga sobre dos apoyos móviles: ninguna reacción de apoyo equilibra la fuerza horizontal $H$"}
:::

:::osservazione{#caso-iperstatico titolo="Estructura hiperestática"}
La viga $AB$ de longitud $4\,\mathrm{m}$, empotrada en $A$ y soportada sobre un apoyo móvil en $B$, lleva una fuerza media $F = 10\,\mathrm{kN}$ vertical y tiene cuatro reacciones desconocidas. Las ecuaciones de equilibrio son
$$
\begin{cases}
H_A = 0 \\[4pt]
V_A + V_B - 10 = 0 \\[4pt]
M_A + 4\,V_B - 10 \cdot 2 = 0
\end{cases}
$$
y por cada elegido $V_B$ dan $V_A = 10 - V_B$ y $M_A = 20 - 4\,V_B$. El valor real de $V_B$ depende de la deformación de la viga y se calcula en Mecánica de Materiales. La relación entre el número y la disposición de las restricciones y la inestabilidad estructural se analiza en el capítulo sobre limitaciones y análisis cinemático.
:::
