---
titolo: "Vectores aplicados, momentos y sistemas de fuerzas"
sommario: "Momento de un vector aplicado respecto a un polo y a un eje, invariante escalar, reducción de un sistema a su eje central, teorema de Varignon, centro de un sistema de vectores paralelos y cargas distribuidas sobre una barra."
---

## Vectores aplicados y momento respecto a un polo

:::definizione{#vettore-applicato titolo="Vector aplicado y línea de acción"}
Una fuerza que actúa sobre un cuerpo está determinada por una magnitud, una dirección, una orientación y por el punto del cuerpo sobre el que actúa. Por tanto, está representado por un par $(P, \vec{v})$ formado por un punto $P$ de espacio y por un vector $\vec{v}$, y tal par se denomina **vector aplicado**; el punto $P$ es el **punto de aplicación**. La **línea de acción** de $(P, \vec{v})$, para $\vec{v} \neq \vec{0}$, es la línea a través $P$ paralela a $\vec{v}$.

La trama fija es $(O; x, y, z)$ con vectores unitarios $\hat{\imath}$, $\hat{\jmath}$, $\hat{k}$; la posición de un punto $P$ se escribe como una diferencia de puntos, $P - O$. Cuando el problema es plano, se trabaja en el plano $Oxy$, con $x$ apuntando horizontalmente hacia la derecha, $y$ apuntando verticalmente hacia arriba y $z$ saliendo de la página. Un **sistema de vectores aplicados** es un conjunto finito $(P_1, \vec{v}_1), \dots, (P_n, \vec{v}_n)$. Las fuerzas, las reacciones de los vínculos y los momentos elementales de los puntos de un cuerpo son todos sistemas de vectores aplicados, por tanto, los resultados de este capítulo se utilizan en toda la mecánica analítica, desde la estática de los sistemas hasta las ecuaciones cardinales de la dinámica.
:::

:::richiamo{titolo="Producto vectorial y producto mixto"}
El producto $\vec{u} \wedge \vec{w}$ cruzado de dos vectores que forman el ángulo $\varphi$ es ortogonal a ambos, tiene magnitud $|\vec{u}|\,|\vec{w}|\sin\varphi$ y orientación dada por la regla de la derecha; se anula si y solo si los dos vectores son paralelos, satisface $\vec{w} \wedge \vec{u} = -\,\vec{u} \wedge \vec{w}$ y es distributivo con respecto a la adición. El producto triple escalar $\vec{u} \wedge \vec{w} \cdot \vec{t}$ se anula si y solo si los tres vectores son coplanarios, y en particular si dos de ellos son paralelos. La identidad del producto triple vectorial también se mantiene,
$$
\vec{u} \wedge (\vec{w} \wedge \vec{t}) = (\vec{u} \cdot \vec{t})\,\vec{w} - (\vec{u} \cdot \vec{w})\,\vec{t} .
$$
Vea el tema sobre vectores en el espacio en Álgebra lineal.
:::

:::definizione{#momento-polare titolo="Momento respecto a un polo"}
El momento mide la tendencia de un vector aplicado a producir una rotación alrededor de un punto. Sea $(P, \vec{v})$ un vector aplicado y sea $O$ un punto, llamado **polo**. El **momento** de $(P, \vec{v})$ sobre $O$ es el vector
$$
\vec{M}_O = (P - O) \wedge \vec{v} .
$$
Para una fuerza medida en $\mathrm{N}$ y una longitud en $\mathrm{m}$, el momento se mide en $\mathrm{N\,m}$. En el plano $Oxy$ el momento es paralelo a $\hat{k}$, por tanto, se reduce al número $M_O$ definido por $\vec{M}_O = M_O\,\hat{k}$, y del producto vectorial en los componentes se obtiene
$$
M_O = (x_P - x_O)\,v_y - (y_P - y_O)\,v_x .
$$
El número $M_O$ es positivo cuando el vector tiende a producir una rotación en sentido antihorario alrededor de $O$. Para $P - O = a\,(2\hat{\imath} + \hat{\jmath})$ y $\vec{v} = v\,(\hat{\imath} - \hat{\jmath})$ se obtiene $M_O = a v\,[2 \cdot (-1) - 1 \cdot 1] = -3\,a v$, por tanto, la rotación tiende a ser en sentido horario.
:::

::::teorema{#momento-e-braccio titolo="Momento y brazo"}
Sea $(P, \vec{v})$ un vector aplicado con $\vec{v} \neq \vec{0}$ y sea $b$ la distancia del polo $O$ desde la línea de acción, llamada **brazo**. Entonces
$$
|\vec{M}_O| = |\vec{v}|\,b ,
$$
y el momento permanece igual si el punto de aplicación se mueve a otro punto de la línea de acción. En particular, $\vec{M}_O = \vec{0}$ si y solo si la línea de acción pasa a través $O$. El teorema sirve para calcular el momento sin componentes, midiendo el brazo en el dibujo, y reconocer de inmediato los vectores cuyo momento sobre el polo elegido se anula. Para el vector aplicado de la definición de momento uno tiene $|\vec{v}| = v\sqrt{2}$, por tanto
$$
b = \frac{3\,a v}{v\sqrt{2}} = \frac{3\sqrt{2}}{2}\,a .
$$

::struttura{nodi="O,0,0;P,4,2;H,3,3" forze="5.2 0.8,1.2,-1.2,v" tratteggi="2.5,3.5 5.5,0.5;0,0 3,3" etichette="1.2,1.85,b" punti="0,0;4,2;3,3" titolo="El brazo $b$ es la distancia entre el polo $O$ y la recta de acción de $\vec{v}$, medida sobre la perpendicular $OH$"}

:::dimostrazione
Sea $H$ el pie de la perpendicular dibujado desde $O$ hasta la línea de acción, y, por tanto, ese $|H - O| = b$. El vector $P - H$ es paralelo a $\vec{v}$, por tanto, $(P - H) \wedge \vec{v} = \vec{0}$ y por la propiedad distributiva
$$
\vec{M}_O = \big[ (H - O) + (P - H) \big] \wedge \vec{v} = (H - O) \wedge \vec{v} .
$$
Los vectores $H - O$ y $\vec{v}$ son ortogonales, por tanto, la magnitud de su producto vectorial es igual a $b\,|\vec{v}|$. La última expresión depende del punto de aplicación solo a través de la línea de acción, que determina $H$; por tanto, todos los puntos de la línea de acción dan el mismo momento. Finalmente, dado que $|\vec{v}| \neq 0$, el producto $b\,|\vec{v}|$ se anula si y solo si $b = 0$, es decir si y solo si $O$ pertenece a la línea de acción.
:::
::::

## Momento alrededor de un eje

:::definizione{#momento-assiale titolo="Momento axial"}
En problemas con un eje fijo de rotación, solo es de interés la componente del momento a lo largo de ese eje. Sea $r$ una línea orientada, sea $\hat{u}$ su vector unitario y sea $A$ un punto de $r$. El **momento axial** del vector $(P, \vec{v})$ aplicado es respecto a $r$
$$
M_r = \hat{u} \cdot \vec{M}_A = \hat{u} \cdot (P - A) \wedge \vec{v} ,
$$
es decir, la componente a lo largo de $\hat{u}$ del momento calculada alrededor de un punto del eje. El momento axial alrededor del eje $z$ coincide por tanto con el tercer componente de $\vec{M}_O$. Para $P - O = a\,(\hat{\imath} + \hat{\jmath})$ y $\vec{v} = F\,(2\hat{\imath} - \hat{\jmath} + 2\hat{k})$ se obtiene $\vec{M}_O = a F\,(2\hat{\imath} - 2\hat{\jmath} - 3\hat{k})$, por tanto, $M_z = -3\,a F$. El momento axial es la cantidad que aparece en la ecuación de movimiento de un cuerpo rígido con un eje fijo, tratado en el tema sobre dinámica de cuerpo rígido.

::struttura{frecce="0,0,-1.0,-0.72,x;0,0,2,0,y;0,0,0,2,z" punti="-0.7,-0.504,P" tratteggi="0,0 -0.7,-0.504" forze="0.5 -0.504,1.2,0,v" reazioni="0 1.8,0,1.2,M_O" etichette="0.14,-0.32,O" riferimento=0 titolo="El vector $\vec{v} = v\,\hat{\jmath}$ aplicado en $P - O = a\,\hat{\imath}$ tiene un momento $\vec{M}_O = a v\,\hat{k}$, por lo tanto un momento axial $M_z = a v$"}

:::

::::teorema{#momento-assiale-indipendente titolo="Independencia del momento axial del punto del eje"}
El momento axial $M_r$ no depende del punto $A$ elegido en el eje $r$. La definición está por tanto bien planteada, y en los cálculos se toma como polo el punto del eje que hace el cálculo más corto, por ejemplo el pie de la perpendicular dibujado desde $P$.

:::dimostrazione
Sea $A$ y $A'$ dos puntos de $r$. De la descomposición $P - A' = (P - A) + (A - A')$ y de la propiedad distributiva del producto vectorial se deduce que
$$
\vec{M}_{A'} = \vec{M}_A + (A - A') \wedge \vec{v} ,
$$
y tomando el producto escalar con $\hat{u}$ se obtiene
$$
\hat{u} \cdot \vec{M}_{A'} = \hat{u} \cdot \vec{M}_A + \hat{u} \wedge (A - A') \cdot \vec{v} .
$$
El vector $A - A'$ es paralelo a $\hat{u}$, dado que $A$ y $A'$ pertenecen ambos a $r$; por tanto, el producto triple escalar en el lado derecho se anula y los dos momentos axiales coinciden.
:::
::::

:::attenzione
Un momento axial que se anula no da información sobre el momento con respecto a los puntos del eje. Para el vector $(P, \vec{v})$ aplicado con $P - O = a\,(\hat{\imath} + \hat{\jmath} + \hat{k})$ y $\vec{v} = F\,(\hat{\imath} - \hat{\jmath})$ se obtiene $\vec{M}_O = a F\,(\hat{\imath} + \hat{\jmath} - 2\hat{k})$, que difiere del vector cero, mientras que el momento axial alrededor de la recta que pasa por $O$ con el vector $\hat{u} = \dfrac{\hat{\imath} + \hat{\jmath} + \hat{k}}{\sqrt{3}}$ unitario es igual
$$
M_r = \frac{a F\,(1 + 1 - 2)}{\sqrt{3}} = 0 .
$$
El momento axial se anula porque la línea de acción y el eje son coplanarios, dado que $P$ pertenece al eje.
:::

## Resultante, momento resultante e invariante escalar

:::definizione{#risultante-momento-risultante titolo="Resultante y momento resultante"}
Dado el sistema de vectores aplicados $(P_1, \vec{v}_1), \dots, (P_n, \vec{v}_n)$, la **resultante** es la suma de los vectores y el **momento resultante** respecto al polo $O$ es la suma de los momentos:
$$
\vec{R} = \sum_{i=1}^{n} \vec{v}_i ,
\qquad
\vec{M}_O = \sum_{i=1}^{n} (P_i - O) \wedge \vec{v}_i .
$$
La resultante es un vector libre, porque depende solo de los vectores $\vec{v}_i$ y no de los puntos de aplicación; el momento resultante, por otro lado, depende del polo. Estas dos cantidades son las únicas que aparecen en las ecuaciones cardinales de la estática y de la dinámica, por tanto, dos sistemas que tienen los mismos $\vec{R}$ y $\vec{M}_O$ producen los mismos efectos en un cuerpo rígido.
:::

::::teorema{#cambiamento-di-polo titolo="Fórmula del cambio de polo"}
Para cada par de polos $O$ y $O'$ uno tiene
$$
\vec{M}_{O'} = \vec{M}_O + (O - O') \wedge \vec{R} .
$$
Una vez que se conocen $\vec{R}$ y el momento respecto a un polo, el momento respecto a cada uno de los otros polos se obtiene por tanto con un único producto vectorial, sin repetir la suma sobre todos los vectores del sistema. Si es $\vec{R} = \vec{0}$, el momento resultante es el mismo para todos los polos.

:::dimostrazione
Para cada índice $i$ uno tiene $P_i - O' = (P_i - O) + (O - O')$. De la propiedad distributiva del producto vectorial se deduce que
$$
\begin{aligned}
\vec{M}_{O'} &= \sum_{i=1}^{n} \big[ (P_i - O) + (O - O') \big] \wedge \vec{v}_i \\[6pt]
&= \sum_{i=1}^{n} (P_i - O) \wedge \vec{v}_i + (O - O') \wedge \sum_{i=1}^{n} \vec{v}_i \\[6pt]
&= \vec{M}_O + (O - O') \wedge \vec{R} .
\end{aligned}
$$
:::
::::

::::teorema{#invariante-scalare titolo="Invariante escalar"}
El número
$$
I = \vec{R} \cdot \vec{M}_O
$$
No depende del polo $O$ y se llama **invariante escalar** del sistema, o trinomio invariante. La invariante sirve para reconocer de una vez si un sistema puede reducirse a un único vector aplicado, dado que la reducción es posible, cuando $\vec{R} \neq \vec{0}$, si y solo si $I = 0$.

:::dimostrazione
Del cambio de fórmula de polo se deduce que
$$
\vec{R} \cdot \vec{M}_{O'} = \vec{R} \cdot \vec{M}_O + \vec{R} \cdot (O - O') \wedge \vec{R} .
$$
El producto triple escalar en el lado derecho contiene el vector $\vec{R}$ dos veces, por tanto, se anula; por tanto, $\vec{R} \cdot \vec{M}_{O'} = \vec{R} \cdot \vec{M}_O$.
:::
::::

:::osservazione{#invariante-sistemi-piani titolo="Sistemas planos y sistemas de vectores paralelos"}
Si todos los puntos $P_i$ pertenecen al plano $Oxy$ y todos los vectores $\vec{v}_i$ son paralelos a ese plano, entonces $\vec{R}$ es paralelo al plano y $\vec{M}_O$ es paralelo a $\hat{k}$, por tanto, $I = 0$. Lo mismo ocurre para un sistema de vectores todos paralelos a un vector unitario $\hat{u}$: la resultante es paralelo a $\hat{u}$ y cada momento $(P_i - O) \wedge \vec{v}_i$ es ortogonal a $\hat{u}$, por tanto, $\vec{M}_O$ es ortogonal a $\hat{u}$ también y el producto escalar $\vec{R} \cdot \vec{M}_O$ se anula. En ambos casos, si $\vec{R} \neq \vec{0}$, el sistema es equivalente a un único vector aplicado.
:::

## Pares

:::definizione{#coppia titolo="Par de vectores aplicados"}
Un **par** es un sistema formado por dos vectores aplicados $(A, \vec{v})$ y $(B, -\vec{v})$ con $\vec{v} \neq \vec{0}$ y rectas de acción paralelas y distintas. La distancia $d$ entre ambas rectas es el **brazo del par**. El resultado de un par se anula, por tanto, un par tiende a producir una rotación sin producir una traslación. En una estructura o en un sistema mecánico, un par concentrado aplicado se indica por su momento $\mathcal{M}$ solo.
:::

::::teorema{#momento-di-una-coppia titolo="Momento de un par"}
El momento de un par es el mismo en cada polo e igual
$$
\vec{M} = (A - B) \wedge \vec{v} ,
$$
con magnitud $|\vec{v}|\,d$ y dirección ortogonal al plano de las dos líneas de acción. Por tanto, un par está completamente determinada por su momento, y dos pares con el mismo momento son equivalentes, independientemente de sus brazos y magnitudes. En un dibujo, un par está representado por una flecha curva, positiva en sentido antihorario cuando el momento es paralelo a $\hat{k}$ y tiene la misma orientación.

::struttura{nodi="A,0,0;B,2,0" forze="A,0,-1,v;B,0,1,v" coppie="1 0.6,1,ℳ" quote="A,B,d,1.4" tratteggi="0,-1.2 0,1.4;2,-1.2 2,1.4" punti="0,0;2,0" titolo="Pareja con el brazo $d$: el resultado se desvanece y el momento es igual a $|\vec{v}|\,d$ en cada polo"}

:::dimostrazione
La resultante del par es $\vec{v} - \vec{v} = \vec{0}$, por tanto, por el cambio de fórmula de polo el momento resultante es el mismo para cada polo. Se calcula entonces respecto a $B$: el vector aplicado en $B$ tiene un momento cero respecto a $B$, mientras que $(A, \vec{v})$ tiene un momento $(A - B) \wedge \vec{v}$. Por el teorema del momento y del brazo, la magnitud de este momento es el producto de $|\vec{v}|$ por la distancia de $B$ desde la línea de acción de $(A, \vec{v})$, es decir, $|\vec{v}|\,d$. Su dirección es ortogonal a $A - B$ y a $\vec{v}$, por tanto al plano que contiene las dos líneas de acción.
:::
::::

## Sistemas equivalentes, transferencia y reducción

:::definizione{#sistemi-equivalenti titolo="Sistemas equivalentes"}
Dos sistemas de vectores aplicados son **equivalentes** si tienen la misma resultante y el mismo momento resultante respecto a un polo $O$:
$$
\begin{cases}
\vec{R}' = \vec{R} \\[4pt]
\vec{M}'_O = \vec{M}_O
\end{cases}
$$
Un sistema equivalente al sistema vacío, es decir, con $\vec{R} = \vec{0}$ y $\vec{M}_O = \vec{0}$, se dice que está **equilibrado**. Dado que las ecuaciones cardinales contienen las fuerzas solo a través de $\vec{R}$ y $\vec{M}_O$, dos sistemas equivalentes producen en el mismo cuerpo rígido las mismas reacciones de los vínculos y el mismo movimiento; un sistema complicado puede ser reemplazado por un sistema equivalente más simple.
:::

:::teorema{#equivalenza-ogni-polo titolo="Equivalencia respecto a cualquier polo"}
Si dos sistemas tienen el mismo momento resultante y el mismo momento resultante alrededor de un polo $O$, entonces tienen el mismo momento resultante alrededor de cada polo $O'$. Por tanto, la equivalencia puede comprobarse con el polo más conveniente, por ejemplo en el punto de aplicación de uno de los vectores. El resultado sigue aplicando el cambio de fórmula de polo a los dos sistemas y sustituyendo las igualdades $\vec{R}' = \vec{R}$ y $\vec{M}'_O = \vec{M}_O$.
:::

::::teorema{#trasporto titolo="Deslizamiento y transferencia de un vector aplicado"}
Sea $(P, \vec{v})$ un vector aplicado.

- Deslizamiento: para cada punto $P'$ de la línea de acción, el sistema formado por $(P', \vec{v})$ es equivalente al formado por $(P, \vec{v})$.
- Transferencia: para cada punto $Q$, el sistema formado por $(P, \vec{v})$ es equivalente al sistema formado por $(Q, \vec{v})$ y por el par de momentos
$$
\mathcal{\vec{M}}_t = (P - Q) \wedge \vec{v} ,
$$
que es el momento de $(P, \vec{v})$ sobre el punto de llegada $Q$.

La transferencia sirve para llevar todos los vectores de un sistema a un mismo punto, elegido de una vez por todas, y así obtener un sistema equivalente formado por un único vector aplicado y un único par.

::struttura{nodi="Q,0,0;P,2,0" aste="Q-P" forze="P,0,-1.2,v" quote="Q,P,ℓ" titolo="El vector $\vec{v}$ aplicado en $P$"}

::struttura{nodi="Q,0,0;P,2,0" aste="Q-P" forze="Q,0,-1.2,v" coppie="Q,-1,ℳ_t" quote="Q,P,ℓ" titolo="El sistema equivalente en $Q$: el mismo vector y el par de transferencia del momento $-\ell\,|\vec{v}|\,\hat{k}$"}

:::dimostrazione
En ambos casos, la resultante es $\vec{v}$. En el deslizamiento, el momento sobre cada polo permanece igual, por el teorema sobre el momento y el brazo. En la transferencia se comparan los momentos respecto a $Q$: el sistema inicial tiene el momento $(P - Q) \wedge \vec{v}$, mientras que en el sistema final el vector aplicado en $Q$ tiene el momento cero alrededor de $Q$ y el par tiene el momento $\mathcal{\vec{M}}_t = (P - Q) \wedge \vec{v}$ alrededor de cada polo. Los dos sistemas tienen por tanto, la misma resultante y el mismo momento respecto a $Q$, por tanto son equivalentes.
:::
::::

::::teorema{#riduzione titolo="Reducción de un sistema de vectores aplicados"}
Todo sistema de vectores aplicados de resultante $\vec{R}$ y momento resultante $\vec{M}_O$ equivale al sistema formado por un único vector aplicado $(O, \vec{R})$ y un par de momento $\vec{M}_O$. Ocurren cuatro casos.

- $\vec{R} = \vec{0}$ y $\vec{M}_O = \vec{0}$: el sistema está equilibrado.
- $\vec{R} = \vec{0}$ y $\vec{M}_O \neq \vec{0}$: el sistema es equivalente a un par de momentos $\vec{M}_O$.
- $\vec{R} \neq \vec{0}$ y $I = 0$: el sistema es equivalente a un único vector aplicado, con el vector $\vec{R}$, aplicado en un punto del eje central.
- $\vec{R} \neq \vec{0}$ y $I \neq 0$: el sistema es equivalente a un vector aplicado con el vector $\vec{R}$ y a un par cuyo momento es paralelo al $\vec{R}$.

:::dimostrazione
Cada vector $(P_i, \vec{v}_i)$ se transfiere a $O$. Por el teorema de la transferencia se obtiene el sistema formado por los vectores $(O, \vec{v}_i)$ y por los pares del momento $(P_i - O) \wedge \vec{v}_i$. Los vectores aplicados en el mismo punto $O$ suman $(O, \vec{R})$ y los pares suman un par de momentos $\vec{M}_O$, dado que el momento resultante y la resultante son aditivos. Los dos primeros casos se derivan de las definiciones de sistema equilibrado y de par. Los otros dos siguen las propiedades del eje central.
:::
::::

## Eje central

:::definizione{#asse-centrale titolo="Eje central"}
Consideremos un sistema de vectores aplicados con $\vec{R} \neq \vec{0}$. El **eje central** es el conjunto de los puntos $Q$ alrededor de los cuales el momento resultante es paralelo a la resultante:
$$
\vec{M}_Q \wedge \vec{R} = \vec{0} .
$$
El eje central determina los polos sobre los cuales la reducción del sistema es la más simple posible, y en el caso $I = 0$ es la línea de acción del vector único equivalente al sistema.
:::

::::teorema{#equazione-asse-centrale titolo="Ecuación del eje central y momento mínimo"}
Consideremos un sistema con el resultado $\vec{R} \neq \vec{0}$, el momento resultante $\vec{M}_O$ y la invariante $I$. El eje central es la línea paralela a $\vec{R}$ de la ecuación
$$
Q - O = \frac{\vec{R} \wedge \vec{M}_O}{|\vec{R}|^2} + \lambda\,\vec{R} ,
\qquad \lambda \in \mathbb{R} ,
$$
y para cada punto $Q$ del eje central se tiene
$$
\vec{M}_Q = \frac{I}{|\vec{R}|^2}\,\vec{R} ,
\qquad
|\vec{M}_Q| = \frac{|I|}{|\vec{R}|} .
$$
El momento resultante alrededor de los puntos del eje central tiene una magnitud mínima entre todos los polos. En particular, si $I = 0$, el momento respecto a los puntos del eje central se anula, por lo que el sistema equivale a un único vector aplicado $(Q, \vec{R})$ con $Q$ sobre el eje central.

:::dimostrazione
Set $\vec{r} = Q - O$. Por el cambio de polo la fórmula uno tiene $\vec{M}_Q = \vec{M}_O + \vec{R} \wedge \vec{r}$. Elegir
$$
\vec{r} = \frac{\vec{R} \wedge \vec{M}_O}{|\vec{R}|^2}
$$
y aplicando el vector de triple identidad de producto se obtiene
$$
\vec{R} \wedge \vec{r} = \frac{\vec{R} \wedge (\vec{R} \wedge \vec{M}_O)}{|\vec{R}|^2} = \frac{(\vec{R} \cdot \vec{M}_O)\,\vec{R} - |\vec{R}|^2\,\vec{M}_O}{|\vec{R}|^2} = \frac{I}{|\vec{R}|^2}\,\vec{R} - \vec{M}_O ,
$$
Por tanto, $\vec{M}_Q = \dfrac{I}{|\vec{R}|^2}\,\vec{R}$, que es paralelo a $\vec{R}$. Sumando a $\vec{r}$ un vector $\lambda\,\vec{R}$ no cambia $\vec{M}_Q$, dado que $\vec{R} \wedge \lambda\,\vec{R} = \vec{0}$; por tanto todos los puntos de la línea indicada pertenecen al eje central. Por el contrario, si $\vec{M}_{Q'}$ es paralelo a $\vec{R}$, de la invariancia de $I$ se deduce que $\vec{M}_{Q'} = \dfrac{I}{|\vec{R}|^2}\,\vec{R} = \vec{M}_Q$, por tanto, $\vec{R} \wedge (Q - Q') = \vec{0}$ y $Q'$ se encuentra en la línea $Q$ paralela a $\vec{R}$. En cuanto a la minimalidad, tome un polo arbitrario $Q'$ y escriba $\vec{M}_{Q'} = \vec{M}_Q + \vec{R} \wedge (Q - Q')$: el segundo sumador es ortogonal a $\vec{R}$ y el primero es paralelo a $\vec{R}$, por tanto
$$
|\vec{M}_{Q'}|^2 = |\vec{M}_Q|^2 + |\vec{R} \wedge (Q - Q')|^2 \geq |\vec{M}_Q|^2 .
$$
:::
::::

:::esempio{titolo="Dos vectores que se cruzan"}
Vamos $(P_1, \vec{v}_1)$ con $P_1 = O$ y $\vec{v}_1 = v\,\hat{\imath}$, y $(P_2, \vec{v}_2)$ con $P_2 - O = h\,\hat{k}$ y $\vec{v}_2 = v\,\hat{\jmath}$. Las dos líneas de acción son sesgadas. Uno obtiene
$$
\vec{R} = v\,(\hat{\imath} + \hat{\jmath}) ,
\qquad
\vec{M}_O = h\,\hat{k} \wedge v\,\hat{\jmath} = -\,h v\,\hat{\imath} ,
\qquad
I = -\,h v^2 \neq 0 ,
$$
Por tanto, el sistema no es equivalente a un solo vector aplicado. El eje central pasa por el punto
$$
Q - O = \frac{\vec{R} \wedge \vec{M}_O}{|\vec{R}|^2} = \frac{v\,(\hat{\imath} + \hat{\jmath}) \wedge (-\,h v\,\hat{\imath})}{2 v^2} = \frac{h}{2}\,\hat{k}
$$
y es paralelo a $\hat{\imath} + \hat{\jmath}$; el momento mínimo es igual a
$$
\vec{M}_Q = \frac{I}{|\vec{R}|^2}\,\vec{R} = -\,\frac{h v}{2}\,(\hat{\imath} + \hat{\jmath}) ,
\qquad
|\vec{M}_Q| = \frac{\sqrt{2}}{2}\,h v .
$$

::struttura{frecce="0,0,-1,-0.72,x;0,0,2,0,y;0,0,0,2,z" forze="-0.6 -0.432,-0.6,-0.432,v_1;1.2 1.6,1.2,0,v_2" tratteggi="-0.8,1.376 1.2,-0.064" punti="0,0;0,1.6;0,0.8,Q,centro" etichette="0.16,-0.32,O;0.18,1.42,P_2;0.95,-0.5,eje central" riferimento=0 titolo="Los dos vectores sesgados y el eje central, paralelos a $\vec{R}$ y que pasan a través de $Q$ con $Q - O = \dfrac{h}{2}\,\hat{k}$"}

:::

## Vectores concurrentes y sistemas planos

::::teorema{#teorema-di-varignon titolo="El teorema de Varignon"}
Serán aplicados vectores $(P_1, \vec{v}_1), \dots, (P_n, \vec{v}_n)$ cuyas líneas de acción pasen todas por el mismo punto $K$, y será $\vec{R} \neq \vec{0}$ su resultante. Por cada palo $O$
$$
\vec{M}_O = (K - O) \wedge \vec{R} ,
$$
es decir, el momento resultante coincide con el momento del resultado aplicado en $K$, y el sistema es equivalente al vector $(K, \vec{R})$ aplicado único. Se deduce que $I = 0$, y el eje central es la línea a través $K$ paralela a $\vec{R}$. El caso más utilizado es el de un solo vector descompuesto en sus componentes, aplicado en el mismo punto, y luego el momento del vector es la suma de los momentos de los componentes, cada uno calculado con su propio brazo.

:::dimostrazione
Mediante deslizamiento, cada vector $(P_i, \vec{v}_i)$ se lleva al punto $K$ de su propia línea de acción sin que cambie el momento, por tanto, $(P_i - O) \wedge \vec{v}_i = (K - O) \wedge \vec{v}_i$. Sumando más de $i$ y usando la propiedad distributiva que uno obtiene
$$
\vec{M}_O = \sum_{i=1}^{n} (K - O) \wedge \vec{v}_i = (K - O) \wedge \vec{R} .
$$
El momento respecto a $K$ es por tanto cero y el sistema es equivalente a $(K, \vec{R})$. Finalmente $I = \vec{R} \cdot (K - O) \wedge \vec{R} = 0$, debido a que el producto triple escalar contiene $\vec{R}$ dos veces.
:::
::::

:::teorema{#retta-d-azione-risultante titolo="Línea de acción de la resultante de un sistema plano"}
Consideremos un sistema plano, con todos los puntos y todos los vectores en el plano $Oxy$, y deje $\vec{R} = (R_x, R_y) \neq \vec{0}$. Dado que $I = 0$, el sistema es equivalente al vector único $\vec{R}$ aplicado en un punto arbitrario de la línea
$$
x\,R_y - y\,R_x = M_O ,
$$
La **línea de acción de la resultante**, que es paralela a $\vec{R}$ y cuya distancia desde $O$ es $\dfrac{|M_O|}{|\vec{R}|}$. La ecuación se obtiene requiriendo que el momento respecto a $O$ de $\vec{R}$ aplicado en $(x, y)$ sea igual a $M_O$. Para cargas verticales, con $R_x = 0$ y $R_y \neq 0$, la línea de acción es la línea vertical de abscisas $x = \dfrac{M_O}{R_y}$.
:::

:::esempio{titolo="Tres vectores en una placa"}
En una placa rectangular hay un acto $\vec{v}_1 = F\,\hat{\imath}$ en $O$, $\vec{v}_2 = -2F\,\hat{\jmath}$ en el punto de las coordenadas $(2a, 0)$ y $\vec{v}_3 = F\,(-\hat{\imath} + \hat{\jmath})$ en el punto de las coordenadas $(2a, a)$. Uno obtiene
$$
\vec{R} = -F\,\hat{\jmath} ,
\qquad
M_O = 2a \cdot (-2F) + \big[ 2a \cdot F - a \cdot (-F) \big] = -\,a F ,
$$
Por tanto, la línea de acción de la resultante tiene la ecuación $-x F = -\,a F$, es decir, $x = a$. El sistema es equivalente al vector único $-F\,\hat{\jmath}$ aplicado en un punto de la línea vertical de abscisas $a$, y alrededor de ese punto el momento resultante se anula.

::struttura{poligoni="0,0 2,0 2,1 0,1" nodi="O,0,0;B,2,0;C,2,1" forze="O,1.1,0,v_1;B,0,-1.1,v_2;C,-0.78,0.78,v_3" reazioni="1 -1.5,0,-1,R" tratteggi="1,-1.7 1,1.5" punti="1,0" quote="O,B,2a,-2" titolo="Los tres vectores y, en el segundo color, el resultante en la línea de acción de abscisas $x = a$"}

:::

## Sistemas de vectores paralelos y su centro

::::teorema{#centro-vettori-paralleli titolo="Sistema de vectores paralelos"}
Sean $\vec{v}_i = c_i\,\hat{u}$ vectores paralelos al vector unitario $\hat{u}$, aplicados en los puntos $P_i$, donde cada $c_i$ es un número con signo. Si $\displaystyle\sum_i c_i \neq 0$, el sistema es equivalente al vector único $\vec{R} = \Big( \sum_i c_i \Big)\,\hat{u}$ aplicado en **el centro del sistema**, el punto $C$ definido por
$$
C - O = \frac{\displaystyle\sum_{i=1}^{n} c_i\,(P_i - O)}{\displaystyle\sum_{i=1}^{n} c_i} .
$$
El punto $C$ depende de los coeficientes $c_i$ y de los puntos de aplicación, y no depende del vector unitario $\hat{u}$: si todos los vectores giran el mismo ángulo alrededor de sus respectivos puntos de aplicación, la línea de acción de la resultante gira alrededor de $C$. Con el mismo cálculo, aplicado a los pesos de las partes de un cuerpo, se obtiene el centro de masa, tratado en el tema sobre geometría de masas.

::struttura{tratteggi="0,0 4,0 4,2 0,2 0,0" punti="0,0;4,0;4,2;0,2;2,1.4,C,centro" forze="0 0.6,0,0.6,;4 1.2,0,1.2,;4 3.8,0,1.8,;0 4.4,0,2.4," reazioni="2 3.6,0,2.2," quote="0 0,4 0,4a;4 0,4 2,2a,1.4" etichette="0.2,0.62,F;4.2,1.22,2F;4.2,3.82,3F;0.2,4.42,4F;2.2,3.5,R;-0.45,-0.3,P_1;4.2,-0.3,P_2;4.2,1.7,P_3;-0.45,1.7,P_4" titolo="Cuatro vectores paralelos con coeficientes $F$, $2F$, $3F$, $4F$ y el resultante aplicado en el centro $C$ de las coordenadas $\left( 2a, \dfrac{7a}{5} \right)$"}

:::dimostrazione
El resultado es $\sum_i c_i\,\hat{u}$. El conjunto $c = \sum_i c_i$ y denota por $C$ el punto definido en la sentencia, y, por tanto, ese $\sum_i c_i\,(P_i - O) = c\,(C - O)$. Por la propiedad distributiva del producto vectorial, el momento resultante es respecto a $O$
$$
\begin{aligned}
\vec{M}_O &= \sum_{i=1}^{n} (P_i - O) \wedge c_i\,\hat{u} = \Big[ \sum_{i=1}^{n} c_i\,(P_i - O) \Big] \wedge \hat{u} \\[6pt]
&= c\,(C - O) \wedge \hat{u} = (C - O) \wedge c\,\hat{u} = (C - O) \wedge \vec{R} .
\end{aligned}
$$
El vector $\vec{R}$ aplicado en $C$ tiene por tanto, el mismo momento que el sistema respecto a $O$, además de la misma resultante, por tanto los dos sistemas son equivalentes. El punto $C$ se define sin que $\hat{u}$ entre, por tanto no depende de la dirección común de los vectores.
:::
::::

:::osservazione{#proprieta-del-centro titolo="Propiedades del centro"}
Tres propiedades utilizadas en todos los cálculos se derivan de la fórmula para el centro.

- Aditividad: si el sistema se divide en dos grupos, con coeficientes totales $c'$ y $c''$ y centros $C'$ y $C''$, entonces el centro del sistema completo es el centro de los dos vectores $c'\,\hat{u}$ en $C'$ y $c''\,\hat{u}$ en $C''$.
- Simetría: si los puntos y los coeficientes son simétricos con respecto a un plano o a una línea, el centro pertenece a ese plano o a esa línea.
- Membresía: si todos los coeficientes son positivos, $C$ pertenece al conjunto convexo más pequeño que contiene los puntos $P_i$; con un coeficiente negativo el centro puede caer fuera de ese conjunto. Para $c_1 = F$ en $O$, $c_2 = -2F$ en $P_2 - O = a\,\hat{\imath}$ y $c_3 = \dfrac{3}{2}\,F$ en $P_3 - O = 3a\,\hat{\imath}$ el coeficiente total es $\dfrac{F}{2}$ y el centro es el punto de abscisa $5a$, fuera del segmento que contiene los tres puntos de aplicación.
:::

## Cargas distribuidas en una barra

:::richiamo{titolo="Integral definida"}
Para una función $f$ continua en $[a, b]$, la integral $\displaystyle\int_a^b f(s)\,ds$ es el límite de las sumas $\sum_k f(s_k)\,\Delta s_k$, ya que la anchura máxima de los intervalos $\Delta s_k$ tiende a cero, y si $F$ es un primitivo de $f$, uno tiene $\displaystyle\int_a^b f(s)\,ds = F(b) - F(a)$. Vea el tema sobre cálculo integral en Análisis Matemático 1.
:::

:::definizione{#carico-distribuito titolo="Carga distribuida en una barra"}
Una **carga distribuida** es una fuerza que se extiende continuamente a lo largo de una barra. Sea $s$ la coordenada medida desde un extremo de la barra y sea $\hat{u}$ la dirección común de las fuerzas elementales. La **intensidad** de la carga es la función $q(s)$, fuerza por unidad de longitud medida en $\mathrm{N/m}$, de tal manera que sobre el segmento de longitud $ds$ actúa la fuerza $q(s)\,\hat{u}\,ds$. El propio peso de una barra homogénea de densidad lineal $\lambda$ es una carga uniforme de intensidad $q = \lambda\,g$ dirigida hacia abajo. Una carga distribuida es un sistema de infinitos vectores aplicados en paralelo, por tanto, su centro se calcula como el de un sistema de vectores paralelos, con integrales en lugar de sumas.
:::

::::teorema{#risultante-carico-distribuito titolo="Resultante de una carga distribuida"}
Sea $q$ continuo, o por tramos continuo, sobre el segmento $0 \leq s \leq \ell$ de una barra recta, y
$$
R = \int_0^\ell q(s)\,ds \neq 0 .
$$
Entonces la carga es equivalente a la fuerza única $R\,\hat{u}$ aplicada en el punto de abscisas
$$
s_C = \frac{1}{R}\int_0^\ell s\,q(s)\,ds .
$$
Con esta reducción las cargas distribuidas entran en las ecuaciones de equilibrio y las ecuaciones cardinales como fuerzas concentradas. Si en cambio $R = 0$ la carga es equivalente a un par, el momento $\displaystyle - \hat{k}\int_0^\ell s\,q(s)\,ds$ para una carga dirigida a lo largo de $-\hat{\jmath}$ sobre una barra paralela a $\hat{\imath}$.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" carichi="A,B,0,1.2,q_0" reazioni="4 1.35,0,-1.3,R" quote="A,4 0,s_C,0.9" riferimento=0 titolo="Carga triangular de intensidad $q(s) = q_0\,\dfrac{s}{\ell}$: la resultante es igual a $\dfrac{q_0\,\ell}{2}$ y pasa por el punto de abscisa $\dfrac{2\ell}{3}$"}

:::dimostrazione
El intervalo $[0, \ell]$ se divide en intervalos de anchura $\Delta s_k$ y la carga en cada intervalo se sustituye por la fuerza $q(s_k)\,\hat{u}\,\Delta s_k$ aplicada en uno de sus puntos, de abscisas $s_k$. Se obtiene un sistema de vectores paralelos, por tanto, mediante el teorema en el centro de un sistema de vectores paralelos, su resultante es igual a $\big( \sum_k q(s_k)\,\Delta s_k \big)\,\hat{u}$ y se aplica en el punto de abscisas
$$
\frac{\sum_k s_k\,q(s_k)\,\Delta s_k}{\sum_k q(s_k)\,\Delta s_k} .
$$
Como la anchura máxima de los intervalos tiende a cero, las dos sumas tienden a las integrales de la sentencia, por tanto, la resultante y su abscisa son las indicadas. Si $R = 0$ la resultante se anula, por tanto, por el teorema de reducción el sistema es equivalente a un par de momentos $\vec{M}_O = \displaystyle\int_0^\ell s\,\hat{\imath} \wedge \big( -q(s)\,\hat{\jmath} \big)\,ds$, que es el momento indicado.
:::
::::

:::esempio{titolo="Cargas estándar"}
En el segmento $0 \leq s \leq \ell$ se obtienen los siguientes valores.

- Carga uniforme $q(s) = q_0$: $R = q_0\,\ell$ y $s_C = \dfrac{\ell}{2}$.
- Carga triangular $q(s) = q_0\,\dfrac{s}{\ell}$: $R = \dfrac{q_0\,\ell}{2}$ y $s_C = \dfrac{2\ell}{3}$.
- Carga parabólica $q(s) = q_0\,\Big( 1 - \dfrac{s^2}{\ell^2} \Big)$: $R = \dfrac{2\,q_0\,\ell}{3}$ y $s_C = \dfrac{3\ell}{8}$.

Para la carga parabólica, por ejemplo,
$$
R = q_0 \int_0^\ell \Big( 1 - \frac{s^2}{\ell^2} \Big)\,ds = q_0\,\Big( \ell - \frac{\ell}{3} \Big) = \frac{2\,q_0\,\ell}{3} ,
\qquad
\int_0^\ell s\,q(s)\,ds = q_0\,\Big( \frac{\ell^2}{2} - \frac{\ell^2}{4} \Big) = \frac{q_0\,\ell^2}{4} ,
$$
y dividiendo el segundo resultado por el primero se encuentra $s_C = \dfrac{3\ell}{8}$.
:::

## Sistemas equilibrados

:::definizione{#sistema-equilibrato titolo="Sistema equilibrado"}
Un sistema de vectores aplicados está **en equilibrio** si
$$
\begin{cases}
\vec{R} = \vec{0} \\[4pt]
\vec{M}_O = \vec{0}
\end{cases}
$$
para un polo $O$, y, por tanto, por el cambio de fórmula de polo, para cada polo. En el espacio, las dos condiciones vectoriales son seis ecuaciones escalares, en el plano tres. Un cuerpo rígido inicialmente en reposo permanece en equilibrio si y solo si el sistema de todas las fuerzas que actúan sobre él, incluidas las reacciones de los vínculos, está equilibrado; este es el contenido de las ecuaciones cardinales de la estática, tratadas en el tema sobre la estática de los sistemas.
:::

:::teorema{#due-vettori-equilibrati titolo="Sistemas equilibrados de dos y tres vectores"}
Dos vectores aplicados distintos de cero forman un sistema equilibrado si y solo si son opuestos y tienen la misma línea de acción. Tres vectores aplicados distintos de cero, no paralelos, forman un sistema equilibrado solo si las tres líneas de acción son coplanarias y pasan por un mismo punto. La primera afirmación se deriva de la condición $\vec{R} = \vec{0}$, que hace que los dos vectores opuestos, y del teorema sobre el momento de un par, que para distintas líneas de acción daría un momento distinto de cero. El segundo se obtiene eligiendo como polo el punto $K$ en el que se encuentran dos de las líneas de acción: los dos vectores correspondientes tienen un momento cero alrededor de $K$, por tanto, el tercero también tiene un momento cero y su línea de acción pasa a través $K$.
:::

:::osservazione{#equilibratura-con-un-vettore titolo="Equilibrar un sistema"}
Para equilibrar un sistema de resultante $\vec{R}$ y momento $\vec{M}_O$ es necesario añadir un sistema de resultante $-\vec{R}$ y momento $-\vec{M}_O$, por ejemplo, el vector aplicado $(O, -\vec{R})$ junto con el par de momento $-\vec{M}_O$. Un vector $(Q, -\vec{R})$ aplicado único es suficiente si y solo si $\vec{M}_O = (Q - O) \wedge \vec{R}$, y esta condición requiere $\vec{M}_O$ ortogonal a $\vec{R}$, es decir $I = 0$; en ese caso $Q$ es un punto del eje central. Un sistema con $I \neq 0$ es por tanto equilibrado por un vector aplicado y un par, y el par de momentos mínimos es el del momento $-\dfrac{I}{|\vec{R}|^2}\,\vec{R}$, que se añade a un vector aplicado en un punto del eje central.
:::
