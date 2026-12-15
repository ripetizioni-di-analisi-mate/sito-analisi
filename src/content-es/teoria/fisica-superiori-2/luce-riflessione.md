---
titolo: "Luz, reflexión y espejos"
sommario: "Propagación rectilínea, sombras, cámara oscura, reflexión y formación de imágenes."
---

## Rayos luminosos

:::definizione{#raggi titolo="El modelo de la óptica geométrica"}
Un **rayo luminoso** es una línea con una flecha que indica la dirección y el sentido en que se propaga la luz. La dirección es la recta a lo largo de la que se mueve la luz. El sentido indica hacia qué lado de esa recta se desplaza y lo señala la punta de la flecha. Un **haz** es un conjunto de rayos.

El **medio** es el material en el que viaja la luz, por ejemplo, aire, agua o vidrio, o bien el vacío. Un medio es **homogéneo** cuando tiene las mismas propiedades en todos sus puntos, como el aire de una habitación. En un medio homogéneo, la luz se propaga en línea recta, por lo que los rayos se dibujan como segmentos rectilíneos. El estudio de la luz mediante estos rayos se llama **óptica geométrica**.

La luz también es una onda. La **longitud de onda** es la distancia entre dos crestas sucesivas de la onda y para la luz visible está comprendida aproximadamente entre $4\cdot10^{-7}\,\mathrm m$ y $7\cdot10^{-7}\,\mathrm m$. El modelo de los rayos rectilíneos es válido lejos de obstáculos de dimensiones comparables con la longitud de onda. Un obstáculo muy pequeño o una **rendija** estrecha, es decir, una abertura delgada, puede ensanchar el haz y enviar luz también hacia los lados. Este fenómeno se llama **difracción** y para describirlo hace falta un modelo ondulatorio que trate la luz como una onda.
:::

:::esempio{#tempo-luce titolo="Distancia, tiempo y trayecto de vuelta"}
En el vacío, la luz viaja a velocidad constante. Esta velocidad se representa con la letra $c$ y vale aproximadamente $c=3{,}0\cdot10^8\,\mathrm{m/s}$. Un **pulso** es un destello de luz muy breve. Si un pulso recorre solo $d=900\,\mathrm m$, el tiempo empleado es la distancia dividida por la velocidad.
$$
t=\frac{d}{c}=\frac{900\,\mathrm m}{3{,}0\cdot10^8\,\mathrm{m/s}}=3{,}0\cdot10^{-6}\,\mathrm s=3{,}0\,\mathrm{\mu s}.
$$
El símbolo $\mathrm{\mu s}$ se lee «microsegundo». La letra griega $\mu$, que se lee «mi», indica una millonésima, por lo que $1\,\mathrm{\mu s}=10^{-6}\,\mathrm s$.

En un **método de eco**, el pulso sale de la fuente, incide en un objeto y vuelve hasta un **detector**, es decir, un aparato situado junto a la fuente que registra la llegada de la luz. El pulso recorre $900\,\mathrm m$ a la ida y otros $900\,\mathrm m$ a la vuelta. Por tanto, su **camino recorrido**, es decir, la longitud total del trayecto, es $1800\,\mathrm m$. El cronómetro registraría el doble del tiempo de ida, es decir, $6{,}0\,\mathrm{\mu s}$. Para obtener la distancia al objeto se divide por dos todo el camino medido, es decir, $\dfrac{1800\,\mathrm m}{2}=900\,\mathrm m$.

La gráfica muestra la posición $x$ del pulso, es decir, su distancia a la fuente, en función del tiempo $t$. La posición aumenta hasta el objeto y vuelve a cero al cabo de $6\,\mathrm{\mu s}$. El **desplazamiento** es la diferencia entre la posición final y la inicial, por lo que al final vale cero, mientras que el camino recorrido vale $1800\,\mathrm m$.

::grafico{linee="0,0 3,900 6,0" punti="3,900,pieno" xmin=0 xmax=6.7 ymin=0 ymax=1050 nomi="t (μs),x (m)" titolo="La posición vuelve a cero al cabo de 6 μs. El recorrido total es de 1800 m."}
:::

:::osservazione{titolo="Separación del tiempo de vuelo y el retardo del detector"}
Un detector situado junto a la fuente registra el eco al cabo de $8{,}4\,\mathrm{\mu s}$. Su circuito tarda $0{,}4\,\mathrm{\mu s}$ en indicar la llegada, es decir, añade un **retardo** de $0{,}4\,\mathrm{\mu s}$ al tiempo que transcurre entre la emisión y el regreso. El tiempo de vuelo de la luz se obtiene restando el retardo.
$$
t_{\mathrm{vuelo}}=8{,}4\,\mathrm{\mu s}-0{,}4\,\mathrm{\mu s}=8{,}0\,\mathrm{\mu s}.
$$
Con la misma velocidad del caso anterior, el recorrido en el vacío mide
$$
s=c\,t_{\mathrm{vuelo}}=3{,}0\cdot10^8\,\mathrm{m/s}\cdot8{,}0\cdot10^{-6}\,\mathrm s=2400\,\mathrm m.
$$
El recorrido incluye la ida y la vuelta, por lo que un objeto fijo situado en la línea de ida se encuentra a una distancia de $\dfrac{2400\,\mathrm m}{2}=1200\,\mathrm m$. La división por dos se realiza después de restar el retardo.

Si se registran dos ecos con el mismo retardo fijo, el retardo aparece en ambas lecturas, por lo que se anula en su diferencia. Por ejemplo, dos lecturas separadas por $2{,}0\,\mathrm{\mu s}$ corresponden a una diferencia entre los recorridos completos de
$$
\Delta s=3{,}0\cdot10^8\,\mathrm{m/s}\cdot2{,}0\cdot10^{-6}\,\mathrm s=600\,\mathrm m.
$$
La letra griega $\Delta$ (delta mayúscula) indica una diferencia. Cada recorrido es el doble de la distancia a su objeto, por lo que las distancias a los objetos difieren en $300\,\mathrm m$.

En la gráfica de la posición, la **pendiente** es la variación de la posición dividida por el tiempo empleado. A la ida, la posición aumenta y la pendiente es positiva. A la vuelta hacia la fuente, la posición disminuye y la pendiente cambia de signo, mientras que la velocidad de la luz conserva su módulo, es decir, su valor sin signo.

Si se representa el tiempo de ida en función de la distancia, cada metro de recorrido requiere un tiempo $\dfrac{1\,\mathrm m}{c}$. Por tanto, la pendiente es $\dfrac{1}{c}$, el **recíproco** de $c$, es decir, el número $1$ dividido por $c$. Las dos gráficas responden a preguntas distintas. En la gráfica de la posición en función del tiempo se lee la velocidad a lo largo del eje. En la gráfica del tiempo en función del recorrido se lee cuánto tiempo hace falta por cada metro que se añade al trayecto.
:::

## Sombras y cámara oscura

:::teorema{#ombre titolo="Triángulos semejantes a lo largo de los rayos"}
Una **fuente puntual** es una fuente de luz tan pequeña respecto a las distancias que intervienen que se puede considerar un punto. La **sombra** es la zona a la que no llega la luz de la fuente porque un obstáculo la bloquea. Con una fuente puntual, los límites geométricos de la sombra se obtienen trazando los rayos que rozan el borde del obstáculo. Una **fuente extensa**, como el Sol, tiene dimensiones que no se pueden despreciar. Con ella aparece una zona de **penumbra**, a la que solo llega luz de una parte de la fuente, y el borde de la sombra es menos nítido.

La **cámara oscura**, también llamada cámara estenopeica, es una caja cerrada con un pequeño orificio en una cara y una pantalla en la cara opuesta. En el modelo con orificio puntual, de cada punto del objeto llega a la pantalla un solo rayo, el dirigido al orificio, que continúa en línea recta. El **eje** es la recta que pasa por el orificio y es perpendicular a la pantalla. Un rayo procedente de un punto situado por encima del eje llega por debajo de él, por lo que en la pantalla se forma una imagen **invertida**, es decir, al revés.

$$
\frac{|h_i|}{h_o}=\frac{q}{p}.
$$

Aquí $p$ es la distancia del objeto al orificio, $q$ la distancia de la pantalla al orificio y $h_o$ la altura del objeto. La altura de la imagen $h_i$ tiene un signo, positivo por encima del eje y negativo por debajo. El símbolo $|h_i|$ indica el **módulo** de la altura de la imagen, es decir, su valor sin signo.

La fórmula se obtiene a partir de dos triángulos. El primero tiene sus vértices en el orificio, en la base y en la parte superior del objeto, y el segundo en el orificio, en la base y en la parte superior de la imagen. Los dos triángulos son rectángulos y tienen ángulos iguales en el orificio porque son ángulos opuestos por el vértice. Dos triángulos con los mismos ángulos se llaman **semejantes** y tienen sus lados correspondientes proporcionales. Por tanto, los catetos verticales $|h_i|$ y $h_o$ guardan entre sí la misma proporción que los catetos horizontales $q$ y $p$. La parte superior del objeto, situada por encima del eje, se proyecta en la pantalla por debajo del eje, en $I$.

En la figura, el objeto, con su extremo superior en $O$, mide $48\,\mathrm{cm}$ de alto y está a $120\,\mathrm{cm}$ del orificio $F$, mientras que la pantalla está a $30\,\mathrm{cm}$ del orificio.
$$
|h_i|=h_o\cdot\frac{q}{p}=48\,\mathrm{cm}\cdot\frac{30}{120}=12\,\mathrm{cm}.
$$

::grafico{assi=0 linee="-120,0 30,0;-120,0 -120,48;30,-24 30,24" vettori="-120,48,30,-12" punti="-120,48,pieno,O;0,0,pieno,F;30,-12,pieno,I" xmin=-128.4 xmax=36 ymin=-24 ymax=52.8 titolo="El orificio F separa dos triángulos semejantes. Para una altura de 48 cm, el módulo de la altura de la imagen es de 12 cm."}
:::

:::esempio{titolo="Comparación de dos pantallas"}
Un objeto de $40\,\mathrm{cm}$ de altura se encuentra a $160\,\mathrm{cm}$ del orificio. Con $q=20\,\mathrm{cm}$, el módulo de la altura de la imagen es
$$
|h_i|=40\,\mathrm{cm}\cdot\frac{20}{160}=5\,\mathrm{cm}.
$$
Al desplazar la pantalla hasta $30\,\mathrm{cm}$, la distancia $q$ se multiplica por $\dfrac{30}{20}=1{,}5$ y la altura se multiplica por el mismo número, por lo que pasa a ser $5\,\mathrm{cm}\cdot1{,}5=7{,}5\,\mathrm{cm}$. La forma geométrica de la imagen se obtiene a partir de los rayos. La **nitidez**, es decir, lo definidos que están los contornos, depende también de la anchura del orificio y de los límites del modelo.
:::

:::esempio{titolo="La sombra de un disco"}
Una fuente puntual $S$ ilumina un disco **opaco**, es decir, que no deja pasar la luz, de diámetro $4\,\mathrm{cm}$ y situado a una distancia $4\,\mathrm{cm}$. Una pantalla paralela al disco está a $10\,\mathrm{cm}$ de $S$. En la sección que pasa por el eje del disco, es decir, por la recta que pasa por $S$ y por el centro del disco, los rayos límite pasan por los dos bordes del disco, a cotas, es decir, alturas, $+2\,\mathrm{cm}$ y $-2\,\mathrm{cm}$ respecto al eje. Los rayos continuarían en línea recta y delimitan en la pantalla la región que el obstáculo deja sin iluminar.

El factor de escala es el cociente entre la distancia de la fuente a la pantalla y la distancia de la fuente al disco, $\dfrac{10}{4}=2{,}5$. Por tanto, el diámetro de la sombra es
$$
4\,\mathrm{cm}\cdot\frac{10}{4}=10\,\mathrm{cm}.
$$
Las dos distancias del cociente se miden desde $S$. La distancia de $6\,\mathrm{cm}$ entre el disco y la pantalla representa solo el último tramo de los rayos.

::grafico{assi=0 uguale=1 linee="0,0 10,5;0,0 10,-5;4,-2 4,2;10,-5.5 10,5.5" segmenti="0,0,10,0" punti="0,0,pieno;4,2,pieno;4,-2,pieno;10,5,pieno;10,-5,pieno" etichette="-0.75,0.65,S;3.45,2.45,disco;8.35,5.55,pantalla" xmin=-1.3 xmax=11.7 ymin=-6 ymax=6.3 titolo="Los rayos límite pasan por los bordes del disco. La sombra es el tramo de la pantalla comprendido entre los dos límites."}
:::

:::osservazione{titolo="Penumbra y abertura finita"}
Para determinar si un punto de la pantalla está iluminado se trazan las rectas que lo unen con los distintos puntos de la fuente. Si todas las rectas atraviesan el obstáculo, ninguna parte de la fuente ilumina el punto, que se encuentra en sombra total. Si solo algunas rectas atraviesan el obstáculo, el punto recibe luz de una parte de la fuente y está en penumbra. La transición de la sombra a la zona iluminada es más ancha cuando la fuente, vista desde el obstáculo, parece mayor, es decir, abarca un ángulo mayor.

En la cámara oscura, un orificio más ancho deja pasar más rayos procedentes del mismo punto del objeto. Como atraviesan puntos distintos de la abertura, llegan a posiciones ligeramente diferentes de la pantalla. Así se forma una pequeña mancha en lugar del punto ideal y la imagen es menos nítida. En cambio, con un orificio muy estrecho se hace apreciable la difracción, que también ensancha la mancha. El modelo geométrico solo describe el primer efecto.
:::

## Ley de la reflexión

:::teorema{#riflessione titolo="Ángulos respecto a la normal"}
La **reflexión** es el fenómeno por el que la luz que incide sobre una superficie regresa al medio del que procedía. El **punto de incidencia** es el punto al que llega el rayo. La **normal** es la recta perpendicular a la superficie en el punto de incidencia, es decir, la que forma un ángulo recto con ella. El rayo que llega es el **rayo incidente** y el que sale es el **rayo reflejado**.

- El rayo incidente, la normal y el rayo reflejado son **coplanarios**, es decir, están en el mismo plano.
- El **ángulo de incidencia** $\theta_i$ es el ángulo entre el tramo incidente y la normal dirigida hacia el medio del que procede el rayo. La letra griega $\theta$ se lee «theta».
- El **ángulo de reflexión** $\theta_r$ se mide desde la misma normal, al otro lado.

La ley de la reflexión establece que los dos ángulos son iguales.

$$
\theta_r=\theta_i.
$$

Si se da el ángulo $\varphi$ (letra griega «fi») medido respecto a la superficie, primero se calcula el ángulo con la normal. La normal y la superficie forman un ángulo recto, por lo que los dos ángulos son **complementarios**, es decir, suman $90^\circ$. Con $\varphi=35^\circ$ se obtiene
$$
\theta_i=90^\circ-\varphi=90^\circ-35^\circ=55^\circ,
$$
por lo que el ángulo de reflexión respecto a la normal también es $55^\circ$. El ángulo entre los dos tramos, medido en el medio situado por encima del espejo, vale $55^\circ+55^\circ=110^\circ$.

::grafico{assi=0 uguale=1 linee="-3.6,0 3.6,0;0.671705,0.470333 0.601103,0.557742 0.519214,0.634678 0.427577,0.699699 0.327911,0.751581 0.222089,0.789352 0.112097,0.812302 0.000000,0.820000;0.000000,0.820000 -0.112097,0.812302 -0.222089,0.789352 -0.327911,0.751581 -0.427577,0.699699 -0.519214,0.634678 -0.601103,0.557742 -0.671705,0.470333" segmenti="0,-0.4,0,3.5" vettori="-2.457456,1.720729,0,0;0,0,2.457456,1.720729" xmin=-4 xmax=4 ymin=-0.6 ymax=3.8 etichette="-2.1,3.4,incidente;2.1,3.4,reflejado;-0.822596,1.095205,55°;0.442596,1.095205,55°" titolo="Ambos ángulos con la normal discontinua valen 55°."}
:::

:::osservazione{titolo="Abertura entre los tramos y desviación"}
En el dibujo, los dos tramos forman un ángulo de $2\theta_i$ si se hace que ambos partan del punto de incidencia. Sin embargo, la flecha incidente recorre su tramo hacia el punto de incidencia. Para comparar los sentidos de propagación se invierte, por tanto, uno de los tramos. La **desviación** es el ángulo entre la dirección de propagación antes y después de la reflexión, es decir, entre las dos flechas trasladadas a un mismo origen. Invertir un tramo sustituye la abertura por su ángulo **suplementario**, es decir, el ángulo que sumado a ella da $180^\circ$, por lo que la desviación vale $180^\circ-2\theta_i$. Con $\theta_i=55^\circ$, la abertura es $110^\circ$ y la desviación es $180^\circ-110^\circ=70^\circ$.

En la **incidencia normal**, el rayo llega a lo largo de la normal y $\theta_i=0^\circ$. Los tramos ocupan la misma recta y la propagación invierte su sentido. En este caso, la abertura geométrica entre los tramos es de cero grados, mientras que la desviación es de $180^\circ$.
:::

:::esempio{titolo="Giro de un espejo manteniendo fijo el rayo"}
Un espejo recibe un rayo a lo largo de la normal inicial, por lo que al principio el rayo reflejado vuelve por la misma recta. El espejo gira $15^\circ$ en el plano de los rayos alrededor del punto de incidencia y la normal también gira $15^\circ$. El tramo incidente permanece fijo, por lo que ahora forma un ángulo de $15^\circ$ con la nueva normal. Por la ley de la reflexión, el tramo reflejado también forma $15^\circ$ con la nueva normal. Por tanto, el tramo reflejado forma un ángulo de $15^\circ+15^\circ=30^\circ$ con la dirección reflejada inicial, que coincidía con el tramo incidente.

Con el mismo rayo de entrada, un giro del espejo produce un giro doble del rayo reflejado, siempre que el rayo siga incidiendo en la cara reflectante.

::grafico{assi=0 uguale=1 linee="-2.6,0 2.6,0;-2.5,-0.669873 2.5,0.669873" segmenti="0,0,-0.776457,2.897777" vettori="0,4.1,0,3.15;0,0,0,2.75;0,0,-1.65,2.857884" etichette="0.2,3.7,entrada;0.15,2.3,antes;-2.55,2.8,después;-1.02,2.64,n′" xmin=-3.1 xmax=3.2 ymin=-1.1 ymax=4.5 titolo="La nueva normal n′ se representa con una línea discontinua. El rayo de salida gira 30°."}
:::

:::osservazione{#ruggosita titolo="Reflexión especular y difusa"}
Una superficie es **lisa** cuando sus irregularidades son mucho menores que la longitud de onda. En una zona pequeña de una superficie lisa, las normales son casi paralelas. Por tanto, un haz paralelo, es decir, formado por rayos con la misma dirección, incide con el mismo ángulo en cada punto y sigue siendo paralelo después de la reflexión. Esta es la **reflexión especular**.

En una superficie rugosa, como una hoja de papel o una pared, cada pequeño tramo tiene una normal distinta, llamada **normal local**. Por tanto, los rayos reflejados se distribuyen en muchas direcciones y se habla de **reflexión difusa**. La ley de los ángulos sigue siendo válida para cada reflexión en un pequeño tramo con su normal local.
:::

## Espejos planos

:::teorema{#piano titolo="Posición de la imagen"}
Un **espejo plano** es una superficie reflectante plana. El punto imagen es el **simétrico** del objeto respecto al plano del espejo, es decir, el punto situado al otro lado del plano, sobre la misma perpendicular al plano y a la misma distancia. Si el objeto está a una distancia $p$ delante del espejo, la imagen está a una distancia $p$ detrás de él y conserva la altura y la orientación vertical. La separación entre el objeto y la imagen es $p+p=2p$.

La simetría solo cambia la distancia con signo al plano. Si el objeto se desplaza $0{,}3\,\mathrm m$ hacia arriba, paralelamente al espejo, la imagen también se desplaza $0{,}3\,\mathrm m$ hacia arriba.

Los rayos observados permanecen delante del plano. Al prolongarlos hacia atrás, es decir, al extenderlos más allá del espejo, parecen proceder del punto imagen. Una imagen obtenida por prolongación se llama **virtual**. Una pantalla detrás del espejo no recibe el haz físico correspondiente al punto imagen porque la luz no atraviesa el espejo.

En la figura, un rayo parte del objeto $O$, se refleja y llega al ojo $E$.

::grafico{assi=0 linee="-1.3,0 1.7,0;0,-0.4 0,0.6" segmenti="-1,0,-1,0.35;0,0.15,-1,0.35" vettori="1,0,1,0.35;1,0.35,0,0.15;0,0.15,1.48,-0.146" punti="-1,0.35,vuoto,I;1,0.35,pieno,O;1.48,-0.146,pieno,E" xmin=-1.43 xmax=1.86 ymin=-0.51 ymax=0.7 titolo="O e I están ambos a 1 m del plano. El tramo discontinuo prolonga el rayo hacia I."}
:::

:::esempio{titolo="Efecto del desplazamiento del objeto"}
Un objeto situado a $0{,}80\,\mathrm m$ del plano se acerca $0{,}15\,\mathrm m$. La nueva distancia al plano es $0{,}80\,\mathrm m-0{,}15\,\mathrm m=0{,}65\,\mathrm m$. La imagen se mantiene a la misma distancia del plano que el objeto, por lo que avanza $0{,}15\,\mathrm m$ hacia el plano desde el lado opuesto. La distancia entre el objeto y la imagen disminuye de $2\cdot0{,}80\,\mathrm m=1{,}60\,\mathrm m$ a $2\cdot0{,}65\,\mathrm m=1{,}30\,\mathrm m$. La variación es $1{,}60\,\mathrm m-1{,}30\,\mathrm m=0{,}30\,\mathrm m$, el doble del desplazamiento del objeto.
:::

:::esempio{titolo="¿Qué altura debe tener el espejo?"}
Una persona de $1{,}70\,\mathrm m$ de estatura está frente a un espejo vertical y tiene los ojos a una altura $1{,}60\,\mathrm m$, es decir, a $1{,}60\,\mathrm m$ del suelo. Los ojos, la parte superior de la cabeza y los pies están a la misma distancia del plano. Para determinar dónde se refleja hacia los ojos el rayo procedente de los pies, se une el ojo con la imagen del pie. El tramo detrás del plano es la prolongación del rayo reflejado. El ojo y la imagen del pie están a la misma distancia del plano en lados opuestos, por lo que la recta que los une cruza el plano a medio camino entre sus alturas.
$$
\frac{0\,\mathrm m+1{,}60\,\mathrm m}{2}=0{,}80\,\mathrm m.
$$
Para la parte superior de la cabeza, a una altura $1{,}70\,\mathrm m$, se razona del mismo modo.
$$
\frac{1{,}70\,\mathrm m+1{,}60\,\mathrm m}{2}=1{,}65\,\mathrm m.
$$

Un tramo reflectante desde $0{,}80$ hasta $1{,}65\,\mathrm m$ basta para mostrar la figura completa con esta geometría. La altura mínima es $1{,}65\,\mathrm m-0{,}80\,\mathrm m=0{,}85\,\mathrm m$, es decir, la mitad de la estatura de la persona. Alejarse sin cambiar de postura mantiene las alturas de los puntos de reflexión porque el plano sigue estando a medio camino entre el ojo y las imágenes. Un espejo más alto pero colocado demasiado arriba puede dejar los pies fuera de la vista.

::grafico{assi=0 uguale=1 linee="-1.5,0 -1.5,1.7;1.5,0 1.5,1.7;0,0.8 0,1.65" segmenti="-1.5,0,0,0.8;-1.5,1.7,0,1.65" vettori="1.5,0,0,0.8;0,0.8,1.5,1.6;1.5,1.7,0,1.65;0,1.65,1.5,1.6" punti="0,0.8,pieno;0,1.65,pieno;1.5,1.6,pieno" etichette="1.59,1.48,E;-0.66,0.72,0,80 m;-0.67,1.78,1,65 m" xmin=-1.9 xmax=2 ymin=-0.2 ymax=2.1 titolo="E es el ojo. Las dos intersecciones con el plano delimitan el tramo reflectante mínimo."}
:::

## Espejos esféricos

:::definizione{#fuoco titolo="Eje principal y foco"}
Un **espejo esférico** es una parte de una superficie esférica, como un casquete de una esfera hueca.

- El **centro de curvatura** $C$ es el centro de la esfera.
- El **radio de curvatura** es el radio de la esfera. El valor $R$ es su módulo.
- El **vértice** es el punto central del espejo.
- El **eje principal** es la recta que pasa por el vértice y el centro de curvatura.

En un espejo **cóncavo**, la cara reflectante es la interior, ahuecada como el interior de una cuchara. Los rayos próximos al eje e inicialmente paralelos a él convergen después de la reflexión, es decir, se acercan hasta encontrarse en un punto del eje llamado **foco** $F$. Este foco es **real** porque la luz pasa efectivamente por él.

En un espejo **convexo**, la cara reflectante es la exterior, abombada como el dorso de una cuchara. Después de la reflexión, los rayos paralelos al eje divergen, es decir, se alejan unos de otros. Sus prolongaciones detrás del espejo se encuentran en un foco **virtual**.

La **distancia focal** $f$, también llamada focal, es la distancia del foco al vértice. El símbolo $\simeq$ se lee «aproximadamente igual».

$$
|f|\simeq\frac{R}{2}.
$$

Se utiliza $f>0$ para el foco real de un espejo cóncavo y $f<0$ para el foco virtual de un espejo convexo. Por tanto, un espejo cóncavo con $R=30\,\mathrm{cm}$ tiene $f\simeq15\,\mathrm{cm}$. El foco está a medio camino entre el vértice y el centro de curvatura. El **plano focal** es el plano perpendicular al eje que pasa por el foco y es allí donde una pantalla recoge el punto de encuentro de un haz paralelo al eje.

La aproximación es **paraxial** porque es válida para rayos de pequeña abertura alrededor del eje, es decir, próximos al eje y poco inclinados respecto a él. Los rayos muy alejados del eje inciden en partes del espejo con una inclinación distinta y pueden cortar el eje en puntos diferentes del foco.
:::

:::osservazione{titolo="Elección de dos rayos para una construcción"}
Para hallar la imagen del extremo superior de un objeto se pueden utilizar dos rayos con el mismo punto de partida. En un espejo cóncavo hay tres rayos sencillos de construir.

- Un rayo paralelo al eje regresa pasando por el foco.
- Un rayo dirigido al centro de curvatura regresa por la misma recta. La recta pasa por el centro de la esfera, por lo que es la normal local en el punto de incidencia y el ángulo de incidencia es cero.
- Un rayo dirigido al vértice se refleja simétricamente respecto al eje porque en el vértice la normal coincide con el eje. Se puede utilizar incluso cuando el centro de curvatura quedaría fuera de la hoja.

En el modelo paraxial bastan dos rayos. Su intersección, o la de sus prolongaciones, determina la altura de la imagen. Cada parte del espejo recibe rayos de todos los puntos del objeto, por lo que, al cubrir la mitad del espejo, la imagen sigue estando completa y solo recibe menos luz.
:::

## Ecuación de los espejos y aumento

::::teorema{#equazione titolo="Localización de la imagen"}
En el modelo paraxial se utilizan distancias con signo medidas desde el vértice.

- $p$ es la distancia del objeto al vértice. Para un objeto real delante del espejo, $p>0$.
- $q$ es la distancia con signo de la imagen. Es positiva para una imagen **real**, que se forma delante del espejo donde los rayos se encuentran efectivamente, y negativa para una imagen virtual detrás del espejo.
- $f$ es la distancia focal, positiva para el espejo cóncavo y negativa para el convexo.
- El **aumento transversal** $M$ es el cociente con signo entre la altura de la imagen y la del objeto, $M=\dfrac{h_i}{h_o}$. Si $M<0$, la imagen está invertida y si $M>0$, es **derecha**, es decir, tiene la misma orientación que el objeto. Si el módulo de $M$ es mayor que $1$, la imagen está ampliada y si es menor que $1$, está reducida.

$$
\frac1f=\frac1p+\frac1q,\qquad q=\frac{fp}{p-f},\qquad M=-\frac qp.
$$

La primera igualdad es la **ecuación de los espejos**. La segunda se obtiene de la primera despejando $\dfrac1q$ y reduciendo las fracciones a un denominador común.
$$
\frac1q=\frac1f-\frac1p=\frac{p-f}{fp},\qquad\text{por tanto}\qquad q=\frac{fp}{p-f}.
$$

Con un espejo cóncavo y $p>f$, el denominador $p-f$ es positivo y $q>0$, por lo que la imagen es real. Como $p$ y $q$ son positivos, $M<0$ y la imagen está invertida. Cuando $p=f$, el denominador es cero y la fórmula no proporciona ningún valor de $q$. Los rayos reflejados salen paralelos y no se forma una imagen a distancia finita. Si $0<p<f$, el denominador es negativo, por lo que $q<0$ y $M>0$, y la imagen es virtual y derecha. Para un espejo convexo con un objeto real, el numerador $fp$ es negativo y el denominador $p-f=p+|f|$ es positivo, por lo que $q<0$ y $M>0$. Además, $|q|=\dfrac{|f|}{p+|f|}\cdot p$ es menor que $p$, de modo que $0<M<1$.

:::dimostrazione
Se sitúa el vértice en el origen, con la coordenada $x$ a lo largo del eje, positiva delante del espejo, y la altura $y$ perpendicular al eje. El extremo superior del objeto está en el punto de coordenadas $(p;h_o)$.

Un rayo que parte del extremo superior del objeto incide en el vértice. En el vértice, la normal es el eje, por lo que el rayo reflejado es simétrico respecto al eje y su recta pasa por el origen con pendiente $-\dfrac{h_o}{p}$. Su ecuación es $y=-\dfrac{h_o}{p}\,x$.

En la representación paraxial, un rayo paralelo al eje alcanza el plano del vértice a una altura $h_o$ y la recta del rayo reflejado pasa por el foco $(f;0)$. Esta recta pasa por $(0;h_o)$ y por $(f;0)$, por lo que su ecuación es $y=h_o\left(1-\dfrac{x}{f}\right)$.

El extremo de la imagen correspondiente al extremo superior del objeto es el punto de intersección de las dos rectas, que se encuentra en $x=q$. Al igualar los valores de $y$ en $x=q$ se tiene $-\dfrac{h_o}{p}\,q=h_o\left(1-\dfrac{q}{f}\right)$ y, al dividir por $h_o$, se obtiene
$$
-\frac{q}{p}=1-\frac{q}{f}.
$$
Al dividir ambos miembros por $q$ se tiene $-\dfrac1p=\dfrac1q-\dfrac1f$ y, al añadir $\dfrac1f+\dfrac1p$ a ambos miembros, se obtiene la ecuación de los recíprocos $\dfrac1f=\dfrac1p+\dfrac1q$. La altura del extremo de la imagen es $h_i=-\dfrac{h_o}{p}\,q$, por lo que $M=\dfrac{h_i}{h_o}=-\dfrac{q}{p}$. Para una imagen virtual se igualan las prolongaciones de las dos rectas.
:::
::::

:::esempio{titolo="Una imagen real y otra virtual"}
Sean $f=8\,\mathrm{cm}$ y $p=24\,\mathrm{cm}$.
$$
q=\frac{8\cdot24}{24-8}\,\mathrm{cm}=\frac{192}{16}\,\mathrm{cm}=12\,\mathrm{cm},\qquad M=-\frac{12}{24}=-0{,}50.
$$
El signo de $q$ es positivo, por lo que la imagen es real. El signo de $M$ es negativo y su módulo es $0{,}50$, de modo que la imagen está invertida y mide la mitad que el objeto.

Con $f=-8\,\mathrm{cm}$ y el mismo objeto se obtienen, en cambio,
$$
q=\frac{(-8)\cdot24}{24-(-8)}\,\mathrm{cm}=\frac{-192}{32}\,\mathrm{cm}=-6\,\mathrm{cm},\qquad M=-\frac{-6}{24}=0{,}25.
$$
La imagen está detrás del espejo, es derecha y está reducida.

La gráfica muestra el caso del espejo cóncavo.

::grafico{assi=0 linee="-1.846154,0 25.846154,0;0,-6.24 0,6.24" vettori="24,0,24,4.8;24,4.8,0,4.8;24,4.8,0,0;0,4.8,12,-2.4;0,0,12,-2.4;12,0,12,-2.4" punti="8,0,pieno,F;12,-2.4,pieno,I;24,4.8,pieno,O" xmin=-3.692308 xmax=27.692308 ymin=-6.864 ymax=6.864 titolo="En el espejo cóncavo, I se forma en la intersección de los rayos delante del espejo. Los segmentos verticales representan las alturas."}
:::

:::esempio{titolo="Un espejo cóncavo utilizado de cerca"}
Un espejo cóncavo tiene $f=10\,\mathrm{cm}$ y el objeto está a $p=6\,\mathrm{cm}$. El denominador es $p-f=6\,\mathrm{cm}-10\,\mathrm{cm}=-4\,\mathrm{cm}$, por lo que la ecuación da
$$
q=\frac{10\cdot6}{-4}\,\mathrm{cm}=-15\,\mathrm{cm},\qquad M=-\frac{-15}{6}=+2{,}5.
$$
Para un objeto de $2\,\mathrm{cm}$ de altura, la imagen parece medir $2{,}5\cdot2\,\mathrm{cm}=5\,\mathrm{cm}$ de alto. Los rayos reflejados salen divergiendo y en el diagrama solo se cortan sus prolongaciones detrás del plano, en el punto $I$. Por tanto, la distancia focal positiva por sí sola no determina si la imagen es real. Importa la posición del objeto respecto al foco.

::grafico{assi=0 linee="-18,0 18,0;0,-4 0,6;6,0 6,2" vettori="6,2,0,2;6,2,0,0;0,2,16,-1.2;0,0,16,-5.333333" segmenti="0,2,-15,5;0,0,-15,5;-15,0,-15,5" punti="6,2,pieno,O;10,0,pieno,F;-15,5,vuoto,I" xmin=-19 xmax=19 ymin=-6 ymax=7 titolo="Con el objeto entre el foco y el espejo, las prolongaciones discontinuas se cortan en I, detrás del espejo."}
:::

:::osservazione{titolo="Posición y orientación en los distintos casos"}
En la tabla se supone un objeto real con $p>0$. Para el espejo cóncavo, el centro de curvatura está a $2f$ del vértice porque $R\simeq2f$.

| Objeto | Posición de la imagen | Altura y orientación |
|---|---|---|
| $p>2f$ | Real entre el foco y el centro | Invertida y reducida |
| $p=2f$ | Real en el centro | Invertida y de la misma altura |
| $f<p<2f$ | Real más allá del centro | Invertida y ampliada |
| $p=f$ | Rayos paralelos | Sin imagen a distancia finita |
| $0<p<f$ | Virtual detrás del espejo | Derecha y ampliada |
| Convexo, para todo $p>0$ | Virtual entre el vértice y el foco | Derecha y reducida |

Para el espejo cóncavo, la fórmula de $q$ se puede reescribir sumando y restando $f$ en el numerador.
$$
q=\frac{fp}{p-f}=\frac{f(p-f)+f^2}{p-f}=f+\frac{f^2}{p-f}.
$$
Esta forma aclara por qué la imagen se desplaza rápidamente cuando el objeto pasa cerca del foco. Un pequeño cambio de $p$ produce una gran diferencia en el segundo término porque el denominador $p-f$ es pequeño. Con un objeto muy lejano, ese término se vuelve despreciable y la imagen tiende al foco.

La gráfica utiliza las variables adimensionales $\dfrac{p}{f}$ y $\dfrac{q}{f}$, por lo que es válida para cualquier distancia focal positiva en el modelo paraxial. Las rectas discontinuas son **asíntotas**, es decir, rectas a las que la curva se acerca cada vez más sin tocarlas. La asíntota vertical $\dfrac{p}{f}=1$ corresponde al objeto en el foco y la horizontal $\dfrac{q}{f}=1$, a la imagen en el foco. El punto $C$ es el caso $p=q=2f$, con el objeto y la imagen en el centro de curvatura.

::grafico{f="1+1/(x-1)" asintoti="x=1;y=1" punti="0.5,-1,pieno;2,2,pieno,C;3,1.5,pieno" xmin=0 xmax=4.35 ymin=-4 ymax=5 nomi="p/f,q/f" titolo="La rama con p/f menor que 1 da un valor negativo de q. A gran distancia, la imagen se acerca al foco."}
:::

:::osservazione{#controllo-specchi titolo="Comprobación de los signos mediante los rayos"}
En un espejo convexo, la recta del rayo reflejado que inicialmente era paralelo al eje diverge como si procediera del foco situado detrás del espejo. En el diagrama se prolongan hacia atrás las dos rectas reflejadas hasta el punto imagen $I$. En la figura, $f=-8\,\mathrm{cm}$ y $p=24\,\mathrm{cm}$, por lo que la ecuación da $q=-6\,\mathrm{cm}$. El resultado $q<0$ concuerda con esta construcción porque $I$ está detrás del espejo.

::grafico{assi=0 linee="-10.461538,0 26.461538,0;0,-15.6 0,15.6" vettori="24,0,24,4.8;24,4.8,0,4.8;24,4.8,0,0;0,4.8,12,12;0,0,12,-2.4" segmenti="0,4.8,-6,1.2;0,0,-6,1.2;-6,0,-6,1.2" punti="-8,0,pieno,F;-6,1.2,vuoto,I;24,4.8,pieno,O" xmin=-12.923077 xmax=28.923077 ymin=-17.16 ymax=17.16 titolo="En el espejo convexo, las prolongaciones discontinuas se cortan detrás del plano del vértice."}
:::
