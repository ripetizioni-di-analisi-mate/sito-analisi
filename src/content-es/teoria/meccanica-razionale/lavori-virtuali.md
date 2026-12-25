---
titolo: "Trabajo virtual, potencial y equilibrio"
sommario: "Trabajo de una fuerza, potencial de las fuerzas conservativas, componentes lagrangianas del sistema de fuerzas y principio de los trabajos virtuales, que permite hallar las configuraciones de equilibrio de un sistema con vínculos y calcular las reacciones vinculares."
---

## El trabajo de una fuerza

:::richiamo{titolo="Integral de línea de un campo vectorial"}
Sea $\vec{F}$ un campo vectorial continuo y sea $\gamma$ una curva regular con los puntos finales $P_1$ y $P_2$, descritos por la parametrización $P(u)$ con $u \in [u_1, u_2]$. La línea integral de $\vec{F}$ a lo largo de $\gamma$ es
$$
\int_\gamma \vec{F} \cdot dP = \int_{u_1}^{u_2} \vec{F}\big(P(u)\big) \cdot \frac{dP}{du}\,du ,
$$
y su valor no depende de la parametrización elegida, siempre que la dirección del viaje siga siendo la misma. Vea el tema sobre integrales de línea y formas diferenciales en Análisis Matemático 2.
:::

