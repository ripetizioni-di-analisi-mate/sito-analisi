---
titolo: "Carga eléctrica, ley de Coulomb y campo eléctrico"
sommario: "Conservación de la carga, fuerza de Coulomb, suma vectorial de campos, dipolos y movimiento de partículas cargadas."
---

## Carga y estructura de la materia

:::definizione{#carica titolo="Carga eléctrica y cuantización"}
La **carga eléctrica** se mide en culombios, cuyo símbolo es $\mathrm C$. Las cargas del mismo signo se repelen y las de signos opuestos se atraen. El protón tiene carga $+e$ y el electrón tiene carga $-e$, con $e\simeq1{,}60\cdot10^{-19}\,\mathrm C$. En los procesos de electrización de los cuerpos ordinarios, la carga neta es un múltiplo entero de $e$. Un exceso de $N$ electrones da $q=-Ne$. Un déficit de $N$ electrones da $q=+Ne$. La neutralidad indica que las cargas positivas y negativas se compensan en el total.

La carga total de un sistema aislado se conserva. Por ejemplo, si se frotan dos cuerpos inicialmente neutros y uno adquiere $-2{,}0\,\mathrm{\mu C}$, el otro adquiere $+2{,}0\,\mathrm{\mu C}$. En unidades del SI, $1\,\mathrm{\mu C}=10^{-6}\,\mathrm C$ y $1\,\mathrm{nC}=10^{-9}\,\mathrm C$.
:::

:::esempio{titolo="Signo y número de electrones transferidos"}
Un cuerpo inicialmente neutro pierde $5{,}0\cdot10^{12}$ electrones. Como cada electrón extraído se lleva carga negativa, queda una carga positiva de módulo
$$
|q|=(5{,}0\cdot10^{12})(1{,}60\cdot10^{-19})\,\mathrm C
=8{,}0\cdot10^{-7}\,\mathrm C.
$$
Por tanto, la carga final es $+0{,}80\,\mathrm{\mu C}$. Si el cuerpo inicialmente neutro recibiera el mismo número de electrones, el módulo sería igual y el signo sería negativo.
:::

:::esempio{titolo="Cuántos electrones forman un culombio"}
El número de electrones que aporta la carga $-1\,\mathrm C$ se obtiene dividiendo la carga por la de un electrón.
$$
N=\frac{1\,\mathrm C}{1{,}60\cdot10^{-19}\,\mathrm C}=6{,}25\cdot10^{18}.
$$
En cambio, un cuerpo con una carga de $1\,\mathrm{\mu C}$ tiene un exceso de $6{,}25\cdot10^{12}$ electrones. Con un número tan elevado de portadores, añadir un solo electrón modifica la carga en una parte de cada $6{,}25\cdot10^{12}$, por lo que la cuantización no es perceptible en los cuerpos ordinarios.
:::

:::attenzione
Un cuerpo con $3{,}2\cdot10^{12}$ electrones *en exceso* tiene carga negativa, $-5{,}12\cdot10^{-7}\,\mathrm C$, porque cada electrón adicional aporta $-e$. Un *déficit* del mismo número de electrones daría $+5{,}12\cdot10^{-7}\,\mathrm C$. En un cuerpo ordinario no se puede obtener una carga de $4{,}0\cdot10^{-19}\,\mathrm C$ porque $\dfrac{4{,}0\cdot10^{-19}}{1{,}60\cdot10^{-19}}=2{,}5$ no es un número entero.
:::

## Conductores, aislantes e inducción

:::definizione{#conduttori titolo="Movilidad de las cargas"}
En un **conductor**, algunos portadores de carga se mueven a través del material. En los metales son electrones. En un **aislante** las cargas permanecen más ligadas a las estructuras atómicas. Aun así, pueden desplazarse distancias microscópicas y producir polarización.

Acerquemos una varilla positiva a un conductor neutro aislado. Los electrones se concentran en la parte más próxima a la varilla y queda un déficit de electrones en la parte más alejada. La carga total del conductor sigue siendo nula. La parte próxima experimenta atracción y la parte alejada, repulsión. Como la interacción es más intensa a menor distancia, el conductor puede verse atraído hacia la varilla.
:::

:::esempio{titolo="Electrización por inducción"}
Con la varilla positiva aún cerca, se conecta el conductor a tierra. La conexión permite la entrada de electrones en el conductor. Si se retira la conexión mientras la varilla sigue presente, la carga añadida permanece en el conductor aislado. Al alejar la varilla, los electrones en exceso se redistribuyen. La carga neta que queda en el conductor es negativa.

Dos esferas conductoras idénticas con cargas iniciales $+6{,}0$ y $-2{,}0\,\mathrm{nC}$, puestas en contacto y separadas después en condiciones simétricas, se reparten la carga total de $+4{,}0\,\mathrm{nC}$. Cada una queda con $+2{,}0\,\mathrm{nC}$. La división en partes iguales se debe a la simetría. En general, dos conductores en contacto alcanzan el mismo potencial.
:::

:::esempio{titolo="Distribución de la carga inducida"}
Se mantiene una varilla positiva cerca del extremo izquierdo de un conductor neutro aislado. Los electrones de conducción se desplazan hacia la varilla, por lo que el extremo izquierdo se vuelve negativo y el derecho, del que se han alejado los electrones, se vuelve positivo. La carga total del conductor sigue siendo nula, así que las dos cargas inducidas tienen el mismo módulo. Si en el extremo izquierdo se acumulan $-0{,}30\,\mathrm{nC}$, en el derecho hay $+0{,}30\,\mathrm{nC}$.

::grafico{assi=0 uguale=1 poligoni="-3.8,-0.6 -2,-0.6 -2,0.6 -3.8,0.6;-1,-0.8 3,-0.8 3,0.8 -1,0.8" etichette="-2.9,0,+ + +;-0.6,0,− − −;2.5,0,+ + +;-2.9,1.1,varilla;1,1.3,conductor" xmin=-4.3 xmax=3.6 ymin=-1.5 ymax=1.8 titolo="Varilla positiva a la izquierda y conductor neutro con las cargas inducidas en ambos extremos"}
:::

## Ley de Coulomb

:::teorema{#coulomb titolo="Fuerza entre dos cargas puntuales"}
Sean $q_1$ y $q_2$ dos cargas puntuales en reposo en el vacío y sea $r>0$ la distancia entre ellas. El vector unitario $\hat r_{12}$ tiene la dirección de la recta que las une y apunta desde $q_1$ hacia $q_2$. La fuerza que la primera carga ejerce sobre la segunda es
$$
\vec F_{1\to2}=k_e\frac{q_1q_2}{r^2}\hat r_{12},
\qquad
k_e=8{,}99\cdot10^9\,\mathrm{N\,m^2/C^2}.
$$
El **módulo** es $F=k_e\dfrac{|q_1q_2|}{r^2}$. Si $q_1q_2>0$, la fuerza sobre la segunda carga apunta en el sentido de $\hat r_{12}$ y las cargas se repelen. Si $q_1q_2<0$, la fuerza apunta en sentido opuesto y las cargas se atraen. La fuerza sobre la primera carga tiene el mismo módulo y sentido contrario. Las dos fuerzas actúan sobre cuerpos distintos.

El modelo de cargas puntuales es adecuado cuando las dimensiones de los cuerpos son pequeñas en comparación con la distancia. En un medio dieléctrico homogéneo se usa la constante correspondiente a la permitividad del medio en las condiciones en las que el modelo es aplicable.
:::

:::esempio{titolo="De la distancia al módulo y al sentido"}
Las cargas $q_1=+2{,}0\,\mathrm{nC}$ y $q_2=-3{,}0\,\mathrm{nC}$ se encuentran a una distancia de $10\,\mathrm{cm}$, con $q_1$ a la izquierda. Se expresan las cargas y la distancia en unidades del SI.
$$
F=(8{,}99\cdot10^9)\frac{(2{,}0\cdot10^{-9})(3{,}0\cdot10^{-9})}{(0{,}10)^2}\,\mathrm N
\simeq5{,}39\cdot10^{-6}\,\mathrm N.
$$
El producto de las cargas es negativo, por lo que la fuerza sobre $q_2$ apunta a la izquierda, hacia $q_1$. A $20\,\mathrm{cm}$ el mismo producto se divide por un cuadrado cuatro veces mayor, de modo que el módulo baja a unos $1{,}35\,\mathrm{\mu N}$.

::grafico{f="539.4/x^2" punti="10,5.394,pieno,A;20,1.3485,pieno,B" xmin=7 xmax=26 ymin=0 ymax=10 nomi="r,F (µN)" titolo="Fuerza entre las dos cargas. La distancia r se expresa en centímetros"}
:::

:::esempio{titolo="Repulsión y atracción con las mismas cargas"}
Dos cargas de módulos $1{,}0\,\mathrm{nC}$ y $4{,}0\,\mathrm{nC}$ están separadas por $10\,\mathrm{cm}$. El módulo de la fuerza no depende de los signos.
$$
F=(8{,}99\cdot10^9)\frac{(1{,}0\cdot10^{-9})(4{,}0\cdot10^{-9})}{(0{,}10)^2}\,\mathrm N\simeq3{,}60\cdot10^{-6}\,\mathrm N.
$$
Si ambas cargas son positivas, las fuerzas se dirigen hacia el exterior. Si la segunda es negativa, las fuerzas se dirigen hacia el interior. En cualquier caso, las dos fuerzas tienen el mismo módulo aunque las cargas sean distintas.

::grafico{assi=0 uguale=1 punti="0,1,pieno,+1 nC;4,1,pieno,+4 nC;0,-1,pieno,+1 nC;4,-1,pieno,−4 nC" vettori="0,1,-1.6,1;4,1,5.6,1;0,-1,1.6,-1;4,-1,2.4,-1" unicolore=1 xmin=-2.5 xmax=6.5 ymin=-2 ymax=2 titolo="Arriba, las fuerzas son repulsivas y abajo, atractivas. Las cuatro tienen el mismo módulo $3{,}60\,\mathrm{\mu N}$."}
:::

:::esempio{titolo="Fuerza eléctrica y fuerza gravitatoria"}
Para un protón y un electrón, ambas fuerzas disminuyen como $\dfrac{1}{r^2}$, por lo que su cociente no depende de la distancia.
$$
\frac{F_{\mathrm{el}}}{F_{\mathrm{gr}}}=\frac{k_ee^2}{Gm_pm_e}
=\frac{(8{,}99\cdot10^9)(1{,}60\cdot10^{-19})^2}{(6{,}67\cdot10^{-11})(1{,}67\cdot10^{-27})(9{,}11\cdot10^{-31})}\simeq2{,}27\cdot10^{39}.
$$
Por tanto, a escala atómica la fuerza gravitatoria es despreciable. En los cuerpos macroscópicos las cargas positivas y negativas casi se compensan, por lo que la fuerza eléctrica neta es mucho menor y la atracción gravitatoria puede predominar.
:::

:::esempio{titolo="Tres cargas alineadas"}
Las cargas $q_1=+2{,}0\,\mathrm{nC}$, $q_2=-3{,}0\,\mathrm{nC}$ y $q_3=+1{,}0\,\mathrm{nC}$ se encuentran sobre el eje $x$ en las posiciones $0$, $0{,}10\,\mathrm m$ y $0{,}25\,\mathrm m$. La fuerza sobre $q_2$ es la suma vectorial de las fuerzas ejercidas por $q_1$ y por $q_3$, cada una calculada como si la otra no existiera. La carga $q_1$ atrae a $q_2$ hacia la izquierda, a una distancia $0{,}10\,\mathrm m$. La carga $q_3$ atrae a $q_2$ hacia la derecha, a una distancia $0{,}15\,\mathrm m$. Con el eje orientado hacia la derecha,
$$
\begin{aligned}
F_x&=-k_e\frac{|q_1q_2|}{(0{,}10)^2}+k_e\frac{|q_3q_2|}{(0{,}15)^2}\\[6pt]
&=(-5{,}39+1{,}20)\cdot10^{-6}\,\mathrm N\\[6pt]
&\simeq-4{,}2\cdot10^{-6}\,\mathrm N.
\end{aligned}
$$
La fuerza resultante se dirige hacia la izquierda y tiene módulo $4{,}2\,\mathrm{\mu N}$.
:::

:::osservazione{titolo="Atracción de un aislante neutro"}
Una varilla cargada también atrae trocitos de papel, que son aislantes neutros. En las moléculas del papel las cargas se desplazan ligeramente y cada molécula se polariza. La carga de signo opuesto al de la varilla se sitúa en el lado orientado hacia ella. Esa carga está más cerca de la fuente que la otra, por lo que la atracción supera a la repulsión. Para una fuente $Q=+20\,\mathrm{nC}$, una carga inducida de módulo $1{,}0\,\mathrm{pC}$ a una distancia $5{,}0\,\mathrm{cm}$ y la otra, igual y de signo opuesto, $1{,}0\,\mathrm{mm}$ más lejos, la fuerza atractiva es $7{,}19\cdot10^{-8}\,\mathrm N$ y la repulsiva $6{,}91\cdot10^{-8}\,\mathrm N$. La diferencia es una atracción neta de unos $2{,}8\cdot10^{-9}\,\mathrm N$.
:::

:::osservazione{titolo="La constante de Coulomb y la permitividad"}
La constante de Coulomb también se escribe $k_e=\dfrac{1}{4\pi\varepsilon_0}$, donde $\varepsilon_0=8{,}85\cdot10^{-12}\,\mathrm{C^2/(N\,m^2)}$ es la permitividad eléctrica del vacío. El cálculo numérico confirma el valor dado anteriormente.
$$
\frac{1}{4\pi\cdot8{,}85\cdot10^{-12}}\,\mathrm{N\,m^2/C^2}\simeq8{,}99\cdot10^9\,\mathrm{N\,m^2/C^2}.
$$
La forma con $\varepsilon_0$ es la que aparece en el teorema de Gauss y en la capacidad de los condensadores, que se tratan en los temas siguientes.
:::

## Campo eléctrico

:::definizione{#campo titolo="Fuerza por unidad de carga de prueba"}
El **campo eléctrico** en un punto es la fuerza por unidad de carga positiva de prueba. Se considera una carga $q_0$ lo bastante pequeña como para no alterar de forma apreciable la distribución de las fuentes.
$$
\vec E=\frac{\vec F}{q_0}.
$$
El campo se mide en $\mathrm{N/C}$ y depende de las fuentes y del punto de observación. Una carga $q$ colocada en el punto experimenta $\vec F=q\vec E$. Para $q>0$, la fuerza tiene el sentido del campo. Para $q<0$, tiene sentido opuesto. Por ejemplo, $q=-2{,}0\,\mathrm{nC}$ en un campo de $300\,\mathrm{N/C}$ hacia la derecha experimenta una fuerza de módulo $6{,}0\cdot10^{-7}\,\mathrm N$ hacia la izquierda.

Para una fuente puntual $Q$, sea $\hat r$ el vector unitario que apunta desde la fuente hacia el punto observado. La fuerza de Coulomb sobre $q_0$ contiene el producto $Qq_0$. Al dividir por $q_0$ se obtiene
$$
\vec E_Q=k_e\frac Q{r^2}\hat r.
$$
Una fuente positiva produce un campo radial saliente. Una fuente negativa produce un campo radial entrante. El sentido del campo depende del signo de $Q$, mientras que el sentido de la fuerza sobre la carga de prueba depende también del signo de esta última.

El modelo puntual es válido para $r>0$. En la posición de la fuente presenta una singularidad, por lo que ese punto se excluye al buscar dónde se anula el campo total.
:::

:::esempio{titolo="El campo cambia de sentido al atravesar la fuente"}
Si $Q=-4\,\mathrm{nC}$ está en el origen, el campo a la derecha apunta hacia la izquierda y el campo a la izquierda apunta hacia la derecha. Los dos puntos situados a igual distancia de $Q$ tienen campos de igual módulo y sentidos opuestos.

::grafico{assi=0 uguale=1 punti="0,0,pieno,−4 nC" vettori="2,0,0.6,0;-2,0,-0.6,0;0,2,0,0.6;0,-2,0,-0.6;1.5,1.5,0.5,0.5;-1.5,1.5,-0.5,0.5" unicolore=1 xmin=-3 xmax=3 ymin=-2.5 ymax=2.5 titolo="Las flechas indican el sentido del campo de una fuente negativa"}
:::

:::esempio{titolo="Cómo disminuye el campo con la distancia"}
Para $Q=+2{,}0\,\mathrm{nC}$ el módulo del campo es $E=\dfrac{k_eQ}{r^2}=\dfrac{17{,}98}{r^2}\,\mathrm{N/C}$, con $r$ en metros. Se obtienen $71{,}9\,\mathrm{N/C}$ a $0{,}50\,\mathrm m$, $18{,}0\,\mathrm{N/C}$ a $1{,}0\,\mathrm m$ y $4{,}5\,\mathrm{N/C}$ a $2{,}0\,\mathrm m$. Cada vez que se duplica la distancia, el campo se reduce a la cuarta parte.

::grafico{f="17.98/x^2" punti="0.5,71.92,pieno,A;1,17.98,pieno,B;2,4.495,pieno,C" xmin=0 xmax=3 ymin=0 ymax=100 nomi="r,E (N/C)" titolo="Módulo del campo de una fuente puntual de $2{,}0\,\mathrm{nC}$. La distancia $r$ se expresa en metros."}
:::

:::attenzione
El campo en un punto no depende de la carga de prueba. Donde $E=300\,\mathrm{N/C}$, una carga $q_0=1{,}0\,\mathrm{nC}$ experimenta $0{,}30\,\mathrm{\mu N}$ y una carga $q_0=2{,}0\,\mathrm{nC}$ experimenta $0{,}60\,\mathrm{\mu N}$, pero en ambos casos $\dfrac{F}{q_0}=300\,\mathrm{N/C}$. Además, una carga mayor no experimenta una fuerza mayor. Con $q_1=1{,}0\,\mathrm{nC}$ y $q_2=4{,}0\,\mathrm{nC}$ a una distancia de $10\,\mathrm{cm}$, la fuerza tiene módulo $3{,}60\,\mathrm{\mu N}$ sobre ambas. El campo de $q_2$ en la posición de $q_1$ es $3596\,\mathrm{N/C}$, el de $q_1$ en la posición de $q_2$ es $899\,\mathrm{N/C}$ y los dos productos $q_1\cdot3596$ y $q_2\cdot899$ coinciden.
:::

## Superposición de campos

:::teorema{#sovrapposizione titolo="Suma vectorial"}
El campo producido por varias fuentes es la suma vectorial de los campos que cada una produciría por separado en el punto considerado.
$$
\vec E_{\mathrm{tot}}=\vec E_1+\vec E_2+\cdots.
$$
Sobre una recta se elige un sentido positivo y se suman las componentes con signo. En el plano se suman por separado las componentes horizontales y verticales. Si $E_x$ y $E_y$ son las componentes de la suma, el módulo es $\sqrt{E_x^2+E_y^2}$. Los signos de las dos componentes determinan el cuadrante del vector.

En el punto medio entre dos fuentes positivas iguales, las dos flechas son opuestas y los campos se anulan. En el punto medio de un par de signos opuestos, ambas contribuciones apuntan desde la positiva hacia la negativa. Por tanto, se suman incluso cuando el módulo de las dos fuentes es el mismo.
:::

:::esempio{titolo="Dos contribuciones perpendiculares"}
Una carga $Q_1=+3{,}0\,\mathrm{nC}$ está a $30\,\mathrm{cm}$ a la izquierda de $P$. Una carga $Q_2=-4{,}0\,\mathrm{nC}$ está a $30\,\mathrm{cm}$ por encima de $P$. Se eligen los ejes hacia la derecha y hacia arriba y se aproxima $k_e$ a $9{,}0\cdot10^9\,\mathrm{N\,m^2/C^2}$. En el punto $P$ el primer campo se dirige *alejándose* de $Q_1$, es decir, hacia la derecha. El segundo se dirige hacia $Q_2$, es decir, hacia arriba. Se obtiene
$$
\begin{aligned}
E_x&=\frac{9{,}0\cdot10^9\cdot3{,}0\cdot10^{-9}}{0{,}30^2}\,\mathrm{N/C}=300\,\mathrm{N/C},\\
E_y&=\frac{9{,}0\cdot10^9\cdot4{,}0\cdot10^{-9}}{0{,}30^2}\,\mathrm{N/C}=400\,\mathrm{N/C},\\
E_{\mathrm{tot}}&=\sqrt{300^2+400^2}\,\mathrm{N/C}=500\,\mathrm{N/C}.
\end{aligned}
$$
El campo está en el primer cuadrante y forma con el eje horizontal un ángulo $\arctan(\dfrac{400}{300})\simeq53^\circ$.

::grafico{assi=0 uguale=1 punti="-3,0,pieno,+3 nC;0,3,pieno,−4 nC;0,0,pieno" etichette="-0.48,-0.20,P" vettori="0,0,1.2,0,E1;0,0,0,1.6,E2;0,0,1.2,1.6,E" segmenti="1.2,0,1.2,1.6;0,1.6,1.2,1.6" xmin=-4.5 xmax=3.5 ymin=-1 ymax=4.0 titolo="Las dos contribuciones ortogonales y la resultante en P"}
:::

::::teorema{#asse-coppia titolo="Campo en la mediatriz de un par de cargas iguales"}
Dos cargas iguales $Q$ están en los puntos $(-a,0)$ y $(a,0)$. En un punto $(0,y)$ con $y>0$, el campo total es paralelo al eje $y$, se dirige hacia arriba si $Q>0$ y hacia abajo si $Q<0$, y tiene módulo
$$
E=\frac{2k_e|Q|\,y}{\left(y^2+a^2\right)^{\frac{3}{2}}}.
$$
Para $y\gg a$ el módulo tiende a $\dfrac{2k_e|Q|}{y^2}$, es decir, al campo de una sola carga $2Q$ situada en el origen. La fórmula da el campo en todos los puntos del eje con un solo cálculo, sin descomponer cada vez las dos contribuciones.

:::dimostrazione
El punto $P=(0,y)$ dista $r=\sqrt{y^2+a^2}$ de cada carga, por lo que las dos contribuciones tienen el mismo módulo $E_1=\dfrac{k_e|Q|}{r^2}$. Para la suma vectorial se suman las componentes. El campo de cada carga forma con el eje $y$ un ángulo $\alpha$ tal que $\sin\alpha=\dfrac{a}{r}$ y $\cos\alpha=\dfrac{y}{r}$. Las componentes horizontales, de módulo $E_1\sin\alpha$, tienen sentidos opuestos y se anulan. Las componentes verticales, de módulo $E_1\cos\alpha$, tienen el mismo sentido y se suman. Por tanto, el campo total es
$$
E=2E_1\cos\alpha=2\frac{k_e|Q|}{r^2}\cdot\frac{y}{r}=\frac{2k_e|Q|\,y}{r^3},
$$
que con $r=\left(y^2+a^2\right)^{\frac{1}{2}}$ es la fórmula enunciada. Para $y\gg a$ se tiene $r\simeq y$, por lo que $E\simeq\dfrac{2k_e|Q|}{y^2}$.
:::
::::

:::esempio{titolo="Campo sobre el eje a dos distancias"}
Con $Q=2{,}0\,\mathrm{nC}$ y $a=0{,}20\,\mathrm m$, en el punto $y=0{,}15\,\mathrm m$ la distancia a las cargas es $r=\sqrt{0{,}15^2+0{,}20^2}\,\mathrm m=0{,}25\,\mathrm m$ y
$$
E=\frac{2(8{,}99\cdot10^9)(2{,}0\cdot10^{-9})(0{,}15)}{(0{,}25)^3}\,\mathrm{N/C}\simeq345\,\mathrm{N/C}.
$$
A $y=3{,}0\,\mathrm m$ la fórmula exacta da $3{,}97\,\mathrm{N/C}$ y la aproximada $\dfrac{2k_eQ}{y^2}$ da $4{,}00\,\mathrm{N/C}$, con una diferencia de unos $0{,}7\%$.

::grafico{assi=0 uguale=1 punti="-2,0,pieno,+Q;2,0,pieno,+Q;0,1.5,pieno" etichette="-0.35,1.15,P;-1.25,0.45,r;-0.3,0.6,y;-1,-0.4,a" segmenti="-2,0,0,1.5;2,0,0,1.5;0,0,0,1.5" vettori="0,1.5,1.2,2.4,E1;0,1.5,-1.2,2.4,E2;0,1.5,0,3.3,E" xmin=-3.2 xmax=3.2 ymin=-1 ymax=3.8 titolo="Con $a=0{,}20\,\mathrm m$ y $y=0{,}15\,\mathrm m$ las componentes horizontales de $\vec E_1$ y $\vec E_2$ se anulan y quedan las verticales."}
:::

## Líneas de campo y dipolo

:::definizione{#linee titolo="Representación del campo y momento dipolar"}
En cada punto, la tangente a las **líneas de campo** tiene la dirección del campo y su sentido es el de la fuerza sobre una carga positiva. En electrostática parten de fuentes positivas o del infinito y terminan en fuentes negativas o en el infinito. Donde el campo está definido y es distinto de cero, las líneas no se cruzan porque en ese punto el vector tiene una única dirección.

Un **dipolo eléctrico** está formado por dos cargas $+q$ y $-q$ separadas por una distancia $d$. El momento dipolar $\vec p$ apunta desde la carga negativa hacia la positiva y tiene módulo $p=qd$. En un campo externo uniforme las dos fuerzas $+q\vec E$ y $-q\vec E$ se anulan al sumarlas. Se aplican en puntos distintos y pueden producir una rotación. Si $\theta$ es el ángulo entre $\vec p$ y $\vec E$, el módulo del momento de torsión es $M=pE\sin\theta$.

Con $q=1{,}0\,\mathrm{nC}$, $d=2{,}0\,\mathrm{cm}$ y $E=1000\,\mathrm{N/C}$, el momento máximo vale $2{,}0\cdot10^{-8}\,\mathrm{N\,m}$. Se alcanza a $90^\circ$, cuando el brazo del par es $d$. En las orientaciones paralela y antiparalela, las líneas de acción coinciden y el momento es nulo. La orientación paralela es estable porque una pequeña rotación produce un momento opuesto a la rotación.
:::

:::esempio{titolo="Líneas de campo de dos cargas opuestas"}
Las líneas salen de la carga positiva y terminan en la negativa. Sobre el segmento que une las cargas la línea es recta y las demás se curvan. El campo es más intenso donde las líneas están más juntas, es decir, cerca de las cargas. En los puntos equidistantes de ambas cargas el campo es paralelo al segmento que las une y apunta desde la positiva hacia la negativa, porque las componentes perpendiculares al segmento tienen sentidos opuestos y se anulan, mientras que las paralelas tienen el mismo sentido.

::grafico{assi=0 uguale=1 linee="-0.91,0.05 -0.74,0.15 -0.56,0.24 -0.38,0.32 -0.18,0.37 0.01,0.39 0.21,0.36 0.40,0.31 0.59,0.23 0.77,0.13 0.94,0.04 0.94,0.04;-0.95,0.09 -0.85,0.26 -0.74,0.42 -0.61,0.58 -0.46,0.71 -0.29,0.82 -0.10,0.88 0.10,0.88 0.29,0.82 0.46,0.72 0.61,0.58 0.73,0.43 0.85,0.26 0.95,0.09 0.97,0.06;-1.00,0.10 -1.00,0.30 -0.99,0.50 -0.96,0.70 -0.92,0.89 -0.85,1.08 -0.76,1.26 -0.64,1.42 -0.50,1.56 -0.33,1.66 -0.14,1.72 0.06,1.73 0.26,1.69 0.44,1.60 0.59,1.48 0.72,1.33 0.82,1.15 0.89,0.97 0.95,0.78 0.98,0.58 0.99,0.38 1.00,0.18 1.00,0.10;-1.05,0.09 -1.15,0.26 -1.24,0.44 -1.33,0.62 -1.40,0.80 -1.47,0.99 -1.53,1.18 -1.57,1.38 -1.60,1.58 -1.62,1.78 -1.62,1.98 -1.61,2.18 -1.58,2.37 -1.53,2.57 -1.47,2.76 -1.41,2.90;-1.09,0.05 -1.26,0.15 -1.43,0.25 -1.60,0.36 -1.77,0.47 -1.93,0.58 -2.09,0.70 -2.25,0.82 -2.41,0.95 -2.56,1.08 -2.71,1.21 -2.86,1.34 -3.00,1.48 -3.15,1.62 -3.28,1.77 -3.42,1.92 -3.55,2.07 -3.68,2.22 -3.80,2.38 -3.92,2.54 -4.04,2.70 -4.15,2.86 -4.20,2.93;-1.10,0.01 -1.30,0.04 -1.49,0.07 -1.69,0.10 -1.89,0.13 -2.09,0.16 -2.29,0.20 -2.48,0.23 -2.68,0.27 -2.88,0.30 -3.07,0.34 -3.27,0.38 -3.46,0.42 -3.66,0.46 -3.86,0.50 -4.05,0.54 -4.21,0.58;-0.91,-0.05 -0.74,-0.15 -0.56,-0.24 -0.38,-0.32 -0.18,-0.37 0.01,-0.39 0.21,-0.36 0.40,-0.31 0.59,-0.23 0.77,-0.13 0.94,-0.04 0.94,-0.04;-0.95,-0.09 -0.85,-0.26 -0.74,-0.42 -0.61,-0.58 -0.46,-0.71 -0.29,-0.82 -0.10,-0.88 0.10,-0.88 0.29,-0.82 0.46,-0.72 0.61,-0.58 0.73,-0.43 0.85,-0.26 0.95,-0.09 0.97,-0.06;-1.00,-0.10 -1.00,-0.30 -0.99,-0.50 -0.96,-0.70 -0.92,-0.89 -0.85,-1.08 -0.76,-1.26 -0.64,-1.42 -0.50,-1.56 -0.33,-1.66 -0.14,-1.72 0.06,-1.73 0.26,-1.69 0.44,-1.60 0.59,-1.48 0.72,-1.33 0.82,-1.15 0.89,-0.97 0.95,-0.78 0.98,-0.58 0.99,-0.38 1.00,-0.18 1.00,-0.10;-1.05,-0.09 -1.15,-0.26 -1.24,-0.44 -1.33,-0.62 -1.40,-0.80 -1.47,-0.99 -1.53,-1.18 -1.57,-1.38 -1.60,-1.58 -1.62,-1.78 -1.62,-1.98 -1.61,-2.18 -1.58,-2.37 -1.53,-2.57 -1.47,-2.76 -1.41,-2.90;-1.09,-0.05 -1.26,-0.15 -1.43,-0.25 -1.60,-0.36 -1.77,-0.47 -1.93,-0.58 -2.09,-0.70 -2.25,-0.82 -2.41,-0.95 -2.56,-1.08 -2.71,-1.21 -2.86,-1.34 -3.00,-1.48 -3.15,-1.62 -3.28,-1.77 -3.42,-1.92 -3.55,-2.07 -3.68,-2.22 -3.80,-2.38 -3.92,-2.54 -4.04,-2.70 -4.15,-2.86 -4.20,-2.93;-1.10,-0.01 -1.30,-0.04 -1.49,-0.07 -1.69,-0.10 -1.89,-0.13 -2.09,-0.16 -2.29,-0.20 -2.48,-0.23 -2.68,-0.27 -2.88,-0.30 -3.07,-0.34 -3.27,-0.38 -3.46,-0.42 -3.66,-0.46 -3.86,-0.50 -4.05,-0.54 -4.21,-0.58;-0.9,0 0.9,0" vettori="-0.14,0.39,0.16,0.38;-0.13,0.89,0.17,0.88;-0.13,1.74,0.17,1.73;-1.56,1.31,-1.61,1.61;-2.72,1.21,-2.94,1.42;-2.53,0.24,-2.83,0.29;-0.14,-0.39,0.16,-0.38;-0.13,-0.89,0.17,-0.88;-0.13,-1.74,0.17,-1.73;-1.56,-1.31,-1.61,-1.61;-2.72,-1.21,-2.94,-1.42;-2.53,-0.24,-2.83,-0.29;-0.15,0,0.15,0" unicolore=1 punti="-1,0,pieno,+q;1,0,pieno,−q" xmin=-4.4 xmax=2.6 ymin=-3 ymax=3 titolo="Algunas líneas de campo de un par de cargas iguales y opuestas. El sentido es el de la fuerza sobre una carga positiva de prueba."}
:::

:::richiamo{titolo="Fuerza sobre una carga en un campo"}
En un punto donde el campo es $\vec E$, una carga $q$ experimenta la fuerza $\vec F=q\vec E$.
:::

:::richiamo{titolo="Momento de una fuerza"}
Una fuerza de módulo $F$ cuya línea de acción dista $b$ de un punto $O$ tiene respecto a $O$ un momento de módulo $Fb$.
:::

::::teorema{#momento-dipolo titolo="Momento de torsión sobre un dipolo"}
Un dipolo de momento $\vec p$ se encuentra en un campo eléctrico uniforme $\vec E$ y $\theta$ es el ángulo entre $\vec p$ y $\vec E$. La fuerza total sobre el dipolo es nula y el módulo del momento de las fuerzas respecto al centro del dipolo es
$$
M=pE\sin\theta.
$$
El momento tiende a hacer girar el dipolo hasta alinearlo con $\vec E$. La fórmula permite calcular cuánto vale el momento del par en cada orientación e identificar las posiciones de equilibrio, $\theta=0$ y $\theta=180^\circ$, donde $M=0$.

:::dimostrazione
Sobre la carga $+q$ actúa $q\vec E$ y sobre la carga $-q$ actúa $-q\vec E$. La suma es nula. Como la fuerza total es nula, el momento total es el mismo respecto a cualquier punto y se calcula respecto al centro $O$ del dipolo. Las dos cargas están a una distancia $\dfrac{d}{2}$ de $O$ y la línea de acción de cada fuerza es paralela a $\vec E$, por lo que forma con el segmento que une $O$ con la carga un ángulo $\theta$ o $180^\circ-\theta$. Por tanto, el brazo de cada fuerza es $b=\dfrac{d}{2}\sin\theta$. Cada una de las dos fuerzas tiene módulo $qE$, por lo que cada momento tiene módulo $qE\cdot\dfrac{d}{2}\sin\theta$. Los dos momentos tienen el mismo sentido de rotación porque las fuerzas son opuestas y se aplican en puntos opuestos respecto a $O$. Por tanto, el módulo del momento total es
$$
M=2\cdot qE\frac{d}{2}\sin\theta=qd\,E\sin\theta=pE\sin\theta.
$$
:::
::::

:::esempio{titolo="Dipolo molecular en un campo"}
Una molécula polar tiene un momento dipolar $p=6{,}2\cdot10^{-30}\,\mathrm{C\,m}$ y se encuentra en un campo uniforme $E=1{,}0\cdot10^5\,\mathrm{N/C}$. El momento máximo, a $90^\circ$, vale $pE=6{,}2\cdot10^{-25}\,\mathrm{N\,m}$. A $\theta=30^\circ$ el momento es la mitad porque $\sin30^\circ=\dfrac{1}{2}$, es decir, $3{,}1\cdot10^{-25}\,\mathrm{N\,m}$. Para $\theta=0$ y para $\theta=180^\circ$ el momento es nulo.

::grafico{assi=0 uguale=1 linee="-0.964,-1.149 0.964,1.149" segmenti="0,0,0,1.149;0,0,2,0" punti="0.964,1.149,pieno,+q;-0.964,-1.149,pieno,−q;0,0,pieno" vettori="0.964,1.149,2.8,1.149,qE;-0.964,-1.149,-2.8,-1.149,−qE;-3,2.5,-1.5,2.5,E" etichette="0.2,0.55,b;1.0,0.3,θ" xmin=-3.4 xmax=3.4 ymin=-1.9 ymax=3 titolo="Las líneas de acción de las dos fuerzas distan $b=\dfrac{d}{2}\sin\theta$ del centro $O$ del dipolo."}
:::

## Movimiento en un campo uniforme

:::teorema{#moto-campo titolo="Aceleración eléctrica"}
Si el campo es uniforme y las demás fuerzas son despreciables, la fuerza eléctrica es constante. Por tanto, una partícula de masa $m$ y carga $q$ tiene una aceleración
$$
\vec a=\frac qm\vec E.
$$
El signo de la carga determina si la aceleración tiene el sentido del campo o el opuesto. Si la partícula parte del reposo, comienza a moverse en el sentido de la aceleración. Sin embargo, la velocidad inicial puede tener sentido opuesto a ese vector y entonces la partícula pierde rapidez hasta detenerse antes de invertir el movimiento, si permanece en el campo el tiempo suficiente.
:::

:::esempio{titolo="Entrada perpendicular al campo"}
Elijamos $x$ horizontal y $y$ en el sentido del campo. Una partícula parte del origen con velocidad horizontal $v_0>0$. Como $a_x=0$, el movimiento a lo largo de $x$ es uniforme. Como $a_y=qE/m$ y $v_y(0)=0$, el movimiento a lo largo de $y$ es uniformemente acelerado.
$$
x=v_0t,
\qquad y=\frac{qE}{2m}t^2
=\frac{qE}{2mv_0^2}x^2.
$$
La trayectoria es parabólica. Para una carga negativa se tiene $y<0$ para $t>0$. El resultado es válido mientras la partícula se encuentre en la región en la que el campo es uniforme y las velocidades sigan siendo pequeñas en comparación con la de la luz.
:::

:::esempio{titolo="Protón en reposo en un campo uniforme"}
Un protón parte del reposo en un campo uniforme $E=1{,}0\cdot10^3\,\mathrm{N/C}$. La aceleración tiene el sentido del campo y vale
$$
a=\frac{eE}{m_p}=\frac{(1{,}60\cdot10^{-19})(1{,}0\cdot10^3)}{1{,}67\cdot10^{-27}}\,\mathrm{m/s^2}\simeq9{,}58\cdot10^{10}\,\mathrm{m/s^2}.
$$
Al cabo de $t=1{,}0\,\mathrm{\mu s}$, el movimiento uniformemente acelerado da $v=at\simeq9{,}58\cdot10^4\,\mathrm{m/s}$ y $s=\dfrac{1}{2}at^2\simeq4{,}79\cdot10^{-2}\,\mathrm m$. Un electrón en el mismo campo tiene una aceleración de módulo unas $1{,}8\cdot10^3$ veces mayor, porque su masa es menor en esa proporción, y de sentido opuesto.
:::

:::esempio{titolo="Cuándo se puede despreciar el peso"}
Sobre un electrón en $E=100\,\mathrm{N/C}$ la fuerza eléctrica es $eE=1{,}6\cdot10^{-17}\,\mathrm N$ y el peso es $m_eg=8{,}9\cdot10^{-30}\,\mathrm N$, con $g=9{,}8\,\mathrm{m/s^2}$. El cociente es de unos $1{,}8\cdot10^{12}$, por lo que el peso es despreciable. Para una bolita de masa $1{,}0\,\mathrm g$ con carga $10\,\mathrm{nC}$ en $E=500\,\mathrm{N/C}$ se tiene $qE=5{,}0\cdot10^{-6}\,\mathrm N$ frente a un peso de $9{,}8\cdot10^{-3}\,\mathrm N$. En este caso el peso predomina y no se puede despreciar.
:::

:::attenzione
Las líneas de campo no son trayectorias. La fuerza sobre una carga es tangente a la línea de campo, pero la velocidad en general no lo es. Un electrón lanzado horizontalmente en un campo uniforme vertical describe una parábola, mientras que las líneas de campo son rectas verticales.
:::

::::teorema{#deflessione titolo="Desviación en un campo uniforme"}
Una partícula de carga $q$ y masa $m$ entra con velocidad $v_0$ perpendicular a un campo uniforme $E$ en una región de longitud $L$, medida en la dirección de $v_0$. Si las demás fuerzas son despreciables, a la salida el desplazamiento transversal es $y_L=\dfrac{qEL^2}{2mv_0^2}$ y el ángulo $\theta$ entre la velocidad final y la inicial cumple $\tan\theta=\dfrac{qEL}{mv_0^2}$. Después de salir, la partícula se mueve en línea recta y la prolongación hacia atrás de esta recta corta la dirección inicial en el punto medio de la región, a una distancia $\dfrac{L}{2}$ de la entrada. Si se conoce $v_0$, la medida de $y_L$ permite obtener el cociente $\dfrac{q}{m}$ de la partícula.

:::dimostrazione
La fuerza es perpendicular a $\vec v_0$, por lo que la componente de la velocidad en la dirección inicial sigue siendo $v_0$ y el tiempo que tarda en atravesar la región es $t_L=\dfrac{L}{v_0}$. En la dirección del campo la aceleración es $a=\dfrac{qE}{m}$ y la velocidad inicial es nula. Por tanto,
$$
y_L=\frac{1}{2}at_L^2=\frac{qEL^2}{2mv_0^2},
\qquad
v_y=at_L=\frac{qEL}{mv_0}.
$$
El ángulo de salida cumple $\tan\theta=\dfrac{v_y}{v_0}=\dfrac{qEL}{mv_0^2}$. Al comparar las dos fórmulas se obtiene $\tan\theta=\dfrac{2y_L}{L}$. Fuera de la región la fuerza es nula, por lo que la velocidad permanece constante y el movimiento es rectilíneo con pendiente $\tan\theta$. Al recorrer la recta hacia atrás desde el punto de salida, la altura $y_L$ se anula tras una distancia horizontal $\dfrac{y_L}{\tan\theta}=\dfrac{L}{2}$.
:::
::::

:::esempio{titolo="Electrón desviado"}
Un electrón con $v_0=3{,}0\cdot10^6\,\mathrm{m/s}$ atraviesa una región de longitud $L=2{,}0\,\mathrm{cm}$ con un campo uniforme $E=2{,}0\cdot10^3\,\mathrm{N/C}$ perpendicular a $\vec v_0$. El desplazamiento transversal a la salida es
$$
y_L=\frac{(1{,}60\cdot10^{-19})(2{,}0\cdot10^3)(0{,}020)^2}{2(9{,}11\cdot10^{-31})(3{,}0\cdot10^6)^2}\,\mathrm m\simeq7{,}8\cdot10^{-3}\,\mathrm m
$$
y $\tan\theta=\dfrac{2y_L}{L}\simeq0{,}78$, es decir, $\theta\simeq38^\circ$. Si el campo está dirigido hacia abajo, la fuerza sobre el electrón está dirigida hacia arriba y el electrón se desvía hacia arriba. La prolongación hacia atrás de la trayectoria rectilínea corta la dirección inicial a $1{,}0\,\mathrm{cm}$ de la entrada.

::grafico{f="x<=20?0.019515*x^2:7.806+0.7806*(x-20)" linee="0,14 20,14;0,-6 20,-6" segmenti="10,0,20,7.806" etichette="9,15.5,placa +;9,-8,placa −" xmin=0 xmax=35 ymin=-10 ymax=20 nomi="x,y (mm)" titolo="La trayectoria del electrón es una parábola entre las placas y una recta después de la salida. La línea discontinua prolonga la recta hasta el eje $x$, en $x=10\,\mathrm{mm}$."}
:::

## Equilibrio y elección del punto

:::osservazione{#equilibrio titolo="Campo nulo y fuerza nula"}
Una carga de prueba distinta de cero experimenta una fuerza eléctrica nula donde el campo total es nulo. Para que las contribuciones de dos fuentes puntuales se anulen deben tener la misma dirección y sentidos opuestos. Fuera de la recta de las fuentes, los dos vectores radiales no son colineales. Por tanto, se buscan en la recta las regiones donde los sentidos son opuestos y se igualan los módulos solo en esas regiones.

Para dos cargas positivas $Q$ y $4Q$ separadas por $d$, el punto de anulación está entre las fuentes. Si $x$ es la distancia a $Q$ con $0<x<d$, se tiene
$$
\frac{k_eQ}{x^2}=\frac{4k_eQ}{(d-x)^2}
\quad\Longrightarrow\quad d-x=2x
\quad\Longrightarrow\quad x=\frac d3.
$$
Se toma la raíz positiva porque $x$ y $d-x$ son distancias positivas. El punto está más cerca de $Q$, que debe actuar desde una distancia menor para igualar la contribución de la fuente más intensa.
:::

:::esempio{titolo="Anulación exterior para dos signos opuestos"}
Situemos $+Q$ en el origen y $-4Q$ en el punto de abscisa $d>0$. Entre las dos fuentes ambos campos apuntan hacia la derecha. A la derecha de la segunda fuente, la contribución de $-4Q$ es mayor porque esa fuente tiene mayor módulo y además está más cerca. Queda la región situada a la izquierda de $+Q$. Sea $s>0$ la distancia a $+Q$. La contribución de $+Q$ apunta a la izquierda y la de $-4Q$ a la derecha. La igualdad de los módulos da
$$
\frac{Q}{s^2}=\frac{4Q}{(d+s)^2}
\quad\Longrightarrow\quad d+s=2s
\quad\Longrightarrow\quad s=d.
$$
El punto tiene abscisa $-d$. Si las dos fuentes tuvieran igual módulo y signos opuestos, las contribuciones exteriores solo podrían igualarse a distancias iguales de las fuentes. Sobre la recta esto solo ocurre en el punto medio, donde los dos sentidos coinciden. En ese caso no existe ningún punto de anulación a distancia finita.
:::

::::teorema{#annullamento-generale titolo="Punto de anulación del campo de dos cargas"}
Sean $Q_1$ y $Q_2$ dos cargas puntuales separadas por $d$. El campo total no se anula fuera de la recta que las une. Sobre la recta se distinguen los siguientes casos.
- Si $Q_1$ y $Q_2$ tienen el mismo signo, el campo se anula en un único punto interior al segmento, a una distancia $x=\dfrac{d\sqrt{|Q_1|}}{\sqrt{|Q_1|}+\sqrt{|Q_2|}}$ de $Q_1$.
- Si tienen signos opuestos y $|Q_1|<|Q_2|$, el campo se anula en un único punto exterior al segmento, del lado de $Q_1$, a una distancia $s=\dfrac{d\sqrt{|Q_1|}}{\sqrt{|Q_2|}-\sqrt{|Q_1|}}$ de $Q_1$.
- Si tienen signos opuestos y $|Q_1|=|Q_2|$, el campo no se anula en ningún punto a distancia finita.

La fórmula da directamente la posición sin tener que plantear cada vez la igualdad de los módulos.

:::dimostrazione
Fuera de la recta los dos campos no son paralelos, por lo que su suma no es nula. Sobre la recta se distinguen los casos.

Cargas del mismo signo. Fuera del segmento los dos campos tienen el mismo sentido y no se anulan. En el interior tienen sentidos opuestos y, si $x$ es la distancia a $Q_1$, la anulación requiere la igualdad de los módulos
$$
\frac{k_e|Q_1|}{x^2}=\frac{k_e|Q_2|}{(d-x)^2}.
$$
Las distancias $x$ y $d-x$ son positivas, por lo que al extraer la raíz se obtiene $\dfrac{\sqrt{|Q_1|}}{x}=\dfrac{\sqrt{|Q_2|}}{d-x}$. De ahí se deduce $\sqrt{|Q_1|}\,(d-x)=\sqrt{|Q_2|}\,x$ y
$$
x=\frac{d\sqrt{|Q_1|}}{\sqrt{|Q_1|}+\sqrt{|Q_2|}}.
$$
La ecuación tiene una sola solución, por lo que el punto es único.

Cargas de signos opuestos. Entre las cargas los dos campos tienen el mismo sentido y no se anulan. Del lado de la carga de mayor módulo $Q_2$, cada punto está más cerca de $Q_2$ que de $Q_1$, por lo que predomina el campo de $Q_2$. Queda el lado de $Q_1$. Si $s$ es la distancia a $Q_1$, la distancia a $Q_2$ es $s+d$ y la igualdad de los módulos da $\dfrac{\sqrt{|Q_1|}}{s}=\dfrac{\sqrt{|Q_2|}}{s+d}$. Por tanto, $\sqrt{|Q_1|}\,(s+d)=\sqrt{|Q_2|}\,s$ y
$$
s=\frac{d\sqrt{|Q_1|}}{\sqrt{|Q_2|}-\sqrt{|Q_1|}}.
$$
El resultado es positivo si y solo si $|Q_2|>|Q_1|$. Para $|Q_1|=|Q_2|$ la ecuación se convierte en $d=0$, lo que es imposible.
:::
::::

:::esempio{titolo="Posición del punto de campo nulo"}
Para $Q_1=+2{,}0\,\mathrm{nC}$ y $Q_2=+18\,\mathrm{nC}$ separadas por $d=0{,}40\,\mathrm m$ se tiene $\sqrt{|Q_1|}:\sqrt{|Q_2|}=1:3$, por lo que $x=\dfrac{d}{1+3}=0{,}10\,\mathrm m$. En ese punto $\dfrac{2{,}0}{(0{,}10)^2}=\dfrac{18}{(0{,}30)^2}=200\,\mathrm{nC/m^2}$, de modo que ambos campos tienen el mismo módulo $1{,}8\cdot10^3\,\mathrm{N/C}$. Con $Q_2=-18\,\mathrm{nC}$ el punto es exterior, del lado de $Q_1$, a $s=\dfrac{d}{3-1}=0{,}20\,\mathrm m$ de $Q_1$ y a $0{,}60\,\mathrm m$ de $Q_2$. También aquí $\dfrac{2{,}0}{(0{,}20)^2}=\dfrac{18}{(0{,}60)^2}=50\,\mathrm{nC/m^2}$.

::grafico{f="1/x^2-9/(1-x)^2" punti="0.25,0,pieno,P" xmin=0 xmax=1 ymin=-30 ymax=30 nomi="x/d,E" titolo="Componente $E_x$ entre dos cargas positivas con $Q_2=9Q_1$, en unidades de $\dfrac{k_eQ_1}{d^2}$, con $x$ medido desde $Q_1$. Se anula en $x=\dfrac{d}{4}$."}
:::

:::attenzione
Una carga de prueba en el punto donde el campo es nulo está en equilibrio, pero este no siempre es estable. Para dos cargas positivas iguales $Q=1{,}0\,\mathrm{nC}$ separadas por $0{,}20\,\mathrm m$ y una carga de prueba $q_0=+1{,}0\,\mathrm{nC}$ en el punto medio, un desplazamiento de $y=1{,}0\,\mathrm{cm}$ perpendicular a la recta de las fuentes produce la fuerza $\dfrac{2k_eQq_0y}{\left(y^2+a^2\right)^{\frac{3}{2}}}\simeq1{,}8\cdot10^{-7}\,\mathrm N$, con $a=0{,}10\,\mathrm m$, dirigida hacia el exterior. La carga de prueba se aleja del punto medio. En cambio, para un desplazamiento a lo largo de la recta de las fuentes la fuerza se dirige hacia el punto medio.
:::
