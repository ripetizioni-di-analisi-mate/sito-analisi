---
titolo: "Descarga por orificios y sobre vertederos"
sommario: "Descarga por un orificio de arista viva, vena contracta, coeficientes de descarga y orificios de grandes dimensiones. Aplicaciones al flujo bajo compuertas, salidas sumergidas, vaciado de depósitos con carga decreciente, vertederos de pared delgada y de pared gruesa, toberas y potencia de los chorros."
---

## Orificios y la vena contracta

El caudal a través de una abertura en la pared de un tanque o canal se puede determinar con la carga aguas arriba como única entrada hidráulica.

:::definizione{#luce titolo="Orificio"}
Una **abertura** en el lado o fondo de un recipiente permite que el líquido se descargue a la atmósfera o a otro recipiente. La abertura funciona como *orificio en carga* cuando todo su perímetro se encuentra por debajo de la superficie libre de aguas arriba. Funciona como *vertedero* cuando la superficie libre corta la abertura, de modo que el líquido que circula tiene una superficie libre expuesta a la atmósfera. Una pared es *delgada* cuando su espesor es inferior aproximadamente a la mitad de la dimensión menor de la abertura. En este caso, el líquido toca solamente el borde aguas arriba. La pared es *gruesa* si su espesor es mayor y permite que el chorro vuelva a adherirse a ella. La descarga por un orificio es *libre* si el chorro sale a la atmósfera y *sumergida* si entra en un segundo recipiente por debajo de la superficie libre de este.
:::

:::definizione{#vena-contratta titolo="Vena contracta"}
El fluido se aproxima al orificio desde diferentes direcciones. Los caminos no son paralelos a su eje, y, por tanto, el chorro continúa contrayéndose después de que abandona la pared. La sección transversal donde termina la contracción y los caminos se vuelven paralelos se llama **vena contracta**. Las mediciones lo colocan aproximadamente la mitad de la dimensión del orificio más pequeño aguas abajo de la pared. En esta sección, las trayectorias son rectas y paralelas, y, por tanto, la distribución de presión a través de ella es hidrostática. Debido a que el medio circundante es la atmósfera, la presión manométrica se toma como cero en toda la vena contracta. Estas dos propiedades se utilizan para calcular el caudal.

::schema{solidi="-0.3,-0.4 5.3,-0.4 5.3,0 -0.3,0;-0.3,0 0,0 0,4.2 -0.3,4.2;5,0 5.3,0 5.3,1.15 5,1.15;5,1.65 5.3,1.65 5.3,4.2 5,4.2" acqua="0,0 5,0 5,3.8 0,3.8;5,1.15 5.6,1.24 7,1.2 7,1.5 5.6,1.56 5,1.65" pelo="0,5,3.8,superficie libre" tratteggi="5.6,0.9 5.6,1.9" frecce="6.1,1.37,6.9,1.37,v_c" quote="5 1.4,5 3.8,h,-0.7" etichette="6.5,2.1,vena contraída" titolo="Orificio de arista viva bajo la superficie libre. El chorro alcanza su sección más estrecha a una distancia de la pared, aguas abajo, de aproximadamente la mitad de la dimensión del orificio. En esa sección la presión manométrica es nula"}
:::

:::definizione{#coefficienti-di-efflusso titolo="Coeficientes de contracción, velocidad y descarga"}
Deje $A$ denotar el área del orificio, $A_c$ el área en la vena contracta, $v_c$ la velocidad media allí, y $h$ la carga en el centroide del orificio, medido abajo de la superficie libre aguas arriba. El **coeficiente de contracción**, el **coeficiente de velocidad** y el **coeficiente de descarga** se definen por
$$
C_c = \frac{A_c}{A} ,
\qquad
C_v = \frac{v_c}{\sqrt{2 g h}} ,
\qquad
\mu = C_c\,C_v .
$$
La primera mide la contracción del chorro, la segunda la reducción de la velocidad debido a la disipación de energía en la entrada, y la tercera combina ambos efectos. Para un orificio de borde afilado en una pared delgada, los tres son menores que $1$ y se determinan mediante mediciones de laboratorio. Los coeficientes satisfacen $\mu = C_c C_v$, y, por tanto, dos determinan el tercero. Por tanto, una prueba que mide el caudal y el diámetro de la vena contracta también determina $C_v$.
:::

## Descarga a través de un pequeño orificio

:::richiamo{titolo="La ecuación de Bernoulli para un fluido real"}
Para un flujo constante de un fluido incompresible entre dos secciones con líneas de corriente rectas y paralelas y factor de corrección $\alpha = 1$,
$$
z_1 + \frac{p_1}{\gamma} + \frac{v_1^2}{2g} = z_2 + \frac{p_2}{\gamma} + \frac{v_2^2}{2g} + \Delta H ,
$$
donde $\Delta H \geq 0$ es la pérdida de carga entre las secciones aguas arriba y aguas abajo. Vea el capítulo sobre la ecuación de Bernoulli y la carga total.
:::

::::teorema{#portata-di-una-luce titolo="Caudal por un orificio pequeño en carga"}
Considerar un orificio del área $A$ en la pared vertical delgada de un tanque de carga constante, descargando a la atmósfera. Sea $h$ la carga en el centroide del orificio y asuma que su dimensión vertical es pequeña en comparación con $h$. El caudal es entonces
$$
Q = \mu\,A\,\sqrt{2 g h} .
$$
Con $\mu$ tomado de una mesa, la fórmula da el caudal para un orificio dado. A la inversa, un caudal medido da el coeficiente del orificio bajo prueba. Para un orificio circular de diámetro $D = 50\,\mathrm{mm}$ con $h = 1{,}80\,\mathrm{m}$ y $\mu = 0{,}61$, los resultados son $A = 1{,}96 \cdot 10^{-3}\,\mathrm{m^2}$, $\sqrt{2gh} = 5{,}94\,\mathrm{m/s}$ y $Q = 7{,}12\,\mathrm{L/s}$.

:::dimostrazione
Aplicar la ecuación de Bernoulli entre la superficie libre y la vena contracta, donde la presión manométrica es cero. Luego, use los dos coeficientes para convertir la velocidad en descarga.

Elegir el plano horizontal a través del orificio centroide como el dato de elevación. Tomar la sección $1$ en la superficie libre del tanque y la sección $2$ en la vena contracta. En la sección $1$, $z_1 = h$. También $p_1 = 0$ porque la superficie está expuesta a la atmósfera, y $v_1 = 0$ porque el nivel es constante y el área del tanque es mucho más grande que el área del orificio. Por tanto, la carga total aguas arriba es $H_1 = h$. En la vena contracta la presión manométrica es cero. Dado que el orificio es pequeño, tomar $z_2 = 0$ a lo largo de esta sección y utilizar la velocidad media $v_c$ en cada punto. Se tiene $H_2 = \dfrac{v_c^2}{2g}$.

La ecuación de Bernoulli entre las dos secciones da
$$
h = \frac{v_c^2}{2g} + \Delta H .
$$
Escribir la pérdida como una fracción de la carga estableciendo $\Delta H = \left(1 - C_v^2\right) h$ con $0 < C_v < 1$, dado que $0 \leq \Delta H < h$. La sustitución da $\dfrac{v_c^2}{2g} = C_v^2\,h$, o
$$
v_c = C_v\sqrt{2 g h} ,
$$
que es la definición del coeficiente de velocidad. En la vena contracta la velocidad es uniforme y normal a la sección, y, por tanto, el caudal es igual al área de la sección multiplicado por la velocidad:
$$
Q = A_c\,v_c = C_c A \cdot C_v \sqrt{2 g h} = \mu\,A\,\sqrt{2 g h} .
$$
:::
::::

:::osservazione{#valori-dei-coefficienti titolo="Valores experimentales de los coeficientes"}
Los tres coeficientes se miden experimentalmente. Dependen de la forma del orificio, la relación de tamaño de carga a orificio y el número de Reynolds. Para un orificio circular de bordes afilados en una pared delgada bajo una carga de varios diámetros, las mediciones ponen $C_c$ entre $0{,}61$ y $0{,}64$ y $C_v$ entre $0{,}96$ y $0{,}99$. Así, $\mu$ se encuentra entre $0{,}59$ y $0{,}63$. A menos que se especifique el opuesto, utilice $\mu = 0{,}61$ en los cálculos. Una entrada redondeada suprime la contracción, dando $C_c = 1$ y $\mu = C_v \approx 0{,}97$. Un tubo que se proyecta en el tanque aumenta la contracción y lleva $\mu$ a respecto a $0{,}50$. Los coeficientes permanecen esencialmente constantes mientras el chorro es turbulento, correspondiendo a números de Reynolds por encima respecto a $10^4$ en la vena contracta.
:::

:::osservazione{#traiettoria-del-getto titolo="Trayectoria del chorro y medición del coeficiente de velocidad"}
Más allá de la vena contracta, el chorro es actuado solo por gravedad si se descuida la resistencia del aire y, por tanto, sus partículas siguen parábolas. Coloca el origen en el centro de la vena contracta, con $x$ horizontales y $y$ apuntando hacia abajo. Cada partícula se mueve como un proyectil lanzado horizontalmente a la velocidad $v_c$:
$$
\begin{cases}
x = v_c\,t \\[4pt]
y = \dfrac{1}{2}\,g\,t^2
\end{cases}
$$
El tiempo de eliminación da $y = \dfrac{g\,x^2}{2\,v_c^2}$, así que
$$
v_c = x\,\sqrt{\frac{g}{2\,y}} .
$$
La medición de las coordenadas de un punto en el chorro da $v_c$. Si se conoce la carga, también da el coeficiente de velocidad $C_v = \dfrac{v_c}{\sqrt{2gh}}$. Esta es la determinación de laboratorio más simple de $C_v$ porque no es necesario medir el diámetro de la vena contracta.
:::

## Orificios grandes

Cuando la altura del orificio es comparable a la carga, la velocidad teórica $\sqrt{2gy}$ cambia apreciablemente entre su parte superior e inferior. Por tanto, el caudal debe integrarse sobre la altura.

::::teorema{#luce-di-grandi-dimensioni titolo="Descarga a través de un orificio rectangular grande"}
Consideremos un orificio rectangular de bordes afilados de anchura $b$ en una pared vertical delgada. Sus bordes superior e inferior se encuentran a profundidades $h_1$ y $h_2$ por debajo de la superficie libre aguas arriba. Sea $\mu$ su coeficiente de descarga. Entonces
$$
Q = \frac{2}{3}\,\mu\,b\,\sqrt{2g}\,\left(h_2^{\frac{3}{2}} - h_1^{\frac{3}{2}}\right) .
$$
La fórmula se aplica a las compuertas inferiores y aberturas altas en presas, para las cuales la aproximación de pequeño orificio es insuficientemente precisa. Para $b = 1{,}00\,\mathrm{m}$, $h_1 = 0{,}50\,\mathrm{m}$, $h_2 = 1{,}50\,\mathrm{m}$ y $\mu = 0{,}62$ el resultado es $Q = 2{,}72\,\mathrm{m^3/s}$, en comparación con $2{,}75\,\mathrm{m^3/s}$ de la fórmula de pequeño orificio.

::schema{solidi="-3.3,-0.4 0.3,-0.4 0.3,0 -3.3,0;-3.3,0 -3,0 -3,4.4 -3.3,4.4;0,0 0.3,0 0.3,1 0,1;0,3 0.3,3 0.3,4.4 0,4.4" acqua="-3,0 0,0 0,4 -3,4" pelo="-3,0,4,superficie libre" frecce="0,3,0.6,3,;0,2.5,0.74,2.5,;0,2,0.85,2,;0,1.5,0.95,1.5,;0,1,1.04,1,√(2gy)" quote="0 3,0 4,h_1,-0.5;0 1,0 4,h_2,-1.4" titolo="Orificio de grandes dimensiones. La velocidad teórica $\sqrt{2 g y}$ aumenta con la profundidad $y$, por lo que el caudal se calcula sumando las contribuciones de las franjas horizontales"}

:::dimostrazione
Dividir la abertura en tiras horizontales lo suficientemente delgadas como para tratarlas como pequeños orificios, luego agregue sus contribuciones.

La franja entre las profundidades $y$ y $y + dy$ tiene el área $b\,dy$. En primera aproximación, la carga en su centroide es $y$, de modo que el caudal que la atraviesa es
$$
dQ = \mu\,b\,\sqrt{2 g y}\;dy .
$$
Usar el mismo $\mu$ para todas las tiras porque la contracción depende de la forma del borde en lugar de su profundidad. La integración entre las profundidades de los dos bordes da
$$
Q = \int_{h_1}^{h_2} \mu\,b\,\sqrt{2 g y}\;dy
= \mu\,b\,\sqrt{2g}\,\left[\frac{2}{3}\,y^{\frac{3}{2}}\right]_{h_1}^{h_2}
= \frac{2}{3}\,\mu\,b\,\sqrt{2g}\,\left(h_2^{\frac{3}{2}} - h_1^{\frac{3}{2}}\right) .
$$
:::
::::

:::osservazione{#errore-luce-piccola titolo="Cuándo puede considerarse pequeño un orificio"}
Sea $a = h_2 - h_1$ la altura del orificio, $h_G = \dfrac{h_1 + h_2}{2}$ la carga centroide y $\varepsilon = \dfrac{a}{2\,h_G}$. La relación del caudal exacto a la dada por la aproximación de pequeño orificio es
$$
\frac{Q}{\mu\,b\,a\,\sqrt{2 g h_G}}
= \frac{(1 + \varepsilon)^{\frac{3}{2}} - (1 - \varepsilon)^{\frac{3}{2}}}{3\,\varepsilon}
= 1 - \frac{\varepsilon^2}{24} - \frac{\varepsilon^4}{128} - \dots
$$
Así que la fórmula de pequeño orificio sobreestima el caudal en respecto a $\dfrac{\varepsilon^2}{24}$. Si la altura es la mitad de la carga centroide, $\varepsilon = 0{,}25$ y la discrepancia es $0{,}26\%$. Si la altura es una vez y media la carga, $\varepsilon = 0{,}75$ y la discrepancia excede $2\%$. Para alturas por debajo de la carga del centroide, la discrepancia se mantiene cerca del uno por ciento y se utiliza la fórmula más simple.
:::

## Flujo bajo compuertas y a través de orificios sumergidos

:::definizione{#efflusso-sotto-paratoia titolo="Flujo bajo una compuerta plana"}
Una compuerta plana vertical elevada $a$ por encima de la parte inferior de un canal rectangular de anchura $b$ deja una abertura del área $A = b\,a$. Cuando la superficie libre de aguas abajo se mantiene por debajo del borde inferior de la compuerta, la descarga es **libre** y se calcula mediante
$$
Q = \mu\,b\,a\,\sqrt{2 g h} ,
$$
donde $h$ es el calado aguas arriba medida desde el fondo del canal. El coeficiente de descarga de compuerta $\mu$ se encuentra entre $0{,}55$ y $0{,}60$ para $\dfrac{a}{h}$ menos que $\dfrac{1}{3}$. El chorro se contrae verticalmente aguas abajo de la compuerta hasta una profundidad $a_c = C_c\,a$, con $C_c$ respecto a $0{,}61$. En esa sección el número de Froude excede uno, y, por tanto, el flujo es supercrítico y se conecta al flujo aguas abajo a través de un resalto hidráulico. Vea el capítulo sobre perfiles de flujo constante y el resalto hidráulico.

::schema{solidi="0,-0.35 6,-0.35 6,0 0,0;2.9,0.5 3.1,0.5 3.1,2.9 2.9,2.9" acqua="0,0 2.9,0 2.9,2.2 0,2.2;2.9,0 3.1,0.5 3.5,0.33 6,0.28 6,0 3.1,0" pelo="0,2.9,2.2,;3.9,5.1,0.28," tratteggi="3.5,0 3.5,0.75" frecce="3.9,0.14,4.8,0.14,v_c" etichette="5.3,0.6,a_c" quote="3 0,3 0.5,a,-0.45;0 0,0 2.2,h,-0.5" titolo="Descarga libre por debajo de una compuerta plana. El chorro se contrae a una profundidad $a_c = C_c\,a$"}
:::

::::teorema{#luce-rigurgitata titolo="Caudal por un orificio sumergido"}
Considerar un orificio del área $A$ y el coeficiente de descarga $\mu$ en la pared que separa dos contenedores. Está sumergido por ambos lados. Sea $\Delta h$ la diferencia entre las elevaciones de superficie libre. Entonces
$$
Q = \mu\,A\,\sqrt{2 g\,\Delta h} .
$$
La expresión tiene la misma forma que para el caudal libre, con la diferencia en elevaciones de superficie libre reemplazando la carga en el centroide. Se aplica a las aberturas entre tanques, compuertas sumergidas y pasajes que conectan las cuencas.

::schema{solidi="-0.35,-0.4 9.35,-0.4 9.35,0 -0.35,0;-0.35,0 0,0 0,3.6 -0.35,3.6;9,0 9.35,0 9.35,3.6 9,3.6;4.4,0 4.6,0 4.6,0.8 4.4,0.8;4.4,1.2 4.6,1.2 4.6,3.6 4.4,3.6" acqua="0,0 4.4,0 4.4,3 0,3;4.6,0 9,0 9,1.8 4.6,1.8;4.4,0.8 4.6,0.8 4.6,1.2 4.4,1.2" pelo="0,4.4,3,;4.6,9,1.8," tratteggi="4.6,3 7.6,3" frecce="4.1,1,5.2,1,v_c" quote="7 1.8,7 3,Δh,0.6" titolo="La descarga a través de un orificio sumergido depende de la diferencia $\Delta h$ entre las dos elevaciones de superficie libre"}

:::dimostrazione
Aplicar la ecuación de Bernoulli entre el punto $1$ en la superficie libre aguas arriba y la vena contracta $2$ justo aguas abajo de la abertura. Usar el plano horizontal a través del orificio centroide como dato.

Los caminos en la vena contracta son rectos y paralelos, y, por tanto, la distribución de presión a través de esta sección es hidrostática. El chorro entra en el líquido corriente abajo que está casi en reposo cerca del orificio, y, por tanto, la presión en la vena contracta es la presión hidrostática corriente abajo. Si $h_v$ es la elevación de la superficie libre corriente abajo por encima del centroide del orificio, entonces $\dfrac{p_2}{\gamma} = h_v$ y $z_2 = 0$. Sea $h_m$ la carga de superficie libre aguas arriba. Siguiendo los mismos pasos que para el caudal libre, la ecuación de Bernoulli da
$$
h_m = h_v + \frac{v_c^2}{2g} + \Delta H .
$$
Establecer $\Delta h = h_m - h_v$ y escribir la pérdida como $\Delta H = \left(1 - C_v^2\right)\Delta h$. Esto da $v_c = C_v\sqrt{2 g\,\Delta h}$ y por tanto
$$
Q = A_c\,v_c = \mu\,A\,\sqrt{2 g\,\Delta h} .
$$
:::
::::

:::attenzione
En un orificio sumergido, la carga motriz es la *diferencia de cotas* entre las dos superficies libres. La profundidad por debajo de la superficie aguas arriba por sí sola no da la carga.

Si las superficies libres están $4{,}00\,\mathrm{m}$ y $2{,}50\,\mathrm{m}$ por encima del centroide de un orificio de área $A = 0{,}0314\,\mathrm{m^2}$ y coeficiente $\mu = 0{,}60$, los resultados son $\Delta h = 1{,}50\,\mathrm{m}$ y $Q = 102\,\mathrm{L/s}$. El uso de $4{,}00\,\mathrm{m}$ daría $167\,\mathrm{L/s}$, el caudal que el mismo orificio suministraría a la atmósfera.
:::

## Vaciado de un depósito con nivel de agua decreciente

:::richiamo{titolo="Ecuaciones diferenciales separables"}
Considerar $\dfrac{dh}{dt} = f(h)$ con $f$ continuo y distinto de cero en el intervalo de interés. Separar las variables e integrarlas del instante inicial en el nivel $h_0$ al tiempo $t$ en el nivel $h$ para obtener
$$
t = \int_{h_0}^{h} \frac{ds}{f(s)} .
$$
Véase el capítulo sobre ecuaciones diferenciales en Análisis Matemático 1.
:::

::::teorema{#svuotamento titolo="Tiempo de vaciado de un depósito prismático"}
Considerar un tanque prismático de área de planta constante $\Omega$ sin flujo de entrada. Un orificio inferior o lateral tiene un área $A$ y un coeficiente de descarga $\mu$. Sea el $h$ la carga sobre su centroide. El tiempo para que la carga caiga de $h_0$ a $h_1$, con $0 \leq h_1 < h_0$, es
$$
t = \frac{2\,\Omega\left(\sqrt{h_0} - \sqrt{h_1}\right)}{\mu\,A\,\sqrt{2g}} .
$$
El tiempo de drenaje varía directamente con el área del plan del tanque e inversamente con el área del orificio. Para un drenaje completo, set $h_1 = 0$, que da $t = \dfrac{2\,\Omega\sqrt{h_0}}{\mu A \sqrt{2g}}$.

::schema{solidi="-0.3,0 0,0 0,4 -0.3,4;3,0 3.3,0 3.3,4 3,4;-0.3,-0.3 1.3,-0.3 1.3,0 -0.3,0;1.7,-0.3 3.3,-0.3 3.3,0 1.7,0" acqua="0,0 3,0 3,2.6 0,2.6;1.3,0 1.7,0 1.64,-1.4 1.36,-1.4" pelo="0,3,2.6," tratteggi="0,3.4 3,3.4" quote="3 0,3 2.6,h(t),0.6" etichette="1.5,3.6,h_0;1.5,-1.75,Q = μA√(2gh)" titolo="A medida que el depósito drena, la carga en el orificio disminuye con el tiempo, reduciendo la descarga"}

:::dimostrazione
Dado que el nivel del agua cae lentamente, trate el flujo como constante en cada instante y escriba un balance de volumen para el tanque.

El flujo es *cuasipermanente*. En cualquier instante, la fórmula de orificio utiliza la carga instantánea $h$, y, por tanto, el caudal es $Q = \mu A \sqrt{2 g h}$. Esta suposición se mantiene cuando el área del orificio es mucho más pequeña que el área del plano del tanque. La velocidad de caída de la superficie libre es entonces despreciable en comparación con la velocidad del orificio, y, por tanto, la altura de velocidad aguas arriba permanece despreciable como en un tanque de carga constante.

Durante $dt$, un volumen $Q\,dt$ sale del orificio y el nivel cae $-dh$, con $dh < 0$. El volumen de caudal es igual al volumen perdido del tanque, por lo que
$$
\Omega\,(-dh) = \mu\,A\,\sqrt{2 g h}\;dt .
$$
La separación de variables y la integración entre las dos cargas da
$$
t = \frac{\Omega}{\mu A \sqrt{2g}}\int_{h_1}^{h_0} \frac{dh}{\sqrt{h}}
= \frac{\Omega}{\mu A \sqrt{2g}}\Big[\,2\sqrt{h}\,\Big]_{h_1}^{h_0}
= \frac{2\,\Omega\left(\sqrt{h_0} - \sqrt{h_1}\right)}{\mu A \sqrt{2g}} .
$$
:::
::::

:::osservazione{#portata-media-svuotamento titolo="Caudal medio durante el vaciado de un depósito"}
Se tiene el caudal medio durante el intervalo de drenaje es la media aritmética de los caudales inicial y final:
$$
Q_m = \frac{\Omega\left(h_0 - h_1\right)}{t}
= \frac{\mu A \sqrt{2g}\left(h_0 - h_1\right)}{2\left(\sqrt{h_0} - \sqrt{h_1}\right)}
= \frac{\mu A \sqrt{2g}\left(\sqrt{h_0} + \sqrt{h_1}\right)}{2}
= \frac{Q_0 + Q_1}{2} ,
$$
donde se ha utilizado $h_0 - h_1 = \left(\sqrt{h_0} - \sqrt{h_1}\right)\left(\sqrt{h_0} + \sqrt{h_1}\right)$. Para el drenaje completo $Q_m = \dfrac{Q_0}{2}$, y, por tanto, el tiempo es el doble del tiempo requerido si el caudal permanece en su valor inicial. Esta relación comprueba un cálculo del tiempo de drenaje. El volumen descargado dividido por el tiempo debe ser igual a la media de las dos caudales finales.
:::

:::esempio{titolo="Vaciado de un depósito"}
Un tanque prismático del área $\Omega = 10{,}0\,\mathrm{m^2}$ en planta tiene un orificio circular inferior de diámetro $D = 100\,\mathrm{mm}$ con $\mu = 0{,}60$. El nivel inicial de agua es $h_0 = 2{,}50\,\mathrm{m}$ por encima del orificio centroide. Esto da $A = 7{,}85 \cdot 10^{-3}\,\mathrm{m^2}$ y $\mu A \sqrt{2g} = 0{,}0209\,\mathrm{m^{5/2}/s}$, así que
$$
t = \frac{2 \cdot 10{,}0 \cdot \sqrt{2{,}50}}{0{,}0209}\,\mathrm{s} = 1515\,\mathrm{s} \approx 25\,\mathrm{min} .
$$
El caudal inicial es $Q_0 = 0{,}0209 \cdot \sqrt{2{,}50} = 33{,}0\,\mathrm{L/s}$ y el caudal medio es $16{,}5\,\mathrm{L/s}$, obtenida también dividiendo el volumen $25{,}0\,\mathrm{m^3}$ por $1515\,\mathrm{s}$.
:::

:::osservazione{#travaso titolo="Trasvase entre dos depósitos"}
Consideremos dos tanques prismáticos de áreas en planta $\Omega_1$ y $\Omega_2$ conectadas por un orificio sumergido de área $A$ y coeficiente $\mu$. La diferencia $\Delta$ entre los niveles de agua disminuye a medida que el primer nivel cae y el segundo aumenta. En el intervalo $dt$,
$$
-d\Delta = \frac{Q\,dt}{\Omega_1} + \frac{Q\,dt}{\Omega_2} ,
\qquad
Q = \mu A \sqrt{2 g\,\Delta} .
$$
Separar variables e integrar da
$$
t = \frac{2\left(\sqrt{\Delta_0} - \sqrt{\Delta_1}\right)}{\mu A \sqrt{2g}\left(\dfrac{1}{\Omega_1} + \dfrac{1}{\Omega_2}\right)} ,
$$
que se reduce a la fórmula del tiempo de drenaje cuando el segundo tanque es tan grande que su nivel permanece constante, es decir, durante $\Omega_2 \to \infty$. El volumen transferido a medida que la diferencia de nivel cae de $\Delta_0$ a $\Delta_1$ es $V = \dfrac{\Omega_1\,\Omega_2}{\Omega_1 + \Omega_2}\left(\Delta_0 - \Delta_1\right)$. El primer nivel cae en $\dfrac{V}{\Omega_1}$ y el segundo sube en $\dfrac{V}{\Omega_2}$. Estos cambios se suman a la reducción de la diferencia de nivel.
:::

## Vertederos de pared delgada

:::definizione{#stramazzo titolo="Vertedero"}
Un **vertedero** es una abertura sin límite superior, o equivalentemente un umbral sobre el cual fluye líquido con su superficie libre expuesta a la atmósfera. El borde superior del umbral es la *cresta* y la lámina de agua que pasa sobre él se llama *lámina vertiente*. La **carga sobre el vertedero**, $h$, es la altura de la superficie libre de aguas arriba sobre la cresta. Se mide varias longitudes de carga aguas arriba, donde la superficie aún no ha sido arrastrada por el flujo. Un vertedero es *de pared delgada* si la lámina vertiente solo toca el umbral en el borde de aguas arriba. El caudal depende entonces solo de la carga, y, por tanto, un vertedero de pared delgada puede medir el flujo en canales y laboratorios.
:::

::::teorema{#stramazzo-rettangolare titolo="Caudal sobre un vertedero rectangular de pared delgada"}
Considérese un vertedero rectangular de pared delgada en una placa vertical fina con una cresta horizontal de anchura $b$, carga $h$ y una lámina vertiente ventilada, de modo que pueda entrar aire por debajo de la lámina de agua. Entonces
$$
Q = \mu\,b\,h\,\sqrt{2 g h} ,
$$
donde $\mu$ es el coeficiente de descarga de vertedero, de orden $0{,}42$. Esta es **la fórmula de Bazin**. Da el caudal sobre una cresta especificada y se utiliza en laboratorios para medir el flujo de una sola lectura de la carga. Para $b = 1{,}00\,\mathrm{m}$, $h = 0{,}20\,\mathrm{m}$ y $\mu = 0{,}42$ da $Q = 0{,}166\,\mathrm{m^3/s}$.

::schema{solidi="0,-0.35 6,-0.35 6,0 0,0;2.9,0 3.1,0 3.1,1.5 2.9,1.5" acqua="0,0 2.9,0 2.9,2.1 0,2.1;2.9,2.1 3.3,2.0 3.7,1.6 3.95,1.05 4.1,0.35 4.15,0 3.65,0 3.6,0.55 3.4,1.1 3.2,1.42 3.1,1.5" pelo="0,2.9,2.1," tratteggi="2.0,2.1 4.6,2.1;2.0,1.5 4.6,1.5" quote="3 1.5,3 2.1,h,-0.55;3 0,3 1.5,p,-1.15" etichette="5.1,1.2,lámina vertiente" titolo="Vertedero rectangular de pared delgada. La carga $h$ sobre la cresta de altura $p$ se mide aguas arriba de la zona de descenso de la superficie libre"}

:::dimostrazione
Repetir la derivación de gran orificio, tomando el borde superior en la superficie libre, y, por tanto, $h_1 = 0$ y $h_2 = h$.

La tira entre las profundidades $y$ y $y + dy$ por debajo de la superficie libre contribuye $dQ = \mu'\,b\,\sqrt{2 g y}\;dy$, por tanto
$$
Q = \mu'\,b\,\sqrt{2g}\int_0^{h} \sqrt{y}\;dy
= \frac{2}{3}\,\mu'\,b\,\sqrt{2g}\;h^{\frac{3}{2}}
= \frac{2}{3}\,\mu'\,b\,h\,\sqrt{2 g h} ,
$$
El ajuste $\mu = \dfrac{2}{3}\,\mu'$ da la expresión indicada. La derivación explica la forma de la expresión, específicamente su dependencia de la potencia $\dfrac{3}{2}$ de la carga. $\mu$ se mide porque la curva de lana aerodinamiza y la distribución de presión no es hidrostática.
:::
::::

:::osservazione{#coefficiente-bazin titolo="Coeficiente de descarga para vertederos rectangulares"}
El coeficiente $\mu$ se obtiene a partir de mediciones de laboratorio. Bazin representó sus medidas por
$$
\mu = 0{,}405 + \frac{0{,}003}{h} ,
$$
con $h$ en metros, cargas entre $0{,}05$ y $0{,}60\,\mathrm{m}$, y una cresta alta con relación a la carga. Una segunda corrección representa la altura $p$ de cresta por encima del lecho de canales. Para $h = 0{,}20\,\mathrm{m}$ la fórmula produce $\mu = 0{,}420$. Si el vertedero es más estrecho que el canal, la nappe también se contrae en los lados. Usar el ancho reducido $b - 0{,}2\,h$ de Francis o un coeficiente tabulado más pequeño.
:::

::::teorema{#stramazzo-triangolare titolo="Descarga sobre un vertedero triangular"}
Consideremos un rebosadero triangular de cresta afilada con su vértice hacia abajo, una línea central vertical, un ángulo de muesca $\theta$ y una carga $h$ medido desde el vértice. Entonces
$$
Q = \frac{8}{15}\,\mu\,\tan\frac{\theta}{2}\,\sqrt{2g}\;h^{\frac{5}{2}} .
$$
Esta es **la fórmula de Thomson**. Para $\theta = 90^\circ$, es decir, $\tan\dfrac{\theta}{2} = 1$, y $\mu = 0{,}60$, la expresión habitual es $Q = 1{,}42\,h^{\frac{5}{2}}$ con $Q$ en $\mathrm{m^3/s}$ y $h$ en metros. Para $h = 0{,}15\,\mathrm{m}$ esto da $Q = 12{,}4\,\mathrm{L/s}$.

::schema{solidi="0,0 3,0 3,0.6 0.6,3 0,3;3,0 6,0 6,3 5.4,3 3,0.6" acqua="3,0.6 4.8,2.4 1.2,2.4" pelo="1.2,4.8,2.4," tratteggi="-0.5,0.6 3,0.6;-0.5,2.4 1.2,2.4" quote="0 0.6,0 2.4,h,-0.55" etichette="3,1.05,θ" titolo="Vertedero triangular de Thomson visto desde aguas abajo. La carga $h$ se mide a partir del vértice y la anchura de la abertura aumenta con la altura"}

:::dimostrazione
A una profundidad $y$ por debajo de la superficie, la abertura tiene una anchura $2\,(h - y)\tan\dfrac{\theta}{2}$ porque los lados del triángulo comienzan en el vértice a la profundidad $h$. La tira entre $y$ y $y + dy$ contribuye
$$
dQ = 2\,\mu\,(h - y)\,\tan\frac{\theta}{2}\,\sqrt{2 g y}\;dy ,
$$
Integrando entre $0$ y $h$ con $\displaystyle\int_0^h (h - y)\sqrt{y}\;dy = \frac{2}{3}h^{\frac{5}{2}} - \frac{2}{5}h^{\frac{5}{2}} = \frac{4}{15}h^{\frac{5}{2}}$ da
$$
Q = 2\,\mu\,\tan\frac{\theta}{2}\,\sqrt{2g}\cdot\frac{4}{15}h^{\frac{5}{2}}
= \frac{8}{15}\,\mu\,\tan\frac{\theta}{2}\,\sqrt{2g}\;h^{\frac{5}{2}} .
$$
:::
::::

## Medición de caudales con vertederos

:::osservazione{#sensibilita-stramazzi titolo="Elección del vertedero y sensibilidad de la medición"}
Ambas fórmulas tienen la forma $Q = k\,h^{n}$, con $n = \dfrac{3}{2}$ para el rebosadero rectangular y $n = \dfrac{5}{2}$ para el rebosadero triangular. La diferenciación da
$$
\frac{dQ}{Q} = n\,\frac{dh}{h} ,
$$
Así, un error dado $dh$ en la lectura de la carga produce un error de caudal relativo menor en una carga mayor. Al mismo caudal, el vertedero triangular opera bajo una carga mayor, compensando su exponente más grande. A los $Q = 85\,\mathrm{L/s}$, un dique Bazin con $b = 0{,}80\,\mathrm{m}$ y $\mu = 0{,}42$ requiere $h = 0{,}148\,\mathrm{m}$, mientras que un dique Thomson con $\theta = 90^\circ$ requiere $h = 0{,}324\,\mathrm{m}$. Por tanto, un error de lectura de $1\,\mathrm{mm}$ produce un error de caudal de $1{,}0\%$ en el primer caso y $0{,}77\%$ en el segundo. Por eso se prefieren los vertederos triangulares para flujos pequeños.

::grafico{f="1.860368*x^1.5;0.01417423*x^2.5" xmin=0 xmax=42 ymin=0 ymax=500 nomi="h,Q" punti="30,305.7,pieno;30,69.9,pieno" titolo="Curvas de clasificación con carga $h$ en centímetros y descarga $Q$ en litros por segundo. La curva de color es para un vertedero rectangular con $b = 1{,}00\,\mathrm{m}$ y $\mu = 0{,}42$. La curva discontinua es para un vertedero triangular con $\theta = 90^\circ$ y $\mu = 0{,}60$. A $h = 30\,\mathrm{cm}$ las descargas son $306\,\mathrm{L/s}$ y $69{,}9\,\mathrm{L/s}$"}
:::

:::attenzione
Mide la carga aguas arriba a una distancia de la cresta de al menos cuatro veces la carga. En la cresta, el flujo ya ha arrastrado la superficie hacia abajo. Una lectura demasiado cerca de la cresta subestima por tanto, la carga.

Para un vertedero Bazin con $b = 1{,}00\,\mathrm{m}$ y carga real $0{,}20\,\mathrm{m}$, el caudal es $0{,}166\,\mathrm{m^3/s}$. Una lectura de $0{,}17\,\mathrm{m}$ daría $0{,}130\,\mathrm{m^3/s}$, un error de $22\%$.
:::

## Vertederos de pared gruesa y umbrales

:::richiamo{titolo="Calado crítico"}
En un canal rectangular de anchura $b$ que lleva el caudal $Q$, la energía específica $E = h + \dfrac{Q^2}{2 g b^2 h^2}$ alcanza un mínimo en el calado crítico
$$
h_c = \sqrt[3]{\frac{Q^2}{g\,b^2}} ,
$$
donde el número de Froude es $1$, la velocidad es $\sqrt{g\,h_c}$, y $E_{\min} = \dfrac{3}{2}\,h_c$. Vea el capítulo sobre flujo de canal abierto y energía específica.
:::

::::teorema{#stramazzo-parete-grossa titolo="Caudal sobre un vertedero de pared gruesa"}
Consideremos un umbral horizontal de anchura $b$ y una longitud de cresta mayor que aproximadamente tres veces la carga. La superficie libre corriente arriba está $H$ por encima de la cresta y la velocidad de aproximación es insignificante. Si las pérdidas son insignificantes y el flujo alcanza un calado crítico en la cresta, el caudal es
$$
Q = \left(\frac{2}{3}\right)^{\frac{3}{2}} b\,\sqrt{g}\;H^{\frac{3}{2}} = 0{,}385\,b\,H\,\sqrt{2 g H} .
$$
El coeficiente $0{,}385$ coincide con el valor medido para un umbral de borde afilado. Por tanto, también se usa la forma empírica $Q = \mu\,b\,H\sqrt{2 g H}$, con $\mu$ entre $0{,}35$ y $0{,}40$ dependiendo de la forma del borde de cresta. Para $b = 1{,}50\,\mathrm{m}$ y $H = 0{,}40\,\mathrm{m}$, los resultados son $Q = 0{,}647\,\mathrm{m^3/s}$ y $h_c = 0{,}267\,\mathrm{m}$.

:::dimostrazione
La napa se vuelve a unir a la cresta, y, por tanto, las líneas de corriente son rectas y paralelas y el flujo tiene una sección rectangular de anchura $b$ y profundidad $h$. Con pérdidas insignificantes y la altura de velocidad aguas arriba, la energía específica con respecto a la cresta se conserva e iguala $E = H$.

El flujo cambia de subcrítico a supercrítico a medida que cruza el umbral. El estado crítico, en el que la energía específica es menor, se produce por tanto en la sección de salida. De $E_{\min} = \dfrac{3}{2}h_c$ y $E = H$ se deduce que $h_c = \dfrac{2}{3}H$. A un calado crítico la velocidad es igual a $\sqrt{g\,h_c}$, así que
$$
Q = b\,h_c\sqrt{g\,h_c} = b\,\sqrt{g}\left(\frac{2}{3}H\right)^{\frac{3}{2}} .
$$
Comparación con $\mu\,b\,H\sqrt{2 g H}$ da $\mu = \dfrac{1}{\sqrt{2}}\left(\dfrac{2}{3}\right)^{\frac{3}{2}} = 0{,}385$.
:::
::::

:::osservazione{#soglie titolo="Umbrales y presas de poca altura"}
Un umbral de cresta ancha que abarca toda la anchura del canal establece el caudal desde el nivel aguas arriba solo, siempre que el nivel aguas abajo sea lo suficientemente bajo como para que el umbral se descargue libremente. Por tanto, tales umbrales pueden actuar como secciones de control en canales y como caudalímetros en instalaciones. La forma de la cresta afecta el coeficiente. Los bordes afilados dan $\mu \approx 0{,}385$, mientras que una entrada redondeada reduce la disipación y acerca $\mu$ a $0{,}40$. Los perfiles de presa en forma de río dan valores aún más altos. Cuando el nivel de aguas abajo supera la cota de la cresta, el umbral queda *sumergido*. El caudal depende entonces del nivel aguas abajo también, y, por tanto, el umbral deja de actuar como un control.
:::

## Toberas y potencia de los chorros

::::teorema{#potenza-del-getto titolo="Potencia de un chorro"}
Consideremos un chorro de caudal $Q$ y una velocidad uniforme $v$ a presión manométrica cero. Tomar el dato de elevación a través del eje del chorro. La potencia de flujo, la energía que cruza una sección por unidad de tiempo, es
$$
P = \gamma\,Q\,\frac{v^2}{2g} = \frac{1}{2}\,\rho\,Q\,v^2 .
$$
La potencia del chorro es la potencia máxima que una turbina de impulso u otra máquina hidráulica puede recibir del chorro. Se utiliza para dimensionar boquillas de manguera y otras boquillas en instalaciones hidráulicas.

:::dimostrazione
En el intervalo $dt$, un volumen $Q\,dt$ de peso $\gamma\,Q\,dt$ pasa a través de la sección. Cada unidad de peso lleva energía igual a la carga total, que para este chorro es
$$
H = 0 + 0 + \frac{v^2}{2g} ,
$$
porque el dato elegido da una elevación cero y la presión manométrica se anula en toda la sección. La energía que cruza la sección durante $dt$ es, por tanto, $\gamma\,Q\,dt\,\dfrac{v^2}{2g}$. Dividir por $dt$ da la potencia. La igualdad con $\dfrac{1}{2}\rho\,Q\,v^2$ sigue de $\gamma = \rho\,g$.
:::
::::

:::definizione{#ugello titolo="Tobera"}
Una **boquilla** es un accesorio convergente unido al extremo de una tubería y conformado para que el chorro permanezca en contacto con la pared hasta la salida. La contracción se suprime, y, por tanto, $C_c = 1$ y el coeficiente de descarga es igual al coeficiente de velocidad $\mu = C_v$, que varía de $0{,}96$ a $0{,}98$. Si $H$ es la carga total inmediatamente aguas arriba de la boquilla, medida con respecto a su eje de salida, la velocidad del chorro y el caudal son:
$$
v = C_v\sqrt{2 g H} ,
\qquad
Q = C_v\,A\,\sqrt{2 g H} ,
$$
donde $A$ es el área de salida. La relación de potencia de chorro a potencia disponible $\gamma Q H$ es $C_v^2$. Así, una boquilla con $C_v = 0{,}97$ suministra $94\%$ de la potencia de flujo. Descuidando la resistencia del aire, un chorro ascendente se eleva a una altura $\dfrac{v^2}{2g} = C_v^2\,H$.

::schema{nodi="A,0,1.5;B,4,1.5" condotte="A-B,0.6,D" acqua="4.7,1.37 8,1.37 8,1.63 4.7,1.63" linee="4,1.8 4.7,1.63;4,1.2 4.7,1.37" energia="0,3.2 4,3.2 4.7,3.05 8,3.05" frecce="5.3,1.5,6.5,1.5,v" quote="4 1.5,4 3.2,H,-0.5" tratteggi="7.4,1.5 7.4,3.05" etichette="2,3.45,línea de energía;6.0,2.45,altura de velocidad" riferimento=0 titolo="Tobera en el extremo de una tubería. Tras descontar la pérdida de carga en la tobera, la carga total $H$ se convierte en altura de velocidad del chorro"}
:::

:::esempio{titolo="Potencia de un chorro"}
Una boquilla con diámetros de salida $d = 30\,\mathrm{mm}$ y $C_v = 0{,}97$ recibe el flujo con la carga total $H = 25{,}0\,\mathrm{m}$ con relación a su eje. Esto da
$$
v = 0{,}97\,\sqrt{2 \cdot 9{,}81 \cdot 25{,}0} = 21{,}5\,\mathrm{m/s} ,
\qquad
A = 7{,}07 \cdot 10^{-4}\,\mathrm{m^2} ,
\qquad
Q = 15{,}2\,\mathrm{L/s} ,
$$
y la potencia del jet es
$$
P = \gamma\,Q\,\frac{v^2}{2g} = 9810 \cdot 0{,}0152 \cdot 23{,}5\,\mathrm{W} = 3{,}50\,\mathrm{kW} ,
$$
comparado con la potencia disponible $3{,}72\,\mathrm{kW}$ dada por $\gamma Q H$.
:::

:::osservazione{#ugello-su-condotta titolo="Tobera aguas abajo de una tubería con pérdida de carga"}
Para una boquilla en el extremo de un tubo largo, la carga total $H$ justo aguas arriba de la boquilla es menor que la diferencia de elevación $H_0$ entre el depósito y la boquilla porque parte de esa carga se pierde en el tubo. Sea $v_t$ la velocidad en un tubo de diámetro $D$ y longitud $L$. Las incógnitas $Q$ y $H$ satisfacen
$$
\begin{cases}
H = H_0 - \lambda\,\dfrac{L}{D}\,\dfrac{v_t^2}{2g} \\[8pt]
Q = C_v\,A\,\sqrt{2 g H}
\end{cases}
$$
donde $v_t = \dfrac{Q}{A_t}$ y $A_t$ es el área de la tubería. Sustituyendo la primera relación en la segunda da una ecuación en $Q$ solamente. Es posible una solución explícita porque ambas pérdidas varían como el cuadrado del caudal. Un diámetro de boquilla más pequeño aumenta la velocidad del chorro y reduce el caudal. En consecuencia, hay un diámetro en el que la potencia del chorro es mayor.
:::
