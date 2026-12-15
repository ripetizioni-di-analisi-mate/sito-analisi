---
titolo: "El cuerpo negro, el efecto fotoeléctrico y el efecto Compton"
sommario: "Cómo emiten radiación los cuerpos calientes y por qué Planck introdujo los cuantos de energía para explicar esta emisión, cómo explicó Einstein el efecto fotoeléctrico mediante los fotones y cómo demuestra el efecto Compton que el fotón también tiene cantidad de movimiento."
---

## Radiación térmica y cuerpo negro

:::definizione{#radiazione-termica titolo="Radiación térmica"}
Todo cuerpo a una temperatura superior al cero absoluto emite ondas electromagnéticas producidas por el movimiento de agitación térmica de las cargas que lo componen. Esta emisión se llama **radiación térmica**. Contiene todas las longitudes de onda, aunque con distintas intensidades, y su potencia aumenta con la temperatura. A temperatura ambiente, un cuerpo emite casi exclusivamente en el infrarrojo, que el ojo no percibe. Al calentar un alambre de hierro por encima de $800\,^\circ\mathrm{C}$, se pone rojo. A temperaturas más altas pasa al amarillo y después al blanco, porque una fracción cada vez mayor de la radiación se sitúa en la región visible. Para repasar las ondas electromagnéticas, consulta el tema dedicado a las ecuaciones de Maxwell y las ondas electromagnéticas.
:::

:::definizione{#corpo-nero titolo="Cuerpo negro"}
Un cuerpo que absorbe *toda* la radiación que incide sobre él, sea cual sea la longitud de onda, se llama **cuerpo negro**. Un buen modelo de cuerpo negro es una cavidad de paredes opacas con un pequeño orificio. La radiación que entra por él se refleja muchas veces en las paredes. En cada reflexión se absorbe una parte de la radiación, por lo que la probabilidad de que vuelva a salir por el orificio es despreciable. Así pues, el orificio equivale a una superficie que lo absorbe todo.

Cuando las paredes se encuentran a una temperatura $T$, por el orificio sale la radiación térmica de la cavidad. Los experimentos muestran que la distribución de esta radiación entre las distintas longitudes de onda depende *solo* de la temperatura y es independiente del material y de la forma de la cavidad. Por eso el cuerpo negro es el caso más sencillo de estudiar. El Sol, las estrellas y el filamento de una bombilla emiten una radiación semejante a la de un cuerpo negro.

::grafico{assi=0 uguale=1 linee="0,1.3 0,0 4,0 4,3 0,3 0,1.7;0,1.5 2.2,0 4,1.9 1.4,3 0.4,2.2" vettori="-1.6,1.5,-0.1,1.5,luz" etichette="-0.45,1.05,orificio" xmin=-2 xmax=4.6 ymin=-0.5 ymax=3.5 titolo="Modelo de cuerpo negro. Cada vez que la radiación que entra por el orificio incide en una pared, una parte se refleja y otra se absorbe. La probabilidad de que vuelva a salir por el orificio es despreciable"}

:::

:::definizione{#intensita-spettrale titolo="Intensidad espectral"}
La potencia que emite un cuerpo negro se reparte entre las distintas longitudes de onda. La **intensidad espectral** $I(\lambda)$ es la potencia emitida por unidad de superficie y por unidad de intervalo de longitud de onda en torno a $\lambda$. Su gráfica en función de $\lambda$ se llama curva del cuerpo negro. El área bajo la curva representa la potencia total emitida por unidad de superficie.

Todas las curvas medidas tienen la misma forma. La intensidad es casi nula para longitudes de onda muy pequeñas, aumenta hasta alcanzar un máximo y después disminuye lentamente. Al aumentar la temperatura, la curva se eleva en todos sus puntos y el máximo se desplaza hacia longitudes de onda menores. Por ejemplo, a $5000\,\mathrm{K}$ el máximo se sitúa en $580\,\mathrm{nm}$, en el visible, mientras que a $4000\,\mathrm{K}$ se sitúa en $725\,\mathrm{nm}$, en el límite con el infrarrojo, y el área bajo la curva es unas $2{,}4$ veces menor.

::grafico{f="100/(x^5*(exp(2.88/x)-1));100/(x^5*(exp(3.6/x)-1))" punti="0.58,10.7,pieno;0.725,3.51,pieno" segmenti="0.58,0,0.58,10.7;0.725,0,0.725,3.51" xmin=-0.2 xmax=3.2 ymin=-0.5 ymax=12 nomi="λ,I" legenda="T = 5000\,\mathrm{K};T = 4000\,\mathrm{K}" titolo="Curvas de un cuerpo negro a dos temperaturas, con $\lambda$ en micrómetros y $I$ en unidades arbitrarias. A mayor temperatura, la curva es más alta y el máximo se sitúa en una longitud de onda menor"}

:::

## Leyes de Stefan-Boltzmann y de Wien

:::teorema{#legge-stefan-boltzmann titolo="Ley de Stefan-Boltzmann"}
Un cuerpo negro de superficie $A$ a la temperatura absoluta $T$ emite una potencia
$$
P = \sigma A T^4 ,
\qquad
\sigma = 5{,}67 \cdot 10^{-8}\,\mathrm{W/(m^2\cdot K^4)} ,
$$
donde $\sigma$ es la **constante de Stefan-Boltzmann**. Se trata de una ley experimental. La potencia emitida es proporcional a la cuarta potencia de la temperatura, de modo que, al duplicar la temperatura, la potencia emitida se multiplica por $2^4 = 16$. Esta ley permite calcular la potencia emitida por una estrella si se conoce su temperatura superficial.

El Sol tiene un radio de $R = 6{,}96 \cdot 10^{8}\,\mathrm{m}$ y una temperatura superficial de $T = 5800\,\mathrm{K}$. Su superficie es $4\pi R^2$, por lo que la potencia que emite es
$$
P = 5{,}67 \cdot 10^{-8} \cdot 4\pi \cdot \left( 6{,}96 \cdot 10^{8} \right)^2 \cdot 5800^4\,\mathrm{W} \approx 3{,}9 \cdot 10^{26}\,\mathrm{W} .
$$
:::

:::esempio{#potenza-corpo-umano titolo="Radiación emitida por el cuerpo humano"}
En el infrarrojo, el cuerpo humano emite casi como un cuerpo negro. Con una superficie de $1{,}8\,\mathrm{m^2}$ y una temperatura de $310\,\mathrm{K}$, la potencia emitida es
$$
P = 5{,}67 \cdot 10^{-8} \cdot 1{,}8 \cdot 310^4\,\mathrm{W} \approx 9{,}4 \cdot 10^{2}\,\mathrm{W} .
$$
El cuerpo también absorbe la radiación procedente de las paredes de la habitación. Si las paredes están a $293\,\mathrm{K}$, la potencia absorbida es $5{,}67 \cdot 10^{-8} \cdot 1{,}8 \cdot 293^4\,\mathrm{W} \approx 7{,}5 \cdot 10^{2}\,\mathrm{W}$. La potencia que pierde el cuerpo por radiación es, por tanto, la diferencia entre ambas, unos $1{,}9 \cdot 10^{2}\,\mathrm{W}$.
:::

:::teorema{#legge-di-wien titolo="Ley del desplazamiento de Wien"}
La longitud de onda $\lambda_{\max}$ a la que la curva del cuerpo negro alcanza su máximo es inversamente proporcional a la temperatura absoluta.
$$
\lambda_{\max}\, T = 2{,}90 \cdot 10^{-3}\,\mathrm{m\cdot K} .
$$
Se trata de una ley experimental. Explica por qué, al calentarse, un cuerpo cambia de color y pasa del rojo al blanco. También permite medir la temperatura de un cuerpo lejano a partir del color de su luz. El cuerpo humano, a $310\,\mathrm{K}$, presenta su máximo de emisión en
$$
\lambda_{\max} = \frac{2{,}90 \cdot 10^{-3}}{310}\,\mathrm{m} \approx 9{,}4 \cdot 10^{-6}\,\mathrm{m} = 9{,}4\,\mu\mathrm{m} ,
$$
en el infrarrojo. Las cámaras termográficas trabajan en torno a esta longitud de onda.
:::

:::esempio{#temperatura-del-sole titolo="Temperatura superficial del Sol"}
El espectro de la luz solar presenta un máximo cerca de $\lambda_{\max} = 500\,\mathrm{nm}$. Si se considera el Sol como un cuerpo negro, la **ley de Wien** da
$$
T = \frac{2{,}90 \cdot 10^{-3}\,\mathrm{m\cdot K}}{5{,}00 \cdot 10^{-7}\,\mathrm{m}} = 5{,}80 \cdot 10^{3}\,\mathrm{K} .
$$
Es la temperatura que se ha utilizado para calcular la potencia del Sol mediante la ley de Stefan-Boltzmann. Una estrella roja con un máximo en $725\,\mathrm{nm}$ tiene una temperatura de $4{,}0 \cdot 10^{3}\,\mathrm{K}$, mientras que una estrella azul con un máximo en $290\,\mathrm{nm}$ tiene una temperatura de $1{,}0 \cdot 10^{4}\,\mathrm{K}$.
:::

## Hipótesis de Planck

:::osservazione{#problema-corpo-nero titolo="La curva del cuerpo negro y la física clásica"}
A finales del siglo XIX se intentó deducir la forma de la curva del cuerpo negro a partir del electromagnetismo de Maxwell y de la termodinámica. El cálculo clásico (ley de Rayleigh-Jeans) asigna a cada modo de oscilación de las ondas en la cavidad la misma energía media, proporcional a $T$. Como el número de modos crece sin límite al disminuir la longitud de onda, la curva clásica crece como $\dfrac{1}{\lambda^4}$ cuando $\lambda \to 0$. La teoría clásica describe bien las longitudes de onda grandes, pero predice una intensidad infinita en el ultravioleta y una potencia total infinita, mientras que la curva medida tiende a cero. Esta discrepancia recibió el nombre de *catástrofe ultravioleta*.

::grafico{f="100/(x^5*(exp(2.88/x)-1));100/(2.88*x^4)" xmin=-0.2 xmax=3.2 ymin=-0.5 ymax=12 nomi="λ,I" legenda="\text{curva experimental};\text{predicción clásica}" titolo="Cuerpo negro a $5000\,\mathrm{K}$, con $\lambda$ en micrómetros. La predicción clásica coincide con la curva experimental para valores grandes de $\lambda$ y crece sin límite para valores pequeños de $\lambda$"}

:::

:::teorema{#ipotesi-di-planck titolo="Hipótesis de Planck"}
En 1900 Planck supuso que las cargas de las paredes de la cavidad, que oscilan con frecuencia $f$, solo pueden tener los valores de energía
$$
E = n h f ,
\qquad
n = 0, 1, 2, 3, \dots
$$
donde $h$ es una nueva constante, hoy llamada **constante de Planck**.
$$
h = 6{,}63 \cdot 10^{-34}\,\mathrm{J\cdot s} .
$$
Se trata de un postulado. La energía de un oscilador varía, por tanto, a saltos. La cantidad mínima $hf$ que se puede emitir o absorber se llama **cuanto de energía**. Con esta hipótesis, Planck dedujo una fórmula que reproduce las curvas experimentales a cualquier temperatura. Para un oscilador de frecuencia $f = 5{,}00 \cdot 10^{14}\,\mathrm{Hz}$, que corresponde a la luz visible, el cuanto es
$$
hf = 6{,}63 \cdot 10^{-34} \cdot 5{,}00 \cdot 10^{14}\,\mathrm{J} \approx 3{,}3 \cdot 10^{-19}\,\mathrm{J} .
$$

::grafico{assi=0 uguale=1 linee="0,0 3,0;0,1 3,1;0,2 3,2;0,3 3,3;0,4 3,4" vettori="1.5,1,1.5,2;2.3,3,2.3,2" etichette="3.2,0,E = 0;3.2,1,E = hf;3.2,2,E = 2hf;3.2,3,E = 3hf;3.2,4,E = 4hf;0.55,1.5,absorbe;1.45,2.5,emite" xmin=-0.5 xmax=5 ymin=-0.5 ymax=4.5 titolo="Valores posibles de la energía de un oscilador de frecuencia $f$ según Planck. La energía solo cambia a saltos y cada salto entre dos valores consecutivos equivale a un cuanto $hf$"}

:::

:::osservazione{#perche-planck-funziona titolo="Por qué los cuantos explican la curva"}
A las longitudes de onda pequeñas les corresponden frecuencias altas y, por tanto, cuantos $hf$ grandes. Cuando el cuanto es mucho mayor que la energía típica de agitación térmica, casi todos los osciladores de esa frecuencia permanecen en el estado $n = 0$ y la radiación emitida es casi nula. Por eso la curva tiende a cero cuando $\lambda \to 0$. A longitudes de onda grandes, el cuanto es pequeño, los saltos de energía pasan inadvertidos y se recupera la predicción clásica.

La fórmula que dedujo Planck para la intensidad espectral es
$$
I(\lambda) = \frac{2\pi h c^2}{\lambda^5} \cdot \frac{1}{e^{\frac{hc}{\lambda k T}} - 1} ,
$$
donde $k = 1{,}38 \cdot 10^{-23}\,\mathrm{J/K}$ es la constante de Boltzmann. Al calcular un máximo y una integral a partir de esta fórmula se obtienen la ley de Wien y la ley de Stefan-Boltzmann, con los valores experimentales de sus constantes.
:::

:::esempio{#quanti-oggetti-macroscopici titolo="Los cuantos en los objetos cotidianos"}
Un péndulo que oscila con frecuencia $f = 1{,}0\,\mathrm{Hz}$ y tiene una energía $E = 0{,}050\,\mathrm{J}$ solo puede cambiar de energía en saltos de $hf = 6{,}63 \cdot 10^{-34}\,\mathrm{J}$. El número cuántico de su estado es
$$
n = \frac{E}{hf} = \frac{0{,}050}{6{,}63 \cdot 10^{-34}} \approx 7{,}5 \cdot 10^{31} .
$$
Un salto de un cuanto modifica la energía en aproximadamente una parte entre $10^{32}$, una variación que ninguna medida puede detectar. Por eso la energía de los cuerpos macroscópicos parece continua y los cuantos solo se hacen perceptibles en osciladores atómicos, con frecuencias de $10^{14}$ o $10^{15}\,\mathrm{Hz}$.
:::

## Resultados experimentales del efecto fotoeléctrico

:::definizione{#effetto-fotoelettrico titolo="Efecto fotoeléctrico"}
Se llama **efecto fotoeléctrico** a la emisión de electrones por un metal sobre el que incide radiación electromagnética. Los electrones emitidos se llaman fotoelectrones. Por ejemplo, una placa de zinc con carga negativa conectada a un electroscopio se descarga al iluminarla con luz ultravioleta, porque pierde electrones. Con luz visible, incluso muy intensa, permanece cargada.
:::

:::definizione{#fotocella titolo="Célula fotoeléctrica y potencial de frenado"}
Para estudiar el efecto se utiliza una **célula fotoeléctrica**, un tubo de vidrio en cuyo interior se ha hecho el vacío y que contiene dos electrodos metálicos. El cátodo recibe la luz y emite electrones. El ánodo los recoge. Un generador regulable mantiene entre el ánodo y el cátodo una tensión $V$, y un amperímetro mide la corriente $I$ de los electrones que llegan al ánodo.

Si el ánodo está a un potencial mayor que el cátodo ($V > 0$), el campo eléctrico acelera los electrones hacia el ánodo. Cuando $V$ es suficientemente grande, el ánodo los recoge todos. La corriente alcanza entonces un valor máximo, llamado **corriente de saturación**. Si se invierte la polaridad ($V < 0$), el campo frena los electrones y solo llegan al ánodo los que tienen suficiente energía cinética. El **potencial de frenado** $V_0$ es el valor de la tensión de frenado para el que se anula la corriente.

::grafico{assi=0 uguale=1 curve="2.5+2.4*cos(t),1+1.3*sin(t),0,6.29;3.4+0.25*cos(t),-1.2+0.25*sin(t),0,6.29" linee="1,0.2 1,1.8;4,0.2 4,1.8;1,0.2 1,-1.2 2.4,-1.2;2.6,-1.2 3.15,-1.2;3.65,-1.2 4,-1.2 4,0.2;2.4,-0.9 2.4,-1.5;2.6,-1.05 2.6,-1.35" vettori="-0.6,2.8,0.9,1.5,luz;1.2,1,3.8,1,e⁻" etichette="-0.45,1.0,cátodo;5.45,1.0,ánodo;2.5,-1.75,V;3.4,-1.65,A" xmin=-1.2 xmax=6.2 ymin=-2.1 ymax=3.1 legenda=0 titolo="En la célula fotoeléctrica, la luz incide sobre el cátodo, los electrones emitidos se dirigen al ánodo, el generador fija la tensión $V$ entre el ánodo y el cátodo y el amperímetro mide la corriente"}

Un electrón que sale del cátodo con energía cinética $K$ y atraviesa una diferencia de potencial de frenado $|V|$ pierde una energía $e|V|$, por lo que llega al ánodo si $K \ge e|V|$. La corriente se anula cuando la tensión detiene incluso a los electrones más rápidos. Por tanto, el potencial de frenado permite medir la energía cinética máxima de los fotoelectrones.
$$
e V_0 = K_{\max} .
$$
Por ejemplo, si $V_0 = 0{,}80\,\mathrm{V}$, los electrones más rápidos tienen una energía cinética $K_{\max} = 0{,}80\,\mathrm{eV} = 1{,}28 \cdot 10^{-19}\,\mathrm{J}$.
:::

:::osservazione{#osservazioni-fotoelettrico titolo="Observaciones experimentales"}
Los experimentos con la célula fotoeléctrica, repetidos con distintos metales y con luz de distintas frecuencias e intensidades, proporcionan los siguientes resultados.

- Para cada metal existe una **frecuencia umbral** $f_0$. Con luz de frecuencia inferior a $f_0$ no se emite ningún electrón, por intensa que sea la luz. Con una frecuencia superior a $f_0$ se produce emisión incluso con luz muy débil.
- La energía cinética máxima de los fotoelectrones, medida mediante el potencial de frenado, crece linealmente con la frecuencia y *no* depende de la intensidad de la luz.
- La intensidad de la luz solo modifica el número de electrones emitidos por segundo. La corriente de saturación es proporcional a la intensidad.
- La emisión es inmediata. Los electrones salen en un tiempo inferior a $10^{-9}\,\mathrm{s}$ desde la llegada de la luz, aunque esta sea muy débil.

::grafico{f="max(0,4*(1-exp(-(x+1.2)/0.5)));max(0,2*(1-exp(-(x+1.2)/0.5)))" punti="-1.2,0,pieno,−V₀" xmin=-2 xmax=4 ymin=-0.5 ymax=5 nomi="V,I" legenda="\text{luz más intensa};\text{luz menos intensa}" titolo="Corriente $I$ en función de la tensión $V$ entre el ánodo y el cátodo, con luz de la misma frecuencia y dos intensidades distintas. La corriente de saturación es proporcional a la intensidad y el potencial de frenado $V_0$ es el mismo"}

:::

:::osservazione{#contrasto-teoria-ondulatoria titolo="Discrepancias con la teoría ondulatoria"}
Según la teoría de Maxwell, la luz es una onda que transporta energía de manera continua y cuya intensidad es proporcional al cuadrado de la amplitud del campo eléctrico. Una onda más intensa ejerce fuerzas mayores sobre los electrones, por lo que debería producir electrones más rápidos. Además, una onda de cualquier frecuencia debería arrancar electrones si su intensidad fuera suficiente. Las observaciones contradicen ambas predicciones.

El tiempo de emisión también discrepa de la teoría ondulatoria. Consideremos una luz de intensidad $1{,}0 \cdot 10^{-2}\,\mathrm{W/m^2}$ que incide sobre un metal del que se puede extraer un electrón aportando $2{,}3\,\mathrm{eV} = 3{,}7 \cdot 10^{-19}\,\mathrm{J}$. Si un electrón recoge la energía que llega a un área del orden de la de un átomo, $\pi \left( 1{,}0 \cdot 10^{-10}\,\mathrm{m} \right)^2 \approx 3{,}1 \cdot 10^{-20}\,\mathrm{m^2}$, recibe una potencia $3{,}1 \cdot 10^{-22}\,\mathrm{W}$ y acumula la energía necesaria en
$$
\Delta t = \frac{3{,}7 \cdot 10^{-19}\,\mathrm{J}}{3{,}1 \cdot 10^{-22}\,\mathrm{W}} \approx 1{,}2 \cdot 10^{3}\,\mathrm{s} ,
$$
es decir, en unos 20 minutos. Sin embargo, la emisión observada es inmediata.
:::

## Fotones y ecuación de Einstein

:::teorema{#fotone titolo="Hipótesis de los fotones de Einstein"}
En 1905 Einstein supuso que la luz de frecuencia $f$ está formada por paquetes de energía, más tarde llamados **fotones**, cada uno de ellos con energía
$$
E = h f = \frac{h c}{\lambda} .
$$
Se trata de un postulado que extiende la hipótesis de Planck a la propia radiación. Incluso cuando la radiación se propaga, su energía está cuantizada y cada fotón se absorbe o se emite íntegramente. En un haz de luz, la intensidad es proporcional al número de fotones que atraviesan la unidad de superficie en un segundo. Un fotón de luz verde con $\lambda = 500\,\mathrm{nm}$ tiene una energía
$$
E = \frac{6{,}63 \cdot 10^{-34} \cdot 3{,}00 \cdot 10^{8}}{5{,}00 \cdot 10^{-7}}\,\mathrm{J} \approx 3{,}98 \cdot 10^{-19}\,\mathrm{J} \approx 2{,}49\,\mathrm{eV} ,
$$
y un láser que emite una potencia $1{,}0\,\mathrm{mW}$ a $650\,\mathrm{nm}$ emite $\dfrac{1{,}0 \cdot 10^{-3}}{3{,}06 \cdot 10^{-19}} \approx 3{,}3 \cdot 10^{15}$ fotones por segundo.
:::

:::osservazione{#energia-fotone-ev titolo="Energía del fotón en electronvoltios"}
En los cálculos con fotones se utiliza a menudo el producto $hc = 6{,}63 \cdot 10^{-34} \cdot 3{,}00 \cdot 10^{8}\,\mathrm{J\cdot m} = 1{,}99 \cdot 10^{-25}\,\mathrm{J\cdot m}$. Al dividir por $1{,}60 \cdot 10^{-19}\,\mathrm{J/eV}$ y pasar a nanómetros se obtiene $hc \approx 1{,}24 \cdot 10^{3}\,\mathrm{eV\cdot nm}$, de modo que
$$
E\,(\text{en eV}) \approx \frac{1240}{\lambda\,(\text{en nm})} .
$$
Los fotones de la luz visible, con longitudes de onda entre $380\,\mathrm{nm}$ y $750\,\mathrm{nm}$, tienen por tanto energías comprendidas entre unos $3{,}3\,\mathrm{eV}$ y $1{,}7\,\mathrm{eV}$.
:::

:::definizione{#lavoro-di-estrazione titolo="Trabajo de extracción"}
Los electrones de conducción pueden moverse libremente dentro del metal, pero la superficie los retiene. El **trabajo de extracción** $W_0$ es la energía mínima que se debe proporcionar a un electrón para sacarlo del metal. Depende del metal y se suele expresar en electronvoltios. Algunos valores orientativos son $2{,}1\,\mathrm{eV}$ para el cesio, $2{,}3\,\mathrm{eV}$ para el sodio, $2{,}9\,\mathrm{eV}$ para el calcio, $4{,}3\,\mathrm{eV}$ para el zinc y $4{,}7\,\mathrm{eV}$ para el cobre. Los electrones menos ligados necesitan exactamente $W_0$. Los demás requieren más energía.
:::

:::teorema{#equazione-di-einstein titolo="Ecuación de Einstein para el efecto fotoeléctrico"}
Cuando un electrón de un metal absorbe un fotón de frecuencia $f$ y el trabajo de extracción del metal es $W_0$, la energía cinética máxima del electrón emitido es
$$
K_{\max} = h f - W_0 .
$$
La ecuación se deduce de la hipótesis de los fotones y de la conservación de la energía. El electrón recibe toda la energía $hf$ del fotón y emplea al menos $W_0$ en salir del metal. Por tanto, le queda como máximo una energía cinética $hf - W_0$, que es el valor que alcanzan los electrones menos ligados. Si se ilumina una placa de sodio ($W_0 = 2{,}30\,\mathrm{eV}$) con luz de $400\,\mathrm{nm}$, los fotones tienen una energía $\dfrac{hc}{\lambda} \approx 3{,}11\,\mathrm{eV}$, por lo que $K_{\max} \approx 3{,}11\,\mathrm{eV} - 2{,}30\,\mathrm{eV} = 0{,}81\,\mathrm{eV}$ y el potencial de frenado es $V_0 \approx 0{,}81\,\mathrm{V}$.
:::

:::definizione{#frequenza-di-soglia titolo="Frecuencia umbral y longitud de onda umbral"}
Solo se emite un electrón si $K_{\max} \ge 0$, es decir, si $hf \ge W_0$. La **frecuencia umbral** de un metal es, por tanto,
$$
f_0 = \frac{W_0}{h} ,
$$
y la **longitud de onda umbral** correspondiente es $\lambda_0 = \dfrac{c}{f_0} = \dfrac{hc}{W_0}$. El efecto fotoeléctrico se produce para $f \ge f_0$, es decir, para $\lambda \le \lambda_0$. En el caso del sodio,
$$
f_0 = \frac{2{,}30 \cdot 1{,}60 \cdot 10^{-19}}{6{,}63 \cdot 10^{-34}}\,\mathrm{Hz} \approx 5{,}55 \cdot 10^{14}\,\mathrm{Hz} ,
\qquad
\lambda_0 = \frac{3{,}00 \cdot 10^{8}}{5{,}55 \cdot 10^{14}}\,\mathrm{m} \approx 540\,\mathrm{nm} ,
$$
por lo que la luz azul y la violeta arrancan electrones del sodio, mientras que la amarilla y la roja no lo hacen. En el caso del zinc, con $W_0 = 4{,}3\,\mathrm{eV}$, el umbral se sitúa en $\lambda_0 \approx 290\,\mathrm{nm}$, en el ultravioleta, como en el experimento del electroscopio.
:::

:::osservazione{#spiegazione-osservazioni titolo="Cómo explica las observaciones la hipótesis de los fotones"}
- Cada electrón absorbe un solo fotón. Si $hf < W_0$, ningún fotón tiene energía suficiente. Al aumentar la intensidad aumenta el número de fotones sin que cambie la energía de cada uno. Por eso no hay emisión por debajo de la frecuencia umbral.
- La energía cinética máxima $hf - W_0$ depende de la frecuencia y es independiente del número de fotones, por lo que tampoco depende de la intensidad.
- El número de electrones emitidos por segundo es proporcional al número de fotones que llegan por segundo. Por tanto, la corriente de saturación es proporcional a la intensidad.
- Un fotón transfiere su energía a un electrón en una sola interacción, por lo que la emisión empieza en cuanto llega el primer fotón.
:::

:::attenzione{#intensita-ed-energia}
La intensidad de la luz y la energía de los fotones son magnitudes distintas. Al duplicar la intensidad no se duplica la energía cinética de los fotoelectrones. Por ejemplo, al iluminar el sodio con luz de $400\,\mathrm{nm}$ se obtiene $K_{\max} \approx 0{,}81\,\mathrm{eV}$ sea cual sea la intensidad. Al duplicar la intensidad solo se duplica la corriente de saturación. Para aumentar $K_{\max}$ hay que aumentar la frecuencia.
:::

## Potencial de frenado y medida de la constante de Planck

::::teorema{#potenziale-arresto-frequenza titolo="Potencial de frenado en función de la frecuencia"}
Para un metal con trabajo de extracción $W_0$ iluminado con luz de frecuencia $f \ge f_0$, el potencial de frenado es
$$
V_0 = \frac{h}{e}\, f - \frac{W_0}{e} .
$$
La gráfica de $V_0$ en función de $f$ es, por tanto, una recta de pendiente $\dfrac{h}{e}$ que corta el eje de frecuencias en la frecuencia umbral $f_0$. La pendiente es la misma para todos los metales y vale $\dfrac{6{,}63 \cdot 10^{-34}}{1{,}60 \cdot 10^{-19}}\,\mathrm{V\cdot s} \approx 4{,}14 \cdot 10^{-15}\,\mathrm{V\cdot s}$. Solo cambia la frecuencia umbral. Por eso la gráfica permite medir $h$.

::grafico{f="(x>=5.55?0.4144*x-2.30:NaN);(x>=10.38?0.4144*x-4.30:NaN)" segmenti="0,-2.3,5.55,0;0,-4.3,10.38,0" punti="5.55,0,pieno;10.38,0,pieno" etichette="5.2,0.45,f₀;10.1,0.45,f₀" xmin=-0.5 xmax=16.5 ymin=-5 ymax=5 nomi="f,V₀" legenda="\text{sodio};\text{zinc}" titolo="Potencial de frenado $V_0$ en voltios en función de la frecuencia $f$ en unidades de $10^{14}\,\mathrm{Hz}$ para el sodio y el zinc. Las rectas son paralelas, tienen pendiente $\dfrac{h}{e}$ y cortan el eje de frecuencias en las respectivas frecuencias umbral. La prolongación discontinua corta el eje $V_0$ en $-\dfrac{W_0}{e}$"}

:::dimostrazione
El potencial de frenado y la energía cinética máxima están relacionados mediante $e V_0 = K_{\max}$. Por la **ecuación de Einstein**, $K_{\max} = hf - W_0$, de modo que
$$
e V_0 = h f - W_0 .
$$
Al dividir ambos miembros por $e$ se obtiene $V_0 = \dfrac{h}{e}\, f - \dfrac{W_0}{e}$. Haciendo $V_0 = 0$ se encuentra $f = \dfrac{W_0}{h} = f_0$, de modo que la recta corta el eje de frecuencias en la frecuencia umbral.
:::
::::

:::esempio{#misura-di-h titolo="Medida de h a partir de dos puntos de la recta"}
Entre 1914 y 1916 Millikan midió el potencial de frenado de distintos metales a varias frecuencias. Obtuvo puntos alineados en rectas paralelas y a partir de su pendiente dedujo un valor de $h$ que coincidía con el de Planck. Así se confirmó la ecuación de Einstein. Supongamos que en un metal se miden $V_1 = 0{,}60\,\mathrm{V}$ para $f_1 = 7{,}0 \cdot 10^{14}\,\mathrm{Hz}$ y $V_2 = 1{,}84\,\mathrm{V}$ para $f_2 = 1{,}00 \cdot 10^{15}\,\mathrm{Hz}$. La pendiente de la recta es $\dfrac{h}{e}$, por lo que
$$
h = e\, \frac{V_2 - V_1}{f_2 - f_1} = 1{,}60 \cdot 10^{-19} \cdot \frac{1{,}84 - 0{,}60}{3{,}0 \cdot 10^{14}}\,\mathrm{J\cdot s} \approx 6{,}6 \cdot 10^{-34}\,\mathrm{J\cdot s} .
$$
El trabajo de extracción se deduce de un punto de la recta. Se tiene $\dfrac{W_0}{e} = \dfrac{h}{e}\, f_1 - V_1 \approx 2{,}89\,\mathrm{V} - 0{,}60\,\mathrm{V} \approx 2{,}3\,\mathrm{V}$ y, por tanto, $W_0 \approx 2{,}3\,\mathrm{eV}$, el valor correspondiente al sodio.
:::

## Cantidad de movimiento del fotón

:::richiamo{titolo="Energía y cantidad de movimiento en relatividad"}
Una partícula de masa $m$, energía total $E$ y cantidad de movimiento $p$ cumple la relación $E^2 = p^2 c^2 + m^2 c^4$. Para una partícula de masa nula, esta relación se reduce a $E = pc$. Consulta el tema de dinámica y energía en la relatividad especial.
:::

::::teorema{#quantita-di-moto-fotone titolo="Cantidad de movimiento del fotón"}
Un fotón de longitud de onda $\lambda$ tiene una cantidad de movimiento de módulo
$$
p = \frac{h}{\lambda} = \frac{h f}{c} ,
$$
y orientada en el sentido de propagación de la luz. El fotón se mueve a la velocidad $c$, que una partícula de masa no nula no puede alcanzar. Por eso el fotón tiene masa nula. La cantidad de movimiento de un fotón de luz visible es muy pequeña. Por ejemplo, para $500\,\mathrm{nm}$ se tiene
$$
p = \frac{6{,}63 \cdot 10^{-34}}{5{,}00 \cdot 10^{-7}}\,\mathrm{kg\cdot m/s} \approx 1{,}33 \cdot 10^{-27}\,\mathrm{kg\cdot m/s} .
$$
Esta cantidad de movimiento da lugar a la presión de radiación, que se estudia en el tema de las ecuaciones de Maxwell y las ondas electromagnéticas. Sobre una superficie que absorbe $N$ fotones por segundo actúa una fuerza media $N p$.

:::dimostrazione
El fotón tiene masa nula, por lo que la relación entre energía y cantidad de movimiento da $E = pc$. La energía del fotón es $E = hf$, de modo que
$$
p = \frac{E}{c} = \frac{h f}{c} .
$$
Como $c = \lambda f$, se tiene $\dfrac{f}{c} = \dfrac{1}{\lambda}$ y, por tanto, $p = \dfrac{h}{\lambda}$.
:::
::::

## Efecto Compton

:::osservazione{#esperimento-compton titolo="El experimento de Compton"}
En 1923 Compton hizo incidir un haz de rayos X de longitud de onda conocida $\lambda$ sobre un bloque de grafito y midió la longitud de onda de la radiación dispersada a distintos ángulos $\theta$ respecto a la dirección del haz. Además de radiación con la misma longitud de onda $\lambda$, detectó radiación de longitud de onda $\lambda' > \lambda$. La diferencia $\lambda' - \lambda$ aumenta con el ángulo de dispersión y es independiente del material del blanco. Según la teoría ondulatoria, los electrones del blanco oscilan con la frecuencia de la onda incidente y vuelven a emitir radiación con esa misma frecuencia, por lo que la variación de longitud de onda carece de explicación clásica. Compton la explicó como un choque entre un fotón y un electrón libre en el que se conservan la energía y la cantidad de movimiento.
:::

:::richiamo{titolo="Conservación de la energía y de la cantidad de movimiento en relatividad"}
En un sistema aislado se conservan la energía total y el vector cantidad de movimiento. Un electrón de masa $m_e$ en reposo tiene energía $m_e c^2$. Después del choque, si su cantidad de movimiento tiene módulo $p_e$, su energía es $E_e$ y satisface $E_e^2 = p_e^2 c^2 + m_e^2 c^4$. Consulta el tema de dinámica y energía en la relatividad especial.
:::

::::teorema{#formula-compton titolo="Fórmula de Compton"}
Un fotón de longitud de onda $\lambda$ choca con un electrón libre en reposo y se dispersa formando un ángulo $\theta$ con la dirección inicial. La longitud de onda $\lambda'$ del fotón dispersado cumple
$$
\Delta\lambda = \lambda' - \lambda = \frac{h}{m_e c}\,(1 - \cos\theta) .
$$
La variación de longitud de onda depende únicamente del ángulo de dispersión. Es nula para $\theta = 0^\circ$, vale $\dfrac{h}{m_e c}$ para $\theta = 90^\circ$ y alcanza su máximo $\dfrac{2h}{m_e c}$ para $\theta = 180^\circ$, cuando el fotón retrocede. El fotón dispersado tiene una longitud de onda mayor y, por tanto, una energía menor. La energía que pierde el fotón se convierte en energía cinética del electrón.

::grafico{assi=0 uguale=1 vettori="-3,0,-0.12,0,λ;0,0,1.92,1.61,λ′;0,0,1.64,-1.15,e⁻" segmenti="0,0,2.8,0" curve="0.8*cos(t),0.8*sin(t),0,0.698;0.6*cos(t),0.6*sin(t),-0.611,0" punti="0,0,pieno" etichette="1.0,0.35,θ;0.85,-0.25,φ" xmin=-3.3 xmax=3 ymin=-1.6 ymax=2 legenda=0 titolo="En el efecto Compton, el fotón de longitud de onda $\lambda$ choca con el electrón en reposo. El fotón dispersado con un ángulo $\theta$ tiene longitud de onda $\lambda'$ y el electrón sale formando un ángulo $\varphi$ al otro lado de la dirección inicial"}

:::dimostrazione
La idea es escribir las dos leyes de conservación y eliminar las magnitudes del electrón que no se miden. Sean $p = \dfrac{h}{\lambda}$ y $p' = \dfrac{h}{\lambda'}$ los módulos de las cantidades de movimiento del fotón antes y después del choque. Las energías del fotón son $pc$ y $p'c$.

La **conservación de la energía** da $pc + m_e c^2 = p'c + E_e$, por lo que la energía del electrón después del choque es
$$
E_e = c\,(p - p') + m_e c^2 .
$$
Se toma el eje $x$ en la dirección del fotón incidente y el eje $y$ en el plano del choque, hacia el lado por el que sale el fotón dispersado. La **conservación de la cantidad de movimiento** da $\vec{p} = \vec{p}\,' + \vec{p}_e$, es decir, $\vec{p}_e = \vec{p} - \vec{p}\,'$. En componentes se tiene
$$
p_{e,x} = p - p' \cos\theta ,
\qquad
p_{e,y} = -p' \sin\theta ,
$$
y el cuadrado del módulo es
$$
\begin{aligned}
p_e^2 &= (p - p' \cos\theta)^2 + (p' \sin\theta)^2 \\[6pt]
&= p^2 - 2 p p' \cos\theta + p'^2 \cos^2\theta + p'^2 \sin^2\theta \\[6pt]
&= p^2 + p'^2 - 2 p p' \cos\theta ,
\end{aligned}
$$
porque $\cos^2\theta + \sin^2\theta = 1$. Sustituimos ahora $E_e$ y $p_e^2$ en la relación $E_e^2 = p_e^2 c^2 + m_e^2 c^4$.
$$
\left[ c\,(p - p') + m_e c^2 \right]^2 = c^2 \left( p^2 + p'^2 - 2 p p' \cos\theta \right) + m_e^2 c^4 .
$$
Al desarrollar el cuadrado del primer miembro se obtiene
$$
c^2 \left( p^2 - 2 p p' + p'^2 \right) + 2 m_e c^3 (p - p') + m_e^2 c^4 = c^2 \left( p^2 + p'^2 - 2 p p' \cos\theta \right) + m_e^2 c^4 .
$$
Los términos $c^2 p^2$, $c^2 p'^2$ y $m_e^2 c^4$ aparecen en ambos miembros y se cancelan. Queda
$$
-2 c^2 p p' + 2 m_e c^3 (p - p') = -2 c^2 p p' \cos\theta .
$$
Pasando $-2c^2 pp'$ al segundo miembro y dividiendo por $2c^2$ se tiene
$$
m_e c\,(p - p') = p p' (1 - \cos\theta) .
$$
Dividimos ambos miembros por $m_e c\, p p'$. Como $\dfrac{p - p'}{p p'} = \dfrac{1}{p'} - \dfrac{1}{p}$, se obtiene
$$
\frac{1}{p'} - \frac{1}{p} = \frac{1 - \cos\theta}{m_e c} .
$$
Por último, $\dfrac{1}{p} = \dfrac{\lambda}{h}$ y $\dfrac{1}{p'} = \dfrac{\lambda'}{h}$, de modo que $\dfrac{\lambda' - \lambda}{h} = \dfrac{1 - \cos\theta}{m_e c}$. Al multiplicar por $h$ se obtiene la fórmula de Compton.
:::
::::

:::definizione{#lunghezza-onda-compton titolo="Longitud de onda de Compton"}
La constante que aparece en la fórmula de Compton se llama **longitud de onda de Compton** del electrón.
$$
\lambda_C = \frac{h}{m_e c} = \frac{6{,}63 \cdot 10^{-34}}{9{,}11 \cdot 10^{-31} \cdot 3{,}00 \cdot 10^{8}}\,\mathrm{m} \approx 2{,}43 \cdot 10^{-12}\,\mathrm{m} = 2{,}43\,\mathrm{pm} .
$$
Es la variación de longitud de onda de un fotón dispersado a $90^\circ$. La fórmula se escribe $\Delta\lambda = \lambda_C (1 - \cos\theta)$. Para rayos X de $\lambda = 50{,}0\,\mathrm{pm}$ dispersados a $90^\circ$ se tiene $\lambda' = 52{,}4\,\mathrm{pm}$. La energía del fotón pasa de $\dfrac{hc}{\lambda} \approx 24{,}9\,\mathrm{keV}$ a $\dfrac{hc}{\lambda'} \approx 23{,}7\,\mathrm{keV}$ y el electrón adquiere una energía cinética $hc \left( \dfrac{1}{\lambda} - \dfrac{1}{\lambda'} \right) \approx 1{,}15\,\mathrm{keV}$.
:::

:::osservazione{#compton-e-luce-visibile titolo="Por qué se utilizan rayos X"}
La variación $\Delta\lambda$ es independiente de $\lambda$ y vale como máximo $2\lambda_C \approx 4{,}85\,\mathrm{pm}$. Para la luz visible, con $\lambda = 500\,\mathrm{nm}$, la variación relativa es como máximo $\dfrac{4{,}85 \cdot 10^{-12}}{5{,}00 \cdot 10^{-7}} \approx 9{,}7 \cdot 10^{-6}$, demasiado pequeña para medirla con los espectrómetros de la época. Para rayos X de unas decenas de picómetros la variación relativa es de varios puntos porcentuales y se mide con facilidad. Además, la energía de los fotones de rayos X, de decenas de keV, es mucho mayor que la energía que mantiene unidos los electrones externos a los átomos del grafito. Por eso se pueden considerar estos electrones libres y en reposo.

La radiación dispersada con la longitud de onda inicial $\lambda$ se debe a los electrones más ligados. En la práctica, el fotón choca con todo el átomo. En lugar de $m_e$ aparece la masa del átomo, unas $2 \cdot 10^{4}$ veces mayor, lo que hace que $\Delta\lambda$ sea despreciable.
:::

## Dualidad onda-partícula

:::osservazione{#dualismo-onda-corpuscolo titolo="Dualidad onda-partícula de la luz"}
La interferencia y la difracción de la luz se explican con ondas electromagnéticas y no admiten una explicación puramente corpuscular. El efecto fotoeléctrico y el efecto Compton se explican mediante los fotones, que tienen energía $hf$ y cantidad de movimiento $\dfrac{h}{\lambda}$ e intercambian estas magnitudes con los electrones como lo hacen las partículas en un choque. Así pues, la luz presenta un comportamiento ondulatorio y otro corpuscular. El experimento determina cuál de los dos se observa. Este fenómeno se llama **dualidad onda-partícula**.

Ambas descripciones están vinculadas por las relaciones $E = hf$ y $p = \dfrac{h}{\lambda}$, que contienen magnitudes de una partícula a la izquierda y magnitudes de una onda a la derecha. La constante de Planck fija la escala a la que se hace perceptible el comportamiento corpuscular. Por ejemplo, un haz de luz de $1{,}0\,\mathrm{mW}$ contiene unos $10^{15}$ fotones por segundo, y por eso en la vida cotidiana la luz se percibe como una onda continua.
:::

:::esempio{#interferenza-fotoni titolo="Interferencia con pocos fotones"}
En un experimento de doble rendija se reduce la intensidad de la luz hasta que llega, en promedio, un solo fotón cada vez. Se sustituye la pantalla por un detector que registra las llegadas individuales. Cada fotón se detecta en un único punto, como una partícula. Sin embargo, después de miles de llegadas, los puntos forman las franjas de interferencia que predice la teoría ondulatoria. La onda determina, por tanto, la probabilidad de que el fotón llegue a cada punto. La misma dualidad se da en los electrones y en otras partículas, como veremos en el tema dedicado al átomo de Bohr, las ondas de materia y el principio de incertidumbre.
:::
