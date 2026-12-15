---
titolo: "Refracción y lentes"
sommario: "Índice de refracción, ley de Snell, reflexión total, imágenes formadas por lentes delgadas y potencia óptica."
---

## Índice de refracción

:::definizione{#indice titolo="La velocidad de la luz en un medio"}
Un **medio** es el material en el que viaja la luz, como el aire, el agua o el vidrio. Es **transparente** si la luz lo atraviesa. En el vacío, la luz viaja a $c=3{,}0\cdot10^8\,\mathrm{m/s}$, es decir, a trescientos millones de metros por segundo. En un medio transparente viaja a una velocidad $v$ menor.

El **índice de refracción** $n$ de un medio es la razón entre la velocidad de la luz en el vacío $c$ y la velocidad $v$ con la que la luz avanza en el medio (también llamada velocidad de fase). La razón se calcula para una luz de frecuencia fija.

$$
n=\frac{c}{v},\qquad v=\frac{c}{n}.
$$

La segunda fórmula se obtiene de la primera multiplicando ambos miembros por $v$ y dividiéndolos entre $n$. El índice es **adimensional**, es decir, es un número sin unidades, porque $c$ y $v$ se expresan ambos en metros por segundo y en la razón se simplifica la unidad. En los materiales transparentes comunes que se estudian aquí se cumple $n>1$, de modo que la luz viaja más despacio que en el vacío. Por ejemplo, $n=2$ significa que en el medio la luz viaja a la mitad de la velocidad que tiene en el vacío.

La **frecuencia** $\nu$ (letra griega *nu*) es el número de oscilaciones de la onda en un segundo y se mide en hercios ($1\,\mathrm{Hz}$ equivale a una oscilación por segundo). La **longitud de onda** $\lambda$ (letra griega *lambda*) es la distancia recorrida por la onda durante una sola oscilación, por lo que $\lambda=\dfrac{v}{\nu}$. En el caso de la luz se mide en nanómetros, donde $1\,\mathrm{nm}=10^{-9}\,\mathrm m$, una milmillonésima de metro.

Cuando la luz atraviesa una superficie fija que separa dos medios, la frecuencia $\nu$ sigue siendo la misma. Esto se debe a que la onda que llega y la que continúa oscilan a la vez en los puntos de la superficie, por lo que realizan el mismo número de oscilaciones por segundo. En cambio, la longitud de onda cambia. Si en el vacío vale $\lambda_0=\dfrac{c}{\nu}$ (el subíndice $0$ indica el vacío), en el medio vale

$$
\lambda=\frac{v}{\nu}=\frac{c}{n\,\nu}=\frac{\lambda_0}{n}.
$$

Una luz de una sola frecuencia, es decir, de un solo color, se denomina **monocromática**. El índice de un material puede depender de la frecuencia. Por ejemplo, el mismo vidrio tiene un índice para la luz roja y otro, un poco mayor, para la luz violeta. Un material con esta propiedad se denomina **dispersivo**. Por eso, un índice dado es válido para la luz indicada en el enunciado. Cuando un ejercicio no da un valor para el aire, se utiliza $n=1$ porque la luz en el aire es más lenta que en el vacío en solo tres partes de cada diez mil.
:::

:::esempio{titolo="De la velocidad a la longitud de onda"}
En un vidrio con $n=1{,}50$ y con $c=3{,}0\cdot10^8\,\mathrm{m/s}$ se tiene

$$
v=\frac{3{,}0\cdot10^8}{1{,}50}\,\mathrm{m/s}=2{,}0\cdot10^8\,\mathrm{m/s}.
$$

Una longitud de onda en el vacío de $600\,\mathrm{nm}$ pasa a ser $\dfrac{600}{1{,}50}\,\mathrm{nm}=400\,\mathrm{nm}$. La razón entre las longitudes de onda es la misma que entre las velocidades, porque el número de oscilaciones por segundo se mantiene. La gráfica muestra $\lambda=\dfrac{600}{n}$ en nanómetros. Para $n=1$ (el vacío) se lee $600$, para $n=1{,}5$ se lee $400$ y para $n=2$ se lee $300$.

::grafico{f="600/x" punti="1,600,pieno;1.5,400,pieno;2,300,pieno" xmin=0.9 xmax=2.35 ymin=0 ymax=695 nomi="n,λ (nm)" titolo="Para una frecuencia dada, a mayor índice corresponde una menor longitud de onda."}
:::

:::esempio{#tempo-in-piu-mezzi titolo="La luz en dos materiales sucesivos"}
Se considera la misma luz de longitud de onda en el vacío $600\,\mathrm{nm}$. En cada medio se divide la velocidad en el vacío entre $n$ y se obtiene la velocidad en el medio. Como la frecuencia se mantiene, la longitud de onda también se divide entre el mismo número. Por tanto, las dos magnitudes se ordenan del mismo modo y, en el medio en el que la velocidad es menor, la longitud de onda también es menor.

| Medio | Velocidad ($10^8\,\mathrm{m/s}$) | Longitud de onda (nm) |
| --- | --- | --- |
| Vacío | $3{,}0$ | $600$ |
| A, $n=1{,}20$ | $2{,}5$ | $500$ |
| B, $n=1{,}50$ | $2{,}0$ | $400$ |

Un **pulso** es un breve destello de luz. Un pulso recorre $30\,\mathrm{cm}$ en el material A y después $30\,\mathrm{cm}$ en el material B, con **incidencia normal**, es decir, entrando perpendicularmente a las superficies. Si los medios son poco dispersivos, se utiliza $\dfrac{c}{n}$ también como velocidad del pulso. El tiempo de cada tramo es la longitud dividida entre la velocidad.

$$
t_A=\frac{0{,}30\,\mathrm m}{2{,}5\cdot10^8\,\mathrm{m/s}}=1{,}2\cdot10^{-9}\,\mathrm s=1{,}2\,\mathrm{ns},\qquad
t_B=\frac{0{,}30\,\mathrm m}{2{,}0\cdot10^8\,\mathrm{m/s}}=1{,}5\,\mathrm{ns}.
$$

Un nanosegundo ($\mathrm{ns}$) es una milmillonésima de segundo. Por tanto, el tiempo total es $1{,}2+1{,}5=2{,}7\,\mathrm{ns}$. En el vacío, para la misma longitud total de $0{,}60\,\mathrm m$ se necesitarían $\dfrac{0{,}60}{3{,}0\cdot10^8}\,\mathrm s=2{,}0\,\mathrm{ns}$. El retraso de $0{,}7\,\mathrm{ns}$ es la suma de los retrasos de los dos tramos, $0{,}2\,\mathrm{ns}$ en A y $0{,}5\,\mathrm{ns}$ en B. La velocidad media se obtiene dividiendo el recorrido total entre el tiempo total, es decir, $\dfrac{0{,}60\,\mathrm m}{2{,}7\cdot10^{-9}\,\mathrm s}\simeq2{,}2\cdot10^8\,\mathrm{m/s}$. El resultado difiere de la media de las dos velocidades porque la luz pasa más tiempo en el tramo más lento.

::grafico{linee="0,0 30,1.2 60,2.7" segmenti="0,0,60,2" punti="30,1.2,pieno,A;60,2.7,pieno,B" xmin=0 xmax=65 ymin=0 ymax=3.6 nomi="recorrido (cm),tiempo (ns)" titolo="El tramo en el medio B tiene mayor pendiente. La línea discontinua indica el tiempo para el mismo recorrido en el vacío."}
:::

## Ley de Snell

:::teorema{#snell titolo="Los ángulos de la refracción"}
La **refracción** es el cambio de dirección de un rayo de luz al pasar de un medio a otro. Un medio es **homogéneo** si tiene las mismas propiedades en todos sus puntos. La superficie que separa dos medios se denomina **interfaz**. La **normal** es la recta perpendicular a la interfaz en el punto al que llega el rayo.

Los ángulos se miden desde la normal. Se representa por $\theta_1$ (letra griega *theta*) el ángulo entre el rayo que llega, llamado rayo incidente, y la normal en el primer medio, y por $\theta_2$ el ángulo entre el rayo que continúa, llamado rayo refractado o transmitido, y la normal en el segundo medio. Cuando existe un rayo transmitido que se propaga en el segundo medio, se cumple la **ley de Snell**

$$
n_1\sin\theta_1=n_2\sin\theta_2.
$$

Para hallar $\theta_2$ se dividen los dos miembros entre $n_2$, por lo que $\sin\theta_2=\dfrac{n_1}{n_2}\sin\theta_1$. A continuación se busca el ángulo entre $0^\circ$ y $90^\circ$ que tiene ese seno. Este ángulo se denomina **arcoseno** del número y se obtiene con la tecla $\sin^{-1}$ de la calculadora, configurada en grados.

Entre $0^\circ$ y $90^\circ$, el seno aumenta con el ángulo. Si $n_2>n_1$, la fracción $\dfrac{n_1}{n_2}$ es menor que uno, de modo que $\sin\theta_2<\sin\theta_1$ y $\theta_2<\theta_1$, por lo que el rayo se acerca a la normal. Si la incidencia es normal, es decir, $\theta_1=0^\circ$, se tiene $\sin\theta_2=0$ y $\theta_2=0^\circ$. El rayo continúa entonces a lo largo de la normal aunque cambien la velocidad y la longitud de onda.
:::

:::esempio{titolo="Del aire al vidrio"}
Para $n_1=1{,}00$, $n_2=1{,}50$ y $\theta_1=30^\circ$ se tiene $\sin30^\circ=0{,}50$, por lo que

$$
\sin\theta_2=\frac{1{,}00}{1{,}50}\cdot0{,}50=\frac{1}{3}.
$$

El arcoseno de $\dfrac{1}{3}$ vale aproximadamente $19{,}5^\circ$. El ángulo es menor que $30^\circ$, como se esperaba, porque el vidrio tiene un índice mayor que el aire. El rayo se desvía $30^\circ-19{,}5^\circ=10{,}5^\circ$ respecto a la dirección con la que llegaba. Si se intercambiaran los dos medios invirtiendo el sentido del rayo, la misma igualdad leída de derecha a izquierda volvería a dar $30^\circ$, de modo que se recuperaría el rayo inicial. En la figura, la recta horizontal es la interfaz, la vertical es la normal, el aire ($n_1$) está arriba y el vidrio ($n_2$) abajo.

::grafico{assi=0 uguale=1 linee="-3.4,0 3.4,0" segmenti="0,-3.05,0,3.05" vettori="-1.4,2.424871,0,0;0,0,0.933333,-2.639865" xmin=-3.8 xmax=3.8 ymin=-3.2 ymax=3.2 etichette="-2.4,2.6,n₁;2.4,-2.6,n₂" titolo="El rayo en el aire forma 30° con la normal. En el vidrio forma unos 19,5°."}
:::

:::esempio{#angolo-dalla-superficie titolo="Qué ángulo interviene en la ley"}
El **goniómetro** es el instrumento que mide los ángulos. En el banco óptico, el goniómetro puede apoyarse a lo largo de la superficie. En ese caso, la lectura es el ángulo $\varphi$ (letra griega *fi*) entre el rayo y la superficie. Como la normal es perpendicular a la superficie, los dos ángulos suman $90^\circ$, por lo que antes de aplicar la ley de Snell se calcula $\theta_1=90^\circ-\varphi$. Si $\varphi=30^\circ$, el ángulo que se debe utilizar en la ley vale $60^\circ$.

Se toma para el aire $n_1=1{,}00$ y para el vidrio $n_2=1{,}50$. Como $\sin60^\circ=\dfrac{\sqrt3}{2}$, la ley da

$$
\sin\theta_2=\frac{1{,}00}{1{,}50}\cdot\frac{\sqrt3}{2}=\frac{\sqrt3}{3}\simeq0{,}577,
$$

por lo que $\theta_2\simeq35{,}3^\circ$.

Si se utilizaran por error los $30^\circ$ leídos en el goniómetro se obtendrían unos $19{,}5^\circ$. Ambos resultados son menores que el ángulo introducido en la ley, de modo que la comprobación «al pasar al vidrio el rayo se acerca a la normal» no revela el error. El error se evita determinando antes del cálculo si el ángulo leído se mide desde la superficie o desde la normal. En la figura, el arco de $60^\circ$ se mide desde la normal y el de $30^\circ$ desde la superficie.

::grafico{assi=0 uguale=1 linee="-3.5,0 3.5,0" segmenti="0,-3.05,0,3.05" curve="0.85*cos(t),0.85*sin(t),1.5707963,2.6179939;1.25*cos(t),1.25*sin(t),2.6179939,3.1415927" vettori="-2.424871,1.4,0,0;0,0,1.616581,-2.28619" etichette="-0.93,1.14,60°;-1.76,0.32,30°;1.86,-1.18,35,3°" xmin=-3.8 xmax=3.8 ymin=-3.2 ymax=3.2 titolo="La incidencia es de 60° respecto a la normal y de 30° respecto a la superficie. En el vidrio, la refracción es de unos 35,3° respecto a la normal."}
:::

:::osservazione{#lastra titolo="Entrada y salida de una lámina"}
Una **lámina de caras paralelas** es un bloque transparente, por ejemplo de vidrio, con las dos caras paralelas. Por tanto, las dos caras tienen normales paralelas y el ángulo del rayo interno con la normal es el mismo en ambas caras. Si en el exterior de ambas está el mismo medio, por ejemplo aire de índice $n$, y la lámina tiene índice $n_L$, la ley de Snell aplicada en las dos caras da

$$
n\sin\theta_1=n_L\sin\theta_2,\qquad n_L\sin\theta_2=n\sin\theta_3.
$$

Por tanto, $n\sin\theta_1=n\sin\theta_3$, es decir, el ángulo de salida $\theta_3$ es igual al ángulo de entrada $\theta_1$. El rayo emergente es paralelo al incidente. Sin embargo, puede estar desplazado lateralmente porque dentro de la lámina ha seguido una dirección distinta.
:::

:::esempio{#scarto-lastra titolo="El desplazamiento lateral en la lámina"}
Una lámina de grosor $e$ está rodeada de aire. El rayo entra con un ángulo $\theta_1$ respecto a la normal y dentro de la lámina forma un ángulo $\theta_2$ con la normal. El segmento interno, de longitud $L$, es la hipotenusa de un triángulo rectángulo cuyo cateto adyacente al ángulo indicado es el grosor $e$. Para el ángulo $\theta_2$ se tiene, por tanto, $e=L\cos\theta_2$ y

$$
L=\frac{e}{\cos\theta_2}.
$$

En la segunda cara, el rayo sale con el mismo ángulo inicial, porque del índice de la lámina se vuelve al del aire. El **desplazamiento lateral** es la distancia, medida perpendicularmente, entre el rayo emergente y la prolongación del rayo inicial. El segmento interno forma con la dirección inicial el ángulo $\theta_1-\theta_2$ y el desplazamiento lateral es el cateto opuesto a este ángulo en el triángulo rectángulo cuya hipotenusa es $L$. Por tanto, cuando $\theta_1>\theta_2$, el desplazamiento lateral vale $L\sin(\theta_1-\theta_2)$.

Para $e=4{,}0\,\mathrm{cm}$, un índice de la lámina $\sqrt2$ y $\theta_1=45^\circ$, la ley de Snell da $\sin\theta_2=\dfrac{\sin45^\circ}{\sqrt2}=\dfrac{1}{2}$, por lo que $\theta_2=30^\circ$. El desplazamiento lateral vale entonces

$$
\frac{4{,}0\cdot\sin(45^\circ-30^\circ)}{\cos30^\circ}\,\mathrm{cm}=\frac{4{,}0\cdot\sin15^\circ}{\cos30^\circ}\,\mathrm{cm}\simeq\frac{4{,}0\cdot0{,}259}{0{,}866}\,\mathrm{cm}\simeq1{,}2\,\mathrm{cm}.
$$

Al duplicar el grosor se duplica el desplazamiento lateral, mientras que el ángulo de salida permanece invariable. Con incidencia normal, la diferencia entre los ángulos es cero, por lo que el desplazamiento es cero y las dos rectas coinciden.

::grafico{assi=0 uguale=1 linee="-3.6,0 7,0;-3.6,-4 7,-4" segmenti="0,0,0,2.4;2.309401,-6.4,2.309401,-2.5;0,0,5.9,-5.9;2.309401,-4,3.154701,-3.154701" vettori="-2.3,2.3,0,0;0,0,2.309401,-4;2.309401,-4,4.509401,-6.2" etichette="4.1,-2.8,placa;2.65,-3.35,desviación" xmin=-4 xmax=7.4 ymin=-7 ymax=2.8 titolo="Las direcciones antes de la lámina y después de la salida son paralelas. El desplazamiento se mide perpendicularmente a la recta discontinua."}
:::

## Reflexión total

:::teorema{#totale titolo="El ángulo límite"}
Cuando un rayo llega a una interfaz, una parte de la luz siempre se **refleja**, es decir, vuelve al primer medio. El rayo reflejado forma con la normal el mismo ángulo que el rayo incidente, al otro lado de la normal. Se produce **reflexión total** cuando no existe un rayo transmitido y toda la luz se refleja.

La reflexión total solo puede producirse cuando el rayo parte del medio con mayor índice, es decir, $n_1>n_2$. En este caso, $\dfrac{n_1}{n_2}>1$, por lo que $\sin\theta_2>\sin\theta_1$ y el rayo transmitido se aleja de la normal. El **ángulo límite** $\theta_c$ es el valor de $\theta_1$ para el que la ley de Snell da $\theta_2=90^\circ$. Al sustituir $\sin90^\circ=1$ se obtiene $n_1\sin\theta_c=n_2$, por lo que

$$
\theta_c=\arcsin\frac{n_2}{n_1}.
$$

Para $\theta_1<\theta_c$ existe un rayo transmitido en el segundo medio. En el límite, $\theta_1=\theta_c$, el rayo transmitido es **rasante**, es decir, paralelo a la superficie. Para $\theta_1>\theta_c$, la ley exigiría un seno mayor que uno. Como el seno de un ángulo nunca supera la unidad, no existe un rayo transmitido que se propague en el segundo medio. En una interfaz ideal, que no absorbe luz, toda la luz se refleja entonces hacia el primer medio.
:::

:::esempio{titolo="Por encima del ángulo límite"}
Al pasar del vidrio de índice $1{,}50$ al aire de índice $1{,}00$ se tiene

$$
\theta_c=\arcsin\frac{1{,}00}{1{,}50}=\arcsin\frac{2}{3}\simeq41{,}8^\circ.
$$

Un rayo que llega desde el vidrio con una incidencia de $55^\circ$ supera el ángulo límite y, por tanto, se refleja totalmente. El rayo reflejado sigue formando $55^\circ$ con la normal, dentro del vidrio. En cambio, si la luz pasara del aire al vidrio, no habría reflexión total porque el índice de partida sería el menor. En la figura, el vidrio ($n_1$) está arriba, el aire ($n_2$) abajo y el rayo reflejado vuelve hacia arriba.

::grafico{assi=0 uguale=1 linee="-3.4,0 3.4,0" segmenti="0,-3.05,0,3.05" vettori="-2.293626,1.606014,0,0;0,0,2.293626,1.606014" xmin=-3.8 xmax=3.8 ymin=-3.2 ymax=3.2 etichette="-2.4,2.6,n₁;2.4,-2.6,n₂" titolo="Al pasar del vidrio al aire con una incidencia de 55°, queda el rayo reflejado en el vidrio."}
:::

:::osservazione{#soglia-snell titolo="Comprobación previa de la existencia de un rayo refractado"}
En el paso del vidrio al aire, el valor $\dfrac{n_1}{n_2}\sin\theta_1$, necesario para $\sin\theta_2$, se calcula antes del arcoseno. Con un índice del vidrio de $1{,}50$ se obtienen los siguientes casos.

- Para una incidencia de $30^\circ$ se obtiene $1{,}50\cdot0{,}50=0{,}75$, menor que uno, por lo que sale un rayo.
- Para una incidencia de $60^\circ$ se obtiene $1{,}50\cdot0{,}866\simeq1{,}30$, mayor que uno, que es el valor máximo de un seno. Por tanto, no existe ningún ángulo de transmisión.

El punto en el que el valor llega a uno separa los dos casos. Si se sustituye el aire por agua de índice $1{,}33$, en la fórmula se divide entre $1{,}33$ en lugar de entre $1$. El ángulo límite pasa a ser

$$
\theta_c=\arcsin\frac{1{,}33}{1{,}50}\simeq62{,}5^\circ.
$$

Por tanto, la misma incidencia de $60^\circ$ que da reflexión total hacia el aire deja pasar un rayo hacia el agua. La gráfica muestra en horizontal el ángulo de incidencia y en vertical el valor $1{,}50\sin\theta_1$. El punto C, en $41{,}8^\circ$, es aquel en el que la curva corta la recta de valor $1$.

::grafico{f="1.5*sin(x*pi/180);1" punti="30,0.75,pieno;41.810315,1,pieno,C;60,1.299038,pieno" xmin=0 xmax=85 ymin=0 ymax=1.65 nomi="incidencia (°),seno pedido" legenda="1{,}50\sin\theta_1;1" titolo="El umbral C está en 41,8°. A la derecha de C, el valor necesario supera la unidad."}
:::

## Lentes convergentes y divergentes

:::definizione{#lenti titolo="Los focos de una lente delgada"}
Una **lente** es una pieza de vidrio o de plástico transparente con caras curvas que desvía los rayos de luz. El **eje óptico** es la recta perpendicular a la lente que pasa por su centro, llamado **centro óptico**. Una **lente delgada** es una lente cuyo grosor es despreciable, es decir, muy pequeño respecto a las distancias del objeto, de la imagen y de los focos. En los dibujos se representa mediante un segmento.

Los rayos **paraxiales** son los rayos próximos al eje y poco inclinados respecto a él. Para estos rayos se cumplen tres reglas.

- El rayo que atraviesa el centro óptico continúa sin desviarse.
- En una lente **convergente**, un rayo que llega paralelo al eje, después de atravesar la lente, pasa por el **foco** del lado de salida, un punto del eje.
- En una lente **divergente**, un rayo que llega paralelo al eje se aleja de él después de atravesar la lente. Al prolongarlo hacia atrás, parece proceder del foco situado del lado del objeto.

La **distancia focal** $f$ es la distancia del foco al centro de la lente. Se utiliza $f>0$ para la lente convergente y $f<0$ para la divergente. El plano perpendicular al eje que pasa por un foco se llama **plano focal**. La construcción supone que hay el mismo medio, por lo general aire, a ambos lados de la lente. Para lentes muy gruesas o rayos alejados del eje, estas reglas no describen bien el recorrido de la luz.
:::

:::osservazione{#controllo-raggi titolo="Comprobación de la construcción con un tercer rayo"}
Dos rectas no paralelas de un plano se cortan en un punto. Por tanto, para hallar la imagen de un punto del objeto situado fuera del eje bastan dos rayos de direcciones distintas. En la construcción para la lente convergente se suelen trazar el rayo que pasa por el centro y el que llega paralelo al eje. Como comprobación, se traza un tercero. Un rayo que pasa por el foco del lado del objeto sale de la lente paralelo al eje. Esta regla se obtiene recorriendo en sentido inverso el camino de un rayo paralelo que la lente dirige al foco.

Una vez hallado el punto de intersección de los dos primeros rayos, se comprueba que también el tercer rayo, o su prolongación, pase por el mismo punto. Una imagen es **real** cuando los rayos que salen de la lente se cortan de verdad. Una imagen es **virtual** cuando solo se cortan las **prolongaciones** de los rayos emergentes, es decir, las rectas que se obtienen al prolongarlos hacia atrás, hacia el lado del objeto. En el dibujo, las prolongaciones se trazan con líneas discontinuas. El trazo discontinuo distingue las rectas utilizadas para hallar la imagen de los recorridos que sigue realmente la luz.
:::

## Ecuación de las lentes delgadas

::::teorema{#equazione titolo="Posición y tamaño de la imagen"}
Se representa por $p$ la distancia del objeto a la lente y por $q$ la distancia de la imagen a la lente, con las siguientes reglas para el signo.

- Un objeto real situado antes de la lente tiene $p>0$.
- Una imagen real situada después de la lente, del lado de salida, tiene $q>0$.
- Una imagen virtual, donde solo se cortan las prolongaciones hacia el lado del objeto, tiene $q<0$.

Se representa por $h_o$ la altura del objeto y por $h_i$ la altura de la imagen, positiva si la imagen está por encima del eje y negativa si está por debajo. Para los rayos paraxiales se cumple

$$
\frac1f=\frac1p+\frac1q,\qquad q=\frac{fp}{p-f},\qquad M=\frac{h_i}{h_o}=-\frac qp.
$$

La segunda fórmula se obtiene a partir de la primera. Se escribe $\dfrac1q=\dfrac1f-\dfrac1p=\dfrac{p-f}{fp}$ y se toma el recíproco.

El **aumento transversal** $M$ es la razón entre las alturas. Tiene signo negativo para una imagen **invertida** y positivo para una imagen **derecha**. Su **módulo**, es decir, el valor sin signo, indica por qué factor es mayor o menor la altura de la imagen respecto a la del objeto. Cuando $p=f>0$, el denominador $p-f$ vale cero. En este caso, los rayos que parten del mismo punto del objeto salen paralelos entre sí, por lo que no hay una imagen a distancia finita.

:::dimostrazione
Se coloca la lente en $x=0$ sobre el eje $x$, que coincide con el eje óptico, y el objeto de altura $h_o$ en $x=-p$. El extremo superior del objeto es el punto $(-p;\,h_o)$.

1. El rayo que pasa por el centro va desde el extremo superior hasta el origen sin desviarse. Su recta pasa por $(0;\,0)$ y por $(-p;\,h_o)$, por lo que su ecuación es $y=-\dfrac{h_o}{p}\,x$.
2. El rayo que llega paralelo al eje encuentra la lente a la altura $h_o$ y después pasa por el foco $(f;\,0)$. Su recta después de la lente es $y=h_o\left(1-\dfrac{x}{f}\right)$, que vale $h_o$ para $x=0$ y $0$ para $x=f$.
3. La imagen del extremo superior es el punto de intersección de las dos rectas, en $x=q$. Al igualar las dos alturas y dividir entre $h_o$ se obtiene
$$
-\frac{q}{p}=1-\frac{q}{f}.
$$
4. Al dividir ambos miembros entre $q$ se tiene $-\dfrac{1}{p}=\dfrac{1}{q}-\dfrac{1}{f}$, es decir, $\dfrac1f=\dfrac1p+\dfrac1q$.
5. La altura de la imagen es la altura del primer rayo en $x=q$, es decir, $h_i=-\dfrac{h_o}{p}\,q$. Al dividir entre $h_o$ se obtiene $M=\dfrac{h_i}{h_o}=-\dfrac{q}{p}$.

Para una imagen virtual se utilizan las prolongaciones de las mismas rectas y el cálculo es idéntico.
:::
::::

:::esempio{titolo="Cuándo se puede utilizar una pantalla"}
Una **pantalla** es una hoja blanca sobre la que se recoge la imagen. Con $f=10\,\mathrm{cm}$ y $p=30\,\mathrm{cm}$,

$$
q=\frac{10\cdot30}{30-10}\,\mathrm{cm}=15\,\mathrm{cm},\qquad M=-\frac{15}{30}=-0{,}50.
$$

Como $q$ es positivo, la lente produce una imagen real en el lado opuesto al objeto. Como $M$ es negativo y tiene módulo $0{,}50$, la imagen está invertida y su altura es la mitad de la del objeto. Si se cambia únicamente la lente por otra con $f=-10\,\mathrm{cm}$, se obtiene

$$
q=\frac{(-10)\cdot30}{30-(-10)}\,\mathrm{cm}=-7{,}5\,\mathrm{cm},\qquad M=-\frac{-7{,}5}{30}=0{,}25.
$$

Una pantalla situada en ese punto no recoge la imagen, puesto que allí solo se cortan las prolongaciones de los rayos. En la figura, O es el extremo superior del objeto, F y F′ son los focos e I es la imagen real producida por la lente convergente.

::grafico{assi=0 linee="-33.461538,0 18.461538,0;0,-5.2 0,5.2" vettori="-30,0,-30,4;-30,4,0,4;-30,4,0,0;0,4,15,-2;0,0,15,-2;15,0,15,-2" punti="10,0,pieno,F;-10,0,pieno,F′;15,-2,pieno,I;-30,4,pieno,O" xmin=-36.923077 xmax=21.923077 ymin=-5.72 ymax=5.72 titolo="La lente convergente produce la imagen real I a 15 cm del centro."}
:::

:::osservazione{#regimi titolo="Interpretación del signo y el módulo"}
Para una lente convergente con un objeto real se presentan los siguientes casos.

- $p>2f$ da una imagen real, invertida y reducida.
- $p=2f$ da una imagen real, invertida y de la misma altura en valor absoluto ($q=2f$, $M=-1$).
- $f<p<2f$ da una imagen real, invertida y aumentada.
- $0<p<f$ da una imagen virtual, derecha y aumentada.

Para una lente divergente con un objeto real siempre se cumple $q<0$ y $0<M<1$, por lo que la imagen es virtual, derecha y reducida. Esto se debe a que con $f<0$ se tiene $q=\dfrac{fp}{p-f}=-\dfrac{|f|\,p}{p+|f|}$, donde $|f|$ es el módulo de $f$. Esta fracción es negativa y, como $|f|<p+|f|$, su módulo es menor que $p$. Por tanto, $M=-\dfrac{q}{p}$ es positivo y menor que $1$. En la figura de la lente divergente, las prolongaciones discontinuas se cruzan en I, en el mismo lado que O.

::grafico{assi=0 linee="-33.461538,0 18.461538,0;0,-13 0,13" vettori="-30,0,-30,4;-30,4,0,4;-30,4,0,0;0,4,15,10;0,0,15,-2" segmenti="0,4,-7.5,1;0,0,-7.5,1;-7.5,0,-7.5,1" punti="-10,0,pieno,F;10,0,pieno,F′;-7.5,1,vuoto,I;-30,4,pieno,O" xmin=-36.923077 xmax=21.923077 ymin=-14.3 ymax=14.3 titolo="Con una lente divergente, I está en el mismo lado que O, donde se cruzan las prolongaciones."}
:::

:::esempio{#ingrandimento-virtuale titolo="Lente convergente utilizada como lupa"}
Se utiliza una lente convergente de distancia focal $12\,\mathrm{cm}$ para observar un objeto real situado a $6\,\mathrm{cm}$. El denominador $p-f=6-12=-6\,\mathrm{cm}$ es negativo, por lo que

$$
q=\frac{12\cdot6}{-6}\,\mathrm{cm}=-12\,\mathrm{cm}.
$$

El signo menos indica que la imagen está en el lado del objeto. Como $M=-\dfrac{-12}{6}=+2$, la imagen es derecha y su altura es el doble de la del objeto. Los rayos que salen de la lente se alejan entre sí y sus prolongaciones se cortan en el punto de la imagen virtual. Así funciona una lupa.

Por tanto, hay dos tipos de imágenes derechas de un objeto real. En una lente convergente con el objeto más cerca de la lente que el foco, el aumento de la imagen virtual tiene un módulo mayor que uno. En una lente divergente, en cambio, la imagen virtual es más pequeña que el objeto. El signo de $q$ determina en qué lado de la lente se dibuja la imagen. Para saber si es reducida o aumentada también se necesita el módulo de $M$.

::grafico{assi=0 uguale=1 linee="-16,0 19,0;0,-7 0,7" vettori="-6,0,-6,2;-6,2,0,2;-6,2,0,0;0,2,18,-1;0,0,18,-6" segmenti="0,2,-12,4;0,0,-12,4;-12,0,-12,4" punti="-12,0,pieno,F′;12,0,pieno,F;-12,4,vuoto,I;-6,2,pieno,O" xmin=-17.5 xmax=20 ymin=-7.5 ymax=7.5 titolo="El objeto está entre el foco y la lente. Las prolongaciones hacia la izquierda se cortan en la imagen virtual I."}
:::

:::osservazione{#grafico-distanza-immagine titolo="Interpretación del desplazamiento del plano de la imagen"}
Para una lente convergente de distancia focal $10\,\mathrm{cm}$ se tiene $q=\dfrac{10\,p}{p-10}$, con $p$ y $q$ en centímetros. La gráfica de $q$ en función de $p$ tiene dos ramas, separadas por la recta vertical $p=10\,\mathrm{cm}$, donde el denominador vale cero.

| $p$ (cm) | $5$ | $11$ | $12$ | $15$ |
| --- | --- | --- | --- | --- |
| $q$ (cm) | $-10$ | $110$ | $60$ | $30$ |

Con el objeto a $5\,\mathrm{cm}$ se obtiene $q=\dfrac{50}{-5}\,\mathrm{cm}=-10\,\mathrm{cm}$, una imagen virtual. Con el objeto a $15\,\mathrm{cm}$ se tiene $q=\dfrac{150}{5}\,\mathrm{cm}=30\,\mathrm{cm}$ y la imagen se recoge sobre una pantalla. Al acercar el objeto al foco desde fuera, hay que alejar la pantalla. Con $p=12\,\mathrm{cm}$ se necesita $q=60\,\mathrm{cm}$ y con $p=11\,\mathrm{cm}$ se necesita $q=110\,\mathrm{cm}$. Por tanto, cerca del foco, desplazar el objeto un centímetro puede exigir desplazar la pantalla decenas de centímetros para volver a obtener una imagen nítida.

Cuando $p$ se hace muy grande, $\dfrac1p$ se hace casi cero, por lo que $\dfrac1q$ se aproxima a $\dfrac1f$ y $q$ se aproxima a $f$ en el lado de salida. En cambio, cuando $p=f$, la gráfica no da un valor finito. En la rama izquierda se cumple $q<0$ y se representan imágenes virtuales, por lo que sus ordenadas negativas no son posiciones en las que una pantalla pueda recoger una imagen.

::grafico{f="10*x/(x-10)" asintoti="x=10;y=10" punti="5,-10,pieno;15,30,pieno;20,20,pieno;30,15,pieno" xmin=0 xmax=36 ymin=-34 ymax=41 nomi="p (cm),q (cm)" titolo="La vertical en p = 10 cm separa las ramas. La línea horizontal indica el límite q = 10 cm para objetos lejanos."}
:::

## Potencia óptica y aplicaciones

:::definizione{#diottrie titolo="El inverso de la distancia focal"}
La **potencia óptica** $D$ de una lente delgada es el recíproco de la distancia focal, tomada con su signo y expresada en metros. Se mide en **dioptrías**. Una dioptría es igual a $1\,\mathrm{m^{-1}}$, que se lee «metro elevado a menos uno» y significa $\dfrac{1}{\mathrm m}$. Si la distancia focal se da en centímetros, se convierte a metros antes de calcular $D$.

$$
D=\frac{1}{f}.
$$

Para una lente convergente con $f=25\,\mathrm{cm}=0{,}25\,\mathrm m$ se tiene $D=\dfrac{1}{0{,}25\,\mathrm m}=+4\,\mathrm{m^{-1}}$. Para una divergente con $f=-0{,}50\,\mathrm m$ se tiene $D=\dfrac{1}{-0{,}50\,\mathrm m}=-2\,\mathrm{m^{-1}}$. Cuanto más corta es la distancia focal, mayor es el módulo de la potencia, por lo que la lente desvía más los rayos. El signo de $D$ es el mismo que el de $f$, positivo para las convergentes y negativo para las divergentes.

Para lentes delgadas **en contacto** (apoyadas una contra otra) en el aire, las potencias se suman con su signo con buena aproximación, de modo que $D=D_1+D_2$. En cambio, para lentes separadas por una distancia apreciable se necesita un cálculo que tenga en cuenta esa distancia.
:::

:::esempio{#banco-ottico titolo="De la distancia focal a la posición en el banco"}
Un **banco óptico** es una guía con una regla en la que se fijan el objeto, la lente y la pantalla. En este banco, la luz va de izquierda a derecha. El objeto está en la marca $20\,\mathrm{cm}$ y la lente en la marca $50\,\mathrm{cm}$, por lo que la distancia del objeto que debe utilizarse en la ley es $p=(50-20)\,\mathrm{cm}=30\,\mathrm{cm}$. La lente está formada por dos lentes delgadas en contacto de potencias $+8$ y $-3\,\mathrm{m^{-1}}$. La potencia total es $(8-3)\,\mathrm{m^{-1}}=+5\,\mathrm{m^{-1}}$, por lo que la distancia focal equivalente vale $\dfrac{1}{5}\,\mathrm m=0{,}20\,\mathrm m=20\,\mathrm{cm}$.

El cálculo con $f=20\,\mathrm{cm}$ y $p=30\,\mathrm{cm}$ da

$$
q=\frac{20\cdot30}{30-20}\,\mathrm{cm}=60\,\mathrm{cm}.
$$

La distancia $q$ se mide desde la lente hacia el lado de salida, por lo que la pantalla debe colocarse en la marca $(50+60)\,\mathrm{cm}=110\,\mathrm{cm}$. Si el banco termina en $100\,\mathrm{cm}$, con esta disposición la imagen nítida queda fuera del banco. Para que vuelva a formarse sobre el banco se cambia la posición del objeto o la distancia focal.
:::

:::osservazione{#due-posizioni-lente titolo="Dos posiciones de enfoque con el objeto y la pantalla fijos"}
El objeto y la pantalla permanecen fijos a una distancia $L$ y la lente convergente se desplaza entre ambos. Como la lente está entre los dos, $p+q=L$. Al escribir la suma de los recíprocos con un denominador común, la ley de las lentes se convierte en

$$
\frac{1}{f}=\frac{1}{p}+\frac{1}{q}=\frac{p+q}{pq}=\frac{L}{pq},
$$

por lo que $pq=fL$. Las dos condiciones $p+q=L$ y $pq=fL$ no cambian al intercambiar $p$ y $q$. Por tanto, si una pareja $(p;\,q)$ es una solución, la pareja invertida $(q;\,p)$ también lo es y la lente tiene dos posiciones que dan una imagen nítida.

Con una lente de distancia focal $10\,\mathrm{cm}$ y una distancia entre el objeto y la pantalla de $45\,\mathrm{cm}$ se necesitan dos números cuya suma sea $45$ y cuyo producto sea $10\cdot45=450$. Son $15$ y $30$ porque $15+30=45$ y $15\cdot30=450$.

- Con la lente a $15\,\mathrm{cm}$ del objeto se tiene $p=15\,\mathrm{cm}$, $q=30\,\mathrm{cm}$, $M=-\dfrac{30}{15}=-2$. La imagen está invertida y su altura es el doble de la del objeto.
- Con la lente a $30\,\mathrm{cm}$ del objeto se tiene $p=30\,\mathrm{cm}$, $q=15\,\mathrm{cm}$, $M=-\dfrac{15}{30}=-0{,}5$. La imagen está invertida y su altura es la mitad de la del objeto.

Entre todas las parejas de distancias positivas cuya suma es $L$, el producto máximo se obtiene cuando las dos distancias son iguales y vale $\dfrac{L}{2}\cdot\dfrac{L}{2}=\dfrac{L^2}{4}$. Por ejemplo, con una suma de $45$ se tiene $20\cdot25=500$ y $22{,}5\cdot22{,}5=506{,}25$. Por tanto, el producto $pq=fL$ no puede superar $\dfrac{L^2}{4}$, es decir, $fL\leq\dfrac{L^2}{4}$. Al dividir entre $\dfrac{L}{4}$ se obtiene que se requiere $L\geq4f$ para hallar al menos una posición de enfoque. Cuando $L=4f$ hay una sola posición, a medio camino entre el objeto y la pantalla, con $p=q=2f$.
:::
