---
titolo: Corriente eléctrica y circuitos de corriente continua
sommario: Qué son la intensidad y la densidad de corriente, cómo relacionan la corriente y la tensión la ley de Ohm y la resistividad, cuánta potencia disipa una resistencia, cómo se resuelve un circuito con generadores reales y resistencias en serie y en paralelo mediante las leyes de Kirchhoff, y cómo se cargan y descargan los condensadores en un circuito RC.
---

## Corriente eléctrica y densidad de corriente

En todo el tema los conductores son metálicos y homogéneos y los hilos de conexión tienen una resistencia despreciable. Las corrientes son estacionarias, salvo en el circuito RC, donde varían con suficiente lentitud para que puedan aplicarse en cada instante las leyes del régimen estacionario.

:::definizione{#corrente-elettrica titolo="Intensidad de corriente"}
Un movimiento ordenado de cargas se denomina **corriente eléctrica**. Si a través de una sección de un conductor pasa la carga $\Delta q$ en el intervalo de tiempo $\Delta t$, la intensidad de corriente media es $\dfrac{\Delta q}{\Delta t}$. La **intensidad de corriente** instantánea es
$$
i(t) = \frac{dq}{dt} ,
$$
y cuando no varía con el tiempo se representa por $I$. En el Sistema Internacional se mide en amperios, $1\,\mathrm{A} = 1\,\mathrm{C/s}$. El sentido convencional de la corriente es aquel en el que se mueven las cargas positivas. En los metales los portadores de carga son electrones que se mueven en sentido opuesto.

De la definición se deduce que la carga que atraviesa la sección entre los instantes $t_1$ y $t_2$ es $q = \displaystyle\int_{t_1}^{t_2} i(t)\,dt$, es decir, el área bajo la gráfica de $i(t)$. Una corriente constante de $3{,}0\,\mathrm{A}$ transporta en un minuto la carga $3{,}0 \cdot 60\,\mathrm{C} = 180\,\mathrm{C}$, equivalente a la de $\dfrac{180}{1{,}60 \cdot 10^{-19}} \approx 1{,}1 \cdot 10^{21}$ electrones.
:::

:::richiamo{titolo="Flujo de un campo vectorial"}
El flujo de un campo vectorial $\vec{J}$ a través de una superficie $S$ orientada por la normal $\hat{n}$ es la integral de superficie $\displaystyle\iint_S \vec{J} \cdot \hat{n}\,dA$. Véase el tema sobre superficies, flujos y teoremas de Gauss y Stokes de Cálculo II.
:::

:::definizione{#densita-di-corrente titolo="Densidad de corriente"}
La **densidad de corriente** $\vec{J}$ es el vector que en cada punto del conductor tiene la dirección y el sentido del movimiento de las cargas positivas y cuyo módulo es la corriente por unidad de área a través de una pequeña superficie perpendicular a esa dirección. La intensidad de corriente a través de una sección $S$ es el flujo de $\vec{J}$:
$$
I = \iint_S \vec{J} \cdot \hat{n}\,dA .
$$
Si $\vec{J}$ es uniforme y perpendicular a la sección de área $A$, el flujo se reduce a $I = J A$. La unidad de medida es $\mathrm{A/m^2}$. La intensidad de corriente describe el conductor en su conjunto y la densidad de corriente describe el movimiento de las cargas punto por punto. Por ejemplo, una corriente de $2{,}0\,\mathrm{A}$ en un hilo de sección $1{,}0\,\mathrm{mm^2}$ tiene una densidad $J = \dfrac{2{,}0}{1{,}0 \cdot 10^{-6}}\,\mathrm{A/m^2} = 2{,}0 \cdot 10^{6}\,\mathrm{A/m^2}$.
:::

::::teorema{#velocita-di-deriva titolo="Densidad de corriente y velocidad de deriva"}
Consideremos un conductor con $n$ portadores de carga por unidad de volumen, cada uno con carga $q$, que se mueven con una velocidad media $\vec{v}_d$, denominada **velocidad de deriva**. Entonces
$$
\vec{J} = n q\, \vec{v}_d .
$$
En los metales $q = -e$, por lo que $\vec{J}$ y $\vec{v}_d$ tienen sentidos opuestos y en un hilo de sección $A$ se tiene $v_d = \dfrac{I}{n e A}$. La velocidad de deriva es muy pequeña. En un hilo de cobre con $n = 8{,}5 \cdot 10^{28}\,\mathrm{m^{-3}}$, sección $1{,}0\,\mathrm{mm^2}$ y corriente $2{,}0\,\mathrm{A}$, vale
$$
v_d = \frac{2{,}0}{8{,}5 \cdot 10^{28} \cdot 1{,}60 \cdot 10^{-19} \cdot 1{,}0 \cdot 10^{-6}}\,\mathrm{m/s} \approx 1{,}5 \cdot 10^{-4}\,\mathrm{m/s} .
$$
Aun así, una lámpara se enciende en cuanto se cierra el interruptor, porque el campo eléctrico se establece a lo largo de todo el hilo en un tiempo muy breve y pone en movimiento casi simultáneamente los electrones de cada tramo del circuito.

::grafico{assi=0 uguale=1 poligoni="3,-1 4.6,-1 4.6,1 3,1" linee="0,1 7,1;0,-1 7,-1;0.35,0 0.343,0.195 0.323,0.383 0.291,0.556 0.247,0.707 0.194,0.831 0.134,0.924 0.068,0.981 0,1 -0.068,0.981 -0.134,0.924 -0.194,0.831 -0.247,0.707 -0.291,0.556 -0.323,0.383 -0.343,0.195 -0.35,0 -0.343,-0.195 -0.323,-0.383 -0.291,-0.556 -0.247,-0.707 -0.194,-0.831 -0.134,-0.924 -0.068,-0.981 0,-1 0.068,-0.981 0.134,-0.924 0.194,-0.831 0.247,-0.707 0.291,-0.556 0.323,-0.383 0.343,-0.195 0.35,0;3.35,0 3.343,0.195 3.323,0.383 3.291,0.556 3.247,0.707 3.194,0.831 3.134,0.924 3.068,0.981 3,1 2.932,0.981 2.866,0.924 2.806,0.831 2.753,0.707 2.709,0.556 2.677,0.383 2.657,0.195 2.65,0 2.657,-0.195 2.677,-0.383 2.709,-0.556 2.753,-0.707 2.806,-0.831 2.866,-0.924 2.932,-0.981 3,-1 3.068,-0.981 3.134,-0.924 3.194,-0.831 3.247,-0.707 3.291,-0.556 3.323,-0.383 3.343,-0.195 3.35,0;4.95,0 4.943,0.195 4.923,0.383 4.891,0.556 4.847,0.707 4.794,0.831 4.734,0.924 4.668,0.981 4.6,1 4.532,0.981 4.466,0.924 4.406,0.831 4.353,0.707 4.309,0.556 4.277,0.383 4.257,0.195 4.25,0 4.257,-0.195 4.277,-0.383 4.309,-0.556 4.353,-0.707 4.406,-0.831 4.466,-0.924 4.532,-0.981 4.6,-1 4.668,-0.981 4.734,-0.924 4.794,-0.831 4.847,-0.707 4.891,-0.556 4.923,-0.383 4.943,-0.195 4.95,0" punti="0.9,0.5,pieno;1.6,-0.4,pieno;2.3,0.3,pieno;3.5,-0.5,pieno;3.8,0.45,pieno;4.2,-0.1,pieno;5.3,0.55,pieno;5.9,-0.45,pieno;6.5,0.2,pieno;1.2,-0.7,pieno;2.6,-0.6,pieno" vettori="5.2,-1.6,6.8,-1.6" segmenti="3,-1.25,3,-1.75;4.6,-1.25,4.6,-1.75;3,-1.5,4.6,-1.5" etichette="2.6,1.35,dA" xmin=-0.6 xmax=7.6 ymin=-2.4 ymax=1.8 titolo="En el tiempo $dt$ atraviesan la sección $dA$ los portadores contenidos en el cilindro coloreado, de longitud $v_d\,dt$. La flecha indica el sentido de la velocidad de deriva $\vec{v}_d$"}

:::dimostrazione
Consideremos un elemento de superficie $dA$ perpendicular a $\vec{v}_d$. En el tiempo $dt$ cada portador avanza una distancia $v_d\,dt$, por lo que atraviesan $dA$ los portadores contenidos en el cilindro de base $dA$ y altura $v_d\,dt$. El cilindro tiene un volumen $v_d\,dt\,dA$ y contiene $n\,v_d\,dt\,dA$ portadores, de modo que la carga que atraviesa $dA$ es $dq = n q\, v_d\,dt\,dA$. Al dividir por $dt$ y por $dA$ se obtiene el módulo $|\vec{J}| = n\,|q|\,v_d$. Si $q > 0$, la corriente tiene el sentido de $\vec{v}_d$ y, si $q < 0$, tiene el sentido opuesto. En ambos casos $\vec{J} = n q\, \vec{v}_d$.
:::
::::

:::osservazione{#corrente-stazionaria titolo="Corriente estacionaria y conservación de la carga"}
En régimen estacionario la distribución de las cargas no cambia con el tiempo, por lo que en cada región del conductor entra tanta carga como sale. Por la **conservación de la carga**, el flujo de $\vec{J}$ a través de cualquier superficie cerrada es nulo:
$$
\oiint \vec{J} \cdot \hat{n}\,dA = 0 .
$$
De ello se deduce que en un hilo sin ramificaciones la corriente es la misma en todas las secciones, aunque la sección varíe. Donde el hilo se estrecha aumentan la densidad de corriente y la velocidad de deriva. Por el teorema de la divergencia, la relación equivale a la forma local $\nabla \cdot \vec{J} = 0$.
:::

## Ley de Ohm y resistencia

:::definizione{#resistenza titolo="Resistencia eléctrica"}
Consideremos un conductor con dos extremos $A$ y $B$, por el que circula la corriente $I$ que entra por $A$ y sale por $B$, y sea $\Delta V = V_A - V_B$. La **resistencia** del conductor es
$$
R = \frac{\Delta V}{I} ,
$$
y se mide en ohmios, $1\,\Omega = 1\,\mathrm{V/A}$. En los conductores, la corriente va del punto de mayor potencial al punto de menor potencial, por lo que $R > 0$. Un componente diseñado para tener una resistencia conocida se denomina **resistor**.
:::

:::teorema{#legge-di-ohm titolo="Ley de Ohm"}
Es una ley experimental. Para un conductor metálico a temperatura constante, la corriente es proporcional a la diferencia de potencial aplicada,
$$
\Delta V = R\, I ,
$$
con $R$ independiente de $\Delta V$ y de $I$. Los conductores que cumplen esta ley se denominan **óhmicos** y su curva característica, la gráfica de $I$ en función de $\Delta V$, es una recta que pasa por el origen y tiene pendiente $\dfrac{1}{R}$. La ley permite obtener una de las tres magnitudes conocidas las otras dos. Por una resistencia de $20\,\Omega$ conectada a $12\,\mathrm{V}$ circula una corriente de $I = \dfrac{12}{20}\,\mathrm{A} = 0{,}60\,\mathrm{A}$.

::grafico{f="x/2;x/4" xmin=-0.6 xmax=10.6 ymin=-0.6 ymax=5.8 nomi="ΔV,I" legenda="R_1 = 2\,\Omega;R_2 = 4\,\Omega" titolo="Curvas características de dos resistencias óhmicas, con $\Delta V$ en voltios e $I$ en amperios. Son rectas que pasan por el origen y tienen pendiente $\dfrac{1}{R}$. A igual tensión, por la de menor resistencia circula una corriente mayor"}

:::

:::attenzione{#componenti-non-ohmici}
El cociente $\dfrac{\Delta V}{I}$ se puede calcular para cualquier componente, pero la ley de Ohm solo se cumple si el cociente es constante. Un diodo semiconductor es un componente *no* óhmico. Cuando se aplica la tensión en un sentido, la corriente que lo atraviesa es despreciable. En el sentido opuesto, la corriente crece muy rápidamente con la tensión y su curva característica no es una recta.
:::

:::teorema{#legge-di-ohm-locale titolo="Ley de Ohm en forma local"}
Es una ley experimental. En un material óhmico y homogéneo la densidad de corriente es proporcional al campo eléctrico,
$$
\vec{E} = \rho\, \vec{J} ,
$$
donde $\rho$ es la **resistividad** del material. En este tema $\rho$ representa siempre la resistividad, ya que no aparece la densidad volumétrica de carga. La resistividad se mide en $\Omega \cdot \mathrm{m}$ y su inverso $\sigma = \dfrac{1}{\rho}$ se denomina conductividad. La resistencia es una propiedad de cada objeto y la resistividad es una propiedad del material. La ley permite obtener el campo eléctrico dentro de un hilo por el que circula corriente. En el cobre, con $\rho = 1{,}7 \cdot 10^{-8}\,\Omega \cdot \mathrm{m}$ y $J = 2{,}0 \cdot 10^{6}\,\mathrm{A/m^2}$, se tiene $E = 0{,}034\,\mathrm{V/m}$. El campo es distinto de cero porque el conductor *no* está en equilibrio electrostático. Para los conductores en equilibrio, véase el tema sobre conductores, condensadores y dieléctricos.
:::

::::teorema{#resistenza-di-un-filo titolo="Resistencia de un hilo"}
Consideremos un conductor cilíndrico homogéneo de longitud $\ell$, sección de área $A$ y resistividad $\rho$, por el que circula una corriente estacionaria con densidad uniforme y paralela al eje. Entonces
$$
R = \rho\, \frac{\ell}{A} .
$$
La resistencia es proporcional a la longitud e inversamente proporcional al área de la sección. Un hilo de cobre de longitud $10\,\mathrm{m}$ y sección $1{,}0\,\mathrm{mm^2}$ tiene $R = 1{,}7 \cdot 10^{-8} \cdot \dfrac{10}{1{,}0 \cdot 10^{-6}}\,\Omega = 0{,}17\,\Omega$, una resistencia despreciable en comparación con la de casi todos los aparatos que alimenta.

:::dimostrazione
La densidad de corriente es uniforme y perpendicular a la sección, por lo que $J = \dfrac{I}{A}$. Por la **ley de Ohm en forma local**, el campo eléctrico es uniforme, paralelo al eje y de módulo $E = \rho J = \dfrac{\rho I}{A}$. La diferencia de potencial entre los extremos es la circulación del campo a lo largo del eje y, para un campo uniforme paralelo al recorrido, vale
$$
\Delta V = \int_0^{\ell} E\,dx = E\,\ell = \frac{\rho\,\ell}{A}\, I .
$$
Por tanto, $R = \dfrac{\Delta V}{I} = \rho\,\dfrac{\ell}{A}$.
:::
::::

## Resistividad y temperatura

:::osservazione{#valori-resistivita titolo="Conductores y aislantes"}
La resistividad distingue los materiales según su capacidad para conducir. A $20\,^\circ\mathrm{C}$ los metales tienen resistividades bajas, de aproximadamente $1{,}7 \cdot 10^{-8}\,\Omega \cdot \mathrm{m}$ para el cobre, $2{,}8 \cdot 10^{-8}\,\Omega \cdot \mathrm{m}$ para el aluminio y $5{,}6 \cdot 10^{-8}\,\Omega \cdot \mathrm{m}$ para el tungsteno. Las aleaciones como la de níquel y cromo alcanzan valores de unos $1{,}1 \cdot 10^{-6}\,\Omega \cdot \mathrm{m}$ y por ello se utilizan en las resistencias de hornos y estufas. Los aislantes, como el vidrio, tienen resistividades del orden de $10^{10}$–$10^{14}\,\Omega \cdot \mathrm{m}$, mientras que los semiconductores tienen valores intermedios que dependen en gran medida de la temperatura y de las impurezas.
:::

:::teorema{#resistivita-e-temperatura titolo="Dependencia de la resistividad con la temperatura"}
Es una ley empírica. En un intervalo limitado de temperaturas en torno a $T_0$, la resistividad de un metal aumenta linealmente con la temperatura,
$$
\rho(T) = \rho_0 \left[ 1 + \alpha\,(T - T_0) \right] ,
$$
donde $\rho_0$ es la resistividad a $T_0$ y $\alpha$ es el **coeficiente de temperatura**, que se mide en $\mathrm{K^{-1}}$ y para los metales puros vale unas pocas milésimas. Si se desprecia la dilatación térmica, que modifica $\ell$ y $A$ en mucha menor medida, la resistencia de un hilo sigue la misma ley, $R(T) = R_0 \left[ 1 + \alpha\,(T - T_0) \right]$. En esta propiedad se basan los termómetros de resistencia. Un devanado de cobre con $\alpha = 3{,}9 \cdot 10^{-3}\,\mathrm{K^{-1}}$, que a $20\,^\circ\mathrm{C}$ tiene $R_0 = 10{,}0\,\Omega$, a $80\,^\circ\mathrm{C}$ tiene $R = 10{,}0 \cdot (1 + 3{,}9 \cdot 10^{-3} \cdot 60)\,\Omega \approx 12{,}3\,\Omega$. Para el carbono y los semiconductores se cumple $\alpha < 0$, es decir, su resistividad disminuye al aumentar la temperatura.
:::

:::osservazione{#modello-microscopico titolo="Modelo microscópico de la conducción"}
En el modelo de Drude, el campo acelera los electrones de conducción con una aceleración de módulo $\dfrac{eE}{m_e}$ y en cada choque con la red cristalina pierden la velocidad adquirida. Si $t_c$ es el tiempo medio entre dos choques, la velocidad de deriva es $v_d = \dfrac{eE}{m_e}\,t_c$ y, por la relación entre densidad de corriente y velocidad de deriva,
$$
J = n e\, v_d = \frac{n e^2 t_c}{m_e}\, E
\quad\Longrightarrow\quad
\rho = \frac{m_e}{n e^2 t_c} .
$$
El modelo explica la ley de Ohm, ya que $J$ resulta proporcional a $E$, y explica el aumento de la resistividad con la temperatura, ya que las vibraciones de la red cristalina se hacen más amplias, los choques más frecuentes y $t_c$ disminuye.
:::

## Potencia y efecto Joule

::::teorema{#potenza-elettrica titolo="Potencia absorbida por un componente"}
Consideremos un componente con dos extremos $A$ y $B$, por el que circula la corriente estacionaria $I$ que entra por $A$ y sale por $B$, y sea $\Delta V = V_A - V_B$. La potencia que el componente recibe del campo eléctrico es
$$
P = \Delta V\, I .
$$
En esta asignatura el trabajo se representa por $W$, porque la letra $L$ se reserva para la inductancia. Si $P > 0$, el componente absorbe energía, como una resistencia o una batería que se está cargando. Si $P < 0$, la cede, como un generador que alimenta un circuito. Un motor conectado a $12\,\mathrm{V}$ por el que circula una corriente de $2{,}0\,\mathrm{A}$ absorbe $24\,\mathrm{W}$.

:::dimostrazione
En el tiempo $dt$ entra por $A$ la carga $dq = I\,dt$ y sale por $B$ una carga igual, porque la corriente es estacionaria. El resultado neto es el transporte de la carga $dq$ desde el potencial $V_A$ hasta el potencial $V_B$, durante el cual el campo eléctrico realiza un trabajo igual a la disminución de la energía potencial,
$$
dW = dq\,(V_A - V_B) = \Delta V\, I\, dt .
$$
Al dividir por $dt$ se obtiene la potencia $P = \dfrac{dW}{dt} = \Delta V\, I$.
:::
::::

:::teorema{#effetto-joule titolo="Efecto Joule"}
En un resistor de resistencia $R$ por el que circula la corriente $I$, la energía recibida del campo eléctrico se transforma en energía interna del conductor, que se calienta, y la potencia disipada es
$$
P = R I^2 = \frac{\Delta V^2}{R} .
$$
Las dos expresiones se deducen de la potencia absorbida $P = \Delta V\, I$ sustituyendo $\Delta V = RI$ o $I = \dfrac{\Delta V}{R}$. A corriente fija la potencia crece con $R$ y a tensión fija decrece con $R$. Por un hervidor de $2{,}0\,\mathrm{kW}$ alimentado a $230\,\mathrm{V}$ circula una corriente de $I = \dfrac{2000}{230}\,\mathrm{A} \approx 8{,}7\,\mathrm{A}$ y su resistencia es $R = \dfrac{230^2}{2000}\,\Omega \approx 26\,\Omega$. En tres minutos consume $2{,}0\,\mathrm{kW} \cdot 0{,}050\,\mathrm{h} = 0{,}10\,\mathrm{kWh}$, es decir, $3{,}6 \cdot 10^5\,\mathrm{J}$.
:::

## Generadores y fuerza electromotriz

:::richiamo{titolo="Circulación del campo electrostático"}
El campo electrostático es conservativo. A lo largo de cualquier línea cerrada $\gamma$ se tiene $\displaystyle\oint_\gamma \vec{E} \cdot d\vec{\ell} = 0$ y la diferencia de potencial entre dos puntos no depende del camino. Véase el tema sobre el potencial eléctrico y la energía electrostática y, para las integrales de línea, el tema sobre curvas e integrales de línea de Cálculo II.
:::

:::definizione{#forza-elettromotrice titolo="Fuerza electromotriz"}
Según lo expuesto sobre la circulación, el campo electrostático realiza un trabajo nulo sobre una carga que recorre un circuito cerrado, mientras que las resistencias disipan energía. Por tanto, para mantener una corriente hace falta un **generador**, un dispositivo en el que fuerzas de naturaleza no electrostática (químicas en una pila, magnéticas en una dinamo) impulsan las cargas positivas desde el polo negativo hacia el polo positivo, en contra del campo electrostático. Si estas fuerzas realizan el trabajo $W$ sobre una carga $q$ que atraviesa el generador, la **fuerza electromotriz** es
$$
\mathcal{E} = \frac{W}{q} ,
$$
y se mide en voltios. Pese a su nombre, $\mathcal{E}$ es un trabajo por unidad de carga. Una pila de $1{,}5\,\mathrm{V}$ suministra $1{,}5\,\mathrm{J}$ a cada culombio que la atraviesa. Un generador se denomina **ideal** si la diferencia de potencial entre sus polos vale $\mathcal{E}$ sea cual sea la corriente suministrada.
:::

::::teorema{#generatore-reale titolo="Generador real y resistencia interna"}
Un generador real se describe como un generador ideal de fuerza electromotriz $\mathcal{E}$ en serie con una **resistencia interna** $r$. Si alimenta un resistor externo de resistencia $R$, la corriente y la tensión en los bornes son
$$
I = \frac{\mathcal{E}}{R + r} ,
\qquad
\Delta V = \mathcal{E} - r I = \frac{R}{R + r}\,\mathcal{E} .
$$
La tensión en los bornes es menor que $\mathcal{E}$ cuando el generador suministra corriente y coincide con $\mathcal{E}$ en circuito abierto, cuando $I = 0$. Con los bornes unidos por un hilo de resistencia despreciable, la corriente es la de cortocircuito, $\dfrac{\mathcal{E}}{r}$. Una batería con $\mathcal{E} = 9{,}0\,\mathrm{V}$ y $r = 0{,}50\,\Omega$ conectada a $R = 4{,}0\,\Omega$ suministra $I = 2{,}0\,\mathrm{A}$ con $\Delta V = 8{,}0\,\mathrm{V}$ en los bornes.

::grafico{assi=0 uguale=1 linee="0,0 0,1.41;0,1.59 0,3;-0.36,1.59 0.36,1.59;-0.19,1.41 0.19,1.41;0,3 0.5,3;0.5,3 1,3 1.083,3.17 1.25,2.83 1.417,3.17 1.583,2.83 1.75,3.17 1.917,2.83 2,3 2.5,3;2.5,3 5.5,3;5.5,3 5.5,2 5.67,1.917 5.33,1.75 5.67,1.583 5.33,1.417 5.67,1.25 5.33,1.083 5.5,1 5.5,0;5.5,0 0,0" vettori="4,3.35,5,3.35" punti="3.4,3,pieno,A;3.4,0,pieno,B" segmenti="-1.2,-0.45,2.9,-0.45;2.9,-0.45,2.9,3.8;2.9,3.8,-1.2,3.8;-1.2,3.8,-1.2,-0.45" etichette="0.45,1.69,+;0.45,1.09,−;-0.65,1.43,ℰ;1.28,3.38,r;5.8,1.43,R;4.38,3.57,I;3.55,1.4,ΔV" xmin=-1.6 xmax=6.6 ymin=-0.8 ymax=4.2 titolo="Generador real (en el recuadro de línea discontinua) con fuerza electromotriz $\mathcal{E}$ en serie con la resistencia interna $r$. Entre los bornes $A$ y $B$ la tensión es $\Delta V = \mathcal{E} - rI$"}

:::dimostrazione
En régimen estacionario la corriente es la misma en todo el circuito, que carece de ramificaciones. En el tiempo $dt$ el generador ideal realiza sobre la carga $I\,dt$ el trabajo $\mathcal{E} I\,dt$, mientras que por el **efecto Joule** las dos resistencias disipan la energía $(R + r)\, I^2\,dt$. El campo electrostático realiza un trabajo nulo a lo largo del circuito cerrado y la energía del sistema no cambia, por lo que
$$
\mathcal{E} I = R I^2 + r I^2
\quad\Longrightarrow\quad
I = \frac{\mathcal{E}}{R + r} .
$$
La tensión en los bornes es la tensión entre los extremos de $R$, es decir, $\Delta V = R I = \mathcal{E} - r I$.
:::
::::

::::teorema{#massimo-trasferimento-di-potenza titolo="Máxima transferencia de potencia"}
Consideremos un generador real con $\mathcal{E}$ y $r$ fijos, conectado a un resistor de resistencia $R$ variable. La potencia disipada en $R$,
$$
P(R) = \frac{\mathcal{E}^2 R}{(R + r)^2} ,
$$
es máxima para $R = r$ y vale $P_{\max} = \dfrac{\mathcal{E}^2}{4 r}$. En esas condiciones, el rendimiento, cociente entre la potencia en $R$ y la potencia $\mathcal{E} I$ suministrada por el generador, vale $\dfrac{R}{R + r} = \dfrac{1}{2}$. Se busca la condición $R = r$ cuando interesa la potencia en la carga, como en la conexión entre un amplificador y un altavoz. En la distribución de energía interesa el rendimiento y se trabaja con $R$ mucho mayor que $r$. Con $\mathcal{E} = 12\,\mathrm{V}$ y $r = 2{,}0\,\Omega$ la potencia máxima es $\dfrac{144}{8{,}0}\,\mathrm{W} = 18\,\mathrm{W}$.

::grafico{f="(x>=0?1:NaN)*144*x/(x+2)^2" punti="2,18,pieno" segmenti="2,0,2,18" xmin=-0.9 xmax=20.5 ymin=-0.9 ymax=21 nomi="R,P" titolo="Potencia en la carga en función de $R$ (en ohmios) para $\mathcal{E} = 12\,\mathrm{V}$ y $r = 2{,}0\,\Omega$. El máximo, $18\,\mathrm{W}$, se alcanza para $R = r$"}

:::dimostrazione
Para el generador real se tiene $I = \dfrac{\mathcal{E}}{R + r}$, por lo que, según el efecto Joule, $P = R I^2 = \dfrac{\mathcal{E}^2 R}{(R + r)^2}$. La derivada respecto de $R$ es
$$
P'(R) = \mathcal{E}^2\, \frac{(R + r)^2 - 2R\,(R + r)}{(R + r)^4} = \mathcal{E}^2\, \frac{r - R}{(R + r)^3} ,
$$
positiva para $0 \leq R < r$ y negativa para $R > r$. Por tanto, $P$ es creciente en $[0, r]$ y decreciente en $[r, +\infty)$, y $R = r$ es el punto de máximo absoluto, con $P(r) = \dfrac{\mathcal{E}^2 r}{4 r^2} = \dfrac{\mathcal{E}^2}{4 r}$.
:::
::::

## Resistencias en serie y en paralelo

::::teorema{#resistori-in-serie titolo="Resistencias en serie"}
Se dice que varias resistencias están **en serie** si se conectan una a continuación de otra sin ramificaciones, de modo que por ellas circula la misma corriente. Las resistencias $R_1, \dots, R_n$ en serie equivalen a un único resistor de resistencia
$$
R_{\text{eq}} = R_1 + R_2 + \dots + R_n .
$$
La resistencia equivalente es mayor que cada una de las resistencias. Tres resistencias de $10\,\Omega$, $20\,\Omega$ y $30\,\Omega$ en serie, conectadas a $12\,\mathrm{V}$, equivalen a $60\,\Omega$ y por ellas circula una corriente de $0{,}20\,\mathrm{A}$. Las tensiones entre sus extremos son $2{,}0\,\mathrm{V}$, $4{,}0\,\mathrm{V}$ y $6{,}0\,\mathrm{V}$.

::grafico{assi=0 uguale=1 linee="0,0 0,1.21;0,1.39 0,2.6;-0.36,1.39 0.36,1.39;-0.19,1.21 0.19,1.21;0,2.6 0.7,2.6 0.783,2.77 0.95,2.43 1.117,2.77 1.283,2.43 1.45,2.77 1.617,2.43 1.7,2.6 2.4,2.6;2.4,2.6 3.1,2.6 3.183,2.77 3.35,2.43 3.517,2.77 3.683,2.43 3.85,2.77 4.017,2.43 4.1,2.6 4.8,2.6;4.8,2.6 5.5,2.6 5.583,2.77 5.75,2.43 5.917,2.77 6.083,2.43 6.25,2.77 6.417,2.43 6.5,2.6 7.2,2.6;7.2,2.6 7.2,0 0,0" vettori="7.55,1.8,7.55,0.8" etichette="0.45,1.49,+;0.45,0.89,−;-0.65,1.23,ℰ;0.98,2.98,R₁;3.38,2.98,R₂;5.78,2.98,R₃;7.69,1.23,I" xmin=-1.4 xmax=8.4 ymin=-0.6 ymax=3.4 titolo="En las resistencias en serie circula la misma corriente $I$ y se suman las tensiones entre sus extremos"}

:::dimostrazione
Por conservación de la carga en régimen estacionario, la corriente $I$ es la misma en cada resistencia. Si se representan por $A$ y $B$ los extremos de la serie y por $\Delta V_k$ la tensión entre los extremos de la resistencia de índice $k$, la diferencia de potencial $V_A - V_B$ es la suma de las diferencias de potencial entre los puntos de conexión consecutivos y, por la **ley de Ohm**, $\Delta V_k = R_k I$. Por tanto,
$$
V_A - V_B = \Delta V_1 + \dots + \Delta V_n = (R_1 + \dots + R_n)\, I ,
$$
es decir, la serie se comporta como un resistor de resistencia $R_1 + \dots + R_n$.
:::
::::

::::teorema{#resistori-in-parallelo titolo="Resistencias en paralelo"}
Se dice que varias resistencias están **en paralelo** si se conectan entre los mismos dos nodos, de modo que tienen la misma diferencia de potencial entre sus extremos. Las resistencias $R_1, \dots, R_n$ en paralelo equivalen a un único resistor de resistencia $R_{\text{eq}}$ tal que
$$
\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \dots + \frac{1}{R_n} .
$$
La resistencia equivalente es menor que la más pequeña de las resistencias. Para dos resistencias se tiene $R_{\text{eq}} = \dfrac{R_1 R_2}{R_1 + R_2}$. Dos resistencias de $6{,}0\,\Omega$ y $3{,}0\,\Omega$ en paralelo equivalen a $\dfrac{18}{9{,}0}\,\Omega = 2{,}0\,\Omega$.

::grafico{assi=0 uguale=1 linee="0,0 0,1.41;0,1.59 0,3;-0.36,1.59 0.36,1.59;-0.19,1.41 0.19,1.41;0,3 6.5,3;0,0 6.5,0;2.5,3 2.5,2 2.67,1.917 2.33,1.75 2.67,1.583 2.33,1.417 2.67,1.25 2.33,1.083 2.5,1 2.5,0;4.5,3 4.5,2 4.67,1.917 4.33,1.75 4.67,1.583 4.33,1.417 4.67,1.25 4.33,1.083 4.5,1 4.5,0;6.5,3 6.5,2 6.67,1.917 6.33,1.75 6.67,1.583 6.33,1.417 6.67,1.25 6.33,1.083 6.5,1 6.5,0" vettori="2.1,2.7,2.1,2;4.1,2.7,4.1,2;6.1,2.7,6.1,2;0.7,3.35,1.7,3.35" punti="2.5,3,pieno;4.5,3,pieno;2.5,0,pieno;4.5,0,pieno" etichette="0.45,1.69,+;0.45,1.09,−;-0.65,1.43,ℰ;2.8,1.43,R₁;2.24,2.28,I₁;4.8,1.43,R₂;4.24,2.28,I₂;6.8,1.43,R₃;6.24,2.28,I₃;1.08,3.57,I" xmin=-1.4 xmax=7.6 ymin=-0.6 ymax=3.9 titolo="Las resistencias en paralelo tienen la misma tensión entre sus extremos y la corriente $I$ se reparte entre las ramas, $I = I_1 + I_2 + I_3$"}

:::dimostrazione
Las resistencias tienen la misma tensión $\Delta V$ entre sus extremos, por lo que, según la **ley de Ohm**, por la resistencia de índice $k$ circula una corriente $I_k = \dfrac{\Delta V}{R_k}$. La corriente $I$ que llega al nodo se reparte entre las ramas y, por conservación de la carga, es la suma de las corrientes en las ramas:
$$
I = I_1 + \dots + I_n = \left( \frac{1}{R_1} + \dots + \frac{1}{R_n} \right) \Delta V .
$$
Por tanto, la asociación en paralelo se comporta como un resistor con $\dfrac{1}{R_{\text{eq}}} = \dfrac{1}{R_1} + \dots + \dfrac{1}{R_n}$.
:::
::::

:::osservazione{#partitori titolo="Divisor de tensión y divisor de corriente"}
En una serie sometida a la tensión $\Delta V$, la tensión se reparte en proporción a las resistencias, $\Delta V_k = \dfrac{R_k}{R_{\text{eq}}}\,\Delta V$ (**divisor de tensión**). En una asociación de dos resistencias en paralelo por la que circula la corriente total $I$, la corriente se reparte en proporción inversa a las resistencias, $I_1 = \dfrac{R_2}{R_1 + R_2}\, I$ e $I_2 = \dfrac{R_1}{R_1 + R_2}\, I$ (**divisor de corriente**). Las dos fórmulas se deducen de las demostraciones sobre las conexiones en serie y en paralelo y permiten hallar tensiones y corrientes sin volver a escribir cada vez la ley de Ohm.
:::

:::esempio{titolo="Reducción de una red"}
Un generador ideal con $\mathcal{E} = 16\,\mathrm{V}$ alimenta una resistencia $R_1 = 4{,}0\,\Omega$ en serie con la asociación en paralelo de $R_2 = 6{,}0\,\Omega$ y $R_3 = 12\,\Omega$. La asociación en paralelo equivale a $\dfrac{6{,}0 \cdot 12}{18}\,\Omega = 4{,}0\,\Omega$, por lo que la red equivale a $8{,}0\,\Omega$ y la corriente suministrada es $I = 2{,}0\,\mathrm{A}$. La tensión entre los extremos de la asociación en paralelo es $4{,}0 \cdot 2{,}0\,\mathrm{V} = 8{,}0\,\mathrm{V}$ y el divisor de corriente da
$$
I_2 = \frac{12}{18} \cdot 2{,}0\,\mathrm{A} \approx 1{,}33\,\mathrm{A} ,
\qquad
I_3 = \frac{6{,}0}{18} \cdot 2{,}0\,\mathrm{A} \approx 0{,}67\,\mathrm{A} .
$$
:::

## Leyes de Kirchhoff

:::definizione{#nodi-rami-maglie titolo="Nodos, ramas y mallas"}
En un circuito se denomina **nodo** a un punto en el que se unen al menos tres conductores, **rama** a un tramo del circuito comprendido entre dos nodos consecutivos y **malla** a un recorrido cerrado formado por ramas. A lo largo de una rama, la corriente es la misma en todos los puntos porque no hay ramificaciones. Un circuito con generadores en ramas distintas por lo general no se reduce a asociaciones en serie y en paralelo y se resuelve mediante las leyes de Kirchhoff, válidas para cualquier red.
:::

::::teorema{#leggi-di-kirchhoff titolo="Leyes de Kirchhoff"}
Consideremos un circuito en régimen estacionario formado por generadores y resistencias, en el que las resistencias internas de los generadores se tratan como resistores.

- **Ley de los nodos**. En cada nodo, la suma de las corrientes entrantes es igual a la suma de las corrientes salientes.
- **Ley de las mallas**. Al recorrer una malla en un sentido elegido, se cumple $\sum_k \pm\,\mathcal{E}_k = \sum_k \pm\,R_k I_k$, donde $\mathcal{E}_k$ tiene signo $+$ si se atraviesa el generador del polo negativo al polo positivo, y $R_k I_k$ tiene signo $+$ si la corriente de la rama tiene el sentido del recorrido.

Las dos leyes dan un sistema de ecuaciones lineales en las corrientes de las ramas, que se resuelve con los métodos del álgebra lineal.

:::dimostrazione
Consideremos una superficie cerrada que encierra un nodo. Por conservación de la carga en régimen estacionario, el flujo de $\vec{J}$ a través de la superficie es nulo y dicho flujo es la suma de las corrientes salientes menos la suma de las corrientes entrantes. De ello se deduce la **ley de los nodos**.

Para la malla, se recorre el camino cerrado sumando las variaciones de potencial. La circulación del campo electrostático es nula, por lo que la suma de las variaciones a lo largo del camino cerrado es cero. Al atravesar una resistencia en el sentido de la corriente, el potencial disminuye en $R I$ porque la corriente va del potencial mayor al menor. Al atravesarla en sentido contrario, aumenta en $R I$. Al atravesar un generador ideal del polo negativo al polo positivo, el potencial aumenta en $\mathcal{E}$ y en sentido contrario disminuye en $\mathcal{E}$. Al igualar la suma a cero se obtiene $\sum_k \pm\,\mathcal{E}_k - \sum_k \pm\,R_k I_k = 0$, es decir, la **ley de las mallas**.
:::
::::

:::osservazione{#metodo-kirchhoff titolo="Resolución de un circuito con varias mallas"}
En un circuito con $n$ nodos y $b$ ramas se asigna a cada rama una corriente desconocida con un sentido arbitrario. La ley de los nodos da $n - 1$ ecuaciones independientes, porque la ecuación del último nodo se deduce de la suma de las demás. La ley de las mallas da $b - n + 1$ ecuaciones independientes si se eligen mallas que contengan cada una al menos una rama que no se haya utilizado en las anteriores. Así se obtienen $b$ ecuaciones con $b$ incógnitas. Una corriente de valor negativo circula en sentido opuesto al elegido. El resultado se comprueba mediante el balance de potencias, ya que la potencia suministrada por los generadores es igual a la suma de las potencias disipadas en las resistencias y absorbidas por los generadores que se están cargando.
:::

:::esempio{titolo="Circuito con dos generadores"}
Dos generadores ideales con $\mathcal{E}_1 = 12\,\mathrm{V}$ y $\mathcal{E}_2 = 6{,}0\,\mathrm{V}$, en serie respectivamente con $R_1 = 2{,}0\,\Omega$ y $R_2 = 3{,}0\,\Omega$, están conectados entre los nodos $A$ y $B$ con los polos positivos hacia $A$. Entre los mismos nodos se conecta $R_3 = 6{,}0\,\Omega$. Se eligen las corrientes $I_1$ e $I_2$ dirigidas hacia $A$ en las ramas de los generadores e $I_3$ dirigida de $A$ hacia $B$ en $R_3$. La ley de los nodos aplicada a $A$ y la ley de las mallas aplicada a las dos mallas que contienen $R_3$ dan
$$
\begin{cases}
I_1 + I_2 = I_3 \\[4pt]
\mathcal{E}_1 = R_1 I_1 + R_3 I_3 \\[4pt]
\mathcal{E}_2 = R_2 I_2 + R_3 I_3
\end{cases}
\quad\Longrightarrow\quad
I_1 = 2{,}0\,\mathrm{A} , \quad
I_2 \approx -0{,}67\,\mathrm{A} , \quad
I_3 \approx 1{,}33\,\mathrm{A} .
$$
La corriente $I_2$ es negativa, por lo que en la rama de $\mathcal{E}_2$ la corriente circula de $A$ hacia $B$ y entra en el generador por el polo positivo. El generador 2 **absorbe** la potencia $\mathcal{E}_2\,|I_2| = 4{,}0\,\mathrm{W}$, como una batería que se está cargando. El generador 1 suministra $\mathcal{E}_1 I_1 = 24\,\mathrm{W}$ y las resistencias disipan $8{,}0\,\mathrm{W} + 1{,}3\,\mathrm{W} + 10{,}7\,\mathrm{W} = 20\,\mathrm{W}$, de acuerdo con el balance de potencias.

::grafico{assi=0 uguale=1 linee="0,0 0,0.91;0,1.09 0,2;-0.36,1.09 0.36,1.09;-0.19,0.91 0.19,0.91;0,2 0,2.5 0.17,2.583 -0.17,2.75 0.17,2.917 -0.17,3.083 0.17,3.25 -0.17,3.417 0,3.5 0,4;3.5,0 3.5,1.5 3.67,1.583 3.33,1.75 3.67,1.917 3.33,2.083 3.67,2.25 3.33,2.417 3.5,2.5 3.5,4;7,0 7,0.91;7,1.09 7,2;6.64,1.09 7.36,1.09;6.81,0.91 7.19,0.91;7,2 7,2.5 7.17,2.583 6.83,2.75 7.17,2.917 6.83,3.083 7.17,3.25 6.83,3.417 7,3.5 7,4;0,4 7,4;0,0 7,0" vettori="0.8,4.35,1.9,4.35;6.2,4.35,5.1,4.35;3.05,3.6,3.05,2.8" punti="3.5,4,pieno,A;3.5,0,pieno,B" etichette="0.45,1.19,+;0.45,0.59,−;-0.8,0.93,ℰ₁;0.3,2.93,R₁;3.8,1.93,R₃;6.38,1.19,+;6.4,0.59,−;7.5,0.93,ℰ₂;6.44,2.93,R₂;1.23,4.57,I₁;5.53,4.57,I₂;3.19,3.13,I₃" xmin=-1.5 xmax=8.6 ymin=-0.6 ymax=5.0 titolo="Circuito con dos generadores. Las corrientes $I_1$ e $I_2$ se eligen hacia el nodo $A$ y la corriente $I_3$ de $A$ hacia $B$. El cálculo da $I_2 < 0$"}

:::

:::osservazione{#amperometro-voltmetro titolo="Amperímetro y voltímetro"}
El **amperímetro** mide la corriente en una rama y se conecta en serie. Para que su presencia no modifique la corriente, su resistencia debe ser pequeña en comparación con la de la rama, y el amperímetro ideal tiene resistencia nula. El **voltímetro** mide la tensión entre dos puntos y se conecta en paralelo. Su resistencia debe ser grande en comparación con la del tramo en el que se mide, y el voltímetro ideal tiene resistencia infinita. Un voltímetro de $10\,\mathrm{M\Omega}$ conectado a los extremos de una resistencia de $10\,\mathrm{k\Omega}$ forma una asociación en paralelo de $9{,}99\,\mathrm{k\Omega}$ y la medición modifica la resistencia del tramo en aproximadamente una milésima parte.
:::

## Carga y descarga del condensador en un circuito RC

Cuando hay un condensador en el circuito, la corriente varía con el tiempo. Se supone que el régimen es cuasiestacionario, de modo que en cada instante la corriente es la misma en toda una rama y se cumplen las leyes de Kirchhoff.

:::richiamo{titolo="Capacidad y energía de un condensador"}
Un condensador de capacidad $C$ con carga $q$ en las placas tiene entre ellas una tensión $\Delta V = \dfrac{q}{C}$ y almacena una energía $U = \dfrac{q^2}{2C} = \dfrac{1}{2} C\, \Delta V^2$. Véase el tema sobre conductores, condensadores y dieléctricos.
:::

:::richiamo{titolo="Ecuaciones diferenciales lineales de primer orden"}
La ecuación $y'(t) + a\,y(t) = b$, con $a \neq 0$ y $b$ constantes, tiene como solución general $y(t) = \dfrac{b}{a} + K e^{-a t}$, con $K \in \mathbb{R}$ determinada por la condición inicial. Véase el tema sobre ecuaciones diferenciales de Cálculo I.
:::

::::teorema{#carica-condensatore titolo="Carga de un condensador"}
Consideremos un circuito formado por un generador ideal de fuerza electromotriz $\mathcal{E}$, una resistencia $R$ y un condensador $C$ en serie, con el condensador descargado, y sea $t = 0$ el instante en que se cierra el interruptor. Entonces, para $t \geq 0$
$$
q(t) = C\mathcal{E} \left( 1 - e^{-\frac{t}{\tau}} \right) ,
\qquad
i(t) = \frac{\mathcal{E}}{R}\, e^{-\frac{t}{\tau}} ,
\qquad
\tau = R C .
$$
En el instante inicial la corriente vale $\dfrac{\mathcal{E}}{R}$, como si el condensador fuera un hilo. Con el paso del tiempo, la corriente tiende a cero y la tensión en el condensador tiende a $\mathcal{E}$. Con $R = 10\,\mathrm{k\Omega}$, $C = 100\,\mu\mathrm{F}$ y $\mathcal{E} = 12\,\mathrm{V}$ se tiene $\tau = 1{,}0\,\mathrm{s}$, una corriente inicial $1{,}2\,\mathrm{mA}$ y una carga final $1{,}2\,\mathrm{mC}$.

::grafico{assi=0 uguale=1 linee="0,0 0,1.41;0,1.59 0,3;-0.36,1.59 0.36,1.59;-0.19,1.41 0.19,1.41;0,3 0.8,3 1.32,3.32;1.4,3 2.2,3;2.2,3 3.3,3 3.383,3.17 3.55,2.83 3.717,3.17 3.883,2.83 4.05,3.17 4.217,2.83 4.3,3 5.4,3;5.4,3 5.6,3;5.6,3 5.6,1.6;5.6,1.4 5.6,0;5.28,1.4 5.92,1.4;5.28,1.6 5.92,1.6;5.6,0 0,0" vettori="5.95,2.7,5.95,2" punti="0.8,3,vuoto;1.4,3,vuoto" etichette="0.45,1.69,+;0.45,1.09,−;-0.65,1.43,ℰ;1,3.55,T;3.58,3.38,R;5,1.43,C;6.05,1.62,+q;6.05,1.12,−q;6.09,2.28,i" xmin=-1.4 xmax=7.0 ymin=-0.6 ymax=3.8 titolo="En el circuito RC, al cerrar el interruptor $T$, el generador carga el condensador a través de la resistencia"}

::grafico{f="(x>=0?1:NaN)*12*(1-exp(-x));(x>=0?1:NaN)*12*exp(-x)" asintoti="y=12" punti="1,7.585,pieno" segmenti="1,0,1,7.585" xmin=-0.4 xmax=5.6 ymin=-0.8 ymax=13.4 nomi="t,V" legenda="\Delta V_C = \mathcal{E}\,\big( 1 - e^{-\frac{t}{\tau}} \big);\Delta V_R = \mathcal{E}\, e^{-\frac{t}{\tau}}" titolo="Carga con $\mathcal{E} = 12\,\mathrm{V}$ y $\tau = 1{,}0\,\mathrm{s}$, tiempo en segundos y tensiones en voltios. La tensión en el condensador sube hacia $\mathcal{E}$ y la de la resistencia, proporcional a la corriente, baja hasta cero. Para $t = \tau$ el condensador está al $63\,\%$"}

:::dimostrazione
En el instante $t$ el condensador tiene una carga $q$ en la placa conectada a la resistencia y la corriente que circula por el circuito lleva carga a esa placa, por lo que $i = \dfrac{dq}{dt}$. Al recorrer la malla, la **ley de las mallas** da
$$
\mathcal{E} = R\, i + \frac{q}{C}
\quad\Longrightarrow\quad
\frac{dq}{dt} + \frac{1}{RC}\, q = \frac{\mathcal{E}}{R} .
$$
Es una ecuación lineal de primer orden con $a = \dfrac{1}{RC}$ y $b = \dfrac{\mathcal{E}}{R}$, por lo que $q(t) = C\mathcal{E} + K e^{-\frac{t}{RC}}$. El condensador está descargado para $t = 0$, por lo que $K = -C\mathcal{E}$ y se obtiene $q(t)$. Derivando, $i(t) = \dfrac{dq}{dt} = \dfrac{C\mathcal{E}}{RC}\, e^{-\frac{t}{\tau}} = \dfrac{\mathcal{E}}{R}\, e^{-\frac{t}{\tau}}$.
:::
::::

:::osservazione{#costante-di-tempo titolo="Constante de tiempo"}
La **constante de tiempo** $\tau = RC$ tiene dimensiones de tiempo, ya que $\Omega \cdot \mathrm{F} = \dfrac{\mathrm{V}}{\mathrm{A}} \cdot \dfrac{\mathrm{C}}{\mathrm{V}} = \dfrac{\mathrm{C}}{\mathrm{A}} = \mathrm{s}$. Transcurrido un tiempo $\tau$, la carga ha alcanzado la fracción $1 - e^{-1} \approx 0{,}63$ del valor final y, al cabo de $5\tau$, difiere del valor final en menos del $1\,\%$, ya que $e^{-5} \approx 0{,}0067$. El tiempo necesario para alcanzar la fracción $f$ de la carga final se deduce de $1 - e^{-\frac{t}{\tau}} = f$ y vale $t = -\tau \ln(1 - f)$. Al aumentar $R$ o $C$, el proceso se hace más lento.
:::

::::teorema{#scarica-condensatore titolo="Descarga de un condensador"}
Consideremos un condensador de capacidad $C$ con carga inicial $Q_0$, es decir, con tensión inicial $\Delta V_0 = \dfrac{Q_0}{C}$, que en el instante $t = 0$ se conecta a los extremos de una resistencia $R$. Entonces, para $t \geq 0$
$$
q(t) = Q_0\, e^{-\frac{t}{\tau}} ,
\qquad
i(t) = \frac{\Delta V_0}{R}\, e^{-\frac{t}{\tau}} ,
\qquad
\tau = R C ,
$$
donde $i$ es la corriente que sale de la placa positiva. La carga y la corriente se reducen a la mitad cada $\tau \ln 2 \approx 0{,}69\,\tau$. Un condensador con $\tau = 2{,}0\,\mathrm{s}$ que parte de $12\,\mathrm{V}$ está a $6{,}0\,\mathrm{V}$ al cabo de unos $1{,}4\,\mathrm{s}$ y a $3{,}0\,\mathrm{V}$ al cabo de unos $2{,}8\,\mathrm{s}$.

::grafico{f="(x>=0?1:NaN)*12*exp(-x/2)" punti="1.386,6,pieno;2.773,3,pieno" segmenti="1.386,0,1.386,6;2.773,0,2.773,3" xmin=-0.5 xmax=10.5 ymin=-0.8 ymax=13.4 nomi="t,V" legenda="\Delta V_C = \Delta V_0\, e^{-\frac{t}{\tau}}" titolo="Descarga con $\Delta V_0 = 12\,\mathrm{V}$ y $\tau = 2{,}0\,\mathrm{s}$. La tensión se reduce a la mitad cada $\tau \ln 2 \approx 1{,}4\,\mathrm{s}$"}

:::dimostrazione
La corriente que sale de la placa positiva reduce su carga, por lo que $i = -\dfrac{dq}{dt}$. La malla contiene únicamente el condensador y la resistencia, de modo que la **ley de las mallas** da
$$
\frac{q}{C} = R\, i = -R\, \frac{dq}{dt}
\quad\Longrightarrow\quad
\frac{dq}{dt} + \frac{1}{RC}\, q = 0 .
$$
Según lo expuesto sobre las ecuaciones lineales de primer orden, con $b = 0$ se tiene $q(t) = K e^{-\frac{t}{RC}}$, y de la condición $q(0) = Q_0$ se obtiene $K = Q_0$. Derivando, $i(t) = -\dfrac{dq}{dt} = \dfrac{Q_0}{RC}\, e^{-\frac{t}{\tau}} = \dfrac{\Delta V_0}{R}\, e^{-\frac{t}{\tau}}$.
:::
::::

::::teorema{#bilancio-energetico-rc titolo="Balance energético durante la carga"}
Durante la carga completa de un condensador a través de una resistencia, bajo las hipótesis del teorema sobre la carga, el generador suministra la energía $C\mathcal{E}^2$. La mitad queda almacenada en el condensador, $\dfrac{1}{2} C\mathcal{E}^2$, y la otra mitad se disipa en la resistencia por efecto Joule, sea cual sea el valor de $R$. Con $C = 100\,\mu\mathrm{F}$ y $\mathcal{E} = 12\,\mathrm{V}$ el generador suministra $14{,}4\,\mathrm{mJ}$ y el condensador almacena $7{,}2\,\mathrm{mJ}$.

:::dimostrazione
El generador transporta la carga $dq = i\,dt$ mediante la fuerza electromotriz $\mathcal{E}$ y, en una carga completa, la carga total es $C\mathcal{E}$, por lo que la energía suministrada es
$$
W_{\text{gen}} = \int_0^{+\infty} \mathcal{E}\, i(t)\,dt = \mathcal{E} \cdot C\mathcal{E} = C\mathcal{E}^2 .
$$
La energía disipada en la resistencia es la integral de la potencia $R i^2$:
$$
\int_0^{+\infty} R\, \frac{\mathcal{E}^2}{R^2}\, e^{-\frac{2t}{\tau}}\,dt = \frac{\mathcal{E}^2}{R} \cdot \frac{\tau}{2} = \frac{1}{2} C\mathcal{E}^2 .
$$
Según lo expuesto sobre la energía del condensador, la carga final $C\mathcal{E}$ corresponde a la energía almacenada $\dfrac{1}{2} C\mathcal{E}^2$ y la suma de las dos partes es igual a $W_{\text{gen}}$.
:::
::::

:::osservazione{#condensatore-a-regime titolo="Condensador en un circuito en régimen estacionario"}
Cuando han transcurrido muchas constantes de tiempo, la carga del condensador deja de variar y la corriente en su rama es nula. En régimen estacionario el condensador se comporta como un circuito abierto y su tensión se obtiene resolviendo el resto del circuito. En cambio, en el instante en que se cierra el interruptor, un condensador descargado tiene tensión nula y se comporta como un hilo. Por ejemplo, un generador con $\mathcal{E} = 12\,\mathrm{V}$ alimenta $R_1 = 2{,}0\,\mathrm{k\Omega}$ en serie con $R_2 = 6{,}0\,\mathrm{k\Omega}$ y un condensador de $50\,\mu\mathrm{F}$ está conectado en paralelo con $R_2$. En régimen estacionario, la corriente solo atraviesa las dos resistencias, $I = \dfrac{12}{8{,}0 \cdot 10^3}\,\mathrm{A} = 1{,}5\,\mathrm{mA}$, por lo que el condensador tiene la tensión $R_2 I = 9{,}0\,\mathrm{V}$ y la carga $450\,\mu\mathrm{C}$.
:::
