---
titolo: Oscilaciones eléctricas y circuitos de corriente alterna
sommario: Cómo oscila la carga en un circuito LC y cómo se amortiguan las oscilaciones en un circuito RLC, cómo responden las resistencias, los condensadores y los inductores a una tensión sinusoidal, cómo se obtienen la corriente y el desfase a partir de los fasores y la impedancia, qué son la resonancia y el factor de potencia y cómo modifica un transformador la tensión alterna.
---

## Circuito LC y oscilaciones eléctricas

Se supone que los circuitos se encuentran en régimen cuasiestacionario, es decir, que en cada instante la corriente tiene el mismo valor en todos los puntos de una rama. Esta hipótesis se cumple cuando el tiempo que tarda una señal electromagnética en recorrer el circuito es despreciable frente al periodo de las magnitudes que varían. Los hilos tienen una resistencia despreciable, salvo donde se indica una resistencia.

:::richiamo{titolo="Condensador e inductor"}
Un condensador de capacidad $C$ con carga $q$ en la placa positiva tiene entre sus extremos una tensión $\dfrac{q}{C}$ y almacena una energía $\dfrac{q^2}{2C}$. En un inductor de inductancia $L$ por el que circula la corriente $i(t)$, la f.e.m. autoinducida es $-L\,\dfrac{di}{dt}$, por lo que la caída de potencial entre los extremos del inductor en el sentido de la corriente es $L\,\dfrac{di}{dt}$. La energía almacenada es $\dfrac{1}{2} L i^2$. Véanse los temas de los conductores, los condensadores y los dieléctricos y de la inducción electromagnética.
:::

:::richiamo{titolo="Ecuación del movimiento armónico"}
La ecuación diferencial lineal de segundo orden $\ddot{x} + \omega^2 x = 0$, con $\omega > 0$, tiene por solución general $x(t) = A\cos(\omega t + \varphi)$, con $A$ y $\varphi$ constantes determinadas por las condiciones iniciales. Véanse el tema de las ecuaciones diferenciales de Cálculo I y el de las oscilaciones y el movimiento armónico de Física I.
:::

