---
titolo: "Rentas constantes, diferidas y perpetuas"
sommario: "Valor actual y valor final de una renta, pagos anticipados y vencidos, diferimiento y cálculo del término de la renta, la duración o el tipo de interés."
---

## Calendario de pagos y renta vencida

:::definizione{titolo="Renta cierta de términos constantes"}
Una **renta cierta de términos constantes** es una sucesión de pagos iguales que se realizan en fechas conocidas y equidistantes. Escribir $R$ para cada pago y $n$ para el número de pagos si la secuencia es finita. El intervalo entre las fechas de pago consecutivas es el período de pago. Dos años de depósitos trimestrales contienen ocho pagos cuando el primero se realiza después de tres meses y el último después de veinticuatro meses.

Sea $i>-1$ la tasa de interés compuesta efectiva por período. El **factor de capitalización** es $q=1+i$ y el **factor de descuento** es $v=q^{-1}$. Si un pago se debe en el instante $t_k$ y se valora en el instante $\tau$, con ambas veces medidas en períodos de pago, su contribución es $Rq^{\tau-t_k}$. Así, el valor de la renta entera en esa fecha es

$$
V(\tau)=\sum_{k=1}^n Rq^{\tau-t_k}.
$$

Si el pago cae después de $\tau$, el exponente es negativo y el pago se descuenta. Si ya ha vencido, el exponente es positivo y se acumula. En la fecha de pago en sí, el exponente es cero, y, por tanto, su contribución es $R$. Esta suma también valora el calendario cuando la fecha elegida se encuentra entre dos pagos.
:::

:::esempio{titolo="Valor de todo el calendario y el valor de los pagos restantes"}
Tres pagos anuales de $110$ euros se deben en los momentos $1,2,3$. A una tasa de $10\%$, el valor de todo el programa en el instante $2$ es

$$
V(2)=110\cdot1{,}1+110+\frac{110}{1{,}1}=331\,\mathrm{EUR}.
$$

En el instante $2$, inmediatamente después de que se ha recibido el segundo pago, solo queda por recibir el pago en el instante $3$. Tiene un valor de $100$ euros. La primera suma valora todo el contrato en la fecha elegida. El segundo valor cubre solo los flujos de caja que aún no se han recibido. La misma distinción surge en el capítulo sobre el saldo pendiente del préstamo.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 linee="-0.35,0 3.7,0;3.57,0.08 3.7,0 3.57,-0.08;0,-0.05 0,0.05;1,-0.05 1,0.05;2,-0.05 2,0.05;3,-0.05 3,0.05" vettori="1,0,1,1;2,0,2,1;3,0,3,1" etichette="-0.039,-0.25,0;1.052,-0.25,1;2.052,-0.25,2;3.052,-0.25,3;3.76,-0.05,t;0.883,1.12,110;1.883,1.12,110;2.883,1.12,110" xmin=-0.6 xmax=4.25 ymin=-0.65 ymax=1.35 titolo="Pagos de $110$ euros en los momentos $1$, $2$ y $3$, valorados en el momento $\tau=2$. A los $10\%$, el primer pago vale $121$ euros en ese momento, el segundo $110$ euros y el tercero $100$ euros."}
:::

:::osservazione
Si la tasa cotizada es una tasa anual efectiva y los pagos son mensuales, el período de cálculo es de un mes. Denotar por $i_a$ el tipo anual dado y calcular el tipo mensual $i$ imponiendo que $(1+i)^{12}=1+i_a$. Si en cambio se cotiza una tasa anual nominal compuesta mensualmente $j^{(12)}$, la tasa mensual es $i=\dfrac{j^{(12)}}{12}$. El capítulo sobre convenciones de interés explica ambas conversiones. Una vez que se conoce $i$, el valor de doce pagos mensuales se puede calcular usando $n=12$.
:::


