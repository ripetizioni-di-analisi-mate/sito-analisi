---
titolo: "Cinemática del sólido rígido"
sommario: "Reducción del campo de velocidades a la fórmula fundamental con la velocidad angular mediante la condición de rigidez. Clasificación del movimiento mediante el invariante cinemático y el eje de Mozzi, determinación del centro instantáneo de rotación, de la centroide fija y de la móvil y de las condiciones de rodadura."
---

## Condición de rigidez y estado de movimiento

:::definizione{#corpo-rigido titolo="Sólido rígido y condición de rigidez"}
Un **cuerpo rígido** es un sistema de puntos de material de tal manera que la distancia entre dos de sus puntos permanece constante durante el movimiento. La **restricción de rigidez** es esta condición, escrita para cada par de puntos $P$ y $Q$ del cuerpo:
$$
|P - Q| = \text{constante} .
$$
La restricción reduce en gran medida el número de parámetros necesarios para localizar la configuración, porque seis números son suficientes para fijar la posición de un cuerpo rígido libre en el espacio, tres para la posición de uno de sus puntos y tres para la orientación, mientras que en el plano tres es suficiente. La clasificación de las restricciones y el recuento de los grados de libertad se ven en el tema de las restricciones y las coordenadas lagrangianas; lo que importa aquí es la consecuencia cinemática, es decir, la forma que la restricción impone en el campo de velocidad.
:::

:::definizione{#atto-di-moto titolo="Estado de movimiento"}
El **estado de movimiento** de un cuerpo rígido en el instante $t$ es el campo que asocia con cada punto $P$ del cuerpo su velocidad $\vec{v}_P(t)$ en ese instante. El estado de movimiento se refiere a un solo instante, por tanto, dos movimientos diferentes pueden tener el mismo estado de movimiento en un instante.

Se elige un sistema de referencia fijo $(O; x, y, z)$ con vectores unitarios $\hat{\imath}$, $\hat{\jmath}$, $\hat{k}$ y un sistema de referencia **solidario** con el cuerpo $(\Omega; \xi, \eta, \zeta)$, cuyos vectores unitarios $\hat{e}_1$, $\hat{e}_2$, $\hat{e}_3$ dependen del tiempo porque se mueven con el cuerpo. Un punto $P$ del cuerpo tiene coordenadas constantes en el marco adjunto, por tanto,
$$
P - \Omega = \xi_P\,\hat{e}_1 + \eta_P\,\hat{e}_2 + \zeta_P\,\hat{e}_3
$$
con $\xi_P$, $\eta_P$, $\zeta_P$ independientemente del tiempo. Toda la cinemática del cuerpo rígido se obtiene diferenciando esta expresión.

::struttura{poligoni="0,0 3,0.4 3.6,2 2,3 0.3,2.2" punti="1.2,1.2,Ω;2.8,2.2,P" frecce="1.2,1.2,2.4,0.5,v_Ω;2.8,2.2,4.1,2.6,v_P;1.2,1.2,1.7,2.6,ω" titolo="Estado de movimiento: con cada punto del cuerpo se asocia su velocidad en el instante considerado"}
:::

:::teorema{#rigidita-differenziale titolo="Forma diferencial de la condición de rigidez"}
Para cada par de puntos $P$ y $Q$ de un cuerpo rígido
$$
(P - Q) \cdot (\vec{v}_P - \vec{v}_Q) = 0 .
$$
La condición sigue diferenciando con respecto al tiempo la igualdad $|P - Q|^2 = \text{constante}$, dado que $\dfrac{d}{dt}\,|P-Q|^2 = 2\,(P-Q) \cdot (\vec{v}_P - \vec{v}_Q)$. La velocidad relativa de dos puntos de un cuerpo rígido es por tanto ortogonal a la línea que los une, y esta es la manera cinemática de decir que su distancia permanece constante.
:::

:::teorema{#equiproiettivita titolo="Equiproyectividad del campo de velocidades"}
Sea $P$ y $Q$ dos puntos de un cuerpo rígido y sea $\hat{u} = \dfrac{P-Q}{|P-Q|}$ el vector unitario de la línea que los une. Entonces
$$
\vec{v}_P \cdot \hat{u} = \vec{v}_Q \cdot \hat{u} ,
$$
es decir, las velocidades de dos puntos tienen la *misma* componente en la dirección de la recta que los une. La igualdad se deduce de la forma diferencial de la restricción de rigidez, al dividir por $|P-Q|$. La equiproyectividad proporciona la comprobación más rápida de un campo de velocidad dado, porque *cada* estado rígido de movimiento lo satisface para cada par de puntos; en los ejercicios se utiliza como una comprobación final de las velocidades calculadas.

::struttura{nodi="A,0,0;B,5,2.5" aste="A-B" punti="0,0;5,2.5" frecce="0,0,0.8,2.2,v_A;5,2.5,7.65,1,v_B" tratteggi="0.8,2.2 1.52,0.76;7.65,1 6.52,3.26" etichette="0.95,0.1,p;5.95,2.6,p" titolo="Los voladizos $p$ de $\vec{v}_A$ y $\vec{v}_B$ en la línea $AB$ son iguales"}
:::

## Fórmula fundamental de la cinemática del sólido rígido

:::richiamo{titolo="Productos vectoriales"}
El producto $\vec{a} \wedge \vec{b}$ cruzado de dos vectores que forman el ángulo $\varphi$ es ortogonal a ambos, tiene magnitud $ab\sin\varphi$ y la dirección dada por la regla de la derecha. Se anula si y solo si los dos vectores son paralelos, es antisimétrico, $\vec{b} \wedge \vec{a} = -\,\vec{a} \wedge \vec{b}$, y es distributivo con respecto a la adición. Además, la identidad
$$
\vec{a} \wedge (\vec{b} \wedge \vec{c}) = (\vec{a} \cdot \vec{c})\,\vec{b} - (\vec{a} \cdot \vec{b})\,\vec{c}
$$
espera. Vea el tema sobre vectores en el espacio de álgebra lineal.
:::

:::richiamo{titolo="Vector asociado con una matriz antisimétrica"}
Sea $\mathbb{A}$ una matriz antisimétrica $3 \times 3$, es decir, con $\mathbb{A}^T = -\mathbb{A}$. Entonces existe un vector único $\vec{w}$ tal que $\mathbb{A}\,\vec{u} = \vec{w} \wedge \vec{u}$ por cada $\vec{u} \in \mathbb{R}^3$, y sus componentes son
$$
\vec{w} = (-a_{23},\; a_{13},\; -a_{12}) .
$$
Vea el tema sobre matrices y mapas lineales de álgebra lineal.
:::

::::teorema{#formula-fondamentale titolo="Fórmula fundamental de la cinemática del sólido rígido"}
Dejemos que un cuerpo rígido se mueva y dejemos que el $\Omega$ sea uno de sus puntos. Entonces, en cada instante existe un vector $\vec{\omega}$, llamado **velocidad angular** del cuerpo, de modo que por cada punto $P$ del cuerpo se produce una variación
$$
\vec{v}_P = \vec{v}_\Omega + \vec{\omega} \wedge (P - \Omega) .
$$
El vector $\vec{\omega}$ depende del instante pero no del punto $\Omega$ elegido como referencia. La fórmula indica que el estado de movimiento de un cuerpo rígido está determinado por dos vectores solamente, la velocidad de uno de sus puntos y la velocidad angular, por tanto, por seis números: la velocidad de todos los demás puntos se obtiene por un producto vectorial. En problemas de plano se establecen $\vec{\omega} = \dot{\vartheta}\,\hat{k}$, donde $\vartheta$ es el ángulo que forma una línea unida al cuerpo con el eje $x$, siendo positivo el sentido antihorario.

:::dimostrazione
La idea es diferenciar la expresión de $P - \Omega$ en la base adjunta y usar la ortonormalidad de la base para reconocer una matriz antisimétrica.

Uno comienza desde
$$
P - \Omega = \xi_P\,\hat{e}_1 + \eta_P\,\hat{e}_2 + \zeta_P\,\hat{e}_3 ,
$$
donde las tres coordenadas son constantes. Diferenciar con respecto al tiempo que uno obtiene
$$
\vec{v}_P - \vec{v}_\Omega = \xi_P\,\dot{\hat{e}}_1 + \eta_P\,\dot{\hat{e}}_2 + \zeta_P\,\dot{\hat{e}}_3 .
$$
Consideremos ahora los nueve números $a_{ij} = \hat{e}_i \cdot \dot{\hat{e}}_j$. La base es ortonormal en cada instante, por tanto, $\hat{e}_i \cdot \hat{e}_j$ es constante y su derivada se anula:
$$
\dot{\hat{e}}_i \cdot \hat{e}_j + \hat{e}_i \cdot \dot{\hat{e}}_j = 0 ,
\qquad \text{es decir} \qquad
a_{ji} + a_{ij} = 0 .
$$
La matriz $\mathbb{A} = (a_{ij})$ es por tanto antisimétrica, y por el resultado recuperado existe un vector único $\vec{\omega}$ tal que $\mathbb{A}\,\vec{u} = \vec{\omega} \wedge \vec{u}$ para cada $\vec{u}$, siendo referidos los componentes a la base adjunta. Resolver $\dot{\hat{e}}_j$ en esa base se obtiene $\dot{\hat{e}}_j = \sum_i a_{ij}\,\hat{e}_i$, es decir, la columna $j$ de $\mathbb{A}$; por tanto,
$$
\dot{\hat{e}}_j = \mathbb{A}\,\hat{e}_j = \vec{\omega} \wedge \hat{e}_j
\qquad (j = 1, 2, 3) .
$$
Sustituyendo en la expresión de $\vec{v}_P - \vec{v}_\Omega$ y usando la distributividad del producto vectorial se obtiene
$$
\vec{v}_P - \vec{v}_\Omega = \vec{\omega} \wedge \big( \xi_P\,\hat{e}_1 + \eta_P\,\hat{e}_2 + \zeta_P\,\hat{e}_3 \big) = \vec{\omega} \wedge (P - \Omega) ,
$$
que es la tesis. El vector $\vec{\omega}$ se ha construido a partir de la base unida solamente, por tanto no depende del punto $\Omega$.
:::
::::

::::teorema{#unicita-omega titolo="Unicidad de la velocidad angular"}
Que se dé el estado de movimiento de un cuerpo rígido cuyos puntos no son todos colineales. Si por cada punto $P$ del cuerpo
$$
\vec{v}_P = \vec{v}_\Omega + \vec{\omega} \wedge (P - \Omega)
\qquad \text{y} \qquad
\vec{v}_P = \vec{v}_\Omega + \vec{\omega}\,' \wedge (P - \Omega)
$$
Espera, entonces $\vec{\omega} = \vec{\omega}\,'$. La velocidad angular es, por tanto, una cantidad del estado de movimiento, y no depende del marco adjunto utilizado para introducirlo.

:::dimostrazione
Al restar las dos igualdades se obtiene $(\vec{\omega} - \vec{\omega}\,') \wedge (P - \Omega) = \vec{0}$ por cada punto $P$ del cuerpo. Los puntos del cuerpo no son todos colineales, por tanto entre los vectores $P - \Omega$ hay dos que son linealmente independientes. El vector $\vec{\omega} - \vec{\omega}\,'$ es entonces paralelo a dos direcciones independientes, y esto sucede solo para el vector cero, por tanto, $\vec{\omega} = \vec{\omega}\,'$.
:::
::::

## El campo de aceleración

::::teorema{#campo-accelerazioni titolo="Aceleración de los puntos de un sólido rígido"}
Sea $\Omega$ y $P$ dos puntos de un cuerpo rígido con velocidad angular $\vec{\omega}$. Entonces
$$
\vec{a}_P = \vec{a}_\Omega + \dot{\vec{\omega}} \wedge (P - \Omega) + \vec{\omega} \wedge \big( \vec{\omega} \wedge (P - \Omega) \big) .
$$
El campo de aceleración está determinado por $\vec{a}_\Omega$, por $\vec{\omega}$ y por su derivada $\dot{\vec{\omega}}$, llamada **aceleración angular**. La fórmula es necesaria cada vez que las ecuaciones de dinámica se escriben para un punto distinto del centro de masa, por ejemplo, el punto de contacto de un disco rodante.

:::dimostrazione
Se diferencia la fórmula fundamental con respecto al tiempo. El primer término da $\vec{a}_\Omega$ y el segundo, por la regla para diferenciar un producto vectorial, da
$$
\dot{\vec{\omega}} \wedge (P - \Omega) + \vec{\omega} \wedge \frac{d}{dt}\,(P - \Omega) .
$$
La derivada de $P - \Omega$ es $\vec{v}_P - \vec{v}_\Omega$, que por la fórmula fundamental es igual a $\vec{\omega} \wedge (P - \Omega)$. Sustituyendo uno obtiene la tesis.
:::
::::

:::osservazione{#accelerazioni-nel-piano titolo="El caso plano"}
En un movimiento de plano se tiene $\vec{\omega} = \dot{\vartheta}\,\hat{k}$ y el vector $P - \Omega$ pertenece al plano $Oxy$, por tanto es ortogonal a $\vec{\omega}$. En la identidad del producto triple vectorial el término $\vec{\omega} \cdot (P - \Omega)$ se anula, por tanto
$$
\vec{\omega} \wedge \big( \vec{\omega} \wedge (P - \Omega) \big) = -\,\dot{\vartheta}^{\,2}\,(P - \Omega)
$$
y la fórmula de aceleración se convierte en
$$
\vec{a}_P = \vec{a}_\Omega + \ddot{\vartheta}\,\hat{k} \wedge (P - \Omega) - \dot{\vartheta}^{\,2}\,(P - \Omega) .
$$
El segundo término es ortogonal a $P - \Omega$ y el tercero se dirige desde $P$ hacia $\Omega$, por tanto, se reconoce el término tangencial y el término centrípeto del movimiento circular de $P$ respecto a $\Omega$, tratado en el tema sobre la cinemática del punto.
:::

## Invariante cinemático y teorema de Mozzi

:::definizione{#invariante-cinematico titolo="Invariante cinemático"}
El **invariante cinemático** de un movimiento instantáneo rígido es el número
$$
I = \vec{\omega} \cdot \vec{v}_P ,
$$
que no depende del punto $P$ del cuerpo. En efecto, para dos puntos $P$ y $\Omega$ del cuerpo
$$
\vec{\omega} \cdot \vec{v}_P = \vec{\omega} \cdot \vec{v}_\Omega + \vec{\omega} \cdot \big( \vec{\omega} \wedge (P - \Omega) \big) = \vec{\omega} \cdot \vec{v}_\Omega ,
$$
porque un producto triple escalar con dos factores iguales se anula. La invariante mide la componente de la velocidad a lo largo del eje de rotación, por tanto, indica si el cuerpo, además de girar, avanza a lo largo de $\vec{\omega}$.
:::

::::teorema{#teorema-di-mozzi titolo="Teorema de Mozzi"}
Sea dado un estado rígido de movimiento con $\vec{\omega} \neq \vec{0}$ y sea $\Omega$ un punto del cuerpo. Entonces los puntos cuya velocidad es paralela a $\vec{\omega}$ forman una línea paralela a $\vec{\omega}$, llamada **eje Mozzi**, que pasa que pasa por el punto
$$
P^* = \Omega + \frac{\vec{\omega} \wedge \vec{v}_\Omega}{|\vec{\omega}|^2} ,
$$
y la velocidad común de sus puntos es
$$
\vec{v}_{\min} = \frac{I}{|\vec{\omega}|^2}\;\vec{\omega} .
$$
Para cada otro punto $P$, uno tiene $\vec{v}_P = \vec{v}_{\min} + \vec{\omega} \wedge (P - P^*)$, con los dos términos ortogonales, por tanto, $|\vec{v}_P| \ge |\vec{v}_{\min}|$. El estado de movimiento más general de un cuerpo rígido es, por tanto, la suma de una traslación a lo largo de un eje y de una rotación alrededor del mismo eje, es decir, un estado de movimiento helicoidal; el número $p = \dfrac{I}{|\vec{\omega}|^2}$ es el **paso** de la hélice e igual al avance por radianes de rotación.

::struttura{linee="-0.4,0 3.6,0" tratteggi="0,1 0.18,1.01 0.34,0.86 0.46,0.59 0.55,0.22 0.59,-0.18 0.59,-0.55 0.55,-0.84 0.5,-1 0.45,-1.01 0.41,-0.86 0.41,-0.59 0.45,-0.22 0.54,0.18 0.66,0.55 0.82,0.84 1,1 1.18,1.01 1.34,0.86 1.46,0.59 1.55,0.22 1.59,-0.18 1.59,-0.55 1.55,-0.84 1.5,-1 1.45,-1.01 1.41,-0.86 1.41,-0.59 1.45,-0.22 1.54,0.18 1.66,0.55 1.82,0.84 2,1" punti="0.3,0,P*,centro" frecce="0.3,0,1,0,v_min;2.2,0,3.1,0,ω" etichette="3,-0.4,eje de Mozzi;2.15,1.2,P" riferimento=0 titolo="Eje Mozzi: sus puntos tienen una velocidad $\vec{v}_{\min}$ paralela a $\vec{\omega}$, mientras que un punto $P$ fuera del eje describe una hélice"}

:::dimostrazione
Uno busca los puntos $P$ para los cuales $\vec{v}_P = \lambda\,\vec{\omega}$ para algún número $\lambda$. Uno de ellos es el $P^*$. De la fórmula fundamental y de la identidad del producto triple del vector
$$
\begin{aligned}
\vec{v}_{P^*} &= \vec{v}_\Omega + \vec{\omega} \wedge \frac{\vec{\omega} \wedge \vec{v}_\Omega}{|\vec{\omega}|^2} \\[6pt]
&= \vec{v}_\Omega + \frac{(\vec{\omega} \cdot \vec{v}_\Omega)\,\vec{\omega} - (\vec{\omega} \cdot \vec{\omega})\,\vec{v}_\Omega}{|\vec{\omega}|^2} \\[6pt]
&= \frac{I}{|\vec{\omega}|^2}\;\vec{\omega} ,
\end{aligned}
$$
por tanto, la velocidad de $P^*$ es paralela a $\vec{\omega}$ e igual a $\vec{v}_{\min}$. Si entonces $P = P^* + t\,\vec{\omega}$, uno tiene $\vec{\omega} \wedge (P - P^*) = \vec{0}$ y $\vec{v}_P = \vec{v}_{P^*}$, por tanto toda la recta que pasa por $P^*$ paralela a $\vec{\omega}$ tiene la misma velocidad.

Queda por descartar la existencia de otros puntos. Sea $\vec{v}_P$ paralelo al $\vec{\omega}$ y se establece $\vec{d} = P - P^*$. A partir de la fórmula fundamental $\vec{v}_P = \vec{v}_{\min} + \vec{\omega} \wedge \vec{d}$, y el vector $\vec{\omega} \wedge \vec{d}$ es ortogonal a $\vec{\omega}$. Dado que $\vec{v}_P$ y $\vec{v}_{\min}$ son ambos paralelos a $\vec{\omega}$, su diferencia $\vec{\omega} \wedge \vec{d}$ es paralela a $\vec{\omega}$ y ortogonal a $\vec{\omega}$, por tanto, se anula; entonces $\vec{d}$ es paralelo a $\vec{\omega}$ y $P$ se encuentra en la línea encontrada. La desigualdad $|\vec{v}_P| \ge |\vec{v}_{\min}|$ se deriva del teorema de Pitágoras aplicado a los dos términos ortogonales $\vec{v}_{\min}$ y $\vec{\omega} \wedge (P - P^*)$.
:::
::::

:::osservazione{#atti-di-moto-notevoli titolo="Clasificación de los estados de movimiento"}
El teorema de Mozzi, leído junto con el valor de la invariante, da los tres casos posibles para el estado de movimiento de un cuerpo rígido en un instante dado.

- $\vec{\omega} = \vec{0}$. Todos los puntos tienen la misma velocidad $\vec{v}_\Omega$ y el movimiento instantáneo es **de traslación**. El eje Mozzi no está definido.
- $\vec{\omega} \neq \vec{0}$ y $I = 0$: uno tiene $\vec{v}_{\min} = \vec{0}$, por tanto los puntos del eje Mozzi están en reposo y el estado de movimiento es **rotacional**. El eje se denomina entonces eje de rotación instantánea, y para cada punto $\vec{v}_P = \vec{\omega} \wedge (P - P^*)$.
- $\vec{\omega} \neq \vec{0}$ y $I \neq 0$: el estado de movimiento es **helicoidal**, con paso $p = \dfrac{I}{|\vec{\omega}|^2}$ y sin punto de reposo.

En un cuerpo rígido con un punto fijo $\Omega$ la velocidad de $\Omega$ es cero, por tanto, $I = 0$ y el estado de movimiento es rotacional en cada instante, y el eje de rotación instantánea pasa que pasa por el punto fijo. Este es el caso de los movimientos estudiados en el tema sobre la dinámica del cuerpo rígido con las ecuaciones de Euler.
:::

## Movimiento plano de un sólido rígido y centro instantáneo de rotación

:::definizione{#moto-rigido-piano titolo="Movimiento rígido plano"}
Un movimiento rígido es **plano** si existe un plano fijo, que se toma como $Oxy$, tal que cada punto del cuerpo se mueve en un plano paralelo a él. En un movimiento plano las velocidades son paralelas a $Oxy$ y la velocidad angular es ortogonal al plano:
$$
\vec{\omega} = \dot{\vartheta}\,\hat{k} ,
$$
donde $\vartheta$ es el ángulo entre una línea unida al cuerpo y el eje $x$, positivo en sentido antihorario. La invariante cinemática es entonces $I = \vec{\omega} \cdot \vec{v}_P = 0$, porque $\vec{\omega}$ es ortogonal a todas las velocidades; por tanto, un estado plano rígido de movimiento es translacional o rotacional. El movimiento del plano es el caso de los ejercicios de examen con barras, discos y placas en el plano vertical, y todo se reduce al estudio de la función $\vartheta(t)$ y del movimiento de un punto.
:::

::::teorema{#centro-di-istantanea-rotazione titolo="Centro instantáneo de rotación"}
Se debe dar un estado de movimiento rígido plano con $\dot{\vartheta} \neq 0$ y se debe permitir que $\Omega$ sea un punto del cuerpo. Entonces existe un y solo un punto $C$ del plano del movimiento con velocidad cero, llamado **centro instantáneo de rotación**, dado por
$$
C = \Omega + \frac{\hat{k} \wedge \vec{v}_\Omega}{\dot{\vartheta}} ,
$$
y por cada punto $P$ del cuerpo
$$
\vec{v}_P = \dot{\vartheta}\,\hat{k} \wedge (P - C) .
$$
En particular $\vec{v}_P$ es ortogonal al segmento $CP$ y tiene una magnitud $|\dot{\vartheta}|\,|P - C|$. El centro de rotación instantáneo reduce por tanto, el cálculo de las velocidades a la de un movimiento circular, porque, una vez que se ha encontrado $C$, se obtiene cada velocidad como el producto de $|\dot{\vartheta}|$ por la distancia desde $C$, con dirección ortogonal al segmento de unión. La punta $C$ pertenece al plano unido al cuerpo y puede caer fuera del cuerpo material.

:::dimostrazione
El centro de rotación instantáneo es la intersección del eje Mozzi con el plano del movimiento, porque el invariante se anula y el eje es ortogonal a $Oxy$; sin embargo, se obtiene directamente. Se busca $C$ con $\vec{v}_C = \vec{0}$ y los conjuntos $\vec{d} = C - \Omega$, un vector del plano $Oxy$. La fórmula fundamental da
$$
\vec{0} = \vec{v}_\Omega + \dot{\vartheta}\,\hat{k} \wedge \vec{d} .
$$
Uno multiplica a la izquierda por $\hat{k}$ en el sentido del producto vectorial y usa la identidad del producto triple vectorial con $\hat{k} \cdot \vec{d} = 0$:
$$
\hat{k} \wedge (\hat{k} \wedge \vec{d}) = (\hat{k} \cdot \vec{d})\,\hat{k} - (\hat{k} \cdot \hat{k})\,\vec{d} = -\,\vec{d} .
$$
Se tiene $\vec{0} = \hat{k} \wedge \vec{v}_\Omega - \dot{\vartheta}\,\vec{d}$, y dado que $\dot{\vartheta} \neq 0$ se obtiene $\vec{d} = \dfrac{\hat{k} \wedge \vec{v}_\Omega}{\dot{\vartheta}}$, que es la expresión anunciada. El punto así determinado es único, porque $\vec{d}$ es la única solución de la ecuación. Finalmente, escribiendo la fórmula fundamental con el polo $C$ y $\vec{v}_C = \vec{0}$ se obtiene $\vec{v}_P = \dot{\vartheta}\,\hat{k} \wedge (P - C)$.
:::
::::

:::osservazione{#costruzione-del-centro titolo="Construcción del centro instantáneo de rotación"}
De la relación $\vec{v}_P = \dot{\vartheta}\,\hat{k} \wedge (P - C)$ se deduce que $C$ pertenece a la recta que pasa por $P$ ortogonal a $\vec{v}_P$. Conociendo las direcciones de las velocidades de dos puntos $A$ y $B$, el centro es por tanto, la intersección de la línea a través $A$ ortogonal a $\vec{v}_A$ con la línea a través $B$ ortogonal a $\vec{v}_B$. En los problemas se leen las direcciones de las restricciones: un punto en una guía tiene velocidad paralela a la guía, un punto articulado al suelo está en reposo y coincide con el centro, un cuerpo que rueda sin deslizarse en una guía fija tiene el centro en el punto de contacto.

Las dos líneas ortogonales a las velocidades también pueden resultar paralelas y distintas. En ese caso las velocidades de $A$ y de $B$ son paralelas entre sí, y por equiproyectividad son iguales, por tanto, $\dot{\vartheta} = 0$ y el estado de movimiento es traslacional; en este caso se dice que el centro instantáneo de rotación está en el infinito, en la dirección ortogonal a las velocidades.

::struttura{nodi="A,0,0;B,4.5,1.6" aste="A-B" punti="0,0;4.5,1.6;2.2,-2.2,C,centro" frecce="0,0,1.2,1.2,v_A;4.5,1.6,6.57,0.35,v_B" tratteggi="0,0 2.2,-2.2;4.5,1.6 2.2,-2.2" titolo="El centro $C$ es la intersección de las líneas ortogonales a $\vec{v}_A$ y a $\vec{v}_B$"}
:::

:::esempio{#esempio-guide-ortogonali titolo="Barra con los extremos en dos guías ortogonales"}
Una barra $AB$ de longitud $\ell$ tiene el punto final $A$ en una guía horizontal y el punto final $B$ en una guía vertical, y forma el ángulo $\vartheta$ con la horizontal. Entonces
$$
A - O = \ell\cos\vartheta\;\hat{\imath} ,
\qquad
B - O = \ell\sin\vartheta\;\hat{\jmath} ,
$$
$\vec{v}_A = -\,\ell\dot{\vartheta}\sin\vartheta\;\hat{\imath}$ y $\vec{v}_B = \ell\dot{\vartheta}\cos\vartheta\;\hat{\jmath}$. La velocidad de $A$ es horizontal y la de $B$ es vertical, por tanto, el centro instantáneo de rotación es la intersección de la línea vertical a través de $A$ con la línea horizontal a través de $B$:
$$
C - O = \ell\cos\vartheta\;\hat{\imath} + \ell\sin\vartheta\;\hat{\jmath} .
$$
La distancia $|A - C| = \ell\sin\vartheta$ multiplicada por $|\dot{\vartheta}|$ devuelve $|\vec{v}_A|$, como debe ser. La barra pertenece al plano unido en el que $C$ es el cuarto vértice del rectángulo $OACB$, y la velocidad angular de la barra es $\vec{\omega} = -\,\dot{\vartheta}\,\hat{k}$, porque cuando $\vartheta$ aumenta el punto extremo $B$ se eleva y la barra gira en sentido horario.

::struttura{nodi="A,2.6,0;B,0,1.5" aste="A-B" linee="-0.3,0 3.4,0;0,-0.3 0,2.3" punti="2.6,0;0,1.5;2.6,1.5,C,centro" frecce="2.6,0,1.7,0,v_A;0,1.5,0,2.1,v_B" tratteggi="2.6,0 2.6,1.5;0,1.5 2.6,1.5" etichette="2.15,0.22,ϑ" riferimento=0 titolo="La barra entre dos guías ortogonales: el centro $C$ cierra el rectángulo $OACB$"}
:::

## Centroides fija y móvil

:::definizione{#base-e-rulletta titolo="Centroides fija y móvil"}
En un movimiento rígido plano con $\dot{\vartheta} \neq 0$ el centro de rotación instantáneo cambia de instante a instante. La curva que describe $C$ en el plano fijo se llama **centroide fija** o base. La curva que describe $C$ en el plano solidario con el cuerpo se llama **centroide móvil** o ruleta. El centrodo fijo se obtiene escribiendo las coordenadas $x_C$, $y_C$ como funciones del parámetro que localiza la configuración y eliminando el parámetro; el centrodo móvil se obtiene calculando las coordenadas $\xi_C$, $\eta_C$ de $C$ en el marco adjunto y eliminando el mismo parámetro.
:::

:::richiamo{titolo="Composición de las velocidades"}
Dado un marco en movimiento, la velocidad absoluta de un punto es la suma de la velocidad de arrastre y la velocidad relativa:
$$
\vec{v}_a = \vec{v}_\tau + \vec{v}_r .
$$
Ver el tema sobre la cinemática del punto y los movimientos relativos.
:::

::::teorema{#rotolamento-rulletta titolo="La centroide móvil rueda sin deslizar sobre la centroide fija"}
En un movimiento rígido plano con $\dot{\vartheta} \neq 0$, el centrodo fijo y el centrodo móvil son tangentes en el punto $C$, y el movimiento del cuerpo se obtiene haciendo rodar el centrodo móvil sin deslizarse sobre el centrodo fijo.

:::dimostrazione
Considerar el punto geométrico $C(t)$. Como punto del centrodo fijo tiene una velocidad $\vec{u}_b = \dfrac{dC}{dt}$, calculada en el cuadro fijo. Como punto del centrodo móvil tiene una velocidad $\vec{u}_r$ con respecto al bastidor unido. El teorema sobre la composición de las velocidades, aplicado al punto geométrico $C$, da
$$
\vec{u}_b = \vec{v}_\tau + \vec{u}_r ,
$$
donde $\vec{v}_\tau$ es la velocidad del punto del cuerpo que en ese instante ocupa la posición $C$. Ese punto es el centro instantáneo de rotación, por tanto, $\vec{v}_\tau = \vec{0}$ y $\vec{u}_b = \vec{u}_r$. Las dos curvas tienen por tanto, el mismo vector tangente en el punto común $C$, por tanto son tangentes, y las longitudes de arco recorridas en el mismo intervalo de tiempo son iguales, porque las magnitudes de las dos velocidades coinciden en cada instante. El contacto entre el centrodo móvil y el centrodo fijo tiene lugar entonces sin resbalar.
:::
::::

:::esempio{#esempio-base-rulletta titolo="Centroides fija y móvil de una barra entre dos guías ortogonales"}
Para la barra cuyos extremos se encuentran sobre las dos guías perpendiculares se ha obtenido $C - O = \ell\cos\vartheta\;\hat{\imath} + \ell\sin\vartheta\;\hat{\jmath}$, de donde $x_C^2 + y_C^2 = \ell^2$. Por tanto, la **centroide fija** es la circunferencia de centro $O$ y radio $\ell$.

Para el centrodo móvil se toma el cuadro unido con origen en $A$ y el primer vector unitario $\hat{e}_1 = \dfrac{B-A}{\ell}$, es decir, $\hat{e}_1 = -\cos\vartheta\;\hat{\imath} + \sin\vartheta\;\hat{\jmath}$ y $\hat{e}_2 = -\sin\vartheta\;\hat{\imath} - \cos\vartheta\;\hat{\jmath}$. Desde $C - A = \ell\sin\vartheta\;\hat{\jmath}$ uno obtiene
$$
\xi_C = (C-A) \cdot \hat{e}_1 = \ell\sin^2\vartheta ,
\qquad
\eta_C = (C-A) \cdot \hat{e}_2 = -\,\ell\sin\vartheta\cos\vartheta .
$$
$\xi_C^2 + \eta_C^2 = \ell^2\sin^2\vartheta = \ell\,\xi_C$, es decir,
$$
\left( \xi_C - \frac{\ell}{2} \right)^{2} + \eta_C^{2} = \frac{\ell^2}{4} .
$$
Por tanto, la **centroide móvil** es la circunferencia de diámetro $\ell$ cuyo centro es el punto medio de la barra. El movimiento de la barra se obtiene de este modo haciendo rodar un círculo de radio $\dfrac{\ell}{2}$ dentro de un círculo de radio $\ell$.

::struttura{nodi="A,2.6,0;B,0,1.5" aste="A-B" linee="-0.4,0 3.3,0;0,-0.4 0,3.3;2.8,0.75 2.75,1.14 2.6,1.5 2.36,1.81 2.05,2.05 1.69,2.2 1.3,2.25 0.91,2.2 0.55,2.05 0.24,1.81 0,1.5 -0.15,1.14 -0.2,0.75 -0.15,0.36 0,0 0.24,-0.31 0.55,-0.55 0.91,-0.7 1.3,-0.75 1.69,-0.7 2.05,-0.55 2.36,-0.31 2.6,0 2.75,0.36 2.8,0.75" tratteggi="2.97,-0.42 2.99,-0.18 3,0.05 2.99,0.29 2.95,0.52 2.9,0.75 2.84,0.98 2.75,1.2 2.65,1.41 2.53,1.61 2.4,1.81 2.25,1.99 2.08,2.16 1.91,2.31 1.72,2.46 1.52,2.58 1.32,2.7 1.1,2.79 0.88,2.87 0.65,2.93 0.42,2.97 0.18,2.99 -0.05,3 -0.29,2.99 -0.52,2.95" punti="2.6,1.5,C,centro;1.3,0.75,M;0,0,O" etichette="0.35,3.2,centroide fija;1.2,-1.1,centroide móvil" riferimento=0 titolo="Centroide fija de radio $\ell$ y centroide móvil de radio $\dfrac{\ell}{2}$, tangentes en el centro $C$"}
:::

## Rodadura sin deslizamiento

:::definizione{#rotolamento-senza-strisciamento titolo="Rodadura sin deslizamiento"}
Dos sólidos rígidos en contacto en un punto $C$ **ruedan sin deslizar** si, en cada instante, el punto del primer cuerpo y el del segundo que ocupan la posición $C$ tienen la misma velocidad:
$$
\vec{v}_C^{\,(1)} = \vec{v}_C^{\,(2)} .
$$
La condición se refiere a las velocidades de los dos puntos de material que ocupan la posición $C$ en el instante considerado, mientras que el punto de contacto geométrico en general se mueve. Cuando el segundo cuerpo está fijo, la condición se convierte en $\vec{v}_C^{\,(1)} = \vec{0}$, por tanto, $C$ es el centro instantáneo de rotación del primer cuerpo.
:::

:::teorema{#disco-su-guida-rettilinea titolo="Disco que rueda sobre una guía recta fija"}
Un disco de radio $R$ y centro $G$ rueda sin deslizarse sobre una guía horizontal fija, con $G - O = s\,\hat{\imath} + R\,\hat{\jmath}$. Entonces
$$
\vec{\omega} = -\,\frac{\dot{s}}{R}\;\hat{k} ,
$$
y la velocidad del punto $T$ diametralmente opuesto al contacto es $\vec{v}_T = 2\dot{s}\;\hat{\imath}$. La primera igualdad se deriva de la condición $\vec{v}_C = \vec{0}$ escrita por medio de la fórmula fundamental. $\vec{\omega} = \omega\,\hat{k}$ y $C - G = -R\,\hat{\jmath}$, uno tiene que
$$
\vec{v}_C = \dot{s}\,\hat{\imath} + \omega\,\hat{k} \wedge (-R\,\hat{\jmath}) = (\dot{s} + \omega R)\,\hat{\imath} ,
$$
que se anula si y solo si $\omega = -\dfrac{\dot{s}}{R}$. El signo menos dice que un disco que avanza hacia la derecha gira en sentido horario. La velocidad de $T$ se obtiene a partir de la misma fórmula con $T - G = R\,\hat{\jmath}$, e iguala el doble que el centro porque $T$ está dos veces más lejos de $C$ que $G$. La condición $\dot{s} = -\omega R$ se integra en $s = -R\vartheta + \text{constante}$, con $\vec{\omega} = \dot{\vartheta}\,\hat{k}$, por tanto, la restricción de rodar puro en una guía recta es holonómica y el disco tiene un único grado de libertad.

::struttura{cerchi="2,1,1" linee="-0.3,0 4.6,0" punti="2,1,G,baricentro;2,0,C,centro;2,2,T" frecce="2,1,2.9,1,v_G;2,2,3.8,2,v_T" coppie="1.4 0.5,-1,ω" titolo="Disco que rueda sin deslizamiento: $\vec{v}_C = \vec{0}$, $|\vec{v}_T| = 2\,|\vec{v}_G|$"}
:::

:::attenzione
El punto de contacto de un disco que rueda sin resbalar tiene velocidad cero, mientras que su aceleración no es cero. Para el disco que rueda en la guía horizontal, con $\vec{a}_G = \ddot{s}\,\hat{\imath}$ y $\dot{\vec{\omega}} = -\dfrac{\ddot{s}}{R}\,\hat{k}$, la fórmula de aceleración da
$$
\vec{a}_C = \ddot{s}\,\hat{\imath} - \frac{\ddot{s}}{R}\,\hat{k} \wedge (-R\,\hat{\jmath}) - \frac{\dot{s}^{\,2}}{R^2}\,(-R\,\hat{\jmath}) = \frac{\dot{s}^{\,2}}{R}\;\hat{\jmath} ,
$$
dirigida desde $C$ hacia el centro $G$. Un disco que avanza con velocidad constante tiene por tanto aceleración cero en el centro y aceleración $\dfrac{\dot{s}^{\,2}}{R}$ en el punto de contacto.
:::

## Ángulos de Euler y fórmulas de Poisson

:::definizione{#angoli-di-eulero titolo="Ángulos de Euler"}
Se debe dar un cuerpo rígido con un punto $\Omega$ fijo, y tomar el bastidor $(\Omega; x, y, z)$ fijo y el bastidor $(\Omega; \xi, \eta, \zeta)$ unido con vectores $\hat{e}_1$, $\hat{e}_2$, $\hat{e}_3$ unitarios. Si $\hat{e}_3 \neq \pm\hat{k}$, los dos planos $xy$ y $\xi\eta$ se cruzan en una línea llamada la **línea de nodos**, con vector unitario
$$
\hat{N} = \frac{\hat{k} \wedge \hat{e}_3}{|\hat{k} \wedge \hat{e}_3|} .
$$
Los **ángulos de Euler** son los siguientes tres ángulos.

- La **precesión** $\psi$, el ángulo entre $\hat{\imath}$ y $\hat{N}$, medido en el plano $xy$ alrededor de $\hat{k}$.
- La **nutación** $\vartheta$, el ángulo entre $\hat{k}$ y $\hat{e}_3$, medía respecto a $\hat{N}$.
- La **rotación propia** $\varphi$ es el ángulo entre $\hat{N}$ y $\hat{e}_1$, medido en el plano $\xi\eta$ alrededor de $\hat{e}_3$.

Los tres ángulos localizan la orientación del cuerpo, y son por tanto tres coordenadas de Lagrange para un cuerpo rígido con un punto fijo; la configuración se alcanza desde la posición inicial por la rotación de $\psi$ respecto a $\hat{k}$, luego la de $\vartheta$ alrededor de la línea de nodos, luego la de $\varphi$ respecto a $\hat{e}_3$.

::struttura{linee="0,0 3.2,0;0,0 0,2.8;0,0 -1.5,-1.1;0,0 1.1,2.3;0,0 2.6,-0.8" tratteggi="-1.5,-1.1 2.6,-0.8" punti="0,0,Ω" etichette="3.3,0.1,x;-1.9,-1.3,y;0.1,2.9,z;1.15,2.45,ζ;2.75,-0.85,N;0.45,0.5,ϑ;1.3,-0.35,ψ" riferimento=0 titolo="Línea de nodos $\hat{N}$, nutación $\vartheta$ entre $z$ y $\zeta$, precesión $\psi$ entre $x$ y $\hat{N}$"}
:::

:::teorema{#formule-di-poisson titolo="Las fórmulas de Poisson"}
Sean $\hat{e}_1$, $\hat{e}_2$, $\hat{e}_3$ los vectores unitarios de un bastidor unido a un cuerpo rígido con velocidad angular $\vec{\omega}$. Entonces
$$
\dot{\hat{e}}_i = \vec{\omega} \wedge \hat{e}_i
\qquad (i = 1, 2, 3) .
$$
Las fórmulas se derivan de la fórmula fundamental aplicada a los puntos $P_i = \Omega + \hat{e}_i$, que son puntos del cuerpo. Por un lado $\vec{v}_{P_i} = \vec{v}_\Omega + \vec{\omega} \wedge \hat{e}_i$, por otro lado $\vec{v}_{P_i} = \dfrac{d}{dt}\,(\Omega + \hat{e}_i) = \vec{v}_\Omega + \dot{\hat{e}}_i$; comparando, se obtiene la tesis. Son necesarios cada vez que se diferencia un vector unido al cuerpo, por ejemplo, el eje de un giroscopio o el vector unitario de una barra, y son el paso clave en el cálculo de la velocidad angular desde los ángulos de Euler.
:::

:::teorema{#omega-con-gli-angoli-di-eulero titolo="Velocidad angular en términos de los ángulos de Euler"}
Para un cuerpo rígido con un punto fijo, la velocidad angular se resuelve a lo largo de los tres ejes de las tres rotaciones que definen los ángulos de Euler:
$$
\vec{\omega} = \dot{\psi}\,\hat{k} + \dot{\vartheta}\,\hat{N} + \dot{\varphi}\,\hat{e}_3 .
$$
Sus componentes en la base adjunta son
$$
\begin{aligned}
\omega_\xi &= \dot{\psi}\sin\vartheta\sin\varphi + \dot{\vartheta}\cos\varphi , \\[4pt]
\omega_\eta &= \dot{\psi}\sin\vartheta\cos\varphi - \dot{\vartheta}\sin\varphi , \\[4pt]
\omega_\zeta &= \dot{\psi}\cos\vartheta + \dot{\varphi} ,
\end{aligned}
$$
y la magnitud es igual
$$
|\vec{\omega}|^2 = \dot{\psi}^{\,2} + \dot{\vartheta}^{\,2} + \dot{\varphi}^{\,2} + 2\,\dot{\psi}\dot{\varphi}\cos\vartheta .
$$
La primera igualdad se obtiene aplicando las fórmulas de Poisson a la composición de las tres rotaciones; los componentes siguen proyectando $\hat{k}$ y $\hat{N}$ sobre la base adjunta. Estas expresiones son necesarias para escribir la energía cinética de un cuerpo rígido con un punto fijo en coordenadas de Lagrange, como se ve en el tema de las ecuaciones de Lagrange.
:::

:::osservazione{#precessioni titolo="Precesiones regulares"}
Un movimiento rígido con un punto fijo se denomina **precesión** si el ángulo de nutación $\vartheta$ permanece constante, es decir, si el eje $\zeta$ unido al cuerpo forma un ángulo constante con el eje fijo $z$; la precesión es **regular** si $\dot{\psi}$ y $\dot{\varphi}$ también son constantes. En una precesión regular $\dot{\vartheta} = 0$, por tanto
$$
\vec{\omega} = \dot{\psi}\,\hat{k} + \dot{\varphi}\,\hat{e}_3 ,
\qquad
|\vec{\omega}| = \sqrt{\dot{\psi}^{\,2} + \dot{\varphi}^{\,2} + 2\,\dot{\psi}\dot{\varphi}\cos\vartheta} ,
$$
y la magnitud de la velocidad angular es constante. El vector $\vec{\omega}$ forma ángulos constantes con $\hat{k}$ y con $\hat{e}_3$, por tanto, el eje de rotación instantánea describe un cono alrededor del eje fijo, llamado el cono fijo, y un cono alrededor del eje unido, llamado el cono móvil; el movimiento se realiza haciendo rodar el cono móvil sin deslizarse sobre el cono fijo. Los ángulos $\alpha$ entre $\vec{\omega}$ y $\hat{k}$ y $\beta$ entre $\vec{\omega}$ y $\hat{e}_3$ satisfacen $\alpha + \beta = \vartheta$ cuando $\vec{\omega}$ se encuentra entre los dos ejes, y se calculan mediante
$$
\cos\alpha = \frac{\dot{\psi} + \dot{\varphi}\cos\vartheta}{|\vec{\omega}|} ,
\qquad
\cos\beta = \frac{\dot{\psi}\cos\vartheta + \dot{\varphi}}{|\vec{\omega}|} .
$$
:::

## Sistemas de varios sólidos rígidos conectados

:::osservazione{#sistemi-collegati titolo="Sólidos rígidos conectados"}
Un sistema formado por varios cuerpos rígidos tiene una velocidad angular para cada cuerpo, y las conexiones imponen relaciones entre las velocidades angulares y las velocidades de los puntos. Las relaciones que se repiten en los ejercicios son éstas.

- Rótula interna en un punto $A$ común a dos cuerpos: el punto $A$ pertenece tanto al cuerpo $1$ como al cuerpo $2$, por tanto, $\vec{v}_A^{\,(1)} = \vec{v}_A^{\,(2)}$. La fórmula fundamental está escrita para cada cuerpo con el polo $A$.
- Rodillos o manguitos sobre una guía fija: la velocidad del punto constreñido es paralela a la guía.
- Contacto con el rodamiento sin deslizamiento: la velocidad del punto de contacto es la misma para los dos cuerpos; si uno de ellos es fijo, el punto de contacto es el centro instantáneo de rotación del otro.
- Cadena inextensible estirada entre dos cuerpos: los componentes de las velocidades de los dos puntos finales a lo largo de la cadena son iguales.

El procedimiento es siempre el mismo: se eligen los parámetros que localizan la configuración, se escribe la posición de los puntos notables en función de ellos, se diferencian e imponen las conexiones. Las velocidades angulares se obtienen entonces a partir de la fórmula fundamental o, en movimientos planos, del centro instantáneo de rotación de cada cuerpo.
:::

:::esempio{#esempio-disco-asta titolo="Disco con una barra articulada en su centro"}
Un disco de radio $R$ y centro $G$ rueda sin deslizarse sobre una guía horizontal fija, y en el centro $G$ está articulada una barra $GB$ de longitud $\ell$, libre para girar en el plano vertical. Se toman como parámetros la abscisa $s$ de $G$ y el ángulo $\vartheta$ entre la barra y la vertical hacia abajo, por tanto, el sistema tiene dos grados de libertad. Entonces
$$
G - O = s\,\hat{\imath} + R\,\hat{\jmath} ,
\qquad
B - O = (s + \ell\sin\vartheta)\,\hat{\imath} + (R - \ell\cos\vartheta)\,\hat{\jmath} ,
$$
diferenciando uno obtiene
$$
\vec{v}_B = (\dot{s} + \ell\dot{\vartheta}\cos\vartheta)\,\hat{\imath} + \ell\dot{\vartheta}\sin\vartheta\,\hat{\jmath} .
$$
El balanceo sin deslizamiento del disco da $\vec{\omega}_{\text{disco}} = -\dfrac{\dot{s}}{R}\,\hat{k}$, mientras que la barra tiene $\vec{\omega}_{\text{barra}} = \dot{\vartheta}\,\hat{k}$, porque el ángulo entre la barra y el eje $x$ es $\vartheta - \dfrac{\pi}{2}$ y su derivado es $\dot{\vartheta}$. Las dos velocidades angulares son independientes, como debe ser el caso de un sistema con dos grados de libertad.

::struttura{cerchi="2,1.4,1.4" linee="-0.3,0 5,0" aste="G-B" nodi="G,2,1.4,-;B,3.46,0.18" punti="2,1.4,G,baricentro;2,0,C,centro" tratteggi="2,1.4 2,0.25" etichette="2.3,0.75,ϑ" frecce="2,1.4,2.9,1.4,v_G" titolo="Disco que rueda con la barra $GB$ articulada en su centro: dos grados de libertad, $s$ y $\vartheta$"}
:::
