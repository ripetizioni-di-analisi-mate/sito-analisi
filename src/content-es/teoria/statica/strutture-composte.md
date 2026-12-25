---
titolo: "Estructuras compuestas, vigas Gerber, pórticos y arcos triarticulados"
sommario: "Determinación de las reacciones de apoyo y las fuerzas transmitidas por las uniones internas en sistemas de sólidos rígidos, como vigas Gerber, pórticos, estructuras formadas por varios sólidos rígidos y arcos triarticulados con su correspondiente empuje."
---

## Estructuras compuestas y fuerzas en las rótulas internas

Un cuerpo rígido plano tiene tres ecuaciones de equilibrio. Una estructura compuesta por varios cuerpos tiene más incógnitas. Las ecuaciones adicionales se derivan del equilibrio de cada cuerpo.

:::definizione{#struttura-composta titolo="Estructura compuesta"}
Una **estructura compuesta** consiste en $n \geq 2$ cuerpos rígidos planos unidos por conexiones internas (rótulas, enlaces y conexiones de bielas paralelas) y unidos al suelo por apoyos externos. Las estructuras consideradas aquí son isostáticas. El número $s$ de restricciones escalares independientes es igual a $3n$, y las restricciones están dispuestas adecuadamente. El capítulo sobre restricciones y análisis cinemático explica cómo verificar su disposición.

Los cuerpos se asumen rígidos, las restricciones sin fricción y bilaterales, y con peso propio insignificante. Ejemplos típicos son la viga Gerber, que consiste en segmentos de vigaes colineales rectos conectados por rótulas, el pórtico triarticulado y el arco triarticulado.
:::

:::definizione{#forze-nella-cerniera titolo="Fuerzas transmitidas por una rótula interna"}
Una rótula interna $C$ que conecta el cuerpo $1$ al cuerpo $2$ evita el desplazamiento relativo de los dos puntos conectados mientras permite la rotación relativa. Los dos cuerpos pueden transmitir por tanto una fuerza en cualquier dirección en $C$, pero no un par. Las referencias $X_C$ y $Y_C$ indican los componentes de la fuerza que el cuerpo $1$ ejerce sobre el cuerpo $2$, tomada como positiva a lo largo de los ejes de coordenadas. Por el **principio de acción y reacción**, el cuerpo $2$ ejerce una fuerza igual y opuesta sobre el cuerpo $1$ en el mismo punto, con los componentes $-X_C$ y $-Y_C$.

Las dos incógnitas $X_C$ y $Y_C$ corresponden a las dos restricciones escalares impuestas por la rótula. Una rótula $k$ cuerpos es equivalente a $k - 1$ rótulas simples e introduce $2(k - 1)$ incógnitas.
:::

:::definizione{#diagramma-di-corpo-libero-dei-corpi titolo="Separar la estructura en cuerpos"}
Para **separar la estructura en cuerpos**, dibuja cada cuerpo de forma aislada, mostrando sus cargas aplicadas, las reacciones en sus apoyos externos y las fuerzas en sus conexiones internas. Cada fuerza interna actúa en direcciones opuestas en los dos cuerpos que conecta. El diagrama de cuerpo libre resultante para cada cuerpo proporciona sus ecuaciones de equilibrio.

::struttura{nodi="A,0,0;B,0,4;C,3,4,-;C2,6.2,4,-;D,9.2,4;E,9.2,0" aste="A-B;B-C;C2-D;D-E" vincoli="A,cerniera;E,cerniera" carichi="B,C,0.6,0.6,q;C2,D,0.6,0.6,q" reazioni="A,1.1,0,H_A;A,0,1.1,V_A;E,1.1,0,H_E;E,0,1.1,V_E;C,-0.9,0,X_C;C,0,-1.1,Y_C;C2,0.9,0,X_C;C2,0,1.1,Y_C" etichette="2.7,4.3,C;6.35,4.3,C" punti="3,4;6.2,4" titolo="Pórtico triarticulado separado en cuerpos $ABC$ y $CDE$. Las fuerzas en $C$ actúan en direcciones opuestas en los dos cuerpos"}

:::

::::teorema{#equilibrio-dei-corpi titolo="Equilibrio de una estructura compuesta"}
Una estructura que consta de $n$ cuerpos rígidos está en equilibrio si y solo si cada cuerpo, aislado con sus cargas aplicadas, reacciones externas y fuerzas de conexión internas, satisface las tres ecuaciones de equilibrio planas. Esto da $3n$ ecuaciones escalares. Las tres ecuaciones de equilibrio para toda la estructura siguen sumando las de los cuerpos individuales, y, por tanto, no proporcionan ecuaciones independientes adicionales.

Para una estructura isostática, el número de incógnitas (reacciones externas y fuerzas internas) es $s = 3n$, igual al número de ecuaciones, y el sistema tiene una solución única. Un pórtico triarticulado tiene $n = 2$, cuatro componentes de reacción externos y dos componentes de fuerza en $C$, dando seis incógnitas y seis ecuaciones.

:::dimostrazione
Una estructura está en equilibrio cuando cada uno de sus cuerpos permanece en reposo. Aislar cada cuerpo rígido con todas las fuerzas que actúan sobre él da la situación estudiada en el capítulo sobre las ecuaciones de equilibrio de la estática. Un cuerpo rígido está en equilibrio si y solo si tanto la fuerza resultante como el momento resultante de las fuerzas aplicadas se anulan. Esto prueba la primera declaración.

Para probar la segunda declaración, agregue las ecuaciones para los cuerpos individuales. En cada conexión interna, las dos fuerzas actúan en el mismo punto en direcciones opuestas, y, por tanto, su suma es cero y sus momentos respecto a cualquier punto también suman cero. La adición de las ecuaciones de equilibrio de fuerza da la ecuación de equilibrio de fuerza para toda la estructura, que contiene solo cargas aplicadas y reacciones externas. El mismo argumento se aplica a las ecuaciones de momento cuando los momentos se toman sobre el mismo punto.
:::
::::

:::attenzione
Las tres ecuaciones de equilibrio para toda la estructura no pueden determinar más de tres reacciones externas. Para un pórtico triarticulado, las reacciones externas son $H_A$, $V_A$, $H_E$ y $V_E$. Cualquier otra ecuación de equilibrio global, incluso una que toma momentos respecto a un cuarto punto, es una combinación de los otros tres. Por ejemplo, si una carga vertical $q$ sobre el travesaño es la única carga, el equilibrio global da $V_A$ y $V_E$, junto con la relación única $H_A + H_E = 0$. El resultado $H_A$ requiere una ecuación para parte de la estructura.
:::

## Ecuación auxiliar en una rótula

Separar cada cuerpo introduce las fuerzas de articulación articuladas como incógnitas. Si solo se necesitan las reacciones externas, se puede escribir una ecuación en cada rótula interna que elimina las fuerzas internas.

::::teorema{#equazione-ausiliaria titolo="Ecuación de momento nulo en una rótula interna"}
Sea $C$ una rótula interna que divide una estructura en equilibrio en dos partes unidas solo en $C$. Los momentos respecto a $C$ de todas las fuerzas externas (cargas aplicadas y reacciones de apoyo externo) que actúan en cualquiera de las partes, entonces suman a cero:
$$
\sum M_C^{\text{parte}} = 0 .
$$
Para una estructura con $k$ rótulas internas de este tipo, las tres ecuaciones globales y las $k$ ecuaciones auxiliares dan un sistema que involucra solo las reacciones externas. Un pórtico triarticulado tiene cuatro reacciones externas. La ecuación auxiliar en $C$ proporciona la cuarta ecuación.

:::dimostrazione
Tomar momentos para una de las dos partes sobre la rótula en sí. Esta parte es un cuerpo rígido en equilibrio, y, por tanto, el momento resultante respecto a $C$ de todas las fuerzas que actúan sobre él es cero. Estas fuerzas incluyen la fuerza ejercida por la otra parte en $C$. Su línea de acción pasa por el centro del momento, y, por tanto, su momento respecto a $C$ es cero. Solo las fuerzas externas que actúan sobre la parte aislada permanecen, y sus momentos respecto a $C$ suman cero.
:::
::::

:::esempio{titolo="Pórtico sometido a una fuerza horizontal"}
Un pórtico tiene apoyos de apoyo articulado $A$ y $E$ a la misma elevación, columnas de altura $3\,\mathrm{m}$, un travesaño de longitud $6\,\mathrm{m}$, y una rótula interna $C$ en el medio del tramo. En el nudo $B$ en la parte superior de la columna izquierda, una fuerza horizontal $F = 12\,\mathrm{kN}$ actúa a la derecha. Tomando momentos para toda la estructura alrededor de $A$ y escribiendo la ecuación auxiliar para la parte $CDE$ alrededor de $C$ da
$$
\begin{cases}
6\,V_E - 3\,F = 0 \\[4pt]
3\,V_E + 3\,H_E = 0
\end{cases}
$$
$V_E = 6\,\mathrm{kN}$ y $H_E = -6\,\mathrm{kN}$. El equilibrio de fuerza horizontal y vertical para toda la estructura da entonces $H_A = -F - H_E = -6\,\mathrm{kN}$ y $V_A = -V_E = -6\,\mathrm{kN}$. Ambos apoyos de apoyo articulado empujan hacia la izquierda con una fuerza de $6\,\mathrm{kN}$ y, por tanto, comparten la carga $F$.
:::

## Vigas Gerber

:::definizione{#trave-gerber titolo="viga Gerber"}
Una **viga Gerber** es una viga recta compuesta por varios tramos unidos mediante articulaciones internas y apoyada de modo que la estructura sea isostática. Para $n$ segmentos, se requieren $3n$ restricciones escalares. Las $n - 1$ rótulas internas suministran $2(n - 1)$ de ellas, y, por tanto, los apoyos externos deben proporcionar $n + 2$, uno más que para una viga simple para cada rótula interna.

Una viga continua sobre varios apoyos es generalmente hiperestática. Una viga de Gerber es isostático, y, por tanto, sus reacciones se derivan solo del equilibrio.
:::

::struttura{nodi="A,0,0;C,4,0;B,8,0" aste="A-C;C-B" cerniere="C" vincoli="A,incastro,180;B,carrello" forze="6 0,0,-1.8,P" quote="A,C,4 m,0.8;C,6 0,2 m,0.8;6 0,B,2 m,0.8" titolo="Viga Gerber con voladizo $AC$ empotrado en $A$ y viga $CB$ apoyada en $C$ y $B$, llevando fuerza $P = 20\,\mathrm{kN}$"}

:::definizione{#trave-portante-e-portata titolo="Tramos portantes y suspendidos de una viga"}
Un segmento de una viga Gerber es un **segmento de apoyo** si sus apoyos externos solos lo hacen isostático. Es un **segmento suspendido** si se apoya en otro segmento a través de una rótula interna. En la figura, el voladizo $AC$ es el segmento de apoyo porque su empotramiento lo restringe completamente. La viga $CB$ es el segmento suspendido porque sin la rótula $C$ su único apoyo restante sería el apoyo móvil en $B$.

Para el tramo suspendido, la rótula $C$ actúa como un apoyo articulado externo. Por tanto, el segmento $CB$ puede analizarse como una viga simplemente apoyada en $C$ y $B$.
:::

:::teorema{#ordine-di-calcolo titolo="Orden de análisis de una viga Gerber"}
Para encontrar las reacciones de una viga Gerber, comience con aquellos segmentos suspendidos que no llevan ningún otro segmento, luego vuelva a trabajar en los segmentos de apoyo. Para cada segmento suspendido, calcule sus reacciones de apoyo, incluida la fuerza de articulación. Aplicar esta fuerza en la dirección opuesta como una carga concentrada al final del segmento de apoyo. Este procedimiento se deriva del teorema de equilibrio para una estructura compuesta y el principio de acción y reacción.
:::

:::esempio{titolo="Análisis de la viga Gerber de la figura"}
El segmento suspendido $CB$ lleva la fuerza $P = 20\,\mathrm{kN}$ en el entrepaño, y, por tanto, $V_B = Y_C = 10\,\mathrm{kN}$, donde $Y_C$ es la fuerza que el voladizo ejerce sobre la viga $CB$. El cantilever $AC$ por tanto lleva una fuerza descendente a $C$ de magnitud $10\,\mathrm{kN}$, y su equilibrio da
$$
\begin{cases}
V_A - Y_C = 0 \\[4pt]
M_A - 4\,Y_C = 0
\end{cases}
\qquad\Longrightarrow\qquad
V_A = 10\,\mathrm{kN}, \quad M_A = 40\,\mathrm{kN\,m} .
$$
El momento de reacción en el empotramiento es en sentido antihorario. Como comprobación, el momento resultante respecto a $B$ de las fuerzas que actúan sobre toda la viga es $M_A - 8\,V_A + 2\,P = 40 - 80 + 40 = 0$.

::struttura{nodi="A,0,0;C1,4,0,-;C2,5,1.6,-;B,9,1.6" aste="A-C1;C2-B" vincoli="A,incastro,180" forze="7 1.6,0,-1.8,P;C1,0,-1.1,Y_C" reazioni="C2,0,1.1,Y_C;B,0,1.1,V_B;A,0,1.1,V_A" coppie="A,1,M_A" etichette="3.9,0.35,C;4.75,1.95,C" punti="4,0;5,1.6" titolo="El tramo suspendido $CB$, mostrado anteriormente, se analiza primero. La fuerza $Y_C$ actúa entonces sobre el voladizo $AC$ en la dirección opuesta"}

:::

:::attenzione
El segmento suspendido no siempre ejerce una fuerza hacia abajo sobre el segmento de apoyo. Si el segmento suspendido sobresale de su apoyo exterior, puede tender a elevarse en la rótula. Por ejemplo, la rótula $C$ se encuentra en $x = 2\,\mathrm{m}$ y el apoyo móvil $B$ en $x = 4\,\mathrm{m}$, con una fuerza hacia abajo de $10\,\mathrm{kN}$ en el extremo libre en $x = 5\,\mathrm{m}$. Tomando momentos para el segmento suspendido respecto a $C$ da $V_B = 15\,\mathrm{kN}$ y, por tanto, $Y_C = 10 - 15 = -5\,\mathrm{kN}$. La rótula mantiene el segmento suspendido hacia abajo, mientras que una fuerza hacia arriba de $5\,\mathrm{kN}$ actúa sobre el segmento de apoyo.
:::

## Bielas internas y uniones de bielas paralelas

Las rótulas son una forma de conectar cuerpos. En general, una conexión interna transmite las componentes de fuerza y de momento asociadas con los movimientos relativos que restringe.

:::definizione{#pendolo-interno titolo="Biela interna"}
Una **biela interna** es una barra recta articulada en ambos extremos que une dos cuerpos. Restringe solo el cambio de distancia entre sus puntos de unión, y, por tanto, impone una única restricción escalar y transmite una fuerza a lo largo de su eje. Lo desconocido es el esfuerzo axil $N$ en el enlace, tomada como positiva a tracción. Un ejemplo es un **tirante** de arco, que une los dos resortes y lleva el empuje.
:::

::::teorema{#asta-scarica-incernierata titolo="Barra sin carga articulada en ambos extremos"}
Considérese un cuerpo rígido unido al resto de una estructura solo por rótulas $P$ y $Q$ y que no soporta cargas aplicadas. Las fuerzas ejercidas sobre él en las dos rótulas son iguales y opuestas y actúan a lo largo de la línea $PQ$. El cuerpo, por tanto, actúa como una barra de dos fuerzas, incluso si su eje es curvo, e introduce solo una desconocida.

:::dimostrazione
Solo las dos fuerzas articuladas actúan sobre el cuerpo. El equilibrio de momento respecto a $P$ requiere que la fuerza aplicada en $Q$ tenga un momento cero alrededor de $P$, y, por tanto, su línea de acción pasa a través de $P$ y coincide con la línea $PQ$. El equilibrio de fuerza requiere entonces que la fuerza en $P$ sea opuesta a la de $Q$.
:::
::::

:::definizione{#doppio-pendolo-interno titolo="Unión interna de bielas paralelas"}
Una **unión interna de bielas paralelas** conecta dos cuerpos mediante dos bielas paralelas. Restringe la traslación relativa paralela a las bielas y la rotación relativa al tiempo que permite la traslación relativa perpendicular a las bielas. Por tanto, impone dos restricciones escalares y transmite una fuerza paralela a las bielas y un par. Cuando los eslabones son paralelos al eje de una viga, la conexión transmite esfuerzo axil y momento flector, sin fuerza transversal.

::struttura{nodi="A,0,0;C,4,0;B,7,0" aste="A-C;C-B" interni="C,doppio-pendolo,0" vincoli="A,incastro,180;B,carrello" carichi="A,B,0.6,0.6,q" quote="A,C,4 m,0.8;C,B,3 m,0.8" titolo="Viga con una conexión interna de bielas paralelas en $C$ y bielas paralelas al eje de la viga. Los dos tramos transmiten una fuerza horizontal y un par"}

:::

::::teorema{#equazione-ausiliaria-doppio-pendolo titolo="Ecuaciones auxiliares para bielas internas y uniones de bielas paralelas"}
Consideremos una estructura en equilibrio dividida en dos partes por una sola conexión interna. Las siguientes ecuaciones se aplican a las fuerzas externas (cargas y reacciones) que actúan en cualquiera de las partes.

- Si dos bielas paralelos discurren en la dirección $\vec{d}$, los componentes de las fuerzas en la dirección perpendicular a $\vec{d}$ suman a cero.
- Si la conexión es un enlace único con el eje $r$, la suma de los momentos respecto a cualquier punto en $r$ es cero.

En la viga mostrada, los eslabones paralelos no transmiten fuerza vertical, y, por tanto, el apoyo móvil $B$ soporta toda la carga sobre el segmento $CB$, dando $V_B = q \cdot \overline{CB}$.

:::dimostrazione
Para el primer caso, escriba el equilibrio de la fuerza para la parte aislada en la dirección perpendicular a los eslabones. La fuerza transmitida por la conexión es paralela a $\vec{d}$, y su par no contribuye al equilibrio de la fuerza. Por tanto, solo las fuerzas externas entran en la ecuación. Para el segundo caso, tome momentos sobre un punto en $r$. La fuerza del vínculo actúa a lo largo de $r$, y, por tanto, su momento respecto a ese punto es cero.
:::
::::

## Pórticos y estructuras de varios cuerpos

:::definizione{#portale-a-tre-cerniere titolo="Pórtico triarticulado"}
Un **pórtico triarticulado** consta de dos cuerpos en forma de L, cada uno formado por una columna y parte del travesaño. Están fijados al suelo en las bases $A$ y $E$ y conectados por una rótula interna $C$ en el travesaño. El pórtico tiene $n = 2$ y $s = 2 + 2 + 2 = 6$. Está determinado siempre que las rótulas $A$, $C$ y $E$ no se encuentren en una recta.

Las tres ecuaciones de equilibrio global y la ecuación auxiliar en $C$ determinan las cuatro reacciones externas. Las fuerzas articuladas de la articulación siguen entonces del equilibrio de cualquiera de los cuerpos.
:::

:::osservazione{#imposte-alla-stessa-quota}
Cuando los apoyos $A$ y $E$ de apoyo articulado están a la misma elevación, las reacciones horizontales $H_A$ y $H_E$ tienen un brazo de palanca cero alrededor de $A$ y $E$. Por tanto, la ecuación de momentos respecto a $A$ contiene solo $V_E$, y la de alrededor de $E$ contiene solo $V_A$. Por tanto, las reacciones verticales pueden encontrarse como para una viga simplemente apoyada en $A$ y $E$. La ecuación de rótula auxiliar en $C$ para cualquier parte contiene entonces solo una reacción horizontal desconocida.

Cuando los apoyos de clavija están a diferentes alturas, la ecuación de momento respecto a $A$ también contiene $H_E$, cuyo brazo de palanca es igual a la diferencia de elevación. Resolver esta ecuación junto con la ecuación auxiliar para la parte que contiene $E$. Las dos incógnitas son $H_E$ y $V_E$.
:::

:::definizione{#telaio-zoppo titolo="Pórtico con un pilar biarticulado"}
Un **pórtico con un pilar biarticulado** tiene un pilar articulado tanto en la base como en su unión con el dintel. Si esta columna no lleva carga, el teorema para una barra descargada anclada en ambos extremos muestra que transmite solo un esfuerzo axil. El pórtico se reduce entonces a un cuerpo en forma de L soportado por un apoyo articulado y un enlace, y sus reacciones se derivan de las tres ecuaciones de equilibrio para el cuerpo en forma de L.

::struttura{nodi="A,0,0;B,0,4;C,5,4;D,5,0" aste="A-B;B-C;C-D" cerniere="C" vincoli="A,cerniera;D,cerniera" forze="B,1.3,0,F" reazioni="A,1.1,0,H_A;A,0,1.1,V_A;D,0,1.1,V_D" quote="A,B,4 m,0.8;B,C,5 m,-0.6" titolo="Pórtico con un pilar biarticulado. El pilar $CD$ está articulado en $C$ y $D$ y no tiene cargas aplicadas, por lo que la reacción en $D$ es vertical"}

Con $F = 10\,\mathrm{kN}$ en $B$, tomar momentos para todo el pórtico respecto a $A$ da $5\,V_D - 4\,F = 0$, o $V_D = 8\,\mathrm{kN}$ hacia arriba. Las otras reacciones son $V_A = -8\,\mathrm{kN}$, o $8\,\mathrm{kN}$ hacia abajo, y $H_A = -10\,\mathrm{kN}$, u $10\,\mathrm{kN}$ hacia la izquierda.
:::

:::attenzione
Una columna con extremo de apoyo articulado actúa como una barra de dos fuerzas solo cuando no lleva carga aplicada. Con una carga sobre la columna, tal como la presión del viento, las fuerzas de la rótula ya no necesitan actuar a lo largo de su eje. La columna $CD$ de la figura, bajo una carga horizontal de $3\,\mathrm{kN/m}$, transmite una fuerza horizontal en $C$, y, por tanto, el pórtico debe separarse en sus dos cuerpos.
:::

## Arcos triarticulados y empuje

:::definizione{#arco-a-tre-cerniere titolo="Arco triarticulado"}
Un **arco triarticulado** consta de dos barras curvas o formadas por tramos rectos, articuladas al suelo en los **arranques** $A$ y $B$ y unidas mediante una articulación interna $C$ en la **clave**. La distancia horizontal entre los arranques es la **luz** $L$. La altura de la clave sobre la recta que une los arranques es la **flecha** $f$.

Bajo cargas verticales, los resortes también ejercen fuerzas horizontales dirigidas hacia adentro. Su magnitud común $H$ se llama **empuje**. Este empuje distingue un arco de una viga. Los pilares deben resistirlo, o un tirante debe llevarlo.
:::

::struttura{nodi="A,0,0;C,6,4;B,12,0" aste="0 0-1 1.222;1 1.222-2 2.222;2 2.222-3 3;3 3-4 3.556;4 3.556-5 3.889;5 3.889-6 4;6 4-7 3.889;7 3.889-8 3.556;8 3.556-9 3;9 3-10 2.222;10 2.222-11 1.222;11 1.222-12 0" cerniere="C" vincoli="A,cerniera;B,cerniera" carichi="0 4.6,12 4.6,0.9,0.9,q" reazioni="A,1.6,0,H;A,0,1.6,V_A;B,-1.6,0,H;B,0,1.6,V_B" quote="A,B,L,0.8;6 0,C,f,-0.6" titolo="Arco parabólico triarticulado bajo una carga $q$ uniforme sobre la proyección horizontal. Los apoyos ejercen un empuje hacia dentro $H$"}

::::teorema{#spinta-arco titolo="Reacciones de apoyo y empuje de un arco triarticulado"}
Consideremos un arco triarticulado con muelles $A$ y $B$ a la misma elevación bajo cargas verticales solamente. Sean $V_A^0$ y $V_B^0$ las reacciones y $M_C^0$ el momento flector en la sección de coordenada $x_C$ de la **viga simplemente apoyada equivalente**, una viga de luz $L$ sometida a las mismas cargas verticales en las mismas coordenadas horizontales. Entonces
$$
V_A = V_A^0 ,
\qquad
V_B = V_B^0 ,
\qquad
H = \frac{M_C^0}{f} ,
$$
donde $H$ es el empuje, con $H_A = H$ actuando a la derecha y $H_B = -H$ actuando a la izquierda. Si la carga $q$ es uniforme sobre la proyección horizontal y la corona está en el centro del tramo, $M_C^0 = \dfrac{qL^2}{8}$, entonces
$$
H = \frac{qL^2}{8f} .
$$
Por ejemplo, con $q = 10\,\mathrm{kN/m}$, $L = 16\,\mathrm{m}$ y $f = 4\,\mathrm{m}$, los resultados son $V_A = V_B = 80\,\mathrm{kN}$ y $H = \dfrac{10 \cdot 256}{32} = 80\,\mathrm{kN}$. El empuje es inversamente proporcional a la subida, y, por tanto, un arco más plano desarrolla un mayor empuje que uno más alto.

:::dimostrazione
Las reacciones horizontales caen de las ecuaciones para las reacciones verticales, y el empuje sigue de la ecuación auxiliar en $C$. El equilibrio de fuerza horizontal de todo el arco da $H_A + H_B = 0$ porque las cargas aplicadas son verticales. Escribir $H_A = H$ y $H_B = -H$. Las oscilaciones están a la misma elevación y, por tanto, las reacciones horizontales tienen un brazo de palanca cero respecto a $A$ y $B$. Las ecuaciones de momento respecto a $A$ y $B$ son por tanto, las mismas que para la viga simplemente apoyada equivalente. $V_A = V_A^0$ y $V_B = V_B^0$.

Ahora escribe la ecuación auxiliar para la parte $AC$ alrededor de $C$, tomando los momentos en sentido antihorario como positivos. La reacción $V_A$ actúa a $A$ una distancia $x_C$ a la izquierda de $C$ y tiene el momento $-V_A\,x_C$. La reacción $H$ actúa a $A$ una distancia $f$ por debajo de $C$ y tiene el momento $H f$. Las cargas verticales en la parte $AC$ tienen el mismo momento respecto a $C$ que en la viga equivalente porque sus brazos de las fuerzas dependen solo de sus coordenadas horizontales. Sumar este momento a $-V_A^0\,x_C$ da el negativo del momento flector $M_C^0$ en la viga equivalente. Por definición, este momento flector es el momento respecto a $C$ de las fuerzas a la izquierda de $C$, con tensión en las fibras inferiores tomada como positiva. La ecuación auxiliar es por tanto, $H f - M_C^0 = 0$, que da $H = \dfrac{M_C^0}{f}$. Para la carga uniforme, $V_A^0 = \dfrac{qL}{2}$ y
$$
M_C^0 = \frac{qL}{2} \cdot \frac{L}{2} - \frac{qL}{2} \cdot \frac{L}{4} = \frac{qL^2}{8} .
$$
:::
::::

:::osservazione{#meta-scarica}
Si una mitad del arco no está cargada, el teorema de la barra sin carga articulada en ambos extremos implica que la reacción en su arranque actúa a lo largo de la recta que une el arranque con la clave. Tres fuerzas actúan entonces sobre la otra mitad: la resultante de las cargas aplicadas, su reacción de resorte, y la fuerza transmitida en $C$. Las líneas de acción de tres fuerzas no paralelas en equilibrio deben encontrarse en un punto. La reacción en el resorte de la mitad cargada pasa por tanto que pasa por el punto $K$ donde la línea $BC$ intersecta la línea de acción de la carga.

::struttura{nodi="A,0,0;C,6,4;B,12,0" aste="0 0-1 1.222;1 1.222-2 2.222;2 2.222-3 3;3 3-4 3.556;4 3.556-5 3.889;5 3.889-6 4;6 4-7 3.889;7 3.889-8 3.556;8 3.556-9 3;9 3-10 2.222;10 2.222-11 1.222;11 1.222-12 0" cerniere="C" vincoli="A,cerniera;B,cerniera" forze="3 3,0,-2,P" tratteggi="12,0 3,6;0,0 3,6;3,3 3,6" punti="3,6,K" quote="A,3 0,3 m,0.8;3 0,B,9 m,0.8" titolo="La mitad $CB$ se descarga. La reacción en $B$ actúa a lo largo de $BC$, y la reacción en $A$ pasa a través del punto $K$"}

Con $L = 12\,\mathrm{m}$, $f = 4\,\mathrm{m}$ y $P = 12\,\mathrm{kN}$ en $x = 3\,\mathrm{m}$, la viga equivalente da $V_A = 9\,\mathrm{kN}$ y $V_B = 3\,\mathrm{kN}$. La línea $BC$ se eleva $4\,\mathrm{m}$ veces por cada $6\,\mathrm{m}$ horizontalmente, y, por tanto, $H = \dfrac{6}{4}\,V_B = 4{,}5\,\mathrm{kN}$, de acuerdo con la fórmula $H = \dfrac{M_C^0}{f} = \dfrac{3 \cdot 6}{4}\,\mathrm{kN}$. La línea $AK$ tiene una pendiente $\dfrac{6}{3} = 2$, y de hecho $\dfrac{V_A}{H_A} = \dfrac{9}{4{,}5} = 2$.
:::

## Cargas aplicadas en las rótulas

:::osservazione{#carico-nella-cerniera}
Una fuerza aplicada directamente en una rótula interna debe asignarse a uno de los cuerpos conectados, por ejemplo, al tramo suspendido, al extremo del tramo de apoyo o al apoyo articulado de rótula tratado como un cuerpo separado. Las reacciones externas son independientes de esta elección porque la fuerza aparece en las ecuaciones globales en el mismo punto, cualquiera que sea el cuerpo que la reciba. Las fuerzas de unión articuladas cambian, dado que la fuerza aplicada ahora se incluye en un lado de la conexión u otro.

Consideremos una viga Gerber con la rótula fija en voladizo $AC$ $C$ en $x = 2\,\mathrm{m}$, el apoyo móvil $B$ en $x = 6\,\mathrm{m}$ y la fuerza $P = 12\,\mathrm{kN}$ en $C$. Cada asignación da $V_B = 0$, $V_A = 12\,\mathrm{kN}$ y $M_A = 24\,\mathrm{kN\,m}$. Si $P$ actúa sobre el segmento $CB$, la rótula transmite $Y_C = 12\,\mathrm{kN}$. Si actúa en el voladizo, $Y_C = 0$.

Para un par aplicada, su asignación es parte de los datos del problema. Una rótula no transmite ningún par, y, por tanto, un par aplicado "en $C$" actúa en solo uno de los dos cuerpos, que debe especificarse.
:::

## Procedimiento de solución y comprobación

:::osservazione{#procedura-strutture-composte}
Para analizar una estructura de compuesto isostática, proceda de la siguiente manera.

- Identificar los cuerpos y las restricciones, verificar que $s = 3n$, y verificar que las restricciones estén dispuestas adecuadamente.
- Dibujar el diagrama de cuerpo libre de toda la estructura con las reacciones externas positivas a lo largo de los ejes de coordenadas. Reemplaza cada carga distribuida por su resultante, segmento por segmento. Una carga que se extiende a través de una rótula debe dividirse entre los dos cuerpos.
- Escribir las ecuaciones globales y una ecuación auxiliar para cada conexión interna. Elegir centros de momento para reducir el número de incógnitas por ecuación. Tomar momentos sobre un apoyo articulado elimina sus dos componentes de reacción.
- Separar la estructura en cuerpos y determinar las fuerzas de conexión interna del equilibrio de un cuerpo.
- Indicar la dirección de cada reacción.
:::

:::osservazione{#verifica-globale}
Una vez que se han determinado todas las incógnitas, una ecuación de equilibrio no utilizada en la solución debe dar cero. Una comprobación habitual es tomar momentos para toda la estructura sobre un punto diferente, o para comprobar el equilibrio del cuerpo que no se utilizó para encontrar las fuerzas de articulación articuladas. La segunda comprobación también prueba las direcciones asignadas a las fuerzas internas. En el segundo cuerpo las fuerzas articuladas de la articulación deben tener los signos opuestos a los asignados en el primero.

Para el pórtico con fuerza horizontal $F = 12\,\mathrm{kN}$ en el ejemplo de la ecuación auxiliar, tomar momentos para todo el pórtico respecto a $C$ da
$$
-3\,V_A + 3\,H_A + 3\,V_E + 3\,H_E + 0 \cdot F = 18 - 18 + 18 - 18 = 0 ,
$$
porque la fuerza $F$ actúa a la altura de $C$ y, por tanto, tiene un brazo de palanca cero alrededor de $C$.
:::
