---
titolo: "Estructuras hiperestáticas y trabajo virtual"
sommario: "Método de las fuerzas para vigas elásticas con una o dos incógnitas hiperestáticas, asientos de los apoyos y deformaciones térmicas."
---

## Equilibrio y compatibilidad

:::definizione{#schema-primario titolo="Estructura isostática de referencia"}
Una estructura es **hiperestática** si es estable y hay más de un conjunto de reacciones en los apoyos que satisface las ecuaciones de equilibrio. El número de reacciones independientes que el equilibrio por sí solo no puede determinar es el grado de hiperestaticidad. En el **método de las fuerzas**, se elige ese número de fuerzas o momentos desconocidos, llamados incógnitas hiperestáticas, y se suprimen los vínculos correspondientes. La estructura restante debe ser estable y isostática. Se llama estructura primaria.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,incastro,180;B,carrello" carichi="A,B,0.72,0.72,q" quote="A,B,L" titolo="Viga empotrada en A y apoyada en B"}

La viga mostrada tiene un empotramiento en $A$ y un apoyo vertical en $B$. El empotramiento restringe dos traslaciones y una rotación. El apoyo en $B$ suministra una reacción vertical adicional. Hay tres ecuaciones independientes de equilibrio en el plano, y, por tanto, una de las cuatro reacciones permanece indeterminada. Un posible redundante es la reacción $X=R_B$, tomada como positiva hacia arriba. La retirada del apoyo deja un voladizo empotrado en $A$, que es una estructura primaria estable.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,incastro,180" carichi="A,B,0.72,0.72,q" reazioni="B,0,1.05,X" quote="A,B,L" titolo="Estructura primaria con fuerza redundante X"}

La reacción de momento en el empotramiento es otra posible redundante. En ese caso, se libera la rotación en $A$ mientras ambas traslaciones permanecen restringidas. La estructura primaria es una viga simplemente apoyada en ambos extremos. El par desconocido se aplica en la sección $A$, y la rotación debe ser cero. Ambas opciones dan la misma respuesta elástica porque ambas restauran las restricciones originales.
:::

:::attenzione{titolo="Estabilidad de la estructura liberada"}
Contar las reacciones ayuda a identificar posibles liberaciones. Su disposición debe comprobarse por separado. Si solo se libera la restricción horizontal en el extremo empotrado en este ejemplo, los apoyos restantes permiten que toda la viga se traslade horizontalmente como un cuerpo rígido. La estructura todavía tiene tres reacciones, pero es inestable y no puede servir como estructura primaria para una carga horizontal arbitraria.
:::

:::osservazione{titolo="Liberación de vínculos internos y desplazamientos relativos"}
Una liberación también puede ser interna. Por ejemplo, la inserción de una rótula en un nudo continua permite que las secciones transversales adyacentes giren una con respecto a la otra. Si la estructura articulada es estable, la aplicación de pares iguales y opuestos restaura la continuidad rotacional. La coordenada de desplazamiento conjugada a estas pares es la diferencia entre las dos rotaciones. De hecho, si los pares son $X$ y $-X$ y las rotaciones en sentido antihorario son $\varphi_1$ y $\varphi_2$, su trabajo es $X(\varphi_1-\varphi_2)$. En la unión continua, la condición de compatibilidad es por tanto, $\varphi_1-\varphi_2=0$.

El mismo razonamiento se aplica cuando una traslación relativa se libera en una conexión interna. La fuerza desconocida actúa en direcciones opuestas en las dos partes, y la ecuación de compatibilidad implica la diferencia entre sus desplazamientos en la dirección de la fuerza. Las incógnitas y sus direcciones positivas pueden así elegirse por separado mientras cada fuerza permanece emparejada con su desplazamiento conjugado.
:::

:::esempio{titolo="Apoyos intermedios de un puente continuo de varios vanos"}
El histórico puente Tacoma tiene vigas de hormigón armado que son continuas en varios tramos. Para una viga continuo, el equilibrio general da menos ecuaciones que reacciones verticales desconocidas. Se añade una condición de desplazamiento en cada apoyo retirado para formar la estructura primaria.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/ponte-continuo.webp" alt="Fotografía de archivo de una pila y de la parte inferior del puente North Twenty-First Street" width="828" height="1024" loading="lazy" decoding="async"><figcaption>Apoyos intermedios de un puente continuo de varios vanos. Fotografía redimensionada de <a href="https://commons.wikimedia.org/wiki/File:DETAIL_VIEW_OF_SOUTHEAST_COLUMN%2C_LOOKING_NORTHEAST_-_North_Twenty-First_Street_Bridge%2C_North_Twenty-first_Street_spanning_Buckley_Gulch%2C_Tacoma%2C_Pierce_County%2C_WA_HAER_WASH%2C27-TACO%2C10-11.tif">Historic American Engineering Record</a>, <a href="https://creativecommons.org/publicdomain/mark/1.0/">dominio público</a>.</figcaption></figure>
:::

## Trabajo virtual y cargas unitarias

::::teorema{#lavori-virtuali titolo="Métodos de la fuerza unitaria y del momento unitario"}
Considerar una estructura hecha de vigas linealmente elásticas con pequeños desplazamientos y apoyos fijos, y asuma que se deforma al doblarse y bajo carga axial. Buscamos un desplazamiento o rotación en una dirección específica. Las acciones internas reales son el momento $M$ de flexión y la fuerza $N$ axial. Construir un segundo sistema en equilibrio sobre la misma estructura aplicando una fuerza unitaria en la dirección de la traslación deseada, o un par de unidades en la dirección de la rotación deseada. Deje $m$ y $n$ denoten las acciones internas virtuales por unidad de la carga aplicada. El valor de la coordenada de desplazamiento deseada es

$$
\delta=\sum_{\text{barras}}\int
\left(\frac{Mm}{EI}+\frac{Nn}{EA}\right)\mathrm dx.
$$

:::dimostrazione
El principio del trabajo virtual iguala el trabajo externo de las cargas virtuales a través de los desplazamientos reales a su trabajo interno a través de las deformaciones reales. Las reacciones virtuales no funcionan porque los apoyos reales no se mueven. El trabajo externo por unidad de carga virtual es igual a la coordenada de desplazamiento individual buscada. El trabajo interno contiene el producto del momento virtual por la curvatura elástica $\dfrac{M}{EI}$, con signos coherentes, y el producto del esfuerzo axil virtual por la deformación axial elástica $\dfrac{N}{EA}$. Sumar sobre todas las barras da la identidad declarada.
:::

El sistema virtual no soporta ninguna de las cargas reales. Las deformaciones en la integral de trabajo todavía pertenecen al sistema real. La rigidez a la flexión $EI$ puede variar de un segmento al siguiente. En ese caso, cada segmento se integra utilizando su propia rigidez. Si el modelo incluye deformación por cortante o torsión, el trabajo interno también incluye los productos correspondientes de acciones internas virtuales y deformaciones reales.
::::

:::esempio{titolo="Carga puntual en el vano y flecha resultante en el extremo"}
Un voladizo de la luz $L$ lleva una fuerza $P$ hacia abajo a una distancia $a$ de su extremo empotrado. El sistema virtual tiene una fuerza unitaria hacia abajo en la punta porque la flecha requerida $v_B$ se toma como positiva hacia abajo.

::struttura{nodi="A,0,0;C,2,0;B,5,0" aste="A-B" vincoli="A,incastro,180" forze="C,0,-1.0,P" quote="A,C,a;C,B,L − a" titolo="Sistema real con fuerza P en C"}

::struttura{nodi="A,0,0;C,2,0;B,5,0" aste="A-B" vincoli="A,incastro,180" forze="B,0,-1.0,1" quote="A,C,a;C,B,L − a" titolo="Sistema virtual con una fuerza unitaria descendente en B"}

El momento real es $-P(a-x)$ entre el extremo empotrado y la carga, y cero entre la carga y la punta. El momento virtual es $-(L-x)$ en todo el voladizo. El segmento más allá de la carga no contribuye al trabajo interno porque $M=0$ allí. Con la constante $EI$,

$$
v_B=\frac{P}{EI}\int_0^a(a-x)(L-x)\,\mathrm dx
=\frac{Pa^2(3L-a)}{6EI}.
$$

El producto de los momentos es positivo sobre el segmento que contribuye a la integral. El desplazamiento es por tanto positivo en la dirección de la carga virtual. Para $P=18\,\mathrm{kN}$, $a=2\,\mathrm m$, $L=5\,\mathrm m$ y $EI=12\,000\,\mathrm{kN\,m^2}$, el resultado es $13\,\mathrm{mm}$. Un par virtual en sentido antihorario en la punta daría en cambio la rotación positiva medida en sentido antihorario.
:::

:::esempio{titolo="Cálculo de un giro con un momento unitario"}
Deje que un voladizo del tramo $L$ lleve una carga $q$ descendente uniforme, y encuentre la rotación de la punta, tomando la rotación en sentido antihorario como positiva. Un par de unidades en sentido antihorario en la punta produce el diagrama de momento virtual constante $m=1$. El momento real es $-\dfrac q2(L-x)^2$. Por tanto

$$
\varphi_B=\int_0^L\frac{M}{EI}\,\mathrm dx=-\frac{qL^3}{6EI}
$$

para una rigidez de flexión constante. El signo negativo indica la rotación en sentido horario. Para $q=9\,\mathrm{kN/m}$, $L=4\,\mathrm m$ y $EI=8\,000\,\mathrm{kN\,m^2}$, el resultado es $-0{,}012\,\mathrm{rad}$. La curva elástica da el mismo signo porque la flecha hacia abajo aumenta desde el extremo empotrado hasta la punta. Con la convención usada en este curso, la rotación en sentido antihorario es $-v'$.

Para una barra de tensión con dos segmentos en serie, se puede aplicar una fuerza unitaria axial en la punta. El esfuerzo axil virtual es una en cada segmento, y la contribución de flexión es cero. La fórmula da la suma de los alargamientos axiales, usando la rigidez de cada segmento.
:::

## Una fuerza hiperestática

::::teorema{#metodo-forze titolo="Ecuación de compatibilidad para una incógnita hiperestática"}
Considerar una estructura linealmente elástica con un grado de hiperestaticidad. Elegir una dirección positiva para la fuerza redundante o el par $X$ en la estructura primaria. Mida la coordenada de desplazamiento prescrita por el sistema de retención liberado en la misma dirección. Sea $\delta_0$ la coordenada de desplazamiento bajo las cargas externas y $f_{11}$ su valor bajo una carga unitaria que actúa en la dirección positiva de $X$. Si la restricción original prescribe el valor $\Delta$, la compatibilidad requiere

$$
\delta_0+f_{11}X=\Delta,
\qquad
X=\frac{\Delta-\delta_0}{f_{11}}.
$$

:::dimostrazione
Por linealidad, el desplazamiento debido a $X$ es $X$ veces el desplazamiento debido a la carga unitaria. El desplazamiento total es, por tanto, $\delta_0+Xf_{11}$. La restricción original permite solamente el valor $\Delta$, que impone la ecuación de compatibilidad. Para una viga que se deforma en flexión y extensión axial, la aplicación de trabajo virtual al mismo sistema de carga unitaria da $f_{11}=\int\bigl(\dfrac{m^2}{EI}+\dfrac{n^2}{EA}\bigr)\,\mathrm dx$, sumadas sobre todas las barras. El coeficiente es positivo si la carga unitaria produce deformación en el modelo.
:::

La flexibilidad traslacional por unidad de fuerza se mide en $\mathrm{m/kN}$. Mayor flexibilidad significa que una fuerza menor produce la misma corrección de desplazamiento. Una vez que se conoce $X$, todas las reacciones y acciones internas siguen añadiendo los efectos de $X$ a los de las cargas aplicadas.
::::

:::esempio{titolo="Reacción del apoyo bajo carga uniforme"}
Retire el apoyo de la punta y tome $X$ como positivo hacia arriba. El diagrama de momento real para el voladizo es $M_0(x)=-\dfrac q2(L-x)^2$, donde $q$ es la carga descendente uniforme. El diagrama de momentos para la fuerza unitaria ascendente es $m_1(x)=L-x$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,incastro,180" diagramma="0,0,6,0,-(6-s)^2/2" verso=-1 numeri=0 segni=1 titolo="Momento flector real en el voladizo cargado uniformemente, con las fibras superiores en tensión"}

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,incastro,180" reazioni="B,0,1.05,1" diagramma="0,0,6,0,6-s" verso=-1 numeri=0 segni=1 titolo="Momento flector en el voladizo bajo una fuerza unitaria hacia arriba"}

Los diagramas de momento real y de unidad de carga tienen signos opuestos. En consecuencia, $\delta_0$ es negativo, lo que significa que la punta se mueve hacia abajo. Para la constante $EI$, esto da

$$
\begin{aligned}
\delta_0&=-\frac{q}{2EI}\int_0^L (L-x)^3\,\mathrm dx
=-\frac{qL^4}{8EI},\\[5pt]
f_{11}&=\frac1{EI}\int_0^L (L-x)^2\,\mathrm dx
=\frac{L^3}{3EI}.
\end{aligned}
$$

Para un puntal estacionario $\Delta=0$, y, por tanto, $R_B=\dfrac{3qL}{8}$. Si es $L=6\,\mathrm m$ y $q=8\,\mathrm{kN/m}$, el resultado es $R_B=18\,\mathrm{kN}$. La rigidez se cancela porque es la misma en todos los segmentos y en ambos casos de carga. Si la rigidez varía a lo largo de la viga, cada segmento debe integrarse por separado.
:::

:::esempio{titolo="Un voladizo con dos segmentos de diferente rigidez"}
Retire el puntal del voladizo y considere una carga uniforme de intensidad $q$. La rigidez es $K$ en la mitad más cercana al extremo empotrado y $\dfrac K2$ en la mitad más cercana a la punta. El equilibrio determina los diagramas de momento en la estructura primaria, y, por tanto, son los mismos que para un voladizo uniforme. En ambas integrales, sin embargo, la mitad más flexible lleva el doble de peso. Tomando $w=L-x$ como la distancia desde la punta da

$$
\begin{aligned}
f_{11}
&=\frac1K\left(2\int_0^{\frac L2}w^2\,\mathrm dw+\int_{\frac L2}^L w^2\,\mathrm dw\right)
=\frac{3L^3}{8K},\\[4pt]
\delta_0
&=-\frac{q}{2K}\left(2\int_0^{\frac L2}w^3\,\mathrm dw+\int_{\frac L2}^L w^3\,\mathrm dw\right)
=-\frac{17qL^4}{128K}.
\end{aligned}
$$

La reacción en el puntal estacionario es por tanto, $\dfrac{17qL}{48}$, en comparación con $\dfrac{3qL}{8}=\dfrac{18qL}{48}$ para rigidez uniforme. Las dos integrales explican la diferencia. El término de carga se pondera por $w^3$ y el término de flexibilidad por $w^2$. La mitad más flexible, cerca de la punta, contribuye relativamente más al denominador. Por tanto, se necesita una reacción más pequeña para llevar la flecha a cero.
:::

## Dos incógnitas hiperestáticas y matriz de flexibilidad

:::teorema{#due-ridondanze titolo="Compatibilidad con dos incógnitas hiperestáticas"}
Sean $X_1$ y $X_2$ las cargas sobre la estructura primaria que restablezcan las dos restricciones liberadas. La referencia $f_{ij}$ indica la coordenada de desplazamiento $i$ producida por la carga unitaria $j$. Hay una ecuación de compatibilidad para cada versión:

$$
\begin{cases}
f_{11}X_1+f_{12}X_2=\Delta_1-\delta_{01},\\
f_{21}X_1+f_{22}X_2=\Delta_2-\delta_{02}.
\end{cases}
$$

Para doblarse solo, $f_{ij}$ es la integral de $\dfrac{m_i m_j}{EI}$ sumada sobre todas las barras. El intercambio de los dos factores en el producto deja su valor sin cambios, y, por tanto, $f_{12}=f_{21}$. El término fuera de la diagonal describe cómo una fuerza afecta al conjugado de coordenadas de desplazamiento a la otra fuerza. Por tanto, las dos ecuaciones deben resolverse simultáneamente.

Para cualquier par de valores reales $a_1,a_2$, la forma cuadrática de la matriz es igual a la integral de $\dfrac{(a_1m_1+a_2m_2)^2}{EI}$. Este valor es positivo para cada par distinto de cero si los diagramas de momentos de unidad-carga son linealmente independientes en el modelo de deformación. La matriz es entonces invertible. Si se ha descuidado una deformación necesaria, como el alargamiento axial de un tirante que actúa como apoyo, el modelo debe reconsiderarse antes de resolver el sistema.
:::

:::esempio{titolo="Dos apoyos verticales en un mismo voladizo"}
Una viga de longitud $6\,\mathrm m$ está empotrada en $A$ y soportada en $B$ y $C$, a distancias $3\,\mathrm m$ y $6\,\mathrm m$ de $A$. Las incógnitas son las dos reacciones verticales, tomadas como positivas hacia arriba. La liberación de los apoyos deja un voladizo. El diagrama de momentos de carga unitaria para $B$ es $3-x$ en el segmento $AB$ y se anula en $BC$. El diagrama de momentos de carga unitaria para $C$ es $6-x$ en todo el tramo.

::struttura{nodi="A,0,0;B,3,0;C,6,0" aste="A-B;B-C" vincoli="A,incastro,180;B,carrello;C,carrello" carichi="A,C,0.7,0.7,q" quote="A,B,3 m;B,C,3 m" titolo="Viga con dos apoyos verticales redundantes"}

Con distancias en metros y constante $EI$, los coeficientes multiplicados por $EI$ siguen integrando los productos de los diagramas de momento. Por ejemplo, $EI f_{BC}=\int_0^3(3-x)(6-x)\,\mathrm dx=\dfrac{45}{2}\,\mathrm{m^3}$. La carga uniforme de $14\,\mathrm{kN/m}$ hace que tanto $\delta_{0B}$ como $\delta_{0C}$ sean negativos. Con las reacciones expresadas en kilonewtons, el sistema numérico es

$$
\begin{cases}
9R_B+22{,}5R_C=803{,}25,\\
22{,}5R_B+72R_C=2\,268.
\end{cases}
$$

La solución es $R_B=48\,\mathrm{kN}$ y $R_C=16{,}5\,\mathrm{kN}$. El equilibrio vertical da una reacción de $84-48-16{,}5=19{,}5\,\mathrm{kN}$ en $A$. La reacción media es mayor que la reacción de punta, aunque la punta tiene una mayor flexibilidad directa. Cada reacción también depende de la interacción entre las dos coordenadas de desplazamiento.
:::

:::esempio{titolo="Liberación del giro en ambos empotramientos"}
Una viga prismática bajo una carga uniforme está empotrada en ambos extremos. En el modelo de doblado, las rotaciones de extremo se liberan mientras que los desplazamientos verticales permanecen restringidos. En la viga simplemente apoyada resultante, el momento debido a la carga es $\dfrac q2 x(L-x)$. Por simetría, los momentos flectores internos en los dos extremos son iguales. Denota su valor común por $M_e$. Las pares externas iguales y opuestas añaden entonces una contribución constante $M_e$ al diagrama de momentos.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" carichi="A,B,0.7,0.7,q" coppie="A,1,X_A;B,-1,X_B" quote="A,B,L" titolo="Viga con rotación liberada en ambos extremos"}

Ambas rotaciones finales deben se anular en la estructura original, y, por tanto, su diferencia también debe se anular. Esta diferencia es la integral de $\dfrac{M}{EI}$ a lo largo de la viga. Para una rigidez constante, $\dfrac{qL^3}{12}+M_eL=0$, que da $M_e=-\dfrac{qL^2}{12}$. La condición de la diferencia es suficiente aquí porque la simetría hace que las dos rotaciones finales sean iguales y opuestas. Para cargas asimétricas, las dos condiciones se imponen por separado.
:::

## Asientos prescritos de los apoyos

:::osservazione{#cedimenti titolo="Desplazamiento prescrito en un apoyo"}
Un asentamiento prescrito es un desplazamiento conocido de un punto de apoyo. Cuando se libera ese apoyo, la coordenada de desplazamiento correspondiente de la estructura debe ser igual al valor prescrito. Si la reacción es positiva hacia arriba y el apoyo se mueve hacia abajo $s$, entonces $\Delta=-s$. Una restricción rotacional se trata de la misma manera comparando la dirección positiva del par con la de la rotación prescrita.

::struttura{nodi="A,0,0;B,4,0" aste="A-B" vincoli="A,incastro,180;B,carrello" carichi="A,B,0.58,0.58,q" tratteggi="0,0 1,-0.02 2,-0.08 3,-0.17 4,-0.25" frecce="4.65,0.03,4.65,-0.32,s" quote="A,B,L" titolo="Asiento impuesto en el apoyo del extremo libre, exagerado en el dibujo"}

Para un voladizo apoyado bajo una carga uniforme, el resultado es $R_B=\dfrac{3qL}{8}-\dfrac{3EI}{L^3}s$. El término debido a la liquidación es negativo. Bajar el apoyo lo acerca a la posición que alcanzaría la punta en el voladizo sin punta. Si la reacción calculada invierte la dirección, un apoyo unilateral pierde el contacto, y el análisis debe usar la estructura con ese apoyo desenganchado. Una restricción bilateral puede ejercer fuerza en cualquier dirección.
:::

:::esempio{titolo="Asiento relativo a la cuerda"}
Considerar una viga continua en tres apoyos simples. Con el apoyo medio eliminado, los apoyos finales pueden asentarse en diferentes cantidades. En ausencia de cargas, una pequeña rotación del cuerpo rígido lleva la viga simplemente apoyada sobre el cordón que une las nuevas posiciones finales. El asentamiento que induce a doblarse en la estructura original es, por tanto, el asentamiento de su apoyo medio en relación con esa cuerda.

Por ejemplo, si los extremos se mueven hacia abajo en $2\,\mathrm{mm}$ y $6\,\mathrm{mm}$ y los tramos son iguales, el punto medio del cordón se mueve hacia abajo en $4\,\mathrm{mm}$. Un desplazamiento hacia abajo igual del apoyo medio proporciona una configuración compatible sin reacciones debidas a la sedimentación. Si el apoyo medio se mueve hacia abajo $5\,\mathrm{mm}$, la viga debe desviarse un milímetro adicional con relación al cordón en el centro del tramo.
:::

:::osservazione{titolo="Trabajo de las reacciones virtuales en los asientos de los apoyos"}
Si el sistema virtual retiene los apoyos de asentamiento, sus reacciones pueden hacer trabajar a través de los desplazamientos de apoyo reales. Con positivo ascendente, una reacción virtual vertical $R^\ast$ en un apoyo que se mueve hacia abajo en $s$ contribuye $-R^\ast s$ al trabajo externo. Esta contribución es conocida porque tanto la reacción virtual como el asentamiento son conocidos.

En el método de fuerza se libera la restricción redundante, y, por tanto, no hay reacción de apoyo virtual en esa restricción. Su liquidación aparece en el lado derecho como el valor prescrito $\Delta$. Cualquier asentamiento de apoyos retenidos en la estructura primaria contribuye en cambio al desplazamiento inicial $\delta_0$. Las dos opciones de sistema virtual dan por tanto, la misma relación de desplazamiento.
:::

## Cambios de temperatura y expansión restringida

:::esempio{#temperatura titolo="Barra impedida axialmente en ambos extremos"}
Un aumento uniforme de temperatura $\Delta T$ produce una deformación axial $\varepsilon_T=\alpha\Delta T$ en una barra libre, donde $\alpha$ es el coeficiente de expansión térmica. Si la distancia entre los extremos permanece fija, la deformación elástica debe compensar la deformación térmica. Para una barra uniforme de área de sección transversal $A$ y módulo de Young $E$, el alargamiento total es

$$
\Delta L=\frac{NL}{EA}+\alpha\Delta T L.
$$

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,incastro,180;B,incastro,0" quote="A,B,L" etichette="2.5,0.55,ΔT uniforme" titolo="Barra sujeta axialmente en ambos extremos y calentada uniformemente"}

La imposición $\Delta L=0$ da $N=-EA\alpha\Delta T$. Para el calentamiento, el signo indica compresión. Para enfriar, indica tensión. La longitud se cancela porque ambos alargamientos son proporcionales a $L$. Este resultado describe la configuración recta. Una barra delgada a compresión también puede requerir un análisis de estabilidad.

Si dos segmentos consecutivos tienen rigideces y expansiones térmicas diferentes, y no se aplica fuerza en el nudo, el esfuerzo axil $N$ es la misma en ambos segmentos. Sus alargamientos se añaden utilizando la rigidez y la temperatura de cada segmento:

$$
N\left(\frac{L_1}{EA_1}+\frac{L_2}{EA_2}\right)
+\alpha_1\Delta T_1 L_1+\alpha_2\Delta T_2 L_2=0.
$$

La articulación puede moverse incluso cuando los extremos de la barra están fijos. La condición requiere que la suma de los alargamientos desaparezca, y, por tanto, un segmento puede alargarse mientras que el otro se acorta en la misma cantidad.
:::

## Curvatura térmica y verificación de resultados

:::definizione{#curvatura-termica titolo="Curvatura libre causada por un gradiente de temperatura"}
Si la temperatura varía a través de la profundidad, las diferentes fibras estructurales de la viga tienen diferentes deformaciones térmicas libres. Para un material homogéneo con una variación lineal de la temperatura a través de la profundidad, la deformación térmica es una función lineal de la coordenada de profundidad más una constante. Por tanto, una sección transversal libre puede expandirse en su centroide, y su rotación puede variar a lo largo de la viga. Denota la curvatura libre por $\kappa_T$, definida como $v_T''$ con $v_T$ positivo hacia abajo. Cuando un momento flector está presente,

$$
v''=-\frac{M}{EI}+\kappa_T.
$$

Para un voladizo con un extremo empotrado estacionario y constante $\kappa_T$, la solución libre satisface $v_T(0)=v_T'(0)=0$. La integración dos veces da $v_T(L)=\dfrac{\kappa_T L^2}{2}$. Si se añade un apoyo estacionario en la punta, una reacción ascendente debe cancelar la flecha térmica positiva. Con $L=5\,\mathrm m$, $EI=10\,000\,\mathrm{kN\,m^2}$ y $\kappa_T=2\cdot10^{-3}\,\mathrm{m^{-1}}$, la punta libre se movería hacia abajo $25\,\mathrm{mm}$ veces y la reacción requerida sería $6\,\mathrm{kN}$.

El cálculo del trabajo virtual debe incluir la contribución de las deformaciones iniciales. Con la convención de signos utilizada en este capítulo, el término térmico es $\int(n\varepsilon_T-m\kappa_T)\,\mathrm dx$. El signo menos se deduce de la definición $v_T''=\kappa_T$ porque el momento flector positivo está conjugado con la curvatura $-v''$. Alternativamente, el desplazamiento térmico de la estructura primaria se puede encontrar por integración directa de las deformaciones libres.
:::

:::osservazione{titolo="De la diferencia de temperatura a la curvatura"}
Con el eje $y$ apuntando hacia arriba, la deformación longitudinal libre a la altura $y$ es $\alpha\Delta T(y)$. La diferencia de deformación entre las fibras superior e inferior es $\alpha(\Delta T_{\mathrm{superior}}-\Delta T_{\mathrm{inferior}})$. En una viga plana, esta diferencia es $h v_T''$, donde $h$ es la distancia entre las dos fibras. Por tanto

$$
\kappa_T=\frac{\alpha(\Delta T_{\mathrm{superior}}-\Delta T_{\mathrm{inferior}})}{h}.
$$

Por ejemplo, con $\alpha=10^{-5}\,\mathrm{K^{-1}}$, $h=0{,}20\,\mathrm m$, y una diferencia de temperatura de $20\,\mathrm K$ entre las fibras superior e inferior, el resultado es $\kappa_T=10^{-3}\,\mathrm{m^{-1}}$. Si ambas fibras experimentan el mismo aumento de temperatura, su diferencia se anula y la curvatura libre es cero. Todavía puede estar presente una deformación térmica axial uniforme. Las dos contribuciones son independientes en el modelo lineal.
:::

:::teorema{#castigliano titolo="Teorema de Castigliano"}
Para una estructura linealmente elástica con apoyos fijos y sin deformaciones impuestas, la derivada de la energía de deformación con respecto a una fuerza aplicada da el desplazamiento en la dirección de esa fuerza. La diferenciación con respecto a un par da la rotación en la dirección del par. La prueba y el uso de cargas ficticias se desarrollan en el capítulo sobre métodos energéticos y el método de desplazamiento.
:::

:::osservazione{titolo="Comprobaciones independientes de equilibrio y compatibilidad"}
Una solución de fuerza-método debe satisfacer tanto el equilibrio como la compatibilidad. El equilibrio puede ser comprobado tomando momentos sobre un punto distinto al utilizado para calcular las reacciones. La compatibilidad puede comprobarse reconstruyendo la curva elástica o recalculando un desplazamiento con un sistema virtual diferente. Para un apoyo de asentamiento, el resultado debe ser igual al valor prescrito, mientras que un apoyo estacionario debe tener un desplazamiento cero. Para una barra calentada con extremos restringidos, el residuo a comprobar es la suma de los alargamientos térmico y elástico.
:::
