---
titolo: "Fluidos en movimiento"
sommario: "Caudal, continuidad, ecuación de Bernoulli, salida de líquidos y modelos del flujo viscoso."
---

## Caudal y régimen estacionario

:::definizione{#portata titolo="Volumen que atraviesa una sección"}
Un **fluido** es un líquido o un gas. Una **sección** es la superficie que corta transversalmente un tubo.

El **caudal volumétrico medio** es el volumen de fluido que atraviesa una sección dividido por el tiempo empleado.
$$
Q_m=\frac{\Delta V}{\Delta t}.
$$
El símbolo $\Delta$ (*delta* mayúscula) indica una variación. $\Delta V$ es el volumen que ha pasado y $\Delta t$, la duración. En el Sistema Internacional (SI), el volumen se mide en metros cúbicos y el tiempo en segundos, por lo que el caudal se mide en $\mathrm{m^3/s}$.

Supongamos que la velocidad $v$ es la misma en todos los puntos de la sección (velocidad **uniforme**) y perpendicular a ella. En un intervalo breve $\Delta t$, cada partícula avanza $v\Delta t$, por lo que el fluido que ha atravesado la sección ocupa un cilindro de base $A$, el área de la sección, y altura $v\Delta t$. Su volumen es $\Delta V=Av\Delta t$. Al dividir por $\Delta t$ se obtiene
$$
Q=Av.
$$
Si la velocidad varía de un punto a otro de la sección (perfil **no uniforme**), en $Q=Av$ se utiliza la media, sobre toda la sección, de la componente **normal** de la velocidad, es decir, de su parte perpendicular a la sección. Si la sección se divide en partes con velocidades distintas, el caudal es la suma de los productos del área por la velocidad de cada parte. Cuando el fluido se mueve más deprisa en el centro del tubo que cerca de las paredes, la velocidad medida en el centro es mayor que la media y, al sustituirla en $Q=Av$, se obtiene un caudal demasiado grande.

El litro ($\mathrm L$) es una milésima de metro cúbico, $1\,\mathrm L=10^{-3}\,\mathrm{m^3}$. Por tanto, un caudal de $6\,\mathrm{L/s}$ equivale a $0{,}006\,\mathrm{m^3/s}$.

La **densidad** $\rho$ (letra griega *rho*) es la masa contenida en un metro cúbico y se expresa en $\mathrm{kg/m^3}$. El **caudal másico** es la masa que atraviesa la sección en un segundo y se expresa en $\mathrm{kg/s}$. Si la densidad es la misma en toda la sección, el caudal másico es $\dot m=\rho Q$ (se lee «eme punto»).

El flujo está en **régimen estacionario** cuando la velocidad, la presión y la densidad medidas en un punto fijo no cambian con el tiempo. Estos valores pueden ser distintos de una sección a otra. *Aguas arriba* indica la parte del tubo por la que pasa antes el fluido y *aguas abajo*, aquella por la que pasa después. En un **estrechamiento**, es decir, un tramo en el que el tubo se hace más estrecho, la velocidad es mayor que aguas arriba. Por tanto, un medidor fijo aguas arriba y otro fijo en el estrechamiento registran dos velocidades distintas, cada una constante en el tiempo. Una misma partícula de fluido acelera al pasar del primero al segundo, aunque el régimen sea estacionario.
:::

:::esempio{titolo="Volumen a partir de una gráfica del caudal en función del tiempo"}
Una bomba transfiere $4\,\mathrm{L/s}$ durante $10\,\mathrm s$ y después $2\,\mathrm{L/s}$ durante $5\,\mathrm s$. A caudal constante, el volumen es el producto del caudal por la duración, que en la gráfica del caudal en función del tiempo corresponde al área de un rectángulo.
$$
\Delta V_1=(4\cdot10)\,\mathrm L=40\,\mathrm L,\qquad \Delta V_2=(2\cdot5)\,\mathrm L=10\,\mathrm L.
$$
En total pasan $50\,\mathrm L$ en $15\,\mathrm s$, por lo que el caudal medio en los quince segundos es
$$
Q_m=\frac{50\,\mathrm L}{15\,\mathrm s}\simeq3{,}33\,\mathrm{L/s}.
$$
El símbolo $\simeq$ significa «aproximadamente igual». La media aritmética simple de los dos valores, $\dfrac{4+2}{2}\,\mathrm{L/s}=3\,\mathrm{L/s}$, solo sería válida si las dos duraciones fueran iguales.

También cuando el caudal cambia con el tiempo, el volumen transferido es el área entre la gráfica y el eje de tiempos. Si se asigna un signo al caudal, por ejemplo, positivo cuando el fluido entra en un depósito y negativo cuando sale, el área bajo el eje de tiempos se cuenta con signo menos. La suma de las áreas con sus signos es el volumen neto que ha entrado.

::grafico{linee="0,4 10,4;10,2 15,2" area="4;0;0;10|2;0;10;15" xmin=0 xmax=17 ymin=0 ymax=5.3 nomi="t (s),Q (L/s)" titolo="Las áreas de los rectángulos son iguales a los volúmenes transferidos en los dos intervalos"}
:::

:::esempio{titolo="¿Qué componente de la velocidad hace que el fluido atraviese la superficie?"}
La velocidad es un vector y tiene un módulo (su tamaño), una dirección y un sentido. La **normal** a una superficie es la dirección perpendicular a ella. Para asignar un signo al caudal se elige un sentido sobre la normal y el caudal es positivo si el fluido atraviesa la superficie en ese sentido.

Si la velocidad es uniforme y forma un ángulo $\theta$ (letra griega *theta*) con la normal, su componente a lo largo de la normal es $v\cos\theta$. El coseno $\cos\theta$ es el factor que transforma el módulo de un vector en su componente a lo largo de una recta que forma un ángulo $\theta$ con él. Por ejemplo, $\cos60^\circ=0{,}5$ y $\cos90^\circ=0$. La componente paralela a la superficie hace que el fluido se desplace a lo largo de ella sin atravesarla. Por tanto, el volumen con signo que atraviesa la superficie en un segundo es
$$
Q=Av\cos\theta.
$$
Con $A=0{,}015\,\mathrm{m^2}$, $v=4\,\mathrm{m/s}$ y $\theta=60^\circ$, la componente normal es $(4\cdot0{,}5)\,\mathrm{m/s}=2\,\mathrm{m/s}$ y
$$
Q=(0{,}015\cdot2)\,\mathrm{m^3/s}=0{,}030\,\mathrm{m^3/s}.
$$
Con el mismo módulo de la velocidad, un flujo paralelo a la superficie tiene $\theta=90^\circ$ y $\cos90^\circ=0$, por lo que su caudal es nulo. Al cambiar el sentido elegido para la normal, el resultado cambia de signo.

::grafico{assi=0 uguale=1 linee="0,-.85 0,4.2" vettori="-2,0,0,0,v_n;-2,0,0,3.4641,v" curve="-2+.78*cos(t),.78*sin(t),0,1.047198" etichette="-0.91,0.62,60°;0.25,2.6,sección" xmin=-2.8 xmax=2.0 ymin=-.9 ymax=4.4 titolo="La flecha horizontal representa la componente normal que determina el caudal."}
:::

## Continuidad

:::teorema{#continuita titolo="Conservación de la masa"}
Se considera el fluido contenido en el tramo de tubo comprendido entre dos secciones. En un intervalo de tiempo dado, la variación de su masa es igual a la masa que entra menos la que sale. En régimen estacionario, la masa del tramo se mantiene constante. Si el tubo no tiene fugas ni ramificaciones, la masa que entra en un segundo es, por tanto, igual a la que sale, es decir, los dos caudales másicos coinciden. Como $\dot m=\rho Q=\rho Av$, se tiene
$$
\rho_1 A_1 v_1=\rho_2A_2v_2,
$$
donde los subíndices 1 y 2 indican las dos secciones.

Un fluido es **incompresible** cuando su densidad no cambia. Los líquidos se tratan como incompresibles. Para un líquido incompresible se cumple $\rho_1=\rho_2$, de modo que la densidad se simplifica y también se conserva el caudal volumétrico.
$$
A_1v_1=A_2v_2.
$$
Por tanto, donde la sección es menor, la velocidad media es mayor. Una sección circular de radio $r$ tiene un área $A=\pi r^2$. Al reducir el radio a la mitad, el área pasa a ser $\pi\left(\dfrac r2\right)^2=\dfrac{\pi r^2}{4}$, es decir, la cuarta parte. Para el mismo caudal, la velocidad media se cuadruplica. En cambio, la densidad de un gas puede cambiar de una sección a otra. En ese caso, la relación impone la conservación del caudal másico y el caudal volumétrico cambia.

En una **bifurcación** (o ramificación), un tubo se divide en varias ramas. Si el tramo no acumula masa, el caudal másico de entrada es igual a la suma de los caudales másicos de salida. Con el mismo líquido incompresible en todas las ramas se suman directamente los caudales volumétricos, por ejemplo, $Q_1=Q_2+Q_3$ con una rama de entrada y dos de salida. La continuidad solo fija la suma de los caudales de salida. El reparto del caudal entre las ramas depende de las presiones y de la resistencia que cada tubo opone al movimiento.
:::

:::esempio{titolo="Una ramificación"}
Llegan $10\,\mathrm{L/s}$ y la rama 2 descarga $6\,\mathrm{L/s}$. Como no hay acumulación, la tercera rama recibe $(10-6)\,\mathrm{L/s}=4\,\mathrm{L/s}$, es decir, $0{,}004\,\mathrm{m^3/s}$. Si su sección perpendicular al movimiento es $0{,}002\,\mathrm{m^2}$, en la rama 3 la velocidad media vale
$$
v_3=\frac{Q_3}{A_3}=\frac{0{,}004}{0{,}002}\,\mathrm{m/s}=2\,\mathrm{m/s}.
$$
Las velocidades en las ramas 2 y 3 pueden ser distintas, porque el cálculo solo usa los datos de la rama 3.

::grafico{assi=0 vettori="-3,0,-.4,0,10;.2,.3,2.7,1.4,6;.2,-.3,2.4,-1.3,4" punti="0,0,pieno" xmin=-4 xmax=4 ymin=-2 ymax=2.5 titolo="Los caudales indicados en las flechas están en litros por segundo"}
:::

:::esempio{titolo="Cambio de densidad en un conducto de gas"}
Un gas circula por un conducto sin ramificaciones con un caudal másico constante. Aguas arriba circulan $8\,\mathrm{L/s}$ con una densidad $1{,}20\,\mathrm{kg/m^3}$, por lo que pasan
$$
\dot m=\rho_1Q_1=(1{,}20\cdot0{,}008)\,\mathrm{kg/s}=0{,}0096\,\mathrm{kg/s}.
$$
Aguas abajo se mide una densidad de $0{,}96\,\mathrm{kg/m^3}$. La misma masa por segundo ocupa entonces
$$
Q_2=\frac{\dot m}{\rho_2}=\frac{0{,}0096}{0{,}96}\,\mathrm{m^3/s}=0{,}010\,\mathrm{m^3/s}=10\,\mathrm{L/s},
$$
es decir, un $25\%$ más. En un tubo de sección uniforme, con la misma área en todos los puntos, la velocidad media aumenta también en el mismo porcentaje, porque $v=\dfrac QA$. Comparar solo los volúmenes haría pensar que ha entrado gas. Primero se multiplican los volúmenes por segundo por sus respectivas densidades. En la gráfica, para $\dfrac{\rho_2}{\rho_1}=0{,}8$ se lee $\dfrac{Q_2}{Q_1}=1{,}25$.

::grafico{f="1/x" punti=".8,1.25,pieno;1,1,pieno" segmenti=".8,0,.8,1.25;0.54,1.25,.8,1.25" etichette=".80,.13,0,8;.70,1.42,1,25" xmin=.54 xmax=1.31 ymin=0 ymax=2.15 nomi="ρ₂/ρ₁,Q₂/Q₁" titolo="Con una masa por segundo constante, el caudal volumétrico aumenta cuando la densidad disminuye."}
:::

## Ecuación de Bernoulli

:::teorema{#bernoulli titolo="Energía a lo largo de una línea de corriente"}
En régimen estacionario, todas las partículas de fluido que pasan por un mismo punto siguen la misma trayectoria, llamada **línea de corriente**. Un fluido es **ideal** cuando los rozamientos internos del fluido y los que se producen con las paredes son despreciables. La **presión** $p$ es la fuerza que ejerce el fluido sobre cada metro cuadrado de superficie. Se mide en pascales (Pa) y $1\,\mathrm{kPa}=1000\,\mathrm{Pa}$. La letra $y$ indica la **cota**, es decir, la altura del punto sobre un nivel elegido como cero, y $g\simeq9{,}81\,\mathrm{m/s^2}$ es la aceleración de la gravedad.

Para un fluido ideal incompresible en régimen estacionario, sin bombas ni turbinas entre dos puntos de la misma línea de corriente, se cumple
$$
p_1+\frac12\rho v_1^2+\rho gy_1
=
p_2+\frac12\rho v_2^2+\rho gy_2 .
$$
Cada término es una energía por unidad de volumen, es decir, una energía referida a un metro cúbico de fluido.
- $\dfrac12\rho v^2$ es la energía cinética por unidad de volumen, porque un volumen $V$ tiene una masa $\rho V$ y una energía cinética $\dfrac12\rho Vv^2$.
- $\rho gy$ es la energía potencial gravitatoria por unidad de volumen, es decir, $mgy=\rho Vgy$ dividida por $V$.
- $p$ se mide en pascales y $1\,\mathrm{Pa}=1\,\dfrac{\mathrm N}{\mathrm{m^2}}=1\,\dfrac{\mathrm{N\cdot m}}{\mathrm{m^3}}=1\,\dfrac{\mathrm J}{\mathrm{m^3}}$, es decir, un julio por metro cúbico.

Para deducir la ecuación se sigue un pequeño volumen $\Delta V$ de fluido a lo largo de la línea de corriente. En la entrada, el fluido situado detrás lo empuja y realiza sobre él el trabajo $p_1\Delta V$. En la salida, el volumen empuja el fluido situado aguas abajo y realiza el trabajo $p_2\Delta V$. El trabajo neto $(p_1-p_2)\Delta V$ es igual a la variación de la energía cinética más la variación de la energía potencial gravitatoria del volumen.
$$
(p_1-p_2)\Delta V=\frac12\rho\Delta V\,(v_2^2-v_1^2)+\rho\Delta V\,g(y_2-y_1).
$$
Al dividir por $\Delta V$ y agrupar en cada miembro los términos correspondientes a un mismo punto, se obtiene la ecuación.

La presión **absoluta** se mide respecto al vacío. La presión **relativa** es la presión absoluta menos la presión atmosférica, de unos $101\,\mathrm{kPa}$, y es la que indica un manómetro. En la ecuación se pueden usar presiones absolutas o relativas, siempre que se tome el mismo criterio en los dos puntos, porque entonces la presión atmosférica aparece en ambos miembros y se simplifica.

De la ecuación se deducen dos casos sencillos.
- A igual velocidad, un aumento de cota reduce la presión.
- A igual cota, un aumento de velocidad reduce la presión en el modelo ideal.

El producto $\rho g$ se llama **peso específico**. Para el agua, con $\rho=1000\,\mathrm{kg/m^3}$ y $g=10\,\mathrm{m/s^2}$, vale $10\,\mathrm{kPa/m}$, por lo que cada metro de subida reduce la presión en $10\,\mathrm{kPa}$. Cuando la cota y la velocidad cambian a la vez, se calculan las dos contribuciones por separado, cada una con su signo, y después se suman. Una bomba aporta energía al fluido y una turbina la extrae, por lo que el teorema no se aplica si entre los dos puntos hay una de estas máquinas.
:::

:::esempio{titolo="Términos de signos opuestos"}
El agua pasa de la cota $y_1$ a la cota $y_1+1\,\mathrm m$. Su velocidad disminuye de $6$ a $2\,\mathrm{m/s}$. Con $\rho=1000\,\mathrm{kg/m^3}$ y $g=10\,\mathrm{m/s^2}$ se calculan las dos contribuciones.
$$
\frac12\rho(v_1^2-v_2^2)=\frac12\cdot1000\cdot(36-4)\,\mathrm{Pa}=16000\,\mathrm{Pa},
$$
$$
\rho g(y_2-y_1)=1000\cdot10\cdot1\,\mathrm{Pa}=10000\,\mathrm{Pa}.
$$
La disminución de la velocidad aumenta la presión en $16000\,\mathrm{Pa}$, mientras que la subida la reduce en $10000\,\mathrm{Pa}$. Por tanto,
$$
p_2-p_1=(16000-10000)\,\mathrm{Pa}=6000\,\mathrm{Pa}.
$$
Como el balance es positivo, una sección situada a mayor altura puede tener mayor presión si la disminución de velocidad es suficiente.
:::

:::osservazione{titolo="Separación de las contribuciones antes de sumarlas"}
Se toma la primera sección como cota cero, por lo que su término gravitatorio es cero. La segunda sección tiene un término gravitatorio de $(1000\cdot10\cdot1)\,\mathrm{Pa}=10\,\mathrm{kPa}$. Los términos cinéticos son $\dfrac12\cdot1000\cdot6^2\,\mathrm{Pa}=18\,\mathrm{kPa}$ y $\dfrac12\cdot1000\cdot2^2\,\mathrm{Pa}=2\,\mathrm{kPa}$. La variación de la presión es el balance entre los $(18-2)\,\mathrm{kPa}=16\,\mathrm{kPa}$ que libera la disminución de velocidad y los $10\,\mathrm{kPa}$ que requiere la subida, como muestran las tres barras de la gráfica. Con velocidades iguales quedaría la ley de la presión en fluidos en reposo (ley de Stevin), $p_1-p_2=\rho g(y_2-y_1)$. En cambio, con presiones iguales en los dos puntos, la disminución del término cinético sería igual al aumento del término gravitatorio.

::grafico{assi=0 linee=".22,0 3.8,0" poligoni=".62,0 1.38,0 1.38,16 .62,16;1.62,0 2.38,0 2.38,-10 1.62,-10;2.62,0 3.38,0 3.38,6 2.62,6" etichette=".72,18,+16 kPa;1.72,-12.2,−10 kPa;2.72,8,+6 kPa;.58,-2.5,velocidad;1.76,2.6,altura;2.64,-2.5,saldo" xmin=.1 xmax=3.85 ymin=-14.5 ymax=21 titolo="La disminución de velocidad y la subida aportan contribuciones opuestas a la variación de presión."}
:::

:::esempio{titolo="Comparación de dos tomas de presión"}
Una **toma de presión** es un orificio conectado a un manómetro. Una toma lateral, a ras de la pared, mide la **presión estática** $p$, es decir, la presión del fluido que circula. Un pequeño tubo orientado contra la corriente detiene el fluido en su entrada, en el punto de **remanso**, donde la presión es $p_0$.

En un tramo rectilíneo, donde las líneas de corriente son casi paralelas, la toma lateral da la presión estática del punto de medida situado a la misma cota. Si las pérdidas entre ese punto y el punto de remanso son despreciables, la ecuación de Bernoulli con velocidad final nula y cotas iguales da
$$
p_0-p=\frac12\rho v^2.
$$
Con agua de densidad $1000\,\mathrm{kg/m^3}$ y una diferencia $8\,\mathrm{kPa}$ se obtiene
$$
v=\sqrt{\frac{2(p_0-p)}{\rho}}=\sqrt{\frac{2\cdot8000}{1000}}\,\mathrm{m/s}=4\,\mathrm{m/s}.
$$
Para deducir el caudal se necesitan también el área de la sección y la velocidad media, que puede ser distinta. En el flujo laminar en un tubo, por ejemplo, la velocidad en el centro es el doble de la media.
:::

## Efecto Venturi

:::osservazione{#venturi titolo="Estrechamientos y presión"}
Un **tubo de Venturi** es un tubo con un estrechamiento llamado **garganta**. Se considera un tubo horizontal con un fluido ideal e incompresible. En la garganta, el área es menor, por lo que, según la ecuación de continuidad, la velocidad es mayor. Las cotas son iguales y, por tanto, según Bernoulli, la presión en la garganta es menor. De la ecuación de continuidad $A_1v_1=A_2v_2$ se obtiene $v_2=\dfrac{A_1}{A_2}v_1$. Al sustituir en el balance $p_1-p_2=\dfrac12\rho\left(v_2^2-v_1^2\right)$ y sacar factor común $v_1^2$ se obtiene
$$
p_1-p_2=\frac12\rho v_1^2\left[\left(\frac{A_1}{A_2}\right)^2-1\right].
$$
Si las áreas se mantienen fijas, la caída de presión $p_1-p_2$ es proporcional al cuadrado de la velocidad de entrada. Por ejemplo, si $v_1$ se duplica, la caída se cuadruplica. A la inversa, conociendo la diferencia de presión y la razón de las áreas, se calcula $v_1^2$, después $v_1$ mediante la raíz cuadrada y, por último, el caudal $Q=A_1v_1$.

Después de la garganta, el tubo vuelve a ensancharse, la velocidad disminuye y la presión estática vuelve a subir. Se dice que la presión se **recupera**. En un fluido real, parte de la energía mecánica se transforma en calor debido al rozamiento (**disipación**), por lo que la presión recuperada es menor que la prevista por el modelo ideal. En las siguientes situaciones, comparar dos velocidades no basta para determinar qué presión es mayor.
- Los puntos están a cotas distintas.
- Entre los dos puntos hay una máquina, como una bomba.
- Los puntos se encuentran en líneas de corriente con energías distintas.
:::

:::esempio{titolo="Caudal a partir de una diferencia de presión"}
En un tubo de Venturi horizontal ideal, el área de entrada es el doble que la de la garganta, por lo que $\dfrac{A_1}{A_2}=2$ y la fórmula da
$$
p_1-p_2=\frac12\rho v_1^2\left(2^2-1\right)=\frac32\rho v_1^2.
$$
Con agua de densidad $1000\,\mathrm{kg/m^3}$ y $p_1-p_2=6000\,\mathrm{Pa}$, el cuadrado de la velocidad de entrada vale
$$
v_1^2=\frac{2\cdot6000}{1000\cdot3}\,\mathrm{m^2/s^2}=4\,\mathrm{m^2/s^2}.
$$
Por tanto, $v_1=2\,\mathrm{m/s}$ y, como la garganta tiene la mitad del área, $v_2=4\,\mathrm{m/s}$. Si $A_1=0{,}010\,\mathrm{m^2}$, el caudal es $Q=A_1v_1=(0{,}010\cdot2)\,\mathrm{m^3/s}=0{,}020\,\mathrm{m^3/s}$.

::grafico{assi=0 linee="-4,1.4 -1,1.4 1,1 4,1;-4,-1.4 -1,-1.4 1,-1 4,-1" vettori="-3.3,0,-1.9,0,v_1;1,0,3.8,0,v_2" xmin=-4.5 xmax=4.7 ymin=-2.2 ymax=2.3 titolo="La garganta tiene la mitad del área y el doble de velocidad media"}
:::

:::esempio{titolo="Lectura de una tabla de calibración del tubo de Venturi"}
La **calibración** se recoge en una tabla que relaciona la lectura del instrumento, en este caso la diferencia de presión, con la magnitud buscada. Para la geometría del ejemplo anterior se cumplen $\Delta p=\dfrac32\rho v_1^2$, $v_2=2v_1$ y $Q=A_1v_1$.

| $\Delta p$ (kPa) | $v_1$ (m/s) | $v_2$ (m/s) | $Q$ (L/s) |
| ---: | ---: | ---: | ---: |
| 1,5 | 1 | 2 | 10 |
| 6 | 2 | 4 | 20 |
| 13,5 | 3 | 6 | 30 |

Si la lectura pasa de $1{,}5$ a $6\,\mathrm{kPa}$, la diferencia se cuadruplica y el caudal se duplica porque $\Delta p$ es proporcional al cuadrado de $Q$. En cambio, una lectura de $13{,}5\,\mathrm{kPa}$, nueve veces la primera, indica un caudal tres veces mayor que el primero. La parábola de la gráfica parte del origen porque, en el modelo horizontal ideal, cuando el fluido está en reposo las dos presiones a la misma cota son iguales.

En una segunda comparación se usan dos tomas a la misma cota y en dos secciones con la misma área, una antes del estrechamiento y la otra después de que el tubo vuelva a ensancharse. En régimen estacionario, por continuidad, las velocidades medias en las dos secciones coinciden. En ausencia de bombas, la diferencia de presión que queda entre las dos tomas mide, por tanto, la energía mecánica perdida por unidad de volumen.

::grafico{f=".015*x^2" punti="10,1.5,pieno;20,6,pieno;30,13.5,pieno" segmenti="20,0,20,6;0,6,20,6;30,0,30,13.5;0,13.5,30,13.5" xmin=0 xmax=33 ymin=0 ymax=16.5 nomi="Q (L/s),Δp (kPa)" titolo="Con el área y la densidad fijas, la diferencia de presión varía con el cuadrado del caudal."}
:::

## La ley de Torricelli

:::teorema{#torricelli titolo="Velocidad de salida de un depósito"}
Un depósito abierto, es decir, en contacto con el aire, se vacía por un pequeño orificio a una profundidad $h$ bajo la superficie libre del líquido, también llamada **lámina libre**. El **eflujo** es la salida del líquido por el orificio y el **chorro** es el líquido que acaba de salir. Se parte de las siguientes hipótesis.
- La superficie es mucho mayor que el orificio y el nivel baja lentamente, por lo que la velocidad de la superficie es despreciable frente a la del chorro.
- Tanto la superficie como el chorro recién salido están a la presión atmosférica.

Se aplica la ecuación de Bernoulli entre un punto de la superficie, con velocidad cero y cota $h$ por encima del orificio, y un punto del chorro, con velocidad $v$ y cota cero. Las presiones son iguales y se simplifican, por lo que queda
$$
\rho gh=\frac12\rho v^2,\qquad v=\sqrt{2gh}.
$$
Con estas hipótesis, el caudal es $Q=Av$, donde $A$ es el **área efectiva** del chorro, es decir, el área de la sección del chorro justo a la salida del orificio. Si la presión sobre la superficie $p_{\mathrm s}$ es distinta de la presión a la salida $p_{\mathrm u}$, al balance por unidad de masa se le añade el término $\dfrac{p_{\mathrm s}-p_{\mathrm u}}{\rho}$.
$$
\frac{v^2}{2}=gh+\frac{p_{\mathrm s}-p_{\mathrm u}}{\rho}.
$$
Si las dos áreas fueran comparables, también habría que incluir en el balance la velocidad de la superficie, calculada a partir de la ecuación de continuidad $A_{\mathrm s}v_{\mathrm s}=Av$.

Cuando el depósito se vacía, el nivel baja y la profundidad del orificio disminuye. En consecuencia, disminuyen la velocidad y el caudal. Si se usa el caudal inicial para todo el vaciado, se obtiene un volumen de salida demasiado grande para un tiempo dado o un tiempo demasiado corto para que salga un volumen dado. En la práctica, el chorro se estrecha al salir (**contracción** del chorro) y los rozamientos disipan energía. Por estos motivos, el caudal es menor que el producto de la velocidad ideal por el área geométrica del orificio. Se utiliza entonces el área efectiva o un **coeficiente de descarga**, un número menor que 1 que multiplica al caudal ideal.
:::

:::esempio{titolo="Cambio de profundidad"}
Con $g=10\,\mathrm{m/s^2}$, a una profundidad $0{,}80\,\mathrm m$, el módulo ideal de la velocidad vale
$$
v=\sqrt{2\cdot10\cdot0{,}80}\,\mathrm{m/s}=\sqrt{16}\,\mathrm{m/s}=4\,\mathrm{m/s}.
$$
Si el nivel baja hasta dejar el orificio a una profundidad $0{,}20\,\mathrm m$, la profundidad se reduce a la cuarta parte. La velocidad pasa a ser $\sqrt{2\cdot10\cdot0{,}20}\,\mathrm{m/s}=\sqrt4\,\mathrm{m/s}=2\,\mathrm{m/s}$, es decir, la mitad, porque $\sqrt{\dfrac14}=\dfrac12$. Si el orificio se mantiene fijo, el caudal también se reduce a la mitad. La velocidad es proporcional a la raíz cuadrada de la profundidad, por lo que la gráfica es una curva que asciende cada vez más despacio.

::grafico{f="sqrt(20*x)" punti=".2,2,pieno;0.8,4,pieno" xmin=0 xmax=1 ymin=0 ymax=5 nomi="h (m),v (m/s)" titolo="La profundidad determina la velocidad de salida en el modelo ideal"}
:::

:::esempio{titolo="Un depósito cerrado descarga al aire"}
En un depósito cerrado, el gas que está sobre el líquido puede tener una presión $p_{\mathrm s}$ distinta de la presión atmosférica $p_{\mathrm u}$ que actúa sobre el chorro. Con una superficie libre mucho más amplia que el orificio, el balance multiplicado por dos da
$$
v^2=2gh+\frac{2(p_{\mathrm s}-p_{\mathrm u})}{\rho}.
$$
Para el agua, con $\rho=1000\,\mathrm{kg/m^3}$, $h=0{,}45\,\mathrm m$ y $g=10\,\mathrm{m/s^2}$, a presiones iguales se tiene $v^2=(2\cdot10\cdot0{,}45)\,\mathrm{m^2/s^2}=9\,\mathrm{m^2/s^2}$, por lo que la velocidad a la salida sería $3\,\mathrm{m/s}$. Una sobrepresión de $3500\,\mathrm{Pa}$ en la superficie, es decir, una presión $3500\,\mathrm{Pa}$ mayor que a la salida, añade $\dfrac{2\cdot3500}{1000}\,\mathrm{m^2/s^2}=7\,\mathrm{m^2/s^2}$ a los $9\,\mathrm{m^2/s^2}$ que aporta la profundidad. En total se obtiene $v^2=16\,\mathrm{m^2/s^2}$ y la velocidad sube a $4\,\mathrm{m/s}$. Si, en cambio, la presión en la superficie fuera menor que a la salida, la contribución de la presión sería negativa. El líquido solo sale por el orificio en ese sentido si el valor calculado de $v^2$ es positivo.

::grafico{assi=0 linee="-2,0 -2,3.6 1.5,3.6 1.5,.8;-2,0 1.5,0 1.5,.42;-2,2.37 1.5,2.37" poligoni="-2,0 1.5,0 1.5,2.37 -2,2.37" segmenti="1.5,2.37,2.12,2.37;1.5,.61,2.12,.61;2.06,2.37,2.06,.61" vettori="1.53,.61,3.26,.61,v" etichette="-.40,2.88,pₛ;2.67,1.0,pᵤ;2.19,1.52,h" xmin=-2.3 xmax=3.5 ymin=-.36 ymax=3.91 titolo="Para estudiar la salida se comparan la profundidad del orificio y las presiones sobre la superficie y sobre el chorro."}
:::

## Viscosidad y flujo real

:::osservazione{#viscosita titolo="Resistencia al movimiento y régimen laminar"}
La **viscosidad** es el rozamiento interno de un fluido, por el que dos capas próximas que se desplazan a velocidades distintas se frenan entre sí. La **viscosidad dinámica** $\eta$ (letra griega *eta*) mide la resistencia al deslizamiento relativo de las capas del fluido y se expresa en pascal segundo, $\mathrm{Pa\cdot s}$. Un fluido es **newtoniano** cuando su viscosidad no depende de la rapidez con que se deslizan sus capas, como ocurre con el agua, el aceite y el aire. El flujo es **laminar** cuando el fluido se desplaza en capas ordenadas, sin remolinos, y **turbulento** cuando se forman remolinos y el movimiento se vuelve irregular.

Se considera un fluido newtoniano incompresible en régimen laminar estacionario en un tubo cilíndrico lo bastante largo para que el perfil de velocidades sea el mismo en todas las secciones (flujo **completamente desarrollado**). En estas condiciones se cumple la **ley de Poiseuille**
$$
Q=\frac{\pi r^4\Delta p}{8\eta L},
$$
donde $r$ es el radio del tubo, $L$ su longitud y $\Delta p$ la diferencia de presión entre los dos extremos.

La diferencia de presión es necesaria incluso con velocidad media y cota constantes, porque aporta la energía que la viscosidad disipa, es decir, transforma en calor. El perfil de la velocidad en la dirección del eje del tubo es una parábola. La velocidad es máxima en el centro y nula en la pared porque el fluido se adhiere a la pared en reposo y no se desliza sobre ella. La velocidad máxima es el doble de la velocidad media en la sección. Con una diferencia de presión fija, al duplicar el radio el caudal se multiplica por $2^4=16$ si el flujo sigue siendo laminar.

Una pequeña esfera de radio $r$ se mueve lentamente en un fluido newtoniano, lejos de las paredes. La **velocidad relativa** es la velocidad de la esfera menos la del fluido. Por ejemplo, una esfera que se mueve a $0{,}020\,\mathrm{m/s}$ hacia la derecha en un líquido que se desplaza a $0{,}005\,\mathrm{m/s}$ hacia la derecha tiene una velocidad relativa de $0{,}015\,\mathrm{m/s}$ hacia la derecha. La resistencia del fluido, llamada **resistencia de Stokes**, tiene módulo
$$
F_v=6\pi\eta rv,
$$
donde $v$ es el módulo de la velocidad relativa, y se dirige en sentido opuesto al de la velocidad relativa de la esfera respecto al fluido.

La relación exige un número de Reynolds muy pequeño. El **número de Reynolds** compara la inercia del fluido con su viscosidad.
$$
\mathrm{Re}=\frac{\rho vD}{\eta},
$$
Según el problema, $D$ es el diámetro del tubo, en cuyo caso se usa la velocidad media, o el diámetro de la esfera. Es un número adimensional, sin unidades de medida. En un tubo rectilíneo, el flujo es laminar para valores de $\mathrm{Re}$ de hasta aproximadamente $2000$. Para valores mucho mayores se vuelve turbulento.

La **velocidad límite** $v_\ell$ de una esfera que cae es la velocidad constante que alcanza cuando la suma de la resistencia y el empuje de Arquímedes, la fuerza hacia arriba igual al peso del fluido desplazado, iguala al peso de la esfera. Desde ese momento, la fuerza resultante es cero y la aceleración es nula. Para una esfera de densidad $\rho_{\mathrm s}$ y volumen $\dfrac43\pi r^3$ en un fluido de densidad $\rho$, la igualdad
$$
6\pi\eta rv_\ell=(\rho_{\mathrm s}-\rho)\frac43\pi r^3g
$$
da $v_\ell=\dfrac{2(\rho_{\mathrm s}-\rho)gr^2}{9\eta}$. Un objeto menos denso que el fluido asciende, por lo que su velocidad límite apunta hacia arriba y la resistencia hacia abajo, en sentido opuesto al ascenso.
:::

:::esempio{titolo="El mismo fluido en un tubo más largo"}
Se sustituye un tubo por otro con la misma sección y el triple de longitud. En la ley de Poiseuille, $L$ está en el denominador, por lo que el caudal es inversamente proporcional a la longitud. A igualdad de viscosidad y diferencia de presión, si la ley de Poiseuille sigue siendo válida, el caudal se reduce a un tercio. En cambio, para mantener el caudal anterior, la caída de presión debe triplicarse. Un cambio de radio tendría un efecto mayor porque el radio aparece elevado a la cuarta potencia.

La gráfica muestra el perfil laminar. En el eje horizontal se representa la distancia al eje del tubo dividida por su radio $R$ y en el vertical, la velocidad dividida por la velocidad máxima. El valor es 1 en el eje y cero en las paredes.

::grafico{curve="t,1-t^2,-1,1" punti="0,1,pieno;1,0,pieno;-1,0,pieno" xmin=-1.25 xmax=1.25 ymin=-.16 ymax=1.25 nomi="r/R,v/v_max" titolo="En el perfil laminar normalizado, la velocidad es cero en las paredes"}
:::

:::esempio{titolo="Cómo mantener el caudal en un tubo más estrecho"}
De la ley de Poiseuille se obtiene $\Delta p=\dfrac{8\eta LQ}{\pi r^4}$. Con el caudal, la viscosidad y la longitud fijos, la caída de presión necesaria es, por tanto, proporcional a $\dfrac1{r^4}$. Si el nuevo radio es $0{,}80$ veces el inicial, se necesita una diferencia de presión igual a
$$
\frac{1}{0{,}80^4}=\frac{1}{0{,}4096}\simeq2{,}44
$$
veces la anterior. Con la misma diferencia de presión inicial pasaría, en cambio, la fracción $0{,}80^4\simeq0{,}41$, es decir, aproximadamente el $41\%$ del caudal anterior. Si se aumenta la presión para mantener el caudal, la velocidad media aumenta porque $v=\dfrac{Q}{\pi r^2}$ es proporcional a $\dfrac1{r^2}$. En el número de Reynolds $\dfrac{\rho vD}{\eta}$, la velocidad es proporcional a $\dfrac1{r^2}$ y el diámetro $D=2r$ es proporcional a $r$, por lo que $\mathrm{Re}$ es proporcional a $\dfrac1r$. Como $\dfrac1{0{,}80}=1{,}25$, el número de Reynolds aumenta un $25\%$. Por tanto, antes de usar la ley en el nuevo tubo hay que comprobar que el flujo siga siendo laminar.

Dos tramos de tubo están **en serie** cuando se conectan uno a continuación del otro, por lo que los atraviesa el mismo caudal. Sus diferencias de presión se suman. Con el mismo radio y la misma viscosidad, la parte de la caída de presión que corresponde a cada tramo es proporcional a su longitud.

::grafico{f="1/x^4" punti=".8,2.441406,pieno;1,1,pieno" segmenti=".8,0,.8,2.441406;.6,2.441406,.8,2.441406" etichette=".80,2.95,2,44" xmin=.6 xmax=1.42 ymin=0 ymax=8.2 nomi="r/r₀,Δp/Δp₀" titolo="La presión necesaria para mantener el caudal aumenta rápidamente cuando el radio disminuye."}
:::
