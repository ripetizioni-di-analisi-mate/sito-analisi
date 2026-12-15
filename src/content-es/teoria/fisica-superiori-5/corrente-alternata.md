---
titolo: "Corriente alterna y transformador"
sommario: "Cómo produce un alternador una fuerza electromotriz sinusoidal, qué son los valores eficaces y cómo se comportan los resistores, los inductores y los condensadores en corriente alterna. Cálculo de la impedancia, el desfase, la resonancia y la potencia media de un circuito RLC en serie. Funcionamiento del transformador y oscilaciones de la carga en un circuito LC."
---

## El alternador y la fuerza electromotriz sinusoidal

:::richiamo{titolo="Flujo del campo magnético a través de una espira"}
Sea $\vec{B}$ un campo magnético uniforme y sea $S$ el área de una espira plana cuyo vector unitario normal $\hat{n}$ forma un ángulo $\theta$ con $\vec{B}$. El flujo de $\vec{B}$ a través de la espira es $\Phi_B = B S \cos\theta$.
:::

:::richiamo{titolo="Derivada de una función compuesta"}
Si $g$ es derivable en $t$ y $f$ es derivable en $g(t)$, entonces $f\big( g(t) \big)$ es derivable en $t$ y su derivada es $f'\big( g(t) \big) \cdot g'(t)$.
:::

:::richiamo{titolo="Ley de Faraday-Neumann"}
Si el flujo del campo magnético concatenado con un circuito es una función derivable $\Phi_B(t)$, se induce en el circuito una fem $\mathcal{E}(t) = -\dfrac{d\Phi_B}{dt}$.
:::

