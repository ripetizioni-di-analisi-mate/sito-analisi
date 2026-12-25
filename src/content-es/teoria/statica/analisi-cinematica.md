---
titolo: "Vínculos y análisis cinemático de la inestabilidad y la isostaticidad"
sommario: "Clasificación de los vínculos planos según los desplazamientos que impiden y las reacciones que ejercen. Uso del recuento de restricciones, la matriz cinemática y los centros de rotación para distinguir estructuras inestables, isostáticas e hiperestáticas."
---

## Apoyos exteriores

En el capítulo de cinemática plana del sólido rígido se estudiaron los vínculos a partir de las restricciones que imponen a la posición del centro de rotación. En este capítulo se clasifican los vínculos y se cuentan las restricciones para determinar si una estructura puede moverse.

:::definizione{#vincolo titolo="Vínculos, restricciones escalares y multiplicidad"}
Un **vínculo** es un dispositivo que impide ciertos desplazamientos de un sólido rígido. Un vínculo *exterior* restringe el movimiento respecto al suelo, mientras que un vínculo *interior* restringe el movimiento de un cuerpo respecto a otro. Una **restricción escalar** impide una sola componente del movimiento, ya sea el desplazamiento de un punto en una dirección determinada o un giro. La **multiplicidad** de un vínculo es el número de restricciones escalares a las que equivale, es decir, el número de condiciones independientes que impone a los desplazamientos.

Se consideran vínculos bilaterales sin rozamiento y desplazamientos infinitesimales. En estas condiciones, a cada componente del movimiento que el vínculo impide le corresponde una componente de la reacción. Si se impide una traslación, aparece una fuerza en la dirección correspondiente. Si se impide un giro, aparece un momento. Por tanto, un vínculo de multiplicidad $m$ introduce $m$ reacciones desconocidas en las ecuaciones de equilibrio.
:::

:::definizione{#vincoli-esterni titolo="Apoyos exteriores en el plano"}
- **Apoyo móvil** (o de rodillo) en $A$. El punto $A$ puede desplazarse a lo largo de la superficie de contacto y el cuerpo puede girar alrededor de $A$, pero $A$ no puede desplazarse en dirección perpendicular a la superficie. Su multiplicidad es $1$. La reacción $R_A$ es perpendicular a la superficie y su recta de acción pasa por $A$.
- **Biela** en $A$. Es una barra rígida sin cargas, articulada al cuerpo en $A$ y al suelo en el otro extremo. Impide que $A$ se desplace en la dirección del eje de la biela. Su multiplicidad es $1$ y la reacción actúa a lo largo de ese eje. Para desplazamientos infinitesimales, la biela equivale a un apoyo móvil que permite el desplazamiento en dirección perpendicular a la biela.
- **Apoyo articulado** en $A$. Se impiden las dos componentes del desplazamiento de $A$ y el giro queda libre. Su multiplicidad es $2$. La reacción pasa por $A$ y puede tener cualquier dirección. Sus componentes son $H_A$ y $V_A$.
- **Apoyo de bielas paralelas** en $A$. Dos bielas paralelas, articuladas en sus extremos, impiden el giro y la traslación paralela a las bielas, pero permiten la traslación perpendicular a ellas. Su multiplicidad es $2$. La reacción puede representarse mediante una fuerza paralela a las bielas cuya recta de acción se desconoce o, de forma equivalente, mediante una fuerza paralela aplicada en $A$ y un momento.
- **Empotramiento** en $A$. Se impiden todos los movimientos del cuerpo. Su multiplicidad es $3$ y las incógnitas son las dos componentes de la fuerza de reacción, $H_A$ y $V_A$, y el momento $M_A$.

Así, el símbolo de cada apoyo permite identificar las reacciones desconocidas. En una viga con un apoyo articulado en $A$ y un apoyo móvil sobre una superficie horizontal en $B$, las reacciones del suelo son las dos componentes $H_A$ y $V_A$ y la reacción vertical $R_B$. En total hay tres incógnitas.

::struttura{nodi="A,0,0,-;A2,1.4,0,-;B,2.6,0,-;B2,4,0,-;C,5.2,0,-;C2,6.6,0,-;D,7.8,0,-;D2,9.2,0,-;E,10.4,0,-;E2,11.8,0,-" aste="A-A2;B-B2;C-C2;D-D2;E-E2" vincoli="A,carrello;B,pendolo;C,cerniera;D,doppio-pendolo;E,incastro,180" etichette="0.7,-1.5,1;3.3,-1.5,2;5.9,-1.5,3;8.5,-1.5,4;11.1,-1.5,5" riferimento=0 titolo="De izquierda a derecha, (1) apoyo móvil y (2) biela, de multiplicidad $1$; (3) apoyo articulado y (4) apoyo de bielas paralelas, de multiplicidad $2$; (5) empotramiento, de multiplicidad $3$."}

:::

## Vínculos internos

:::definizione{#vincoli-interni titolo="Vínculos internos"}
Un vínculo interior une dos cuerpos e impide algunos de sus desplazamientos *relativos*.
- **Rótula interna** en $C$. El desplazamiento de $C$ es el mismo tanto si se considera como punto del primer cuerpo como si se considera como punto del segundo. El giro relativo es libre. Su multiplicidad es $2$. En $C$, cada cuerpo ejerce sobre el otro una fuerza de igual módulo y sentido contrario, de dirección arbitraria, con componentes $X_C$ y $Y_C$.
- **Biela interna**. Es una barra sin cargas, articulada en el punto $P_1$ del primer cuerpo y en el punto $P_2$ del segundo. Impide que varíe la distancia entre $P_1$ y $P_2$, de modo que el desplazamiento relativo en la dirección del eje de la biela es nulo. Su multiplicidad es $1$ y la fuerza transmitida actúa a lo largo del eje.
- **Unión interna de bielas paralelas**. Dos bielas paralelas entre los cuerpos impiden el giro relativo y el desplazamiento relativo en la dirección de las bielas, pero permiten el deslizamiento relativo perpendicular a ellas. Su multiplicidad es $2$.
- **Conexión rígida**: evita todo desplazamiento relativo, y, por tanto, las dos barras actúan como un solo cuerpo. Su multiplicidad es $3$. Dos barras soldadas en un nudo rígido, como la viga transversal y la columna de un pórtico, pertenecen al mismo cuerpo.

::struttura{nodi="P,0,0,-;C,2,0,-;Q,4,0,-;P1,0,-1.6,-;R,2,-1.6,-;Q1,4,-1.6,-;P3,0,-3.2,-;S,2,-3.2,-;Q3,4,-3.2,-" aste="P-C;C-Q;P1-R;R-Q1;P3-S;S-Q3" cerniere="C" interni="R,pendolo,0;S,doppio-pendolo,0" etichette="2,0.55,articulación interna;2,-1.05,biela interna;2,-2.55,unión interna con bielas paralelas" riferimento=0 titolo="Restricciones internas entre dos tramos de viga: articulación interna (multiplicidad $2$), biela interna de dos fuerzas (multiplicidad $1$) y conexión interna de bielas paralelas con bielas horizontales (multiplicidad $2$)"}

:::

::::teorema{#cerniera-tra-piu-corpi titolo="Rótula que une varios cuerpos"}
Una rótula interna $k$ de cuerpos es equivalente a $k - 1$ rótulas simples y, por tanto, tiene multiplicidad $2(k - 1)$. Un cuerpo de unión $k$ de apoyo articulado fijo tiene multiplicidad $2k$.

Un ejemplo típico es un nudo de estructura de armazón o celosía donde se encuentran varias barras conectadas por clavija. Tres barras que se encuentran en una rótula común dan $s = 2 \cdot (3 - 1) = 4$ restricciones escalares, y dos barras conectadas al mismo apoyo articulado fijo dan $s = 4$.

:::dimostrazione
El punto común $P$ tiene un desplazamiento como un punto de cada uno de los $k$ cuerpos. La rótula requiere que todos estos desplazamientos sean iguales. Tomar el primer cuerpo como referencia y requiera el desplazamiento de $P$ en cada uno de los otros $k - 1$ cuerpos para igualar el del primero. Esto da $k - 1$ igualdades de vectores o $2(k - 1)$ condiciones escalares. Las condiciones son independientes porque cada par de igualdades contiene los parámetros de un cuerpo diferente. Las rotaciones permanecen libres, y, por tanto, la multiplicidad es $2(k - 1)$. Si el apoyo articulado es fijo, el desplazamiento de $P$ en cada uno de los $k$ cuerpos debe se anular, dando $k$ igualdades vectoriales o $2k$ condiciones escalares.
:::
::::

## Contar restricciones y clasificar estructuras

:::definizione{#gradi-di-liberta titolo="Grados de libertad y restricciones escalares de una estructura"}
Un cuerpo rígido en el plano tiene $3$ grados de libertad. Su desplazamiento está determinado por las dos componentes $u_O$ y $v_O$ en un punto de referencia $O$ y por su rotación $\varphi$. Una estructura que comprende $n$ cuerpos rígidos tiene por tanto, $3n$ grados de libertad antes de imponer restricciones. Sea $s$ el número de restricciones escalares, igual a la suma de las multiplicidades de todos los vínculos externos e internos.

Cuenta los cuerpos separando la estructura en cada conexión interna que no sea una articulación rígida. Las barras unidas rígidamente pertenecen al mismo cuerpo. Un pórtico con dos columnas rígidamente conectadas a una viga transversal, empotrada en la base de la columna izquierda y soportada sobre un apoyo móvil en la base de la columna derecha, es un cuerpo con $s = 3 + 1 = 4$.
:::

:::definizione{#grado-di-labilita titolo="Grados de inestabilidad cinemática e hiperestaticidad"}
El **grado de inestabilidad cinemática** $l$ es el número de parámetros independientes necesarios para describir los desplazamientos infinitesimales compatibles con las restricciones. Si es $l = 0$, el único desplazamiento compatible es cero. El **grado de hiperestaticidad** $i$ es el número de sistemas independientes de reacciones de apoyo o conexión que están en equilibrio en ausencia de cargas. Si $i > 0$, el equilibrio no determina únicamente las reacciones: cualquier múltiplo de un sistema auto-equilibrado puede ser añadido a una solución.

Así, $l$ cuenta los movimientos independientes permitidos por las restricciones, y $i$ cuenta las restricciones escalares redundantes. Un voladizo con un apoyo móvil en su extremo libre tiene $l = 0$ porque el empotramiento solo evita cada desplazamiento. Tiene $i = 1$ porque la reacción del apoyo móvil y las reacciones de extremo empotrado que lo equilibran forman un sistema en equilibrio sin ninguna carga aplicada.
:::

:::definizione{#classificazione-strutture titolo="Estructuras inestables, isostáticas e hiperestáticas"}
Una estructura es
- **inestable** si $l > 0$: las restricciones permiten al menos un movimiento, y el equilibrio es posible solo para cargas particulares;
- **isostática** si $l = 0$ y $i = 0$. No es posible ningún movimiento y las ecuaciones de equilibrio dan un único conjunto de reacciones para cualquier carga.
- **Hiperestático** si $l = 0$ y $i > 0$: no es posible ningún movimiento, pero las ecuaciones de equilibrio solas no determinan las reacciones.

Una estructura inestable también puede tener $i > 0$ y es entonces tanto inestable como hiperestática. Las reacciones de estructuras isostáticas se calculan en el capítulo sobre equilibrio estático.
:::

## Matriz cinemática y relación entre inestabilidad e hiperestaticidad

Cada restricción escalar impone una ecuación lineal en los parámetros de desplazamiento. Tomadas en conjunto, estas ecuaciones determinan el comportamiento cinemático de la estructura.

:::definizione{#matrice-cinematica titolo="Matriz cinemática"}
Para el cuerpo $j$, elija un punto de referencia $O_j$ y tome sus componentes de desplazamiento $u_j$ y $v_j$ y la rotación $\varphi_j$ como parámetros. A partir de la cinemática de los sistemas de cuerpo rígido plano, el desplazamiento del punto $P$ del cuerpo $j$ es
$$
u_P = u_j - \varphi_j\,(y_P - y_{O_j}) ,
\qquad
v_P = v_j + \varphi_j\,(x_P - x_{O_j}) .
$$
Un apoyo móvil o biela en $P$ con la reacción dirigida a lo largo del vector unitario $\hat n = (n_x, n_y)$ impone $n_x u_P + n_y v_P = 0$. Una restricción contra la rotación impone $\varphi_j = 0$. Una restricción interna impone las condiciones correspondientes al desplazamiento relativo de los dos cuerpos. Esto da $s$ ecuaciones lineales homogéneas en los $3n$ parámetros, escritas $A\,\mathbf{q} = \mathbf{0}$. La matriz $A$, con $s$ filas y $3n$ columnas, es la **matriz cinemática** de la estructura.

Para una viga $AB$ de la luz $L$ con un apoyo articulado en $A$, un apoyo móvil en $B$ sobre una superficie horizontal y un punto de referencia en $A$, las condiciones son $u_A = 0$, $v_A = 0$ y $v_B = v_A + \varphi L = 0$. Así pues
$$
A = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 1 & L \end{pmatrix} ,
\qquad
\det A = L \neq 0 ,
$$
y el sistema tiene solo la solución cero, y, por tanto, la viga no puede moverse.
:::

:::richiamo{titolo="Rango y sistemas lineales homogéneos"}
Sea $A$ una matriz con $m$ filas, $k$ columnas y rango $r$. Las soluciones de $A\,\mathbf{q} = \mathbf{0}$ forman un subespacio de dimensión $k - r$, y la transposición $A^{T}$ tiene el mismo rango $r$. Vea el capítulo sobre sistemas lineales y rango en Álgebra lineal.
:::

::::teorema{#relazione-labilita-iperstaticita titolo="Relación entre grados de libertad, restricciones, inestabilidad e hiperestaticidad"}
Considérese una estructura plana que comprende $n$ cuerpos rígidos con $s$ restricciones escalares bilaterales sin fricción, y que $r$ sea el rango de su matriz cinemática $A$. Entonces
$$
l = 3n - r ,
\qquad
i = s - r ,
$$
y por tanto
$$
3n - s = l - i .
$$
En particular, la estructura es isostática si y solo si $s = 3n$ y $\det A \neq 0$.

Esta relación da un grado cuando el otro es conocido. Una viga con un empotramiento en $A$ y un apoyo articulado en $B$ tiene $3n - s = 3 - 5 = -2$. El empotramiento solo evita cada desplazamiento, y, por tanto, $l = 0$ y, por tanto, $i = 2$.

:::dimostrazione
La prueba utiliza el hecho de que la matriz de coeficientes de las ecuaciones de equilibrio es la transposición de $A$.

Los desplazamientos compatibles con las restricciones son las soluciones de $A\,\mathbf{q} = \mathbf{0}$, que forman un subespacio de dimensión $3n - r$. Por tanto, $l = 3n - r$.

Consideremos la reacción $R$ de un apoyo móvil en el punto $P$ del cuerpo $j$ dirigido a lo largo de $\hat n$. En las ecuaciones de equilibrio del cuerpo $j$, a saber, equilibrio de fuerza horizontal, equilibrio de fuerza vertical y equilibrio de momento respecto al punto de referencia $O_j$, la reacción tiene coeficientes
$$
n_x ,
\qquad
n_y ,
\qquad
n_y\,(x_P - x_{O_j}) - n_x\,(y_P - y_{O_j}) ,
$$
donde el tercer coeficiente es el brazo de palanca firmado de la fuerza alrededor del punto de referencia. La condición cinemática para el mismo apoyo móvil es
$$
n_x u_P + n_y v_P = n_x u_j + n_y v_j + \big[\, n_y\,(x_P - x_{O_j}) - n_x\,(y_P - y_{O_j}) \,\big]\,\varphi_j = 0 ,
$$
por lo que la fila correspondiente de $A$ tiene los mismos coeficientes en las columnas para $u_j$, $v_j$ y $\varphi_j$, y ceros en otra parte. El mismo argumento se aplica a una restricción contra la rotación, cuyo momento de reacción aparece solo en la ecuación del momento, y a una restricción interna. Su fila tiene coeficientes opuestos para los dos cuerpos, al igual que su reacción actúa en direcciones opuestas en ellos. Sea $\mathbf{R}$ el vector de $s$ reacciones y $\mathbf{f}$ el vector de cargas resultantes y momentos. Las $3n$ ecuaciones de equilibrio se pueden escribir
$$
A^{T}\,\mathbf{R} + \mathbf{f} = \mathbf{0} .
$$
Los sistemas de reacción auto-equilibrados sin cargas aplicadas son las soluciones de $A^{T}\mathbf{R} = \mathbf{0}$. La matriz $A^{T}$ tiene $s$ columnas y rango $r$, y, por tanto, su espacio de solución tiene dimensiones $s - r$ y $i = s - r$. La resta de las dos igualdades da $l - i = 3n - s$.

Si la estructura es isostática, entonces $l = i = 0$, y, por tanto, $r = 3n = s$ y $A$ es cuadrada con determinante distinto de cero. A la inversa, si $s = 3n$ y $\det A \neq 0$, entonces $r = 3n$ y, por tanto, $l = i = 0$.
:::
::::

:::osservazione{#condizione-necessaria titolo="El conteo de restricciones da una condición necesaria"}
Dado que $l \ge 0$ y $i \ge 0$, la relación $3n - s = l - i$ implica $l \ge 3n - s$ y $i \ge s - 3n$. Hay tres casos.
- Si $s < 3n$, la estructura es inestable, con $l \ge 3n - s$.
- Si $s > 3n$, la estructura tiene $i \ge s - 3n$ y es hiperestática o es tanto inestable como hiperestática.
- Si es $s = 3n$, entonces $l = i$. La estructura es isostática si $l = 0$ y tanto inestable como hiperestática si $l > 0$.

Así, $s = 3n$ es *necesario* para la determinación estática pero no *suficiente*. Para llegar a una conclusión, debemos verificar $l = 0$ desde el rango de la matriz cinemática o por el método de centros.
:::

:::attenzione
El recuento $s = 3n$ solo no establece la determinación estática. Una viga sobre tres apoyos móviles con direcciones de desplazamiento horizontales tiene $n = 1$ y $s = 3 = 3n$, sin embargo puede trasladarse horizontalmente porque ninguno de los apoyos móviles restringe el desplazamiento horizontal. Por tanto, $l = 1$ y, de la relación anterior, $i = 1$. Las tres reacciones verticales aparecen en solo dos ecuaciones de equilibrio efectivas, el equilibrio de fuerza vertical y el equilibrio de momentos. Una fuerza horizontal aplicada a la viga no puede ser equilibrada.
:::

## Centro de rotación impuesto por las restricciones

La matriz cinemática crece a medida que aumenta el número de cuerpos. El método de los centros llega a la misma conclusión por construcción geométrica, comenzando desde las ubicaciones permitidas para el centro de rotación por cada restricción.

:::richiamo{titolo="Centro de rotación y el efecto de las restricciones"}
Un desplazamiento infinitesimal del cuerpo rígido con $\varphi \neq 0$ es una rotación alrededor de un punto único $C$, el centro de rotación. El desplazamiento de cualquier punto $P$ es perpendicular a $CP$. Una traslación es una rotación alrededor del punto del infinito en la dirección perpendicular a los desplazamientos. Para un cuerpo que experimenta un desplazamiento distinto de cero:
- un apoyo articulado en $A$ requiere que el centro sea $A$;
- un enlace de apoyo móvil o de dos fuerzas en $A$ requiere que el centro se encuentre en la recta de acción de su reacción, posiblemente en el punto del infinito en esa línea;
- un apoyo de bielas paralelas permite solamente la traslación perpendicular a las bielas, y, por tanto, el centro es el punto del infinito en la dirección de las bielas;
- un empotramiento no permite desplazamiento distinto de cero.

Véase el capítulo sobre cinemática de cuerpo rígido plano.
:::

::::teorema{#corpo-con-due-centri titolo="Cuerpo con dos centros distintos"}
Si las restricciones requieren que el centro de rotación de un cuerpo rígido coincida con dos puntos distintos, ya sea finito o infinito, entonces el cuerpo está estacionario.

Una viga con un apoyo articulado en $A$ y un apoyo móvil en $B$ sobre una superficie horizontal es estacionaria. Su centro tendría que ser $A$ y estar en la vertical que pasa por $B$, que no pasa a través de $A$.

:::dimostrazione
Un desplazamiento distinto de cero tiene un solo centro. Si es $\varphi \neq 0$, el centro es el punto único con desplazamiento cero. Si $\varphi = 0$, el cuerpo se traslada por $\vec{t} \neq \vec{0}$ y el centro es el punto único en el infinito en la dirección perpendicular a $\vec{t}$. Por tanto, solo son posibles dos centros distintos cuando el desplazamiento es cero.
:::
::::

::::teorema{#tre-vincoli-semplici titolo="Cuerpo con tres restricciones escalares"}
Un cuerpo rígido restringido por tres apoyos móviles o bielas, con líneas de acción de reacción $r_1$, $r_2$ y $r_3$, se determina estáticamente si y solo si las tres líneas no tienen un punto común, finito o infinito. Equivalentemente, no deben ser concurrentes ni todos paralelos.

Un apoyo articulado es equivalente a dos bielas en direcciones diferentes cuyos ejes pasan a través del apoyo articulado, y un apoyo de bielas paralelas es equivalente a dos bielas paralelos. A continuación se presentan dos casos comunes:
- un cuerpo con un apoyo articulado en $A$ y un apoyo móvil en $B$ se determina estáticamente si y solo si la línea de reacción del apoyo móvil no pasa a través $A$;
- un cuerpo con un apoyo de bielas paralelas y un apoyo móvil se determina estáticamente si y solo si la reacción del apoyo móvil no es paralela a las bielas.

:::dimostrazione
Si las tres líneas pasan a través de un punto finito $C$, la rotación alrededor de $C$ desplaza cada punto restringido perpendicular a la línea que lo une a $C$, por tanto a lo largo de su dirección de desplazamiento permitida. Por tanto, la rotación es compatible con las tres restricciones y el cuerpo es inestable. Si las tres líneas son paralelas, la traslación perpendicular a ellas es compatible con las tres restricciones y el cuerpo es nuevamente inestable.

Por el contrario, supongamos que las tres líneas no tienen un punto común y el cuerpo experimenta un desplazamiento distinto de cero. El centro de rotación tendría que descansar entonces sobre $r_1$, $r_2$ y $r_3$ debido a las restricciones impuestas por los apoyos móviles y los eslabones. Esto daría un punto común a las tres líneas, contrariamente a la suposición. Por tanto, $l = 0$, y dado que $s = 3 = 3n$, la relación $3n - s = l - i$ da $i = 0$.
:::
::::

## Vínculos mal dispuestos

:::definizione{#vincoli-mal-disposti titolo="Vínculos mal dispuestos"}
Los vínculos están **mal dispuestos** cuando su número es suficiente, con $s \ge 3n$, pero aun así permiten un desplazamiento no nulo. La matriz cinemática tiene entonces el rango $r < 3n$. Para $s = 3n$ se deduce que $\det A = 0$, y la estructura es tanto inestable como hiperestática, con $l = i \ge 1$. Para un solo cuerpo, las disposiciones típicas siguen el teorema para tres restricciones escalares:
- tres apoyos móviles o bielas con líneas de reacción paralelas;
- tres apoyos móviles o bielas con líneas de reacción concurrentes en un punto;
- un apoyo articulado y un apoyo móvil cuya línea de reacción pasa a través del apoyo articulado;
- un apoyo de bielas paralelas y un apoyo móvil cuya reacción es paralela a las bielas.

Para una estructura multicuerpo un ejemplo típico es un arco con tres rótulas colineales.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,cerniera;B,carrello,0" tratteggi="0,0 5,0.9;-0.6,0 5.8,0" frecce="5,0,5,0.85,v_B" titolo="Articulación en $A$ y apoyo móvil en $B$ con reacción horizontal que pasa por $A$. La viga puede girar alrededor de $A$ porque $B$ puede desplazarse en vertical a lo largo de la superficie de apoyo"}

::struttura{nodi="A,0,0;D,4,0;B,8,0" aste="A-D;D-B" vincoli="A,pendolo,225;B,pendolo,315;D,carrello" tratteggi="0,0 4,4;8,0 4,4;4,0 4,4" punti="4,4,C,centro" titolo="Tres restricciones escalares con rectas de acción de las reacciones concurrentes en $C$. La viga puede girar alrededor de $C$"}

:::

## Cadenas de sólidos rígidos y método de los centros

:::richiamo{titolo="Teoremas de cadena cinemática"}
Si dos cuerpos $1$ y $2$ sufren desplazamientos con rotaciones que no son ambos cero, sus centros absolutos $C_1$ y $C_2$ y centro relativo $C_{12}$ son colineales. Con centros absolutos finitos, $\varphi_1\,\overrightarrow{C_1 C_{12}} = \varphi_2\,\overrightarrow{C_2 C_{12}}$ sostiene (primer teorema). Para tres cuerpos $1$, $2$ y $3$, los centros relativos $C_{12}$, $C_{23}$ y $C_{13}$ son colineales (segundo teorema). Véase el capítulo sobre cinemática de cuerpo rígido plano.
:::

:::teorema{#centri-relativi titolo="Centro relativo impuesto por una restricción interna"}
Sean $1$ y $2$ dos cuerpos que experimentan un desplazamiento relativo distinto de cero.
- Si están conectados por una rótula interna en $C$, su centro relativo es $C_{12} = C$.
- Si están conectados por una biela interna, $C_{12}$ se encuentra en el eje del enlace.
- Si están conectados por una conexión interna de bielas paralelas, $C_{12}$ es el punto del infinito en la dirección de las bielas porque su desplazamiento relativo es una traslación perpendicular a esos enlaces.

Esto sigue aplicando las condiciones que los apoyos externos imponen a un centro de rotación al desplazamiento relativo de los dos cuerpos.
:::

::::teorema{#metodo-dei-centri titolo="Método de centros"}
Supongamos que una estructura multicuerpo puede moverse. Determinar sus centros absolutos a partir de los apoyos externos y sus centros relativos a partir de las restricciones internas. Si estas condiciones, junto con los teoremas cinemáticos de cadena, requieren que cada cuerpo tenga dos centros distintos, cada cuerpo es estacionario y la estructura es cinemáticamente estable.

En la práctica, enumera las posibles ubicaciones del centro para cada cuerpo: puntos, líneas o líneas especificadas a través de centros conocidos. Un cuerpo está estacionario si estas posibles ubicaciones no tienen un punto en común.

:::dimostrazione
Por el teorema de un cuerpo con dos centros distintos, el desplazamiento de cada cuerpo es cero. El único desplazamiento compatible con las restricciones es, por tanto, cero y, por tanto, $l = 0$.
:::
::::

:::osservazione{#corpo-fermo-come-suolo titolo="Un cuerpo inmóvil puede considerarse parte del suelo"}
Una vez que se sabe que un cuerpo es estacionario, sus conexiones internas con otros cuerpos actúan como apoyos externos para esos cuerpos. Una rótula interna unida a un cuerpo estacionario se convierte en un apoyo articulado fijo para el otro cuerpo, y una conexión interna de bielas paralelas se convierte en un apoyo externo de bielas paralelas. Por tanto, el análisis puede realizarse por etapas. Identificar una parte de la estructura unida al suelo de una manera isostática y, por tanto, estacionaria, tratarla como parte del suelo y luego examinar los cuerpos conectados a ella.

Si un conjunto de centros compatibles con todas las restricciones se puede encontrar para un movimiento, la estructura es inestable, y el primer teorema de la cadena cinemática se refiere a las rotaciones de los cuerpos.
:::

:::esempio{titolo="Viga Gerber de dos cuerpos"}
La viga mostrada comprende un voladizo $AC$, empotrado en $A = (0, 0)$, y una viga $CD$, conectada al voladizo por la rótula interna $C = (3, 0)$ y soportada en $D = (7, 0)$ por un apoyo móvil con desplazamiento horizontal. Se tiene $n = 2$ y $s = 3 + 2 + 1 = 6 = 3n$. El voladizo es estacionario debido a su empotramiento. El punto $C$ es por tanto estacionario, y, por tanto, la rótula interna actúa como un apoyo articulado fijo para el cuerpo $CD$. El centro de $CD$ tendría que ser $C$ y estar en la vertical a través $D$, que no pasa a través $C$. Así, $CD$ es también estacionaria, $l = 0$ y, desde $3n - s = l - i$, $i = 0$. La viga es, por tanto, **isostática**.

::struttura{nodi="A,0,0;C,3,0;D,7,0" aste="A-C;C-D" vincoli="A,incastro,180;D,carrello" cerniere="C" quote="A,C,3 m;C,D,4 m" titolo="Viga Gerber que comprende un voladizo empotrado $AC$ y una viga apoyada $CD$"}

:::

## Arcos triarticulados, vigas Gerber y pórticos

::::teorema{#arco-a-tre-cerniere titolo="Arco triarticulado"}
Dejemos que dos cuerpos rígidos $1$ y $2$ se fijen al suelo en $A$ y $B$ y se unan por una rótula interna en $C$. La estructura es isostática si y solo si $A$, $B$ y $C$ no son colineales. Si son colineales, la estructura es tanto inestable como hiperestática, con $l = i = 1$.

La forma de los dos cuerpos no afecta a este resultado, y, por tanto, el teorema se aplica a los arcos, pórticos de portal triarticulado y vigas inclinadas.

::struttura{nodi="A,0,0;D,0,4;C,3,4;E,6,4;B,6,0" aste="A-D;D-C;C-E;E-B" vincoli="A,cerniera;B,cerniera" cerniere="C" tratteggi="0,0 3,4 6,0" quote="A,B,6 m,0.9;B,E,4 m" titolo="Pórtico triarticulado. Los puntos $A$, $B$ y $C$ no están alineados, por lo que el pórtico es isostático"}

::struttura{nodi="A,0,0;C,4,0;B,8,0" aste="A-C;C-B" vincoli="A,cerniera;B,cerniera" cerniere="C" tratteggi="0,0 4,1.2 8,0" frecce="4,0,4,1.15,v_C" quote="A,C,4 m;C,B,4 m" titolo="Tres articulaciones colineales: con $\varphi_2 = -\varphi_1$ los dos tramos se mueven en la configuración discontinua, por lo que la viga es inestable"}


:::dimostrazione
Aquí $n = 2$ y $s = 2 + 2 + 2 = 6 = 3n$, y, por tanto, es suficiente determinar si $l = 0$. Supongamos que hay un desplazamiento distinto de cero. Si el cuerpo $1$ está estacionario, el punto $C$ está estacionario y el cuerpo $2$ tiene dos centros distintos, $B$ y $C$. Así, el cuerpo $2$ también es estacionario. El mismo argumento se aplica con los cuerpos intercambiados. Si ambos cuerpos se mueven, sus centros absolutos son $C_1 = A$ y $C_2 = B$ y el centro relativo es $C_{12} = C$. Por el primer teorema de la cadena cinemática los tres puntos deben ser colineales. Así, si $A$, $B$ y $C$ no son colineales, el único desplazamiento es cero y la estructura se determina estáticamente.

Si en cambio $A$, $B$ y $C$ se encuentran sobre una línea $r$, girar los cuerpos alrededor de $A$ y $B$ a $\varphi_1$ y $\varphi_2$. Visto como un punto en cualquiera de los cuerpos, $C$ se mueve perpendicularmente a $r$. Sean $a$ y $b$ las coordenadas firmadas de $C$ a lo largo de $r$, medidas desde $A$ y $B$. El desplazamiento de $C$ es $\varphi_1 a$ como un punto del cuerpo $1$ y $\varphi_2 b$ como un punto del cuerpo $2$. La toma $\varphi_2 = \dfrac{a}{b}\,\varphi_1$ hace que los dos desplazamientos sean iguales, y, por tanto, hay un desplazamiento distinto de cero dependiendo del parámetro único $\varphi_1$. Por tanto, $l = 1$ y, de la relación $3n - s = l - i$, $i = 1$.
:::
::::

:::definizione{#trave-gerber titolo="viga Gerber"}
Una **viga Gerber** es una viga recta sobre varios apoyos que se hace isostática mediante articulaciones internas. Una viga continua con un apoyo articulado y $k - 1$ apoyos móviles, para un total de $k$ apoyos, es un cuerpo con $s = k + 1$ y hiperestático en grado $i = k - 2$. Cada rótula interna añade un cuerpo y dos restricciones escalares, aumentando $3n - s$ por uno. Para llegar a $3n - s = 0$ necesitamos por tanto, $k - 2$ rótulas internas.

El recuento de articulaciones articuladas da solo una condición necesaria. Las articulaciones deben disponerse de modo que la viga se pueda analizar por etapas, empezando por una *viga portante* vinculada al suelo de forma isostática y continuando con los *tramos sustentados* que descansan sobre ella. Por ejemplo, una viga en cuatro apoyos con un apoyo articulado fijo en el extremo izquierdo y ambas rótulas internas en el primer tramo es inestable.
:::

:::osservazione{#maglia-chiusa titolo="Pórticos con circuitos cerrados"}
El recuento supone que ningún cuerpo contiene un bucle cerrado. Un pórtico cerrado con nudos rígidos se puede abrir cortando cualquier sección transversal. El corte elimina una conexión rígida, equivalente a tres restricciones escalares, y deja un cuerpo abierto. Las dos caras cortadas pertenecen al mismo cuerpo rígido. Las tres restricciones de la conexión, por tanto, no eliminan ningún movimiento adicional y aumentan el grado de hiperestaticidad en tres. Un pórtico cerrado de cuatro lados con un apoyo articulado y un apoyo móvil tiene por consiguiente $l = 0$ y $i = 3$. Cada rótula insertada en el bucle reduce $i$ en uno. Con tres rótulas no colineales, el bucle se determina internamente de forma estática, como un triángulo hecho de tres barras conectadas por pines.

::struttura{nodi="A,0,0;B,5,0;C,5,3;D,0,3" aste="A-B;B-C;C-D;D-A" vincoli="A,cerniera;B,carrello" quote="A,B,5 m,0.9;B,C,3 m" titolo="Pórtico cerrado con nudos rígidos: $n = 1$, $s = 3$ restricciones externas y $3$ restricciones de la conexión rígida que cierra el bucle, dando $l = 0$ y $i = 3$"}

:::
