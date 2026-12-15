---
titolo: "Sonido, resonancia y efecto Doppler"
sommario: "Ondas de presión, niveles en decibelios, eco, batidos, resonancias en tubos y efecto Doppler en el medio."
---

## Propagación del sonido

:::definizione{#suono titolo="Onda sonora"}
El **sonido** en el aire es una onda mecánica longitudinal. Cuando la membrana de un altavoz avanza, comprime el aire cercano. Cuando retrocede, la presión local disminuye. La sucesión de compresiones y rarefacciones se propaga por el medio, mientras que cada partícula de aire oscila hacia delante y hacia atrás alrededor de su posición de equilibrio.

El **periodo** $T$ es el intervalo entre dos máximos de presión sucesivos medidos por un mismo micrófono. La frecuencia $f$ es el número de ciclos por segundo, por lo que $f=\dfrac{1}{T}$. La **longitud de onda** $\lambda$ es la distancia entre dos máximos consecutivos observados en un mismo instante. En un periodo, la perturbación se desplaza una longitud de onda, de modo que
$$
u=\frac{\lambda}{T}=\lambda f.
$$

El sonido necesita un medio material. La velocidad $u$ depende del medio y de su estado. Para el aire, en los problemas se suele usar $340\,\mathrm{m/s}$. Si un tono tiene una frecuencia $680\,\mathrm{Hz}$, en el mismo medio se obtiene $\lambda=\dfrac{340}{680}\,\mathrm m=0{,}50\,\mathrm m$.
:::

:::esempio{titolo="Lectura de un perfil de presión"}
En la gráfica se representan las variaciones de presión a lo largo de una dirección en un único instante. Los dos máximos señalados se encuentran en $x=0{,}125\,\mathrm m$ y $x=0{,}625\,\mathrm m$, por lo que $\lambda=0{,}50\,\mathrm m$. La gráfica es espacial porque la abscisa es $x$. Para hallar el periodo hay que conocer también $u$ o registrar la presión en función del tiempo en un punto fijo.

::grafico{f="sin(4*pi*x)" xmin=0 xmax=1 ymin=-1.3 ymax=1.4 nomi="x,Δp (Pa)" punti="0.125,1,pieno;0.625,1,pieno" segmenti="0.125,0,0.125,1;0.625,0,0.625,1" legenda="\Delta p(x)" titolo="Perfil instantáneo. La distancia entre dos máximos consecutivos es $0{,}50\,\mathrm m$."}
:::

:::osservazione
En una interfaz en reposo, las oscilaciones de los dos medios tienen la misma frecuencia impuesta por la fuente. De la relación $\lambda=\dfrac{u}{f}$ se deduce que la longitud de onda cambia en la misma proporción que $u$. Si $u_2=3u_1$, entonces $\lambda_2=3\lambda_1$. La frecuencia común garantiza que, en el límite entre ambos medios, el ciclo de compresión del segundo medio se repita con el periodo del primero.
:::

:::esempio{titolo="Intervalo de frecuencias audibles"}
El oído humano percibe sonidos desde unos $20\,\mathrm{Hz}$ hasta unos $20\,000\,\mathrm{Hz}$. En el aire, con $u=340\,\mathrm{m/s}$, las longitudes de onda correspondientes son
$$
\lambda_{\max}=\frac{340}{20}\,\mathrm m=17\,\mathrm m,\qquad
\lambda_{\min}=\frac{340}{20\,000}\,\mathrm m=0{,}017\,\mathrm m.
$$
Por tanto, las longitudes de onda audibles van de $1{,}7\,\mathrm{cm}$ a $17\,\mathrm m$ porque, a velocidad fija, $\lambda$ es inversamente proporcional a $f$.
:::

:::attenzione
Una gráfica de $\Delta p$ en función de $x$ proporciona longitudes y no duraciones. Si la distancia entre dos máximos es $0{,}50\,\mathrm m$, ese valor es una longitud de onda y se debe leer en metros. El periodo se calcula con $T=\dfrac{\lambda}{u}=\dfrac{0{,}50}{340}\,\mathrm s\simeq1{,}47\,\mathrm{ms}$.
:::


## Altura, timbre y amplitud

:::definizione{#caratteri-suono titolo="Cualidades de un sonido"}
La **altura** de un sonido periódico está relacionada con la frecuencia fundamental $f_1$. Una frecuencia más alta corresponde a un sonido más agudo. El **timbre** depende, entre otros factores, del contenido de armónicos y de cómo se inicia y se atenúa la vibración.

Un tono puro contiene una sola frecuencia. Un sonido periódico complejo puede contener componentes de frecuencias $f_1$, $2f_1$, $3f_1$ y así sucesivamente. Con $f_1=200\,\mathrm{Hz}$, el segundo y el tercer armónico se encuentran, por tanto, en $400\,\mathrm{Hz}$ y $600\,\mathrm{Hz}$.
:::

:::esempio{titolo="Misma nota, espectros distintos"}
Dos instrumentos tienen una frecuencia fundamental $200\,\mathrm{Hz}$. En el primero predomina la fundamental y en el segundo la componente de $400\,\mathrm{Hz}$ tiene una amplitud comparable a la de la fundamental. Los dos sonidos tienen la misma fundamental y distinto contenido de armónicos, por lo que pueden distinguirse por su timbre. Para subir la nota una octava se duplica la fundamental hasta $400\,\mathrm{Hz}$ y se desplazan en la misma proporción las frecuencias de los armónicos.
:::

:::esempio{titolo="Forma de onda con un segundo armónico"}
Se suman un tono de $200\,\mathrm{Hz}$ y otro de $400\,\mathrm{Hz}$ con la mitad de amplitud. El periodo de la suma es $5\,\mathrm{ms}$, igual que el de la fundamental. Al cabo de $5\,\mathrm{ms}$, la primera componente ha completado un ciclo y la segunda ha completado dos, por lo que la señal se repite. La altura sigue siendo la de $200\,\mathrm{Hz}$ y cambia el perfil de la señal, es decir, el timbre.

::grafico{f="sin(2*pi*x/5);sin(2*pi*x/5)+0.5*sin(4*pi*x/5)" xmin=0 xmax=10 ymin=-1.9 ymax=1.9 nomi="t,Δp" legenda="f_1;f_1+f_2" titolo="Presión en función de $t$ (en ms). Fundamental de $200\,\mathrm{Hz}$ sola y con el segundo armónico de $400\,\mathrm{Hz}$. El periodo es $5\,\mathrm{ms}$ en ambos casos."}
:::


:::osservazione
La amplitud de presión es una magnitud física que se puede medir en pascales. La sensación de volumen depende también de la frecuencia y de la respuesta del oído. El nivel en decibelios cuantifica una razón de intensidades respecto a una referencia fija.
:::

## Intensidad y fuentes puntuales

:::definizione{#intensita titolo="Potencia por unidad de superficie"}
La **intensidad sonora** $I$ es la potencia media que atraviesa una superficie perpendicular a la propagación, dividida por su área. Se mide en $\mathrm{W/m^2}$. Para una fuente puntual isótropa, en campo libre y sin absorción, la misma potencia $P$ atraviesa cada esfera centrada en la fuente. Como la esfera de radio $r$ tiene un área $4\pi r^2$,
$$
I=\frac{P}{4\pi r^2}.
$$

La intensidad es uniforme sobre la esfera porque la fuente es isótropa. Si la distancia se duplica, el área se cuadruplica y la misma potencia se distribuye sobre una superficie cuatro veces mayor. Por tanto, la intensidad se reduce a un cuarto. En un recinto cerrado, las reflexiones en las paredes pueden modificar esta dependencia de la distancia.
:::

:::esempio{titolo="Intensidad a dos distancias"}
Para $P=1{,}0\,\mathrm W$ y $r=2{,}0\,\mathrm m$ se obtiene
$$
I_2=\frac{1{,}0}{4\pi\cdot 2{,}0^2}\,\mathrm{W/m^2}
\simeq 1{,}99\cdot 10^{-2}\,\mathrm{W/m^2}.
$$
A $4{,}0\,\mathrm m$, la intensidad es $\dfrac{I_2}{4}\simeq 4{,}97\cdot10^{-3}\,\mathrm{W/m^2}$. La curva muestra la razón respecto al valor a $1\,\mathrm m$, por lo que los valores señalados son adimensionales.

::grafico{f="1/x^2" xmin=0.85 xmax=5 ymin=0 ymax=1.3 nomi="r,I/I₁" punti="1,1,pieno;2,0.25,pieno;4,0.0625,pieno" legenda="I(r)/I_1" titolo="En campo libre, $I_1$ es la intensidad a $1\,\mathrm m$. Los valores a $2\,\mathrm m$ y $4\,\mathrm m$ son, respectivamente, $\dfrac{I_1}{4}$ y $\dfrac{I_1}{16}$."}
:::

:::osservazione
Para una onda armónica progresiva en un mismo medio, $I$ es proporcional al cuadrado de la amplitud de presión. Por tanto, duplicar la amplitud cuadruplica la intensidad. Esta relación compara dos amplitudes. La ley $\dfrac{P}{4\pi r^2}$, en cambio, describe cómo cambia la intensidad al cambiar la distancia con potencia fija.
:::

:::osservazione{titolo="Misma potencia en esferas distintas"}
Entre dos esferas concéntricas no se absorbe energía, por lo que la potencia $P$ que atraviesa la esfera de radio $r$ también atraviesa la de radio $2r$. Las áreas son $4\pi r^2$ y $16\pi r^2$, por lo que $I_1=\dfrac{P}{4\pi r^2}$ y $I_2=\dfrac{P}{16\pi r^2}=\dfrac{I_1}{4}$.

::grafico{curve="cos(t),sin(t),0,6.2832;2*cos(t),2*sin(t),0,6.2832" assi=0 uguale=1 xmin=-2.6 xmax=2.6 ymin=-2.4 ymax=2.4 punti="0,0,pieno,S" vettori="0,0,0.71,0.71,r;0,0,-1.41,1.41,2r" unicolore=1 titolo="Las esferas de radios $r$ y $2r$ son atravesadas por la misma potencia $P$. Sus áreas son $4\pi r^2$ y $16\pi r^2$."}
:::

:::esempio{titolo="Potencia de una fuente a partir de una medida"}
A $10\,\mathrm m$ de una fuente isótropa, en campo libre, un micrófono mide $I=2{,}0\cdot10^{-6}\,\mathrm{W/m^2}$. La esfera de radio $10\,\mathrm m$ tiene un área $4\pi\cdot10^2\,\mathrm{m^2}$, por lo que
$$
P=I\cdot4\pi r^2=2{,}0\cdot10^{-6}\cdot4\pi\cdot10^2\,\mathrm W\simeq2{,}5\cdot10^{-3}\,\mathrm W.
$$
La fuente emite aproximadamente $2{,}5\,\mathrm{mW}$.
:::


## Nivel sonoro en decibelios

:::definizione{#decibel titolo="Escala logarítmica de intensidades"}
El **nivel de intensidad sonora** $\beta$ compara la intensidad medida $I$ con la intensidad de referencia $I_0=10^{-12}\,\mathrm{W/m^2}$.
$$
\beta=10\log_{10}\!\left(\frac{I}{I_0}\right)\,\mathrm{dB}.
$$
La razón dentro del logaritmo es adimensional. Para $I=10^{-6}\,\mathrm{W/m^2}$ se cumple $\dfrac{I}{I_0}=10^6$, por lo que $\beta=60\,\mathrm{dB}$. Para hallar la intensidad se divide primero el valor numérico del nivel, expresado en decibelios, entre $10$ y después se eleva $10$ a ese exponente.
$$
I=I_0\,10^{\frac{\beta}{10\,\mathrm{dB}}}.
$$
:::

::::teorema{#confronto-livelli titolo="Diferencia entre niveles"}
Al restar dos niveles referidos al mismo valor de $I_0$, la referencia se simplifica.
$$
\beta_2-\beta_1=10\log_{10}\!\left(\frac{I_2}{I_1}\right)\,\mathrm{dB}.
$$
Un factor $10$ en la intensidad añade $10\,\mathrm{dB}$. Un factor $2$ añade aproximadamente $3{,}01\,\mathrm{dB}$. Para una fuente puntual ideal, al doble de distancia se cumple $\dfrac{I_2}{I_1}=\dfrac14$, por lo que el nivel disminuye en unos $6{,}02\,\mathrm{dB}$.

:::dimostrazione
La diferencia de dos logaritmos es el logaritmo del cociente. Como $\dfrac{\frac{I_2}{I_0}}{\frac{I_1}{I_0}}=\dfrac{I_2}{I_1}$, el resultado solo depende de la razón entre las intensidades.
:::
::::

:::esempio{titolo="Niveles extremos de la escala"}
Si $I=I_0$, la razón vale $1$ y $\beta=10\log_{10}1=0\,\mathrm{dB}$, por lo que el nivel cero corresponde a la intensidad de referencia. Si $I=1\,\mathrm{W/m^2}$, la razón vale $\dfrac{1}{10^{-12}}=10^{12}$ y $\beta=10\cdot12\,\mathrm{dB}=120\,\mathrm{dB}$. Por tanto, un intervalo de doce órdenes de magnitud en intensidad ocupa $120$ unidades en la escala de decibelios.
:::

:::esempio{titolo="Dos fuentes independientes"}
Un micrófono mide $50\,\mathrm{dB}$ con la primera fuente encendida y $60\,\mathrm{dB}$ con la segunda. Para fuentes independientes, las intensidades medias se suman. La diferencia de $10\,\mathrm{dB}$ da $I_1=\dfrac{I_2}{10}$, por lo que $I_{\mathrm{tot}}=1{,}1I_2$. El nivel total se obtiene a partir del más alto añadiendo la contribución del factor $1{,}1$.
$$
\beta_{\mathrm{tot}}=60\,\mathrm{dB}+10\log_{10}(1{,}1)\,\mathrm{dB}\simeq60{,}4\,\mathrm{dB}.
$$
La contribución de la fuente más débil es pequeña porque en el micrófono su intensidad es una décima parte de la otra.
:::

:::attenzione
Dos fuentes coherentes con una diferencia de fase fija exigen sumar las perturbaciones antes de calcular la intensidad. Dos ondas de igual amplitud que llegan en oposición de fase pueden producir una intensidad nula en ese punto. La intensidad se duplica en el caso de dos contribuciones independientes de igual intensidad media.
:::

:::attenzione
Los niveles en decibelios no se suman. Dos fuentes independientes que producen $60\,\mathrm{dB}$ cada una tienen una intensidad total $2I$, por lo que el nivel es $60\,\mathrm{dB}+10\log_{10}2\,\mathrm{dB}\simeq63{,}0\,\mathrm{dB}$ y no $120\,\mathrm{dB}$.
:::

:::richiamo{titolo="Logaritmo de un producto"}
Para $a>0$ y $b>0$ se cumple $\log_{10}(ab)=\log_{10}a+\log_{10}b$.
:::

::::teorema{#sorgenti-uguali titolo="Nivel de N fuentes iguales"}
Sean $N$ fuentes independientes, cada una de las cuales produce por sí sola el nivel $\beta_1$ en el punto considerado. El nivel total es
$$
\beta_N=\beta_1+10\log_{10}N\,\mathrm{dB}.
$$
Con $N=10$, el nivel aumenta en $10\,\mathrm{dB}$ y con $N=100$, en $20\,\mathrm{dB}$. Diez personas que hablan a $60\,\mathrm{dB}$ cada una producen, por tanto, $70\,\mathrm{dB}$.

:::dimostrazione
Las fuentes son independientes, por lo que las intensidades medias se suman y $I_N=N I_1$. El nivel total es entonces $\beta_N=10\log_{10}\dfrac{N I_1}{I_0}$. Se aplica el logaritmo de un producto con $a=N$ y $b=\dfrac{I_1}{I_0}$, ambos positivos, y se obtiene
$$
\beta_N=10\log_{10}N+10\log_{10}\frac{I_1}{I_0}=\beta_1+10\log_{10}N.
$$
:::
::::

::::teorema{#livello-distanza titolo="Nivel a otra distancia de la fuente"}
Para una fuente puntual isótropa en campo libre, si a la distancia $r_1$ el nivel es $\beta_1$, a la distancia $r_2$ el nivel es
$$
\beta_2=\beta_1-20\log_{10}\frac{r_2}{r_1}\,\mathrm{dB}.
$$
Cada vez que se duplica la distancia, el nivel se reduce en $20\log_{10}2\simeq6{,}02\,\mathrm{dB}$. La fórmula permite predecir el nivel a una distancia cualquiera cuando se conoce el nivel a una distancia dada.

:::dimostrazione
De la fórmula de la intensidad se obtiene $\dfrac{I_2}{I_1}=\dfrac{\frac{P}{4\pi r_2^2}}{\frac{P}{4\pi r_1^2}}=\left(\dfrac{r_1}{r_2}\right)^2$. La diferencia entre los niveles es, por tanto, $\beta_2-\beta_1=10\log_{10}\left(\dfrac{r_1}{r_2}\right)^2\,\mathrm{dB}$. El logaritmo de una potencia es el exponente por el logaritmo de la base, por lo que $\beta_2-\beta_1=20\log_{10}\dfrac{r_1}{r_2}\,\mathrm{dB}$. Como $\log_{10}\dfrac{r_1}{r_2}=-\log_{10}\dfrac{r_2}{r_1}$, se obtiene la fórmula.
:::
::::

:::esempio{titolo="Nivel a distancias crecientes"}
Un micrófono situado a $1\,\mathrm m$ de una fuente puntual mide $90\,\mathrm{dB}$. A $8\,\mathrm m$, el nivel es
$$
\beta_8=90\,\mathrm{dB}-20\log_{10}8\,\mathrm{dB}\simeq(90-18{,}06)\,\mathrm{dB}\simeq71{,}9\,\mathrm{dB}.
$$
El mismo cálculo da $83{,}98\,\mathrm{dB}$ a $2\,\mathrm m$ y $77{,}96\,\mathrm{dB}$ a $4\,\mathrm m$.

::grafico{f="90-20*log(x)/log(10)" xmin=0.8 xmax=9 ymin=65 ymax=95 nomi="r,β" punti="1,90,pieno;2,83.98,pieno;4,77.96,pieno;8,71.94,pieno" legenda="\beta(r)" titolo="Nivel $\beta$ (en dB) a una distancia $r$ (en m) de una fuente puntual que produce $90\,\mathrm{dB}$ a $1\,\mathrm m$. Cada vez que se duplica la distancia se pierden unos $6\,\mathrm{dB}$."}
:::


## Eco y batidos

:::teorema{#eco titolo="Tiempo de ida y vuelta"}
Al medir un eco con la fuente y el receptor en el mismo punto, el pulso recorre dos veces la distancia $d$ a la pared. Si la velocidad es constante,
$$
\Delta t=\frac{2d}{u},\qquad d=\frac{u\Delta t}{2}.
$$
Con $\Delta t=0{,}40\,\mathrm s$ y $u=340\,\mathrm{m/s}$, el recorrido completo mide $136\,\mathrm m$, por lo que la pared está a $68\,\mathrm m$. En cambio, si dos micrófonos registran el mismo frente directo a lo largo de una semirrecta que parte de la fuente, la diferencia de tiempos corresponde a un recorrido de solo ida.
:::

:::osservazione{titolo="Cuándo se distingue el eco"}
El oído humano percibe como separados dos sonidos breves que llegan con un intervalo mínimo de unos $0{,}1\,\mathrm s$. Con $u=340\,\mathrm{m/s}$, el eco se distingue, por tanto, del sonido directo si $\Delta t=\dfrac{2d}{u}\ge0{,}1\,\mathrm s$, es decir, si $d\ge\dfrac{340\cdot0{,}1}{2}\,\mathrm m=17\,\mathrm m$. Cuando la pared está más cerca, el sonido reflejado se suma al directo y se percibe como una prolongación.
:::

:::esempio{titolo="Posición del pulso en el tiempo"}
Una pared está a $68\,\mathrm m$ y el pulso parte de $x=0$ en el instante $t=0$. Hasta llegar a la pared, la posición aumenta con una velocidad $340\,\mathrm{m/s}$, por lo que la alcanza al cabo de $\dfrac{68}{340}\,\mathrm s=0{,}20\,\mathrm s$. Tras la reflexión, la posición disminuye con la misma rapidez y vuelve a $x=0$ después de otros $0{,}20\,\mathrm s$, es decir, en $\Delta t=0{,}40\,\mathrm s$.

::grafico{f="68-abs(68-340*x)" xmin=0 xmax=0.4 ymin=-10 ymax=90 nomi="t,x" asintoti="y=68" punti="0.2,68,pieno,P;0.4,0,pieno" segmenti="0.2,0,0.2,68" legenda="x(t)" titolo="Posición $x$ (en m) del pulso en el instante $t$ (en s). La pared $P$ está a $68\,\mathrm m$ y el pulso vuelve a $x=0$ en $t=0{,}40\,\mathrm s$."}
:::


:::definizione{#battimenti titolo="Frecuencias próximas"}
Los **batidos** son máximos y mínimos periódicos de amplitud producidos por dos tonos de frecuencias próximas y amplitudes comparables. Si las frecuencias son $f_1$ y $f_2$, la frecuencia de los máximos de intensidad es
$$
f_b=|f_1-f_2|.
$$
Las dos oscilaciones se refuerzan cuando están en fase. Como cada una acumula $f_i$ ciclos por segundo, la diferencia entre sus números de ciclos cambia en $|f_1-f_2|$ cada segundo. Cada vez que esa diferencia varía en un ciclo completo, las oscilaciones vuelven a estar en fase y se presenta otro máximo.

Con $f_1=440\,\mathrm{Hz}$ y $f_2=444\,\mathrm{Hz}$ se producen cuatro máximos por segundo. Entre dos máximos consecutivos transcurren $\dfrac14\,\mathrm s$. El tono percibido es próximo a la frecuencia media, $442\,\mathrm{Hz}$.
:::

:::esempio{titolo="Máximos de la envolvente"}
En la gráfica se suman dos oscilaciones de $9\,\mathrm{Hz}$ y $10\,\mathrm{Hz}$. La amplitud es máxima en $t=0$, $1\,\mathrm s$ y $2\,\mathrm s$. Las vibraciones rápidas entre dos máximos corresponden al tono, mientras que la separación de $1\,\mathrm s$ entre los máximos es el periodo del batido.

::grafico{f="cos(18*pi*x)+cos(20*pi*x);2*abs(cos(pi*x));-2*abs(cos(pi*x))" xmin=0 xmax=2 ymin=-2.3 ymax=2.5 nomi="t,Δp (Pa)" legenda="\Delta p(t);+2\lvert\cos(\pi t)\rvert;-2\lvert\cos(\pi t)\rvert" titolo="Los máximos sucesivos de la envolvente están separados por $1\,\mathrm s$."}
:::

:::richiamo{titolo="Fórmula de transformación de una suma de cosenos en producto"}
Para cualquier par de ángulos $\alpha$ y $\beta$ se cumple $\cos\alpha+\cos\beta=2\cos\dfrac{\alpha-\beta}{2}\cos\dfrac{\alpha+\beta}{2}$.
:::

::::teorema{#inviluppo-battimenti titolo="Envolvente de dos tonos próximos"}
Dos tonos de igual amplitud $A$ y frecuencias $f_1$ y $f_2$ producen en un punto fijo la presión
$$
\Delta p(t)=A\cos(2\pi f_1t)+A\cos(2\pi f_2t)=2A\cos\bigl(\pi(f_1-f_2)t\bigr)\cos\bigl(\pi(f_1+f_2)t\bigr).
$$
El segundo coseno oscila a la frecuencia media $\dfrac{f_1+f_2}{2}$ y el factor $2A\left|\cos\bigl(\pi(f_1-f_2)t\bigr)\right|$ es su amplitud, que tiene $|f_1-f_2|$ máximos por segundo. Con $f_1=440\,\mathrm{Hz}$ y $f_2=444\,\mathrm{Hz}$, la amplitud es $2A|\cos(4\pi t)|$, nula para $t=\dfrac18\,\mathrm s$ y máxima cada $\dfrac14\,\mathrm s$.

:::dimostrazione
Se aplica la fórmula de transformación de una suma de cosenos en producto con $\alpha=2\pi f_1t$ y $\beta=2\pi f_2t$ y se obtiene la igualdad indicada. Como $|f_1-f_2|$ es pequeña frente a $\dfrac{f_1+f_2}{2}$, el primer factor varía lentamente respecto al segundo y determina su amplitud. El argumento $\pi|f_1-f_2|t$ aumenta en $\pi$ cuando $t$ aumenta en $\dfrac{1}{|f_1-f_2|}$, y el valor absoluto del coseno tiene un periodo $\pi$ respecto a su argumento. Por tanto, la amplitud se repite con un periodo $\dfrac{1}{|f_1-f_2|}$, es decir, la frecuencia de los máximos es $|f_1-f_2|$.
:::
::::


## Resonancia en los tubos sonoros

:::teorema{#tubi titolo="Tubos abiertos y tubos cerrados por un extremo"}
La resonancia se observa cuando la frecuencia de excitación es próxima a una frecuencia propia del tubo. Las reflexiones en los dos extremos producen una onda estacionaria. Los puntos que permanecen en reposo se llaman **nodos de desplazamiento** y los puntos de amplitud máxima se llaman **vientres de desplazamiento**.

En un tubo uniforme ideal, las condiciones en los extremos son las siguientes.

- En el extremo cerrado, la pared impide el movimiento longitudinal del aire, por lo que hay un nodo de desplazamiento y un vientre de presión.
- En el extremo abierto, la presión se mantiene próxima a la del aire exterior, por lo que hay un nodo de presión y un vientre de desplazamiento.

Para un tubo de longitud $L$ abierto por ambos extremos, la distancia mínima entre dos vientres es $\dfrac{\lambda}{2}$. Los modos sucesivos añaden otras medias longitudes de onda, por lo que $L=\dfrac{n\lambda_n}{2}$ y las frecuencias son
$$
f_n=\frac{nu}{2L},\qquad n=1,2,3,\ldots
$$
Para un tubo cerrado por un extremo y abierto por el otro, el primer modo contiene un cuarto de longitud de onda, desde el nodo hasta el vientre. Cada modo sucesivo añade media longitud de onda. Se deduce que $L=\dfrac{(2n-1)\lambda_n}{4}$, por lo que
$$
f_n=\frac{(2n-1)u}{4L},\qquad n=1,2,3,\ldots
$$
Aquí $n$ cuenta los modos permitidos en orden creciente. El segundo modo corresponde al tercer armónico porque su frecuencia es el triple de la fundamental. Se desprecian la corrección de los extremos y las pérdidas.
:::

:::esempio{titolo="Modos de un tubo de 0,85 m de longitud"}
Con $L=0{,}85\,\mathrm m$ y $u=340\,\mathrm{m/s}$, el tubo abierto por ambos extremos tiene una frecuencia fundamental $200\,\mathrm{Hz}$. Al cerrar un extremo se impone la condición de desplazamiento nulo. La longitud de onda de la fundamental pasa de $\lambda=2L$ a $\lambda=4L$ y la frecuencia pasa de $200\,\mathrm{Hz}$ a $100\,\mathrm{Hz}$. El modo siguiente contiene tres cuartos de longitud de onda, por lo que su frecuencia vale $300\,\mathrm{Hz}$.

::grafico{curve="t,cos(pi*t/0.85),0,0.85;t,sin(pi*t/1.7),0,0.85;t,sin(3*pi*t/1.7),0,0.85" xmin=-0.03 xmax=0.92 ymin=-1.35 ymax=1.35 nomi="x,s/sₘₐₓ" segmenti="0.85,-1.13,0.85,1.13" legenda="\text{Abierto, modo 1};\text{Cerrado, modo 1};\text{Cerrado, modo 2}" titolo="Perfiles de desplazamiento entre $x=0$ y $x=0{,}85\,\mathrm m$. El tubo cerrado tiene un nodo en $x=0$ y un vientre en el extremo abierto."}
:::

:::esempio{titolo="Longitud de un tubo para una nota dada"}
Un tubo abierto por ambos extremos debe tener una frecuencia fundamental $440\,\mathrm{Hz}$. De la fórmula con $n=1$ se obtiene $L=\dfrac{u}{2f_1}=\dfrac{340}{2\cdot440}\,\mathrm m\simeq0{,}386\,\mathrm m$. Con un extremo cerrado, en cambio, se cumple $L=\dfrac{u}{4f_1}=\dfrac{340}{4\cdot440}\,\mathrm m\simeq0{,}193\,\mathrm m$, es decir, la mitad.
:::

:::attenzione
En un tubo cerrado, la frecuencia $2f_1$ no es una frecuencia propia. Con $f_1=100\,\mathrm{Hz}$, las resonancias son $100\,\mathrm{Hz}$, $300\,\mathrm{Hz}$ y $500\,\mathrm{Hz}$, y un tono de $200\,\mathrm{Hz}$ queda entre las dos primeras sin cumplir la condición $L=\dfrac{(2n-1)\lambda}{4}$.
:::


## Efecto Doppler

::::teorema{#doppler titolo="Fuente y observador en movimiento respecto al medio"}
El **efecto Doppler** se calcula comparando la distancia entre dos frentes emitidos sucesivamente y la velocidad con la que los frentes llegan al observador. Sean $f$ la frecuencia emitida, $u$ la velocidad del sonido y $f'$ la frecuencia recibida. Para un movimiento a lo largo de la recta que une la fuente y el observador, en aire en reposo y con velocidades subsónicas, se cumple
$$
f'=f\frac{u+v_o}{u-v_s}.
$$
Se toma $v_o>0$ si el observador se mueve hacia la fuente y $v_s>0$ si la fuente se mueve hacia el observador. Las velocidades se miden respecto al aire. A quien se aleja le corresponde una componente negativa.

:::dimostrazione
En un periodo de emisión $T=\dfrac1f$, el primer frente avanza $uT$ y la fuente avanza $v_sT$ hacia el observador. El siguiente frente parte de una posición más adelantada, por lo que la distancia entre los dos frentes es $\lambda'=(u-v_s)T$. Si el observador va al encuentro de los frentes, la velocidad de acercamiento es $u+v_o$. El número de frentes recibidos por segundo es $\dfrac{u+v_o}{\lambda'}$, lo que da la fórmula.
:::
::::

:::osservazione{titolo="Frentes delante y detrás de la fuente"}
En un periodo $T$, cada frente avanza $uT$ y la fuente, $v_sT$. Con $v_s=\dfrac{u}{4}$, la distancia entre frentes consecutivos es $\left(u-\dfrac{u}{4}\right)T=\dfrac{3}{4}uT$ delante de la fuente y $\left(u+\dfrac{u}{4}\right)T=\dfrac{5}{4}uT$ detrás. Un observador en reposo situado delante recibe los frentes más juntos, por lo que la frecuencia es mayor que $f$. Detrás de la fuente los recibe más separados, por lo que la frecuencia es menor.

::grafico{curve="3.6*cos(t),3.6*sin(t),0,3.1416;0.3+2.4*cos(t),2.4*sin(t),0,3.1416;0.6+1.2*cos(t),1.2*sin(t),0,3.1416" assi=0 uguale=1 xmin=-3.8 xmax=3.8 ymin=-0.8 ymax=3.8 punti="0.9,0,pieno" vettori="0.9,0,1.7,0" etichette="0.72,-0.5,S;0.2,0.4,v = u/4" unicolore=1 titolo="Frentes emitidos a intervalos $T$ por una fuente $S$ que se mueve hacia la derecha con $v_s=\dfrac{u}{4}$ (semiplano superior). Delante, los frentes están separados por $\dfrac{3}{4}uT$ y detrás, por $\dfrac{5}{4}uT$."}
:::

:::esempio{titolo="Igual velocidad de acercamiento"}
Con $f=600\,\mathrm{Hz}$ y $u=340\,\mathrm{m/s}$, una fuente que avanza a $20\,\mathrm{m/s}$ hacia un observador en reposo produce
$$
f'=600\frac{340}{340-20}\,\mathrm{Hz}=637{,}5\,\mathrm{Hz}.
$$
Si la fuente está en reposo y es el observador quien realiza el mismo movimiento, la distancia entre los frentes es la de emisión. En cambio, aumenta la velocidad con la que el observador se encuentra con ellos, por lo que
$$
f'=600\frac{340+20}{340}\,\mathrm{Hz}\simeq635{,}3\,\mathrm{Hz}.
$$
En ambos casos, la frecuencia recibida es mayor que la emitida. Los dos resultados difieren porque la fuente móvil modifica la separación entre los frentes, mientras que el observador móvil modifica el ritmo al que los atraviesa.
:::

:::esempio{titolo="Cálculo de la velocidad y del sentido"}
Una fuente emite $500\,\mathrm{Hz}$ y un observador en reposo recibe $450\,\mathrm{Hz}$ en aire con $u=340\,\mathrm{m/s}$. Al tomar $v_o=0$ y despejar $v_s$ se obtiene
$$
v_s=u\left(1-\frac{f}{f'}\right)
=340\left(1-\frac{500}{450}\right)\,\mathrm{m/s}
\simeq-37{,}8\,\mathrm{m/s}.
$$
El signo negativo indica que la fuente se aleja. Se puede comprobar observando que $u-v_s>u$, por lo que la fórmula debe dar $f'<f$.
:::

:::esempio{titolo="Observador que se aleja"}
Una fuente en reposo emite $1000\,\mathrm{Hz}$ y un observador se aleja a $15\,\mathrm{m/s}$, por lo que $v_o=-15\,\mathrm{m/s}$ y $v_s=0$. La longitud de onda es $\lambda=\dfrac{340}{1000}\,\mathrm m=0{,}34\,\mathrm m$ y los frentes lo alcanzan con una velocidad relativa $340-15=325\,\mathrm{m/s}$. Recibe $\dfrac{325}{0{,}34}\simeq956$ por segundo, valor que coincide con
$$
f'=1000\,\frac{340-15}{340}\,\mathrm{Hz}\simeq955{,}9\,\mathrm{Hz}.
$$
:::

:::attenzione
El movimiento de la fuente cambia la longitud de onda recibida, mientras que la velocidad de los frentes en el aire sigue siendo $u$. Con $f=600\,\mathrm{Hz}$ y $v_s=\dfrac{u}{4}$ se tiene $\lambda=0{,}567\,\mathrm m$ y $\lambda'=\dfrac{3}{4}\lambda=0{,}425\,\mathrm m$, por lo que $f'=\dfrac{u}{\lambda'}=800\,\mathrm{Hz}$. El producto $f'\lambda'=340\,\mathrm{m/s}$ sigue siendo $u$.
:::


## Comparaciones e interpretación de un experimento

:::osservazione{#misure titolo="Magnitudes que se deben medir"}
Para un eco se comparan los instantes de emisión y recepción de un pulso. En los batidos se mide el intervalo entre dos máximos de la envolvente. En la resonancia se varía la frecuencia de excitación y se buscan las frecuencias a las que el tubo responde con mayor amplitud. En el efecto Doppler se comparan la frecuencia emitida y la recibida mientras al menos uno de los dos cuerpos se mueve respecto al aire.
:::

:::esempio{titolo="Distancia del micrófono y movimiento del micrófono"}
Un tono fijo de $500\,\mathrm{Hz}$ en aire con $u=340\,\mathrm{m/s}$ tiene una longitud de onda $0{,}68\,\mathrm m$. Si hay dos micrófonos en reposo a distintas distancias del altavoz isótropo, el más alejado recibe la señal más tarde y mide una intensidad menor, pero registra la misma frecuencia. En cambio, un micrófono que se acerca al altavoz atraviesa más frentes por segundo que uno en reposo y mide una frecuencia mayor.
:::
