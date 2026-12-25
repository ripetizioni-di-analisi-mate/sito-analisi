---
titolo: "Vectores aplicados, momentos y sistemas de fuerzas equivalentes"
sommario: "Descripción de una fuerza aplicada a un sólido rígido, cálculo de su momento respecto a un punto y sustitución de un sistema de fuerzas, pares y cargas distribuidas por un sistema equivalente más sencillo."
---

## Fuerzas y vectores aplicados

:::definizione{#vettore-applicato titolo="Vectores aplicados y líneas de acción"}
Una fuerza que actúa sobre un cuerpo se especifica por su magnitud, dirección, sentido y punto de aplicación sobre el cuerpo. Por tanto, se representa mediante un **vector aplicado** $(P, \vec{F})$, es decir, un vector $\vec{F}$ asociado a un punto $P$ denominado punto de aplicación. La **línea de acción** de la fuerza es la línea a través $P$ paralela a $\vec{F}$.

Las estructuras consideradas en este curso de estática son planas. Tomamos el $x$-eje horizontalmente a la derecha, el $y$-eje verticalmente hacia arriba y el $z$-eje fuera de la página. Una fuerza de magnitud $F$ que forma un ángulo $\alpha$, medido en sentido antihorario desde el eje $x$, tiene componentes
$$
F_x = F\cos\alpha ,
\qquad
F_y = F\sin\alpha .
$$
Las fuerzas se miden en $\mathrm{kN}$ y las longitudes en $\mathrm{m}$. Una fuerza de $10\,\mathrm{kN}$ dirigida hacia la derecha en $30^\circ$ por debajo de la horizontal tiene $\alpha = -30^\circ$, y, por tanto, $F_x = 8{,}66\,\mathrm{kN}$ y $F_y = -5\,\mathrm{kN}$.
:::

:::osservazione{#forze-su-un-corpo-rigido titolo="Fuerzas en un sólido rígido"}
A lo largo de este curso, los cuerpos son rígidos, lo que significa que las distancias entre sus puntos permanecen constantes. Sus desplazamientos son insignificantes en comparación con las dimensiones de la estructura, y, por tanto, se toman fuerzas para actuar sobre la configuración inicial. Dos fuerzas con vectores idénticos pero diferentes líneas de acción tienen diferentes efectos en el cuerpo. Una carga vertical en el extremo libre de un voladizo tiene una mayor tendencia a girarlo alrededor del apoyo que la misma carga aplicada cerca del apoyo. El momento de la fuerza mide esta diferencia. El principio de transmisibilidad demostrará que, para un cuerpo rígido, el punto de aplicación importa solo a través de la línea de acción.
:::

## Momento de una fuerza respecto a un punto

:::richiamo{titolo="Productos vectoriales"}
El producto $\vec{a} \times \vec{b}$ cruzado de dos vectores que forman un ángulo $\varphi$ es perpendicular a ambos. Su magnitud es $ab\sin\varphi$ y su dirección está dada por la regla de la mano derecha. El producto se anula para vectores paralelos, satisface $\vec{b} \times \vec{a} = -\,\vec{a} \times \vec{b}$ y es distributivo sobre la adición. Para dos vectores en el plano $xy$,
$$
(a_x\,\hat{\imath} + a_y\,\hat{\jmath}) \times (b_x\,\hat{\imath} + b_y\,\hat{\jmath}) = (a_x b_y - a_y b_x)\,\hat{k} .
$$
Vea la discusión de vectores en el plano y en el espacio en Álgebra Lineal.
:::

:::definizione{#momento-di-una-forza titolo="Momento de una fuerza respecto a un punto"}
El momento mide la tendencia de una fuerza a girar un cuerpo alrededor de un punto. Sea $(P, \vec{F})$ una fuerza y sea $O$ un punto, denominado **centro de momentos**. El **momento** de la fuerza alrededor de $O$ es el vector
$$
\vec{M}_O = \overrightarrow{OP} \times \vec{F} .
$$
Para una fuerza en el plano $xy$, el momento es perpendicular al plano $\vec{M}_O = M_O\,\hat{k}$. La evaluación del producto vectorial en componentes da
$$
M_O = (x_P - x_O)\,F_y - (y_P - y_O)\,F_x .
$$
El escalar $M_O$ es positivo cuando la fuerza tiende a girar el cuerpo en sentido antihorario alrededor de $O$ y negativo para la rotación en sentido horario. Sus unidades son $\mathrm{kN\,m}$. Tomando $O$ en el origen y midiendo coordenadas en metros, la fuerza con $F_x = 6\,\mathrm{kN}$ y $F_y = -8\,\mathrm{kN}$ actuando en $P = (4, 2)$ tiene momento
$$
M_O = 4 \cdot (-8) - 2 \cdot 6 = -44\,\mathrm{kN\,m} ,
$$
por lo que tiende a girar el cuerpo en sentido horario alrededor de $O$.
:::

::::teorema{#momento-e-braccio titolo="Momento y brazo de palanca"}
Sea $(P, \vec{F})$ una fuerza de magnitud $F$ y sea $b$ la distancia perpendicular desde el punto de referencia $O$ hasta su recta de acción, denominada **brazo de la fuerza**. Entonces
$$
|M_O| = F\,b ,
$$
y el momento permanece igual si el punto de aplicación se mueve a otro punto en la recta de acción. En particular, para $\vec{F} \neq \vec{0}$, el momento se anula si y solo si la línea de acción pasa a través $O$. El signo puede leerse a partir del diagrama determinando de qué manera la fuerza tiende a girar el cuerpo alrededor de $O$. La fuerza utilizada en la definición de momento tiene magnitud $\sqrt{6^2 + 8^2} = 10\,\mathrm{kN}$, y, por tanto, su línea de acción es una distancia $b = \dfrac{44}{10} = 4{,}4\,\mathrm{m}$ desde el origen. Para una fuerza vertical, el brazo de palanca es la distancia horizontal desde el punto de referencia a la línea de acción. Una carga descendente de $15\,\mathrm{kN}$, aplicada $3\,\mathrm{m}$ a la derecha de $O$, tiene el momento $-15 \cdot 3 = -45\,\mathrm{kN\,m}$.

::struttura{nodi="O,0,0;P,4,2;H,3.52,2.64" forze="4.9 0.8,0.9,-1.2,F" tratteggi="2.8,3.6 5.5,0;0,0 3.52,2.64" etichette="1.55,1.6,b" punti="0,0;4,2;3.52,2.64" titolo="El brazo de momento $b$ es la distancia desde $O$ hasta la línea de acción de $\vec{F}$, medida a lo largo de la perpendicular $OH$"}

:::dimostrazione
Sea $H$ el pie de la perpendicular desde $O$ hasta la línea de acción, y, por tanto, $|\overrightarrow{OH}| = b$. El vector $\overrightarrow{HP}$ es paralelo a $\vec{F}$, por tanto, $\overrightarrow{HP} \times \vec{F} = \vec{0}$ y
$$
\vec{M}_O = \big( \overrightarrow{OH} + \overrightarrow{HP} \big) \times \vec{F} = \overrightarrow{OH} \times \vec{F} .
$$
El vector $\overrightarrow{OH}$ es perpendicular a $\vec{F}$, y, por tanto, la magnitud del producto vectorial es $bF$. La última expresión depende del punto de aplicación solo a través de la línea de acción, que determina $H$. El momento es, por tanto, el mismo en cada punto de esa línea. Finalmente, si $\vec{F} \neq \vec{0}$, el producto $bF$ se anula si y solo si $b = 0$, es decir, si $O$ está en la recta de acción.
:::
::::

## Fuerza resultante, momento resultante y cambio de punto de referencia

:::definizione{#risultante-e-momento-risultante titolo="Fuerza resultante y momento resultante"}
Un **sistema de fuerza** es un conjunto finito de fuerzas $(P_1, \vec{F}_1), \dots, (P_n, \vec{F}_n)$ aplicadas al mismo cuerpo. La **fuerza resultante** es su suma vectorial, y **el momento resultante** alrededor del punto de referencia $O$ es la suma de sus momentos:
$$
\vec{R} = \sum_{i=1}^{n} \vec{F}_i ,
\qquad
\vec{M}_O = \sum_{i=1}^{n} \overrightarrow{OP_i} \times \vec{F}_i .
$$
La fuerza resultante es un vector libre porque depende solamente de los vectores $\vec{F}_i$ y no de sus puntos de aplicación. El momento resultante depende del punto de referencia. En el plano calculamos los tres escalares $R_x = \sum_i F_{x,i}$, $R_y = \sum_i F_{y,i}$ y $M_O$ que aparecen en las ecuaciones de equilibrio discutidas en el capítulo sobre reacciones de apoyo. Considérese una viga horizontal con el punto de referencia en su extremo izquierdo $A$. Una carga descendente de $8\,\mathrm{kN}$ que actúa $2\,\mathrm{m}$ desde $A$ y una fuerza ascendente de $4\,\mathrm{kN}$ que actúa $6\,\mathrm{m}$ desde $A$ da
$$
R_y = -8 + 4 = -4\,\mathrm{kN} ,
\qquad
M_A = 2 \cdot (-8) + 6 \cdot 4 = 8\,\mathrm{kN\,m} .
$$
:::

::::teorema{#cambiamento-di-polo titolo="Cambiar el punto de referencia para los momentos"}
Sea $O$ y $O'$ dos puntos de referencia. Para un sistema de fuerza con el resultado $\vec{R}$, el momento resultante satisface
$$
\vec{M}_{O'} = \vec{M}_O + \overrightarrow{O'O} \times \vec{R} ,
$$
que en el avión se convierte
$$
M_{O'} = M_O + (x_O - x_{O'})\,R_y - (y_O - y_{O'})\,R_x .
$$
Dado $\vec{R}$ y el momento sobre un punto, podemos encontrar el momento sobre cualquier otro punto sin sumar todas las fuerzas de nuevo. Si es $\vec{R} = \vec{0}$, el momento resultante es el mismo en cada punto. Para las dos cargas estructurales de viga usadas en la definición de la resultante, con $R_y = -4\,\mathrm{kN}$ y $M_A = 8\,\mathrm{kN\,m}$, el momento respecto al extremo $B$, situado $6\,\mathrm{m}$ desde $A$, es $M_B = 8 + (0 - 6) \cdot (-4) = 32\,\mathrm{kN\,m}$. El cálculo directo da el mismo valor, $(2 - 6) \cdot (-8) = 32\,\mathrm{kN\,m}$, porque la fuerza en $B$ tiene cero momento respecto a ese punto.

:::dimostrazione
Por cada fuerza, $\overrightarrow{O'P_i} = \overrightarrow{O'O} + \overrightarrow{OP_i}$. Por la propiedad distributiva del producto vectorial,
$$
\begin{aligned}
\vec{M}_{O'} &= \sum_i \big( \overrightarrow{O'O} + \overrightarrow{OP_i} \big) \times \vec{F}_i \\[6pt]
&= \overrightarrow{O'O} \times \sum_i \vec{F}_i + \sum_i \overrightarrow{OP_i} \times \vec{F}_i \\[6pt]
&= \overrightarrow{O'O} \times \vec{R} + \vec{M}_O .
\end{aligned}
$$
La forma plana sigue evaluando el producto vectorial en componentes, con $\overrightarrow{O'O} = (x_O - x_{O'},\; y_O - y_{O'})$.
:::
::::

## Pares

:::definizione{#coppia titolo="Par de fuerzas"}
Un **par** consiste en dos fuerzas $(A, \vec{F})$ y $(B, -\vec{F})$ con líneas de acción paralelas distintas. La distancia $d$ entre las rectas es el **brazo del par**. La fuerza resultante de un par es cero, y, por tanto, el par tiende a girar el cuerpo sin trasladarlo. Dos fuerzas de $5\,\mathrm{kN}$, una hacia abajo y otra hacia arriba, que actúan a lo largo de las líneas verticales $2\,\mathrm{m}$ separadas, forman un par con el brazo $2\,\mathrm{m}$.
:::

::::teorema{#momento-di-una-coppia titolo="Momento de un par"}
El momento de un par es el mismo en cada punto de referencia y está dado por
$$
\vec{M} = \overrightarrow{BA} \times \vec{F} ,
$$
con magnitud $F d$. En el plano es positivo cuando el par tiende a girar el cuerpo en sentido antihorario. Por tanto, un par se describe completamente por su momento y se representa mediante una flecha curva en diagramas. Para estructuras, un **par concentrado** aplicado se indica por $\mathcal{M}$ para distinguirlo del momento $M$ de flexión discutido en el capítulo sobre fuerzas y momentos internos. En un sistema de fuerzas y pares, cada par concentrada contribuye su propio $\mathcal{M}$ al momento resultante sobre cualquier punto y cero a la fuerza resultante. Las dos fuerzas de $5\,\mathrm{kN}$ en la definición, con la fuerza hacia abajo a la izquierda y la fuerza hacia arriba a la derecha, forman un par de momentos $\mathcal{M} = 5 \cdot 2 = 10\,\mathrm{kN\,m}$, en sentido antihorario.

::struttura{nodi="A,0,0;B,2,0" forze="A,0,-1,F;B,0,1,F" coppie="1 0.6,1,ℳ" quote="A,B,d = 2 m,1.4" tratteggi="0,-1.2 0,1.4;2,-1.2 2,1.4" punti="0,0;2,0" titolo="Un par con el brazo $d$ tiene cero fuerza resultante y el momento $\mathcal{M} = F d$ sobre cada punto"}

:::dimostrazione
La fuerza resultante del par es $\vec{F} - \vec{F} = \vec{0}$, y, por tanto, la fórmula de cambio de punto de referencia da el mismo momento en cada punto. Por tanto, tomamos unos momentos como $B$. La fuerza $-\vec{F}$ en $B$ tiene un momento cero, y la fuerza $\vec{F}$ tiene un momento $\overrightarrow{BA} \times \vec{F}$. Por la fórmula momento-brazo, la magnitud de este momento es $F$ veces la distancia de $B$ a la línea de acción de $\vec{F}$, dando $F d$.
:::
::::

## Sistemas equivalentes y traslado de una fuerza

:::definizione{#sistemi-equivalenti titolo="Sistemas de fuerzas equivalentes"}
Dos sistemas de fuerzas y pares que actúan sobre el mismo cuerpo rígido son **equivalentes** si tienen la misma fuerza resultante y el mismo momento resultante respecto a un punto $O$:
$$
\begin{cases}
\vec{R}' = \vec{R} \\[4pt]
\vec{M}'_O = \vec{M}_O
\end{cases}
$$
En el plano, estas condiciones dan tres igualdades escalares, $R'_x = R_x$, $R'_y = R_y$ y $M'_O = M_O$. Las fuerzas entran en las ecuaciones de equilibrio de un cuerpo rígido solo a través de $\vec{R}$ y $\vec{M}_O$, como se discute en el capítulo sobre equilibrio estático. Por tanto, dos sistemas equivalentes producen las mismas reacciones de apoyo, y, por tanto, un sistema complicado puede ser reemplazado por un sistema equivalente más simple. Dos cargas descendentes de $10\,\mathrm{kN}$ que actúan $1\,\mathrm{m}$ y $5\,\mathrm{m}$ desde el extremo $A$ de una viga son equivalentes a una carga descendente de $20\,\mathrm{kN}$ que actúan $3\,\mathrm{m}$ desde $A$ porque en ambos casos $R_y = -20\,\mathrm{kN}$ y $M_A = -60\,\mathrm{kN\,m}$.
:::

::::teorema{#equivalenza-rispetto-a-ogni-polo titolo="Equivalencia respecto a cualquier punto"}
Si dos sistemas tienen la misma fuerza resultante y el mismo momento respecto a un punto $O$, tienen el mismo momento respecto a cada punto $O'$. La equivalencia es, por tanto, independiente del punto utilizado para comprobarlo. Podemos elegir un punto que simplifique el cálculo, como el punto de aplicación de una de las fuerzas.

:::dimostrazione
La aplicación de la fórmula de cambio de punto de referencia a ambos sistemas y el uso de $\vec{R}' = \vec{R}$ y $\vec{M}'_O = \vec{M}_O$ da
$$
\vec{M}'_{O'} = \vec{M}'_O + \overrightarrow{O'O} \times \vec{R}' = \vec{M}_O + \overrightarrow{O'O} \times \vec{R} = \vec{M}_{O'} .
$$
:::
::::

::::teorema{#scorrimento-e-trasporto titolo="Deslizar una fuerza y moverla a una línea paralela"}
Sea $(P, \vec{F})$ una fuerza que actúe sobre un cuerpo rígido.

- **Deslizando una fuerza**: por cada punto $P'$ en la recta de acción, la fuerza $(P', \vec{F})$ es equivalente a $(P, \vec{F})$.
- **Mover una fuerza a una línea paralela**: para cada punto $Q$, la fuerza $(P, \vec{F})$ es equivalente a un sistema que consiste en la fuerza $(Q, \vec{F})$ y un par con el momento
$$
\mathcal{M}_t = \overrightarrow{QP} \times \vec{F} ,
$$
Llamado el **par de transferencia**. Su momento es el de la fuerza original sobre su nuevo punto de aplicación $Q$.

Esta operación mueve fuerzas a un punto elegido, tal como un nudo de pórtico o el empotramiento de un voladizo. Una fuerza hacia abajo de $6\,\mathrm{kN}$ aplicada en $P$, una distancia $2\,\mathrm{m}$ a la derecha de $Q$, es equivalente a la misma fuerza aplicada en $Q$ junto con el par $\mathcal{M}_t = 2 \cdot (-6) = -12\,\mathrm{kN\,m}$ en sentido horario.

::struttura{nodi="Q,0,0;P,2,0" aste="Q-P" forze="P,0,-1,F" quote="Q,P,2 m" titolo="La fuerza $F = 6\,\mathrm{kN}$ aplicada en $P$"}

::struttura{nodi="Q,0,0;P,2,0" aste="Q-P" forze="Q,0,-1,F" coppie="Q,-1,ℳ_t" quote="Q,P,2 m" titolo="El sistema equivalente en $Q$ consiste en la misma fuerza y el par $\mathcal{M}_t = -12\,\mathrm{kN\,m}$ de transferencia"}

:::dimostrazione
En ambos casos la fuerza resultante es $\vec{F}$. Cuando la fuerza se desliza a lo largo de su línea de acción, su momento respecto a cada punto se mantiene igual por la fórmula momento-brazo. Para un cambio paralelo, compare momentos respecto a $Q$. La fuerza original tiene el momento $\overrightarrow{QP} \times \vec{F}$. En el nuevo sistema, la fuerza que actúa en $Q$ tiene cero momentos y el par tiene un momento $\mathcal{M}_t = \overrightarrow{QP} \times \vec{F}$. Los dos sistemas tienen por tanto, la misma fuerza resultante y el mismo momento respecto a $Q$, y, por tanto, son equivalentes.
:::
::::

:::osservazione{#da-forza-e-coppia-a-una-forza titolo="Sustitución de una fuerza y un par por una sola fuerza"}
El desplazamiento paralelo también se puede invertir. Una fuerza $(Q, \vec{F})$ con $\vec{F} \neq \vec{0}$ y un par de momentos $\mathcal{M}$ son equivalentes a la fuerza única $\vec{F}$ desplazada paralelamente a sí misma una distancia $d = \dfrac{|\mathcal{M}|}{F}$, al lado para el cual el momento de $\vec{F}$ respecto a $Q$ tiene el signo de $\mathcal{M}$. Una fuerza descendente de $6\,\mathrm{kN}$ que actúa en $Q$ y un par de $-12\,\mathrm{kN\,m}$ son por tanto equivalentes a una fuerza de $6\,\mathrm{kN}$ aplicada $2\,\mathrm{m}$ a la derecha de $Q$, donde una carga descendente produce un momento en sentido horario respecto a $Q$.
:::

## Reducción de un sistema plano de fuerzas

Deslizar una fuerza a lo largo de su línea de acción y moverla a una línea paralela permite que cualquier sistema plano sea reemplazado por un sistema equivalente que consiste en como máximo una sola fuerza o una soel par.

::::teorema{#riduzione-sistema-piano titolo="Reducción de un sistema plano de fuerzas"}
Considérese un sistema plano de fuerzas y pares con la fuerza resultante $\vec{R} = (R_x, R_y)$ y el momento $M_O$ alrededor del origen $O$.

- Si $\vec{R} \neq \vec{0}$, el sistema es equivalente a la fuerza única $\vec{R}$ aplicada en cualquier punto de la línea con la ecuación
$$
x\,R_y - y\,R_x = M_O ,
$$
que es paralelo a $\vec{R}$ y se llama la **línea de acción de la resultante**. Su distancia desde el $O$ es $\dfrac{|M_O|}{R}$.
- Si es $\vec{R} = \vec{0}$ y $M_O \neq 0$, el sistema es equivalente a un par de momentos $M_O$.
- Si es $\vec{R} = \vec{0}$ y $M_O = 0$, el sistema es equivalente al sistema cero.

Para cargas verticales sobre una viga horizontal, $R_x = 0$. Si es $R_y \neq 0$, la línea de acción de la resultante es vertical y tiene una coordenada horizontal $x = \dfrac{M_O}{R_y}$.

:::dimostrazione
En el primer caso, se busca un punto $(x, y)$ en el que la fuerza $\vec{R}$ tenga el momento $M_O$ respecto a $O$. El momento de $\vec{R}$ aplicado en $(x, y)$ es $x R_y - y R_x$, y, por tanto, los puntos deseados satisfacen $x R_y - y R_x = M_O$. Dado que $\vec{R} \neq \vec{0}$, los coeficientes $R_y$ y $-R_x$ no pueden se anular, y la ecuación representa una línea. El vector $(R_x, R_y)$ satisface la ecuación homogénea $x R_y - y R_x = 0$ y es por tanto paralelo a la línea. La fuerza $\vec{R}$ que actúa sobre esta línea tiene el mismo resultado y momento $O$ que el sistema original, y, por tanto, los dos son equivalentes. La fórmula del momento-brazo da la distancia de $O$ a la línea como $\dfrac{|M_O|}{R}$. En el segundo caso, un par de momentos $M_O$ tiene fuerza resultante cero y, por el teorema en pares momentos, el momento $M_O$ sobre cada punto. Por tanto, es equivalente al sistema. En el tercer caso, tanto el resultado como el momento se anulan, como lo hacen para el sistema cero.
:::
::::

::::teorema{#teorema-di-varignon titolo="El teorema de Varignon"}
Sea $(P_1, \vec{F}_1), \dots, (P_n, \vec{F}_n)$ una fuerza cuyas líneas de acción pasen todas por un punto $K$, y sea $\vec{R}$ su resultante. Para cada punto de referencia $O$,
$$
\overrightarrow{OK} \times \vec{R} = \sum_{i=1}^{n} \overrightarrow{OP_i} \times \vec{F}_i ,
$$
es decir, el momento de la resultante que actúa en $K$ es igual a la suma de los momentos de las fuerzas individuales, y el sistema es equivalente a su resultante que actúa en $K$. Una aplicación común es resolver una fuerza en los componentes $F_x$ y $F_y$ en su punto de aplicación. El momento de la fuerza es entonces igual a la suma de los momentos de las dos componentes, cada uno calculado con su propio brazo de palanca. Para la fuerza con $F_x = 6\,\mathrm{kN}$ y $F_y = -8\,\mathrm{kN}$ aplicada en $P = (4, 2)$, la componente vertical tiene el brazo $4\,\mathrm{m}$ y el momento $-32\,\mathrm{kN\,m}$, y la componente horizontal tiene el brazo $2\,\mathrm{m}$ y el momento $-12\,\mathrm{kN\,m}$. Su suma es el momento $-44\,\mathrm{kN\,m}$ ya encontrado del producto vectorial.

:::dimostrazione
Cada fuerza $\vec{F}_i$ puede deslizarse hasta el punto $K$ en su línea de acción sin cambiar su momento, y, por tanto, $\overrightarrow{OP_i} \times \vec{F}_i = \overrightarrow{OK} \times \vec{F}_i$. Sumar más de $i$ y usar la distributividad da $\sum_i \overrightarrow{OK} \times \vec{F}_i = \overrightarrow{OK} \times \vec{R}$.
:::
::::

:::esempio{titolo="Dos fuerzas y un par sobre una placa"}
Una placa lleva una fuerza hacia abajo $F_1 = 10\,\mathrm{kN}$ en $(2, 0)$, una fuerza hacia la derecha $F_2 = 6\,\mathrm{kN}$ en $(0, 3)$ y un par antihorario $\mathcal{M} = 8\,\mathrm{kN\,m}$. Las coordenadas están en metros. La fuerza resultante y su momento sobre el origen son
$$
R_x = 6\,\mathrm{kN} ,
\qquad
R_y = -10\,\mathrm{kN} ,
\qquad
M_O = 2 \cdot (-10) - 3 \cdot 6 + 8 = -30\,\mathrm{kN\,m} .
$$
La línea de acción de la resultante tiene la ecuación $-10x - 6y = -30$, o $5x + 3y = 15$, y corta los ejes en $(3, 0)$ y $(0, 5)$. Sin el par el momento sería $-38\,\mathrm{kN\,m}$ y la línea de acción sería $5x + 3y = 19$, pasando por $K = (2, 3)$ donde las líneas de acción de $F_1$ y $F_2$ se encuentran, como lo requiere **el teorema de Varignon**. La adición del par desplaza esta línea paralela a sí misma una distancia $\dfrac{8}{\sqrt{6^2 + 10^2}} = 0{,}69\,\mathrm{m}$.

::struttura{poligoni="0,0 4,0 4,3 0,3" nodi="O,0,0;K,2,3" forze="2 -1.25,0,-1.25,F_1;0 3,1.2,0,F_2" coppie="3 1.5,1,ℳ" tratteggi="2,-1.4 2,4.2;-1.4,3 4.6,3;-0.6,6 4.2,-2" reazioni="3 0,0.75,-1.25,R" punti="2,3;3,0" titolo="Las fuerzas $F_1$ y $F_2$, el par $\mathcal{M}$ y, en el segundo color, el resultante en la línea $5x + 3y = 15$"}

:::

## Fuerzas paralelas

::::teorema{#centro-forze-parallele titolo="Centro de fuerzas paralelas"}
Consideremos las fuerzas paralelas $\vec{F}_i = F_i\,\hat{u}$ aplicadas en los puntos $P_i = (x_i, y_i)$, donde $\hat{u}$ es un vector unitario común y $F_i$ es un escalar con signo, positivo cuando la fuerza apunta en la dirección $\hat{u}$. Si $\sum_i F_i \neq 0$, el sistema es equivalente a su resultante $\big( \sum_i F_i \big)\,\hat{u}$ que actúa en el **centro de fuerzas paralelas** $C$, cuyas coordenadas son
$$
x_C = \frac{\sum_i F_i\,x_i}{\sum_i F_i} ,
\qquad
y_C = \frac{\sum_i F_i\,y_i}{\sum_i F_i} .
$$
El punto $C$ depende de las magnitudes y puntos de aplicación, independientemente de la dirección $\hat{u}$. Si todas las fuerzas giran en el mismo ángulo alrededor de sus puntos de aplicación, la línea de acción de la resultante gira alrededor de $C$. Tres cargas verticales descendentes de $10$, $20$ y $30\,\mathrm{kN}$ que actúan $1$, $4$ y $6\,\mathrm{m}$ desde el extremo $A$ de una viga tienen una resultante descendente de $60\,\mathrm{kN}$ cuya línea de acción pasa a través de la viga
$$
x_C = \frac{10 \cdot 1 + 20 \cdot 4 + 30 \cdot 6}{60} = 4{,}5\,\mathrm{m} .
$$
El mismo cálculo da el centro de gravedad de un cuerpo como el centro de los pesos de sus partes, y la línea de acción de la resultante de una carga distribuida. Para los centroides, véase el capítulo sobre propiedades geométricas de las áreas.

::struttura{nodi="A,0,0;B,7,0;C,4.5,0" aste="A-B" forze="1 0,0,-0.6,10 kN;4 0,0,-1.2,20 kN;6 0,0,-1.8,30 kN" reazioni="4.5 -1.9,0,-1.6,60 kN" quote="A,4.5 0,4.5 m,2.4" punti="4.5,0" titolo="Tres cargas paralelas y, en el segundo color, su resultante actuando en el centro $C$"}

:::dimostrazione
La fuerza resultante es $\sum_i F_i\,\hat{u}$. Establecer $R = \sum_i F_i$ y dejar $C$ ser el punto que satisface $\overrightarrow{OC} = \dfrac{1}{R}\sum_i F_i\,\overrightarrow{OP_i}$, con las coordenadas dadas en la declaración. Por distributividad del producto vectorial, el momento sobre el origen $O$ es
$$
\begin{aligned}
\vec{M}_O &= \sum_i \overrightarrow{OP_i} \times F_i\,\hat{u} = \Big( \sum_i F_i\,\overrightarrow{OP_i} \Big) \times \hat{u} \\[6pt]
&= R\,\overrightarrow{OC} \times \hat{u} = \overrightarrow{OC} \times R\,\hat{u} .
\end{aligned}
$$
La acción resultante en $C$ tiene por tanto, el mismo momento respecto a $O$ que el sistema y es equivalente a él. La definición de $C$ no implica $\hat{u}$, y, por tanto, el punto es independiente de la dirección de las fuerzas.
:::
::::

:::osservazione{#forze-parallele-a-risultante-nulla titolo="Fuerzas paralelas de resultante nula"}
Si $\sum_i F_i = 0$, las fórmulas para el centro son indefinidas porque el denominador se anula. La fuerza resultante es entonces cero y, por el teorema de reducción para sistemas planos, el sistema es equivalente a un par o al sistema cero. El ejemplo más simple es un par que consiste en dos fuerzas paralelas opuestas que actúan sobre líneas distintas.
:::

## Sistemas de fuerzas en equilibrio

:::definizione{#sistema-equilibrato titolo="Sistema de fuerzas en equilibrio"}
Un sistema de fuerzas y pares está **en equilibrio** si es equivalente al sistema cero, es decir, si
$$
\begin{cases}
\vec{R} = \vec{0} \\[4pt]
\vec{M}_O = \vec{0}
\end{cases}
$$
para un punto $O$ y, por tanto, por la fórmula de cambio de punto de referencia, para cada punto. En el plano las condiciones son las tres ecuaciones escalares $R_x = 0$, $R_y = 0$ y $M_O = 0$. Un cuerpo rígido inicialmente en reposo permanece en equilibrio si y solo si el sistema de todas las fuerzas que actúan sobre él, incluidas las reacciones de apoyo, está en equilibrio. Este es el contenido de las ecuaciones de equilibrio discutidas en el capítulo sobre reacciones de apoyo. Dos fuerzas están en equilibrio si y solo si son opuestas y comparten una línea de acción. De hecho, $\vec{R} = \vec{0}$ requiere que sean opuestos. Entonces forman un par o se encuentran en la misma línea, y el momento se anula solo en este último caso.
:::

::::teorema{#tre-forze-in-equilibrio titolo="Tres fuerzas en equilibrio"}
Consideremos tres fuerzas coplanares distintas de cero en equilibrio, con las líneas de acción de dos fuerzas que se encuentran en $K$. La tercera línea de acción también debe pasar por $K$. Este teorema determina la dirección de una fuerza aplicada en un punto conocido cuando se conocen las líneas de acción de las otras dos fuerzas. Por ejemplo, una carga descendente de $12\,\mathrm{kN}$ que actúa en $(2, 0)$, una fuerza aplicada en $B = (6, 0)$ a lo largo de una línea inclinada en $45^\circ$, $y = 6 - x$, y una fuerza aplicada en $A = (0, 0)$ pueden estar en equilibrio solo si la fuerza en $A$ actúa a lo largo de la línea de unión $A$ y $K = (2, 4)$. Las ecuaciones $R_x = 0$ y $R_y = 0$ dan entonces $8{,}94\,\mathrm{kN}$ para la fuerza en $A$ y $5{,}66\,\mathrm{kN}$ para la fuerza en $B$.

:::dimostrazione
El sistema está en equilibrio, y, por tanto, su momento respecto al $K$ se anula. Las dos primeras fuerzas tienen un momento cero alrededor de $K$ porque sus líneas de acción pasan a través de $K$. La tercera fuerza debe tener también un momento cero respecto a $K$. Dado que no es cero, la fórmula momento-brazo requiere que su línea de acción pase a través de $K$.
:::
::::

## Cargas distribuidas

:::definizione{#carico-distribuito titolo="Carga distribuida"}
Una **carga distribuida** es una fuerza que se extiende continuamente a lo largo de parte de una viga. Su intensidad $q(x)$ es la fuerza por unidad de longitud, medida en $\mathrm{kN/m}$ y tomada como positiva hacia abajo. Un segmento de longitud $dx$ en la coordenada $x$ lleva por tanto, la fuerza vertical $q(x)\,dx$. El **diagrama de carga** es la región entre el eje de la viga y el gráfico de $q$. El peso propio de una viga homogénea es una carga uniforme, mientras que la presión del agua sobre una pared aumenta linealmente con la profundidad y produce una carga triangular. Una carga distribuida consiste en infinitas fuerzas paralelas. Su resultante se sigue de la fórmula del centro de fuerzas paralelas reemplazando sumas por integrales.
:::

:::richiamo{titolo="Integral definida"}
Para una función continua $f$ en $[a, b]$, la integral $\displaystyle\int_a^b f(x)\,dx$ es el límite de las sumas $\sum_k f(x_k)\,\Delta x_k$ ya que la anchura máxima de los intervalos $\Delta x_k$ tiende a cero. Para $f \geq 0$, es el área entre el gráfico y el eje $x$. Si $F$ es una antiderivada de $f$, entonces $\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$. Vea el capítulo sobre cálculo integral en Análisis Matemático 1.
:::

::::teorema{#risultante-carico-distribuito titolo="Resultante de una carga distribuida"}
Sea $q(x) \geq 0$ una carga continua o a trozos continua sobre el intervalo $a \leq x \leq b$ de una viga horizontal. Es equivalente a una fuerza vertical descendente de magnitud
$$
Q = \int_a^b q(x)\,dx ,
$$
igual al área del diagrama de carga, con una línea vertical de acción en coordenadas horizontales
$$
x_Q = \frac{1}{Q}\int_a^b x\,q(x)\,dx ,
$$
que es la coordenada horizontal del centroide del diagrama de carga. Las cargas distribuidas pueden entrar en las ecuaciones de equilibrio como fuerzas concentradas a través de sus resultantes.

:::dimostrazione
Dividir $[a, b]$ en intervalos de anchura $\Delta x_k$ y reemplace la carga en cada intervalo por una fuerza $q(x_k)\,\Delta x_k$ que actúe en un punto $x_k$ en ese intervalo. Las fuerzas son verticales, y, por tanto, la fórmula del centro de fuerzas paralelas da una resultante de $\sum_k q(x_k)\,\Delta x_k$ con su línea de acción en la coordenada horizontal
$$
\frac{\sum_k x_k\,q(x_k)\,\Delta x_k}{\sum_k q(x_k)\,\Delta x_k} .
$$
Como los anchos de intervalo tienden a cero, las dos sumas convergen a las integrales en la sentencia. En el diagrama de carga, una tira de anchura $dx$ y altura $q(x)$ tiene área $q(x)\,dx$ y centroide en la coordenada horizontal $x$. Por tanto, $\displaystyle\int_a^b x\,q(x)\,dx$ es el primer momento del diagrama de carga alrededor del eje $y$, y $x_Q$ es la coordenada horizontal de su centroide, como se discute en el capítulo sobre propiedades geométricas de áreas.
:::
::::

::::teorema{#carichi-notevoli titolo="Cargas uniformes, triangulares y trapezoidales"}
Sea $L$ la longitud del segmento cargado y se mida $x$ desde su extremo izquierdo.

- Carga **uniforme** $q$: $Q = qL$, con $x_Q = \dfrac{L}{2}$.
- Carga **triangular**, cero en el extremo izquierdo e igual a $q_0$ en el extremo derecho: $Q = \dfrac{q_0 L}{2}$, con $x_Q = \dfrac{2L}{3}$, un tercio de la longitud del segmento desde el extremo que lleva la carga máxima.
- Carga **trapezoidal**, igual a $q_1$ en el extremo izquierdo y $q_2$ en el extremo derecho:
$$
Q = \frac{(q_1 + q_2)\,L}{2} ,
\qquad
x_Q = \frac{(q_1 + 2q_2)\,L}{3\,(q_1 + q_2)} .
$$

Una carga trapezoidal también puede dividirse en una carga uniforme $q_1$ y una carga triangular que varía de $0$ a $q_2 - q_1$. Sus resultados pueden usarse por separado. Con $q_1 = 2\,\mathrm{kN/m}$, $q_2 = 8\,\mathrm{kN/m}$ y $L = 6\,\mathrm{m}$, la parte uniforme contribuye $12\,\mathrm{kN}$ en $3\,\mathrm{m}$ y la parte triangular contribuye $18\,\mathrm{kN}$ en $4\,\mathrm{m}$. La fórmula da $Q = 30\,\mathrm{kN}$ con
$$
x_Q = \frac{(2 + 16) \cdot 6}{3 \cdot 10} = 3{,}6\,\mathrm{m} ,
$$
que es el centro de las dos fuerzas componentes, $\dfrac{12 \cdot 3 + 18 \cdot 4}{30} = 3{,}6\,\mathrm{m}$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" carichi="A,B,0,1.2,q_0" reazioni="4 1.35,0,-1.3,Q" quote="A,4 0,4 m,0.9;4 0,B,2 m,0.9" riferimento=0 titolo="Carga triangular en $L = 6\,\mathrm{m}$ con $Q = \dfrac{q_0 L}{2}$ resultante actuando $4\,\mathrm{m}$ desde el extremo descargado"}

::struttura{nodi="A,0,0;B,6,0" aste="A-B" carichi="A,B,0.3,1.2,q" reazioni="3.6 1.35,0,-1.3,Q" quote="A,3.6 0,3.6 m,0.9" riferimento=0 titolo="Carga trapezoidal que varía de $2$ a $8\,\mathrm{kN/m}$ sobre $6\,\mathrm{m}$, con el resultado $Q = 30\,\mathrm{kN}$ actuando $3{,}6\,\mathrm{m}$ desde $A$"}

:::dimostrazione
La carga trapezoidal es $q(x) = q_1 + (q_2 - q_1)\,\dfrac{x}{L}$. Incluye los otros dos casos para $q_1 = q_2 = q$ y para $q_1 = 0$, $q_2 = q_0$. La aplicación de la fórmula resultante de la carga distribuida da
$$
Q = \int_0^L \Big( q_1 + (q_2 - q_1)\,\frac{x}{L} \Big)\,dx = q_1 L + (q_2 - q_1)\,\frac{L}{2} = \frac{(q_1 + q_2)\,L}{2} ,
$$
$$
\int_0^L x\,q(x)\,dx = q_1\,\frac{L^2}{2} + (q_2 - q_1)\,\frac{L^2}{3} = \frac{(q_1 + 2q_2)\,L^2}{6} ,
$$
y dividiendo la segunda integral por $Q$ da $x_Q$. El ajuste $q_1 = q_2$ da $x_Q = \dfrac{L}{2}$. El ajuste $q_1 = 0$ da $Q = \dfrac{q_2 L}{2}$ y $x_Q = \dfrac{2L}{3}$.
:::
::::

:::osservazione{#carichi-su-asta-inclinata titolo="Cargas sobre una barra inclinada"}
Para una barra inclinada de longitud $\ell$ y una proyección horizontal $a$, se puede especificar una carga vertical uniforme de dos maneras. El autopeso se da por unidad de longitud de barra, $q_s$, y tiene como resultado $q_s\,\ell$. Se da una carga de nieve por unidad de longitud de proyección horizontal, $q$, y tiene como resultado $q\,a$. En ambos casos, el resultado es vertical y pasa por el punto medio de la barra. Para una barra $5\,\mathrm{m}$ larga con una proyección horizontal de $4\,\mathrm{m}$, un auto-peso de $2\,\mathrm{kN/m}$ tiene el resultado $10\,\mathrm{kN}$, mientras que una carga de nieve de $2\,\mathrm{kN/m}$ tiene el resultado $8\,\mathrm{kN}$. Una carga uniforme $p$ perpendicular a la barra, tal como la presión del viento, tiene el resultado $p\,\ell$ perpendicular a la barra y se aplica en su punto medio.

::struttura{nodi="A,0,0;B,4,3" aste="A-B" carichi="A,B,0.6,0.6,q_s" reazioni="2 1.5,0,-1.3,q_s ℓ" quote="A,4 0,a = 4 m,0.5;A,B,ℓ = 5 m,-0.9" titolo="El peso propio $q_s$ a lo largo de un miembro inclinado tiene un resultado vertical $q_s\,\ell$ a través de su punto medio"}

:::

:::attenzione
La sustitución de una carga por su resultante conserva las reacciones de apoyo, pero cambia las fuerzas internas y los momentos en la viga. Considérese una viga simplemente apoyada de la luz $4\,\mathrm{m}$ que lleva $q = 5\,\mathrm{kN/m}$ sobre la luz entera o su resultante de $20\,\mathrm{kN}$ en la mitad de la luz. Las reacciones de apoyo son $10\,\mathrm{kN}$ en ambos casos. El momento flector del intervalo medio es $10\,\mathrm{kN\,m}$ bajo la carga distribuida y $20\,\mathrm{kN\,m}$ bajo la fuerza concentrada. Por tanto, una carga puede ser reemplazada por su resultante en las ecuaciones de equilibrio de un cuerpo, o de una parte de ese cuerpo, que contiene todo el segmento cargado. Si un cuerpo libre contiene solo una parte del segmento cargado, utilice el resultado de esa parte, como se discute en el capítulo sobre fuerzas y momentos internos.
:::
