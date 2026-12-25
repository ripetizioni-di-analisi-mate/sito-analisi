---
titolo: "Geometría de masas, centros de masas y tensor de inercia"
sommario: "Determinación del centro de masas de un sistema material y construcción del tensor de inercia mediante el teorema de Huygens–Steiner. Ejes principales y momentos de inercia de los cuerpos homogéneos más habituales."
---

## Sistemas materiales y densidad

:::definizione{#sistema-materiale titolo="Sistema material y densidad"}
Un **sistema material** es un conjunto de puntos que llevan masa. Se distinguen dos modelos.

Un **sistema discreto** consta de $N$ puntos $P_1, \dots, P_N$ de masas $m_1, \dots, m_N$; la masa total es
$$
M = \sum_{i=1}^{N} m_i .
$$
Un **sistema continuo** ocupa una región $\mathcal{C}$ de espacio, de una superficie o de una curva, y su masa se distribuye con una **densidad**: la densidad lineal $\lambda$ para una barra o un alambre, la densidad superficial $\sigma$ para una placa, la densidad de volumen $\rho$ para un cuerpo tridimensional. El elemento de masa se escribe $dm = \lambda\,ds$, $dm = \sigma\,dA$ o $dm = \rho\,dV$, y la masa total es
$$
M = \int_{\mathcal{C}} dm .
$$
El sistema es **homogéneo** cuando la densidad es constante, y en ese caso la densidad se obtiene de la masa y de la medida de la región ocupada: para una placa de área $A$ se tiene $\sigma = \dfrac{M}{A}$.

Cada suma escrita para sistemas discretos se convierte en la integral correspondiente reemplazando $m_i$ por $dm$ y el símbolo de suma con el símbolo integral, por tanto, en lo que sigue cada cantidad se define en ambas formas.
:::

## Centro de masas

:::definizione{#centro-di-massa titolo="Centro de masas"}
El **centro de masa**, también llamado **centroide**, es el punto $G$ definido por
$$
G - O = \frac{1}{M} \sum_{i=1}^{N} m_i\,(P_i - O)
\qquad \text{o} \qquad
G - O = \frac{1}{M} \int_{\mathcal{C}} (P - O)\,dm ,
$$
donde $O$ es un punto elegido como origen. La posición de $G$ no depende de $O$: si se elige otro punto $O'$, de la relación $P_i - O' = (P_i - O) + (O - O')$ se deduce que
$$
\frac{1}{M} \sum_i m_i\,(P_i - O') = (G - O) + (O - O') = G - O' ,
$$
Por tanto, la definición localiza el mismo punto $G$. En el marco $(O; x, y, z)$ las coordenadas de $G$ son
$$
x_G = \frac{1}{M} \sum_i m_i\,x_i ,
\qquad
y_G = \frac{1}{M} \sum_i m_i\,y_i ,
\qquad
z_G = \frac{1}{M} \sum_i m_i\,z_i .
$$
El centro de masa es el punto en el que se piensa que la masa se concentra cuando se estudia el movimiento traslacional del sistema, porque la primera ecuación cardinal de la dinámica relaciona la resultante de las fuerzas externas con su aceleración. Tres puntos de masas $m$, $m$ y $2m$ colocados en $(0, 0)$, $(4\ell, 0)$ y $(2\ell, 3\ell)$ tienen masa total $4m$ y centro de masa
$$
x_G = \frac{m \cdot 0 + m \cdot 4\ell + 2m \cdot 2\ell}{4m} = 2\ell ,
\qquad
y_G = \frac{2m \cdot 3\ell}{4m} = \frac{3}{2}\,\ell .
$$

::struttura{punti="0,0,P_1;4,0,P_2;2,3,P_3;2,1.5,G,baricentro" etichette="-0.55,0.35,m;4.3,0.35,m;1.65,3.4,2m" tratteggi="0,0 4,0;4,0 2,3;2,3 0,0" frecce="-1,0,5.2,0,x;0,-0.8,0,4,y" riferimento=0 titolo="Tres puntos materiales de masas $m$, $m$ y $2m$ y su centro de masa $G = \left(2\ell,\ \dfrac{3}{2}\ell\right)$"}

:::

::::teorema{#additivita titolo="Centro de masas de un sistema compuesto"}
Dividamos el sistema en dos partes separadas, de masas $M_1$ y $M_2$ y centros de masas $G_1$ y $G_2$. Entonces el centro de masa del todo satisface
$$
G - O = \frac{M_1\,(G_1 - O) + M_2\,(G_2 - O)}{M_1 + M_2} ,
$$
es decir, se obtiene tratando las dos partes como dos puntos materiales colocados en sus respectivos centros de masa. En particular $G$ pertenece al segmento $G_1 G_2$ y lo divide en partes inversamente proporcionales a las masas. La propiedad se extiende a cualquier número finito de partes, por tanto, el centro de masa de un soporte de barras, de una placa compuesta o de un cuerpo con un orificio se calcula sin integrar, una vez que se conocen los centros de masas de las piezas elementales. Dos barras homogéneas soldadas en ángulo recto, la primera de $O$ a $A = (2\ell, 0)$ y de masa $2m$ y la segunda de $A$ a $B = (2\ell, \ell)$ y de masa $m$, tienen centros de masas parciales $G_1 = (\ell, 0)$ y $G_2 = \left(2\ell, \dfrac{\ell}{2}\right)$, por lo que
$$
x_G = \frac{2m \cdot \ell + m \cdot 2\ell}{3m} = \frac{4}{3}\,\ell ,
\qquad
y_G = \frac{m \cdot \dfrac{\ell}{2}}{3m} = \frac{\ell}{6} .
$$

::struttura{nodi="O,0,0;A,2,0;B,2,1" aste="O-A;A-B" punti="1,0,G_1;2,0.5,G_2;1.333,0.167,G,baricentro" tratteggi="1,0 2,0.5" quote="O,A,2ℓ,-0.6;A,B,ℓ,0.75" riferimento=0 titolo="El centro de masa del apoyo se encuentra en el tramo $G_1 G_2$, más cerca de $G_1$ porque la barra $OA$ tiene la masa más grande"}

:::dimostrazione
Que $\mathcal{C}_1$ y $\mathcal{C}_2$ sean las dos partes. Dado que las partes son disjuntas, la suma sobre todo el sistema se divide en la suma sobre la primera parte más la suma sobre la segunda:
$$
\begin{aligned}
(M_1 + M_2)\,(G - O) &= \sum_{P_i \in \mathcal{C}_1} m_i\,(P_i - O) + \sum_{P_i \in \mathcal{C}_2} m_i\,(P_i - O) \\[6pt]
&= M_1\,(G_1 - O) + M_2\,(G_2 - O) ,
\end{aligned}
$$
donde el último paso aplica la definición de centro de masa a cada parte. La división por $M_1 + M_2$ da la fórmula. Al elegir entonces $O = G_1$ se obtiene $G - G_1 = \dfrac{M_2}{M_1 + M_2}\,(G_2 - G_1)$, por tanto, $G$ se encuentra en el segmento $G_1 G_2$ y su distancia desde $G_1$ es a la longitud del segmento como $M_2$ es a la masa total.
:::
::::

::::teorema{#simmetria-materiale titolo="Simetría material y centro de masas"}
Un plano $\pi$ es un **plano de simetría material** del sistema cuando la reflexión con respecto a $\pi$ mapea el sistema sobre sí mismo conservando las masas, es decir, cuando a cada punto de masa $m$ corresponde el punto reflejado con la misma masa y, en el caso continuo, la densidad toma valores iguales en los puntos reflejados. Si $\pi$ es un plano de simetría material, entonces $G \in \pi$. Por consiguiente, si el sistema admite dos planos de simetría material, $G$ se encuentra en su línea de intersección, y si admite tres planos que no pertenecen a un mismo lápiz, $G$ es su punto común. La simetría es la herramienta más rápida para localizar el centro de masa de los cuerpos estándar: el centro de masa de una placa rectangular homogénea es el centro del rectángulo, el de un disco o esfera homogénea es el centro geométrico.

:::dimostrazione
Elegir el cuadro con el origen $O$ en $\pi$ y con el plano $\pi$ coincidente con el plano $Oxy$, y, por tanto, que la reflexión cambie el signo de la tercera coordenada. Los puntos del sistema se agrupan en pares reflejados $(x_i, y_i, z_i)$ y $(x_i, y_i, -z_i)$ de igual masa, mientras que los puntos que pueden pertenecer a $\pi$ tienen $z_i = 0$. En la suma $\sum_i m_i z_i$ los dos términos de cada par son opuestos y los términos de los puntos de $\pi$ se anulan, por tanto, $\sum_i m_i z_i = 0$ y, por tanto, $z_G = 0$, es decir, $G \in \pi$.
:::
::::

## Centros de masas de barras, placas, arcos y sólidos de revolución

Las simetrías son suficientes para los cuerpos más regulares; para el triángulo, el semidisco, el sector circular y los sólidos de revolución, el centro de masa se calcula por integración.

:::richiamo{titolo="Integrales dobles y triples"}
Para una función continua $f$ en una región medible $D$ del plano, la integral doble $\displaystyle\int_D f\,dA$ se calcula mediante tiras con las fórmulas de reducción, y en coordenadas polares con $dA = r\,dr\,d\vartheta$. Para una región $E$ de espacio, la integral triple se calcula mediante cortes o en coordenadas cilíndricas y esféricas, con $dV = r\,dr\,d\vartheta\,dz$ y $dV = r^2 \sin\vartheta\,dr\,d\vartheta\,d\varphi$. Vea los temas sobre múltiples integrales en Análisis Matemático 2.
:::

::::teorema{#baricentri-lamine titolo="Centros de masas de placas y arcos estándar"}
Para cuerpos homogéneos se mantienen los siguientes resultados.

- Vara de longitud $\ell$: el centro de masa es el punto medio.
- Placa triangular: el centro de masa es la intersección de las medianas, que está a una distancia de cada lado igual a un tercio de la altura correspondiente. Para el triángulo con vértices $(0,0)$, $(b, 0)$ y $(0, h)$ se obtiene $G = \left(\dfrac{b}{3},\ \dfrac{h}{3}\right)$.
- Sector circular de radio $R$ y semiángulo $\alpha$, con la bisectriz en el eje $x$ y el vértice en el origen: $x_G = \dfrac{2R\sin\alpha}{3\alpha}$. Para $\alpha = \dfrac{\pi}{2}$ se obtiene el semidisco, con $x_G = \dfrac{4R}{3\pi}$.
- Arco circular de radio $R$ y semiángulo $\alpha$, en la misma posición: $x_G = \dfrac{R\sin\alpha}{\alpha}$. Para el caso de la media circunferencia $x_G = \dfrac{2R}{\pi}$.

Estos cuatro resultados son los bloques de construcción con los que las placas compuestas y los marcos de barras que aparecen en los ejercicios se manejan por adición.

::struttura{poligoni="0,0 3,0 0,4.5" punti="1,1.5,G,baricentro" linee="0,3 1,3" tratteggi="0,1.5 3.6,1.5" etichette="1.3,3.15,b(y);3.75,1.75,y_G" quote="0 0,3 0,b,0.75;0 4.5,0 0,h,0.9" frecce="-0.8,0,4.4,0,x;0,-0.8,0,5.4,y" riferimento=0 titolo="La tira en la altura $y$ tiene una anchura $b(y) = b\left(1 - \dfrac{y}{h}\right)$, por lo tanto, el centro de masas del triángulo está a una distancia $\dfrac{h}{3}$ de la base"}

:::dimostrazione
Para la barra, la simetría del material con respecto al plano ortogonal a la barra en su punto medio da el resultado de una vez.

Para el triángulo con vértices $(0,0)$, $(b,0)$ y $(0,h)$ se integra por tiras horizontales. La tira en la altura $y$ tiene anchura $b(y) = b\left(1 - \dfrac{y}{h}\right)$ y área $b(y)\,dy$, y su centro de masa tiene ordenada $y$, por tanto, con $A = \dfrac{bh}{2}$ y densidad constante $\sigma$.
$$
y_G = \frac{1}{A} \int_0^h y\,b\left(1 - \frac{y}{h}\right) dy = \frac{2}{bh} \cdot b\left(\frac{h^2}{2} - \frac{h^2}{3}\right) = \frac{h}{3} .
$$
Intercambiando los papeles de los ejes se obtiene $x_G = \dfrac{b}{3}$. Dado que las dos distancias desde las patas son un tercio de las alturas respectivas, $G$ es el punto donde se encuentran las medianas, y esta descripción no depende del marco elegido.

Para el sector circular se utilizan coordenadas polares. El área es $A = \alpha R^2$ y
$$
x_G = \frac{1}{\alpha R^2} \int_{-\alpha}^{\alpha} \int_0^R r\cos\vartheta \cdot r\,dr\,d\vartheta = \frac{1}{\alpha R^2} \cdot \frac{R^3}{3} \cdot 2\sin\alpha = \frac{2R\sin\alpha}{3\alpha} .
$$
La ordenada se anula porque la bisectriz es un eje de simetría material.

Para el arco circular la longitud es $L = 2\alpha R$ y el elemento de línea es $ds = R\,d\vartheta$, por tanto
$$
x_G = \frac{1}{2\alpha R} \int_{-\alpha}^{\alpha} R\cos\vartheta \cdot R\,d\vartheta = \frac{R\sin\alpha}{\alpha} .
$$
:::
::::

::::teorema{#baricentri-solidi titolo="Centros de masas de sólidos de revolución"}
Para los sólidos homogéneos de revolución, el centro de masa se encuentra en el eje de revolución, porque cada plano que contiene el eje es un plano de simetría material. Con respecto a la base, y con el eje de revolución como eje $z$, se mantienen los siguientes valores.

- Cono circular recto sólido de altura $h$: $z_G = \dfrac{h}{4}$ desde la base, en el segmento que une el centro de la base al vértice.
- Semiesfera sólida de radio $R$: $z_G = \dfrac{3R}{8}$ desde el centro del círculo base.
- Superficie semiesférica de radio $R$: $z_G = \dfrac{R}{2}$.

:::dimostrazione
Para el cono con la base en el plano $z = 0$ y el vértice en $z = h$, la rebanada a la altura $z$ es un disco de radio $R\left(1 - \dfrac{z}{h}\right)$, por tanto, con $V = \dfrac{\pi R^2 h}{3}$.
$$
z_G = \frac{3}{\pi R^2 h} \int_0^h \pi R^2 \left(1 - \frac{z}{h}\right)^2 z\,dz = \frac{3}{h} \cdot \frac{h^2}{12} = \frac{h}{4} .
$$
Para la semiesfera sólida se usan $z \ge 0$ coordenadas esféricas, con $V = \dfrac{2\pi R^3}{3}$:
$$
z_G = \frac{3}{2\pi R^3} \int_0^{2\pi} \int_0^{\frac{\pi}{2}} \int_0^R r\cos\vartheta \cdot r^2 \sin\vartheta\,dr\,d\vartheta\,d\varphi = \frac{3}{2\pi R^3} \cdot 2\pi \cdot \frac{R^4}{4} \cdot \frac{1}{2} = \frac{3R}{8} .
$$
Para la superficie semiesférica el elemento de área es $dA = R^2 \sin\vartheta\,d\vartheta\,d\varphi$ y el área total es $2\pi R^2$, por tanto un cálculo análogo da $z_G = \dfrac{R}{2}$.
:::
::::

## Momentos de inercia, radio de giro y productos de inercia

El centro de masa agota la descripción del sistema siempre que el movimiento sea traslacional. En cuanto el sistema gira, también importa *cómo* se distribuye la masa respecto al eje de rotación. La magnitud que mide esta distribución es el momento de inercia.

:::definizione{#momento-di-inerzia titolo="Momento de inercia alrededor de un eje y radio de giro"}
Sea $a$ una línea en el espacio y sea $d_i$ la distancia del punto $P_i$ desde $a$. El **momento de inercia** del sistema alrededor del eje $a$ es
$$
I_a = \sum_{i=1}^{N} m_i\,d_i^2
\qquad \text{o} \qquad
I_a = \int_{\mathcal{C}} d^2\,dm ,
$$
y se mide en $\mathrm{kg\,m^2}$. El **radio de giro** respecto a $a$ es la longitud $\rho_a$ definida por
$$
I_a = M\,\rho_a^2 ,
\qquad\text{es decir}\qquad
\rho_a = \sqrt{\frac{I_a}{M}} ,
$$
y representa la distancia desde el eje en el que toda la masa debe colocarse para tener el mismo momento de inercia. Está escrito con el subíndice del eje para distinguirlo de la densidad de volumen.

El momento de inercia aparece en la energía cinética y en el momento angular de un cuerpo giratorio, por tanto, dos cuerpos de igual masa pero con masa distribuida responden de manera diferente al mismo par aplicado. Un anillo homogéneo de masa $m$ y radio $R$ tiene todos sus puntos a una distancia $R$ desde el eje ortogonal a su plano a través del centro, por tanto, $I = mR^2$ y $\rho = R$; un disco homogéneo de igual masa y radio tiene en su lugar $I = \dfrac{1}{2}\,mR^2$, porque parte de la masa se encuentra más cerca del eje.

::struttura{poligoni="1.2,0.4 4.4,0.2 5.2,2.6 3.4,4.2 1.5,3.4" punti="3.4,2.1,P,pieno;3.4,0,H" frecce="0,0,6,0,a" tratteggi="3.4,2.1 3.4,0" etichette="3.6,1.05,d" riferimento=0 titolo="En el momento de inercia alrededor del eje $a$, cada elemento de masa se pondera por el cuadrado de su distancia $d$ desde $a$, medida a lo largo de la perpendicular $PH$"}

:::

:::definizione{#prodotti-di-inerzia titolo="Productos de inercia y momento de inercia alrededor de un punto"}
En el bastidor $(O; x, y, z)$ los tres **momentos axiales de inercia** alrededor de los ejes de coordenadas son
$$
I_{xx} = \int (y^2 + z^2)\,dm ,
\qquad
I_{yy} = \int (x^2 + z^2)\,dm ,
\qquad
I_{zz} = \int (x^2 + y^2)\,dm ,
$$
porque la distancia de un punto desde el eje $x$ es $\sqrt{y^2 + z^2}$, y de manera similar para los otros dos ejes. Los tres **productos de inercia** son
$$
I_{xy} = \int xy\,dm ,
\qquad
I_{xz} = \int xz\,dm ,
\qquad
I_{yz} = \int yz\,dm .
$$
Esta es la convención adoptada en todo el tema, y con ella los productos de inercia aparecen en el tensor con un signo menos. Los productos de inercia pueden ser positivos, negativos o cero, a diferencia de los momentos axiales, que siempre son positivos para un sistema no contenido completamente en el eje.

El **momento de inercia respecto al punto** $O$, también llamado momento polar de inercia, es
$$
I_O = \int |P - O|^2\,dm = \int (x^2 + y^2 + z^2)\,dm ,
$$
y sumando las tres expresiones de los momentos axiales se obtiene $I_{xx} + I_{yy} + I_{zz} = 2\,I_O$. La igualdad sirve como una rápida comprobación de los cálculos, ya que se refiere a tres cantidades calculadas por separado.
:::

## El tensor de inercia

:::definizione{#tensore-di-inerzia titolo="Tensor de inercia"}
El **tensor de inercia** con respecto al polo $O$ es el operador lineal $\mathbb{I}_O$ cuya matriz en la base $\hat{\imath}$, $\hat{\jmath}$, $\hat{k}$ es
$$
\mathbb{I}_O =
\begin{pmatrix}
I_{xx} & -I_{xy} & -I_{xz} \\
-I_{xy} & I_{yy} & -I_{yz} \\
-I_{xz} & -I_{yz} & I_{zz}
\end{pmatrix}
=
\begin{pmatrix}
\displaystyle\int (y^2 + z^2)\,dm & -\displaystyle\int xy\,dm & -\displaystyle\int xz\,dm \\[8pt]
-\displaystyle\int xy\,dm & \displaystyle\int (x^2 + z^2)\,dm & -\displaystyle\int yz\,dm \\[8pt]
-\displaystyle\int xz\,dm & -\displaystyle\int yz\,dm & \displaystyle\int (x^2 + y^2)\,dm
\end{pmatrix} .
$$
La matriz es simétrica y depende del polo $O$ y del marco elegido; su diagonal recoge los momentos de inercia alrededor de los tres ejes de coordenadas y las posiciones fuera de la diagonal recogen los productos de inercia con su signo cambiado.

El tensor de inercia resume en nueve números, seis de los cuales son independientes, toda la información sobre la distribución de masa que necesita la dinámica del cuerpo rígido: el momento angular de un cuerpo rígido con un punto fijo en $O$ es $\vec{K}_O = \mathbb{I}_O\,\vec{\omega}$ y su energía cinética es $T = \dfrac{1}{2}\,\vec{\omega} \cdot \mathbb{I}_O\,\vec{\omega}$, como se verá en los temas sobre la dinámica de los sistemas y del cuerpo rígido. Para el sistema de tres puntos de masa $m$ situados en $(\ell, \ell, 0)$, $(0, \ell, \ell)$ y $(\ell, 0, \ell)$ se obtiene
$$
\mathbb{I}_O = m\ell^2
\begin{pmatrix}
4 & -1 & -1 \\
-1 & 4 & -1 \\
-1 & -1 & 4
\end{pmatrix} .
$$
:::

::::teorema{#momento-rispetto-a-un-asse titolo="Momento de inercia alrededor de un eje a través del polo"}
Sea $a$ la línea a $O$ con el vector unitario $\vec{u} = u_x\,\hat{\imath} + u_y\,\hat{\jmath} + u_z\,\hat{k}$. Entonces
$$
I_a = \vec{u} \cdot \mathbb{I}_O\,\vec{u}
= I_{xx}u_x^2 + I_{yy}u_y^2 + I_{zz}u_z^2 - 2\,I_{xy}u_xu_y - 2\,I_{xz}u_xu_z - 2\,I_{yz}u_yu_z .
$$
Una vez que se conoce el tensor con respecto a un polo, el momento de inercia alrededor de cada eje a través de ese polo se obtiene por tanto mediante una multiplicación, sin recalcular ninguna integral. La forma cuadrática $\vec{u} \mapsto \vec{u} \cdot \mathbb{I}_O\,\vec{u}$ es positiva definida, excepto en el caso en el que la masa total se encuentra en una línea a través de $O$, porque toma el valor $I_a \ge 0$ y se anula solo si todos los puntos tienen distancia cero del eje del vector unitario $\vec{u}$.

:::dimostrazione
La distancia de un punto $P$ desde la recta que pasa por $O$ con el vector unitario $\vec{u}$ es la magnitud de la componente de $P - O$ ortogonal a $\vec{u}$, por tanto, ajuste $\vec{r} = P - O$.
$$
d^2 = |\vec{r}|^2 - (\vec{r} \cdot \vec{u})^2 .
$$
Dado que $|\vec{u}| = 1$, uno puede escribir $|\vec{r}|^2 = |\vec{r}|^2 (u_x^2 + u_y^2 + u_z^2)$, y expandiendo el segundo summand también se obtiene
$$
\begin{aligned}
d^2 &= (x^2 + y^2 + z^2)(u_x^2 + u_y^2 + u_z^2) - (x u_x + y u_y + z u_z)^2 \\[6pt]
&= (y^2 + z^2)u_x^2 + (x^2 + z^2)u_y^2 + (x^2 + y^2)u_z^2 - 2xy\,u_xu_y - 2xz\,u_xu_z - 2yz\,u_yu_z .
\end{aligned}
$$
Multiplicando por $dm$ e integrando sobre $\mathcal{C}$, las seis integrales que aparecen son por definición $I_{xx}$, $I_{yy}$, $I_{zz}$, $I_{xy}$, $I_{xz}$ y $I_{yz}$, por tanto, se obtiene la expresión de la declaración, que es exactamente el producto $\vec{u} \cdot \mathbb{I}_O\,\vec{u}$ escrito en componentes.
:::
::::

:::osservazione{#sistemi-piani titolo="Sistemas planos"}
Si toda la masa se encuentra en el plano $Oxy$, entonces $z = 0$ para cada punto, por tanto, $I_{xz} = I_{yz} = 0$ y
$$
I_{zz} = I_{xx} + I_{yy} .
$$
El tensor es por tanto diagonal en bloque: el eje $z$ es automáticamente un eje principal y el problema se reduce a la matriz $2 \times 2$ de los momentos y del producto de inercia en el plano. Esta es la situación de casi todos los ejercicios de examen, en los que el sistema consiste en barras coplanares, placas y discos. La relación $I_{zz} = I_{xx} + I_{yy}$ también se utiliza como un control: para una placa rectangular homogénea de lados $a$ y $b$ y masa $m$, a partir de los valores $I_{xx} = \dfrac{mb^2}{12}$ y $I_{yy} = \dfrac{ma^2}{12}$ alrededor de los ejes centrales paralelos a los lados se sigue que $I_{zz} = \dfrac{m(a^2 + b^2)}{12}$.
:::

:::esempio{titolo="Tensor de inercia de una placa rectangular en un vértice"}
Sea la placa homogénea de masa $m$ el rectángulo $[0, a] \times [0, b]$ del plano $Oxy$, con densidad $\sigma = \dfrac{m}{ab}$. Entonces
$$
I_{xx} = \sigma \int_0^a \int_0^b y^2\,dy\,dx = \frac{m}{ab} \cdot a \cdot \frac{b^3}{3} = \frac{mb^2}{3} ,
\qquad
I_{yy} = \frac{ma^2}{3} ,
$$
$$
I_{xy} = \sigma \int_0^a \int_0^b xy\,dy\,dx = \frac{m}{ab} \cdot \frac{a^2}{2} \cdot \frac{b^2}{2} = \frac{mab}{4} ,
$$
Por tanto, dado que $I_{zz} = I_{xx} + I_{yy}$,
$$
\mathbb{I}_O = \frac{m}{12}
\begin{pmatrix}
4b^2 & -3ab & 0 \\
-3ab & 4a^2 & 0 \\
0 & 0 & 4(a^2 + b^2)
\end{pmatrix} .
$$
El producto de inercia es positivo porque la placa se encuentra en el primer cuadrante, donde $xy > 0$.
:::

## El teorema de Huygens-Steiner

::::teorema{#huygens-steiner titolo="Teorema de Huygens-Steiner"}
Sea $a$ una línea y $a_G$ la línea paralela a $a$ a través del centro de masa $G$, y sea $d$ la distancia entre las dos líneas. Entonces
$$
I_a = I_{a_G} + M\,d^2 .
$$
De entre todas las líneas de una dirección dada, la que pasa por el centro de masa da por tanto, el menor momento de inercia, y el momento de inercia alrededor de una línea arbitraria se obtiene de la que está alrededor de la línea central añadiendo el término de transporte $Md^2$. El teorema es la herramienta con la que uno pasa de los valores tabulados, siempre referidos a ejes centrales, a los ejes que aparecen en el problema: una barra homogénea de masa $m$ y longitud $\ell$ tiene $I_{a_G} = \dfrac{m\ell^2}{12}$ alrededor del eje ortogonal a ella que pasa por el punto medio, por tanto, alrededor del eje paralelo a través de un extremo, que está a la distancia $d = \dfrac{\ell}{2}$, se obtiene
$$
I = \frac{m\ell^2}{12} + m\,\frac{\ell^2}{4} = \frac{m\ell^2}{3} .
$$

::struttura{poligoni="1.3,0.5 4.6,0.3 5.4,2.8 3.5,4.3 1.6,3.5" punti="3.3,2.2,G,baricentro" frecce="0,0,6.2,0,a" tratteggi="0,2.2 6.2,2.2;3.3,2.2 3.3,0" etichette="6.1,2.6,a_G;3.5,1.05,d" riferimento=0 titolo="Las líneas $a$ y $a_G$ son paralelas y están a una distancia $d$, por lo tanto $I_a = I_{a_G} + M d^2$"}

:::dimostrazione
Elegir el marco con el origen en $G$, con el eje $z$ paralelo a las dos líneas y con el eje $x$ dirigido desde $G$ hacia la línea $a$, y, por tanto, esa $a$ es la línea de ecuaciones $x = d$, $y = 0$. La distancia de un punto $P = (x, y, z)$ desde la línea $a$ satisface
$$
d_a^2 = (x - d)^2 + y^2 = (x^2 + y^2) - 2dx + d^2 ,
$$
mientras que su distancia desde el eje $z$, es decir desde $a_G$, satisface $d_{a_G}^2 = x^2 + y^2$. Multiplicar por $dm$ e integrar uno obtiene
$$
I_a = I_{a_G} - 2d \int x\,dm + M d^2 .
$$
El origen es el centro de masa, por tanto, $\displaystyle\int x\,dm = M x_G = 0$ y el término medio se anula. Se tiene $I_a = I_{a_G} + M d^2$.
:::
::::

:::teorema{#steiner-prodotti titolo="Transporte de los productos de inercia"}
Serán $(G; x, y, z)$ y $(O; x, y, z)$ dos cuadros con ejes paralelos y con el origen respectivamente en el centro de masa y en un punto $O$, y serán $x_G$, $y_G$, $z_G$ las coordenadas de $G$ en el cuadro con el polo $O$. Entonces
$$
I_{xy}^{(O)} = I_{xy}^{(G)} + M\,x_G\,y_G ,
$$
y de manera similar para $I_{xz}$ y $I_{yz}$. La fórmula se sigue de la expansión $x^{(O)} = x^{(G)} + x_G$ y de la desaparición de las integrales $\displaystyle\int x^{(G)}\,dm$ y $\displaystyle\int y^{(G)}\,dm$, por el mismo paso que en la prueba anterior. Junto con el teorema de Huygens-Steiner permite que todo el tensor de inercia sea transportado desde el centro de masa a cualquier otro polo. Para la placa rectangular $[0,a] \times [0,b]$, el valor ya calculado se comprueba de esta manera: desde los ejes centrales, donde $I_{xy}^{(G)} = 0$ por simetría, se sigue que $I_{xy}^{(O)} = m \cdot \dfrac{a}{2} \cdot \dfrac{b}{2} = \dfrac{mab}{4}$.
:::

:::attenzione
El teorema de Huygens-Steiner compara una línea con la línea paralela a través del **centro de masa**, y no dos líneas paralelas arbitrarias. Para una barra homogénea de masa $m$ y longitud $\ell$ el momento de inercia alrededor del eje ortogonal a ella a través de un extremo es $\dfrac{m\ell^2}{3}$; el eje paralelo a través del otro extremo está a una distancia $\ell$ del primero, pero añadir $m\ell^2$ daría $\dfrac{4m\ell^2}{3}$, mientras que el valor verdadero es de nuevo $\dfrac{m\ell^2}{3}$ por simetría. El transporte se realiza por tanto en dos etapas, primero desde el eje dado al central y luego desde el central al eje buscado.
:::

## Ejes y momentos principales de inercia

:::definizione{#assi-principali titolo="Ejes y momentos principales de inercia"}
Una línea a través de $O$ con el vector $\vec{u}$ unitario es un **eje principal de inercia** con relación al polo $O$ cuando $\vec{u}$ es un vector propio del tensor, es decir cuando
$$
\mathbb{I}_O\,\vec{u} = I\,\vec{u}
$$
Para algunos números $I$, que se llama un **momento principal de inercia** y coincide con $I_a = \vec{u} \cdot \mathbb{I}_O\,\vec{u}$. Una terna de ejes principales ortogonales respecto a $O$ se llama **triedro principal de inercia**. Si $O = G$, se habla de **triedro central de inercia**. En el bastidor principal $\xi$, $\eta$, $\zeta$ los productos de inercia se anulan y la matriz es diagonal.
$$
\mathbb{I}_O =
\begin{pmatrix}
A & 0 & 0 \\
0 & B & 0 \\
0 & 0 & C
\end{pmatrix} ,
$$
con $A$, $B$, $C$ los momentos principales. En un cuadro principal, el momento angular $\vec{K}_O = \mathbb{I}_O\,\vec{\omega}$ tiene componentes $A\omega_\xi$, $B\omega_\eta$, $C\omega_\zeta$ y la energía cinética rotacional se convierte en una suma de tres términos, por tanto, las ecuaciones de Euler de dinámica de cuerpo rígido se escriben en este cuadro.
:::

:::richiamo{titolo="Teorema espectral"}
Una matriz $n \times n$ simétrica real tiene $n$ valores propios reales, contados con multiplicidad, y existe una base ortonormal de $\mathbb{R}^n$ formada por sus vectores propios; los vectores propios en relación con valores propios distintos son ortogonales. Vea el tema sobre diagonalización en álgebra lineal.
:::

::::teorema{#esistenza-terna-principale titolo="Existencia de un sistema principal de inercia"}
Para cada polo $O$ existe un triple ortogonal de ejes principales de inercia con relación a $O$, y los tres momentos principales son reales y no negativos. En consecuencia, para cada sistema de material y para cada polo se puede elegir un marco en el que el tensor es diagonal, y en el que el momento de inercia alrededor del eje con el vector unitario $\vec{u} = (u_\xi, u_\eta, u_\zeta)$ se reduce a
$$
I_a = A\,u_\xi^2 + B\,u_\eta^2 + C\,u_\zeta^2 .
$$

:::dimostrazione
La matriz de $\mathbb{I}_O$ es real y simétrica, dado que $I_{xy} = I_{yx}$ y de manera similar para los otros productos de inercia. Por el teorema espectral existe entonces una base ortonormal $\vec{e}_1$, $\vec{e}_2$, $\vec{e}_3$ de vectores propios, y las tres líneas a través de $O$ en esas direcciones son ejes principales por definición. Cada valor propio es igual a $I_j = \vec{e}_j \cdot \mathbb{I}_O\,\vec{e}_j$, que es el momento de inercia alrededor del eje correspondiente, por tanto, es real y no negativo.
:::
::::

::::teorema{#assi-principali-per-simmetria titolo="Ejes principales a partir de la simetría material"}
Sea $\pi$ un plano de simetría material del sistema y sea $O \in \pi$. Entonces la recta que pasa por $O$ ortogonal a $\pi$ es un eje principal de inercia con relación a $O$. En particular, si el sistema admite un eje de simetría material, esa línea es principal con respecto a cada uno de sus puntos, y para un sistema de plano contenido en $Oxy$ cada línea del plano que es un eje de simetría material es principal con respecto a cada uno de sus puntos.

El teorema guarda todo el cálculo de los vectores propios: para la placa rectangular homogénea los ejes centrales paralelos a los lados son principales, porque los dos planos ortogonales a la placa que los contienen son planos de simetría material, y para un disco homogéneo cada diámetro es principal con respecto al centro.

::struttura{poligoni="-2.4,-1.6 2.4,-1.6 2.4,1.6 -2.4,1.6" punti="1.2,0.8,P;-1.2,0.8,P′" tratteggi="-1.2,0.8 1.2,0.8" frecce="-3.2,0,3.4,0,x;0,-2.3,0,2.5,y" riferimento=0 titolo="A cada punto $P = (x, y)$ corresponde el punto reflejado $P' = (-x, y)$ con la misma masa, por lo tanto $I_{xy} = 0$ y los ejes $x$ y $y$ son principales"}

:::dimostrazione
Elegir el marco con el origen en $O$ y con $\pi$ coincidente con el plano $Oxy$, y, por tanto, que el eje $z$ sea ortogonal a $\pi$ y la reflexión con respecto a $\pi$ mapas $(x, y, z)$ a $(x, y, -z)$. Por la hipótesis de la simetría material, los puntos se agrupan en pares reflejados de igual masa, y los términos $xz$ y $yz$ de las dos masas de cada par son opuestos, mientras que se anulan para los puntos con $z = 0$. Se tiene
$$
I_{xz} = \int xz\,dm = 0 ,
\qquad
I_{yz} = \int yz\,dm = 0 ,
$$
por tanto, la tercera columna de la matriz es $(0, 0, I_{zz})$ y, por tanto, $\mathbb{I}_O\,\hat{k} = I_{zz}\,\hat{k}$. El vector unitario $\hat{k}$ es entonces un vector propio y la recta que pasa por $O$ ortogonal a $\pi$ es un eje principal.
:::
::::

:::osservazione{#ellissoide-di-inerzia titolo="Elipsoide de inercia"}
El lugar geométrico de los puntos $P$ es tal que, al establecer $\vec{r} = P - O$, se tiene $\vec{r} \cdot \mathbb{I}_O\,\vec{r} = 1$ una cuadrática denominada **elipsoide de inercia** con respecto al polo $O$. Dado que la forma cuadrática es positiva definida para un sistema no contenido en una línea a través de $O$, la cuadrática es un elipsoide, y del teorema sobre la existencia del marco principal se deduce que sus ejes de simetría son los ejes principales de inercia, con semiejes $\dfrac{1}{\sqrt{A}}$, $\dfrac{1}{\sqrt{B}}$, $\dfrac{1}{\sqrt{C}}$. La distancia del centro $O$ desde el punto del elipsoide en la dirección $\vec{u}$ es igual a $\dfrac{1}{\sqrt{I_a}}$, por tanto, el elipsoide representa la distribución de los momentos de inercia alrededor de $O$: se aplana en las direcciones de gran momento de inercia y se alarga en las de pequeño momento de inercia.
:::

## Momentos de inercia de los cuerpos homogéneos estándar

::::teorema{#momenti-notevoli titolo="Momentos de inercia de cuerpos homogéneos"}
Para cuerpos homogéneos de masa $m$ se mantienen los siguientes valores, referidos a ejes centrales excepto cuando se indique otro eje.

- Barras de longitud $\ell$, eje ortogonal a la barra: $I = \dfrac{m\ell^2}{12}$; alrededor del eje ortogonal a través de un extremo, $I = \dfrac{m\ell^2}{3}$.
- El anillo, que es una circunferencia de material, de radio $R$: $I = mR^2$ alrededor del eje ortogonal al plano a través del centro, $I = \dfrac{mR^2}{2}$ alrededor de un diámetro.
- Disco de radio $R$: $I = \dfrac{mR^2}{2}$ alrededor del eje ortogonal al plano a través del centro, $I = \dfrac{mR^2}{4}$ alrededor de un diámetro.
- Placa rectangular de los lados $a$ y $b$: $I = \dfrac{mb^2}{12}$ alrededor del eje paralelo al lado $a$, $I = \dfrac{m(a^2 + b^2)}{12}$ alrededor del eje ortogonal a la placa.
- Esfera sólida de radio $R$: $I = \dfrac{2mR^2}{5}$ alrededor de un diámetro. Superficie esférica de radio $R$: $I = \dfrac{2mR^2}{3}$.
- El cilindro sólido de radio $R$ y altura $h$: $I = \dfrac{mR^2}{2}$ alrededor de su propio eje, $I = \dfrac{m(3R^2 + h^2)}{12}$ alrededor del eje central ortogonal a ese.

Estos valores, junto con el teorema de Huygens-Steiner y con la additividad, cubren todos los sistemas de los ejercicios.

::struttura{poligoni="8.8,-0.12 11.2,-0.12 11.2,1.68 8.8,1.68" cerchi="3.4,0.8,1.2;6.6,0.8,1.2;6.6,0.8,0.95,foro;14.2,0.8,1.1" linee="-0.6,0.8 1.6,0.8" punti="0.5,0.8,G,baricentro;3.4,0.8,G,baricentro;6.6,0.8,G,baricentro;10,0.78,G,baricentro;14.2,0.8,G,baricentro" frecce="0.5,-0.9,0.5,2.5,z;3.4,-0.9,3.4,2.5,z;6.6,-0.9,6.6,2.5,z;10,-0.9,10,2.5,z;14.2,-0.9,14.2,2.5,z" etichette="0.3,-2.2,barra;3.2,-2.2,disco;6.4,-2.2,aro;9.8,-2.2,placa;14.1,-2.2,esfera" quote="-0.6 0.8,1.6 0.8,ℓ,0.75;3.4 0.8,4.6 0.8,R,1.65;8.8 -0.12,11.2 -0.12,a,0.6;11.2 -0.12,11.2 1.68,b,0.6" riferimento=0 titolo="Los cuerpos estándar con el eje central $z$ ortogonal a la página para la barra, el disco, el anillo y la placa, y con un diámetro para la esfera"}

:::dimostrazione
Para la barra de densidad $\lambda = \dfrac{m}{\ell}$ colocada en el eje $x$ entre $-\dfrac{\ell}{2}$ y $\dfrac{\ell}{2}$, el momento respecto al eje $z$ que pasa por el punto medio es
$$
I = \int_{-\frac{\ell}{2}}^{\frac{\ell}{2}} \frac{m}{\ell}\,x^2\,dx = \frac{m}{\ell} \cdot \frac{\ell^3}{12} = \frac{m\ell^2}{12} ,
$$
y el valor para el eje a través de un extremo se sigue del teorema de Huygens-Steiner con $d = \dfrac{\ell}{2}$.

Para el disco de densidad $\sigma = \dfrac{m}{\pi R^2}$, en coordenadas polares,
$$
I_{zz} = \int_0^{2\pi} \int_0^R \sigma\,r^2 \cdot r\,dr\,d\vartheta = \frac{m}{\pi R^2} \cdot 2\pi \cdot \frac{R^4}{4} = \frac{mR^2}{2} .
$$
El disco es un sistema plano con dos diámetros ortogonales que son ejes de simetría material, por tanto, $I_{xx} = I_{yy}$; dado que $I_{zz} = I_{xx} + I_{yy}$, cada momento respecto a un diámetro es igual a $\dfrac{mR^2}{4}$. Para el anillo todos los puntos están a una distancia $R$ del eje $z$, por tanto, $I_{zz} = mR^2$ y por el mismo argumento el momento respecto a un diámetro es igual a $\dfrac{mR^2}{2}$.

Para la esfera sólida de densidad $\rho = \dfrac{3m}{4\pi R^3}$, en coordenadas esféricas la distancia desde el eje $z$ es $r\sin\vartheta$, por tanto
$$
I_{zz} = \int_0^{2\pi} \int_0^{\pi} \int_0^R \rho\,(r\sin\vartheta)^2\,r^2 \sin\vartheta\,dr\,d\vartheta\,d\varphi = \frac{3m}{4\pi R^3} \cdot 2\pi \cdot \frac{R^5}{5} \cdot \frac{4}{3} = \frac{2mR^2}{5} .
$$
Los valores para la placa rectangular, para el cilindro y para la superficie esférica se obtienen con integrales análogas.
:::
::::

## Cuerpos compuestos y cuerpos con agujeros

:::osservazione{#corpi-con-fori titolo="Cuerpos compuestos y cuerpos con agujeros"}
El momento de inercia es aditivo, porque es una suma o una integral extendida al sistema: el momento de inercia de un sistema formado por varias partes, alrededor de un mismo eje, es la suma de los momentos de inercia de las partes alrededor de ese eje. Lo mismo vale para los productos de inercia y, por tanto, para el tensor, siempre que todas las partes se refieran al mismo polo y al mismo marco.

Un cuerpo homogéneo con un agujero se trata como la diferencia de dos cuerpos sólidos: el cuerpo sólido que ocupa toda la región exterior, y el cuerpo que ocupa el agujero, ambos con la densidad del cuerpo dado. Las masas de los dos cuerpos ficticios se obtienen a partir de la densidad, y no de la masa $m$ del cuerpo con el agujero, por tanto, el primer paso es siempre el cálculo de $\sigma$ o $\rho$. Para un disco homogéneo de radio $R$ y masa $m$ con un orificio circular de radio $\dfrac{R}{2}$ cuyo centro dista $\dfrac{R}{2}$ del centro $O$, se obtiene
$$
\sigma = \frac{m}{\pi R^2 - \pi \dfrac{R^2}{4}} = \frac{4m}{3\pi R^2} ,
\qquad
m_1 = \sigma\,\pi R^2 = \frac{4m}{3} ,
\qquad
m_2 = \sigma\,\pi \frac{R^2}{4} = \frac{m}{3} ,
$$
y el momento de inercia alrededor del eje ortogonal al plano a través de $O$ es igual
$$
I_O = \frac{1}{2}\,m_1 R^2 - \left( \frac{1}{2}\,m_2 \frac{R^2}{4} + m_2 \frac{R^2}{4} \right) = \frac{2mR^2}{3} - \frac{mR^2}{8} = \frac{13\,mR^2}{24} ,
$$
donde el momento del disco faltante ha sido transportado desde su centro a $O$ con el teorema de Huygens-Steiner.

::struttura{cerchi="0,0,2.2;1.1,0,1.1,foro" punti="0,0,O;1.1,0,C_2;-0.367,0,G,baricentro" quote="0 0,1.1 0,d,-1.4;0 0,2.2 0,R,-2.2" riferimento=0 titolo="Disco con un agujero: el agujero tiene radio $\dfrac{R}{2}$ y centro $C_2$ a una distancia $d = \dfrac{R}{2}$ de $O$, por lo tanto, el centro de masas $G$ se mueve hacia el lado opuesto al agujero"}

:::
