---
titolo: "Carga eléctrica y circuitos"
sommario: "La carga eléctrica, el significado de corriente y tensión, la ley de Ohm, las conexiones en serie y en paralelo y el cálculo de la potencia y la energía en los circuitos."
---

## La carga eléctrica

:::definizione{#carica-elettrica titolo="Carga eléctrica"}
La **carga eléctrica** es una propiedad de las partículas que forman la materia. Se representa con $q$ y se mide en culombios, con el símbolo $\mathrm{C}$. La carga puede ser positiva o negativa. En las condiciones electrostáticas que se consideran aquí, dos cuerpos con cargas del mismo signo se repelen y dos cuerpos con cargas de signo opuesto se atraen.

Los electrones tienen carga negativa y los protones tienen carga positiva. Un cuerpo es **eléctricamente neutro** cuando la suma de sus cargas es nula. Por tanto, puede contener muchas partículas cargadas y tener aun así carga total nula. Por ejemplo, una carga positiva de $3\,\mathrm{\mu C}$ y una carga negativa de $-3\,\mathrm{\mu C}$ suman cero. El prefijo micro significa una millonésima, por lo que $1\,\mathrm{\mu C}=10^{-6}\,\mathrm{C}$.

Un cuerpo inicialmente neutro que gana electrones adquiere una carga neta negativa. Un cuerpo inicialmente neutro que pierde electrones adquiere una carga neta positiva. El signo indica el tipo de carga, mientras que el valor absoluto da su magnitud.
:::

:::teorema{#conservazione-carica titolo="Conservación de la carga"}
La carga eléctrica total de un sistema que no puede intercambiar carga con el entorno se mantiene constante. Esta ley se basa en experimentos. La carga puede pasar de un cuerpo a otro mientras la suma de las cargas del sistema no cambia.

Dos cuerpos inicialmente neutros tienen carga total nula. Si tras una transferencia el primer cuerpo tiene carga $+2\,\mathrm{\mu C}$ y el segundo es el único otro cuerpo implicado, el segundo debe tener carga $-2\,\mathrm{\mu C}$, ya que
$$
+2\,\mathrm{\mu C}-2\,\mathrm{\mu C}=0.
$$
La ley permite calcular una carga final aun sin conocer los detalles de la transferencia.
:::

## Conductores y circuitos

:::definizione{#circuito-elettrico titolo="Circuito eléctrico"}
Un **conductor** contiene cargas que pueden desplazarse a través del material. En los metales, estas cargas son electrones. Un **aislante** impide este desplazamiento a grandes distancias. El cobre es un conductor, mientras que el recubrimiento de plástico de un cable actúa como aislante.

Un **circuito eléctrico** es un conjunto de componentes conectados mediante conductores. Un generador, como una pila, puede transferir energía a las cargas. Un receptor, como un resistor, recibe energía eléctrica. Un **resistor** es un componente diseñado para tener una determinada resistencia eléctrica, una magnitud que se definirá al tratar la ley de Ohm.

En un circuito sencillo de corriente continua, el camino conductor debe estar cerrado para que circule una corriente estacionaria. Un interruptor abierto interrumpe el camino y un interruptor cerrado lo completa. Por ejemplo, en el modelo con una pila y un resistor, al abrir el único interruptor la corriente estacionaria se anula en todo el circuito.

En los ejercicios, los cables y los interruptores cerrados tienen resistencia despreciable, y el generador es ideal y mantiene entre sus bornes la tensión indicada. Con estas hipótesis, en los cálculos solo hay que incluir las resistencias indicadas.

::grafico{assi=0 uguale=1 linee="0,0 0,1.3;0,1.7 0,3 2,3;3,3 5,3 5,0 0,0;-0.4,1.7 0.4,1.7;-0.2,1.3 0.2,1.3;2,2.7 3,2.7 3,3.3 2,3.3 2,2.7" vettori="3.5,3.65,4.5,3.65" etichette="-0.8,1.7,+;-0.8,1.2,−;0.35,1.45,V;2.3,3.8,R;4,4.05,I" xmin=-1.3 xmax=5.8 ymin=-0.6 ymax=4.5 titolo="Un generador ideal y un resistor forman un camino cerrado. La flecha indica el sentido convencional de la corriente en el circuito externo"}
:::

:::osservazione{titolo="Régimen estacionario"}
Un circuito está en **régimen estacionario** cuando las corrientes y las tensiones consideradas se mantienen constantes en el tiempo. El modelo excluye las breves variaciones que se producen justo después de cerrar un interruptor. Por ejemplo, en un circuito con un generador ideal de tensión constante y un resistor de resistencia constante, el modelo describe el estado que se establece tras cerrar el interruptor. Esta hipótesis permite comparar corrientes y tensiones usando un único valor para cada magnitud.
:::

## La corriente en un circuito

:::definizione{#corrente-elettrica titolo="Corriente eléctrica"}
La **corriente eléctrica** describe un flujo orientado de carga. Para medirla, se considera una sección del conductor y se determina cuánta carga la atraviesa durante un intervalo de tiempo.

Si una carga neta $\Delta q$ atraviesa la sección en el sentido elegido durante el intervalo $\Delta t>0$, la corriente media es
$$
I=\frac{\Delta q}{\Delta t}.
$$
La corriente se mide en amperios, con el símbolo $\mathrm{A}$, y $1\,\mathrm{A}=1\,\mathrm{C/s}$. En los ejercicios se considerarán corrientes constantes y se usará $q$ para la cantidad positiva de carga que pasa en el sentido convencional. En este caso, $q=I\Delta t$.

El **sentido convencional** de la corriente es el sentido en que se mueven las cargas positivas. En los cables metálicos, los electrones se mueven en sentido opuesto. En el circuito externo de una pila que alimenta un resistor, la corriente convencional circula del borne positivo al borne negativo.
:::

:::esempio{titolo="Carga que atraviesa un cable"}
En $4\,\mathrm{s}$, una carga de $12\,\mathrm{C}$ atraviesa una sección de un cable. La corriente media es
$$
I=\frac{12\,\mathrm{C}}{4\,\mathrm{s}}=3\,\mathrm{A}.
$$
Si la corriente es constante, cada segundo atraviesan la sección $3\,\mathrm{C}$. Entonces la gráfica de la carga que ha pasado en función del tiempo es una recta que pasa por el origen.

::grafico{f="3*x" xmin=0 xmax=6 ymin=0 ymax=20 nomi="t,q" legenda=0 punti="4,12,pieno" titolo="Con una corriente constante de $3\,\mathrm{A}$, la carga $q$, medida en culombios, aumenta $3\,\mathrm{C}$ cada segundo"}
:::

:::osservazione{titolo="Carga y energía en un circuito"}
En régimen estacionario, la cantidad de carga que entra en un receptor durante un intervalo de tiempo es igual a la cantidad que sale de él durante el mismo intervalo. Por tanto, la carga total del receptor se mantiene constante. La energía eléctrica transferida puede convertirse en otras formas, como la energía interna de un resistor. Por tanto, en un tramo sin ramificaciones la corriente tiene el mismo valor a ambos lados del componente, aunque el componente haya recibido energía.
:::

## La tensión entre dos puntos

:::definizione{#tensione-elettrica titolo="Diferencia de potencial"}
La **tensión**, o diferencia de potencial, entre dos puntos da la energía que se puede transferir por unidad de carga cuando la carga se desplaza entre esos puntos. En este capítulo, $V$ representa la caída de tensión positiva en un receptor en el sentido de la corriente que lo atraviesa.

Si el campo eléctrico transfiere una energía $W$ al receptor cuando una carga positiva $q$ lo atraviesa, entonces
$$
V=\frac{W}{q},
\qquad
W=qV.
$$
La unidad es el voltio, con el símbolo $\mathrm{V}$, y $1\,\mathrm{V}=1\,\mathrm{J/C}$. Por ejemplo, una tensión de $6\,\mathrm{V}$ corresponde a $6\,\mathrm{J}$ por culombio. Por tanto, una carga de $2\,\mathrm{C}$ que atraviesa el receptor transfiere $12\,\mathrm{J}$.

La tensión se mide entre *dos puntos*. Una pila ideal puede mantener una tensión entre sus bornes incluso cuando el circuito está abierto. En ese caso no hay un camino cerrado y la corriente estacionaria es nula. Por tanto, la tensión y la corriente miden dos aspectos distintos de un circuito.
:::

## Resistencia y ley de Ohm

:::definizione{#resistenza titolo="Resistencia eléctrica"}
La **resistencia eléctrica** $R$ de un componente, en las condiciones consideradas y para una corriente no nula, es el cociente entre la tensión en sus extremos y la corriente que lo atraviesa:
$$
R=\frac{V}{I}.
$$
La resistencia se mide en ohmios, con el símbolo $\Omega$, y $1\,\Omega=1\,\mathrm{V/A}$. Un componente con una tensión medida de $6\,\mathrm{V}$ en sus extremos y una corriente de $2\,\mathrm{A}$ que lo atraviesa tiene, en esas condiciones, una resistencia de $3\,\Omega$.
:::

:::teorema{#legge-ohm titolo="Primera ley de Ohm"}
Para un **conductor óhmico** mantenido a temperatura constante en el intervalo de funcionamiento considerado, la tensión y la corriente son directamente proporcionales:
$$
V=RI.
$$
La resistencia $R$ se mantiene constante al variar la tensión. La ley se basa en experimentos y da la corriente como $I=\dfrac{V}{R}$ cuando $R>0$.

Para un resistor de $4\,\Omega$, una tensión de $4\,\mathrm{V}$ produce una corriente de $1\,\mathrm{A}$ y una tensión de $8\,\mathrm{V}$ produce una corriente de $2\,\mathrm{A}$. Por tanto, al duplicar la tensión se duplica la corriente. La gráfica de $V$ en función de $I$ es una recta que pasa por el origen.

::grafico{f="4*x" xmin=0 xmax=3 ymin=0 ymax=12 nomi="I,V" legenda=0 punti="1,4,pieno;2,8,pieno" titolo="Para un resistor óhmico de $4\,\Omega$, la tensión $V$ en voltios es proporcional a la corriente $I$ en amperios"}
:::

:::attenzione
Esta proporcionalidad solo se cumple para algunos componentes. Por ejemplo, si un componente absorbe $1\,\mathrm{A}$ a $2\,\mathrm{V}$ y $1{,}5\,\mathrm{A}$ a $4\,\mathrm{V}$, los cocientes son $2\,\Omega$ y unos $2{,}67\,\Omega$. Puesto que son distintos, los datos no describen una resistencia constante.
:::

:::osservazione{titolo="Lectura de una gráfica de la ley de Ohm"}
En una gráfica con la corriente en el eje horizontal y la tensión en el eje vertical, cada punto representa un par de medidas del componente. Para una corriente no nula, al dividir la coordenada vertical entre la coordenada horizontal se obtiene la resistencia. Con la misma corriente, un resistor de mayor resistencia requiere una tensión mayor, por lo que su recta tiene más pendiente respecto al eje horizontal. Esta comparación supone los mismos ejes y las mismas escalas.
:::

## Resistores en serie

::::teorema{#resistori-serie titolo="Conexión en serie"}
Dos resistores están **en serie** cuando los atraviesa la misma corriente y no hay ramificaciones entre ellos. La tensión total es la suma de las tensiones en los dos resistores. La **resistencia equivalente** es la resistencia de un único resistor que absorbería la misma corriente total si se conectara entre los mismos bornes.

Para dos resistores en serie,
$$
R_{\mathrm{eq}}=R_1+R_2.
$$
La relación se extiende a más resistores sumando todas sus resistencias. Por ejemplo, $2\,\Omega$ y $4\,\Omega$ en serie equivalen a $6\,\Omega$. Con un generador ideal de $12\,\mathrm{V}$, la corriente es $2\,\mathrm{A}$. Las tensiones son $4\,\mathrm{V}$ y $8\,\mathrm{V}$, y su suma es $12\,\mathrm{V}$.

:::dimostrazione
La corriente $I$ es la misma en los dos resistores. Aplicando la ley de Ohm a cada uno y sumando las tensiones se obtiene
$$
V=R_1I+R_2I=(R_1+R_2)I.
$$
Comparando esta relación con $V=R_{\mathrm{eq}}I$ se obtiene la suma de las resistencias.
:::
::::

:::esempio{titolo="Esquema de dos resistores en serie"}
En el esquema, el camino entre los bornes $A$ y $B$ contiene dos resistores y no tiene ramificaciones. En régimen estacionario, por cada resistor pasa la misma cantidad de carga en un mismo intervalo de un segundo, por lo que las corrientes son iguales.

::grafico{assi=0 uguale=1 linee="0,0 1,0;2,0 3,0;4,0 5,0;1,-0.3 2,-0.3 2,0.3 1,0.3 1,-0.3;3,-0.3 4,-0.3 4,0.3 3,0.3 3,-0.3" punti="0,0,pieno,A;5,0,pieno,B" vettori="0.3,0.8,1.1,0.8;3.8,0.8,4.6,0.8" etichette="1.3,-0.9,R₁;3.3,-0.9,R₂;0.6,1.15,I;4.1,1.15,I" xmin=-0.6 xmax=5.6 ymin=-1.4 ymax=1.6 titolo="Dos resistores en serie entre los bornes $A$ y $B$ están atravesados por la misma corriente"}
:::

## Resistores en paralelo

::::teorema{#resistori-parallelo titolo="Conexión en paralelo"}
Dos resistores están **en paralelo** cuando sus extremos están conectados al mismo par de puntos. Por tanto, tienen la misma tensión en sus extremos. La corriente total se reparte entre las ramas según $I=I_1+I_2$, ya que en régimen estacionario la carga no se acumula en la unión, llamada nodo.

Para resistencias positivas,
$$
\frac{1}{R_{\mathrm{eq}}}=\frac{1}{R_1}+\frac{1}{R_2},
\qquad
R_{\mathrm{eq}}=\frac{R_1R_2}{R_1+R_2}.
$$
La última fórmula se aplica a dos resistores. Por ejemplo, $6\,\Omega$ y $3\,\Omega$ en paralelo equivalen a $2\,\Omega$. Con $6\,\mathrm{V}$ en los extremos del conjunto, las corrientes de las ramas son $1\,\mathrm{A}$ y $2\,\mathrm{A}$, y la corriente total es $3\,\mathrm{A}$.

:::dimostrazione
Se aplica la ley de Ohm a cada rama y después se suman las corrientes:
$$
I=\frac{V}{R_1}+\frac{V}{R_2}
=V\left(\frac{1}{R_1}+\frac{1}{R_2}\right).
$$
Puesto que el resistor equivalente cumple $I=\dfrac{V}{R_{\mathrm{eq}}}$, se obtiene la relación entre los inversos. Al reducir las fracciones a común denominador se obtiene la segunda expresión.
:::
::::

:::osservazione
La resistencia equivalente del paralelo es menor que cada una de las resistencias. Esto se debe a que añadir una rama ofrece a la corriente otro camino, por lo que la corriente total aumenta con la misma tensión. Esta conclusión se aplica al generador ideal y a las resistencias constantes que se usan en el modelo.

::grafico{assi=0 uguale=1 linee="0,0 1,0 1,1.5 2,1.5;3,1.5 4,1.5 4,0 5,0;1,0 1,-1.5 2,-1.5;3,-1.5 4,-1.5 4,0;2,1.2 3,1.2 3,1.8 2,1.8 2,1.2;2,-1.8 3,-1.8 3,-1.2 2,-1.2 2,-1.8" punti="0,0,pieno,A;5,0,pieno,B;1,0,pieno;4,0,pieno" vettori="1.4,2.2,2.2,2.2;1.4,-2.2,2.2,-2.2" etichette="2.25,0.75,R₁;2.25,-0.85,R₂;1.5,2.65,I₁;1.5,-2.7,I₂" xmin=-0.5 xmax=5.5 ymin=-3.1 ymax=3.1 titolo="Dos resistores en paralelo. Cada rama conecta los mismos bornes $A$ y $B$, por lo que ambas tienen la misma tensión en sus extremos"}
:::

:::osservazione{titolo="Identificar las conexiones"}
El tipo de conexión depende de los puntos a los que están conectados los componentes. El tamaño y la forma del dibujo pueden cambiar mientras el circuito sigue siendo el mismo. La tensión entre dos puntos de un mismo tramo de cable ideal es nula, por lo que esos puntos tienen el mismo potencial. Por ejemplo, las dos ramas del paralelo representado tienen los extremos conectados a $A$ y $B$. Cada rama tiene en sus extremos la tensión entre $A$ y $B$, sea cual sea la longitud de los cables ideales del esquema.
:::

## Potencia y energía eléctrica

::::teorema{#potenza-elettrica titolo="Potencia absorbida"}
La **potencia eléctrica** $P_e$ es la energía recibida por unidad de tiempo. Para tensión y corriente constantes, con el convenio de signos ya introducido para el receptor,
$$
P_e=VI.
$$
La potencia se mide en vatios, con el símbolo $\mathrm{W}$. Para un resistor óhmico también se puede escribir $P_e=RI^2$ o $P_e=\dfrac{V^2}{R}$. En el resistor, la energía eléctrica se convierte en energía interna. Este proceso se denomina **efecto Joule**.

Un receptor alimentado a $12\,\mathrm{V}$ y atravesado por $0{,}50\,\mathrm{A}$ absorbe $6\,\mathrm{W}$. Por tanto, recibe $6\,\mathrm{J}$ cada segundo.

:::dimostrazione
Durante un intervalo de tiempo $\Delta t$, una carga $q=I\Delta t$ atraviesa el receptor. La energía transferida es $W=qV=VI\Delta t$. Al dividir entre $\Delta t$ se obtiene $P_e=VI$.
:::
::::

:::definizione{#energia-elettrica titolo="Energía y kilovatio hora"}
Con potencia constante, la energía recibida durante un intervalo de tiempo es
$$
E=P_e\Delta t.
$$
Si la potencia está en vatios y el tiempo en segundos, la energía está en julios. Para el receptor de $6\,\mathrm{W}$, en $10\,\mathrm{s}$ se tiene $E=60\,\mathrm{J}$.

El **kilovatio hora**, con el símbolo $\mathrm{kWh}$, es la energía que corresponde a una potencia de un kilovatio mantenida durante una hora. Puesto que $1\,\mathrm{kW}=1000\,\mathrm{W}$ y $1\,\mathrm{h}=3600\,\mathrm{s}$,
$$
1\,\mathrm{kWh}=3\,600\,000\,\mathrm{J}.
$$
Por ejemplo, un aparato de $24\,\mathrm{W}$ que funciona durante $2\,\mathrm{h}$ absorbe $48\,\mathrm{Wh}=0{,}048\,\mathrm{kWh}$. El vatio mide la potencia. El vatio hora y el kilovatio hora miden energía, porque tienen en cuenta también el tiempo de funcionamiento.
:::