::::teorema{#alternatore titolo="Fuerza electromotriz del alternador"}
Una bobina de $N$ espiras planas, cada una de área $S$, gira con velocidad angular constante $\omega$ en un campo magnético uniforme $\vec{B}$. El eje de rotación es perpendicular a $\vec{B}$ y, en el instante $t = 0$, la normal $\hat{n}$ a las espiras tiene la misma dirección y el mismo sentido que $\vec{B}$. La fem inducida en la bobina es
$$
\mathcal{E}(t) = N B S \omega \sin(\omega t) .
$$
Un dispositivo de este tipo se llama **alternador**. La fem cambia de signo dos veces por vuelta y su valor máximo es $\mathcal{E}_0 = N B S \omega$. Su frecuencia coincide con la frecuencia de rotación de la bobina. Por ejemplo, para una bobina de $50$ espiras de área $0{,}040\,\mathrm{m^2}$ que da $50$ vueltas por segundo en un campo de $0{,}25\,\mathrm{T}$, se tiene $\omega = 2\pi \cdot 50\,\mathrm{rad/s} \approx 314\,\mathrm{rad/s}$. Por tanto,
$$
\mathcal{E}_0 = 50 \cdot 0{,}25 \cdot 0{,}040 \cdot 314\,\mathrm{V} \approx 157\,\mathrm{V} .
$$

::grafico{assi=0 uguale=1 vettori="-3,1.7,3,1.7,B;-3,-1.7,3,-1.7;0,0,1.149,0.964,n̂" unicolore=1 linee="0.836,-0.996 -0.836,0.996" segmenti="0,0,1.7,0" curve="0.6*cos(t),0.6*sin(t),0,0.698" punti="0,0,pieno" etichette="0.72,0.22,θ;-0.6,-0.35,⊙" legenda=0 xmin=-3.2 xmax=3.4 ymin=-2.2 ymax=2.3 titolo="La bobina vista a lo largo del eje de rotación, perpendicular al papel ($\odot$). El segmento representa una espira vista de canto y la normal $\hat{n}$ forma con $\vec{B}$ un ángulo $\theta = \omega t$"}

:::dimostrazione
La bobina describe un movimiento circular uniforme, de modo que, en el instante $t$, la normal $\hat{n}$ ha girado un ángulo $\theta = \omega t$ respecto a la dirección inicial de $\vec{B}$.

El campo es uniforme y cada espira es plana, así que el flujo a través de una espira es $B S \cos(\omega t)$. El mismo flujo atraviesa las $N$ espiras, de modo que el flujo concatenado con la bobina es
$$
\Phi_B(t) = N B S \cos(\omega t) .
$$
Por la regla de la cadena, la derivada de $\cos(\omega t)$ es $-\omega \sin(\omega t)$. Aplicando la **ley de Faraday-Neumann** se obtiene
$$
\mathcal{E}(t) = -\frac{d\Phi_B}{dt} = -N B S \cdot \big( -\omega \sin(\omega t) \big) = N B S \omega \sin(\omega t) .
$$
:::
::::

:::osservazione{#flusso-e-fem titolo="Flujo máximo y fem nula"}
El flujo es máximo cuando el plano de las espiras es perpendicular a $\vec{B}$, es decir, para $\omega t = 0$. En ese instante, la fem es nula. El módulo de la fem es máximo cuando el plano de las espiras es paralelo a $\vec{B}$, es decir, cuando el flujo es nulo y varía con la máxima rapidez.

::grafico{f="cos(0.314*x);sin(0.314*x)" xmin=0 xmax=42 ymin=-1.5 ymax=1.6 nomi="t," legenda="\dfrac{\Phi_B}{NBS};\dfrac{\mathcal{E}}{\mathcal{E}_0}" titolo="Flujo concatenado y fem de un alternador de $50\,\mathrm{Hz}$, divididos por sus respectivos valores máximos, con $t$ en milisegundos. El período es $20\,\mathrm{ms}$ y la fem se anula cuando el módulo del flujo es máximo"}

En las centrales eléctricas, una turbina hace girar la bobina. Cuando la bobina se conecta a un circuito, circula corriente por ella y, según la ley de Lenz, las fuerzas magnéticas que actúan sobre la bobina se oponen al giro. La turbina realiza así un trabajo que se transforma en energía eléctrica.
:::

:::definizione{#grandezze-alternate titolo="Tensión y corriente alternas"}
Una tensión es **alterna sinusoidal** si tiene la forma
$$
v(t) = V_0 \sin(\omega t + \alpha) ,
$$
donde $V_0 > 0$ es la **amplitud** o valor de pico, $\omega$ es la **frecuencia angular**, medida en $\mathrm{rad/s}$, y $\alpha$ es la fase inicial. La frecuencia es $f = \dfrac{\omega}{2\pi}$ y el período es $T = \dfrac{1}{f}$. De manera análoga, una corriente alterna sinusoidal tiene la forma $i(t) = I_0 \sin(\omega t + \beta)$. La red eléctrica italiana tiene una frecuencia de $f = 50\,\mathrm{Hz}$, por lo que su período es $T = \dfrac{1}{50}\,\mathrm{s} = 20\,\mathrm{ms}$ y su frecuencia angular es $\omega = 2\pi \cdot 50\,\mathrm{rad/s} \approx 314\,\mathrm{rad/s}$.
:::

## Valores eficaces

:::definizione{#valore-efficace titolo="Valor eficaz"}
El **valor eficaz** $I_{\text{eff}}$ de una corriente alterna es la intensidad de la corriente continua que, al circular por el mismo resistor, disipa la misma potencia media.

Un resistor de resistencia $R$ por el que circula una corriente $i(t)$ disipa en cada instante una potencia $R\,i^2$ por efecto Joule. Por tanto, $R\,I_{\text{eff}}^2$ es igual al valor medio de $R\,i^2$ durante un período y $I_{\text{eff}}$ es la raíz cuadrada del valor medio de $i^2$. El valor eficaz $V_{\text{eff}}$ de una tensión alterna se define de forma análoga. El valor eficaz permite calcular la potencia media en el resistor con las mismas fórmulas que en corriente continua, $P = R\,I_{\text{eff}}^2$.
:::

:::richiamo{titolo="Valor medio de una función"}
Sea $f$ una función continua en el intervalo $[a, b]$. El valor medio de $f$ en $[a, b]$ es el número $\dfrac{1}{b - a} \displaystyle\int_a^b f(x)\,dx$.
:::

::::teorema{#efficace-sinusoidale titolo="Valor eficaz de una magnitud sinusoidal"}
Para una corriente $i(t) = I_0 \sin(\omega t)$ y una tensión $v(t) = V_0 \sin(\omega t)$ se cumple que
$$
I_{\text{eff}} = \frac{I_0}{\sqrt{2}} ,
\qquad
V_{\text{eff}} = \frac{V_0}{\sqrt{2}} .
$$
Los valores indicados para la red eléctrica y los electrodomésticos son valores eficaces. Los instrumentos de medida de corriente alterna también indican valores eficaces. Por tanto, la tensión de red de $230\,\mathrm{V}$ tiene una amplitud de $V_0 = 230\sqrt{2}\,\mathrm{V} \approx 325\,\mathrm{V}$.

::grafico{f="2*sin(0.314*x);4*sin(0.314*x)^2" asintoti="y=2" xmin=0 xmax=42 ymin=-3 ymax=4.6 nomi="t," legenda="i(t);i^2(t)" titolo="Corriente de amplitud $I_0 = 2\,\mathrm{A}$ y frecuencia $50\,\mathrm{Hz}$, con $t$ en milisegundos, y su cuadrado. El valor medio de $i^2$ es $2\,\mathrm{A^2}$, la mitad del máximo $4\,\mathrm{A^2}$, de modo que $I_{\text{eff}} = \sqrt{2}\,\mathrm{A}$"}

:::dimostrazione
La idea es calcular el valor medio de $\sin^2(\omega t)$ durante un período $T$, con $\omega T = 2\pi$. Por la fórmula del ángulo doble $\cos(2x) = 1 - 2\sin^2 x$ se tiene $\sin^2(\omega t) = \dfrac{1 - \cos(2\omega t)}{2}$, de modo que
$$
\begin{aligned}
\frac{1}{T} \int_0^T \sin^2(\omega t)\,dt
&= \frac{1}{T} \int_0^T \frac{1}{2}\,dt - \frac{1}{2T} \int_0^T \cos(2\omega t)\,dt \\[6pt]
&= \frac{1}{2} - \frac{1}{2T} \left[ \frac{\sin(2\omega t)}{2\omega} \right]_0^T \\[6pt]
&= \frac{1}{2} - \frac{1}{2T} \cdot \frac{\sin(4\pi) - \sin 0}{2\omega} = \frac{1}{2} .
\end{aligned}
$$
La potencia instantánea disipada en un resistor de resistencia $R$ es $R\,i^2 = R\,I_0^2 \sin^2(\omega t)$, por lo que su valor medio durante un período es $\dfrac{1}{2} R\,I_0^2$. Por definición de valor eficaz, esta media es igual a $R\,I_{\text{eff}}^2$. Se obtiene así $I_{\text{eff}}^2 = \dfrac{I_0^2}{2}$ y $I_{\text{eff}} = \dfrac{I_0}{\sqrt{2}}$. Para la tensión, el cálculo es el mismo, con $V_0$ en lugar de $I_0$.
:::
::::

:::esempio{titolo="Un hervidor de agua conectado a la red"}
Un hervidor de $2000\,\mathrm{W}$ funciona con una tensión eficaz de $230\,\mathrm{V}$. La potencia media es $P = V_{\text{eff}}\,I_{\text{eff}}$, como en corriente continua, de modo que
$$
I_{\text{eff}} = \frac{P}{V_{\text{eff}}} = \frac{2000}{230}\,\mathrm{A} \approx 8{,}70\,\mathrm{A} ,
\qquad
R = \frac{V_{\text{eff}}^2}{P} = \frac{230^2}{2000}\,\Omega \approx 26{,}5\,\Omega .
$$
La amplitud de la corriente es $I_0 = \sqrt{2}\,I_{\text{eff}} \approx 12{,}3\,\mathrm{A}$, es decir, la corriente oscila entre $-12{,}3\,\mathrm{A}$ y $12{,}3\,\mathrm{A}$.
:::

## Circuitos puramente resistivos, inductivos y capacitivos

:::teorema{#circuito-resistivo titolo="Circuito puramente resistivo"}
Si la tensión entre los bornes de un resistor de resistencia $R$ es $v(t) = V_0 \sin(\omega t)$, la corriente es
$$
i(t) = \frac{V_0}{R} \sin(\omega t) .
$$
La corriente tiene una amplitud de $I_0 = \dfrac{V_0}{R}$ y está **en fase** con la tensión, es decir, las dos magnitudes se anulan a la vez y alcanzan sus máximos en los mismos instantes. El resultado se deduce de la primera ley de Ohm, que se cumple en todo instante. Al dividir las amplitudes entre $\sqrt{2}$ se obtiene $V_{\text{eff}} = R\,I_{\text{eff}}$. Por ejemplo, por un resistor de $46\,\Omega$ conectado a la red circula una corriente eficaz de $I_{\text{eff}} = \dfrac{230}{46}\,\mathrm{A} = 5{,}0\,\mathrm{A}$ y se disipa una potencia media de $P = 230 \cdot 5{,}0\,\mathrm{W} = 1{,}15\,\mathrm{kW}$.
:::

:::richiamo{titolo="Fem autoinducida"}
En un inductor de inductancia $L$ por el que circula una corriente $i(t)$ se induce una fem $\mathcal{E} = -L\,\dfrac{di}{dt}$.
:::

:::teorema{#circuito-induttivo titolo="Circuito puramente inductivo"}
Un generador de tensión alterna está conectado a un inductor ideal, es decir, de resistencia despreciable, cuya inductancia es $L$. Si la corriente es $i(t) = I_0 \sin(\omega t)$, la tensión entre los bornes del inductor es
$$
v(t) = \omega L I_0 \cos(\omega t) = X_L I_0 \sin\left( \omega t + \frac{\pi}{2} \right) ,
\qquad
X_L = \omega L .
$$
La tensión se **adelanta** $\dfrac{\pi}{2}$ a la corriente, es decir, alcanza su máximo un cuarto de período antes. De forma equivalente, la corriente se retrasa $\dfrac{\pi}{2}$ respecto a la tensión. La magnitud $X_L$ se llama **reactancia inductiva** y se mide en ohmios, ya que $1\,\mathrm{H} = 1\,\mathrm{V \cdot s/A}$. Las amplitudes y los valores eficaces se relacionan mediante $V_0 = X_L I_0$ y $V_{\text{eff}} = X_L I_{\text{eff}}$, como en la ley de Ohm.

El resultado se deduce de la ley de las mallas. La resistencia del circuito es nula, por lo que la tensión del generador y la fem autoinducida suman cero, es decir, $v = L\,\dfrac{di}{dt}$. Al derivar $i(t)$ se obtiene la fórmula. Por ejemplo, un inductor de $0{,}30\,\mathrm{H}$ conectado a la red tiene $X_L = 314 \cdot 0{,}30\,\Omega \approx 94{,}2\,\Omega$ y por él circula una corriente eficaz de $I_{\text{eff}} = \dfrac{230}{94{,}2}\,\mathrm{A} \approx 2{,}44\,\mathrm{A}$.

::grafico{f="1.5*cos(x);sin(x)" segmenti="6.283,0,6.283,1.5;7.854,0,7.854,1" xmin=0 xmax=13 ymin=-2 ymax=2.2 nomi="ωt," legenda="v(t);i(t)" titolo="En el circuito puramente inductivo, la tensión alcanza el máximo en $\omega t = 2\pi$ y la corriente un cuarto de período después, en $\omega t = \dfrac{5\pi}{2}$. La corriente se retrasa $\dfrac{\pi}{2}$"}

:::

:::teorema{#circuito-capacitivo titolo="Circuito puramente capacitivo"}
Si la tensión entre los bornes de un condensador de capacidad $C$ es $v(t) = V_0 \sin(\omega t)$, la corriente del circuito es
$$
i(t) = \omega C V_0 \cos(\omega t) = \frac{V_0}{X_C} \sin\left( \omega t + \frac{\pi}{2} \right) ,
\qquad
X_C = \frac{1}{\omega C} .
$$
La corriente se **adelanta** $\dfrac{\pi}{2}$ a la tensión. La magnitud $X_C$ se llama **reactancia capacitiva** y se mide en ohmios. Se cumple que $V_{\text{eff}} = X_C I_{\text{eff}}$.

El resultado se deduce de la relación entre la carga y la tensión del condensador. En cada instante, la carga de las placas es $q = C v = C V_0 \sin(\omega t)$ y la corriente en los cables es su derivada, $i = \dfrac{dq}{dt}$. Las cargas no atraviesan el dieléctrico. La corriente circula por los cables porque las placas se cargan y se descargan dos veces por período. Por ejemplo, un condensador de $20\,\mu\mathrm{F}$ conectado a la red tiene $X_C = \dfrac{1}{314 \cdot 20 \cdot 10^{-6}}\,\Omega \approx 159\,\Omega$ y la corriente eficaz es $I_{\text{eff}} = \dfrac{230}{159}\,\mathrm{A} \approx 1{,}45\,\mathrm{A}$.

::grafico{f="1.5*sin(x);cos(x)" segmenti="7.854,0,7.854,1.5;6.283,0,6.283,1" xmin=0 xmax=13 ymin=-2 ymax=2.2 nomi="ωt," legenda="v(t);i(t)" titolo="En el circuito puramente capacitivo, la corriente alcanza el máximo en $\omega t = 2\pi$ y la tensión un cuarto de período después. La corriente se adelanta $\dfrac{\pi}{2}$"}

:::

:::osservazione{#reattanze-frequenza titolo="Reactancias y frecuencia"}
La reactancia inductiva $X_L = 2\pi f L$ es proporcional a la frecuencia, mientras que la reactancia capacitiva $X_C = \dfrac{1}{2\pi f C}$ es inversamente proporcional a ella. A $5\,\mathrm{kHz}$, cien veces la frecuencia de la red, el inductor de $0{,}30\,\mathrm{H}$ tiene $X_L \approx 9{,}42\,\mathrm{k\Omega}$ y el condensador de $20\,\mu\mathrm{F}$ tiene $X_C \approx 1{,}59\,\Omega$. En el límite de la corriente continua, es decir, cuando $f$ tiende a $0$, la reactancia capacitiva tiende a infinito y el condensador abre el circuito, mientras que la reactancia inductiva tiende a $0$ y el inductor ideal se comporta como un cable.
:::

## Fasores

:::definizione{#fasori titolo="Fasor"}
A una magnitud sinusoidal $a(t) = A_0 \sin(\omega t + \alpha)$ se le asocia un vector, llamado **fasor**, de longitud $A_0$, que forma con el eje $x$ un ángulo $\omega t + \alpha$. El fasor gira en sentido antihorario con velocidad angular $\omega$ y su componente sobre el eje $y$ es $A_0 \sin(\omega t + \alpha) = a(t)$, es decir, el valor instantáneo de la magnitud.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" uguale=1 vettori="0,0,1.638,1.147,A₀" segmenti="1.638,1.147,0,1.147;0,0,1.9,0" punti="0,1.147,pieno" etichette="0.55,0.12,ωt + α;-0.75,1.25,a(t)" legenda=0 xmin=-3 xmax=3 ymin=-3 ymax=3 titolo="El fasor de $a(t) = A_0 \sin(\omega t + \alpha)$ gira en sentido antihorario. Su componente sobre el eje $y$ es el valor instantáneo $a(t)$"}

Los fasores permiten comparar y sumar magnitudes sinusoidales de igual frecuencia angular. Dos fasores con la misma $\omega$ giran juntos, de modo que el ángulo entre ellos se mantiene constante y representa el **desfase** entre ambas magnitudes. Además, la componente $y$ de una suma de vectores es la suma de sus componentes. Por tanto, el fasor de la suma de dos magnitudes es la suma vectorial de sus fasores. Por ejemplo, el fasor de $5 \sin(\omega t) + 12 \sin\left( \omega t + \dfrac{\pi}{2} \right)$ es la suma de dos vectores perpendiculares de longitudes $5$ y $12$, por lo que la expresión representa una sinusoide de amplitud $\sqrt{5^2 + 12^2} = 13$ y fase inicial $\arctan \dfrac{12}{5} \approx 67^\circ$.
:::

:::osservazione{#fasori-componenti titolo="Fasores de tensión y corriente en los tres circuitos"}
Los fasores se dibujan en el instante $t = 0$. A menudo se toman como longitudes los valores eficaces en lugar de las amplitudes, pues ambos difieren en un factor $\sqrt{2}$ y los ángulos se mantienen. Los teoremas sobre los circuitos de un solo componente permiten determinar la posición del fasor de la tensión respecto al de la corriente.

- En el resistor, los dos fasores tienen la misma dirección y el mismo sentido.
- En el inductor, el fasor de la tensión está girado $90^\circ$ en sentido antihorario respecto al de la corriente.
- En el condensador, el fasor de la tensión está girado $90^\circ$ en sentido horario respecto al de la corriente.
:::

## Circuito RLC en serie

:::teorema{#impedenza-rlc titolo="Impedancia del circuito RLC en serie"}
Un generador de tensión alterna alimenta un resistor $R$, un inductor $L$ y un condensador $C$ conectados en serie. En régimen permanente, la corriente es $i(t) = I_0 \sin(\omega t)$ y la tensión del generador es $v(t) = V_0 \sin(\omega t + \varphi)$, con
$$
V_0 = Z\,I_0 ,
\qquad
Z = \sqrt{R^2 + (X_L - X_C)^2} ,
\qquad
\tan\varphi = \frac{X_L - X_C}{R} ,
$$
donde $X_L = \omega L$, $X_C = \dfrac{1}{\omega C}$ y $\varphi$ está comprendido entre $-\dfrac{\pi}{2}$ y $\dfrac{\pi}{2}$. La magnitud $Z$ se llama **impedancia** del circuito y se mide en ohmios. La misma relación se cumple entre los valores eficaces, $V_{\text{eff}} = Z\,I_{\text{eff}}$. El ángulo $\varphi$ es el **desfase** entre la tensión y la corriente. El teorema también se aplica a un circuito $RL$, con $X_C = 0$, y a un circuito $RC$, con $X_L = 0$.

El resultado se obtiene mediante fasores. Los tres componentes están en serie, por lo que circula la misma corriente por todos ellos. Su fasor se dibuja a lo largo del eje $x$. El fasor de la tensión en el resistor, de longitud $R\,I_0$, tiene la misma dirección. Los fasores de las tensiones en el inductor y en el condensador, de longitudes $X_L I_0$ y $X_C I_0$, son perpendiculares al de la corriente y tienen sentidos opuestos. La tensión del generador es la suma de las tres tensiones, así que su fasor es la hipotenusa de un triángulo rectángulo de catetos $R\,I_0$ y $(X_L - X_C)\,I_0$. Por el teorema de Pitágoras, $V_0^2 = R^2 I_0^2 + (X_L - X_C)^2 I_0^2 = Z^2 I_0^2$, y la tangente del ángulo entre la hipotenusa y el eje $x$ es $\dfrac{X_L - X_C}{R}$.
:::

:::esempio{titolo="Un circuito RLC conectado a la red"}
Un resistor de $60\,\Omega$, un inductor de $0{,}40\,\mathrm{H}$ y un condensador de $50\,\mu\mathrm{F}$ se conectan en serie a la red, con $V_{\text{eff}} = 230\,\mathrm{V}$ y $f = 50\,\mathrm{Hz}$. Las reactancias son
$$
X_L = 314 \cdot 0{,}40\,\Omega \approx 126\,\Omega ,
\qquad
X_C = \frac{1}{314 \cdot 50 \cdot 10^{-6}}\,\Omega \approx 63{,}7\,\Omega ,
$$
por lo que $X_L - X_C \approx 62{,}0\,\Omega$ y
$$
Z = \sqrt{60^2 + 62{,}0^2}\,\Omega \approx 86{,}3\,\Omega ,
\qquad
I_{\text{eff}} = \frac{230}{86{,}3}\,\mathrm{A} \approx 2{,}67\,\mathrm{A} ,
\qquad
\varphi = \arctan \frac{62{,}0}{60} \approx 46^\circ .
$$
Las tensiones eficaces en los componentes son $V_R = R\,I_{\text{eff}} \approx 160\,\mathrm{V}$, $V_L = X_L I_{\text{eff}} \approx 335\,\mathrm{V}$ y $V_C = X_C I_{\text{eff}} \approx 170\,\mathrm{V}$.

::grafico{assi=0 uguale=1 vettori="0,0,1.6,0,VR;0,0,0,3.35,VL;0,0,0,-1.7,VC;0,0,1.6,1.65,V" segmenti="1.6,0,1.6,1.65;0,1.65,1.6,1.65" etichette="0.42,0.18,φ" xmin=-1.6 xmax=3.6 ymin=-2.2 ymax=3.8 titolo="Fasores de las tensiones eficaces, en centenas de voltios. El fasor $V_R$ tiene la dirección de la corriente, $V_L$ y $V_C$ son perpendiculares a ella y de sentidos opuestos. La suma de los tres, $V$, forma con la corriente un ángulo $\varphi \approx 46^\circ$"}

:::

:::attenzione{#tensioni-sfasate}
Las tensiones eficaces en componentes conectados en serie no se suman como números, porque las tensiones están desfasadas entre sí. En el ejemplo anterior, $V_R + V_L + V_C \approx 665\,\mathrm{V}$, mientras que el generador suministra $230\,\mathrm{V}$. La relación correcta es la que se establece entre los fasores, $V_{\text{eff}} = \sqrt{V_R^2 + (V_L - V_C)^2} = \sqrt{160^2 + 165^2}\,\mathrm{V} \approx 230\,\mathrm{V}$. La tensión en el inductor, $335\,\mathrm{V}$, es mayor que la del generador.
:::

:::osservazione{#carattere-circuito titolo="Circuitos inductivos y capacitivos"}
El signo del desfase depende de cuál de las reactancias sea mayor.

- Si $X_L > X_C$, entonces $\varphi > 0$ y la corriente se retrasa respecto a la tensión. El circuito se denomina **inductivo**.
- Si $X_L < X_C$, entonces $\varphi < 0$ y la corriente se adelanta a la tensión. El circuito se denomina **capacitivo**.
- Si $X_L = X_C$, entonces $\varphi = 0$ y $Z = R$, por lo que la corriente y la tensión están en fase, como en un resistor.

El circuito del ejemplo, con $X_L \approx 126\,\Omega$ y $X_C \approx 63{,}7\,\Omega$, es inductivo.
:::

## Resonancia

:::teorema{#risonanza titolo="Resonancia del circuito RLC en serie"}
En un circuito $RLC$ en serie alimentado con una tensión eficaz fija y una frecuencia variable, la corriente eficaz es máxima cuando $X_L = X_C$, es decir, para la frecuencia angular y la frecuencia dadas por
$$
\omega_0 = \frac{1}{\sqrt{LC}} ,
\qquad
f_0 = \frac{1}{2\pi\sqrt{LC}} .
$$
Esta condición se llama **resonancia**. En resonancia, $Z = R$, $\varphi = 0$ y $I_{\text{eff}} = \dfrac{V_{\text{eff}}}{R}$. El resultado se deduce de la fórmula de la impedancia. El término $R^2$ no depende de la frecuencia y el término $(X_L - X_C)^2$ es positivo o nulo. Por tanto, $Z$ es mínima y la corriente es máxima cuando $X_L - X_C = 0$. La igualdad $\omega L = \dfrac{1}{\omega C}$ equivale a $\omega^2 = \dfrac{1}{LC}$.

La resonancia permite seleccionar una frecuencia. Un receptor de radio sintoniza una emisora ajustando la capacidad de un circuito hasta que $f_0$ coincide con la frecuencia de la emisora. Si $L = 0{,}20\,\mathrm{mH}$, para sintonizar una emisora de $900\,\mathrm{kHz}$ se necesita
$$
C = \frac{1}{4\pi^2 f_0^2 L} = \frac{1}{4\pi^2 \cdot \left( 9{,}0 \cdot 10^5 \right)^2 \cdot 2{,}0 \cdot 10^{-4}}\,\mathrm{F} \approx 1{,}6 \cdot 10^{-10}\,\mathrm{F} .
$$
:::

:::esempio{titolo="Curva de resonancia"}
Un circuito con $L = 0{,}050\,\mathrm{H}$ y $C = 20\,\mu\mathrm{F}$ se alimenta con $V_{\text{eff}} = 20\,\mathrm{V}$. La frecuencia angular de resonancia es
$$
\omega_0 = \frac{1}{\sqrt{0{,}050 \cdot 20 \cdot 10^{-6}}}\,\mathrm{rad/s} = \frac{1}{\sqrt{1{,}0 \cdot 10^{-6}}}\,\mathrm{rad/s} = 1{,}0 \cdot 10^3\,\mathrm{rad/s} ,
$$
es decir, $f_0 \approx 159\,\mathrm{Hz}$. Con $R = 10\,\Omega$, la corriente eficaz en resonancia es $\dfrac{20}{10}\,\mathrm{A} = 2{,}0\,\mathrm{A}$ y con $R = 20\,\Omega$ es $1{,}0\,\mathrm{A}$. Lejos de la resonancia, la reactancia $|X_L - X_C|$ es mucho mayor que $R$, por lo que las dos corrientes son casi iguales.

::grafico{f="20/sqrt(100+(50*x-50/x)^2)+0*sqrt(x);20/sqrt(400+(50*x-50/x)^2)+0*sqrt(x)" asintoti="x=1" xmin=0 xmax=3.2 ymin=-0.5 ymax=2.6 nomi="ω,I" legenda="R = 10\,\Omega;R = 20\,\Omega" titolo="Corriente eficaz en amperios en función de la frecuencia angular, con $\omega$ en $10^3\,\mathrm{rad/s}$, para $L = 0{,}050\,\mathrm{H}$, $C = 20\,\mu\mathrm{F}$ y $V_{\text{eff}} = 20\,\mathrm{V}$. El máximo se alcanza en $\omega_0 = 1{,}0 \cdot 10^3\,\mathrm{rad/s}$. Con la resistencia menor, el pico es más alto y más estrecho"}

:::

:::osservazione{#tensioni-risonanza titolo="Tensiones en el inductor y en el condensador en resonancia"}
En resonancia, las tensiones en el inductor y en el condensador tienen el mismo valor eficaz $X_L I_{\text{eff}} = X_C I_{\text{eff}}$ y están en oposición de fase. Por tanto, su suma es nula en todo instante y toda la tensión del generador aparece entre los bornes del resistor. Cada una de esas dos tensiones puede ser mucho mayor que la del generador. En el circuito de la curva de resonancia, con $R = 10\,\Omega$, se tiene $X_L = 1{,}0 \cdot 10^3 \cdot 0{,}050\,\Omega = 50\,\Omega$ y, por tanto, $V_L = V_C = 50 \cdot 2{,}0\,\mathrm{V} = 100\,\mathrm{V}$, cinco veces la tensión del generador.
:::

## Potencia media y factor de potencia

:::teorema{#potenza-media titolo="Potencia media en corriente alterna"}
Un circuito con tensión eficaz $V_{\text{eff}}$, corriente eficaz $I_{\text{eff}}$ y desfase $\varphi$ entre la tensión y la corriente absorbe una potencia media de
$$
P = V_{\text{eff}}\, I_{\text{eff}} \cos\varphi .
$$
La fórmula se obtiene calculando el valor medio de la potencia instantánea $v(t)\,i(t)$ a lo largo de un período, con el mismo procedimiento que se usó para calcular el valor medio de $\sin^2(\omega t)$. En un resistor, $\varphi = 0$ y $P = V_{\text{eff}} I_{\text{eff}}$. En un inductor o un condensador ideales, $\varphi = \pm\dfrac{\pi}{2}$, por lo que $\cos\varphi = 0$ y $P = 0$, ya que la energía almacenada durante un cuarto de período se devuelve al generador en el cuarto siguiente. Por ejemplo, un motor alimentado a $230\,\mathrm{V}$, con corriente eficaz $4{,}0\,\mathrm{A}$ y desfase $\varphi = 30^\circ$, absorbe $P = 230 \cdot 4{,}0 \cdot \cos 30^\circ\,\mathrm{W} \approx 797\,\mathrm{W}$.
:::

:::definizione{#fattore-di-potenza titolo="Factor de potencia"}
El número $\cos\varphi$ se llama **factor de potencia** del circuito y está comprendido entre $0$ y $1$. En el circuito $RLC$ en serie, del triángulo de fasores se deduce que $\cos\varphi = \dfrac{R}{Z}$ y, como $V_{\text{eff}} = Z\,I_{\text{eff}}$, se obtiene
$$
P = Z\,I_{\text{eff}} \cdot I_{\text{eff}} \cdot \frac{R}{Z} = R\,I_{\text{eff}}^2 .
$$
Por tanto, toda la potencia media se disipa en el resistor. En el circuito $RLC$ conectado a la red se tiene $\cos\varphi = \dfrac{60}{86{,}3} \approx 0{,}70$ y $P = 60 \cdot 2{,}67^2\,\mathrm{W} \approx 4{,}3 \cdot 10^2\,\mathrm{W}$.

El factor de potencia también es importante para las empresas distribuidoras de energía. Un aparato que absorbe una potencia $P$ a una tensión $V_{\text{eff}}$ requiere una corriente $I_{\text{eff}} = \dfrac{P}{V_{\text{eff}} \cos\varphi}$, tanto mayor cuanto menor es $\cos\varphi$. Una corriente mayor disipa más energía en los cables de la línea. Por eso, los operadores de la red piden a los usuarios industriales un factor de potencia próximo a $1$.
:::

## El transformador

:::teorema{#trasformatore titolo="Transformador ideal"}
Un **transformador** consta de dos bobinas enrolladas sobre el mismo núcleo de hierro. El **primario**, con $N_1$ espiras, está conectado al generador y el **secundario**, con $N_2$ espiras, está conectado a la carga. Un transformador es ideal si todo el flujo magnético atraviesa ambas bobinas, la resistencia de estas es despreciable y no hay pérdidas de energía en el núcleo. En un transformador ideal, las tensiones y las corrientes eficaces cumplen las relaciones
$$
\frac{V_2}{V_1} = \frac{N_2}{N_1} ,
\qquad
\frac{I_2}{I_1} = \frac{N_1}{N_2} .
$$
La primera relación se deduce de la ley de Faraday-Neumann. El mismo flujo $\Phi_B(t)$ atraviesa cada espira de ambos devanados, por lo que las fem inducidas son $-N_1 \dfrac{d\Phi_B}{dt}$ y $-N_2 \dfrac{d\Phi_B}{dt}$, y su cociente es $\dfrac{N_2}{N_1}$. La segunda relación se deduce de la conservación de la energía, ya que la potencia $V_1 I_1$ suministrada al primario es igual a la potencia $V_2 I_2$ entregada a la carga.

::grafico{assi=0 uguale=1 poligoni="0,0 0.8,0 0.8,4 0,4;5.2,0 6,0 6,4 5.2,4;0.8,3.2 5.2,3.2 5.2,4 0.8,4;0.8,0 5.2,0 5.2,0.8 0.8,0.8" linee="-1.2,1 -0.3,1 1.1,1.33 -0.3,1.67 1.1,2 -0.3,2.33 1.1,2.67 -0.3,3 -1.2,3;7.2,1.4 6.3,1.4 4.9,1.7 6.3,2 4.9,2.3 6.3,2.6 7.2,2.6" punti="-1.2,1,vuoto;-1.2,3,vuoto;7.2,1.4,vuoto;7.2,2.6,vuoto" vettori="2.5,3.6,3.5,3.6,Φ" etichette="-1.9,1.9,V₁;7.4,1.9,V₂;0.1,4.4,N₁;5.3,4.4,N₂" legenda=0 xmin=-2.2 xmax=8 ymin=-0.4 ymax=4.9 titolo="En el transformador, el primario de $N_1$ espiras y el secundario de $N_2$ espiras están enrollados sobre el mismo núcleo de hierro, que guía el flujo magnético $\Phi_B$ de una bobina a la otra"}

Un transformador con $N_2 > N_1$ eleva la tensión y reduce la corriente. Si $N_2 < N_1$, reduce la tensión y aumenta la corriente. Por ejemplo, una fuente de alimentación que reduce la tensión de $230\,\mathrm{V}$ a $12\,\mathrm{V}$, con $N_1 = 1150$, tiene $N_2 = 1150 \cdot \dfrac{12}{230} = 60$ espiras en el secundario. Si la carga absorbe $2{,}0\,\mathrm{A}$, por el primario circula una corriente de $I_1 = 2{,}0 \cdot \dfrac{60}{1150}\,\mathrm{A} \approx 0{,}10\,\mathrm{A}$.
:::

:::attenzione
Un transformador alimentado con tensión continua no genera tensión en el secundario en régimen permanente. La corriente del primario es entonces constante, por lo que el flujo en el núcleo también lo es y no induce ninguna fem en el secundario. Una pila de $9\,\mathrm{V}$ conectada al primario de un transformador con $N_2 = 10\,N_1$ da lugar a una tensión nula en el secundario, en vez de $90\,\mathrm{V}$.
:::

:::osservazione{#trasporto-energia titolo="Transporte de energía eléctrica a alta tensión"}
Una central transmite una potencia $P$ por una línea de resistencia $R_\ell$, con tensión eficaz $V$ y factor de potencia $1$. Por la línea circula una corriente $I = \dfrac{P}{V}$ y la potencia disipada en los cables por efecto Joule es
$$
P_{\text{perdida}} = R_\ell\, I^2 = \frac{R_\ell\, P^2}{V^2} .
$$
Para una misma potencia transmitida, la potencia perdida es inversamente proporcional al cuadrado de la tensión. Con $P = 2{,}0\,\mathrm{MW}$ y $R_\ell = 4{,}0\,\Omega$, a $20\,\mathrm{kV}$ la corriente es $100\,\mathrm{A}$ y se pierden $40\,\mathrm{kW}$. A $200\,\mathrm{kV}$ la corriente es $10\,\mathrm{A}$ y se pierden $400\,\mathrm{W}$. Por eso, la energía eléctrica se transporta a alta tensión. Los transformadores elevan la tensión a la salida de la central y la reducen cerca de los consumidores. La posibilidad de hacerlo es una de las razones por las que la red eléctrica funciona con corriente alterna.
:::

## El circuito LC y las oscilaciones eléctricas

:::richiamo{titolo="Teorema de existencia y unicidad para ecuaciones de segundo orden"}
Sean $a$, $b$, $c$ números reales con $a \neq 0$ y sean $y_0$, $y_1$ números reales. Entonces la ecuación $a\,y'' + b\,y' + c\,y = 0$ tiene una única solución que satisface las condiciones $y(0) = y_0$ y $y'(0) = y_1$.
:::

::::teorema{#circuito-lc titolo="Oscilaciones del circuito LC"}
Un condensador de capacidad $C$, con carga inicial $Q_0$, se conecta en el instante $t = 0$ a un inductor ideal de inductancia $L$ en un circuito de resistencia despreciable. Sea $q(t)$ la carga de la placa inicialmente positiva y sea $i = \dfrac{dq}{dt}$ la corriente. Entonces
$$
q(t) = Q_0 \cos(\omega_0 t) ,
\qquad
i(t) = -\omega_0 Q_0 \sin(\omega_0 t) ,
\qquad
\omega_0 = \frac{1}{\sqrt{LC}} .
$$
La carga y la corriente oscilan con una **frecuencia angular propia** $\omega_0$, igual a la frecuencia angular de resonancia del circuito $RLC$, con período $T = 2\pi\sqrt{LC}$ y frecuencia $f_0 = \dfrac{1}{2\pi\sqrt{LC}}$. La corriente tiene una amplitud de $I_0 = \omega_0 Q_0$ y está desfasada un cuarto de período respecto a la carga. Por ejemplo, con $L = 0{,}25\,\mathrm{H}$ y $C = 4{,}0\,\mu\mathrm{F}$ se tiene $\omega_0 = \dfrac{1}{\sqrt{1{,}0 \cdot 10^{-6}}}\,\mathrm{rad/s} = 1{,}0 \cdot 10^3\,\mathrm{rad/s}$, $f_0 \approx 159\,\mathrm{Hz}$ y $T \approx 6{,}28\,\mathrm{ms}$. Si el condensador se ha cargado a $5{,}0\,\mathrm{V}$, se tiene $Q_0 = C V_0 = 20\,\mu\mathrm{C}$ y $I_0 = 1{,}0 \cdot 10^3 \cdot 20 \cdot 10^{-6}\,\mathrm{A} = 20\,\mathrm{mA}$.

::grafico{f="20*cos(x);-20*sin(x)" xmin=0 xmax=13 ymin=-24 ymax=30 nomi="t," legenda="q(t);i(t)" titolo="Carga en $\mu\mathrm{C}$ y corriente en $\mathrm{mA}$ en el circuito LC con $\omega_0 = 1{,}0 \cdot 10^3\,\mathrm{rad/s}$ y $Q_0 = 20\,\mu\mathrm{C}$, con $t$ en milisegundos. El módulo de la corriente es máximo cuando el condensador está descargado"}

:::dimostrazione
En el circuito no hay generadores ni resistencias, por lo que, según la ley de las mallas, la tensión $\dfrac{q}{C}$ entre los bornes del condensador y la tensión $L\,\dfrac{di}{dt}$ entre los bornes del inductor suman cero. Como $i = \dfrac{dq}{dt}$, se tiene $\dfrac{di}{dt} = q''(t)$ y la carga satisface la ecuación diferencial
$$
L\,q''(t) + \frac{q(t)}{C} = 0 .
$$
Se comprueba por sustitución que $q(t) = Q_0 \cos(\omega_0 t)$ es una solución. Las derivadas son $q'(t) = -\omega_0 Q_0 \sin(\omega_0 t)$ y $q''(t) = -\omega_0^2 Q_0 \cos(\omega_0 t)$, por lo que
$$
L\,q'' + \frac{q}{C} = \left( -L\,\omega_0^2 + \frac{1}{C} \right) Q_0 \cos(\omega_0 t) = \left( -\frac{L}{LC} + \frac{1}{C} \right) Q_0 \cos(\omega_0 t) = 0 .
$$
En el instante inicial, el condensador tiene una carga $Q_0$ y la corriente es nula, por lo que las condiciones iniciales son $q(0) = Q_0$ y $q'(0) = 0$. La función obtenida cumple ambas condiciones. Por el teorema de existencia y unicidad estudiado en el tema de ecuaciones diferenciales de Matemáticas de 5.º curso, esta es la única solución. La corriente es la derivada $q'(t)$.
:::
::::

:::osservazione{#energia-lc titolo="Energía en el circuito LC"}
En el circuito LC, la energía pasa del campo eléctrico del condensador al campo magnético del inductor y viceversa. La suma de ambas energías permanece constante. En efecto, por las leyes del teorema y con $L\,\omega_0^2 = \dfrac{1}{C}$,
$$
\frac{q^2}{2C} + \frac{1}{2} L i^2 = \frac{Q_0^2}{2C} \cos^2(\omega_0 t) + \frac{1}{2} L\,\omega_0^2 Q_0^2 \sin^2(\omega_0 t) = \frac{Q_0^2}{2C} \left( \cos^2(\omega_0 t) + \sin^2(\omega_0 t) \right) = \frac{Q_0^2}{2C} .
$$
Cuando el condensador está descargado, toda la energía se encuentra en el inductor, así que $\dfrac{1}{2} L I_0^2 = \dfrac{Q_0^2}{2C}$. En el circuito con $L = 0{,}25\,\mathrm{H}$ y $C = 4{,}0\,\mu\mathrm{F}$, con el condensador cargado a $5{,}0\,\mathrm{V}$, la energía es $\dfrac{1}{2} C V_0^2 = 50\,\mu\mathrm{J}$ y, en efecto, $\dfrac{1}{2} \cdot 0{,}25 \cdot \left( 0{,}020 \right)^2\,\mathrm{J} = 50\,\mu\mathrm{J}$. En un circuito real, la resistencia de los cables disipa energía por efecto Joule y las oscilaciones se amortiguan.
:::

:::osservazione{#analogia-massa-molla titolo="Analogía con el sistema masa-muelle"}
La ecuación $L\,q'' + \dfrac{q}{C} = 0$ tiene la misma forma que la ecuación $m\,x'' + k\,x = 0$ de una masa $m$ unida a un muelle de constante elástica $k$. Por eso, se puede establecer una correspondencia término a término entre ambas situaciones.

| Masa y muelle | Circuito LC |
| --- | --- |
| posición $x$ | carga $q$ |
| velocidad $v = x'$ | corriente $i = q'$ |
| masa $m$ | inductancia $L$ |
| constante elástica $k$ | inverso de la capacidad $\dfrac{1}{C}$ |
| energía cinética $\dfrac{1}{2} m v^2$ | energía magnética $\dfrac{1}{2} L i^2$ |
| energía elástica $\dfrac{1}{2} k x^2$ | energía eléctrica $\dfrac{q^2}{2C}$ |

Por ejemplo, la frecuencia angular $\sqrt{\dfrac{k}{m}}$ del sistema masa-muelle corresponde a $\sqrt{\dfrac{1}{LC}}$. La inductancia desempeña el papel de la masa, pues se opone a las variaciones de la corriente al igual que la masa se opone a las variaciones de la velocidad.
:::
