---
titolo: "Dinámica del sólido rígido y ecuaciones de Euler"
sommario: "Planteamiento e integración de las ecuaciones del movimiento de un sólido rígido con eje fijo, en movimiento plano y con un punto fijo. Del péndulo físico a las ecuaciones de Euler, las rotaciones permanentes y la precesión regular del giróscopo."
---

## Ecuaciones cardinales para un sólido rígido

:::richiamo{titolo="Ecuaciones de dinámica"}
Dejemos que un sistema material esté sujeto a las fuerzas externas del momento resultante $\vec{R}^{(e)}$ y el momento resultante $\vec{M}_O^{(e)}$ con respecto a un polo fijo $O$. Entonces
$$
\frac{d\vec{Q}}{dt} = \vec{R}^{(e)} ,
\qquad
\frac{d\vec{K}_O}{dt} = \vec{M}_O^{(e)} ,
$$
donde $\vec{Q} = M\,\vec{v}_G$ es el momento lineal y $\vec{K}_O$ el momento angular. La segunda ecuación se mantiene en la misma forma con el polo en el centro de masas $G$, incluso cuando $G$ se está moviendo. Vea el tema sobre la dinámica de los sistemas.
:::

:::teorema{#momento-angolare-rigido titolo="Momento angular y energía cinética de un sólido rígido"}
Dejemos que un cuerpo rígido tenga masa $M$ y velocidad angular $\vec{\omega}$. Si el punto $O$ del cuerpo es fijo, entonces
$$
\vec{K}_O = \mathbb{I}_O\,\vec{\omega} ,
\qquad
T = \frac{1}{2}\,\vec{\omega} \cdot \mathbb{I}_O\,\vec{\omega} ;
$$
En general, con el polo en el centro de masas,
$$
\vec{K}_G = \mathbb{I}_G\,\vec{\omega} ,
\qquad
T = \frac{1}{2}\,M\,v_G^2 + \frac{1}{2}\,\vec{\omega} \cdot \mathbb{I}_G\,\vec{\omega} .
$$
Ambas expresiones se deducen de la fórmula fundamental de la cinemática del sólido rígido y del teorema de König. Se pueden consultar los temas sobre la cinemática del sólido rígido y la dinámica de sistemas. El tensor de inercia lleva los momentos de inercia en la diagonal y los productos de inercia, con el signo cambiado, fuera de la diagonal,
$$
\mathbb{I}_O =
\begin{pmatrix}
I_{xx} & -I_{xy} & -I_{xz} \\
-I_{xy} & I_{yy} & -I_{yz} \\
-I_{xz} & -I_{yz} & I_{zz}
\end{pmatrix} ,
\qquad
I_{xy} = \int xy\,dm .
$$
Cuando el bastidor $\xi$, $\eta$, $\zeta$ fijado al cuerpo es el principal de inercia en $O$, el tensor es diagonal, con momentos $A$, $B$, $C$ principales. Denotando por $p$, $q$, $r$ los componentes de $\vec{\omega}$ en ese marco, las dos fórmulas se convierten en $\vec{K}_O = A\,p\,\hat{e}_\xi + B\,q\,\hat{e}_\eta + C\,r\,\hat{e}_\zeta$ y $T = \dfrac{1}{2}\big( A\,p^2 + B\,q^2 + C\,r^2 \big)$, y es en esta forma que se usan en todo el tema.
:::

:::osservazione{#incognite-del-moto titolo="Ecuaciones e incógnitas en el movimiento de un sólido rígido"}
Un cuerpo rígido libre tiene seis grados de libertad, y las dos ecuaciones cardinales dan seis ecuaciones escalares, por tanto, el movimiento está determinado por las fuerzas aplicadas y por los datos iniciales. Cuando el cuerpo está limitado, los grados de libertad caen a $n$ y las reacciones de los vínculos, que son desconocidas, aparecen entre las fuerzas externas. En el caso del eje fijo ($n = 1$), del movimiento plano ($n \le 3$) y del punto fijo ($n = 3$) se seleccionan los componentes de las ecuaciones cardinales que contienen las coordenadas de Lagrange solas, se integra el movimiento y solo después se obtienen las reacciones de las ecuaciones restantes.
:::

## El sólido rígido con un eje fijo

:::definizione{#asse-fisso titolo="Sólido rígido con eje fijo"}
Un cuerpo rígido tiene un **eje fijo** cuando dos puntos distintos $O$ y $A$ de él permanecen en reposo; entonces toda la línea $a$ a $O$ y $A$ permanece en reposo, los puntos del cuerpo describen círculos cuyos centros se encuentran en el eje y el sistema tiene un grado de libertad. Uno toma el eje $z$ coincidente con $a$ y denota por $\vartheta$ el ángulo de rotación, medido en sentido antihorario alrededor de $\hat{k}$, y, por tanto, ese $\vec{\omega} = \dot{\vartheta}\,\hat{k}$. El momento de inercia con respecto al eje se indica por $I_a = I_{zz}$ y es constante en el tiempo, dado que el eje también está fijo en el cuerpo. Un volante de inercia, una polea con un eje horizontal y una puerta en sus rótulas son cuerpos rígidos con un eje fijo.
:::

::::teorema{#equazione-asse-fisso titolo="Ecuación de movimiento alrededor de un eje fijo"}
Dejemos que un cuerpo rígido tenga un eje fijo $a$, que sea retenido por restricciones ideales, y dejemos que $M_a^{(e)}$ sea el momento axial con respecto a $a$ de las fuerzas aplicadas solamente. Entonces
$$
I_a\,\ddot{\vartheta} = M_a^{(e)} .
$$
La ecuación contiene el único desconocido $\vartheta$, por tanto determina el movimiento sin que se conozcan las reacciones del eje; la misma ecuación describe una partícula de masa $I_a$ que se mueve en una línea bajo la fuerza $M_a^{(e)}$. Para un volante frenado por un par constante $-\mathcal{M}$ se obtiene $\ddot{\vartheta} = -\dfrac{\mathcal{M}}{I_a}$, por tanto, la velocidad angular disminuye linealmente en el tiempo y el volante se detiene después de $\dfrac{I_a\,\omega_0}{\mathcal{M}}$ segundos.

::struttura{poligoni="0,0 1.9,-1.1 1.5,-3 -0.7,-2.7 -1.1,-1" nodi="O,0,0" vincoli="O,cerniera,90" punti="0.45,-1.85,G,baricentro" tratteggi="0,0 0,-3.3" forze="0.45 -1.85,0,-1,Mg" quote="O,0.45 -1.85,d,-0.4" etichette="0.33,-1.15,ϑ" coppie="-0.75 -0.35,1,ω" titolo="Cuerpo rígido con un eje fijo perpendicular a la página: un grado de libertad, el ángulo $\vartheta$ y el centro de masas a una distancia $d$ del eje"}

:::dimostrazione
Uno proyecta la segunda ecuación cardinal con el polo en $O$ sobre el eje $z$. La velocidad angular es $\vec{\omega} = \dot{\vartheta}\,\hat{k}$, por tanto, el tercer componente de $\vec{K}_O = \mathbb{I}_O\,\vec{\omega}$ es $K_{Oz} = I_{zz}\,\dot{\vartheta} = I_a\,\dot{\vartheta}$. El momento de inercia $I_a$ es constante, por tanto
$$
\frac{dK_{Oz}}{dt} = I_a\,\ddot{\vartheta} .
$$
El momento axial de las fuerzas externas es la suma del momento de las fuerzas aplicadas y el momento de las reacciones del eje. Las restricciones son ideales, por tanto, las reacciones son ortogonales a los desplazamientos virtuales; el único desplazamiento virtual es la rotación alrededor de $a$, por tanto, el trabajo virtual de las reacciones se anula por cada $\delta\vartheta$ y su momento axial con respecto a $a$ es cero. Quedan $I_a\,\ddot{\vartheta} = M_a^{(e)}$.
:::
::::

:::osservazione{#energia-asse-fisso titolo="La primera integral de la energía"}
La energía cinética de un cuerpo rígido con un eje fijo es $T = \dfrac{1}{2}\,I_a\,\dot{\vartheta}^2$. Si las fuerzas aplicadas son conservativas, con potencial $U(\vartheta)$ y energía potencial $V = -U$, entonces la ecuación de movimiento produce la primera integral
$$
\frac{1}{2}\,I_a\,\dot{\vartheta}^2 + V(\vartheta) = E ,
$$
porque el trabajo de las reacciones de una restricción ideal y fija es cero. Con el peso solo uno tiene $V = M g\,y_G$, y la primera integral da la velocidad angular como una función de la altura del centro de masa sin integrar la ecuación diferencial. Una barra homogénea de masa $m$ y longitud $\ell$ articulada en un extremo, liberada del reposo en la posición horizontal, tiene $I_a = \dfrac{m\,\ell^2}{3}$ y baja su centro de masa en $\dfrac{\ell}{2}$, por tanto, $\dfrac{1}{2}\cdot\dfrac{m\,\ell^2}{3}\,\omega^2 = \dfrac{m\,g\,\ell}{2}$ y la velocidad angular en la posición vertical es $\omega = \sqrt{\dfrac{3g}{\ell}}$.
:::

## Reacciones del eje y equilibrado

Las reacciones del eje se obtienen a partir de las restantes ecuaciones cardinales, una vez que se conoce el movimiento, y en general dependen de la velocidad angular.

::::teorema{#reazioni-asse titolo="Reacciones de un eje fijo"}
Dejemos que un cuerpo rígido tenga un eje fijo $z$ y se mantenga en los puntos $O$ y $A = O + h\,\hat{k}$ por dos restricciones ideales de las reacciones $\vec{\Phi}_O$ y $\vec{\Phi}_A$, y dejemos que $\vec{R}^{(a)}$ y $\vec{M}_O^{(a)}$ sean el resultado y el momento de las fuerzas aplicadas. Tomar el bastidor fijo $\xi$, $\eta$, $\zeta = z$ con origen en $O$. A continuación, los componentes transversales de la reacción en $A$ se obtienen de:
$$
\begin{cases}
-h\,\Phi_{A\eta} + M^{(a)}_{O\xi} = -I_{\xi\zeta}\,\ddot{\vartheta} + I_{\eta\zeta}\,\dot{\vartheta}^2 \\[6pt]
\phantom{-}h\,\Phi_{A\xi} + M^{(a)}_{O\eta} = -I_{\eta\zeta}\,\ddot{\vartheta} - I_{\xi\zeta}\,\dot{\vartheta}^2
\end{cases}
$$
y la reacción a $O$ de la primera ecuación cardinal $\vec{\Phi}_O + \vec{\Phi}_A + \vec{R}^{(a)} = M\,\vec{a}_G$, con
$$
\vec{a}_G = \ddot{\vartheta}\,\hat{k} \wedge (G - O) - \dot{\vartheta}^2\,(G - O)_\perp ,
$$
donde $(G - O)_\perp$ es el componente de $G - O$ ortogonal al eje. Las reacciones son, por tanto, la suma de una parte que depende solo de las fuerzas aplicadas y de una parte proporcional a $\ddot{\vartheta}$ y a $\dot{\vartheta}^2$, que se anula para cada movimiento si y solo si $(G-O)_\perp = \vec{0}$ y $I_{\xi\zeta} = I_{\eta\zeta} = 0$.

::struttura{nodi="O,0,0;A,0,4;D,1.7,3.15,-;E,-1.7,0.85,-" aste="O-A;D-E" vincoli="O,cerniera;A,cerniera,90" punti="0,2,G,baricentro" tratteggi="0,2 0,3.7" reazioni="O,1.1,0,Φ_O;A,-1.1,0,Φ_A" etichette="0.38,2.9,α" quote="O,A,h,-0.95" titolo="Cuerpo soldado a un eje giratorio entre los dos cojinetes $O$ y $A$: las reacciones transversales dependen de $\ddot{\vartheta}$ y de $\dot{\vartheta}^2$ a través de los productos de inercia"}

:::dimostrazione
Uno proyecta las ecuaciones cardinales en el sistema fijo del cuerpo. De la fórmula fundamental de la cinemática rígida, con $O$ fijos, uno tiene $\vec{v}_G = \vec{\omega} \wedge (G-O)$ y por tanto
$$
\vec{a}_G = \dot{\vec{\omega}} \wedge (G - O) + \vec{\omega} \wedge \big( \vec{\omega} \wedge (G-O) \big) = \ddot{\vartheta}\,\hat{k} \wedge (G-O) - \dot{\vartheta}^2\,(G-O)_\perp ,
$$
que da la primera ecuación cardinal en forma de la declaración. El segundo empieza desde el $\vec{K}_O = \mathbb{I}_O\,\vec{\omega}$ con el $\vec{\omega} = \dot{\vartheta}\,\hat{e}_\zeta$, es decir,
$$
\vec{K}_O = -I_{\xi\zeta}\,\dot{\vartheta}\,\hat{e}_\xi - I_{\eta\zeta}\,\dot{\vartheta}\,\hat{e}_\eta + I_a\,\dot{\vartheta}\,\hat{e}_\zeta ,
$$
donde los tres productos y momentos de inercia son constantes, dado que el marco está fijo en el cuerpo. La derivada de un vector en la trama fija se obtiene a partir de la derivada en la trama fija al cuerpo añadiendo $\vec{\omega} \wedge \vec{K}_O$, por tanto
$$
\frac{d\vec{K}_O}{dt} = \big( -I_{\xi\zeta}\,\ddot{\vartheta} + I_{\eta\zeta}\,\dot{\vartheta}^2 \big)\,\hat{e}_\xi + \big( -I_{\eta\zeta}\,\ddot{\vartheta} - I_{\xi\zeta}\,\dot{\vartheta}^2 \big)\,\hat{e}_\eta + I_a\,\ddot{\vartheta}\,\hat{e}_\zeta .
$$
El momento de las fuerzas externas con respecto a $O$ es $\vec{M}_O^{(a)} + (A - O) \wedge \vec{\Phi}_A$, porque la reacción en $O$ tiene un momento cero con respecto a $O$; dado que $A - O = h\,\hat{e}_\zeta$, el producto vectorial es $h\,(-\Phi_{A\eta}\,\hat{e}_\xi + \Phi_{A\xi}\,\hat{e}_\eta)$. Igualando los componentes a lo largo de $\hat{e}_\xi$ y a lo largo de $\hat{e}_\eta$ se obtiene el sistema de la sentencia, mientras que el componente a lo largo de $\hat{e}_\zeta$ reproduce la ecuación de movimiento.
:::
::::

:::definizione{#bilanciamento titolo="Equilibrado estático y dinámico"}
Un sólido rígido con eje fijo está **equilibrado estáticamente** cuando su centro de masas se encuentra en el eje de rotación, de modo que $\vec{a}_G = \vec{0}$ en cualquier movimiento. Está **equilibrado dinámicamente** cuando el eje de rotación es un eje principal de inercia en uno de sus puntos, es decir, cuando $I_{\xi\zeta} = I_{\eta\zeta} = 0$. Cuando se cumplen ambas condiciones, las reacciones de los rodamientos coinciden con las que se calcularían en estática, cualquiera que sea la velocidad angular, y esta es la razón por la cual los ejes, las ruedas y los rotores se equilibran antes de ser colocados en rotación. Una rueda con una masa desequilibrada $m$ a una distancia $e$ del eje se equilibra estáticamente añadiendo una masa $m'$ diametralmente opuesta a $m'e' = m\,e$, y a la velocidad angular $\omega$ la masa desequilibrada produce reacciones proporcionales a $m\,e\,\omega^2$, que crecen con el cuadrado de la velocidad de rotación.
:::

:::attenzione
El equilibrio estático no implica equilibrio dinámico. Una barra homogénea de masa $m$ y longitud $\ell$ soldada por su punto medio $G$ a un eje vertical, con $G$ en el eje y la barra inclinada $\alpha$ con respecto al eje, está equilibrada estáticamente, porque $\vec{a}_G = \vec{0}$. El producto de inercia con respecto al bastidor fijo al cuerpo es, sin embargo,
$$
I_{\xi\zeta} = \int \xi\,\zeta\,dm = \frac{m}{\ell}\int_{-\ell/2}^{\ell/2} s^2 \sin\alpha \cos\alpha \,ds = \frac{m\,\ell^2}{24}\,\sin 2\alpha ,
$$
que es diferente de cero para $0 < \alpha < \dfrac{\pi}{2}$. Con $\dot{\vartheta} = \omega$ constantes los dos cojinetes, a la distancia $h$, ejercen entonces dos fuerzas opuestas de magnitud
$$
\frac{m\,\ell^2\,\omega^2\,\sin 2\alpha}{24\,h} ,
$$
que giran con el eje y son más grandes para $\alpha = \dfrac{\pi}{4}$.
:::

## El péndulo compuesto

::::teorema{#pendolo-composto titolo="Péndulo compuesto"}
Dejemos que un cuerpo rígido de masa $M$ esté sujeto al peso solo y sujeto por restricciones ideales a un eje horizontal fijo $a$ que no pase a través del centro de masa, y dejemos que $d$ sea la distancia de $G$ desde el eje y $I_a$ el momento de inercia con respecto a $a$. Denotando por $\vartheta$ el ángulo que el plano que contiene $a$ y $G$ forma con el plano vertical, la ecuación de movimiento es
$$
I_a\,\ddot{\vartheta} = -M\,g\,d\,\sin\vartheta ,
$$
que es la ecuación de un péndulo simple de longitud
$$
\ell_r = \frac{I_a}{M\,d} .
$$
Las pequeñas oscilaciones alrededor de $\vartheta = 0$ tienen frecuencia angular y período
$$
\omega = \sqrt{\frac{M\,g\,d}{I_a}} ,
\qquad
\mathcal{T} = 2\pi\sqrt{\frac{I_a}{M\,g\,d}} .
$$
El teorema sirve para medir $g$ y comparar diferentes cuerpos, dado que dos cuerpos con el mismo $\ell_r$ oscilan con el mismo período, cualquiera que sea su forma. Para una barra homogénea de longitud $\ell$ suspendida en un extremo, se tiene $I_a = \dfrac{m\,\ell^2}{3}$ y $d = \dfrac{\ell}{2}$, por tanto, $\ell_r = \dfrac{2\ell}{3}$ y el período es el de un péndulo simple dos tercios tan largo como la barra.

:::dimostrazione
El momento axial del peso con respecto a $a$ se calcula como el momento del $-M g\,\hat{\jmath}$ resultante aplicado en $G$. La distancia de $G$ desde el eje es $d$ y el brazo de palanca del peso con respecto al eje es la proyección horizontal de esa distancia, es decir $d\,\sin\vartheta$; el momento tiende a devolver el cuerpo hacia $\vartheta = 0$, por tanto tiene el signo opuesto a $\vartheta$ e igual a $-M g\,d\,\sin\vartheta$. La restricción es ideal, por tanto, mediante la ecuación de movimiento alrededor de un eje fijo se obtiene $I_a\,\ddot{\vartheta} = -M g\,d \sin\vartheta$. Dividiendo por $I_a$ e introduciendo $\ell_r = \dfrac{I_a}{M d}$ se tiene $\ddot{\vartheta} = -\dfrac{g}{\ell_r}\,\sin\vartheta$, que es la ecuación del péndulo simple de longitud $\ell_r$. Para el pequeño $|\vartheta|$ se sustituye $\sin\vartheta$ por $\vartheta$ y se obtiene la ecuación del oscilador armónico $\ddot{\vartheta} + \dfrac{g}{\ell_r}\,\vartheta = 0$, de frecuencia angular $\sqrt{\dfrac{g}{\ell_r}} = \sqrt{\dfrac{M g d}{I_a}}$.
:::
::::

:::definizione{#lunghezza-ridotta titolo="Longitud reducida y centro de oscilación"}
La **longitud reducida** de un péndulo compuesto es $\ell_r = \dfrac{I_a}{M\,d}$, que es la longitud del péndulo simple que oscila con el mismo período. El punto $O^*$ del rayo que comienza desde el eje, pasa a través de $G$ y se encuentra a una distancia $\ell_r$ del eje se denomina **centro de oscilación**. Por el teorema de Huygens-Steiner uno tiene $I_a = I_G + M d^2$, por tanto, denotando por $\rho$ el radio de giro alrededor del centro de masa en la dirección del eje,
$$
\ell_r = d + \frac{\rho^2}{d} > d ,
$$
Por tanto, el centro de oscilación siempre se encuentra más allá del centro de masa.

::struttura{poligoni="-0.95,-1.9 0.95,-1.9 0.95,-3.5 -0.95,-3.5" nodi="A,0,0;B,0,-1.9,-" aste="A-B" vincoli="A,cerniera,90" punti="0,-2.7,G,baricentro;0,-3.8,O*,centro" tratteggi="0,0 0,-4.2" quote="A,0 -2.7,d,0.75;A,0 -3.8,ℓ_r,-1.5" titolo="Péndulo compuesto: el centro de masas se encuentra a una distancia $d$ del eje y el centro de oscilación $O^*$ a una distancia $\ell_r = d + \dfrac{\rho^2}{d}$"}

:::

:::osservazione{#reversibilita titolo="Reversibilidad y periodo mínimo"}
Dos propiedades se derivan de la expresión $\ell_r = d + \dfrac{\rho^2}{d}$. Suspendiendo el cuerpo en el centro de oscilación, es decir, tomando $d' = \ell_r - d = \dfrac{\rho^2}{d}$, la nueva longitud reducida es
$$
\ell_r' = d' + \frac{\rho^2}{d'} = \frac{\rho^2}{d} + d = \ell_r ,
$$
Por tanto, el período no cambia y los dos puntos intercambian sus roles; el péndulo reversible de Kater se construye en esta propiedad. Además, $\ell_r$ es el más pequeño para $d = \rho$, con $\ell_r = 2\rho$, por tanto, entre todos los ejes paralelos a una dirección fija, el período es el más pequeño cuando la distancia de $G$ desde el eje es igual al radio de giro alrededor del centro de masa. Para una barra homogénea $\rho^2 = \dfrac{\ell^2}{12}$, por tanto, el período es el más pequeño para $d = \dfrac{\ell}{2\sqrt{3}}$ e igual a $2\pi\sqrt{\dfrac{\ell}{g\sqrt{3}}}$.

::grafico{f="x+1/x" xmin=0 xmax=4 ymin=0 ymax=5 punti="1,2,pieno" nomi="d,ℓr" titolo="La longitud reducida $\ell_r = d + \dfrac{\rho^2}{d}$, dibujada para $\rho = 1$: el mínimo es igual a $2\rho$ y ocurre para $d = \rho$, mientras que dos distancias $d$ y $d'$ con $d\,d' = \rho^2$ dan el mismo período"}

:::

## Movimiento rígido plano

:::teorema{#moto-rigido-piano titolo="Ecuaciones de movimiento rígido plano"}
Dejemos que un cuerpo rígido se mueva en el plano $Oxy$, es decir, con $\vec{\omega} = \dot{\vartheta}\,\hat{k}$ y con el centro de masa en el plano, y dejemos que $I_G$ sea el momento de inercia con respecto al eje a través de $G$ perpendicular al plano. El sistema tiene como máximo tres grados de libertad, descritos por $x_G$, $y_G$ y $\vartheta$, y las ecuaciones cardinales se reducen a las tres ecuaciones escalares
$$
\begin{cases}
M\,\ddot{x}_G = R_x^{(e)} \\[4pt]
M\,\ddot{y}_G = R_y^{(e)} \\[4pt]
I_G\,\ddot{\vartheta} = M_{Gz}^{(e)}
\end{cases}
$$
El sistema de las tres ecuaciones es suficiente para determinar el movimiento y las reacciones. Se eliminan las reacciones entre las tres ecuaciones y las ecuaciones de restricción hasta que quedan tantas ecuaciones como grados de libertad, se integra el movimiento y luego se vuelve a calcular las reacciones. Para una barra que descansa en un extremo sobre un plano horizontal liso y liberada del reposo, las fuerzas horizontales se anulan, por tanto, $\ddot{x}_G = 0$ y el centro de masa desciende a lo largo de una línea vertical.
:::

:::osservazione{#polo-nel-contatto titolo="Segunda ecuación cardinal con el polo en el punto de contacto"}
Para un disco que rueda sin deslizarse sobre una guía recta, el punto $C$ de contacto es el centro instantáneo de rotación, pero no es un punto fijo, por tanto, la segunda ecuación cardinal con el polo $C$ tiene que justificarse. Para un poste móvil $P$ se tiene $\dfrac{d\vec{K}_P}{dt} = \vec{M}_P^{(e)} - M\,\vec{v}_P \wedge \vec{v}_G$. Tomando como $P$ el punto de contacto geométrico, su velocidad es paralela a la guía y $\vec{v}_G$ es paralela a la guía, por tanto, el producto vectorial se anula; además $\vec{K}_C = I_C\,\dot{\vartheta}\,\hat{k}$ con $I_C = I_G + M R^2$ constante, porque la distancia de $G$ desde el contacto permanece igual al radio. Para un disco en una guía recta se obtiene por tanto, $I_C\,\ddot{\vartheta} = M_{Cz}^{(e)}$, y la elección de este polo es conveniente porque la reacción del contacto tiene un momento cero.
:::

::::teorema{#rotolamento-su-piano-inclinato titolo="Rodadura sin deslizamiento sobre un plano inclinado"}
Dejemos que un cuerpo de masa $m$ y un radio $R$, con el centro de masa en el eje de la figura y el momento de inercia alrededor del centro de masa $I_G = \beta\,m\,R^2$, rueden sin deslizarse en un plano inclinado $\alpha$ respecto a la horizontal. Entonces la aceleración del centro de masa y la fuerza de fricción son
$$
a_G = \frac{g\,\sin\alpha}{1 + \beta} ,
\qquad
F_a = \frac{\beta}{1 + \beta}\,m\,g\,\sin\alpha ,
$$
y es posible la rodadura sin deslizamiento, con coeficiente de rozamiento estático $f_s$, siempre que
$$
\tan\alpha \le \frac{1 + \beta}{\beta}\,f_s .
$$
Los cuerpos con $\beta$ más pequeños descienden más rápido, independientemente de la masa y el radio. Para el disco sólido $\beta = \dfrac{1}{2}$ y $a_G = \dfrac{2}{3}\,g\sin\alpha$, para la esfera sólida $\beta = \dfrac{2}{5}$ y $a_G = \dfrac{5}{7}\,g\sin\alpha$, para el anillo delgado $\beta = 1$ y $a_G = \dfrac{1}{2}\,g\sin\alpha$.

::struttura{linee="0,0 6,3.46 6,0 0,0" cerchi="2.57,2.48,0.86" punti="2.57,2.48,G,baricentro;3,1.73,C,centro" forze="2.57 2.48,0,-1,mg" reazioni="3 1.73,-0.6,1.04,N;3 1.73,0.95,0.55,F_a" etichette="1.05,0.26,α" coppie="2.57 2.48,1,ω" titolo="Disco que rueda sin deslizamiento: el peso en $G$, la reacción normal $N$ y la fuerza de fricción $F_a$ en el punto de contacto $C$"}

:::dimostrazione
Se toma el eje de las abscisas a lo largo del plano, orientado hacia abajo, denota por $x$ las abscisas de $G$ y por $\vartheta$ el ángulo de rotación medido en sentido antihorario. La condición de rodadura sin deslizamiento enlaza la rotación a la traslación, $\dot{x} = R\,\dot{\vartheta}$, por tanto, $a_G = \ddot{x} = R\,\ddot{\vartheta}$ y el sistema tiene un grado de libertad. Las fuerzas externas son el peso, la reacción normal $N$ y la fuerza de fricción $F_a$, aplicadas en el punto de contacto. La proyección de la primera ecuación cardinal a lo largo del plano y la segunda ecuación cardinal con el polo a $G$ dan
$$
\begin{cases}
m\,a_G = m\,g\,\sin\alpha - F_a \\[4pt]
\beta\,m\,R^2\,\dfrac{a_G}{R} = F_a\,R
\end{cases}
$$
De la segunda ecuación se obtiene $F_a = \beta\,m\,a_G$; sustituyendo en la primera se obtiene $m\,a_G\,(1+\beta) = m g \sin\alpha$, de ahí las dos expresiones de la sentencia. El contacto es uno de laminación pura siempre que la fuerza de rozamiento estático requerida no exceda el valor máximo $f_s\,N = f_s\,m\,g\cos\alpha$, es decir, tan largo como $\dfrac{\beta}{1+\beta}\,m g \sin\alpha \le f_s\,m g \cos\alpha$, que es la condición en el ángulo.
:::
::::

:::osservazione{#attrito-volvente titolo="Resistencia a la rodadura"}
En el balanceo de un cuerpo deformable, el contacto tiene lugar sobre un área pequeña y la reacción del plano resulta ser desplazada hacia adelante con respecto al punto de contacto geométrico. Esta situación se modela añadiendo a la reacción normal un par resistente cuyo momento tiene un módulo como máximo igual a $f_v\,N$, donde $f_v$ es un **coeficiente de rozamiento de rodadura** que tiene dimensiones de longitud y se mide en metros. El par se opone a la rotación, por tanto, para un cuerpo que rueda en un plano horizontal, la ecuación de movimiento respecto a $G$ se convierte en $I_G\,\ddot{\vartheta} = F_a\,R - f_v\,N$ y el cuerpo se ralentiza incluso en ausencia de deslizamiento. Los valores de $f_v$ son pequeños, del orden de $10^{-4}\,\mathrm{m}$ para el acero sobre acero, y en los problemas de este tema se descuidan a menos que se indique lo contrario.
:::

## Ecuaciones de Euler para el sólido rígido con un punto fijo

:::richiamo{titolo="Derivada de un vector en dos sistemas de referencia"}
Sea $\vec{w}(t)$ un vector y sea $(\Omega; \xi, \eta, \zeta)$ un sistema móvil de velocidad angular $\vec{\omega}$ con respecto al sistema fijo. Entonces
$$
\left( \frac{d\vec{w}}{dt} \right)_{\!\text{fijo}} = \left( \frac{d\vec{w}}{dt} \right)_{\!\text{móvil}} + \vec{\omega} \wedge \vec{w} ,
$$
donde la derivada en el sistema móvil se calcula diferenciando los componentes a lo largo de $\hat{e}_\xi$, $\hat{e}_\eta$, $\hat{e}_\zeta$ solos. Ver el tema sobre la cinemática del punto y sobre los movimientos relativos.
:::

::::teorema{#equazioni-di-eulero titolo="Ecuaciones de Euler"}
Considérese un sólido rígido con el punto $O$ fijo. Sean $\xi$, $\eta$, $\zeta$ los ejes de un triedro principal de inercia en $O$ solidario con el cuerpo, con momentos principales $A$, $B$, $C$, y sean $p$, $q$, $r$ las componentes de $\vec{\omega}$ en ese sistema de referencia. Denotando por $M_\xi$, $M_\eta$, $M_\zeta$ los componentes del momento de las fuerzas externas con respecto a $O$, las **ecuaciones de Euler** sostienen
$$
\begin{cases}
A\,\dot{p} + (C - B)\,q\,r = M_\xi \\[4pt]
B\,\dot{q} + (A - C)\,r\,p = M_\eta \\[4pt]
C\,\dot{r} + (B - A)\,p\,q = M_\zeta
\end{cases}
$$
El sistema contiene las tres incógnitas $p$, $q$, $r$ y no contiene la reacción del vínculo en $O$, que tiene un momento cero con respecto a $O$, por tanto, las tres ecuaciones determinan la velocidad angular, y desde ella se vuelve a los ángulos de Euler y a la reacción en $O$. Los términos cuadráticos $(C-B)qr$ y los otros dos se deben al hecho de que el sistema de referencia gira. En un eje fijo, donde $p = q = 0$, se anulan y solo $C\,\dot{r} = M_\zeta$ permanece.

::struttura{nodi="O,0,0" poligoni="0.6,0.5 3.3,1.1 3.9,2.9 1.4,3.3" frecce="0,0,3.1,2.1,ζ;0,0,2.6,-0.75,ξ;0,0,0.3,2.9,η" punti="2.4,1.95,G,baricentro" reazioni="0 0,1.1,-1.05,Φ_O" vincoli="O,cerniera" riferimento=0 titolo="Cuerpo rígido con el punto fijo $O$ y el pórtico fijo principal de inercia $\xi$, $\eta$, $\zeta$: tres grados de libertad y reacción $\vec{\Phi}_O$ de momento cero con respecto a $O$"}

:::dimostrazione
Se parte de la segunda ecuación cardinal con el polo en el punto fijo $O$, es decir, $\dfrac{d\vec{K}_O}{dt} = \vec{M}_O^{(e)}$. El bastidor está fijado en el cuerpo y el principio de inercia en $O$, por tanto
$$
\vec{K}_O = A\,p\,\hat{e}_\xi + B\,q\,\hat{e}_\eta + C\,r\,\hat{e}_\zeta ,
$$
donde $A$, $B$, $C$ son constantes. La derivada en la trama fija al cuerpo se obtiene diferenciando los componentes solos, por tanto es igual a $A\,\dot{p}\,\hat{e}_\xi + B\,\dot{q}\,\hat{e}_\eta + C\,\dot{r}\,\hat{e}_\zeta$, y por la derivada de un vector en dos tramas se suma $\vec{\omega} \wedge \vec{K}_O$. El producto vectorial tiene componentes
$$
\vec{\omega} \wedge \vec{K}_O = (C - B)\,q\,r\,\hat{e}_\xi + (A - C)\,r\,p\,\hat{e}_\eta + (B - A)\,p\,q\,\hat{e}_\zeta ,
$$
como se obtiene calculando el determinante formal con las filas $(\hat{e}_\xi, \hat{e}_\eta, \hat{e}_\zeta)$, $(p, q, r)$ y $(Ap, Bq, Cr)$. Igualando componente por componente a la derivada de $\vec{K}_O$ se obtienen las tres ecuaciones. La reacción del vínculo se aplica en $O$, por tanto su momento con respecto a $O$ es cero y solo las fuerzas aplicadas aparecen en $\vec{M}_O^{(e)}$.
:::
::::

## Movimientos libres de par y rotaciones permanentes

:::teorema{#integrali-primi-poinsot titolo="Movimientos de Poinsot e integrales primeras"}
Un **movimiento de Poinsot**, o movimiento sin par, es el movimiento de un cuerpo rígido con un punto fijo en el que el momento de las fuerzas aplicadas con respecto a $O$ es cero. En tal movimiento el vector $\vec{K}_O$ es constante y la energía cinética es constante, por tanto
$$
A\,p^2 + B\,q^2 + C\,r^2 = 2T ,
\qquad
A^2 p^2 + B^2 q^2 + C^2 r^2 = |\vec{K}_O|^2 .
$$
La primera igualdad se deriva del teorema de la energía cinética, porque la restricción en $O$ es ideal y fija y las fuerzas aplicadas tienen momento cero; la segunda se sigue de la segunda ecuación cardinal. Las dos relaciones confinan $|\vec{\omega}|$ a un intervalo. Una vez que $T$ y $|\vec{K}_O|$ están fijos, el vector $\vec{\omega}$ se mueve en el marco fijado al cuerpo en la intersección de un elipsoide y una esfera, por tanto, $|\vec{\omega}|$ oscila entre un valor mínimo y un valor máximo computable a partir de las dos primeras integrales. Un satélite en vuelo libre y una moneda lanzada en el aire se mueven como en el movimiento de Poinsot, porque el peso tiene cero momento con respecto al centro de masa.
:::

::::teorema{#rotazioni-permanenti titolo="Rotaciones permanentes y su estabilidad"}
Se debe dar un movimiento de Poinsot de un cuerpo con momentos principales distintos $A$, $B$, $C$. El movimiento es una **rotación permanente**, es decir, $\vec{\omega}$ es constante en magnitud, dirección y sentido, si y solo si $\vec{\omega}$ se dirige a lo largo de un eje principal de inercia en $O$. Además, las rotaciones permanentes alrededor del eje del momento de inercia más grande y alrededor del eje del momento más pequeño son estables, en el sentido de que una pequeña perturbación inicial de $\vec{\omega}$ permanece pequeña; la rotación alrededor del eje del momento intermedio es inestable. El resultado explica por qué los satélites se estabilizan haciéndolos girar alrededor del eje del mayor momento de inercia, y por qué un cuerpo lanzado casi alrededor del eje intermedio cambia su orientación después de unos pocos giros.

::struttura{poligoni="-2,-1 2,-1 2,1 -2,1" nodi="G,0,0,-" frecce="0,0,2.9,0,ξ;0,0,0,1.9,η" punti="0,0,G,baricentro" etichette="0.42,-0.3,ζ sale del plano" quote="-2 -1,2 -1,2ℓ,0.75;2 -1,2 1,ℓ,0.75" titolo="Lámina rectangular homogénea de los lados $2\ell$ y $\ell$: los momentos principales en $G$ son $A = \dfrac{m\,\ell^2}{12}$, $B = \dfrac{m\,\ell^2}{3}$ y $C = \dfrac{5\,m\,\ell^2}{12}$, por lo tanto $\eta$ es el eje intermedio"}

:::dimostrazione
Uno establece el momento igual a cero en las ecuaciones de Euler. Si $\vec{\omega} = p_0\,\hat{e}_\xi$ con $p_0$ constante, entonces $q = r = 0$ y las tres ecuaciones se satisfacen, por tanto, la rotación alrededor de un eje principal es un movimiento posible. Por el contrario, si $\vec{\omega}$ es constante entonces $\dot{p} = \dot{q} = \dot{r} = 0$ y las ecuaciones se convierten en $(C-B)qr = 0$, $(A-C)rp = 0$, $(B-A)pq = 0$; dado que $A$, $B$, $C$ son distintas, los tres productos $qr$, $rp$, $pq$ se anulan, por tanto, como máximo uno de los tres componentes es diferente de cero y $\vec{\omega}$ se dirige a lo largo de un eje principal.

Para la estabilidad se estudia la rotación alrededor de $\xi$, ajuste $p = p_0 + \varepsilon$ con $q$ y $r$ pequeños. Al despreciar los productos de dos cantidades pequeñas, la primera ecuación da $\dot{\varepsilon} = 0$ y las otras dos se convierten en
$$
\begin{cases}
B\,\dot{q} = (C - A)\,r\,p_0 \\[4pt]
C\,\dot{r} = (A - B)\,p_0\,q
\end{cases}
$$
Diferenciar el primero y sustituir el segundo obtiene
$$
\ddot{q} = \frac{(C-A)(A-B)}{B\,C}\,p_0^2\,q .
$$
Si $A$ es el mayor o el menor de los tres momentos, los dos factores $(C-A)$ y $(A-B)$ tienen signos opuestos, por tanto, el coeficiente es negativo y $q$ oscila armónicamente con una amplitud del orden del dato inicial; lo mismo ocurre para $r$, por tanto, la rotación es estable. Si $A$ es el momento intermedio, los dos factores tienen el mismo signo, el coeficiente es positivo y la solución general contiene el exponencial creciente $e^{\lambda t}$ con $\lambda = p_0\sqrt{\dfrac{(C-A)(A-B)}{BC}}$, por tanto, la rotación es inestable.
:::
::::

:::attenzione
La inestabilidad de la rotación alrededor del eje intermedio se refiere al movimiento sin par, no solo a la geometría de las masas. Para la lámina rectangular de los lados $2\ell$ y $\ell$ se tiene $A = \dfrac{m\,\ell^2}{12}$, $B = \dfrac{m\,\ell^2}{3}$, $C = \dfrac{5\,m\,\ell^2}{12}$, y las ecuaciones de Euler del movimiento sin par son $\dot{p} = -q\,r$, $\dot{q} = r\,p$, $\dot{r} = -\dfrac{3}{5}\,p\,q$. Lanzando la lámina con $\vec{\omega}$ casi paralela al eje intermedio $\eta$, la perturbación crece con $\lambda = q_0\sqrt{\dfrac{3}{5}}$ y después de unas pocas vueltas la lámina gira en una dirección completamente diferente; con $\vec{\omega}$ casi paralela a $\xi$ o a $\zeta$ la perturbación permanece pequeña en su lugar.
:::

## Precesiones regulares y efecto giroscópico

:::definizione{#precessione-regolare titolo="Precesión regular"}
Un cuerpo rígido con un punto fijo $O$ se denomina **giroscopio** cuando tiene una estructura giroscópica con respecto a $O$, es decir, cuando dos momentos principales en $O$ son iguales, $A = B$; el eje del tercer momento principal $C$ se denomina eje de la figura. El movimiento del giroscopio es una **precesión regular** cuando el eje de la figura $\zeta$ forma un ángulo constante $\vartheta$ con una línea fija a través de $O$, llamado eje de precesión, y los ángulos de Euler $\psi$ y $\varphi$ varían uniformemente:
$$
\dot{\psi} = \Omega \ \text{constante} ,
\qquad
\dot{\varphi} \ \text{constante} ,
\qquad
\vartheta \ \text{constante} .
$$
La velocidad angular se descompone entonces como $\vec{\omega} = \Omega\,\hat{k} + \dot{\varphi}\,\hat{e}_\zeta$, la suma de la velocidad de precesión alrededor del eje fijo y de la velocidad de giro alrededor del eje de la figura. Una parte superior que gira inclinada sin tambalearse y el eje de la Tierra, que describe un cono en unos veintiséis mil años, se mueven en precesión regular.
:::

::::teorema{#condizione-precessione-regolare titolo="Condición para la precesión regular del giroscopio pesado"}
Dejemos que un giroscopio de masa $M$ pesado tenga el punto fijo $O$, los momentos principales $A = B$ y $C$ en $O$ y el centro de masa en el eje de la figura a una distancia $d$ de $O$. Una precesión regular con nutación $\vartheta \in (0, \pi)$, velocidad de precesión $\Omega$ y componente axial $r = \dot{\varphi} + \Omega\cos\vartheta$ es posible si y solo si
$$
C\,\Omega\,r - A\,\Omega^2 \cos\vartheta = M\,g\,d .
$$
Con el eje de la figura horizontal, es decir $\vartheta = \dfrac{\pi}{2}$, la condición se reduce a $C\,\Omega\,\dot{\varphi} = M g d$, por tanto
$$
\Omega = \frac{M\,g\,d}{C\,\dot{\varphi}} .
$$
La velocidad de precesión es inversamente proporcional a la velocidad de giro, por tanto, una parte superior rápida precesa lentamente. Para un disco homogéneo de masa $m$ y radio $R$ se tiene $C = \dfrac{m\,R^2}{2}$ y la relación se convierte en $\Omega = \dfrac{2\,g\,d}{R^2\,\dot{\varphi}}$.

::struttura{nodi="O,0,0" frecce="0,0,0,3.4,eje de precesión;0,0,1.95,2.4,ζ" tratteggi="0,0 2.6,3.2" cerchi="1.5,1.85,0.62" punti="1.5,1.85,G,baricentro" forze="1.5 1.85,0,-1,Mg" coppie="0 2.75,1,Ω;1.95 2.4,1,φ̇" etichette="0.42,2.05,ϑ" riferimento=0 titolo="Precesión regular: el eje de la figura $\zeta$ forma el ángulo constante $\vartheta$ con el eje de precesión y gira alrededor de él con velocidad angular $\Omega$"}

:::dimostrazione
Se escriben los componentes de $\vec{\omega}$ en el bastidor fijado al cuerpo por medio de los ángulos de Euler, es decir, $p = \dot{\psi}\sin\vartheta\sin\varphi + \dot{\vartheta}\cos\varphi$, $q = \dot{\psi}\sin\vartheta\cos\varphi - \dot{\vartheta}\sin\varphi$ y $r = \dot{\varphi} + \dot{\psi}\cos\vartheta$. En la precesión regular uno tiene $\dot{\vartheta} = 0$, $\dot{\psi} = \Omega$ y $\dot{\varphi}$ constantes, por tanto
$$
p = \Omega\sin\vartheta\sin\varphi ,
\qquad
q = \Omega\sin\vartheta\cos\varphi ,
\qquad
\dot{p} = \dot{\varphi}\,q ,
\qquad
\dot{q} = -\dot{\varphi}\,p .
$$
El momento del peso con respecto a $O$ es $\vec{M}_O = d\,\hat{e}_\zeta \wedge (-M g\,\hat{k})$. Expresando $\hat{k} = \sin\vartheta\sin\varphi\,\hat{e}_\xi + \sin\vartheta\cos\varphi\,\hat{e}_\eta + \cos\vartheta\,\hat{e}_\zeta$ uno obtiene
$$
\vec{M}_O = M g d \sin\vartheta\cos\varphi\,\hat{e}_\xi - M g d \sin\vartheta\sin\varphi\,\hat{e}_\eta = \frac{M g d}{\Omega}\,\big( q\,\hat{e}_\xi - p\,\hat{e}_\eta \big) .
$$
Uno sustituye en la primera ecuación de Euler, con $B = A$:
$$
A\,\dot{\varphi}\,q + (C - A)\,q\,r = \frac{M g d}{\Omega}\,q .
$$
Dado que $\vartheta \in (0,\pi)$ y $\Omega \neq 0$, los componentes $p$ y $q$ no son ambos idénticos a cero, por tanto uno puede dividirse por $q$ en los momentos en que $q \neq 0$ y uno obtiene $A\,\dot{\varphi} + (C-A)\,r = \dfrac{M g d}{\Omega}$. Multiplicar por $\Omega$ y sustituir $\dot{\varphi} = r - \Omega\cos\vartheta$ uno obtiene
$$
A\,\Omega\,r - A\,\Omega^2\cos\vartheta + C\,\Omega\,r - A\,\Omega\,r = M g d ,
$$
Esta es la relación de la declaración. La segunda ecuación de Euler da la misma relación, mientras que la tercera se reduce a $C\,\dot{r} = 0$, satisfecha porque $r$ es constante. Por el contrario, si la relación se mantiene, las tres ecuaciones de Euler se satisfacen con las funciones escritas anteriormente, por tanto, la precesión regular es un movimiento posible.
:::
::::

:::osservazione{#effetto-giroscopico titolo="Efecto giroscópico"}
Un giroscopio que gira rápidamente alrededor del eje de la figura tiene $\vec{K}_O \simeq C\,r\,\hat{e}_\zeta$, es decir, el momento angular casi paralelo al eje. Mediante la segunda ecuación cardinal, un momento externo $\vec{M}_O$ perpendicular al eje hace que el eje gire alrededor de la dirección de $\hat{e}_\zeta \wedge \vec{M}_O$ con velocidad $\Omega = \dfrac{|\vec{M}_O|}{C\,r}$, cuanto menor es el giro más rápido es. La dirección en la que se mueve el eje es la del momento aplicado, como muestra la relación $\dfrac{d\hat{e}_\zeta}{dt} = \dfrac{\vec{M}_O}{C\,r}$. Simétricamente, si una restricción impone la precesión $\Omega$ en un eje de la figura perpendicular al eje de precesión, los soportes deben ejercer un par de momentos
$$
|\vec{M}_O| = C\,r\,\Omega ,
$$
llamada par giroscópica, dirigida perpendicularmente a los dos ejes. Un rotor del momento axial $C = 0{,}9\,\mathrm{kg\,m^2}$ que gira en $100\,\mathrm{rad/s}$, montado sobre dos cojinetes a distancia $0{,}5\,\mathrm{m}$ y forzado a precesar en $2\,\mathrm{rad/s}$, carga los cojinetes con un par de $180\,\mathrm{N\,m}$, es decir, dos fuerzas opuestas de $360\,\mathrm{N}$.

::struttura{nodi="A,-1.9,0;B,1.9,0" aste="A-B" vincoli="A,cerniera;B,cerniera" cerchi="0,0,0.8" frecce="-2.9,0,3.1,0,ζ;0,-1.9,0,2.3,eje de precesión" reazioni="A,0,1.1,Φ_A;B,0,-1.1,Φ_B" coppie="2.45 0,1,r;0 1.85,1,Ω" quote="A,B,b,-1.6" riferimento=0 titolo="Par giroscópico en dos rodamientos a la distancia $b$: las reacciones son iguales a $\dfrac{C\,r\,\Omega}{b}$ y son opuestas"}

:::
