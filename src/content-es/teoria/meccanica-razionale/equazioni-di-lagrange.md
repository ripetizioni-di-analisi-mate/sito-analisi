---
titolo: "Ecuaciones de Lagrange"
sommario: "Planteamiento de las ecuaciones del movimiento de un sistema holónomo con vínculos ideales a partir de la energía cinética y del potencial en coordenadas lagrangianas, e identificación de las integrales primeras del movimiento."
---

## Sistemas holónomos con vínculos ideales

Las ecuaciones cardinales de la dinámica contienen las reacciones de los vínculos, que son desconocidas, y para un sistema de varios cuerpos deben escribirse cuerpo por cuerpo, por tanto, el número de ecuaciones crece con el número de restricciones. El método de Lagrange elimina las reacciones de las restricciones ideales desde el principio y reduce el problema a tantas ecuaciones como grados de libertad hay.

:::richiamo{titolo="Coordenadas lagrangianas y desplazamientos virtuales"}
Un sistema de $N$ puntos $P_1, \dots, P_N$ sujetos a restricciones holonómicas con $n$ grados de libertad admite coordenadas lagrangianas $q_1, \dots, q_n$ de tal manera que
$$
P_i = P_i(q_1, \dots, q_n, t) ,
\qquad i = 1, \dots, N ,
$$
con la matriz de las derivadas $\dfrac{\partial P_i}{\partial q_h}$ del rango $n$. La velocidad del punto $P_i$ y su desplazamiento virtual son
$$
\vec{v}_i = \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,\dot{q}_h + \frac{\partial P_i}{\partial t} ,
\qquad
\delta P_i = \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,\delta q_h ,
$$
donde los incrementos $\delta q_1, \dots, \delta q_n$ son arbitrarios e independientes y el tiempo se mantiene fijo. Ver el tema sobre restricciones, grados de libertad y coordenadas lagrangianas.
:::

