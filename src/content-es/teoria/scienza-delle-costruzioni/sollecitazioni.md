---
titolo: "Esfuerzo axil, esfuerzo cortante y momento flector"
sommario: "El equilibrio de una sección permite obtener los esfuerzos y momentos internos y explica las pendientes, los saltos, los valores extremos y los cambios de signo en los diagramas de vigas y pórticos."
---

## Esfuerzos y momentos internos y sus sentidos positivos

:::definizione{#convenzione-ntm titolo="Convenio de signos para una viga horizontal"}
Para examinar la carga dentro de una viga en un punto dado, introduzca un corte imaginario. La parte retirada ejerció una distribución de fuerzas sobre la parte restante a través de la superficie de corte. El equilibrio de la porción aislada determina la resultante de esas fuerzas y su momento respecto al punto donde el eje estructural de la viga cruza la sección.

Consideremos una viga horizontal con el eje $x$ a la derecha y el eje $y$ hacia arriba. En la cara de corte del segmento izquierdo, utilice las siguientes direcciones positivas.

- El **esfuerzo axil** $N$ es positiva a la derecha. En los dos segmentos las flechas positivas separan las caras, y, por tanto, $N>0$ significa tensión.
- El **esfuerzo cortante** $T$ es positivo hacia abajo. En caras opuestas de un elemento de viga, las dos flechas positivas tienden a girar el elemento en sentido horario.
- El **momento flector** $M$ es positivo en sentido antihorario. Para doblar la viga horizontal alrededor de un eje principal, $M>0$ pone las fibras inferiores a tracción.

Invierta todas las flechas del segmento derecho. La misma fuerza interna o momento tiene por tanto, el mismo signo cualquiera que sea el segmento que esté aislado, siempre que se utilicen las direcciones apropiadas para la cara elegida. Las fuerzas se expresan en kilonewtons y momentos en kilonewton-metros.

::struttura{nodi="A,0,0;B,3,0;C,4,0;D,7,0" aste="A-B;C-D" nomi=0 reazioni="B,0.8,0,N;B,0,-0.8,T;C,-0.8,0,N;C,0,0.8,T" coppie="B,1,M;C,-1,M" titolo="Direcciones positivas en ambos lados de un corte, se muestra separado"}
:::

:::esempio{titolo="Tracción y compresión en la cara derecha"}
Considerar una barra recta bajo dos fuerzas opuestas a lo largo de su eje. Si el extremo derecho lleva una fuerza hacia la derecha de $8\,\mathrm{kN}$, el segmento derecho requiere una fuerza hacia la izquierda de $8\,\mathrm{kN}$ en la cara cortada. Esta es la dirección positiva en la cara izquierda del segmento derecho, y, por tanto, $N=8\,\mathrm{kN}$. Si la fuerza externa en el extremo derecho en cambio apunta a la izquierda, la cara de corte necesita una fuerza hacia la derecha y $N=-8\,\mathrm{kN}$. En ambos casos, el aislamiento del segmento izquierdo da el mismo valor. Dado que las fuerzas se encuentran a lo largo del eje, el momento de cortante y flexión son cero.
:::

:::esempio{titolo="Largueros bajo el tablero de un puente"}
La vista lateral muestra las barras de acero debajo de la carretera. El modelo estructural distingue las barras longitudinales que se extienden a lo largo del puente de las barras transversales que las conectan. Para dibujar los diagramas de una viga, aísle la barra, sus apoyos y las cargas transferidas desde barras adyacentes. El esfuerzo cortante transversal se realiza en este modelo estructural idealizado.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/travi-da-sotto.webp" alt="Vista lateral de un puente de acero con los elementos estructurales situados bajo la calzada" width="1280" height="720" loading="lazy" decoding="async"><figcaption>Elementos longitudinales bajo el tablero de un puente. Fotografía redimensionada de <a href="https://commons.wikimedia.org/wiki/File:Steel_Bridge_Inspection_-_Going_underneath_the_bridge_to_take_a_look.jpg">Oregon Department of Transportation</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</figcaption></figure>
:::

## Método de las secciones

::::teorema{#metodo-sezione titolo="Equilibrio de un tramo de viga"}
Supongamos que las reacciones de apoyo son conocidas por una estructura plana en equilibrio. Cortar la viga en una sección interior y aislar la parte a la izquierda. Sea $F_{x,\mathrm{izquierda}}$ y $F_{y,\mathrm{izquierda}}$ la fuerza externa resultante, positiva a lo largo de los ejes de coordenadas, y sea $M_{\mathrm{izquierda}}$ la suma de momentos externos alrededor de la sección, positiva en sentido antihorario. Entonces
$$
N=-F_{x,\mathrm{izquierda}},
\qquad
T=F_{y,\mathrm{izquierda}},
\qquad
M=-M_{\mathrm{izquierda}}.
$$
En el segmento derecho, las direcciones en el corte se invierten, y, por tanto, las sumas externas correspondientes dan $N=F_{x,\mathrm{derecha}}$, $T=-F_{y,\mathrm{derecha}}$ y $M=M_{\mathrm{derecha}}$. Tomar momentos sobre el corte elimina las dos fuerzas desconocidas $N$ y $T$. La par interna en el corte aparece directamente en la ecuación del momento.

:::dimostrazione
El segmento aislado debe permanecer en equilibrio cuando la porción eliminada se reemplaza por los resultados de tres secciones. Para el segmento izquierdo, la resultante axial es $F_{x,\mathrm{izquierda}}+N$ y la resultante vertical es $F_{y,\mathrm{izquierda}}-T$. El momento resultante alrededor del esfuerzo cortante es $M_{\mathrm{izquierda}}+M$. Cada suma es cero, dando las expresiones indicadas. Dado que la viga en su conjunto está en equilibrio, las sumas externas para los dos segmentos son iguales y opuestas cuando se toman respecto al mismo punto. Un cálculo de la derecha recupera los mismos tres valores.
:::
::::

:::esempio{titolo="Cortar un voladizo desde la derecha"}
Un voladizo de longitud $5\,\mathrm{m}$ lleva una fuerza hacia abajo $P=8\,\mathrm{kN}$ en la punta. Cortar la viga a una distancia $3\,\mathrm{m}$ del extremo empotrado y aislar el segmento de punta. Su única fuerza externa es la carga de la punta, y, por tanto, $F_{y,\mathrm{derecha}}=-8\,\mathrm{kN}$ y $T=8\,\mathrm{kN}$. Su brazo de palanca alrededor de la sección es $2\,\mathrm{m}$, dando un momento externo en sentido horario de $-16\,\mathrm{kN\,m}$. En la cara de corte del segmento derecho, un momento positivo es en sentido horario, y, por tanto, el equilibrio requiere un valor negativo de $M$. Esto da $M=-16\,\mathrm{kN\,m}$.

::struttura{nodi="A,0,0;S,3,0;B,5,0" aste="A-B" vincoli="A,incastro,180" forze="B,0,-0.9,P" quote="A,S,3 m;S,B,2 m" titolo="Voladizo con sección de corte S y una carga de punta vertical"}
:::

:::osservazione{titolo="Elegir qué segmento aislar"}
Si el corte se encuentra cerca de la punta libre, el segmento derecho puede contener solo unas pocas cargas conocidas, por lo que es innecesario encontrar las reacciones de apoyo. Si solo una reacción conocida actúa a la izquierda, el segmento izquierdo da una expresión más corta. Durante un intervalo completo, mantenga la coordenada de corte como variable. Inicie una nueva expresión siempre que la porción aislada capte una fuerza puntual o par, o cuando el corte alcance una región con una distribución de carga diferente.
:::

## Ecuaciones locales y áreas con signo

::::teorema{#relazioni-diagrammi titolo="Relaciones entre carga, esfuerzo cortante y momento flector"}
Sea $q(x)$ la intensidad de carga transversal distribuida, positiva hacia abajo. Sea $p(x)$ la carga axial por unidad de longitud, positiva a la derecha. En un intervalo donde estas cargas son continuas y no hay fuerzas concentradas o pares,
$$
N'(x)=-p(x),
\qquad
T'(x)=-q(x),
\qquad
M'(x)=T(x).
$$
La pendiente del diagrama $M$ viene dada por los valores de $T$ en el mismo intervalo. Si $q$ es uniforme y distinto de cero, $T$ es lineal y $M$ es un polinomio cuadrático.

:::dimostrazione
Comparar dos secciones separadas por $h>0$. Moviendo el corte de $x$ a $x+h$ se añade la carga axial distribuida de intensidad $p$ y la carga transversal de intensidad $q$ al segmento izquierdo. Las diferencias en las fuerzas internas satisfacen
$$
\begin{aligned}
N(x+h)-N(x)&=-\int_x^{x+h}p(u)\,\mathrm du,\\[6pt]
T(x+h)-T(x)&=-\int_x^{x+h}q(u)\,\mathrm du.
\end{aligned}
$$
En la ecuación de momento, las fuerzas verticales que ya actúan sobre el segmento original adquieren cada una un brazo de palanca adicional $h$. Su contribución al cambio en $M$ es $hT(x)$. La carga distribuida recién incluida tiene un brazo de palanca de $x+h-u$ en la posición $u$, dando
$$
M(x+h)-M(x)=hT(x)-\int_x^{x+h}(x+h-u)q(u)\,\mathrm du.
$$
El segundo término es del orden de $h^2$ porque $q$ está limitado cerca de $x$, el intervalo tiene longitud $h$, y el brazo de palanca es como máximo $h$. Dividir las tres diferencias entre $h$ y toma el límite. Los dos primeros promedios se aproximan a sus respectivas intensidades de carga, mientras que el tercer balance sale $T(x)$.
:::
::::

:::osservazione{#aree-ntm titolo="Cambios en intervalos regulares"}
Entre dos secciones con coordenadas $a$ y $b$ unidas por un intervalo regular, el cambio en el esfuerzo cortante es el negativo del área firmada por debajo de $q$. El cambio de momento es el área firmada por debajo de $T$. Por ejemplo, si $T$ varía linealmente de $6\,\mathrm{kN}$ a $-2\,\mathrm{kN}$ sobre una longitud $4\,\mathrm{m}$, su media algebraica es $2\,\mathrm{kN}$. El cambio de momento es, por tanto, $8\,\mathrm{kN\,m}$, aunque el momento disminuye durante parte del intervalo. Las relaciones de área proporcionan una comprobación de los valores en cada límite de intervalo.
:::

:::esempio{titolo="Resultante de una carga triangular parcialmente incluida"}
Sobre una longitud de $6\,\mathrm{m}$, la intensidad aumenta linealmente de cero a $6\,\mathrm{kN/m}$. Para un corte interior en la coordenada $x$, la parte a la izquierda del corte alcanza una intensidad de $x$ kilonewtons por metro. Su resultante es $\dfrac{x^2}{2}$ en kilonewtons y actúa a una distancia $\dfrac{2x}{3}$ desde el inicio de la carga. Su brazo de palanca alrededor del esfuerzo cortante es por tanto, $\dfrac{x}{3}$. Si $V_A$ es la reacción vertical en el origen, entonces $T(x)=V_A-\dfrac{x^2}{2}$ y $M(x)=V_Ax-\dfrac{x^3}{6}$, con coordenadas en metros y momento en kilonewton-metros. Por tanto, una carga linealmente variable da cortante cuadrática y momento cúbico.

::struttura{nodi="A,0,0;S,3,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" carichi="A,B,0,1,6 kN/m" quote="A,S,3 m;S,B,3 m" titolo="Carga triangular y corte interior S"}
:::

## Saltos y límites unilaterales

::::teorema{#salti-diagrammi titolo="Saltos en los diagramas"}
Considérese un punto interior de la coordenada $a$ que lleva un esfuerzo axil $F_x$ positiva a la derecha, una fuerza transversal $P$ positiva hacia abajo, y un par $\mathcal M$ positivo en sentido antihorario. El cambio en cada sección resultante de izquierda a derecha es
$$
\begin{aligned}
N(a^+)-N(a^-)&=-F_x,\\[6pt]
T(a^+)-T(a^-)&=-P,\\[6pt]
M(a^+)-M(a^-)&=-\mathcal M.
\end{aligned}
$$
Los símbolos $a^-$ y $a^+$ indican secciones inmediatamente antes y después del punto de aplicación de carga. Una reacción de apoyo ascendente entra en la segunda fórmula con $P<0$ y, por tanto, produce un salto ascendente en $T$.

:::dimostrazione
Aislar un elemento corto que contiene la sección $a$ y considerar el equilibrio de fuerza. Su cara izquierda lleva $-N(a^-)$ en la dirección axial y $T(a^-)$ en la dirección transversal positiva. Su cara derecha lleva $N(a^+)$ y $-T(a^+)$. Como la longitud del elemento tiende a cero, las cargas distribuidas limitadas tienen cero resultante. Solo las fuerzas concentradas permanecen, dando las dos primeras igualdades. Durante los momentos sobre la sección $a$, los brazos de las fuerzas de fuerza tienden a cero. Los tres términos que quedan son $-M(a^-)$, $M(a^+)$ y $\mathcal M$. Por tanto, el equilibrio de momentos da la igualdad final.
:::
::::

:::esempio{titolo="Fuerza y par en una misma sección"}
Suponer que justo a la izquierda de una sección $T=7\,\mathrm{kN}$ y $M=15\,\mathrm{kN\,m}$. Si una fuerza descendente de $10\,\mathrm{kN}$ y un par de $6\,\mathrm{kN\,m}$ en sentido antihorario actúan en la sección, el cortante cambia a $-3\,\mathrm{kN}$ y el momento a $9\,\mathrm{kN\,m}$. Sin el par, los dos límites unilaterales de $M$ serían ambos iguales a $15\,\mathrm{kN\,m}$, aunque las pendientes a ambos lados tengan signos opuestos. La fuerza puntual produce una esquina en el diagrama de momentos, mientras que el par produce una discontinuidad.
:::

## Lectura conjunta de los diagramas

:::esempio{titolo="Viga biapoyada con carga puntual dentro del vano"}
Una viga de longitud $5\,\mathrm{m}$ se soporta simplemente en ambos extremos y lleva una fuerza hacia abajo de $10\,\mathrm{kN}$ a una distancia $2\,\mathrm{m}$ del apoyo izquierdo. Tomar momentos sobre el primer apoyo da $V_B=4\,\mathrm{kN}$, y el equilibrio vertical da $V_A=6\,\mathrm{kN}$. Haz un corte antes de la carga puntual. Solo la reacción $V_A$ actúa sobre el segmento izquierdo, y, por tanto, $T=6\,\mathrm{kN}$ y $M(x)=6x$, con $x$ en metros y momento en kilonewton-metros. Más allá de la carga puntual, el esfuerzo cortante es $-4\,\mathrm{kN}$ y el momento se convierte en $M(x)=6x-10(x-2)$.

::struttura{nodi="A,0,0;C,2,0;B,5,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="C,0,-0.95,10 kN" quote="A,C,2 m;C,B,3 m" titolo="Viga simplemente apoyada con una carga concentrada en C"}

::struttura{nodi="A,0,0;C,2,0;B,5,0" aste="A-B" diagramma="0,0,2,0,6;2,0,5,0,-4" segni=1 titolo="Esfuerzo cortante en kilonewtons, con un salto de −10 en C"}

::struttura{nodi="A,0,0;C,2,0;B,5,0" aste="A-B" diagramma="0,0,2,0,6*s;2,0,5,0,12-4*s" verso=-1 titolo="Momento flector en kilonewton-metros, representado en el lado de las fibras traccionadas"}

El cambio de momento en el primer intervalo es $6\cdot2=12\,\mathrm{kN\,m}$ y en el segundo es $-4\cdot3=-12\,\mathrm{kN\,m}$. Comenzando desde cero en el apoyo izquierdo, el diagrama alcanza $12\,\mathrm{kN\,m}$ bajo la carga y vuelve a cero en el apoyo derecho. La suma de las áreas firmadas bajo el diagrama de cortante comprueba que ambos momentos finales son cero. El momento positivo se representa debajo del eje estructural de la viga porque las fibras inferiores están a tracción. La posición por debajo del eje refleja la convención de trazado. Lea el signo usando el lado de tensión y la escala que se muestra en la figura.
:::

:::osservazione{titolo="Coordenadas globales y locales"}
Una expresión puede usar la coordenada global $x$ o una coordenada local $s$ medida desde el inicio del intervalo. En el primer punto del segundo intervalo en el ejemplo, $x=2\,\mathrm{m}$ y $s=0$. Así, $M=12-4s$ cuando se utilizan metros y kilonewton-metros. El coeficiente de $s$ todavía es igual a $T$, mientras que el término constante da el momento al comienzo del intervalo. Un origen local para cada intervalo es conveniente cuando se construye un diagrama por partes a partir de valores de límite conocidos.
:::

## Extremos, rótulas y condiciones en los extremos de la viga

:::osservazione{#valori-ai-vincoli titolo="Condiciones de contorno"}
En ausencia de un par aplicado, el momento es cero en el extremo articulado o simplemente apoyado de una viga. En un extremo libre sin fuerza aplicada o sin acoplamiento, las tres secciones resultantes se aproximan a cero desde el interior de la viga. En un extremo empotrado el momento es generalmente distinto de cero porque el apoyo puede ejercer un par. Una rótula interna ideal permite la rotación relativa y transmite una fuerza con dos componentes. Si ningun par actúa directamente al final de una barra que se encuentra con la rótula, esa barra tiene un momento cero en la rótula.
:::

:::attenzione{titolo="Apoyo intermedio de una viga continua"}
Una viga soportada en $A$ y $B$ se extiende más allá de $B$ como un saliente de la longitud $2\,\mathrm{m}$. En la punta $C$, una fuerza $P=10\,\mathrm{kN}$ actúa hacia abajo. Para un corte justo a la derecha de $B$, el momento de las cargas externas en el segmento de punta alrededor del corte tiende a $-20\,\mathrm{kN\,m}$. Dado que la reacción vertical a los $B$ no está acompañada por un par concentrada, el momento tiene el mismo límite desde la izquierda. El apoyo móvil en $B$ permite la rotación con respecto al suelo. La sección transversal estructural de la viga es continua y, por tanto, puede transmitir el momento a través del apoyo.

::struttura{nodi="A,0,0;B,5,0;C,7,0" aste="A-C" vincoli="A,cerniera;B,carrello" forze="C,0,-1.25,P" quote="A,B,5 m;B,C,2 m" titolo="Viga continua con un apoyo móvil intermedio y una carga en el extremo libre del voladizo"}

::struttura{nodi="A,0,0;B,5,0;C,7,0" aste="A-C" diagramma="0,0,5,0,-4*s;5,0,7,0,-20+10*s" verso=-1 titolo="Momento flector en kilonewton metro. El valor en B es −20"}
:::

:::osservazione{#estremi-momento titolo="Localización de las secciones más cargadas"}
Dentro de un intervalo regular puede ocurrir un momento extremo donde $T=0$. Los signos de cortante en cada lado distinguen un máximo, un mínimo y un punto estacionario sin extremo. Una carga puntual puede cambiar $T$ de positiva a negativa sin un valor de cortante cero en la propia carga. Si $M$ es continuo, todavía tiene un máximo local. En un par aplicada, calcula los dos límites unilaterales del momento por separado. Para encontrar el máximo de $\lvert M\rvert$, compare las magnitudes de los valores unilaterales en los límites de los intervalos y los valores interiores donde cambia la monotonicidad.
:::

## Ejes locales en pórticos

:::definizione{#assi-locali titolo="Sistema de coordenadas de una barra"}
En un pórtico las barras pueden apuntar en diferentes direcciones. Para cada barra, tome la coordenada local $s$ desde su articulación inicial hasta su articulación final. Gire el vector de unidad longitudinal en sentido antihorario un cuarto de vuelta para obtener el vector de unidad transversal positivo. En el segmento que precede al corte, el positivo $N$ actúa a lo largo de $s$, el positivo $T$ actúa opuesto al vector de unidad transversal, y el positivo $M$ es en sentido antihorario. Para una columna orientada hacia arriba, el vector de unidad transversal positiva apunta a la izquierda. Una fuerza vertical que contribuye al cortante en una viga horizontal puede contribuir al esfuerzo axil en la columna.

::struttura{nodi="A,0,0;B,0,3;C,4,3" aste="A-B;B-C" vincoli="A,incastro" forze="C,0,-0.8,P" frecce="0,1,0,2,s_AB;0,1,-0.85,1,y_AB;2,3,3.1,3,s_BC;2,3,2,3.8,y_BC" quote="A,B,3 m;B,C,4 m,-1.25" titolo="Ejes locales de la columna y la viga en un pórtico en voladizo"}
:::

:::esempio{titolo="Fuerza vertical en un pórtico en voladizo"}
La columna $AB$ tiene $3\,\mathrm{m}$ de altura y la viga $BC$ tiene $4\,\mathrm{m}$ de longitud. En $C$, una fuerza $P=12\,\mathrm{kN}$ actúa hacia abajo. Orientar las barras desde $A$ a $B$ y desde $B$ a $C$, y aislar la porción más allá de cada corte. En la viga toda la fuerza es transversal, y, por tanto, $T=12\,\mathrm{kN}$ y $N=0$. Su brazo de palanca alrededor del esfuerzo cortante es $4-s$, con $s$ en metros de $B$. El momento es, por tanto, de $M(s)=-12(4-s)$ en kilonewton-metros. En la columna la fuerza es totalmente axial y actúa opuesta a la dirección local, y, por tanto, $N=-12\,\mathrm{kN}$ y $T=0$. Su línea de acción permanece a una distancia horizontal constante de $4\,\mathrm{m}$ desde cada sección de columna. $M=-48\,\mathrm{kN\,m}$ en toda la barra.

::struttura{nodi="A,0,0;B,0,3;C,4,3" aste="A-B;B-C" diagramma="0,0,0,3,-48;0,3,4,3,-48+12*s" verso=-1 etichette="0,-0.5," titolo="Momento flector del cuadro en kilonewton-metros, representado en los lados de tensión"}

En el nudo rígido $B$, el momento al final de $AB$ es igual al momento al comienzo de $BC$. Los momentos reales ejercidos por las dos barras en el nudo son opuestos porque se refieren a caras extremas con orientaciones opuestas. Los componentes axial y de cortante pueden diferir entre las barras porque sus direcciones locales cambian.
:::

## Secciones críticas en los diagramas

:::esempio{titolo="Sección del momento máximo bajo carga parcial"}
Considérese una viga simplemente apoyada de longitud $8\,\mathrm{m}$. Una carga uniformemente distribuida de $6\,\mathrm{kN/m}$ actúa entre las coordenadas $2\,\mathrm{m}$ y $6\,\mathrm{m}$. Su resultado es $24\,\mathrm{kN}$ y por simetría actúa en el medio. Las reacciones de apoyo son, por tanto, $12\,\mathrm{kN}$ cada una. Antes de que comience la carga, el cortante es $12\,\mathrm{kN}$ y el momento en $x=2\,\mathrm{m}$ es $24\,\mathrm{kN\,m}$. Bajo la carga, se deja $s=x-2$ ser la distancia en metros desde el inicio del segmento cargado. El momento y el momento son
$$
T(s)=12-6s,
\qquad
M(s)=24+12s-3s^2,
$$
en kilonewtons y kilonewton-metros, respectivamente. El cortante pasa a través de cero cuando $s=2$, en la coordenada $4\,\mathrm{m}$. Es positivo antes de esta sección y negativo después de ella. El momento alcanza su valor máximo de $36\,\mathrm{kN\,m}$. En $s=4$, el momento vuelve a $M=24\,\mathrm{kN\,m}$ porque las áreas positiva y negativa bajo el diagrama de cortante se cancelan. Luego disminuye linealmente al apoyo correcto. En los límites del intervalo cargado, la carga cambia y el cortante es continuo con un cambio de pendiente. El momento y su derivada permanecen por tanto continuos en ambos límites.
:::

:::esempio{titolo="Momento constante entre dos pares opuestos"}
Una viga simplemente apoyada de longitud $7\,\mathrm{m}$ lleva un par de $9\,\mathrm{kN\,m}$ en sentido horario a una distancia $2\,\mathrm{m}$ desde el origen y un par de igual en sentido antihorario en $5\,\mathrm{m}$ desde el origen. Los pares suman cero y la carga no incluye fuerza neta. Dado que los dos apoyos son distintos, ambas reacciones verticales son cero. Por tanto, el cortante se anula en todas partes. El momento es constante en cada uno de los tres intervalos, pero su valor cambia en cada par. Comenzando en cero en el apoyo izquierdo, se eleva a $9\,\mathrm{kN\,m}$ en el par de agujas del reloj y vuelve a cero en el par de agujas del reloj. Cada sección entre los pares tiene el mismo valor máximo de $M$. El ejemplo muestra que una región puede estar en flexión con cortante cero en cada sección.
:::

## Comprobaciones de equilibrio para los diagramas

:::osservazione{#controllo-diagrammi titolo="Equilibrio del segmento opuesto"}
Para comprobar un valor interno, calcule la misma cantidad aislando el segmento opuesto. Consideremos la viga simplemente apoyada de longitud $5\,\mathrm{m}$ con una fuerza de $10\,\mathrm{kN}$ a una distancia $2\,\mathrm{m}$ desde la izquierda. En la sección en $3\,\mathrm{m}$, el análisis de la izquierda da $T=6-10=-4\,\mathrm{kN}$ y $M=6\cdot3-10\cdot1=8\,\mathrm{kN\,m}$. Solo la reacción ascendente de $4\,\mathrm{kN}$ actúa a la derecha de la sección. El cortante es el negativo de esta fuerza, dando $-4\,\mathrm{kN}$. El momento flector es igual al momento externo del segmento derecho alrededor del corte, que es $4\cdot2=8\,\mathrm{kN\,m}$. Esta comprobación utiliza un equilibrio que involucra diferentes fuerzas y puede revelar errores de signo perdidos al comparar fórmulas derivadas de la misma ecuación.
:::

:::osservazione{titolo="Comprobación en una rótula interna"}
Para una viga con una rótula interna, su momento cero puede usarse antes de que se conozcan todas las reacciones de apoyo. Si el segmento de la derecha también tiene un apoyo en su extremo derecho, tomar momentos respecto a la rótula elimina ambos componentes de fuerza transmitidos. Esto proporciona la reacción de apoyo correcta. El equilibrio vertical da entonces la fuerza de rótula vertical, que actúa sobre la porción izquierda en la dirección opuesta. Un corte que se aproxima a la rótula debe dar posteriormente un momento que tiende a cero desde ambos lados. El cortante puede ser distinta de cero porque la rótula transmite fuerza vertical. Si no actúa ninguna fuerza transversal externa en la rótula, el cortante tiene el mismo límite desde ambos lados. La fuerza transmitida es interna, y, por tanto, puede aparecer en el equilibrio de un segmento sin causar un salto en el diagrama general.
:::

:::osservazione{titolo="Controles locales y cierre del diagrama"}
En cada intervalo, compruebe que las pendientes concuerdan con la carga. Bajo una carga positiva hacia abajo, el cortante debe disminuir, y el cortante constante debe dar un momento lineal. En cada carga concentrada, compare los dos límites unilaterales con la fuerza o el par aplicados. Finalmente, el cambio de extremo a extremo en el momento flector puede obtenerse sumando las áreas firmadas por debajo de $T$ y los saltos en $M$. Esto comprueba todo el diagrama independientemente de la comprobación de un solo valor. Los diagramas resultantes proporcionan la sección resultante para los cálculos de tensión y, a través del momento flector, para encontrar la curva elástica.
:::
