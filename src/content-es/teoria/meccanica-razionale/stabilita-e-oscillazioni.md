---
titolo: "Equilibrio, estabilidad y pequeñas oscilaciones"
sommario: "Determinación de las configuraciones de equilibrio de un sistema holónomo conservativo a partir del potencial, estudio de su estabilidad mediante el teorema de Lagrange–Dirichlet y la matriz hessiana y cálculo de las frecuencias angulares propias y los modos normales de las pequeñas oscilaciones."
---

## Equilibrio de un sistema holónomo conservativo

:::richiamo{#matrice-cinetica titolo="Energía cinética de un sistema holónomo con restricciones fijas"}
Que se dé un sistema holonómico con restricciones bilaterales fijas, con $n$ grados de libertad y coordenadas lagrangianas $q = (q_1, \dots, q_n)$. La energía cinética es la forma cuadrática
$$
T = \frac{1}{2} \sum_{h,k=1}^{n} a_{hk}(q)\,\dot{q}_h\,\dot{q}_k = \frac{1}{2}\,\dot{q} \cdot \mathbb{A}(q)\,\dot{q} ,
$$
donde la **matriz cinética** $\mathbb{A}(q)$ es simétrica y positiva definida en cada configuración, dado que $T$ se anula solo para un estado de movimiento nulo. Ver el tema sobre ecuaciones de Lagrange.
:::

:::definizione{#configurazione-di-equilibrio titolo="Configuración de equilibrio"}
Una configuración $q_0$ es una configuración de **equilibrio** cuando el movimiento que comienza en $q_0$ con velocidades generalizadas cero permanece en $q_0$, es decir, cuando la función constante $q(t) = q_0$ es una solución de las ecuaciones de movimiento. Un sistema que queda en una configuración de equilibrio, sin velocidad inicial, permanece allí.
:::

:::definizione{#potenziale-e-energia-potenziale titolo="Potencial y energía potencial"}
Un sistema de fuerza es **conservador** cuando admite un potencial $U$, una función de las coordenadas de Lagrange solas, de tal manera que los componentes de Lagrange del sistema de fuerza son:
$$
Q_h = \frac{\partial U}{\partial q_h} ,
\qquad h = 1, \dots, n .
$$
La **energía potencial** es $V = -U$. A lo largo del sujeto se usa la convención $\vec{F} = \operatorname{grad} U$, por tanto, el potencial del peso de un cuerpo de masa $m$ y centro de masa $G$ es:
$$
U = -m g\,y_G ,
$$
y el potencial de un resorte de rigidez $k$, longitud $\ell$ y longitud natural $\ell_0$ es
$$
U = -\frac{1}{2}\,k\,(\ell - \ell_0)^2 .
$$
El potencial de un sistema de fuerzas conservadoras es la suma de los potenciales de las fuerzas individuales. Para una barra de masa uniforme $m$ y longitud $\ell$, articulada en $A$ e inclinada por $\vartheta$ con respecto a la vertical hacia abajo, el centro de masa está a la altura $y_G = -\dfrac{\ell}{2}\cos\vartheta$ con respecto a $A$, por tanto, $U = \dfrac{m g \ell}{2}\cos\vartheta$.
:::

::::teorema{#stazionarieta-del-potenziale titolo="Las configuraciones de equilibrio son los puntos estacionarios del potencial."}
Que se dé un sistema holonómico con restricciones fijas, bilaterales e ideales, sujeto a un sistema de fuerza conservador de potencial $U$. Una configuración $q_0$ interior al dominio de las coordenadas es una configuración de equilibrio si y solo si
$$
\frac{\partial U}{\partial q_h}(q_0) = 0 ,
\qquad h = 1, \dots, n ,
$$
es decir, si y solo si $q_0$ es un punto estacionario de $U$, y equivalentemente de $V = -U$.

El teorema convierte la búsqueda de equilibrio en el cálculo de un gradiente, dado que es suficiente escribir el potencial en función de las coordenadas de Lagrange y resolver el sistema $\operatorname{grad} U = 0$. Para la barra uniforme articulada en un extremo, el resultado es $U'(\vartheta) = -\dfrac{m g \ell}{2}\sin\vartheta$, que se anula para $\vartheta = 0$ y $\vartheta = \pi$, por tanto, las configuraciones de equilibrio son las dos verticales.

:::dimostrazione
Las ecuaciones de Lagrange del sistema son
$$
\frac{d}{dt}\frac{\partial T}{\partial \dot{q}_h} - \frac{\partial T}{\partial q_h} = \frac{\partial U}{\partial q_h} ,
\qquad h = 1, \dots, n .
$$
Sustituir la función constante $q(t) = q_0$. Entonces $\dot{q} = 0$ y $\ddot{q} = 0$ en cada instante; dado que $T$ es una forma cuadrática homogénea en el $\dot{q}_h$, tanto $\dfrac{\partial T}{\partial \dot{q}_h}$ como $\dfrac{\partial T}{\partial q_h}$ se anulan para un estado de movimiento nulo. El lado izquierdo es, por tanto, cero, y la función constante resuelve las ecuaciones si y solo si $\dfrac{\partial U}{\partial q_h}(q_0) = 0$ para cada $h$.

Por el contrario, dejemos que $q_0$ sea un punto estacionario de $U$. Las ecuaciones de Lagrange se escriben en la forma $\mathbb{A}(q)\,\ddot{q} = b(q, \dot{q})$ con $b$ cero cuando $\dot{q} = 0$ y $\operatorname{grad} U(q) = 0$; dado que $\mathbb{A}(q_0)$ es invertible, el problema del valor inicial con los datos $q(0) = q_0$ y $\dot{q}(0) = 0$ admite una y solo una solución, que es la función constante $q(t) = q_0$. Por tanto, $q_0$ es una configuración de equilibrio.
:::
::::

:::esempio{titolo="Barra articulada con un resorte"}
La barra uniforme $AB$ de masa $m$ y longitud $\ell$ está articulada en $A$ y se mueve en el plano vertical; un resorte de rigidez $k$ y longitud natural cero conecta $B$ al punto fijo $C$, colocado en la vertical a una distancia $\ell$ por debajo de $A$. El ángulo $\vartheta$ entre la barra y la vertical hacia abajo se toma como la coordenada de Lagrange.

::struttura{nodi="A,0,3;B,1.5,0.4" aste="A-B" vincoli="A,cerniera,90" tratteggi="0,3 0,0.65" linee="0,0 0.3,0.3 0.75,-0.2 1.2,0.3 1.5,0.4" punti="0,0,C;0.75,1.7,G,baricentro" forze="0.75 1.7,0,-0.9,mg" etichette="0.35,2,ϑ;0.8,-0.6,k" titolo="Barra articulada en $A$ con el muelle entre $B$ y el punto fijo $C$"}

La distancia entre $B$ y $C$ satisface $\overline{BC}^2 = 2\ell^2\,(1 - \cos\vartheta)$, por tanto
$$
U(\vartheta) = \frac{m g \ell}{2}\cos\vartheta - k\,\ell^2\,(1 - \cos\vartheta)
= \left( \frac{m g \ell}{2} + k\,\ell^2 \right)\cos\vartheta - k\,\ell^2 .
$$
De la condición $U'(\vartheta) = 0$ se deduce que $\sin\vartheta = 0$, por tanto, las configuraciones de equilibrio son $\vartheta = 0$ y $\vartheta = \pi$.
:::

## Estabilidad en el sentido de Lyapunov

Saber que una configuración es una configuración de equilibrio dice lo que sucede con los datos iniciales exactos. La estabilidad se refiere a los movimientos que comienzan cerca del equilibrio, con una pequeña velocidad inicial.

:::definizione{#stabilita-lyapunov titolo="Equilibrio estable en el sentido de Lyapunov"}
Una configuración de equilibrio $q_0$ es **estable** cuando, por cada $\varepsilon > 0$, existe $\delta > 0$ de tal manera que cada movimiento con datos iniciales satisface la condición de que el movimiento es estable
$$
|q(0) - q_0| < \delta ,
\qquad
|\dot{q}(0)| < \delta
$$
satisface $|q(t) - q_0| < \varepsilon$ y $|\dot{q}(t)| < \varepsilon$ por cada $t \ge 0$. En otras palabras, es suficiente comenzar lo suficientemente cerca de la configuración, y lo suficientemente lento, para permanecer dentro de la tolerancia requerida para todo el movimiento posterior. La definición requiere que la condición se mantenga en las velocidades también, dado que una configuración puede cruzarse con una gran velocidad.
:::

:::osservazione{#equilibrio-instabile titolo="Equilibrio inestable"}
Una configuración de equilibrio que no satisface la definición de estabilidad se llama **inestable**: existe entonces una tolerancia $\varepsilon$ que es excedida por movimientos con datos iniciales arbitrariamente cercanos al equilibrio. La barra articulada en $A$ en la configuración $\vartheta = \pi$, con el extremo libre hacia arriba, es inestable: por pequeño que sea el desplazamiento inicial, la barra se aleja y alcanza la configuración opuesta.

::grafico{f="x^4-2*x^2;-0.6" xmin=-2 xmax=2 ymin=-1.5 ymax=1.5 punti="-1,-1,pieno;1,-1,pieno;0,0,pieno" nomi="q,V" etichette="-1.75,-0.35,E;0.12,0.25,inestable;0.75,-1.45,estable" titolo="Un movimiento de energía $E$ menor que el máximo de $V$ permanece en el pozo alrededor del mínimo"}
:::

:::attenzione{titolo="Estabilidad no significa volver al equilibrio"}
La definición requiere que el movimiento se mantenga cerca de $q_0$, y no que lo tienda. Un simple péndulo desplazado por un pequeño ángulo oscila indefinidamente alrededor de la posición más baja sin acercarse a ella: la configuración es estable y el movimiento no converge al equilibrio. La convergencia aparece cuando hay disipación, como en las oscilaciones amortiguadas.
:::

## El teorema de Lagrange-Dirichlet

:::richiamo{#conservazione-energia titolo="Conservación de la energía mecánica"}
Para un sistema holonómico con restricciones fijas, bilaterales e ideales, sujeto a un sistema de fuerza conservador de potencial $U$, la energía mecánica es la más importante
$$
E = T + V ,
\qquad V = -U ,
$$
Permanece constante a lo largo de cada movimiento. Vea el tema sobre la dinámica de los sistemas.
:::

::::teorema{#lagrange-dirichlet titolo="Teorema de Lagrange-Dirichlet"}
Se debe dar un sistema holonómico con restricciones fijas, bilaterales e ideales, sujeto a un sistema de fuerza conservador de energía potencial $V$ de clase $C^2$. Si $q_0$ es un punto de **mínimo relativo estricto** de $V$, es decir, si existe una vecindad de $q_0$ en la que $V(q) > V(q_0)$ por cada $q \neq q_0$, entonces $q_0$ es una configuración de equilibrio estable.

El teorema reduce el estudio de la estabilidad al estudio de un mínimo de una función de $n$ variables, que se aborda con las herramientas de análisis, a saber, la segunda derivada con un grado de libertad y la matriz hessiana con varios grados de libertad. La idea de la prueba es que la energía mecánica se conserva, y que un pozo potencial alrededor de $q_0$ no deja salir un movimiento que comienza con poca energía.

:::dimostrazione
Dado que $q_0$ es un punto mínimo interior de $V$, el gradiente de $V$ se anula allí, por tanto, $q_0$ es una configuración de equilibrio. Se puede suponer $V(q_0) = 0$, dado que la energía potencial se define hasta una constante aditiva.

Sea $\varepsilon > 0$ lo suficientemente pequeño como para que la bola cerrada del centro $q_0$ y el radio $\varepsilon$ esté contenida en la vecindad en la que $V(q) > 0$ para $q \neq q_0$. El límite $|q - q_0| = \varepsilon$ es un conjunto cerrado y limitado y $V$ es continuo, por tanto, $V$ alcanza un mínimo allí.
$$
\mu = \min_{|q - q_0| = \varepsilon} V(q) > 0 .
$$
La función $E(q, \dot{q}) = T(q, \dot{q}) + V(q)$ es continua y $E(q_0, 0) = 0$, por tanto existe $\delta > 0$ de tal manera que $|q - q_0| < \delta$ y $|\dot{q}| < \delta$ implican $E(q, \dot{q}) < \mu$.

Considerar el movimiento con datos iniciales en tal vecindario. La energía se conserva, por tanto, $E(t) = E(0) < \mu$ por cada $t$. Si existiese un instante $t_1 > 0$ con $|q(t_1) - q_0| = \varepsilon$, entonces, dado que $T \ge 0$,
$$
E(t_1) = T(t_1) + V(q(t_1)) \ge V(q(t_1)) \ge \mu ,
$$
contra $E(t_1) < \mu$. La función $t \mapsto |q(t) - q_0|$ es continua y parte de un valor menor que $\delta < \varepsilon$, por tanto no puede exceder $\varepsilon$ sin tomar el valor $\varepsilon$; por consiguiente $|q(t) - q_0| < \varepsilon$ por cada $t \ge 0$.

Se trata de controlar las velocidades. En la bola cerrada de radio $\varepsilon$, la matriz $\mathbb{A}(q)$ es simétrica, positiva, definida y continua, por tanto su valor propio más pequeño tiene un infimo $\lambda > 0$ y $T \ge \dfrac{\lambda}{2}\,|\dot{q}|^2$. De las desigualdades $T \le E < \mu$ se deduce que
$$
|\dot{q}(t)| < \sqrt{\frac{2\mu}{\lambda}}
$$
Por cada $t \ge 0$. Dado que $\mu$ tiende a cero cuando $\varepsilon$ tiende a cero, el límite de las velocidades puede hacerse tan pequeño como se desee, y la configuración $q_0$ es estable.
:::
::::

:::osservazione{#inversione-parziale titolo="Condición suficiente y criterio de inestabilidad"}
El teorema de Lagrange-Dirichlet da una condición suficiente. El resultado inverso se mantiene en los casos encontrados en los ejercicios, ya que, si la matriz de Hesse de $V$ en $q_0$ admite un valor propio negativo, entonces el equilibrio es inestable por los teoremas de inestabilidad de Lyapunov. En los ejercicios, la estabilidad se concluye por tanto a partir del signo de la Hessian, y solo el caso en el que la Hessian es semidefinida y singular se deja de lado.
:::

## Estabilidad con un grado de libertad

:::richiamo{#richiamo-taylor titolo="Fórmula de Taylor con resto de Peano"}
Sea $f$ una función de la clase $C^2$ en una vecindad de $x_0$. Entonces
$$
f(x) = f(x_0) + f'(x_0)\,(x - x_0) + \frac{1}{2}\,f''(x_0)\,(x - x_0)^2 + o\big((x - x_0)^2\big)
$$
como $x \to x_0$. Vea el tema sobre derivados y la fórmula de Taylor en Análisis matemático 1.
:::

:::teorema{#criterio-un-grado-di-liberta titolo="Criterio de la segunda derivada"}
Que se dé un sistema holonómico conservador con un grado de libertad, con energía potencial $V(q)$ de clase $C^2$, y que $q_0$ sea una configuración de equilibrio, es decir, $V'(q_0) = 0$. Entonces
$$
\begin{cases}
V''(q_0) > 0 & \text{equilibrio estable} \\[4pt]
V''(q_0) < 0 & \text{equilibrio inestable}
\end{cases}
$$
Si $V''(q_0) > 0$, por la fórmula de Taylor $V(q) - V(q_0) = \dfrac{1}{2}\,V''(q_0)\,(q - q_0)^2 + o\big((q-q_0)^2\big)$ es positivo en una vecindad perforada de $q_0$, por tanto, $q_0$ es un mínimo estricto y el teorema de Lagrange-Dirichlet se aplica. Si $V''(q_0) < 0$ la configuración es un máximo estricto de $V$ y el equilibrio es inestable. En aplicaciones es conveniente trabajar con el potencial $U = -V$, dado que el equilibrio es estable donde $U$ tiene un máximo.
:::

:::esempio{titolo="Las dos configuraciones verticales de la barra"}
Para la barra articulada con el resorte, de $U(\vartheta) = \left( \dfrac{m g \ell}{2} + k\,\ell^2 \right)\cos\vartheta - k\,\ell^2$ se deduce que
$$
U''(\vartheta) = -\left( \frac{m g \ell}{2} + k\,\ell^2 \right)\cos\vartheta .
$$
En $\vartheta = 0$ se deduce que $U'' < 0$, por tanto, $V'' > 0$ y la configuración con la barra hacia abajo es **estable**; en $\vartheta = \pi$ se deduce que $V'' < 0$ y la configuración con la barra hacia arriba es **inestable**. El resorte, que tira $B$ hacia abajo, refuerza el efecto del peso en ambas configuraciones.

::grafico{f="-cos(x)" xmin=-3.6 xmax=3.6 ymin=-1.5 ymax=1.5 punti="0,-1,pieno;3.1416,1,pieno;-3.1416,1,pieno" nomi="ϑ,V" titolo="Potencial de energía de la barra: mínimo $\vartheta = 0$, máximo $\vartheta = \pm\pi$"}
:::

:::attenzione{#caso-degenere titolo="Anulación de la segunda derivada"}
Cuando $V''(q_0) = 0$ el criterio no se aplica y la naturaleza del equilibrio se decide con los derivados superiores. Para $V(q) = q^4$ la configuración $q = 0$ es un mínimo estricto, por tanto es estable; para $V(q) = -q^4$ es un máximo estricto y es inestable; para $V(q) = q^3$ no es ni uno ni el otro y el equilibrio es inestable. En los tres casos $V'(0) = V''(0) = 0$.

::grafico{f="x^4;-x^4;x^3" xmin=-1.3 xmax=1.3 ymin=-1.3 ymax=1.3 punti="0,0,pieno" nomi="q,V" titolo="Tres energías potenciales con $V'(0) = V''(0) = 0$: $q^4$ (estable), $-q^4$ y $q^3$ (inestable)"}
:::

## Estabilidad con varios grados de libertad

:::definizione{#matrice-hessiana titolo="Matriz hessiana de la energía potencial"}
Sea $V$ de clase $C^2$ y sea $q_0$ una configuración de equilibrio. La **matriz Hessiana** de $V$ en $q_0$ es la matriz simétrica de orden $n$
$$
\mathbb{V} = \left[ \frac{\partial^2 V}{\partial q_h\,\partial q_k}(q_0) \right]_{h,k = 1,\dots,n} .
$$
Es la matriz de la forma cuadrática la que se aproxima a $V - V(q_0)$ cerca de $q_0$, y aparece también en las ecuaciones de las oscilaciones pequeñas.
:::

:::richiamo{#segno-forma-quadratica titolo="Signo de una forma cuadrática"}
Una matriz simétrica real tiene valores propios reales. La forma cuadrática asociada es positiva definida si y solo si todos los valores propios son positivos, y de manera equivalente, por criterio de Sylvester, si y solo si todos los menores principales son positivos. Para una matriz de orden dos la condición se escribe como
$$
\begin{cases}
\det \mathbb{V} > 0 \\[4pt]
V_{11} > 0
\end{cases}
$$
$\det \mathbb{V} < 0$ dice que los dos valores propios tienen signo opuesto. Vea el tema sobre formas cuadráticas y diagonalización en álgebra lineal.
:::

:::teorema{#criterio-hessiano titolo="Criterio hessiano"}
Sea $q_0$ una configuración de equilibrio de un sistema holonómico conservador con restricciones fijas, bilaterales e ideales, y sea $\mathbb{V}$ la matriz hessiana de $V$ en $q_0$. Si $\mathbb{V}$ es positivo, entonces $q_0$ es un mínimo estricto de $V$ y el equilibrio es estable por el teorema de Lagrange-Dirichlet. Si $\mathbb{V}$ admite un valor propio negativo, el equilibrio es inestable.

Con dos grados de libertad el criterio se utiliza en la forma dada por el signo del determinante y de la primera entrada. Un determinante negativo es suficiente para concluir la inestabilidad, dado que los valores propios tienen entonces signo opuesto, y no hay necesidad de calcularlos.
:::

:::esempio{titolo="Péndulo doble de dos barras"}
Dos barras uniformes iguales, de masa $m$ y longitud $\ell$, están articuladas, la primera en $O$ y la segunda en el extremo libre de la primera; los ángulos $\vartheta_1$ y $\vartheta_2$ se miden desde la vertical hacia abajo.

::struttura{nodi="O,0,3.4;A,0.9,1.74;B,2.5,1.1" aste="O-A;A-B" vincoli="O,cerniera,90" cerniere="A" tratteggi="0,3.4 0,1.6;0.9,1.74 0.9,0.3" etichette="0.25,2.5,ϑ_1;1.2,0.95,ϑ_2" punti="0.45,2.57,G_1,baricentro;1.7,1.42,G_2,baricentro" titolo="Péndulo doble: la segunda barra se articula en el extremo libre de la primera"}

La energía potencial es
$$
V = -m g \ell \left( \frac{3}{2}\cos\vartheta_1 + \frac{1}{2}\cos\vartheta_2 \right) ,
$$
y su gradiente se anula en las cuatro configuraciones con $\vartheta_1, \vartheta_2 \in \{0, \pi\}$. El Hessiano es diagonal,
$$
\mathbb{V} = m g \ell
\begin{bmatrix}
\dfrac{3}{2}\cos\vartheta_1 & 0 \\[8pt]
0 & \dfrac{1}{2}\cos\vartheta_2
\end{bmatrix} ,
$$
Por tanto, la única configuración **estable** es $(0, 0)$, con ambas barras hacia abajo; en los otros tres al menos un valor propio es negativo.
:::

## Equilibrio al variar un parámetro

:::osservazione{#parametro-adimensionale titolo="El parámetro adimensional de un sistema"}
Cuando el potencial contiene varias constantes, la discusión se simplifica factorizando un coeficiente e introduciendo un parámetro adimensional, es decir, un número puro que compara dos efectos. En sistemas hechos de barras pesadas y resortes, el parámetro es la relación entre la acción del peso y el elástico, por ejemplo $\lambda = \dfrac{m g}{2 k \ell}$. Las configuraciones de equilibrio y su estabilidad dependen entonces solamente de $\lambda$, y no de los cuatro datos por separado.
:::

:::esempio{#biforcazione titolo="Bifurcación de una barra que descansa sobre dos guías"}
La barra uniforme $AB$, de masa $m$ y longitud $\ell$, tiene el extremo $A$ en una guía vertical lisa y el extremo $B$ en una guía horizontal lisa; un resorte de rigidez $k$ y longitud natural cero conecta $B$ con el origen $O$.

::struttura{nodi="A,0,2.6;B,3,0" aste="A-B" vincoli="A,carrello,180;B,carrello,270" linee="0,0 4,0;0,0 0,3.2;0,0 0.4,0.3 0.9,0 1.4,0.3 1.9,0 2.4,0.3 2.7,0.15 3,0" punti="1.5,1.3,G,baricentro" etichette="2.45,0.3,ϑ;1.5,0.75,k" forze="1.5 1.3,0,-0.8,mg" titolo="Barra con $A$ en la guía vertical, $B$ en la horizontal y el muelle entre $B$ y $O$"}

Con $\vartheta$ el ángulo entre la barra y la guía horizontal y $\lambda = \dfrac{m g}{2 k \ell}$ se obtiene
$$
U'(\vartheta) = \ell\,\cos\vartheta\,\left( k \ell \sin\vartheta - \frac{m g}{2} \right) ,
$$
por tanto, la barra está en equilibrio para $\vartheta = \dfrac{\pi}{2}$, y además, si $\lambda < 1$, en las dos configuraciones oblicuas con $\sin\vartheta = \lambda$. La configuración vertical es estable para $\lambda < 1$ e inestable para $\lambda > 1$, mientras que las dos oblicuas son inestables. El valor $\lambda = 1$ es un valor de **bifurcación**, dado que cruzarlo cambia el número de las configuraciones de equilibrio y el vertical pierde estabilidad.

::grafico{f="pi/2" curve="cos(t),pi/2+t,-1.45,1.45" xmin=0 xmax=3 ymin=0 ymax=3.3 nomi="λ,ϑ" etichette="2.2,1.75,ϑ = π/2;0.5,3.05,sin ϑ = λ;1.08,0.2,λ = 1" segmenti="1,0,1,3.15" titolo="Las configuraciones de equilibrio como $\lambda$ varían: las dos ramas oblicuas se separan de la vertical $\vartheta = \dfrac{\pi}{2}$ en $\lambda = 1$"}
:::

## Ecuaciones de las pequeñas oscilaciones

::::teorema{#equazioni-delle-piccole-oscillazioni titolo="Ecuaciones de pequeñas oscilaciones"}
Sea $q_0$ una configuración de equilibrio de un sistema holonómico conservador con restricciones fijas, bilaterales e ideales, y sea $\mathbb{A} = \mathbb{A}(q_0)$ la matriz cinética calculada en la configuración de equilibrio y $\mathbb{V}$ la matriz de Hessian de $V$ en $q_0$. En el ajuste $x = q - q_0$, los movimientos que tienen lugar cerca de $q_0$ con velocidades pequeñas se describen, hasta términos de orden superior, por el sistema lineal
$$
\mathbb{A}\,\ddot{x} + \mathbb{V}\,x = 0 .
$$
El sistema linealizado tiene coeficientes constantes, por tanto, se resuelve con los métodos de ecuaciones diferenciales lineales, y sus soluciones dan el período y la forma de las oscilaciones sobre el equilibrio. Hablando de oscilaciones pequeñas significa que el desplazamiento $x$ y la velocidad $\dot{x}$ permanecen lo suficientemente pequeños como para que los términos descuidados sean irrelevantes; el teorema de Lagrange-Dirichlet garantiza que, sobre una configuración de equilibrio estable, los datos iniciales pequeños producen movimientos que permanecen pequeños para cada tiempo.

:::dimostrazione
Desarrollar $T$ y $V$ respecto a $q_0$. En el sustituto $\mathbb{A}(q) = \mathbb{A}(q_0) + O(|x|)$ de energía cinética; dado que $T$ ya contiene el factor cuadrático $\dot{x} \cdot \mathbb{A}\,\dot{x}$, los términos descuidados son de orden más alto que el segundo en las variables $x$ y $\dot{x}$, por tanto
$$
T = \frac{1}{2}\,\dot{x} \cdot \mathbb{A}\,\dot{x} + \cdots
$$
En la energía potencial el término de primer grado se anula, dado que $q_0$ es estacionario, por tanto, por la fórmula de Taylor
$$
V = V(q_0) + \frac{1}{2}\,x \cdot \mathbb{V}\,x + o(|x|^2) .
$$
Ahora escriba las ecuaciones de Lagrange del Lagrangiano cuadrático $\mathcal{L} = \dfrac{1}{2}\,\dot{x} \cdot \mathbb{A}\,\dot{x} - \dfrac{1}{2}\,x \cdot \mathbb{V}\,x$. Dado que $\mathbb{A}$ y $\mathbb{V}$ son simétricos y constantes,
$$
\frac{\partial \mathcal{L}}{\partial \dot{x}} = \mathbb{A}\,\dot{x} ,
\qquad
\frac{\partial \mathcal{L}}{\partial x} = -\,\mathbb{V}\,x ,
$$
y las ecuaciones $\dfrac{d}{dt}\dfrac{\partial \mathcal{L}}{\partial \dot{x}} - \dfrac{\partial \mathcal{L}}{\partial x} = 0$ se convierten en $\mathbb{A}\,\ddot{x} + \mathbb{V}\,x = 0$.
:::
::::

:::teorema{#pulsazioni-proprie titolo="Frecuencia angular natural"}
Sea $\mathbb{A}$ positivo definido y $\mathbb{V}$ positivo definido. El sistema $\mathbb{A}\,\ddot{x} + \mathbb{V}\,x = 0$ admite soluciones de la forma $x(t) = u\,\cos(\omega t + \varphi)$, con $u \neq 0$ un vector constante, si y solo si
$$
\det\big( \mathbb{V} - \omega^2\,\mathbb{A} \big) = 0 ,
\qquad
\big( \mathbb{V} - \omega^2\,\mathbb{A} \big)\,u = 0 .
$$
La ecuación $\det(\mathbb{V} - \omega^2 \mathbb{A}) = 0$, llamada **ecuación característica**, es algebraica de grado $n$ en $\omega^2$ y admite $n$ raíces reales y positivas $\omega_1^2, \dots, \omega_n^2$, llamadas **frecuencias angulares naturales** del sistema. Sustituyendo $x = u\cos(\omega t + \varphi)$ en el sistema se obtiene $(-\omega^2 \mathbb{A} + \mathbb{V})\,u\,\cos(\omega t + \varphi) = 0$, que es válido para cada $t$ si y solo si el vector $(\mathbb{V} - \omega^2\mathbb{A})\,u$ es cero; tal sistema homogéneo tiene soluciones distintas de cero si y solo si el determinante de la matriz de coeficientes se anula.

Las raíces son reales y positivas porque $\mathbb{A}$ y $\mathbb{V}$ son simétricas y positivas. De hecho, $\omega^2$ es un valor propio de la matriz $\mathbb{A}^{-1}\mathbb{V}$, que es similar a una matriz definida positiva simétrica, y para cada vector propio $u$ sigue $\omega^2 = \dfrac{u \cdot \mathbb{V}\,u}{u \cdot \mathbb{A}\,u} > 0$. Si en cambio $\mathbb{V}$ admite un valor propio negativo, es decir, si el equilibrio es inestable, la ecuación característica tiene una raíz $\omega^2 < 0$ y la solución correspondiente contiene un exponencial creciente, por tanto, el movimiento se aleja de la configuración.
:::

:::osservazione{#coordinate-dall-equilibrio titolo="Coordenadas medidas a partir de la configuración de equilibrio"}
En los ejercicios es conveniente tomar la configuración de equilibrio como origen de las coordenadas, dado que el término de primer grado de la energía potencial es entonces cero y solo los términos cuadráticos permanecen en la expansión. Un cuerpo de masa $m$ que cuelga de un resorte de rigidez $k$ tiene energía potencial $V(s) = \dfrac{1}{2}\,k\,(s - \ell_0)^2 - m g s$, con $s$ la distancia desde el punto de suspensión; el ajuste $s = s_0 + x$ con $s_0 = \ell_0 + \dfrac{m g}{k}$ el resultado es $V = \dfrac{1}{2}\,k\,x^2 + \text{constante}$, por tanto, el peso ya no aparece y la frecuencia angular es igual a $\sqrt{\dfrac{k}{m}}$, cualquiera que sea el alargamiento estático del resorte. Lo mismo ocurre en todos los sistemas en los que el peso produce solo un desplazamiento de la configuración de equilibrio.
:::

:::teorema{#oscillazioni-un-grado-di-liberta titolo="Frecuencia angular y período con un grado de libertad"}
Para un sistema con un grado de libertad con energía cinética $T = \dfrac{1}{2}\,a(q)\,\dot{q}^2$ y una configuración de equilibrio estable $q_0$ con $V''(q_0) > 0$, la ecuación de las oscilaciones pequeñas es $a(q_0)\,\ddot{x} + V''(q_0)\,x = 0$, por tanto, el movimiento es armónico con frecuencia angular y período
$$
\omega = \sqrt{\frac{V''(q_0)}{a(q_0)}} ,
\qquad
\mathcal{T} = \frac{2\pi}{\omega} .
$$
El coeficiente $a(q_0)$ es la inercia del sistema con respecto a la coordenada elegida y $V''(q_0)$ es su rigidez, por tanto, para igual inercia, un potencial más curvado da oscilaciones más rápidas.
:::

:::esempio{titolo="Periodo del péndulo compuesto"}
Para la barra uniforme articulada en un extremo, $T = \dfrac{1}{2}\,\dfrac{m\ell^2}{3}\,\dot{\vartheta}^2$ y $V = -\dfrac{m g \ell}{2}\cos\vartheta$, por tanto, $V''(0) = \dfrac{m g \ell}{2}$ y
$$
\omega^2 = \frac{\dfrac{m g \ell}{2}}{\dfrac{m \ell^2}{3}} = \frac{3 g}{2 \ell} ,
\qquad
\mathcal{T} = 2\pi\sqrt{\frac{2\ell}{3g}} .
$$
La comparación con el péndulo simple, que tiene $\omega^2 = \dfrac{g}{L}$, da la **longitud reducida** $L = \dfrac{2\ell}{3}$, por tanto, la barra oscila como un péndulo simple de longitud dos tercios de la barra.
:::

## Modos normales y coordenadas normales

:::definizione{#modi-normali titolo="Modos normales"}
Un **modo normal** es una solución de las ecuaciones de las oscilaciones pequeñas en las que todas las coordenadas oscilan con la misma frecuencia angular y en fase,
$$
x(t) = u_r\,\cos(\omega_r t + \varphi_r) ,
$$
donde $\omega_r$ es una frecuencia angular natural y $u_r$ es una solución distinta de cero de $(\mathbb{V} - \omega_r^2\,\mathbb{A})\,u = 0$. El vector $u_r$ se define hasta un factor y dice en qué proporción se mueven las coordenadas, dado que las componentes de signo igual oscilan en la misma dirección y las de signo opuesto oscilan en direcciones opuestas. El movimiento general es la superposición de los $n$ modos,
$$
x(t) = \sum_{r=1}^{n} c_r\,u_r\,\cos(\omega_r t + \varphi_r) ,
$$
con las $2n$ constantes $c_r$ y $\varphi_r$ determinadas por los datos iniciales.
:::

:::osservazione{#coordinate-normali titolo="Coordenadas normales"}
Los vectores propios $u_1, \dots, u_n$ pueden elegirse ortogonales con respecto a $\mathbb{A}$, es decir, con $u_r \cdot \mathbb{A}\,u_s = 0$ para $r \neq s$, y forman una base. Al escribir $x = \sum_r \xi_r\,u_r$ se obtienen las **coordenadas normales** $\xi_r$, que satisfacen las ecuaciones desacopladas
$$
\ddot{\xi}_r + \omega_r^2\,\xi_r = 0 ,
\qquad r = 1, \dots, n .
$$
Por tanto, cada coordenada normal se comporta como un oscilador armónico independiente de las demás.

La ortogonalidad con respecto a $\mathbb{A}$ sirve también para obtener las constantes a partir de los datos iniciales, dado que multiplicar $x(0) = \sum_r \xi_r(0)\,u_r$ escalarmente por $\mathbb{A}\,u_s$ deja solo los términos con $r = s$, de donde
$$
\xi_s(0) = \frac{u_s \cdot \mathbb{A}\,x(0)}{u_s \cdot \mathbb{A}\,u_s} ,
\qquad
\dot{\xi}_s(0) = \frac{u_s \cdot \mathbb{A}\,\dot{x}(0)}{u_s \cdot \mathbb{A}\,u_s} .
$$
Un movimiento que comienza con $\dot{x}(0) = 0$ y con $x(0)$ paralelo a un solo vector propio excita ese modo único, y el sistema oscila con la frecuencia angular correspondiente.
:::

:::esempio{titolo="Dos masas y tres resortes"}
Dos partículas puntuales de masa $m$ se deslizan sobre una guía horizontal lisa y están conectadas a las paredes y entre sí por tres resortes iguales de rigidez $k$. Llamando a $x_1$ y $x_2$ las abscisas medidas desde las respectivas posiciones de equilibrio,
$$
\mathbb{A} = m
\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} ,
\qquad
\mathbb{V} = k
\begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix} ,
$$
y la ecuación característica $(2k - m\omega^2)^2 - k^2 = 0$ da $\omega_1^2 = \dfrac{k}{m}$ y $\omega_2^2 = \dfrac{3k}{m}$. El primer modo es $u_1 = (1, 1)$, en el que las dos masas se mueven juntas y el resorte central permanece descargado. El segundo es $u_2 = (1, -1)$, en el que las masas se acercan y se separan en oposición y el resorte central se deforma el doble. Las coordenadas normales son $\xi_1 = \dfrac{x_1 + x_2}{2}$ y $\xi_2 = \dfrac{x_1 - x_2}{2}$.

::struttura{poligoni="2,0 3,0 3,1 2,1;5,0 6,0 6,1 5,1" linee="0,0 8,0;0,0 0,1.6;8,0 8,1.6;0,0.5 0.4,0.75 0.9,0.25 1.4,0.75 1.9,0.5 2,0.5;3,0.5 3.4,0.75 3.9,0.25 4.4,0.75 4.9,0.25 5,0.5;6,0.5 6.4,0.75 6.9,0.25 7.4,0.75 7.9,0.5 8,0.5" etichette="1,1.15,k;4,1.15,k;7,1.15,k;2.5,0.5,m;5.5,0.5,m" frecce="2.5,1.5,3.3,1.5,x_1;5.5,1.5,6.3,1.5,x_2" titolo="Las dos masas y los tres muelles, con las abscisas medidas desde las posiciones de equilibrio"}
:::

## Pequeñas oscilaciones amortiguadas

:::osservazione{#oscillazioni-smorzate titolo="Amortiguación viscosa"}
Cuando se añade una resistencia viscosa al sistema con un grado de libertad, es decir, un sistema de fuerza del componente lagrangiano $-h\,\dot{q}$ con $h > 0$, la ecuación de las pequeñas oscilaciones sobre una configuración de equilibrio estable se convierte en
$$
a\,\ddot{x} + h\,\dot{x} + V''\,x = 0 ,
$$
Es decir, $\ddot{x} + 2\beta\,\dot{x} + \omega_0^2\,x = 0$ con $\beta = \dfrac{h}{2a}$ y $\omega_0^2 = \dfrac{V''}{a}$. La ecuación característica $s^2 + 2\beta s + \omega_0^2 = 0$ distingue los tres casos
$$
\begin{cases}
\beta < \omega_0 & x = C\,e^{-\beta t}\cos(\omega t + \varphi), \quad \omega = \sqrt{\omega_0^2 - \beta^2} \\[4pt]
\beta = \omega_0 & x = (C_1 + C_2 t)\,e^{-\beta t} \\[4pt]
\beta > \omega_0 & x = C_1 e^{s_1 t} + C_2 e^{s_2 t}, \quad s_{1,2} < 0
\end{cases}
$$
En el primer caso, el movimiento es oscilatorio con una amplitud que disminuye como $e^{-\beta t}$ y un pseudoperiodo $\dfrac{2\pi}{\omega}$; el valor $h = 2a\,\omega_0$ que separa el primer caso de los otros es la **amortiguación crítica**. En los tres casos la solución tiende a cero, por tanto, la configuración de equilibrio es asintóticamente estable. Vea el tema sobre la dinámica de una partícula para el oscilador amortiguado y para la resonancia.

::grafico{f="exp(-0.25*x)*cos(3*x);exp(-0.25*x)" xmin=0 xmax=12 ymin=-1.2 ymax=1.2 nomi="t,x" titolo="Oscilación amortiguada y la curva $C\,e^{-\beta t}$ que limita su amplitud"}
:::
