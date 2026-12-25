---
titolo: "Principio del trabajo virtual"
sommario: "Expresión del equilibrio de un sistema de sólidos rígidos mediante el trabajo de las cargas en desplazamientos compatibles con los vínculos. Aplicación al cálculo de una reacción de apoyo, del momento flector, el esfuerzo cortante o el esfuerzo axil en una sección, o de la carga que equilibra un mecanismo."
---

## Desplazamientos virtuales

Las ecuaciones de equilibrio usan fuerzas y usualmente involucran varias reacciones desconocidas juntas. El principio del trabajo virtual expresa la misma condición de equilibrio a través del trabajo de las cargas durante los desplazamientos imaginarios de la estructura. Un desplazamiento adecuado aísla un único desconocido.

:::richiamo{titolo="Desplazamientos infinitesimales de un sólido rígido plano"}
Supuestos: un cuerpo rígido en el plano que experimenta un desplazamiento infinitesimal especificado por el desplazamiento $(u_O, v_O)$ de un punto $O$ y la rotación $\varphi$, positivo en sentido antihorario.

Resultado: el desplazamiento del punto $P = (x, y)$ es
$$
u = u_O - \varphi\,(y - y_O) ,
\qquad
v = v_O + \varphi\,(x - x_O) ;
$$
y si $\varphi \neq 0$ hay un punto estacionario único, el centro de rotación $C = (x_C, y_C)$, con $u = -\varphi\,(y - y_C)$ y $v = \varphi\,(x - x_C)$. Véase el capítulo sobre cinemática de cuerpo rígido plano.
:::

