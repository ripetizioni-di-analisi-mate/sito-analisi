---
titolo: Dinámica del sólido rígido
sommario: Cómo se describe la rotación de un sólido rígido, cómo el momento de las fuerzas, el momento de inercia y el momento angular determinan su movimiento y cuándo el sólido rueda sin deslizar o permanece en equilibrio.
---

## Sólido rígido y magnitudes angulares

:::definizione{#corpo-rigido titolo="Sólido rígido"}
Un **sólido rígido** es un sistema de puntos materiales cuyas distancias mutuas permanecen constantes durante el movimiento. Es un modelo adecuado cuando las deformaciones del cuerpo real son despreciables. La masa puede estar concentrada en puntos o distribuida con densidad $\rho$. En este último caso, un elemento de volumen $dV$ tiene masa $dm = \rho\,dV$ y las sumas sobre los puntos se convierten en integrales.

El movimiento es de **traslación** si todo segmento que une dos puntos del sólido permanece paralelo a sí mismo, y entonces todos los puntos tienen la misma velocidad. Es de **rotación alrededor de un eje fijo** si los puntos de una recta permanecen en reposo y cualquier otro punto describe una circunferencia con centro en el eje. El movimiento más general se descompone en una traslación del centro de masas y una rotación alrededor de un eje que pasa por el centro de masas.
:::

:::definizione{#grandezze-angolari titolo="Posición, velocidad y aceleración angulares"}
Se considera un sólido rígido que gira alrededor de un eje fijo, elegido como eje $z$. La configuración del sólido queda determinada por la **posición angular** $\theta$, el ángulo en radianes que una semirrecta solidaria con el sólido y perpendicular al eje forma con una semirrecta fija. La velocidad angular y la aceleración angular son
$$
\omega = \frac{d\theta}{dt} ,
\qquad
\alpha = \frac{d\omega}{dt} = \frac{d^2\theta}{dt^2} ,
$$
y se miden en $\mathrm{rad/s}$ y en $\mathrm{rad/s^2}$. Son las mismas para *todos* los puntos del sólido, por lo que la rotación se describe mediante una única función del tiempo $\theta(t)$. Se toma $\omega > 0$ para la rotación en sentido antihorario vista desde la parte positiva del eje $z$ y el **vector velocidad angular** es $\vec{\omega} = \omega\,\hat{k}$.

Cuando $\alpha$ es constante se cumplen las leyes del movimiento rectilíneo uniformemente acelerado, para las cuales se remite al tema de cinemática en una dimensión, con $\theta$ en lugar de $x$.
$$
\omega = \omega_0 + \alpha t ,
\qquad
\theta = \theta_0 + \omega_0 t + \frac{1}{2}\alpha t^2 ,
\qquad
\omega^2 = \omega_0^2 + 2\alpha\,(\theta - \theta_0) .
$$
Una muela que parte del reposo con $\alpha = 4{,}0\,\mathrm{rad/s^2}$, al cabo de $5{,}0\,\mathrm{s}$ gira a $\omega = 20\,\mathrm{rad/s}$ y ha descrito el ángulo $\theta - \theta_0 = 50\,\mathrm{rad}$, es decir, $\dfrac{50}{2\pi} \approx 8{,}0$ vueltas.
:::

:::teorema{#velocita-dei-punti titolo="Velocidad y aceleración de los puntos del sólido"}
Sea $P$ un punto del sólido a una distancia $r$ del eje de rotación. Entonces $P$ describe una circunferencia de radio $r$ y
$$
v = \omega r ,
\qquad
a_t = \alpha r ,
\qquad
a_c = \omega^2 r = \frac{v^2}{r} ,
$$
donde $a_t$ es la aceleración tangencial y $a_c$ la aceleración centrípeta, dirigida hacia el eje. Las fórmulas se deducen de las del movimiento circular, estudiadas en el tema del movimiento en el plano, porque el arco recorrido por $P$ es $s = r\theta$. En forma vectorial, con el origen en el eje, $\vec{v} = \vec{\omega} \times \vec{r}$. En el borde de un disco de radio $0{,}20\,\mathrm{m}$ que gira a $30\,\mathrm{rad/s}$ se tiene $v = 6{,}0\,\mathrm{m/s}$ y $a_c = 180\,\mathrm{m/s^2}$.
:::

## Momento de una fuerza y momento angular

:::richiamo{titolo="Producto vectorial"}
Para dos vectores $\vec{a}$ y $\vec{b}$ que forman el ángulo $\varphi$, el producto vectorial $\vec{a} \times \vec{b}$ es ortogonal a ambos, tiene módulo $ab\sin\varphi$ y sentido dado por la regla de la mano derecha. Además, $\vec{b} \times \vec{a} = -\,\vec{a} \times \vec{b}$ y el producto de dos vectores paralelos es nulo. Se remite al tema de vectores en el plano y en el espacio de Álgebra lineal.
:::

:::definizione{#momento-di-una-forza titolo="Momento de una fuerza"}
Sea $\vec{F}$ una fuerza aplicada en el punto $P$ y sea $O$ un punto fijo, denominado *polo*. El **momento de la fuerza** respecto a $O$ es
$$
\vec{\tau}_O = \vec{r} \times \vec{F} ,
\qquad
\vec{r} = \overrightarrow{OP} .
$$
Su módulo es $\tau_O = rF\sin\varphi = F b$, donde $\varphi$ es el ángulo entre $\vec{r}$ y $\vec{F}$ y $b = r\sin\varphi$ es el **brazo de palanca**, es decir, la distancia de $O$ a la recta de acción de la fuerza. El momento se mide en $\mathrm{N\cdot m}$. Para una misma fuerza, el momento aumenta con el brazo y es nulo cuando la recta de acción pasa por $O$. Una llave de longitud $0{,}25\,\mathrm{m}$ sobre cuyo extremo se aplica una fuerza de $40\,\mathrm{N}$ perpendicular al mango produce un momento de $10\,\mathrm{N\cdot m}$. Con la fuerza a $30^\circ$ respecto al mango el momento es $5{,}0\,\mathrm{N\cdot m}$.

Para un sólido que gira alrededor de un eje $z$ importa el **momento axial** $\tau_z = \hat{k} \cdot \vec{\tau}_O$, con $O$ en el eje. No depende de la posición de $O$ en el eje, porque al desplazar el polo a lo largo del eje la variación de $\vec{r}$ es un vector paralelo a $\hat{k}$. Para una fuerza en un plano perpendicular al eje se tiene $\tau_z = \pm F b$, con signo positivo cuando la fuerza tiende a hacer girar el sólido en sentido antihorario.

::grafico{assi=0 uguale=1 linee="0.92,1.839 1.08,1.759 1.161,1.92" vettori="0,0,3,1,r;3,1,4.6,0.2,F" segmenti="0,0,1,2;1,2,3,1;3,1,4.5,1.5" punti="0,0,pieno,O;3,1,pieno,P" etichette="0.25,1.15,b;3.62,0.95,φ" xmin=-0.6 xmax=5.2 ymin=-0.6 ymax=2.6 titolo="El brazo $b$ es la distancia del polo $O$ a la recta de acción de $\vec{F}$, por lo que $b = r\sin\varphi$ y $\tau_O = F b$"}

:::

:::definizione{#momento-angolare titolo="Momento angular"}
El **momento angular** respecto al polo $O$ de un punto material de masa $m$, posición $\vec{r}$ y velocidad $\vec{v}$ es
$$
\vec{L}_O = \vec{r} \times m\vec{v} = \vec{r} \times \vec{p} ,
$$
y se mide en $\mathrm{kg\cdot m^2/s}$. El momento angular de un sistema de puntos es la suma de los momentos angulares de cada punto. Para un punto en movimiento circular uniforme de radio $r$, respecto al centro, $\vec{r}$ es perpendicular a $\vec{v}$, por lo que $L_O = m v r = m r^2 \omega$ y $\vec{L}_O$ está dirigido a lo largo del eje de la circunferencia.
:::

::::teorema{#momento-angolare-asse-fisso titolo="Momento angular de un sólido rígido en rotación"}
Sea un sólido rígido, formado por puntos de masa $m_i$, que gira con velocidad angular $\omega$ alrededor del eje fijo $z$, y sea $R_i$ la distancia del punto $i$-ésimo al eje. Entonces la componente a lo largo del eje del momento angular, calculado respecto a un polo del eje, es
$$
L_z = \Big( \sum_i m_i R_i^2 \Big)\,\omega .
$$
El coeficiente de $\omega$ solo depende de cómo se distribuye la masa alrededor del eje y es el momento de inercia del sólido respecto al eje. Dos masas de $0{,}50\,\mathrm{kg}$ en los extremos de una barra ligera de longitud $0{,}60\,\mathrm{m}$, que gira a $4{,}0\,\mathrm{rad/s}$ alrededor del eje perpendicular que pasa por el punto medio, tienen $L_z = 2 \cdot 0{,}50 \cdot 0{,}30^2 \cdot 4{,}0 = 0{,}36\,\mathrm{kg\cdot m^2/s}$.

:::dimostrazione
Se elige el polo $O$ en el eje y se escribe la posición del punto $i$-ésimo como $\vec{r}_i = \vec{R}_i + z_i\,\hat{k}$, con $\vec{R}_i$ perpendicular al eje y de módulo $R_i$. El punto describe una circunferencia de radio $R_i$, por lo que su velocidad $\vec{v}_i$ es perpendicular tanto a $\hat{k}$ como a $\vec{R}_i$ y tiene módulo $|\omega| R_i$. Entonces
$$
\hat{k} \cdot (\vec{r}_i \times m_i\vec{v}_i) = \hat{k} \cdot (\vec{R}_i \times m_i\vec{v}_i) + z_i\,\hat{k} \cdot (\hat{k} \times m_i\vec{v}_i) .
$$
El segundo sumando es nulo porque $\hat{k} \times m_i\vec{v}_i$ es ortogonal a $\hat{k}$. El vector $\vec{R}_i \times m_i\vec{v}_i$ es paralelo a $\hat{k}$, puesto que $\vec{R}_i$ y $\vec{v}_i$ son perpendiculares al eje, y tiene módulo $m_i R_i \cdot |\omega| R_i$, puesto que $\vec{R}_i$ y $\vec{v}_i$ son ortogonales. Su sentido es el de $\hat{k}$ para $\omega > 0$ y el opuesto para $\omega < 0$. Por tanto, la contribución del punto $i$-ésimo a $L_z$ es $m_i R_i^2\,\omega$ y al sumar sobre todos los puntos se obtiene la tesis.
:::
::::

::::teorema{#momento-della-forza-peso titolo="Momento de la fuerza peso"}
En un campo gravitatorio uniforme, el momento resultante, respecto a un polo $O$, de los pesos de cada uno de los puntos de un cuerpo de masa $M$ es igual al momento del peso total $M\vec{g}$ aplicado en el centro de masas $C$.
$$
\sum_i \vec{r}_i \times m_i\vec{g} = \vec{r}_C \times M\vec{g} .
$$
Por eso el centro de masas se denomina también **centro de gravedad** y en el cálculo de momentos el peso se trata como una sola fuerza aplicada en $C$. En una barra homogénea $C$ es el punto medio.

:::dimostrazione
El vector $\vec{g}$ es el mismo para todos los puntos, por lo que se saca factor común por la derecha y se obtiene $\sum_i \vec{r}_i \times m_i\vec{g} = \big( \sum_i m_i\vec{r}_i \big) \times \vec{g}$. Por definición de centro de masas $\sum_i m_i\vec{r}_i = M\vec{r}_C$ y, por tanto, el momento es $\vec{r}_C \times M\vec{g}$.
:::
::::

## Momento de inercia

:::definizione{#momento-di-inerzia titolo="Momento de inercia"}
El **momento de inercia** de un sistema de puntos materiales respecto a un eje es
$$
I = \sum_i m_i R_i^2 ,
$$
donde $R_i$ es la distancia al eje del punto de masa $m_i$. Para un cuerpo con masa distribuida de forma continua la suma se convierte en la integral $I = \displaystyle\int R^2\,dm$ extendida a todo el cuerpo. Se mide en $\mathrm{kg\cdot m^2}$. En las rotaciones desempeña el papel que tiene la masa en las traslaciones, porque aparece en el momento angular $L_z = I\omega$, en la ecuación del movimiento $\tau_z = I\alpha$ y en la energía cinética $\dfrac{1}{2} I\omega^2$. Depende del eje y aumenta cuanto más alejada está la masa del eje. Es **aditivo**, es decir, el momento de inercia de un cuerpo compuesto es la suma de los momentos de inercia de sus partes respecto al mismo eje.
:::

:::richiamo{titolo="Integral definida"}
Para una función continua $f$ en $[a, b]$, la integral $\displaystyle\int_a^b f(x)\,dx$ es el límite de las sumas $\sum_k f(x_k)\,\Delta x_k$ cuando la amplitud de los intervalos $\Delta x_k$ tiende a cero, y si $F$ es una primitiva de $f$ se cumple $\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$. Se remite al tema de cálculo integral de Cálculo I.
:::

::::teorema{#momenti-di-inerzia-notevoli titolo="Momentos de inercia de cuerpos homogéneos"}
Para cuerpos homogéneos de masa $M$ se tienen los siguientes momentos de inercia.

- Barra delgada de longitud $L$, con eje perpendicular que pasa por el centro, $I = \dfrac{1}{12} M L^2$, y con eje perpendicular que pasa por un extremo, $I = \dfrac{1}{3} M L^2$.
- Aro delgado o cilindro hueco de pared delgada de radio $R$, con eje de simetría, $I = M R^2$.
- Disco o cilindro macizo de radio $R$, con eje de simetría, $I = \dfrac{1}{2} M R^2$.
- Esfera maciza de radio $R$, con eje que pasa por el centro, $I = \dfrac{2}{5} M R^2$.

Un disco de $2{,}0\,\mathrm{kg}$ y radio $0{,}10\,\mathrm{m}$ tiene $I = \dfrac{1}{2} \cdot 2{,}0 \cdot 0{,}10^2 = 0{,}010\,\mathrm{kg\cdot m^2}$, mientras que un aro con la misma masa y el mismo radio tiene el doble de momento de inercia, porque toda su masa se encuentra a la máxima distancia del eje.

:::dimostrazione
Para la barra se sitúa el eje $x$ a lo largo de la barra, con el origen en el centro. El tramo de longitud $dx$ tiene masa $dm = \dfrac{M}{L}\,dx$ y se encuentra a una distancia $|x|$ del eje, por lo que
$$
I = \int_{-\frac{L}{2}}^{\frac{L}{2}} x^2\,\frac{M}{L}\,dx = \frac{M}{L}\left[ \frac{x^3}{3} \right]_{-\frac{L}{2}}^{\frac{L}{2}} = \frac{M}{L} \cdot \frac{L^3}{12} = \frac{1}{12} M L^2 .
$$
Con el origen en un extremo, la integral se extiende de $0$ a $L$ y vale $\dfrac{M}{L} \cdot \dfrac{L^3}{3} = \dfrac{1}{3} M L^2$. En el aro todos los puntos se encuentran a una distancia $R$ del eje, por lo que $I = \displaystyle\int R^2\,dm = R^2 \int dm = M R^2$. El disco se descompone en aros concéntricos de radio $r$ y espesor $dr$, de área $2\pi r\,dr$ y masa $dm = \dfrac{M}{\pi R^2}\,2\pi r\,dr$. Por el resultado obtenido para el aro, cada uno contribuye con $r^2\,dm$, por lo que
$$
I = \int_0^R r^2 \cdot \frac{2M}{R^2}\,r\,dr = \frac{2M}{R^2} \cdot \frac{R^4}{4} = \frac{1}{2} M R^2 .
$$
El cilindro macizo es una pila de discos coaxiales y tiene, por tanto, el mismo momento de inercia. La esfera se descompone en discos perpendiculares al eje. El disco situado a la altura $z$ tiene radio $\sqrt{R^2 - z^2}$ y masa $dm = \rho\,\pi(R^2 - z^2)\,dz$, con $\rho = \dfrac{3M}{4\pi R^3}$, y por el resultado obtenido para el disco contribuye con $\dfrac{1}{2}(R^2 - z^2)\,dm$. Luego
$$
I = \frac{\rho\pi}{2} \int_{-R}^{R} (R^2 - z^2)^2\,dz = \frac{\rho\pi}{2} \cdot \frac{16}{15} R^5 = \frac{2}{5} M R^2 .
$$
:::
::::

::::teorema{#teorema-di-steiner titolo="Teorema de Steiner"}
Sea $I_C$ el momento de inercia de un cuerpo de masa $M$ respecto a un eje que pasa por el centro de masas $C$, y sea $I$ el momento de inercia respecto a un eje paralelo al primero, situado a una distancia $d$ de él. Entonces
$$
I = I_C + M d^2 .
$$
El teorema reduce el cálculo respecto a un eje cualquiera al cálculo respecto al eje paralelo que pasa por el centro de masas y muestra que este último es el de menor momento de inercia entre los ejes con la misma dirección. Para una barra, con $d = \dfrac{L}{2}$, se vuelve a obtener $I = \dfrac{1}{12} M L^2 + \dfrac{1}{4} M L^2 = \dfrac{1}{3} M L^2$. Para un disco, respecto al eje perpendicular que pasa por un punto del borde, $I = \dfrac{1}{2} M R^2 + M R^2 = \dfrac{3}{2} M R^2$.

::grafico{assi=0 uguale=1 poligoni="0,-0.15 6,-0.15 6,0.15 0,0.15" segmenti="0,-1,0,2.2;3,-1,3,2.2;0,1.5,3,1.5" punti="0,0,pieno,O;3,0,pieno,C" etichette="1.4,1.7,d;-0.6,-0.85,eje por O;3.1,-0.85,eje por C" xmin=-1.2 xmax=7 ymin=-1.2 ymax=2.5 titolo="Para una barra de longitud $L$, el eje que pasa por el extremo $O$ se encuentra a una distancia $d = \dfrac{L}{2}$ del eje paralelo que pasa por el centro de masas $C$"}

:::dimostrazione
Se elige el origen en $C$, el eje $z$ a lo largo del eje que pasa por $C$ y el eje $x$ de modo que el segundo eje pase por el punto $(d, 0, 0)$. El punto de masa $m_i$ y coordenadas $(x_i, y_i, z_i)$ está a una distancia $\sqrt{x_i^2 + y_i^2}$ del primer eje y $\sqrt{(x_i - d)^2 + y_i^2}$ del segundo. Luego
$$
\begin{aligned}
I &= \sum_i m_i \big[ (x_i - d)^2 + y_i^2 \big] \\[6pt]
&= \sum_i m_i (x_i^2 + y_i^2) - 2d \sum_i m_i x_i + d^2 \sum_i m_i .
\end{aligned}
$$
El primer sumando es $I_C$ y el último es $M d^2$. El término central es nulo porque $\sum_i m_i x_i = M x_C$ y el centro de masas está en el origen, es decir, $x_C = 0$. Por tanto, $I = I_C + M d^2$.
:::
::::

## Segunda ecuación fundamental y movimiento de rotación

:::richiamo{titolo="Primera ecuación fundamental"}
El centro de masas de un sistema de puntos de masa total $M$ se mueve como un punto material de masa $M$ sometido a la resultante de las fuerzas externas únicamente, de modo que $M\vec{a}_C = \vec{R}^{(e)}$. Se remite al tema de sistemas de partículas, cantidad de movimiento y choques.
:::

::::teorema{#seconda-equazione-cardinale titolo="Segunda ecuación fundamental"}
Sea un sistema de puntos materiales en un sistema de referencia inercial, con fuerzas internas que los puntos ejercen unos sobre otros por pares a lo largo de la recta que los une, y sea $O$ un polo fijo. Entonces
$$
\frac{d\vec{L}_O}{dt} = \vec{\tau}_O^{(e)} ,
$$
donde $\vec{L}_O$ es el momento angular del sistema y $\vec{\tau}_O^{(e)}$ es el momento resultante de las fuerzas externas únicamente. La misma ecuación se cumple con el polo en el centro de masas, incluso cuando este está en movimiento. Se omite la comprobación. Para un sólido rígido, las dos ecuaciones fundamentales determinan conjuntamente el movimiento.

:::dimostrazione
Sea $\vec{r}_i$ la posición del punto $i$-ésimo respecto a $O$. Puesto que $O$ está fijo, $\dfrac{d\vec{r}_i}{dt} = \vec{v}_i$. Al derivar $\vec{L}_O = \sum_i \vec{r}_i \times m_i\vec{v}_i$ mediante la regla del producto se obtiene
$$
\frac{d\vec{L}_O}{dt} = \sum_i \vec{v}_i \times m_i\vec{v}_i + \sum_i \vec{r}_i \times m_i\vec{a}_i .
$$
El primer sumando es nulo porque cada término es el producto vectorial de dos vectores paralelos. Por el segundo principio de la dinámica, $m_i\vec{a}_i = \vec{F}_i^{(e)} + \sum_{j \neq i} \vec{F}_{ij}$, donde $\vec{F}_{ij}$ es la fuerza que ejerce el punto $j$ sobre el punto $i$. Las fuerzas internas aparecen por pares y por el tercer principio $\vec{F}_{ji} = -\vec{F}_{ij}$, por lo que
$$
\vec{r}_i \times \vec{F}_{ij} + \vec{r}_j \times \vec{F}_{ji} = (\vec{r}_i - \vec{r}_j) \times \vec{F}_{ij} = \vec{0} ,
$$
puesto que $\vec{F}_{ij}$ es paralela a $\vec{r}_i - \vec{r}_j$. Por tanto, queda $\dfrac{d\vec{L}_O}{dt} = \sum_i \vec{r}_i \times \vec{F}_i^{(e)} = \vec{\tau}_O^{(e)}$.
:::
::::

::::teorema{#equazione-rotazione-asse-fisso titolo="Ecuación del movimiento de rotación alrededor de un eje fijo"}
Sea un sólido rígido obligado a girar alrededor de un eje fijo $z$ sin rozamiento y sea $I$ su momento de inercia respecto al eje. Entonces
$$
\tau_z = I\alpha ,
$$
donde $\tau_z$ es el momento axial de las fuerzas externas distintas de las reacciones del eje. Es el análogo para las rotaciones del segundo principio $F = ma$. Para una muela con $I = 0{,}20\,\mathrm{kg\cdot m^2}$, un momento de $1{,}0\,\mathrm{N\cdot m}$ produce $\alpha = 5{,}0\,\mathrm{rad/s^2}$.

:::dimostrazione
Se toma un polo $O$ en el eje y se proyecta la **segunda ecuación fundamental** sobre el vector unitario $\hat{k}$, que es constante, y se obtiene $\dfrac{dL_z}{dt} = \tau_z^{(e)}$. Por la expresión del momento angular de un sólido rígido en rotación, $L_z = I\omega$, e $I$ es constante porque las distancias de los puntos al eje no cambian, por lo que $\dfrac{dL_z}{dt} = I\,\dfrac{d\omega}{dt} = I\alpha$. Un eje sin rozamiento ejerce fuerzas aplicadas en puntos del eje. Para estas fuerzas, $\vec{r} = z\,\hat{k}$ y $\hat{k} \cdot (z\,\hat{k} \times \vec{F}) = 0$ porque $\hat{k} \times \vec{F}$ es ortogonal a $\hat{k}$. Por tanto, las reacciones del eje tienen momento axial nulo y $\tau_z^{(e)}$ se reduce al momento de las demás fuerzas.
:::
::::

:::esempio{titolo="Bloque suspendido de un disco"}
Un disco homogéneo de masa $M = 3{,}0\,\mathrm{kg}$ y radio $R = 0{,}10\,\mathrm{m}$ gira sin rozamiento alrededor de su eje horizontal. Un hilo inextensible y de masa despreciable, enrollado en el borde, sostiene un bloque de masa $m = 0{,}50\,\mathrm{kg}$. El hilo no desliza sobre el disco, por lo que la aceleración del bloque es igual a la aceleración tangencial del borde, $a = \alpha R$. El segundo principio para el bloque, la ecuación del movimiento de rotación para el disco y la condición sobre el hilo forman el sistema
$$
\begin{cases}
m g - T = m a \\[4pt]
T R = \dfrac{1}{2} M R^2\,\alpha \\[4pt]
a = \alpha R
\end{cases}
$$
De las dos últimas ecuaciones se obtiene $T = \dfrac{1}{2} M a$ y, al sustituir en la primera,
$$
a = \frac{m g}{m + \dfrac{1}{2} M} = \frac{0{,}50 \cdot 9{,}81}{0{,}50 + 1{,}5}\,\mathrm{m/s^2} = 2{,}45\,\mathrm{m/s^2} ,
\qquad
T = \frac{1}{2} M a = 3{,}68\,\mathrm{N} .
$$
La tensión es menor que el peso $m g = 4{,}91\,\mathrm{N}$, por lo que $a < g$.

::grafico{assi=0 uguale=1 poligoni="1,0 0.985,0.174 0.94,0.342 0.866,0.5 0.766,0.643 0.643,0.766 0.5,0.866 0.342,0.94 0.174,0.985 0,1 -0.174,0.985 -0.342,0.94 -0.5,0.866 -0.643,0.766 -0.766,0.643 -0.866,0.5 -0.94,0.342 -0.985,0.174 -1,0 -0.985,-0.174 -0.94,-0.342 -0.866,-0.5 -0.766,-0.643 -0.643,-0.766 -0.5,-0.866 -0.342,-0.94 -0.174,-0.985 0,-1 0.174,-0.985 0.342,-0.94 0.5,-0.866 0.643,-0.766 0.766,-0.643 0.866,-0.5 0.94,-0.342 0.985,-0.174;0.65,-3.1 1.35,-3.1 1.35,-2.3 0.65,-2.3" linee="1,0 1,-2.3;-1.4,1.4 1.4,1.4;0,0 0,1.4" vettori="1,0,1,-0.9,T;1,-2.3,1,-1.4,T;1,-2.7,1,-3.9,mg" punti="0,0,pieno" etichette="-0.35,-0.45,M;1.5,-2.85,m" xmin=-2.8 xmax=3.2 ymin=-4.1 ymax=1.6 titolo="El hilo ejerce la tensión $\vec{T}$ hacia abajo sobre el borde del disco y hacia arriba sobre el bloque"}

:::

:::osservazione{#pendolo-fisico titolo="Péndulo físico"}
Un **péndulo físico** es un sólido rígido que oscila en un plano vertical alrededor de un eje horizontal fijo, sin rozamiento, que no pasa por el centro de masas. Sean $d$ la distancia del centro de masas $C$ al eje, $I_O$ el momento de inercia respecto al eje y $\theta$ el ángulo entre $OC$ y la vertical. El peso, aplicado en $C$, tiene un brazo de palanca $d\sin\theta$ y tiende a hacer que el sólido vuelva a $\theta = 0$, por lo que la ecuación del movimiento de rotación da
$$
I_O\,\frac{d^2\theta}{dt^2} = -M g d\sin\theta .
$$
Para pequeñas oscilaciones, $\sin\theta \approx \theta$, y la ecuación se convierte en la del movimiento armónico de frecuencia angular $\omega_0 = \sqrt{\dfrac{M g d}{I_O}}$, para la cual se remite al tema de las oscilaciones y el movimiento armónico. Para una barra de longitud $L = 1{,}0\,\mathrm{m}$ suspendida de un extremo, $d = \dfrac{L}{2}$ y $I_O = \dfrac{1}{3} M L^2$, por lo que el periodo de las pequeñas oscilaciones es $T_0 = 2\pi\sqrt{\dfrac{2L}{3g}} = 1{,}64\,\mathrm{s}$.

::grafico{assi=0 uguale=1 poligoni="0.104,0.06 2.104,-3.404 1.896,-3.524 -0.104,-0.06" linee="-0.6,0 0.6,0" segmenti="0,0,0,-3.8;0,-1.732,1,-1.732" vettori="1,-1.732,1,-3.332,Mg" punti="0,0,pieno,O;1,-1.732,pieno,C" etichette="0.12,-1.05,θ;0.85,-0.6,d" xmin=-1.6 xmax=3.2 ymin=-4 ymax=0.6 titolo="El peso aplicado en $C$ tiene un brazo $d\sin\theta$ respecto al pivote $O$ y un momento $-M g d\sin\theta$"}

:::

## Energía en los movimientos de rotación

::::teorema{#energia-cinetica-di-rotazione titolo="Energía cinética de rotación"}
La energía cinética de un sólido rígido que gira con velocidad angular $\omega$ alrededor de un eje fijo, respecto al cual tiene momento de inercia $I$, es
$$
K = \frac{1}{2} I\omega^2 .
$$
Un volante de inercia con $I = 4{,}0\,\mathrm{kg\cdot m^2}$ que gira a $100\,\mathrm{rad/s}$ tiene una energía cinética $K = 2{,}0 \cdot 10^4\,\mathrm{J}$.

:::dimostrazione
El punto de masa $m_i$ situado a una distancia $R_i$ del eje tiene una velocidad de módulo $v_i = |\omega| R_i$, por lo que
$$
K = \sum_i \frac{1}{2} m_i v_i^2 = \frac{1}{2} \Big( \sum_i m_i R_i^2 \Big)\,\omega^2 = \frac{1}{2} I\omega^2 .
$$
:::
::::

::::teorema{#lavoro-e-potenza-rotazione titolo="Trabajo y potencia en las rotaciones"}
Sea un sólido rígido que gira alrededor de un eje fijo y sea $\tau_z$ el momento axial de una fuerza aplicada al sólido. Cuando el sólido gira un ángulo $d\theta$, la fuerza realiza el trabajo $dW = \tau_z\,d\theta$, que se denota por $W$ para distinguirlo del momento angular $L$, y su potencia es
$$
P = \tau_z\,\omega .
$$
En una rotación de $\theta_1$ a $\theta_2$ el trabajo es $W = \displaystyle\int_{\theta_1}^{\theta_2} \tau_z\,d\theta$, que para un momento constante vale $\tau_z\,(\theta_2 - \theta_1)$. Si el eje carece de rozamiento, el trabajo de todas las fuerzas aplicadas es igual a la variación de la energía cinética de rotación,
$$
W = \frac{1}{2} I\omega_2^2 - \frac{1}{2} I\omega_1^2 ,
$$
es decir, el teorema de la energía cinética, estudiado en el tema del trabajo y la energía. Un motor que aplica $12\,\mathrm{N\cdot m}$ a un eje que gira a $100\,\mathrm{rad/s}$ suministra una potencia de $1{,}2\,\mathrm{kW}$.

:::dimostrazione
El punto de aplicación de la fuerza, situado a una distancia $R$ del eje, recorre el arco $ds = R\,d\theta$ en la dirección tangente a su circunferencia. Las componentes radial y axial de la fuerza son perpendiculares al desplazamiento y no realizan trabajo, por lo que $dW = F_t\,R\,d\theta$, donde $F_t$ es la componente tangencial, que se toma positiva en el sentido en que aumenta $\theta$. Estas dos mismas componentes tienen momento axial nulo, por lo que $\tau_z = F_t R$ y $dW = \tau_z\,d\theta$. Al dividir por $dt$ se obtiene $P = \tau_z\,\dfrac{d\theta}{dt} = \tau_z\,\omega$. Para la última igualdad se suma sobre todas las fuerzas y se utiliza la ecuación del movimiento de rotación $\tau_z = I\,\dfrac{d\omega}{dt}$,
$$
\tau_z\,d\theta = I\,\frac{d\omega}{dt}\,\omega\,dt = I\omega\,d\omega ,
$$
y al integrar de $\omega_1$ a $\omega_2$ se obtiene $W = \dfrac{1}{2} I\omega_2^2 - \dfrac{1}{2} I\omega_1^2$.
:::
::::

:::richiamo{titolo="Teorema de König"}
La energía cinética de un sistema de puntos de masa total $M$ es la suma de la energía cinética del centro de masas y la energía cinética $K'$ del movimiento relativo al centro de masas, de modo que $K = \dfrac{1}{2} M v_C^2 + K'$. Se remite al tema de sistemas de partículas, cantidad de movimiento y choques.
:::

::::teorema{#energia-cinetica-corpo-rigido titolo="Energía cinética de un sólido rígido"}
Sea un sólido rígido de masa $M$ cuyo centro de masas $C$ tiene velocidad $v_C$ y que gira con velocidad angular $\omega$ alrededor de un eje de dirección fija que pasa por $C$ y respecto al cual tiene momento de inercia $I_C$. Entonces
$$
K = \frac{1}{2} M v_C^2 + \frac{1}{2} I_C\,\omega^2 .
$$
La fórmula se aplica también cuando ningún punto del sólido permanece en reposo, como en la rodadura.

:::dimostrazione
En el sistema de referencia que se traslada con el centro de masas, el eje que pasa por $C$ está fijo y el sólido gira alrededor de él con velocidad angular $\omega$. Por la expresión de la energía cinética de rotación, la energía cinética del movimiento relativo al centro de masas es, por tanto, $K' = \dfrac{1}{2} I_C\,\omega^2$, y del **teorema de König** se deduce la tesis.
:::
::::

::::teorema{#energia-potenziale-corpo-rigido titolo="Energía potencial gravitatoria de un sólido rígido"}
En un campo gravitatorio uniforme, con el eje $z$ vertical dirigido hacia arriba, la energía potencial de un cuerpo de masa $M$ es
$$
U = M g z_C ,
$$
donde $z_C$ es la altura del centro de masas. Una barra de $2{,}0\,\mathrm{kg}$ cuyo centro de masas se eleva $0{,}50\,\mathrm{m}$ aumenta su energía potencial en $2{,}0 \cdot 9{,}81 \cdot 0{,}50\,\mathrm{J} = 9{,}81\,\mathrm{J}$.

:::dimostrazione
Al sumar las energías potenciales de cada uno de los puntos se obtiene $U = \sum_i m_i g z_i = g\sum_i m_i z_i = M g z_C$, porque por definición de centro de masas $\sum_i m_i z_i = M z_C$.
:::
::::

:::osservazione{#conservazione-energia-corpo-rigido titolo="Conservación de la energía mecánica"}
Si las fuerzas que realizan trabajo son conservativas y las ligaduras son ideales, la energía mecánica $K + U$ de un sólido rígido se conserva. Un eje fijo sin rozamiento y el contacto en la rodadura sin deslizamiento son ligaduras ideales porque sus reacciones se aplican en puntos en reposo y, por tanto, no realizan trabajo. La conservación de la energía da entonces la velocidad angular en función de la posición, sin calcular las aceleraciones.
:::

:::esempio{titolo="Barra que cae girando alrededor de un extremo"}
Una barra homogénea de longitud $L = 1{,}2\,\mathrm{m}$, articulada sin rozamiento en un extremo, se suelta desde el reposo en posición horizontal. Cuando pasa por la vertical, el centro de masas ha descendido $\dfrac{L}{2}$, por lo que la conservación de la energía da
$$
M g\,\frac{L}{2} = \frac{1}{2} \cdot \frac{1}{3} M L^2\,\omega^2
\quad\Longrightarrow\quad
\omega = \sqrt{\frac{3g}{L}} = 4{,}95\,\mathrm{rad/s} .
$$
El extremo libre tiene una velocidad $v = \omega L = \sqrt{3gL} = 5{,}94\,\mathrm{m/s}$, mayor que la velocidad $\sqrt{2gL} = 4{,}85\,\mathrm{m/s}$ de una piedra que cae libremente desde la misma altura.
:::

## Conservación del momento angular

::::teorema{#conservazione-momento-angolare titolo="Conservación del momento angular"}
Si el momento resultante de las fuerzas externas respecto a un polo fijo $O$ es nulo, el momento angular $\vec{L}_O$ del sistema es constante. Si solo es nula la componente del momento a lo largo de un eje fijo $z$, se conserva $L_z$. Para un sistema que gira alrededor del eje y cambia su momento de inercia al desplazar unas masas, se obtiene
$$
I_1\,\omega_1 = I_2\,\omega_2 .
$$
Tienen momento axial nulo, por ejemplo, el peso cuando es paralelo al eje y las reacciones de un eje sin rozamiento. De la igualdad $I_1\,\omega_1 = I_2\,\omega_2$ se deduce que un sistema que reduce su momento de inercia gira más deprisa.

:::dimostrazione
Por la **segunda ecuación fundamental**, $\dfrac{d\vec{L}_O}{dt} = \vec{\tau}_O^{(e)}$. Si $\vec{\tau}_O^{(e)} = \vec{0}$ en todo instante, la derivada de $\vec{L}_O$ es nula y, por tanto, $\vec{L}_O$ es constante. Si solo es nula $\tau_z^{(e)}$, al proyectar sobre el vector unitario constante $\hat{k}$ se obtiene $\dfrac{dL_z}{dt} = 0$, por lo que $L_z$ es constante. Para un sistema que en todo instante gira rígidamente alrededor del eje se cumple $L_z = I\omega$, como en el caso del momento angular de un sólido rígido en rotación, y de la constancia de $L_z$ se deduce $I_1\omega_1 = I_2\omega_2$.
:::
::::

:::esempio{titolo="Patinadora que recoge los brazos"}
Una patinadora gira sobre sí misma con $\omega_1 = 2{,}0\,\mathrm{rad/s}$ y momento de inercia $I_1 = 3{,}0\,\mathrm{kg\cdot m^2}$ respecto al eje vertical. Al recoger los brazos reduce el momento de inercia a $I_2 = 1{,}2\,\mathrm{kg\cdot m^2}$. El rozamiento de los patines es despreciable y el peso y la reacción del hielo son paralelos al eje, por lo que su momento axial es nulo y se conserva $L_z$,
$$
\omega_2 = \frac{I_1}{I_2}\,\omega_1 = \frac{3{,}0}{1{,}2} \cdot 2{,}0\,\mathrm{rad/s} = 5{,}0\,\mathrm{rad/s} .
$$
La energía cinética pasa de $\dfrac{1}{2} I_1\omega_1^2 = 6{,}0\,\mathrm{J}$ a $\dfrac{1}{2} I_2\omega_2^2 = 15\,\mathrm{J}$. El aumento de $9{,}0\,\mathrm{J}$ es el trabajo de los músculos de los brazos, que ejercen fuerzas internas. Su momento total es nulo, por lo que dejan inalterado $L_z$, mientras que su trabajo cambia la energía cinética.
:::

:::osservazione{#urti-con-asse-fisso titolo="Choques con un cuerpo ligado a un eje"}
Cuando un proyectil choca con un sólido rígido articulado, el eje ejerce una reacción impulsiva, es decir, una fuerza muy intensa durante un tiempo muy breve, que cambia la cantidad de movimiento del sistema. Por tanto, la cantidad de movimiento *no* se conserva. Sin embargo, la reacción se aplica en el eje y tiene momento axial nulo, mientras que el peso tiene un momento finito y en el breve intervalo del choque produce una variación despreciable. Por tanto, se conserva el momento angular respecto al eje. Para un proyectil de masa $m$ y velocidad $v_0$ perpendicular al eje, con recta de acción a una distancia $d$ del eje, que se incrusta en un cuerpo en reposo de momento de inercia $I_O$,
$$
m v_0 d = \left( I_O + m d^2 \right) \omega .
$$
El choque es inelástico, por lo que la energía cinética no se conserva durante el choque. El movimiento posterior se estudia mediante la conservación de la energía mecánica.
:::

## Rodadura pura

:::definizione{#rotolamento-puro titolo="Rodadura pura"}
Un cuerpo de sección circular de radio $R$ (rueda, cilindro, esfera) que se mueve sobre una superficie en reposo está en **rodadura pura**, o rueda sin deslizar, si el punto del cuerpo en contacto con la superficie tiene velocidad nula en todo instante. La velocidad de un punto es la suma de la velocidad $\vec{v}_C$ del centro y la velocidad $\vec{\omega} \times \vec{r}\,'$ debida a la rotación alrededor del centro. En el punto de contacto las dos velocidades tienen sentidos opuestos, por lo que la condición equivale a
$$
v_C = \omega R ,
\qquad
a_C = \alpha R ,
$$
donde la segunda igualdad se obtiene al derivar la primera. El punto más alto tiene velocidad $2 v_C$ y en todo instante el cuerpo gira alrededor del punto de contacto $P$, con una velocidad de cada punto proporcional a su distancia a $P$. En una vuelta el centro avanza $2\pi R$.

::grafico{assi=0 uguale=1 poligoni="4,1 3.985,1.174 3.94,1.342 3.866,1.5 3.766,1.643 3.643,1.766 3.5,1.866 3.342,1.94 3.174,1.985 3,2 2.826,1.985 2.658,1.94 2.5,1.866 2.357,1.766 2.234,1.643 2.134,1.5 2.06,1.342 2.015,1.174 2,1 2.015,0.826 2.06,0.658 2.134,0.5 2.234,0.357 2.357,0.234 2.5,0.134 2.658,0.06 2.826,0.015 3,0 3.174,0.015 3.342,0.06 3.5,0.134 3.643,0.234 3.766,0.357 3.866,0.5 3.94,0.658 3.985,0.826" linee="-0.3,0 6,0" vettori="3,1,4.2,1,v;3,2,5.4,2,2v;2,1,3.2,2.2" segmenti="3,0,3,2;3,0,5.4,2;3,0,2,1" punti="3,0,pieno,P;3,1,pieno,C" xmin=-0.5 xmax=6 ymin=-0.6 ymax=2.8 titolo="En la rodadura pura el punto de contacto $P$ está en reposo, el centro tiene velocidad $v_C = \omega R$ y el punto más alto $2 v_C$"}

:::

::::teorema{#energia-cinetica-rotolamento titolo="Energía cinética en la rodadura pura"}
Sea un cuerpo de masa $M$ y radio $R$, con momento de inercia $I_C$ respecto al eje que pasa por el centro, que rueda sin deslizar con velocidad del centro $v_C$. Entonces
$$
K = \frac{1}{2}\left( M + \frac{I_C}{R^2} \right) v_C^2 .
$$
Para un cilindro macizo, $K = \dfrac{3}{4} M v_C^2$, para una esfera maciza, $K = \dfrac{7}{10} M v_C^2$, y para un aro, $K = M v_C^2$, por lo que, a igualdad de masa y velocidad, tiene más energía el cuerpo cuya masa está más alejada del eje.

:::dimostrazione
Por la expresión de la **energía cinética de un sólido rígido**, $K = \dfrac{1}{2} M v_C^2 + \dfrac{1}{2} I_C\,\omega^2$, y en la rodadura pura $\omega = \dfrac{v_C}{R}$. Al sustituir se obtiene la tesis. El mismo resultado se deduce al considerar el movimiento como una rotación alrededor del punto de contacto $P$, con momento de inercia $I_P = I_C + M R^2$ por el **teorema de Steiner**,
$$
K = \frac{1}{2} I_P\,\omega^2 = \frac{1}{2}\left( I_C + M R^2 \right) \frac{v_C^2}{R^2} .
$$
:::
::::

::::teorema{#rotolamento-piano-inclinato titolo="Rodadura por un plano inclinado"}
Un cuerpo de masa $M$ y radio $R$, con momento de inercia $I_C = k M R^2$ respecto al eje que pasa por el centro, rueda sin deslizar por un plano inclinado un ángulo $\beta$, que se denota por $\beta$ porque en este tema $\alpha$ es la aceleración angular. Entonces la aceleración del centro y la fuerza de rozamiento estático valen
$$
a_C = \frac{g\sin\beta}{1 + k} ,
\qquad
f = \frac{k}{1 + k}\,M g\sin\beta ,
$$
y la rodadura pura solo es posible si el coeficiente de rozamiento estático satisface $\mu_s \geq \dfrac{k}{1 + k}\tan\beta$. El coeficiente $k$ vale $\dfrac{2}{5}$ para la esfera maciza, $\dfrac{1}{2}$ para el cilindro macizo y $1$ para el aro, por lo que las aceleraciones son $\dfrac{5}{7} g\sin\beta$, $\dfrac{2}{3} g\sin\beta$ y $\dfrac{1}{2} g\sin\beta$. Son menores que la aceleración $g\sin\beta$ de un bloque que se desliza sin rozamiento y no dependen de la masa ni del radio, por lo que en el mismo plano la esfera llega antes que el cilindro y el cilindro antes que el aro.

::grafico{assi=0 uguale=1 poligoni="0,0 5.196,0 0,3;3.5,2.711 3.485,2.885 3.44,3.053 3.366,3.211 3.266,3.354 3.143,3.477 3,3.577 2.842,3.651 2.674,3.696 2.5,3.711 2.326,3.696 2.158,3.651 2,3.577 1.857,3.477 1.734,3.354 1.634,3.211 1.56,3.053 1.515,2.885 1.5,2.711 1.515,2.537 1.56,2.369 1.634,2.211 1.734,2.068 1.857,1.945 2,1.845 2.158,1.771 2.326,1.726 2.5,1.711 2.674,1.726 2.842,1.771 3,1.845 3.143,1.945 3.266,2.068 3.366,2.211 3.44,2.369 3.485,2.537" vettori="2.5,2.711,2.5,0.711,Mg;2,1.845,2.425,2.581,N;2,1.845,1.567,2.095,f" punti="2.5,2.711,pieno,C" riferimento="4.2,3.2,-30,1.0,x,y" etichette="4.25,0.12,β" xmin=-0.5 xmax=5.8 ymin=-0.5 ymax=4.3 titolo="Sobre el cuerpo que rueda actúan el peso en $C$, la reacción normal $\vec{N}$ y el rozamiento estático $\vec{f}$ en el punto de contacto"}

:::dimostrazione
Se orienta el eje $x$ a lo largo del plano hacia abajo. Sobre el cuerpo actúan el peso $M\vec{g}$, aplicado en $C$, y, en el punto de contacto, la reacción normal $\vec{N}$ y el rozamiento estático $\vec{f}$, que se supone dirigido hacia arriba a lo largo del plano. La primera ecuación fundamental a lo largo del plano, la segunda ecuación fundamental respecto al centro de masas, con el sentido de rotación correspondiente al descenso, y la condición de rodadura forman el sistema
$$
\begin{cases}
M g\sin\beta - f = M a_C \\[4pt]
f R = k M R^2\,\alpha \\[4pt]
a_C = \alpha R
\end{cases}
$$
El peso y la normal no aparecen en la segunda ecuación porque el peso se aplica en $C$ y la recta de acción de la normal pasa por $C$. De la segunda y la tercera ecuaciones se obtiene $f = k M a_C$ y, al sustituir en la primera, $M g\sin\beta = (1 + k) M a_C$, de donde se deducen $a_C$ y $f$. Puesto que $f > 0$, el sentido supuesto es el correcto. En la dirección perpendicular al plano la aceleración es nula, por lo que $N = M g\cos\beta$. El rozamiento estático satisface $f \leq \mu_s N$, es decir, $\dfrac{k}{1 + k}\,M g\sin\beta \leq \mu_s M g\cos\beta$, que equivale a la condición sobre $\mu_s$.
:::
::::

:::osservazione{#attrito-nel-rotolamento titolo="Rozamiento y energía en la rodadura"}
En la rodadura pura la fuerza de rozamiento es estática y actúa sobre el punto de contacto, que tiene velocidad nula. Su potencia $\vec{f} \cdot \vec{v}_P$ es, por tanto, nula y el rozamiento *no* realiza trabajo. Por tanto, la energía mecánica se conserva y para un cuerpo que parte del reposo y desciende un desnivel $h$
$$
M g h = \frac{1}{2}\left( M + \frac{I_C}{R^2} \right) v_C^2
\quad\Longrightarrow\quad
v_C = \sqrt{\frac{2 g h}{1 + k}} .
$$
El rozamiento es, sin embargo, necesario porque su momento respecto al centro hace que aumente la velocidad angular. En un plano liso un cuerpo que partiese del reposo se deslizaría sin girar, con $v_C = \sqrt{2 g h}$.
:::

## Equilibrio estático del sólido rígido

::::teorema{#condizioni-di-equilibrio titolo="Condiciones de equilibrio del sólido rígido"}
Un sólido rígido inicialmente en reposo permanece en reposo si y solo si la resultante de las fuerzas externas y su momento resultante respecto a un polo $O$ son nulos,
$$
\begin{cases}
\vec{R}^{(e)} = \vec{0} \\[4pt]
\vec{\tau}_O^{(e)} = \vec{0}
\end{cases}
$$
Con todas las fuerzas en un plano $xy$, el sistema se reduce a tres ecuaciones escalares, $R_x = 0$, $R_y = 0$ y $\tau_z = 0$, que determinan a lo sumo tres incógnitas, por ejemplo, las reacciones de las ligaduras. La segunda condición impide que el sólido empiece a girar. Por ejemplo, dos fuerzas opuestas con rectas de acción distintas tienen resultante nula, pero forman un **par de fuerzas** de momento no nulo.

:::dimostrazione
Si el sólido permanece en reposo, la cantidad de movimiento y el momento angular son nulos en todo instante y también lo son sus derivadas. Por las dos ecuaciones fundamentales, $\vec{R}^{(e)} = M\vec{a}_C = \vec{0}$ y $\vec{\tau}_O^{(e)} = \dfrac{d\vec{L}_O}{dt} = \vec{0}$. Recíprocamente, supongamos que se cumplen las dos condiciones. Por la primera ecuación fundamental, el centro de masas, inicialmente en reposo, permanece en reposo. El momento respecto al centro de masas es $\vec{\tau}_C^{(e)} = \vec{\tau}_O^{(e)} + \overrightarrow{CO} \times \vec{R}^{(e)} = \vec{0}$, por lo que, por la segunda ecuación fundamental respecto al centro de masas, el momento angular, inicialmente nulo, sigue siendo nulo. Para un sólido rígido el momento angular respecto al centro de masas solo es nulo si el sólido no gira, por lo que el sólido permanece en reposo.
:::
::::

:::osservazione{#scelta-del-polo titolo="Elección del polo"}
Si la resultante de las fuerzas es nula, el momento resultante es el mismo respecto a cualquier polo. En efecto, al pasar del polo $O$ al polo $O'$,
$$
\vec{\tau}_{O'} = \sum_i \big( \overrightarrow{O'O} + \overrightarrow{OP_i} \big) \times \vec{F}_i = \overrightarrow{O'O} \times \vec{R} + \vec{\tau}_O ,
$$
y el primer sumando es nulo cuando $\vec{R} = \vec{0}$. En los ejercicios de estática se elige, por tanto, como polo el punto de aplicación de una fuerza desconocida, porque el momento de esa fuerza es nulo y la ecuación de los momentos contiene una incógnita menos.
:::

:::definizione{#leva titolo="Palanca"}
Una **palanca** es un sólido rígido, por lo general una barra, que puede girar libremente alrededor de un punto fijo llamado fulcro y sobre el que actúan una fuerza resistente $\vec{F}_1$ y una fuerza motriz $\vec{F}_2$ con brazos $b_1$ y $b_2$ respecto al fulcro. Si se desprecia el peso de la palanca, del equilibrio de los momentos respecto al fulcro se obtiene la **ley de la palanca**
$$
F_2\,b_2 = F_1\,b_1 ,
$$
mientras que la reacción del fulcro equilibra la resultante. Para levantar una roca que ejerce una fuerza de $600\,\mathrm{N}$ sobre una palanca con un brazo resistente de $0{,}30\,\mathrm{m}$ y un brazo motor de $0{,}90\,\mathrm{m}$ basta una fuerza de $200\,\mathrm{N}$.

::grafico{assi=0 uguale=1 poligoni="-1.2,1.5 3.2,1.5 3.2,1.7 -1.2,1.7;-0.45,0 0.45,0 0,1.5" linee="-1,0 1,0" vettori="-1,3.4,-1,1.72,F₁;3,2.28,3,1.72,F₂" segmenti="-1,1.5,-1,1.1;3,1.5,3,1.1;-1,1.1,0,1.1;0,1.1,3,1.1" etichette="-0.65,0.75,b₁;1.4,0.75,b₂" xmin=-1.8 xmax=3.8 ymin=-0.4 ymax=3.6 titolo="Palanca con el fulcro entre las dos fuerzas. Con $b_2 = 3 b_1$, la fuerza motriz es un tercio de la fuerza resistente"}

:::

:::esempio{titolo="Escalera apoyada en una pared"}
Una escalera homogénea de masa $m$ y longitud $\ell$ está apoyada en una pared vertical lisa y forma un ángulo $\theta$ con el suelo, cuyo coeficiente de rozamiento estático es $\mu_s$. Sobre la escalera actúan el peso, aplicado en el punto medio, la reacción normal $N$ y el rozamiento $f$ del suelo en el pie $A$, y la reacción $N_p$ de la pared, horizontal porque la pared es lisa. Con el eje $x$ horizontal, el eje $y$ vertical y los momentos calculados respecto a $A$, las condiciones de equilibrio son
$$
\begin{cases}
N_p - f = 0 \\[4pt]
N - m g = 0 \\[4pt]
m g\,\dfrac{\ell}{2}\cos\theta - N_p\,\ell\sin\theta = 0
\end{cases}
$$
por lo que $N = m g$ y $f = N_p = \dfrac{m g}{2\tan\theta}$. La escalera permanece en reposo si $f \leq \mu_s N$, es decir, si $\tan\theta \geq \dfrac{1}{2\mu_s}$, por lo que cuanto menor es el ángulo $\theta$, mayor rozamiento se necesita. Para $\theta = 60^\circ$ se requiere $\mu_s \geq 0{,}29$.

::grafico{assi=0 uguale=1 poligoni="2.5,0 2.673,0.1 0.173,4.43 0,4.33" linee="0,5 0,0 5,0" vettori="1.25,2.165,1.25,0.165,mg;2.5,0,2.5,2,N;2.5,0,1.923,0,f;0,4.33,0.577,4.33,Nₚ" punti="2.5,0,pieno,A;1.25,2.165,pieno" etichette="1.85,0.32,θ" xmin=-0.6 xmax=5.2 ymin=-0.6 ymax=5 titolo="Fuerzas sobre la escalera apoyada en una pared lisa. El peso en el punto medio, $\vec{N}$ y $\vec{f}$ en el pie $A$ y $\vec{N}_p$ horizontal en la parte superior"}

:::
