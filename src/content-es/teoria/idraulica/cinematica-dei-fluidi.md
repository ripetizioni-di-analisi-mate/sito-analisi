---
titolo: "Cinemática de fluidos, caudal y ecuación de continuidad"
sommario: "Campos de velocidades, líneas y tubos de corriente, caudal, velocidad media y ecuación de continuidad en un tubo de corriente o en un nudo. Se estudian también los coeficientes de corrección, el número de Reynolds y la forma local de la ecuación de continuidad."
---

## El campo de velocidades

En la estática de fluidos el líquido está en reposo y la presión depende solo de la elevación. En un fluido en movimiento, la velocidad varía de un punto a otro y generalmente también con el tiempo. La cinemática describe esta variación sin introducir las fuerzas que la producen.

:::definizione{#campo-di-velocita titolo="Campo de velocidades"}
Considerar un fluido que se mueve a través de una región del espacio. El **campo de velocidad** asigna a cada punto $P = (x, y, z)$ en la región y a cada instante $t$ la velocidad de la partícula de fluido que ocupa ese punto en ese instante:
$$
\vec{v}(x, y, z, t) = v_x\,\hat{i} + v_y\,\hat{j} + v_z\,\hat{k} .
$$
Esta descripción es **euleriana** porque se fijan puntos en el espacio y se observa el fluido a medida que pasa por ellos. La descripción de *Lagrangian* sigue partículas individuales en el tiempo. La hidráulica utiliza la primera descripción porque las cantidades medidas o especificadas en el diseño, como el caudal, la presión y la carga, se refieren a secciones fijas de una tubería o canal. En una tubería recta que lleva un caudal constante, la velocidad en un punto fijo no cambia con el tiempo y depende solo de la distancia de ese punto desde el eje.
:::

:::definizione{#traiettoria-e-linea-di-corrente titolo="Trayectorias y líneas de corriente"}
La línea de **trayectoria** de una partícula es la curva que traza a lo largo del tiempo, dada por la solución del problema del valor inicial
$$
\frac{d\vec{x}}{dt} = \vec{v}(\vec{x}, t), \qquad \vec{x}(t_0) = \vec{x}_0 .
$$
En cambio, la **línea de corriente** en el instante $t$ es una curva tangente en cada punto a la velocidad en ese instante. Para el flujo plano, la condición de tangencia es
$$
\frac{dx}{v_x} = \frac{dy}{v_y} ,
$$
o $\dfrac{dy}{dx} = \dfrac{v_y}{v_x}$, una ecuación diferencial de primer orden para $y(x)$ con $t$ mantenido fijo como parámetro. Una línea de trayectoria sigue a una partícula durante un intervalo de tiempo. Una línea de tiempo describe el campo en un solo instante. Las líneas de corriente se pueden visualizar sembrando el fluido con partículas flotantes y fotografiándolas con una exposición corta. Cada partícula deja una corta raya en su dirección de velocidad. El tinte inyectado en un punto fijo traza la misma curva solo cuando el flujo es constante.
:::

:::esempio{titolo="Líneas de corriente de un campo de velocidades dado"}
Considerar el campo de velocidad del plano $\vec{v} = (k\,x,\,-k\,y)$ con $k = 0{,}5\,\mathrm{s^{-1}}$ y las coordenadas en metros. Las líneas de corriente satisfacen
$$
\frac{dy}{dx} = \frac{-k\,y}{k\,x} = -\frac{y}{x} ,
$$
que es separable. Por tanto, $\dfrac{dy}{y} = -\dfrac{dx}{x}$, y la integración da $\ln|y| = -\ln|x| + c$. Las líneas de corriente son, por tanto, las hipérbolas $x\,y = \mathrm{constante}$. En $(2;\,1)$, las componentes de velocidad son $1{,}00\,\mathrm{m/s}$ y $-0{,}50\,\mathrm{m/s}$, dando magnitud $1{,}12\,\mathrm{m/s}$. La línea de corriente a través de ese punto es $x\,y = 2$.
:::

## Flujo permanente, no permanente y uniforme

Las dos clasificaciones siguientes distinguen la variación con el tiempo de la variación a lo largo del flujo. Ambos se utilizan en los temas posteriores.

:::definizione{#moto-permanente titolo="Flujo permanente y no permanente"}
El flujo es **constante** o estacionario si la velocidad y la presión en cada punto fijo son independientes del tiempo:
$$
\frac{\partial \vec{v}}{\partial t} = \vec{0} .
$$
Del opuesto, el flujo es **inestable**. En flujo constante una partícula puede cambiar de velocidad a medida que se mueve porque la velocidad depende de la posición. Las mediciones en una sección transversal fija permanecen constantes a lo largo del tiempo. El flujo en una tubería suministrada por un depósito de cabezal constante es constante. Un tanque de drenaje, el funcionamiento de una válvula de compuerta y una onda de inundación que pasa son ejemplos de flujo inestable. La mayoría de los cálculos de tuberías y canales asumen un flujo constante. Por tanto, esta suposición debe ser establecida para cada problema.
:::

:::osservazione{#traiettorie-nel-permanente titolo="Trayectorias y líneas de corriente en régimen permanente"}
En flujo constante, el campo $\vec{v}$ es independiente de $t$, y, por tanto, sus líneas de corriente son las mismas en cada instante. Una partícula inicialmente en una línea de corriente tiene una velocidad tangente a la línea. Su velocidad se mantiene tangente a medida que se mueve, y, por tanto, la línea de trayectoria sigue la línea de corriente. En flujo inestable, las dos familias de curvas generalmente difieren porque la línea de corriente cambia de forma mientras la partícula se mueve.
:::

:::definizione{#moto-uniforme titolo="Flujo uniforme y no uniforme"}
Elegir una coordenada $s$ a lo largo del flujo. El flujo es **uniforme** si la velocidad no varía con $s$:
$$
\frac{\partial \vec{v}}{\partial s} = \vec{0} ,
$$
Es decir, si todas las secciones transversales tienen la misma forma, área y distribución de velocidad. En caso contrario, el flujo es **no uniforme**. En un tubo cilíndrico de diámetro constante lejos de la entrada y las curvas, el flujo constante también es uniforme y las líneas de corriente son rectas y paralelas al eje. En un canal con sección transversal e pendiente constantes, el flujo uniforme tiene un calado constante a lo largo del canal, como se analiza en el capítulo sobre flujo de canal abierto.
:::

## Tubos de corriente y flujo unidimensional

:::definizione{#tubo-di-flusso titolo="Tubo de corriente"}
Sea $\ell$ una curva cerrada en el fluido transversal a las líneas de corriente. Las líneas de corriente que pasan a través de los puntos de $\ell$ forman una superficie llamada **superficie lateral**. La región fluida que encierra es un **tubo de corriente**. La velocidad es tangente en todas partes a la superficie lateral. Su componente normal es cero, y, por tanto, ningún fluido cruza la superficie. Un tubo de corriente se comporta así como un conducto con paredes impermeables. Todo el fluido que entra por un extremo sale a través del otro. Esta propiedad se utiliza para derivar la ecuación de continuidad. Una tubería presurizada es un tubo de corriente cuya superficie lateral es la pared de la tubería.

::schema{acqua="0,0.5 2,0.7 4,1.1 6,1.5 6,3.1 4,2.9 2,2.6 0,2.4" tratteggi="0,0.5 0,2.4;6,1.5 6,3.1" linee="0,1.1 2,1.3 4,1.7 6,2.1;0,1.8 2,2.0 4,2.3 6,2.6" frecce="0.2,1.2,1.4,1.3,v_1;5.0,2.4,6.3,2.5,v_2" etichette="-0.7,1.45,A_1;6.8,1.25,A_2" riferimento=0 titolo="Tubo de flujo entre las secciones transversales de las áreas $A_1$ y $A_2$. Ningún fluido cruza la superficie lateral formada por las líneas de corriente"}
:::

:::definizione{#corrente-lineare titolo="Flujo unidimensional y su sección transversal"}
El flujo se llama **unidimensional**, o gradualmente variado, cuando las líneas de corriente son rectas y paralelas o divergen solo ligeramente y tienen un gran radio de curvatura. Una superficie plana perpendicular a las líneas de corriente se llama **sección transversal**. En una tubería circular es un círculo de diámetro $D$. En un canal es la sección transversal humedecida. En el flujo unidimensional la aceleración normal a las líneas de corriente es insignificante. La presión a través de una sección por tanto varía hidrostáticamente con la elevación, al igual que lo hace en un fluido en reposo. En consecuencia, la carga piezométrica $h = z + \dfrac{p}{\gamma}$ es constante a través de la sección y la ecuación de Bernoulli se puede aplicar al flujo, como se discute en el capítulo correspondiente. Cuando las líneas de corriente se curvan bruscamente, como en un codo o justo aguas abajo de un orificio, el flujo no es unidimensional y la distribución de presión a través de la sección no es hidrostática.

::schema{nodi="A,0,0,-;B,7,0,-" condotte="A-B,1.0" tratteggi="3.5,-0.5 3.5,0.5" frecce="1.0,0,2.2,0,v" etichette="3.5,0.82,A" riferimento=0 titolo="Flujo unidimensional en una tubería cilíndrica. La sección transversal de área $A$ es perpendicular a las líneas de corriente"}
:::

## Caudal y velocidad media

:::richiamo{titolo="Flujo de un campo vectorial a través de una superficie"}
Sea $A$ una superficie lisa orientada por la unidad normal $\hat{n}$, y sea $\vec{v}$ un campo vectorial continuo en $A$. El flujo de $\vec{v}$ a $A$ es
$$
\Phi = \int_A \vec{v} \cdot \hat{n}\,dA .
$$
Véase el capítulo 2 de Análisis matemático sobre superficies, flujo y los teoremas de Gauss y Stokes.
:::

:::definizione{#portata titolo="Caudal volumétrico"}
Sea $A$ una superficie atravesada por el fluido. Sea $\hat{n}$ la unidad normal a $A$ que apunta en la dirección del flujo. El **caudal** volumétrica es el volumen de fluido que cruza $A$ por unidad de tiempo, o equivalentemente el flujo de velocidad a través de $A$:
$$
Q = \int_A \vec{v} \cdot \hat{n}\,dA ,
$$
medido en $\mathrm{m^3/s}$. Los caudales pequeños se expresan en litros por segundo, con $1\,\mathrm{L/s} = 10^{-3}\,\mathrm{m^3/s}$. Si $A$ es una sección transversal de un flujo unidimensional, la velocidad es normal a él en cada punto, y, por tanto, $\vec{v} \cdot \hat{n} = v$ y
$$
Q = \int_A v\,dA .
$$
El producto $v\,dA$ es el elemento $dA$ de cruce de volumen en un segundo. Las partículas que comienzan en $dA$ recorren una distancia $v$ en ese tiempo, barriendo un cilindro con base $dA$ y altura $v$. El caudal es una cantidad de diseño para trabajos hidráulicos porque determina los tamaños requeridos de tuberías y canales.
:::

:::definizione{#portata-massica titolo="Caudal másico"}
El **caudal másico** es la masa de fluido que cruza la superficie $A$ por unidad de tiempo:
$$
Q_m = \int_A \rho\,\vec{v} \cdot \hat{n}\,dA ,
$$
medido en $\mathrm{kg/s}$. Si la densidad es uniforme sobre la sección, $Q_m = \rho\,Q$. Para el agua con $\rho = 1000\,\mathrm{kg/m^3}$, un caudal de $45\,\mathrm{L/s}$ corresponde a un caudal másico de $45\,\mathrm{kg/s}$. El caudal másico entra en el balance de masa para fluidos compresibles y el cálculo de las fuerzas ejercidas por los fluidos que fluyen sobre las paredes en el capítulo sobre la ecuación de cantidad de movimiento integral.
:::

:::definizione{#velocita-media titolo="Velocidad media"}
En una sección del área $A$, la **velocidad media** es la relación
$$
v = \frac{Q}{A} = \frac{1}{A}\int_A v\,dA .
$$
Es la velocidad uniforme la que daríal mismo caudal en toda la sección. En los cálculos de tuberías y canales $v$ siempre denota esta velocidad media. Cuando ambas velocidades se producen juntas, $u$ denota la velocidad puntual. Dada el caudal, $Q = A\,v$ da la velocidad, o el área necesaria para llevar a esa descarga a una velocidad especificada. Para $Q = 120\,\mathrm{L/s}$ a una velocidad de $1{,}50\,\mathrm{m/s}$ el área debe ser $A = 0{,}0800\,\mathrm{m^2}$, requiriendo un diámetro de al menos $0{,}319\,\mathrm{m}$.
:::

:::attenzione
La relación $Q = A\,v$ se mantiene para una sección normal a las líneas de corriente. El mismo caudal pasa a través de una sección oblicua porque el fluido que entra en la sección normal sale a través de la oblicua. Multiplicando el área oblicua más grande por la magnitud de la velocidad, sin embargo, sobreestima el caudal. En un tubo de diámetro $200\,\mathrm{mm}$ con velocidad media $1{,}43\,\mathrm{m/s}$, el caudal es $0{,}0450\,\mathrm{m^3/s}$. Una sección inclinada en $30^\circ$ a la sección normal tiene el área $\dfrac{0{,}0314}{\cos 30^\circ} = 0{,}0363\,\mathrm{m^2}$, y multiplicando esa área por la velocidad da $0{,}0519\,\mathrm{m^3/s}$. El flujo a través de la sección es todavía $0{,}0450\,\mathrm{m^3/s}$ porque la velocidad forma un ángulo $30^\circ$ con su normal y el producto escalar introduce el factor $\cos 30^\circ$.

::schema{nodi="A,0,0,-;B,7,0,-" condotte="A-B,1.0" tratteggi="2.6,-0.5 2.6,0.5;5.18,-0.5 4.6,0.5" frecce="1.0,0,2.0,0,v" etichette="2.6,0.82,A;5.0,0.82,A′" riferimento=0 titolo="El mismo caudal pasa a través de la sección normal del área $A$ y la sección oblicua del área $A'$"}
:::

## Ecuación de continuidad

::::teorema{#equazione-di-continuita titolo="Ecuación de continuidad en un tubo de corriente"}
Considerar el flujo constante de un fluido incompresible en un tubo de corriente. Sean $A_1$ y $A_2$ las áreas de dos secciones transversales con velocidades medias $v_1$ y $v_2$. Los caudales en las dos secciones son iguales:
$$
Q = A_1 v_1 = A_2 v_2 .
$$
Las velocidades medias son por tanto inversamente proporcionales a las áreas. La velocidad aumenta en una contracción y disminuye en una expansión. Para un tubo circular con $A = \dfrac{\pi D^2}{4}$,
$$
\frac{v_2}{v_1} = \frac{A_1}{A_2} = \left(\frac{D_1}{D_2}\right)^{\!2} ,
$$
Así que dividir a la mitad el diámetro cuadruplica la velocidad media. Para un tubo de diámetro $300\,\mathrm{mm}$ con velocidad media $0{,}700\,\mathrm{m/s}$, el caudal es $0{,}0495\,\mathrm{m^3/s}$. En la sección con diámetro $150\,\mathrm{mm}$, la velocidad media se convierte en $2{,}80\,\mathrm{m/s}$.

:::dimostrazione
Comparar los volúmenes que entran y salen de la región entre las dos secciones transversales durante $dt$. El volumen de esta región es constante.

Tomar como volumen de control la región $V$ limitada por la superficie lateral del tubo de corriente y sus dos secciones extremas. Durante $dt$, la sección $1$ de cruce de volumen es $A_1 v_1\,dt$ porque las partículas en esa sección viajan una distancia $v_1\,dt$. De manera similar, la sección de salida de volumen $2$ es $A_2 v_2\,dt$. Ningún fluido cruza la superficie lateral, dado que la velocidad es tangente a ella en cada punto.

El fluido es incompresible, y, por tanto, la densidad es constante y la masa en $V$ es proporcional al volumen de fluido en $V$. Este volumen es el de $V$ en sí y está fijo en el tiempo. El flujo es constante, y, por tanto, la masa en $V$ es independiente del tiempo. Los volúmenes que entran y salen durante el mismo intervalo $dt$ son por tanto iguales:
$$
A_1 v_1\,dt = A_2 v_2\,dt ,
$$
Dividir por $dt$ da $A_1 v_1 = A_2 v_2$. Las dos secciones transversales fueron arbitrarias, y, por tanto, el caudal es el mismo en cada sección del tubo de corriente.
:::
::::

:::esempio{titolo="Flujo a través de una contracción de tubería"}
Un tubo portador $Q = 80\,\mathrm{L/s}$ tiene un diámetro $300\,\mathrm{mm}$ y termina en una boquilla desde la cual sale agua a una velocidad $8{,}00\,\mathrm{m/s}$. La velocidad media en la tubería es
$$
v_1 = \frac{Q}{A_1} = \frac{0{,}0800}{0{,}0707}\,\mathrm{m/s} = 1{,}13\,\mathrm{m/s} ,
$$
mientras que el área de salida es $A_2 = \dfrac{Q}{v_2} = \dfrac{0{,}0800}{8{,}00} = 0{,}0100\,\mathrm{m^2}$, correspondiente a un diámetro de $0{,}113\,\mathrm{m}$. El caudal es $80\,\mathrm{L/s}$ en ambas secciones, mientras que la velocidad media aumenta siete veces.

::schema{nodi="A,0,0,-;B,3,0,-;C,3.8,0,-;D,7,0,-" condotte="A-B,1.2,D_1;C-D,0.6,D_2" linee="3,0.6 3.8,0.3;3,-0.6 3.8,-0.3" frecce="1.7,0,2.9,0,v_1;4.9,0,6.1,0,v_2" tratteggi="0.6,-0.65 0.6,0.65;6.6,-0.35 6.6,0.35" etichette="0.6,0.92,1;6.6,0.62,2" riferimento=0 titolo="En una contracción, el caudal es el mismo en las secciones $1$ y $2$, por lo que $A_1 v_1 = A_2 v_2$"}
:::

::::teorema{#continuita-piu-rami titolo="Continuidad en un nudo"}
Considerar una unión en la que varios tubos de corriente se encuentran. El fluido es incompresible, el flujo es constante y no se acumula fluido en la unión. La suma de las entradas es, por tanto, igual a la suma de las salidas:
$$
\sum_i Q_{i,\,\mathrm{ent}} = \sum_j Q_{j,\,\mathrm{sal}} .
$$
Tomando entradas como positivas y salidas como negativas da $\sum_k Q_k = 0$. Esta ecuación de unión y las ecuaciones para pérdidas de carga alrededor de bucles son los dos conjuntos de ecuaciones utilizadas para resolver redes de tuberías, como se analiza en el capítulo sobre sistemas de tuberías. Si una unión recibe $120\,\mathrm{L/s}$ y envía $70\,\mathrm{L/s}$ a una rama, la otra rama lleva $50\,\mathrm{L/s}$.

::schema{nomi=0 nodi="N,0,0;A,-3.2,0;B,3,1.7;C,3,-1.7" condotte="A-N,0.7,D_1;N-B,0.5,D_2;N-C,0.45,D_3" frecce="-2.8,0,-1.6,0,Q_1;2.0,1.13,2.9,1.64,Q_2;2.0,-1.13,2.9,-1.64,Q_3" riferimento=0 titolo="Unión con una entrada y dos salidas, dando $Q_1 = Q_2 + Q_3$"}

:::dimostrazione
Elegir un volumen de control $V$ que encierre la unión y corte cada rama en una sección transversal. Durante $dt$, el volumen que entra $V$ a través de las entradas es $\sum_i A_i v_i\,dt$ y el volumen que sale a través de las salidas es $\sum_j A_j v_j\,dt$. Ningún fluido cruza las paredes. Para un flujo incompresible constante, el volumen de fluido dentro de $V$ es independiente del tiempo. Así, los volúmenes de entrada y salida son iguales. Dividir por $dt$ y usar $Q = A\,v$ da la igualdad de las sumas de los caudales.
:::
::::

:::osservazione{#continuita-comprimibile titolo="Flujo compresible"}
Si la densidad varía entre secciones, usa un balance de masa en lugar de un balance de volumen. En un tubo de corriente constante es el caudal másico que se conserva:
$$
Q_m = \rho_1 A_1 v_1 = \rho_2 A_2 v_2 .
$$
El caudal volumétrico $Q = A\,v$ varía de sección a sección porque el mismo kilogramo de fluido ocupa diferentes volúmenes a diferentes densidades. En un conducto de aire cuyo diámetro cambia de $300\,\mathrm{mm}$ a $250\,\mathrm{mm}$, con $\rho_1 = 1{,}20\,\mathrm{kg/m^3}$, $v_1 = 12{,}0\,\mathrm{m/s}$ y $\rho_2 = 1{,}60\,\mathrm{kg/m^3}$, el caudal másico es $1{,}02\,\mathrm{kg/s}$ y la velocidad en la segunda sección es $13{,}0\,\mathrm{m/s}$. La densidad del agua se trata como constante en los cálculos hidráulicos, y, por tanto, se utiliza la forma volumétrica. Usar la forma de masa para gases y líquidos que sufren grandes cambios de temperatura.
:::

## Distribuciones de velocidad y factores de corrección

La velocidad media caracteriza una sección por un número. Las expresiones de energía e impulso dependen del cubo y el cuadrado de la velocidad local. Sus promedios de sección transversal exceden el cubo y el cuadrado de la velocidad media para un perfil no uniforme.

:::osservazione{#distribuzione-della-velocita titolo="Distribución de velocidad en una sección"}
Debido a la viscosidad, el fluido se adhiere a las paredes. La velocidad es cero en el límite y mayor en el eje de una tubería o cerca de la superficie libre de un canal. Para el flujo laminar en una tubería circular, el perfil de velocidad es parabólico, con su máximo en el eje. En la mezcla transversal de flujo turbulento produce un perfil mucho más plano. La velocidad cambia bruscamente en una capa delgada cerca de la pared y es casi uniforme en el núcleo. Un perfil comúnmente usado es $u = u_{\max}\left(1 - \dfrac{r}{r_0}\right)^{\frac{1}{n}}$, donde $r_0$ es el radio de la tubería y $n$ se encuentra entre $6$ y $10$. Ambos perfiles se pueden medir en el laboratorio con tubos Pitot o anemómetros. Solo el perfil laminar se obtiene teóricamente en el capítulo sobre la pérdida de carga.

::grafico{f="1-x^2;(1-abs(x))^(1/7)" xmin=-1 xmax=1 ymin=0 ymax=1.2 nomi="r/r₀,u/uₘₐₓ" titolo="Distribución de la velocidad en un tubo circular. El perfil laminar es parabólico (línea continua) y el perfil turbulento es más plano (línea discontinua)"}
:::

:::definizione{#coefficienti-di-ragguaglio titolo="Factores de corrección"}
Sea $u$ la velocidad local en un punto de una sección transversal del área $A$, y sea $v = \dfrac{Q}{A}$ la velocidad media. Los dos **factores de corrección** son los números
$$
\alpha = \frac{1}{A\,v^3}\int_A u^3\,dA ,
\qquad
\beta = \frac{1}{A\,v^2}\int_A u^2\,dA .
$$
El primero entra en la carga $\alpha\,\dfrac{v^2}{2g}$ de velocidad del flujo y corrige la energía cinética calculada a partir de la velocidad media. El segundo entra en el flujo de cantidad de movimiento a través de la sección, que es $\beta\,\rho\,Q\,v$. Ambos son iguales $1$ para una distribución de velocidad uniforme y ambos exceden $1$ del opuesto, por la desigualdad entre la media de una potencia y la potencia de la media. La aplicación de la misma desigualdad a los medios de los órdenes $2$ y $3$ da $\alpha > \beta > 1$ por cada perfil de velocidad no uniforme. Los factores permiten que la ecuación de Bernoulli y la ecuación de cantidad de movimiento integral se escriban para un flujo real cuya velocidad varía a través de la sección.
:::

:::esempio{titolo="Perfil parabólico de velocidades en régimen laminar"}
En el flujo laminar en un tubo circular de radio $r_0$, la velocidad a la distancia $r$ del eje es $u = u_{\max}\left(1 - \dfrac{r^2}{r_0^2}\right)$. Usando el elemento de área anular $dA = 2\pi r\,dr$, el caudal es
$$
Q = \int_0^{r_0} u_{\max}\left(1 - \frac{r^2}{r_0^2}\right) 2\pi r\,dr = 2\pi u_{\max}\left[\frac{r^2}{2} - \frac{r^4}{4 r_0^2}\right]_0^{r_0} = \frac{\pi r_0^2 u_{\max}}{2} ,
$$
La velocidad media es $v = \dfrac{Q}{\pi r_0^2} = \dfrac{u_{\max}}{2}$. Las mismas integrales dan
$$
\alpha = 2 , \qquad \beta = \frac{4}{3} ,
$$
Estos valores se aplican a todos los flujos laminares en tuberías circulares dado que no dependen de $r_0$ ni de $u_{\max}$.
:::

:::osservazione{#valori-dei-coefficienti titolo="Factores de corrección en flujos reales"}
Las mediciones en tuberías turbulentas colocan $\alpha$ entre $1{,}03$ y $1{,}10$, y $\beta$ entre $1{,}02$ y $1{,}05$. El perfil de velocidad plana es casi uniforme. En canales con un perfil irregular $\alpha$ puede alcanzar $1{,}3$. Por consiguiente, los cálculos de tubería presurizada requieren $\alpha = \beta = 1$. Esta convención se utiliza a lo largo del curso a menos que un problema indique lo contrario. El flujo laminar, con $\alpha = 2$, es el único caso en el que la aproximación produce un gran error. Se produce en aceites y tubos de pequeño diámetro.
:::

## Flujo laminar y turbulento

:::osservazione{#esperienza-di-reynolds titolo="Experimento de Reynolds"}
En el experimento de Reynolds, un tanque de carga constante suministra un tubo de vidrio horizontal. Una aguja inyecta un filamento fino de tinte en la entrada. Una válvula de salida regula el caudal. A caudales bajos, el filamento de tinte permanece estrecho y recto a lo largo del tubo. Las partículas siguen trayectorias paralelas al eje y las capas de fluido se deslizan unas tras otras sin mezclarse. El flujo es **laminar**. A medida que el caudal aumenta más allá de un cierto valor, el filamento comienza a oscilar y se dispersa rápidamente por toda la sección. Las fluctuaciones irregulares en las tres direcciones se superponen a la velocidad media. Esto es flujo **turbulento**. El cambio de régimen se produce al mismo valor de una combinación adimensional de velocidad, diámetro y viscosidad independientemente del fluido y el tubo utilizados.

::schema{acqua="0,0.6 3,0.6 3,3.4 0,3.4" solidi="-0.25,0.35 0,0.35 0,3.6 -0.25,3.6;-0.25,0.35 3.25,0.35 3.25,0.6 -0.25,0.6;3,1.75 3.25,1.75 3.25,3.6 3,3.6;3,0.6 3.25,0.6 3.25,1.25 3,1.25" pelo="0,3,3.4" nodi="A,3,1.5,-;B,9,1.5,-" condotte="A-B,0.5" linee="1.2,4.1 1.2,1.56 9,1.56" frecce="6.3,1.36,7.6,1.36,v" etichette="1.2,4.45,colorante;6.2,2.3,hilo de colorante" riferimento=0 titolo="Aparato de Reynolds. En régimen laminar, el hilo de colorante permanece recto a lo largo de toda la tubería"}
:::

:::definizione{#numero-di-reynolds titolo="Número de Reynolds"}
Considérese un tubo circular de diámetro $D$ que lleva fluido de viscosidad cinemática $\nu$ a velocidad media $v$. El **número de Reynolds** es la proporción adimensional
$$
Re = \frac{v\,D}{\nu} .
$$
Mide la importancia relativa de las fuerzas inerciales y viscosas. La viscosidad gobierna a valores pequeños, mientras que la inercia predomina a valores grandes. Dado que $v = \dfrac{4Q}{\pi D^2}$, el número de Reynolds también se puede calcular directamente a partir del caudal:
$$
Re = \frac{4\,Q}{\pi\,D\,\nu} .
$$
Para el agua en $20\,^\circ\mathrm{C}$ con $\nu = 10^{-6}\,\mathrm{m^2/s}$, una tubería de diámetro $200\,\mathrm{mm}$ que lleva $45\,\mathrm{L/s}$ tiene velocidad media $1{,}43\,\mathrm{m/s}$ y $Re = 2{,}86 \cdot 10^5$.
:::

:::osservazione{#valori-critici titolo="Valores críticos del número de Reynolds"}
Las mediciones en tubos circulares dan los siguientes rangos:

- $Re < 2000$: flujo laminar estable.
- $2000 < Re < 4000$: flujo transitorio, en el que el régimen puede cambiar y es sensible a las perturbaciones y vibraciones de la entrada.
- $Re > 4000$: El flujo turbulento.

$2000$ es el límite inferior por encima del cual pueden crecer las perturbaciones. En tubos muy lisos con entradas cuidadosamente diseñadas, se han mantenido condiciones laminares hasta $Re$ de orden $10^4$. El valor crítico depende por tanto de las condiciones experimentales, y los tres rangos sirven como guías prácticas. Las tuberías principales de agua tienen $Re$ entre $10^5$ y $10^6$ y, en consecuencia, operan en flujo turbulento. El flujo laminar se encuentra en aceites, filtros y medios porosos. El régimen determina qué expresión usar para la pérdida de carga, como se analiza en el capítulo sobre la pérdida de carga.
:::

:::osservazione{#diametro-equivalente titolo="Secciones transversales no circulares"}
Para una sección transversal no circular del área $A$ y el perímetro mojado $C$, el radio hidráulico es $R = \dfrac{A}{C}$. En una tubería circular completa es igual a $\dfrac{D}{4}$. Para secciones no circulares la longitud característica es por tanto, el **diámetro hidráulico**, $D_e = 4R$, y el número de Reynolds se convierte en
$$
Re = \frac{v\,D_e}{\nu} = \frac{4\,v\,R}{\nu} .
$$
Un conducto rectangular con lados $0{,}600\,\mathrm{m}$ y $0{,}400\,\mathrm{m}$ tiene $A = 0{,}240\,\mathrm{m^2}$, $C = 2{,}00\,\mathrm{m}$, $R = 0{,}120\,\mathrm{m}$ y $D_e = 0{,}480\,\mathrm{m}$. Llevando $200\,\mathrm{L/s}$ de agua, tiene una velocidad media $0{,}833\,\mathrm{m/s}$ y $Re = 4{,}00 \cdot 10^5$. El uso de $4R$ en lugar del diámetro es una aproximación práctica soportada por mediciones para secciones transversales compactas. La aproximación es menos precisa para secciones muy alargadas.
:::

## La forma local de la ecuación de continuidad

La ecuación $A_1 v_1 = A_2 v_2$ relaciona dos secciones de un flujo. La misma conservación del volumen puede ser establecida como una condición en el campo de velocidad en cada punto.

:::richiamo{titolo="Teorema de la divergencia"}
Sea $V$ un dominio regular en $\mathbb{R}^3$ con el límite $\partial V$ orientado por la normal exterior $\hat{n}$. Sea $\vec{v}$ un campo vectorial de clase $C^1$ en $V$. Entonces
$$
\int_{\partial V} \vec{v} \cdot \hat{n}\,dA = \int_V \operatorname{div}\vec{v}\;dV ,
\qquad
\operatorname{div}\vec{v} = \frac{\partial v_x}{\partial x} + \frac{\partial v_y}{\partial y} + \frac{\partial v_z}{\partial z} .
$$
Véase el capítulo 2 de Análisis matemático sobre superficies, flujo y los teoremas de Gauss y Stokes.
:::

::::teorema{#continuita-locale titolo="Forma diferencial de la ecuación de continuidad"}
Sea $\vec{v}$ el campo de velocidad de un fluido incompresible, de clase $C^1$ en una región $\Omega$. En cada punto de $\Omega$,
$$
\operatorname{div}\vec{v} = \frac{\partial v_x}{\partial x} + \frac{\partial v_y}{\partial y} + \frac{\partial v_z}{\partial z} = 0 .
$$
Esta condición también mantiene el flujo inestable porque el volumen de un paquete de fluido incompresible permanece constante en cada instante. Determina si un campo de velocidad dado puede representar un flujo incompresible y se puede usar para encontrar un componente de velocidad cuando se conocen los otros.

:::dimostrazione
Escribir un balance de volumen para un volumen de control arbitrario, luego deriva una condición que se mantenga en cada punto.

Sea $V \subseteq \Omega$ cualquier dominio regular fijo en el espacio. Dado que el fluido es incompresible, el volumen que entra $V$ a través de su límite durante cualquier intervalo es igual al volumen que sale de él. El flujo de velocidad neta hacia el exterior a través del límite es, por tanto, cero:
$$
\int_{\partial V} \vec{v} \cdot \hat{n}\,dA = 0 .
$$
Por el teorema de divergencia la integral de superficie es igual a $\displaystyle\int_V \operatorname{div}\vec{v}\;dV$, que debe se anular por cada dominio regular $V$ contenido en $\Omega$. Tomar cualquier punto $P$ en $\Omega$ y suponer $\operatorname{div}\vec{v}(P) > 0$. La función $\operatorname{div}\vec{v}$ es continua porque $\vec{v}$ es de clase $C^1$. Por tanto, hay una bola $B$ centrada en $P$ sobre la cual se apoya $\operatorname{div}\vec{v} > 0$. La integral sobre esa bola sería positiva, contrariamente al resultado que acabamos de establecer. El mismo razonamiento descarta $\operatorname{div}\vec{v}(P) < 0$. $\operatorname{div}\vec{v}(P) = 0$. en cada punto.
:::
::::

:::esempio{titolo="Comprobación de un campo de velocidades dado"}
Considerar $\vec{v} = (2k\,x\,y,\;-k\,y^2)$ con $k = 0{,}100\,\mathrm{m^{-1}s^{-1}}$. Esto da
$$
\operatorname{div}\vec{v} = \frac{\partial}{\partial x}(2k\,x\,y) + \frac{\partial}{\partial y}(-k\,y^2) = 2k\,y - 2k\,y = 0 ,
$$
así que el campo es compatible con el flujo incompresible. Las líneas de corriente siguen de
$$
\frac{dy}{dx} = \frac{-k\,y^2}{2k\,x\,y} = -\frac{y}{2x} ,
$$
una ecuación separable con la solución $y = \dfrac{c}{\sqrt{x}}$, dando la familia de curvas $x\,y^2 = \mathrm{constante}$. Dado que el campo es independiente de $t$, el flujo es constante y sus líneas de trayectoria coinciden con sus líneas de corriente.
:::
