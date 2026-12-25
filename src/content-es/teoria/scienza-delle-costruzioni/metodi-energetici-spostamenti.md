---
titolo: "Métodos energéticos y método de los desplazamientos"
sommario: "Cálculo de los desplazamientos y las reacciones a partir de la energía de deformación y análisis de vigas y pórticos mediante las rigideces de los nudos."
---

## Energía de deformación en las barras

:::definizione{#energia-elastica titolo="Energía de deformación y esfuerzos internos"}
Una fuerza de tracción que aumenta lentamente estira un tirante. Durante cada incremento de alargamiento, la fuerza hace el trabajo que se almacena como **energía de deformación**. En una estructura linealmente elástica, la fuerza es proporcional al alargamiento. El área bajo el gráfico de fuerza-alargamiento es, por tanto, un triángulo. Si la fuerza final es $N$ y el alargamiento es $u$, la energía almacenada es $U=\dfrac12 Nu$.

Una barra prismática de longitud $L$, módulo elástico $E$ y área de sección transversal $A$ tiene elongación $u=\dfrac{NL}{EA}$. La cantidad $EA$ es la rigidez axial. Si $N$ ó $EA$ varía a lo largo de la coordenada $x$, sumar las energías de los elementos de longitud $dx$. Para un conjunto de barras linealmente elásticas, las energías axial y de flexión pueden añadirse cuando sus correspondientes deformaciones están desacopladas.

$$
U=\sum_e\int_0^{L_e}
\left(\frac{N_e(x)^2}{2E_eA_e}
+\frac{M_e(x)^2}{2E_eI_e}\right)dx.
$$

El índice $e$ identifica la barra, y $I_e$ es su segundo momento de área alrededor del eje de flexión. Integrar sobre cada segmento utilizando la distribución de fuerza interna para ese segmento. Debido a que las acciones internas son cuadradas, los segmentos a compresión y los segmentos con momentos flectores negativos también dan contribuciones positivas. Si se incluye deformación por cizallamiento, agregue el término $\dfrac{T^2}{2GA_s}$, donde $G$ es el módulo de elasticidad transversal y $A_s$ el área de cizallamiento efectiva del modelo.
:::

:::esempio{titolo="Tirante con dos tramos de distinta sección transversal"}
Dos segmentos en serie llevan una fuerza de tracción de $24\,\mathrm{kN}$. El primer segmento tiene una longitud $1\,\mathrm{m}$ y una rigidez $EA_1=24\,000\,\mathrm{kN}$. El segundo tiene una longitud $2\,\mathrm{m}$ y rigidez $EA_2=12\,000\,\mathrm{kN}$. Dado que no hay carga entre los segmentos, llevan la misma esfuerzo axil. Sus contribuciones energéticas son

$$
U_1=\frac{24^2\cdot1}{2\cdot24\,000}\,\mathrm{kN\,m}
=0{,}012\,\mathrm{kN\,m},
\qquad
U_2=\frac{24^2\cdot2}{2\cdot12\,000}\,\mathrm{kN\,m}
=0{,}048\,\mathrm{kN\,m}.
$$

El segundo segmento almacena cuatro veces más energía de deformación que el primero porque es el doble de largo y tiene la mitad de rigidez. La suma es $0{,}060\,\mathrm{kN\,m}$. El desplazamiento de la punta es igual a la suma de los dos alargamientos, o $5\,\mathrm{mm}$. El trabajo realizado por la fuerza aplicada gradualmente da la misma energía, $\dfrac12\cdot24\cdot0{,}005\,\mathrm{kN\,m}$.

::struttura{nodi="A,0,0;B,1,0;C,3,0" aste="A-B;B-C" vincoli="A,incastro,180" forze="C,0.65,0,P" quote="A,B,1 m;B,C,2 m" etichette="0.55,0.28,EA_1;2,0.28,EA_2" titolo="Barra con dos rigideces axiales en serie"}
:::

:::esempio{titolo="Prueba de flexión de tres puntos"}
La máquina de ensayo aplica una fuerza en el centro del span mientras la muestra descansa sobre dos apoyos. El área bajo la curva de fuerza-desplazamiento mide el trabajo de la carga. Bajo carga cuasiestática en el rango elástico lineal, esta área es triangular e iguala la energía de deformación almacenada.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/prova-flessione.webp" alt="Máquina de ensayo que aplica una carga central a una probeta situada sobre dos apoyos" width="1280" height="1000" loading="lazy" decoding="async"><figcaption>Ensayo de flexión en tres puntos. Fotografía redimensionada de <a href="https://commons.wikimedia.org/wiki/File:Three_point_flexural_test.jpg">Cjp24</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.</figcaption></figure>
:::

## Energía de deformación por flexión y trabajo externo

:::definizione{#energia-flessionale titolo="Energía de deformación en una viga bajo flexión"}
Para una viga Euler-Bernoulli linealmente elástica, sea $w(x)$ el desplazamiento transversal, positivo hacia arriba. La rotación en sentido antihorario es $\varphi=w^\prime$. Un momento positivo pone las fibras inferiores a tracción e iguala a $M=EIw^{\prime\prime}$. Con la flecha $v=-w$ tomada como positiva hacia abajo, la misma relación se convierte en $M=-EIv^{\prime\prime}$.

Las dos secciones extremas de un elemento de longitud $dx$ giran $w^{\prime\prime}dx$ una con respecto a la otra. Su energía de deformación es, por tanto, $\dfrac12 M w^{\prime\prime}dx$. Sustituyendo la relación constitutiva se

$$
U_M=\int_0^L\frac{M(x)^2}{2EI}\,dx
=\frac12\int_0^L EI\big(w^{\prime\prime}(x)\big)^2\,dx.
$$

La primera expresión es conveniente cuando se conocen las fuerzas internas. La segunda utiliza la forma desviada directamente y es útil para derivar coeficientes de rigidez. Con $M$ en $\mathrm{kN\,m}$, $EI$ en $\mathrm{kN\,m^2}$ y $dx$ en $\mathrm{m}$, la integral da $\mathrm{kN\,m}$.
:::

:::esempio{titolo="Par en el extremo de un voladizo"}
Un voladizo de longitud $L$ lleva un par de puntas $C$ en sentido antihorario. No hay carga transversal a lo largo de la viga, y, por tanto, el cortante es cero y el momento interno es constante. Se tiene $U_M=\dfrac{C^2 L}{2EI}$. Dado que la curvatura es constante, la rotación varía linealmente a lo largo del voladizo. En la punta es $\varphi_B=\dfrac{CL}{EI}$. El producto $\dfrac12 C\varphi_B$ es igual a la energía de deformación integral.

::struttura{nodi="A,0,0;B,3,0" aste="A-B" vincoli="A,incastro,180" coppie="B,1,C" quote="A,B,L" titolo="Par en sentido antihorario aplicado en el extremo libre del voladizo"}
:::

::::teorema{#clapeyron titolo="El teorema de Clapeyron"}
Considerar una estructura linealmente elástica inicialmente descargada con apoyos fijos y sin deformaciones impuestas. Se indican $Q_i$ las fuerzas finales y pares y $d_i$ sus desplazamientos y rotaciones conjugados. Una fuerza es conjugada al desplazamiento en su propia dirección. Una par se conjuga a la rotación medida con la misma convención de signos. La energía total de deformación es

$$
U=\frac12\sum_i Q_i d_i.
$$

Para una carga distribuida, añadir la contribución continua $\dfrac12\int q(x)v(x)\,dx$, donde $q$ y $v$ se miden en la misma dirección.

:::dimostrazione
Aumentar las cargas de cero a sus valores finales multiplicándolas por un parámetro $\lambda$ que va de $0$ a $1$. Por linealidad, los desplazamientos son entonces $\lambda d_i$. El trabajo incremental es, por tanto, $\lambda\sum_i Q_i d_i\,d\lambda$. La integración con respecto a $\lambda$ da el factor $\dfrac12$. Las reacciones en apoyos estacionarios no funcionan porque los desplazamientos correspondientes son cero. En condiciones cuasiestáticas, el trabajo es igual a la energía de deformación.
:::
::::


:::osservazione{titolo="Apoyos fijos y contribuciones al trabajo externo"}
La fórmula de Clapeyron incluye solo fuerzas a través de sus desplazamientos conjugados. Por ejemplo, un par aplicado a un extremo restringido contra la rotación puede cambiar la reacción local. La rotación es cero, y, por tanto, el par no hace ningún trabajo. Si un apoyo se somete a un movimiento prescrito, la reacción que lo mantiene en posición tiene un desplazamiento conjugado y debe incluirse en el balance de trabajo. La carga aplicada y el trabajo de la reacción de apoyo hacen contribuciones separadas.

Dado que la estructura comienza a descargarse, el trabajo se puede medir desde el origen de la curva de carga-desplazamiento. Las tensiones iniciales o una variación de temperatura impuesta pueden introducir un desfase inicial en la relación entre las cargas mecánicas finales y la deformación total. El estado inicial y la porción de deformación que contribuye a la energía de deformación deben entonces especificarse.
:::

## Los teoremas de reciprocidad de Betti y Maxwell

::::teorema{#betti-maxwell titolo="Trabajo recíproco y reciprocidad"}
Aplicar dos sistemas de carga, identificados por $(1)$ y $(2)$, por separado a la misma estructura lineal con los mismos apoyos. Sea $Q_i^{(1)}$ la fuerza o el acoplamiento desde el primer sistema en la coordenada $i$, y $d_i^{(2)}$ el desplazamiento producido allí por el segundo sistema. Según **el teorema de Betti**,

$$
\sum_i Q_i^{(1)}d_i^{(2)}
=\sum_i Q_i^{(2)}d_i^{(1)}.
$$

La aplicación de cargas unitarias por separado en dos coordenadas produce el **teorema de reciprocidad de Maxwell**. El desplazamiento de la primera coordenada debido a una carga unitaria en la segunda es igual al desplazamiento de la segunda coordenada debido a una carga unitaria en la primera. La igualdad se firma y requiere carga y desplazamiento conjugados en cada coordenada.

:::dimostrazione
Cuando los dos sistemas se superponen, la energía total contiene un término cruzado. La contribución de flexión a este término en cada barra es $\int\dfrac{M^{(1)}M^{(2)}}{EI}\,dx$. Por trabajo virtual, el primer sistema que actúa a través de los desplazamientos del segundo da esta expresión junto con cualquier contribución axial. El intercambio de los sistemas deja el producto de los dos momentos flectores sin cambios. Lo mismo es cierto para el producto de los esfuerzos axiles. Las dos obras recíprocas son, por tanto, iguales.
:::
::::

:::esempio{titolo="Intercambio de los puntos de carga y desplazamiento en un tirante"}
Una barra está retenida axialmente en $A$, y las secciones $B$ y $C$ están a distancias $a$ y $b$ de ese apoyo, respectivamente, con $a<b$. Si una fuerza $F$ actúa en $C$, el segmento $AB$ lleva el esfuerzo axil $F$ y se alarga en $\dfrac{Fa}{EA}$. Este es el desplazamiento de $B$. Si la misma fuerza actúa en $B$, el segmento $BC$ lleva esfuerzo axil cero y se traslada con $B$. El desplazamiento de $C$ es, por tanto, también $\dfrac{Fa}{EA}$. La longitud que se deforma en ambos cálculos de trabajo recíproco es $a$.

::struttura{nodi="A,0,0;B,1,0;C,3,0" aste="A-B;B-C" vincoli="A,incastro,180" quote="A,B,a;A,C,b,1.35" titolo="Dos secciones donde se comparan la carga y el desplazamiento"}
:::

## Derivadas de la energía y cargas auxiliares

::::teorema{#castigliano titolo="Teorema de Castigliano"}
Para una estructura estable, linealmente elástica con apoyos fijos y sin deformaciones iniciales, exprese la energía de deformación $U$ en términos de las cargas independientes. Su derivada con respecto a una fuerza o par $Q_i$ da el desplazamiento o rotación del conjugado.

$$
d_i=\frac{\partial U}{\partial Q_i}.
$$

Para doblar, diferenciar la energía bajo el signo integral da

$$
d_i=\sum_e\int_0^{L_e}
\frac{M_e}{E_e I_e}\,\frac{\partial M_e}{\partial Q_i}\,dx.
$$

Para una fuerza descendente, la derivada da un desplazamiento medido positivo hacia abajo. Para un par en sentido antihorario, da rotación positiva medida en sentido antihorario. La dirección positiva se establece así antes de que se calculen los diagramas de momento.

:::dimostrazione
Según el teorema de Clapeyron, $U=\dfrac12\sum_j Q_jd_j$. Dado que los desplazamientos dependen linealmente de las cargas, escriba $d_j=\sum_k f_{jk}Q_k$, donde $f_{jk}$ es el coeficiente de flexibilidad. La diferenciación del producto da un término igual a $\dfrac12 d_i$. El segundo término es $\dfrac12\sum_j Q_j f_{ji}$. Por reciprocidad, $f_{ji}=f_{ij}$, y, por tanto, el segundo término también es igual a $\dfrac12 d_i$. Su suma da $d_i$.
:::
::::

:::esempio{#carico-ausiliario titolo="Flecha en un punto sin carga puntual aplicada"}
Un voladizo lleva una carga descendente uniforme $q$. Para encontrar la flecha de la punta, añadir una fuerza auxiliar hacia abajo $F$ en la punta. Medición $x$ desde el extremo empotrado, el momento flector es

$$
M(x)=-\frac{q(L-x)^2}{2}-F(L-x).
$$

La derivada de $M$ con respecto a $F$ es $-(L-x)$. Primero diferenciar la energía, luego establecer $F=0$ porque la estructura real lleva solo la carga uniforme. Se tiene

$$
v_B=\int_0^L\frac{q(L-x)^3}{2EI}\,dx
=\frac{qL^4}{8EI}.
$$

El resultado es positivo en la dirección de la fuerza auxiliar. Sustituir $F=0$ antes de diferenciar eliminaría la dependencia de la energía del conjugado de carga con la flecha deseada.

::struttura{nodi="A,0,0;B,4,0" aste="A-B" vincoli="A,incastro,180" carichi="A,B,0.5,0.5,q" forze="B,0,-1.1,F" quote="A,B,L" titolo="Carga uniforme real y una fuerza de punta auxiliar"}
:::

## Teorema de Menabrea y fuerzas hiperestáticas

::::teorema{#menabrea titolo="Condición energética de Menabrea"}
Liberar las restricciones redundantes en una estructura linealmente elástica para obtener una estructura primaria estable y isostática. Introducir la reacción $X_i$ desconocida correspondiente en cada coordenada liberada. Si las restricciones liberadas prescriben cero desplazamientos, las reacciones reales satisfacen

$$
\frac{\partial U}{\partial X_i}=0.
$$

Esta es la condición de compatibilidad en la dirección de la reacción. Si se prescribe un desplazamiento $\bar d_i$ en esa dirección, la derivada debe ser en cambio igual a $\bar d_i$ con el signo de la coordenada liberada.

:::dimostrazione
En la estructura primaria, las reacciones desconocidas son cargas aplicadas independientes. Según el teorema de Castigliano, $\dfrac{\partial U}{\partial X_i}$ es el desplazamiento en la coordenada donde actúa $X_i$. El desplazamiento real debe ser igual al valor prescrito por el apoyo. Para apoyos sin asentamiento, el punto estacionario es mínimo si distintas combinaciones de reacciones producen campos de deformación independientes. En ese caso, la parte cuadrática de la energía es positiva para cada combinación distinta de cero de esas reacciones.
:::
::::

:::esempio{titolo="Apoyo de una viga empotrada y apoyada"}
Un voladizo de la luz $L$ está apoyado en $B$ y lleva una carga $q$ descendente sobre toda su luz. Retirar el puntal y aplicar una reacción hacia arriba $X$ en $B$. El momento flector es $M=X(L-x)-\dfrac{q(L-x)^2}{2}$. El conjugado de desplazamiento a $X$ es el desplazamiento hacia arriba en $B$, que el puntal requiere que sea cero. Por tanto

$$
0=\frac{1}{EI}\left(X\frac{L^3}{3}-q\frac{L^4}{8}\right),
\qquad
X=\frac{3qL}{8}.
$$

Los dos términos representan dos desplazamientos. La primera se debe a la reacción desconocida. El segundo es la flecha del voladizo sin punta bajo la carga distribuida, con el signo opuesto. Su suma debe se anular, lo que demuestra que el método de fuerza y la diferenciación de la energía de deformación expresan la misma condición de compatibilidad.

::struttura{nodi="A,0,0;B,4,0" aste="A-B" vincoli="A,incastro,180;B,carrello" carichi="A,B,0.52,0.52,q" quote="A,B,L" titolo="Voladizo real con un apoyo en el extremo libre"}

::struttura{nodi="A,0,0;B,4,0" aste="A-B" vincoli="A,incastro,180" carichi="A,B,0.52,0.52,q" reazioni="B,0,0.95,X" quote="A,B,L" titolo="Estructura primaria con la reacción introducida como un desconocido"}
:::

## Rigidez en los extremos de una viga

::::teorema{#rigidezza-rotazionale titolo="Momentos en los extremos debidos a los giros extremos"}
Sea $AB$ una viga prismática con rigidez $EI$ y longitud $L$. Sin cargas distribuidas o concentradas entre los extremos, prescribe cero desplazamientos verticales y rotaciones de extremo en sentido antihorario $\varphi_A$ y $\varphi_B$. Los pares externos $m_A$ y $m_B$ aplicados a los extremos de la barra aislada son ambos positivos en sentido antihorario. Ellos satisfacen

$$
\begin{aligned}
m_A&=\frac{EI}{L}(4\varphi_A+2\varphi_B),\\[6pt]
m_B&=\frac{EI}{L}(2\varphi_A+4\varphi_B).
\end{aligned}
$$

El coeficiente $\dfrac{4EI}{L}$ es la rigidez rotacional de un extremo con el otro extremo restringido. El coeficiente $\dfrac{2EI}{L}$ da el momento transmitido al extremo lejano por unidad de esa misma rotación.

:::dimostrazione
Sin cargas entre los extremos, el equilibrio produce una distribución de curvatura lineal, y, por tanto, $w(x)$ es un polinomio cúbico. Con $r=\dfrac{x}{L}$ como posición adimensional, la cúbica que satisface los desplazamientos y pendientes finales prescritos es

$$
w(x)=L\big[\varphi_A(r-2r^2+r^3)+\varphi_B(-r^2+r^3)\big].
$$

Los momentos finales externos en los extremos izquierdo y derecho tienen convenciones de signo opuestas con respecto al momento flector interno. De hecho, la integración por partes de la variación de la energía de deformación da el término límite $[EIw^{\prime\prime}\,\delta w^\prime]_0^L$. Se tiene $m_A=-EIw^{\prime\prime}(0)$ y $m_B=EIw^{\prime\prime}(L)$. La sustitución de la segunda derivada de la cúbica da las dos relaciones.
:::
::::

:::esempio{titolo="Rotación en sentido contrario a las agujas del reloj en un extremo"}
Si se prescribe $\varphi_A=\varphi$ y $\varphi_B$ se restringe, los dos pares externos son $\dfrac{4EI}{L}\varphi$ y $\dfrac{2EI}{L}\varphi$, respectivamente. Las dos pares tienen el mismo signo. Se necesita un par de fuerzas finales verticales opuestas para equilibrar su momento combinado. Los signos de los pares externas deben distinguirse de los del diagrama de momentos internos justo dentro de los extremos.

:::

## Traslaciones y rótulas

:::definizione{#rotazione-corda titolo="Giro de la cuerda"}
Los números $w_A$ y $w_B$ indican los desplazamientos de extremo transversal hacia arriba. El **giro de la cuerda** es $\psi=\dfrac{w_B-w_A}{L}$. Para desplazamientos pequeños, esta es la pendiente de la línea que une los extremos desplazados.

Para aislar la flexión, resta la recta $w_A+\psi x$ de la forma desviada. Esta línea tiene curvatura cero. La diferencia por tanto retiene la curvatura estructural de la viga y tiene un desplazamiento cero en ambos extremos. Sus rotaciones finales son $\varphi_A-\psi$ y $\varphi_B-\psi$. La sustitución en la relación de rigidez da

$$
\begin{aligned}
m_A&=\frac{EI}{L}(4\varphi_A+2\varphi_B-6\psi),\\[6pt]
m_B&=\frac{EI}{L}(2\varphi_A+4\varphi_B-6\psi).
\end{aligned}
$$

Si ambas rotaciones de extremo son iguales a $\psi$, la viga experimenta un movimiento de cuerpo rígido infinitesimal y los pares inducidas por deformación se anulan.
:::

:::esempio{#rigidezza-traslazionale titolo="Traslación transversal con giros nulos en los extremos"}
Mantenga ambas rotaciones cero y prescriba un desplazamiento hacia arriba $\Delta$ en $B$ mientras mantiene fijo $A$. Las dos pares externas son $-\dfrac{6EI\Delta}{L^2}$. En momentos respecto a $A$ se da la fuerza transversal externa en $B$.

$$
F_BL+m_A+m_B=0,
\qquad
F_B=\frac{12EI\Delta}{L^3}.
$$

La fuerza apunta en la dirección del desplazamiento prescrito. La relación de la fuerza al desplazamiento es la rigidez transversal con rotaciones restringidas. Para un cuadro, este cálculo se aplica en las coordenadas locales de cada barra.

::struttura{nodi="A,0,0;B,4,0,-" aste="A-B" vincoli="A,incastro,180;B,incastro,0" quote="A,B,L" frecce="4,0,4,0.85,Δ" tratteggi="0,0 1,0.12 2,0.43 3,0.74 4,0.85" etichette="4.17,-0.13,B" titolo="Desplazamiento prescrito en B con rotaciones restringidas"}
:::

:::esempio{#rigidezza-cerniera titolo="Rigidez con el extremo opuesto articulado"}
Retén las traslaciones y permite que el extremo $B$ gire en una rótula. Sin cargas entre los extremos, la condición $m_B=0$ da

$$
2\varphi_A+4\varphi_B=0,
\qquad
\varphi_B=-\frac{\varphi_A}{2}.
$$

La sustitución en la primera relación da $m_A=\dfrac{3EI}{L}\varphi_A$. Por tanto, permitir la rotación en $B$ reduce la rigidez rotacional vista en $A$. El valor $\dfrac{3EI}{L}$ se aplica a una rotación prescrita con traslaciones restringidas y sin carga entre los extremos. Si la barra se carga entre sus extremos, la carga también contribuye a los momentos finales.

::struttura{nodi="A,0,0;B,4,0" aste="A-B" vincoli="A,cerniera;B,carrello" quote="A,B,L" coppie="A,1,m_A" titolo="Rotación prescrita en A y momento externo cero en B"}
:::

## Equilibrio de nudos y método de los desplazamientos

:::definizione{#metodo-spostamenti titolo="Desplazamientos desconocidos y fuerzas en los extremos de las barras"}
En el **método de desplazamiento**, las incógnitas son las rotaciones y traslaciones de las articulaciones libres. Las barras que se encuentran en un nudo rígido comparten el desplazamiento y la rotación de esa nudo. Expresar las fuerzas finales de cada barra en términos de los movimientos desconocidos y luego imponer el equilibrio de la articulación.

Para una barra cargada entre sus extremos, también calcule las fuerzas finales externas y los momentos necesarios para mantener a cero tanto las traslaciones finales como las rotaciones. Por superposición, estas acciones de extremo empotrado se suman a las contribuciones de los movimientos conjuntos reales. Las acciones ejercidas por las barras sobre el nudo son opuestas a las acciones ejercidas por el nudo sobre las barras individuales. Por tanto, los pares finales requeridas por todas las barras que se reúnen en la suma conjunta al par se aplican externamente a esa articulación.
:::


:::esempio{titolo="Efecto de la carga sobre un vano"}
Un tramo prismático de longitud $L$ lleva una carga $q$ hacia abajo. Para encontrar las contribuciones de esa carga a los pares de extremos externos, restrinja los cuatro grados de libertad de extremo asociados con la flexión. En estas condiciones, la forma desviada es

$$
w(x)=-\frac{q}{24EI}x^2(L-x)^2.
$$

El polinomio y su primera derivada se anulan en ambos extremos. También satisface $EIw^{\prime\prime\prime\prime}=-q$, y, por tanto, obedece a la ecuación de viga con una fuerza distribuida hacia abajo. Las curvaturas extremas dan $m_A^{(0)}=\dfrac{qL^2}{12}$ y $m_B^{(0)}=-\dfrac{qL^2}{12}$. Estos momentos entran en las ecuaciones de equilibrio de la articulación junto con los pares debido a las rotaciones reales. Las cargas aplicadas entre los nudos pueden, por tanto, causar rotación del nudo incluso cuando no se aplica ningún par directamente al nudo.
:::

:::esempio{#rigidezza-nodi titolo="Nudo interior de una viga continua"}
Los extremos lejanos $A$ y $C$ de una viga continua de dos tramos son fijos. El apoyo intermedio $B$ restringe el desplazamiento vertical, y los extremos adyacentes de los dos tramos giran juntos. Sin cargas entre juntas y sin un par $C_B$ aplicado en $B$, los momentos finales externos requeridos por las dos barras suman $C_B$.

$$
\left(\frac{4EI_{AB}}{L_{AB}}
+\frac{4EI_{BC}}{L_{BC}}\right)\varphi_B=C_B.
$$

La barra con mayor rigidez rotacional toma la mayor parte del par porque ambas barras experimentan la misma rotación. Comparar las relaciones $\dfrac{EI_e}{L_e}$ dado que tanto la rigidez a la flexión como la longitud afectan a la respuesta.

::struttura{nodi="A,0,0;B,3,0;C,6,0" aste="A-B;B-C" vincoli="A,incastro,180;B,carrello;C,incastro,0" quote="A,B,L_1;B,C,L_2" coppie="B,1,C_B" titolo="Viga continua con una rotación desconocida"}
:::

:::esempio{titolo="Desplazamiento lateral de un pórtico con dintel rígido"}
Consideremos un pórtico con dos columnas idénticas de altura $H$, empotradas en la base. El travesaño es rígido en su plano, y las columnas se suponen axialmente inextensibles. Los desplazamientos verticales en la parte superior son, por tanto, cero. Debido a que el travesaño es rígido, ambos nudos superiores se trasladan horizontalmente en la misma cantidad $\Delta$ y tienen rotación cero. Por tanto, cada columna tiene rigidez transversal $\dfrac{12EI}{H^3}$.

Bajo una fuerza horizontal total $Q$, las dos fuerzas transversales en la parte superior deben sumar $Q$. Se tiene $\Delta=\dfrac{QH^3}{24EI}$. Si las rigideces de la columna difieren, evalúe sus coeficientes de rigidez por separado y luego agréguelos. Si el travesaño tiene rigidez de flexión finita, incluya las rotaciones del nudo superior entre las incógnitas e imponga un equilibrio de momentos en ambos nudos.

::struttura{nodi="A,0,0;B,0,3;C,4,3;D,4,0" aste="A-B;B-C;C-D" vincoli="A,incastro;D,incastro" forze="C,0.9,0,Q" quote="A,B,H,-0.85" titolo="Pórtico con dos columnas idénticas y una carga horizontal en la parte superior"}
:::


## Comprobación de las ecuaciones del sistema

:::osservazione{titolo="Rigidez del sistema y trabajo a través de desplazamientos prescritos"}
Las ecuaciones conjuntas ensambladas pueden escribirse en la forma $K\mathbf d=\mathbf f$. El vector $\mathbf d$ contiene las coordenadas de desplazamiento libres, y $\mathbf f$ contiene las fuerzas equivalentes y los pares en estas coordenadas después de que todas las contribuciones conocidas se hayan movido en el lado derecho. La matriz $K$ se ensambla en cada nudo añadiendo las contribuciones de las barras conectadas. Para una coordenada de traslación, la entrada diagonal es la fuerza requerida para imponer la traslación unitaria con todas las demás coordenadas restringidas. Para una coordenada rotacional, es el par requerido para una rotación unitaria.

El valor de una coordenada prescrita contribuye a las ecuaciones para las otras coordenadas a través de los coeficientes de rigidez. Esta contribución se mueve en el lado derecho de las ecuaciones de coordenadas libres. Después de que se encuentran los desplazamientos, la ecuación en la coordenada prescrita da la fuerza o el par requerido para mantener ese desplazamiento. Para un apoyo de sedimentación, este procedimiento proporciona las reacciones inducidas por la sedimentación incluso en ausencia de otras cargas.
:::

:::osservazione{titolo="Comprobación de compatibilidad y equilibrio"}
En un nudo rígido, las formas desviadas de todas las barras conectadas deben dar la misma rotación del nudo. Comprobar la compatibilidad inspeccionando los desplazamientos asignados realmente a cada extremo de la barra. Luego, compruebe el equilibrio agregando la carga de la articulación externa a todas las acciones de la barra en la articulación. Las reacciones también se pueden comprobar contra el equilibrio general porque las fuerzas de interacción y los pares entre las barras se cancelan en pares.

Las unidades distinguen los coeficientes de rigidez que multiplican las traslaciones de los que multiplican las rotaciones. Por ejemplo, $\dfrac{12EI}{L^3}$ tiene unidades de $\mathrm{kN/m}$ y da una fuerza cuando se multiplica por un desplazamiento en metros. El coeficiente $\dfrac{4EI}{L}$ tiene unidades de $\mathrm{kN\,m}$ por radian y da un par cuando se multiplica por una rotación. Si los desplazamientos prescritos son en milímetros y las rigideces se basan en metros, convertir los desplazamientos antes de multiplicar. Esto evita asignar a una barra una fuerza mil veces mayor que la fuerza correspondiente a su desplazamiento real.
:::