:::definizione{#spostamento-virtuale titolo="Desplazamiento virtual"}
Considerar una estructura compuesta de cuerpos rígidos. Un **desplazamiento virtual** consiste en un desplazamiento rígido infinitesimal de cada cuerpo que satisface todas las restricciones. El símbolo es $\delta$: $\delta u$ y $\delta v$ denotan los componentes de desplazamiento horizontal y vertical de un punto, y $\delta\varphi$ denota la rotación de un cuerpo. Un desplazamiento que satisfaga las restricciones es **compatible**. Un apoyo articulado fijo permanece estacionario, un apoyo móvil se mueve paralelo a su superficie de contacto, un empotramiento evita tanto el desplazamiento como la rotación en su punto, y una rótula interna tiene el mismo desplazamiento en cada uno de los dos cuerpos que une.

El desplazamiento se imagina con las cargas mantenidas fijas a sus valores actuales y se utiliza solo para expresar una condición de equilibrio. Una estructura isostática admite solo el desplazamiento virtual cero. La eliminación de una restricción escalar de una estructura isostática produce un mecanismo con un grado de libertad. Todos sus desplazamientos virtuales son múltiplos de un solo desplazamiento.
:::

:::esempio{titolo="Viga con dos apoyos móviles"}
La viga mostrada tiene un apoyo móvil en $A = (0, 0)$ que se mueve a lo largo de una superficie horizontal y un apoyo móvil en $B = (6, 0)$ que se mueve a lo largo de una superficie inclinada en $45^\circ$. Tiene tres grados de libertad antes de que se apliquen las dos restricciones escalares, dejando un grado de libertad. El desplazamiento de $A$ es horizontal, y, por tanto, el centro $C$ está en la vertical que pasa por $A$. El desplazamiento de $B$ es paralelo a la superficie inclinada, y, por tanto, $C$ también se encuentra en la normal a esa superficie a través de $B$. Estas líneas se intersectan en $C = (0, 6)$, y cada desplazamiento virtual es una rotación $\delta\varphi$ alrededor de este punto: $\delta u_A = 6\,\delta\varphi$, $\delta v_A = 0$ y $B$ se mueve $(6\,\delta\varphi, 6\,\delta\varphi)$ veces en paralelo a la superficie.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,carrello;B,carrello,315" tratteggi="0,0 0,6 6,0;0.72,0 6.72,0.72" punti="0,6,C,centro" titolo="Las normales a las dos superficies de apoyo deslizantes se encuentran en el centro de rotación $C$. La línea discontinua muestra la configuración desplazada con el desplazamiento exagerado"}

:::

:::attenzione
Los desplazamientos virtuales son infinitesimales. Un punto que gira alrededor del centro se mueve perpendicular al radio, y su desplazamiento se mide en esa tangente en lugar de a lo largo del arco circular. Para la viga $AB$ que gira a través de $\delta\varphi$ respecto a $A = (0, 0)$, el punto $B = (6, 0)$ tiene $\delta u_B = 0$ y $\delta v_B = 6\,\delta\varphi$. Una rotación finita de $10^\circ$ también se movería $B$ horizontalmente por $6\,(1 - \cos 10^\circ) \approx 0{,}09\,\mathrm{m}$. Ese término es de segundo orden en el ángulo y no entra en el trabajo virtual.
:::

## Trabajo virtual de fuerzas y pares

Durante un desplazamiento virtual cada carga trabaja, calculada de la misma manera que el trabajo de una fuerza constante sobre un pequeño desplazamiento.

:::definizione{#lavoro-virtuale titolo="Trabajo virtual"}
El **trabajo virtual** de una fuerza $\vec{F} = (F_x, F_y)$ aplicada en $P$ durante el desplazamiento virtual $(\delta u_P, \delta v_P)$ de $P$ es
$$
\delta L = F_x\,\delta u_P + F_y\,\delta v_P .
$$
El trabajo virtual de un par $\mathcal{M}$ sobre un cuerpo que gira a través de $\delta\varphi$ es $\delta L = \mathcal{M}\,\delta\varphi$, con $\mathcal{M}$ y $\delta\varphi$ positivos en sentido antihorario. El trabajo es positivo cuando la fuerza y el desplazamiento de su punto actúan en la misma dirección. Una fuerza descendente de $10\,\mathrm{kN}$, con $F_y = -10\,\mathrm{kN}$, aplicada en un punto con $\delta v = -3\,\mathrm{m} \cdot \delta\varphi$ funciona $\delta L = (-10) \cdot (-3\,\delta\varphi) = 30\,\mathrm{kN\,m} \cdot \delta\varphi$ porque el punto se mueve hacia abajo en la dirección de la fuerza cuando $\delta\varphi > 0$.
:::

::::teorema{#lavoro-corpo-rigido titolo="Trabajo virtual sobre un sólido rígido"}
Un sistema de fuerzas y pares que actúan sobre un cuerpo rígido tiene el momento resultante $(R_x, R_y)$ y la resultante $M_O$ alrededor del punto $O$. Durante el desplazamiento rígido $(\delta u_O, \delta v_O, \delta\varphi)$, su trabajo virtual total es
$$
\delta L = R_x\,\delta u_O + R_y\,\delta v_O + M_O\,\delta\varphi .
$$
En particular, si el cuerpo gira alrededor del centro $C$, entonces $\delta L = M_C\,\delta\varphi$: el trabajo de todas las cargas es igual a su momento alrededor del centro multiplicado por la rotación. Esta es la forma utilizada en los cálculos. Para una viga que gira alrededor de $A$, una fuerza descendente de $12\,\mathrm{kN}$ que actúa $8\,\mathrm{m}$ desde $A$ tiene el momento $M_A = -96\,\mathrm{kN\,m}$ y hace el trabajo $-96\,\mathrm{kN\,m} \cdot \delta\varphi$.

:::dimostrazione
Suma el trabajo de las fuerzas $\vec{F}_i$ aplicadas en $(x_i, y_i)$ y de los pares $\mathcal{M}_k$, usando las fórmulas de desplazamiento de cuerpo rígido:
$$
\begin{aligned}
\delta L &= \sum_i \big[ F_{x,i}\,\big(\delta u_O - \delta\varphi\,(y_i - y_O)\big) + F_{y,i}\,\big(\delta v_O + \delta\varphi\,(x_i - x_O)\big) \big] + \sum_k \mathcal{M}_k\,\delta\varphi \\[6pt]
&= \Big( \sum_i F_{x,i} \Big) \delta u_O + \Big( \sum_i F_{y,i} \Big) \delta v_O + \Big[ \sum_i \big( (x_i - x_O)\,F_{y,i} - (y_i - y_O)\,F_{x,i} \big) + \sum_k \mathcal{M}_k \Big] \delta\varphi .
\end{aligned}
$$
Los dos primeros coeficientes son los componentes de la resultante. El tercero es el momento resultante alrededor de $O$ porque $(x_i - x_O)\,F_{y,i} - (y_i - y_O)\,F_{x,i}$ es el momento de $\vec{F}_i$ respecto a $O$, positivo en sentido antihorario. Si $O = C$ es el centro de rotación, entonces $\delta u_C = \delta v_C = 0$, dejando $\delta L = M_C\,\delta\varphi$.
:::
::::

:::osservazione{#lavoro-carico-distribuito titolo="Trabajo de una carga distribuida"}
Una carga vertical $q(x)$, positiva hacia abajo y aplicada a lo largo de parte de un solo cuerpo rígido, funciona
$$
\delta L = -\int q(x)\,\delta v(x)\,dx .
$$
En ese cuerpo $\delta v(x) = \delta\varphi\,(x - x_C)$ hay una función lineal, y, por tanto, la integral es igual a $-Q\,\delta v(x_Q)$, donde $Q$ es la resultante de la carga distribuida y $x_Q$ es la coordenada horizontal del centroide de su diagrama de carga. Así, como en las ecuaciones de equilibrio, la carga puede ser reemplazada por su resultante. Esto se deriva del teorema sobre el trabajo virtual en un cuerpo rígido. Una carga que se extiende sobre dos cuerpos debe dividirse en una parte en cada cuerpo porque los cuerpos experimentan diferentes desplazamientos. Para $q = 4\,\mathrm{kN/m}$ sobre un segmento de longitud $6\,\mathrm{m}$ que gira alrededor de un extremo, el $Q = 24\,\mathrm{kN}$ resultante actúa a una distancia $3\,\mathrm{m}$ del centro y $\delta L = -24 \cdot 3\,\delta\varphi = -72\,\mathrm{kN\,m} \cdot \delta\varphi$.
:::

## Principio de trabajo virtual para un sólido rígido

Primero probamos el principio para un cuerpo libre y luego para un cuerpo restringido, donde las reacciones desaparecen.

::::teorema{#plv-corpo-libero titolo="Principio de trabajo virtual para un sólido rígido libre"}
Considerar un cuerpo rígido plano bajo un sistema de fuerzas y pares. El sistema satisface las ecuaciones de equilibrio estático si y solo si su trabajo virtual es cero para cada desplazamiento infinitesimal $(\delta u_O, \delta v_O, \delta\varphi)$ del cuerpo rígido.

Las tres ecuaciones de equilibrio y las tres condiciones de trabajo expresan por tanto, el mismo requisito. El desplazamiento $\delta u_O = 1$, $\delta v_O = 0$, $\delta\varphi = 0$ es una traslación horizontal y reproduce el equilibrio de fuerza horizontal. Una rotación respecto a $A$ reproduce el equilibrio de momentos respecto a $A$.

:::dimostrazione
Por el teorema sobre el trabajo virtual en un cuerpo rígido, $\delta L = R_x\,\delta u_O + R_y\,\delta v_O + M_O\,\delta\varphi$. Si las ecuaciones de equilibrio se mantienen, entonces $R_x = R_y = M_O = 0$, y, por tanto, $\delta L = 0$ para cada desplazamiento. Por el contrario, supongamos $\delta L = 0$ por cada desplazamiento. La elección de $(\delta u_O, \delta v_O, \delta\varphi) = (1, 0, 0)$ da $R_x = 0$, la elección de $(0, 1, 0)$ da $R_y = 0$, y la elección de $(0, 0, 1)$ da $M_O = 0$. Estas tres condiciones son exactamente las ecuaciones de equilibrio.
:::
::::

:::definizione{#vincoli-lisci titolo="Restricciones bilaterales sin rozamiento"}
Una restricción escalar impide que un punto $P$ se mueva a lo largo de una dirección $\vec{n}$ o impide la rotación. Es **bilateral** si restringe el movimiento en ambos sentidos a lo largo de $\vec{n}$ y **sin fricción** si su reacción actúa a lo largo de $\vec{n}$, sin componente en la dirección en la que el punto es libre de moverse. Un apoyo móvil no tiene fricción cuando su superficie de contacto no ejerce fricción, en cuyo caso la reacción es normal a la superficie. Todas las restricciones en este capítulo son sin fricción y bilaterales.
:::

::::teorema{#lavoro-reazioni titolo="Trabajo realizado por las reacciones de restricciones sin rozamiento"}
Supongamos que las restricciones son sin fricción y bilaterales. Sus reacciones entonces hacen cero trabajo para cada desplazamiento virtual compatible.

Las reacciones, por tanto, no aparecen en el principio del trabajo virtual. Una ecuación de trabajo contiene solo las reacciones en las restricciones que se han eliminado.

:::dimostrazione
Consideremos una restricción escalar que impida que el punto $P$ se mueva en la dirección $\vec{n}$. Su reacción es $r\,\vec{n}$ porque la restricción no tiene fricción, y cualquier desplazamiento compatible satisface $\vec{n} \cdot \delta\vec{s}_P = 0$ porque la restricción es bilateral. El trabajo de la reacción es, por tanto, $r\,\vec{n} \cdot \delta\vec{s}_P = 0$. Una restricción contra la rotación ejerce un par de reacción $m$ e impone $\delta\varphi = 0$, y, por tanto, su trabajo $m\,\delta\varphi$ se anula.
:::
::::

:::richiamo{titolo="Filas de una matriz y su espacio nulo"}
Supuestos: $C$ es una matriz con $m$ filas y $k$ columnas, y $\vec{f}$ es un vector en $\mathbb{R}^k$.

Resultado: $\vec{f}$ es una combinación lineal de las filas de $C$ si y solo si $\vec{f} \cdot \vec{q} = 0$ por cada $\vec{q}$ que satisfaga $C\vec{q} = \vec{0}$. En otras palabras, el espacio de fila es el complemento ortogonal del espacio nulo. Vea los capítulos Álgebra lineal sobre sistemas lineales y rango, y sobre productos internos y ortogonalidad.
:::

::::teorema{#plv-corpo-vincolato titolo="Principio de los trabajos virtuales para un sólido rígido con vínculos"}
Considerar un cuerpo rígido plano con restricciones bilaterales sin fricción bajo fuerzas y pares específicas. Está en equilibrio, lo que significa que existen reacciones que, junto con las cargas, satisfacen las ecuaciones de equilibrio, si y solo si el trabajo virtual de las cargas especificadas se anula para cada desplazamiento virtual compatible:
$$
\delta L = 0 .
$$
La condición no hace referencia a las reacciones. Para un cuerpo isostático, el único desplazamiento compatible es cero, y, por tanto, la condición siempre se mantiene, consistente con la existencia de reacciones de apoyo para cada carga. El principio se convierte en un método de cálculo cuando se libera una restricción y se examina el mecanismo resultante.

:::dimostrazione
Recoger los tres componentes de desplazamiento en $\vec{q} = (\delta u_O, \delta v_O, \delta\varphi)$ y la fuerza y el momento resultantes de las cargas en $\vec{f} = (R_x, R_y, M_O)$. El teorema sobre el trabajo virtual en un cuerpo rígido da entonces $\delta L = \vec{f} \cdot \vec{q}$. La restricción $j$ escalar impide que el punto $P_j$ se mueva a lo largo de $\vec{n}_j$. El desplazamiento $\vec{n}_j \cdot \delta\vec{s}_{P_j}$ es una función lineal de $\vec{q}$ y puede escribirse $\vec{a}_j \cdot \vec{q}$. Los vectores $\vec{a}_j$ son las filas de la matriz de restricción $C$, y un desplazamiento es compatible si y solo si $C\vec{q} = \vec{0}$.

La reacción $r_j\,\vec{n}_j$ funciona $r_j\,\vec{a}_j \cdot \vec{q}$ para cualquier $\vec{q}$. Por el teorema del trabajo virtual en un cuerpo rígido esto también es igual al producto del punto de $\vec{q}$ con el vector que consiste en la fuerza y el momento resultantes de la reacción. Dado que los productos están de acuerdo por cada $\vec{q}$, ese vector es igual a $r_j\,\vec{a}_j$. Las ecuaciones de equilibrio para las cargas y reacciones son, por tanto,
$$
\vec{f} + \sum_j r_j\,\vec{a}_j = \vec{0} ,
$$
y tener una solución si y solo si $\vec{f}$ es una combinación lineal de las filas de $C$. Por el resultado de espacio de fila esto se mantiene si y solo si $\vec{f} \cdot \vec{q} = 0$ por cada $\vec{q}$ satisface $C\vec{q} = \vec{0}$, o equivalentemente si y solo si $\delta L = 0$ por cada desplazamiento virtual compatible.
:::
::::

## Sistemas de sólidos rígidos y mecanismos

Las estructuras encontradas en los exámenes consisten en varios cuerpos conectados por rótulas internas. El principio se aplica a estos sistemas también, y las fuerzas transmitidas en las rótulas caen.

::::teorema{#plv-sistemi titolo="Principio de trabajo virtual para un sistema de sólidos rígidos"}
Consideremos un sistema plano de $n$ cuerpos rígidos con restricciones externas e internas bilaterales sin fricción, actuados por fuerzas y pares específicas. El sistema está en equilibrio, lo que significa que existen reacciones externas y fuerzas de restricción internas que satisfacen las ecuaciones de equilibrio de cada cuerpo, si y solo si:
$$
\delta L = 0
$$
para cada desplazamiento virtual compatible con todas las restricciones, donde $\delta L$ es el trabajo virtual de las cargas especificadas solamente.

:::dimostrazione
Repetir la prueba para un cuerpo restringido usando el vector $\vec{q}$ en $\mathbb{R}^{3n}$ que contiene los tres componentes de desplazamiento de cada cuerpo y el vector $\vec{f}$ que contiene las cargas resultantes y los momentos para cada cuerpo. Cada restricción escalar, externa o interna, impone una condición lineal $\vec{a}_j \cdot \vec{q} = 0$. Por ejemplo, en la rótula interna $K$ entre los cuerpos $1$ y $2$, la condición de desplazamiento horizontal es $\delta u_K^{(2)} - \delta u_K^{(1)} = 0$, y las fuerzas transmitidas son $X_K$ sobre el cuerpo $2$ y $-X_K$ sobre el cuerpo $1$. Su trabajo $X_K\,(\delta u_K^{(2)} - \delta u_K^{(1)})$ es precisamente $X_K\,\vec{a}_j \cdot \vec{q}$. En cuanto a un solo cuerpo, las ecuaciones de equilibrio de todos los cuerpos toman la forma $\vec{f} + \sum_j r_j\,\vec{a}_j = \vec{0}$, y el resultado fila-espacio prueba la afirmación.
:::
::::

:::osservazione{#forze-interne-cerniera titolo="Fuerzas en las rótulas internas"}
La prueba utiliza el hecho de que la acción y la reacción en una rótula interna hacen cero trabajo total porque la rótula tiene el mismo desplazamiento en ambos cuerpos. Por tanto, el principio puede aplicarse a toda la estructura sin separar los cuerpos. Las fuerzas $X_K$ y $Y_K$ son necesarias solo cuando son las incógnitas que se buscan, en cuyo caso se liberan en la rótula de la misma manera que una reacción externa.
:::

:::definizione{#meccanismo titolo="Mecanismo y diagrama de desplazamiento"}
Un **mecanismo** es una estructura inestable con un grado de libertad. Sus desplazamientos virtuales dependen de un solo parámetro, normalmente la rotación $\delta\varphi_1$ de un cuerpo, y pueden describirse usando centros absolutos de rotación $C_1$, $C_2$, ... y centros relativos $C_{12}$, $C_{23}$, .... Los centros relativos relacionan las rotaciones de los cuerpos. El punto $C_{12}$ tiene el mismo desplazamiento en ambos cuerpos, y, por tanto, para cuerpos en una línea horizontal
$$
\delta\varphi_1\,(x_{C_{12}} - x_{C_1}) = \delta\varphi_2\,(x_{C_{12}} - x_{C_2}) .
$$
En el cuerpo $k$, el desplazamiento vertical es $\delta v = \delta\varphi_k\,(x - x_{C_k})$ y el desplazamiento horizontal es $\delta u = -\delta\varphi_k\,(y - y_{C_k})$. El **diagrama de desplazamiento vertical** es por tanto lineal a partes, con un segmento por cuerpo y cero desplazamiento en la vertical a través del centro de ese cuerpo. El diagrama da los desplazamientos en los puntos de aplicación de las cargas verticales y, por tanto, su trabajo. Las construcciones geométricas para encontrar los centros se discuten en los capítulos sobre cinemática de cuerpo rígido plano y análisis cinemático.
:::

:::esempio{titolo="Centros de un pórtico triarticulado tras liberar una componente de reacción"}
El pórtico mostrado tiene apoyos articulados fijos $A = (0, 0)$ y $B = (8, 0)$ y una rótula interna $C = (4, 4)$. La liberación del desplazamiento horizontal en $B$ sustituye el apoyo articulado por un apoyo móvil y convierte la estructura en un mecanismo. El centro $C_1$ del cuerpo izquierdo es $A$ y el centro relativo es la rótula $C$. El centro $C_2$ se encuentra en la vertical que pasa por $B$ y, por el primer teorema de cadena cinemática, en la línea $AC$ con la ecuación $y = x$, y, por tanto, $C_2 = (8, 8)$. El punto $C$ se mueve en $(-4\,\delta\varphi_1, 4\,\delta\varphi_1)$ sobre el cuerpo $1$ y en $(4\,\delta\varphi_2, -4\,\delta\varphi_2)$ sobre el cuerpo $2$, y, por tanto, en $\delta\varphi_2 = -\delta\varphi_1$, dando $\delta u_B = -\delta\varphi_2\,(0 - 8) = -8\,\delta\varphi_1$. El trabajo realizado por una reacción horizontal en $B$ es $H_B\,\delta u_B$.

::struttura{nodi="A,0,0;D,0,4;C,4,4;E,8,4;B,8,0" aste="A-D;D-C;C-E;E-B" cerniere="C" vincoli="A,cerniera;B,carrello" tratteggi="0,0 8,8;8,0 8,8" punti="8,8,C_2,centro" titolo="El centro $C_2$ del cuerpo $CEB$ se encuentra donde la vertical a través $B$ se encuentra con la línea a través de $C_1 = A$ y $C_{12} = C$"}

:::

## Determinar una reacción de apoyo

En una estructura isostática, cada reacción se puede encontrar a partir de una ecuación liberando la restricción que la ejerce.

:::definizione{#spostamento-coniugato titolo="Desplazamiento conjugado"}
Sea $X$ una reacción escalar o una fuerza interna o momento en una sección. Liberar la transmisión $X$ de restricción y aplicar $X$ como una carga a los puntos o cuerpos sobre los que actuó originalmente. El **desplazamiento conjugado** $\delta_X$ es la cantidad cinemática para la cual el trabajo virtual de $X$ es igual a $X\,\delta_X$. Para reacciones de apoyo:

- para la reacción $R_B$ de un enlace de apoyo móvil o de dos fuerzas, retirar el apoyo y tomar $\delta_X$ como el desplazamiento de $B$ en la dirección positiva de $R_B$. Para una reacción vertical, $\delta_X = \delta v_B$;
- para el componente $V_A$ de un apoyo articulado, sustituir el apoyo articulado por un apoyo móvil que se mueve verticalmente, dando $\delta_X = \delta v_A$. Para $H_A$, use un apoyo móvil que se mueva horizontalmente, dando $\delta_X = \delta u_A$;
- para el momento $M_A$ de un empotramiento, sustituir el empotramiento por un apoyo articulado. Entonces $\delta_X = \delta\varphi_1$, la rotación del cuerpo anteriormente fijo;
- para el componente $V_A$ ó $H_A$ de un empotramiento, sustituir el apoyo por eslabones paralelos que permitan la traslación a lo largo del componente. Entonces $\delta_X$ es el desplazamiento de $A$ en esa dirección.
:::

::::teorema{#calcolo-reazione titolo="Reacción de apoyo mediante el trabajo virtual"}
Consideremos una estructura de cuerpo rígido isostática con restricciones bilaterales sin fricción, y dejemos que $X$ sea una reacción de apoyo escalar. Libere la transmisión de restricción $X$ y elija un desplazamiento virtual distinto de cero del mecanismo resultante. Entonces
$$
X\,\delta_X + \delta L = 0 ,
\qquad\text{por tanto}\qquad
X = -\frac{\delta L}{\delta_X} ,
$$
donde $\delta L$ es el trabajo de las cargas especificadas. El valor de $X$ es independiente del desplazamiento elegido porque $\delta L$ y $\delta_X$ son proporcionales al mismo parámetro.

:::dimostrazione
La estructura liberada, sometida a las cargas aplicadas y la fuerza $X$ tratada como una carga, está en equilibrio bajo las reacciones en los apoyos restantes. Estas reacciones y $X$ fueron las reacciones de la estructura original. Por el principio de trabajo virtual para sistemas de cuerpo rígido, el trabajo total de las cargas aplicadas y $X$ se anula para cada desplazamiento compatible con las restricciones restantes, es decir, $X\,\delta_X + \delta L = 0$. El desplazamiento del conjugado es distinto de cero. Del opuesto, el movimiento del mecanismo también satisfaría la restricción liberada y la estructura original sería inestable. Por tanto, la división por $\delta_X$ es válida.
:::
::::

:::esempio{titolo="Reacciones de una viga con voladizo"}
La viga mostrada tiene un apoyo articulado en $A = (0, 0)$, un apoyo móvil en $B = (6, 0)$ y un saliente $BC$ de longitud $2\,\mathrm{m}$, con $q = 4\,\mathrm{kN/m}$ en $AB$ y una carga hacia abajo $F = 12\,\mathrm{kN}$ en $C$.

::struttura{nodi="A,0,0;B,6,0;C,8,0" aste="A-C" vincoli="A,cerniera;B,carrello" carichi="A,B,0.6,0.6,q" forze="C,0,-1.8,F" quote="A,B,6 m,1;B,C,2 m,1" titolo="Viga con voladizo con $q = 4\,\mathrm{kN/m}$ en $AB$ y $F = 12\,\mathrm{kN}$ en $C$"}

Para encontrar $R_B$, suelte el apoyo móvil. La viga gira alrededor de $A$ a $\delta\varphi$, con $\delta v_B = 6\,\delta\varphi$ y $\delta v_C = 8\,\delta\varphi$. La carga distribuida tiene una resultante de $24\,\mathrm{kN}$ actuando $3\,\mathrm{m}$ a partir de $A$. Entonces
$$
R_B \cdot 6\,\delta\varphi - 24 \cdot 3\,\delta\varphi - 12 \cdot 8\,\delta\varphi = 0 ,
\qquad
R_B = \frac{72 + 96}{6} = 28\,\mathrm{kN} .
$$
Para encontrar $V_A$, reemplace el apoyo articulado con un apoyo móvil que se mueva verticalmente. La viga gira alrededor de $B$, con $\delta v_A = -6\,\delta\varphi$ y $\delta v_C = 2\,\delta\varphi$, y el centroide de carga en $x = 3$ tiene $\delta v = -3\,\delta\varphi$. Por tanto, $-6\,V_A\,\delta\varphi + 24 \cdot 3\,\delta\varphi - 12 \cdot 2\,\delta\varphi = 0$, dando $V_A = 8\,\mathrm{kN}$ hacia arriba. Las reacciones suman $36\,\mathrm{kN}$, igual a la carga total $24 + 12$ según se requiera por el equilibrio de fuerza vertical.

::struttura{nodi="A,0,0;B,6,0;C,8,0" aste="A-C" vincoli="A,cerniera" reazioni="B,0,1.8,R_B" carichi="A,B,0.6,0.6,q" forze="C,0,-1.8,F" tratteggi="0,0 8,-1.6" titolo="Con el apoyo móvil liberado, la viga gira alrededor de $A$: $\delta v_B = 6\,\delta\varphi$ y $\delta v_C = 8\,\delta\varphi$ (configuración discontinua para $\delta\varphi < 0$)"}

:::

## Esfuerzos y momentos internos en una sección

El mismo procedimiento proporciona el momento flector, el esfuerzo cortante o el esfuerzo axil en una sección $S$. En lugar de quitar una restricción externa, libere el componente de continuidad de la viga que transmite la fuerza o el momento interno deseado.

:::definizione{#sconnessioni titolo="Liberación de un solo vínculo"}
Una **liberación** en la sección $S$ sustituye la continuidad estructural de la viga por una conexión interna que impone dos restricciones escalares. Transmite dos de las tres acciones internas y permite el movimiento relativo conjugado al tercero:

- una **rótula** en $S$ transmite $N$ y $T$ y permite la rotación relativa. Se utiliza para encontrar $M$;
- una **unión de bielas paralelas** con bielas paralelas al eje de la viga transmite $N$ y $M$ y permite el deslizamiento relativo perpendicular al eje. Se utiliza para encontrar $T$;
- una **conexión deslizante axial**, implementada por enlaces perpendiculares al eje estructural de la viga, transmite $T$ y $M$ y permite un deslizamiento relativo a lo largo del eje. Se utiliza para encontrar $N$.

Aplicar la acción desconocida como un par de cargas iguales y opuestas en las dos caras de $S$, usando las direcciones positivas definidas en el capítulo sobre fuerzas y momentos internos: $N > 0$ es positivo a tracción, $T > 0$ cuando tiende a girar el elemento en sentido horario, y $M > 0$ cuando pone las fibras inferiores a tracción. Los índices $s$ y $d$ indican los segmentos a la izquierda y derecha de $S$.
:::

::::teorema{#momento-flettente-plv titolo="Momento flector mediante el trabajo virtual"}
Sea $S$ una sección de una viga isostática. Insertar una rótula en $S$ y considerar un desplazamiento virtual del mecanismo con rotaciones $\delta\varphi_s$ y $\delta\varphi_d$ de los dos segmentos. Entonces
$$
M\,\Delta\varphi + \delta L = 0 ,
\qquad
\Delta\varphi = \delta\varphi_s - \delta\varphi_d .
$$
Cuando $\Delta\varphi < 0$, el segmento derecho gira en sentido antihorario con respecto a la izquierda. Los dos segmentos forman una esquina que apunta hacia abajo en la rótula, correspondiente a la tensión en las fibras inferiores. El momento en $S$ es, por tanto, $M = -\dfrac{\delta L}{\Delta\varphi}$.

:::dimostrazione
Un momento flector positivo actúa en sentido antihorario en el segmento izquierdo y en sentido horario en el derecho, y, por tanto, su trabajo es $M\,\delta\varphi_s - M\,\delta\varphi_d = M\,\Delta\varphi$. La viga articulada bajo las cargas aplicadas y los dos pares $M$ están en equilibrio con las reacciones de apoyo de la viga original. Por el principio de trabajo virtual para sistemas de cuerpo rígido, el trabajo total es cero.
:::
::::

:::esempio{titolo="Momento en el centro del vano de una viga con voladizo"}
Para la viga sobresaliente en el ejemplo de reacción, busque $M$ en $S = (3, 0)$. Con una rótula en $S$, el segmento $AS$ gira alrededor de $A$ a $\delta\varphi_s$ y el segmento $SC$ alrededor de $B$ a $\delta\varphi_d$. El punto $S$ tiene el mismo desplazamiento en ambos segmentos, $3\,\delta\varphi_s = (3 - 6)\,\delta\varphi_d$, y, por tanto, $\delta\varphi_d = -\delta\varphi_s$ y $\Delta\varphi = 2\,\delta\varphi_s$. La carga sobre $AS$ tiene el resultado $12\,\mathrm{kN}$ en $x = 1{,}5$, con $\delta v = 1{,}5\,\delta\varphi_s$. La carga sobre $SB$ tiene el resultado $12\,\mathrm{kN}$ en $x = 4{,}5$, con $\delta v = -\delta\varphi_s\,(4{,}5 - 6) = 1{,}5\,\delta\varphi_s$. En $C$ se sigue que $\delta v_C = -2\,\delta\varphi_s$. Por tanto
$$
\delta L = -12 \cdot 1{,}5\,\delta\varphi_s - 12 \cdot 1{,}5\,\delta\varphi_s + 12 \cdot 2\,\delta\varphi_s = -12\,\delta\varphi_s ,
\qquad
M = -\frac{-12\,\delta\varphi_s}{2\,\delta\varphi_s} = 6\,\mathrm{kN\,m} ,
$$
y las fibras inferiores están a tracción. El equilibrio del segmento $AS$ da el mismo resultado $M = V_A \cdot 3 - 12 \cdot 1{,}5 = 24 - 18 = 6\,\mathrm{kN\,m}$.

::struttura{nodi="A,0,0;S,3,0;B,6,0;C,8,0" aste="A-C" cerniere="S" vincoli="A,cerniera;B,carrello" coppie="2 0,1,M;4 0,-1,M" tratteggi="0,0 3,-0.9 6,0 8,0.6" titolo="Con una articulación en $S$, el tramo $AS$ gira alrededor de $A$ y el tramo $SC$ alrededor de $B$, con $\delta\varphi_d = -\delta\varphi_s$ (desplazamiento discontinuo para $\delta\varphi_s < 0$)"}

:::

::::teorema{#taglio-plv titolo="Esfuerzo cortante mediante el trabajo virtual"}
Sea $S$ una sección de una viga isostática horizontal. Insertar un vínculo de bielas paralelas en $S$ con sus enlaces paralelos al eje de viga. Ambos segmentos giran en el mismo ángulo y experimentan un desplazamiento vertical relativo. Entonces
$$
T\,\Delta v + \delta L = 0 ,
\qquad
\Delta v = \delta v_d - \delta v_s ,
$$
donde $\delta v_s$ y $\delta v_d$ son los desplazamientos verticales de $S$ en los segmentos izquierdo y derecho, respectivamente.

:::dimostrazione
El cortante positivo actúa hacia abajo en la cara del segmento izquierdo y hacia arriba en la cara del segmento derecho, y, por tanto, su trabajo es $-T\,\delta v_s + T\,\delta v_d = T\,\Delta v$. El vínculo de bielas paralelas evita la rotación relativa y el deslizamiento axial. Las otras dos acciones internas transmitidas por la conexión no funcionan. El resultado se deriva del principio de trabajo virtual para sistemas de cuerpo rígido.
:::
::::

:::esempio{titolo="Cortante en la viga con voladizo"}
Para la misma viga, busque $T$ en $S = (3, 0)$. El segmento $AS$ gira alrededor de $A$ y el segmento $SC$ alrededor de $B$ a través del mismo ángulo $\delta\varphi$. Por tanto, $\delta v_s = 3\,\delta\varphi$ y $\delta v_d = (3 - 6)\,\delta\varphi = -3\,\delta\varphi$, dando $\Delta v = -6\,\delta\varphi$. En el centroide de la carga sobre $AS$ el desplazamiento es $\delta v = 1{,}5\,\delta\varphi$. Para la carga superior a $SB$ es $\delta v = -1{,}5\,\delta\varphi$, y $\delta v_C = 2\,\delta\varphi$:
$$
\delta L = -12 \cdot 1{,}5\,\delta\varphi + 12 \cdot 1{,}5\,\delta\varphi - 12 \cdot 2\,\delta\varphi = -24\,\delta\varphi ,
\qquad
T = -\frac{-24\,\delta\varphi}{-6\,\delta\varphi} = -4\,\mathrm{kN} .
$$
El equilibrio del segmento $AS$ da el mismo resultado $T = V_A - 4 \cdot 3 = 8 - 12 = -4\,\mathrm{kN}$.

::struttura{nodi="A,0,0;S,3,0;B,6,0;C,8,0" aste="A-C" interni="S,doppio-pendolo,0" vincoli="A,cerniera;B,carrello" forze="2.75 0,0,-1.2,T;3.25 0,0,1.2,T" tratteggi="0,0 3,0.9;3,-0.9 6,0 8,0.6" titolo="Con bielas paralelas en $S$, los tramos permanecen paralelos y se separan $\Delta v = -6\,\delta\varphi$ veces (desplazamiento discontinuo para $\delta\varphi > 0$)"}

:::

::::teorema{#sforzo-normale-plv titolo="Esfuerzo axil mediante el trabajo virtual"}
Sea $S$ una sección de una viga isostática. Insertar una conexión deslizante axial en $S$, permitiendo que los dos segmentos se muevan uno con relación al otro a lo largo del eje estructural de la viga. Entonces
$$
N\,\Delta w + \delta L = 0 ,
\qquad
\Delta w = \delta w_s - \delta w_d ,
$$
donde $\delta w_s$ y $\delta w_d$ son los desplazamientos axiales de $S$ en los dos segmentos, positivos de izquierda a derecha. Equivalentemente, $N = \dfrac{\delta L}{\delta w_d - \delta w_s}$, donde $\delta w_d - \delta w_s$ indica la extensión de la viga en $S$.

:::dimostrazione
Un esfuerzo axil de tracción tira del segmento izquierdo hacia la derecha y el segmento derecho hacia la izquierda, y, por tanto, su trabajo es $N\,\delta w_s - N\,\delta w_d = N\,\Delta w$. La conexión deslizante axial evita la rotación relativa y el desplazamiento transversal relativo. Así, $T$ y $M$ no funcionan, y el resultado se deduce del trabajo virtual.
:::
::::

:::esempio{titolo="Esfuerzo axil debido a una carga horizontal"}
La viga mostrada tiene un apoyo articulado en $A = (0, 0)$ y un apoyo móvil en $B = (6, 0)$. En $x = 3$ hay una fuerza vertical $F = 10\,\mathrm{kN}$, y en $B$ una fuerza horizontal hacia la izquierda $H = 5\,\mathrm{kN}$. Para encontrar $N$ en $S = (2, 0)$, inserte una conexión deslizante axial. Requiere rotaciones iguales y desplazamientos verticales iguales de los dos segmentos en $S$, y, por tanto, $SB$ se mueve como $AS$ con una traslación horizontal adicional. Una rotación $\delta\varphi$ de $AS$ respecto a $A$ daría $B$ un desplazamiento vertical $6\,\delta\varphi$, que el apoyo móvil evita. Por tanto, $\delta\varphi = 0$, el segmento $AS$ permanece estacionario y $SB$ se traslada horizontalmente por $\delta w_d$. Por tanto, $\Delta w = -\delta w_d$, la fuerza $F$ no funciona, y $H$ sí funciona $-5\,\delta w_d$. El principio del trabajo virtual da
$$
N \cdot (-\delta w_d) - 5\,\delta w_d = 0 ,
\qquad
N = -5\,\mathrm{kN} ,
$$
indicando un esfuerzo axil de compresión. El equilibrio de fuerza horizontal para toda la viga da $H_A = 5\,\mathrm{kN}$ a la derecha, y el segmento $AS$ está en equilibrio con $H_A + N = 0$.

::struttura{nodi="A,0,0;S,2,0;B,6,0" aste="A-B" interni="S,doppio-pendolo,90" vincoli="A,cerniera;B,carrello" forze="B,-1.2,0,H;3 0,0,-1.2,F" frecce="3.8,0.5,5,0.5,δw_d" titolo="Con una conexión deslizante axial en $S$, el tramo $SB$ se traslada horizontalmente y solo la fuerza $H$ funciona"}

:::

:::osservazione{#coppia-nella-sezione titolo="Par aplicado en la sección"}
Si la sección $S$ lleva un par concentrado $\mathcal{M}$, el momento flector salta $\mathcal{M}$, y, por tanto, distingue las secciones inmediatamente a su izquierda y derecha. Con una rótula en $S$, asigne el par al segmento derecho para encontrar el momento a la izquierda, y al segmento izquierdo para encontrar el momento a la derecha. Su trabajo es $\mathcal{M}\,\delta\varphi_d$ o $\mathcal{M}\,\delta\varphi_s$, respectivamente. La misma distinción se aplica a una fuerza concentrada en una sección donde se busca el cortante.

Para un desplazamiento conjugado unitario, $\Delta\varphi = 1$ ó $\Delta v = 1$, el diagrama de desplazamiento vertical del mecanismo se convierte en la línea de influencia de la cantidad deseada. Se trata del teorema de Müller-Breslau, que se estudia en el capítulo sobre líneas de influencia.
:::

## Equilibrio de estructuras inestables

Una estructura inestable admite desplazamientos virtuales distintos de cero incluso antes de que se libere una restricción. El principio determina entonces qué cargas permiten el equilibrio.

::::teorema{#equilibrio-labili titolo="Equilibrio de una estructura inestable"}
Considerar una estructura de cuerpo rígido con restricciones bilaterales sin fricción y grado de inestabilidad cinemática $l$. Sea $\delta\vec{q}_1, \dots, \delta\vec{q}_l$ desplazamientos virtuales compatibles linealmente independientes. La estructura está en equilibrio bajo las cargas especificadas si y solo si el trabajo de las cargas se anula para cada desplazamiento:
$$
\delta L(\delta\vec{q}_1) = 0 , \quad \dots , \quad \delta L(\delta\vec{q}_l) = 0 .
$$
Para un mecanismo, $l = 1$, y la condición es una ecuación única que relaciona las cargas. Una carga que satisface esta condición se denomina **carga de equilibrio** del mecanismo.

:::dimostrazione
Cada desplazamiento compatible es una combinación lineal $\sum_k c_k\,\delta\vec{q}_k$, y el trabajo es lineal en desplazamiento, y, por tanto, $\delta L = \sum_k c_k\,\delta L(\delta\vec{q}_k)$. La obra se anula por cada desplazamiento compatible si y solo si se anula por cada $\delta\vec{q}_k$. El resultado se deriva del principio de trabajo virtual para sistemas de cuerpo rígido.
:::
::::

:::esempio{titolo="Fuerza que equilibra una viga con una rótula interna"}
La viga mostrada tiene un apoyo articulado fijo en $A = (0, 0)$, una rótula interna en $B = (4, 0)$ y un apoyo móvil en $C = (6, 0)$. Su saliente termina en $D = (8, 0)$. Hay $n = 2$ cuerpos y $s = 5$ restricciones escalares, y los centros $C_1 = A$, $C_{12} = B$ y $C_2 = C$ son colineales, y, por tanto, la estructura es un mecanismo. En $x = 2$, la fuerza $F_1 = 10\,\mathrm{kN}$ actúa hacia abajo. Hallar la fuerza vertical $F_2$ en $D$ requerida para el equilibrio. La coincidencia del desplazamiento de $B$ en los dos cuerpos da $4\,\delta\varphi_1 = (4 - 6)\,\delta\varphi_2$, por tanto, $\delta\varphi_2 = -2\,\delta\varphi_1$, $\delta v(2) = 2\,\delta\varphi_1$ y $\delta v_D = (8 - 6)\,\delta\varphi_2 = -4\,\delta\varphi_1$. Tomando $F_2$ como da positivo hacia abajo
$$
-10 \cdot 2\,\delta\varphi_1 - F_2 \cdot (-4\,\delta\varphi_1) = 0 ,
\qquad
F_2 = 5\,\mathrm{kN} ,
$$
hacia abajo. Con este valor, el cuerpo $BD$ está en equilibrio a medida que gira alrededor de $C$. La fuerza de $5\,\mathrm{kN}$ ejercida en $B$ por el cuerpo $AB$ tiene un brazo de palanca $2\,\mathrm{m}$ respecto a $C$, igual que $F_2$.

::struttura{nodi="A,0,0;B,4,0;C,6,0;D,8,0" aste="A-D" cerniere="B" vincoli="A,cerniera;C,carrello" forze="2 0,0,-1.6,F_1;D,0,-1.6,F_2" tratteggi="0,0 4,1.2 6,0 8,-1.2" quote="A,B,4 m,1;B,C,2 m,1;C,D,2 m,1" titolo="Mecanismo con $C_1 = A$ y $C_2 = C$: para $\delta\varphi_1 > 0$ la articulación $B$ se eleva y el voladizo se mueve hacia abajo"}

:::

:::attenzione
Tres rótulas colineales forman un mecanismo para desplazamientos infinitesimales. El equilibrio es imposible si una carga hace un trabajo distinto de cero durante ese desplazamiento. Para una viga con apoyos articulados fijos $A = (0, 0)$ y $B = (8, 0)$ y rótula interna $C = (4, 0)$, el mecanismo tiene $\delta v_C = 4\,\delta\varphi_1$. Una fuerza descendente $P$ en $C$ funciona $-4P\,\delta\varphi_1$, que es distinta de cero para $\delta\varphi_1 \neq 0$, y, por tanto, la estructura no está en equilibrio. Un cálculo estático da la misma conclusión. Con $P$ aplicado al cuerpo $AC$, el equilibrio de momento de $AC$ respecto a $A$ requiere que $C$ reciba una fuerza vertical $Y_C = P$ del cuerpo $CB$, mientras que el equilibrio de momento de $CB$ respecto a $B$ requiere $Y_C = 0$.
:::
