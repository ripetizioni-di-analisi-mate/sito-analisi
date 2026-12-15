---
titolo: "Reflexión, refracción, espejos y lentes"
sommario: "El modelo de rayos describe el paso de la luz entre dos medios y permite construir y calcular las imágenes formadas por espejos y lentes."
---

## Rayos e índice de refracción

:::definizione{#indice titolo="Modelo de rayos luminosos"}
La **óptica geométrica** describe la propagación mediante rayos orientados en el sentido en que viaja la luz. En un medio homogéneo e isótropo, los rayos son rectilíneos. El modelo funciona cuando los obstáculos y las aberturas son mucho mayores que la longitud de onda. En cambio, una rendija de anchura comparable a la longitud de onda requiere el modelo ondulatorio para describir la difracción.

El **índice de refracción** $n$ compara la velocidad de la luz en el vacío $c$ con la velocidad de fase $u$ en el medio.
$$
n=\frac{c}{u},\qquad c=3{,}00\cdot10^8\,\mathrm{m/s}.
$$
El índice es una razón entre dos velocidades, por lo que es adimensional. En un vidrio con $n=1{,}50$, la velocidad de fase es $u=\dfrac{c}{1{,}50}=2{,}00\cdot10^8\,\mathrm{m/s}$. El hecho de que los índices sean distintos para frecuencias distintas explica por qué un prisma separa los colores. En el aire, $n=1{,}0003$, valor que en los problemas se toma igual a $1{,}00$.
:::

:::esempio{titolo="Frecuencia y longitud de onda"}
En una interfaz en reposo, las oscilaciones a ambos lados de la superficie tienen la misma frecuencia $\nu$. Como $u=\lambda\nu$ y en el vacío $c=\lambda_0\nu$, la longitud de onda en el medio vale $\lambda=\dfrac{\lambda_0}{n}$.

Una luz de longitud de onda $600\,\mathrm{nm}$ en el vacío tiene una longitud de onda $400\,\mathrm{nm}$ en un vidrio de índice $1{,}50$. La frecuencia vale $5{,}00\cdot10^{14}\,\mathrm{Hz}$ en ambos medios.
:::

## Reflexión

:::teorema{#riflessione titolo="Ley de la reflexión"}
La **normal** es la recta perpendicular a la superficie en el punto de incidencia. El rayo incidente, el reflejado y la normal están en el mismo plano. Medidos respecto a la normal, el ángulo de reflexión $\theta_r$ y el ángulo de incidencia $\theta_i$ coinciden.
$$
\theta_r=\theta_i.
$$
Un rayo que forma un ángulo de $30^\circ$ con el espejo forma un ángulo de $60^\circ$ con la normal. Por tanto, el rayo reflejado forma a su vez un ángulo de $60^\circ$ con la normal, en el lado opuesto. El ángulo entre los dos tramos del rayo por encima de la superficie es $120^\circ$.

::grafico{assi=0 uguale=1 linee="-3.7,0 3.7,0" segmenti="0,-0.4,0,3.1" vettori="-2.6,1.5,0,0;0,0,2.6,1.5" etichette="-2.45,2.05,incidente;2.35,2.05,reflejado;0.55,2.7,normal;-2.65,-0.5,espejo;-0.95,0.9,60°;0.95,0.9,60°" xmin=-4 xmax=4 ymin=-0.9 ymax=3.25 titolo="Los ángulos de incidencia y de reflexión son ambos de $60^\circ$. Se miden desde la normal trazada con una línea discontinua."}
:::

:::esempio{titolo="Imagen en un espejo plano"}
Las prolongaciones de los rayos reflejados por un espejo plano se encuentran en el punto simétrico del objeto respecto al plano del espejo. Por tanto, la imagen de un objeto situado a $0{,}80\,\mathrm m$ delante del espejo aparece a $0{,}80\,\mathrm m$ detrás de él. Es virtual, derecha y tiene la misma altura que el objeto.

Si el objeto tiene coordenada $x_O$ a lo largo de un eje perpendicular a un espejo situado en $x_S$, entonces $x_I-x_S=x_S-x_O$. Por tanto, $x_I=2x_S-x_O$. Con el objeto en reposo, un desplazamiento del espejo de $10\,\mathrm{cm}$ desplaza la imagen $20\,\mathrm{cm}$ en el mismo sentido en el sistema de referencia del laboratorio.
:::

:::esempio{titolo="Dos espejos perpendiculares"}
Dos espejos planos forman un ángulo de $90^\circ$ y el rayo está en un plano perpendicular a la recta en la que se cortan. El rayo incide sobre el primer espejo con un ángulo $\theta$ respecto a la normal y se refleja con el mismo ángulo. Las normales a los dos espejos son perpendiculares, por lo que en el segundo espejo el ángulo de incidencia vale $90^\circ-\theta$. Tras la segunda reflexión, el rayo tiene la misma dirección que el inicial y sentido opuesto, cualquiera que sea $\theta$.

Con $\theta=30^\circ$, los dos ángulos de reflexión son $30^\circ$ y $60^\circ$ y la desviación total es $180^\circ$. Gracias a esta propiedad, tres espejos perpendiculares dos a dos, dispuestos como las caras que concurren en un vértice de un cubo, devuelven la luz en la dirección de la que procede, como hace un catadióptrico.
:::

## Refracción y ley de Snell

:::teorema{#snell titolo="Paso entre dos medios transparentes"}
Cuando existe un rayo transmitido entre dos medios homogéneos e isótropos, el rayo incidente, el refractado y la normal están en el mismo plano. La **ley de Snell** relaciona los ángulos $\theta_1$ y $\theta_2$, ambos medidos desde la normal.
$$
n_1\sin\theta_1=n_2\sin\theta_2.
$$
Como el seno crece entre $0^\circ$ y $90^\circ$, si la luz entra con incidencia oblicua en un medio de índice mayor se cumple $\theta_2<\theta_1$. En un medio de índice menor, el rayo transmitido se aleja de la normal cuando la transmisión es posible. Con incidencia normal se tiene $\theta_1=\theta_2=0^\circ$ aunque los índices sean distintos.
:::

:::esempio{titolo="Del aire al vidrio"}
Un rayo pasa del aire de índice $n_1=1{,}00$ al vidrio de índice $n_2=1{,}50$, con $\theta_1=30^\circ$. Primero se despeja $\sin\theta_2$ y después se aplica el arcoseno usando grados.
$$
\begin{aligned}
\sin\theta_2 &= \frac{1{,}00}{1{,}50}\sin30^\circ
             =\frac{1}{3}\\[6pt]
\theta_2 &= \arcsin\left(\frac{1}{3}\right)\simeq19{,}5^\circ.
\end{aligned}
$$
El resultado es menor que $30^\circ$, como corresponde al paso a un índice más alto. El rayo refractado forma con la superficie un ángulo de unos $70{,}5^\circ$.

::grafico{assi=0 uguale=1 linee="-3.5,0 3.5,0" segmenti="0,-3.2,0,3.2" vettori="-1.6,2.77,0,0;0,0,1.025,-2.9" etichette="-2.4,2.85,aire;2.55,-2.6,vidrio;0.55,2.7,normal;-0.78,1.88,30°;0.22,-1.75,θ₂" xmin=-4 xmax=4 ymin=-3.5 ymax=3.5 titolo="En el vidrio, el ángulo con la normal disminuye de $30^\circ$ a unos $19{,}5^\circ$."}
:::

:::esempio{titolo="Del agua al vidrio"}
La ley de Snell es válida para dos medios cualesquiera. Un rayo pasa del agua ($n_1=1{,}33$) al vidrio ($n_2=1{,}50$) con $\theta_1=40^\circ$.
$$
\begin{aligned}
\sin\theta_2&=\frac{1{,}33}{1{,}50}\sin40^\circ\simeq0{,}570\\[6pt]
\theta_2&\simeq34{,}7^\circ.
\end{aligned}
$$
El vidrio tiene un índice mayor que el agua, por lo que $\theta_2<\theta_1$. El rayo se acerca a la normal menos de lo que lo haría al pasar desde el aire, porque la razón $\dfrac{n_1}{n_2}\simeq0{,}887$ está más cerca de $1$ que $\dfrac{1}{1{,}50}$.
:::

:::attenzione
En la ley de Snell intervienen los ángulos medidos desde la normal. Un rayo que forma un ángulo de $30^\circ$ con la superficie de un vidrio de índice $1{,}50$ tiene un ángulo de incidencia $\theta_1=60^\circ$, por lo que $\sin\theta_2=\dfrac{\sin60^\circ}{1{,}50}\simeq0{,}577$ y $\theta_2\simeq35{,}3^\circ$. Si se introduce $30^\circ$ en lugar de $60^\circ$, se obtiene $\theta_2\simeq19{,}5^\circ$, un valor con un error de casi $16^\circ$.
:::

:::esempio{titolo="Dos colores en el mismo vidrio"}
El índice de un vidrio crown vale aproximadamente $1{,}51$ para la luz roja y $1{,}53$ para la luz violeta. Un rayo de luz blanca incide desde el aire con $\theta_1=40^\circ$.
$$
\begin{aligned}
\theta_{2,\text{rojo}}&=\arcsin\left(\frac{\sin40^\circ}{1{,}51}\right)\simeq25{,}2^\circ\\[6pt]
\theta_{2,\text{violeta}}&=\arcsin\left(\frac{\sin40^\circ}{1{,}53}\right)\simeq24{,}8^\circ.
\end{aligned}
$$
El violeta se acerca a la normal más que el rojo y los dos rayos se separan unos $0{,}35^\circ$. Esta separación angular da lugar a los colores que se ven con un prisma.
:::

:::osservazione{#lastra titolo="Lámina de caras paralelas"}
Si el medio antes y después de una lámina tiene el mismo índice $n_1$, en las dos interfaces aparece el mismo ángulo interior $\theta_2$ porque las normales son paralelas. La primera refracción da $n_1\sin\theta_1=n_2\sin\theta_2$ y la segunda da $n_2\sin\theta_2=n_1\sin\theta_3$. Por tanto, $\theta_3=\theta_1$. Con incidencia oblicua, espesor no nulo e índices distintos, el rayo emergente es paralelo al rayo incidente y está desplazado lateralmente.
:::

::::teorema{#spostamento-lastra titolo="Desplazamiento lateral en una lámina"}
Un rayo atraviesa una lámina de caras paralelas de espesor $t$ e índice $n$, rodeada de aire, con un ángulo de incidencia $\theta_1$ y un ángulo interior $\theta_2$. El rayo emergente es paralelo al incidente y la distancia entre las dos rectas es
$$
d=\frac{t\,\sin(\theta_1-\theta_2)}{\cos\theta_2},\qquad \sin\theta_2=\frac{\sin\theta_1}{n}.
$$
La fórmula permite calcular cuánto se desplaza un rayo que atraviesa un vidrio plano, por ejemplo, un portaobjetos de microscopio.

::grafico{assi=0 uguale=1 poligoni="-3.2,0 3.6,0 3.6,-2 -3.2,-2" segmenti="0,1.7,0,-2.2;1.069,-1,1.069,-3.2;2.6,-2.6,0,0;1.069,-2,1.5345,-1.5345" vettori="-2.2,2.2,0,0;0,0,1.069,-2;1.069,-2,3.069,-4" etichette="-2.9,1.9,aire;-2.9,-1.6,vidrio;-0.45,1.3,θ₁;0.2,-0.7,θ₂;1.85,-1.45,d;3,-0.4,t = 2 cm" xmin=-3.4 xmax=3.9 ymin=-4.3 ymax=2.7 titolo="El rayo emergente es paralelo al rayo incidente. Para $t=2{,}0\,\mathrm{cm}$, $n=1{,}50$ y $\theta_1=45^\circ$, el desplazamiento $d$ vale aproximadamente $0{,}66\,\mathrm{cm}$."}

:::dimostrazione
Sea $A$ el punto en el que el rayo entra en la lámina y $B$ aquel por el que sale. Dentro de la lámina, el rayo forma el ángulo $\theta_2$ con la normal, perpendicular a las caras, y atraviesa el espesor $t$, por lo que $\overline{AB}=\dfrac{t}{\cos\theta_2}$. La prolongación del rayo incidente pasa por $A$ y forma el ángulo $\theta_1$ con la normal. En cambio, el segmento $AB$ forma el ángulo $\theta_2$ con la misma dirección, por lo que el ángulo entre $AB$ y la prolongación es $\theta_1-\theta_2$.

En la segunda interfaz, la ley de Snell da $n\sin\theta_2=\sin\theta_3$ con $\sin\theta_2=\dfrac{\sin\theta_1}{n}$, por lo que $\theta_3=\theta_1$ y el rayo emergente es paralelo a la prolongación del rayo incidente. La distancia entre las dos rectas paralelas es la distancia de $B$ a la prolongación, es decir, $d=\overline{AB}\,\sin(\theta_1-\theta_2)$. Al sustituir la expresión de $\overline{AB}$ se obtiene la fórmula.
:::
::::

:::esempio{titolo="Rayo que atraviesa un vidrio plano"}
Un rayo incide sobre una lámina de vidrio con $n=1{,}50$ y $t=2{,}0\,\mathrm{cm}$ con un ángulo de incidencia $\theta_1=45^\circ$.
$$
\begin{aligned}
\sin\theta_2&=\frac{\sin45^\circ}{1{,}50}\simeq0{,}471
\quad\Rightarrow\quad\theta_2\simeq28{,}1^\circ\\[6pt]
d&=\frac{2{,}0\,\mathrm{cm}\cdot\sin(45^\circ-28{,}1^\circ)}{\cos28{,}1^\circ}
 \simeq0{,}66\,\mathrm{cm}.
\end{aligned}
$$
Con incidencia normal, $\theta_1=\theta_2=0^\circ$ y $d=0$. Con $\theta_1=45^\circ$, el desplazamiento es aproximadamente un tercio del espesor.
:::

## Reflexión total

::::teorema{#angolo-limite titolo="Condición para la reflexión interna total"}
En el paso de un medio de índice $n_1$ a otro de índice $n_2<n_1$, el **ángulo límite** $\theta_c$ cumple
$$
\theta_c=\arcsin\left(\frac{n_2}{n_1}\right).
$$
Para $\theta_1<\theta_c$ existe un rayo transmitido, para $\theta_1=\theta_c$ la dirección límite es rasante y para $\theta_1>\theta_c$ se produce reflexión interna total en el modelo sin absorción.

:::dimostrazione
La ley de Snell exige que $\sin\theta_2=\dfrac{n_1}{n_2}\sin\theta_1$. Para $n_1>n_2$, el segundo miembro crece hasta superar $1$. El límite se alcanza cuando $\theta_2=90^\circ$, de donde $n_1\sin\theta_c=n_2$. El seno de un ángulo real no supera $1$, por lo que, más allá de $\theta_c$, no hay un rayo transmitido que se propague.
:::
::::

:::esempio{titolo="Vidrio, aire y fibras ópticas"}
Para un vidrio de índice $1{,}50$ y aire de índice $1{,}00$ se obtiene $\theta_c=\arcsin\left(\dfrac{1}{1{,}50}\right)\simeq41{,}8^\circ$. Para un ángulo de incidencia de $45^\circ$, la reflexión es total. Para un ángulo de incidencia de $30^\circ$, el rayo transmitido existe y forma un ángulo de unos $48{,}6^\circ$ con la normal.

::grafico{assi=0 uguale=1 linee="-3.5,0 3.5,0" segmenti="0,-1.2,0,3" vettori="-2.4,2.4,0,0;0,0,2.4,2.4" etichette="-2.55,2.85,vidrio;-2.55,-0.55,aire;0.45,2.66,normal;-0.9,1.4,45°;0.9,1.4,45°" xmin=-4 xmax=4 ymin=-1.4 ymax=3.4 titolo="Al pasar del vidrio al aire a $45^\circ$, los rayos incidente y reflejado permanecen en el vidrio."}

En una fibra, el núcleo tiene un índice mayor que el revestimiento. Un rayo se mantiene en el núcleo mientras los ángulos de incidencia en la superficie de separación superen el ángulo límite, siempre medido desde la normal a esa superficie.
:::

:::esempio{titolo="Círculo luminoso en la superficie del agua"}
Una fuente puntual se encuentra a una profundidad $h=1{,}0\,\mathrm m$ bajo la superficie en reposo de una piscina ($n=1{,}33$). Por la superficie sale la luz de los rayos con $\theta_1\le\theta_c$, donde
$$
\theta_c=\arcsin\left(\frac{1}{1{,}33}\right)\simeq48{,}8^\circ.
$$
El rayo con ángulo de incidencia $\theta_c$ llega a la superficie a una distancia $r=h\tan\theta_c$ de la vertical de la fuente, por lo que
$$
r=1{,}0\,\mathrm m\cdot\tan48{,}8^\circ\simeq1{,}14\,\mathrm m.
$$
Desde el exterior, la fuente solo se ve a través de un círculo de radio $1{,}14\,\mathrm m$. Los rayos más inclinados se reflejan totalmente hacia el fondo.

::grafico{assi=0 uguale=1 poligoni="-3.2,0 3.8,0 3.8,-2.1 -3.2,-2.1" vettori="0,-1,1.14,0;0,-1,-1.14,0;1.14,0,2.4,0;-1.14,0,-2.4,0;0,-1,1.8,0;1.8,0,3.6,-1" segmenti="0,0,0,-1;0,0.12,1.14,0.12" punti="0,-1,pieno,S" etichette="-2.9,0.45,aire;-2.9,-1.8,agua;-0.45,-0.5,h;0.5,0.3,r" xmin=-3.4 xmax=4 ymin=-2.3 ymax=0.8 titolo="Los rayos límite salen rasantes a la superficie. El rayo más inclinado se refleja hacia el fondo."}
:::

:::attenzione
El ángulo límite solo existe al pasar a un medio de índice menor. Del aire al vidrio, incluso con $\theta_1=89^\circ$ se tiene $\sin\theta_2=\dfrac{\sin89^\circ}{1{,}50}\simeq0{,}667$, por lo que $\theta_2\simeq41{,}8^\circ$ y el rayo siempre entra en el vidrio.
:::

## Imágenes y trazado de rayos

:::definizione{#immagini titolo="Imagen real y virtual"}
Una imagen es **real** cuando se encuentran los rayos emergentes que proceden de un mismo punto del objeto. Una pantalla situada en la intersección intercepta la luz justo allí. La imagen es **virtual** cuando se encuentran las prolongaciones hacia atrás de los rayos. La luz puede llegar al ojo, que atribuye al haz divergente un origen aparente.

En una lente delgada convergente, un rayo incidente paralelo al eje se desvía hacia el foco del lado de salida. Un rayo que atraviesa el centro óptico sigue en línea recta en primera aproximación. Al trazar estos dos rayos desde el extremo superior del objeto se determina el extremo superior de la imagen. En una lente divergente, el rayo que entra paralelo al eje sale como si procediera del foco del lado de entrada.

Estas construcciones utilizan la aproximación **paraxial**, válida para rayos próximos al eje y poco inclinados.
:::

:::esempio{#profondita-apparente titolo="Profundidad aparente"}
Un objeto situado bajo una superficie plana puede parecer menos profundo a un observador en el aire. El líquido tiene índice $n_1$ y el aire, $n_2$. Sean $d$ la profundidad real y $x$ la distancia horizontal que recorre el rayo antes de atravesar la superficie. El rayo en el líquido cumple $x=d\tan\theta_1$. La prolongación del rayo en el aire corta la vertical del objeto a una profundidad $d'$ y cumple $x=d'\tan\theta_2$.

Para ángulos pequeños, $\tan\theta$ es aproximadamente igual a $\sin\theta$. La ley de Snell permite, por tanto, escribir
$$
d'=d\frac{\tan\theta_1}{\tan\theta_2}\simeq d\frac{n_2}{n_1}.
$$
Una moneda situada a $12\,\mathrm{cm}$ de profundidad en un líquido de índice $1{,}50$, observada desde el aire casi a lo largo de la normal, parece estar, por tanto, a unos $8\,\mathrm{cm}$. La aproximación es válida para una observación casi perpendicular a la superficie.

::grafico{assi=0 uguale=1 poligoni="-2.5,0 3.5,0 3.5,-3.6 -2.5,-3.6" vettori="0,-3,1.092,0;1.092,0,2.133,1.74" segmenti="1.092,0,0,-1.827;0,0.6,0,-3.4;-0.7,0,-0.7,-1.827;-1.3,0,-1.3,-3" punti="0,-3,pieno,O;0,-1.827,vuoto,O′" etichette="-2.2,0.5,aire;-2.2,-3.4,líquido;-0.55,-1,d′;-1.15,-1.5,d;1.5,0.3,θ₂;0.3,-0.9,θ₁" xmin=-2.7 xmax=3.7 ymin=-3.8 ymax=2.3 titolo="El rayo de salida se prolonga hacia atrás hasta $O'$, a una profundidad $d'<d$. Para ángulos pequeños, $\dfrac{d'}{d}\simeq\dfrac{n_2}{n_1}$."}
:::

## Lentes delgadas

::::teorema{#lenti titolo="Ecuación de las lentes y aumento"}
Para una lente delgada en el aire con un objeto real se toma $p>0$. La distancia de la imagen $q$ es positiva para una imagen real en el lado de salida y negativa para una virtual en el lado del objeto. La distancia focal $f$ es positiva para una lente convergente y negativa para una divergente. Si $p\ne f$, se cumple
$$
\begin{aligned}
\frac{1}{f}&=\frac{1}{p}+\frac{1}{q}\\[6pt]
q&=\frac{fp}{p-f}\\[6pt]
M&=\frac{h'}{h}=-\frac{q}{p}.
\end{aligned}
$$
Las alturas del objeto y de la imagen son $h$ y $h'$, medidas desde el mismo eje. Un aumento transversal $M$ positivo indica una imagen derecha y uno negativo, una imagen invertida. El módulo $|M|$ es la razón entre los tamaños.

:::dimostrazione
Para una lente convergente y una imagen real, el rayo que pasa por el centro óptico forma dos triángulos semejantes de bases $p$ y $q$. Por tanto, la razón entre las alturas con signo es $M=-\dfrac{q}{p}$. El rayo que entra paralelo al eje parte de la altura $h$ en la lente y pasa por el foco a una distancia $f$. A la distancia $q$, su altura es $h'=h\left(1-\dfrac{q}{f}\right)$. Al igualar los dos valores de $M$ y dividir por $q$ se obtiene
$$
-\frac{1}{p}=\frac{1}{q}-\frac{1}{f}.
$$
La expresión con distancias con signo también es válida cuando la intersección se obtiene mediante las prolongaciones.
:::
::::

:::esempio{titolo="Una imagen recogida en la pantalla"}
Con $f=10\,\mathrm{cm}$ y $p=30\,\mathrm{cm}$ se obtiene
$$
q=\frac{10\cdot30}{30-10}\,\mathrm{cm}=15\,\mathrm{cm},
\qquad
M=-\frac{15}{30}=-0{,}50.
$$
La pantalla se coloca a $15\,\mathrm{cm}$ en el lado de salida. La imagen está invertida y su altura en valor absoluto es la mitad de la del objeto.

::grafico{assi=0 uguale=1 linee="-6.8,0 4.3,0;0,-2 0,2.1" unicolore=1 vettori="-6,0,-6,1.5;3,0,3,-0.75;-6,1.5,0,1.5;0,1.5,3,-0.75;-6,1.5,0,0;0,0,3,-0.75" punti="-2,0,pieno,F₁;2,0,pieno,F₂" etichette="-5.6,2,objeto;3.15,0.5,pantalla" xmin=-7.3 xmax=4.6 ymin=-2.2 ymax=2.6 titolo="Los dos rayos parten del extremo superior del objeto y se encuentran por debajo del eje. El objeto está a $3f$ y la imagen, a $\dfrac{3}{2}f$."}
:::

:::osservazione{titolo="Posición y tamaño de la imagen"}
En una lente convergente, para $p>f$ se cumple $q>0$. Cuando $p=2f$ se obtienen $q=2f$ y $M=-1$. Para $f<p<2f$, la imagen real es aumentada y para $p>2f$, reducida. A medida que el objeto se acerca al foco desde el exterior, el denominador $p-f$ disminuye hasta cero y $q$ aumenta. Para $p=f$, los rayos emergen paralelos y la imagen está en el infinito.

::grafico{f="10*x/(x-10)" xmin=0 xmax=50 ymin=0 ymax=50 nomi="p,q (cm)" asintoti="x=10;y=10" punti="20,20,pieno;30,15,pieno" titolo="Distancia de la imagen en función de la distancia del objeto para $f=10\,\mathrm{cm}$. En $p=20\,\mathrm{cm}$ se tiene $q=20\,\mathrm{cm}$. Para $p\to\infty$, la distancia $q$ tiende a $f$."}

Para $0<p<f$, la fórmula da $q<0$ y $M>1$. Con $p=5{,}0\,\mathrm{cm}$ y $f=10\,\mathrm{cm}$ se obtienen $q=-10\,\mathrm{cm}$ y $M=+2{,}0$. En una lente divergente se puede escribir $f=-|f|$, por lo que $q=-\dfrac{|f|p}{p+|f|}$ y $M=\dfrac{|f|}{p+|f|}$. La imagen de un objeto real siempre es virtual, derecha y reducida, con $|q|<|f|$.
:::

:::esempio{titolo="Lente divergente"}
Con una lente divergente de $f=-3{,}0\,\mathrm{cm}$ y un objeto de $1{,}2\,\mathrm{cm}$ de altura situado a $p=6{,}0\,\mathrm{cm}$ se obtiene
$$
q=\frac{(-3{,}0)\cdot6{,}0}{6{,}0-(-3{,}0)}\,\mathrm{cm}=-2{,}0\,\mathrm{cm},
\qquad
M=-\frac{-2{,}0}{6{,}0}=+\frac{1}{3}.
$$
La imagen es virtual, derecha y de altura $0{,}40\,\mathrm{cm}$. Se encuentra en el lado del objeto, entre la lente y el foco $F$. El rayo paralelo al eje sale divergente y su prolongación pasa por $F$.

::grafico{assi=0 uguale=1 linee="-6.8,0 4,0;0,-2 0,2" unicolore=1 vettori="-6,0,-6,1.2;-6,1.2,0,1.2;0,1.2,3,2.4;-6,1.2,3,-0.6" segmenti="0,1.2,-3,0;-2,0,-2,0.4" punti="-3,0,pieno,F;3,0,pieno,F′;-2,0.4,vuoto" etichette="-5.6,1.7,objeto;-3.6,-0.5,imagen virtual" xmin=-7.2 xmax=4.3 ymin=-1.4 ymax=2.8 titolo="El rayo paralelo al eje diverge y su prolongación, trazada con una línea discontinua, pasa por $F$. El rayo central no se desvía. Las prolongaciones se encuentran en la imagen virtual."}
:::

:::esempio{titolo="Dos posiciones de la lente"}
Un objeto y una pantalla están separados por una distancia $D=80\,\mathrm{cm}$. Una lente convergente con $f=15\,\mathrm{cm}$ forma la imagen en la pantalla cuando $p+q=D$. Se sustituye $q=\dfrac{fp}{p-f}$ y se multiplica por $p-f$.
$$
\begin{aligned}
p+\frac{fp}{p-f}&=D\\[6pt]
p^2-Dp+Df&=0\\[6pt]
p&=\frac{D\pm\sqrt{D^2-4Df}}{2}
 =\frac{80\pm\sqrt{6400-4800}}{2}\,\mathrm{cm}
 =\frac{80\pm40}{2}\,\mathrm{cm}.
\end{aligned}
$$
Las soluciones son $p=60\,\mathrm{cm}$ con $q=20\,\mathrm{cm}$ y $M=-\dfrac{1}{3}$, o bien $p=20\,\mathrm{cm}$ con $q=60\,\mathrm{cm}$ y $M=-3$. Por tanto, existen dos posiciones de la lente, una con la imagen reducida y otra con la imagen aumentada. El discriminante $D^2-4Df$ solo es no negativo para $D\ge4f$, por lo que la distancia mínima entre el objeto y la pantalla es $4f=60\,\mathrm{cm}$.
:::

:::attenzione
El signo de $M$ y su módulo tienen significados distintos. El signo indica si la imagen es derecha o invertida y el módulo indica por qué factor cambia el tamaño. Con $M=-3$, la imagen está invertida y tiene el triple de tamaño. Con $M=+\dfrac{1}{3}$, es derecha y mide la tercera parte. Por tanto, un valor negativo no indica que la imagen sea reducida.
:::

## Espejos esféricos

::::teorema{#specchi titolo="Espejos cóncavos y convexos"}
Para un espejo esférico en la aproximación paraxial, el módulo de la distancia focal es la mitad del radio de curvatura $R$. Según el convenio adoptado, $f>0$ para un espejo cóncavo y $f<0$ para uno convexo. Para un objeto real delante del espejo, $p>0$. La distancia $q$ es positiva si la imagen es real y está delante del espejo, y negativa si es virtual y está detrás.
$$
|f|=\frac{R}{2},\qquad
\frac{1}{f}=\frac{1}{p}+\frac{1}{q},\qquad
M=-\frac{q}{p}.
$$
Un valor positivo de $q$ indica el lado por el que salen los rayos. En el espejo es el lado situado delante de la superficie, porque la luz se refleja. En la lente es el lado situado más allá de la lente, porque la luz se transmite.

:::dimostrazione
Se considera un espejo cóncavo de vértice $V$ y centro de curvatura $C$, con $R=\overline{VC}$, y un objeto $O$ situado en el eje con $p>R$. Un rayo procedente de $O$ incide sobre el espejo en $P$, a una pequeña altura $y$ del eje, y el rayo reflejado corta el eje en $I$. Sean $\alpha$, $\beta$ y $\gamma$ los ángulos que forman las rectas $PO$, $PC$ y $PI$ con el eje y $\theta$ el ángulo de incidencia, igual al de reflexión porque la normal en $P$ es la recta $PC$.

En el triángulo $OPC$, el ángulo $\beta$ es exterior, por lo que $\beta=\alpha+\theta$. En el triángulo $CPI$, el ángulo $\gamma$ es exterior, por lo que $\gamma=\beta+\theta$. Al eliminar $\theta$ se obtiene $\alpha+\gamma=2\beta$.

Para rayos próximos al eje, los ángulos son pequeños, por lo que $\alpha\simeq\dfrac{y}{p}$, $\beta\simeq\dfrac{y}{R}$ y $\gamma\simeq\dfrac{y}{q}$. Al sustituir y dividir por $y$ se obtiene
$$
\frac{1}{p}+\frac{1}{q}=\frac{2}{R}.
$$
Para un valor de $p$ muy grande, los rayos incidentes son paralelos al eje y $q=\dfrac{R}{2}$. Esta distancia es la distancia focal, por lo que $f=\dfrac{R}{2}$ y $\dfrac{1}{f}=\dfrac{1}{p}+\dfrac{1}{q}$. Los casos con $p<R$ se tratan del mismo modo, utilizando las distancias con signo.

El rayo que incide en el vértice encuentra la normal a lo largo del eje, por lo que forma el mismo ángulo con el eje antes y después de la reflexión. Si el objeto tiene altura $h$ y la imagen real tiene altura $h'<0$, los triángulos rectángulos de catetos $p$, $h$ y $q$, $-h'$ son semejantes, de donde $\dfrac{h'}{h}=-\dfrac{q}{p}$.
:::
::::

:::esempio{titolo="De la superficie a la imagen"}
Un espejo cóncavo con $R=40\,\mathrm{cm}$ tiene una distancia focal $f=20\,\mathrm{cm}$. Con $p=60\,\mathrm{cm}$ se obtienen $q=30\,\mathrm{cm}$ y $M=-0{,}50$. Por tanto, la imagen está delante del espejo, invertida y reducida. Para un espejo convexo del mismo radio se cumple $f=-20\,\mathrm{cm}$. Para el mismo objeto se obtienen $q=-15\,\mathrm{cm}$ y $M=+0{,}25$, por lo que la imagen está detrás del espejo, derecha y reducida. Para un objeto real, un espejo convexo siempre da una imagen con estas propiedades y $|q|<|f|$. La imagen reducida permite ver una región más amplia, como ocurre en un espejo retrovisor.

::grafico{assi=0 uguale=1 linee="-1,0 7.4,0" curve="4-4*cos(t),4*sin(t),-0.4,0.4" unicolore=1 vettori="6,0,6,0.8;0,0.8,3,-0.4;6,0.8,0,0;0,0,3,-0.4;3,0,3,-0.4" segmenti="6,0.8,0,0.8" punti="2,0,pieno,F;4,0,pieno,C" etichette="6.2,0.9,objeto;3.1,-0.75,imagen" xmin=-1 xmax=7.6 ymin=-1.2 ymax=1.5 titolo="En un espejo cóncavo con $R=40\,\mathrm{cm}$ y un objeto a $60\,\mathrm{cm}$, la imagen real e invertida se forma a $30\,\mathrm{cm}$ delante del espejo, entre $F$ y $C$. Las alturas están ampliadas en relación con las distancias."}
:::

:::esempio{titolo="Espejo de maquillaje"}
Un espejo cóncavo con $R=60\,\mathrm{cm}$ tiene $f=30\,\mathrm{cm}$. Un rostro situado a $p=10\,\mathrm{cm}$, es decir, entre el espejo y el foco, produce
$$
q=\frac{30\cdot10}{10-30}\,\mathrm{cm}=-15\,\mathrm{cm},
\qquad
M=-\frac{-15}{10}=+1{,}5.
$$
La imagen es virtual, está a $15\,\mathrm{cm}$ detrás del espejo, es derecha y tiene un aumento de una vez y media.
:::

## Potencia óptica e instrumentos

:::definizione{#diottrie titolo="Potencia de una lente"}
La **potencia óptica** es el inverso de la distancia focal expresada en metros. Se mide en dioptrías, de símbolo $\mathrm D$ y valor unitario igual a $1\,\mathrm{m^{-1}}$.
$$
D=\frac{1}{f}.
$$
Una lente convergente de $f=25\,\mathrm{cm}=0{,}25\,\mathrm m$ tiene una potencia $D=+4{,}0\,\mathrm D$. Una lente divergente de $f=-0{,}50\,\mathrm m$ tiene una potencia $D=-2{,}0\,\mathrm D$. Para dos lentes delgadas en contacto en el mismo medio, las potencias se suman. La combinación de estas dos lentes tiene potencia $+2{,}0\,\mathrm D$ y distancia focal $0{,}50\,\mathrm m$. Si la suma es cero, el sistema es afocal en el modelo de lentes delgadas.
:::

:::richiamo{titolo="Ecuación de las lentes"}
Una lente delgada de distancia focal $f$ forma, de un objeto situado a una distancia $p$, una imagen a una distancia $q$ tal que $\dfrac{1}{f}=\dfrac{1}{p}+\dfrac{1}{q}$. Si el objeto es virtual, es decir, si los rayos incidentes convergen hacia un punto situado más allá de la lente, se usa $p<0$.
:::

::::teorema{#lenti-a-contatto titolo="Suma de las potencias de lentes en contacto"}
Dos lentes delgadas en contacto, de potencias $D_1=\dfrac{1}{f_1}$ y $D_2=\dfrac{1}{f_2}$, equivalen a una lente delgada de potencia
$$
D=D_1+D_2.
$$
El resultado permite sustituir un par de lentes por una sola y sumar las potencias sin calcular las imágenes intermedias. Dos lentes de $+4{,}0\,\mathrm D$ y $+1{,}0\,\mathrm D$ equivalen a una lente de $+5{,}0\,\mathrm D$, es decir, a una distancia focal de $0{,}20\,\mathrm m$.

:::dimostrazione
La primera lente forma, de un objeto situado a una distancia $p$, una imagen a una distancia $q_1$, con $\dfrac{1}{f_1}=\dfrac{1}{p}+\dfrac{1}{q_1}$. Las lentes son delgadas y están en contacto, por lo que las distancias a la primera lente y a la segunda coinciden. La imagen de la primera lente hace de objeto para la segunda, con $p_2=-q_1$. Si $q_1>0$, los rayos convergen más allá de la segunda lente y el objeto es virtual. Si $q_1<0$, el objeto es real.

Para la segunda lente se cumple $\dfrac{1}{f_2}=\dfrac{1}{p_2}+\dfrac{1}{q}=-\dfrac{1}{q_1}+\dfrac{1}{q}$, donde $q$ es la distancia final de la imagen. Al sumar miembro a miembro las dos ecuaciones, los términos que contienen $q_1$ se anulan y queda
$$
\frac{1}{f_1}+\frac{1}{f_2}=\frac{1}{p}+\frac{1}{q}.
$$
Esta es la ecuación de una sola lente con $\dfrac{1}{f}=\dfrac{1}{f_1}+\dfrac{1}{f_2}$, es decir, $D=D_1+D_2$.
:::
::::

:::esempio{titolo="Lentes correctoras"}
Se desprecia la distancia entre la lente y el ojo. Un ojo miope ve con nitidez hasta $0{,}50\,\mathrm m$. Los objetos lejanos, con $\dfrac{1}{p}\simeq0$, deben tener una imagen virtual a $0{,}50\,\mathrm m$, por lo que $q=-0{,}50\,\mathrm m$ y
$$
D=\frac{1}{p}+\frac{1}{q}\simeq-\frac{1}{0{,}50\,\mathrm m}=-2{,}0\,\mathrm D.
$$
Un ojo hipermétrope tiene el punto próximo a $1{,}00\,\mathrm m$ y debe leer a $p=0{,}25\,\mathrm m$, con una imagen virtual a $q=-1{,}00\,\mathrm m$.
$$
D=\frac{1}{0{,}25\,\mathrm m}-\frac{1}{1{,}00\,\mathrm m}=+3{,}0\,\mathrm D.
$$
La lente para el ojo miope es divergente y la del ojo hipermétrope es convergente.
:::

:::osservazione
En una cámara fotográfica, el objetivo forma una imagen real en el sensor. Cuando la distancia al objeto es grande, $\dfrac{1}{p}$ es pequeño y la distancia de la imagen se aproxima a $f$. Para enfocar un sujeto más cercano, una lente de distancia focal fija requiere una distancia de la imagen mayor. En el ojo, la posición de la retina es fija, por lo que la acomodación modifica la potencia del sistema óptico. En una lupa, el objeto está entre la lente y el foco y la imagen es virtual.
:::
