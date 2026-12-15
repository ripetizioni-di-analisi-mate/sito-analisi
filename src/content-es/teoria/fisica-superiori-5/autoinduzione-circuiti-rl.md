---
titolo: "Autoinducción, circuitos RL y energía magnética"
sommario: "Qué es la inductancia de un circuito y cómo se calcula en un solenoide, cómo aumenta y se anula la corriente en un circuito RL, cuánta energía se almacena en un inductor y en el campo magnético y en qué consiste la inducción mutua entre dos circuitos."
---

## Autoinducción e inductancia

:::osservazione{#esperimento-autoinduzione titolo="Una bombilla que tarda en encenderse"}
Dos bombillas iguales se conectan en paralelo al mismo generador. La primera está en serie con una bobina de muchas espiras enrolladas sobre un núcleo de hierro y la segunda, con un resistor cuya resistencia es igual a la de la bobina. Al cerrar el interruptor, la segunda bombilla se enciende de inmediato, mientras que la primera tarda un tiempo apreciable en alcanzar el mismo brillo. En régimen permanente, ambas brillan por igual porque las dos ramas tienen la misma resistencia.

De esta observación se deduce que, mientras aumenta la corriente, en la bobina se genera una fuerza electromotriz que se opone a ese aumento. La corriente de la bobina produce un campo magnético y el flujo de este campo a través de las espiras de la propia bobina varía con la corriente. Según la ley de Faraday-Neumann-Lenz, se induce así una fem en el mismo circuito que produce el campo. Este fenómeno se llama **autoinducción**.
:::

:::richiamo{titolo="Ley de Faraday-Neumann-Lenz"}
Si el flujo $\Phi_B$ del campo magnético concatenado con un circuito varía con el tiempo, se genera en el circuito una fuerza electromotriz inducida $\mathcal{E} = -\dfrac{d\Phi_B}{dt}$. El signo menos expresa la ley de Lenz, según la cual la corriente inducida se opone a la variación del flujo que la origina.
:::

:::definizione{#induttanza titolo="Inductancia"}
Un circuito por el que circula una corriente $i$ genera un campo magnético. El flujo de este campo a través del propio circuito se llama **flujo propio**. En el aire, el campo generado en cada punto es proporcional a la corriente, como muestran las fórmulas del campo de un hilo, una espira y un solenoide. Por tanto, el flujo propio también es proporcional a $i$. La **inductancia** del circuito, también llamada coeficiente de autoinducción, es el cociente
$$
L = \frac{\Phi_B}{i} .
$$
En el aire, la inductancia solo depende de la forma y las dimensiones del circuito y es independiente de la corriente. Se mide en **henrios**, con $1\,\mathrm{H} = 1\,\mathrm{Wb/A}$. Por ejemplo, si por una bobina circula una corriente de $2{,}0\,\mathrm{A}$ y su flujo propio es $6{,}0 \cdot 10^{-3}\,\mathrm{Wb}$, su inductancia es
$$
L = \frac{6{,}0 \cdot 10^{-3}\,\mathrm{Wb}}{2{,}0\,\mathrm{A}} = 3{,}0 \cdot 10^{-3}\,\mathrm{H} = 3{,}0\,\mathrm{mH} .
$$
La inductancia permite calcular la fem autoinducida, la duración de los regímenes transitorios en los circuitos y la energía almacenada en una bobina.
:::

::::teorema{#fem-autoindotta titolo="Fem autoinducida"}
Sea $L$ la inductancia constante de un circuito por el que circula una corriente $i(t)$. En el circuito se genera la **fem autoinducida**
$$
\mathcal{E}_L = -L\,\frac{di}{dt} .
$$
El producto de un henrio por un amperio por segundo es un voltio, ya que $1\,\mathrm{H \cdot A/s} = 1\,\mathrm{Wb/s} = 1\,\mathrm{V}$. Si la corriente varía de manera uniforme en $\Delta i$ durante el intervalo $\Delta t$, la derivada es igual al cociente $\dfrac{\Delta i}{\Delta t}$ y se tiene $\mathcal{E}_L = -L\,\dfrac{\Delta i}{\Delta t}$. Si la variación no es uniforme, se obtiene así la fem autoinducida media. Por ejemplo, si en una bobina con $L = 0{,}20\,\mathrm{H}$ la corriente aumenta uniformemente de $0$ a $3{,}0\,\mathrm{A}$ en $50\,\mathrm{ms}$, se tiene
$$
\frac{\Delta i}{\Delta t} = \frac{3{,}0\,\mathrm{A}}{0{,}050\,\mathrm{s}} = 60\,\mathrm{A/s} ,
\qquad
\mathcal{E}_L = -0{,}20 \cdot 60\,\mathrm{V} = -12\,\mathrm{V} .
$$
En este ejemplo, el signo menos indica que la fem autoinducida actúa en sentido opuesto al de la corriente.

:::dimostrazione
Por definición de inductancia, el flujo propio es $\Phi_B = L\,i$. Aplicamos la **ley de Faraday-Neumann-Lenz** y, como $L$ es constante, lo sacamos de la derivada.
$$
\mathcal{E}_L = -\frac{d\Phi_B}{dt} = -\frac{d\,(L\,i)}{dt} = -L\,\frac{di}{dt} .
$$
:::
::::

:::osservazione{#verso-fem-autoindotta titolo="Sentido de la fem autoinducida"}
Según la ley de Lenz, la fem autoinducida se opone a la *variación* de la corriente.

- Si la corriente aumenta, $\dfrac{di}{dt} > 0$ y $\mathcal{E}_L < 0$, por lo que la fem autoinducida actúa en sentido opuesto al de la corriente y frena su aumento.
- Si la corriente disminuye, $\dfrac{di}{dt} < 0$ y $\mathcal{E}_L > 0$, por lo que la fem autoinducida actúa en el mismo sentido que la corriente y frena su disminución.
- Si la corriente es constante, la fem autoinducida es nula.

En mecánica, la masa de un cuerpo se opone a las variaciones de su velocidad. Del mismo modo, la inductancia de un circuito se opone a las variaciones de la corriente. Esta analogía permite comparar la inductancia con la masa.
:::

:::esempio{titolo="Una corriente que aumenta, se mantiene constante y disminuye"}
En una bobina con $L = 20\,\mathrm{mH}$, la corriente aumenta uniformemente de $0$ a $3{,}0\,\mathrm{A}$ durante los primeros $5{,}0\,\mathrm{ms}$, se mantiene constante durante otros $5{,}0\,\mathrm{ms}$ y luego disminuye uniformemente hasta $0$ en $10\,\mathrm{ms}$. En cada tramo, la derivada de la corriente es la pendiente del segmento de la gráfica.

- Para $0 < t < 5{,}0\,\mathrm{ms}$ se tiene $\dfrac{di}{dt} = \dfrac{3{,}0\,\mathrm{A}}{5{,}0 \cdot 10^{-3}\,\mathrm{s}} = 600\,\mathrm{A/s}$, por tanto, $\mathcal{E}_L = -0{,}020 \cdot 600\,\mathrm{V} = -12\,\mathrm{V}$.
- Para $5{,}0\,\mathrm{ms} < t < 10\,\mathrm{ms}$ la corriente es constante, por tanto, $\mathcal{E}_L = 0$.
- Para $10\,\mathrm{ms} < t < 20\,\mathrm{ms}$ se tiene $\dfrac{di}{dt} = \dfrac{-3{,}0\,\mathrm{A}}{1{,}0 \cdot 10^{-2}\,\mathrm{s}} = -300\,\mathrm{A/s}$, por tanto, $\mathcal{E}_L = -0{,}020 \cdot (-300)\,\mathrm{V} = 6{,}0\,\mathrm{V}$.

La fem es negativa mientras aumenta la corriente y positiva mientras disminuye, como predice la ley de Lenz. Su módulo es mayor en el primer tramo, donde la corriente varía más deprisa.

::grafico{f="max(0,min(0.6*x,3,3-0.3*(x-10)))+0*sqrt(x)" segmenti="5,0,5,3;10,0,10,3" xmin=-3 xmax=24 ymin=-1 ymax=4 nomi="t,i" legenda=0 titolo="Corriente en la bobina en amperios, con el tiempo en milisegundos. La fem autoinducida vale $-12\,\mathrm{V}$ en el tramo ascendente, $0$ en el horizontal y $6{,}0\,\mathrm{V}$ en el descendente"}

:::

:::attenzione
La fem autoinducida depende de la rapidez con que varía la corriente y *no* del valor de esta. En la bobina con $L = 20\,\mathrm{mH}$ del ejemplo, justo después del instante inicial, la corriente es casi nula y la fem vale $-12\,\mathrm{V}$, mientras que entre $5{,}0\,\mathrm{ms}$ y $10\,\mathrm{ms}$ la corriente vale $3{,}0\,\mathrm{A}$ y la fem es nula.
:::

## Inductancia de un solenoide

:::richiamo{titolo="Campo magnético de un solenoide"}
En el interior de un solenoide con núcleo de aire de longitud $\ell$, con $N$ espiras, recorrido por una corriente $i$ y de longitud mucho mayor que el radio de las espiras, el campo magnético es uniforme, paralelo al eje y de módulo $B = \mu_0\,\dfrac{N}{\ell}\,i$. En el exterior, el campo es despreciable.
:::

::::teorema{#induttanza-solenoide titolo="Inductancia de un solenoide"}
Un solenoide con núcleo de aire de longitud $\ell$ consta de $N$ espiras de área $S$. Su longitud es mucho mayor que el radio de las espiras. Su inductancia es
$$
L = \frac{\mu_0 N^2 S}{\ell} .
$$
La inductancia solo depende de la geometría del solenoide y es proporcional al *cuadrado* del número de espiras. En un solenoide de longitud $25\,\mathrm{cm}$, con $500$ espiras de radio $1{,}0\,\mathrm{cm}$, el área de una espira es $S = \pi \cdot (0{,}010\,\mathrm{m})^2 = 3{,}14 \cdot 10^{-4}\,\mathrm{m^2}$ y
$$
L = \frac{4\pi \cdot 10^{-7} \cdot 500^2 \cdot 3{,}14 \cdot 10^{-4}}{0{,}25}\,\mathrm{H} = 3{,}95 \cdot 10^{-4}\,\mathrm{H} \approx 0{,}39\,\mathrm{mH} .
$$

::grafico{assi=0 linee="0,1.2 6,1.2;0,-1.2 6,-1.2" vettori="0.6,0.5,2.2,0.5,B;0.6,-0.5,2.2,-0.5;3.4,0.5,5.0,0.5;3.4,-0.5,5.0,-0.5" etichette="0.25,1.2,⊙;0.75,1.2,⊙;1.25,1.2,⊙;1.75,1.2,⊙;2.25,1.2,⊙;2.75,1.2,⊙;3.25,1.2,⊙;3.75,1.2,⊙;4.25,1.2,⊙;4.75,1.2,⊙;5.25,1.2,⊙;5.75,1.2,⊙;0.25,-1.2,⊗;0.75,-1.2,⊗;1.25,-1.2,⊗;1.75,-1.2,⊗;2.25,-1.2,⊗;2.75,-1.2,⊗;3.25,-1.2,⊗;3.75,-1.2,⊗;4.25,-1.2,⊗;4.75,-1.2,⊗;5.25,-1.2,⊗;5.75,-1.2,⊗;3,-2.05,ℓ" segmenti="0,-1.75,6,-1.75;0,-1.6,0,-1.9;6,-1.6,6,-1.9" unicolore=1 xmin=-0.5 xmax=6.5 ymin=-2.4 ymax=1.9 uguale=1 titolo="Sección de un solenoide. La corriente sale del plano del papel por la parte superior de las espiras ($\odot$) y entra por la parte inferior ($\otimes$). En el interior, el campo $\vec{B}$ es uniforme y paralelo al eje y atraviesa las $N$ espiras"}

:::dimostrazione
La idea es calcular el flujo propio y dividirlo entre la corriente. Sea $i$ la corriente que circula por el solenoide. Según la expresión del campo de un solenoide, el campo interior es uniforme y vale $B = \mu_0\,\dfrac{N}{\ell}\,i$. El campo es perpendicular al plano de cada espira, por lo que el flujo a través de una espira es el producto $B S$. Como hay $N$ espiras, el flujo concatenado con todo el solenoide es $N$ veces el flujo a través de una espira.
$$
\Phi_B = N B S = N \cdot \mu_0\,\frac{N}{\ell}\,i \cdot S = \frac{\mu_0 N^2 S}{\ell}\,i .
$$
Por definición de inductancia se obtiene
$$
L = \frac{\Phi_B}{i} = \frac{\mu_0 N^2 S}{\ell} .
$$
El número $N$ aparece dos veces, una porque el campo es proporcional a $N$ y otra porque se suma el flujo de $N$ espiras. De ahí procede el factor $N^2$.
:::
::::

:::osservazione{#nucleo-ferromagnetico titolo="Solenoide con núcleo de hierro"}
Si se introduce en el solenoide un núcleo de material ferromagnético de permeabilidad magnética relativa $\mu_r$, el campo interior se hace $\mu_r$ veces más intenso, como se vio en el tema sobre las fuentes del campo magnético y el teorema de Ampère. El flujo propio aumenta en el mismo factor y, por tanto, también lo hace la inductancia.
$$
L = \frac{\mu_r \mu_0 N^2 S}{\ell} .
$$
Con un núcleo de $\mu_r = 200$, la inductancia del solenoide de $500$ espiras pasa de $0{,}39\,\mathrm{mH}$ a unos $79\,\mathrm{mH}$. El núcleo permite obtener inductancias grandes con pocas espiras. En los materiales ferromagnéticos, $\mu_r$ depende del campo, de modo que la fórmula solo proporciona una estimación de la inductancia.
:::

## El inductor y el circuito RL

:::definizione{#induttore titolo="Inductor"}
Un **inductor** es un componente de un circuito, por lo general una bobina, diseñado para que su inductancia sea apreciable. En los esquemas se representa mediante una línea en espiral. Un inductor es *ideal* si su resistencia es nula. Una bobina real de inductancia $L$ y resistencia $R_b$ se representa mediante un inductor ideal $L$ en serie con un resistor $R_b$. Con este modelo se pueden estudiar también las bobinas reales mediante las leyes de los circuitos. Los cables de conexión y los resistores tienen una inductancia mucho menor que la de una bobina y en los problemas se considera nula. Por ejemplo, una bobina con $L = 50\,\mathrm{mH}$, fabricada con un hilo de resistencia $4{,}0\,\mathrm{\Omega}$, equivale a un inductor ideal de $50\,\mathrm{mH}$ en serie con un resistor de $4{,}0\,\mathrm{\Omega}$.
:::

:::osservazione{#equazione-circuito-rl titolo="Ecuación del circuito RL"}
Un **circuito RL** consta de un generador ideal de fem $\mathcal{E}$ constante, un resistor $R$ y un inductor ideal $L$ conectados en serie, con un interruptor. Si la bobina tiene resistencia propia, $R$ es la suma de las resistencias del circuito. Cuando varía la corriente, actúan en el circuito dos fem, la del generador y la fem autoinducida $-L\,\dfrac{di}{dt}$. Por la ley de las mallas, la suma de las fem es igual a la caída de tensión $R\,i$ en el resistor, de modo que
$$
\mathcal{E} - L\,\frac{di}{dt} = R\,i .
$$
Esta es la **ecuación del circuito RL**. La incógnita es la función $i(t)$ y en la ecuación aparece su derivada, por lo que se trata de una ecuación diferencial. Escrita en la forma $\mathcal{E} = R\,i + L\,\dfrac{di}{dt}$, indica que la tensión del generador es la suma de la tensión $R\,i$ entre los bornes del resistor y la tensión $L\,\dfrac{di}{dt}$ entre los bornes del inductor. Por ejemplo, con $\mathcal{E} = 6{,}0\,\mathrm{V}$ y $R = 2{,}0\,\mathrm{\Omega}$, en el instante en que la corriente vale $1{,}0\,\mathrm{A}$, la tensión entre los bornes del resistor es $2{,}0\,\mathrm{V}$ y, por tanto, entre los del inductor es $4{,}0\,\mathrm{V}$.

::grafico{assi=0 curve="5+0.35*abs(sin(t)),2.1-0.3*t/pi,0,12.566" linee="0,0 0,1.4;-0.22,1.4 0.22,1.4;-0.45,1.6 0.45,1.6;0,1.6 0,3 1.0,3;1.0,3 1.6,3.35;1.7,3 2.1,3 2.2,3.2 2.4,2.8 2.6,3.2 2.8,2.8 3.0,3.2 3.2,2.8 3.3,3 5,3 5,2.1;5,0.9 5,0 0,0" punti="1.0,3,pieno;1.7,3,pieno" vettori="3.2,-0.35,1.8,-0.35,i" etichette="0.75,1.5,ℰ;-0.7,1.8,+;-0.7,1.2,−;2.7,3.6,R;5.8,1.5,L;1.3,3.75,T" xmin=-1.2 xmax=6.6 ymin=-0.8 ymax=4.1 uguale=1 titolo="Circuito RL con un generador $\mathcal{E}$, un interruptor $T$, un resistor $R$ y un inductor $L$ en serie. Al cerrar el interruptor, la corriente circula en sentido horario"}

:::

:::richiamo{titolo="Problema de Cauchy para una ecuación lineal de coeficientes constantes"}
Sean $a \neq 0$, $b$ y $y_0$ números reales. El problema de Cauchy
$$
\begin{cases}
y'(t) + a\,y(t) = b \\
y(0) = y_0
\end{cases}
$$
tiene una única solución, que es $y(t) = \dfrac{b}{a} + \left( y_0 - \dfrac{b}{a} \right) e^{-a t}$. Véase el tema de ecuaciones diferenciales de Matemáticas de 5.º curso.
:::

## Cierre del circuito RL

::::teorema{#chiusura-rl titolo="Corriente al cerrar un circuito RL"}
En un circuito RL se cierra el interruptor en el instante $t = 0$, cuando la corriente es nula. Entonces, para $t \geq 0$, la corriente es
$$
i(t) = \frac{\mathcal{E}}{R} \left( 1 - e^{-\frac{t}{\tau}} \right) ,
\qquad
\tau = \frac{L}{R} .
$$
La magnitud $\tau$ se llama **constante de tiempo** del circuito. La corriente parte de $0$ y aumenta acercándose al valor de régimen permanente $I = \dfrac{\mathcal{E}}{R}$, que es la corriente del circuito sin inductor. Por ejemplo, con $\mathcal{E} = 6{,}0\,\mathrm{V}$, $R = 2{,}0\,\mathrm{\Omega}$ y $L = 4{,}0\,\mathrm{mH}$ se tiene
$$
\tau = \frac{4{,}0 \cdot 10^{-3}\,\mathrm{H}}{2{,}0\,\mathrm{\Omega}} = 2{,}0 \cdot 10^{-3}\,\mathrm{s} ,
\qquad
I = \frac{6{,}0\,\mathrm{V}}{2{,}0\,\mathrm{\Omega}} = 3{,}0\,\mathrm{A} ,
$$
y en el instante $t = \tau = 2{,}0\,\mathrm{ms}$ la corriente vale $3{,}0 \cdot \left( 1 - e^{-1} \right)\,\mathrm{A} = 1{,}9\,\mathrm{A}$.

::grafico{f="3*(1-exp(-x/2))+0*sqrt(x)" asintoti="y=3" segmenti="0,0,2,3;2,0,2,1.896" punti="2,1.896,pieno" xmin=-2 xmax=12 ymin=-1 ymax=4 nomi="t,i" legenda="i = 3{,}0 \left( 1 - e^{-\frac{t}{2{,}0}} \right)" titolo="Corriente al cerrar el circuito para $\tau = 2{,}0\,\mathrm{ms}$ y $I = 3{,}0\,\mathrm{A}$, con el tiempo en milisegundos. La tangente en el origen corta la recta $i = 3{,}0\,\mathrm{A}$ en el instante $t = \tau$, cuando la corriente vale $1{,}9\,\mathrm{A}$"}

:::dimostrazione
La idea es comprobar por sustitución que la función $i(t)$ satisface la ecuación del circuito y la condición inicial, y aplicar después la unicidad de la solución del problema de Cauchy. Al dividir entre $L$ la ecuación del circuito RL, $\mathcal{E} - L\,\dfrac{di}{dt} = R\,i$, se obtiene el problema
$$
\frac{di}{dt} + \frac{R}{L}\,i = \frac{\mathcal{E}}{L} , \qquad i(0) = 0 .
$$
La función que debemos comprobar se escribe $i(t) = \dfrac{\mathcal{E}}{R} - \dfrac{\mathcal{E}}{R}\,e^{-\frac{t}{\tau}}$. Por la regla de la cadena y dado que $\dfrac{1}{\tau} = \dfrac{R}{L}$, su derivada es
$$
\frac{di}{dt} = -\frac{\mathcal{E}}{R} \cdot \left( -\frac{1}{\tau} \right) e^{-\frac{t}{\tau}} = \frac{\mathcal{E}}{R} \cdot \frac{R}{L}\,e^{-\frac{t}{\tau}} = \frac{\mathcal{E}}{L}\,e^{-\frac{t}{\tau}} .
$$
Sustituimos $i(t)$ y su derivada en el primer miembro de la ecuación.
$$
\begin{aligned}
\frac{di}{dt} + \frac{R}{L}\,i
&= \frac{\mathcal{E}}{L}\,e^{-\frac{t}{\tau}} + \frac{R}{L} \cdot \frac{\mathcal{E}}{R} \left( 1 - e^{-\frac{t}{\tau}} \right) \\[6pt]
&= \frac{\mathcal{E}}{L}\,e^{-\frac{t}{\tau}} + \frac{\mathcal{E}}{L} - \frac{\mathcal{E}}{L}\,e^{-\frac{t}{\tau}} \\[6pt]
&= \frac{\mathcal{E}}{L} .
\end{aligned}
$$
Por tanto, la función satisface la ecuación. Además, $i(0) = \dfrac{\mathcal{E}}{R} \left( 1 - e^{0} \right) = 0$, de modo que satisface también la condición inicial. La ecuación es lineal de coeficientes constantes, con $a = \dfrac{R}{L} \neq 0$ y $b = \dfrac{\mathcal{E}}{L}$, y por la unicidad de la solución del **problema de Cauchy** solo tiene una solución con $i(0) = 0$. Así pues, la corriente en el circuito es precisamente $i(t)$. La misma función se obtiene de la fórmula de resolución del problema de Cauchy con $\dfrac{b}{a} = \dfrac{\mathcal{E}}{R}$ y $y_0 = 0$.
:::
::::

:::osservazione{#costante-di-tempo titolo="Significado de la constante de tiempo"}
La constante de tiempo se mide en segundos, ya que $1\,\mathrm{H} = 1\,\mathrm{V \cdot s/A}$ y $1\,\mathrm{\Omega} = 1\,\mathrm{V/A}$, de modo que $1\,\mathrm{H/\Omega} = 1\,\mathrm{s}$. A partir de ella se deducen tres propiedades de la corriente al cerrar el circuito.

- En el instante $t = 0$, la corriente es nula, por lo que $R\,i = 0$ y la ecuación del circuito da $L\,\dfrac{di}{dt} = \mathcal{E}$. La corriente comienza a aumentar a un ritmo de $\dfrac{\mathcal{E}}{L}$ y toda la fem del generador aparece entre los bornes del inductor.
- Si la corriente aumentara siempre al ritmo inicial, alcanzaría el valor de régimen permanente en el instante $t_1$ tal que $\dfrac{\mathcal{E}}{L}\,t_1 = \dfrac{\mathcal{E}}{R}$, es decir, $t_1 = \dfrac{L}{R} = \tau$. En la gráfica, la tangente en el origen corta por tanto la recta $i = \dfrac{\mathcal{E}}{R}$ en el punto de abscisa $\tau$.
- Transcurrido un tiempo $\tau$, la corriente alcanza el $63\,\%$ del valor de régimen permanente, ya que $1 - e^{-1} \approx 0{,}63$. Al cabo de $5\tau$, supera el $99\,\%$, puesto que $1 - e^{-5} \approx 0{,}993$. Por eso se considera que el circuito está en régimen permanente una vez transcurridas varias constantes de tiempo.

En el circuito con $\mathcal{E} = 6{,}0\,\mathrm{V}$ y $L = 4{,}0\,\mathrm{mH}$, la corriente empieza a aumentar a un ritmo de $\dfrac{6{,}0\,\mathrm{V}}{4{,}0 \cdot 10^{-3}\,\mathrm{H}} = 1{,}5 \cdot 10^3\,\mathrm{A/s}$ y, al cabo de $5\tau = 10\,\mathrm{ms}$, difiere del valor de régimen permanente en menos del $1\,\%$.
:::

:::esempio{titolo="Tensiones entre los bornes del resistor y del inductor"}
Al cerrar el circuito, la tensión entre los bornes del resistor es $V_R = R\,i = \mathcal{E} \left( 1 - e^{-\frac{t}{\tau}} \right)$. La tensión entre los bornes del inductor es $V_L = L\,\dfrac{di}{dt}$ y, como $\dfrac{di}{dt} = \dfrac{\mathcal{E}}{L}\,e^{-\frac{t}{\tau}}$, se obtiene $V_L = \mathcal{E}\,e^{-\frac{t}{\tau}}$. La suma de las dos tensiones es $\mathcal{E}$ en todo instante, como predice la ecuación del circuito. Al principio, toda la tensión aparece entre los bornes del inductor y, en régimen permanente, entre los del resistor. Las dos tensiones son iguales cuando $e^{-\frac{t}{\tau}} = \dfrac{1}{2}$, es decir, en el instante $t = \tau \ln 2$. Con $\tau = 2{,}0\,\mathrm{ms}$, esto sucede al cabo de $1{,}4\,\mathrm{ms}$.
:::

## Apertura del circuito RL

::::teorema{#apertura-rl titolo="Corriente al abrir un circuito RL"}
Por un circuito RL en régimen permanente circula una corriente $I_0$. En el instante $t = 0$, un conmutador desconecta el generador y cierra el circuito del inductor a través del resistor $R$. Entonces, para $t \geq 0$, la corriente es
$$
i(t) = I_0\,e^{-\frac{t}{\tau}} , \qquad \tau = \frac{L}{R} .
$$
La corriente no se anula de golpe, ya que la fem autoinducida se opone a su disminución. Transcurrido un tiempo $\tau$, la corriente se ha reducido al $37\,\%$ del valor inicial, pues $e^{-1} \approx 0{,}37$. El tiempo que tarda en reducirse a la mitad es $\tau \ln 2$. En el circuito con $I_0 = 3{,}0\,\mathrm{A}$, $R = 2{,}0\,\mathrm{\Omega}$ y $L = 4{,}0\,\mathrm{mH}$, la corriente se reduce a la mitad en $2{,}0 \cdot 0{,}693\,\mathrm{ms} = 1{,}4\,\mathrm{ms}$ y, al cabo de $4{,}0\,\mathrm{ms}$, es decir, después de $2\tau$, vale
$$
i = 3{,}0 \cdot e^{-2}\,\mathrm{A} = 0{,}41\,\mathrm{A} .
$$

::grafico{f="3*exp(-x/2)+0*sqrt(x)" segmenti="0,3,2,0;2,0,2,1.104;4,0,4,0.406" punti="2,1.104,pieno;4,0.406,pieno" xmin=-2 xmax=12 ymin=-1 ymax=4 nomi="t,i" legenda="i = 3{,}0\,e^{-\frac{t}{2{,}0}}" titolo="Corriente al abrir el circuito para $I_0 = 3{,}0\,\mathrm{A}$ y $\tau = 2{,}0\,\mathrm{ms}$, con el tiempo en milisegundos. La tangente en el instante inicial corta el eje del tiempo en $t = \tau$, cuando la corriente vale $1{,}1\,\mathrm{A}$. En $t = 2\tau$ vale $0{,}41\,\mathrm{A}$"}

:::dimostrazione
Tras la apertura, en la malla formada por el inductor y el resistor, la única fem es la autoinducida. Por tanto, de la ley de las mallas se deduce que
$$
-L\,\frac{di}{dt} = R\,i
\quad\Longrightarrow\quad
\frac{di}{dt} + \frac{R}{L}\,i = 0 .
$$
La condición inicial es $i(0) = I_0$, pues un salto de la corriente haría infinita la derivada $\dfrac{di}{dt}$ y, por tanto, también la fem autoinducida. La derivada de la función $i(t) = I_0\,e^{-\frac{t}{\tau}}$ es $\dfrac{di}{dt} = -\dfrac{I_0}{\tau}\,e^{-\frac{t}{\tau}} = -\dfrac{R}{L}\,I_0\,e^{-\frac{t}{\tau}}$. Al sustituir en la ecuación se obtiene
$$
\frac{di}{dt} + \frac{R}{L}\,i = -\frac{R}{L}\,I_0\,e^{-\frac{t}{\tau}} + \frac{R}{L}\,I_0\,e^{-\frac{t}{\tau}} = 0 ,
$$
y además $i(0) = I_0\,e^{0} = I_0$. Por la unicidad de la solución del **problema de Cauchy**, con $a = \dfrac{R}{L}$ y $b = 0$, la corriente es $i(t) = I_0\,e^{-\frac{t}{\tau}}$.
:::
::::

:::osservazione{#extratensione titolo="Sobretensión de apertura"}
En el instante de la apertura, la corriente en el inductor todavía vale $I_0$ y circula por el resistor a través del cual se cierra el circuito del inductor. Si la resistencia de este resistor es $R'$, entre sus bornes aparece una tensión $R' I_0$, que puede ser mucho mayor que la fem del generador. En el circuito con $L = 4{,}0\,\mathrm{mH}$ y $I_0 = 3{,}0\,\mathrm{A}$, alimentado con $6{,}0\,\mathrm{V}$, si al abrir el interruptor se cierra el circuito del inductor a través de un resistor de $200\,\mathrm{\Omega}$, la tensión inicial entre sus bornes es
$$
R' I_0 = 200 \cdot 3{,}0\,\mathrm{V} = 600\,\mathrm{V} ,
$$
cien veces la fem del generador, y la nueva constante de tiempo es $\dfrac{L}{R'} = 2{,}0 \cdot 10^{-5}\,\mathrm{s}$. Esta tensión se llama **sobretensión de apertura**. Cuando se interrumpe un circuito con un inductor sin dejar un camino para la corriente, la resistencia entre los contactos que se separan es muy grande. La tensión generada puede hacer que el aire entre los contactos se vuelva conductor y se observa una chispa.
:::

## Energía almacenada en un inductor

::::teorema{#energia-induttore titolo="Energía almacenada en un inductor"}
Un inductor de inductancia $L$ por el que circula una corriente $I$ almacena una energía
$$
U = \frac{1}{2} L I^2 .
$$
La energía es igual al trabajo, representado por $W$ porque $L$ es la inductancia, que realiza el generador contra la fem autoinducida para que la corriente pase de $0$ a $I$. Cuando la corriente vuelve a cero, el inductor devuelve esta energía al circuito. Para el inductor con $L = 4{,}0\,\mathrm{mH}$ por el que circula una corriente de $3{,}0\,\mathrm{A}$ se tiene
$$
U = \frac{1}{2} \cdot 4{,}0 \cdot 10^{-3} \cdot 3{,}0^2\,\mathrm{J} = 1{,}8 \cdot 10^{-2}\,\mathrm{J} = 18\,\mathrm{mJ} .
$$

::grafico{f="4*x+0*sqrt(x)" area="4*x;0;0;3" punti="3,12,pieno" segmenti="3,0,3,12;0,12,3,12" etichette="2.1,4,U" xmin=-1 xmax=5 ymin=-2 ymax=18 nomi="i,Φ" legenda="\Phi_B = 4{,}0\,i" titolo="Flujo propio $\Phi_B = L\,i$ en miliwebers en función de la corriente en amperios, para $L = 4{,}0\,\mathrm{mH}$. El área del triángulo hasta $I = 3{,}0\,\mathrm{A}$ es $\dfrac{1}{2} \cdot 3{,}0 \cdot 12\,\mathrm{mJ} = 18\,\mathrm{mJ}$, es decir, $\dfrac{1}{2} L I^2$"}

:::dimostrazione
La idea es sumar los trabajos que realiza el generador contra la fem autoinducida en muchos intervalos de tiempo pequeños. Consideremos un intervalo $\Delta t$ en el que la corriente vale aproximadamente $i$ y aumenta en $\Delta i$. En ese intervalo circula por el circuito una carga $\Delta q = i\,\Delta t$ y el módulo de la fem autoinducida es $L\,\dfrac{\Delta i}{\Delta t}$. El trabajo que se realiza contra una fem para desplazar una carga es el producto de la fem por la carga, de modo que
$$
\Delta W = L\,\frac{\Delta i}{\Delta t} \cdot i\,\Delta t = L\,i\,\Delta i .
$$
En la gráfica de la función $L\,i$, con $i$ en el eje de abscisas, el producto $L\,i\,\Delta i$ es el área de un rectángulo estrecho de base $\Delta i$ y altura $L\,i$. Sumamos las contribuciones mientras la corriente pasa de $0$ a $I$ y hacemos que los intervalos tiendan a cero. La suma se convierte entonces en el área bajo la gráfica, es decir, en la integral definida
$$
W = \int_0^I L\,i\,di = L \left[ \frac{i^2}{2} \right]_0^I = \frac{1}{2} L I^2 .
$$
El área es la del triángulo de base $I$ y altura $L I$. El generador suministra también la energía que se transforma en calor en el resistor por efecto Joule y se disipa en el entorno. En cambio, el trabajo realizado contra la fem autoinducida queda almacenado en el inductor, por lo que $U = W = \dfrac{1}{2} L I^2$.
:::
::::

:::osservazione{#bilancio-energetico-rl titolo="Balance energético del circuito RL"}
Al multiplicar por $i$ los dos miembros de la ecuación del circuito, $\mathcal{E} = R\,i + L\,\dfrac{di}{dt}$, se obtiene
$$
\mathcal{E}\,i = R\,i^2 + L\,i\,\frac{di}{dt} .
$$
El primer miembro es la potencia suministrada por el generador. El término $R\,i^2$ es la potencia disipada en el resistor por efecto Joule. Por la regla de la cadena, el término $L\,i\,\dfrac{di}{dt}$ es la derivada de $\dfrac{1}{2} L i^2$ y, por tanto, representa la rapidez con que aumenta la energía del inductor. Al cerrar el circuito, parte de la energía suministrada por el generador se transforma en calor y parte se acumula en el inductor. En régimen permanente, $\dfrac{di}{dt} = 0$ y toda la potencia se disipa en el resistor.

Al abrir el circuito, la energía del inductor se transforma en calor en el resistor. Con $i(t) = I_0\,e^{-\frac{t}{\tau}}$, la energía disipada viene dada por la integral impropia
$$
\int_0^{+\infty} R\,I_0^2\,e^{-\frac{2t}{\tau}}\,dt = R\,I_0^2 \left[ -\frac{\tau}{2}\,e^{-\frac{2t}{\tau}} \right]_0^{+\infty} = R\,I_0^2\,\frac{\tau}{2} = \frac{1}{2} L I_0^2 ,
$$
donde en el último paso se ha utilizado $R\,\tau = L$. Para $L = 4{,}0\,\mathrm{mH}$ y $I_0 = 3{,}0\,\mathrm{A}$, el resistor disipa $18\,\mathrm{mJ}$, exactamente la energía que estaba almacenada en el inductor.
:::

## Densidad de energía del campo magnético

::::teorema{#densita-energia-magnetica titolo="Densidad de energía del campo magnético"}
En una región del vacío o del aire en la que el campo magnético tiene módulo $B$, la energía por unidad de volumen es
$$
u_B = \frac{B^2}{2\mu_0} .
$$
La energía de un inductor se encuentra, por tanto, en el campo magnético generado por la corriente. La fórmula se deduce para el solenoide y se admite su validez para cualquier campo magnético. Si el campo es uniforme en un volumen $V$, la energía contenida en él es $u_B\,V$. La unidad de medida es correcta, ya que $\mathrm{T^2/(T \cdot m/A)} = \mathrm{T \cdot A/m}$ y $1\,\mathrm{T} = 1\,\mathrm{N/(A \cdot m)}$, con lo que se obtiene $\mathrm{N/m^2} = \mathrm{J/m^3}$. Por ejemplo, un campo de $0{,}50\,\mathrm{T}$ tiene una densidad de energía
$$
u_B = \frac{0{,}50^2}{2 \cdot 4\pi \cdot 10^{-7}}\,\mathrm{J/m^3} = 9{,}9 \cdot 10^4\,\mathrm{J/m^3} ,
$$
y en un centímetro cúbico, es decir, $1{,}0 \cdot 10^{-6}\,\mathrm{m^3}$, se almacena una energía $9{,}9 \cdot 10^{-2}\,\mathrm{J}$.

:::dimostrazione
Consideremos un solenoide de longitud $\ell$ con $N$ espiras de área $S$, por el que circula una corriente $I$. Por los teoremas de la **inductancia de un solenoide** y de la **energía almacenada en un inductor** se tiene
$$
U = \frac{1}{2} L I^2 = \frac{1}{2} \cdot \frac{\mu_0 N^2 S}{\ell} \cdot I^2 .
$$
El campo interior es $B = \mu_0\,\dfrac{N}{\ell}\,I$, por lo que $N I = \dfrac{B \ell}{\mu_0}$ y $N^2 I^2 = \dfrac{B^2 \ell^2}{\mu_0^2}$. Al sustituir $N^2 I^2$ se obtiene
$$
U = \frac{1}{2} \cdot \frac{\mu_0 S}{\ell} \cdot \frac{B^2 \ell^2}{\mu_0^2} = \frac{B^2}{2\mu_0}\,S \ell .
$$
El campo es uniforme en el interior del solenoide, cuyo volumen es $S \ell$, y despreciable en el exterior. Por tanto, la energía se distribuye uniformemente en el volumen $S \ell$ y la energía por unidad de volumen es $u_B = \dfrac{U}{S \ell} = \dfrac{B^2}{2\mu_0}$.
:::
::::

:::esempio{titolo="Energía en el solenoide de 500 espiras"}
Por el solenoide de longitud $25\,\mathrm{cm}$, con $500$ espiras de radio $1{,}0\,\mathrm{cm}$ e inductancia $3{,}95 \cdot 10^{-4}\,\mathrm{H}$, circula una corriente $I = 4{,}0\,\mathrm{A}$. El campo interior y la densidad de energía son
$$
B = 4\pi \cdot 10^{-7} \cdot \frac{500}{0{,}25} \cdot 4{,}0\,\mathrm{T} = 1{,}0 \cdot 10^{-2}\,\mathrm{T} ,
\qquad
u_B = \frac{\left( 1{,}0 \cdot 10^{-2} \right)^2}{2 \cdot 4\pi \cdot 10^{-7}}\,\mathrm{J/m^3} = 40\,\mathrm{J/m^3} .
$$
El volumen interior es $S \ell = 3{,}14 \cdot 10^{-4} \cdot 0{,}25\,\mathrm{m^3} = 7{,}9 \cdot 10^{-5}\,\mathrm{m^3}$, de modo que la energía es $U = 40 \cdot 7{,}9 \cdot 10^{-5}\,\mathrm{J} = 3{,}2 \cdot 10^{-3}\,\mathrm{J}$. Con la inductancia se obtiene el mismo valor, $U = \dfrac{1}{2} \cdot 3{,}95 \cdot 10^{-4} \cdot 4{,}0^2\,\mathrm{J} = 3{,}2 \cdot 10^{-3}\,\mathrm{J}$.
:::

:::osservazione{#confronto-energia-elettrica titolo="Comparación con la energía del campo eléctrico"}
Al estudiar el condensador vimos que la densidad de energía del campo eléctrico es $u_E = \dfrac{1}{2} \varepsilon_0 E^2$. En un campo eléctrico de $1{,}0 \cdot 10^6\,\mathrm{V/m}$, inferior al valor aproximado de $3 \cdot 10^6\,\mathrm{V/m}$ a partir del cual el aire se vuelve conductor, la densidad de energía es
$$
u_E = \frac{1}{2} \cdot 8{,}85 \cdot 10^{-12} \cdot \left( 1{,}0 \cdot 10^6 \right)^2\,\mathrm{J/m^3} = 4{,}4\,\mathrm{J/m^3} ,
$$
mientras que un campo magnético de $0{,}50\,\mathrm{T}$, que se puede obtener con un electroimán de laboratorio, tiene una densidad de energía $9{,}9 \cdot 10^4\,\mathrm{J/m^3}$. Las dos densidades permiten calcular la energía que transporta una onda electromagnética, como se verá en el tema de las ecuaciones de Maxwell y las ondas electromagnéticas.
:::

## Inducción mutua

:::definizione{#mutua-induttanza titolo="Inductancia mutua"}
Dos circuitos fijos están próximos entre sí y por el primero circula una corriente $i_1$. El campo magnético generado por $i_1$ atraviesa también el segundo circuito y el flujo $\Phi_{21}$ de este campo concatenado con el segundo circuito es proporcional a $i_1$. La constante de proporcionalidad es la **inductancia mutua** $M$ de los dos circuitos.
$$
\Phi_{21} = M\,i_1 .
$$
Si $i_1$ varía, según la ley de Faraday-Neumann-Lenz, en el segundo circuito se genera la fem
$$
\mathcal{E}_2 = -M\,\frac{di_1}{dt} .
$$
Este fenómeno se llama **inducción mutua**. La inductancia mutua se mide en henrios y depende de la forma y la posición de ambos circuitos. Además, se cumple la propiedad de *reciprocidad*, que admitimos sin demostración. Según esta propiedad, si por el segundo circuito circula una corriente $i_2$, el flujo concatenado con el primero es $M\,i_2$, con la misma constante $M$. Por ejemplo, si $M = 2{,}0\,\mathrm{mH}$ y la corriente del primer circuito aumenta uniformemente en $50\,\mathrm{A}$ por segundo, en el segundo circuito se genera una fem de módulo $2{,}0 \cdot 10^{-3} \cdot 50\,\mathrm{V} = 0{,}10\,\mathrm{V}$.
:::

::::teorema{#mutua-induttanza-solenoidi titolo="Inductancia mutua de dos solenoides coaxiales"}
Un solenoide con núcleo de aire de longitud $\ell_1$, con $N_1$ espiras y de longitud mucho mayor que el radio, contiene en su interior, lejos de los extremos, una bobina coaxial de $N_2$ espiras de área $S_2$. Su inductancia mutua es
$$
M = \frac{\mu_0 N_1 N_2 S_2}{\ell_1} .
$$
Por ejemplo, con $2000$ espiras por metro en el solenoide exterior, es decir, $\dfrac{N_1}{\ell_1} = 2000\,\mathrm{m^{-1}}$, y una bobina interior de $100$ espiras de radio $1{,}5\,\mathrm{cm}$, se tiene
$$
M = 4\pi \cdot 10^{-7} \cdot 2000 \cdot 100 \cdot \pi \cdot 0{,}015^2\,\mathrm{H} = 1{,}8 \cdot 10^{-4}\,\mathrm{H} .
$$
Si la corriente en el solenoide exterior aumenta en $40\,\mathrm{A}$ por segundo, en la bobina interior se genera una fem de módulo $1{,}78 \cdot 10^{-4} \cdot 40\,\mathrm{V} = 7{,}1 \cdot 10^{-3}\,\mathrm{V}$.

::grafico{assi=0 linee="0,1.4 7,1.4;0,-1.4 7,-1.4;2.5,0.6 4.5,0.6;2.5,-0.6 4.5,-0.6" vettori="0.3,0,2.1,0,B₁;4.9,0,6.7,0" etichette="0.25,1.4,⊙;0.75,1.4,⊙;1.25,1.4,⊙;1.75,1.4,⊙;2.25,1.4,⊙;2.75,1.4,⊙;3.25,1.4,⊙;3.75,1.4,⊙;4.25,1.4,⊙;4.75,1.4,⊙;5.25,1.4,⊙;5.75,1.4,⊙;6.25,1.4,⊙;6.75,1.4,⊙;0.25,-1.4,⊗;0.75,-1.4,⊗;1.25,-1.4,⊗;1.75,-1.4,⊗;2.25,-1.4,⊗;2.75,-1.4,⊗;3.25,-1.4,⊗;3.75,-1.4,⊗;4.25,-1.4,⊗;4.75,-1.4,⊗;5.25,-1.4,⊗;5.75,-1.4,⊗;6.25,-1.4,⊗;6.75,-1.4,⊗;7.4,1.4,1;3.5,0.15,2" unicolore=1 xmin=-0.5 xmax=7.9 ymin=-2 ymax=2 uguale=1 titolo="Sección de dos solenoides coaxiales. El solenoide exterior $1$, por el que circula la corriente $i_1$, genera el campo uniforme $\vec{B}_1$ que atraviesa todas las espiras de la bobina interior $2$"}

:::dimostrazione
La corriente $i_1$ del solenoide exterior genera en su interior un campo uniforme $B_1 = \mu_0\,\dfrac{N_1}{\ell_1}\,i_1$, paralelo al eje. El campo es perpendicular al plano de las espiras de la bobina interior, por lo que el flujo a través de cada espira es $B_1 S_2$ y el flujo concatenado con las $N_2$ espiras es
$$
\Phi_{21} = N_2 B_1 S_2 = \frac{\mu_0 N_1 N_2 S_2}{\ell_1}\,i_1 .
$$
Por definición de inductancia mutua se obtiene $M = \dfrac{\Phi_{21}}{i_1} = \dfrac{\mu_0 N_1 N_2 S_2}{\ell_1}$.
:::
::::

:::osservazione{#verso-mutua-induzione titolo="Sentido de la corriente inducida y transformador"}
Si la bobina interior forma parte de un circuito cerrado, el sentido de la corriente inducida se determina mediante la ley de Lenz. Cuando aumenta la corriente del solenoide exterior, aumenta el flujo a través de la bobina, de modo que la corriente inducida circula en sentido opuesto a $i_1$ y su campo se opone al aumento. Cuando $i_1$ disminuye, la corriente inducida circula en el mismo sentido que $i_1$.

Si las dos bobinas están enrolladas sobre el mismo tubo y las espiras tienen la misma área, el mismo flujo atraviesa cada espira. La fem autoinducida en la primera bobina y la fem inducida en la segunda son entonces proporcionales al número de espiras de cada una, $\dfrac{\mathcal{E}_2}{\mathcal{E}_1} = \dfrac{N_2}{N_1}$. En este principio se basa el funcionamiento del transformador, que se estudia en el tema de la corriente alterna y el transformador.
:::
