---
titolo: Óptica geométrica y ondulatoria
sommario: Cómo se refleja y se refracta la luz según las leyes de Snell, cómo forman imágenes los espejos y las lentes delgadas y cómo revelan la interferencia, la difracción y la polarización la naturaleza ondulatoria de la luz.
---

## Luz, rayos e índice de refracción

:::richiamo{titolo="Ondas electromagnéticas"}
La luz es una onda electromagnética transversal que en el vacío se propaga con velocidad $c = 3{,}00 \cdot 10^{8}\,\mathrm{m/s}$. La longitud de onda $\lambda$ y la frecuencia $\nu$ están relacionadas mediante $c = \lambda\,\nu$. Las longitudes de onda de la luz visible están comprendidas entre unos $400\,\mathrm{nm}$ (violeta) y $700\,\mathrm{nm}$ (rojo). Véase el tema sobre las ecuaciones de Maxwell y las ondas electromagnéticas.
:::

:::definizione{#ottica-geometrica titolo="Rayo luminoso y óptica geométrica"}
Un **rayo luminoso** es una línea orientada, perpendicular en cada punto a los frentes de onda, es decir, a las superficies de fase constante, que indica la dirección de propagación. En un medio homogéneo los rayos son rectilíneos. La **óptica geométrica** describe la luz únicamente mediante rayos y es una aproximación válida cuando las aberturas y los obstáculos tienen dimensiones mucho mayores que la longitud de onda. Cuando las dimensiones son comparables a $\lambda$, se observan la interferencia y la difracción, que son el objeto de estudio de la **óptica ondulatoria**. Estos fenómenos también se aprecian con rendijas de unas décimas de milímetro de anchura.
:::

:::definizione{#indice-di-rifrazione titolo="Índice de refracción"}
En un medio transparente homogéneo, la luz se propaga con una velocidad $v$ menor que $c$. El **índice de refracción** del medio es el número adimensional
$$
n = \frac{c}{v} \geq 1 .
$$
En el vacío $n = 1$, en el aire $n \approx 1{,}0003$, que en los problemas se aproxima por $1{,}00$, en el agua $n = 1{,}33$, en el vidrio común $n \approx 1{,}5$ y en el diamante $n = 2{,}42$. De dos medios, se llama *más refringente* al de mayor índice. En el agua, por ejemplo, $v = \dfrac{c}{1{,}33} \approx 2{,}26 \cdot 10^{8}\,\mathrm{m/s}$.
:::

:::teorema{#lunghezza-onda-nel-mezzo titolo="Frecuencia y longitud de onda en un medio"}
Cuando la luz pasa de un medio a otro, la frecuencia $\nu$ permanece constante porque la fija la fuente y los campos a ambos lados de la superficie de separación oscilan al mismo ritmo. Por tanto, en un medio de índice $n$ la longitud de onda es
$$
\lambda_n = \frac{v}{\nu} = \frac{c}{n\,\nu} = \frac{\lambda}{n} ,
$$
donde $\lambda$ es la longitud de onda en el vacío. Una luz de $600\,\mathrm{nm}$ en el vacío tiene en el agua $\lambda_n = \dfrac{600}{1{,}33}\,\mathrm{nm} \approx 451\,\mathrm{nm}$.
:::

## Reflexión y refracción

Cuando un rayo incide sobre la superficie de separación entre dos medios transparentes, una parte de la luz vuelve al primer medio y otra entra en el segundo cambiando de dirección. Los ángulos se miden respecto a la normal a la superficie en el punto de incidencia y el **plano de incidencia** es el que contiene el rayo incidente y la normal.

:::teorema{#legge-della-riflessione titolo="Ley de la reflexión"}
Es una ley experimental. El rayo reflejado está en el plano de incidencia, al otro lado de la normal respecto al rayo incidente, y el ángulo de reflexión es igual al ángulo de incidencia:
$$
\theta_1' = \theta_1 .
$$
La ley es válida para toda superficie reflectante, plana o curva, y es la base de la teoría de los espejos.
:::

:::teorema{#legge-di-snell titolo="Ley de Snell"}
Es una ley experimental. Un rayo que pasa de un medio de índice $n_1$ a un medio de índice $n_2$ se refracta en el plano de incidencia, al otro lado de la normal, y el ángulo de incidencia $\theta_1$ y el ángulo de refracción $\theta_2$ satisfacen
$$
n_1 \sin\theta_1 = n_2 \sin\theta_2 .
$$
La ley de la reflexión y esta ley constituyen las **leyes de Snell**. Con esta última se puede calcular la dirección del rayo refractado. Para un rayo que pasa del aire al vidrio con $n_2 = 1{,}50$ y $\theta_1 = 45^\circ$ se tiene $\sin\theta_2 = \dfrac{\sin 45^\circ}{1{,}50} \approx 0{,}471$, por lo que $\theta_2 \approx 28{,}1^\circ$.

::grafico{assi=0 uguale=1 poligoni="-4,0 4,0 4,-3 -4,-3" linee="-4,0 4,0" segmenti="0,-3,0,3" vettori="-2.83,2.83,0,0;0,0,2.83,2.83;0,0,1.41,-2.65" etichette="-0.65,1.2,θ₁;0.3,1.2,θ₁;0.12,-1.3,θ₂;-3.7,0.35,n₁;-3.7,-0.65,n₂;-3.4,2.45,I;2.15,2.45,R;1.55,-2.1,T" xmin=-4.2 xmax=4.2 ymin=-3.2 ymax=3.3 titolo="Rayos incidente (I), reflejado (R) y refractado (T). Los ángulos se miden respecto a la normal, representada con una línea discontinua. Con $n_2 > n_1$, el rayo refractado se acerca a la normal"}

:::

:::osservazione{#verso-della-deviazione titolo="Sentido de la desviación"}
De la ley de Snell se deduce que $\sin\theta_2 = \dfrac{n_1}{n_2}\sin\theta_1$, y el seno es creciente entre $0$ y $\dfrac{\pi}{2}$.

- Si $n_2 > n_1$, entonces $\theta_2 < \theta_1$, por lo que el rayo que entra en un medio más refringente se **acerca** a la normal.
- Si $n_2 < n_1$, entonces $\theta_2 > \theta_1$, por lo que el rayo se aleja de la normal.
- Si $\theta_1 = 0$, entonces $\theta_2 = 0$, por lo que el rayo perpendicular a la superficie no se desvía.

Al atravesar capas de caras paralelas, la magnitud $n \sin\theta$ se conserva en cada superficie, por lo que el ángulo en el último medio depende únicamente de los índices del primero y del último.
:::

:::osservazione{#dispersione titolo="Dispersión de la luz"}
El índice de refracción depende de la longitud de onda. En el vidrio y en el agua disminuye al aumentar $\lambda$, por lo que la luz violeta se desvía más que la roja. Debido a esta **dispersión**, un prisma separa la luz blanca en sus colores. En los problemas en que el índice se expresa mediante un solo número se desprecia la dispersión.
:::

::::teorema{#lamina-a-facce-parallele titolo="Lámina de caras paralelas"}
Considérese una lámina transparente de espesor $t$ e índice $n$, de dos caras planas paralelas, situada en el aire, y un rayo que incide sobre la primera cara con un ángulo $\theta_1$. Entonces el rayo emerge **paralelo** al rayo incidente, desplazado lateralmente una distancia
$$
d = \frac{t \sin(\theta_1 - \theta_2)}{\cos\theta_2} , \qquad \sin\theta_2 = \frac{\sin\theta_1}{n} .
$$
Por este motivo, el vidrio de una ventana no altera la dirección en la que se ven los objetos. Con $t = 1{,}0\,\mathrm{cm}$, $n = 1{,}50$ y $\theta_1 = 45^\circ$ se tiene $\theta_2 \approx 28{,}1^\circ$ y $d \approx 0{,}33\,\mathrm{cm}$.

:::dimostrazione
Las normales a las dos caras son paralelas, por lo que el rayo interior incide sobre la segunda cara con el mismo ángulo $\theta_2$ con el que se ha refractado en la primera. La **ley de Snell** aplicada a las dos caras da $\sin\theta_1 = n \sin\theta_2 = \sin\theta_3$, por lo que $\theta_3 = \theta_1$ y el rayo emergente es paralelo al incidente.

Sean $A$ y $B$ los puntos de entrada y de salida. El segmento $AB$ forma con la normal el ángulo $\theta_2$ y atraviesa el espesor $t$, por lo que $AB = \dfrac{t}{\cos\theta_2}$. El desplazamiento $d$ es la distancia de $B$ a la prolongación del rayo incidente, que pasa por $A$ y forma con $AB$ el ángulo $\theta_1 - \theta_2$. Por tanto, $d = AB \sin(\theta_1 - \theta_2)$.
:::
::::

## Reflexión total

::::teorema{#angolo-limite titolo="Reflexión total y ángulo límite"}
Considérese un rayo que pasa de un medio de índice $n_1$ a un medio *menos* refringente, de índice $n_2 < n_1$. El **ángulo límite** es el ángulo $\theta_c$ tal que
$$
\sin\theta_c = \frac{n_2}{n_1} .
$$
Para $\theta_1 = \theta_c$, el rayo refractado es rasante a la superficie. Para $\theta_1 > \theta_c$, no existe rayo refractado y toda la luz se refleja. Este fenómeno se denomina **reflexión total** y guía la luz en las fibras ópticas. Entre el agua y el aire $\theta_c = \arcsin\dfrac{1}{1{,}33} \approx 48{,}8^\circ$, y entre el vidrio de $n = 1{,}50$ y el aire $\theta_c \approx 41{,}8^\circ$. Por tanto, un rayo que incide a $45^\circ$ en la cara interna de un prisma de vidrio se refleja por completo.

::grafico{assi=0 uguale=1 poligoni="-1,0 7,0 7,-2.6 -1,-2.6" linee="-1,0 7,0" segmenti="2.28,-2.4,2.28,1.2;3.76,-2.4,3.76,1.2" vettori="0,-2,0.93,0;0.93,0,2.17,1.82;0,-2,2.28,0;2.28,0,4.6,0.02;0,-2,3.76,0;3.76,0,6.77,-1.6" punti="0,-2,pieno,S" etichette="1.85,-0.75,θc;3.3,-0.75,θ₁;-0.8,0.3,aire;-0.8,-0.5,agua" xmin=-1.2 xmax=7.2 ymin=-2.8 ymax=2.2 titolo="Rayos emitidos por la fuente $S$ en el agua. Por debajo del ángulo límite salen refractados, para el ángulo límite $\theta_c$ salen rasantes y por encima del ángulo límite se reflejan por completo"}

:::dimostrazione
Por la **ley de Snell**, $\sin\theta_2 = \dfrac{n_1}{n_2}\sin\theta_1$, con $\dfrac{n_1}{n_2} > 1$. El segundo miembro aumenta con $\theta_1$ y vale $1$ para $\theta_1 = \theta_c$, en cuyo caso $\theta_2 = 90^\circ$. Para $\theta_1 > \theta_c$, el segundo miembro supera $1$, por lo que ningún ángulo $\theta_2$ satisface la ley de Snell y no existe rayo refractado. Se observa experimentalmente que, en ese caso, toda la energía luminosa se encuentra en el rayo reflejado. En cambio, si $n_2 > n_1$, el segundo miembro es siempre menor que $1$, por lo que la reflexión total se produce *solo* al pasar hacia un medio menos refringente.
:::
::::

:::richiamo{titolo="Aproximación para ángulos pequeños"}
Para $\theta$ en radianes, de los desarrollos de Taylor $\sin\theta = \theta + o(\theta^2)$, $\tan\theta = \theta + o(\theta^2)$ y $\cos\theta = 1 + o(\theta)$ se deducen, para $\theta$ pequeño, las aproximaciones $\sin\theta \approx \tan\theta \approx \theta$ y $\cos\theta \approx 1$. Véase el tema sobre cálculo diferencial y Taylor de Análisis Matemático I.
:::

::::teorema{#profondita-apparente titolo="Profundidad aparente"}
Considérese un objeto situado a una profundidad $h$ bajo la superficie plana de un medio de índice $n_1$ y observado desde un medio de índice $n_2$ en una dirección casi perpendicular a la superficie. Entonces la imagen del objeto se encuentra a una profundidad
$$
h' = \frac{n_2}{n_1}\, h .
$$
Visto desde el aire, el fondo de una piscina de $2{,}0\,\mathrm{m}$ de profundidad parece estar a $\dfrac{2{,}0}{1{,}33}\,\mathrm{m} \approx 1{,}5\,\mathrm{m}$.

::grafico{assi=0 uguale=1 poligoni="-3,0 3,0 3,-3.4 -3,-3.4" linee="-3,0 3,0" vettori="0,-3,1,0;1,0,1.84,1.81;0,-3,-1,0;-1,0,-1.84,1.81" segmenti="1,0,0,-2.16;-1,0,0,-2.16;0,-3.4,0,1.5" punti="0,-3,pieno,O;0,-2.16,vuoto,O′" etichette="-2.8,0.3,aire;-2.8,-0.5,agua" xmin=-3.2 xmax=3.2 ymin=-3.6 ymax=2.1 titolo="Los rayos que salen del agua parecen proceder de $O'$, más cerca de la superficie que el objeto $O$. Para rayos casi verticales $h' = \dfrac{n_2}{n_1}\,h$"}

:::dimostrazione
Un rayo que parte del objeto $O$ con un ángulo $\theta_1$ respecto a la vertical llega a la superficie a una distancia horizontal $x = h\tan\theta_1$ de la vertical que pasa por $O$ y se refracta con un ángulo $\theta_2$. Su prolongación hacia atrás corta la vertical que pasa por $O$ a una profundidad $h'$ tal que $x = h'\tan\theta_2$. Por tanto,
$$
h' = h\,\frac{\tan\theta_1}{\tan\theta_2} \approx h\,\frac{\sin\theta_1}{\sin\theta_2} = \frac{n_2}{n_1}\, h ,
$$
donde la aproximación es válida para ángulos pequeños y la última igualdad se deduce de la **ley de Snell**. El valor aproximado no depende de $\theta_1$, por lo que todos los rayos casi verticales parecen proceder del mismo punto, que es la imagen.
:::
::::

## Espejos planos y esféricos

:::definizione{#oggetto-e-immagine titolo="Objeto e imagen"}
Considérese un sistema de espejos o de lentes y un punto $P$ del que parten rayos luminosos. Si tras pasar por el sistema los rayos convergen en un punto $P'$, el punto $P'$ es una **imagen real** de $P$ y una pantalla situada en $P'$ permite recogerla. Si, por el contrario, los rayos divergen como si procedieran de $P'$, es decir, si por $P'$ pasan sus prolongaciones, $P'$ es una **imagen virtual**. El ojo la ve, pero no se puede recoger en una pantalla.
:::

:::teorema{#specchio-piano titolo="Imagen en un espejo plano"}
La imagen de un punto $P$ en un espejo plano es el punto $P'$ simétrico de $P$ respecto al espejo. La imagen es virtual, derecha y del mismo tamaño que el objeto. En efecto, por la **ley de la reflexión**, cada rayo reflejado es simétrico del rayo incidente respecto a la normal, por lo que su prolongación detrás del espejo pasa por el punto simétrico de $P$, sea cual sea el punto de incidencia.
:::

:::definizione{#specchio-sferico titolo="Espejo esférico"}
Un **espejo esférico** es un casquete esférico reflectante de radio $R$, con **centro de curvatura** $C$, **vértice** $V$ en el punto central del casquete y **eje óptico** $CV$. El espejo es *cóncavo* si refleja por el lado de $C$ y *convexo* si refleja por el lado opuesto. Se trabaja en la **aproximación paraxial**, es decir, con rayos próximos al eje y poco inclinados respecto a él, para los que son válidas las aproximaciones para ángulos pequeños.
:::

::::teorema{#equazione-degli-specchi titolo="Ecuación de los espejos esféricos"}
Considérese un espejo esférico cóncavo de radio $R$, en la aproximación paraxial, y un objeto puntual situado en el eje a una distancia $p$ del vértice. Entonces la imagen se encuentra en el eje a una distancia $q$ del vértice, con
$$
\frac{1}{p} + \frac{1}{q} = \frac{2}{R} = \frac{1}{f} , \qquad f = \frac{R}{2} .
$$
Para $p \to \infty$ se obtiene $q = f$. Los rayos paralelos al eje convergen en el **foco** $F$, a mitad de camino entre el vértice y el centro, y $f$ es la **distancia focal**. Con el convenio de signos, la ecuación también es válida para el espejo convexo, con $R$ y $f$ negativos. Para un espejo cóncavo con $R = 40\,\mathrm{cm}$ y un objeto a $60\,\mathrm{cm}$ se tiene $\dfrac{1}{q} = \dfrac{1}{20} - \dfrac{1}{60} = \dfrac{1}{30}$, por lo que $q = 30\,\mathrm{cm}$.

:::dimostrazione
Se estudia el caso en que el objeto $O$ está más allá del centro de curvatura. Los demás casos son análogos. Un rayo parte de $O$, incide sobre el espejo en el punto $A$, a una distancia $h$ del eje, y tras la reflexión corta el eje en $I$. Sean $\alpha$, $\beta$ y $\gamma$ los ángulos que las rectas $OA$, $CA$ y $IA$ forman con el eje. La recta $CA$ sigue la dirección de un radio de la esfera, por lo que es la normal en $A$, y el ángulo de incidencia $\theta$ es el ángulo entre $OA$ y $CA$.

En el triángulo $OAC$, el ángulo exterior en $C$ es la suma de los ángulos interiores no adyacentes, por lo que $\beta = \alpha + \theta$. Por la **ley de la reflexión**, el ángulo entre $CA$ y $AI$ también vale $\theta$, y en el triángulo $CAI$ el ángulo exterior en $I$ da $\gamma = \beta + \theta$. Al eliminar $\theta$ se obtiene
$$
\alpha + \gamma = 2\beta .
$$
En la aproximación paraxial los ángulos son pequeños y la distancia de $A$ al plano tangente en $V$ es despreciable, por lo que $\alpha \approx \dfrac{h}{p}$, $\beta \approx \dfrac{h}{R}$ y $\gamma \approx \dfrac{h}{q}$. Al sustituir y dividir por $h$ se obtiene el resultado buscado. El resultado no depende de $h$, por lo que todos los rayos paraxiales que salen de $O$ pasan por $I$, que es la imagen de $O$.
:::
::::

:::definizione{#convenzione-dei-segni titolo="Convenio de signos y aumento"}
Para espejos y lentes se utiliza el siguiente convenio.

- La distancia $p$ es positiva para un objeto real, situado en el lado del que procede la luz.
- La distancia $q$ es positiva para una imagen real, situada delante del espejo o detrás de la lente, y negativa para una imagen virtual.
- La distancia focal $f$ es positiva para el espejo cóncavo y para la lente convergente, y negativa para el espejo convexo y para la lente divergente.
- Las alturas $y$ del objeto y $y'$ de la imagen son positivas por encima del eje.

El **aumento lineal** es
$$
m = \frac{y'}{y} = -\frac{q}{p} .
$$
Si $m < 0$, la imagen está invertida y, si $|m| > 1$, es de mayor tamaño. En el caso del espejo, la fórmula se deduce del rayo dirigido al vértice, que se refleja simétricamente respecto al eje y forma con el objeto y la imagen dos triángulos semejantes. En el ejemplo del espejo con $R = 40\,\mathrm{cm}$ se tiene $m = -\dfrac{30}{60} = -0{,}5$, por lo que la imagen es real, invertida y de la mitad de altura que el objeto.
:::

:::osservazione{#costruzione-specchi titolo="Construcción gráfica para los espejos"}
La imagen del extremo superior de un objeto se encuentra en la intersección de dos de los rayos principales. El rayo paralelo al eje se refleja pasando por el foco. El rayo que pasa por el foco se refleja paralelo al eje. El rayo que pasa por el centro vuelve sobre sí mismo. El rayo dirigido al vértice se refleja simétricamente respecto al eje.

- Espejo cóncavo con el objeto más allá de $C$. La imagen es real, invertida y reducida, y está entre $F$ y $C$.
- Espejo cóncavo con el objeto entre $F$ y $C$. La imagen es real, invertida y aumentada, y está más allá de $C$.
- Espejo cóncavo con el objeto entre $F$ y el espejo. La imagen es virtual, derecha y aumentada.
- Espejo convexo. La imagen es siempre virtual, derecha y reducida.

::grafico{assi=0 uguale=1 curve="-6+6*cos(t),6*sin(t),-0.3,0.3" linee="-10,0 0.5,0;-9,1.5 0,1.5 -4.5,-0.75;-9,1.5 -3,0 0,-0.75 -4.5,-0.75;-9,1.5 0,0 -4.5,-0.75" vettori="-9,0,-9,1.5;-4.5,0,-4.5,-0.75" punti="-6,0,pieno,C;-3,0,pieno,F;0,0,pieno,V" etichette="-9.7,1.8,objeto;-5.3,-1.25,imagen" xmin=-10.2 xmax=1 ymin=-2.2 ymax=2.3 titolo="Espejo cóncavo con el objeto a una distancia $p = 3f$. Los rayos principales se cortan a $q = \dfrac{3}{2}\,f$, donde se forma una imagen real, invertida y reducida con $m = -\dfrac{1}{2}$"}

:::

## Lentes delgadas

:::definizione{#lente-sottile titolo="Lente delgada"}
Una **lente** es un cuerpo transparente delimitado por dos superficies esféricas o por una esférica y otra plana. Es **delgada** si su espesor es despreciable frente a los radios de curvatura y a las distancias del objeto y de la imagen, que se miden desde el centro $O$ de la lente. Una lente en el aire más gruesa en el centro es **convergente**, pues hace converger los rayos paralelos al eje en el segundo foco $F'$. Una lente más delgada en el centro es **divergente**, pues hace divergir los rayos paralelos como si procedieran del foco $F$, situado en el lado del que llega la luz. Los dos focos son simétricos respecto a la lente y están a una distancia $|f|$, con $f > 0$ para las lentes convergentes y $f < 0$ para las divergentes. La **potencia dióptrica** es
$$
P = \frac{1}{f} ,
$$
y se mide en dioptrías, $1\,\mathrm{D} = 1\,\mathrm{m^{-1}}$. Una lente con $f = 25\,\mathrm{cm}$ tiene $P = 4{,}0\,\mathrm{D}$.
:::

:::teorema{#formula-del-costruttore titolo="Fórmula del fabricante de lentes"}
Considérese una lente delgada de índice $n$ en el aire, con radios de curvatura $R_1$, correspondiente a la primera cara que encuentra la luz, y $R_2$. Un radio de curvatura es positivo si el centro de curvatura está en el lado por el que sale la luz. Entonces
$$
\frac{1}{f} = (n - 1)\left( \frac{1}{R_1} - \frac{1}{R_2} \right) .
$$
La fórmula se obtiene aplicando la ley de Snell, en la aproximación paraxial, a las dos superficies esféricas. Se omite la demostración. Una lente biconvexa con $R_1 = 20\,\mathrm{cm}$, $R_2 = -20\,\mathrm{cm}$ y $n = 1{,}50$ tiene $\dfrac{1}{f} = 0{,}50 \cdot \dfrac{2}{20\,\mathrm{cm}}$, es decir, $f = 20\,\mathrm{cm}$ y $P = 5{,}0\,\mathrm{D}$.
:::

:::osservazione{#costruzione-lenti titolo="Rayos principales de una lente"}
Para construir la imagen del extremo superior de un objeto bastan dos de los siguientes rayos.

- El rayo paralelo al eje sale pasando por $F'$ si la lente es convergente. Si es divergente, su prolongación hacia atrás pasa por $F$.
- El rayo que pasa por el centro $O$ no se desvía porque, cerca del centro, la lente se comporta como una lámina de caras paralelas de espesor despreciable.
- El rayo dirigido hacia $F$ en la lente convergente o hacia $F'$ en la divergente sale paralelo al eje.

::grafico{assi=0 uguale=1 poligoni="0.20,0.00 0.19,0.65 0.17,1.25 0.14,1.77 0.10,2.17 0.05,2.41 0.00,2.50 -0.05,2.41 -0.10,2.17 -0.14,1.77 -0.17,1.25 -0.19,0.65 -0.20,0.00 -0.19,-0.65 -0.17,-1.25 -0.14,-1.77 -0.10,-2.17 -0.05,-2.41 0.00,-2.50 0.05,-2.41 0.10,-2.17 0.14,-1.77 0.17,-1.25 0.19,-0.65" linee="-4,0 7,0;-3,1 0,1 6,-2;-3,1 6,-2;-3,1 0,-2 6,-2" vettori="-3,0,-3,1;6,0,6,-2" punti="-2,0,pieno,F;2,0,pieno,F′;0,0,pieno,O" xmin=-4.2 xmax=7.2 ymin=-2.8 ymax=2.8 titolo="Lente convergente con $f = 10\,\mathrm{cm}$ y objeto a $p = 15\,\mathrm{cm}$. Los tres rayos principales se cortan a $q = 30\,\mathrm{cm}$, donde la imagen es real e invertida, con $m = -2$"}

:::

::::teorema{#equazione-delle-lenti titolo="Ecuación de las lentes delgadas"}
Considérese una lente delgada de distancia focal $f$, en la aproximación paraxial, y un objeto situado a una distancia $p$ de la lente. Entonces la imagen se encuentra a una distancia $q$ de la lente, con
$$
\frac{1}{p} + \frac{1}{q} = \frac{1}{f} , \qquad m = -\frac{q}{p} ,
$$
según el convenio de signos de los espejos y las lentes, tanto para las lentes convergentes como para las divergentes. Con $f = 10\,\mathrm{cm}$ y $p = 15\,\mathrm{cm}$ se obtiene $q = 30\,\mathrm{cm}$ y $m = -2$. Con $p = 5{,}0\,\mathrm{cm}$, es decir, con el objeto entre el foco y la lente, se obtiene $\dfrac{1}{q} = \dfrac{1}{10} - \dfrac{1}{5} = -\dfrac{1}{10}$, por lo que $q = -10\,\mathrm{cm}$ y $m = 2$. La imagen es virtual, derecha y aumentada, y la lente funciona como una lupa.

:::dimostrazione
Se estudia el caso de la lente convergente con imagen real. Los demás casos son análogos si se aplica el convenio de signos. Sea $B$ el pie del objeto sobre el eje y $A$ su extremo superior, a una altura $y$. Sean $B'$ y $A'$ el pie y el extremo de la imagen, este último a una altura $y' < 0$.

El rayo que pasa por el centro no se desvía, por lo que $A$, $O$ y $A'$ están alineados, y los triángulos rectángulos $ABO$ y $A'B'O$ son semejantes porque sus ángulos en $O$ son opuestos por el vértice. Por tanto, $\dfrac{-y'}{y} = \dfrac{q}{p}$. El rayo que parte de $A$ paralelo al eje alcanza la lente en el punto $H$ a la altura $y$ y sigue su trayectoria pasando por $F'$ y por $A'$. Los triángulos rectángulos $HOF'$ y $A'B'F'$ son semejantes, con los catetos $OF' = f$ y $B'F' = q - f$, por lo que $\dfrac{-y'}{y} = \dfrac{q - f}{f}$. Al igualar los segundos miembros se obtiene $qf = pq - pf$, y al dividir por $pqf$ se obtiene $\dfrac{1}{f} = \dfrac{1}{p} + \dfrac{1}{q}$. La primera proporción da además $m = \dfrac{y'}{y} = -\dfrac{q}{p}$.
:::
::::

:::esempio{titolo="Lente divergente"}
Una lente divergente tiene $f = -30\,\mathrm{cm}$ y un objeto se encuentra a $p = 60\,\mathrm{cm}$. La ecuación de las lentes da
$$
\frac{1}{q} = -\frac{1}{30\,\mathrm{cm}} - \frac{1}{60\,\mathrm{cm}} = -\frac{1}{20\,\mathrm{cm}}
\quad\Longrightarrow\quad
q = -20\,\mathrm{cm} ,
$$
y $m = \dfrac{20}{60} = \dfrac{1}{3}$. La imagen es virtual, está en el mismo lado que el objeto y es derecha y reducida, como ocurre con todo objeto real situado delante de una lente divergente.

::grafico{assi=0 uguale=1 poligoni="0.37,2.40 0.24,1.80 0.15,1.20 0.09,0.60 0.07,0.00 0.09,-0.60 0.14,-1.20 0.24,-1.80 0.37,-2.40 -0.37,-2.40 -0.24,-1.80 -0.14,-1.20 -0.09,-0.60 -0.07,0.00 -0.09,0.60 -0.15,1.20 -0.24,1.80 -0.37,2.40" linee="-7,0 3.5,0;-6,1.5 0,1.5 3,3;-6,1.5 3,-0.75" segmenti="0,1.5,-3,0" vettori="-6,0,-6,1.5;-2,0,-2,0.5" punti="-3,0,pieno,F;3,0,pieno,F′" xmin=-7.2 xmax=3.6 ymin=-1.2 ymax=3.2 titolo="Lente divergente con $f = -30\,\mathrm{cm}$ y objeto a $p = 60\,\mathrm{cm}$. El rayo paralelo sale como si procediera de $F$ y la imagen virtual se forma a $20\,\mathrm{cm}$ de la lente, con $m = \dfrac{1}{3}$"}

:::

:::osservazione{#sistemi-di-due-lenti titolo="Sistemas de dos lentes"}
En un sistema de dos lentes delgadas situadas sobre el mismo eje y separadas por una distancia $D$, la imagen que forma la primera lente sirve de objeto para la segunda, a una distancia $p_2 = D - q_1$. Si $p_2 < 0$, el objeto para la segunda lente es virtual. El aumento total es el producto $m = m_1 m_2$. Para dos lentes en contacto se tiene $p_2 = -q_1$ y, al sumar las ecuaciones de ambas lentes, se obtiene que las potencias dióptricas se **suman**.
:::

## Interferencia y experimento de Young

:::teorema{#principio-di-huygens titolo="Principio de Huygens-Fresnel"}
Es un postulado de la óptica ondulatoria. Cada punto de un frente de onda se comporta como una fuente de ondas esféricas secundarias, con la frecuencia de la onda incidente, y la onda en los instantes posteriores es la superposición de las ondas secundarias. El principio explica por qué la luz que atraviesa una abertura estrecha se ensancha al salir de ella.
:::

:::definizione{#interferenza titolo="Superposición e interferencia"}
En un punto al que llegan dos ondas luminosas, el campo eléctrico es la suma de los dos campos porque las ecuaciones de Maxwell son lineales. Dos fuentes son **coherentes** si emiten con la misma frecuencia y con una diferencia de fase constante. Si las ondas de dos fuentes coherentes en fase llegan al punto $P$ tras recorrer los caminos $r_1$ y $r_2$, la **diferencia de caminos** $\delta = r_2 - r_1$ corresponde a la diferencia de fase $\varphi = \dfrac{2\pi\,\delta}{\lambda}$, y en $P$ se produce

- **interferencia constructiva** si $\delta = m\lambda$, con $m$ entero, porque las ondas llegan en fase;
- **interferencia destructiva** si $\delta = \left( m + \dfrac{1}{2} \right) \lambda$, porque las ondas llegan en oposición de fase y, si sus amplitudes son iguales, se anulan.
:::

::::teorema{#esperimento-di-young titolo="Interferencia de dos rendijas"}
Considérense dos rendijas estrechas y paralelas, separadas por una distancia $d$ e iluminadas perpendicularmente por una onda plana monocromática de longitud de onda $\lambda$, y una pantalla paralela a las rendijas situada a una distancia $L \gg d$. En la dirección que forma el ángulo $\theta$ con la perpendicular a las rendijas se observan

- máximos de intensidad, o franjas brillantes, para $d \sin\theta = m\lambda$, con $m = 0, \pm 1, \pm 2, \dots$;
- mínimos, o franjas oscuras, para $d \sin\theta = \left( m + \dfrac{1}{2} \right) \lambda$.

Para ángulos pequeños, las franjas brillantes se encuentran a distancias $y_m = \dfrac{m \lambda L}{d}$ del centro de la pantalla y están separadas entre sí por una distancia constante, la **interfranja**
$$
\Delta y = \frac{\lambda L}{d} .
$$
El experimento permite medir la longitud de onda a partir de magnitudes macroscópicas. Con $\lambda = 600\,\mathrm{nm}$, $d = 0{,}20\,\mathrm{mm}$ y $L = 1{,}5\,\mathrm{m}$ se tiene $\Delta y = \dfrac{6{,}00 \cdot 10^{-7} \cdot 1{,}5}{2{,}0 \cdot 10^{-4}}\,\mathrm{m} = 4{,}5\,\mathrm{mm}$.

::grafico{assi=0 uguale=1 linee="0,3.6 0,0.75;0,0.45 0,-0.45;0,-0.75 0,-3.6;8,-3.6 8,3.6;0,0.6 8,3;0,-0.6 8,3" segmenti="0,0,8,0;0,0,8,3;0,0.6,0.45,-0.4" punti="0,0.6,pieno;0,-0.6,pieno;8,3,pieno,P" etichette="-0.75,0.75,S₁;-0.75,-0.95,S₂;1.3,0.12,θ;0.5,-0.8,δ;8.15,0.1,pantalla;3.8,-0.45,L" xmin=-0.8 xmax=9.6 ymin=-3.8 ymax=4 titolo="Las ondas que parten de $S_1$ y $S_2$ llegan a $P$ con una diferencia de caminos $\delta = d \sin\theta$. La figura no está a escala porque en el experimento $d$ es mucho menor que $L$"}

:::dimostrazione
Por el **principio de Huygens-Fresnel**, las rendijas, iluminadas por el mismo frente de onda, son dos fuentes coherentes en fase. Sea $P$ un punto de la pantalla en la dirección $\theta$. Como $L \gg d$, los rayos $S_1P$ y $S_2P$ son casi paralelos y ambos forman el ángulo $\theta$ con la perpendicular a las rendijas. Sea $H$ el pie de la perpendicular trazada desde $S_1$ a la recta $S_2P$. Entonces $HP \approx S_1P$, y la diferencia de caminos es el cateto $S_2H$ del triángulo rectángulo $S_1HS_2$, opuesto al ángulo $\theta$:
$$
\delta = S_2 H = d \sin\theta .
$$
Las condiciones de interferencia constructiva y destructiva determinan los máximos y los mínimos. El punto $P$ dista del centro de la pantalla $y = L\tan\theta$ y, para ángulos pequeños, $\tan\theta \approx \sin\theta$, por lo que $y_m = \dfrac{m\lambda L}{d}$.
:::
::::

:::richiamo{titolo="Fórmulas de transformación de sumas en productos"}
Para todo par de ángulos $\alpha$ y $\beta$ se cumple $\sin\alpha + \sin\beta = 2 \sin\dfrac{\alpha + \beta}{2} \cos\dfrac{\alpha - \beta}{2}$. Véase el tema sobre ecuaciones e inecuaciones trigonométricas del curso preparatorio.
:::

::::teorema{#intensita-young titolo="Intensidad del patrón de interferencia"}
En las condiciones del experimento de Young, si cada rendija por separado produce en la pantalla una intensidad $I_1$, con ondas de igual amplitud, la intensidad en la dirección $\theta$ es
$$
I(\theta) = I_{\max} \cos^2\left( \frac{\pi\, d \sin\theta}{\lambda} \right) , \qquad I_{\max} = 4 I_1 ,
$$
y para ángulos pequeños $I(y) = I_{\max} \cos^2\left( \dfrac{\pi\, d\, y}{\lambda L} \right)$. El valor medio en una franja es $2I_1$, por lo que la interferencia redistribuye la energía de las dos ondas sin crear energía.

::grafico{f="cos(pi*x)^2" nomi="y,I" legenda="I = I_{\max}\cos^2\left(\dfrac{\pi d y}{\lambda L}\right)" xmin=-3.3 xmax=3.3 ymin=-0.3 ymax=1.4 titolo="Intensidad relativa $\dfrac{I}{I_{\max}}$ en función de la posición $y$ en la pantalla, medida en unidades de la interfranja $\dfrac{\lambda L}{d}$. Las franjas brillantes son equidistantes y tienen la misma intensidad"}

:::dimostrazione
En $P$ los campos de las dos ondas son $E_1 = E_0 \sin(\omega t)$ y $E_2 = E_0 \sin(\omega t + \varphi)$, con $\varphi = \dfrac{2\pi\, d \sin\theta}{\lambda}$. Por las **fórmulas de transformación de sumas en productos**
$$
E_1 + E_2 = 2 E_0 \cos\frac{\varphi}{2}\, \sin\left( \omega t + \frac{\varphi}{2} \right) ,
$$
por lo que el campo resultante oscila con amplitud $2E_0 \left| \cos\dfrac{\varphi}{2} \right|$. La intensidad es proporcional al cuadrado de la amplitud e $I_1$ es proporcional a $E_0^2$, de modo que $I = 4 I_1 \cos^2\dfrac{\varphi}{2}$, como se quería demostrar.
:::
::::

## Difracción por una rendija

::::teorema{#minimi-di-diffrazione titolo="Mínimos de difracción por una rendija"}
Considérese una rendija de anchura $a$, iluminada perpendicularmente por una onda plana monocromática de longitud de onda $\lambda$, y una pantalla situada a una distancia $L \gg a$. La intensidad es nula en las direcciones
$$
a \sin\theta = m\lambda , \qquad m = \pm 1, \pm 2, \dots
$$
El **máximo central** está comprendido entre los mínimos con $m = \pm 1$ y, para ángulos pequeños, tiene una anchura $w = \dfrac{2\lambda L}{a}$ en la pantalla. Cuanto más estrecha es la rendija, más ancho es el patrón de difracción. Con $\lambda = 500\,\mathrm{nm}$, $a = 0{,}10\,\mathrm{mm}$ y $L = 2{,}0\,\mathrm{m}$ se tiene $w = \dfrac{2 \cdot 5{,}00 \cdot 10^{-7} \cdot 2{,}0}{1{,}0 \cdot 10^{-4}}\,\mathrm{m} = 2{,}0\,\mathrm{cm}$.

:::dimostrazione
Por el **principio de Huygens-Fresnel**, cada punto de la rendija es una fuente de ondas secundarias en fase. Se divide la rendija en dos mitades y se empareja cada punto de la mitad superior con el punto situado $\dfrac{a}{2}$ más abajo. En la dirección $\theta$, las ondas de cada par de puntos tienen una diferencia de caminos $\dfrac{a}{2}\sin\theta$, por el mismo razonamiento que en el experimento de Young. Si $\dfrac{a}{2}\sin\theta = \dfrac{\lambda}{2}$, las ondas de cada par llegan en oposición de fase y se anulan, por lo que la intensidad es nula. Esta es la condición $a \sin\theta = \lambda$. Al dividir la rendija en $2|m|$ franjas y emparejar de dos en dos las franjas adyacentes, el mismo razonamiento da un mínimo cuando $\dfrac{a}{2|m|}\sin\theta = \dfrac{\lambda}{2}$, es decir, $a \sin\theta = |m|\lambda$, y por simetría también en la dirección $-\theta$. Para $\theta = 0$ todas las ondas llegan en fase y allí se encuentra el máximo central.
:::
::::

:::osservazione{#intensita-diffrazione titolo="Intensidad del patrón de difracción"}
Al sumar mediante una integral las contribuciones de todos los puntos de la rendija se obtiene, mediante un cálculo que se omite,
$$
I(\theta) = I_0 \left( \frac{\sin\beta}{\beta} \right)^{2} , \qquad \beta = \frac{\pi\, a \sin\theta}{\lambda} .
$$
Los ceros de $\sin\beta$ con $\beta \neq 0$ son los mínimos ya hallados. El primer máximo secundario vale aproximadamente el $4{,}7\,\%$ de $I_0$, por lo que casi toda la luz se concentra en el máximo central, cuya anchura es el doble de la de los máximos secundarios.

::grafico{f="(sin(pi*x+1e-9)/(pi*x+1e-9))^2" nomi="y,I" legenda="I = I_0\left(\dfrac{\sin\beta}{\beta}\right)^2" xmin=-3.3 xmax=3.3 ymin=-0.3 ymax=1.4 titolo="Intensidad relativa $\dfrac{I}{I_0}$ de la difracción por una rendija en función de la posición $y$ en la pantalla, medida en unidades de $\dfrac{\lambda L}{a}$. Los mínimos se encuentran en los múltiplos enteros no nulos"}

:::

## Red de difracción

:::definizione{#reticolo-di-diffrazione titolo="Red de difracción"}
Una **red de difracción** es un conjunto de $N$ rendijas paralelas, iguales y equidistantes, en número muy elevado. La distancia $d$ entre los centros de dos rendijas adyacentes es el **paso** de la red y se obtiene a partir del número de líneas por unidad de longitud. Una red con $600$ líneas por milímetro tiene $d = \dfrac{1}{600}\,\mathrm{mm} \approx 1{,}67\,\mu\mathrm{m}$.
:::

::::teorema{#massimi-del-reticolo titolo="Máximos principales de la red"}
Considérese una red de paso $d$, iluminada perpendicularmente por una onda plana monocromática de longitud de onda $\lambda$, y una pantalla lejana. Los **máximos principales** se observan en las direcciones
$$
d \sin\theta = m\lambda , \qquad m = 0, \pm 1, \pm 2, \dots ,
$$
y el entero $m$ es el **orden** del máximo. Como $|\sin\theta| \leq 1$, solo son visibles los órdenes con $|m| \leq \dfrac{d}{\lambda}$. Con $600$ líneas por milímetro y $\lambda = 500\,\mathrm{nm}$ se tiene $\sin\theta = 0{,}30\,m$. Los tres primeros órdenes se encuentran a $17{,}5^\circ$, $36{,}9^\circ$ y $64{,}2^\circ$, y el cuarto no existe.

:::dimostrazione
Por el mismo razonamiento que en el experimento de Young, las ondas de dos rendijas adyacentes tienen en la dirección $\theta$ una diferencia de caminos $d \sin\theta$. Si $d \sin\theta = m\lambda$, cada par de rendijas adyacentes emite ondas que llegan en fase, por lo que las $N$ ondas llegan en fase. La amplitud es $N$ veces la de una rendija y la intensidad, $N^2$ veces la de una rendija.
:::
::::

:::osservazione{#larghezza-dei-massimi titolo="Anchura de los máximos y separación de los colores"}
Las direcciones de los máximos principales son las del experimento de Young con la misma distancia $d$, pero con $N$ rendijas hay $N - 1$ mínimos entre dos máximos principales consecutivos, y los máximos son tanto más estrechos cuanto mayor es $N$. Por eso la red separa nítidamente longitudes de onda próximas. En cada orden $m \geq 1$, la luz violeta se desvía *menos* que la roja, en orden inverso al del prisma.

::grafico{f="sin(6*pi*x+1e-7)*sin(6*pi*x+1e-7)/(36*sin(pi*x+1e-7)*sin(pi*x+1e-7));cos(pi*x)^2" nomi="u,I" legenda="N = 6;N = 2" xmin=-2.4 xmax=2.4 ymin=-0.3 ymax=1.4 titolo="Intensidad relativa en función de $u = \dfrac{d \sin\theta}{\lambda}$ para $N = 6$ rendijas y para $N = 2$. Los máximos principales ocupan las mismas posiciones y son mucho más estrechos cuando hay más rendijas"}

:::

## Polarización

:::definizione{#luce-polarizzata titolo="Luz polarizada"}
La luz está **polarizada linealmente** si el campo eléctrico oscila siempre en la misma dirección, llamada dirección de polarización. La luz procedente del Sol y de las lámparas comunes es *no polarizada*. La dirección del campo eléctrico cambia aleatoriamente entre todas las direcciones perpendiculares a la de propagación. Un **polarizador**, como un filtro polaroid, solo transmite la componente del campo eléctrico paralela a su **eje de transmisión**, y la luz transmitida está polarizada a lo largo de ese eje.
:::

:::teorema{#legge-di-malus titolo="Ley de Malus"}
Es una ley experimental. Si luz polarizada linealmente de intensidad $I_0$ incide sobre un polarizador cuyo eje de transmisión forma un ángulo $\theta$ con la dirección de polarización, la intensidad transmitida es
$$
I = I_0 \cos^2\theta .
$$
La ley se interpreta observando que el polarizador transmite la componente $E_0 \cos\theta$ del campo y que la intensidad es proporcional al cuadrado de la amplitud. Para luz *no* polarizada, el valor medio de $\cos^2\theta$ sobre todas las direcciones es $\dfrac{1}{2}$, por lo que la intensidad transmitida es $\dfrac{I_0}{2}$. Dos polarizadores con los ejes perpendiculares no dejan pasar la luz. La luz no polarizada de $40\,\mathrm{W/m^2}$ sale de un polarizador con $20\,\mathrm{W/m^2}$ y de un segundo polarizador girado un ángulo $60^\circ$ con $20 \cdot \cos^2 60^\circ\,\mathrm{W/m^2} = 5{,}0\,\mathrm{W/m^2}$.
:::

:::teorema{#angolo-di-brewster titolo="Polarización por reflexión y ángulo de Brewster"}
Se observa experimentalmente que, cuando incide luz no polarizada sobre una superficie transparente, la luz reflejada está totalmente polarizada en dirección perpendicular al plano de incidencia si el rayo reflejado y el refractado son perpendiculares. Esto ocurre para el **ángulo de Brewster** $\theta_B$, que para la luz que pasa del medio de índice $n_1$ al medio de índice $n_2$ satisface
$$
\tan\theta_B = \frac{n_2}{n_1} .
$$
En efecto, la perpendicularidad de los dos rayos equivale a $\theta_B + \theta_2 = 90^\circ$, por lo que $\sin\theta_2 = \cos\theta_B$, y la ley de Snell se convierte en $n_1 \sin\theta_B = n_2 \cos\theta_B$. Para el paso del aire a un vidrio con $n = 1{,}50$ se tiene $\theta_B = \arctan 1{,}50 \approx 56{,}3^\circ$. Por eso las gafas polarizadas con eje vertical atenúan los reflejos de las superficies horizontales.
:::
