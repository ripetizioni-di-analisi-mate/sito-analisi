---
titolo: "Leyes financieras y tipos equivalentes"
sommario: "Cálculo del capital inicial, del montante y del valor actual, y comparación de tipos de interés referidos a distintos períodos."
---

## Capital, interés y plazo

:::definizione{#semplice titolo="Interés simple"}
Una transacción financiera básica intercambia un capital inicial $C>0$ por una suma pagadera en una fecha posterior. Esta suma es el **valor acumulado** $M$. La diferencia $I=M-C$ es el interés ganado. El término $t\geq 0$ se mide en la misma unidad de tiempo que la tasa $i$. Si la tasa es anual, seis meses es $\dfrac{1}{2}$ de un año.

Bajo **interés simple**, el interés ganado en cada unidad de tiempo es $Ci$. Dado que el principal sobre el que se calcula el interés sigue siendo $C$ durante todo el plazo, el interés total crece en proporción a $t$. Se tiene
$$
I=Cit,\qquad M=C+I=C(1+it).
$$
La cantidad $1+it$ es el factor de capitalización. Cuando $C>0$, suponemos $1+it>0$ de modo que el valor acumulado es positivo. La misma fórmula se puede usar para encontrar una cantidad faltante, como el principal necesario para alcanzar un valor acumulado dado.
:::

:::esempio{titolo="Un plazo en meses y una tasa anual"}
Un depósito de $2000\,\mathrm{EUR}$ gana intereses simples a $4\%$ por año durante nueve meses. El plazo en años es $\dfrac{9}{12}=\dfrac{3}{4}$, y, por tanto, la tasa aplicada al depósito durante el plazo es $3\%$. Esto da
$$
I=2000\cdot 0{,}04\cdot\frac{3}{4}=60\,\mathrm{EUR},
\qquad M=2060\,\mathrm{EUR}.
$$
Cada mes el depósito gana un doceavo del interés anual de $80\,\mathrm{EUR}$. Sumar las nueve cantidades mensuales también da $60\,\mathrm{EUR}$.

::grafico{curve="t,2000+80*t,0,3.3" xmin=-0.4 xmax=3.3 ymin=1800 ymax=2300 nomi="t,M" legenda="M(t)=2000\,(1+0{,}04\,t)" punti="0,2000,pieno;0.75,2060,pieno" segmenti="0.75,1800,0.75,2060;0,2060,0.75,2060" etichette="0.82,2030,2060" titolo="Valor acumulado en euros de un depósito de $2000$ euros al tipo de interés simple anual $4\%$, en función del plazo $t$ en años. A $t=\dfrac{3}{4}$, el valor acumulado es de $2060$ euros."}
:::

:::osservazione
Si el plazo se da en días, la fracción del año depende de la convención de recuento de días del contrato. Bajo Fijo/365, el número real de días se divide por $365$. En Actual/360, el mismo número de días se divide por $360$. La convención 30/360 también cambia el numerador porque cuenta los días de acuerdo con las reglas basadas en meses de treinta días. Una "base de 360 días" especifica el denominador. El contrato también debe indicar cómo contar los días en el numerador.

Para $36$ días reales, la fracción actual/360 años es $\dfrac{36}{360}=\dfrac{1}{10}$. Por tanto, a un tipo de interés simple anual del $5\%$, un capital de $8000\,\mathrm{EUR}$ genera $40\,\mathrm{EUR}$ en intereses. Sobre una base Fija Actual/365, la fracción del año sería $\dfrac{36}{365}$ y el interés sería menor porque el mismo numerador está dividido por un denominador más grande.
:::

:::esempio{titolo="Las mismas fechas con distintos convenios de cómputo de días"}
Un depósito de $6000\,\mathrm{EUR}$ se remunera a un tipo de interés simple anual del $6\%$ desde el 1 de octubre hasta el 1 de febrero. Hay $123$ días reales entre las dos fechas. En Actual/360 la fracción anual es $\dfrac{123}{360}$. Bajo 30/360, cuatro meses que comienzan el primer día del mes cuentan como $120$ días. Los importes de interés son
$$
\begin{aligned}
I_{\mathrm{real}}
&=6000\cdot0{,}06\cdot\frac{123}{360}
=123\,\mathrm{EUR}\\[6pt]
I_{\mathrm{30/360}}
&=6000\cdot0{,}06\cdot\frac{120}{360}
=120\,\mathrm{EUR}.
\end{aligned}
$$
El denominador es el mismo en ambos cálculos. La diferencia de $3\,\mathrm{EUR}$ viene de los tres días adicionales en el recuento real, cada uno con un valor de un euro.
:::

:::esempio{titolo="La tasa implícita y el tiempo necesario para alcanzar un objetivo"}
De $M-C=Cit$ el resultado es $i=\dfrac{M-C}{Ct}$ para $t>0$. Si $2400\,\mathrm{EUR}$ crece a $2460\,\mathrm{EUR}$ en seis meses, el retorno de seis meses es $\dfrac{60}{2400}=2{,}5\%$. Seis meses es medio año, y, por tanto, la tasa anual simple es $5\%$.

Si se da la tasa $i>0$, podemos encontrar en su lugar el tiempo necesario para alcanzar un valor acumulado $M\geq C$. El término es $t=\dfrac{M-C}{Ci}$. En este cálculo, $Ci$ es el interés ganado en un año cuando $i$ es anual. Dividir el interés requerido por el interés anual da el término en años directamente.
:::

## Interés compuesto

:::definizione{#composto titolo="Interés compuesto"}
Bajo el **interés compuesto**, el principal al final de un período incluye el interés recién ganado. En el próximo período, la tasa se aplica al nuevo saldo. Si $i>-1$ es la tasa efectiva por período, entonces $q=1+i$ es el factor de capitalización para ese período.

Durante $n$ períodos completos el valor acumulado es $M=Cq^n$. Bajo la convención exponencial, la misma ley se aplica a cada término de valor real $t\geq 0$. El factor de descuento de un período es $v=q^{-1}$. Por tanto, el principal que crece a $M$ en el vencimiento viene dado por
$$
M=Cq^t,\qquad C=Mv^t .
$$
Estas dos ecuaciones describen la misma transacción en sus dos fechas. Para pasar de la fecha inicial al vencimiento, multiplica por $q^t$. Para volver a la fecha inicial, utilice el recíproco de ese factor.
:::

:::esempio{titolo="Interés durante dos períodos"}
Un depósito de $1000\,\mathrm{EUR}$ se remunera a un tipo de interés compuesto anual del $10\%$. Al final del primer año su valor acumulado es de $1100\,\mathrm{EUR}$. En el segundo año el interés es $10\%$ de $1100\,\mathrm{EUR}$, lo que da $110\,\mathrm{EUR}$. El valor acumulado final es $1210\,\mathrm{EUR}$. Los $10\,\mathrm{EUR}$ adicionales por encima de los $200\,\mathrm{EUR}$ pagaderos en concepto de intereses simples son los intereses devengados en los $100\,\mathrm{EUR}$ del primer año.

::grafico{assi=0 uguale=1 xmin=-0.4 xmax=2.8 ymin=-1.3 ymax=1.55 linee="-0.2,0 2.45,0" vettori="2,0,2,1.21,+1210;0,0,0,-1,−1000;2.4,0,2.65,0" etichette="-0.14,-0.17,0;0.92,-0.17,1;1.92,-0.17,2;2.7,-0.12,t" segmenti="1,-0.06,1,0.06" titolo="La línea de tiempo del depositante, en años. La flecha hacia abajo muestra la salida de $1000$ euros en el momento $0$. La flecha hacia arriba muestra la entrada de $1210$ euros en el momento $2$."}
:::

:::osservazione
La relación $\dfrac{M}{C}$ es el factor de capitalización observado a lo largo del plazo completo. Si $t>0$, tomando la raíz del orden $t$ da el factor de un período. Si la tasa es conocida y no es cero, tomar logaritmos reduce el exponente desconocido como multiplicador. Por tanto
$$
i=\left(\frac{M}{C}\right)^{\frac{1}{t}}-1,
\qquad
t=\frac{\log\left(\frac{M}{C}\right)}{\log(1+i)}.
$$
En la fórmula para el término, el numerador y el denominador deben tener el mismo signo para $t>0$. Cuando $-1<i<0$, el valor acumulado disminuye, y, por tanto, la relación $\dfrac{M}{C}$ se encuentra en $(0,1)$ para cada término positivo.
:::

:::esempio{titolo="Cálculo del plazo a partir de una potencia"}
Un capital de $2500\,\mathrm{EUR}$ alcanza un montante de $3025\,\mathrm{EUR}$ a un tipo de interés compuesto anual del $10\%$. La proporción de las dos cantidades es $1{,}21=1{,}1^2$. Como la función $t\mapsto 1{,}1^t$ es estrictamente creciente, el único plazo que da lugar a este cociente es de $2$ años.
:::

:::osservazione
Para un $i>0$ dado, los factores de capitalización simple y compuesto coinciden en $t=0$ y $t=1$. Para $0<t<1$, la curva de interés compuesto es estrictamente convexa y se encuentra por debajo del segmento de línea que une esos dos puntos. Para $t>1$, se encuentra por encima de la extensión de la misma línea. La comparación depende, por tanto, de si el vencimiento cae antes o después del final de un período.

::grafico{f="1+0.2*x;1.2^x" xmin=0 xmax=4.1 ymin=0 ymax=2.25 nomi="t,fattore" legenda="\text{Simple};\text{Compuesto}" punti="0,1,pieno;1,1.2,pieno" etichette="2.85,1.91,Compuesto;3.15,1.55,Simple" titolo="Factores de acumulación simples y compuestos al 20 % por año"}
:::

:::esempio{titolo="El mismo tipo cotizado para períodos enteros y fraccionarios"}
Un depósito gana una tasa anual efectiva de $21\%$ bajo la convención exponencial. El factor de seis meses es $\sqrt{1{,}21}=1{,}1$, y, por tanto, $5000\,\mathrm{EUR}$ crece a $5500\,\mathrm{EUR}$. Un contrato que aplica intereses simples a fracciones de un año tendría un factor de seis meses de $1+0{,}21\cdot\dfrac{1}{2}=1{,}105$. La tasa anual determina el valor acumulado en un año. La convención de período fraccionario determina qué factor usar para un vencimiento dentro del año.
:::

## Descuento comercial

:::definizione{#sconto-commerciale titolo="Valor actual bajo descuento comercial"}
Una garantía promete un pago futuro $M>0$. Descontarlo antes de su vencimiento significa recibir su valor actual $V$ hoy. La diferencia $D=M-V$ es el descuento. Bajo **descuento comercial**, con una tasa de descuento de $d\geq 0$ por unidad de tiempo, el descuento es proporcional tanto al pago futuro como al plazo $t$. Así pues
$$
D=Mdt,\qquad V=M(1-dt).
$$
La condición $dt<1$ asegura que $V$ es positiva. El coeficiente $1-dt$ es el factor de descuento comercial para el término $t$.
:::

:::esempio{titolo="Descontar un crédito antes del vencimiento"}
Un crédito de $5000\,\mathrm{EUR}$ se debe pagar en seis meses y se descuenta a una tasa de descuento comercial de $6\%$ por año. Dado que $t=\dfrac{1}{2}$, el descuento para el término real es $3\%$ del valor de vencimiento. Esto da
$$
D=5000\cdot0{,}06\cdot\frac{1}{2}=150\,\mathrm{EUR},
\qquad V=4850\,\mathrm{EUR}.
$$
La relación $\dfrac{150}{5000}$ mide el descuento relativo al pago futuro. La relación $\dfrac{150}{4850}$ mide el coste del anticipo en relación con la cantidad recibida hoy. Ambos ratios utilizan la misma diferencia en euros, con diferentes bases de comparación.

::grafico{assi=0 uguale=1 xmin=-0.8 xmax=7.4 ymin=-3.4 ymax=3.5 linee="-0.4,0 6.6,0" vettori="6,0,6,3,+5000;0,0,0,-2.91,−4850;6.5,0,7,0" etichette="-0.28,-0.4,0;5.85,-0.4,6;6.85,-0.4,meses" segmenti="1,-0.08,1,0.08;2,-0.08,2,0.08;3,-0.08,3,0.08;4,-0.08,4,0.08;5,-0.08,5,0.08" titolo="Flujos de efectivo del banco que descuenta el crédito. En el momento $0$ paga $4850$ euros (una flecha hacia abajo). Seis meses después recibe $5000$ euros (una flecha hacia arriba)."}
:::

:::attenzione
Con $d=25\%$ por año y $t=4$ años, el resultado es $dt=1$ y, por tanto, $V=0$. Para plazos más largos, el valor actual de un pago futuro positivo sería negativo. La restricción $dt<1$ especifica exactamente qué términos son admisibles a ese ritmo.
:::

## Descuento racional y comparación de anticipos

:::definizione{#sconto-razionale titolo="Valor actual bajo descuento racional"}
Bajo **descuento racional**, el valor actual es el principal que crecería al pago futuro $M>0$ si se invirtiera a interés simple hasta el vencimiento. Con una tasa de interés $i$ por unidad de tiempo, un plazo $t\geq 0$ y $1+it>0$, resolvemos $M=V(1+it)$ para obtener
$$
V=\frac{M}{1+it},\qquad
D=M-V=\frac{Mit}{1+it}.
$$
El descuento también puede ser escrito como $D=Vit$. El importe sobre el que se calculan los intereses es, por tanto, el valor actual.
:::

:::esempio{titolo="Comparación de los dos métodos con el mismo tipo cotizado"}
Para un crédito de $1100\,\mathrm{EUR}$ a pagar en un año, el descuento racional en $10\%$ da un valor actual de $1000\,\mathrm{EUR}$. El descuento comercial a $10\%$ da un valor actual de $990\,\mathrm{EUR}$. En el primer caso el descuento es $10\%$ de $1000\,\mathrm{EUR}$, y en el segundo es $10\%$ de $1100\,\mathrm{EUR}$. Por eso el valor actual bajo descuento racional es mayor.

::grafico{f="100*(1-0.1*x);100/(1+0.1*x)" xmin=0 xmax=11 ymin=0 ymax=100 nomi="t,V (%)" legenda="\text{Comercial};\text{Racional}" punti="1,90,pieno;1,90.909,pieno;10,0,pieno;10,50,pieno" titolo="Valor presente como porcentaje del valor de vencimiento, en $10\%$ por año con $t$ en años. La línea de descuento comercial $100\,(1-0{,}1\,t)$ llega a cero en $t=10$. La curva de descuento racional $\dfrac{100}{1+0{,}1\,t}$ sigue siendo positiva y en $t=10$ su valor es $50$."}
:::

:::osservazione
Una tasa de descuento comercial $d$ y una tasa de interés simple $i$ son equivalentes para un término $t>0$ si dan el mismo valor actual para un valor de vencimiento dado. Equiparar los factores de descuento y resolver la tasa deseada da
$$
1-dt=\frac{1}{1+it},
\qquad
d=\frac{i}{1+it},
\qquad
i=\frac{d}{1-dt}.
$$
La aparición de $t$ en las fórmulas de conversión muestra que la equivalencia depende del término. Para un crédito a seis meses a un tipo de interés simple anual del $10\%$, el tipo de descuento comercial anual equivalente es $\dfrac{0{,}10}{1{,}05}$, aproximadamente $9{,}52\%$. Para un crédito a un año con la misma tasa de interés simple, es $\dfrac{0{,}10}{1{,}10}$, o aproximadamente $9{,}09\%$.
:::

:::osservazione
La equivalencia de los dos descuentos también se puede entender en términos del importe del descuento en euros. Si ambos contratos dan el mismo valor actual, $D=M-V$ es el mismo en cada caso. Para un término $t>0$ se tiene, por tanto, $Mdt=Vit$, que da $d=i\dfrac{V}{M}$. Cuando $i>0$, el valor actual bajo descuento racional es menor que el valor futuro, y, por tanto, la tasa de descuento comercial equivalente es menor. Esta relación explica cómo los anticipos cotizados a diferentes tasas pueden tener el mismo coste en euros.
:::

## Tipos efectivos equivalentes

::::teorema{#tassi-equivalenti titolo="Tipos equivalentes en interés compuesto"}
Dos tipos son **equivalentes** si, al aplicarlos durante sus respectivos períodos, producen el mismo montante a partir del mismo capital y con el mismo vencimiento. Sea $i>-1$ la tasa efectiva anual y $i_m>-1$ la tasa efectiva por subperíodo, con $m\geq 1$ subperíodos iguales por año. Bajo interés compuesto, las tasas son equivalentes si y solo si
$$
1+i=(1+i_m)^m .
$$
Por tanto, la tasa equivalente por subperíodo es $i_m=(1+i)^{\dfrac{1}{m}}-1$. Esta conversión nos permite utilizar una tasa mensual para un pago mensual y una tasa anual para un pago anual, preservando la misma ley de capitalización.

:::dimostrazione
Expresar el valor acumulado de un año del mismo principal usando cada unidad de tiempo. La tasa anual se aplica una vez, y, por tanto, el valor acumulado es $C(1+i)$. La tasa de subperíodo se aplica $m$ veces, y, por tanto, el valor acumulado es $C(1+i_m)^m$. Dado que $C>0$, los valores acumulados son iguales exactamente cuando los factores son iguales. Ambos factores son positivos, y, por tanto, la raíz positiva de orden $m$ determina un valor único de $i_m$. Elevar ambos factores anuales a la misma potencia da valores acumulados idénticos para cada término permitido por la convención exponencial.
:::
::::

:::esempio{titolo="Del tipo semestral al tipo anual"}
Un depósito gana una tasa efectiva de $5\%$ cada seis meses. Un año contiene dos períodos de seis meses, y, por tanto, el factor anual es $1{,}05^2=1{,}1025$. La tasa anual equivalente es $10{,}25\%$. La suma de los dos importes de interés a seis meses sobre el capital inicial daría $10\%$. La diferencia de $0{,}25$ puntos porcentuales representa el interés del segundo semestre sobre el interés ganado en el primero.
:::

:::osservazione
Para convertir directamente de una tasa trimestral efectiva $i_4$ a una tasa mensual $i_{12}$, podemos elegir un cuarto como término común. Dado que una cuarta parte contiene tres meses, $1+i_4=(1+i_{12})^3$. Equiparar los factores anuales da la misma ecuación, dado que ambas partes serían elevadas a la cuarta potencia. Elegir el término común de esta manera reduce el número de cálculos.
:::

## Tipos nominales y efectivos

:::definizione{#tasso-nominale titolo="Tipo nominal anual convertible periódicamente"}
La **tasa nominal anual convertible $m$ veces al año** es de $j^{(m)}=mi_m$, donde $i_m$ es la tasa efectiva aplicada en cada uno de los $m$ subperíodos del año. Si $1+\dfrac{j^{(m)}}{m}>0$, el tipo de interés compuesto anual efectivo está dado por
$$
i_m=\frac{j^{(m)}}{m},
\qquad
i=\left(1+\frac{j^{(m)}}{m}\right)^m-1.
$$
La primera fórmula identifica la tasa aplicada en cada subperíodo. El segundo representa el número de veces que se aplica el factor correspondiente durante el año.
:::

:::esempio{titolo="El mismo tipo cotizado con dos frecuencias de capitalización"}
Un tipo nominal anual del $12\%$ con capitalización mensual equivale a un tipo efectivo mensual del $1\%$, por lo que el tipo efectivo anual es aproximadamente del $12{,}6825\%$. A la misma tasa nominal compuesta trimestralmente, la tasa trimestral es $3\%$ y la tasa anual efectiva es $1{,}03^4-1$, o aproximadamente $12{,}5509\%$. Para una tasa nominal positiva dada, los créditos compuestos más frecuentes se acumulan más rápido y aumenta el factor de capitalización anual.
:::

:::osservazione
Dada la tasa efectiva anual, la tasa nominal correspondiente convertible $m$ veces al año se puede encontrar en dos pasos. Primero encuentra la tasa efectiva por subperíodo tomando la raíz, luego multiplícala por $m$. Así pues
$$
j^{(m)}=m\left[(1+i)^{\frac{1}{m}}-1\right].
$$
Para $i=21\%$ y $m=2$, el factor de seis meses es $\sqrt{1{,}21}=1{,}1$. La tasa nominal anual convertible dos veces al año es de $20\%$. Al comparar contratos con diferentes frecuencias compuestas, podemos comparar sus tasas nominales encontrando primero las respectivas tasas efectivas para un término común.
:::

:::osservazione
Para una tasa nominal anual fija $j>0$, considere un aumento de $m$ a $2m$ conversiones por año durante un solo subperíodo del primer contrato. El primer contrato utiliza el factor $1+\dfrac{j}{m}$. El segundo divide el subperíodo por la mitad y aplica el factor $1+\dfrac{j}{2m}$ a cada mitad. El factor total para el subperíodo original es
$$
\left(1+\frac{j}{2m}\right)^2=1+\frac{j}{m}+\frac{j^2}{4m^2}.
$$
El término adicional es positivo. Elevar ambos factores a la potencia $m$ preserva la ventaja del segundo contrato en el valor acumulado de un año. Esta comparación mantiene la tasa nominal fija para medir el efecto de la frecuencia de capitalización.

::grafico{xmin=0 xmax=13 ymin=118 ymax=128.6 nomi="m,euro" punti="1,120,pieno;2,123.6,pieno;3,124.864,pieno;4,125.509,pieno;6,126.162,pieno;12,126.825,pieno" asintoti="y=127.497" titolo="Intereses de un año sobre $1000$ euros a un tipo nominal anual $j=12\%$ convertible $m$ veces al año, dados por $1000\left[\left(1+\dfrac{0{,}12}{m}\right)^m-1\right]$. Los valores crecen con $m$ y permanecen por debajo de $1000\,(e^{0{,}12}-1)\approx127{,}50$ euros, valor indicado por la recta discontinua."}
:::

:::attenzione
Un tipo nominal anual del $12\%$ con capitalización mensual y un tipo efectivo anual del $12\%$ dan lugar a montantes distintos al cabo de un año. En el primer caso, $1000\,\mathrm{EUR}$ crece a $1000\cdot1{,}01^{12}\,\mathrm{EUR}$, o aproximadamente $1126{,}83\,\mathrm{EUR}$. En el segundo, crece a $1120\,\mathrm{EUR}$. Por un período de seis meses, el primer contrato aplica el factor mensual $1{,}01$ seis veces. Bajo la convención exponencial, el segundo usa la raíz cuadrada del factor anual $1{,}12$.
:::

## Tipo de interés instantáneo

:::definizione{#capitalizzazione-continua titolo="Fuerza de interés y capitalización continua"}
Sea $r(t)>0$ el factor de capitalización desde el tiempo cero hasta el tiempo $t$, con $r(0)=1$. Si $r$ es diferenciable, la **fuerza de interés** $\delta(t)$ es la tasa de crecimiento relativo instantáneo del valor acumulado, dada por
$$
\delta(t)=\frac{r'(t)}{r(t)}.
$$
El numerador mide el cambio en el factor de capitalización por unidad de tiempo. El denominador expresa ese cambio relativo al valor alcanzado al mismo tiempo. Si el número $\delta$ es continuo, la identidad $\delta(t)=(\log r)'(t)$ da
$$
r(t)=\exp\left(\int_0^t\delta(u)\,du\right),
$$
donde $u$ es la variable de integración. El exponente es la integral de la fuerza de interés sobre el término real.
:::

:::esempio{titolo="Fuerza de interés constante y tasa anual efectiva"}
Con una fuerza de interés anual constante $\delta$, el factor de capitalización a lo largo de $t$ años es $e^{\delta t}$. En un año el factor es $e^\delta$, y, por tanto, la tasa efectiva equivalente anual es $i=e^\delta-1$. Para $\delta=0{,}05$, la tasa efectiva es aproximadamente $5{,}1271\%$. Después de dos años, el mismo capital de $1000\,\mathrm{EUR}$ vale $1000e^{0{,}10}\,\mathrm{EUR}$, o aproximadamente $1105{,}17\,\mathrm{EUR}$. Por el contrario, una tasa anual efectiva $i>-1$ da una fuerza constante equivalente $\delta=\log(1+i)$.
:::

:::esempio{titolo="Una fuerza de interés que aumenta con el tiempo"}
Considerar $\delta(u)=0{,}02+0{,}01u$ con $u$ medidos en años. Durante los dos primeros años la integral es
$$
\int_0^2 (0{,}02+0{,}01u)\,du
=0{,}02\cdot 2 + \frac{0{,}01}{2}\cdot 2^2
=0{,}06.
$$
El factor de capitalización es $e^{0{,}06}$. La fuerza de interés anual promedio durante los dos años es de $\dfrac{0{,}06}{2}=0{,}03$. El valor final $\delta(2)=0{,}04$ mide el crecimiento relativo al final del segundo año. Usando ese valor para todo el intervalo se exageraría el valor acumulado.

::grafico{f="2+x" area="2+x;0;0;2" xmin=0 xmax=2.6 ymin=0 ymax=5 nomi="u,δ (%)" legenda="100\,\delta(u)=2+u" punti="0,2,pieno;2,4,pieno" titolo="Fuerza de interés $\delta(u)=0{,}02+0{,}01u$ expresada en puntos porcentuales, con $u$ en años. El área sombreada entre $0$ y $2$ es $6$ puntos porcentuales, o $0{,}06$, y da el exponente del factor de acumulación de dos años."}
:::

## Multiplicatividad y reinversión

::::teorema{#scindibilita titolo="Leyes de capitalización multiplicativas y homogéneas en el tiempo"}
Una ley de capitalización es **homogénea en el tiempo** si su factor depende únicamente de la duración del plazo y no cambia al desplazar ambas fechas de la operación en la misma medida. Sea $r(t)>0$ una ley de capitalización homogénea en el tiempo, continua para $t\geq0$, con $r(0)=1$. La ley es **multiplicativa** si, para todos los $s,t\geq0$,
$$
r(s+t)=r(s)r(t).
$$
Bajo estas suposiciones, la multiplicatividad es equivalente a la existencia de una constante real $\delta$ tal que $r(t)=e^{\delta t}$. En el caso del interés compuesto a tasa constante, invertir directamente en dos intervalos consecutivos da por tanto, la misma cantidad final que reinvertir todo el valor acumulado en la fecha intermedia.

:::dimostrazione
Tomando logaritmos convierte la multiplicación de factores en suma. En el ajuste $g(t)=\log r(t)$, la multiplicatividad se convierte en $g(s+t)=g(s)+g(t)$. La aplicación de la identidad $n$ veces da $g(nu)=ng(u)$ para cada número entero $n\geq1$ y cada $u\geq0$. En particular, $g(1)=n g\left(\dfrac{1}{n}\right)$. Para los enteros $m\geq0$ se deduce que
$$
g\left(\frac{m}{n}\right)
=m g\left(\frac{1}{n}\right)
=\frac{m}{n}g(1).
$$
Por continuidad la identidad se mantiene para cada real $t\geq0$, dado que cada uno de estos números es el límite de una secuencia de números racionales no negativos. $r(t)=e^{tg(1)}$. Por el contrario, si $r(t)=e^{\delta t}$, entonces $e^{\delta(s+t)}=e^{\delta s}e^{\delta t}$, y, por tanto, la ley es multiplicativa.
:::
::::

:::esempio{titolo="Renovación de un depósito de interés simple"}
A un tipo de interés simple anual del $10\%$, una inversión directa a dos años tiene un factor de capitalización de $1{,}2$. Renovar el depósito después de un año y reinvertir el valor acumulado da $1{,}1^2=1{,}21$. En general, para dos términos $s,t>0$ el producto de los factores de interés simple contiene un término adicional, ya que
$$
(1+is)(1+it)=1+i(s+t)+i^2st.
$$
Cuando $i\neq0$, el término $i^2st$ es positivo. Los dos valores acumulados difieren aunque la tasa de interés y el capital inicial sean los mismos. Cuando $i=0$, ambos factores son iguales a $1$.
:::

:::osservazione
Si la fuerza de interés depende de la fecha, el factor entre las fechas $a$ y $b$, con $0\leq a\leq b$, es $r(a,b)=\exp\left(\int_a^b\delta(u)\,du\right)$. Para una fecha intermedia $c$ se deduce que $r(a,b)=r(a,c)r(c,b)$, dado que la integral es aditiva en los dos intervalos adyacentes. El factor para el segundo intervalo debe calcularse entre $c$ y $b$. Con $\delta(u)=0{,}02+0{,}01u$, el exponente de $0$ a $1$ es $0{,}025$, mientras que de $1$ a $2$ es $0{,}035$. Los intervalos son igualmente largos, pero sus factores dependen de sus fechas.
:::