:::definizione{#vincoli-ideali titolo="Vínculos ideales"}
Los vínculos de un sistema se llaman **ideales**, o *perfectos*, si las reacciones $\vec{\Phi}_1, \dots, \vec{\Phi}_N$ que ejercen realizan un trabajo virtual nulo en cualquier desplazamiento virtual de la configuración ocupada:
$$
\sum_{i=1}^{N} \vec{\Phi}_i \cdot \delta P_i = 0
\qquad
\text{para todo } (\delta q_1, \dots, \delta q_n) .
$$
Las restricciones bilaterales lisas más comunes son ideales, dado que en cada una de ellas la reacción es ortogonal a los desplazamientos virtuales permitidos: la reacción de una guía lisa es ortogonal a la guía, la de una rótula fija se aplica en un punto que no se mueve, la de una cadena inextensible tiene componentes opuestos en los dos puntos extremos de un segmento de longitud constante. La rodadura sin deslizamiento de un disco sobre una guía fija es también una restricción ideal, dado que la reacción se aplica en el punto de contacto, que en el acto de movimiento tiene velocidad cero.

::grafico{assi=0 uguale=1 linee="-0.6,-0.2 5.4,1.8" vettori="2.4,0.8,3.75,1.25,δP;2.4,0.8,1.77,2.69,Φ" punti="2.4,0.8,pieno,P" etichette="4.4,1.1,guía lisa" xmin=-1 xmax=5.8 ymin=-0.8 ymax=3.2 titolo="Punto restringido a una guía lisa: la reacción $\vec{\Phi}$ es ortogonal a la guía y el desplazamiento virtual $\delta P$ es tangente, por lo tanto $\vec{\Phi} \cdot \delta P = 0$"}
:::

::::teorema{#relazione-simbolica titolo="Relación simbólica de la dinámica"}
Consideremos un sistema holonómico con restricciones ideales, con fuerzas activas $\vec{F}_1, \dots, \vec{F}_N$ aplicadas en los puntos $P_1, \dots, P_N$. Durante el movimiento, en cada instante y por cada desplazamiento virtual de la configuración ocupada,
$$
\sum_{i=1}^{N} \big( \vec{F}_i - m_i \vec{a}_i \big) \cdot \delta P_i = 0 .
$$
La relación contiene las fuerzas activas solas, por tanto es el punto de partida para obtener ecuaciones de movimiento libres de las reacciones de los vínculos. En el caso estático todas las aceleraciones son cero y se recupera el principio del trabajo virtual, tratado en el tema sobre el trabajo virtual y el potencial.

:::dimostrazione
Para cada punto del sistema, la ley de Newton está escrita separando las fuerzas activas de las reacciones de los vínculos,
$$
m_i \vec{a}_i = \vec{F}_i + \vec{\Phi}_i ,
\qquad i = 1, \dots, N .
$$
La igualdad $i$ se multiplica escalarmente por el desplazamiento virtual $\delta P_i$ y suma más de $i$, lo que da
$$
\sum_{i=1}^{N} \big( \vec{F}_i - m_i \vec{a}_i \big) \cdot \delta P_i + \sum_{i=1}^{N} \vec{\Phi}_i \cdot \delta P_i = 0 .
$$
Las restricciones son ideales por hipótesis, por tanto, la segunda suma es cero, y la relación establecida permanece.
:::
::::

## Energía cinética en coordenadas lagrangianas

:::definizione{#matrice-cinetica titolo="Matriz cinética y estructura de la energía cinética"}
En la energía cinética $T = \dfrac{1}{2}\displaystyle\sum_{i=1}^{N} m_i\,v_i^2$ se sustituye la expresión de la velocidad en coordenadas de Lagrangiano. Expandiendo los cuadrados da
$$
T = T_2 + T_1 + T_0 ,
$$
donde los tres sumarios son de segundo, primero y cero grados respectivamente en las velocidades generalizadas:
$$
T_2 = \frac{1}{2} \sum_{h,k=1}^{n} a_{hk}(q, t)\,\dot{q}_h\,\dot{q}_k ,
\qquad
T_1 = \sum_{h=1}^{n} b_h(q, t)\,\dot{q}_h ,
\qquad
T_0 = c(q, t) ,
$$
con los coeficientes
$$
a_{hk} = \sum_{i=1}^{N} m_i\,\frac{\partial P_i}{\partial q_h} \cdot \frac{\partial P_i}{\partial q_k} ,
\qquad
b_h = \sum_{i=1}^{N} m_i\,\frac{\partial P_i}{\partial q_h} \cdot \frac{\partial P_i}{\partial t} ,
\qquad
c = \frac{1}{2} \sum_{i=1}^{N} m_i \left| \frac{\partial P_i}{\partial t} \right|^2 .
$$
La matriz simétrica $\mathbb{A}(q, t) = (a_{hk})$ es la **matriz cinética** del sistema. Cuando las restricciones están fijas, las funciones $P_i$ no dependen del tiempo, por tanto, $b_h = 0$ y $c = 0$ y la energía cinética se reduce a la forma cuadrática $T = T_2$. Los términos $T_1$ y $T_0$ aparecen así solo con restricciones de movimiento, tales como una guía que gira con una velocidad angular prescrita.
:::

::::teorema{#definita-positiva titolo="La matriz cinética es definida positiva"}
Para cada configuración y en cada instante la forma cuadrática asociada con $\mathbb{A}$ satisface
$$
\sum_{h,k=1}^{n} a_{hk}\,\lambda_h\,\lambda_k > 0
\qquad
\text{para todo } (\lambda_1, \dots, \lambda_n) \neq (0, \dots, 0) .
$$
La matriz $\mathbb{A}$ es por tanto invertible, y esto hace posible resolver ecuaciones de Lagrange para las aceleraciones $\ddot{q}_h$.

:::dimostrazione
A partir de la definición de los coeficientes $a_{hk}$, intercambiando el orden de las sumas,
$$
\sum_{h,k=1}^{n} a_{hk}\,\lambda_h\,\lambda_k
= \sum_{i=1}^{N} m_i \left( \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,\lambda_h \right) \cdot \left( \sum_{k=1}^{n} \frac{\partial P_i}{\partial q_k}\,\lambda_k \right)
= \sum_{i=1}^{N} m_i \left| \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,\lambda_h \right|^2 .
$$
Cada sumand no es negativo, por tanto, la suma es cero solo si el vector $\displaystyle\sum_h \frac{\partial P_i}{\partial q_h}\,\lambda_h$ es cero para cada $i$. Este vector es el desplazamiento virtual correspondiente a los incrementos $\delta q_h = \lambda_h$; dado que la matriz de las derivadas $\dfrac{\partial P_i}{\partial q_h}$ tiene el rango $n$, la única manera de hacer que todos estos vectores se esfuguen es tomar $\lambda_1 = \dots = \lambda_n = 0$. Por tanto, la forma cuadrática es positiva en cada vector distinto de cero.
:::
::::

:::esempio{titolo="Matriz cinética de una barra con un extremo en una guía"}
La barra uniforme $AB$, de masa $m$ y longitud $2\ell$, tiene el punto extremo $A$ en una guía horizontal lisa y gira respecto a $A$ en el plano vertical. Las abscisas $x$ de $A$ y el ángulo $\vartheta$ que forma la barra con la vertical hacia abajo se eligen como coordenadas de Lagrange.

::struttura{nodi="A,2,0;B,3.376,-1.966" aste="A-B" vincoli="A,carrello,90" linee="-0.6,0 5.2,0" tratteggi="2,0 2,-2.3" punti="0,0,O;2.688,-0.983,G,baricentro" etichette="2.26,-1.1,ϑ" quote="0 0,A,x,-0.62" titolo="Barra con el extremo $A$ en una guía horizontal: dos grados de libertad, las coordenadas de Lagrange $x$ y $\vartheta$"}

El centro de masa $G$ es el punto medio de la barra, por tanto
$$
G - O = (x + \ell\sin\vartheta)\,\hat{\imath} - \ell\cos\vartheta\,\hat{\jmath} ,
\qquad
\vec{v}_G = (\dot{x} + \ell\dot{\vartheta}\cos\vartheta)\,\hat{\imath} + \ell\dot{\vartheta}\sin\vartheta\,\hat{\jmath} .
$$
El momento de inercia de la barra con respecto al eje $G$ ortogonal al plano del movimiento es $I_G = \dfrac{1}{12}\,m\,(2\ell)^2 = \dfrac{1}{3}\,m\,\ell^2$, como se obtiene en el tema sobre la geometría de masas. Por el teorema de König, la energía cinética es la suma de la del centro de masas y la de la rotación relativa, de modo que
$$
T = \frac{1}{2}\,m\,v_G^2 + \frac{1}{2}\,I_G\,\dot{\vartheta}^2
= \frac{1}{2}\,m\,\dot{x}^2 + \frac{2}{3}\,m\,\ell^2\,\dot{\vartheta}^2 + m\,\ell\,\dot{x}\,\dot{\vartheta}\cos\vartheta .
$$
Las restricciones son fijas, por tanto, $T = T_2$ y la matriz cinética se lee directamente de los coeficientes:
$$
\mathbb{A}(\vartheta) =
\begin{pmatrix}
m & m\,\ell\cos\vartheta \\[4pt]
m\,\ell\cos\vartheta & \dfrac{4}{3}\,m\,\ell^2
\end{pmatrix} .
$$
Su determinante es $\dfrac{4}{3}\,m^2\,\ell^2 - m^2\,\ell^2\cos^2\vartheta$, que es positivo para cada $\vartheta$ porque $\cos^2\vartheta \le 1 < \dfrac{4}{3}$, de acuerdo con el teorema de la matriz cinética.
:::

## Ecuaciones de Lagrange

:::richiamo{titolo="El teorema de Schwarz"}
Si una función de varias variables tiene segundas derivadas continuas en un conjunto abierto, entonces las segundas derivadas mixtas no dependen del orden de diferenciación. Ver el tema sobre derivadas parciales y diferenciabilidad del Análisis Matemático 2.
:::

::::teorema{#equazioni-di-lagrange titolo="Ecuaciones de Lagrange"}
Consideremos un sistema holonómico con $n$ grados de libertad, con restricciones ideales, con energía cinética $T$ expresada en las coordenadas lagrangianas $q_1, \dots, q_n$. Establecer
$$
Q_h = \sum_{i=1}^{N} \vec{F}_i \cdot \frac{\partial P_i}{\partial q_h} ,
\qquad h = 1, \dots, n ,
$$
donde $Q_h$ es el **componente lagrangiano de la carga activa** con respecto a la coordenada $q_h$. Durante el movimiento, las $n$ ecuaciones
$$
\begin{cases}
\dfrac{d}{dt}\dfrac{\partial T}{\partial \dot{q}_1} - \dfrac{\partial T}{\partial q_1} = Q_1 \\[8pt]
\phantom{xxxx} \vdots \\[4pt]
\dfrac{d}{dt}\dfrac{\partial T}{\partial \dot{q}_n} - \dfrac{\partial T}{\partial q_n} = Q_n
\end{cases}
$$
Espera. El número de ecuaciones es igual al número de grados de libertad y las reacciones de las restricciones ideales no aparecen: para escribir el movimiento, la energía cinética y las fuerzas activas son suficientes. Para la barra con un punto final en una guía, con el peso como la única fuerza, las dos ecuaciones se obtienen diferenciando la expresión de $T$ ya calculada.

:::dimostrazione
En la relación simbólica de la dinámica se sustituye la expresión del desplazamiento virtual $\delta P_i = \displaystyle\sum_h \frac{\partial P_i}{\partial q_h}\,\delta q_h$ y se intercambia el orden de las sumas:
$$
\sum_{h=1}^{n} \left[ \sum_{i=1}^{N} \vec{F}_i \cdot \frac{\partial P_i}{\partial q_h} - \sum_{i=1}^{N} m_i \vec{a}_i \cdot \frac{\partial P_i}{\partial q_h} \right] \delta q_h = 0 .
$$
Los incrementos $\delta q_h$ son arbitrarios e independientes, por tanto cada coeficiente de la suma es cero, es decir,
$$
\sum_{i=1}^{N} m_i \vec{a}_i \cdot \frac{\partial P_i}{\partial q_h} = Q_h ,
\qquad h = 1, \dots, n .
$$
Queda por reconocer en el lado izquierdo una expresión construida con la energía cinética sola. De la fórmula de la velocidad en coordenadas de Lagrange, en las cuales $\dfrac{\partial P_i}{\partial q_k}$ y $\dfrac{\partial P_i}{\partial t}$ dependen de $q$ y de $t$ pero no de las velocidades generalizadas, diferenciando con respecto a $\dot{q}_h$ da
$$
\frac{\partial \vec{v}_i}{\partial \dot{q}_h} = \frac{\partial P_i}{\partial q_h} .
$$
Diferenciar en cambio $\dfrac{\partial P_i}{\partial q_h}$ con respecto al tiempo a lo largo del movimiento y $\vec{v}_i$ con respecto a $q_h$ da las dos expresiones
$$
\frac{d}{dt}\frac{\partial P_i}{\partial q_h} = \sum_{k=1}^{n} \frac{\partial^2 P_i}{\partial q_k \, \partial q_h}\,\dot{q}_k + \frac{\partial^2 P_i}{\partial t \, \partial q_h} ,
\qquad
\frac{\partial \vec{v}_i}{\partial q_h} = \sum_{k=1}^{n} \frac{\partial^2 P_i}{\partial q_h \, \partial q_k}\,\dot{q}_k + \frac{\partial^2 P_i}{\partial q_h \, \partial t} ,
$$
que coinciden con **el teorema de Schwarz**, dado que las segundas derivadas mixtas son iguales. Por tanto
$$
\frac{d}{dt}\frac{\partial P_i}{\partial q_h} = \frac{\partial \vec{v}_i}{\partial q_h}
$$
También se mantiene. El producto $m_i \vec{v}_i \cdot \dfrac{\partial P_i}{\partial q_h}$ se diferencia ahora con respecto al tiempo y el término con la aceleración se aísla:
$$
m_i \vec{a}_i \cdot \frac{\partial P_i}{\partial q_h}
= \frac{d}{dt}\left( m_i \vec{v}_i \cdot \frac{\partial P_i}{\partial q_h} \right) - m_i \vec{v}_i \cdot \frac{d}{dt}\frac{\partial P_i}{\partial q_h} .
$$
En el primer sumador $\dfrac{\partial P_i}{\partial q_h} = \dfrac{\partial \vec{v}_i}{\partial \dot{q}_h}$ se utiliza y en el segundo $\dfrac{d}{dt}\dfrac{\partial P_i}{\partial q_h} = \dfrac{\partial \vec{v}_i}{\partial q_h}$, por tanto
$$
m_i \vec{a}_i \cdot \frac{\partial P_i}{\partial q_h}
= \frac{d}{dt}\frac{\partial}{\partial \dot{q}_h}\left( \frac{1}{2}\,m_i\,v_i^2 \right) - \frac{\partial}{\partial q_h}\left( \frac{1}{2}\,m_i\,v_i^2 \right) .
$$
Se toma la suma superior a $i$ de $1$ a $N$. La suma de las energías cinéticas de los puntos individuales es la energía cinética $T$ del sistema, por tanto, el lado izquierdo se convierte en $\dfrac{d}{dt}\dfrac{\partial T}{\partial \dot{q}_h} - \dfrac{\partial T}{\partial q_h}$, y la igualdad con $Q_h$ da la ecuación $h$-ésima.
:::
::::

:::osservazione{#struttura-equazioni titolo="Forma normal y problema de Cauchy"}
En la ecuación del índice $h$, la derivada $\dfrac{d}{dt}\dfrac{\partial T}{\partial \dot{q}_h}$ produce los términos $\displaystyle\sum_k a_{hk}\,\ddot{q}_k$ y los términos que contienen solo $q$, $\dot{q}$ y $t$. El sistema está escrito en la forma
$$
\mathbb{A}(q, t)\,\ddot{q} = \vec{g}(q, \dot{q}, t) ,
$$
y dado que $\mathbb{A}$ es invertible por el teorema de la matriz cinética, se resuelve para las aceleraciones:
$$
\ddot{q} = \mathbb{A}^{-1}(q, t)\,\vec{g}(q, \dot{q}, t) .
$$
De esta manera se obtiene un sistema de $n$ ecuaciones diferenciales de segundo orden en forma normal, al que se aplica el teorema de existencia y unicidad para el problema de Cauchy: una vez que se prescriben la configuración $q(t_0)$ y las velocidades generalizadas $\dot{q}(t_0)$, se determina el movimiento. Esto justifica el hecho de que un sistema con $n$ grados de libertad requiere $2n$ datos iniciales.
:::

## Cargas conservativas y lagrangiano

:::definizione{#lagrangiana titolo="Cargas conservativas y lagrangiano"}
El sistema de fuerzas activas se llama **conservativo** si existe una función $U(q_1, \dots, q_n)$, llamada *potencial*, tal que
$$
Q_h = \frac{\partial U}{\partial q_h} ,
\qquad h = 1, \dots, n .
$$
A lo largo de la mecánica analítica, el potencial está relacionado con la fuerza por $\vec{F} = \operatorname{grad} U$ y la energía potencial es $V = -U$; para el peso de un cuerpo de masa $m$ y centro de masa $G$ se tiene $U = -m\,g\,y_G$ y para un resorte de constante $k$, longitud $\ell$ y longitud de reposo $\ell_0$ se tiene $U = -\dfrac{1}{2}\,k\,(\ell - \ell_0)^2$. Una vez que el **Lagrangiano**
$$
\mathcal{L} = T + U = T - V ,
$$
se establece, y dado que $U$ no depende de las velocidades generalizadas, las ecuaciones de Lagrange toman la forma
$$
\frac{d}{dt}\frac{\partial \mathcal{L}}{\partial \dot{q}_h} - \frac{\partial \mathcal{L}}{\partial q_h} = 0 ,
\qquad h = 1, \dots, n .
$$
El movimiento de un sistema conservador está por tanto determinado por la función única $\mathcal{L}$, y escribirlo se reduce a cálculo $T$ y $U$ en las coordenadas elegidas.
:::

:::esempio{titolo="Péndulo compuesto"}
La barra uniforme $OA$, de masa $m$ y longitud $\ell$, está articulada en el punto extremo $O$ por una rótula fija lisa y gira en el plano vertical. El sistema tiene un grado de libertad y el ángulo $\vartheta$ entre la barra y la vertical hacia abajo se toma como coordenada de Lagrangiano.

::struttura{nodi="O,0,0;A,1.2,-2.078" aste="O-A" vincoli="O,cerniera,90" tratteggi="0,0 0,-2.4" punti="0.6,-1.039,G,baricentro" forze="0.6 -1.039,0,-0.85,mg" etichette="0.3,-1.08,ϑ" quote="O,A,ℓ,-0.55" titolo="Péndulo compuesto: la barra gira alrededor de la articulación fija $O$ y la coordenada de Lagrange es el ángulo $\vartheta$"}

El acto de movimiento es una rotación alrededor del eje fijo a través de $O$, por tanto, con $I_O = \dfrac{1}{3}\,m\,\ell^2$,
$$
T = \frac{1}{2}\,I_O\,\dot{\vartheta}^2 = \frac{1}{6}\,m\,\ell^2\,\dot{\vartheta}^2 ,
\qquad
U = -m\,g\,y_G = \frac{1}{2}\,m\,g\,\ell\cos\vartheta .
$$
Las dos derivadas que aparecen en la ecuación se calculan,
$$
\frac{d}{dt}\frac{\partial T}{\partial \dot{\vartheta}} = \frac{1}{3}\,m\,\ell^2\,\ddot{\vartheta} ,
\qquad
\frac{\partial T}{\partial \vartheta} = 0 ,
\qquad
Q_\vartheta = \frac{\partial U}{\partial \vartheta} = -\frac{1}{2}\,m\,g\,\ell\sin\vartheta ,
$$
y la ecuación del movimiento resulta ser
$$
\frac{1}{3}\,m\,\ell^2\,\ddot{\vartheta} = -\frac{1}{2}\,m\,g\,\ell\sin\vartheta ,
\qquad \text{es decir} \qquad
\ddot{\vartheta} = -\frac{3\,g}{2\,\ell}\sin\vartheta .
$$
La ecuación coincide con la del péndulo simple de longitud $\dfrac{2}{3}\,\ell$, que es la **longitud reducida** del péndulo compuesto, y coincide con la segunda ecuación cardinal escrita con polo en la rótula, $I_O\,\ddot{\vartheta} = M_O^{(e)}$, porque el momento del peso con respecto a $O$ es $-\dfrac{1}{2}\,m\,g\,\ell\sin\vartheta$.
:::

:::osservazione{#sollecitazioni-mista titolo="Cargas parcialmente conservativas"}
Cuando algunas fuerzas activas admiten un potencial y otras no, la contribución conservadora se separa del resto estableciendo un potencial de cambio
$$
Q_h = \frac{\partial U}{\partial q_h} + Q_h^{*} ,
$$
y las ecuaciones se escriben con el Lagrangiano en el lado izquierdo y la parte residual en el lado derecho:
$$
\frac{d}{dt}\frac{\partial \mathcal{L}}{\partial \dot{q}_h} - \frac{\partial \mathcal{L}}{\partial q_h} = Q_h^{*} .
$$
La separación es conveniente porque el peso y los resortes, que aparecen en casi todos los problemas, dan el potencial $U$ con un único cálculo de alturas y longitudes, mientras que los componentes $Q_h^{*}$ de las pocas fuerzas restantes se calculan a partir del trabajo virtual.
:::

## Cargas no conservativas y rozamiento viscoso

:::definizione{#dissipazione-rayleigh titolo="Función de disipación de Rayleigh"}
Supongamos que las resistencias viscosas $\vec{F}_i = -h_i\,\vec{v}_i$, con $h_i > 0$, actúan en algunos puntos del sistema. Una vez que la **función de disipación Rayleigh**
$$
\mathcal{D} = \frac{1}{2} \sum_{i=1}^{N} h_i\,v_i^2 ,
$$
se establece, los componentes de Lagrange de estas fuerzas se obtienen diferenciando $\mathcal{D}$ con respecto a las velocidades generalizadas:
$$
Q_h^{*} = -\frac{\partial \mathcal{D}}{\partial \dot{q}_h} .
$$
La igualdad se sigue de la definición de $Q_h^{*}$ y de la identidad $\dfrac{\partial \vec{v}_i}{\partial \dot{q}_h} = \dfrac{\partial P_i}{\partial q_h}$ probada para las ecuaciones de Lagrange, ya que
$$
Q_h^{*} = \sum_i (-h_i \vec{v}_i) \cdot \frac{\partial P_i}{\partial q_h} = -\sum_i h_i \vec{v}_i \cdot \frac{\partial \vec{v}_i}{\partial \dot{q}_h} = -\frac{\partial}{\partial \dot{q}_h} \left( \frac{1}{2}\sum_i h_i v_i^2 \right) .
$$
La función $\mathcal{D}$ se calcula como la energía cinética, con $h_i$ en lugar de $m_i$, por tanto, la resistencia viscosa entra en las ecuaciones con el mismo tipo de cálculo ya realizado para $T$.
:::

:::esempio{titolo="Oscilador con resistencia viscosa"}
El punto de material $P$ de la masa $m$ se desliza sobre una guía horizontal lisa, está conectado al punto fijo $O$ de la guía por un resorte de longitud constante $k$ y de reposo cero y está sumergido en un fluido que ejerce la resistencia $-h\,\vec{v}_P$. La abscisa $x$ de $P$ se toma como coordenada de Lagrangiano.

::struttura{nodi="O,0,0;P,3.2,0" linee="-0.4,0 5,0;0,0 0.45,0.26 1.1,-0.26 1.75,0.26 2.4,-0.26 2.85,0 3.2,0" etichette="1.5,-0.45,k" forze="3.2 0,-1,0,-h v_P" quote="O,P,x,-0.62" titolo="Apunte sobre una guía horizontal con un muelle de resistencia constante $k$ y viscosa $-h\,\vec{v}_P$"}

La energía cinética, el potencial del resorte y la función de disipación se calculan:
$$
T = \frac{1}{2}\,m\,\dot{x}^2 ,
\qquad
U = -\frac{1}{2}\,k\,x^2 ,
\qquad
\mathcal{D} = \frac{1}{2}\,h\,\dot{x}^2 .
$$
La ecuación de Lagrange con la parte no conservadora da
$$
m\,\ddot{x} = -k\,x - h\,\dot{x} ,
\qquad \text{es decir} \qquad
m\,\ddot{x} + h\,\dot{x} + k\,x = 0 ,
$$
que es la ecuación del oscilador armónico amortiguado estudiado en el tema sobre la dinámica del partícula.
:::

## Integrales primeras del movimiento

Resolver las ecuaciones de Lagrange en forma cerrada es posible en pocos casos, mientras que las funciones que permanecen constantes a lo largo del movimiento se reconocen a partir de la estructura del Lagrange y dan información sobre el movimiento sin integrarse.

:::definizione{#momenti-cinetici titolo="Momentos cinéticos y coordenadas cíclicas"}
El **momento cinético** conjugado a la coordenada $q_h$ es la función
$$
p_h = \frac{\partial \mathcal{L}}{\partial \dot{q}_h} = \frac{\partial T}{\partial \dot{q}_h} .
$$
La coordenada $q_h$ se llama **cíclica**, o *ausente*, cuando el lagrangiano no depende de $q_h$, es decir, cuando $\dfrac{\partial \mathcal{L}}{\partial q_h} = 0$. En el caso de un sistema de cuerpos libres para trasladarse a lo largo de una dirección fija, la coordenada que mide la traslación es cíclica si las fuerzas activas tienen componente cero en esa dirección, y el momento conjugado es el componente del momento lineal a lo largo de esa dirección.
:::

:::teorema{#coordinata-ciclica titolo="Conservación del momento cinético"}
Si la coordenada $q_h$ es cíclica, el momento conjugado $p_h$ es constante a lo largo de todo movimiento del sistema. La conservación se deduce inmediatamente de la ecuación de Lagrange del índice $h$, que se reduce a $\dfrac{d p_h}{dt} = 0$. La constante $p_h$ se calcula a partir de los datos iniciales y vincula las velocidades generalizadas entre sí, reduciendo el número de incógnitas en uno: en un sistema con dos grados de libertad con una coordenada cíclica, queda por estudiar una única ecuación diferencial.
:::

::::teorema{#funzione-di-jacobi titolo="Integral generalizada de la energía"}
Considerar un sistema holonómico con restricciones ideales y carga y configuración conservadoras
$$
\mathcal{H} = \sum_{h=1}^{n} \dot{q}_h\,\frac{\partial \mathcal{L}}{\partial \dot{q}_h} - \mathcal{L} ,
$$
una función llamada **función Jacobi**. A lo largo de cada movimiento
$$
\frac{d\mathcal{H}}{dt} = -\frac{\partial \mathcal{L}}{\partial t}
$$
Por tanto, si el Lagrangiano no depende explícitamente del tiempo, la función Jacobi es constante. Además, en términos de los tres sumarios de la energía cinética,
$$
\mathcal{H} = T_2 - T_0 + V .
$$
La función Jacobi es así una primera integral también para sistemas con restricciones móviles, siempre que el Lagrangiano no dependa explícitamente del tiempo, como sucede para una guía que gira con velocidad angular constante, donde la energía mecánica $T + V$ no se conserva.

:::dimostrazione
$\mathcal{H}$ se diferencia con respecto al tiempo a lo largo de la moción:
$$
\frac{d\mathcal{H}}{dt} = \sum_{h} \left( \ddot{q}_h\,\frac{\partial \mathcal{L}}{\partial \dot{q}_h} + \dot{q}_h\,\frac{d}{dt}\frac{\partial \mathcal{L}}{\partial \dot{q}_h} \right) - \sum_{h} \left( \frac{\partial \mathcal{L}}{\partial q_h}\,\dot{q}_h + \frac{\partial \mathcal{L}}{\partial \dot{q}_h}\,\ddot{q}_h \right) - \frac{\partial \mathcal{L}}{\partial t} .
$$
Los términos con $\ddot{q}_h$ cancelan, por tanto
$$
\frac{d\mathcal{H}}{dt} = \sum_{h} \dot{q}_h \left( \frac{d}{dt}\frac{\partial \mathcal{L}}{\partial \dot{q}_h} - \frac{\partial \mathcal{L}}{\partial q_h} \right) - \frac{\partial \mathcal{L}}{\partial t} .
$$
Cada paréntesis es cero por las ecuaciones de Lagrange, por tanto, $\dfrac{d\mathcal{H}}{dt} = -\dfrac{\partial \mathcal{L}}{\partial t}$ permanece.

Para la segunda expresión uno observa que $T_2$ es una forma cuadrática en las velocidades generalizadas y $T_1$ es lineal, por tanto, por el teorema de Euler en funciones homogéneas
$$
\sum_{h} \dot{q}_h\,\frac{\partial T}{\partial \dot{q}_h} = 2\,T_2 + T_1 .
$$
Dado que $U$ no depende de las velocidades generalizadas, uno tiene $\dfrac{\partial \mathcal{L}}{\partial \dot{q}_h} = \dfrac{\partial T}{\partial \dot{q}_h}$ y por tanto
$$
\mathcal{H} = 2\,T_2 + T_1 - (T_2 + T_1 + T_0 + U) = T_2 - T_0 - U = T_2 - T_0 + V .
$$
:::
::::

:::osservazione{#conservazione-energia titolo="Conservación de la energía mecánica con vínculos fijos"}
Con restricciones fijas, la energía cinética se reduce a $T_2$, por tanto, $T_0 = 0$ y la función Jacobi coincide con la energía mecánica:
$$
\mathcal{H} = T + V = E .
$$
Si además el potencial no depende del tiempo, el Lagrangiano no depende explícitamente del tiempo y la energía mecánica es constante. De esta manera, la conservación de la energía mecánica probada en el tema de la dinámica de los sistemas se recupera de la estructura de las ecuaciones de Lagrange. La integral de energía es la que se utiliza en los ejercicios con un grado de libertad para obtener la velocidad en una configuración prescrita sin integrar la ecuación de movimiento.
:::

:::esempio{titolo="Partícula sobre una guía giratoria"}
El punto $P$ de material de la masa $m$ desliza sobre una guía recta horizontal lisa, que gira con velocidad angular constante $\omega$ alrededor del eje vertical a través de su punto $O$; un resorte de longitud constante $k$ y de reposo cero conecta $P$ a $O$. La distancia $r$ de $P$ desde $O$ se toma como coordenada de Lagrangiano.

::struttura{nodi="O,0,0;P,2.4,0" linee="-3,0 3.4,0;0,0 0.34,0.24 0.82,-0.24 1.3,0.24 1.78,-0.24 2.12,0 2.4,0" coppie="-2 0,1,ω" etichette="1.1,-0.45,k" quote="O,P,r,-0.62" titolo="Guía que gira con velocidad angular constante $\omega$: la restricción se está moviendo, por lo tanto, la energía cinética contiene el término $T_0$"}

La guía es horizontal, por tanto, el peso se equilibra con la reacción de la guía y realiza cero trabajo virtual. La velocidad de $P$ tiene el componente $\dot{r}$ a lo largo de la guía y el componente $\omega\,r$ ortogonal a ella, por tanto
$$
T = \frac{1}{2}\,m\,\dot{r}^2 + \frac{1}{2}\,m\,\omega^2\,r^2 ,
\qquad
T_2 = \frac{1}{2}\,m\,\dot{r}^2 ,
\qquad
T_0 = \frac{1}{2}\,m\,\omega^2\,r^2 ,
$$
mientras que el potencial del resorte es $U = -\dfrac{1}{2}\,k\,r^2$. La ecuación de Lagrange da
$$
m\,\ddot{r} = m\,\omega^2\,r - k\,r ,
$$
donde el término $m\,\omega^2 r$ viene de $\dfrac{\partial T}{\partial r}$ y se interpreta en el bastidor móvil como una fuerza centrífuga. El Lagrangiano no depende explícitamente del tiempo, de ahí la función Jacobi
$$
\mathcal{H} = T_2 - T_0 + V = \frac{1}{2}\,m\,\dot{r}^2 - \frac{1}{2}\,m\,\omega^2\,r^2 + \frac{1}{2}\,k\,r^2
$$
permanece **constante** a lo largo del movimiento, mientras que la energía mecánica $T + V$ aumenta o disminuye, porque la restricción de movimiento funciona en el punto.
:::

## Ejemplos con uno y con dos grados de libertad

:::esempio{titolo="Disco que rueda sobre un plano inclinado"}
El disco homogéneo de masa $m$ y el radio $R$ ruedan sin deslizarse en un plano inclinado en un ángulo $\alpha$, en el plano vertical. La abscisa curvilínea $s$ del centro $G$ a lo largo del plano, medida hacia abajo, se toma como coordenada de Lagrangiano.

::struttura{poligoni="0,0 5,0 0,2.887" cerchi="2.132,2.580,0.8" punti="2.132,2.580,G,baricentro;1.732,1.887,C,centro" frecce="2.132,2.580,3.431,1.830,s" etichette="3.85,0.25,α" titolo="Disco que rueda sin deslizamiento: la restricción de rodadura pura deja un solo grado de libertad"}

La restricción de rodadura sin deslizamiento enlaza la velocidad angular con la velocidad del centro por $|\dot{\varphi}| = \dfrac{\dot{s}}{R}$, como se obtiene en el tema sobre la cinemática del cuerpo rígido. El momento de inercia del disco respecto al eje que pasa por $G$ y es perpendicular al plano del movimiento es $I_G = \dfrac{1}{2}\,m\,R^2$. Por el teorema de König,
$$
T = \frac{1}{2}\,m\,\dot{s}^2 + \frac{1}{2} \cdot \frac{1}{2}\,m\,R^2 \cdot \frac{\dot{s}^2}{R^2} = \frac{3}{4}\,m\,\dot{s}^2 .
$$
El centro desciende por la altura $s\sin\alpha$, por tanto, $U = -m\,g\,y_G = m\,g\,s\sin\alpha$ hasta una constante aditiva, y la ecuación de Lagrange da
$$
\frac{3}{2}\,m\,\ddot{s} = m\,g\sin\alpha ,
\qquad \text{es decir} \qquad
\ddot{s} = \frac{2}{3}\,g\sin\alpha .
$$
La aceleración es constante y menor que $g\sin\alpha$, que es el valor de un punto que se desliza sin rozamiento en el mismo plano, porque parte de la energía entra en el movimiento de rotación. La reacción del vínculo de rodadura no aparece en la ecuación, aunque su componente tangencial es diferente de cero: el punto de contacto tiene velocidad cero, por tanto, el trabajo virtual de la reacción es cero y la restricción es ideal.
:::

:::esempio{titolo="Péndulo doble"}
Las barras uniformes $OA$ y $AB$, cada una de la masa $m$ y la longitud $\ell$, están conectadas por una rótula lisa en $A$, mientras que $OA$ está articulada en el punto fijo $O$; el sistema se mueve en el plano vertical. Los ángulos $\vartheta_1$ y $\vartheta_2$ que las dos barras forman con la vertical hacia abajo se toman como coordenadas de Lagrange.

::struttura{nodi="O,0,0;A,0.761,-1.631;B,2.235,-2.663" aste="O-A;A-B" vincoli="O,cerniera,90" cerniere="A" tratteggi="0,0 0,-1.95;0.761,-1.631 0.761,-3.1" punti="0.38,-0.816,G_1,baricentro;1.498,-2.147,G_2,baricentro" etichette="0.16,-0.98,ϑ_1;0.95,-2.33,ϑ_2" titolo="Péndulo doble: dos grados de libertad y matriz cinética dependiendo de la configuración"}

La primera barra gira alrededor del eje fijo a través de $O$, por tanto su energía cinética es $\dfrac{1}{6}\,m\,\ell^2\,\dot{\vartheta}_1^2$. El centro de masa de la segunda barra tiene posición y velocidad
$$
G_2 - O = \left( \ell\sin\vartheta_1 + \frac{\ell}{2}\sin\vartheta_2 \right) \hat{\imath} - \left( \ell\cos\vartheta_1 + \frac{\ell}{2}\cos\vartheta_2 \right) \hat{\jmath} ,
\qquad
v_{G_2}^2 = \ell^2\,\dot{\vartheta}_1^2 + \frac{\ell^2}{4}\,\dot{\vartheta}_2^2 + \ell^2\,\dot{\vartheta}_1\,\dot{\vartheta}_2\cos(\vartheta_1 - \vartheta_2) ,
$$
y por el teorema de König, con $I_{G_2} = \dfrac{1}{12}\,m\,\ell^2$, la energía cinética total resulta ser
$$
T = \frac{2}{3}\,m\,\ell^2\,\dot{\vartheta}_1^2 + \frac{1}{6}\,m\,\ell^2\,\dot{\vartheta}_2^2 + \frac{1}{2}\,m\,\ell^2\,\dot{\vartheta}_1\,\dot{\vartheta}_2\cos(\vartheta_1 - \vartheta_2) .
$$
El potencial del peso de las dos barras es
$$
U = -m\,g\,y_{G_1} - m\,g\,y_{G_2} = \frac{1}{2}\,m\,g\,\ell\,(3\cos\vartheta_1 + \cos\vartheta_2) ,
$$
Las dos ecuaciones de Lagrange, divididas por $m\,\ell$, son
$$
\begin{cases}
\dfrac{4}{3}\,\ell\,\ddot{\vartheta}_1 + \dfrac{1}{2}\,\ell\cos(\vartheta_1 - \vartheta_2)\,\ddot{\vartheta}_2 + \dfrac{1}{2}\,\ell\sin(\vartheta_1 - \vartheta_2)\,\dot{\vartheta}_2^2 + \dfrac{3}{2}\,g\sin\vartheta_1 = 0 \\[8pt]
\dfrac{1}{3}\,\ell\,\ddot{\vartheta}_2 + \dfrac{1}{2}\,\ell\cos(\vartheta_1 - \vartheta_2)\,\ddot{\vartheta}_1 - \dfrac{1}{2}\,\ell\sin(\vartheta_1 - \vartheta_2)\,\dot{\vartheta}_1^2 + \dfrac{1}{2}\,g\sin\vartheta_2 = 0
\end{cases}
$$
Las dos ecuaciones están acopladas a través de los términos en $\cos(\vartheta_1 - \vartheta_2)$ y $\sin(\vartheta_1 - \vartheta_2)$, que provienen del término mixto de la energía cinética. Las restricciones son fijas y la carga es conservativa, por tanto, la energía mecánica $E = T - U$ es una primera integral del movimiento.
:::

## Resultados del método de Lagrange

:::osservazione{#confronto-cardinali titolo="Comparación con las ecuaciones cardinales"}
Para un sistema con un grado de libertad, la ecuación de Lagrange y la segunda ecuación cardinal escrita con un polo adecuado dan la misma ecuación de movimiento, como se ve en el péndulo compuesto y en el disco rodante. La diferencia se ve en sistemas de varios cuerpos: las ecuaciones cardinales deben escribirse para cada cuerpo y contener las reacciones de las rótulas internas, que luego se eliminan, mientras que las ecuaciones de Lagrange ya son tantos como los grados de libertad y no contienen esas reacciones. El método de Lagrange no proporciona las reacciones de las restricciones ideales; para calcular una reacción se suprime la restricción correspondiente, se reemplaza por una fuerza activa desconocida y se usa el grado adicional de libertad, como en el tema sobre el trabajo virtual y el potencial, o de lo contrario se escribe una ecuación cardinal para el cuerpo en cuestión.
:::

:::attenzione
Las ecuaciones de Lagrange en la forma probada requieren que las restricciones sean holonómicas e ideales: si una restricción hace un trabajo virtual diferente de cero, las reacciones no se eliminan de la relación simbólica de la dinámica y las ecuaciones no se mantienen.

Un ejemplo es un disco que se desliza por una guía rugosa. El punto de contacto tiene velocidad distinta de cero, el rozamiento cinético tiene una componente opuesta a esa velocidad y su trabajo virtual es negativo. En ese caso, el rozamiento se trata como una fuerza activa, calculando su componente lagrangiano $Q^{*}$ a partir del trabajo virtual, y las ecuaciones se escriben en la forma con la carga no conservativa en el lado derecho.
:::
