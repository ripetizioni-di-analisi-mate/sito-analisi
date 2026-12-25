---
titolo: "Elástica y flechas de vigas"
sommario: "Determinación de la deformada, los giros de las secciones transversales y las flechas a partir de los diagramas de momentos flectores, incluso con cargas definidas por tramos y rigidez variable."
---

## Geometría de la viga deformada

:::definizione{#modello-eulero-bernoulli titolo="La viga de Euler–Bernoulli"}
Una viga inicialmente recta se dobla cuando las fibras longitudinales en un lado se alargan y las del lado opuesto se acortan. En el modelo de **Euler-Bernoulli**, las secciones transversales planas permanecen planas y perpendiculares al eje desviado. Esta suposición describe la flexión de vigas delgadas bajo pequeñas deformaciones y da el ángulo de cada sección directamente desde la forma del eje. En una viga profunda, o cuando el cortante contribuye apreciablemente al desplazamiento, la rotación de la sección puede diferir del ángulo de la tangente al eje desviado.

Tomar el eje $x$ a la derecha y deje $v(x)$ denote desplazamiento transversal, positivo hacia abajo. El eje global $y$ todavía apunta hacia arriba, y, por tanto, la ordenada de la curva elástica es $y(x)=-v(x)$. Para pendientes pequeñas, la rotación de la sección transversal, positiva en sentido antihorario, es $\varphi(x)=-v'(x)$. Por ejemplo, si $v$ aumenta hacia la derecha, la tangente se inclina hacia abajo y $\varphi$ es negativa. La pendiente es adimensional, y los ángulos pequeños correspondientes se miden en radianes.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" tratteggi="0,0 1,0 2,-0.1 3,-0.3 4,-0.62 5,-1.02 6,-1.48" frecce="4,0,4,-0.62,v;3.3,-0.38,4.75,-0.87,tangente" titolo="El desplazamiento es positivo hacia abajo y la tangente gira en sentido horario"}

La **flecha** es el desplazamiento vertical de una sección transversal determinada. Por tanto, es necesario identificar la sección cuando se comparan los valores en el medio, debajo de la carga o en la punta. La ubicación de la flecha máxima depende de los apoyos y la carga. Con una carga asimétrica, la sección más baja de una viga puede estar bien alejada tanto del entrehierro como del punto de carga.
:::

:::esempio{titolo="Cálculo del giro a partir de las cotas medidas"}
Dos secciones separadas $0{,}5\,\mathrm m$ tienen deflexiones de $2\,\mathrm{mm}$ y $3\,\mathrm{mm}$. La pendiente promedio de $v$ entre ellos es $\dfrac{0{,}001}{0{,}5}=0{,}002$. La rotación media correspondiente es aproximadamente $-0{,}002\,\mathrm{rad}$. Esta es una estimación local de la rotación cuando la distancia entre las secciones es pequeña en comparación con la escala de longitud en la que varía la curvatura. El modelo supone que el punto de medición sigue el eje estructural de la viga. Un desplazamiento medido cerca de una conexión puede incluir asentamiento de apoyo o deformación local de la conexión. Entonces debe distinguirse de la flecha debida únicamente a la flexión de la barra.
:::

:::esempio{titolo="De la viga física a su elástica"}
El eje de cada viga longitudinal proporciona la línea de referencia para el modelo. La curva elástica describe el desplazamiento vertical de ese eje. Encontrar su forma requiere la distribución del momento flector y las condiciones de desplazamiento en los apoyos.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/travi-da-sotto.webp" alt="Vista lateral de las vigas de acero bajo el tablero de un puente" width="1280" height="720" loading="lazy" decoding="async"><figcaption>De la viga real a su línea elástica. Fotografía redimensionada de <a href="https://commons.wikimedia.org/wiki/File:Steel_Bridge_Inspection_-_Going_underneath_the_bridge_to_take_a_look.jpg">Oregon Department of Transportation</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</figcaption></figure>
:::

## Curvatura, momento y rigidez

::::teorema{#linea-elastica titolo="La ecuación de la curva elástica"}
Sea $E$ el módulo de Young y $I$ el segundo momento de área alrededor del eje de flexión. Para una viga Euler-Bernoulli linealmente elástica con pequeñas pendientes y flexión en un plano principal,
$$
EI(x)v''(x)=-M(x).
$$
El producto $EI$ es la **rigidez a la flexión**. En el mismo momento, una sección con mayor rigidez a la flexión tiene una magnitud de curvatura menor. El momento positivo pone las fibras inferiores a tracción y las fibras superiores a compresión. Con esta convención, la tangente a la curva elástica gira en sentido antihorario y $v''<0$.

:::dimostrazione
Considerar una fibra a una distancia $y$ del eje neutro. Si la curvatura geométrica $\kappa$ es positiva, se acorta una fibra con $y>0$. Por tanto, la cinemática de sección transversal da $\varepsilon_x=-y\kappa$. La ley de Hooke da $\sigma_x=-Ey\kappa$. Con la convención de signos adoptada, el momento positivo es $-\int_A y\sigma_x\,\mathrm dA$, y, por tanto, $M=E\kappa\int_A y^2\,\mathrm dA=EI\kappa$. Dado que la ordenada del eje desviado es $-v$, su curvatura geométrica de primer orden es $-v''$. Se tiene $EI v''=-M$.
:::

::struttura{nodi="A,0,0;B,6,0" aste="A-B" tratteggi="0,0 1,-0.37 2,-0.60 3,-0.68 4,-0.60 5,-0.37 6,0" etichette="3,-1.12,M positivo;3,0.35,eje original" titolo="Con un momento flector positivo, la viga deformada es cóncava hacia arriba"}

En expresiones dimensionales, $M$ se mide en $\mathrm{kN\,m}$, y $EI$ en $\mathrm{kN\,m^2}$. La relación tiene dimensiones de longitud inversa. Integrar una vez da un cambio en la pendiente, e integrar dos veces da un desplazamiento.
::::

:::osservazione{titolo="Momentos flectores nulos y elástica recta"}
Si el momento flector es idénticamente cero durante un intervalo y $EI>0$, entonces $v''=0$ a lo largo de ese intervalo. El eje desviado es un segmento recto que puede estar inclinado o desplazado. Por ejemplo, en la parte descargada de un voladizo más allá de la última carga puntual, la flecha continúa variando si la pendiente donde se encuentran los dos segmentos es distinta de cero. Si $M$ se anula en un punto aislado, la curvatura se anula allí. La curva elástica tiene un punto de inflexión si $M$ cambia de signo a través de ese punto.
:::

:::esempio{titolo="Determinación del signo de curvatura sin integración"}
Una viga simplemente apoyada lleva una fuerza puntual hacia abajo en el medio del tramo. El momento es positivo en cada sección interior, y, por tanto, el gráfico de la función $v$ de flecha es cóncavo hacia abajo. La elevación física es $-v$, y, por tanto, la viga desviada en sí es cóncava hacia arriba. Para un voladizo con una fuerza de punta hacia abajo, el momento flector interno es negativo y $v''$ es positivo. La pendiente comienza en cero en el extremo empotrado y aumenta a lo largo del voladizo. Estas conclusiones se derivan del diagrama de momentos y de las condiciones de apoyo antes de evaluar cualquier constante de integración.
:::

## Condiciones en apoyos y extremos de la viga

:::definizione{#condizioni-vincolari titolo="Condiciones de contorno"}
Las condiciones de apoyo especifican los desplazamientos que puede sufrir la viga. Un **empotramiento sin desplazamientos impuestos** impide tanto la traslación como el giro, por lo que impone $v=0$ y $v'=0$. Un apoyo simple estacionario evita el desplazamiento vertical y permite la rotación. Si este apoyo está en un extremo de viga sin ningún par aplicado, entonces $M=0$ también se mantiene. En un apoyo intermedio, una viga que continúa ininterrumpida sobre el apoyo puede transmitir el momento. En un extremo libre sin fuerzas concentradas o pares, $M=0$ y $T=0$. Si se aplican cargas al final, los valores de $M$ y $T$ inmediatamente dentro de la viga siguen del equilibrio del segmento final.

::struttura{nodi="A,0,0;B,4,0" aste="A-B" vincoli="A,incastro,180" forze="B,0,-0.87,P" quote="A,B,L" titolo="El extremo fijo prescribe desplazamiento y rotación, y la fuerza de la punta prescribe la cizalladura final"}

Comenzando con un $M(x)$ conocido, la ecuación $EI v''=-M$ requiere dos constantes de integración por segmento. Las condiciones cinemáticas y de adaptación determinan estas constantes. Comenzando directamente desde la carga en cambio da una ecuación de cuarto orden, y, por tanto, una viga de un solo segmento requiere cuatro condiciones límite en total. Los valores prescritos de $M$ y $T$ también entran entonces en las ecuaciones para las constantes. Para un voladizo sin cargas de punta concentradas, se imponen dos condiciones en $A$ y dos en $B$. Para una viga simplemente apoyada en ambos extremos sin pares de extremos aplicados, se impone $v=0$ y $M=0$ en cada apoyo.
:::

:::esempio{titolo="Apoyo a una cota prescrita"}
Si un apoyo se asienta hacia abajo en $\delta_B>0$, su condición se convierte en $v(B)=\delta_B$. Para una viga descargada simplemente apoyada cuyo apoyo izquierdo permanece estacionario, un campo lineal $v(x)=\dfrac{\delta_B x}{L}$ puede satisfacer las restricciones. La segunda derivada se anula, y, por tanto, la viga se mueve sin desarrollar un momento flector. En una viga hiperestática, las condiciones de desplazamiento pueden evitar el movimiento del cuerpo rígido. El asentamiento solo puede inducir reacciones y fuerzas internas.
:::

:::attenzione{titolo="Distinción entre apoyos intermedios y rótulas internas"}
Una viga continuo que pasa sobre un apoyo móvil intermedio puede tener una flecha cero y un momento distinto de cero en esa sección. El apoyo móvil evita el desplazamiento vertical, mientras que el material continuo transmite el momento de un segmento al siguiente. Una rótula interna, por otro lado, puede tener una flecha distinta de cero si no hay apoyo externo en la rótula. Los dos segmentos tienen entonces la misma elevación en la rótula, pero pueden tener diferentes pendientes. Para una viga multi-palmo, el tipo de conexión entre segmentos determina si imponer un momento flector cero o una pendiente continua.
:::

## Continuidad, rótulas y saltos

:::osservazione{#continuita titolo="Enlace entre tramos adyacentes"}
Cuando la ley de momento o rigidez cambia, defina $v_1$ para el segmento izquierdo y $v_2$ para el derecho. Si la sección $x=a$ pertenece a una viga continua, el desplazamiento y la rotación deben tener cada uno un solo valor. Imponer ambos $v_1(a)=v_2(a)$ y $v'_1(a)=v'_2(a)$. La curvatura, sin embargo, puede saltar. En particular, si $EI$ cambia mientras el momento permanece continuo y distinto de cero, la relación $-\dfrac{M}{EI}$ cambia. La continuidad se aplica a la tangente, mientras que un cambio en la curvatura afecta la velocidad a la que gira la tangente.

::struttura{nodi="A,0,0;C,3,0;B,6,0" aste="A-C;C-B" vincoli="A,incastro,180" etichette="1.35,0.35,EI_1;4.6,0.35,EI_2" forze="B,0,-0.9,P" quote="A,C,a;C,B,b" titolo="El desplazamiento y la pendiente permanecen continuos en un cambio en la sección transversal"}

En una **rótula interna**, los dos segmentos comparten el desplazamiento de su punto común. El momento flector se anula en ambos lados de la rótula si ninguno de los segmentos tiene un par aplicado allí. Las dos pendientes pueden diferir porque la rótula permite la rotación relativa. Exigir pendientes iguales añadiría una condición apropiada a una conexión rígida. Las condiciones deben contarse con la estructura real porque la rótula cambia el número de desplazamientos independientes.
:::

::::teorema{#salti titolo="Saltos debidos a una fuerza puntual o a un par aplicado"}
Denominemos $[f]_a=f(a^+)-f(a^-)$ el salto de izquierda a derecha. En una viga continua, una fuerza puntual hacia abajo $P$ produce $[T]_a=-P$. Un par $\mathcal M$ concentrado en sentido antihorario produce $[M]_a=-\mathcal M$. Si $EI$ es constante en toda la sección, se deduce que
$$
[EI v''']_a=P,\qquad [EI v'']_a=\mathcal M.
$$
Por tanto, una fuerza puntual produce un salto en la derivada de curvatura cuando $EI$ es constante. Una par produce un salto en la curvatura misma. Para una viga intacta, $v$ y $v'$ permanecen continuas en ambos casos.

::struttura{nodi="A,0,0;C,2,0;B,5,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="C,0,-1.03,P" coppie="C,1,M_c" quote="A,C,a;C,B,b" titolo="Fuerza puntual y par concentrado en una sección interior"}

:::dimostrazione
Aislar un pequeño segmento que rodea la sección y escribir equilibrio de fuerza vertical. Como la longitud del segmento tiende a cero, la resultante de cualquier carga distribuida limitada tiende a cero. La fuerza puntual y las fuerzas de cortante sobre las dos caras cortadas permanecen. Con la dirección positiva adoptada para $T$, esto da $T(a^-)-T(a^+)-P=0$. El equilibrio de momentos involucra los dos momentos finales, el par aplicado y los términos proporcionales a los brazos de las fuerzas de las fuerzas. El momento en que las armas se anulan en el límite, dando $M(a^+)-M(a^-)+\mathcal M=0$. El uso $EI v''=-M$ y $(EI v'')'=-T$ da las dos relaciones para la función de flecha.
:::
::::

:::esempio{titolo="Lo que permanece continuo cuando la carga cambia"}
Considerar una carga uniforme que actúe solo en la parte izquierda de la viga, hasta la sección $x=a$. La intensidad de carga $q$ salta a $a$. Durante un intervalo arbitrariamente corto que rodea $a$, la carga resultante es proporcional a la longitud del intervalo. Su límite es cero, y, por tanto, no causa saltos en el cortante. El momento también es continuo porque ningun par concentrada actúa allí. Para una rigidez constante, las tres primeras derivadas de $v$, así como $v$ en sí, deben coincidir. Es la cuarta derivada que cambia el valor. Si una fuerza puntual también actúa allí, su contribución permanece en el límite y la tercera derivada tiene el salto correspondiente.
:::

## De la intensidad de la carga a la deformada

::::teorema{#carichi-distribuiti titolo="Ecuación de cuarto orden de la viga"}
En segmentos sin carga concentrada, el equilibrio da $M'=T$ y $T'=-q$, con $q>0$ positivo hacia abajo. Sustituyendo $M=-EI v''$ da
$$
\bigl(EI(x)v''(x)\bigr)''=q(x).
$$
Para una rigidez constante, la ecuación se convierte en $EI\,v^{(4)}=q$. Si la rigidez varía continuamente, los derivados actúan sobre el producto completo. Cuando $M$ está disponible directamente desde el equilibrio, comenzando con $v''=-\dfrac{M}{EI}$ a menudo ahorra pasos de integración.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,incastro,180" carichi="A,B,0,1.06,q_B" quote="A,B,L" titolo="Carga triangular que aumenta hacia la punta en voladizo"}

:::dimostrazione
La derivada de $-EI v''$ es igual al esfuerzo cortante. Diferenciar una vez más da $-(EI v'')''=T'$. La segunda ecuación de equilibrio da $T'=-q$, y, por tanto, los dos signos menos cancelan. Una función candidata resuelve el problema si satisface la ecuación de gobierno en cada segmento, las condiciones de apoyo y cualquier condición de coincidencia.
:::
::::

:::esempio{titolo="Carga triangular y grado polinómico"}
Para un voladizo de rigidez constante cargado por $q(x)=kx$, la ecuación es $v^{(4)}(x)=\dfrac{kx}{EI}$. La integración de cuatro veces produce un término de quinto grado $\dfrac{kx^5}{120EI}$. Las cuatro constantes siguen desde $v(0)=v'(0)=0$ y, en ausencia de cargas de punta concentradas, $v''(L)=v'''(L)=0$. La aplicación de la condición de cizallamiento da primero $EI v'''(x)=\dfrac{kx^2}{2}-\dfrac{kL^2}{2}$. La condición de momento da entonces $EI v''(x)=\dfrac{kx^3}{6}-\dfrac{kL^2x}{2}+\dfrac{kL^3}{3}$. Dos integraciones con las condiciones en $A$ dan $v(L)=\dfrac{11kL^5}{120EI}$. Dado que la intensidad de carga en la punta es $q_B=kL$, la flecha es proporcional a $\dfrac{q_BL^4}{EI}$.
:::

:::osservazione{titolo="Constantes con diferentes dimensiones físicas"}
Cuando $EI\,v(x)$ se escribe como un polinomio en $x$, cada coeficiente tiene unidades que dependen de la potencia que multiplica. Por ejemplo, el término constante tiene unidades de $\mathrm{kN\,m^3}$, mientras que el coeficiente de $x$ tiene unidades de $\mathrm{kN\,m^2}$. La misma distinción dimensional se aplica al sistema de ecuaciones de contorno. Una condición en la flecha iguala los términos con las dimensiones del desplazamiento. Una condición en pendiente equivale a cantidades adimensionales. Antes de sustituir números, elija consistentemente si dividir cada expresión por $EI$ o mantenerla en el lado izquierdo. Esto permite comprobar las dimensiones de cada término en la antiderivada.
:::

## Cuatro configuraciones de viga comunes

::::teorema{#frecce-notevoli titolo="Flechas de vigas de rigidez a flexión constante"}
Las siguientes flechas se aplican a vigas prismáticas de la luz $L$ con rigidez constante $EI$ y cargas hacia abajo. Los valores positivos indican desplazamiento hacia abajo.

- Cantilever con una fuerza de punta $P$. En la punta, $v=\dfrac{PL^3}{3EI}$ y $v'=\dfrac{PL^2}{2EI}$.
- Cantilever con una carga uniforme $q$ sobre su luz completa. En la punta, $v=\dfrac{qL^4}{8EI}$ y $v'=\dfrac{qL^3}{6EI}$.
- Simplemente apoyado viga con una fuerza $P$ en el medio. En el medio, $v=\dfrac{PL^3}{48EI}$.
- Simplemente apoyado viga con una carga uniforme $q$ sobre su luz completa. En el medio, $v=\dfrac{5qL^4}{384EI}$.

::struttura{nodi="A,0,0;C,2.5,0;B,5,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="C,0,-0.92,P" quote="A,C,semivano;C,B,semivano" titolo="La fuerza del centro del vano y los apoyos producen una deformada simétrica"}

:::dimostrazione
Para un voladizo con una fuerza de punta, tomar un corte a una distancia $x$ del extremo empotrado. El equilibrio del segmento final da $M=-P(L-x)$. La integración de la curvatura con pendiente cero y desplazamiento en el extremo empotrado da
$$
\begin{aligned}
EI\,v'(x)&=P\left(Lx-\frac{x^2}{2}\right),\\[6pt]
EI\,v(x)&=P\left(\frac{Lx^2}{2}-\frac{x^3}{6}\right).
\end{aligned}
$$
La sustitución $x=L$ da los dos valores indicados. Para una viga simplemente apoyada con una fuerza de punto central, $M=\dfrac{Px}{2}$ en el medio tramo izquierdo. Integrar usando $v(0)=0$ y $v'\left(\dfrac L2\right)=0$. Para una carga uniforme, siga el mismo procedimiento utilizando la función de momento cuadrático. Para el voladizo es $M=-\dfrac{q(L-x)^2}{2}$, mientras que para la viga simplemente apoyada es $M=\dfrac{qx(L-x)}{2}$.
:::
::::

:::osservazione{titolo="Influencia de la luz y elección de unidades"}
Duplicar la luz mientras se mantiene la fuerza y la rigidez constante aumenta las flechas de carga puntual en un factor de ocho para ambas configuraciones de viga enumeradas. Con una intensidad de carga uniforme fija $q$, el factor es dieciséis. La diferencia surge porque la carga total aplicada también aumenta en el segundo caso. Con fuerzas en $\mathrm{kN}$, longitudes en $\mathrm m$ y rigidez en $\mathrm{kN\,m^2}$, el resultado es en metros. Multiplicar por mil para expresar el desplazamiento en milímetros. La conversión al final mantiene las potencias de span consistentes con las unidades de $EI$.
:::

:::esempio{titolo="Comparación de cargas con la misma resultante"}
Una fuerza media del tramo y una carga uniforme sobre una viga simplemente apoyada pueden tener la misma resultante $P$. En este caso, $q=\dfrac PL$. La relación de la flecha media del tramo bajo la carga uniforme a la que está bajo la fuerza puntual es $\dfrac{5\cdot48}{384}=\dfrac58$. El diagrama de momentos explica la diferencia. La carga distribuida tiene la misma línea de acción general, pero un corte dentro de la viga aísla solo parte de esa carga. El momento en el corte difiere del momento debido a una fuerza puntual. Esto explica por qué una carga puede ser reemplazada por su resultante cuando se calculan las reacciones de apoyo, mientras que la flecha requiere el diagrama de momentos de la carga real.
:::

## Rigidez a flexión variable

::::teorema{#rigidezza-variabile titolo="Integración con rigidez variable"}
Si se conoce $EI(x)>0$ y el momento, la curvatura de primer orden es $-\dfrac{M(x)}{EI(x)}$. La integración desde una sección $a$ con desplazamiento y pendiente conocidos da
$$
\begin{aligned}
v'(x)&=v'(a)-\int_a^x\frac{M(s)}{EI(s)}\,\mathrm ds,\\[6pt]
v(x)&=v(a)+(x-a)v'(a)-\int_a^x(x-s)\frac{M(s)}{EI(s)}\,\mathrm ds.
\end{aligned}
$$
La variable $s$ identifica la sección en la que se evalúa la curvatura. El factor $x-s$ es la distancia desde esa sección hasta el punto en el que se busca la flecha. En un voladizo, un cambio local dado en la pendiente afecta la flecha de la punta más cuando se produce más cerca del extremo empotrado.

::struttura{nodi="A,0,0;C,2.2,0;B,5.4,0" poligoni="0,-0.17 2.2,-0.17 2.2,0.17 0,0.17;2.2,-0.09 5.4,-0.09 5.4,0.09 2.2,0.09" vincoli="A,incastro,180" forze="B,0,-0.9,P" etichette="1.0,0.35,EI_1;3.45,0.35,EI_2" quote="A,C,a;C,B,b" titolo="Voladizo con dos valores de rigidez a la flexión y una fuerza de punta"}

:::dimostrazione
La primera igualdad integra $v''=-\dfrac{M}{EI}$ con el valor inicial $v'(a)$. La diferenciación de la segunda igualdad recupera la primera porque la contribución del límite superior contiene el factor $x-x=0$. Sustituyendo $x=a$ recupera $v(a)$. La misma comprobación se aplica a muchos cambios de rigidez en etapas finitas cuando la integración se realiza por separado en cada segmento.
:::
::::

:::esempio{titolo="Contribuciones desiguales de dos segmentos"}
Para un voladizo de longitud $4\,\mathrm m$ con $P=12\,\mathrm{kN}$ en la punta, la flecha es $P\int_0^4\dfrac{(4-s)^2}{EI(s)}\,\mathrm ds$. Con $EI_1=12\,000\,\mathrm{kN\,m^2}$ entre $0$ y $2\,\mathrm m$ y $EI_2=6\,000\,\mathrm{kN\,m^2}$ entre $2$ y $4\,\mathrm m$, la integración de los numeradores solos da $\dfrac{56}3$ y $\dfrac83$, respectivamente, en $\mathrm{m^3}$. Por tanto, el segmento más rígido hace la contribución más grande porque está más cerca del extremo empotrado. La suma de las dos contribuciones da una flecha hacia abajo de $24\,\mathrm{mm}$.
:::

:::esempio{titolo="Mover el segmento rígido hacia el extremo fijo"}
Dos voladizos tienen el mismo tramo, la misma fuerza de punta y dos segmentos de igual longitud. El segmento más rígido se encuentra cerca del extremo empotrado en una viga y cerca de la punta en la otra. Los diagramas de momento son idénticos porque ambas estructuras están determinadas estáticamente. En la integral de flecha de punta, el factor de ponderación es proporcional a $(L-s)^2$ y disminuye hacia la punta. Colocar el valor mayor de $EI$ donde el peso es mayor produce una mayor reducción en la integral. Esta conclusión se aplica a la carga de la punta en consideración. Para otras estructuras u otras ubicaciones de medición, un cambio de rigidez local afecta el desplazamiento de manera diferente.
:::

## Superposición, simetría y posición de la flecha máxima

:::esempio{#sovrapposizione titolo="Superposición de una fuerza en el centro del vano y una carga uniforme"}
En la gama elástica lineal, la geometría de referencia, la rigidez y los apoyos permanecen fijos. Las ecuaciones de flecha y sus condiciones de contorno homogéneas pueden superponerse. Por tanto, para una viga simplemente apoyada con una fuerza de tramo medio $P$ y una carga descendente uniforme $q$,
$$
v\left(\frac L2\right)=\frac{PL^3}{48EI}+\frac{5qL^4}{384EI}.
$$
La geometría, la rigidez, los apoyos y las cargas son simétricos, y, por tanto, $v(x)=v(L-x)$. Diferenciar en el medio tiempo da $v'\left(\dfrac L2\right)=-v'\left(\dfrac L2\right)$, y la pendiente se anula. Para una viga cargada centralmente con diferentes rigideces en sus dos mitades, la simetría requiere una verificación adicional. Las reacciones pueden seguir siendo iguales porque siguen el equilibrio, mientras que la forma desviada puede ser asimétrica.

::struttura{nodi="A,0,0;C,3,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" carichi="A,B,0.58,0.58,q" forze="C,0,-1.12,P" quote="A,C,semivano;C,B,semivano" titolo="Dos cargas simétricas en la misma viga simplemente apoyada"}

Para un asentamiento de apoyo prescrito, la solución para las cargas en apoyos estacionarios se puede agregar a la solución solo para el asentamiento. La primera solución tiene cero desplazamientos de apoyo, y la segunda tiene el desplazamiento de apoyo prescrito. Por tanto, su suma satisface la condición de desplazamiento real. Las condiciones límite deben superponerse junto con las cargas aplicadas. Si un apoyo cambia de posición entre dos modelos, sus soluciones generalmente no pueden agregarse para resolver una única configuración de apoyo.
:::

:::osservazione{titolo="Determinación del punto más bajo de la viga"}
En cada intervalo suave, resuelva $v'(x)=0$ para puntos estacionarios interiores. Comparar los desplazamientos resultantes con los de los extremos y en las interfaces de los segmentos, incluidas las rótulas. Dado que $v$ es positivo hacia abajo, su valor más grande da la sección más baja. Para el mayor desplazamiento absoluto, también se deben considerar los desplazamientos hacia arriba. Para una viga continua con momento positivo en todo su interior, $v''<0$. La pendiente disminuye, y, por tanto, puede tener como máximo un cero interior. Un par aplicado o un cambio en el signo del momento puede alterar este comportamiento, y, por tanto, los extremos se deben encontrar de la función de la flecha para la carga real.

::grafico{curve="t,t*(4-t)*(16+4*t-t^2)/96,0,4" xmin=-0.4 xmax=4.4 ymin=-0.15 ymax=1.05 nomi="x,v" punti="0,0,pieno,A;2,0.833333,pieno,C;4,0,pieno,B" legenda="\text{deformada simétrica a escala}" titolo="Deformada con desviación cero en los apoyos y una tangente horizontal en el centro del vano"}
:::
