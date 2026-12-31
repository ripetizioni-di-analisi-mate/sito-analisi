---
titolo: "Fuerzas hidrostáticas sobre superficies planas y curvas y empuje de Arquímedes"
sommario: "Resultante de las fuerzas de presión sobre una superficie plana, posición del centro de presiones y diagrama de presiones. Aplicaciones a compuertas planas y articuladas, componentes de la fuerza sobre superficies curvas, muros de contención y presas, principio de Arquímedes y estabilidad de los cuerpos flotantes."
---

## Fuerza hidrostática sobre una superficie plana

Un líquido en reposo ejerce presión sobre cada pared que lo contiene. La presión aumenta con la profundidad y, por tanto, varía sobre la pared. La fuerza resultante se encuentra por integración.

:::richiamo{#stevin titolo="Ley de presión hidrostática"}
Considerar un líquido incompresible de peso específico $\gamma$ en reposo bajo gravedad. A una profundidad $h$ por debajo del plano hidrostático de la carga, la presión manométrica es
$$
p = \gamma\,h .
$$
Vea el capítulo sobre propiedades de los fluidos y estática de fluidos. Todas las presiones aquí son presiones manométricas. La superficie libre está expuesta a la presión atmosférica, y, por tanto, coincide con el plano hidrostático de la carga.
:::

:::definizione{#spinta titolo="Fuerza de presión resultante sobre una superficie"}
Sea $A$ una superficie en contacto con un líquido en reposo, y sea $\hat{n}$ la unidad normal a $A$ que apunta al líquido. La presión sobre cada elemento $dA$ produce una fuerza elemental $-p\,\hat{n}\,dA$ normal a la superficie y dirigida hacia la pared. La **fuerza hidrostática** es la resultante de estas fuerzas elementales,
$$
\vec{S} = -\int_A p\,\hat{n}\,dA ,
$$
y su punto de aplicación se llama **centro de presión**. En una superficie plana las fuerzas elementales son paralelas. Su resultado es normal al plano y tiene una magnitud de $S = \displaystyle\int_A p\,dA$. En una superficie curva la normal varía de un punto a otro, y, por tanto, los componentes de la fuerza se calculan por separado.
:::

::::teorema{#spinta-superficie-piana titolo="Fuerza de presión resultante sobre una superficie plana"}
Considérese una superficie plana $A$ de forma arbitraria en contacto con un líquido de peso específico $\gamma$ en reposo bajo gravedad. Sea $h_G$ la profundidad del centroide $G$ de $A$ por debajo del plano de carga hidrostático. La magnitud de la resultante es
$$
S = \gamma\,h_G\,A ,
$$
la presión en el centroide multiplicada por el área. La fuerza es normal a la superficie y dirigida hacia la pared.

Esta expresión se mantiene en cualquier inclinación. El mismo cálculo se aplica a las compuertas verticales, inclinadas y horizontales una vez que se conoce la profundidad del centroide. Para una compuerta rectangular de anchura $2\,\mathrm{m}$ y altura $3\,\mathrm{m}$ con su borde superior en la superficie libre $h_G = 1{,}5\,\mathrm{m}$ y $A = 6\,\mathrm{m}^2$, y, por tanto, $S = 9{,}81 \cdot 1{,}5 \cdot 6 = 88{,}3\,\mathrm{kN}$.

:::dimostrazione
La presión varía linealmente con la profundidad, y, por tanto, su integral sobre la superficie se reduce al primer momento de $A$.

Sea $\alpha$ el ángulo entre la superficie y la horizontal. En la superficie tomar el eje $y$ a lo largo de la pendiente más pronunciada, con su origen en la línea donde el plano de la superficie se encuentra con el plano hidrostático de la carga. Un punto con la coordenada $y$ está en la profundidad $h = y\,\sin\alpha$. La ley de presión hidrostática por tanto da la presión $p = \gamma\,y\,\sin\alpha$. Sustituyendo en la definición de la resultante da
$$
S = \int_A \gamma\,y\,\sin\alpha\,dA = \gamma\,\sin\alpha\int_A y\,dA .
$$
La integral restante es el primer momento de $A$ alrededor del eje sobre el que $y = 0$. Por la definición del centroide es igual a $y_G\,A$. Por tanto, $S = \gamma\,\sin\alpha\,y_G\,A$, y dado que $y_G \sin\alpha = h_G$, se sigue que $S = \gamma\,h_G\,A$.
:::
::::

::schema{nodi="A,1.5,0.5,-;B,3.5,2.5,-" aste="A-B" acqua="0,0 6,0 6,4 0,4" solidi="-0.4,-0.7 6.4,-0.7 6.4,0 -0.4,0" pelo="0,6,4,p_g = 0" pressioni="A,B,1.4,0.6,p" punti="2.5,1.5,,baricentro" tratteggi="1.5,0.5 2.75,0.5" quote="2.5 1.5,2.5 4,h_G,1.4" etichette="2.05,0.72,α;2.9,1.12,G" riferimento=0 titolo="Superficie plana inclinada en $\alpha$ con respecto a la horizontal. La fuerza hidrostática depende de la profundidad centroide $h_G$ y de la superficie"}

:::osservazione{#fondo-orizzontale titolo="Las superficies horizontales y la paradoja hidrostática"}
La presión sobre una superficie horizontal a la profundidad $h$ es uniforme, y, por tanto, $S = \gamma\,h\,A$ y el centro de presión coincide con el centroide. La fuerza inferior depende de la profundidad y el área del fondo, independientemente del volumen de líquido en el recipiente. Los contenedores con la misma base y nivel de agua experimentan la misma fuerza en la parte inferior, incluso si uno se ensancha hacia afuera y el otro es cilíndrico. Esta es la **paradoja hidrostática**. El líquido ejerce una componente vertical de fuerza sobre las paredes inclinadas que equilibra la diferencia de peso.
:::

## El centro de presiones

La magnitud y dirección de la resultante son conocidas. Tomar momentos para una compuerta también requiere su línea de acción, que pasa por el centro de presión.

:::richiamo{#momento-dinerzia titolo="Segundo momento del área de una figura plana"}
Sea $A$ una figura plana con el centroide $G$ y el segundo momento del área $I_G$ alrededor de un eje centroidal paralelo a un eje $t$ a una distancia $d$ de distancia. El teorema del eje paralelo da
$$
I_t = I_G + d^2 A .
$$
Para un rectángulo de base $b$ y altura $\ell$ con el eje centroidal paralelo a la base, $I_G = \dfrac{b\,\ell^3}{12}$. Para un círculo de diámetro $D$, $I_G = \dfrac{\pi D^4}{64}$. Para un triángulo de base $b$ y altura $\ell$, $I_G = \dfrac{b\,\ell^3}{36}$. Vea el tratamiento de propiedades geométricas de áreas en Estática.
:::

::::teorema{#centro-di-spinta titolo="Centro de presión de una superficie plana"}
Sea $A$ una superficie plana en contacto con un líquido en reposo por gravedad, inclinada en $\alpha$ con respecto a la horizontal. Mide las coordenadas $y$ a lo largo de la superficie desde su intersección con el plano hidrostático de la carga. Se indica con $y_G$ la coordenada centroide y con $I_G$ el segundo momento de área de $A$ alrededor del eje centroide perpendicular a $y$. La coordenada del centro de presión es
$$
y_C = y_G + \frac{I_G}{y_G\,A} .
$$

Dado que $I_G$, $y_G$ y $A$ son positivos, $y_C > y_G$. El centro de presión se encuentra por debajo del centroide por la distancia $\dfrac{I_G}{y_G A}$. Para una compuerta circular de diámetro $D$, $\dfrac{I_G}{y_G A} = \dfrac{D^2}{16\,y_G}$. Una compuerta de diámetro $0{,}80\,\mathrm{m}$ centrada en la profundidad $2{,}5\,\mathrm{m}$ en una pared vertical tiene por tanto su centro de presión $16\,\mathrm{mm}$ por debajo de su centro.

:::dimostrazione
Ajuste el momento de la resultante alrededor de la línea $y = 0$ igual al momento de las fuerzas de presión elementales. La integral resultante es el segundo momento de área.

Usando las coordenadas definidas para la fuerza sobre una superficie plana, la presión en la coordenada $y$ es $p = \gamma\,y\,\sin\alpha$. El momento de las fuerzas elementales alrededor de $y = 0$ es, por tanto,
$$
M = \int_A y\,p\,dA = \gamma\,\sin\alpha \int_A y^2\,dA = \gamma\,\sin\alpha\,I_t ,
$$
donde $I_t$ es el segundo momento de $A$ sobre esa línea. La acción resultante en el centro de presión tiene el momento $S\,y_C = \gamma\,\sin\alpha\,y_G\,A\,y_C$. Equiparar los dos momentos da
$$
y_C = \frac{I_t}{y_G\,A} .
$$
El teorema del eje paralelo da $I_t = I_G + y_G^2 A$, así que
$$
y_C = \frac{I_G + y_G^2 A}{y_G A} = y_G + \frac{I_G}{y_G A} .
$$
:::
::::

:::attenzione
Excepto en una superficie horizontal, el centro de presión y el centroide de área son distintos. Para una compuerta rectangular vertical de altura $3\,\mathrm{m}$ con su borde superior en la superficie libre, el centroide se encuentra en la profundidad $1{,}50\,\mathrm{m}$ y el centro de presión en $2{,}00\,\mathrm{m}$. Usar el centroide como el brazo de palanca sobre una rótula de borde superior subestimaría el momento en un cuarto.
:::

:::osservazione{#momento-rispetto-al-baricentro titolo="Momento de las fuerzas de presión respecto al centroide"}
El momento de las fuerzas de presión elementales alrededor del eje centroide de $A$ perpendicular a $y$ es
$$
M_G = S\,(y_C - y_G) = \gamma\,\sin\alpha\,y_G\,A\cdot\frac{I_G}{y_G A} = \gamma\,\sin\alpha\,I_G ,
$$
depende solo de la inclinación y forma de la superficie, independientemente de su profundidad. Una compuerta circular articulada a lo largo de un diámetro horizontal requiere por tanto, el mismo momento de sujeción a cualquier profundidad. Para una compuerta vertical de diámetro $D = 1\,\mathrm{m}$, el momento es $\gamma\,I_G = 9{,}81 \cdot \dfrac{\pi}{64} = 0{,}482\,\mathrm{kN\,m}$.
:::

:::osservazione{#asse-di-simmetria titolo="Posición transversal del centro de presiones"}
La segunda coordenada del centro de presión sigue de la misma manera. Es $x_C = x_G + \dfrac{I_{xy}}{y_G A}$, donde $I_{xy}$ es el producto de inercia alrededor de los ejes centroidales. Si el área tiene un eje de simetría paralelo a $y$, su producto de inercia es cero y el centro de presión se encuentra en ese eje. Los rectángulos con lados horizontales y verticales, círculos y elipses con ejes horizontales y verticales tienen esta simetría. Solo $y_C$ deben ser calculados.
:::

## El diagrama de presión

Para una superficie de anchura constante, un diagrama de presión da la fuerza directamente sin calcular un segundo momento de área.

:::definizione{#diagramma-delle-pressioni titolo="Diagrama de presión"}
Se dibuja un **diagrama de presión** trazando el valor de $p = \gamma h$ perpendicular a la superficie en cada punto a lo largo de su perfil. La ley de presión hidrostática es lineal. El diagrama es triangular cuando la superficie alcanza la superficie libre y trapezoidal cuando su borde superior está sumergido. Para una superficie de anchura constante $b$, el resultado es
$$
S = b \cdot (\text{área del diagrama}) ,
$$
y su línea de acción pasa a través del centroide del diagrama. Encontrar el centro de presión es, por tanto, un cálculo centroide. Un diagrama trapezoidal se puede dividir en un rectángulo y un triángulo.
:::

:::esempio{titolo="Compuerta vertical totalmente sumergida"}
Una compuerta rectangular de anchura $b = 1{,}50\,\mathrm{m}$ cierra una abertura que se extiende desde la profundidad $1{,}20\,\mathrm{m}$ hasta $3{,}20\,\mathrm{m}$.

::schema{nodi="A,0,0;B,0,2" aste="A-B" acqua="0,0 5,0 5,3.2 0,3.2" solidi="-0.5,-0.6 5.4,-0.6 5.4,0 -0.5,0;-0.5,0 0,0 0,3.6 -0.5,3.6" pelo="0,5,3.2,p_g = 0" pressioni="B,A,0.6,1.6,γ·h" quote="0 0,0 2,2.00 m,-1.3" riferimento=0 titolo="Diagrama de presión trapezoidal para una compuerta de altura $2\,\mathrm{m}$"}

Las presiones en los bordes son $p_1 = 9{,}81 \cdot 1{,}20 = 11{,}77\,\mathrm{kPa}$ y $p_2 = 9{,}81 \cdot 3{,}20 = 31{,}39\,\mathrm{kPa}$. El trapezoide tiene un área $\dfrac{11{,}77 + 31{,}39}{2}\cdot 2{,}00 = 43{,}16\,\mathrm{kN/m}$ y la fuerza resultante es $S = 1{,}50 \cdot 43{,}16 = 64{,}7\,\mathrm{kN}$. La fórmula general da el mismo resultado, dado que $h_G = 2{,}20\,\mathrm{m}$ y $A = 3{,}00\,\mathrm{m}^2$ dan $S = 9{,}81 \cdot 2{,}20 \cdot 3{,}00 = 64{,}7\,\mathrm{kN}$. El centro de presión está en la profundidad $y_C = 2{,}20 + \dfrac{1{,}00}{2{,}20 \cdot 3{,}00} = 2{,}35\,\mathrm{m}$, o $0{,}849\,\mathrm{m}$ por encima del borde inferior.
:::

:::osservazione{#paratoia-rettangolare titolo="Compuerta rectangular con el borde superior en la superficie libre"}
Si una compuerta rectangular de anchura $b$ y altura $h$ tiene su borde superior en la superficie libre, el diagrama es un triángulo de base $\gamma h$ y altura $h$. Así pues
$$
S = \gamma\,\frac{b\,h^2}{2} ,
$$
y el centro de presión está en el centroide del triángulo, a una profundidad $\dfrac{2h}{3}$ y una distancia $\dfrac{h}{3}$ del borde inferior. Esta configuración se produce en la mayoría de los diagramas de canal-compuerta, y, por tanto, su fuerza y ubicación del centro de presión se mantienen juntos.

::schema{nodi="A,0,0;B,0,3" aste="A-B" acqua="0,0 5,0 5,3 0,3" solidi="-0.5,-0.6 5.4,-0.6 5.4,0 -0.5,0" pelo="0,5,3,p_g = 0" pressioni="B,A,0,1.6,γ·h" punti="0,1,C,pieno" forze="0 1,-1.5,0,S" quote="0 0,0 3,h,-1.6" riferimento=0 titolo="Diagrama triangular de presiones. La fuerza resultante es $\gamma\,\dfrac{b\,h^2}{2}$ y pasa por el punto $C$, situado a una distancia $\dfrac{h}{3}$ por encima del fondo"}
:::

## Compuertas planas

Los cálculos de la compuerta utilizan el equilibrio de momentos respecto a la rótula. Se necesitan tanto la magnitud resultante como la ubicación del centro de presión.

:::osservazione{#paratoia-incernierata titolo="Momento respecto a la articulación de una compuerta"}
Una compuerta articulada a lo largo de un borde se mantiene cerrada por una fuerza o momento aplicado externamente. El equilibrio de momentos respecto al eje de articulación da
$$
M = S\,d ,
$$
donde $d$ es la distancia desde la rótula al centro de presión medido a lo largo de la compuerta. Si la fuerza de sujeción $F$ actúa en el borde opuesto a una distancia $\ell$ de la rótula, $F = \dfrac{S\,d}{\ell}$. Para una compuerta rectangular de anchura $2\,\mathrm{m}$ y altura $3\,\mathrm{m}$, articulada en su borde superior situado en la superficie libre, se tiene $S = 88{,}3\,\mathrm{kN}$ y $d = 2{,}00\,\mathrm{m}$, de donde se obtiene $F = 58{,}9\,\mathrm{kN}$.

::schema{nodi="A,0,0;B,0,3" aste="A-B" cerniere="B" acqua="0,0 5,0 5,3 0,3" solidi="-0.6,-0.6 5.4,-0.6 5.4,0 -0.6,0" pelo="0,5,3,p_g = 0" pressioni="B,A,0,1.5,γ·h" punti="0,1,C,pieno" forze="0 1,-1.4,0,S" reazioni="0 0,1.4,0,F" riferimento=0 titolo="Compuerta articulada en su borde superior $B$ y sujetada por la fuerza $F$ en su borde inferior"}
:::

:::osservazione{#spinta-netta titolo="Compuerta con líquido a ambos lados"}
Para una compuerta que separa el agua a diferentes niveles, calcule las dos fuerzas hidrostáticas por separado, cada una en relación con su propio plano hidrostático de la carga, luego combínalas. La fuerza neta es la diferencia de magnitud,
$$
S = S_1 - S_2 ,
$$
dirigida aguas abajo desde el lado aguas arriba. Hallar su línea de acción tomando momentos sobre un punto elegido, como el fondo del canal, usando $S\,z = S_1 z_1 - S_2 z_2$. La diferencia entre los diagramas de presión es lineal por partes, y, por tanto, su área proporciona una comprobación.

::schema{nodi="A,0,0;B,0,2.5;D,0,1.5,-" aste="A-B" acqua="-2.6,0 0,0 0,4 -2.6,4;0,0 2.6,0 2.6,1.5 0,1.5" solidi="-3,-0.7 3,-0.7 3,0 -3,0" pelo="-2.6,-1.2,4,aguas arriba;1.2,2.6,1.5,aguas abajo" pressioni="A,B,1.5,0.56,γ·h_1;D,A,0,0.56,γ·h_2" quote="0 0,0 2.5,2.50 m,-2.3" riferimento=0 titolo="El agua actúa a ambos lados de la compuerta. Los dos diagramas de presión representan fuerzas en direcciones opuestas"}
:::

## Fuerzas hidrostáticas en superficies curvas

Sobre una superficie curva las fuerzas elementales no son paralelas. Resolver el resultado en componentes, cada uno de los cuales se puede determinar utilizando un cálculo familiar.

:::definizione{#volume-di-pressione titolo="Volumen de fluido por encima de una superficie curva"}
El **volumen de fluido suprayacente** está limitado por la superficie curva, el plano de carga hidrostática y las verticales trazadas por el contorno de la superficie. Si el líquido está por encima de la superficie, ocupa el volumen, que se llama real. Si el líquido está por debajo, el volumen es el que de otro modo ocuparía y se llama imaginario. La distinción fija la dirección del componente de fuerza vertical. Actúa hacia abajo en el primer caso y hacia arriba en el segundo.
:::

::::teorema{#spinta-superficie-curva titolo="Componentes de la fuerza sobre una superficie curva"}
Sea $A$ una superficie curvada en contacto con un líquido de peso específico $\gamma$ en reposo bajo gravedad. La componente de fuerza horizontal en una dirección $x$ es
$$
S_x = \gamma\,h_G\,A_x ,
$$
donde $A_x$ es la proyección de $A$ sobre el plano vertical normal a $x$ y $h_G$ es la profundidad del centroide de esa proyección. La componente vertical es
$$
S_z = \gamma\,V_p ,
$$
donde $V_p$ es el volumen de fluido suprayacente. Su línea de acción pasa por el centroide de $V_p$.

El cálculo se reduce así a una fuerza sobre una proyección plana y al peso de un volumen de líquido. La magnitud resultante es $S = \sqrt{S_x^2 + S_z^2}$. Para una transición de un cuarto de círculo del radio $R$ entre una pared vertical y el suelo, con el calado $H$ del agua, la proyección vertical es un rectángulo de altura $R$ y el volumen de fluido superpuesto por unidad de anchura es $R(H - R) + \dfrac{\pi R^2}{4}$.

:::dimostrazione
Aplicar equilibrio a un volumen de líquido con la superficie curva como una cara. Las fuerzas en sus otras caras son conocidas.

Para la componente horizontal, considerese el volumen entre la superficie curvada $A$ y su saliente $A_x$, delimitado lateralmente por superficies cilmdricas generadas por lmeas paralelas a $x$. Este volumen está en reposo, y, por tanto, la suma de sus fuerzas externas es cero. A lo largo $x$ actúan la fuerza ejercida por la superficie curvada sobre el líquido, con el componente $-S_x$, y la fuerza de presión sobre la cara plana $A_x$. El teorema plano-superficie da el último como $\gamma h_G A_x$. Las normales de la superficie lateral son perpendiculares a $x$, y el peso es vertical. Tampoco contribuye en esta dirección. El equilibrio da $S_x = \gamma h_G A_x$.

Para la componente vertical, considérese el volumen de fluido superpuesto $V_p$ delimitado por debajo por la superficie curvada, por encima por el plano de carga hidrostático, y lateralmente por la superficie cilíndrica vertical a través del límite de $A$. Este volumen también está en reposo. Las fuerzas verticales son el peso $\gamma V_p$ descendente, la fuerza de presión cero en la cara superior donde la presión manométrica se anula, y la reacción de la superficie curva, igual y opuesta a la fuerza de presión vertical sobre ella. Los lados verticales no aportan ningún componente vertical. En consecuencia, el líquido ejerce un componente $S_z = \gamma V_p$ de fuerza hacia abajo sobre la superficie curvada. Si el líquido se encuentra en el otro lado de la superficie, aplicando el mismo argumento al volumen imaginario por encima de él da una fuerza de igual magnitud dirigida hacia arriba.
:::
::::

::schema{nodi="P0,0,1.5,-;P1,0.051,1.112,-;P2,0.201,0.75,-;P3,0.439,0.439,-;P4,0.75,0.201,-;P5,1.112,0.051,-;P6,1.5,0,-" aste="P0-P1;P1-P2;P2-P3;P3-P4;P4-P5;P5-P6" acqua="0,4 0,1.5 0.051,1.112 0.201,0.75 0.439,0.439 0.75,0.201 1.112,0.051 1.5,0 5.5,0 5.5,4" solidi="-0.8,-0.7 5.5,-0.7 5.5,0 1.5,0 1.112,0.051 0.75,0.201 0.439,0.439 0.201,0.75 0.051,1.112 0,1.5 0,4.4 -0.8,4.4" pelo="0,5.5,4,p_g = 0" tratteggi="0,4 1.5,4 1.5,0" forze="0.25 0.9,-1.3,0,S_x;0.9 0.25,0,-1.3,S_z" etichette="0.62,2.6,V_p" titolo="Transición cilíndrica entre la pared y la parte inferior. La componente de fuerza horizontal se encuentra en la proyección vertical y la componente vertical en el volumen de presión $V_p$"}

:::osservazione{#superficie-cilindrica titolo="Superficies cilíndricas y compuertas radiales"}
Para una superficie cilíndrica circular, cada fuerza de presión elemental es normal a la superficie, y, por tanto, su línea de acción intersecta el eje del cilindro. Todas las fuerzas elementales pasan a través del eje. El resultado, por tanto, también pasa a través de él y tiene un momento cero a su alrededor. Esta propiedad se utiliza en las **compuertas radiales**, que giran alrededor de un pivote situado sobre el eje del cilindro. El momento hidrostático alrededor del pivote es cero en cada nivel de agua, y, por tanto, la operación requiere superar solo el peso y el rozamiento.

::schema{nodi="Q0,0,3,-;Q1,0.102,2.224,-;Q2,0.402,1.5,-;Q3,0.879,0.879,-;Q4,1.5,0.402,-;Q5,2.224,0.102,-;Q6,3,0,-" aste="Q0-Q1;Q1-Q2;Q2-Q3;Q3-Q4;Q4-Q5;Q5-Q6" acqua="-3,0 3,0 2.224,0.102 1.5,0.402 0.879,0.879 0.402,1.5 0.102,2.224 0,3 -3,3" solidi="-3.4,-0.7 4.6,-0.7 4.6,0 -3.4,0" pelo="-3,-0.3,3,p_g = 0" punti="3,3,O,centro" tratteggi="0.879,0.879 3,3" forze="3 3,1.2,1.885,S" titolo="La compuerta radial del radio $R$. La fuerza resultante pasa a través del pivote $O$, por lo que su momento alrededor del pivote es cero"}
:::

## Equilibrio de muros de contención y presas

Las fuerzas hidrostáticas calculadas anteriormente actúan junto con el peso de la estructura de retención en sus ecuaciones de equilibrio.

:::definizione{#verifica-ribaltamento titolo="Estabilidad contra vuelco"}
Analizar una unidad de longitud de la estructura y tomar momentos sobre el dedo del pie aguas abajo de la base, el borde sobre el que se produciría el vuelco. El **factor de seguridad contra vuelco** es la relación
$$
F_r = \frac{M_{\text{estabilizador}}}{M_{\text{vuelco}}} ,
$$
El numerador incluye los momentos de peso de la estructura y de componentes de fuerza hidrostática descendente. El denominador incluye los momentos de la fuerza hidrostática horizontal y la fuerza de elevación. En la práctica, la condición requerida es $F_r \geq 1{,}5$. Para una pared de cara vertical de altura $4{,}00\,\mathrm{m}$ y anchura de base $2{,}20\,\mathrm{m}$ construida de hormigón de peso específico $24\,\mathrm{kN/m^3}$ y que retiene agua a profundidad $3{,}50\,\mathrm{m}$, $M_{\text{estabilizador}} = 232\,\mathrm{kN\,m/m}$ y $M_{\text{vuelco}} = 70{,}1\,\mathrm{kN\,m/m}$ dan $F_r = 3{,}31$.
:::

:::definizione{#verifica-scorrimento titolo="Estabilidad contra deslizamiento"}
El **coeficiente de seguridad frente al deslizamiento** es el cociente entre la máxima fuerza de rozamiento disponible en la base y la fuerza horizontal que tiende a desplazar la estructura,
$$
F_s = \frac{f\,N}{S_x} ,
$$
donde $f$ es el factor de rozamiento entre la base y el suelo. $N$ es la fuerza vertical realmente transmitida a la cimentación, igual al peso de la estructura más los componentes hidrostáticos descendentes menos la elevación. En la práctica, la condición requerida es $F_s \geq 1{,}3$. El levantamiento tiene un efecto marcado en $N$, y, por tanto, el deslizamiento gobierna comunmente el diseno de la base.
:::

:::osservazione{#sottospinta titolo="Fuerza de subpresión"}
El agua que se filtra debajo de la base ejerce una presión hacia arriba sobre la base, llamada **presión de elevación**. Sin drenaje, tome la presión como $\gamma h$ en el talón aguas arriba, cayendo a cero en el dedo del pie aguas abajo. Para una unidad de longitud, el resultado es $U = \dfrac{\gamma\,h\,B}{2}$ que actúa en $\dfrac{B}{3}$ desde el talón, donde $B$ es la anchura de la base. Elevación reduce tanto $N$ y el momento de estabilización, haciendo deslizamiento y vuelco más crítico. Los drenajes cerca del talón reducen la distribución de presión y $U$.

::schema{nodi="T,0,0;K,1.5,5,-;P,3.5,0" aste="T-K;K-P;T-P" acqua="-3,0 0,0 1.2,4 -3,4" solidi="-3.4,-0.9 6,-0.9 6,0 -3.4,0" pelo="-3,-0.3,4,p_g = 0" pressioni="T,P,1.1,0,U,-1" forze="0.4 1.3333,1.5,0,S_x;0.4 1.3333,0,-1.2;1.6667 1.6667,0,-1.8" etichette="-0.05,2.8,S_z;1.33,2.95,W" quote="T,P,B = 3.50 m,1.5" riferimento=0 titolo="Dique de gravedad con una cara inclinada aguas arriba, que muestra la fuerza hidrostática, el peso del dique $W$ y la fuerza de elevación $U$"}
:::

:::osservazione{#terzo-medio titolo="Posición de la resultante en la base"}
La línea de acción de todas las fuerzas externas intersecta el plano de cimentación en la coordenada $x_R$ medida desde el talón aguas arriba. Determínelo tomando momentos sobre el talón. Si $e$ es la distancia desde este punto al centro de la base, la presión del cojinete permanece compresiva en toda la base cuando
$$
e \leq \frac{B}{6} ,
$$
es decir, cuando el resultado se encuentra en el tercio medio de la base. Este cheque complementa los cheques de deslizamiento y vuelco. Un resultado fuera del tercio medio requeriría tensión de tracción en el talón, que la interfaz suelo-fundación no puede transmitir.
:::

## Principio de Arquímedes y flotación

Un cuerpo completamente sumergido experimenta fuerzas de presión sobre toda su superficie. El mismo método de volumen de fluido suprayacente da su resultado.

::::teorema{#principio-di-archimede titolo="Principio de Arquímedes"}
Consideremos un cuerpo de volumen $V$ sumergido en un líquido de peso específico $\gamma$ en reposo bajo gravedad. La fuerza de presión resultante ejercida por el líquido sobre el cuerpo es vertical, actúa hacia arriba y tiene magnitud
$$
S = \gamma\,V ,
$$
igual al peso del líquido desplazado. Su línea de acción pasa a través del centroide del volumen desplazado.

El principio permite medir el volumen de un cuerpo pesándolo en agua y proporciona la tensión en un cable que sujeta un cuerpo sumergido. Un bloque de volumen $0{,}015\,\mathrm{m}^3$ y densidad $7850\,\mathrm{kg/m^3}$ pesa $1155\,\mathrm{N}$ en el aire. Experimenta flotabilidad $147\,\mathrm{N}$, y, por tanto, la escala lee $1008\,\mathrm{N}$ en agua.

:::dimostrazione
Separar la superficie del cuerpo en partes superiores e inferiores, luego aplicar el teorema de componentes de fuerza hidrostática en una superficie curva a cada parte.

Las componentes horizontales se cancelan. Las partes enfrentadas que aumentan $x$ y disminuyen $x$ tienen la misma proyección en un plano vertical, y sus fuerzas son iguales y opuestas.

Considerar la división horizontal entre la parte superior $A_1$ y la parte inferior $A_2$ en el contorno aparente del cuerpo visto desde arriba. El líquido se encuentra por encima de $A_1$. Por tanto, la componente vertical en $A_1$ actúa hacia abajo e igual a $\gamma V_1$, donde $V_1$ es el volumen entre $A_1$ y el plano hidrostático de la carga. El líquido se encuentra por debajo de $A_2$. Por tanto, la componente vertical en $A_2$ actúa hacia arriba e iguala $\gamma V_2$, donde $V_2$ es el volumen entre $A_2$ y el mismo plano. El volumen $V_2$ contiene $V_1$, y su diferencia es el volumen $V$ del cuerpo. El resultado actúa hacia arriba con magnitud
$$
S = \gamma V_2 - \gamma V_1 = \gamma V .
$$
Para determinar la línea de acción, reemplace el cuerpo con el mismo volumen de líquido. Las presiones en el límite siguen siendo las mismas. Ese líquido está en reposo bajo su peso y el empuje de flotación. Estas fuerzas comparten una línea de acción a través del centroide de $V$.
:::
::::

:::definizione{#carena titolo="Volumen desplazado y centro de carena"}
El **volumen sumergido** es la porción de un cuerpo flotante debajo del hidroplano. El **centro de flotabilidad**, $C$, es el centroide de ese volumen. El hidroplano es el plano de la superficie libre. Su intersección con el cuerpo define el área del hidroplano. Según el principio de Arquímedes, la fuerza boyante actúa hacia arriba a los $C$. El peso del cuerpo actúa en su centro de gravedad $G$, generalmente un punto diferente porque su posición también depende de la parte sobre el agua y de la distribución de las cargas a bordo.
:::

::::teorema{#galleggiamento titolo="Condición para flotación"}
Consideremos un cuerpo de peso $P$ que flota en reposo en un líquido de peso específico $\gamma$. El volumen $V_c$ desplazado satisface
$$
\gamma\,V_c = P ,
$$
y el centro de flotabilidad $C$ se encuentra en la misma línea vertical que el centro de gravedad $G$.

La primera condición determina el borrador. Para un pontón rectangular de longitud $8{,}00\,\mathrm{m}$, anchura $3{,}00\,\mathrm{m}$ y peso $120\,\mathrm{kN}$, el volumen desplazado es $V_c = \dfrac{120}{9{,}81} = 12{,}23\,\mathrm{m}^3$, dando un calado $\dfrac{12{,}23}{8 \cdot 3} = 0{,}510\,\mathrm{m}$.

:::dimostrazione
El cuerpo flotante está en reposo. Tanto la fuerza resultante como el momento resultante de las fuerzas externas se anulan. Las fuerzas externas son el peso $P$ que actúa verticalmente hacia abajo en $G$ y el empuje de flotación de magnitud $\gamma V_c$ por el principio de Arquímedes, que actúa verticalmente hacia arriba en $C$. El equilibrio de fuerzas da $\gamma V_c = P$. Las dos fuerzas son iguales y opuestas. Su momento resultante es cero si y solo si comparten una línea vertical de acción a través de ambos $G$ y $C$.
:::
::::

:::osservazione{#immersione titolo="Calado de un cuerpo prismático"}
Para un prisma de área base $A_f$, altura $a$ y densidad $\rho_c$, la flotación requiere $\rho_c\,g\,A_f\,a = \rho\,g\,A_f\,d$. Por consiguiente, el proyecto es
$$
d = \frac{\rho_c}{\rho}\,a .
$$
La fracción sumergida es igual a la relación de densidad, y el cuerpo flota solo si $\rho_c < \rho$. Un bloque de madera de densidad $650\,\mathrm{kg/m^3}$ y altura $0{,}50\,\mathrm{m}$ tiene así un calado $0{,}325\,\mathrm{m}$.

::schema{acqua="-3.2,0 3.2,0 3.2,2 -3.2,2" solidi="-3.6,-0.7 3.6,-0.7 3.6,0 -3.6,0" pelo="-3.2,-1.3,2,p_g = 0" poligoni="-1.1,1.3 1.1,1.3 1.1,2.7 -1.1,2.7" punti="0,2.05,G,baricentro;0,1.65,C,centro" forze="0 2.05,0,-1.2,P" reazioni="0 1.65,0,1.1,S" quote="-1.1 1.3,-1.1 2,d,-0.8" riferimento=0 titolo="Cuerpo flotante en reposo. El peso $P$ actúa en $G$ y el empuje $S$ actúa en el centro de carena $C$, sobre la misma vertical"}
:::

## Estabilidad de un cuerpo flotante

Un cuerpo flotante puede estar en equilibrio a cualquier altura de su centro de gravedad. Para determinar la estabilidad, examine su respuesta a una pequeña rotación.

:::definizione{#metacentro titolo="Metacentro y radio metacéntrico"}
Tomar un cuerpo flotante en equilibrio y gíralo en un pequeño ángulo alrededor de un eje en el plano del agua. El volumen desplazado cambia de forma, y su centroide se mueve a un nuevo punto $C'$. El **metacentro**, $M$, es la intersección de la vertical que pasa por $C'$ con el eje de simetría del cuerpo. El **radio metacéntrico** es la distancia
$$
r = \overline{CM} = \frac{I}{V_c} ,
$$
donde $I$ es el segundo momento del área del hidroplano alrededor del eje de rotación y $V_c$ es el volumen desplazado. Así, la forma del plano de agua determina la posición del metacentro. Un hidroavión ancho tiene un segundo momento de área y eleva el metacentro.
:::

:::osservazione{#stabilita-galleggiante titolo="Criterio de estabilidad"}
Después de la rotación, el peso y la flotabilidad ya no comparten una línea de acción y, por tanto, forman un par. Si el metacentro está por encima del centro de gravedad, y por tanto
$$
\overline{CM} > \overline{CG} ,
$$
La par se opone a la rotación impuesta y restaura el cuerpo a su posición inicial. El equilibrio es **estable**. Si el metacentro se encuentra por debajo del centro de gravedad, el par aumenta la rotación y el equilibrio es *inestable*. La distancia $\overline{GM}$ es la altura metacéntrica. Mide el grado de estabilidad. Examinar la rotación alrededor del eje para el cual $I$ es el más pequeño, dado que esto da el radio metacéntrico más pequeño. Para un pontón rectangular es el eje longitudinal.

::schema{acqua="-2.4,0 2.4,0 2.4,2 -2.4,2" solidi="-2.8,-0.7 2.8,-0.7 2.8,0 -2.8,0" pelo="1.5,2.4,2,p_g = 0" poligoni="-1.2,1.2 1.2,1.2 1.2,2.9 -1.2,2.9" tratteggi="0,1.2 0,3.7;-1.4,1.7 1.4,2.3" punti="0,1.6,C,centro;0,2.3,G,baricentro;0,3.2,M,pieno" quote="0 1.6,0 3.2,r,-1.6" etichette="1.6,2.35,θ" riferimento=0 titolo="El metacentro $M$ se encuentra por encima del centro de gravedad $G$, por lo que el peso y la fuerza de flotación forman un par de torsión de restauración"}
:::

:::esempio{titolo="Estabilidad de un pontón rectangular"}
Un pontón de longitud $8{,}00\,\mathrm{m}$ y anchura $3{,}00\,\mathrm{m}$ tiene un tiro $0{,}80\,\mathrm{m}$ y un centro de gravedad $0{,}95\,\mathrm{m}$ por encima de la quilla. Su volumen desplazado es $V_c = 8 \cdot 3 \cdot 0{,}80 = 19{,}2\,\mathrm{m}^3$ y el segundo momento de área del hidroavión alrededor del eje longitudinal es $I = \dfrac{8 \cdot 3^3}{12} = 18{,}0\,\mathrm{m}^4$, dando $r = \dfrac{18{,}0}{19{,}2} = 0{,}938\,\mathrm{m}$. El centro de flotabilidad está a mitad de camino, en $0{,}40\,\mathrm{m}$ por encima de la quilla. El metacentro es, por tanto, $0{,}40 + 0{,}938 = 1{,}338\,\mathrm{m}$. Dado que $1{,}338\,\mathrm{m} > 0{,}95\,\mathrm{m}$, el cuerpo es **estable**, con altura metacéntrica $\overline{GM} = 0{,}388\,\mathrm{m}$.
:::
