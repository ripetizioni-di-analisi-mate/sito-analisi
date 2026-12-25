---
titolo: "Dinámica de sistemas, ecuaciones fundamentales y energía"
sommario: "Las dos ecuaciones fundamentales de la dinámica de un sistema de partículas, el teorema de König para el momento angular y la energía cinética, el teorema de la energía cinética y las integrales primeras que se deducen de él."
---

## Fuerzas internas y fuerzas externas

Un sistema mecánico está compuesto de varios puntos materiales, y las fuerzas que actúan sobre ellos se dividen en dos clases según el cuerpo que los ejerce.

:::definizione{#forze-interne-ed-esterne titolo="Fuerzas internas y fuerzas externas"}
Sea $S$ un sistema de $N$ puntos $P_1, \dots, P_N$ de material con masas $m_1, \dots, m_N$. La fuerza $\vec{F}_i$ aplicada en el punto $P_i$ se divide en la suma de los
$$
\vec{F}_i = \vec{F}_i^{(e)} + \vec{F}_i^{(i)} ,
\qquad
\vec{F}_i^{(i)} = \sum_{j \neq i} \vec{F}_{ij} ,
$$
donde $\vec{F}_{ij}$ es la fuerza que ejerce el punto $P_j$ del sistema sobre $P_i$. Las fuerzas $\vec{F}_i^{(i)}$ son las **fuerzas internas**, ejercidas por los puntos del sistema uno sobre otro; la fuerza $\vec{F}_i^{(e)}$ es la **fuerza externa** aplicada en $P_i$, ejercida por cuerpos que no pertenecen a $S$.

La distinción depende del sistema que se esté considerando. Para dos barras articuladas entre sí, la reacción que cada barra ejerce sobre la otra en la rótula interna es una fuerza interna al sistema de las dos barras y una fuerza externa para la barra individual tomada por sí misma. Las incógnitas que aparecen en las ecuaciones que uno escribe dependen de esta elección.
:::

::::teorema{#risultante-delle-forze-interne titolo="Resultante y momento resultante de las fuerzas internas"}
Suponer que las fuerzas internas satisfacen el principio de acción y reacción en la forma fuerte: para cada par de índices $i \neq j$ se sigue que $\vec{F}_{ij} = -\,\vec{F}_{ji}$ y el vector $\vec{F}_{ij}$ es paralelo a $P_i - P_j$. Entonces el momento resultante y la resultante de las fuerzas internas se anulan:
$$
\vec{R}^{(i)} = \sum_{i=1}^{N} \vec{F}_i^{(i)} = \vec{0} ,
\qquad
\vec{M}_O^{(i)} = \sum_{i=1}^{N} (P_i - O) \wedge \vec{F}_i^{(i)} = \vec{0}
$$
por cada polo $O$. El teorema es la razón por la cual las ecuaciones cardinales pueden ser escritas incluso cuando las fuerzas internas son desconocidas: las tensiones de las cuerdas, las reacciones de las rótulas internas y las acciones que mantienen un cuerpo rígido juntos no aparecen en ellos.

::struttura{punti="0,0,P_i,pieno;4,1.5,P_j,pieno" tratteggi="-1.5,-0.56 5.5,2.06" forze="0 0,1.25,0.47,F_ij;4 1.5,-1.25,-0.47,F_ji" titolo="Las dos fuerzas internas de un par tienen la misma línea de acción, magnitudes iguales y direcciones opuestas, por lo tanto, su suma y su momento alrededor de cada polo desaparecen"}

:::dimostrazione
Las fuerzas internas se suman en pares. Para cada par $\{i, j\}$ la suma de los dos términos es $\vec{F}_{ij} + \vec{F}_{ji} = \vec{0}$, por tanto, la suma extendida a todos los pares se anula y $\vec{R}^{(i)} = \vec{0}$.

Para los momentos los términos se añaden de nuevo en pares:
$$
(P_i - O) \wedge \vec{F}_{ij} + (P_j - O) \wedge \vec{F}_{ji}
= \big( (P_i - O) - (P_j - O) \big) \wedge \vec{F}_{ij}
= (P_i - P_j) \wedge \vec{F}_{ij} .
$$
El vector $\vec{F}_{ij}$ es paralelo a $P_i - P_j$ por hipótesis, por tanto, el producto vectorial se anula. Cada par da una contribución de fuga, por tanto, $\vec{M}_O^{(i)} = \vec{0}$.
:::
::::

## Momento lineal y movimiento del centro de masas

:::definizione{#quantita-di-moto titolo="Momento lineal de un sistema"}
El **momento lineal** del sistema $S$ es la suma del momento lineal de sus puntos:
$$
\vec{Q} = \sum_{i=1}^{N} m_i\,\vec{v}_i .
$$
Para un sistema continuo de masa $M$, la suma se convierte en la integral $\vec{Q} = \displaystyle\int_S \vec{v}\,dm$. El momento lineal se mide en $\mathrm{kg\,m/s}$ y es la cantidad en la que se lee la primera ecuación cardinal.
:::

::::teorema{#quantita-di-moto-e-centro-di-massa titolo="Momento lineal y velocidad del centro de masas"}
Sea $M = \sum_i m_i$ la masa total y sea $G$ el centro de masa del sistema. Entonces
$$
\vec{Q} = M\,\vec{v}_G .
$$
El momento lineal de un sistema arbitrario coincide, por tanto, con el de un único partícula de masa $M$ que se mueve como lo hace $G$. Para una barra homogénea de masa $m$ y longitud $\ell$ que gira alrededor de uno de sus puntos extremos con velocidad angular $\dot{\vartheta}$, se sigue que $v_G = \dfrac{\ell\,\dot{\vartheta}}{2}$, por tanto, $Q = \dfrac{m\,\ell\,\dot{\vartheta}}{2}$.

::struttura{punti="0,0,m,pieno;4,0,2m,pieno;1,3,m,pieno;2.25,0.75,G,baricentro" tratteggi="0,0 4,0;4,0 1,3;1,3 0,0" titolo="El centro de masa $G$ de tres puntos de masas $m$, $2m$ y $m$: el momento lineal del sistema es $\vec{Q} = 4m\,\vec{v}_G$"}

:::dimostrazione
El centro de masa se define por la relación $M\,(G - O) = \sum_i m_i\,(P_i - O)$, con $O$ un punto fijo. Las masas son constantes, por tanto, la derivada temporal del lado izquierdo es $M\,\vec{v}_G$ y la del lado derecho es $\sum_i m_i\,\vec{v}_i = \vec{Q}$. La afirmación se deriva de la igualdad de los dos derivados.
:::
::::

::::teorema{#prima-equazione-cardinale titolo="Primera ecuación cardinal de la dinámica"}
Para cada sistema de puntos materiales se tiene
$$
\dot{\vec{Q}} = \vec{R}^{(e)} ,
$$
donde $\vec{R}^{(e)}$ es la resultante de las fuerzas externas solas. En el plano la ecuación da las dos ecuaciones escalares en los componentes $x$ y $y$. Se utiliza para obtener las reacciones de las restricciones externas cuando se conoce el movimiento del centro de masa, y para obtener el movimiento de $G$ cuando se conocen las fuerzas externas.

:::dimostrazione
Se escribe la ecuación de Newton para cada punto, $m_i\,\vec{a}_i = \vec{F}_i^{(e)} + \vec{F}_i^{(i)}$, y suma más de $i$:
$$
\sum_i m_i\,\vec{a}_i = \vec{R}^{(e)} + \vec{R}^{(i)} .
$$
El lado izquierdo es la derivada de $\vec{Q} = \sum_i m_i \vec{v}_i$, dado que las masas son constantes. Por el teorema de la resultante de las fuerzas internas se sigue que $\vec{R}^{(i)} = \vec{0}$, por tanto, $\dot{\vec{Q}} = \vec{R}^{(e)}$.
:::
::::

:::teorema{#teorema-del-centro-di-massa titolo="Teorema sobre el movimiento del centro de masas"}
El centro de masa de un sistema se mueve como un partícula de masa $M$ sobre el cual actúa la resultante de las fuerzas externas:
$$
M\,\vec{a}_G = \vec{R}^{(e)} .
$$
El resultado se deduce de la primera ecuación cardinal y de la igualdad $\vec{Q} = M \vec{v}_G$, diferenciada una vez con respecto al tiempo. Un cuerpo lanzado al vacío, que gira de cualquier manera, tiene un centro de masa que describe una parábola, porque la única fuerza externa es el peso $-Mg\,\hat{\jmath}$ y, por tanto, $\vec{a}_G = -g\,\hat{\jmath}$.
:::

::::teorema{#conservazione-della-quantita-di-moto titolo="Conservación del momento lineal"}
Si $\vec{R}^{(e)} = \vec{0}$ durante el movimiento, entonces $\vec{Q}$ es constante y el centro de masa se mueve con movimiento rectilíneo uniforme. Si solamente se anula la componente de $\vec{R}^{(e)}$ a lo largo de una dirección fija $\vec{u}$, entonces solamente la componente $\vec{Q} \cdot \vec{u}$ permanece constante.

::struttura{poligoni="0,0 1.2,0 1.2,0.9 0,0.9;3.4,0 5.2,0 5.2,0.9 3.4,0.9" linee="-0.6,0 6,0;1.2,0.45 1.47,0.72 1.92,0.18 2.37,0.72 2.82,0.18 3.13,0.45 3.4,0.45" etichette="0.6,0.45,m;4.3,0.45,3m;2.3,1.15,k" titolo="Dos cuerpos empujados por un muelle en un plano horizontal liso: la componente horizontal de $\vec{R}^{(e)}$ se desvanece, por lo tanto, $Q_x$ permanece constante"}

:::dimostrazione
De la primera ecuación cardinal, $\vec{R}^{(e)} = \vec{0}$ da $\dot{\vec{Q}} = \vec{0}$, por tanto, $\vec{Q}$ es constante; de la igualdad $\vec{Q} = M \vec{v}_G$ se deduce que $\vec{v}_G$ es constante. En el segundo caso, se proyecta la primera ecuación fundamental sobre $\vec{u}$, que es un vector unitario fijo, y se obtiene $\dfrac{d}{dt}\big( \vec{Q} \cdot \vec{u} \big) = \vec{R}^{(e)} \cdot \vec{u} = 0$.
:::
::::

:::esempio{titolo="Dos cuerpos y un resorte en un plano liso"}
Dos cuerpos de masa $m$ y $3m$ descansan sobre un plano horizontal liso y presionan sobre un resorte comprimido; el sistema comienza desde el reposo. Las fuerzas externas verticales, el peso y las reacciones del plano, se equilibran entre sí, y en la dirección horizontal no actúan fuerzas externas, por tanto, $Q_x$ permanece cero. Cuando el muelle alcanza su longitud de reposo y los cuerpos se separan, las dos velocidades $v$ y $u$ satisfacen $m v - 3 m u = 0$, por tanto, $u = \dfrac{v}{3}$ y el cuerpo de mayor masa se aleja con una velocidad tres veces menor.
:::

## Momento angular y segunda ecuación cardinal

:::definizione{#momento-angolare titolo="Momento angular alrededor de un polo"}
El **momento angular** (o momento del momento lineal) del sistema $S$ alrededor del polo $O$ es
$$
\vec{K}_O = \sum_{i=1}^{N} (P_i - O) \wedge m_i\,\vec{v}_i ,
$$
y para un sistema continuo $\vec{K}_O = \displaystyle\int_S (P - O) \wedge \vec{v}\,dm$. Para un sistema plano en el plano $Oxy$, el vector $\vec{K}_O$ es paralelo a $\hat{k}$, y su componente es positivo cuando el sistema gira respecto a $O$ en sentido antihorario. El momento angular se mide en $\mathrm{kg\,m^2/s}$.

::struttura{punti="0,0,,pieno;3,2,P_i,pieno" frecce="0,0,2.9,1.93;3,2,5.2,1.2" etichette="-0.3,-0.35,O;1.75,0.8,P_i − O;4.45,1.1,m_i v_i" titolo="El momento angular suma los momentos de los vectores $m_i \vec{v}_i$ alrededor del polo $O$"}
:::

::::teorema{#seconda-equazione-cardinale titolo="Segunda ecuación cardinal de la dinámica"}
Sea $O$ un punto **fijo** en el marco en el que se estudia el movimiento. Entonces
$$
\dot{\vec{K}}_O = \vec{M}_O^{(e)} ,
$$
donde $\vec{M}_O^{(e)}$ es el momento resultante de las fuerzas externas solo alrededor de $O$. La ecuación sirve para escribir una relación en la que las reacciones de los vínculos cuya línea de acción pasa a través de $O$ no aparecen. Al elegir el polo en la rótula fija de una barra, se obtiene una ecuación en la incógnita del movimiento solo.

:::dimostrazione
Se diferencia la definición de $\vec{K}_O$ con respecto al tiempo, recordando que $O$ es fijo y, por tanto, $\dfrac{d}{dt}(P_i - O) = \vec{v}_i$:
$$
\dot{\vec{K}}_O = \sum_i \vec{v}_i \wedge m_i\,\vec{v}_i + \sum_i (P_i - O) \wedge m_i\,\vec{a}_i .
$$
El primer sumando se anula, dado que cada producto vectorial tiene sus dos factores paralelos. En el segundo se sustituye $m_i \vec{a}_i = \vec{F}_i^{(e)} + \vec{F}_i^{(i)}$, obteniendo $\vec{M}_O^{(e)} + \vec{M}_O^{(i)}$; por el teorema sobre el momento resultante de las fuerzas internas se sigue que $\vec{M}_O^{(i)} = \vec{0}$, por tanto, $\dot{\vec{K}}_O = \vec{M}_O^{(e)}$.
:::
::::

::::teorema{#polo-mobile titolo="Segunda ecuación cardinal con un polo móvil"}
Sea $O$ un punto que se mueve con la velocidad $\vec{v}_O$. Entonces
$$
\dot{\vec{K}}_O + \vec{v}_O \wedge M\,\vec{v}_G = \vec{M}_O^{(e)} .
$$
La forma con el término $\dot{\vec{K}}_O$ solo se recupera por tanto en tres casos: $\vec{v}_O = \vec{0}$, que es un polo fijo; $O \equiv G$, porque $\vec{v}_G \wedge \vec{v}_G = \vec{0}$; $\vec{v}_O$ paralelo a $\vec{v}_G$. La caja $O \equiv G$ es la que se usa cuando el sistema no tiene puntos fijos, por ejemplo para un cuerpo de laminación.

:::dimostrazione
En la derivada de $\vec{K}_O$ la velocidad del polo aparece ahora también, porque $\dfrac{d}{dt}(P_i - O) = \vec{v}_i - \vec{v}_O$:
$$
\dot{\vec{K}}_O = \sum_i (\vec{v}_i - \vec{v}_O) \wedge m_i\,\vec{v}_i + \sum_i (P_i - O) \wedge m_i\,\vec{a}_i .
$$
Los términos $\vec{v}_i \wedge m_i \vec{v}_i$ se anulan, por tanto, la primera suma es igual a
$$
-\,\vec{v}_O \wedge \sum_i m_i\,\vec{v}_i = -\,\vec{v}_O \wedge \vec{Q} = -\,\vec{v}_O \wedge M\,\vec{v}_G .
$$
La segunda suma es igual a $\vec{M}_O^{(e)}$, como en la prueba con un polo fijo. Al mover el primer sumando en el lado izquierdo se obtiene la reclamación.
:::
::::

:::teorema{#conservazione-del-momento-angolare titolo="Conservación del momento angular"}
Sea el $O$ un poste fijo. Si $\vec{M}_O^{(e)} = \vec{0}$ durante el movimiento, entonces $\vec{K}_O$ es constante. Si solo se anula la componente de $\vec{M}_O^{(e)}$ a lo largo de un eje fijo del vector unitario $\vec{u}$ a $O$, entonces solo la componente $\vec{K}_O \cdot \vec{u}$ permanece constante, llamada momento angular axial. El resultado se deduce de la segunda ecuación cardinal, proyectada sobre $\vec{u}$ cuando el eje está fijo. En una plataforma que gira alrededor de un eje vertical liso, el peso y la reacción del eje tienen un momento axial de desaparición, por tanto, $K_z$ se conserva incluso cuando las masas se mueven en la plataforma.
:::

:::attenzione
Las dos ecuaciones fundamentales son condiciones *necesarias* para el movimiento de un sistema arbitrario y, en general, no bastan para determinarlo. Dos puntos materiales unidos por un resorte, libres en el plano y sin fuerzas externas, tienen cuatro coordenadas desconocidas, mientras que las ecuaciones cardinales dan tres ecuaciones escalares, en las que la distancia entre los dos puntos no aparece; la oscilación a lo largo de la línea que los une permanece indeterminada, y para obtenerla se necesitan las ecuaciones de Newton de los puntos individuales o las ecuaciones de Lagrange. Las ecuaciones cardinales son suficientes para determinar el movimiento cuando el sistema es un solo cuerpo rígido, porque entonces las configuraciones dependen de tres parámetros en el plano y de seis en el espacio, tantos como las ecuaciones escalares.
:::

## Teorema de König

El teorema de König refiere el momento angular y la energía cinética al movimiento del centro de masas, separando la contribución de la traslación de la del movimiento observado desde $G$.

::::teorema{#koenig-momento-angolare titolo="Teorema de König para el momento angular"}
Sea el $O$ un polo fijo y sea el $G$ el centro de masa. Entonces
$$
\vec{K}_O = \vec{K}_G + (G - O) \wedge M\,\vec{v}_G ,
$$
donde $\vec{K}_G$ es el momento angular de alrededor de $G$. El momento angular alrededor de un polo arbitrario se obtiene por tanto a partir del uno respecto a $G$ sumando el momento del momento lineal total pensado como aplicado en $G$. Para una barra homogénea de masa $m$ y longitud $\ell$ articulada en el punto final $A$, se deduce que $K_G = \dfrac{1}{12}\,m\,\ell^2\,\dot{\vartheta}$ y el segundo término es igual a $m\,\dfrac{\ell}{2} \cdot \dfrac{\ell\,\dot{\vartheta}}{2}$, por tanto, $K_A = \dfrac{1}{3}\,m\,\ell^2\,\dot{\vartheta}$.

::struttura{punti="0,0,O,pieno;3,2,G,baricentro;4.3,3,P_i,pieno" frecce="3,2,5,2,ξ;3,2,3,3.8,η" tratteggi="0,0 3,2;3,2 4.3,3" etichette="1.75,0.8,G − O" titolo="El sistema de referencia del centro de masas se traslada con $G$. El teorema de König separa el movimiento de $G$ del movimiento relativo a $G$"}

:::dimostrazione
Uno escribe $P_i - O = (P_i - G) + (G - O)$ y descompone la velocidad como $\vec{v}_i = \vec{v}_G + \vec{v}_i'$, donde $\vec{v}_i'$ es la velocidad de $P_i$ en la trama que se traslada con $G$. Sustituyendo en la definición se obtienen cuatro sumas:
$$
\vec{K}_O = \sum_i (P_i - G) \wedge m_i \vec{v}_i' + \Big( \sum_i m_i (P_i - G) \Big) \wedge \vec{v}_G + (G - O) \wedge \sum_i m_i \vec{v}_i' + (G - O) \wedge M \vec{v}_G .
$$
Por la definición de centro de masa se sigue que $\sum_i m_i\,(P_i - G) = \vec{0}$, por tanto, la segunda suma se anula; diferenciando esta misma identidad se obtiene $\sum_i m_i \vec{v}_i' = \vec{0}$, por tanto, la tercera suma se anula. La primera suma es el momento angular alrededor de $G$ calculado con las velocidades relativas, y coincide con $\vec{K}_G$ porque
$$
\sum_i (P_i - G) \wedge m_i\,\vec{v}_i = \sum_i (P_i - G) \wedge m_i\,\vec{v}_i' + \Big( \sum_i m_i (P_i - G) \Big) \wedge \vec{v}_G = \sum_i (P_i - G) \wedge m_i\,\vec{v}_i' .
$$
Quedan $\vec{K}_O = \vec{K}_G + (G - O) \wedge M \vec{v}_G$.
:::
::::

::::teorema{#koenig-energia-cinetica titolo="Teorema de König para la energía cinética"}
La energía cinética del sistema, $T = \dfrac{1}{2}\displaystyle\sum_i m_i\,v_i^2$, satisface
$$
T = \frac{1}{2}\,M\,v_G^2 + T' ,
$$
donde $T'$ es la energía cinética calculada en la trama que se traslada con $G$. El primer sumando es la energía cinética de traslación de toda la masa, el segundo es el movimiento visto desde $G$. El teorema se utiliza en cada ejercicio en el que se escribe $T$ de un sistema: uno calcula por separado $v_G$ y el movimiento relativo a $G$, que para un cuerpo rígido es una rotación.

:::dimostrazione
Uno sustituye $\vec{v}_i = \vec{v}_G + \vec{v}_i'$ en la definición de energía cinética y expande el cuadrado de la magnitud:
$$
T = \frac{1}{2} \sum_i m_i \,\big( v_G^2 + 2\,\vec{v}_G \cdot \vec{v}_i' + v_i'^2 \big)
= \frac{1}{2}\,M\,v_G^2 + \vec{v}_G \cdot \sum_i m_i \vec{v}_i' + \frac{1}{2} \sum_i m_i\,v_i'^2 .
$$
El término intermedio se anula, dado que $\sum_i m_i \vec{v}_i' = \vec{0}$, y el último es $T'$.
:::
::::

## Energía cinética de un sólido rígido

:::richiamo{titolo="Tensor de inercia"}
El tensor de inercia con respecto al polo $G$ es la matriz simétrica $\mathbb{I}_G$ con entradas diagonales $I_{xx} = \displaystyle\int (y^2 + z^2)\,dm$, y análogas, y con $-I_{xy}$, $-I_{xz}$, $-I_{yz}$ fuera de la diagonal, donde $I_{xy} = \displaystyle\int xy\,dm$ son los productos de inercia. El momento de inercia alrededor del eje a través de $G$ del vector unitario $\vec{u}$ es igual a $I_u = \vec{u} \cdot \mathbb{I}_G\,\vec{u}$. Vea el tema sobre la geometría de las masas.
:::

::::teorema{#energia-cinetica-del-rigido titolo="Energía cinética de un sólido rígido"}
Sea $C$ un cuerpo rígido de masa $m$, con centro de masa $G$ y velocidad angular $\vec{\omega}$. Entonces
$$
T = \frac{1}{2}\,m\,v_G^2 + \frac{1}{2}\,\vec{\omega} \cdot \mathbb{I}_G\,\vec{\omega} .
$$
En el movimiento rígido plano, con $\vec{\omega} = \dot{\vartheta}\,\hat{k}$ y $I_G$ el momento de inercia alrededor del eje a través de $G$ ortogonal al plano, la fórmula se convierte en
$$
T = \frac{1}{2}\,m\,v_G^2 + \frac{1}{2}\,I_G\,\dot{\vartheta}^2 .
$$
Esta es la fórmula con la que se escribe la energía cinética de todos los sistemas de barras y discos de los ejercicios, sumando la contribución de cada cuerpo rígido.

:::dimostrazione
Por el teorema de König se tiene $T = \dfrac{1}{2} m v_G^2 + T'$, donde $T'$ es la energía cinética en el sistema de referencia que se traslada con $G$. En ese marco, el movimiento del cuerpo rígido es una rotación respecto a $G$, por tanto, $\vec{v}_i' = \vec{\omega} \wedge (P_i - G)$. En el ajuste $\vec{r}_i = P_i - G$, se usa la identidad $|\vec{\omega} \wedge \vec{r}_i|^2 = \omega^2 r_i^2 - (\vec{\omega} \cdot \vec{r}_i)^2$ y se obtiene
$$
T' = \frac{1}{2} \sum_i m_i \big( \omega^2 r_i^2 - (\vec{\omega} \cdot \vec{r}_i)^2 \big) = \frac{1}{2}\,\vec{\omega} \cdot \mathbb{I}_G\,\vec{\omega} ,
$$
dado que la última expresión es la forma cuadrática asociada con el tensor de inercia, escrita en cuanto a componentes. En la caja plana $\vec{\omega} = \dot{\vartheta} \hat{k}$ es ortogonal a todos los vectores $\vec{r}_i$, por tanto, $\vec{\omega} \cdot \mathbb{I}_G \vec{\omega} = I_G\,\dot{\vartheta}^2$.
:::
::::

:::teorema{#energia-cinetica-atto-rotatorio titolo="Energía cinética en un estado de movimiento rotativo"}
Si el cuerpo rígido tiene un punto $A$ de velocidad cero, entonces
$$
T = \frac{1}{2}\,I_a\,\dot{\vartheta}^2 ,
$$
donde $I_a$ es el momento de inercia alrededor del eje de rotación instantáneo a través de $A$. El resultado se deduce del teorema anterior y del teorema de Huygens-Steiner, dado que $v_G = \dot{\vartheta}\,|G - A|$ da $T = \dfrac{1}{2}\big(I_G + m\,|G - A|^2\big)\dot{\vartheta}^2$. La fórmula acorta los cálculos para una barra articulada en un punto final y para un disco rodante sin deslizamiento, en el que el punto de contacto tiene velocidad cero.
:::

:::esempio{titolo="Rodadura de un disco sin deslizamiento"}
Un disco homogéneo de masa $m$ y radio $R$ rueda sin deslizarse sobre una guía horizontal. La condición de laminación pura da $v_G = R\,|\dot{\vartheta}|$, y el momento de inercia del disco alrededor del eje a través de $G$ ortogonal al plano es igual a $I_G = \dfrac{1}{2}\,m\,R^2$. De la fórmula para la energía cinética de un cuerpo rígido se deduce que
$$
T = \frac{1}{2}\,m\,R^2\,\dot{\vartheta}^2 + \frac{1}{2} \cdot \frac{1}{2}\,m\,R^2\,\dot{\vartheta}^2 = \frac{3}{4}\,m\,R^2\,\dot{\vartheta}^2 .
$$
El mismo valor se obtiene a partir del estado de movimiento giratorio alrededor del punto de contacto $C$, debido a $I_C = \dfrac{1}{2}mR^2 + mR^2 = \dfrac{3}{2}mR^2$.

::struttura{cerchi="3,1.5,1.5" linee="0,0 7,0" punti="3,1.5,G,baricentro;3,0,C,centro" frecce="3,1.5,5.1,1.5,v_G" coppie="3 2.45,-1,ω" titolo="Disco que rueda sin deslizar. El punto de contacto $C$ tiene velocidad nula, por lo que $T = \dfrac{1}{2}\,I_C\,\dot{\vartheta}^2$"}
:::

## Trabajo, potencia y teorema de la energía cinética

:::definizione{#lavoro-e-potenza titolo="Trabajo y potencia de un sistema de fuerzas"}
La **potencia** del sistema de fuerzas aplicado en los puntos de $S$ es
$$
\Pi = \sum_{i=1}^{N} \vec{F}_i \cdot \vec{v}_i ,
$$
y el **trabajo** realizado entre los instantes $t_1$ y $t_2$ es $L = \displaystyle\int_{t_1}^{t_2} \Pi\,dt$. La potencia se divide en la contribución de las fuerzas externas y la de las fuerzas internas, $\Pi = \Pi^{(e)} + \Pi^{(i)}$. El trabajo se mide en $\mathrm{J}$ y la potencia en $\mathrm{W}$.
:::

::::teorema{#teorema-dell-energia-cinetica titolo="Teorema de la energía cinética"}
Para cada sistema de puntos materiales se tiene
$$
\dot{T} = \Pi^{(e)} + \Pi^{(i)} ,
$$
y en forma integrada $T(t_2) - T(t_1) = L^{(e)} + L^{(i)}$: el cambio de la energía cinética es igual al trabajo de todas las fuerzas, externas e internas. El teorema proporciona una ecuación escalar que no contiene las reacciones de las restricciones ideales, que tienen potencia cero, y se utiliza para obtener la velocidad de un sistema con un grado de libertad en función de la configuración.

:::dimostrazione
Uno multiplica la ecuación de Newton de cada punto escalarmente por $\vec{v}_i$ y suma:
$$
\sum_i m_i\,\vec{a}_i \cdot \vec{v}_i = \sum_i \vec{F}_i \cdot \vec{v}_i = \Pi^{(e)} + \Pi^{(i)} .
$$
El lado izquierdo es el derivado de $T$, dado que $\dfrac{d}{dt}\Big( \dfrac{1}{2} m_i\,\vec{v}_i \cdot \vec{v}_i \Big) = m_i\,\vec{a}_i \cdot \vec{v}_i$. Integrando entre $t_1$ y $t_2$ se obtiene la forma integrada.
:::
::::

::::teorema{#lavoro-delle-forze-interne-di-un-rigido titolo="Trabajo de las fuerzas internas de un sólido rígido"}
Las fuerzas internas de un cuerpo rígido tienen potencia cero en cada estado de movimiento, por tanto, $\Pi^{(i)} = 0$ y el teorema de energía cinética se reduce a $\dot{T} = \Pi^{(e)}$. Lo mismo vale para un sistema de cuerpos rígidos unidos por restricciones ideales, porque las reacciones internas de las restricciones ideales también tienen cero potencia. Por esta razón, en los ejercicios sobre la dinámica de los sistemas rígidos, el teorema de la energía cinética contiene solo el trabajo de las fuerzas activas externas, es decir, del peso y de los resortes.

:::dimostrazione
Las contribuciones se suman en pares. Para el par $\{i, j\}$, usando $\vec{F}_{ji} = -\vec{F}_{ij}$,
$$
\vec{F}_{ij} \cdot \vec{v}_i + \vec{F}_{ji} \cdot \vec{v}_j = \vec{F}_{ij} \cdot (\vec{v}_i - \vec{v}_j) .
$$
Por la fórmula fundamental de la cinemática rígida se sigue que $\vec{v}_i - \vec{v}_j = \vec{\omega} \wedge (P_i - P_j)$, un vector ortogonal a $P_i - P_j$. El vector $\vec{F}_{ij}$ es paralelo a $P_i - P_j$, por tanto, el producto escalar se anula. Cada par da una contribución de fuga, por tanto, $\Pi^{(i)} = 0$.
:::
::::

:::osservazione{#rotolamento-senza-lavoro titolo="El vínculo de rodadura pura no realiza trabajo"}
En la rodadura sin deslizamiento, la reacción del plano, incluyendo la componente normal y el componente de fricción, se aplica en el punto de contacto $C$, que tiene velocidad cero. La potencia de esta reacción es $\vec{\Phi} \cdot \vec{v}_C = 0$. El resultado justifica el uso de la conservación de energía para un disco o una esfera que rueda en un plano inclinado, donde el rozamiento está presente y no disipa energía.
:::

## Conservación de la energía mecánica

:::richiamo{titolo="Potencial y energía potencial"}
Un sistema de fuerzas es conservador si existe una función $U$ de las coordenadas sola, el **potencial**, de tal manera que $\vec{F} = \operatorname{grad} U$ para cada fuerza; la energía potencial es $V = -U$ y el trabajo es igual a $L = U(2) - U(1) = V(1) - V(2)$. Para el peso de un cuerpo de masa $m$ se sigue que $U = -m\,g\,y_G$ y para un resorte de constante $k$, longitud $\ell$ y longitud de reposo $\ell_0$ se sigue que $U = -\dfrac{1}{2}\,k\,(\ell - \ell_0)^2$. Vea el tema sobre el trabajo virtual, el potencial y el equilibrio.
:::

::::teorema{#conservazione-dell-energia-meccanica titolo="Conservación de la energía mecánica"}
Consideremos un sistema con restricciones fijas e ideales, en el que todas las fuerzas que trabajan son conservadoras con potencial $U$. Entonces la **energía mecánica**
$$
E = T + V = T - U
$$
es constante durante el movimiento. La igualdad $T + V = E$ es una primera integral, que para un sistema con un grado de libertad proporciona la velocidad en función de la configuración sin integrar la ecuación de movimiento, y junto con el dato inicial determina las posiciones que se pueden alcanzar.

:::dimostrazione
Por el teorema de la energía cinética y por la hipótesis sobre las restricciones se sigue que $\dot{T} = \Pi$, donde $\Pi$ es la potencia de las fuerzas conservadoras solamente. El potencial depende de las coordenadas solamente, por tanto su derivada del tiempo a lo largo del movimiento es
$$
\dot{U} = \sum_i \operatorname{grad}_i U \cdot \vec{v}_i = \sum_i \vec{F}_i \cdot \vec{v}_i = \Pi .
$$
Por tanto, $\dot{T} = \dot{U}$, es decir, $\dfrac{d}{dt}(T - U) = 0$, y $T - U$ es constante.
:::
::::

:::esempio{titolo="Barra articulada que se suelta desde la posición horizontal"}
Una barra homogénea $AB$ de masa $m$ y longitud $\ell$ está articulada en el punto extremo $A$ en un plano vertical, con una rótula lisa, y se libera en reposo en la posición horizontal. La rótula es una restricción fija e ideal, por tanto, su reacción no funciona y la única fuerza que sí funciona es el peso. Llamando $\vartheta$ al ángulo por el cual la barra ha descendido por debajo de la horizontal, el centro de masa disminuye en $\dfrac{\ell}{2}\sin\vartheta$ y el estado de movimiento es giratorio alrededor de $A$, por tanto
$$
\frac{1}{2} \cdot \frac{1}{3}\,m\,\ell^2\,\dot{\vartheta}^2 = m\,g\,\frac{\ell}{2}\,\sin\vartheta ,
\qquad
\dot{\vartheta}^2 = \frac{3\,g\,\sin\vartheta}{\ell} .
$$
En la posición vertical, $\vartheta = \dfrac{\pi}{2}$, el resultado es $\dot{\vartheta} = \sqrt{\dfrac{3g}{\ell}}$ y el punto final $B$ tiene velocidad $\sqrt{3g\ell}$.

::struttura{nodi="A,0,0;B,2.6,-1.5" aste="A-B" vincoli="A,cerniera,90" tratteggi="0,0 3,0" punti="1.3,-0.75,G,baricentro" forze="1.3 -0.75,0,-0.9,mg" etichette="0.85,-0.22,ϑ" titolo="La barra desciende de la posición horizontal discontinua: el peso funciona, la reacción de la articulación no"}
:::

## Impactos

En un impacto las fuerzas involucradas tienen una intensidad muy grande durante un intervalo de tiempo muy corto, y es conveniente escribir las ecuaciones cardinales en forma integrada.

:::definizione{#impulso titolo="Impulso y fuerzas impulsivas"}
El **impulso** de una fuerza $\vec{F}$ en el intervalo $[t_1, t_2]$ es
$$
\vec{J} = \int_{t_1}^{t_2} \vec{F}\,dt .
$$
Una fuerza se llama **impulsiva** cuando actúa durante un tiempo muy breve $\tau$ con una intensidad tal que el impulso permanece finito al tender $\tau$ a cero. En el modelo del impacto instantáneo las posiciones de los puntos no cambian durante el impacto y las fuerzas ordinarias, como el peso, dan un impulso insignificante; las velocidades, por el contrario, cambian en una cantidad finita.
:::

:::teorema{#conservazione-negli-urti titolo="Momento lineal y momento angular en un impacto"}
Los valores antes del impacto se indican por $\vec{Q}^-$, $\vec{K}_O^-$ y los que siguen por $\vec{Q}^+$, $\vec{K}_O^+$. Integrando las dos ecuaciones cardinales durante la duración del impacto que se obtiene
$$
\begin{cases}
\vec{Q}^+ - \vec{Q}^- = \vec{J}^{(e)} \\[4pt]
\vec{K}_O^+ - \vec{K}_O^- = \vec{N}_O^{(e)}
\end{cases}
$$
donde $\vec{J}^{(e)}$ es el impulso de las fuerzas externas impulsivas y $\vec{N}_O^{(e)}$ su momento respecto al polo fijo $O$. Si no actúan fuerzas externas impulsivas, el momento lineal se conserva en el impacto; si la única fuerza externa impulsiva es la reacción de una rótula fija en $A$, el momento angular respecto a $A$ se conserva, porque el momento de esa reacción respecto a $A$ se anula.
:::

:::teorema{#urti-elastici-e-anelastici titolo="Impactos elásticos e inelásticos"}
Un choque se llama **elástico** si las energías cinéticas inmediatamente anterior y posterior al choque son iguales, y **perfectamente inelástico** si los dos cuerpos tienen la misma velocidad en el punto de contacto después del choque. Para dos partículas de masas $m_1$ y $m_2$ que chocan a lo largo de la recta que las une, con la segunda inicialmente en reposo, la conservación de la cantidad de movimiento y de la energía cinética da
$$
v_1^+ = \frac{m_1 - m_2}{m_1 + m_2}\,v_1^- ,
\qquad
v_2^+ = \frac{2\,m_1}{m_1 + m_2}\,v_1^- ,
$$
Mientras que en el impacto perfectamente inelástico la velocidad común es $\dfrac{m_1\,v_1^-}{m_1 + m_2}$ y la energía cinética perdida es igual a $\dfrac{m_1\,m_2}{2\,(m_1 + m_2)}\,(v_1^-)^2$.
:::

:::esempio{titolo="Partícula que queda adherida a una barra articulada"}
Un punto de masa $m$, que se mueve horizontalmente con la velocidad $v_0$, golpea el punto final $B$ de una barra homogénea $AB$ de masa $3m$ y longitud $\ell$, articulada en $A$ y en reposo en la posición vertical, y se adhiere a ella. La única fuerza externa impulsiva es la reacción de la rótula, cuyo momento respecto a $A$ se anula, por tanto, $K_A$ se conserva. Antes del impacto $K_A^- = m\,v_0\,\ell$; después del impacto el sistema gira alrededor de $A$ con velocidad angular $\omega$ y momento de inercia $I_A = \dfrac{1}{3}\,(3m)\,\ell^2 + m\,\ell^2 = 2\,m\,\ell^2$, por tanto, $K_A^+ = 2\,m\,\ell^2\,\omega$. De la igualdad se deduce que $\omega = \dfrac{v_0}{2\,\ell}$.

::struttura{nodi="A,0,3;B,0,0" aste="A-B" vincoli="A,cerniera,90" punti="-1.8,0,P,pieno;0,1.5,G,baricentro" frecce="-1.8,0,-0.35,0" etichette="-1.05,0.3,v_0" titolo="El punto $P$ se adhiere al extremo $B$: en el impacto se conserva el momento angular alrededor de la articulación $A$"}
:::