:::definizione{#lavoro-di-una-forza titolo="El trabajo de una fuerza"}
Sea $\vec{F}$ una fuerza aplicada en el punto $P$ y sea $dP$ el desplazamiento infinitesimal de su punto de aplicación. El **trabajo elemental** de la fuerza es el producto escalar
$$
dL = \vec{F} \cdot dP .
$$
El trabajo elemental es positivo cuando la fuerza y el desplazamiento forman un ángulo agudo, cero cuando los dos vectores son ortogonales y negativo cuando el ángulo es obtuso. Si el punto de aplicación se desplaza a lo largo de la curva $\gamma$ desde la posición $P_1$ hasta la posición $P_2$, el **trabajo** de la fuerza a lo largo de $\gamma$ es
$$
L = \int_\gamma \vec{F} \cdot dP ,
$$
medido en julios, con $1\,\mathrm{J} = 1\,\mathrm{N}\,\mathrm{m}$. Para una fuerza constante la integral depende solamente de los puntos finales, por tanto, $L = \vec{F} \cdot (P_2 - P_1)$. El peso $-mg\,\hat{\jmath}$ de una partícula que pasa desde la altura $y_1$ a la altura $y_2$ hace por tanto, el trabajo $mg\,(y_1 - y_2)$, positivo cuando la partícula desciende.

::struttura{linee="0,0 0.8,0.55 1.6,0.9 2.4,1.1 3.2,1.25 4,1.5" punti="2.4,1.1,P" forze="2.4 1.1,1,0.75,F" frecce="2.4,1.1,3.18,1.25,dP" etichette="0.05,-0.4,P_1;4.05,1.75,P_2" titolo="El trabajo elemental $dL = \vec{F} \cdot dP$ depende del ángulo entre la fuerza y el desplazamiento del punto de aplicación"}

:::

:::definizione{#lavoro-di-un-sistema-di-forze titolo="Trabajo y potencia de un sistema de fuerzas"}
Se debe actuar sobre un sistema material mediante las fuerzas $\vec{F}_1, \dots, \vec{F}_n$, aplicadas respectivamente en los puntos $P_1, \dots, P_n$. **El trabajo elemental del sistema de fuerzas** es la suma de las obras elementales.
$$
dL = \sum_{i=1}^{n} \vec{F}_i \cdot dP_i ,
$$
La **potencia** del sistema de fuerza es
$$
\Pi = \sum_{i=1}^{n} \vec{F}_i \cdot \vec{v}_{P_i} ,
$$
$dL = \Pi\,dt$ y la potencia se mide en vatios. Un par de momentos $\mathcal{M}\,\hat{k}$ aplicados a un cuerpo rígido que gira con velocidad angular $\dot{\vartheta}\,\hat{k}$ tiene potencia $\mathcal{M}\,\dot{\vartheta}$ y trabajo elemental $\mathcal{M}\,d\vartheta$, porque su resultante es cero y su momento es el mismo con respecto a cada polo.
:::

## Fuerzas conservativas y potencial

:::definizione{#forza-conservativa titolo="Fuerza conservativa y potencial"}
Sea $\vec{F}(P)$ una fuerza que dependa solamente de la posición de su punto de aplicación, definido en una región conectada $D$ del espacio. La fuerza es **conservativa** si existe una función $U : D \to \mathbb{R}$, llamada **potencial**, tal que
$$
\vec{F} = \operatorname{grad} U .
$$
A través de la mecánica analítica se adopta esta convención, con el signo más delante del gradiente, y la función $V = -U$ se llama **energía potencial**, y, por tanto, esa $\vec{F} = -\operatorname{grad} V$; la energía mecánica de un sistema es $E = T + V$, donde $T$ es la energía cinética. El potencial se determina hasta una constante aditiva, dado que dos funciones con el mismo gradiente en una región conectada difieren en una constante. La constante se descarta sin consecuencias, porque las configuraciones de trabajo y equilibrio dependen solo de las derivadas de $U$.
:::

::::teorema{#lavoro-di-una-forza-conservativa titolo="El trabajo de una fuerza conservativa"}
Sea $\vec{F} = \operatorname{grad} U$ una fuerza conservadora sobre la región $D$ y sea $\gamma \subset D$ una curva regular con los puntos finales $P_1$ y $P_2$. Entonces
$$
L = U(P_2) - U(P_1) = V(P_1) - V(P_2) ,
$$
Por tanto, el trabajo depende solo de la posición inicial y de la posición final, y no de la curva recorrida; en una curva cerrada, el trabajo es cero. Una vez que se conoce el potencial, el trabajo se obtiene sin calcular la integral de línea. La fuerza elástica de la constante $k$ que tira de una partícula hacia el origen tiene potencial $U = -\dfrac{1}{2}\,k\,r^2$, donde $r$ es la distancia desde el origen; su trabajo de $r_1 = \ell$ a $r_2 = 2\ell$ es por tanto, $-\dfrac{3}{2}\,k\,\ell^2$, cualquiera que sea la trayectoria que se siga.

:::dimostrazione
Sea $P(u)$, con $u \in [u_1, u_2]$, una parametrización regular de $\gamma$, con $P(u_1) = P_1$ y $P(u_2) = P_2$. La función compuesta $u \mapsto U\big(P(u)\big)$ es diferenciable y, por la regla de la cadena,
$$
\frac{d}{du}\,U\big(P(u)\big) = \operatorname{grad} U\big(P(u)\big) \cdot \frac{dP}{du} = \vec{F}\big(P(u)\big) \cdot \frac{dP}{du} .
$$
El entero de la obra es, por tanto, la derivada de $U\big(P(u)\big)$, por tanto, por el teorema fundamental del cálculo
$$
L = \int_{u_1}^{u_2} \frac{d}{du}\,U\big(P(u)\big)\,du = U(P_2) - U(P_1) .
$$
La expresión obtenida contiene solo los puntos finales, por tanto, el trabajo no depende de la curva; si $P_2 = P_1$ la diferencia es cero.
:::
::::

:::osservazione{#potenziale-di-un-sistema titolo="Potencial de un sistema de fuerzas"}
Sea $\vec{F}_1, \dots, \vec{F}_n$ fuerzas conservadoras con potenciales $U_1, \dots, U_n$. El trabajo elemental del sistema de fuerza es la suma de las obras elementales, por tanto, el sistema de fuerza general es conservador y su potencial es
$$
U = \sum_{i=1}^{n} U_i .
$$
Para un sistema hecho de barras, discos, partículas y resortes, se escribe un término para el peso de cada cuerpo y un término para cada resorte. La resistencia viscosa $-h\,\vec{v}$ no es conservadora, dado que no es una función de la posición sola.
:::

## Potenciales estándar

Los tres potenciales que siguen cubren casi todos los sistemas de fuerza de los ejercicios.

::::teorema{#potenziale-del-peso titolo="Potencial del peso"}
Dejemos que un sistema material tenga masa total $M$ y centro de masa $G$, sujeto al campo gravitatorio $-g\,\hat{\jmath}$ con $\hat{\jmath}$ vertical y apuntando hacia arriba. El peso del sistema es conservador y tiene potencial
$$
U = -M g\,y_G ,
$$
donde $y_G$ es la altura del centro de masa y la energía potencial $V = M g\,y_G$. Para escribir el potencial del peso es suficiente tener la altura del centro de masa en función de las coordenadas generalizadas. Una barra homogénea de masa $m$ y longitud $\ell$, articulada en el origen e inclinada por el ángulo $\vartheta$ con respecto a la vertical hacia abajo, tiene su centro de masa en el punto medio, a la altura $y_G = -\dfrac{\ell}{2}\cos\vartheta$, por tanto, $U = \dfrac{m g \ell}{2}\cos\vartheta$.

::struttura{nodi="O,0,0;A,1.6,-2.2" aste="O-A" vincoli="O,cerniera,90" punti="0.8,-1.1,G,baricentro" tratteggi="0,0 0,-2.6;-1.1,-1.1 0.8,-1.1" forze="0.8 -1.1,0,-0.9,mg" etichette="0.32,-1,ϑ;-1.45,-1.1,y_G" titolo="El potencial del peso de una barra depende solo de la altura $y_G$ del centro de masa"}

:::dimostrazione
El peso del punto $P_i$ de masa $m_i$ es $-m_i g\,\hat{\jmath}$, y la función $-m_i g\,y_i$ tiene gradiente $-m_i g\,\hat{\jmath}$, por tanto, el peso de cada punto individual es conservador con potencial $-m_i g\,y_i$. Por la aditividad de los potenciales de un sistema de fuerzas
$$
U = -g \sum_{i=1}^{N} m_i\,y_i .
$$
La definición de centro de masa da $M\,y_G = \sum_i m_i\,y_i$, como se ve en el tema sobre geometría de masas; la sustitución da $U = -M g\,y_G$. Para un sistema continuo, la suma es una integral y el argumento es el mismo.
:::
::::

::::teorema{#potenziale-della-molla titolo="Potencial de un resorte"}
Un **resorte ideal** de constante elástica $k$ y longitud natural $\ell_0$, cuyos extremos se encuentran en los puntos $A$ y $B$ del sistema, ejerce sobre $A$ la fuerza
$$
\vec{F}_A = -k\,(\ell - \ell_0)\,\frac{A - B}{\ell} ,
\qquad
\ell = |A - B| ,
$$
$B$ la fuerza opuesta. El par de fuerzas es conservador con potencial
$$
U = -\frac{1}{2}\,k\,(\ell - \ell_0)^2 ,
$$
una función de la distancia $\ell$ entre los extremos solos. En los ejercicios se calcula $\ell$ como una función de las coordenadas y sustitutos generalizados. Con $\ell_0 = 0$ el potencial se convierte en $U = -\dfrac{1}{2}\,k\,\ell^2$, y la misma expresión se mantiene cuando uno de los dos extremos es un punto fijo, porque en ese caso la fuerza aplicada en el punto fijo funciona a cero.

::struttura{nodi="A,0,0;B,4,0" linee="0,0 0.5,0 0.75,0.35 1.25,-0.35 1.75,0.35 2.25,-0.35 2.75,0.35 3.25,-0.35 3.5,0 4,0" forze="A,0.95,0,F_A;B,-0.95,0,F_B" quote="A,B,ℓ,1" etichette="2,0.75,k" titolo="Primavera de constante $k$ entre los puntos $A$ y $B$: el potencial $U = -\dfrac{1}{2}\,k\,(\ell - \ell_0)^2$ depende solo de la distancia $\ell$"}

:::dimostrazione
Set $\vec{w} = A - B$, y, por tanto, eso $\ell = |\vec{w}|$ y $\vec{F}_A = -k\,\dfrac{\ell - \ell_0}{\ell}\,\vec{w}$. El trabajo elemental del par de fuerzas es
$$
dL = \vec{F}_A \cdot dA + \vec{F}_B \cdot dB = -k\,\frac{\ell - \ell_0}{\ell}\,\vec{w} \cdot (dA - dB) = -k\,\frac{\ell - \ell_0}{\ell}\,\vec{w} \cdot d\vec{w} ,
$$
Dado que $\vec{F}_B = -\vec{F}_A$ y $dA - dB = d\vec{w}$. De la igualdad $\vec{w} \cdot \vec{w} = \ell^2$, diferenciada, se deduce que $\vec{w} \cdot d\vec{w} = \ell\,d\ell$, por tanto
$$
dL = -k\,(\ell - \ell_0)\,d\ell = d\!\left[ -\frac{1}{2}\,k\,(\ell - \ell_0)^2 \right] .
$$
El trabajo elemental es, por tanto, el diferencial de la función $-\dfrac{1}{2}\,k\,(\ell - \ell_0)^2$, que es, por tanto, el potencial del par de fuerzas elásticas.
:::
::::

:::teorema{#potenziale-forza-centrale titolo="Potencial de una fuerza central"}
Sea el $O$ un punto fijo, sea el $r = |P - O|$ y sea el $\hat{u} = \dfrac{P - O}{r}$. Una fuerza de la forma $\vec{F} = f(r)\,\hat{u}$, con $f$ continua, se llama **central** y es conservadora con potencial una antiderivada de $f$,
$$
U(r) = \int f(r)\,dr ,
$$
Dado que $\operatorname{grad} U(r) = U'(r)\,\operatorname{grad} r = f(r)\,\hat{u}$. La fuerza elástica que retrocede hacia $O$ tiene $f(r) = -k\,r$, por tanto, $U = -\dfrac{1}{2}\,k\,r^2$; la atracción gravitacional de una masa $M$ colocada en $O$ tiene $f(r) = -\dfrac{G\,m\,M}{r^2}$, por tanto, $U = \dfrac{G\,m\,M}{r}$. Estos potenciales se utilizan en la dinámica de una partícula para movimientos conservadores unidimensionales y para movimientos keplerianos.
:::

:::esempio{titolo="Potencial de una barra con un resorte"}
Una barra homogénea $OA$, de masa $m$ y longitud $\ell$, está articulada en el origen $O$ y se mueve en el plano vertical $Oxy$. Un muelle de longitud natural constante $k$ y cero conecta el extremo $A$ al punto fijo $B = (0, \ell)$. El ángulo $\vartheta$ entre la barra y la vertical hacia abajo, medido en sentido antihorario, se toma como la coordenada generalizada, y, por tanto, que
$$
A - O = \ell\,(\sin\vartheta\,\hat{\imath} - \cos\vartheta\,\hat{\jmath}) ,
\qquad
y_G = -\frac{\ell}{2}\cos\vartheta .
$$
La longitud del resorte se obtiene a partir del cuadrado de la distancia,
$$
\ell_{AB}^{\,2} = \ell^2\sin^2\vartheta + (-\ell\cos\vartheta - \ell)^2 = \ell^2\,(2 + 2\cos\vartheta) ,
$$
por tanto, sumando el potencial del peso y el del resorte,
$$
U(\vartheta) = \frac{m g \ell}{2}\cos\vartheta - \frac{1}{2}\,k\,\ell^2\,(2 + 2\cos\vartheta) = \left( \frac{m g \ell}{2} - k\,\ell^2 \right)\cos\vartheta - k\,\ell^2 .
$$
El último término es constante y puede descartarse. El sistema reaparece en las configuraciones de equilibrio y en el cálculo de la reacción de la rótula.

::struttura{nodi="O,0,0;A,1.3,-1.8;B,0,2.2" aste="O-A" vincoli="O,cerniera,90" punti="0.65,-0.9,G,baricentro" linee="0.00,2.20 0.12,1.82 0.40,1.69 0.11,1.14 0.66,0.88 0.37,0.33 0.93,0.07 0.64,-0.48 1.19,-0.74 0.90,-1.29 1.18,-1.42 1.30,-1.80" tratteggi="0,0 0,-2.2" forze="0.65 -2.35,0,-0.6,mg" etichette="0.3,-0.85,ϑ;1.25,0.8,k" titolo="Barra articulada en $O$ con un muelle entre $A$ y el punto fijo $B = (0, \ell)$"}

:::

## Desplazamientos virtuales y trabajo virtual

:::richiamo{titolo="Desplazamientos virtuales"}
Dejemos que un sistema tenga restricciones holonómicas, con $n$ grados de libertad y coordenadas generalizadas $q_1, \dots, q_n$, y, por tanto, que la posición de cada uno de sus puntos sea $P_i = P_i(q_1, \dots, q_n, t)$. El **desplazamiento virtual** del punto $P_i$ partiendo de una configuración dada es
$$
\delta P_i = \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,\delta q_h ,
$$
donde el tiempo se mantiene fijo y las variaciones $\delta q_h$ son arbitrarias e independientes si las restricciones son bilaterales. Con restricciones fijas, los desplazamientos virtuales coinciden con los posibles desplazamientos, mientras que con restricciones móviles las dos familias son diferentes. Ver el tema sobre restricciones y coordenadas generalizadas.
:::

:::definizione{#lavoro-virtuale titolo="Trabajo virtual"}
Sea $\vec{F}_1, \dots, \vec{F}_N$ un sistema de fuerzas aplicado en los puntos $P_1, \dots, P_N$ de un sistema restringido. El **trabajo virtual** del sistema de fuerza, en relación con un desplazamiento virtual fijo, es
$$
\delta L = \sum_{i=1}^{N} \vec{F}_i \cdot \delta P_i .
$$
Las fuerzas se evalúan en la configuración a partir de la cual se inicia, por tanto, $\delta L$ es una función lineal de las variaciones $\delta q_h$. Se distinguen las **fuerzas activas**, conocidas como funciones de la configuración, y las **reacciones de los vínculos**, que son desconocidas. Sus trabajos virtuales se indican mediante $\delta L^{(a)}$ y $\delta L^{(v)}$.

::struttura{nodi="A,0,2.4;B,3.2,0" aste="A-B" vincoli="A,carrello,180;B,carrello" linee="0,-0.2 0,3.1;-0.3,0 4.1,0" tratteggi="0,1.9 3.6,0" punti="1.6,1.2,G,baricentro" frecce="0,2.4,0,1.9,δA;3.2,0,3.62,0,δB" titolo="Desplazamiento virtual de una barra con sus extremos en dos guías: la configuración discontinua es la desplazada"}

:::

:::definizione{#componenti-lagrangiane titolo="Componentes lagrangianas de un sistema de fuerzas"}
Considérese un sistema con vínculos holónomos y coordenadas generalizadas $q_1, \dots, q_n$. Sustituyendo en la expresión del trabajo virtual los desplazamientos virtuales de los puntos de aplicación da
$$
\delta L = \sum_{i=1}^{N} \vec{F}_i \cdot \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,\delta q_h = \sum_{h=1}^{n} Q_h\,\delta q_h ,
$$
donde el número
$$
Q_h = \sum_{i=1}^{N} \vec{F}_i \cdot \frac{\partial P_i}{\partial q_h}
$$
se llama **componente lagrangiana del sistema de fuerzas** correspondiente a la coordenada $q_h$. El trabajo virtual se escribe como una suma de $n$ términos, uno para cada grado de libertad, y los $Q_h$ son las cantidades que aparecen en las ecuaciones de equilibrio y en las ecuaciones de Lagrange. Si $q_h$ es un ángulo, el correspondiente $Q_h$ tiene las dimensiones de un momento; si $q_h$ es una longitud, tiene las dimensiones de una fuerza.
:::

::::teorema{#componenti-lagrangiane-conservative titolo="Componentes lagrangianas de un sistema de fuerzas conservativo"}
Sea el sistema de fuerza activa conservador, con potencial $U$, y que las restricciones sean fijas, y, por tanto, que el potencial, expresado en las coordenadas generalizadas, sea la función $U(q_1, \dots, q_n)$. Entonces
$$
Q_h = \frac{\partial U}{\partial q_h} ,
\qquad h = 1, \dots, n .
$$
Los componentes de Lagrange se obtienen por tanto mediante la diferenciación de una sola función, y esto hace que el potencial sea la herramienta más rápida para escribir las ecuaciones de equilibrio de un sistema conservador.

:::dimostrazione
Sea $U$ el potencial del sistema de fuerza en función de las posiciones de los puntos, y, por tanto, ese $\vec{F}_i = \operatorname{grad}_{P_i} U$. La función compuesta $U\big(P_1(q), \dots, P_N(q)\big)$ se diferencia con respecto a $q_h$ por la regla de la cadena.
$$
\frac{\partial U}{\partial q_h} = \sum_{i} \operatorname{grad}_{P_i} U \cdot \frac{\partial P_i}{\partial q_h} = \sum_{i} \vec{F}_i \cdot \frac{\partial P_i}{\partial q_h} = Q_h .
$$
:::
::::

::::teorema{#lavoro-virtuale-di-un-rigido titolo="Trabajo virtual de un sistema de fuerzas sobre un sólido rígido"}
Que se dé un cuerpo rígido, que $\Omega$ sea uno de sus puntos y que $\delta\vec{\vartheta}$ sea la rotación virtual infinitesimal. Los desplazamientos virtuales de los puntos del cuerpo rígido son
$$
\delta P = \delta\Omega + \delta\vec{\vartheta} \wedge (P - \Omega) ,
$$
y el trabajo virtual de un sistema de fuerzas con el momento resultante $\vec{R}$ y la resultante $\vec{M}_\Omega$ es
$$
\delta L = \vec{R} \cdot \delta\Omega + \vec{M}_\Omega \cdot \delta\vec{\vartheta} .
$$
El trabajo virtual sobre un cuerpo rígido depende por tanto de las fuerzas solamente a través de $\vec{R}$ y $\vec{M}_\Omega$, por tanto dos sistemas equivalentes de fuerzas hacen el mismo trabajo virtual. En el plano, con $\delta\vec{\vartheta} = \delta\vartheta\,\hat{k}$, la expresión se convierte en $\delta L = \vec{R} \cdot \delta\Omega + M_\Omega\,\delta\vartheta$: para una barra que gira alrededor de la rótula fija $\Omega$, se tiene $\delta\Omega = \vec{0}$ y $\delta L = M_\Omega\,\delta\vartheta$.

:::dimostrazione
La fórmula para los desplazamientos virtuales de un cuerpo rígido se sigue de la fórmula fundamental de la cinemática de cuerpo rígido, multiplicada por el intervalo de tiempo y con el tiempo fijo; véase el tema sobre la cinemática de un cuerpo rígido. Sustituirlo en el trabajo virtual da
$$
\delta L = \sum_{i} \vec{F}_i \cdot \delta\Omega + \sum_{i} \vec{F}_i \cdot \big( \delta\vec{\vartheta} \wedge (P_i - \Omega) \big) .
$$
La primera suma es $\vec{R} \cdot \delta\Omega$. En el segundo se usa la identidad del producto $\vec{a} \cdot (\vec{b} \wedge \vec{c}) = \vec{b} \cdot (\vec{c} \wedge \vec{a})$ triple escalar con $\vec{a} = \vec{F}_i$, $\vec{b} = \delta\vec{\vartheta}$ y $\vec{c} = P_i - \Omega$, de donde
$$
\sum_{i} \vec{F}_i \cdot \big( \delta\vec{\vartheta} \wedge (P_i - \Omega) \big) = \delta\vec{\vartheta} \cdot \sum_{i} (P_i - \Omega) \wedge \vec{F}_i = \vec{M}_\Omega \cdot \delta\vec{\vartheta} .
$$
:::
::::

## Vínculos ideales

:::definizione{#vincolo-ideale titolo="Vínculo ideal"}
Una restricción se llama **ideal**, o perfecta, si las reacciones que puede ejercer son todos y solo aquellos sistemas de fuerzas cuyo trabajo virtual satisface
$$
\delta L^{(v)} \geq 0
$$
por cada desplazamiento virtual del sistema restringido. Si la restricción es bilateral, cada desplazamiento virtual es reversible, es decir, $-\delta P_i$ es nuevamente virtual, por tanto, $\delta L^{(v)} \geq 0$ y $-\delta L^{(v)} \geq 0$ se mantienen unidos, por tanto, $\delta L^{(v)} = 0$: las reacciones de una restricción bilateral ideal hacen cero trabajo virtual. La definición identifica las reacciones sin conocerlas una por una, y esto hace posible eliminarlas de las ecuaciones de equilibrio.
:::

:::osservazione{#vincoli-ideali-esempi titolo="Qué restricciones son ideales"}
El soporte liso, el rodillo liso, la rótula lisa, el soporte fijo, el manguito liso, la cuerda inextensible y el contacto con la rodadura sin deslizamiento son ideales. En la rótula lisa la reacción se aplica en un punto fijo, cuyo desplazamiento virtual es cero, por tanto, el trabajo virtual es cero; en el soporte liso la reacción es normal a la superficie y el desplazamiento virtual es tangente, por tanto los dos vectores son ortogonales; en laminación pura la reacción se aplica en el punto de contacto, que tiene velocidad cero y, por tanto, desplazamiento virtual cero. Las reacciones internas de una restricción de rigidez y las de una rótula interna lisa también hacen un trabajo virtual nulo en general, porque las dos fuerzas que intercambian los cuerpos son opuestas y actúan sobre puntos que se desplazan de la misma manera.
:::

:::attenzione
El rozamiento deslizante hace que la restricción no sea ideal. Una partícula que descansa sobre un plano rugoso recibe una reacción con una componente tangencial opuesta al desplazamiento, por tanto, $\delta L^{(v)} < 0$ para los desplazamientos virtuales distintos del cero, y no se aplica el principio de trabajo virtual. El equilibrio de un cuerpo descansando con rozamiento se estudia con las ecuaciones cardinales de la estática y con la ley de Coulomb-Morin, como se ve en el tema de las restricciones y coordenadas generalizadas.
:::

## El principio del trabajo virtual

::::teorema{#principio-dei-lavori-virtuali titolo="Principio del trabajo virtual"}
Dejemos que un sistema material tenga restricciones holonómicas fijas e ideales, sujetas al sistema de fuerza activa $\vec{F}_1, \dots, \vec{F}_N$. Una configuración $C$ es una configuración de equilibrio si y solo si
$$
\delta L^{(a)} \leq 0
$$
por cada desplazamiento virtual que comienza desde $C$. Si todas las restricciones son bilaterales, la condición se convierte en
$$
\delta L^{(a)} = 0 ,
$$
y esta es la forma utilizada en la gran mayoría de los problemas. El principio proporciona las ecuaciones de equilibrio sin las reacciones de los vínculos que aparecen en ellas, por tanto, hace posible encontrar las configuraciones de equilibrio de un sistema con muchas restricciones escribiendo una única ecuación escalar para cada grado de libertad.

::struttura{poligoni="0,0 3.4,0 3.4,1.9 0,1.9" nodi="Ω,0.6,0.6" punti="2.4,1.2,P" forze="2.4 1.2,0.9,0.6,F_i" frecce="0.6,0.6,1.3,0.95,δΩ" coppie="1.75 0.55,1,δϑ" titolo="Desplazamiento virtual de un cuerpo rígido: la traslación $\delta\Omega$ y la rotación $\delta\vartheta$ determinan $\delta P$ en cada punto"}

:::dimostrazione
La afirmación se demuestra para un cuerpo rígido restringido, el caso en el que las ecuaciones cardinales de la estática son necesarias y suficientes para el equilibrio, como se ve en el tema sobre la estática de los sistemas. Sea $\Omega$ un punto del cuerpo rígido, y sea $\vec{R}^{(a)}$, $\vec{M}_\Omega^{(a)}$ el momento resultante y la resultante de las fuerzas activas, $\vec{R}^{(v)}$, $\vec{M}_\Omega^{(v)}$ las de las reacciones.

Supongamos que $C$ es una configuración de equilibrio. Entonces las ecuaciones cardinales se satisfacen,
$$
\begin{cases}
\vec{R}^{(a)} + \vec{R}^{(v)} = \vec{0} \\[4pt]
\vec{M}_\Omega^{(a)} + \vec{M}_\Omega^{(v)} = \vec{0}
\end{cases}
$$
Por el trabajo virtual de un sistema de fuerzas sobre un cuerpo rígido, tomando el producto escalar de la primera ecuación con $\delta\Omega$ y del segundo con $\delta\vec{\vartheta}$ y sumando, se obtiene $\delta L^{(a)} + \delta L^{(v)} = 0$ por cada desplazamiento virtual. Las restricciones son ideales, por tanto, $\delta L^{(v)} \geq 0$, por tanto, $\delta L^{(a)} = -\delta L^{(v)} \leq 0$.

Supongamos a la inversa que $\delta L^{(a)} \leq 0$ por cada desplazamiento virtual, y consideremos el sistema de fuerzas con la resultante $-\vec{R}^{(a)}$ y el momento $-\vec{M}_\Omega^{(a)}$. Su trabajo virtual es
$$
-\vec{R}^{(a)} \cdot \delta\Omega - \vec{M}_\Omega^{(a)} \cdot \delta\vec{\vartheta} = -\delta L^{(a)} \geq 0 ,
$$
Por tanto, es un sistema de reacciones que la restricción ideal puede ejercer. Con estas reacciones se satisfacen las dos ecuaciones cardinales, y dado que para un cuerpo rígido son suficientes para el equilibrio, la configuración $C$ es una configuración de equilibrio. Para un sistema de varios cuerpos rígidos conectados, el argumento se repite en cada cuerpo, teniendo en cuenta que el trabajo virtual de las reacciones internas de las restricciones de conexión ideales es cero.
:::
::::

:::osservazione{#plv-e-equazioni-cardinali titolo="Comparación con las ecuaciones cardinales"}
Las ecuaciones cardinales de la estática y el principio del trabajo virtual dan las mismas configuraciones de equilibrio, pero requieren cálculos diferentes. Las ecuaciones cardinales también contienen las reacciones de los vínculos, por tanto, para un sistema de $c$ cuerpos en el plano se escriben $3c$ ecuaciones y se resuelve el sistema para las reacciones y las coordenadas. El principio del trabajo virtual elimina las reacciones y da $n$ ecuaciones, una por cada grado de libertad. Para un sistema con un grado de libertad hecho de tres barras, el primer método conduce a nueve ecuaciones, la segunda a una sola.
:::

## Configuraciones de equilibrio

::::teorema{#equilibrio-stazionarieta-del-potenziale titolo="Equilibrio y condición estacionaria del potencial"}
Dejemos que un sistema tenga restricciones holonómicas fijas, ideales y bilaterales, con $n$ grados de libertad y coordenadas generalizadas $q_1, \dots, q_n$, y dejemos que el sistema de fuerza activa sea conservador con potencial $U(q_1, \dots, q_n)$ de clase $C^1$. Una configuración es una configuración de equilibrio si y solo si es un punto estacionario del potencial, es decir,
$$
\begin{cases}
\dfrac{\partial U}{\partial q_1} = 0 \\[6pt]
\;\;\vdots \\[4pt]
\dfrac{\partial U}{\partial q_n} = 0
\end{cases}
$$
Las configuraciones de equilibrio de un sistema conservador se encuentran por tanto escribiendo el potencial y estableciendo sus derivadas parciales iguales a cero, y también son los puntos estacionarios de la energía potencial $V = -U$. Para $n = 1$ se resuelve la ecuación única $U'(q) = 0$.

:::dimostrazione
Las restricciones son ideales y bilaterales, por tanto, por el principio de trabajo virtual, la configuración es una configuración de equilibrio si y solo si $\delta L^{(a)} = 0$ para cada desplazamiento virtual. El sistema de fuerza es conservador y las restricciones son fijas, por tanto, por los componentes de Lagrange de un sistema de fuerza conservador
$$
\delta L^{(a)} = \sum_{h=1}^{n} Q_h\,\delta q_h = \sum_{h=1}^{n} \frac{\partial U}{\partial q_h}\,\delta q_h .
$$
Las restricciones son bilaterales, por tanto, las variaciones $\delta q_1, \dots, \delta q_n$ son arbitrarias e independientes. La elección de $\delta q_h = 1$ y todos los demás cero da $\dfrac{\partial U}{\partial q_h} = 0$ por cada $h$; a la inversa, si todas las derivadas parciales son cero, la suma es cero para cada elección de las variaciones.
:::
::::

:::esempio{titolo="Configuraciones de equilibrio de la barra con el resorte"}
Para la barra articulada en $O$ con el resorte entre $A$ y $B = (0, \ell)$, el potencial calculado previamente es
$$
U(\vartheta) = \left( \frac{m g \ell}{2} - k\,\ell^2 \right)\cos\vartheta - k\,\ell^2 ,
$$
Por consiguiente
$$
U'(\vartheta) = -\left( \frac{m g \ell}{2} - k\,\ell^2 \right)\sin\vartheta .
$$
Si $k \neq \dfrac{m g}{2 \ell}$ el coeficiente es diferente de cero, por tanto, la ecuación $U'(\vartheta) = 0$ es equivalente a $\sin\vartheta = 0$ y las configuraciones de equilibrio son dos, $\vartheta = 0$ con la barra vertical y apuntando hacia abajo y $\vartheta = \pi$ con la barra vertical y apuntando hacia arriba. Si en cambio $k = \dfrac{m g}{2 \ell}$ el potencial es constante, por tanto **cada configuración es una configuración de equilibrio**: en ese caso el momento del resorte con respecto a $O$ equilibra el momento del peso para cada valor de $\vartheta$.

::grafico{f="0.6*cos(x)-1;-0.6*cos(x)-1;-1" xmin=-3.4 xmax=3.4 ymin=-1.9 ymax=-0.2 nomi="ϑ,U" legenda="k < \dfrac{mg}{2\ell};k > \dfrac{mg}{2\ell};k = \dfrac{mg}{2\ell}" titolo="El potencial $U(\vartheta)$ en unidades de $k\,\ell^2$: los puntos estacionarios son $\vartheta = 0$ y $\vartheta = \pi$, y en el caso $k = \dfrac{mg}{2\ell}$ el potencial es constante"}

:::

:::attenzione
La ecuación $U'(\vartheta) = 0$ identifica las configuraciones de equilibrio y no dice nada sobre su estabilidad. En el ejemplo de la barra con el resorte, con $k < \dfrac{m g}{2 \ell}$ las dos configuraciones $\vartheta = 0$ y $\vartheta = \pi$ son ambas configuraciones de equilibrio, pero la primera es estable y la segunda inestable. La estabilidad se estudia con el teorema de Lagrange-Dirichlet y con la matriz hessiana de la energía potencial, en el tema sobre equilibrio, estabilidad y pequeñas oscilaciones.
:::

## Reacciones vinculares mediante el trabajo virtual

::::teorema{#reazione-vincolare-con-il-plv titolo="Cálculo de una reacción vincular"}
Que un sistema esté en equilibrio en la configuración $C$, con restricciones ideales y bilaterales, y que la reacción $\vec{\Phi}$ de una de las restricciones, aplicada en el punto $P$, sea desconocida. Esa restricción se elimina y la fuerza $\vec{\Phi}$ se aplica al sistema en $P$ como una fuerza activa. El sistema así obtenido tiene más grados de libertad. Los vínculos que quedan siguen siendo ideales y bilaterales, y la configuración $C$ también es de equilibrio para este sistema. Por el principio de los trabajos virtuales se obtiene
$$
\delta L^{(a)} + \vec{\Phi} \cdot \delta P = 0
$$
por cada desplazamiento virtual del sistema liberado. Al elegir los desplazamientos virtuales que hacen posibles las coordenadas añadidas, se obtienen tantas ecuaciones escalares como componentes desconocidos hay de $\vec{\Phi}$. El método calcula una reacción a la vez, sin escribir las ecuaciones cardinales de todos los cuerpos del sistema.

:::dimostrazione
Denotar por $S$ el sistema original y por $S'$ el que no tiene la restricción en consideración. En la configuración $C$, el sistema $S$ está en equilibrio, por tanto, cada uno de sus puntos tiene cero resultante de las fuerzas que actúan sobre él. En $S'$ actúan las mismas fuerzas, porque la reacción eliminada se ha puesto de nuevo como la fuerza activa $\vec{\Phi}$; por tanto en $C$ el sistema $S'$ también está en equilibrio. Las restricciones restantes de $S'$ son ideales y bilaterales, por tanto, el principio del trabajo virtual se aplica a $S'$ y da la desaparición del trabajo virtual de todas sus fuerzas activas, que son las originales junto con $\vec{\Phi}$.
:::
::::

:::esempio{titolo="Reacción de la articulación de la barra con resorte"}
La reacción $\vec{\Phi}_O$ de la rótula se calcula en la configuración de equilibrio $\vartheta = 0$ de la barra con el resorte. La rótula se retira y la fuerza $\vec{\Phi}_O$ se aplica en $O$: la barra, libre en el plano, tiene tres grados de libertad, y se consideran los desplazamientos virtuales de traslación $\delta O = \delta x\,\hat{\imath} + \delta y\,\hat{\jmath}$, para los cuales cada punto de la barra se desplaza $\delta O$. En la configuración $\vartheta = 0$ se tiene $A = (0, -\ell)$ y $B = (0, \ell)$, por tanto, el resorte tiene la longitud $2\ell$ y ejerce sobre $A$ la fuerza de la fuerza
$$
-k\,(A - B) = 2\,k\,\ell\,\hat{\jmath} ,
$$
dirigido hacia arriba. El peso $-m g\,\hat{\jmath}$ actúa en $G$. El trabajo virtual de las fuerzas activas y de $\vec{\Phi}_O$ para la traslación es
$$
\delta L = \Phi_{Ox}\,\delta x + \big( \Phi_{Oy} + 2\,k\,\ell - m g \big)\,\delta y = 0 ,
$$
y dado que $\delta x$ y $\delta y$ son arbitrarios e independientes se obtiene
$$
\Phi_{Ox} = 0 ,
\qquad
\Phi_{Oy} = m g - 2\,k\,\ell .
$$
La reacción es **vertical**, dirigida hacia arriba si $k < \dfrac{m g}{2 \ell}$ y hacia abajo si $k > \dfrac{m g}{2 \ell}$, porque en el segundo caso el resorte tira de la barra hacia arriba más de lo que pesa la barra y la rótula la retiene. Las ecuaciones cardinales de la estática dan el mismo resultado: la traslación vertical es $\Phi_{Oy} - m g + 2\,k\,\ell = 0$, mientras que la rotación respecto a $O$ se satisface idénticamente, dado que el peso y la fuerza elástica tienen líneas de acción que pasan a través $O$.

::struttura{nodi="O,0,0;A,0,-4" aste="O-A" punti="0,-2,G,baricentro" forze="0 -2,0,-0.55,mg;A,0,0.8,2kℓ" reazioni="O,0,0.7,Φ_Oy" titolo="Diagrama de cuerpo libre de la barra en la configuración $\vartheta = 0$, con la reacción de la articulación en el segundo color"}

:::

## Equilibrio con restricciones unilaterales

:::definizione{#configurazioni-di-confine titolo="Configuraciones ordinarias y de contorno"}
Sea un sistema con vínculos unilaterales expresados mediante las inecuaciones $f_j(q) \geq 0$. Una configuración se llama **ordinaria** si en ella todas las desigualdades se cumplen en sentido estricto y se llama configuración **límite** si al menos una se cumple con igualdad. En una configuración ordinaria todos los desplazamientos virtuales son reversibles, porque pequeñas variaciones de las coordenadas en ambas direcciones preservan las desigualdades; en una configuración de límite los desplazamientos que dejan la restricción activa son virtuales, mientras que los opuestos no lo son. Una barra que descansa en un plano está en una configuración límite, y el desplazamiento que la levanta es virtual y no reversible.
:::

::::teorema{#equilibrio-vincoli-unilaterali titolo="Equilibrio con restricciones unilaterales"}
Dejemos que un sistema tenga restricciones holonómicas fijas e ideales, con restricciones unilaterales también, y dejemos que el sistema de fuerza activa sea conservador con potencial $U$. Una configuración es una configuración de equilibrio si y solo si
$$
\sum_{h=1}^{n} \frac{\partial U}{\partial q_h}\,\delta q_h \leq 0
$$
por cada desplazamiento virtual. En una configuración ordinaria la condición es equivalente a la desaparición de todas las derivadas parciales de $U$; en una configuración de límite la inecuación permanece, y se traduce en una condición sobre los datos del problema. En los ejercicios, la desigualdad proporciona la **condición de mantenimiento del contacto** con un apoyo unilateral. El valor de los datos que la convierte en igualdad indica cuándo se pierde el contacto.

:::dimostrazione
Por el principio de trabajo virtual, la configuración es una configuración de equilibrio si y solo si $\delta L^{(a)} \leq 0$ para cada desplazamiento virtual. El sistema de fuerza es conservador y las restricciones son fijas, por tanto, $\delta L^{(a)} = \sum_h \dfrac{\partial U}{\partial q_h}\,\delta q_h$, de donde proviene la condición de la declaración. En una configuración ordinaria, cada desplazamiento virtual es reversible, por tanto, desde la desigualdad aplicada a $\delta q$ y a $-\delta q$, sigue la igualdad a cero, y se recurre al caso bilateral.
:::
::::

:::esempio{titolo="Separación de un apoyo"}
Una barra homogénea $AB$, de masa $m$ y longitud $2\ell$, está articulada en $A$ y descansa en $B$ sobre un plano horizontal que solo puede empujarla hacia arriba; un par de momentos $\mathcal{M}$ en sentido antihorario actúan sobre la barra. El sistema tiene un grado de libertad, el ángulo $\vartheta$ de rotación respecto a $A$, y los desplazamientos virtuales que comienzan desde la configuración horizontal son aquellos con $\delta\vartheta \geq 0$, porque el soporte evita que $B$ descienda. El centro de masa está a una distancia $\ell$ de $A$, por tanto, $\delta y_G = \ell\,\delta\vartheta$ y
$$
\delta L^{(a)} = -m g\,\ell\,\delta\vartheta + \mathcal{M}\,\delta\vartheta = (\mathcal{M} - m g \ell)\,\delta\vartheta .
$$
La condición $\delta L^{(a)} \leq 0$ por cada $\delta\vartheta \geq 0$ es equivalente a
$$
\mathcal{M} \leq m g \ell ,
$$
y para $\mathcal{M} = m g \ell$ el soporte está a punto de desprenderse, porque su reacción se anula. Las ecuaciones cardinales dan la misma conclusión: la rotación de alrededor de $A$ es $2\ell\,\Phi_B - m g \ell + \mathcal{M} = 0$, por tanto, $\Phi_B = \dfrac{m g \ell - \mathcal{M}}{2\ell}$, y la reacción del soporte se dirige hacia arriba si y solo si $\mathcal{M} \leq m g \ell$.

::struttura{nodi="A,0,0;B,3.4,0" aste="A-B" vincoli="A,cerniera" linee="2.85,-0.16 3.95,-0.16" punti="1.7,0,G,baricentro" forze="1.7 0,0,-0.9,mg" coppie="2.55 0.6,1,ℳ" frecce="3.4,0,3.4,0.65,δy_B" quote="A,1.7 0,ℓ,0.95;1.7 0,B,ℓ,0.95" titolo="Barra articulada en $A$ y apoyada en $B$: los elevadores $B$ de desplazamiento virtuales y la condición $\delta L^{(a)} \leq 0$ dan $\mathcal{M} \leq m g \ell$"}

:::
