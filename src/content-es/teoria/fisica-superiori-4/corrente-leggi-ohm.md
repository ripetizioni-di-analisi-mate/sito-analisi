---
titolo: "Corriente eléctrica, leyes de Ohm y efecto Joule"
sommario: "Sentido e intensidad de la corriente, resistencia, temperatura, potencia eléctrica, medidas y consumo."
---

## Intensidad y sentido de la corriente

:::definizione{#corrente titolo="Carga que atraviesa una sección"}
Se considera una sección transversal del hilo, se fija un sentido positivo a lo largo del conductor y se representa con $\Delta q$ el saldo algebraico de la carga que atraviesa la sección en el tiempo $\Delta t$. Una carga positiva que se mueve en el sentido elegido aporta una contribución positiva. Una carga negativa que se mueve en el mismo sentido aporta una contribución negativa. La **corriente media** es

$$
I_{\mathrm{media}}=\frac{\Delta q}{\Delta t},\qquad 1\,\mathrm{A}=1\,\mathrm{C/s}.
$$

El amperio equivale a un culombio por segundo. Si la corriente es constante, $\Delta q=I\Delta t$. Por ejemplo, $0{,}50\,\mathrm{A}$ durante un minuto corresponden a $30\,\mathrm{C}$. La corriente se refiere al paso de carga a través de la sección durante una medida. La carga presente en el metal en un instante determinado es otra magnitud.

El **sentido convencional** de la corriente es aquel en el que se moverían las cargas positivas. En un hilo metálico, los electrones tienen carga negativa, por lo que su deriva media es opuesta a ese sentido. Si se invierte la orientación de referencia, se invierte el signo asignado a $I$, mientras que el flujo físico a través de la sección sigue siendo el mismo.
:::

:::esempio{titolo="Corriente que cambia durante la medida"}
Una corriente vale $1{,}2\,\mathrm{A}$ durante $5\,\mathrm{s}$ y $0{,}30\,\mathrm{A}$ durante los $15\,\mathrm{s}$ siguientes, siempre en el mismo sentido. La carga total se obtiene sumando la carga que pasa en cada tramo.

$$
\Delta q=(1{,}2\cdot 5+0{,}30\cdot 15)\,\mathrm{C}=10{,}5\,\mathrm{C},\qquad I_{\mathrm{media}}=\frac{10{,}5}{20}\,\mathrm{A}=0{,}525\,\mathrm{A}.
$$

El segundo tramo dura el triple que el primero, por lo que tiene mayor peso en la media. Si, en cambio, la corriente del segundo tramo tiene sentido opuesto, al término $4{,}5\,\mathrm{C}$ se le debe asignar signo negativo y el saldo pasa a ser $1{,}5\,\mathrm{C}$. El módulo de la carga que ha circulado en ambos sentidos en conjunto sigue siendo $10{,}5\,\mathrm{C}$.

::grafico{f="0" area="1.2;0;0;5|0.3;0;5;20" xmin=0 xmax=20 ymin=0 ymax=1.5 nomi="t,I" punti="5,1.2,pieno;20,0.3,pieno" titolo="Tiempo en segundos y corriente en amperios. El área bajo la gráfica es la carga, $6{,}0\,\mathrm{C}$ en el primer tramo y $4{,}5\,\mathrm{C}$ en el segundo."}
:::

:::attenzione
El signo de $I$ depende del sentido positivo elegido y del saldo de carga y es independiente del signo de los portadores. Si $3{,}0\cdot10^{18}$ electrones por segundo atraviesan la sección de derecha a izquierda, la carga negativa que va hacia la izquierda equivale a una carga positiva que va hacia la derecha. Con sentido positivo de izquierda a derecha se tiene

$$
I=\frac{3{,}0\cdot10^{18}\cdot1{,}60\cdot10^{-19}\,\mathrm{C}}{1\,\mathrm{s}}=+0{,}48\,\mathrm{A}.
$$

Con el sentido positivo opuesto, el mismo flujo físico daría $-0{,}48\,\mathrm{A}$.
:::

:::esempio{titolo="Cuántos electrones pasan en un segundo"}
Cada electrón transporta una carga de módulo $e=1{,}60\cdot10^{-19}\,\mathrm{C}$, por lo que el número de electrones que atraviesan la sección en el tiempo $\Delta t$ es $N=\dfrac{|I|\Delta t}{e}$. Para $I=1{,}0\,\mathrm{A}$ y $\Delta t=1\,\mathrm{s}$

$$
N=\frac{1{,}0\cdot1}{1{,}60\cdot10^{-19}}=6{,}25\cdot10^{18}.
$$

Por tanto, un amperio corresponde al paso de unos $6{,}25$ trillones de electrones por segundo. Como hay muchísimos portadores disponibles, la deriva de cada uno puede ser muy lenta.
:::

## Portadores y velocidad de deriva

:::teorema{#deriva titolo="Corriente de un tipo de portador"}
En un tramo uniforme con un solo tipo de portador, sean $n$ el número de portadores por unidad de volumen, $q$ la carga de cada uno, $A$ el área de la sección y $v_d$ el módulo de la velocidad de deriva. En el tiempo $\Delta t$, el movimiento de deriva lleva a través de la sección los portadores contenidos por término medio en un volumen $Av_d\Delta t$. Al multiplicar por $n|q|$ se obtiene el módulo de la carga que ha circulado y, al dividir por el tiempo, se deduce que

$$
|I|=n|q|Av_d.
$$

La densidad $n$ se mide en $\mathrm{m^{-3}}$ y la sección en $\mathrm{m^2}$. El producto por $v_d$ da el número de portadores que pasan en un segundo. El movimiento aleatorio de los electrones contribuye en ambos sentidos. La deriva debida al campo eléctrico determina el saldo.
:::

:::esempio{titolo="Orden de magnitud de la deriva"}
Consideremos $n=8{,}0\cdot10^{28}\,\mathrm{m^{-3}}$, $|q|=1{,}60\cdot10^{-19}\,\mathrm{C}$, $A=1{,}0\,\mathrm{mm^2}=1{,}0\cdot10^{-6}\,\mathrm{m^2}$ y $I=1{,}0\,\mathrm{A}$. La velocidad de deriva se obtiene despejando $v_d$.

$$
v_d=\frac{I}{n|q|A}=\frac{1{,}0}{8{,}0\cdot10^{28}\cdot1{,}60\cdot10^{-19}\cdot10^{-6}}\,\mathrm{m/s}\simeq7{,}81\cdot10^{-5}\,\mathrm{m/s}.
$$

En un segundo, la deriva media es, por tanto, de unos $0{,}078\,\mathrm{mm}$. La rápida respuesta del circuito al cerrar un interruptor depende de la propagación de la variación del campo electromagnético por el circuito. Los electrones que ya estaban cerca del dispositivo participan en el movimiento de deriva.
:::

:::esempio{titolo="Tiempo para recorrer un metro"}
Con la velocidad de deriva $7{,}81\cdot10^{-5}\,\mathrm{m/s}$ del hilo de $1{,}0\,\mathrm{mm^2}$ por el que circula una corriente de $1{,}0\,\mathrm{A}$, un electrón que avanza a velocidad constante recorre $1{,}0\,\mathrm{m}$ en

$$
t=\frac{1{,}0\,\mathrm{m}}{7{,}81\cdot10^{-5}\,\mathrm{m/s}}\simeq1{,}28\cdot10^{4}\,\mathrm{s},
$$

es decir, aproximadamente $3{,}6\,\mathrm{h}$. Si la corriente en el mismo hilo se duplica, $v_d$ se duplica porque es proporcional a $I$ cuando $n$ y $A$ están fijos, y el tiempo se reduce a la mitad.
:::

:::attenzione
La velocidad de deriva es mucho menor que la velocidad de agitación térmica. En el modelo clásico de un gas de electrones libres a $300\,\mathrm K$, la velocidad cuadrática media vale

$$
v=\sqrt{\frac{3k_BT}{m_e}}=\sqrt{\frac{3\cdot1{,}38\cdot10^{-23}\cdot300}{9{,}11\cdot10^{-31}}}\,\mathrm{m/s}\simeq1{,}2\cdot10^{5}\,\mathrm{m/s}.
$$

La deriva de $7{,}8\cdot10^{-5}\,\mathrm{m/s}$ es aproximadamente $10^{-9}$ veces este valor. El movimiento térmico tiene direcciones aleatorias y un saldo de carga nulo a través de la sección, por lo que solo la deriva contribuye a $I$.
:::

## Resistencia y curva característica tensión-corriente

:::teorema{#ohm titolo="Conductor óhmico en condiciones fijas"}
Un componente es **óhmico** en el intervalo de medida si la tensión entre sus extremos es proporcional a la corriente cuando se mantienen constantes las condiciones, en particular la temperatura. Escribimos $V$ para la caída de tensión en el sentido de la corriente convencional a través de un resistor.

$$
V=RI,\qquad 1\,\Omega=1\,\mathrm{V/A}.
$$

Si el eje horizontal representa $I$ y el vertical $V$, la pendiente de la recta es $R$. Dados dos puntos, se divide la variación vertical por la variación horizontal. Si se intercambian los ejes, la gráfica de $I$ en función de $V$ tiene pendiente $\dfrac{1}{R}$ en $\mathrm{A/V}$. La lectura de las unidades permite identificar qué razón proporciona la gráfica.
:::

:::esempio{titolo="Los mismos resistores en las dos gráficas"}
Para el resistor de $2\,\Omega$, a $I=1\,\mathrm{A}$ se tiene $V=2\,\mathrm{V}$, mientras que a $I=2\,\mathrm{A}$ se tiene $V=4\,\mathrm{V}$. En la gráfica de $V$ en función de $I$, la pendiente es, por tanto, $\dfrac{4-2}{2-1}\,\mathrm{V/A}=2\,\Omega$. Para $R=4\,\Omega$ se tiene el doble de pendiente. En la gráfica con los ejes intercambiados, a $V=4\,\mathrm{V}$ el primer resistor absorbe $2\,\mathrm{A}$ y el segundo $1\,\mathrm{A}$. Ahora la recta de mayor pendiente corresponde a la resistencia menor.

::grafico{f="2*x;4*x" xmin=0 xmax=3 ymin=0 ymax=13 nomi="I,V" legenda="R=2\,\Omega; R=4\,\Omega" punti="1,2,pieno;2,4,pieno" titolo="Tensión en voltios y corriente en amperios. La pendiente mide la resistencia."}

::grafico{f="x/2;x/4" xmin=0 xmax=8 ymin=0 ymax=5 nomi="V,I" legenda="R=2\,\Omega; R=4\,\Omega" punti="4,2,pieno;4,1,pieno" titolo="Corriente en amperios y tensión en voltios. La pendiente es el inverso de la resistencia."}
:::

:::attenzione
La razón $\dfrac{V}{I}$ en un solo punto se puede medir para cualquier curva característica con $I\neq0$. Para verificar la ley de Ohm hay que comprobar que se mantiene constante en el intervalo. Un componente que absorbe $0{,}10\,\mathrm{A}$ a $2\,\mathrm{V}$ y $0{,}15\,\mathrm{A}$ a $4\,\mathrm{V}$ da razones de $20\,\Omega$ y aproximadamente $26{,}7\,\Omega$. Si las condiciones de medida son las mismas, una única resistencia constante no describe los dos datos. Un filamento que se calienta puede dar precisamente una curva característica cuya pendiente cambia.
:::

:::osservazione
Un componente es óhmico si la característica con $I$ en ordenadas y $V$ en abscisas es una recta que pasa por el origen. La característica del componente de la advertencia anterior es una curva cuya pendiente disminuye al aumentar $V$. La recta que pasa por el origen y por el primer punto daría $0{,}20\,\mathrm{A}$ a $4\,\mathrm{V}$, frente a los $0{,}15\,\mathrm{A}$ medidos.

::grafico{f="100*(x/2)^0.585;50*x" xmin=0 xmax=6 ymin=0 ymax=400 nomi="V,I (mA)" legenda="\text{componente\ no\ óhmico};R=20\,\Omega" punti="2,100,pieno;4,150,pieno" titolo="Tensión en voltios y corriente en miliamperios. La curva se separa de la recta de un resistor de $20\,\Omega$ a partir del punto común."}
:::

## Resistividad, longitud y sección

:::teorema{#resistivita titolo="Segunda ley de Ohm"}
A temperatura fija, para un hilo homogéneo y uniforme de longitud $L$ y área de sección $A$, se cumple

$$
R=\rho\frac{L}{A}.
$$

La **resistividad** $\rho$ caracteriza el material y se mide en $\Omega\,\mathrm{m}$. Al duplicar la longitud con el mismo material y la misma sección se obtiene el doble de resistencia. En cambio, al duplicar el diámetro de la sección circular, $A=\dfrac{\pi d^2}{4}$ se cuadruplica y la resistencia se reduce a un cuarto.

Si el hilo se alarga con volumen constante $\mathcal V=LA$ y la resistividad sigue siendo la misma, la sección disminuye. Al sustituir $A=\dfrac{\mathcal V}{L}$ se obtiene $R=\rho\dfrac{L^2}{\mathcal V}$. En estas condiciones, el doble de longitud implica el cuádruple de resistencia, porque cambian tanto el numerador como el denominador de la ley original.
:::

::::teorema{#filo-tratti titolo="Resistencia y dimensiones del hilo"}
Se considera un hilo homogéneo de longitud $L=NL_1$ y sección $A=MA_1$, con $N$ y $M$ enteros, a temperatura fija. Cada hilo de longitud $L_1$ y sección $A_1$ del mismo material tiene la misma resistencia $R_1$ y cumple la ley de Ohm. Entonces, la resistencia del hilo grande es

$$
R=\frac{N}{M}R_1=\rho\frac{L}{A},\qquad \rho=\frac{R_1A_1}{L_1}.
$$

La constante $\rho$ es la misma para todos los hilos del material porque $R_1$, $A_1$ y $L_1$ se refieren a un hilo cualquiera de ese material. Con esta relación se predice la resistencia de un hilo de dimensiones distintas de las medidas. Unos tramos de $10\,\mathrm{m}$ y $1{,}0\,\mathrm{mm^2}$ con $R_1=0{,}17\,\Omega$ dan, para $L=30\,\mathrm{m}$ y $A=2{,}0\,\mathrm{mm^2}$, $N=3$, $M=2$ y $R=\dfrac{3}{2}\cdot0{,}17\,\Omega=0{,}255\,\Omega$. Para razones no enteras $\dfrac{L}{L_1}$ y $\dfrac{A}{A_1}$, las medidas confirman la fórmula.

:::dimostrazione
Se construye el hilo grande con hilos iguales al de referencia, primero uno a continuación de otro para obtener la longitud y después uno al lado del otro para obtener la sección.

Para la longitud se colocan $N$ tramos en fila. La carga no se acumula en los puntos de contacto, por lo que por cada tramo circula la misma corriente $I$. La tensión entre los extremos del hilo es la suma de las tensiones de cada tramo porque la diferencia de potencial entre los extremos es la suma de las diferencias de potencial entre puntos consecutivos. Cada tramo tiene una tensión $R_1I$, por lo que $V=NR_1I$ y la resistencia de la fila es $\dfrac{V}{I}=NR_1$.

Para la sección se colocan lado a lado $M$ filas iguales, cada una de resistencia $NR_1$, con los extremos conectados entre sí. Las $M$ filas tienen los mismos extremos, por lo que tienen la misma tensión $V$ y por cada una circula la corriente $\dfrac{V}{NR_1}$. En los puntos de conexión se conserva la carga, así que la corriente total es la suma

$$
I=M\frac{V}{NR_1},\qquad R=\frac{V}{I}=\frac{N}{M}R_1.
$$

Al sustituir $N=\dfrac{L}{L_1}$ y $M=\dfrac{A}{A_1}$ se obtiene

$$
R=\frac{R_1A_1}{L_1}\cdot\frac{L}{A}=\rho\frac{L}{A}.
$$
:::
::::

:::esempio{titolo="Del diámetro a la resistencia"}
Un hilo de cobre con $\rho=1{,}7\cdot10^{-8}\,\Omega\,\mathrm{m}$ tiene una longitud $5{,}0\,\mathrm{m}$ y un diámetro $1{,}0\,\mathrm{mm}$. El área de la sección circular es $A=\dfrac{\pi d^2}{4}=\pi\,(0{,}50\cdot10^{-3}\,\mathrm{m})^2=7{,}85\cdot10^{-7}\,\mathrm{m^2}$, por lo que

$$
R=\rho\frac{L}{A}=\frac{1{,}7\cdot10^{-8}\cdot5{,}0}{7{,}85\cdot10^{-7}}\,\Omega=0{,}108\,\Omega.
$$

Con un diámetro $2{,}0\,\mathrm{mm}$, el área se cuadruplica y $R=0{,}027\,\Omega$. Un hilo de aluminio con $\rho=2{,}8\cdot10^{-8}\,\Omega\,\mathrm{m}$, de longitud $10\,\mathrm{m}$ y sección $1{,}0\,\mathrm{mm^2}=1{,}0\cdot10^{-6}\,\mathrm{m^2}$, tiene $R=0{,}28\,\Omega$, frente a $0{,}17\,\Omega$ del cobre con las mismas dimensiones.

::grafico{f="21.65*x;5.411*x" xmin=0 xmax=10 ymin=0 ymax=250 nomi="L,R (mΩ)" legenda="d=1{,}0\,\mathrm{mm};d=2{,}0\,\mathrm{mm}" punti="5,108.2,pieno;5,27.1,pieno" titolo="Longitud en metros y resistencia en miliohmios para dos hilos de cobre. Para la misma longitud, la resistencia es inversamente proporcional al cuadrado del diámetro."}
:::

:::osservazione
Las resistividades a $20\,{}^\circ\mathrm{C}$ de algunos conductores son:

- cobre $1{,}7\cdot10^{-8}\,\Omega\,\mathrm{m}$,
- aluminio $2{,}8\cdot10^{-8}\,\Omega\,\mathrm{m}$,
- wolframio $5{,}6\cdot10^{-8}\,\Omega\,\mathrm{m}$,
- níquel-cromo (aleación) $1{,}1\cdot10^{-6}\,\Omega\,\mathrm{m}$.

Un hilo de níquel-cromo tiene una resistencia aproximadamente $65$ veces la de un hilo de cobre de las mismas dimensiones porque $\dfrac{1{,}1\cdot10^{-6}}{1{,}7\cdot10^{-8}}\simeq65$. Por eso las aleaciones de este tipo se utilizan en los elementos calefactores. Para obtener $30\,\Omega$ con una sección $0{,}50\,\mathrm{mm^2}$ bastan unos $14\,\mathrm{m}$ de níquel-cromo, mientras que se necesitarían unos $880\,\mathrm{m}$ de cobre.
:::

:::attenzione
La resistencia y la resistividad son magnitudes distintas, con unidades distintas. La resistividad es una propiedad del material a una temperatura dada y la resistencia depende también de la forma. Dos hilos de cobre de $1{,}0\,\mathrm{mm^2}$, de longitudes $1{,}0\,\mathrm{m}$ y $10\,\mathrm{m}$, tienen la misma $\rho=1{,}7\cdot10^{-8}\,\Omega\,\mathrm{m}$ y resistencias $0{,}017\,\Omega$ y $0{,}17\,\Omega$.
:::

:::esempio{titolo="Conversión de la sección de un hilo"}
Un hilo de resistividad $1{,}7\cdot10^{-8}\,\Omega\,\mathrm{m}$ tiene una longitud $10\,\mathrm{m}$ y una sección $1{,}0\,\mathrm{mm^2}$. Como $1\,\mathrm{mm}=10^{-3}\,\mathrm{m}$, el factor de conversión se eleva al cuadrado para obtener $1\,\mathrm{mm^2}=10^{-6}\,\mathrm{m^2}$.

$$
R=\frac{1{,}7\cdot10^{-8}\cdot10}{1{,}0\cdot10^{-6}}\,\Omega=0{,}17\,\Omega.
$$

Si se debe diseñar un hilo de la misma sección con $R=0{,}34\,\Omega$, se despeja $L$ y se obtiene $20\,\mathrm{m}$. Esta comprobación concuerda con la duplicación de la resistencia para un material y una sección fijos.
:::

## Resistencia y temperatura

:::teorema{#temperatura-resistenza titolo="Modelo lineal en torno a una temperatura"}
Para muchos metales, en un intervalo limitado en torno a una temperatura de referencia $T_0$, la resistencia se puede aproximar mediante

$$
R(T)=R_0[1+\alpha(T-T_0)].
$$

$R_0$ es la resistencia medida a $T_0$ y $\alpha$ es el coeficiente térmico referido a ese valor. El producto $\alpha(T-T_0)$ es la variación relativa de la resistencia, sin unidades. Una diferencia de $50\,{}^\circ\mathrm{C}$ equivale también a $50\,\mathrm{K}$. La constante $273{,}15$ entre las escalas absoluta y Celsius se elimina al restar dos temperaturas.

Para $R_0=10\,\Omega$ a $20\,{}^\circ\mathrm{C}$, $\alpha=4{,}0\cdot10^{-3}\,\mathrm{K^{-1}}$ y una temperatura final de $70\,{}^\circ\mathrm{C}$, el factor de variación es $1+0{,}004\cdot50=1{,}20$ y $R=12\,\Omega$. A tensión fija, la corriente se reduce a una fracción $\dfrac{10}{12}$ del valor inicial. La corriente disminuye aproximadamente un $17\%$, mientras que la resistencia aumenta un $20\%$, porque la corriente es inversamente proporcional a la resistencia.

::grafico{f="10*(1+0.004*(x-20))" xmin=0 xmax=100 ymin=0 ymax=14 nomi="T,R (Ω)" punti="20,10,pieno;70,12,pieno" titolo="Temperatura en grados Celsius. La recta describe el intervalo en el que es válido el modelo."}
:::

:::attenzione
El modelo lineal es válido donde $\alpha$ permanece aproximadamente constante. Con $R_0=10\,\Omega$ a $20\,{}^\circ\mathrm{C}$ y $\alpha=4{,}0\cdot10^{-3}\,\mathrm{K^{-1}}$, la ley daría $R=0$ a $T=20-\dfrac{1}{4{,}0\cdot10^{-3}}=-230\,{}^\circ\mathrm{C}$ y valores negativos por debajo de esa temperatura. Una resistencia negativa carece de sentido para un hilo pasivo, por lo que el modelo no es aplicable a esas temperaturas. Además, algunos materiales, como los semiconductores, tienen una resistencia que disminuye al aumentar la temperatura.
:::

:::esempio{titolo="Termómetro de resistencia"}
Un termómetro de resistencia de platino tiene $R_0=100\,\Omega$ a $T_0=0\,{}^\circ\mathrm{C}$ y $\alpha=3{,}85\cdot10^{-3}\,\mathrm{K^{-1}}$ referido a $T_0$. A $100\,{}^\circ\mathrm{C}$, la resistencia vale $R=100\,(1+3{,}85\cdot10^{-3}\cdot100)\,\Omega=138{,}5\,\Omega$. Si la medida da $R=118\,\Omega$, se despeja la temperatura en la ley lineal:

$$
T=T_0+\frac{1}{\alpha}\left(\frac{R}{R_0}-1\right)=\frac{1}{3{,}85\cdot10^{-3}}\cdot0{,}18\,{}^\circ\mathrm{C}\simeq46{,}8\,{}^\circ\mathrm{C}.
$$

:::

## Potencia eléctrica y efecto Joule

:::teorema{#joule titolo="Potencia absorbida por un resistor"}
En el sentido de la corriente a través del resistor, cada culombio experimenta una caída de potencial $V$ y transfiere $V$ julios por culombio. En un tiempo $\Delta t$ pasa una carga $\Delta q$. Como la energía transferida es $V\Delta q$, la potencia es

$$
P=\frac{V\Delta q}{\Delta t}=VI.
$$

Para un resistor óhmico se puede sustituir $V=RI$ o $I=\dfrac{V}{R}$ y se obtiene

$$
P=RI^2=\frac{V^2}{R}.
$$

La potencia es la energía transferida por unidad de tiempo y se mide en vatios. En el resistor, la energía eléctrica se transforma en energía interna y se cede parcial o totalmente en forma de calor, según las condiciones.
:::

:::esempio{titolo="Una sustitución en dos condiciones distintas"}
Un resistor de $12\,\Omega$ a $6\,\mathrm{V}$ absorbe $0{,}50\,\mathrm{A}$ y disipa $3\,\mathrm{W}$. Se aumenta la resistencia a $24\,\Omega$. Si un generador ideal mantiene $6\,\mathrm{V}$, la corriente baja a $0{,}25\,\mathrm{A}$ y la potencia pasa a ser $1{,}5\,\mathrm{W}$. Si, en cambio, una fuente mantiene $0{,}50\,\mathrm{A}$, la caída de tensión sube a $12\,\mathrm{V}$ y la potencia pasa a ser $6\,\mathrm{W}$. Por tanto, el significado de la comparación depende de la magnitud que se mantenga constante.

::grafico{f="36/x;0.25*x" xmin=0 xmax=30 ymin=0 ymax=9 nomi="R,P (W)" legenda="V=6\,\mathrm{V};I=0{,}50\,\mathrm{A}" punti="12,3,pieno;24,1.5,pieno;24,6,pieno" titolo="Resistencia en ohmios. En $R=12\,\Omega$, las curvas se cortan. En $R=24\,\Omega$, dan potencias distintas."}
:::

:::esempio{titolo="Resistencia de una bombilla encendida"}
Una bombilla lleva las indicaciones $60\,\mathrm{W}$ y $230\,\mathrm{V}$. En las condiciones nominales, de la relación $P=VI$ y de $P=\dfrac{V^2}{R}$ se obtienen

$$
I=\frac{P}{V}=\frac{60}{230}\,\mathrm{A}=0{,}261\,\mathrm{A},\qquad R=\frac{V^2}{P}=\frac{230^2}{60}\,\Omega\simeq882\,\Omega.
$$

Esta es la resistencia del filamento encendido. En frío, el filamento tiene una resistencia mucho menor porque la resistencia de un metal aumenta con la temperatura.
:::

:::esempio{titolo="Calor disipado en los cables"}
Un hilo de cobre de longitud $10\,\mathrm{m}$ y sección $1{,}0\,\mathrm{mm^2}$ tiene $R=0{,}17\,\Omega$. Cuando por él circula una corriente de $10\,\mathrm{A}$, disipa

$$
P=RI^2=0{,}17\cdot10^2\,\mathrm{W}=17\,\mathrm{W}.
$$

Con una sección $2{,}5\,\mathrm{mm^2}$, la resistencia es $R=\dfrac{1{,}7\cdot10^{-8}\cdot10}{2{,}5\cdot10^{-6}}\,\Omega=0{,}068\,\Omega$ y la potencia disipada baja a $6{,}8\,\mathrm{W}$. Para la misma corriente, la potencia es proporcional a $R$. Por eso los cables destinados a corrientes mayores tienen mayor sección.

::grafico{f="0.17*x^2;0.068*x^2" xmin=0 xmax=16 ymin=0 ymax=45 nomi="I,P (W)" legenda="A=1{,}0\,\mathrm{mm^2};A=2{,}5\,\mathrm{mm^2}" punti="10,17,pieno;10,6.8,pieno" titolo="Corriente en amperios. La potencia disipada aumenta con el cuadrado de la corriente."}
:::

## Energía, kilovatio hora y rendimiento

:::definizione{#energia-consumo titolo="Energía transferida en un intervalo"}
Si la potencia es constante, la energía transferida en el intervalo $\Delta t$ es $E=P\Delta t$. Para un aparato que cambia de potencia durante el uso se suman las energías de cada intervalo o se multiplica la potencia media por el tiempo total.

$$
1\,\mathrm{kWh}=1000\,\mathrm{W}\cdot3600\,\mathrm{s}=3{,}6\cdot10^6\,\mathrm{J}.
$$

Un dispositivo de $1{,}5\,\mathrm{kW}$ encendido durante $2\,\mathrm{h}$ absorbe $3\,\mathrm{kWh}$, equivalentes a $1{,}08\cdot10^7\,\mathrm{J}$. El kilovatio indica la rapidez con la que se transfiere energía, mientras que el kilovatio hora indica cuánta energía se ha transferido. Con un coste unitario en euros por kilovatio hora, se multiplican el coste unitario y la energía en $\mathrm{kWh}$.
:::

:::esempio{titolo="Calor útil durante el calentamiento"}
Un calentador de $1000\,\mathrm{W}$ transfiere al agua la fracción $\eta=0{,}80$ de la energía eléctrica absorbida. Hay que elevar la temperatura de $1{,}0\,\mathrm{kg}$ de agua en $20\,\mathrm{K}$, con un calor específico $4180\,\mathrm{J/(kg\,K)}$. La potencia útil es $\eta P=800\,\mathrm{W}$, por lo que se divide el calor necesario por $800\,\mathrm{J/s}$.

$$
\Delta t=\frac{mc\Delta T}{\eta P}=\frac{1{,}0\cdot4180\cdot20}{0{,}80\cdot1000}\,\mathrm{s}\simeq105\,\mathrm{s}.
$$

Usar $1000\,\mathrm{J/s}$ en el denominador daría aproximadamente $84\,\mathrm{s}$ y supondría una transferencia íntegra de la energía eléctrica al agua. Para lograr el mismo objetivo térmico, la presencia de pérdidas aumenta el tiempo necesario.
:::

:::esempio{titolo="Coste de la energía de un horno"}
Suponiendo un coste de $0{,}25\,€/\mathrm{kWh}$, un horno de $2{,}0\,\mathrm{kW}$ encendido durante $90\,\mathrm{min}$, es decir, $1{,}5\,\mathrm{h}$, absorbe

$$
E=2{,}0\cdot1{,}5\,\mathrm{kWh}=3{,}0\,\mathrm{kWh},
$$

y el coste es $3{,}0\cdot0{,}25\,€=0{,}75\,€$.
:::

:::attenzione
Un aparato de $2\,\mathrm{kW}$ encendido durante $30\,\mathrm{min}$ y otro de $1\,\mathrm{kW}$ encendido durante $1\,\mathrm{h}$ absorben la misma energía, $1\,\mathrm{kWh}$, aunque las potencias sean distintas.
:::

## Generadores e instrumentos de medida

:::definizione{#misure titolo="Amperímetro, voltímetro y generador ideal"}
En el modelo, una fuente de tensión ideal mantiene la diferencia de potencial asignada entre sus bornes. La corriente depende de la carga. Un resistor de $12\,\Omega$ conectado a una fuente de $6\,\mathrm{V}$ absorbe $0{,}50\,\mathrm{A}$, mientras que un resistor de $24\,\Omega$ absorbe $0{,}25\,\mathrm{A}$. El generador transfiere energía al circuito. En régimen estacionario, la misma carga que entra en un resistor sale de él en el tiempo considerado.

Para conectar el **amperímetro** se interrumpe el recorrido de la rama y se inserta en serie, de modo que la carga que pasa por la rama pasa también por el instrumento. La resistencia ideal del instrumento es nula, por lo que la caída de tensión entre sus extremos es nula. El **voltímetro** se conecta a los dos nudos que definen la tensión, de modo que está en paralelo con el componente. Su resistencia ideal es infinita, así que por la rama de medida no circula corriente.

Si el voltímetro real tiene una resistencia comparable a la de la carga, introduce una rama por la que circula una corriente apreciable. Para reducir la perturbación se usa una resistencia de entrada mucho mayor que la de la carga. Las asociaciones y las leyes de Kirchhoff permiten analizar cuantitativamente estas situaciones en el capítulo sobre circuitos.
:::

:::esempio{titolo="Amperímetro con resistencia interna"}
Un generador ideal de $6{,}0\,\mathrm{V}$ alimenta un resistor de $12\,\Omega$. Sin instrumentos, la corriente es $\dfrac{6{,}0}{12}\,\mathrm{A}=0{,}50\,\mathrm{A}$. Un amperímetro real con resistencia interna $r_A=0{,}50\,\Omega$, conectado en serie, suma su resistencia a la del resistor, como ocurre con los tramos de hilo en serie:

$$
I=\frac{6{,}0}{12+0{,}50}\,\mathrm{A}=0{,}48\,\mathrm{A}.
$$

El instrumento marca $0{,}48\,\mathrm{A}$ en lugar de $0{,}50\,\mathrm{A}$, con un error relativo $\dfrac{0{,}50-0{,}48}{0{,}50}=4\%$. El voltímetro en paralelo con el resistor indica $V=0{,}48\cdot12\,\mathrm{V}=5{,}76\,\mathrm{V}$. Si su resistencia interna es $1{,}0\,\mathrm{M\Omega}$, por su rama circulan $\dfrac{5{,}76}{1{,}0\cdot10^{6}}\,\mathrm{A}=5{,}8\,\mu\mathrm{A}$, despreciables frente a $0{,}48\,\mathrm{A}$.

::schema{riferimento=0 linee="0,1.48 0,3 1.4,3;2.6,3 7,3 7,2.12;7,0.88 7,0 0,0 0,1.16;-0.44,1.48 0.44,1.48;-0.27,1.16 0.27,1.16;1.4,2.64 2.6,2.64 2.6,3.36 1.4,3.36 1.4,2.64;6.73,0.88 7.27,0.88 7.27,2.12 6.73,2.12 6.73,0.88;4.5,3 4.5,2.12;4.5,0.88 4.5,0;3.9,0.88 5.1,0.88 5.1,2.12 3.9,2.12 3.9,0.88" punti="4.5,3,,pieno;4.5,0,,pieno" etichette="0.9,1.32,6 V;2,3,A;4.5,1.5,V;7.9,1.5,12 Ω" titolo="El amperímetro está en serie con el resistor y el voltímetro está conectado a los mismos nudos que el resistor"}
:::

## Densidad de corriente y forma local de la ley de Ohm

:::definizione{#densita-corrente titolo="Densidad de corriente"}
En un hilo de sección $A$ por el que circula una corriente $I$ uniforme y perpendicular a la sección, la **densidad de corriente** es

$$
J=\frac{I}{A},\qquad [J]=\mathrm{A/m^2}.
$$

Mide cuánta corriente pasa por unidad de área. Para el mismo valor de $I$ es menor en el hilo de mayor sección. En un hilo de $1{,}0\,\mathrm{mm^2}$ con $1{,}0\,\mathrm{A}$ vale $J=\dfrac{1{,}0}{1{,}0\cdot10^{-6}}\,\mathrm{A/m^2}=1{,}0\cdot10^{6}\,\mathrm{A/m^2}$. De la relación $|I|=n|q|Av_d$ se obtiene $J=n|q|v_d$.
:::

:::richiamo{titolo="Diferencia de potencial en un campo uniforme"}
Hipótesis: el campo eléctrico es uniforme, de módulo $E$, y dos puntos distan $L$ en la dirección del campo. Tesis: la tensión entre los dos puntos es $V=EL$.
:::

::::teorema{#ohm-locale titolo="Ley de Ohm en forma local"}
En un tramo rectilíneo de hilo homogéneo, de sección constante y resistividad $\rho$, a temperatura constante y recorrido por una corriente estacionaria, el campo eléctrico es uniforme y tiene módulo

$$
E=\rho J,\qquad v_d=\frac{E}{\rho\, n|q|}.
$$

El campo es la magnitud que actúa sobre cada portador, mientras que $V=RI$ se refiere al hilo completo. En el hilo de cobre de $1{,}0\,\mathrm{mm^2}$ con $1{,}0\,\mathrm{A}$ se tiene $J=1{,}0\cdot10^{6}\,\mathrm{A/m^2}$ y $E=1{,}7\cdot10^{-8}\cdot1{,}0\cdot10^{6}\,\mathrm{V/m}=1{,}7\cdot10^{-2}\,\mathrm{V/m}$. En $10\,\mathrm{m}$, la tensión es $EL=0{,}17\,\mathrm{V}$, igual a $RI=0{,}17\,\Omega\cdot1{,}0\,\mathrm{A}$. Con $n=8{,}0\cdot10^{28}\,\mathrm{m^{-3}}$, la fórmula de $v_d$ da $7{,}8\cdot10^{-5}\,\mathrm{m/s}$, el valor del ejemplo de la deriva.

:::dimostrazione
La tensión entre los extremos del hilo se escribe de dos maneras y se igualan las expresiones. El hilo tiene longitud $L$ y sección $A$.

Según la relación recordada, la tensión es $V=EL$. Por la ley de Ohm y la segunda ley de Ohm, también es

$$
V=RI=\rho\frac{L}{A}I.
$$

Al igualar las dos expresiones se obtiene $EL=\rho\dfrac{L}{A}I$. Se divide por $L\neq0$ y se usa $\dfrac{I}{A}=J$:

$$
E=\rho\frac{I}{A}=\rho J.
$$

Como $J=n|q|v_d$, se cumple $E=\rho\, n|q|v_d$ y, al despejar $v_d$, se obtiene $v_d=\dfrac{E}{\rho\, n|q|}$.
:::
::::

:::richiamo{titolo="Potencia absorbida por un resistor"}
Hipótesis: por un resistor óhmico de resistencia $R$ circula la corriente $I$. Tesis: la potencia absorbida es $P=RI^2$.
:::

::::teorema{#joule-locale titolo="Potencia disipada por unidad de volumen"}
En un hilo homogéneo de resistividad $\rho$, con densidad de corriente $J$ uniforme, la potencia disipada por unidad de volumen vale

$$
p=\rho J^2=EJ.
$$

La fórmula permite comparar el calentamiento de hilos de dimensiones distintas solo con la densidad de corriente. Para el hilo de cobre con $I=10\,\mathrm{A}$ y $A=1{,}0\,\mathrm{mm^2}$, se tiene $J=1{,}0\cdot10^{7}\,\mathrm{A/m^2}$ y $p=1{,}7\cdot10^{-8}\cdot(1{,}0\cdot10^{7})^2\,\mathrm{W/m^3}=1{,}7\cdot10^{6}\,\mathrm{W/m^3}$. El volumen de $10\,\mathrm{m}$ de hilo es $1{,}0\cdot10^{-5}\,\mathrm{m^3}$, por lo que la potencia total es $17\,\mathrm{W}$, como en el cálculo con $RI^2$.

:::dimostrazione
El hilo tiene longitud $L$ y sección $A$, por lo que su volumen es $\mathcal V=AL$. Según la relación recordada y la segunda ley de Ohm, la potencia total es

$$
P=RI^2=\rho\frac{L}{A}I^2.
$$

Se sustituye $I=JA$:

$$
P=\rho\frac{L}{A}J^2A^2=\rho J^2\,AL=\rho J^2\,\mathcal V.
$$

Al dividir por el volumen se obtiene $p=\dfrac{P}{\mathcal V}=\rho J^2$. De la ley en forma local, $\rho J=E$, se deduce también $p=EJ$.
:::
::::

:::esempio{titolo="Densidad de corriente en los cables"}
En el cable de $1{,}0\,\mathrm{mm^2}$ con $10\,\mathrm{A}$ se tiene $J=1{,}0\cdot10^{7}\,\mathrm{A/m^2}$. En el cable de $2{,}5\,\mathrm{mm^2}$ con la misma corriente, $J=\dfrac{10}{2{,}5\cdot10^{-6}}\,\mathrm{A/m^2}=4{,}0\cdot10^{6}\,\mathrm{A/m^2}$ y $p=1{,}7\cdot10^{-8}\cdot(4{,}0\cdot10^{6})^2\,\mathrm{W/m^3}=2{,}7\cdot10^{5}\,\mathrm{W/m^3}$. La potencia por unidad de volumen baja a menos de un sexto porque depende del cuadrado de $J$.
:::
