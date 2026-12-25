---
titolo: "Estática de una partícula y de sistemas de partículas. Ecuaciones fundamentales"
sommario: "Condiciones de reposo de una partícula y de un sistema de sólidos rígidos. Planteamiento de las ecuaciones fundamentales de la estática, justificación de su suficiencia para un sólido rígido y aplicación al cálculo de las reacciones vinculares y las configuraciones de equilibrio."
---

## Equilibrio de una partícula

:::definizione{#configurazione-di-equilibrio titolo="Configuración de equilibrio"}
Considerar un sistema material sujeto a restricciones fijas y a fuerzas que dependen solo de la configuración. Una configuración compatible con las restricciones se denomina **configuración de equilibrio** si el sistema, colocado en esa configuración con velocidades cero, permanece en ella en cada instante posterior.

La definición se refiere al reposo, por tanto, a lo largo de este tema las velocidades y las aceleraciones de los puntos son cero y las ecuaciones que se escriben contienen solo las fuerzas y sus posiciones. Las configuraciones de equilibrio de un sistema con un grado de libertad se encuentran resolviendo una ecuación en la coordenada de Lagrangiano, y las reacciones de los vínculos se obtienen de las ecuaciones restantes.
:::

:::teorema{#equilibrio-punto-libero titolo="Equilibrio de partículas libres"}
Sea $P$ una partícula libre sujeta a las fuerzas $\vec{F}_1, \dots, \vec{F}_n$. Entonces $P$ está en equilibrio en la posición considerada si y solo si la resultante de las fuerzas se anula:
$$
\vec{R} = \sum_{i=1}^{n} \vec{F}_i = \vec{0} .
$$
La condición se deriva de la ley de Newton $m\,\vec{a}_P = \vec{R}$. De hecho, si $\vec{R} = \vec{0}$, la aceleración es cero y la partícula en reposo permanece en reposo; si a la inversa la partícula está en reposo, entonces $\vec{a}_P = \vec{0}$ y, por tanto, $\vec{R} = \vec{0}$. En el plano, la condición vectorial es equivalente a las dos ecuaciones escalares $R_x = 0$ y $R_y = 0$. Una partícula de masa $m$ que cuelga de un resorte vertical de longitud constante $k$ y natural $\ell_0$ está en equilibrio cuando la fuerza elástica equilibra el peso, por tanto cuando el resorte tiene longitud $\ell_0 + \dfrac{m g}{k}$.
:::

:::definizione{#reazione-vincolare titolo="Fuerzas activas y reacciones vinculares"}
Las fuerzas aplicadas a una partícula se dividen en **fuerzas activas**, conocidas como funciones de la posición (el peso, la fuerza de un resorte, una fuerza dada), y **reacciones de los vínculos** $\vec{\Phi}$, ejercidas por los vínculos y desconocidas. Si $\vec{F}$ denota la resultante de las fuerzas activas, el equilibrio de la partícula restringida se escribe como
$$
\vec{F} + \vec{\Phi} = \vec{0} .
$$
Una restricción se denomina **lisa** cuando la reacción que ejerce es ortogonal a la curva o a la superficie sobre la que la partícula se ve obligada a permanecer; a lo largo de este tema, las restricciones son suaves y bilaterales, a menos que se indique lo contrario. La ecuación anterior contiene las dos componentes desconocidos de $\vec{\Phi}$ en el plano, por tanto, por sí misma no determina el equilibrio, y, por tanto, es necesario separar la parte que concierne a las fuerzas activas solas. Para una partícula que descansa sobre un plano horizontal liso y sometida al peso solo, la reacción es $\vec{\Phi} = m g\,\hat{\jmath}$ y es normal al plano, como requiere la restricción sin rozamiento.
:::

::::teorema{#equilibrio-punto-vincolato titolo="Equilibrio de una partícula sobre una curva o superficie lisa"}
Sea $P$ una partícula constreñida a una curva fija lisa $\gamma$, y sea $\vec{F}$ la resultante de las fuerzas activas. Entonces $P$ está en equilibrio si y solo si
$$
\vec{F} \cdot \hat{t} = 0 ,
$$
donde $\hat{t}$ es el vector tangente a $\gamma$ en $P$; en ese caso la reacción del vínculo es $\vec{\Phi} = -\,\vec{F}$. Para una partícula limitada a una superficie lisa, la condición es que $\vec{F}$ sea ortogonal a la superficie, es decir, que sus dos componentes tangenciales desaparezcan.

La condición $\vec{F} \cdot \hat{t} = 0$ es una ecuación escalar única en la coordenada que localiza $P$ en $\gamma$, por tanto determina las configuraciones de equilibrio sin que aparezcan las reacciones. Una vez que se ha encontrado la configuración, la reacción se lee de la ecuación $\vec{\Phi} = -\,\vec{F}$. Para una partícula de masa $m$ en una guía recta lisa inclinada en $\alpha$ con respecto a la horizontal, con un resorte de constante $k$ y longitud natural cero que lo conecta al extremo superior de la guía, la condición da $mg\sin\alpha - k s = 0$, por tanto, la distancia de equilibrio desde el extremo es $s = \dfrac{mg\sin\alpha}{k}$.

::grafico{assi=0 uguale=1 curve="2*cos(t),2*sin(t),0,6.29" vettori="1.41,-1.41,2.26,-2.26,F;1.41,-1.41,0.56,-0.56,Φ;1.41,-1.41,2.26,-0.56" punti="1.41,-1.41,pieno,P;0,0,pieno,O" etichette="2.45,-0.35,t" xmin=-2.8 xmax=3.4 ymin=-3.2 ymax=2.6 titolo="Partícula en una guía circular lisa: la reacción $\vec{\Phi}$ es ortogonal a la guía, por lo tanto no tiene componente a lo largo del vector tangente unitario $\hat{t}$; el equilibrio requiere que la fuerza activa $\vec{F}$ tampoco tenga ninguno"}

:::dimostrazione
La partícula está en reposo si y solo si la resultante de todas las fuerzas se anula, es decir, $\vec{F} + \vec{\Phi} = \vec{0}$. Dado que la restricción es suave, la reacción es ortogonal a $\gamma$, por tanto, $\vec{\Phi} \cdot \hat{t} = 0$. Proyectando la ecuación de equilibrio en $\hat{t}$ se obtiene
$$
\vec{F} \cdot \hat{t} + \vec{\Phi} \cdot \hat{t} = \vec{F} \cdot \hat{t} = 0 ,
$$
que es la condición requerida, necesaria porque se ha derivado del equilibrio.

Por el contrario, dejemos $\vec{F} \cdot \hat{t} = 0$. Set $\vec{\Phi} = -\,\vec{F}$. Este vector es ortogonal a $\hat{t}$, dado que $\vec{\Phi} \cdot \hat{t} = -\,\vec{F} \cdot \hat{t} = 0$, por tanto, es una reacción que la restricción sin rozamiento puede ejercer. Con tal reacción la resultante de todas las fuerzas se anula, por tanto, la partícula en reposo permanece en reposo y la configuración es una de equilibrio.
:::
::::

## Vínculos unilaterales y separación

Las restricciones que impiden el desplazamiento en una sola dirección, como el soporte en un plano, agregan una desigualdad a las ecuaciones de equilibrio.

:::teorema{#vincolo-unilaterale titolo="Equilibrio con una restricción unilateral"}
Sea $P$ una partícula que descansa sobre una superficie lisa que solo puede empujar, y sea $\hat{n}$ el vector normal unitario hacia la superficie dirigida hacia el lado en el que la partícula es libre de moverse. La reacción es entonces de la forma $\vec{\Phi} = \Phi\,\hat{n}$ con $\Phi \ge 0$, y la configuración es una de equilibrio si y solo si
$$
\begin{cases}
\vec{F} \cdot \hat{t} = 0 \\[4pt]
\Phi = -\,\vec{F} \cdot \hat{n} \ge 0
\end{cases}
$$
La primera condición localiza las configuraciones en las que las fuerzas activas son ortogonales a la superficie; la segunda dice que en esas configuraciones la fuerza activa debe presionar contra la superficie. Cuando $\Phi$ resulta negativa, la partícula pierde el contacto con el vínculo. El valor de los datos que hace que $\Phi$ se anule es el **valor de separación**.

::struttura{linee="0,0 6,0" punti="2,0,P;4.6,0,P′" forze="2 0,0,-1.1,mg;4.6 0,0,-1.1,mg;4.6 0,0.9,0.9,F" reazioni="2 0,0,1.1,Φ" titolo="A la izquierda la fuerza activa presiona sobre el apoyo y la reacción $\Phi = mg$ es positiva; a la derecha la fuerza $\vec{F}$ levanta la partícula, y cuando su componente vertical excede $mg$ la reacción requerida resulta ser negativa, por lo tanto la partícula se desprende"}
:::

:::richiamo{titolo="Ley de Coulomb-Morin para la rozamiento estática"}
Una restricción de soporte aproximado ejerce una reacción $\vec{\Phi} = \Phi_n\,\hat{n} + \vec{\Phi}_t$, con $\Phi_n \ge 0$ y con la componente tangencial limitado por
$$
|\vec{\Phi}_t| \le f\,\Phi_n ,
$$
donde $f$ es el coeficiente de rozamiento estático. Las reacciones admisibles forman el cono de la media abertura $\varphi = \arctan f$ alrededor de la normal, llamado cono de fricción. Nos referimos al tema de las restricciones, los grados de libertad y las coordenadas lagrangianas.
:::

:::teorema{#equilibrio-con-attrito titolo="Equilibrio con rozamiento"}
Sea $P$ una partícula que descansa sobre una superficie rugosa con coeficiente de rozamiento estático $f$, y sea $\vec{F}$ la resultante de las fuerzas activas, con componentes $F_n = \vec{F} \cdot \hat{n}$ y $\vec{F}_t$. La configuración es una de equilibrio si y solo si
$$
\begin{cases}
F_n \le 0 \\[4pt]
|\vec{F}_t| \le f\,|F_n|
\end{cases}
$$
La primera condición dice que la fuerza activa presiona contra la superficie; la segunda que la componente tangencial que la restricción debe equilibrar cae dentro del cono de fricción. En presencia de fricción el equilibrio se realiza en un *conjunto* de configuraciones, por tanto, la respuesta a un problema con rozamiento es una desigualdad. Para una partícula que descansa sobre un plano inclinado en $\alpha$ se obtiene $mg\sin\alpha \le f\,mg\cos\alpha$, es decir, $\tan\alpha \le f$.

::grafico{assi=0 uguale=1 linee="-2.4,0 2.4,0" segmenti="0,0,0,2.6;0,0,-1.2,2.4;0,0,1.2,2.4" vettori="0,0,0.5,1.4,Φ;0,0,-0.5,-1.4,F" punti="0,0,pieno,P" etichette="0.5,1.95,φ;-1.75,2.75,cono de rozamiento" xmin=-2.8 xmax=2.8 ymin=-2 ymax=3.2 titolo="Cono de fricción de semiapertura $\varphi = \arctan f$: el equilibrio es posible si la reacción requerida, opuesta a la fuerza activa $\vec{F}$, cae dentro del cono"}
:::

## Las ecuaciones cardinales de la estática

:::definizione{#forze-interne-ed-esterne titolo="Fuerzas internas y externas"}
Consideremos un sistema de $N$ partículas $P_1, \dots, P_N$. Las fuerzas aplicadas se dividen en **fuerzas internas**, ejercidas entre puntos del sistema, y **fuerzas externas**, ejercidas por cuerpos que no pertenecen al sistema. Uno establece
$$
\vec{R}^{(e)} = \sum_{i=1}^{N} \vec{F}_i^{(e)} ,
\qquad
\vec{M}_O^{(e)} = \sum_{i=1}^{N} (P_i - O) \wedge \vec{F}_i^{(e)} ,
$$
y análogamente $\vec{R}^{(i)}$ y $\vec{M}_O^{(i)}$ para las fuerzas internas. La división depende de qué conjunto de puntos se elija como sistema. En un sistema de dos barras articuladas entre sí, por ejemplo, la fuerza que una barra ejerce sobre la otra es interna si el sistema consiste en las dos barras y es externa si el sistema es una barra única.
:::

::::teorema{#forze-interne-nulle titolo="Resultante y momento de las fuerzas internas"}
Para cada sistema material, las fuerzas internas tienen cero resultante y cero momento resultante con respecto a cada polo $O$:
$$
\vec{R}^{(i)} = \vec{0} ,
\qquad
\vec{M}_O^{(i)} = \vec{0} .
$$
El resultado hace posible escribir las ecuaciones de equilibrio de un sistema sin conocer las fuerzas internas, que en los ejercicios son las acciones en las rótulas internas y las tensiones de las cuerdas. Tales fuerzas desaparecen de las ecuaciones de todo el sistema y reaparecen cuando se escriben las ecuaciones de uno de sus subsistemas.

:::dimostrazione
Por el principio de acción y reacción, la fuerza $\vec{F}_{ij}$ que la partícula $P_j$ ejerce sobre $P_i$ y la fuerza $\vec{F}_{ji}$ que $P_i$ ejerce sobre $P_j$ satisfacen $\vec{F}_{ij} = -\,\vec{F}_{ji}$ y tienen la misma recta de acción, la recta $P_i P_j$. Sumando todos los pares, los términos cancelan de dos en dos, por tanto, $\vec{R}^{(i)} = \vec{0}$. Para los momentos uno suma las contribuciones de un solo par:
$$
(P_i - O) \wedge \vec{F}_{ij} + (P_j - O) \wedge \vec{F}_{ji} = (P_i - P_j) \wedge \vec{F}_{ij} ,
$$
donde se ha utilizado $\vec{F}_{ji} = -\,\vec{F}_{ij}$. El vector $P_i - P_j$ es paralelo a $\vec{F}_{ij}$, dado que la línea de acción es la línea $P_i P_j$, por tanto, el producto vectorial se anula. Sumando sobre todos los pares se obtiene $\vec{M}_O^{(i)} = \vec{0}$.
:::
::::

::::teorema{#equazioni-cardinali titolo="Ecuaciones cardinales de la estática"}
Si un sistema material está en equilibrio, entonces para cada polo $O$ las fuerzas externas satisfacen las **ecuaciones cardinales de la estática**
$$
\begin{cases}
\vec{R}^{(e)} = \vec{0} \\[4pt]
\vec{M}_O^{(e)} = \vec{0}
\end{cases}
$$
Las dos ecuaciones son condiciones *necesarias* para cualquier sistema, sean cuales sean los vínculos y la naturaleza de los cuerpos. En los problemas de plano dan tres ecuaciones escalares, $R_x^{(e)} = 0$, $R_y^{(e)} = 0$ y $M_O^{(e)} = 0$, y en el espacio seis. Son la herramienta con la que se calculan las reacciones de los vínculos y se escriben las ecuaciones de equilibrio de un sistema de cuerpos rígidos. Para una barra homogénea de masa $m$ y longitud $\ell$, articulada en $A$ y apoyada sobre un soporte deslizante en $B$, las tres ecuaciones escalares con el polo en $A$ son:
$$
\begin{cases}
\Phi_{Ax} = 0 \\[4pt]
\Phi_{Ay} + \Phi_B - m g = 0 \\[4pt]
\ell\,\Phi_B - \dfrac{\ell}{2}\,m g = 0
\end{cases}
$$
y dan $\Phi_B = \dfrac{m g}{2}$, $\Phi_{Ay} = \dfrac{m g}{2}$ y $\Phi_{Ax} = 0$.

:::dimostrazione
El sistema debe estar en equilibrio. Cada punto $P_i$ está en reposo, por tanto, la resultante de todas las fuerzas que actúan sobre él se anula:
$$
\vec{F}_i^{(e)} + \vec{F}_i^{(i)} = \vec{0} ,
\qquad i = 1, \dots, N .
$$
Sumando las $N$ relaciones se obtiene $\vec{R}^{(e)} + \vec{R}^{(i)} = \vec{0}$, y dado que $\vec{R}^{(i)} = \vec{0}$ por el teorema de las fuerzas internas, se sigue que $\vec{R}^{(e)} = \vec{0}$.

Multiplicando la relación para $P_i$ a la izquierda por $P_i - O$ como un producto vectorial y sumando uno obtiene
$$
\sum_{i=1}^{N} (P_i - O) \wedge \vec{F}_i^{(e)} + \sum_{i=1}^{N} (P_i - O) \wedge \vec{F}_i^{(i)} = \vec{M}_O^{(e)} + \vec{M}_O^{(i)} = \vec{0} ,
$$
y dado que $\vec{M}_O^{(i)} = \vec{0}$, se sigue que $\vec{M}_O^{(e)} = \vec{0}$.
:::
::::

:::osservazione{#scelta-del-polo titolo="La elección del polo"}
Si $\vec{R}^{(e)} = \vec{0}$, por la fórmula para el cambio de polo uno tiene $\vec{M}_{O'}^{(e)} = \vec{M}_O^{(e)}$ por cada par de polos, por tanto, la ecuación de momentos escrita con respecto a un polo y la escrita con respecto a otro no son independientes, y en el plano las ecuaciones escalares independientes permanecen tres. El polo se elige en consecuencia donde es conveniente, y la elección estándar es un punto en el que se encuentran las líneas de acción de varias reacciones desconocidas, porque esas reacciones tienen un momento cero y no aparecen en la ecuación. En una barra con una rótula en $A$ y un soporte deslizante en $B$, el poste se toma en $A$, y la ecuación de momento contiene entonces la reacción del soporte deslizante solo.
:::

## Suficiencia para el sólido rígido

:::attenzione
Para un sistema que no es un cuerpo rígido, las ecuaciones cardinales son necesarias y no suficientes. Consideremos dos puntos $P_1$ y $P_2$ libres para deslizar sobre una línea horizontal lisa y conectados por un resorte de constante $k$ y longitud natural $\ell_0$, con las fuerzas $-\,F\,\hat{\imath}$ aplicadas en $P_1$ y $F\,\hat{\imath}$ aplicadas en $P_2$. Las dos fuerzas tienen la misma recta de acción y son opuestas, por lo que $\vec{R}^{(e)} = \vec{0}$ y $\vec{M}_O^{(e)} = \vec{0}$ *sea cual sea* la distancia $d$ entre los dos puntos. El equilibrio, sin embargo, solo se mantiene para
$$
d = \ell_0 + \frac{F}{k} ,
$$
es decir, cuando la fuerza elástica sobre cada punto equilibra la fuerza aplicada en ese punto.
:::

:::richiamo{titolo="Unicidad de la solución del problema de Cauchy"}
Sea $\dot{\vec{y}} = \vec{g}(t, \vec{y})$ un sistema de ecuaciones diferenciales con $\vec{g}$ continuas y localmente Lipschitz con respecto a $\vec{y}$. Entonces, por cada dato inicial $\vec{y}(t_0) = \vec{y}_0$ existe exactamente una solución en una vecindad de $t_0$. Nos referimos al tema de ecuaciones diferenciales en el Análisis Matemático 1.
:::

::::teorema{#sufficienza-corpo-rigido titolo="Las ecuaciones cardinales son suficientes para el sólido rígido."}
Sea $C$ un cuerpo rígido y déjese dar una de sus configuraciones compatible con las restricciones. Entonces la configuración es una de equilibrio si y solo si en ella
$$
\begin{cases}
\vec{R}^{(e)} = \vec{0} \\[4pt]
\vec{M}_G^{(e)} = \vec{0}
\end{cases}
$$
donde $G$ es el centro de masa. Para un cuerpo rígido en el plano se obtienen así tres ecuaciones escalares, y para un cuerpo rígido libre en el espacio seis, tantos como grados de libertad haya. El teorema es la razón por la cual en los ejercicios uno siempre razona sobre cuerpos rígidos y las ecuaciones cardinales son suficientes para resolverlos.

:::dimostrazione
La necesidad es el teorema de las ecuaciones cardinales de la estática. Para la suficiencia se utilizan las ecuaciones cardinales de la dinámica, establecidas en el tema sobre la dinámica de los sistemas, según el cual para cada sistema material se utilizan las ecuaciones cardinales de la dinámica
$$
M\,\vec{a}_G = \vec{R}^{(e)} ,
\qquad
\frac{d\vec{K}_G}{dt} = \vec{M}_G^{(e)} ,
$$
para un cuerpo rígido $\vec{K}_G = \mathbb{I}_G\,\vec{\omega}$. El movimiento rígido está determinado por la posición de $G$ y por la orientación del bastidor, es decir, por seis funciones del tiempo, y las dos ecuaciones anteriores son seis ecuaciones diferenciales de segundo orden en tales funciones, solucionables para las segundas derivadas porque la masa $M$ es positiva y el tensor de inercia $\mathbb{I}_G$ es invertible.

Considérese ahora el estado de reposo en la configuración asignada, es decir, $\vec{v}_G \equiv \vec{0}$, $\vec{\omega} \equiv \vec{0}$ y la configuración constante. Esta función del tiempo satisface las seis ecuaciones, dado que el lado izquierdo es idénticamente cero y el lado derecho es cero por hipótesis, dado que en la configuración asignada el momento resultante y la resultante de las fuerzas externas se anulan. Dado que el problema de Cauchy con el dato inicial de reposo tiene exactamente una solución, el reposo es *la* solución del movimiento, por tanto, la configuración es una de equilibrio.
:::
::::

:::osservazione{#corpo-rigido-vincolato titolo="Incógnitas y ecuaciones de un sólido rígido con vínculos"}
Un cuerpo rígido de plano restringido tiene $n$ grados residuales de libertad y un cierto número $r$ de componentes de reacción desconocidos. Las ecuaciones cardinales dan tres ecuaciones escalares, por tanto, el recuento es $3 = n + r$ cuando el problema está bien planteado. Tres casos ocurren en los ejercicios:

- $n = 0$ y $r = 3$: se asigna la configuración y las tres ecuaciones determinan las tres reacciones, como para la barra con una rótula y un soporte deslizante.
- $n = 1$ y $r = 2$: se desconoce una coordenada de Lagrange; una de las tres ecuaciones la determina y las otras dos dan las reacciones, como para la barra articulada en un extremo.
- $r > 3$: las reacciones no están determinadas únicamente por las ecuaciones cardinales, y se dice que el cuerpo es hiperestático.
:::

## Sólidos rígidos con vínculos y diagrama de sólido libre

:::definizione{#diagramma-di-corpo-libero titolo="Diagrama de cuerpo libre"}
El **diagrama de cuerpo libre** de un cuerpo es el dibujo del cuerpo aislado de las restricciones y de los otros cuerpos, con todas las fuerzas activas y todas las reacciones que las restricciones y los cuerpos eliminados ejercen sobre él, cada uno dibujado en una dirección elegida a priori. Las ecuaciones cardinales se escriben leyendo el diagrama, y un valor negativo de un componente significa que la dirección verdadera es opuesta a la dibujada.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="2.5 0,0,-1.2,mg;5 0,0,-1.2,F" quote="A,B,ℓ" titolo="Barra con una articulación en $A$ y un apoyo móvil en $B$, cargado por la fuerza $\vec{F}$ en el extremo"}

::struttura{nodi="A,0,0;B,5,0" aste="A-B" reazioni="A,1.2,0,Φ_Ax;A,0,1.2,Φ_Ay;B,0,1.2,Φ_B" forze="2.5 0,0,-1.2,mg;5 0,0,-1.2,F" quote="A,B,ℓ" titolo="Diagrama de cuerpo libre: tres componentes de reacción desconocidos y tres ecuaciones cardinales"}
:::

:::richiamo{titolo="Reacciones de los vínculos planos"}
En el plano, las restricciones utilizadas en los ejercicios ejercen las siguientes reacciones: la rótula fija en $A$ una fuerza de componentes $\Phi_{Ax}$ y $\Phi_{Ay}$ aplicada en $A$; el soporte deslizante y el manguito sobre una guía lisa una fuerza ortogonal a la guía; el soporte sujeto una fuerza de dos componentes y un par $\Gamma_A$; el enlace una fuerza dirigida a lo largo de la biela; el soporte unilateral liso una fuerza normal de dirección asignada. Nos referimos al tema de las restricciones, los grados de libertad y las coordenadas lagrangianas.
:::

## Resortes y cuerdas

:::definizione{#forza-elastica titolo="Resorte ideal y fuerza elástica"}
Un **resorte ideal** de constante elástica $k$ y longitud natural $\ell_0$, que une los puntos $A$ y $B$, ejerce sobre $B$ la fuerza
$$
\vec{F}_B = -\,k\,\big(|B - A| - \ell_0\big)\,\frac{B - A}{|B - A|}
$$
$A$ la fuerza opuesta. La fuerza se dirige a lo largo de la línea que los une, es atractiva cuando el resorte se estira y repulsivo cuando se comprime; su magnitud es $k$ veces el cambio de longitud. En el caso $\ell_0 = 0$, recurrente en los ejercicios porque simplifica los cálculos, la fuerza sobre $B$ se convierte en $\vec{F}_B = -\,k\,(B - A)$, es decir, es proporcional al vector que une los dos puntos. El trabajo y el potencial de la fuerza elástica se tratan en el tema sobre el trabajo virtual, el potencial y el equilibrio.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,cerniera" linee="5,0 5.3,0.35 5.9,-0.35 6.5,0.35 7.1,-0.35 7.4,0 8,0" punti="8,0,D" forze="B,0.9,0,F_B" etichette="6.3,0.75,k" titolo="Muelle ideal entre el extremo $B$ de la barra y el punto fijo $D$: la fuerza sobre $B$ se dirige a lo largo de $BD$ e iguala $k$ veces el alargamiento"}
:::

:::definizione{#filo-inestensibile titolo="Cuerda inextensible y tensión"}
Un **hilo ideal** es inextensible, carece de masa y es perfectamente flexible. Ejerce sobre los cuerpos a los que está unido dos fuerzas dirigidas a lo largo de la cuerda, de igual magnitud $T$, denominada **tensión**, orientada desde cada extremo hacia el otro; la tensión satisface $T \ge 0$, porque una cuerda tira y no empuja. Una **polea ideal**, sin masa y con un pasador liso, cambia la dirección de la cuerda dejando su tensión sin cambios.

La cadena es, por tanto, una restricción unilateral, y en consecuencia la condición $T \ge 0$ debe ser comprobada al final del cálculo; un valor negativo significa que en la configuración considerada la cadena se afloja y el equilibrio debe ser reexaminado sin ella. Una partícula de masa $m$ que cuelga de una cuerda vertical fijada al techo está en equilibrio con $T = m g$, y la misma tensión actúa sobre el techo, dirigida hacia abajo.
:::

## Sistemas de varios sólidos rígidos

:::teorema{#equazioni-cardinali-per-sottosistemi titolo="Ecuaciones cardinales para cada subsistema"}
Que un sistema material esté en equilibrio y que $S$ sea cualquier subconjunto de sus puntos. Entonces $S$ está en equilibrio, por tanto, las ecuaciones cardinales se mantienen para $S$ con las fuerzas externas *a* $S$, entre las cuales aparecen las acciones que los puntos restantes ejercen sobre $S$. El resultado se deduce del teorema de las ecuaciones cardinales aplicado a $S$, dado que cada punto de $S$ está en reposo.

De aquí surge el método de cálculo para sistemas de varios cuerpos, en el que se escriben primero las ecuaciones cardinales de todo el sistema, donde no aparecen las acciones internas, y luego las de un solo cuerpo, donde aparecen las acciones de los cuerpos vecinos.
:::

:::definizione{#smontaggio titolo="Descomposición del sistema"}
**Descomponer** un sistema de sólidos rígidos consiste en trazar el diagrama de cuerpo libre de cada uno, sustituyendo cada unión interna por las reacciones que intercambian los dos cuerpos. Para un sistema plano de $c$ cuerpos rígidos se obtienen $3c$ ecuaciones escalares. Las incógnitas son los componentes de las reacciones externas, los componentes de las reacciones internas y las coordenadas lagrangianas de la configuración, y el problema está bien planteado cuando su número es $3c$.

::struttura{nodi="A,0,0;B,2.5,2;C,5,0" aste="A-B;B-C" vincoli="A,cerniera;C,cerniera" cerniere="B" forze="1.25 1,0,-1,mg;3.75 1,0,-1,mg" quote="A,C,2ℓcosϑ,-3" titolo="Dos barras articuladas entre sí en $B$ y articuladas al suelo en $A$ y en $C$: el sistema tiene seis incógnitas de reacción y seis ecuaciones"}

::struttura{nodi="A,0,0;B,2.5,2" aste="A-B" vincoli="A,cerniera" forze="1.25 1,0,-1,mg" reazioni="B,-0.9,0,X_B;B,0,-0.9,Y_B" titolo="Diagrama de cuerpo libre de la barra $AB$: en $B$ actúa la acción de la barra $BC$, de los componentes $-X_B$ y $-Y_B$"}

::struttura{nodi="B,2.5,2;C,5,0" aste="B-C" vincoli="C,cerniera" forze="3.75 1,0,-1,mg" reazioni="B,0.9,0,X_B;B,0,0.9,Y_B" titolo="Diagrama de cuerpo libre de la barra $BC$: en $B$ actúa la acción de la barra $AB$, de los componentes $X_B$ y $Y_B$"}
:::

:::osservazione{#azione-e-reazione-interna titolo="Acción y reacción en una articulación interna"}
En una rótula interna en $B$ entre dos cuerpos $C_1$ y $C_2$, la fuerza que $C_1$ ejerce sobre $C_2$ tiene componentes $X_B$ y $Y_B$ aplicados en $B$, y la fuerza que $C_2$ ejerce sobre $C_1$ tiene componentes $-X_B$ y $-Y_B$ aplicados en el mismo punto. La rótula interna transmite una fuerza y no un par, dado que los dos cuerpos pueden girar uno con respecto al otro.

En los diagramas de cuerpo libre es conveniente dibujar las dos fuerzas en direcciones opuestas y usar los mismos símbolos, y, por tanto, que el signo encontrado resolviendo las ecuaciones de un cuerpo automáticamente se mantiene para el otro también.
:::

## El equilibrio de un sistema con un grado de libertad

:::teorema{#equilibrio-un-grado-di-liberta titolo="Ecuación de equilibrio de un sistema con un grado de libertad"}
Que se dé un sistema plano de cuerpos rígidos con un grado de libertad, con la coordenada lagrangiana $q$ y con restricciones sin rozamiento. Entonces, entre las $3c$ ecuaciones cardinales de los cuerpos que la componen, se puede elegir una en la que no aparezca ninguna reacción del vínculo desconocida, y tal ecuación tiene la forma
$$
h(q) = 0 ;
$$
Sus soluciones compatibles con las restricciones son las configuraciones de equilibrio, y las ecuaciones restantes determinan las reacciones.

La ecuación se obtiene eligiendo el polo en el punto en el que se encuentran las líneas de acción de las reacciones, o bien proyectando la primera ecuación cardinal en la dirección ortogonal a las reacciones. Para una barra articulada en un extremo, la ecuación es la ecuación de momentos con respecto a la rótula; para un disco que rueda sin deslizarse sobre una guía, es la ecuación de momentos con respecto al punto de contacto, a través del cual pasa la línea de acción de la reacción de contacto.
:::

:::esempio{titolo="Barra articulada con una fuerza horizontal"}
Una barra homogénea $OA$ de masa $m$ y longitud $\ell$ está articulada en $O$ en un plano vertical y en el extremo $A$ actúa la fuerza horizontal $\vec{F} = F\,\hat{\imath}$, con $F > 0$. Sea $\vartheta$ el ángulo que hace $OA$ con la vertical hacia abajo, medida en sentido antihorario, y, por tanto, que
$$
A - O = \ell\sin\vartheta\,\hat{\imath} - \ell\cos\vartheta\,\hat{\jmath} ,
\qquad
G - O = \frac{\ell}{2}\sin\vartheta\,\hat{\imath} - \frac{\ell}{2}\cos\vartheta\,\hat{\jmath} .
$$
La ecuación de momentos con respecto a $O$ no contiene la reacción de la rótula, dado que su línea de acción pasa a través de $O$, y da
$$
-\,\frac{mg\,\ell}{2}\sin\vartheta + F\,\ell\cos\vartheta = 0 ,
\qquad\text{por tanto}\qquad
\tan\vartheta = \frac{2F}{mg} .
$$
Las configuraciones de equilibrio son dos, $\vartheta_1 = \arctan\dfrac{2F}{mg}$ y $\vartheta_2 = \vartheta_1 + \pi$. La primera ecuación cardinal da entonces $\vec{\Phi}_O = -\,F\,\hat{\imath} + mg\,\hat{\jmath}$, lo mismo en ambas configuraciones.

::struttura{nodi="O,0,0;A,2.1,-2.5" aste="O-A" vincoli="O,cerniera,90" tratteggi="0,0 0,-3.3" forze="A,1,0,F;1.05 -1.25,0,-1,mg" etichette="0.45,-2.6,ϑ" titolo="Barra articulada en $O$: en equilibrio $\tan\vartheta = \dfrac{2F}{mg}$"}
:::

:::attenzione
Una solución de la ecuación de equilibrio debe ser aceptada solo si es compatible con las restricciones. Para una partícula que descansa sobre el interior de una guía circular lisa limitada al arco $|\vartheta| \le \dfrac{\pi}{3}$, con una fuerza horizontal $F$ y el peso $mg$, la ecuación da $\tan\vartheta = \dfrac{F}{mg}$; si $F > \sqrt{3}\,mg$ la solución cae fuera del arco y la partícula no tiene configuraciones de equilibrio en la guía.
:::

## Comprobación del resultado

:::osservazione{#verifica-equazione-indipendente titolo="Comprobación mediante una ecuación independiente"}
Después de calcular las reacciones y las configuraciones es conveniente sustituirlas en una ecuación que no se ha utilizado para obtenerlas. Actualmente se utilizan tres comprobaciones:

- la ecuación de momentos con respecto a un segundo polo, escrita con las reacciones encontradas, debe dar $0$;
- las ecuaciones cardinales de un cuerpo del sistema distinto del utilizado deben satisfacerse con las mismas reacciones internas;
- una caja limitadora debe reproducir un resultado conocido, como sucede para $k \to 0$, donde el resorte no actúa y la barra articulada vuelve a la vertical, y para $f \to 0$, donde la condición de equilibrio con rozamiento se convierte en la de la restricción sin rozamiento.

La comprobación con el segundo polo es una comprobación genuina cuando aparecen reacciones desconocidas en el cálculo, porque la ecuación de momento con respecto al nuevo polo las contiene con diferentes brazos de momento. En un sistema con un grado de libertad sin reacciones desconocidas en la ecuación de configuración, por otro lado, el cambio de polo reproduce la misma ecuación, y uno recurre a un caso limitante o a la comparación entre dos subsistemas.
:::
