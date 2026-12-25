---
titolo: "Vínculos, grados de libertad y coordenadas lagrangianas"
sommario: "Planteamiento de las ecuaciones de vínculo de un sistema mecánico, recuento de sus grados de libertad, elección de las coordenadas lagrangianas, diferencia entre desplazamientos posibles y virtuales y reacciones de los vínculos más habituales."
---

## Configuraciones y restricciones

:::definizione{#configurazione titolo="Configuración de un sistema"}
Se dará un sistema de $N$ puntos $P_1, \dots, P_N$ de material. La **configuración** del sistema en un instante dado es el conjunto ordenado de las posiciones de sus puntos, identificados en el sistema fijo $(O; x, y, z)$ por las $3N$ coordenadas cartesianas
$$
x_1,\, y_1,\, z_1,\; \dots,\; x_N,\, y_N,\, z_N .
$$
Si los puntos son libres, cada punto de $\mathbb{R}^{3N}$ es una configuración del sistema. Un cuerpo rígido es un continuo de puntos, y sin embargo se identifica por un número finito de parámetros, dado que las distancias mutuas de sus puntos están asignadas.
:::

:::definizione{#vincolo titolo="Vínculo y ecuación de vínculo"}
Una **restricción** es una restricción, impuesta a priori, sobre las configuraciones que el sistema puede asumir o sobre las velocidades con las que sus puntos pueden moverse. Una restricción en las configuraciones se escribe como una **ecuación de restricción**
$$
f(P_1, \dots, P_N, t) = 0
$$
o como una desigualdad $f(P_1, \dots, P_N, t) \geq 0$, donde $f$ es una función suave de las coordenadas de los puntos y, posiblemente, del tiempo. Una restricción en las velocidades se escribe en cambio como una relación entre las coordenadas y sus derivados.

Un punto forzado a estar en el círculo del centro $O$ y el radio $R$ del plano $Oxy$ satisface la ecuación $x^2 + y^2 - R^2 = 0$, y dos puntos conectados por una barra rígida de longitud $\ell$ satisfacen $|P_2 - P_1|^2 - \ell^2 = 0$. Un punto que cuelga de una cuerda inextensible de longitud $\ell$ fijada en $O$ satisface en cambio la inecuación $\ell^2 - |P - O|^2 \geq 0$, porque la cuerda evita que el punto se aleje de $O$ más allá de $\ell$ y lo deja libre para acercarse.
:::

## Clasificación de las restricciones

:::definizione{#vincolo-olonomo titolo="Restricción holónoma y restricción no holónoma"}
Un vínculo es **holónomo** cuando se expresa mediante una relación entre las posiciones de los puntos y el tiempo únicamente, es decir, mediante una ecuación o una inecuación de la forma $f(P_1, \dots, P_N, t) = 0$ o $f(P_1, \dots, P_N, t) \geq 0$. Un vínculo sobre las velocidades es **no holónomo** cuando no puede reducirse a una relación entre las posiciones, es decir, cuando no existe ninguna función de las coordenadas y del tiempo que se conserve en todos los movimientos admisibles.

La distinción radica en las configuraciones accesibles. Una restricción holonómica reduce el conjunto de configuraciones admisibles, mientras que una restricción no holonómica deja todas las configuraciones accesibles y limita solo la forma de alcanzarlas; las ruedas de un automóvil evitan el desplazamiento lateral instantáneo, y sin embargo, cada posición en el estacionamiento se alcanza con las maniobras apropiadas. Una restricción en las velocidades que se pueden integrar, como la rodadura sin deslizamiento de un disco en una línea, es una restricción holonómica para todos los propósitos. Los sistemas de los siguientes temas, desde las ecuaciones cardinales hasta las ecuaciones de Lagrange, se supone que son holonómicos.
:::

:::definizione{#vincolo-bilaterale titolo="Restricción bilateral y restricción unilateral"}
Una restricción es **bilateral** cuando se expresa mediante una ecuación $f = 0$, y **unilateral** cuando se expresa mediante una desigualdad $f \geq 0$. Una rótula, una barra rígida y un manguito son restricciones bilaterales; un soporte simple, una cuerda inextensible y un tope son restricciones unilaterales.

Con una restricción unilateral, las configuraciones se dividen en dos familias. En las configuraciones **ordinarias** se cumple la desigualdad estricta $f > 0$ y el vínculo no ejerce fuerza alguna. En las configuraciones **límite** se cumple $f = 0$ y el vínculo actúa como el correspondiente vínculo bilateral. Un punto que descansa sobre un plano horizontal y está sujeto a su propio peso permanece en el límite $y = 0$, donde el plano lo soporta.
:::

:::definizione{#vincolo-fisso titolo="Restricción fija y restricción móvil"}
Un vínculo es **fijo**, o independiente del tiempo, cuando su ecuación no contiene $t$ de forma explícita, es decir, cuando $\dfrac{\partial f}{\partial t} = 0$. Es **móvil** cuando $t$ aparece de forma explícita. Una guía recta inmóvil es una restricción fija; la misma guía que gira alrededor de $O$ con velocidad angular constante asignada $\omega$ es una restricción móvil, de la ecuación
$$
x \sin(\omega t) - y \cos(\omega t) = 0 .
$$
La distinción importa en la Mecánica Lagrangiana. Con restricciones fijas, la energía cinética es una forma cuadrática en las velocidades generalizadas y la energía mecánica se conserva bajo carga conservadora, mientras que con restricciones móviles aparecen términos de primer grado y de grado cero, como se ve en el tema de las ecuaciones de Lagrange.
:::

:::definizione{#vincolo-liscio titolo="Vínculo liso y vínculo rugoso"}
Un vínculo es **liso**, o sin rozamiento, cuando la fuerza que ejerce sobre el sistema es perpendicular a cualquier desplazamiento permitido por el propio vínculo. Es **rugoso** cuando esa fuerza también tiene una componente en la dirección de los desplazamientos permitidos, es decir, cuando el vínculo ejerce una fuerza de rozamiento. Un anillo que se desliza sin rozamiento sobre una guía recibe de ella una fuerza ortogonal a la guía; un bloque que descansa sobre un suelo áspero también recibe del suelo una fuerza tangencial, que se opone al deslizamiento.

A menos que se indique otra cosa, se supone que las restricciones son suaves, dado que en ese caso la fuerza de la restricción tiene una dirección conocida y un único escalar desconocido.
:::

## Grados de libertad y coordenadas lagrangianas

:::richiamo{titolo="Teorema de la función implícita"}
Sea $F : A \subseteq \mathbb{R}^{n+m} \to \mathbb{R}^m$ de clase $C^1$ en el conjunto abierto $A$, sea $F(u_0, w_0) = 0$ con $u_0 \in \mathbb{R}^n$ y $w_0 \in \mathbb{R}^m$, y sea invertible la matriz jacobiana $\dfrac{\partial F}{\partial w}(u_0, w_0)$, de orden $m$. Entonces existe una vecindad $U$ de $u_0$, una vecindad $W$ de $w_0$ y una función única $g : U \to W$ de clase $C^1$ de tal manera que, para $(u, w) \in U \times W$, la igualdad $F(u, w) = 0$ se mantiene si y solo si $w = g(u)$. Vea el tema sobre las funciones implícitas del Análisis Matemático 2.
:::

::::teorema{#gradi-di-liberta titolo="Grados de libertad de un sistema holónomo"}
Se dará un sistema de $N$ puntos materiales, sujeto a $m$ restricciones holonómicas bilaterales
$$
f_\alpha(x_1, y_1, z_1, \dots, x_N, y_N, z_N, t) = 0 ,
\qquad \alpha = 1, \dots, m ,
$$
con el $f_\alpha$ de la clase $C^1$ y con la matriz jacobiana $\Big( \dfrac{\partial f_\alpha}{\partial x_i} \Big)$, de $m$ filas y $3N$ columnas, de rango $m$ en una configuración $\mathcal{C}_0$ admisible en el instante $t_0$. Configuración
$$
n = 3N - m ,
$$
existen entonces una vecindad de $\mathcal{C}_0$ y $n$ parámetros $q_1, \dots, q_n$ de tal manera que se escriben las configuraciones admisibles de esa vecindad
$$
P_i = P_i(q_1, \dots, q_n, t) ,
\qquad i = 1, \dots, N ,
$$
con correspondencia uno a uno y con funciones de clase $C^1$. El número $n$ se llama el número de **grados de libertad** del sistema.

El número de parámetros a asignar para fijar la configuración se obtiene por tanto restando el número de restricciones independientes del número de coordenadas. Dos puntos del plano conectados por una barra rígida tienen $N = 2$, $m = 1$ y, por tanto, $n = 4 - 1 = 3$ grados de libertad, que son las dos coordenadas de un extremo y el ángulo de la barra.

:::dimostrazione
La hipótesis sobre el rango dice que la matriz jacobiana posee $m$ columnas linealmente independientes en la configuración $\mathcal{C}_0$. Dejemos que $w = (w_1, \dots, w_m)$ denoten las $m$ coordenadas correspondientes a esas columnas y $u = (u_1, \dots, u_n)$ el $n = 3N - m$ restante. La matriz $\dfrac{\partial f}{\partial w}$ es por tanto invertible en $\mathcal{C}_0$, por tanto, el teorema de función implícita se aplica al sistema $f(u, w, t) = 0$ y garantiza la existencia de una vecindad de $\mathcal{C}_0$ y de una función $g$ de clase $C^1$ de tal manera que en esa vecindad las configuraciones admisibles son todas y solo aquellas con $w = g(u, t)$. Las coordenadas $n$ $u$ permanecen libres, dado que a cada uno de sus valores en la vecindad corresponde una y solo una configuración admisible; entonces se establece $q_h = u_h$ para $h = 1, \dots, n$ y se obtiene la representación de la sentencia, porque las coordenadas de cada punto son una de las $u$ o una componente de $g(u, t)$.
:::
::::

:::definizione{#coordinate-lagrangiane titolo="coordenadas lagrangianas"}
Los parámetros $q_1, \dots, q_n$ que determinan la configuración de un sistema holónomo con $n$ grados de libertad se llaman **coordenadas lagrangianas**, o coordenadas libres, y sus derivadas $\dot{q}_1, \dots, \dot{q}_n$ se llaman **velocidades generalizadas**. Las posiciones de los puntos del sistema son funciones conocidas de las coordenadas Lagrangianas y de tiempo, $P_i = P_i(q, t)$, y las velocidades se obtienen diferenciando:
$$
\vec{v}_i = \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,\dot{q}_h + \frac{\partial P_i}{\partial t} .
$$
La elección de las coordenadas de Lagrange no es única, y se hace de modo que las posiciones de los puntos tengan la expresión más simple. En los ejercicios planos se utilizan los ángulos que forman las barras con una dirección fija, las abscisas de los puntos que se deslizan sobre guías rectas y los ángulos de rotación de los discos. Con estas coordenadas se escribe la energía cinética y el potencial, que son los datos de partida de las ecuaciones de Lagrange.
:::

:::osservazione{#gdl-corpo-rigido titolo="Grados de libertad de los sólidos rígidos y de las articulaciones"}
Un cuerpo rígido libre tiene $6$ grados de libertad en el espacio, que son las tres coordenadas de uno de sus puntos y los tres ángulos de Euler, y tiene $3$ en el plano, que son las dos coordenadas de uno de sus puntos y el ángulo de rotación. Una barra considerada como un segmento tiene $5$ grados de libertad en el espacio, porque la rotación alrededor de su propio eje no cambia la posición de sus puntos.

Para un sistema plano formado por $c$ cuerpos rígidos se parte de $3c$ y resta las condiciones escalares impuestas por las restricciones:
$$
\begin{aligned}
&\text{articulación al suelo: } 2 , \qquad \text{articulación interna entre dos cuerpos: } 2 , \\[4pt]
&\text{apoyo móvil: } 1 , \qquad \text{empotramiento en el suelo: } 3 , \\[4pt]
&\text{manguito sobre una guía fija: } 2 , \qquad \text{disco que rueda sin deslizar: } 2 .
\end{aligned}
$$
Las dos condiciones del disco rodante son el contacto con la guía y la ausencia de deslizamiento. Dos barras articuladas entre sí, con una rótula al suelo en el primer extremo y un soporte deslizante en el segundo, tienen $3 \cdot 2 - (2 + 2 + 1) = 1$ grados de libertad. El recuento se mantiene cuando las restricciones son independientes, es decir, cuando la matriz jacobiana tiene un rango igual a su número; si no lo son, como para dos soportes de rodillos que impiden el mismo desplazamiento, el número de grados de libertad es mayor que el dado por el recuento.
:::

## Sistemas planos notables

:::esempio{#punto-su-una-curva titolo="Punto en una curva y en una superficie"}
Un punto limitado a una curva lisa y fija del plano tiene un grado de libertad, y un parámetro de la curva se toma como coordenada de Lagrange. Para la parábola de la ecuación $y = \dfrac{x^2}{2a}$ se necesita $q = x$, por tanto
$$
P - O = x\,\hat{\imath} + \frac{x^2}{2a}\,\hat{\jmath} ,
\qquad
\vec{v}_P = \dot{x}\,\Big( \hat{\imath} + \frac{x}{a}\,\hat{\jmath} \Big) .
$$
La velocidad es paralela al vector $\hat{\imath} + \dfrac{x}{a}\,\hat{\jmath}$, que es tangente a la curva; para una restricción sin rozamiento, la reacción es entonces paralela a $-\dfrac{x}{a}\,\hat{\imath} + \hat{\jmath}$, que es ortogonal a la tangente.

::struttura{linee="-3.5,3.06 -3,2.25 -2.5,1.56 -2,1 -1.5,0.56 -1,0.25 -0.5,0.06 0,0 0.5,0.06 1,0.25 1.5,0.56 2,1 2.5,1.56 3,2.25 3.5,3.06" punti="2,1,P,pieno" reazioni="2 1,-0.85,0.85,Φ" frecce="2,1,2.95,1.95,δP" titolo="Punto en una guía lisa: el desplazamiento virtual $\delta P$ es tangente a la guía, la reacción $\vec{\Phi}$ es ortogonal"}

Un punto limitado a una superficie fija tiene dos grados de libertad. En la superficie esférica del centro $O$ y el radio $R$ se toma la colatitud $\vartheta$ y la longitud $\varphi$, por tanto
$$
P - O = R\,\big( \sin\vartheta \cos\varphi\,\hat{\imath} + \sin\vartheta \sin\varphi\,\hat{\jmath} + \cos\vartheta\,\hat{k} \big) ,
$$
y la magnitud de la velocidad resulta ser $|\vec{v}_P| = R\,\sqrt{\dot{\vartheta}^2 + \dot{\varphi}^2 \sin^2\vartheta}$.
:::

:::esempio{#asta-su-due-guide titolo="Barra con sus extremos en dos guías ortogonales"}
Una barra $AB$ de longitud $\ell$ tiene el extremo $A$ en una guía vertical y el extremo $B$ en una guía horizontal, y las dos guías se encuentran en $O$. La barra es un cuerpo rígido en el plano, por tanto comienza a partir de tres grados de libertad; los dos soportes de rodillo imponen $x_A = 0$ y $y_B = 0$, por tanto, queda un grado de libertad. El ángulo $\vartheta$ que forma la barra con la guía horizontal se toma como coordenada de Lagrange, y luego se toma como coordenada de Lagrange
$$
A - O = \ell \sin\vartheta\,\hat{\jmath} ,
\qquad
B - O = \ell \cos\vartheta\,\hat{\imath} ,
\qquad
G - O = \frac{\ell}{2}\,\big( \cos\vartheta\,\hat{\imath} + \sin\vartheta\,\hat{\jmath} \big) ,
$$
donde $G$ es el punto medio de la barra. Dado que $|G - O| = \dfrac{\ell}{2}$ por cada $\vartheta$, el punto medio se desplaza a lo largo del círculo del centro $O$ y el radio $\dfrac{\ell}{2}$.

::struttura{nodi="A,0,3;B,4,0" aste="A-B" vincoli="A,carrello,180;B,carrello,270" linee="0,-0.4 0,4.2;-0.4,0 5,0" punti="2,1.5,G,baricentro" etichette="3.45,0.28,ϑ" quote="A,B,ℓ,-0.9" titolo="Barra con sus extremos en dos guías ortogonales: un grado de libertad, coordenada lagrangiana $\vartheta$"}
:::

:::esempio{#biella-manovella titolo="Mecanismo de biela y manivela"}
La manivela $OA$, de longitud $r$, gira alrededor de la rótula fija $O$; la biela $AB$, de longitud $\ell > r$, está articulada en $A$ al otro extremo y tiene el extremo $B$ forzado a deslizarse sobre la guía horizontal a través $O$. Los dos cuerpos rígidos dan $3 \cdot 2 = 6$, y las restricciones imponen $2 + 2 + 1 = 5$ condiciones, por tanto, el sistema tiene un grado de libertad. El ángulo $\vartheta$ de la manivela se toma como coordenada Lagrangiana y la posición del extremo de la biela se obtiene a partir de la ecuación $|B - A| = \ell$:
$$
x_B = r \cos\vartheta + \sqrt{\ell^2 - r^2 \sin^2\vartheta} .
$$
El ángulo $\varphi$ de la biela con la guía no es una coordenada independiente, dado que la condición $y_A = y_B + \ell \sin\varphi$ con $y_B = 0$ da $\sin\varphi = \dfrac{r}{\ell}\,\sin\vartheta$. Con $\ell = 2r$ se obtiene $x_B = 3r$ para $\vartheta = 0$ y $x_B = r$ para $\vartheta = \pi$, por tanto, la carrera del extremo de la barra de conexión es igual a $2r$.

::struttura{nodi="O,0,0;A,0.75,1.3;B,3.45,0" aste="O-A;A-B" cerniere="A" vincoli="O,cerniera;B,carrello,270" linee="-0.6,0 4.4,0" quote="A,B,ℓ,-0.7" etichette="0.2,0.85,r;0.62,0.3,ϑ;3.05,0.3,φ" titolo="Mecanismo de manivela deslizante: un grado de libertad, coordenada lagrangiana $\vartheta$"}
:::

:::esempio{#pendolo-doppio titolo="Péndulo doble"}
Dos barras $OA$ y $AB$, de longitudes $\ell_1$ y $\ell_2$, están articuladas entre sí en $A$, y la barra $OA$ está articulada al punto fijo $O$. El recuento da $3 \cdot 2 - (2 + 2) = 2$ grados de libertad. Los ángulos $\vartheta_1$ y $\vartheta_2$ que forman las dos barras con la vertical hacia abajo se toman como coordenadas lagrangianas, por tanto
$$
A - O = \ell_1\,\big( \sin\vartheta_1\,\hat{\imath} - \cos\vartheta_1\,\hat{\jmath} \big) ,
\qquad
B - A = \ell_2\,\big( \sin\vartheta_2\,\hat{\imath} - \cos\vartheta_2\,\hat{\jmath} \big) .
$$
Los dos ángulos son independientes, dado que cada par de valores identifica una configuración admisible. El doble péndulo es el ejemplo estándar de un sistema con dos grados de libertad, y se encuentra de nuevo en el tema de las ecuaciones de Lagrange y en el de las oscilaciones pequeñas.

::struttura{nodi="O,0,0;A,1,-1.73;B,2.03,-2.96" aste="O-A;A-B" cerniere="A" vincoli="O,cerniera,90" tratteggi="0,0 0,-2.3;1,-1.73 1,-3.3" etichette="0.32,-1.05,ϑ_1;1.3,-2.6,ϑ_2" titolo="Péndulo doble: dos grados de libertad, coordenadas lagrangianas $\vartheta_1$ y $\vartheta_2$"}
:::

## Rodadura pura y vínculos no holónomos

:::richiamo{titolo="Fórmula fundamental de la cinemática del sólido rígido"}
Dejemos que un cuerpo rígido esté en movimiento y que $\Omega$ y $P$ sean dos de sus puntos. Entonces existe un vector $\vec{\omega}$, la velocidad angular, dependiendo solo del instante y no de los dos puntos, de tal manera que
$$
\vec{v}_P = \vec{v}_\Omega + \vec{\omega} \wedge (P - \Omega) .
$$
En el movimiento rígido del plano en el plano $Oxy$ se tiene $\vec{\omega} = \dot{\vartheta}\,\hat{k}$, donde $\vartheta$ es el ángulo de rotación del cuerpo, positivo en sentido antihorario. Vea el tema sobre la cinemática del cuerpo rígido.
:::

::::teorema{#puro-rotolamento titolo="Rodadura pura de un disco sobre una recta"}
Un disco de radio $R$ se mueve en el plano $Oxy$ manteniendo en contacto con la línea fija $y = 0$; su centro tiene por tanto coordenadas $C = (x_C, R)$ y su rotación se mide por el ángulo $\vartheta$, positivo en sentido antihorario. La condición de **laminación pura**, es decir, la condición de que el punto del disco en contacto con la línea tiene velocidad cero, se escribe
$$
\dot{x}_C + R\,\dot{\vartheta} = 0 ,
$$
y es equivalente a la restricción holonómica
$$
x_C + R\,\vartheta = \text{constante} .
$$
El disco que rueda sin deslizarse en una línea tiene por tanto un grado de libertad, y $x_C$ o $\vartheta$ se toma como coordenada Lagrangiana. El signo dice que una rotación en sentido antihorario corresponde a un avance hacia las abscisas negativas, de acuerdo con la convención sobre los sentidos positivos. Si el disco rueda hacia la derecha, $\dot{x}_C > 0$, entonces $\dot{\vartheta} < 0$ y el disco gira en sentido horario.

::struttura{cerchi="3,1.2,1.2" linee="-0.3,0 6,0" punti="3,1.2,C,baricentro;3,0,H,centro" coppie="3 1.2,1,ϑ" tratteggi="0,-1.3 0,0.5" quote="0 0,3 0,x_C,0.9" etichette="3.3,0.6,R;-0.3,0.3,O" riferimento=0 titolo="Disco que rueda sin deslizar. El punto de contacto $H$ tiene velocidad nula, por lo que $\dot{x}_C = -R\,\dot{\vartheta}$"}

:::dimostrazione
El punto del disco en contacto con la línea es $H = C - R\,\hat{\jmath}$. El centro se mueve en una línea paralela a la línea, por tanto, $\vec{v}_C = \dot{x}_C\,\hat{\imath}$. Por la fórmula fundamental de la cinemática rígida, aplicada a los puntos $C$ y $H$ del disco,
$$
\vec{v}_H = \vec{v}_C + \dot{\vartheta}\,\hat{k} \wedge (H - C) = \dot{x}_C\,\hat{\imath} + \dot{\vartheta}\,\hat{k} \wedge (-R\,\hat{\jmath}) = \big( \dot{x}_C + R\,\dot{\vartheta} \big)\,\hat{\imath} ,
$$
donde se ha utilizado $\hat{k} \wedge \hat{\jmath} = -\hat{\imath}$. La condición $\vec{v}_H = \vec{0}$ es por tanto equivalente a $\dot{x}_C + R\,\dot{\vartheta} = 0$. El lado izquierdo es la derivada de la función $x_C + R\,\vartheta$, por tanto, la condición se mantiene en cada instante si y solo si esa función es constante a lo largo del movimiento, es decir, si y solo si se satisface la restricción holonómica de la sentencia.
:::
::::

::::teorema{#slitta-anolonoma titolo="Restricción no holónoma del trineo"}
Una barra $AB$ se mueve en el plano $Oxy$ y su extremo $A$ es forzado a tener una velocidad paralela a la barra, como la cuchilla de un patín que no se desliza lateralmente. Ajuste $A = (x, y)$ y denotando por $\vartheta$ el ángulo de la barra con el eje $x$, la restricción se escribe
$$
\dot{x} \sin\vartheta - \dot{y} \cos\vartheta = 0 ,
$$
y **no** es reducible a una relación entre $x$, $y$ y $\vartheta$, por tanto, la restricción no es holonómica. El sistema tiene tres coordenadas libres y dos grados cinemáticos de libertad, porque en cada configuración las velocidades admisibles forman un subespacio de dimensión $2$ del espacio de los triples $(\dot{x}, \dot{y}, \dot{\vartheta})$.

:::dimostrazione
El vector unitario de la barra es $\cos\vartheta\,\hat{\imath} + \sin\vartheta\,\hat{\jmath}$, por tanto, la velocidad $\vec{v}_A = \dot{x}\,\hat{\imath} + \dot{y}\,\hat{\jmath}$ es paralela a la barra si y solo si el determinante se anula,
$$
\dot{x} \sin\vartheta - \dot{y} \cos\vartheta = 0 ,
$$
que es la ecuación de la declaración. Supongamos ahora, por contradicción, que existe una función $f(x, y, \vartheta)$ de clase $C^2$ y una función $\lambda$ que no se anula en ninguna parte, de tal manera que
$$
\lambda\,\big( \dot{x} \sin\vartheta - \dot{y} \cos\vartheta \big) = \frac{df}{dt} = \frac{\partial f}{\partial x}\,\dot{x} + \frac{\partial f}{\partial y}\,\dot{y} + \frac{\partial f}{\partial \vartheta}\,\dot{\vartheta}
$$
Por cada triple $(\dot{x}, \dot{y}, \dot{\vartheta})$. Equiparando los coeficientes de las tres velocidades se obtiene el sistema
$$
\begin{cases}
\dfrac{\partial f}{\partial x} = \lambda \sin\vartheta \\[8pt]
\dfrac{\partial f}{\partial y} = -\lambda \cos\vartheta \\[8pt]
\dfrac{\partial f}{\partial \vartheta} = 0
\end{cases}
$$
De la tercera ecuación se deduce que las segundas derivadas mezcladas $\dfrac{\partial^2 f}{\partial \vartheta\,\partial x}$ y $\dfrac{\partial^2 f}{\partial \vartheta\,\partial y}$ son cero. Dado que $f$ es de clase $C^2$, las segundas derivadas mixtas no dependen del orden de diferenciación, por tanto, se diferencian las dos primeras ecuaciones con respecto a $\vartheta$
$$
\begin{cases}
\dfrac{\partial \lambda}{\partial \vartheta}\,\sin\vartheta + \lambda \cos\vartheta = 0 \\[8pt]
-\dfrac{\partial \lambda}{\partial \vartheta}\,\cos\vartheta + \lambda \sin\vartheta = 0
\end{cases}
$$
Uno multiplica la primera ecuación por $\cos\vartheta$, el segundo por $\sin\vartheta$ y añade las dos ecuaciones; los términos en $\dfrac{\partial \lambda}{\partial \vartheta}$ cancelan y $\lambda\,(\cos^2\vartheta + \sin^2\vartheta) = 0$ permanece, es decir, $\lambda = 0$. Esto contradice la hipótesis de que $\lambda$ no es cero en ninguna parte, por tanto, la función $f$ no existe y la restricción no es reducible a una relación entre las coordenadas.
:::
::::

:::osservazione{#disco-su-un-piano titolo="Disco que rueda sobre un plano horizontal"}
Un disco de radio $R$ que se mantiene vertical y rueda sin deslizarse sobre un plano horizontal se identifica por cuatro parámetros: las coordenadas $x$ y $y$ del punto de contacto, el ángulo $\psi$ que el plano del disco forma con el eje $x$ y el ángulo de rotación $\varphi$ apropiado. La rodadura sin deslizamiento impone entonces las dos condiciones
$$
\begin{cases}
\dot{x} + R\,\dot{\varphi} \cos\psi = 0 \\[4pt]
\dot{y} + R\,\dot{\varphi} \sin\psi = 0
\end{cases}
$$
que no son holonómicas. De hecho, el disco, al rodar hacia delante a través de una longitud $s$, girando media vuelta alrededor de la vertical que pasa por el punto de contacto, girando de nuevo a través de $s$ y girando media vuelta hacia atrás, vuelve a la configuración inicial con el mismo $\psi$ y con $\varphi$ disminuido en $\dfrac{2s}{R}$; dado que $s$ es arbitrario, no se conserva ninguna relación entre los cuatro parámetros a lo largo de los movimientos admisibles. Por tanto, el disco tiene cuatro parámetros de configuración y dos grados cinemáticos de libertad, y la caja plana se recupera estableciendo $\psi$ constante.
:::

## Posibles desplazamientos y desplazamientos virtuales

:::definizione{#spostamento-possibile titolo="Posible desplazamiento"}
Supóngase que el sistema se encuentra en una configuración admisible en el instante $t$. Un **desplazamiento posible** es el conjunto de desplazamientos infinitesimales
$$
dP_i = \vec{v}_i\,dt ,
\qquad i = 1, \dots, N ,
$$
donde $(\vec{v}_1, \dots, \vec{v}_N)$ es un estado de movimiento compatible con las restricciones en el instante $t$. En coordenadas lagrangianas, diferenciando $P_i = P_i(q, t)$,
$$
dP_i = \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,dq_h + \frac{\partial P_i}{\partial t}\,dt .
$$
El posible desplazamiento es el que el sistema realiza en un intervalo de tiempo infinitesimal, y tiene en cuenta el movimiento de las restricciones a través del término $\dfrac{\partial P_i}{\partial t}\,dt$.
:::

:::definizione{#spostamento-virtuale titolo="Desplazamiento virtual"}
Un **desplazamiento virtual** del sistema en la configuración y en el instante considerado es un conjunto de vectores
$$
\delta P_i = \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,\delta q_h ,
\qquad i = 1, \dots, N ,
$$
$\delta q_1, \dots, \delta q_n$ arbitraria. El desplazamiento virtual es el desplazamiento compatible con las restricciones consideradas como inmóviles en el instante $t$, es decir, con el tiempo congelado, y sirve como un desplazamiento de prueba para escribir las condiciones de equilibrio.

Los desplazamientos virtuales de un sistema con restricciones bilaterales forman un espacio vectorial de dimensión $n$, dado que los $\delta q_h$ son arbitrarios; en particular, si $(\delta P_i)$ es virtual, y, por tanto, es $(-\delta P_i)$. Con una restricción unilateral $f \geq 0$ en la configuración de límite $f = 0$, los desplazamientos virtuales son en cambio aquellos que satisfacen la inecuación linealizada $\sum_i \operatorname{grad}_{P_i} f \cdot \delta P_i \geq 0$, y forman un medio espacio. Sobre estos desplazamientos se construye el trabajo virtual, con el que se encuentran las configuraciones de equilibrio en el tema sobre el trabajo virtual.
:::

::::teorema{#spostamenti-virtuali-e-vincoli titolo="Desplazamientos virtuales y ecuaciones de restricción"}
Se debe dar un sistema, sujeto a $m$ restricciones holonómicas bilaterales independientes $f_\alpha(P_1, \dots, P_N, t) = 0$. Entonces los desplazamientos virtuales en la configuración y en el instante considerado son todos y solo las soluciones del sistema lineal homogéneo
$$
\sum_{i=1}^{N} \operatorname{grad}_{P_i} f_\alpha \cdot \delta P_i = 0 ,
\qquad \alpha = 1, \dots, m ,
$$
donde $\operatorname{grad}_{P_i} f_\alpha$ es el vector de las derivadas de $f_\alpha$ con respecto a las coordenadas de $P_i$. Además, si las restricciones son fijas, los posibles desplazamientos coinciden con los desplazamientos virtuales, hasta el factor $dt$; si al menos una restricción se está moviendo, los dos conjuntos son diferentes.

El teorema da la forma práctica de calcular los desplazamientos virtuales cuando las coordenadas de Lagrange aún no se han elegido, dado que es suficiente para diferenciar las ecuaciones de restricción que mantienen el tiempo fijo.

:::dimostrazione
Se sustituye la representación $P_i = P_i(q, t)$ en las ecuaciones de restricción, que resultan ser satisfechas idénticamente en $q$ y en $t$. Diferenciando con respecto a $q_h$ se obtiene
$$
\sum_{i=1}^{N} \operatorname{grad}_{P_i} f_\alpha \cdot \frac{\partial P_i}{\partial q_h} = 0 ,
\qquad h = 1, \dots, n .
$$
Uno se multiplica por $\delta q_h$ y suma más de $h$; por la definición de desplazamiento virtual se obtiene entonces $\sum_i \operatorname{grad}_{P_i} f_\alpha \cdot \delta P_i = 0$, por tanto cada desplazamiento virtual satisface el sistema lineal. Por el contrario, el sistema lineal tiene $3N$ incógnitas y $m$ ecuaciones independientes, por tanto, su espacio de solución tiene la dimensión $3N - m = n$; dado que los desplazamientos virtuales forman un subespacio de dimensión $n$ contenido en el espacio de las soluciones, los dos subespacios coinciden.

Para la segunda parte se comparan las dos expresiones. Si las restricciones son fijas, entonces $P_i$ no depende explícitamente de $t$, por tanto, $\dfrac{\partial P_i}{\partial t} = \vec{0}$ y el posible desplazamiento $dP_i = \sum_h \dfrac{\partial P_i}{\partial q_h}\,dq_h$ es el desplazamiento virtual con $\delta q_h = dq_h$. Si en cambio se está moviendo una restricción, el posible desplazamiento contiene el término adicional $\dfrac{\partial P_i}{\partial t}\,dt$, que no es cero y no es de la forma $\sum_h \dfrac{\partial P_i}{\partial q_h}\,\delta q_h$.
:::
::::

:::attenzione
Con una restricción móvil, el desplazamiento virtual no es el desplazamiento que realiza el sistema. Un punto $P$ se desliza sobre una guía recta que gira respecto a $O$ con velocidad angular constante asignada $\omega$, y la distancia $s = |P - O|$ se toma como coordenada de Lagrange. Entonces
$$
P - O = s\,\big( \cos(\omega t)\,\hat{\imath} + \sin(\omega t)\,\hat{\jmath} \big) ,
$$
por tanto, el desplazamiento virtual se dirige a lo largo de la guía,
$$
\delta P = \delta s\,\big( \cos(\omega t)\,\hat{\imath} + \sin(\omega t)\,\hat{\jmath} \big) ,
$$
mientras que el posible desplazamiento es igual a
$$
dP = ds\,\big( \cos(\omega t)\,\hat{\imath} + \sin(\omega t)\,\hat{\jmath} \big) + s\,\omega\,dt\,\big( -\sin(\omega t)\,\hat{\imath} + \cos(\omega t)\,\hat{\jmath} \big)
$$
y tiene un componente ortogonal a la guía, debido a la rotación de la propia guía. En el instante $t = 0$, con $s = 2\,\mathrm{m}$ y $\omega = 3\,\mathrm{rad/s}$, el desplazamiento virtual es $\delta s\,\hat{\imath}$ y el desplazamiento posible es $ds\,\hat{\imath} + 6\,dt\,\hat{\jmath}$.

::struttura{nodi="O,0,0;P,3,1.5,-" linee="-0.4,-0.2 4.4,2.2" tratteggi="-0.3,-0.55 4,3.6" vincoli="O,cerniera" punti="3,1.5,P,pieno" frecce="3,1.5,4.1,2.05,δP;3,1.5,2.45,2.6,dP" coppie="1.3 0.65,1,ω" titolo="Punto en una guía giratoria: $\delta P$ está a lo largo de la guía, el posible desplazamiento $dP$ también tiene el componente debido a la rotación"}
:::

## Vínculos ideales y reacciones vinculares

:::definizione{#reazione-vincolare titolo="Reacción vincular"}
Las fuerzas que actúan sobre un sistema con vínculos se dividen en fuerzas **activas**, dadas en función de las posiciones, las velocidades y el tiempo, y **reacciones de los vínculos**, es decir, las fuerzas que ejercen los vínculos sobre los puntos del sistema. La reacción que la restricción ejerce sobre el punto $P_i$ se indica por $\vec{\Phi}_i$.

Las reacciones de los vínculos son incógnitas del problema, dado que dependen de las fuerzas activas y del movimiento. Lo que la restricción determina a priori es la dirección a lo largo de la cual la reacción puede actuar.
:::

:::definizione{#vincolo-ideale titolo="Vínculo ideal"}
Se dice que un sistema de restricciones es **ideal**, o perfecto, cuando el trabajo virtual de las reacciones de los vínculos satisface
$$
\delta L^{(v)} = \sum_{i=1}^{N} \vec{\Phi}_i \cdot \delta P_i \geq 0
$$
por cada desplazamiento virtual del sistema. Si las restricciones son bilaterales, entonces junto con $(\delta P_i)$ también $(-\delta P_i)$ es virtual, y la desigualdad aplicada a los dos desplazamientos da $\delta L^{(v)} = 0$.

La condición de restricción ideal es la hipótesis sobre la cual se fundamenta el principio del trabajo virtual y las ecuaciones de Lagrange, tratadas en los temas correspondientes, dado que elimina las reacciones de los vínculos de las ecuaciones de equilibrio y de movimiento. Las restricciones bilaterales suaves son ideales, y también lo es la rodadura sin deslizamiento, aunque el contacto es áspero.
:::

::::teorema{#reazione-di-un-vincolo-liscio titolo="Reacción de un vínculo bilateral liso"}
Sea $P$ una partícula obligada a permanecer en la superficie fija y regular de ecuación $f(P) = 0$ y supóngase que el vínculo es liso y bilateral. Entonces la reacción del vínculo es paralela a $\operatorname{grad} f$, es decir, ortogonal a la superficie:
$$
\vec{\Phi} = \Phi\,\frac{\operatorname{grad} f}{|\operatorname{grad} f|} ,
$$
$\Phi$ un escalar desconocido. Lo mismo ocurre para un punto restringido a una curva fija y suave, con la reacción ortogonal a la tangente. El resultado reduce las incógnitas de la reacción de tres a uno, por tanto, el movimiento de un punto sobre una superficie lisa está determinado por las tres ecuaciones de Newton en las incógnitas dadas por los dos parámetros de la superficie y por $\Phi$.

:::dimostrazione
La restricción es suave y bilateral, por tanto es ideal y el trabajo virtual de la reacción es cero, es decir, $\vec{\Phi} \cdot \delta P = 0$ por cada desplazamiento virtual $\delta P$. La restricción es fija, por tanto, por el teorema de desplazamientos virtuales los desplazamientos virtuales son todos los vectores $\delta P$ con $\operatorname{grad} f \cdot \delta P = 0$, es decir, todos los vectores del plano tangente a la superficie en $P$. El vector $\vec{\Phi}$ es por tanto ortogonal a cada vector de ese plano, por tanto es paralelo a $\operatorname{grad} f$.
:::
::::

:::osservazione{#reazioni-dei-vincoli-elementari titolo="Reacciones ejercidas por las restricciones elementales"}
En los sistemas planos las restricciones más utilizadas ejercen las siguientes reacciones, que se dibujan en el diagrama de cuerpo libre del cuerpo liberado de sus restricciones.

- **Apoyo simple** unilateral. Una fuerza normal al plano, $\Phi_n \geq 0$, dirigida desde el plano hacia el cuerpo. El valor $\Phi_n = 0$ indica la pérdida de contacto.
- **Apoyo móvil** bilateral sobre una guía. Una fuerza normal a la guía, de cualquiera de los dos signos.
- **Rótula** fija: las dos componentes $\Phi_{Ax}$ y $\Phi_{Ay}$ aplicados en el pasador y en el momento cero, dado que la rótula deja la rotación libre.
- **Empotramiento**. Las dos componentes de la fuerza y el momento de reacción $\Gamma_A$, ya que el empotramiento también impide el giro.
- **Manga** sobre una guía recta: una fuerza normal a la guía y un momento de reacción, dado que solo la traslación a lo largo de la guía permanece libre.
- **Cuerda** inextensible, unilateral: una fuerza dirigida a lo largo de la cuerda hacia el punto de unión, de magnitud $T \geq 0$; $T = 0$ señala que la cuerda está suelta.
- **Rótula interna** entre dos cuerpos: dos fuerzas opuestas aplicadas en el pasador, por el principio de acción y reacción.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,cerniera;B,carrello" reazioni="A,1.2,0,Φ_Ax;A,0,1.2,Φ_Ay;B,0,1.2,Φ_B" titolo="Reacciones de una articulación y de un apoyo móvil: tres incógnitas escalares"}

::struttura{nodi="A,0,0;B,4,0" aste="A-B" vincoli="A,incastro,180" reazioni="A,1.2,0,Φ_Ax;A,0,1.2,Φ_Ay" coppie="0.9 0,1,Γ_A" titolo="Reacciones de un apoyo sujeto: dos componentes de fuerza y el momento de reacción $\Gamma_A$"}
:::

:::teorema{#rotolamento-ideale titolo="La rodadura pura es un vínculo ideal"}
Un disco que rueda sin deslizarse sobre una guía fija recibe de la guía una reacción $\vec{\Phi}$ aplicada en el punto de contacto $H$, con un componente normal y un componente de fricción tangencial. El trabajo virtual de esta reacción es cero, por tanto, la restricción es ideal. En efecto, el punto del disco en contacto tiene velocidad cero en cada estado de movimiento compatible con la restricción, y la restricción es fija; por tanto, su desplazamiento virtual es cero, $\delta H = \vec{0}$, y el trabajo virtual es igual a $\vec{\Phi} \cdot \delta H = 0$. El resultado se deriva del teorema sobre el balanceo puro y del teorema sobre los desplazamientos virtuales, y permite que los sistemas con discos que ruedan sin deslizarse se estudien con las ecuaciones de Lagrange, a pesar de la presencia de fricción.
:::

:::attenzione
Un contacto brusco con el deslizamiento no es una restricción ideal. Un bloque que se desliza sobre un suelo rugoso recibe una fuerza de fricción tangencial $\vec{\Phi}_t$ opuesta al deslizamiento, y el desplazamiento virtual del punto de contacto se dirige a lo largo del suelo; por tanto, el trabajo virtual $\vec{\Phi}_t \cdot \delta P$ no es cero. Para estos sistemas, el rozamiento se trata como una fuerza activa asignada.
:::

## Rozamiento estático y ley de Coulomb-Morin

:::definizione{#attrito-statico titolo="Componente normal y componente de rozamiento"}
Dejemos que un cuerpo esté en contacto en un punto $A$ con una superficie fija, de la normal $\hat{n}$ en el punto de contacto. La reacción del vínculo se divide en la **componente normal** y la **componente tangencial**, llamado fuerza de fricción:
$$
\vec{\Phi} = \Phi_n\,\hat{n} + \vec{\Phi}_t ,
\qquad
\Phi_n = \vec{\Phi} \cdot \hat{n} ,
\qquad
\vec{\Phi}_t = \vec{\Phi} - \Phi_n\,\hat{n} .
$$
El contacto es unilateral, por tanto, $\Phi_n \geq 0$, con el sentido de $\hat{n}$ elegido desde la superficie hacia el cuerpo. El componente de fricción es cero para un contacto suave y es diferente de cero para un contacto áspero.
:::

::::teorema{#coulomb-morin titolo="Ley de Coulomb-Morin y cono de rozamiento"}
Considérese un cuerpo en reposo en contacto con una superficie rugosa fija y sea $f_s > 0$ el **coeficiente de rozamiento estático** del par de materiales en contacto. El resto es compatible con el contacto si y solo si
$$
|\vec{\Phi}_t| \leq f_s\,\Phi_n ,
$$
y esta condición es equivalente a la condición geométrica de que la reacción $\vec{\Phi}$ pertenece al **cono de fricción**, es decir, al cono del vértice $A$, al eje $\hat{n}$ y a la semiabertura
$$
\rho = \arctan f_s ,
$$
llamado ángulo de fricción. Cuando la igualdad se mantiene, el contacto está en el límite del deslizamiento. La ley limita la dirección de la reacción y no la determina, por tanto en el plano las incógnitas permanecen en dos y se obtienen de las ecuaciones de equilibrio, tratadas en el tema sobre la estática del punto y de los sistemas.

::struttura{linee="-0.3,0 6.3,0;3,0 1.4,2.8;3,0 4.6,2.8" tratteggi="3,0 3,3.1" reazioni="3 0,-0.5,1.4,Φ" etichette="3.22,1.95,ρ;2.8,2.95,n" punti="3,0,A,pieno" titolo="Cono de fricción de media abertura $\rho = \arctan f_s$: el descanso es posible si y solo si $\vec{\Phi}$ se encuentra dentro del cono"}

:::dimostrazione
Se indica con $\phi \in \Big[ 0, \dfrac{\pi}{2} \Big)$ el ángulo que forma la reacción $\vec{\Phi}$ con la normal $\hat{n}$, un ángulo definido porque $\Phi_n > 0$. De la descomposición de la reacción se deduce que
$$
\tan\phi = \frac{|\vec{\Phi}_t|}{\Phi_n} .
$$
La función tangente aumenta estrictamente en $\Big[ 0, \dfrac{\pi}{2} \Big)$, por tanto, la desigualdad $\tan\phi \leq f_s = \tan\rho$ se mantiene si y solo si $\phi \leq \rho$, es decir, si y solo si $\vec{\Phi}$ se encuentra dentro del cono del eje $\hat{n}$ y la media abertura $\rho$. Multiplicando la inecuación $\tan\phi \leq f_s$ por $\Phi_n > 0$ se obtiene finalmente $|\vec{\Phi}_t| \leq f_s\,\Phi_n$, por tanto, las dos condiciones son equivalentes.
:::
::::

:::esempio{#blocco-su-piano-inclinato titolo="Cuerpo apoyado sobre un plano inclinado rugoso"}
Un cuerpo de masa $m$ descansa sobre un plano inclinado por el ángulo $\alpha$ con respecto a la horizontal, con coeficiente de rozamiento estático $f_s$, y las únicas fuerzas activas son el peso y la reacción del plano. El equilibrio del cuerpo requiere que la reacción sea opuesta al peso, por tanto, sus componentes son iguales
$$
\Phi_n = m g \cos\alpha ,
\qquad
|\vec{\Phi}_t| = m g \sin\alpha .
$$
La ley de Coulomb-Morin entonces da $m g \sin\alpha \leq f_s\,m g \cos\alpha$, es decir,
$$
\tan\alpha \leq f_s .
$$
La condición no contiene la masa, por tanto, el cuerpo permanece en reposo para cada masa si y solo si la inclinación no excede el ángulo de fricción $\rho = \arctan f_s$. Con $f_s = 0{,}5$ se obtiene $\alpha \leq 26{,}57^\circ$. El mismo resultado se lee en el cono de fricción, dado que la reacción es opuesta al peso y forma el ángulo $\alpha$ con la normal al plano.
:::
