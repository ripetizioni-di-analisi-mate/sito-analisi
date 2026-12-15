---
titolo: "Inducción electromagnética"
sommario: "Cómo la variación del flujo magnético genera una fuerza electromotriz y una corriente en un circuito, cómo se calculan la fem media y la instantánea con la ley de Faraday-Neumann, cómo se determina el sentido de la corriente inducida con la ley de Lenz, la fem de una varilla en movimiento y su balance energético, las corrientes de Foucault y el campo eléctrico inducido."
---

## Los experimentos de Faraday

:::osservazione{#esperienza-magnete-bobina titolo="Imán y bobina"}
Una bobina de muchas espiras está conectada a un galvanómetro, un instrumento que detecta corrientes muy débiles e indica su sentido. En el circuito no hay ningún generador. Faraday observó los siguientes hechos.

- Cuando un imán de barra se acerca a la bobina, la aguja del galvanómetro se desplaza, lo que indica que circula una corriente por el circuito.
- Cuando el imán está en reposo, incluso dentro de la bobina, la corriente es nula.
- Cuando el imán se aleja, la corriente circula en sentido opuesto.
- Cuanto más deprisa se mueve el imán, más intensa es la corriente.

Ocurre lo mismo si el imán permanece en reposo y se mueve la bobina. Por tanto, lo que importa es el movimiento *relativo* entre el imán y la bobina, porque de él depende que el campo magnético en los puntos de la bobina cambie con el tiempo.

::grafico{assi=0 uguale=1 poligoni="0.4,-0.35 1.6,-0.35 1.6,0.35 0.4,0.35;1.6,-0.35 2.8,-0.35 2.8,0.35 1.6,0.35" linee="4.140,0.000 4.137,0.195 4.129,0.383 4.116,0.556 4.099,0.707 4.078,0.831 4.054,0.924 4.027,0.981 4.000,1.000 3.973,0.981 3.946,0.924 3.922,0.831 3.901,0.707 3.884,0.556 3.871,0.383 3.863,0.195 3.860,0.000 3.863,-0.195 3.871,-0.383 3.884,-0.556 3.901,-0.707 3.922,-0.831 3.946,-0.924 3.973,-0.981 4.000,-1.000 4.027,-0.981 4.054,-0.924 4.078,-0.831 4.099,-0.707 4.116,-0.556 4.129,-0.383 4.137,-0.195 4.140,-0.000;4.440,0.000 4.437,0.195 4.429,0.383 4.416,0.556 4.399,0.707 4.378,0.831 4.354,0.924 4.327,0.981 4.300,1.000 4.273,0.981 4.246,0.924 4.222,0.831 4.201,0.707 4.184,0.556 4.171,0.383 4.163,0.195 4.160,0.000 4.163,-0.195 4.171,-0.383 4.184,-0.556 4.201,-0.707 4.222,-0.831 4.246,-0.924 4.273,-0.981 4.300,-1.000 4.327,-0.981 4.354,-0.924 4.378,-0.831 4.399,-0.707 4.416,-0.556 4.429,-0.383 4.437,-0.195 4.440,-0.000;4.740,0.000 4.737,0.195 4.729,0.383 4.716,0.556 4.699,0.707 4.678,0.831 4.654,0.924 4.627,0.981 4.600,1.000 4.573,0.981 4.546,0.924 4.522,0.831 4.501,0.707 4.484,0.556 4.471,0.383 4.463,0.195 4.460,0.000 4.463,-0.195 4.471,-0.383 4.484,-0.556 4.501,-0.707 4.522,-0.831 4.546,-0.924 4.573,-0.981 4.600,-1.000 4.627,-0.981 4.654,-0.924 4.678,-0.831 4.699,-0.707 4.716,-0.556 4.729,-0.383 4.737,-0.195 4.740,-0.000;5.040,0.000 5.037,0.195 5.029,0.383 5.016,0.556 4.999,0.707 4.978,0.831 4.954,0.924 4.927,0.981 4.900,1.000 4.873,0.981 4.846,0.924 4.822,0.831 4.801,0.707 4.784,0.556 4.771,0.383 4.763,0.195 4.760,0.000 4.763,-0.195 4.771,-0.383 4.784,-0.556 4.801,-0.707 4.822,-0.831 4.846,-0.924 4.873,-0.981 4.900,-1.000 4.927,-0.981 4.954,-0.924 4.978,-0.831 4.999,-0.707 5.016,-0.556 5.029,-0.383 5.037,-0.195 5.040,-0.000;4.000,-1.000 4.000,-2.200 4.100,-2.200;4.800,-2.200 4.900,-2.200 4.900,-1.000;4.800,-2.200 4.793,-2.132 4.773,-2.066 4.741,-2.006 4.697,-1.953 4.644,-1.909 4.584,-1.877 4.518,-1.857 4.450,-1.850 4.382,-1.857 4.316,-1.877 4.256,-1.909 4.203,-1.953 4.159,-2.006 4.127,-2.066 4.107,-2.132 4.100,-2.200 4.107,-2.268 4.127,-2.334 4.159,-2.394 4.203,-2.447 4.256,-2.491 4.316,-2.523 4.382,-2.543 4.450,-2.550 4.518,-2.543 4.584,-2.523 4.644,-2.491 4.697,-2.447 4.741,-2.394 4.773,-2.334 4.793,-2.268 4.800,-2.200" vettori="1.6,0.8,3.0,0.8,v;4.45,-2.2,4.65,-2.0" etichette="0.85,-0.12,S;2.05,-0.12,N;4.33,-2.95,G;4.2,1.35,bobina" xmin=0 xmax=5.6 ymin=-3.2 ymax=1.7 titolo="El imán se acerca a la bobina con velocidad $\vec{v}$. Mientras el imán está en movimiento, el galvanómetro $G$ conectado a la bobina detecta una corriente"}

:::

:::osservazione{#esperienza-due-circuiti titolo="Dos circuitos acoplados"}
Faraday enrolló dos bobinas sobre el mismo anillo de hierro. La primera, llamada **circuito primario**, estaba conectada a una pila mediante un interruptor. La segunda, llamada **circuito secundario**, estaba conectada únicamente a un galvanómetro. Los dos circuitos no tienen contacto eléctrico entre sí.

- Al cerrar el interruptor, el galvanómetro del secundario indica una corriente breve que después se anula.
- Mientras circula una corriente constante por el primario, la corriente en el secundario es nula.
- Al abrir el interruptor, el galvanómetro vuelve a indicar una corriente breve, en sentido opuesto.

La corriente del primario produce un campo magnético que atraviesa también el secundario. Por el secundario solo circula corriente mientras cambia la corriente del primario y, por tanto, su campo. Se concluye que en un circuito se genera una corriente cada vez que varía el campo magnético que lo atraviesa, ya sea por el movimiento de un imán o por la variación de una corriente cercana.
:::

:::definizione{#corrente-indotta titolo="Corriente inducida y fem inducida"}
El fenómeno observado por Faraday se llama **inducción electromagnética**. La corriente que circula por el circuito sin un generador se llama **corriente inducida** y la fuerza electromotriz que la produce se llama **fuerza electromotriz inducida** (fem inducida), representada por $\mathcal{E}$. Si el circuito tiene una resistencia total $R$, según la primera ley de Ohm la corriente inducida es
$$
i = \frac{\mathcal{E}}{R} .
$$
Si el circuito está abierto, la corriente es nula, pero entre los extremos de la abertura se mide una diferencia de potencial igual a la fem inducida. Por ejemplo, una fem inducida de $0{,}60\,\mathrm{V}$ en un circuito de resistencia $3{,}0\,\mathrm{\Omega}$ produce una corriente de $\dfrac{0{,}60}{3{,}0}\,\mathrm{A} = 0{,}20\,\mathrm{A}$.
:::

## Flujo magnético concatenado

:::richiamo{titolo="Flujo del campo magnético a través de una superficie plana"}
Si una superficie plana de área $S$ se encuentra en un campo magnético uniforme $\vec{B}$ y $\theta$ es el ángulo entre $\vec{B}$ y el vector unitario $\hat{n}$ normal a la superficie, el flujo del campo magnético es $\Phi(\vec{B}) = B S \cos\theta$. Se mide en weber, $1\,\mathrm{Wb} = 1\,\mathrm{T\cdot m^2}$. Véase el tema sobre las fuentes del campo magnético.
:::

:::definizione{#flusso-concatenato titolo="Flujo concatenado con una espira y con una bobina"}
El **flujo concatenado** con una espira es el flujo del campo magnético a través de la superficie cuyo contorno es la espira. Se representa por $\Phi_B$. Para una espira plana de área $S$ en un campo uniforme se cumple
$$
\Phi_B = B S \cos\theta .
$$
Una **bobina** está formada por $N$ espiras iguales atravesadas por el mismo campo. El flujo concatenado con la bobina es la suma de los flujos a través de cada una de las espiras, por lo que es $N$ veces el flujo a través de una espira:
$$
\Phi_B = N B S \cos\theta .
$$
El flujo concatenado es la magnitud de la que depende la fem inducida. Para una espira cuadrada de lado $10\,\mathrm{cm}$ en un campo de $0{,}40\,\mathrm{T}$, con $\theta = 60^\circ$, se tiene $\Phi_B = 0{,}40 \cdot 0{,}010 \cdot \cos 60^\circ\,\mathrm{Wb} = 2{,}0 \cdot 10^{-3}\,\mathrm{Wb}$. En cambio, una bobina de $250$ espiras circulares de radio $2{,}0\,\mathrm{cm}$, perpendiculares a un campo de $0{,}12\,\mathrm{T}$, tiene $\theta = 0^\circ$ y
$$
\Phi_B = 250 \cdot 0{,}12 \cdot \pi \cdot 0{,}020^2\,\mathrm{Wb} \approx 3{,}8 \cdot 10^{-2}\,\mathrm{Wb} .
$$

::grafico{assi=0 uguale=1 unicolore=1 poligoni="1.849,2.207 4.101,0.907 4.151,0.993 1.899,2.293" vettori="-0.4,0.4,1.2,0.4;-0.4,1.4,1.2,1.4,B;-0.4,2.4,1.2,2.4;-0.4,3.4,1.2,3.4;3.0,1.6,3.7,2.812,n̂" segmenti="3.0,1.6,4.6,1.6" punti="3.0,1.6,pieno" etichette="3.75,1.75,θ;1.55,2.6,espira" xmin=-0.7 xmax=5 ymin=0 ymax=3.8 titolo="Espira vista de canto en un campo uniforme $\vec{B}$. El flujo concatenado es $B S \cos\theta$, donde $\theta$ es el ángulo entre $\vec{B}$ y la normal $\hat{n}$. En la figura, $\theta = 60^\circ$"}

:::

:::attenzione{#angolo-normale}
El ángulo $\theta$ de la fórmula es el ángulo entre el campo y la *normal* a la espira, no el ángulo entre el campo y el plano de la espira. Una espira cuyo plano está inclinado $30^\circ$ respecto a un campo de $0{,}50\,\mathrm{T}$ tiene la normal inclinada $60^\circ$ respecto al campo. Con un área $0{,}020\,\mathrm{m^2}$ el flujo es, por tanto, $0{,}50 \cdot 0{,}020 \cdot \cos 60^\circ\,\mathrm{Wb} = 5{,}0 \cdot 10^{-3}\,\mathrm{Wb}$. Si se utilizase por error $\cos 30^\circ$, se obtendría $8{,}7 \cdot 10^{-3}\,\mathrm{Wb}$.
:::

:::osservazione{#modi-variare-flusso titolo="Formas de hacer variar el flujo"}
En la fórmula $\Phi_B = N B S \cos\theta$ aparecen tres magnitudes que pueden cambiar con el tiempo y cada una corresponde a una forma de producir una corriente inducida.

- Varía el módulo $B$ del campo cuando un imán se acerca o se aleja, o bien cambia la corriente en un circuito cercano.
- Varía el área $S$ del circuito cuando se desplaza uno de sus lados, como en el caso de la varilla que se desliza sobre dos raíles.
- Varía el ángulo $\theta$ cuando la espira gira en el campo, como en el alternador estudiado en el tema sobre la corriente alterna.

Todos los experimentos de Faraday corresponden a uno de estos casos y la ley de Faraday-Neumann los describe mediante una sola fórmula.
:::

## Ley de Faraday-Neumann

:::teorema{#legge-faraday-neumann titolo="Ley de Faraday-Neumann"}
Es una ley experimental. Si el flujo concatenado con un circuito varía en $\Delta\Phi_B$ durante el intervalo de tiempo $\Delta t$, en el circuito se genera una fem inducida cuyo valor medio es
$$
\mathcal{E}_m = -\frac{\Delta\Phi_B}{\Delta t} .
$$
La fem solo depende de la *rapidez* con que varía el flujo, por lo que un flujo grande y constante produce una fem nula. La ley de Lenz explica el significado del signo menos. La ley permite calcular la fem en cualquier situación en la que se conozca el flujo. Por ejemplo, una bobina de $100$ espiras de área $40\,\mathrm{cm^2}$ es perpendicular a un campo que aumenta de $0{,}10\,\mathrm{T}$ a $0{,}50\,\mathrm{T}$ en $0{,}20\,\mathrm{s}$. El flujo concatenado varía en
$$
\Delta\Phi_B = 100 \cdot 40 \cdot 10^{-4} \cdot (0{,}50 - 0{,}10)\,\mathrm{Wb} = 0{,}16\,\mathrm{Wb} ,
$$
por lo que la fem media tiene un valor absoluto $\dfrac{0{,}16}{0{,}20}\,\mathrm{V} = 0{,}80\,\mathrm{V}$. Si la bobina forma un circuito cerrado de resistencia total $4{,}0\,\mathrm{\Omega}$, la corriente inducida media es $0{,}20\,\mathrm{A}$.
:::

:::definizione{#fem-istantanea titolo="Fem inducida instantánea"}
La fem en un instante $t$ se obtiene haciendo que el intervalo $\Delta t$ tienda a cero. El límite del cociente $\dfrac{\Delta\Phi_B}{\Delta t}$ para $\Delta t \to 0$ es la derivada del flujo respecto al tiempo, como se vio en el tema sobre las derivadas de Matemáticas de 5.º curso. Por tanto, la **fem instantánea** es
$$
\mathcal{E}(t) = -\frac{d\Phi_B}{dt} .
$$
Si el flujo varía de manera uniforme, es decir, aumenta o disminuye en la misma cantidad en tiempos iguales, la fem instantánea es constante y coincide con la media. Por ejemplo, si el flujo concatenado con una espira es $\Phi_B(t) = 2{,}0 \cdot 10^{-3}\,t^2$, con $\Phi_B$ en weber y $t$ en segundos, la derivada es $4{,}0 \cdot 10^{-3}\,t$, por lo que
$$
\mathcal{E}(t) = -4{,}0 \cdot 10^{-3}\,t ,
\qquad
\mathcal{E}(3{,}0\,\mathrm{s}) = -1{,}2 \cdot 10^{-2}\,\mathrm{V} = -12\,\mathrm{mV} .
$$
En el mismo ejemplo la fem media entre $0$ y $3{,}0\,\mathrm{s}$ es $-\dfrac{18 \cdot 10^{-3}\,\mathrm{Wb}}{3{,}0\,\mathrm{s}} = -6{,}0\,\mathrm{mV}$, distinta del valor instantáneo porque el flujo no varía de manera uniforme.

::grafico{f="(x>=0?1:NaN)*2*x^2;12*x-18;6*x" punti="3,18,pieno" segmenti="3,0,3,18" xmin=-0.5 xmax=4.5 ymin=-4 ymax=36 nomi="t,Φ" legenda="\Phi_B(t) = 2t^2;\text{tangente en } t = 3;\text{secante entre } 0 \text{ y } 3" titolo="Flujo $\Phi_B$ en $\mathrm{mWb}$ en función de $t$ en $\mathrm{s}$. La fem instantánea en $t = 3\,\mathrm{s}$ es el valor opuesto de la pendiente de la tangente, $-12\,\mathrm{mV}$. La fem media entre $0$ y $3\,\mathrm{s}$ es el valor opuesto de la pendiente de la secante, $-6\,\mathrm{mV}$"}

:::

:::esempio{#lettura-grafico-flusso titolo="Lectura de la fem en la gráfica del flujo"}
El flujo concatenado con una espira crece uniformemente de $0$ a $12\,\mathrm{mWb}$ entre $t = 0$ y $t = 2\,\mathrm{s}$, permanece constante hasta $t = 3\,\mathrm{s}$ y después vuelve a cero de manera uniforme entre $t = 3\,\mathrm{s}$ y $t = 4\,\mathrm{s}$. En cada tramo la gráfica es un segmento, por lo que la fem es constante y se calcula mediante la expresión de la fem media:
$$
\mathcal{E} =
\begin{cases}
-\dfrac{12\,\mathrm{mWb}}{2\,\mathrm{s}} = -6\,\mathrm{mV} & \text{si } 0 < t < 2\,\mathrm{s} \\[10pt]
0 & \text{si } 2\,\mathrm{s} < t < 3\,\mathrm{s} \\[10pt]
-\dfrac{-12\,\mathrm{mWb}}{1\,\mathrm{s}} = 12\,\mathrm{mV} & \text{si } 3\,\mathrm{s} < t < 4\,\mathrm{s}
\end{cases}
$$
La fem cambia de signo cuando el flujo pasa de aumentar a disminuir, y su valor absoluto es el doble en el último tramo porque allí el flujo varía en la misma cantidad en la mitad de tiempo. Donde el flujo es constante, la fem es nula aunque el flujo valga $12\,\mathrm{mWb}$.

::grafico{f="x<0?NaN:(x<=2?6*x:(x<=3?12:(x<=4?12-12*(x-3):0)))" xmin=-0.5 xmax=5 ymin=-2 ymax=14 nomi="t,Φ" legenda="\Phi_B(t)" titolo="Flujo concatenado $\Phi_B$ en $\mathrm{mWb}$ en función del tiempo $t$ en $\mathrm{s}$. La fem vale $-6\,\mathrm{mV}$ en el primer tramo, $0$ en el segundo y $12\,\mathrm{mV}$ en el tercero"}

:::

## Ley de Lenz

:::teorema{#legge-di-lenz titolo="Ley de Lenz"}
Es una ley experimental. La corriente inducida circula en un sentido tal que el campo magnético que produce se opone a la **variación** del flujo que la ha generado.

La ley de Lenz explica el significado del signo menos en la ley de Faraday-Neumann, que con este signo se llama **ley de Faraday-Neumann-Lenz**. Permite determinar el sentido de la corriente inducida en tres pasos:

1. se establece si el flujo concatenado aumenta o disminuye,
2. se deduce el sentido del campo inducido en el interior del circuito, opuesto al campo externo si el flujo aumenta y del mismo sentido si el flujo disminuye,
3. con la regla de la mano derecha se determina el sentido de la corriente que produce ese campo.

Por ejemplo, una espira se encuentra en el plano del papel en un campo saliente ($\odot$) que aumenta. El flujo saliente aumenta, por lo que el campo inducido en el interior de la espira es entrante ($\otimes$). Con el pulgar de la mano derecha dirigido hacia el papel, los dedos curvados giran en sentido horario, por lo que la corriente inducida circula en sentido **horario**.

El signo de la fem se interpreta respecto a la normal $\hat{n}$ elegida para calcular el flujo. Una fem positiva hace circular la corriente en el sentido que, según la regla de la mano derecha, genera un campo del mismo sentido que $\hat{n}$. Una fem negativa la hace circular en el sentido opuesto. En el ejemplo, con $\hat{n}$ saliente, el flujo crece, por lo que la fem es negativa y la corriente genera un campo entrante.
:::

:::esempio{#magnete-anello titolo="Un imán que se acerca a un anillo"}
El polo norte de un imán se acerca a un anillo conductor a lo largo de su eje. El campo del imán sale del polo norte, por lo que atraviesa el anillo alejándose del imán, y el flujo crece porque el imán está cada vez más cerca. Según la ley de Lenz, el campo inducido en el interior del anillo se dirige hacia el imán. Si se observa el anillo desde el lado del imán, el campo inducido apunta hacia el observador, por lo que, según la regla de la mano derecha, la corriente circula en sentido antihorario. La cara del anillo orientada hacia el imán se comporta entonces como un polo norte y repele al imán que se acerca.

::grafico{assi=0 uguale=1 poligoni="0.2,-0.3 1.2,-0.3 1.2,0.3 0.2,0.3;1.2,-0.3 2.2,-0.3 2.2,0.3 1.2,0.3" linee="4.110,0.000 4.108,0.250 4.102,0.494 4.093,0.726 4.079,0.940 4.063,1.131 4.044,1.294 4.023,1.426 3.999,1.522 3.975,1.580 3.950,1.600 3.925,1.580 3.901,1.522 3.877,1.426 3.856,1.294 3.837,1.131 3.821,0.940 3.807,0.726 3.798,0.494 3.792,0.250 3.790,0.000 3.792,-0.250 3.798,-0.494 3.807,-0.726 3.821,-0.940 3.837,-1.131 3.856,-1.294 3.877,-1.426 3.901,-1.522 3.925,-1.580 3.950,-1.600 3.975,-1.580 3.999,-1.522 4.023,-1.426 4.044,-1.294 4.063,-1.131 4.079,-0.940 4.093,-0.726 4.102,-0.494 4.108,-0.250 4.110,-0.000" vettori="1.2,0.75,2.4,0.75,v;2.6,0,3.5,0,B;4.6,-0.45,3.4,-0.45,B′" etichette="0.6,-0.1,S;1.6,-0.1,N;3.2,1.5,N;4.45,1.5,S" xmin=0 xmax=5.6 ymin=-2.2 ymax=2.2 titolo="El polo norte del imán se acerca al anillo. El campo $\vec{B}$ del imán atraviesa el anillo y su flujo aumenta, por lo que el campo inducido $\vec{B}\,'$ se dirige hacia el imán y la cara del anillo próxima al imán se convierte en un polo norte"}

:::

:::osservazione{#lenz-energia titolo="Ley de Lenz y conservación de la energía"}
La ley de Lenz es una consecuencia de la conservación de la energía. En el ejemplo del imán y el anillo, la corriente inducida repele al imán, por lo que quien empuja el imán realiza un trabajo positivo contra esta fuerza. El trabajo se convierte en energía eléctrica de la corriente inducida, que se transforma en calor en el anillo. Si la corriente inducida circulase en sentido opuesto, el anillo atraería al imán. El imán aceleraría, la variación del flujo sería más rápida y la corriente más intensa, y se obtendrían energía cinética y energía eléctrica sin ningún trabajo externo, en contra del principio de conservación de la energía.
:::

:::attenzione{#lenz-variazione}
El campo inducido se opone a la *variación* del flujo y no al campo externo. Cuando el flujo disminuye, el campo inducido tiene el mismo sentido que el campo externo. Si disminuye el campo saliente del ejemplo de la espira en el papel, el flujo saliente disminuye. El campo inducido en el interior de la espira es entonces saliente y la corriente circula en sentido antihorario.
:::

## Corriente inducida y carga que atraviesa el circuito

:::teorema{#corrente-indotta-flusso titolo="Corriente inducida y flujo"}
En un circuito de resistencia total $R$ en el que varía el flujo concatenado, la corriente inducida es
$$
i = \frac{\mathcal{E}}{R} = -\frac{1}{R}\,\frac{d\Phi_B}{dt} .
$$
La relación se deduce de la primera ley de Ohm y de la ley de Faraday-Neumann-Lenz. Se supone que el campo magnético producido por la corriente inducida es despreciable frente al campo externo. La corriente inducida es proporcional a la rapidez con que varía el flujo y solo existe mientras el flujo varía. Si una fem inducida de $12\,\mathrm{mV}$ actúa en una espira de resistencia $0{,}040\,\mathrm{\Omega}$, la corriente inducida es $\dfrac{12 \cdot 10^{-3}}{0{,}040}\,\mathrm{A} = 0{,}30\,\mathrm{A}$.
:::

::::teorema{#carica-indotta titolo="Carga que atraviesa el circuito"}
Sea $R$ la resistencia total de un circuito y sea $\Delta\Phi_B$ la variación de su flujo concatenado en un intervalo de tiempo en el que el flujo varía siempre en el mismo sentido, es decir, solo aumenta o solo disminuye. Entonces, el valor absoluto de la carga que atraviesa una sección del circuito en ese intervalo es
$$
q = \frac{|\Delta\Phi_B|}{R} .
$$

La carga solo depende de la variación del flujo y es independiente del tiempo empleado. Una variación lenta produce una corriente débil durante un tiempo largo, una variación rápida produce una corriente intensa durante un tiempo breve y el producto es el mismo. Por ejemplo, una espira circular de radio $4{,}0\,\mathrm{cm}$ y resistencia $0{,}050\,\mathrm{\Omega}$ es perpendicular a un campo de $0{,}30\,\mathrm{T}$ y se extrae de él. El flujo pasa de $0{,}30 \cdot \pi \cdot 0{,}040^2\,\mathrm{Wb} \approx 1{,}51 \cdot 10^{-3}\,\mathrm{Wb}$ a cero, por lo que
$$
q = \frac{1{,}51 \cdot 10^{-3}}{0{,}050}\,\mathrm{C} \approx 3{,}0 \cdot 10^{-2}\,\mathrm{C} ,
$$
sea cual sea la rapidez de la extracción. Por tanto, midiendo la carga se puede medir el campo magnético.

:::dimostrazione
La idea es dividir el intervalo en muchos intervalos breves y sumar las cargas que pasan en cada uno.

Se divide el intervalo en intervalos $\Delta t_1$, $\Delta t_2$, … tan breves que en cada uno se puede considerar constante la corriente. En el primer intervalo el flujo varía en $\Delta\Phi_1$, por lo que, según la ley de Faraday-Neumann-Lenz, la corriente es $i_1 = -\dfrac{\Delta\Phi_1}{R\,\Delta t_1}$. La carga que pasa en ese intervalo es el producto de la corriente por el tiempo:
$$
q_1 = i_1\,\Delta t_1 = -\frac{\Delta\Phi_1}{R\,\Delta t_1} \cdot \Delta t_1 = -\frac{\Delta\Phi_1}{R} .
$$
Lo mismo se cumple en cada intervalo, por lo que la carga total es
$$
q_1 + q_2 + \ldots = -\frac{\Delta\Phi_1 + \Delta\Phi_2 + \ldots}{R} = -\frac{\Delta\Phi_B}{R} ,
$$
porque la suma de las variaciones del flujo en cada intervalo es la variación total $\Delta\Phi_B$. El flujo varía siempre en el mismo sentido, por lo que todas las cargas $q_1$, $q_2$, … tienen el mismo signo y la carga pasa siempre en el mismo sentido. Por tanto, el valor absoluto de la carga es $\dfrac{|\Delta\Phi_B|}{R}$.
:::
::::

## Fuerza electromotriz de movimiento

:::richiamo{titolo="Fuerza de Lorentz"}
Sobre una carga $q$ que se mueve con velocidad $\vec{v}$ en un campo magnético $\vec{B}$ actúa la fuerza $\vec{F} = q\,\vec{v} \times \vec{B}$, de módulo $|q|\,v B \sin\alpha$, donde $\alpha$ es el ángulo entre $\vec{v}$ y $\vec{B}$. Sobre un hilo rectilíneo de longitud $\ell$ por el que circula una corriente $I$ actúa la fuerza $\vec{F} = I\,\vec{\ell} \times \vec{B}$. Véase el tema sobre el campo magnético y la fuerza de Lorentz.
:::

::::teorema{#fem-cinetica titolo="Fem de una varilla en movimiento"}
Una varilla conductora de longitud $\ell$ se mueve con velocidad constante $\vec{v}$ en un campo magnético uniforme $\vec{B}$, y la varilla, $\vec{v}$ y $\vec{B}$ son perpendiculares dos a dos. Entonces, entre los extremos de la varilla se genera la fem
$$
\mathcal{E} = B \ell v .
$$
Se llama **fem de movimiento** (o motriz) porque se debe al movimiento del conductor. Si la varilla se desliza sobre dos raíles conductores unidos por una resistencia $R$, por el circuito circula la corriente $I = \dfrac{B \ell v}{R}$. Por ejemplo, una varilla de longitud $25\,\mathrm{cm}$ que se mueve a $4{,}0\,\mathrm{m/s}$ en un campo de $0{,}60\,\mathrm{T}$ tiene entre sus extremos una fem $0{,}60 \cdot 0{,}25 \cdot 4{,}0\,\mathrm{V} = 0{,}60\,\mathrm{V}$ y con $R = 1{,}5\,\mathrm{\Omega}$ la corriente es $0{,}40\,\mathrm{A}$.

::grafico{assi=0 uguale=1 linee="0,2.4 7,2.4;0,0 7,0;0,2.4 0,1.9 0.3,1.8 -0.3,1.6 0.3,1.4 -0.3,1.2 0.3,1.0 -0.3,0.8 0.3,0.6 0,0.5 0,0" poligoni="3.92,-0.3 4.08,-0.3 4.08,2.7 3.92,2.7" vettori="4.2,1.8,5.4,1.8,v;3.8,0.6,2.6,0.6,F;2.8,2.7,1.6,2.7,i;4.25,0.9,4.25,1.5" etichette="-0.8,1.2,R;1.2,1.7,⊗;2.4,1.7,⊗;1.2,0.7,⊗;5.6,0.6,⊗;6.4,1.7,⊗;6.4,0.6,⊗;4.4,1.15,i;4.15,-0.45,ℓ;6.4,2.8,B ⊗" xmin=-1.2 xmax=7.2 ymin=-0.8 ymax=3.2 titolo="Varilla sobre dos raíles en un campo $\vec{B}$ que entra en el papel ($\otimes$). La varilla se mueve hacia la derecha, la corriente inducida sube por la varilla y circula en sentido antihorario, y la fuerza magnética $\vec{F}$ sobre la varilla apunta hacia la izquierda"}

:::dimostrazione
La fem se deduce de dos maneras que dan el mismo resultado.

*Mediante la fuerza de Lorentz.* Los electrones de conducción y los iones de la varilla se mueven junto con ella con velocidad $\vec{v}$. Por tanto, sobre una carga $q$ de la varilla actúa la **fuerza de Lorentz** $q\,\vec{v} \times \vec{B}$. Como $\vec{v}$ y $\vec{B}$ son perpendiculares, la fuerza tiene módulo $q v B$. Además, es perpendicular tanto a $\vec{v}$ como a $\vec{B}$, por lo que se dirige a lo largo de la varilla. La fem es el trabajo realizado sobre una carga que recorre la varilla de un extremo al otro, dividido entre la carga. La fuerza es constante y paralela al desplazamiento $\ell$, por lo que el trabajo es $W = q v B\,\ell$ y
$$
\mathcal{E} = \frac{W}{q} = \frac{q v B\,\ell}{q} = B \ell v .
$$

*Mediante la variación del flujo.* Se considera el circuito formado por la varilla, los raíles y la resistencia. Sea $x$ la distancia de la varilla a la resistencia. El área del circuito es $S = \ell x$ y el campo es perpendicular al circuito, por lo que el flujo concatenado es $\Phi_B = B \ell x$. En el intervalo $\Delta t$ la varilla recorre $\Delta x = v\,\Delta t$ y el flujo varía en
$$
\Delta\Phi_B = B \ell\,\Delta x = B \ell v\,\Delta t .
$$
Según la **ley de Faraday-Neumann**, el valor absoluto de la fem es $\dfrac{\Delta\Phi_B}{\Delta t} = B \ell v$, de acuerdo con el primer cálculo.
:::
::::

:::osservazione{#verso-corrente-sbarretta titolo="Sentido de la corriente en la varilla"}
El sentido de la corriente inducida se determina mediante la fuerza de Lorentz o la ley de Lenz, y los dos métodos concuerdan. En la figura el campo es entrante y la varilla se mueve hacia la derecha. Según la regla de la mano derecha, el producto $\vec{v} \times \vec{B}$ apunta hacia la parte superior del papel, por lo que las cargas positivas son empujadas hacia arriba y la corriente sube por la varilla. Con la ley de Lenz se razona del siguiente modo. El área del circuito aumenta, por lo que aumenta el flujo entrante. El campo inducido en el interior del circuito es saliente y una corriente en sentido antihorario produce precisamente un campo saliente. En ambos casos la corriente sube por la varilla y circula en sentido antihorario.
:::

## Fuerza de frenado y balance energético

::::teorema{#forza-frenante titolo="Fuerza de frenado y balance energético"}
Una varilla de longitud $\ell$ se desliza con velocidad constante $v$ sobre dos raíles unidos por una resistencia $R$, en un campo uniforme $\vec{B}$ perpendicular al plano de los raíles. Las resistencias de la varilla y de los raíles y los rozamientos son despreciables. Entonces, sobre la varilla actúa una fuerza magnética opuesta a la velocidad, de módulo
$$
F = \frac{B^2 \ell^2 v}{R} ,
$$
y la potencia de la fuerza externa que mantiene constante la velocidad es igual a la potencia disipada en la resistencia:
$$
P_{\text{mecc}} = F v = R I^2 = P_{\text{diss}} .
$$
El trabajo de quien arrastra la varilla se transforma íntegramente en energía eléctrica y después en calor en la resistencia por efecto Joule. Con los datos del ejemplo de la fem de movimiento, $B = 0{,}60\,\mathrm{T}$, $\ell = 0{,}25\,\mathrm{m}$, $v = 4{,}0\,\mathrm{m/s}$ y $R = 1{,}5\,\mathrm{\Omega}$, la corriente es $I = 0{,}40\,\mathrm{A}$ y
$$
F = I \ell B = 0{,}40 \cdot 0{,}25 \cdot 0{,}60\,\mathrm{N} = 0{,}060\,\mathrm{N} ,
\qquad
F v = 0{,}24\,\mathrm{W} ,
\qquad
R I^2 = 1{,}5 \cdot 0{,}40^2\,\mathrm{W} = 0{,}24\,\mathrm{W} .
$$

:::dimostrazione
Por el teorema sobre la fem de una varilla en movimiento, en el circuito actúa la fem $B \ell v$, por lo que circula la corriente
$$
I = \frac{B \ell v}{R} .
$$
La varilla es un hilo de longitud $\ell$ por el que circula la corriente $I$ y que es perpendicular a $\vec{B}$, por lo que sobre ella actúa la fuerza magnética $I\,\vec{\ell} \times \vec{B}$, de módulo
$$
F = I \ell B = \frac{B \ell v}{R} \cdot \ell B = \frac{B^2 \ell^2 v}{R} .
$$
Según la ley de Lenz, la fuerza se opone al movimiento que hace aumentar el flujo, por lo que su sentido es opuesto al de la velocidad. En la figura de la varilla la corriente sube y el campo es entrante, de modo que $\vec{\ell} \times \vec{B}$ apunta hacia la izquierda mientras la varilla se mueve hacia la derecha.

La velocidad es constante, por lo que, según la primera ley de la dinámica, la fuerza externa equilibra la fuerza magnética y tiene módulo $F$. Su potencia es
$$
P_{\text{mecc}} = F v = \frac{B^2 \ell^2 v^2}{R} .
$$
La potencia disipada en la resistencia es
$$
P_{\text{diss}} = R I^2 = R \cdot \frac{B^2 \ell^2 v^2}{R^2} = \frac{B^2 \ell^2 v^2}{R} ,
$$
que es igual a $P_{\text{mecc}}$.
:::
::::

:::osservazione{#sbarretta-libera titolo="Varilla libre y velocidad límite"}
Si la fuerza externa deja de actuar, sobre la varilla solo queda la fuerza de frenado, opuesta a la velocidad. La varilla se frena y su energía cinética se transforma en calor en la resistencia. Una varilla de $50\,\mathrm{g}$ que se mueve a $2{,}0\,\mathrm{m/s}$ disipa en la resistencia, hasta detenerse, la energía $\dfrac{1}{2} \cdot 0{,}050 \cdot 2{,}0^2\,\mathrm{J} = 0{,}10\,\mathrm{J}$.

En cambio, si los raíles son verticales y la varilla de masa $m$ cae, el peso $mg$ es constante y la fuerza de frenado aumenta con la velocidad. La velocidad aumenta hasta que la fuerza de frenado equilibra el peso y después permanece constante. Esta **velocidad límite** se deduce de la condición
$$
\frac{B^2 \ell^2 v_{\text{lim}}}{R} = m g
\qquad
\Longrightarrow
\qquad
v_{\text{lim}} = \frac{m g R}{B^2 \ell^2} .
$$
Con $m = 10\,\mathrm{g}$, $R = 0{,}50\,\mathrm{\Omega}$, $B = 0{,}50\,\mathrm{T}$ y $\ell = 20\,\mathrm{cm}$ se obtiene $v_{\text{lim}} = \dfrac{0{,}010 \cdot 9{,}81 \cdot 0{,}50}{0{,}50^2 \cdot 0{,}20^2}\,\mathrm{m/s} \approx 4{,}9\,\mathrm{m/s}$. A la velocidad límite la energía cinética no cambia, por lo que toda la potencia del peso, $m g\,v_{\text{lim}} \approx 0{,}48\,\mathrm{W}$, se disipa en la resistencia.
:::

## Corrientes de Foucault

:::definizione{#correnti-foucault titolo="Corrientes de Foucault"}
Cuando un bloque de metal se mueve en un campo magnético o se encuentra en un campo magnético variable, el flujo varía a través de todos los recorridos cerrados interiores al metal. Por el metal circulan entonces corrientes inducidas cerradas, llamadas **corrientes de Foucault** o corrientes parásitas. Según la ley de Lenz, estas corrientes se oponen a la causa que las genera y, por efecto Joule, calientan el metal.

Para estimar su intensidad se considera una trayectoria circular de radio $3{,}0\,\mathrm{cm}$ dentro de una placa, perpendicular a un campo que aumenta en $2{,}0\,\mathrm{T}$ por segundo, y se supone que esa trayectoria tiene una resistencia $1{,}0 \cdot 10^{-3}\,\mathrm{\Omega}$. La fem a lo largo de la trayectoria es
$$
\mathcal{E} = \pi \cdot 0{,}030^2 \cdot 2{,}0\,\mathrm{V} \approx 5{,}7 \cdot 10^{-3}\,\mathrm{V} ,
$$
por lo que la corriente es de unos $5{,}7\,\mathrm{A}$ y la potencia disipada es de unos $\dfrac{\left( 5{,}7 \cdot 10^{-3} \right)^2}{1{,}0 \cdot 10^{-3}}\,\mathrm{W} \approx 32\,\mathrm{mW}$. La resistencia de un bloque macizo de metal es muy pequeña, por lo que incluso una fem pequeña produce corrientes intensas.
:::

:::osservazione{#applicazioni-foucault titolo="Frenos magnéticos y placas de inducción"}
Las corrientes de Foucault tienen dos efectos, la fuerza de frenado y el calor, y cada uno tiene una aplicación.

- En los **frenos magnéticos** de trenes, camiones y atracciones de feria, un disco o una lámina de metal unidos a las ruedas pasan entre los polos de un electroimán. Según la ley de Lenz, las corrientes de Foucault en el metal producen una fuerza que se opone al movimiento. La fuerza es proporcional a la velocidad, por lo que el freno es eficaz a altas velocidades. El metal no toca el electroimán, de modo que el freno no desgasta pastillas.
- En las **placas de inducción**, una corriente alterna circula por una bobina situada debajo de la placa y produce un campo magnético que varía muchos miles de veces por segundo. El campo atraviesa el fondo metálico de la olla, donde las corrientes de Foucault disipan energía por efecto Joule. Así se calienta la olla mientras la placa permanece casi fría.

En los dispositivos en los que las corrientes de Foucault suponen un desperdicio de energía, como los núcleos de los transformadores, el hierro se divide en láminas delgadas aisladas entre sí para que las trayectorias cerradas sean pequeñas y las corrientes débiles.
:::

## Campo eléctrico inducido

:::osservazione{#origine-campo-indotto titolo="Qué mueve las cargas en una espira en reposo"}
En la varilla en movimiento, la fem se debe a la fuerza de Lorentz porque las cargas se mueven junto con la varilla. En una espira *en reposo* atravesada por un campo magnético variable, las cargas están inicialmente en reposo y la fuerza magnética sobre una carga en reposo es nula. Sin embargo, la corriente inducida muestra que sobre las cargas actúa una fuerza a lo largo del hilo. Se concluye que el campo magnético variable produce un **campo eléctrico** que pone en movimiento las cargas de la espira.
:::

:::definizione{#campo-elettrico-indotto titolo="Campo eléctrico inducido"}
Un campo magnético que varía con el tiempo genera en el espacio circundante un **campo eléctrico inducido**. Este campo existe incluso sin la espira, que revela su presencia mediante la corriente inducida. La fem a lo largo de un recorrido cerrado es la **circulación** del campo eléctrico, es decir, la suma de las contribuciones $\vec{E} \cdot \Delta\vec{\ell}$ a lo largo del recorrido dividido en tramos breves $\Delta\vec{\ell}$:
$$
\mathcal{E} = \Gamma(\vec{E}) = \sum \vec{E} \cdot \Delta\vec{\ell} .
$$
La ley de Faraday-Neumann-Lenz se convierte entonces en $\Gamma(\vec{E}) = -\dfrac{d\Phi_B}{dt}$ y es válida para cualquier recorrido cerrado, incluso sin conductores. Las líneas del campo eléctrico inducido son **líneas cerradas** que rodean la región en la que varía el campo magnético.

En el caso más simétrico el campo se calcula fácilmente. En una región circular el campo magnético es uniforme, perpendicular al papel y varía a razón de $\dfrac{dB}{dt}$. Las líneas del campo eléctrico inducido son circunferencias con el mismo centro que la región y, a lo largo de una circunferencia de radio $r$ interior a la región, el campo tiene módulo constante y es tangente. La circulación es, por tanto, $E \cdot 2\pi r$ y el flujo a través del círculo es $B\,\pi r^2$. Al igualar los valores absolutos se obtiene
$$
E \cdot 2\pi r = \pi r^2\,\frac{dB}{dt}
\qquad
\Longrightarrow
\qquad
E = \frac{r}{2}\,\frac{dB}{dt} .
$$
Para $r = 5{,}0\,\mathrm{cm}$ y $\dfrac{dB}{dt} = 0{,}20\,\mathrm{T/s}$ el campo inducido vale $\dfrac{0{,}050}{2} \cdot 0{,}20\,\mathrm{V/m} = 5{,}0 \cdot 10^{-3}\,\mathrm{V/m}$.

::grafico{assi=0 uguale=1 unicolore=1 linee="1.000,0.000 0.991,0.131 0.966,0.259 0.924,0.383 0.866,0.500 0.793,0.609 0.707,0.707 0.609,0.793 0.500,0.866 0.383,0.924 0.259,0.966 0.131,0.991 0.000,1.000 -0.131,0.991 -0.259,0.966 -0.383,0.924 -0.500,0.866 -0.609,0.793 -0.707,0.707 -0.793,0.609 -0.866,0.500 -0.924,0.383 -0.966,0.259 -0.991,0.131 -1.000,0.000 -0.991,-0.131 -0.966,-0.259 -0.924,-0.383 -0.866,-0.500 -0.793,-0.609 -0.707,-0.707 -0.609,-0.793 -0.500,-0.866 -0.383,-0.924 -0.259,-0.966 -0.131,-0.991 -0.000,-1.000 0.131,-0.991 0.259,-0.966 0.383,-0.924 0.500,-0.866 0.609,-0.793 0.707,-0.707 0.793,-0.609 0.866,-0.500 0.924,-0.383 0.966,-0.259 0.991,-0.131 1.000,-0.000;2.000,0.000 1.983,0.261 1.932,0.518 1.848,0.765 1.732,1.000 1.587,1.218 1.414,1.414 1.218,1.587 1.000,1.732 0.765,1.848 0.518,1.932 0.261,1.983 0.000,2.000 -0.261,1.983 -0.518,1.932 -0.765,1.848 -1.000,1.732 -1.218,1.587 -1.414,1.414 -1.587,1.218 -1.732,1.000 -1.848,0.765 -1.932,0.518 -1.983,0.261 -2.000,0.000 -1.983,-0.261 -1.932,-0.518 -1.848,-0.765 -1.732,-1.000 -1.587,-1.218 -1.414,-1.414 -1.218,-1.587 -1.000,-1.732 -0.765,-1.848 -0.518,-1.932 -0.261,-1.983 -0.000,-2.000 0.261,-1.983 0.518,-1.932 0.765,-1.848 1.000,-1.732 1.218,-1.587 1.414,-1.414 1.587,-1.218 1.732,-1.000 1.848,-0.765 1.932,-0.518 1.983,-0.261 2.000,-0.000;3.000,0.000 2.974,0.392 2.898,0.776 2.772,1.148 2.598,1.500 2.380,1.826 2.121,2.121 1.826,2.380 1.500,2.598 1.148,2.772 0.776,2.898 0.392,2.974 0.000,3.000 -0.392,2.974 -0.776,2.898 -1.148,2.772 -1.500,2.598 -1.826,2.380 -2.121,2.121 -2.380,1.826 -2.598,1.500 -2.772,1.148 -2.898,0.776 -2.974,0.392 -3.000,0.000 -2.974,-0.392 -2.898,-0.776 -2.772,-1.148 -2.598,-1.500 -2.380,-1.826 -2.121,-2.121 -1.826,-2.380 -1.500,-2.598 -1.148,-2.772 -0.776,-2.898 -0.392,-2.974 -0.000,-3.000 0.392,-2.974 0.776,-2.898 1.148,-2.772 1.500,-2.598 1.826,-2.380 2.121,-2.121 2.380,-1.826 2.598,-1.500 2.772,-1.148 2.898,-0.776 2.974,-0.392 3.000,-0.000" vettori="1,-0.25,1,0.35;-1,0.25,-1,-0.35;2,-0.4,2,0.6,E;-2,0.4,-2,-0.6;0,3,-1.4,3;0,-3,1.4,-3" etichette="0.45,1.45,⊗;-0.75,1.45,⊗;0.45,-1.6,⊗;-0.75,-1.6,⊗;1.35,2.35,⊗;-1.65,2.35,⊗;1.35,-2.5,⊗;-1.65,-2.5,⊗;-0.25,-0.1,⊗;3.1,2.5,B ⊗ aumenta" xmin=-4 xmax=4.6 ymin=-3.5 ymax=3.5 titolo="Líneas del campo eléctrico inducido en una región donde aumenta el campo magnético que entra en el papel ($\otimes$). Son circunferencias recorridas en sentido antihorario y el campo vale $E = \dfrac{r}{2}\,\dfrac{dB}{dt}$"}

:::

:::attenzione{#campo-indotto-non-conservativo}
El campo eléctrico inducido *no* es conservativo, a diferencia del campo electrostático producido por cargas en reposo, que tiene circulación nula. En el ejemplo con $r = 5{,}0\,\mathrm{cm}$ y $\dfrac{dB}{dt} = 0{,}20\,\mathrm{T/s}$ la circulación a lo largo de la circunferencia es
$$
\Gamma(\vec{E}) = \pi \cdot 0{,}050^2 \cdot 0{,}20\,\mathrm{V} \approx 1{,}6 \cdot 10^{-3}\,\mathrm{V} .
$$
Por tanto, el trabajo realizado sobre un electrón que da una vuelta completa es $e\,\Gamma(\vec{E}) \approx 2{,}5 \cdot 10^{-22}\,\mathrm{J}$ y en cada vuelta recibe la misma cantidad, aunque vuelva al mismo punto. Para este campo no se puede definir el potencial eléctrico. El campo eléctrico inducido aparece en las ecuaciones de Maxwell, que se estudian en el tema sobre las ecuaciones de Maxwell y las ondas electromagnéticas.
:::