::::teorema{#circuito-lc titolo="Oscilaciones del circuito LC"}
Considérese un condensador de capacidad $C$ con carga inicial $Q_0$, conectado en el instante $t = 0$ a un inductor ideal de inductancia $L$ en un circuito de resistencia despreciable. Sea $q(t)$ la carga de la placa inicialmente positiva y sea $i = \dfrac{dq}{dt}$ la corriente, cuyo sentido positivo es el que aporta carga a dicha placa. Entonces
$$
q(t) = Q_0 \cos(\omega_0 t) , \qquad i(t) = -\omega_0 Q_0 \sin(\omega_0 t) , \qquad \omega_0 = \frac{1}{\sqrt{LC}} .
$$
La carga oscila con movimiento armónico de **frecuencia angular propia** $\omega_0$, periodo $T = 2\pi\sqrt{LC}$ y frecuencia $f_0 = \dfrac{1}{2\pi\sqrt{LC}}$, y la corriente tiene amplitud $I_0 = \omega_0 Q_0$. El circuito $LC$ es el oscilador eléctrico más sencillo y se utiliza para generar señales de frecuencia fija. Con $L = 10\,\mathrm{mH}$ y $C = 1{,}0\,\mu\mathrm{F}$ se tiene $\omega_0 = \dfrac{1}{\sqrt{10^{-2} \cdot 10^{-6}}}\,\mathrm{rad/s} = 1{,}0 \cdot 10^4\,\mathrm{rad/s}$ y $f_0 \approx 1{,}6\,\mathrm{kHz}$.

::grafico{assi=0 uguale=1 linee="-0.42,1.63 0.42,1.63;-0.42,1.37 0.42,1.37;0,1.63 0,3 4,3 4,2.1;4,0.9 4.05,0.91 4.09,0.93 4.12,0.96 4.14,1 4.15,1.05 4.14,1.1 4.12,1.14 4.09,1.17 4.05,1.19 4,1.2 4,1.2 4.05,1.21 4.09,1.23 4.12,1.26 4.14,1.3 4.15,1.35 4.14,1.4 4.12,1.44 4.09,1.47 4.05,1.49 4,1.5 4,1.5 4.05,1.51 4.09,1.53 4.12,1.56 4.14,1.6 4.15,1.65 4.14,1.7 4.12,1.74 4.09,1.77 4.05,1.79 4,1.8 4,1.8 4.05,1.81 4.09,1.83 4.12,1.86 4.14,1.9 4.15,1.95 4.14,2 4.12,2.04 4.09,2.07 4.05,2.09 4,2.1;4,0.9 4,0 0,0 0,1.37" vettori="2.4,3,1.6,3,i" etichette="-0.95,1.38,C;0.6,1.75,+q;0.6,1.0,−q;4.6,1.38,L" xmin=-1.4 xmax=5.4 ymin=-0.5 ymax=3.6 titolo="Circuito $LC$. El sentido positivo de $i$ es aquel en el que la corriente aporta carga a la placa cuya carga es $q$, por lo que $i = \dfrac{dq}{dt}$"}

:::dimostrazione
Se recorre la malla en el sentido positivo de la corriente. La caída de potencial entre los extremos del inductor es $L\,\dfrac{di}{dt}$ y entre los del condensador, desde la placa de carga $q$ hasta la otra, es $\dfrac{q}{C}$. En la malla no hay generadores, por lo que, según la **ley de las mallas**, la suma de las dos caídas es nula. Con $i = \dfrac{dq}{dt}$ se obtiene
$$
L\,\frac{d^2 q}{dt^2} + \frac{q}{C} = 0
\quad\Longrightarrow\quad
\frac{d^2 q}{dt^2} + \omega_0^2\, q = 0 , \qquad \omega_0^2 = \frac{1}{LC} .
$$
Es la ecuación del movimiento armónico, por lo que $q(t) = A\cos(\omega_0 t + \varphi)$. En el instante inicial, la carga es $Q_0$ y la corriente es nula porque antes de cerrar el circuito no circula corriente por el inductor y la corriente en un inductor varía de forma continua. Las condiciones iniciales forman el sistema
$$
\begin{cases}
A\cos\varphi = Q_0 \\[4pt]
-\omega_0 A \sin\varphi = 0
\end{cases}
$$
que con $A > 0$ da $\varphi = 0$ y $A = Q_0$. Al derivar $q(t)$ se obtiene $i(t)$.
:::
::::

::::teorema{#energia-circuito-lc titolo="Conservación de la energía en el circuito LC"}
En el circuito $LC$, la suma de la energía eléctrica del condensador y la energía magnética del inductor es constante,
$$
U = \frac{q^2}{2C} + \frac{1}{2} L i^2 = \frac{Q_0^2}{2C} .
$$
La energía pasa del campo eléctrico del condensador al campo magnético del inductor y viceversa dos veces por periodo. Cuando el condensador está descargado, toda la energía se encuentra en el inductor y la corriente es máxima en módulo. Al igualar las dos expresiones de la energía se obtiene $\dfrac{Q_0^2}{2C} = \dfrac{1}{2} L I_0^2$, es decir, $I_0 = \dfrac{Q_0}{\sqrt{LC}} = \omega_0 Q_0$. En el circuito con $L = 10\,\mathrm{mH}$ y $C = 1{,}0\,\mu\mathrm{F}$, si se carga el condensador a $10\,\mathrm{V}$, se tiene $Q_0 = 10\,\mu\mathrm{C}$, $U = 50\,\mu\mathrm{J}$ e $I_0 = 0{,}10\,\mathrm{A}$.

::grafico{f="cos(x);-sin(x)" xmin=-0.5 xmax=13 ymin=-1.5 ymax=1.6 nomi="t," legenda="q(t);i(t)" titolo="Carga $q(t) = Q_0 \cos(\omega_0 t)$ y corriente $i(t) = -\omega_0 Q_0 \sin(\omega_0 t)$, medidas en unidades de $Q_0$ y de $\omega_0 Q_0$, con el tiempo en unidades de $\dfrac{1}{\omega_0}$. La corriente es máxima en módulo cuando el condensador está descargado"}

:::dimostrazione
Al derivar $U$ respecto al tiempo y utilizar $i = \dfrac{dq}{dt}$ se obtiene
$$
\frac{dU}{dt} = \frac{q}{C}\,\frac{dq}{dt} + L\,i\,\frac{di}{dt} = i \left( \frac{q}{C} + L\,\frac{di}{dt} \right) = 0 ,
$$
porque la expresión $\dfrac{q}{C} + L\,\dfrac{di}{dt}$ es nula por la ley de las mallas. Por tanto, $U$ es constante e igual al valor inicial $\dfrac{Q_0^2}{2C}$, calculado cuando la corriente es nula.
:::
::::

:::osservazione{#analogia-meccanica titolo="Analogía con el oscilador masa-muelle"}
La ecuación $L\ddot{q} + \dfrac{q}{C} = 0$ tiene la misma forma que la ecuación $m\ddot{x} + kx = 0$ del oscilador masa-muelle, por lo que cada resultado de uno de los sistemas se puede trasladar al otro mediante la siguiente correspondencia.

| Oscilador masa-muelle | Circuito $LC$ |
|---|---|
| posición $x$ | carga $q$ |
| velocidad $v = \dot{x}$ | corriente $i = \dot{q}$ |
| masa $m$ | inductancia $L$ |
| constante elástica $k$ | inversa de la capacidad $\dfrac{1}{C}$ |
| energía cinética $\dfrac{1}{2} m v^2$ | energía magnética $\dfrac{1}{2} L i^2$ |
| energía potencial $\dfrac{1}{2} k x^2$ | energía eléctrica $\dfrac{q^2}{2C}$ |
| coeficiente de amortiguamiento $b$ | resistencia $R$ |

Por ejemplo, la frecuencia angular $\sqrt{\dfrac{k}{m}}$ del oscilador se convierte en $\sqrt{\dfrac{1}{LC}}$. La inductancia desempeña el papel de la inercia, porque se opone a las variaciones de la corriente del mismo modo que la masa se opone a las variaciones de la velocidad. Véase el tema de las oscilaciones y el movimiento armónico de Física I.
:::

## Circuito RLC en serie y oscilaciones amortiguadas

:::richiamo{titolo="Ecuaciones lineales de segundo orden con coeficientes constantes"}
La ecuación $\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = 0$, con $\gamma > 0$ y $\omega_0 > 0$, tiene por ecuación característica $\lambda^2 + 2\gamma\lambda + \omega_0^2 = 0$, con raíces $\lambda = -\gamma \pm \sqrt{\gamma^2 - \omega_0^2}$. Si $\gamma < \omega_0$, las raíces son complejas conjugadas, con parte real $-\gamma$ y parte imaginaria $\pm\omega_s$, donde $\omega_s = \sqrt{\omega_0^2 - \gamma^2}$, y la solución general es $A\,e^{-\gamma t}\cos(\omega_s t + \varphi)$. Si $\gamma > \omega_0$, la solución general es una combinación de dos exponenciales reales. Si $\gamma = \omega_0$, es $(c_1 + c_2 t)\,e^{-\gamma t}$. Véase el tema de las ecuaciones diferenciales de Cálculo I.
:::

::::teorema{#circuito-rlc-libero titolo="Oscilaciones amortiguadas del circuito RLC"}
Considérese un condensador de capacidad $C$ con carga inicial $Q_0$ que se descarga a través de un inductor de inductancia $L$ y una resistencia de valor $R$, conectados en serie. La carga satisface la ecuación
$$
L\,\frac{d^2 q}{dt^2} + R\,\frac{dq}{dt} + \frac{q}{C} = 0 ,
\qquad\text{es decir}\qquad
\ddot{q} + 2\gamma\,\dot{q} + \omega_0^2\, q = 0 ,
\qquad
\gamma = \frac{R}{2L} , \quad \omega_0 = \frac{1}{\sqrt{LC}} .
$$
El comportamiento depende de la comparación entre $R$ y la **resistencia crítica** $R_c = 2\sqrt{\dfrac{L}{C}}$, que corresponde a $\gamma = \omega_0$.

- Si $R < R_c$ (amortiguamiento débil), la carga oscila con amplitud decreciente, $q(t) = A\,e^{-\gamma t}\cos(\omega_s t + \varphi)$, con frecuencia angular $\omega_s = \sqrt{\omega_0^2 - \gamma^2}$ menor que $\omega_0$.
- Si $R = R_c$ (amortiguamiento crítico), la carga tiende a cero sin oscilar. Entre los regímenes sin oscilaciones, es aquel en el que la carga se anula con mayor rapidez.
- Si $R > R_c$ (amortiguamiento fuerte), la carga tiende a cero sin oscilar, más lentamente que en el caso crítico.

La resistencia desempeña en el circuito el papel del rozamiento viscoso en el oscilador mecánico. Con $L = 10\,\mathrm{mH}$, $C = 1{,}0\,\mu\mathrm{F}$ y $R = 2{,}0\,\Omega$ se tiene $R_c = 200\,\Omega$, por lo que el amortiguamiento es débil, con $\gamma = 100\,\mathrm{s^{-1}}$ y $\omega_s \approx \omega_0 = 1{,}0 \cdot 10^4\,\mathrm{rad/s}$.

::grafico{f="exp(-0.12*x)*cos(2*x)" curve="t-21*floor(t/21),(1-2*floor(t/21))*exp(-0.12*(t-21*floor(t/21))),0,41.9" xmin=-0.5 xmax=20 ymin=-1.3 ymax=1.4 nomi="t,q" legenda="q(t);\pm Q_0 e^{-\gamma t}" titolo="Descarga de un circuito $RLC$ con amortiguamiento débil. La carga oscila con frecuencia angular $\omega_s$ y su amplitud decrece como $Q_0 e^{-\gamma t}$, con $\gamma = \dfrac{R}{2L}$"}

:::dimostrazione
Se recorre la malla en el sentido positivo de la corriente, con $i = \dfrac{dq}{dt}$. Por la ley de Ohm, la caída de potencial entre los extremos de la resistencia es $Ri$ y las caídas entre los extremos del condensador y del inductor son las del circuito $LC$. Por la ley de las mallas, la suma de las tres caídas es nula, por lo que $L\ddot{q} + R\dot{q} + \dfrac{q}{C} = 0$, y al dividir por $L$ se obtiene la segunda forma. La ecuación característica $\lambda^2 + 2\gamma\lambda + \omega_0^2 = 0$ tiene discriminante $4\left( \gamma^2 - \omega_0^2 \right)$. Si $\gamma < \omega_0$, las raíces son complejas conjugadas con parte real $-\gamma$, de modo que la carga es una oscilación de frecuencia angular $\omega_s$ multiplicada por $e^{-\gamma t}$. Si $\gamma \geq \omega_0$, las raíces son reales y negativas, ya que $\sqrt{\gamma^2 - \omega_0^2} < \gamma$, por lo que las soluciones son combinaciones de exponenciales decrecientes, en su caso multiplicadas por $t$, que no oscilan. Por último, $\gamma < \omega_0$ equivale a $\dfrac{R}{2L} < \dfrac{1}{\sqrt{LC}}$, es decir, a $R < 2\sqrt{\dfrac{L}{C}}$.
:::
::::

:::osservazione{#energia-rlc titolo="Energía disipada en la resistencia"}
Al derivar la energía $U = \dfrac{q^2}{2C} + \dfrac{1}{2} L i^2$ y utilizar la ecuación del circuito se obtiene
$$
\frac{dU}{dt} = i \left( \frac{q}{C} + L\,\frac{di}{dt} \right) = -R\,i^2 ,
$$
por lo que la energía disminuye a razón de $R i^2$, que es la potencia disipada por **efecto Joule** en la resistencia. Con amortiguamiento débil y $\gamma$ mucho menor que $\omega_0$, la energía es la de un circuito $LC$ con carga máxima $Q_0 e^{-\gamma t}$, es decir,
$$
U(t) \approx \frac{Q_0^2}{2C}\,e^{-2\gamma t} = U_0\, e^{-\frac{R}{L} t} .
$$
La energía se reduce a la mitad al cabo de un tiempo $\dfrac{L \ln 2}{R}$. En el circuito con $R = 2{,}0\,\Omega$ y $L = 10\,\mathrm{mH}$, este tiempo vale aproximadamente $3{,}5\,\mathrm{ms}$, lo que equivale a unos cinco periodos y medio.
:::

## Tensiones y corrientes alternas

:::definizione{#grandezza-alternata titolo="Tensión y corriente alternas"}
Una tensión se denomina **alterna sinusoidal** si tiene la forma
$$
v(t) = V_0 \sin(\omega t + \alpha) ,
$$
donde $V_0 > 0$ es la amplitud o valor de pico, $\omega$ es la frecuencia angular, en $\mathrm{rad/s}$, y $\alpha$ es la fase inicial. La frecuencia es $f = \dfrac{\omega}{2\pi}$, en hercios, y el periodo es $T = \dfrac{1}{f}$. Análogamente, una corriente alterna tiene la forma $i(t) = I_0 \sin(\omega t + \beta)$. Una tensión alterna se obtiene mediante un alternador, en el que una bobina gira con velocidad angular constante en un campo magnético uniforme, como se explica en el tema de la inducción electromagnética. La red eléctrica doméstica europea tiene frecuencia $f = 50\,\mathrm{Hz}$ y, por tanto, frecuencia angular $\omega = 2\pi \cdot 50\,\mathrm{rad/s} \approx 314\,\mathrm{rad/s}$.
:::

:::definizione{#valore-efficace titolo="Valor eficaz"}
El **valor eficaz** de una corriente periódica $i(t)$ de periodo $T$ es la raíz cuadrada del valor medio de $i^2$ en un periodo,
$$
I_{\text{eff}} = \sqrt{\frac{1}{T}\int_0^T i^2(t)\,dt} .
$$
El valor eficaz $V_{\text{eff}}$ de una tensión se define del mismo modo. Su significado físico se deduce del efecto Joule. Una resistencia $R$ por la que circula la corriente $i(t)$ disipa la potencia instantánea $R\,i^2$, por lo que la potencia media en un periodo es $R\,I_{\text{eff}}^2$. El valor eficaz es, por tanto, la intensidad de la corriente continua que disipa en una resistencia la misma potencia media que la corriente alterna.
:::

::::teorema{#efficace-sinusoidale titolo="Valor eficaz de una magnitud sinusoidal"}
Para una corriente sinusoidal $i(t) = I_0 \sin(\omega t + \beta)$ y para una tensión sinusoidal $v(t) = V_0 \sin(\omega t + \alpha)$ se tiene
$$
I_{\text{eff}} = \frac{I_0}{\sqrt{2}} , \qquad V_{\text{eff}} = \frac{V_0}{\sqrt{2}} .
$$
Los valores de tensión y de corriente alterna indicados para la red y para los aparatos son valores eficaces, y los voltímetros y amperímetros de corriente alterna están calibrados para medir dichos valores. Por tanto, la tensión de red de $230\,\mathrm{V}$ tiene una amplitud $V_0 = 230\sqrt{2}\,\mathrm{V} \approx 325\,\mathrm{V}$.

:::dimostrazione
Por la fórmula del ángulo doble, $\sin^2\theta = \dfrac{1 - \cos(2\theta)}{2}$, por lo que
$$
\frac{1}{T}\int_0^T I_0^2 \sin^2(\omega t + \beta)\,dt = \frac{I_0^2}{2} - \frac{I_0^2}{2T}\int_0^T \cos(2\omega t + 2\beta)\,dt = \frac{I_0^2}{2} ,
$$
ya que el coseno completa dos periodos en el intervalo $[0, T]$ y su integral es nula. Al extraer la raíz cuadrada se obtiene el resultado buscado. Para la tensión, el cálculo es idéntico.
:::
::::

## Resistencia, condensador e inductor en corriente alterna

En esta sección, un generador aplica la tensión $v(t) = V_0 \sin(\omega t)$ entre los extremos de un único componente y se determina la corriente en régimen permanente.

:::teorema{#resistore-in-alternata titolo="Resistencia en corriente alterna"}
Si entre los extremos de una resistencia de valor $R$ hay una tensión $v(t) = V_0 \sin(\omega t)$, la corriente es
$$
i(t) = \frac{V_0}{R}\,\sin(\omega t) ,
$$
por lo que tiene amplitud $I_0 = \dfrac{V_0}{R}$ y está **en fase** con la tensión. El resultado se deduce de la ley de Ohm, que se cumple en cada instante, y el cociente entre los valores eficaces también es $\dfrac{V_{\text{eff}}}{I_{\text{eff}}} = R$. Por la definición de valor eficaz, la potencia media disipada es $R\,I_{\text{eff}}^2 = \dfrac{V_{\text{eff}}^2}{R}$. Por tanto, una lámpara incandescente de $60\,\mathrm{W}$ alimentada a $230\,\mathrm{V}$ tiene $R = \dfrac{230^2}{60}\,\Omega \approx 8{,}8 \cdot 10^2\,\Omega$ y por ella circula una corriente de valor eficaz $\dfrac{60}{230}\,\mathrm{A} \approx 0{,}26\,\mathrm{A}$.
:::

::::teorema{#condensatore-in-alternata titolo="Condensador en corriente alterna"}
Si entre los extremos de un condensador de capacidad $C$ hay una tensión $v(t) = V_0 \sin(\omega t)$, la corriente es
$$
i(t) = \omega C V_0 \cos(\omega t) = \frac{V_0}{X_C}\,\sin\left( \omega t + \frac{\pi}{2} \right) ,
\qquad
X_C = \frac{1}{\omega C} .
$$
La corriente está **adelantada** en $\dfrac{\pi}{2}$ respecto a la tensión, es decir, alcanza el máximo un cuarto de periodo antes, y las amplitudes están relacionadas por $V_0 = X_C I_0$. La magnitud $X_C$ se denomina **reactancia capacitiva** y se mide en ohmios. En el cociente entre las amplitudes desempeña el papel de la resistencia, aunque el condensador no disipa energía. Un condensador de $10\,\mu\mathrm{F}$ a la frecuencia de $50\,\mathrm{Hz}$ tiene $X_C = \dfrac{1}{314 \cdot 10^{-5}}\,\Omega \approx 318\,\Omega$ y, cuando se le aplica la tensión de red, por él circula una corriente de valor eficaz $\dfrac{230}{318}\,\mathrm{A} \approx 0{,}72\,\mathrm{A}$.

::grafico{f="1.5*sin(x);cos(x)" segmenti="6.283,0,6.283,1;7.854,0,7.854,1.5" xmin=-0.5 xmax=13 ymin=-1.9 ymax=2.1 nomi="t," legenda="v(t);i(t)" titolo="Tensión y corriente en un condensador. La corriente alcanza el máximo un cuarto de periodo antes que la tensión, es decir, está adelantada en $\dfrac{\pi}{2}$"}

:::dimostrazione
En cada instante, la carga del condensador es $q = Cv = CV_0\sin(\omega t)$, por lo que
$$
i = \frac{dq}{dt} = \omega C V_0 \cos(\omega t) .
$$
Como $\cos(\omega t) = \sin\left( \omega t + \dfrac{\pi}{2} \right)$, la corriente tiene amplitud $\omega C V_0 = \dfrac{V_0}{X_C}$ y fase $\dfrac{\pi}{2}$.
:::
::::

::::teorema{#induttore-in-alternata titolo="Inductor en corriente alterna"}
Si entre los extremos de un inductor ideal de inductancia $L$ hay una tensión $v(t) = V_0 \sin(\omega t)$, la corriente en régimen permanente es
$$
i(t) = -\frac{V_0}{\omega L}\cos(\omega t) = \frac{V_0}{X_L}\,\sin\left( \omega t - \frac{\pi}{2} \right) ,
\qquad
X_L = \omega L .
$$
La corriente está **retrasada** en $\dfrac{\pi}{2}$ respecto a la tensión y las amplitudes están relacionadas por $V_0 = X_L I_0$. La magnitud $X_L$ se denomina **reactancia inductiva** y se mide en ohmios, ya que $1\,\mathrm{H} \cdot 1\,\mathrm{s^{-1}} = 1\,\Omega$. Un inductor de $0{,}50\,\mathrm{H}$ a la frecuencia de $50\,\mathrm{Hz}$ tiene $X_L = 314 \cdot 0{,}50\,\Omega \approx 157\,\Omega$.

:::dimostrazione
La caída de potencial entre los extremos del inductor es $L\,\dfrac{di}{dt}$, por lo que $\dfrac{di}{dt} = \dfrac{V_0}{L}\sin(\omega t)$ y, al integrar,
$$
i(t) = -\frac{V_0}{\omega L}\cos(\omega t) + c .
$$
La constante $c$ es una corriente continua superpuesta a la alterna. Por efecto de la resistencia de un inductor real, por pequeña que sea, esta componente se anula tras un régimen transitorio, por lo que en régimen permanente $c = 0$. Como $-\cos(\omega t) = \sin\left( \omega t - \dfrac{\pi}{2} \right)$, la corriente tiene amplitud $\dfrac{V_0}{\omega L}$ y fase $-\dfrac{\pi}{2}$.
:::
::::

:::osservazione{#reattanze-e-frequenza titolo="Reactancias y frecuencia"}
La reactancia inductiva $X_L = \omega L$ aumenta con la frecuencia angular, mientras que la reactancia capacitiva $X_C = \dfrac{1}{\omega C}$ disminuye. A bajas frecuencias, la reactancia capacitiva es grande y la inductiva es pequeña, por lo que el condensador deja pasar poca corriente y la tensión entre los extremos del inductor es pequeña. A altas frecuencias ocurre lo contrario. En el límite $\omega \to 0$, es decir, en corriente continua en régimen permanente, el condensador interrumpe el circuito y la tensión entre los extremos del inductor ideal es nula. En esta dependencia se basan los filtros, que separan las componentes de distintas frecuencias de una señal.
:::

## Fasores

:::definizione{#fasore titolo="Fasor"}
A una magnitud sinusoidal $a(t) = A_0 \sin(\omega t + \alpha)$ se le asocia su **fasor**, el vector del plano de longitud $A_0$ que forma con el eje horizontal el ángulo $\omega t + \alpha$ y, por tanto, gira en sentido antihorario con velocidad angular $\omega$. La componente vertical del fasor es, en cada instante, $a(t)$.

El fasor permite representar geométricamente las operaciones con magnitudes sinusoidales de la misma frecuencia angular. Sus fasores giran juntos, por lo que el desfase entre dos magnitudes es el ángulo fijo entre sus fasores. Además, la componente vertical de una suma de vectores es la suma de las componentes, por lo que el fasor de $a(t) + b(t)$ es la suma vectorial de los fasores. Por ejemplo, $3\sin(\omega t) + 4\sin\left( \omega t + \dfrac{\pi}{2} \right)$ tiene por fasor la suma de dos vectores perpendiculares de longitudes $3$ y $4$, de modo que es una sinusoide de amplitud $5$ y fase $\arctan\dfrac{4}{3} \approx 0{,}93\,\mathrm{rad}$. En los diagramas, los fasores se dibujan en el instante $t = 0$. A menudo se utilizan los valores eficaces como longitudes en lugar de las amplitudes, ya que unos y otras difieren en el factor común $\sqrt{2}$ y los ángulos se mantienen.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" uguale=1 vettori="0,0,1.286,1.532,A₀" segmenti="1.286,1.532,0,1.532" punti="0,1.532,pieno" etichette="0.5,0.22,ωt + α;-0.45,1.68,a(t)" xmin=-2.7 xmax=2.9 ymin=-2.5 ymax=2.8 legenda=0 titolo="El fasor de $a(t) = A_0 \sin(\omega t + \alpha)$ es un vector de longitud $A_0$ que gira en sentido antihorario con velocidad angular $\omega$. Su proyección sobre el eje vertical es $a(t)$"}

:::

:::richiamo{titolo="Forma exponencial de los números complejos"}
Para todo $\theta$ real se cumple la fórmula de Euler $e^{j\theta} = \cos\theta + j\sin\theta$ y todo número complejo distinto de cero se escribe $z = |z|\,e^{j\theta}$. El producto de dos números complejos tiene por módulo el producto de los módulos y por argumento la suma de los argumentos. En particular, multiplicar un número por $j = e^{j\frac{\pi}{2}}$ lo hace girar un ángulo de $\dfrac{\pi}{2}$ en sentido antihorario en el plano de Gauss. En electrotecnia, la unidad imaginaria se representa por $j$ porque la letra $i$ representa la corriente. Véase el tema de los números complejos de Cálculo I.
:::

:::definizione{#impedenza-complessa titolo="Impedancia compleja"}
Si se identifica el plano de los fasores con el plano de Gauss, el fasor de $a(t) = A_0 \sin(\omega t + \alpha)$ en el instante $t = 0$ es el número complejo $\tilde{A} = A_0\, e^{j\alpha}$, y $a(t)$ es la parte imaginaria de $\tilde{A}\,e^{j\omega t}$. La **impedancia compleja** de un componente es el cociente $Z = \dfrac{\tilde{V}}{\tilde{I}}$ entre el fasor de la tensión en sus extremos y el fasor de la corriente que lo atraviesa. De los teoremas de la resistencia, el condensador y el inductor en corriente alterna se deduce
$$
Z_R = R , \qquad Z_L = j\omega L , \qquad Z_C = \frac{1}{j\omega C} = -\frac{j}{\omega C} .
$$
El módulo de la impedancia es el cociente entre las amplitudes y el argumento es el adelanto de la tensión respecto a la corriente. Para el inductor se tiene $|Z_L| = X_L$ y la tensión está adelantada en $\dfrac{\pi}{2}$. Para el condensador se tiene $|Z_C| = X_C$ y la tensión está retrasada en $\dfrac{\pi}{2}$.

Las leyes de Kirchhoff se cumplen en cada instante y el fasor de una suma es la suma de los fasores, por lo que las leyes de Kirchhoff se cumplen también para los fasores. De ello se deduce que los componentes en serie tienen impedancia $Z = Z_1 + Z_2 + \dots$ y para los componentes en paralelo se cumple $\dfrac{1}{Z} = \dfrac{1}{Z_1} + \dfrac{1}{Z_2} + \dots$, con las mismas reglas que para las resistencias en corriente continua. Por ejemplo, una resistencia de $30\,\Omega$ en serie con un inductor de reactancia $40\,\Omega$ tiene impedancia $Z = (30 + 40j)\,\Omega$, de módulo $50\,\Omega$.
:::

## Circuito RLC en serie en régimen sinusoidal

::::teorema{#impedenza-rlc titolo="Impedancia del circuito RLC en serie"}
Un generador de tensión alterna $v(t) = V_0 \sin(\omega t)$ alimenta una resistencia $R$, un inductor $L$ y un condensador $C$ conectados en serie. En régimen permanente, la corriente es
$$
i(t) = I_0 \sin(\omega t - \varphi) ,
\qquad
I_0 = \frac{V_0}{Z} ,
$$
donde la **impedancia** $Z$ y el **desfase** $\varphi$ son
$$
Z = \sqrt{R^2 + (X_L - X_C)^2} = \sqrt{R^2 + \left( \omega L - \frac{1}{\omega C} \right)^2} ,
\qquad
\tan\varphi = \frac{X_L - X_C}{R} , \quad -\frac{\pi}{2} < \varphi < \frac{\pi}{2} .
$$
La misma relación se cumple entre los valores eficaces, $I_{\text{eff}} = \dfrac{V_{\text{eff}}}{Z}$. El teorema se aplica también a los circuitos con solo dos componentes, tomando $X_L = 0$ para un circuito $RC$ y $X_C = 0$ para un circuito $RL$. El régimen permanente se alcanza tras un transitorio que es una solución del circuito $RLC$ libre y, en el caso de amortiguamiento débil, su amplitud decrece como $e^{-\gamma t}$.

::grafico{assi=0 uguale=1 linee="0.42,1.5 0.41,1.57 0.4,1.63 0.37,1.69 0.34,1.75 0.3,1.8 0.25,1.84 0.19,1.87 0.13,1.9 0.07,1.91 0,1.92 -0.07,1.91 -0.13,1.9 -0.19,1.87 -0.25,1.84 -0.3,1.8 -0.34,1.75 -0.37,1.69 -0.4,1.63 -0.41,1.57 -0.42,1.5 -0.41,1.43 -0.4,1.37 -0.37,1.31 -0.34,1.25 -0.3,1.2 -0.25,1.16 -0.19,1.13 -0.13,1.1 -0.07,1.09 0,1.08 0.07,1.09 0.13,1.1 0.19,1.13 0.25,1.16 0.3,1.2 0.34,1.25 0.37,1.31 0.4,1.37 0.41,1.43 0.42,1.5;-0.25,1.5 -0.23,1.54 -0.2,1.57 -0.18,1.6 -0.15,1.62 -0.13,1.63 -0.1,1.62 -0.08,1.6 -0.05,1.57 -0.03,1.54 0,1.5 0.03,1.46 0.05,1.43 0.08,1.4 0.1,1.38 0.13,1.37 0.15,1.38 0.18,1.4 0.2,1.43 0.23,1.46 0.25,1.5;0,1.92 0,3 1,3;1,3 1.06,3.18 1.18,2.82 1.29,3.18 1.41,2.82 1.52,3.18 1.64,2.82 1.76,3.18 1.88,2.82 1.99,3.18 2.11,2.82 2.22,3.18 2.34,2.82 2.4,3;2.4,3 3.4,3;3.4,3 3.41,3.05 3.43,3.1 3.47,3.14 3.52,3.17 3.57,3.17 3.63,3.17 3.68,3.14 3.72,3.1 3.74,3.05 3.75,3 3.75,3 3.76,3.05 3.78,3.1 3.82,3.14 3.87,3.17 3.92,3.17 3.98,3.17 4.03,3.14 4.07,3.1 4.09,3.05 4.1,3 4.1,3 4.11,3.05 4.13,3.1 4.17,3.14 4.22,3.17 4.28,3.17 4.33,3.17 4.38,3.14 4.42,3.1 4.44,3.05 4.45,3 4.45,3 4.46,3.05 4.48,3.1 4.52,3.14 4.57,3.17 4.62,3.17 4.68,3.17 4.73,3.14 4.77,3.1 4.79,3.05 4.8,3;4.8,3 6,3 6,1.63;5.58,1.63 6.42,1.63;5.58,1.37 6.42,1.37;6,1.37 6,0 0,0 0,1.08" vettori="3.4,0,2.6,0,i" etichette="1.55,3.5,R;3.95,3.65,L;6.6,1.38,C;-1.5,1.38,v(t)" xmin=-1.7 xmax=7.2 ymin=-0.6 ymax=4.0 titolo="Circuito $RLC$ en serie alimentado por el generador de tensión alterna $v(t) = V_0 \sin(\omega t)$"}

:::dimostrazione
Por los tres componentes en serie circula la misma corriente y su fasor es $\tilde{I} = I_0\,e^{-j\varphi}$. Por la definición de impedancia compleja, los fasores de las tensiones entre los extremos de los componentes son $R\,\tilde{I}$, $jX_L\,\tilde{I}$ y $-jX_C\,\tilde{I}$, y por la ley de las mallas su suma es el fasor $\tilde{V} = V_0$ de la tensión del generador,
$$
V_0 = \left( R + j(X_L - X_C) \right) I_0\, e^{-j\varphi} .
$$
El número complejo $R + j(X_L - X_C)$ tiene módulo $Z$ y argumento $\varphi$, con $\tan\varphi = \dfrac{X_L - X_C}{R}$ y $\varphi \in \left( -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right)$ porque la parte real $R$ es positiva. Por tanto, $V_0 = Z\,e^{j\varphi} \cdot I_0\,e^{-j\varphi} = Z I_0$, es decir, $I_0 = \dfrac{V_0}{Z}$. En términos geométricos, el fasor de la tensión en la resistencia tiene la dirección de la corriente, los fasores de las tensiones en el inductor y en el condensador son perpendiculares a ella y opuestos entre sí, y la tensión del generador es la hipotenusa del triángulo rectángulo de catetos $R I_0$ y $(X_L - X_C)\, I_0$.
:::
::::

:::osservazione{#carattere-induttivo-capacitivo titolo="Circuito inductivo y circuito capacitivo"}
El signo del desfase depende de la reactancia que predomine.

- Si $X_L > X_C$, entonces $\varphi > 0$ y la corriente está retrasada respecto a la tensión. El circuito se denomina **inductivo**.
- Si $X_L < X_C$, entonces $\varphi < 0$ y la corriente está adelantada respecto a la tensión. El circuito se denomina **capacitivo**.
- Si $X_L = X_C$, entonces $\varphi = 0$ y $Z = R$, por lo que la corriente y la tensión están en fase como en una resistencia. Es la condición de resonancia.
:::

:::esempio{titolo="Circuito RLC alimentado por la red"}
Una resistencia de $40\,\Omega$, un inductor de $0{,}20\,\mathrm{H}$ y un condensador de $100\,\mu\mathrm{F}$ en serie están alimentados por la red, con $V_{\text{eff}} = 230\,\mathrm{V}$ y $f = 50\,\mathrm{Hz}$. Las reactancias son $X_L = 314 \cdot 0{,}20\,\Omega \approx 62{,}8\,\Omega$ y $X_C = \dfrac{1}{314 \cdot 10^{-4}}\,\Omega \approx 31{,}8\,\Omega$, por lo que
$$
Z = \sqrt{40^2 + 31{,}0^2}\,\Omega \approx 50{,}6\,\Omega ,
\qquad
I_{\text{eff}} = \frac{230}{50{,}6}\,\mathrm{A} \approx 4{,}5\,\mathrm{A} ,
\qquad
\varphi = \arctan\frac{31{,}0}{40} \approx 38^\circ .
$$
El circuito es inductivo y la corriente está retrasada aproximadamente $38^\circ$ respecto a la tensión. Las tensiones eficaces entre los extremos de los componentes son $V_R = R I_{\text{eff}} \approx 182\,\mathrm{V}$, $V_L = X_L I_{\text{eff}} \approx 286\,\mathrm{V}$ y $V_C = X_C I_{\text{eff}} \approx 145\,\mathrm{V}$.

::grafico{assi=0 uguale=1 vettori="0,0,3.03,2.35,V;0,0,0,4.76,VL;0,0,0,-2.41,VC;0,0,3.03,0" segmenti="3.03,0,3.03,2.35;0,2.35,3.03,2.35" etichette="0.42,0.12,φ;1.31,-0.45,VR" xmin=-4 xmax=7.4 ymin=-2.9 ymax=5.4 titolo="Fasores de las tensiones eficaces del ejemplo. $V_R$ tiene la dirección de la corriente, $V_L$ está adelantada en $\dfrac{\pi}{2}$, $V_C$ está retrasada en $\dfrac{\pi}{2}$ y la suma $V$ forma con la corriente el ángulo $\varphi$"}

:::

:::attenzione{#tensioni-sfasate}
Las tensiones eficaces entre los extremos de componentes en serie *no* se suman como números porque están desfasadas. En el circuito $RLC$ alimentado por la red se tiene $V_R + V_L + V_C \approx 612\,\mathrm{V}$, mientras que el generador suministra $230\,\mathrm{V}$. La relación correcta es la que existe entre los fasores, $V_{\text{eff}} = \sqrt{V_R^2 + (V_L - V_C)^2} = \sqrt{182^2 + 141^2}\,\mathrm{V} \approx 230\,\mathrm{V}$. En particular, la tensión entre los extremos del inductor, $286\,\mathrm{V}$, supera la del generador.
:::

## Resonancia

::::teorema{#risonanza-rlc titolo="Resonancia del circuito RLC en serie"}
En el circuito $RLC$ en serie alimentado con una tensión de amplitud $V_0$ fija y frecuencia angular $\omega$ variable, la amplitud de la corriente
$$
I_0(\omega) = \frac{V_0}{\sqrt{R^2 + \left( \omega L - \frac{1}{\omega C} \right)^2}}
$$
es máxima para $\omega = \omega_0 = \dfrac{1}{\sqrt{LC}}$, la frecuencia angular propia del circuito $LC$. En la **resonancia** se tiene $X_L = X_C$, $Z = R$, $\varphi = 0$ e $I_0 = \dfrac{V_0}{R}$. La resonancia permite seleccionar una frecuencia. Por ejemplo, un receptor de radio selecciona una emisora regulando la capacidad de un circuito oscilante hasta que $f_0$ coincide con la frecuencia de la emisora. Con $L = 0{,}25\,\mathrm{mH}$, una emisora que transmite a $1{,}0\,\mathrm{MHz}$ requiere $C = \dfrac{1}{(2\pi f_0)^2 L} \approx 1{,}0 \cdot 10^{-10}\,\mathrm{F} = 100\,\mathrm{pF}$.

::grafico{f="500/sqrt(50^2+(20*x-2000/x)^2)+0*sqrt(x);500/sqrt(100^2+(20*x-2000/x)^2)+0*sqrt(x)" asintoti="x=10" xmin=-0.4 xmax=19.5 ymin=-0.5 ymax=12 nomi="ω,I" legenda="R = 50\,\Omega;R = 100\,\Omega" titolo="Corriente eficaz en función de la frecuencia angular ($\omega$ en $10^3\,\mathrm{rad/s}$, $I_{\text{eff}}$ en $\mathrm{mA}$) para $L = 20\,\mathrm{mH}$, $C = 0{,}50\,\mu\mathrm{F}$ y $V_{\text{eff}} = 0{,}50\,\mathrm{V}$. El máximo se alcanza en $\omega_0 = 10^4\,\mathrm{rad/s}$ y con la resistencia menor el pico es más alto y más estrecho"}

:::dimostrazione
El numerador $V_0$ no depende de $\omega$, por lo que $I_0$ es máxima donde el denominador es mínimo. El radicando es la suma de la constante $R^2$ y del cuadrado $\left( \omega L - \dfrac{1}{\omega C} \right)^2 \geq 0$, que se anula si y solo si $\omega L = \dfrac{1}{\omega C}$, es decir, para $\omega^2 = \dfrac{1}{LC}$. En ese punto el denominador alcanza su valor mínimo $R$ y se cumple $\tan\varphi = 0$.
:::
::::

:::definizione{#fattore-di-qualita titolo="Factor de calidad y banda de paso"}
El **factor de calidad** del circuito $RLC$ en serie es el número adimensional
$$
Q = \frac{\omega_0 L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}} .
$$
La **banda de paso** es el intervalo de frecuencias angulares en el que $I_0 \geq \dfrac{I_{0,\max}}{\sqrt{2}}$, es decir, en el que la potencia disipada en la resistencia es al menos la mitad de la de resonancia. En los extremos se tiene $Z = \sqrt{2}\,R$, es decir, $\omega L - \dfrac{1}{\omega C} = \pm R$. Las soluciones positivas de estas dos ecuaciones de segundo grado en $\omega$ son $\omega_\pm = \sqrt{\omega_0^2 + \dfrac{R^2}{4L^2}} \pm \dfrac{R}{2L}$, por lo que el ancho de banda es
$$
\Delta\omega = \omega_+ - \omega_- = \frac{R}{L} = \frac{\omega_0}{Q} .
$$
Un factor de calidad elevado corresponde a una resonancia estrecha, es decir, a un circuito muy selectivo. El circuito del receptor de radio con $L = 0{,}25\,\mathrm{mH}$ y $f_0 = 1{,}0\,\mathrm{MHz}$, si tiene $R = 10\,\Omega$, presenta $Q = \dfrac{2\pi \cdot 10^6 \cdot 2{,}5 \cdot 10^{-4}}{10} \approx 157$ y $\Delta\omega = 4{,}0 \cdot 10^4\,\mathrm{rad/s}$, es decir, un ancho de banda en frecuencia de aproximadamente $6{,}4\,\mathrm{kHz}$.
:::

:::osservazione{#tensioni-alla-risonanza titolo="Tensiones en el inductor y en el condensador en la resonancia"}
En la resonancia, las tensiones entre los extremos del inductor y del condensador tienen la misma amplitud $X_L I_0 = \omega_0 L\,\dfrac{V_0}{R} = Q\,V_0$ y están en oposición de fase, por lo que su suma es nula en cada instante y la tensión del generador es igual a la tensión en la resistencia. Si $Q$ es grande, cada una de las dos tensiones es mucho mayor que la del generador. Por ejemplo, con $V_{\text{eff}} = 5{,}0\,\mathrm{V}$ y $Q = 20$ el condensador está sometido a una tensión eficaz de $100\,\mathrm{V}$, lo que se tiene en cuenta al elegir los componentes.
:::

## Potencia en corriente alterna

::::teorema{#potenza-media titolo="Potencia media"}
Un circuito alimentado por la tensión $v(t) = V_0 \sin(\omega t)$ y por el que circula la corriente $i(t) = I_0 \sin(\omega t - \varphi)$ absorbe la potencia instantánea $p(t) = v(t)\,i(t)$, cuyo valor medio en un periodo es
$$
P = \frac{1}{2} V_0 I_0 \cos\varphi = V_{\text{eff}}\, I_{\text{eff}} \cos\varphi .
$$
Por tanto, la potencia media depende del desfase, además de los valores eficaces. Para una resistencia se tiene $\varphi = 0$ y $P = V_{\text{eff}} I_{\text{eff}}$. Para un inductor o un condensador ideales se tiene $\varphi = \pm\dfrac{\pi}{2}$ y $P = 0$, porque la energía almacenada durante un cuarto de periodo se devuelve al generador en el cuarto siguiente.

::grafico{f="3*sin(x)*sin(x-pi/3);0.75" xmin=-0.5 xmax=13 ymin=-1 ymax=2.6 nomi="t,p" legenda="p(t);P" titolo="Potencia instantánea $p(t) = v(t)\,i(t)$ con desfase $\varphi = \dfrac{\pi}{3}$. Oscila con frecuencia doble alrededor del valor medio $P = \dfrac{1}{2} V_0 I_0 \cos\varphi$ y es negativa en los intervalos en los que el circuito devuelve energía al generador"}

:::dimostrazione
Por la fórmula de Werner $\sin a \sin b = \dfrac{1}{2}\left( \cos(a - b) - \cos(a + b) \right)$ se tiene
$$
p(t) = V_0 I_0 \sin(\omega t)\sin(\omega t - \varphi) = \frac{1}{2} V_0 I_0 \cos\varphi - \frac{1}{2} V_0 I_0 \cos(2\omega t - \varphi) .
$$
El primer término es constante. El segundo oscila con frecuencia angular $2\omega$, completa dos periodos en un periodo $T$ y, por tanto, tiene media nula. Así pues, $P = \dfrac{1}{2} V_0 I_0 \cos\varphi$, y por la expresión del valor eficaz de una magnitud sinusoidal, $\dfrac{1}{2} V_0 I_0 = \dfrac{V_0}{\sqrt{2}} \cdot \dfrac{I_0}{\sqrt{2}} = V_{\text{eff}} I_{\text{eff}}$.
:::
::::

:::definizione{#fattore-di-potenza titolo="Factor de potencia"}
El **factor de potencia** de un circuito es $\cos\varphi$, donde $\varphi$ es el desfase entre tensión y corriente. Para un circuito pasivo está comprendido entre $0$ y $1$. En el circuito $RLC$ en serie, el triángulo de fasores da $\cos\varphi = \dfrac{R}{Z}$ y, como $V_{\text{eff}} = Z I_{\text{eff}}$, se obtiene
$$
P = V_{\text{eff}}\, I_{\text{eff}}\,\frac{R}{Z} = R\, I_{\text{eff}}^2 .
$$
Toda la potencia media se disipa en la resistencia, mientras que el inductor y el condensador intercambian energía con el generador sin absorber energía neta en promedio. En el circuito $RLC$ alimentado por la red se tiene $\cos\varphi = \dfrac{40}{50{,}6} \approx 0{,}79$ y $P = 40 \cdot 4{,}54^2\,\mathrm{W} \approx 8{,}3 \cdot 10^2\,\mathrm{W}$.
:::

:::osservazione{#rifasamento titolo="Corrección del factor de potencia"}
Un receptor que absorbe la potencia media $P$ a la tensión $V_{\text{eff}}$ requiere de la línea la corriente $I_{\text{eff}} = \dfrac{P}{V_{\text{eff}} \cos\varphi}$, que es tanto mayor cuanto menor es el factor de potencia. Un motor de $2{,}0\,\mathrm{kW}$ alimentado a $230\,\mathrm{V}$ absorbe aproximadamente $12\,\mathrm{A}$ con $\cos\varphi = 0{,}70$ y aproximadamente $9{,}2\,\mathrm{A}$ con $\cos\varphi = 0{,}95$. La potencia disipada en los hilos de la línea es proporcional a $I_{\text{eff}}^2$, por lo que las pérdidas son menores cuando el factor de potencia es próximo a $1$. Los motores son cargas inductivas y su factor de potencia se aumenta conectando en paralelo un condensador cuya corriente adelantada compensa la componente retrasada de la corriente del motor. Esta operación se denomina **corrección del factor de potencia**.
:::

## Transformador

:::richiamo{titolo="Ley de Faraday-Neumann-Lenz"}
En una bobina de $N$ espiras, cada una atravesada por el flujo magnético $\Phi_B(t)$, se induce la f.e.m. $\mathcal{E} = -N\,\dfrac{d\Phi_B}{dt}$. Véase el tema de la inducción electromagnética.
:::

::::teorema{#trasformatore titolo="Transformador ideal"}
Un transformador está formado por dos devanados, el **primario** con $N_1$ espiras y el **secundario** con $N_2$ espiras, arrollados sobre un mismo núcleo de hierro. Supóngase que todo el flujo magnético atraviesa ambos devanados, que sus resistencias son despreciables y que en el núcleo no hay pérdidas de energía. Si se aplica una tensión alterna al primario, aparece en el secundario una tensión alterna de la misma frecuencia y los valores eficaces satisfacen
$$
\frac{V_{2,\text{eff}}}{V_{1,\text{eff}}} = \frac{N_2}{N_1} ,
\qquad
\frac{I_{2,\text{eff}}}{I_{1,\text{eff}}} = \frac{N_1}{N_2} ,
$$
donde la segunda relación se refiere al caso en el que hay una carga conectada al secundario. Con $N_2 > N_1$, el transformador eleva la tensión y reduce la corriente. Con $N_2 < N_1$, reduce la tensión y aumenta la corriente, y el producto $V_{\text{eff}} I_{\text{eff}}$ es el mismo en ambos devanados. Una fuente de alimentación que reduce la tensión de red de $230\,\mathrm{V}$ a $6{,}0\,\mathrm{V}$ con $N_1 = 920$ espiras tiene $N_2 = 920 \cdot \dfrac{6{,}0}{230} = 24$ espiras. El transformador requiere una tensión variable, porque una tensión continua en el primario produce en régimen permanente un flujo constante que no induce ninguna f.e.m. en el secundario.

::grafico{assi=0 uguale=1 poligoni="1,0 2,0 2,4 1,4;4,0 5,0 5,4 4,4;2,3 4,3 4,4 2,4;2,0 4,0 4,1 2,1" linee="-0.5,0.8 0.8,0.8 2.2,1 0.8,1.2 2.2,1.4 0.8,1.6 2.2,1.8 0.8,2 2.2,2.2 0.8,2.4 2.2,2.6 0.8,2.8 2.2,3 0.8,3.2 -0.5,3.2;6.5,1.3 5.2,1.3 3.8,1.53 5.2,1.77 3.8,2 5.2,2.23 3.8,2.47 5.2,2.7 6.5,2.7" punti="-0.5,0.8,vuoto;-0.5,3.2,vuoto;6.5,1.3,vuoto;6.5,2.7,vuoto" etichette="-1.25,1.9,V₁;6.75,1.9,V₂;1.15,4.35,N₁;4.15,4.35,N₂" xmin=-1.5 xmax=7.5 ymin=-0.4 ymax=4.8 titolo="Transformador. El primario con $N_1$ espiras y el secundario con $N_2$ espiras están arrollados sobre el mismo núcleo de hierro, que canaliza el flujo magnético de uno a otro"}

:::dimostrazione
Sea $\Phi_B(t)$ el flujo del campo magnético a través de una espira, igual por hipótesis en todas las espiras de los dos devanados. Por la **ley de Faraday-Neumann-Lenz**, la f.e.m. inducida en el primario es $-N_1\,\dfrac{d\Phi_B}{dt}$ y la inducida en el secundario es $-N_2\,\dfrac{d\Phi_B}{dt}$. La resistencia del primario es despreciable, por lo que, según la ley de las mallas, la tensión aplicada $v_1$ es igual en módulo a la f.e.m. inducida en el primario. El secundario también tiene una resistencia despreciable, por lo que la tensión $v_2$ entre sus extremos es igual en módulo a la f.e.m. inducida en él. Por tanto, en cada instante
$$
v_2(t) = \pm \frac{N_2}{N_1}\, v_1(t) ,
$$
con el signo determinado por el sentido de los devanados, y el mismo cociente se cumple para los valores eficaces. En el transformador ideal no hay pérdidas y las dos corrientes tienen el mismo desfase respecto a sus respectivas tensiones, por lo que la potencia media absorbida por el primario es igual a la cedida a la carga, $V_{1,\text{eff}} I_{1,\text{eff}} = V_{2,\text{eff}} I_{2,\text{eff}}$. De ello se deduce $\dfrac{I_{2,\text{eff}}}{I_{1,\text{eff}}} = \dfrac{V_{1,\text{eff}}}{V_{2,\text{eff}}} = \dfrac{N_1}{N_2}$.
:::
::::

:::osservazione{#trasporto-energia titolo="Transporte de energía eléctrica a alta tensión"}
Una central que transmite una potencia $P$ por una línea de resistencia $R_\ell$, con tensión eficaz $V$ y factor de potencia $1$, hace circular por la línea una corriente eficaz $I = \dfrac{P}{V}$ y pierde en ella la potencia
$$
P_{\text{perdida}} = R_\ell\, I^2 = \frac{R_\ell\, P^2}{V^2} .
$$
Para una misma potencia transmitida, las pérdidas son inversamente proporcionales al cuadrado de la tensión. Para $P = 1{,}0\,\mathrm{MW}$ y $R_\ell = 5{,}0\,\Omega$ se pierden $50\,\mathrm{kW}$ a $10\,\mathrm{kV}$ y solo $500\,\mathrm{W}$ a $100\,\mathrm{kV}$. Por este motivo, la energía eléctrica se transporta a alta tensión. Los transformadores elevan la tensión a la salida de la central y la reducen cerca de los consumidores, y la posibilidad de hacerlo es uno de los motivos por los que la red de distribución funciona con corriente alterna.
:::