::::teorema{#rendita-posticipata titolo="Valor actual de pagos constantes vencidos"}
Sea $n\geq1$ un número entero y sea $i>-1$. Una **renta pospagable**, también llamada renta vencida, efectúa su primer pago un período después del instante cero y el último en el instante $n$. Su valor en el tiempo cero es

$$
V(0)=R a_{\overline n|i},\qquad
 a_{\overline n|i}=\sum_{k=1}^n v^k
=\frac{1-v^n}{i}\quad(i\neq0).
$$

El factor $a_{\overline n|i}$ es el valor actual de $n$ pagos unitarios. Para $i=0$, cada pago unitario vale uno, y, por tanto, $a_{\overline n|0}=n$. El factor reemplaza la suma de los valores actuales individuales con una sola multiplicación.

:::dimostrazione
Restar de la suma la misma secuencia multiplicada por $v$. Si $A=v+v^2+\cdots+v^n$, se tiene

$$
\begin{aligned}
A-vA &= (v+v^2+\cdots+v^n)-(v^2+v^3+\cdots+v^{n+1}) \\[6pt]
&=v-v^{n+1}.
\end{aligned}
$$

Para $i\neq0$ se sigue que $1-v=iv\neq0$. Dividir por $1-v$ da $A=\dfrac{v(1-v^n)}{iv}=\dfrac{1-v^n}{i}$. Multiplicar por $R$ recupera el valor de la programación.
:::
::::

:::esempio{titolo="Dos pagos valorados hoy"}
Dos pagos de $121$ euros se vencen en uno y dos años, respectivamente. A una tasa anual de $10\%$, el primero aporta $121\cdot\dfrac{10}{11}=110$ euros y el segundo $121\cdot\left(\dfrac{10}{11}\right)^2=100$ euros. El valor actual es, por tanto, de $210$ euros. El segundo pago tiene un valor actual menor porque se descuenta por dos períodos. La comparación de términos individuales proporciona una verificación de los exponentes en la fórmula.
:::

:::osservazione
Para $R>0$ y $i>0$, cada factor $v^k$ es menor que uno, y, por tanto, $V(0)<nR$. Para $-1<i<0$ se deduce que $v>1$, y, por tanto, $V(0)>nR$. Por ejemplo, a una tasa periódica de $-20\%$, un pago de $80$ euros adeudado en un período vale $100$ euros hoy. La suma geométrica conserva su interpretación cuando la tasa es negativa. En ese caso, el numerador y el denominador de $\dfrac{1-v^n}{i}$ son ambos negativos, y, por tanto, el factor es positivo.
:::

## Rentas anticipadas

:::teorema{#rendita-anticipata titolo="Valor actual cuando los pagos se mueven un período antes"}
Sea $n\geq1$ un número entero y sea $i>-1$. Una **renta anticipada de inicio inmediato** tiene sus pagos en las fechas $0,1,\ldots,n-1$. Su valor actual es

$$
V(0)=R\ddot a_{\overline n|i},\qquad
\ddot a_{\overline n|i}=
\sum_{k=0}^{n-1}v^k=q a_{\overline n|i}.
$$

Cada pago se recibe un período antes que el correspondiente pago vencido, por lo que su valor actual se multiplica por $q$. El primer pago ya está disponible en el momento cero y contribuye con $R$. Para $i=0$, ambos factores son iguales a $n$.
:::

:::esempio{titolo="Cuando el primer pago está incluido en el precio"}
Una renta anticipada consta de tres pagos de $288$ euros en los instantes $0,1,2$. A un ritmo de $20\%$, el valor actual es de $288+240+200=728$ euros. Inmediatamente después del pago inicial, los pagos en los momentos $1$ y $2$ permanecen. Juntos valen $440$ euros. Si los tres pagos cayeran en los instantes $1,2,3$, su valor sería de $\dfrac{728}{1{,}2}$ euros. En ambas comparaciones comenzamos con las fechas de pago, y, por tanto, el pago inicial se cuenta exactamente una vez.
:::

:::osservazione
Dos calendarios con el mismo importe de pago y plazo contractual pueden diferir en el tiempo en un período. Tres pagos anuales realizados al comienzo de cada año vencen en las fechas $0,1,2$. Si se hacen al final de cada año, se deben en las fechas $1,2,3$. A una tasa positiva, el primer programa tiene un valor actual más alto porque la relación de los dos valores es $q>1$. Si la tasa es negativa, la relación es $q<1$ y el orden se invierte.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 linee="-0.35,2 3.7,2;3.57,2.08 3.7,2 3.57,1.92;0,1.95 0,2.05;1,1.95 1,2.05;2,1.95 2,2.05;3,1.95 3,2.05;-0.35,0 3.7,0;3.57,0.08 3.7,0 3.57,-0.08;0,-0.05 0,0.05;1,-0.05 1,0.05;2,-0.05 2,0.05;3,-0.05 3,0.05" vettori="0,2,0,3;1,2,1,3;2,2,2,3;1,0,1,1;2,0,2,1;3,0,3,1" etichette="0.06,1.75,0;1.06,1.75,1;2.06,1.75,2;2.955,1.75,3;3.76,1.95,t;-0.045,-0.25,0;1.06,-0.25,1;2.06,-0.25,2;3.06,-0.25,3;3.76,-0.05,t;-0.045,3.12,R;0.955,3.12,R;1.955,3.12,R;0.955,1.12,R;1.955,1.12,R;2.955,1.12,R;3.9,2.45,renta prepagable;3.9,0.45,renta pospagable" xmin=-0.6 xmax=5.0 ymin=-0.45 ymax=3.45 titolo="Tres pagos iguales de $R$. En la renta prepagable vencen en los momentos $0$, $1$ y $2$, y en la pospagable en los momentos $1$, $2$ y $3$. Cada pago de la primera se anticipa un período respecto al correspondiente de la segunda, por lo que la razón entre sus valores actuales es $q$."}
:::

## Montante al vencimiento

::::teorema{#montante-rendita titolo="Montante de depósitos constantes"}
Sea $n\geq1$ un número entero y sea $i>-1$. El **montante** en el instante $n$, justo después del último pago de una renta vencida, es

$$
M=R s_{\overline n|i},\qquad
s_{\overline n|i}=\sum_{k=0}^{n-1}q^k
=\frac{q^n-1}{i}\quad(i\neq0).
$$

En el caso de $i=0$, se deduce que $s_{\overline n|0}=n$. El factor $s_{\overline n|i}$ mide la cantidad acumulada a través de los pagos unitarios. Para una renta anticipada valorada en el mismo instante $n$, el factor es $q s_{\overline n|i}$.

:::dimostrazione
Multiplicar el valor de tiempo cero por $q^n$ para moverlo al instante $n$. En la suma, la contribución del pago debido en el instante $k$ se convierte entonces en $Rq^{n-k}$. A medida que $k$ va de $1$ a $n$, los exponentes disminuyen de $n-1$ a cero. Por tanto

$$
s_{\overline n|i}=q^n a_{\overline n|i}=\frac{q^n-1}{i}\quad(i\neq0).
$$

En una renta anticipada, cada depósito permanece invertido un período más que el depósito vencido correspondiente, por lo que el montante se multiplica por un factor adicional de $q$.
:::
::::

:::esempio{titolo="La última fecha de depósito y el final del plazo"}
Se realizan tres depósitos anuales anticipados de $100$ euros en los instantes $0,1,2$. A una tasa anual de $10\%$, el valor acumulado en el momento $2$, inmediatamente después del último depósito, es de $121+110+100=331$ euros. Si los fondos permanecen invertidos hasta el tiempo $3$, el valor acumulado se convierte en $331\cdot1{,}1=364{,}10$ euros. Esta última cantidad es igual a $100q s_{\overline 3|i}$. Las dos respuestas difieren en sus fechas de valoración porque la fecha del último pago de una renta anticipada es $n-1$.

::grafico{curve="t,t<1?100*1.1^t:(t<1.004?0/0:(t<2?210*1.1^(t-1):(t<2.004?0/0:331*1.1^(t-2)))),0,3" segmenti="1,110,1,210;2,231,2,331" punti="0,100;1,110,vuoto;1,210;2,231,vuoto;2,331;3,364.1" etichette="0.08,70,100;1.08,85,110;0.62,225,210;2.08,205,231;1.62,345,331;2.62,395,364.10" xmin=-0.2 xmax=3.5 ymin=0 ymax=400 nomi="t,euro" legenda=0 titolo="Saldo de cuenta de $100$ euros en los momentos $0$, $1$ y $2$ en $10\%$ por año. Entre depósitos, el saldo crece por un factor de $1{,}1$ por año. Los círculos abiertos muestran los saldos inmediatamente antes de los depósitos, y los círculos llenos los saldos inmediatamente después. En el momento $2$ el saldo es de $331$ euros, y en el momento $3$ es de $364{,}10$ euros."}
:::

## Diferimiento

:::definizione{#rendita-differita titolo="Pagos diferidos y fecha de referencia"}
Sea $m\geq0$ un número entero. Una **renta vencida diferida $m$ períodos** tiene sus pagos en las fechas $m+1,\ldots,m+n$. Un período antes del primer pago, es decir, en el instante $m$, su valor es $R a_{\overline n|i}$. El descuento de esta cantidad por $m$ períodos da el valor actual, por lo que

$$
V(0)=v^m R a_{\overline n|i}.
$$

En cambio, una renta anticipada diferida $m$ períodos tiene sus pagos en las fechas $m,\ldots,m+n-1$ y su valor actual es $v^m R\ddot a_{\overline n|i}$. En ambos casos, el factor $v^m$ descuenta el valor de renta medido en el instante $m$ de vuelta al tiempo cero. La fórmula a utilizar depende de la posición del primer pago en relación con esa fecha de referencia.

Si las fechas de pago permanecen iguales y la fecha de valoración es $\tau$, multiplique el valor de tiempo cero por $q^\tau$. Por ejemplo, un calendario de pagos con pagos en los instantes $4,5,6$ vale $vR a_{\overline3|i}$ en el instante $2$. El factor de renta ordinario da su valor en el instante $3$, y, por tanto, solo necesita ser descontado un período. El aplazamiento desde el tiempo cero describe el calendario de pagos, mientras que el exponente del factor de descuento o acumulación también depende de la fecha de valoración elegida.
:::

:::esempio{titolo="Dos representaciones del mismo calendario de pagos"}
Tres pagos constantes se deben en los instantes $3,4,5$. Tratarlos como una renta vencida valorada en el momento $2$ da $V(0)=v^2Ra_{\overline3|i}$. Alternativamente, valorar el programa en el instante $3$ e incluir el pago inicial inmediatamente, que da $V(0)=v^3R\ddot a_{\overline3|i}$. Los resultados están de acuerdo porque $v^3\ddot a_{\overline3|i}=v^3 q a_{\overline3|i}=v^2 a_{\overline3|i}$.

::grafico{xmin=-0.5 xmax=6 ymin=-0.15 ymax=1.55 nomi="t,rate" vettori="3,0,3,1,R;4,0,4,1,R;5,0,5,1,R" unicolore=1 punti="2,0,pieno" legenda=0 titolo="El eje horizontal muestra las fechas. Las flechas de altura unitaria representan pagos iguales de la cantidad R. El punto en el momento 2 marca la fecha de referencia para el factor de una renta pospagable."}
:::

:::attenzione
Si el primer pago cae en el instante $4$, una renta vencida se aplaza por tres períodos. Si se aplicara el factor $v^4$ a un único pago unitario vencido, se obtendría $v^4a_{\overline1|i}=v^5$. Esto valoraría un pago en el instante $5$. El exponente del primer factor de descuento en la suma debe ser igual al número de períodos entre el tiempo cero y el primer pago.
:::

## Rentas perpetuas

::::teorema{#rendita-perpetua titolo="Valor de una renta perpetua constante"}
Vamos $R>0$. Una **perpetuidad** hace el mismo pago a intervalos regulares durante un número ilimitado de períodos. Si $i>0$, el valor de tiempo cero de una perpetuidad con su primer pago en el instante $1$ es

$$
V(0)=\sum_{k=1}^{\infty}Rv^k=\frac Ri.
$$

Si el primer pago cae en el instante $0$, añadir el pago inicial $R$ al valor $\dfrac Ri$. Si el primer pago cae en el instante $m+1$, el valor actual es $v^m\dfrac Ri$. Así, la fórmula $\dfrac Ri$ valora la perpetuidad un período antes del primer pago.

::grafico{f="(1-1.2^(-x))/0.2" xmin=0 xmax=21 ymin=0 ymax=6 nomi="n,a" asintoti="y=5" punti="1,0.8333;2,1.5278;5,2.9906;10,4.1925;20,4.8696" legenda=0 titolo="El factor $a_{\overline n|i}=\dfrac{1-v^n}{i}$ al tipo $i=20\%$ en función del número de pagos $n$. Los puntos corresponden a $n=1$, $2$, $5$, $10$ y $20$. El factor aumenta con $n$ y se aproxima a $\dfrac{1}{i}=5$, el valor de una renta perpetua con los pagos unitarios."}

:::dimostrazione
Comience con los primeros $n$ pagos, por valor de $R\dfrac{1-v^n}{i}$. La suposición $i>0$ implica $0<v<1$, y, por tanto, $v^n\to0$ como $n\to\infty$. El límite de las sumas parciales es $\dfrac Ri$. Si $i=0$, cada término es igual a $R$ y las sumas parciales crecen sin límite. Si $-1<i<0$, cada contribución excede $R$, y, por tanto, las sumas parciales divergen de nuevo a $+\infty$.
:::
::::

:::esempio{titolo="Una perpetuidad diferida"}
Una perpetuidad paga $144$ euros anuales a partir del momento $3$. A una tasa anual de $20\%$, su valor un período antes del primer pago es de $\dfrac{144}{0{,}2}=720$ euros. Este es su valor en el instante $2$, y, por tanto, hoy vale $720\cdot\left(\dfrac56\right)^2=500$ euros. La cantidad puede ser verificada siguiendo al principal invertido. Quinientos euros crecen a $720$ en dos años y a partir de entonces gana $144$ euros de interés cada año dejando el principal intacto.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 linee="-0.35,0 6.7,0;6.57,0.08 6.7,0 6.57,-0.08;0,-0.05 0,0.05;1,-0.05 1,0.05;2,-0.05 2,0.05;3,-0.05 3,0.05;4,-0.05 4,0.05;5,-0.05 5,0.05;6,-0.05 6,0.05" vettori="3,0,3,1;4,0,4,1;5,0,5,1;6,0,6,1" punti="0,0,pieno;2,0,pieno" etichette="-0.063,-0.25,0;0.937,-0.25,1;1.937,-0.25,2;3.084,-0.25,3;4.084,-0.25,4;5.084,-0.25,5;6.084,-0.25,6;6.76,-0.05,t;2.811,1.12,144;3.811,1.12,144;4.811,1.12,144;5.811,1.12,144;6.25,0.3,…;-0.45,0.45,V(0) = 500;1.55,0.45,V(2) = 720" xmin=-0.6 xmax=7.25 ymin=-0.65 ymax=1.35 titolo="Perpetuidad de $144$ euros al año, con primer pago en el momento $3$ y tasa de interés $20\%$. La fórmula $\dfrac{R}{i}$ da $720$ euros en el momento $2$. Al descontar durante dos años se obtienen $500$ euros en el momento $0$."}
:::

:::osservazione
Una perpetuidad también mide el valor actual de los pagos excluidos de un calendario finito. Después de los primeros $n$ pagos de una perpetuidad ordinaria, los pagos a partir del tiempo $n+1$ en adelante permanecen. Son $\dfrac Ri$ en el instante $n$, y, por tanto, hoy valen $v^n\dfrac Ri$. La diferencia entre la perpetuidad completa y el calendario de pagos finito es exactamente este valor. Por ejemplo, si la perpetuidad es de $1200$ euros y $v^n=0{,}25$, los primeros $n$ pagos valen $1200-300=900$ euros. Esto recupera la fórmula del valor actual finito del calendario de pagos restantes.
:::

## Cálculo del término de la renta

:::definizione{#rata-incognita titolo="Pago equivalente a un capital inicial o a un montante objetivo"}
Si un capital $C$ disponible hoy equivale a $n$ pagos constantes vencidos, la ecuación es $C=R a_{\overline n|i}$. Dado que el factor de renta es una suma de términos positivos, el pago está determinado únicamente por

$$
R=\frac{C}{a_{\overline n|i}}.
$$

Para acumular un importe $M$ en el instante $n$ mediante depósitos a final de período, la ecuación es en cambio $M=R s_{\overline n|i}$, por lo que $R=\dfrac{M}{s_{\overline n|i}}$. La fecha en la que se valora el principal determina qué factor aparece en el denominador. Si $i=0$, ambos factores son iguales a $n$ y el pago es el principal dividido por el número de depósitos.
:::

:::esempio{titolo="Pagos regulares y un pago final adicional"}
Se reembolsa un capital de $310$ euros mediante dos cuotas iguales al final de cada año y un pago adicional de $121$ euros en el segundo vencimiento. La tasa de interés es $10\%$. El pago final adicional vale $121\left(\dfrac{10}{11}\right)^2=100$ euros hoy. Las dos cuotas regulares deben cubrir el resto, por un importe de $210$ euros. Dado que $a_{\overline2|i}=\dfrac{210}{121}$, cada cuota regular es de $121$ euros. En la segunda fecha el pago total es de $242$ euros porque incluye tanto la cuota regular como el importe adicional.
:::

:::osservazione
Incluso cuando el principal se da en euros y céntimos, dividiéndolo por el factor de renta puede dar un pago con más de dos decimales. Por ejemplo, a interés cero tres pagos teóricamente idénticos devuelven $100$ euros si cada uno es de $\dfrac{100}{3}$ euros. Dos pagos de $33{,}33$ euros dejan $33{,}34$ euros a pagar en la fecha final. A una tasa distinta de cero, las diferencias de redondeo en los pagos anticipados se llevan a la fecha final utilizando los factores de capitalización. La ecuación de valor se resuelve primero con cifras exactas, y la convención de redondeo para los pagos reales se indica por separado.
:::

## Cálculo del plazo

:::teorema{#durata-incognita titolo="El plazo teórico y el número de fechas de pago"}
Sean $C>0$, $R>0$ y $i>0$. Para amortizar $C$ mediante pagos constantes vencidos, hay que resolver $C=R\dfrac{1-q^{-n}}i$. Una solución real finita positiva existe si y solo si $C<\dfrac Ri$. De hecho, el aislamiento $q^{-n}$ da $q^{-n}=1-\dfrac{Ci}{R}$, que debe estar en $(0,1)$. Bajo estas condiciones,

$$
n=-\frac{\log\left(1-\frac{Ci}{R}\right)}{\log q}.
$$

La fórmula da un término teórico. Si $n$ es un número entero, describe un calendario con todos los pagos iguales. Si $n$ no es un número entero y los pagos deben caer a intervalos regulares, la cuota regular se puede pagar en las primeras $\lfloor n\rfloor$ fechas, seguidas de un pago final más pequeño en la próxima fecha. Si $R=Ci$, el pago cubre exactamente los intereses de un período y la deuda se mantiene constante. Si es $R<Ci$, la deuda después del primer pago excede el capital inicial. A una tasa cero la ecuación es $C=nR$.
:::

:::esempio{titolo="Pagar el saldo en la próxima fecha de vencimiento"}
Un préstamo de $150$ euros se reembolsa en cuotas de $100$ euros a una tasa anual de $10\%$. Pasado un año el saldo antes del pago es de $165$ euros, y, por tanto, quedan $65$ euros después del primer pago. En la segunda fecha de vencimiento el importe requerido para pagar el préstamo es de $65\cdot1{,}1=71{,}50$ euros. El plazo teórico es de entre uno y dos años porque el valor actual de una cuota es inferior a $150$ euros y el valor actual de dos es superior a $150$ euros. El saldo se acumula durante un año completo porque la segunda fecha de vencimiento es el tiempo $2$.

::grafico{curve="t,t<1?150*1.1^t:(t<1.004?0/0:65*1.1^(t-1)),0,2" segmenti="1,165,1,65;2,71.5,2,0" punti="0,150;1,165,vuoto;1,65;2,71.5,vuoto;2,0" etichette="0.08,128,150;1.08,172,165;1.08,45,65;2.08,80,71.50" xmin=-0.2 xmax=2.6 ymin=0 ymax=200 nomi="t,euro" legenda=0 titolo="Un préstamo de $150$ euros a $10\%$ con cuotas de $100$ euros. El saldo sube a $165$ euros, cae a $65$ euros después del primer pago, y en el momento $2$ es de $71{,}50$ euros, el monto final de pago. Los círculos abiertos muestran los saldos antes del pago."}
:::

## Cálculo del tipo de interés

::::teorema{#tasso-rendita titolo="Existencia y unicidad de la tasa implícita"}
Sea $n\geq1$ un número entero y sea $R>0$. El valor actual de una renta vencida en función del tipo de interés es

$$
V(i)=R\sum_{k=1}^{n}(1+i)^{-k},\qquad i>-1.
$$

Para cada precio $C>0$ hay una tasa única $i>-1$ que satisface $V(i)=C$. La tasa es positiva para $C<nR$, cero para $C=nR$ y negativa para $C>nR$. Comparando el precio con la suma de los pagos nominales se establece el signo de la tasa antes de cualquier búsqueda numérica.

:::dimostrazione
Cada término es continuo y estrictamente decreciente en $i$ porque su derivada es $-kR(1+i)^{-k-1}<0$. Por tanto, la suma tiene las mismas propiedades. Como $i\to-1^+$, el factor $(1+i)^{-1}$ diverge, y, por tanto, $V(i)\to+\infty$. Como $i\to+\infty$, cada término se acerca a cero y también lo hace la suma finita. Por continuidad, cada precio positivo se alcanza al menos una vez, y la estricta monotonía lo hace único. Finalmente, $V(0)=nR$, que da las tres condiciones para el signo de la tasa.
:::
::::

:::esempio{titolo="Encontrar la tasa para dos pagos"}
Dos pagos anuales vencidos de $169$ euros tienen un valor actual de $230$ euros. Si $v$ es el factor de descuento de un año, la ecuación es $169(v+v^2)=230$. El valor $v=\dfrac{10}{13}$ lo satisface porque $169v=130$ y $169v^2=100$. Por tanto, la tasa es $i=v^{-1}-1=30\%$. Con más pagos se puede aplicar bisección a la función $V(i)-C$. Si el valor en el punto medio excede el precio, la tasa requerida está por encima del punto medio porque $V$ está disminuyendo. Si el valor en el punto medio está por debajo del precio, la raíz se encuentra en la mitad que contiene las tasas más bajas.
:::

:::osservazione
En una renta anticipada con al menos dos pagos, el término inicial $R$ es constante y los demás términos disminuyen al aumentar el tipo de interés. El límite como $i\to+\infty$ es $R$, y, por tanto, la ecuación tiene una solución finita única para cada precio $C>R$. Si la renta anticipada consta de un solo pago, su valor es igual a $R$ para cualquier tipo de interés. Dependiendo del precio especificado, la ecuación se mantiene para todas las tasas o no tiene solución. La tasa es indeterminada cuando $C=R$.
:::

:::esempio{titolo="Acotación del tipo buscado"}
Dos pagos vencidos de $100$ euros tienen un precio de $175$ euros. A $10\%$ su valor es de aproximadamente $173{,}55$ euros, y, por tanto, la tasa requerida es inferior a $10\%$. A una tasa cero, valen $200$ euros, y, por tanto, la tasa requerida está entre cero y $10\%$. El punto medio es $5\%$, a cuyo ritmo su valor es de aproximadamente $185{,}94$ euros. Una iteración estrecha el intervalo al rango de $5\%$ a $10\%$. Los extremos del intervalo final junto con la estimación del tipo indican la precisión alcanzada.

::grafico{f="100/(1+x/100)+100/(1+x/100)^2;175" xmin=0 xmax=15 ymin=160 ymax=210 nomi="i,V" punti="0,200,vuoto;5,185.94,vuoto;10,173.55,vuoto;9.38,175,pieno" segmenti="9.38,160,9.38,175" etichette="0.4,203,200;5.3,189,185.94;10.3,169,173.55;7.4,163,i ≈ 9.38" legenda="V(i);C=175" titolo="Valor presente de dos pagos vencidos de $100$ euros en función de la tasa $i$, mostrada como porcentaje en el eje horizontal, con un precio de $C=175$ euros. Los círculos abiertos muestran pruebas en $0\%$, $5\%$ y $10\%$. La intersección da la tasa implícita, aproximadamente $9{,}38\%$."}
:::
