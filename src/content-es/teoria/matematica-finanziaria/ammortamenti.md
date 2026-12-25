---
titolo: "Amortización de préstamos y capital pendiente"
sommario: "Elaboración de cuadros de amortización, determinación del capital pendiente, cálculo del importe de cancelación, valoración de un préstamo y renegociación de sus condiciones."
---

## Ecuaciones de un cuadro de amortización

:::definizione{#piano-ammortamento titolo="Pagos, capital e intereses"}
Cuando se emite el préstamo, el prestatario recibe el principal $D_0$. En las fechas $k=1,\ldots,n$ el prestatario paga cuotas $R_k$, cada una al final del período correspondiente. Sea $D_k$ el saldo inmediatamente después de la cuota $k$ y $i$ la tasa efectiva por período. Suponer que $i\geq 0$ y que la tasa se mantiene constante. Escribir $q=1+i$ para el factor de capitalización de un período y $v=q^{-1}$ para el factor de descuento correspondiente.

La **cuota de interés** $I_k$ es el coste del capital del que el prestatario todavía dispone durante el período $k$. El principal es $D_{k-1}$, y, por tanto, $I_k=iD_{k-1}$. La parte de la cuota que reduce la deuda es la **cuota de amortización** $C_k=R_k-I_k$. Estas relaciones dan

$$
\begin{aligned}
D_k &= D_{k-1}-C_k \\[6pt]
    &= qD_{k-1}-R_k.
\end{aligned}
$$

El saldo *antes* del pago es de $qD_{k-1}$ porque incluye los intereses devengados durante el período. El saldo *después* del pago es $D_k$. Esta distinción también permite leer un calendario de pagos correctamente cuando una cuota incluye un pago de capital adicional.
:::

:::esempio{titolo="Pasar de una fila a la siguiente"}
Un préstamo de $1000\,\mathrm{EUR}$ lleva una tasa efectiva de $5\%$ por período y tiene una primera cuota de $300\,\mathrm{EUR}$. El interés para el primer período es $0{,}05\cdot1000=50\,\mathrm{EUR}$. Por tanto, la cuota devuelve $300-50=250\,\mathrm{EUR}$ de capital y deja un saldo de $750\,\mathrm{EUR}$. Si la segunda cuota es también $300\,\mathrm{EUR}$, su cuota de interés es $0{,}05\cdot750=37{,}50\,\mathrm{EUR}$. Su cuota de amortización es $262{,}50\,\mathrm{EUR}$ y el saldo después de la segunda cuota es $487{,}50\,\mathrm{EUR}$. Inmediatamente antes de la segunda cuota, el saldo es $787{,}50\,\mathrm{EUR}$ porque el interés del período ya se ha acumulado.
:::

:::osservazione
Un préstamo pagado en el instante $n$ tiene $D_n=0$. Dado que $C_k=D_{k-1}-D_k$, la suma de las cuotas de amortización cancela todos los saldos intermedios y hojas $D_0-D_n=D_0$. Por tanto, restar la cantidad originalmente adelantada del total de las cuotas da un interés total. Este cheque contable se aplica a todos los calendarios de pagos en los que las cuotas no contienen comisiones.

Las cantidades mostradas en una tabla pueden redondearse al céntimo más cercano, mientras que los cálculos conservan su precisión original. Si los importes efectivamente pagados se redondean, los pagos redondeados deben ingresar la recurrencia del saldo. La cuota final se determina a partir del saldo inmediatamente antes del pago, utilizando la convención de redondeo aplicable.
:::

:::attenzione
Si $R_k=I_k$, el pago cubre solo intereses y el saldo permanece constante. Si $R_k<I_k$ y el contrato agregan intereses no pagados al saldo del préstamo, la cuota de amortización es negativa. Por ejemplo, con un saldo inicial de $1000\,\mathrm{EUR}$, una tasa de $5\%$ y un pago de $40\,\mathrm{EUR}$, el saldo aumenta a $1010\,\mathrm{EUR}$ porque se acumulan $50\,\mathrm{EUR}$ intereses y solo se paga $40\,\mathrm{EUR}$.
:::


:::osservazione
Durante un **período inicial de carencia de capital**, cada pago cubre todos los intereses devengados hasta su vencimiento y la cuota de amortización es nula. El saldo cuando comienza la amortización es igual al importe original del préstamo. Por ejemplo, en un préstamo de $2000\,\mathrm{EUR}$ a $5\%$ por año, un año inicial de solo interés requiere un pago de $100\,\mathrm{EUR}$ y deja el saldo en $2000\,\mathrm{EUR}$.
:::

## Amortización con cuotas constantes (método francés)

::::teorema{#francese titolo="Una cuota constante"}
Sea $D_0>0$ el principal de un préstamo a una tasa efectiva constante $i\geq 0$. En el método francés, el prestatario realiza $n\geq 1$ pagos iguales y vencidos. Escribir $a_{\overline n|i}$ para el valor en el tiempo cero de $n$ pagos unitarios debidos en los instantes $1$ a $n$. La cuota y la secuencia de las cuotas de amortización satisfacen

$$
R=\frac{D_0}{a_{\overline n|i}},\qquad C_{k+1}=qC_k\quad (1\leq k<n).
$$

La primera fórmula determina el pago a partir de los términos del contrato. El segundo da cada cuota de amortización del anterior. Para $i>0$ las cuotas de amortización aumentan, y las cuotas de interés disminuyen en la misma cantidad. Para $i=0$ el factor de renta es $n$, y, por tanto, cada cuota paga exactamente $\dfrac{D_0}{n}$.

:::dimostrazione
Valorar las cuotas y la cantidad adelantada en la misma fecha. El valor inicial de los pagos es $R\sum_{k=1}^n v^k=R a_{\overline n|i}$. Equipararlo a $D_0$ da el valor de $R$. Dado que $D_k=D_{k-1}-C_k$, se obtiene

$$
\begin{aligned}
C_{k+1}
  &= R-iD_k \\[6pt]
  &= R-iD_{k-1}+iC_k \\[6pt]
  &= qC_k.
\end{aligned}
$$

Las cuotas de amortización suman $D_0>0$ y son todos múltiplos positivos de $C_1$. Por tanto, $C_1>0$, y si $i>0$, la relación común $q>1$ hace que las cuotas de amortización aumenten estrictamente. Dado que $I_k=R-C_k$ y $R$ es constante, las cuotas de interés están disminuyendo estrictamente.
:::
::::

:::esempio{titolo="Un calendario con dos cuotas anuales"}
Sean $D_0=2100\,\mathrm{EUR}$, $i=10\%$ y $n=2$. El valor actual de un pago unitario al final del primer año más un pago unitario al final del segundo año es $\dfrac{1}{1{,}1}+\dfrac{1}{1{,}1^2}=\dfrac{210}{121}$. La cuota es, por tanto, $1210\,\mathrm{EUR}$. El calendario de pagos, con todos los importes en euros, es

| Installment | Opening balance | Interest | Principal repaid | Payment | Closing balance |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | 2100 | 210 | 1000 | 1210 | 1100 |
| 2 | 1100 | 110 | 1100 | 1210 | 0 |

El interés cae de $210$ a $110\,\mathrm{EUR}$ porque el interés en la segunda cuota se cobra solo en los $1100\,\mathrm{EUR}$ que aún están pendientes. Las cuotas de amortización suman $2100\,\mathrm{EUR}$ y el saldo final es cero.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 linee="-0.52,0 3.51,0;3.38,0.08 3.51,0 3.38,-0.08;0,-0.05 0,0.05;1.3,-0.05 1.3,0.05;2.6,-0.05 2.6,0.05" vettori="0,0,0,1.4,2100;1.3,0,1.3,-0.807,1210;2.6,0,2.6,-0.807,1210" etichette="-0.16,-0.22,0;1.14,-0.22,1;2.44,-0.22,2;3.55,-0.04,t" xmin=-0.78 xmax=3.86 ymin=-1.007 ymax=1.6 titolo="Flujos de efectivo del préstamo desde la perspectiva del prestatario, en euros. La flecha hacia arriba representa el principal de $2100$ recibidos en el tiempo $0$. Las flechas hacia abajo son las dos cuotas de $1210$ pagadas en los tiempos $1$ y $2$. El tiempo $t$ se mide en años."}
:::

:::osservazione
Un pago adicional al vencimiento cambia la ecuación de valor. Si al final del período $n$ la última cuota regular $R$ va acompañada de una cantidad adicional $B$, entonces

$$
D_0=R a_{\overline n|i}+Bv^n.
$$

Restar el valor actual de $B$ del principal antes de dividir por el factor de renta. Por ejemplo, con $D_0=2200\,\mathrm{EUR}$, $i=10\%$, $n=2$ y $B=1210\,\mathrm{EUR}$, el pago adicional tiene un valor actual $1000\,\mathrm{EUR}$. Las dos cuotas regulares cubren el valor actual restante de $1200\,\mathrm{EUR}$, y, por tanto, cada uno es $\dfrac{4840}{7}\,\mathrm{EUR}$, o aproximadamente $691{,}43\,\mathrm{EUR}$. El pago total en la fecha final es de aproximadamente $1901{,}43\,\mathrm{EUR}$.
:::

:::esempio{titolo="Componentes de tres cuotas iguales"}
Sean $D_0=3000\,\mathrm{EUR}$, $i=5\%$ y $n=3$. El factor de renta es
$$
a_{\overline 3|0{,}05}=\frac{1-1{,}05^{-3}}{0{,}05}\approx2{,}72325,
$$
Así que la cuota es $R=\dfrac{3000}{2{,}72325}\approx1101{,}63\,\mathrm{EUR}$. Los intereses del primer período se acumulan sobre el capital total e igualan a $0{,}05\cdot3000=150\,\mathrm{EUR}$, y, por tanto, la cuota de amortización de la primera cuota es $C_1\approx951{,}63\,\mathrm{EUR}$. La relación $C_{k+1}=1{,}05\,C_k$ da $C_2\approx999{,}21\,\mathrm{EUR}$ y $C_3\approx1049{,}17\,\mathrm{EUR}$. Las cuotas de interés son las diferencias entre la cuota y sus cuotas de amortización, aproximadamente $150$, $102{,}42$ y $52{,}46\,\mathrm{EUR}$. El saldo pendiente después de la primera cuota es, por tanto, $3000-951{,}63=2048{,}37\,\mathrm{EUR}$.

::grafico{curve="t,1101.625694+0*t,1,3;t,951.625694*1.05^(t-1),1,3;t,1101.625694-951.625694*1.05^(t-1),1,3" xmin=0 xmax=3.6 ymin=0 ymax=1500 nomi="k,euro" punti="1,1101.63;2,1101.63;3,1101.63;1,951.63;2,999.21;3,1049.17;1,150;2,102.42;3,52.46" legenda="R;C_k;I_k" titolo="Cuota, amortización de capital e intereses en un cuadro de amortización de cuota constante con $D_0=3000$ euros, $i=5\%$ y $n=3$. La amortización de capital se multiplica por $1{,}05$ en cada período y en cada fecha de pago se cumple $C_k+I_k=R$."}
:::

## Amortización constante de capital (método italiano)

:::definizione{#italiano titolo="Una cuota de amortización constante"}
Bajo el método italiano, cada pago devuelve la misma fracción del capital inicial. Con $n$ cuotas vencidas y un tipo efectivo constante $i\geq 0$, se tiene $C_k=C=\dfrac{D_0}{n}$. Después de $k$ pagos, el prestatario ha pagado $k$ partes iguales del principal, por lo que

$$
D_k=D_0-kC,\qquad I_k=i[D_0-(k-1)C],\qquad R_k=C+I_k.
$$

En cada período, el saldo inicial cae en $C$. Con $i>0$, la cuota por tanto disminuye en $iC$ cada período. Tanto las cuotas como las cuotas de interés siguen progresiones aritméticas. Dado que la cuota de amortización es conocida, cualquier fila de la programación puede ser calculada sin construir las filas precedentes.
:::

:::esempio{titolo="La tercera cuota y los intereses totales"}
En los casos $D_0=3000\,\mathrm{EUR}$, $n=3$ y $i=5\%$, el prestatario reembolsará $1000\,\mathrm{EUR}$ de capital en cada fecha. Los saldos iniciales para los tres periodos son $3000$, $2000$ y $1000\,\mathrm{EUR}$, y, por tanto, las cuotas de interés son $150$, $100$ y $50\,\mathrm{EUR}$. La tercera cuota es $1050\,\mathrm{EUR}$ y el interés total es $300\,\mathrm{EUR}$. En general, el promedio del saldo inicial en el primer período, $D_0$, y en el último período, $\dfrac{D_0}{n}$, es $\dfrac{D_0(n+1)}{2n}$. Multiplicando por los $n$ períodos y la tasa $i$ da

$$
\sum_{k=1}^n I_k=iD_0\frac{n+1}{2}.
$$

::grafico{curve="t,1200-50*t,1,3;t,1000+0*t,1,3;t,200-50*t,1,3" xmin=0 xmax=3.6 ymin=0 ymax=1500 nomi="k,euro" punti="1,1150;2,1100;3,1050;1,1000;2,1000;3,1000;1,150;2,100;3,50" legenda="R_k;C;I_k" titolo="Cuadro de amortización de capital constante con $D_0=3000$ euros, $i=5\%$ y $n=3$. El capital amortizado en cada período se mantiene en $1000$ euros, mientras que la cuota y los intereses disminuyen $50$ euros en cada fecha de pago."}
:::

:::osservazione
Dado el mismo capital, número de pagos y tasa positiva, la amortización de amortización constante de capital devuelve más capital al principio del calendario que la amortización de pago constante cuando se registra en $n>1$. De hecho, la cuota de amortización media bajo el método de pago por nivel es $C=\dfrac{D_0}{n}$, y las porciones forman una secuencia estrictamente creciente. Para cada $k<n$, el promedio de las primeras $k$ cuotas de amortización de ese programa está por tanto, por debajo de $C$. En consecuencia, el saldo de amortización constante de capital después de la cuota $k$ es menor, al igual que los intereses cobrados sobre ese saldo en el siguiente período. Ambos préstamos se reembolsan en su totalidad en la fecha final.
:::

::grafico{curve="t,3000-1000*t,0,3;t,3000*(1.05^3-1.05^t)/(1.05^3-1),0,3" nomi="k,euro" xmin=-0.3 xmax=3.3 ymin=-400 ymax=3600 legenda="D_k\ \mathrm{amortización\ constante};D_k\ \mathrm{cuota\ constante}" punti="0,3000;1,2000;2,1000;3,0;1,2048.3743,vuoto;2,1049.1673,vuoto" titolo="Saldo en euros tras la cuota k de un préstamo de 3000 euros al 5 %. Los círculos rellenos indican el sistema de amortización de capital constante y los huecos, el de cuota constante. Los dos cuadros de amortización coinciden en k = 0 y k = 3."}

## Reembolso con fondo de amortización (método americano)

:::definizione{#americano titolo="Reembolso al vencimiento y fondo de amortización"}
En un préstamo con un solo reembolso de capital, o *préstamo de amortización única*, el prestatario paga intereses por importe de $iD_0$ al final de cada período y devuelve $D_0$ al vencimiento $n$. El principal adeudado al prestamista se mantiene en $D_0$ después de cada uno de los primeros $n-1$ pagos. Al vencimiento, el prestamista recibe tanto el interés del último período como el principal.

En el **método del fondo de amortización**, el prestatario realiza un depósito constante e independiente de $Q$ al final de cada período para reunir el capital adeudado. Sea $j\geq0$ la tasa efectiva obtenida por el fondo. Si $s_{\overline n|j}$ designa el montante de $n$ depósitos unitarios a final de período, el importe del depósito es

$$
Q=\frac{D_0}{s_{\overline n|j}},\qquad
s_{\overline n|j}=\sum_{k=1}^n(1+j)^{n-k}.
$$

El pago al prestamista y el depósito en el fondo surgen de acuerdos separados. Si los depósitos se realizan según lo programado, el fondo proporciona el reembolso total del principal al vencimiento del prestamista. El desembolso periódico del prestatario es entonces $iD_0+Q$, contando el principal transferido del fondo solo una vez.
:::

:::esempio{titolo="Interés del préstamo y rentabilidad del fondo"}
Debe reembolsarse un capital de $2100\,\mathrm{EUR}$ en dos años. El préstamo cuesta $5\%$ por año, y, por tanto, el prestamista recibe $105\,\mathrm{EUR}$ en intereses cada fin de año. El fondo gana $10\%$ al año. El primer depósito gana intereses por un año, y el segundo ingresa al fondo en la fecha en que se necesita el principal. Por consiguiente, $Q(1{,}1+1)=2100\,\mathrm{EUR}$ y cada depósito es $1000\,\mathrm{EUR}$. El desembolso del prestatario es de $1105\,\mathrm{EUR}$ por año. Después del primer pago, el fondo mantiene $1000\,\mathrm{EUR}$, mientras que el principal aún se debe al prestamista es $2100\,\mathrm{EUR}$.

::grafico{curve="t,2100+0*t,0,2;t,1000*1.1^(t-1),1,2" segmenti="1,0,1,1000;2,1100,2,2100" punti="0,0;1,1000;2,2100;2,1100,vuoto" xmin=-0.2 xmax=2.5 ymin=0 ymax=2500 nomi="t,euro" legenda="\text{Capital adeudado al prestamista};\text{Saldo del fondo}" titolo="Capital adeudado al prestamista y saldo del fondo con ingresos de $10\%$, en euros. El fondo recibe $1000$ euros en los momentos $1$ y $2$. El círculo abierto muestra su saldo de $1100$ euros inmediatamente antes del segundo depósito."}
:::

:::osservazione
Si el fondo gana cero intereses, los depósitos simplemente se suman, dando $Q=\dfrac{D_0}{n}$. Si el fondo y el préstamo tienen la misma tasa efectiva positiva $i$, el desembolso periódico $iD_0+Q$ es igual a la cuota constante de un préstamo del mismo plazo. En efecto, $s_{\overline n|i}=q^n a_{\overline n|i}$ y $i\,s_{\overline n|i}=q^n-1$, así

$$
iD_0+\frac{D_0}{s_{\overline n|i}}
=\frac{D_0q^n}{s_{\overline n|i}}
=\frac{D_0}{a_{\overline n|i}}.
$$

La igualdad se aplica al desembolso periódico del prestatario. Los saldos adeudados al prestamista siguen diferentes calendarios de pagos.
:::

## Capital pendiente del préstamo

::::teorema{#debito-residuo titolo="Métodos prospectivos y retrospectivos"}
Sea $D_0$ el capital inicial, $R_h$ las cuotas reales en los instantes $h=1,\ldots,n$, y $i$ la tasa contractual constante por período. Supongamos que el préstamo se paga en el instante $n$. Inmediatamente después de la cuota $k$ el saldo pendiente es

$$
\begin{aligned}
D_k &= \sum_{h=k+1}^n R_h q^{k-h} \\[6pt]
    &= D_0q^k-\sum_{h=1}^k R_h q^{k-h}.
\end{aligned}
$$

El **método prospectivo** descuenta solo las cuotas futuras al instante $k$. El **método retrospectivo** acumula el capital inicial y los pagos ya realizados a esa misma fecha, luego resta los pagos acumulados del principal acumulado. El método prospectivo es conveniente cuando quedan pocos pagos. El método retrospectivo es conveniente cuando se conocen el capital original y los pagos anticipados.

:::dimostrazione
En la fecha inicial el principal es igual al valor actual de todas las cuotas, y, por tanto, $D_0=\sum_{h=1}^n R_hq^{-h}$. Multiplicar por $q^k$ y separar los pagos ya realizados del resto da

$$
D_0q^k=\sum_{h=1}^k R_hq^{k-h}+\sum_{h=k+1}^n R_hq^{k-h}.
$$

Restar la primera suma da la fórmula retrospectiva. La suma restante contiene solo cuotas futuras. Cada exponente $k-h$ es negativo y descuenta su pago hasta la fecha $k$, y, por tanto, esta suma también da la fórmula prospectiva.
:::
::::

:::esempio{titolo="Dos cálculos en el mismo momento"}
Para un préstamo de $2100\,\mathrm{EUR}$ a $10\%$ reembolsado en dos cuotas de $1210\,\mathrm{EUR}$, solo queda un pago futuro que descontar inmediatamente después de la primera cuota. El método prospectivo da $\dfrac{1210}{1{,}1}=1100\,\mathrm{EUR}$. El método retrospectivo da $2100\cdot1{,}1-1210=1100\,\mathrm{EUR}$. La primera cuota se resta en el cálculo retrospectivo porque acaba de pagarse en la fecha de valoración. Para un préstamo de pago igual con $n-k$ pagos iguales restantes, se puede escribir $D_k=R a_{\overline{n-k}|i}$, donde $a_{\overline 0|i}=0$.

::grafico{curve="t,t<1.002?2100*1.1^t:(t<1.004?0/0:1100*1.1^(t-1)),0,2" segmenti="1,2310,1,1100;2,1210,2,0" punti="0,2100;1,2310,vuoto;1,1100;2,1210,vuoto;2,0" etichette="1.06,2380,2310;1.06,1000,1100;2.06,1280,1210" xmin=-0.2 xmax=2.5 ymin=0 ymax=2500 nomi="t,euro" legenda=0 titolo="Saldo de un préstamo de $2100$ euros a $10\%$ reembolsados en dos plazos de $1210$ euros. Entre fechas de pago el saldo acumula intereses a $10\%$ por año. Los círculos abiertos muestran los saldos antes del pago, $2310$ y $1210$ euros, y los círculos rellenos los saldos después del pago, $1100$ y $0$ euros."}
:::

## Amortización anticipada

:::definizione{#estinzione-anticipata titolo="Pago contractual y valor de mercado"}
En el modelo sin cargos adicionales, pagar el préstamo inmediatamente después de la cuota $k$ requiere un pago de $D_k$. Si la recompensa se produce una fracción $\theta$ de un período posterior, con $0<\theta<1$, y el contrato utiliza interpolación exponencial, la cantidad aumenta a $D_kq^\theta$. Cualquier cargo adicional especificado en el problema ingresa en las fechas que vencen.

El **valor de mercado del préstamo** es el valor de las cuotas restantes descontadas a la tasa de valoración $j$. En la misma fecha $k$ es

$$
V_k(j)=\sum_{h=k+1}^n R_h(1+j)^{k-h},\qquad j>-1.
$$

Si es $j=i$, este valor es igual a $D_k$. Si todas las cuotas restantes son positivas y al menos una permanece, el valor cae a $j$ aumentos porque cada exponente $k-h$ es negativo. Las cuotas acordadas son los flujos de caja utilizados en la valoración.
:::

:::esempio{titolo="Saldo de cancelación y precio de mercado del préstamo"}
Inmediatamente después de una cuota, el único pago restante es $1210\,\mathrm{EUR}$ debido en un año. La tasa contractual es de $10\%$, y, por tanto, el importe de pago en esa fecha es de $1100\,\mathrm{EUR}$ en ausencia de cargos. Si la tasa de valoración es $21\%$, el valor de mercado es $\dfrac{1210}{1{,}21}=1000\,\mathrm{EUR}$. Ambos cálculos utilizan el mismo pago y el factor de descuento apropiado para cada valoración. Si el pago se produce inmediatamente *antes* de la cuota actual, el pago vencido en esa fecha también debe incluirse.

::grafico{f="1210/(1+x/100)" xmin=0 xmax=32 ymin=0 ymax=1400 nomi="j,euro" punti="10,1100;21,1000" segmenti="10,0,10,1100;21,0,21,1000" etichette="11,1180,1100;22,1080,1000" legenda="V_k(j)" titolo="Valor en la fecha $k$ del pago único restante de $1210$ euros, dado por $V_k(j)=\dfrac{1210}{1+j}$. El eje horizontal muestra la tasa $j$ como un porcentaje. A la tasa contractual de $10\%$ el valor equivale al saldo pendiente de $1100$ euros. A $21\%$ cae a $1000$ euros."}
:::

## Componentes de intereses y de capital

:::definizione{#usufrutto-nuda-proprieta titolo="Valorar los dos componentes por separado"}
Para un cuadro de amortización dado, el **valor de los intereses (usufructo)** $U(j)$ es el valor inicial de las cuotas de interés al tipo efectivo de valoración $j>-1$. El **valor del capital (nuda propiedad)** $N(j)$ es el valor inicial de las cuotas de amortización al mismo tipo. Las dos componentes están dados por

$$
\begin{aligned}
U(j) &= \sum_{k=1}^n I_k(1+j)^{-k},\\[6pt]
N(j) &= \sum_{k=1}^n C_k(1+j)^{-k}.
\end{aligned}
$$

Usar la tasa contractual $i$ para determinar los componentes del programa de amortización y la tasa de valoración $j$ para valorarlos. Dado que $I_k+C_k=R_k$ en cada periodo, el valor total de las cuotas es $U(j)+N(j)$. Para $j=i$ esta suma equivale a $D_0$ por equivalencia financiera en la fecha inicial.
:::

:::esempio{titolo="Valor de la nuda propiedad de un préstamo con amortización constante"}
Para un capital de $2000\,\mathrm{EUR}$ reembolsado en dos cuotas de amortización iguales, cada porción es $1000\,\mathrm{EUR}$. Si $j=10\%$, el valor de la nuda propiedad es

$$
N(j)=\frac{1000}{1{,}1}+\frac{1000}{1{,}1^2}
=\frac{210000}{121}\,\mathrm{EUR}\approx1735{,}54\,\mathrm{EUR}.
$$

Si la tasa contractual es $5\%$, las partes de interés en las mismas fechas son $100$ y $50\,\mathrm{EUR}$. Su valor inicial en $10\%$ es aproximadamente $132{,}23\,\mathrm{EUR}$. Para valorar un calendario de amortización constante de capital con $n$ cuotas, basta con utilizar $N(j)=\dfrac{D_0}{n}a_{\overline n|j}$ para el componente de solo capital y descontar la secuencia decreciente de pagos de intereses para el componente de solo intereses.
:::

## Cambio del tipo de interés

:::definizione{#tasso-variabile titolo="Recálculo de la cuota a partir del saldo pendiente"}
Supongamos que inmediatamente después de la cuota $k$ la tasa cambia de $i$ a $j\geq0$ y el vencimiento final se mantiene igual. Si las $m=n-k$ cuotas restantes deben ser iguales, use $D_k$ como el principal de un nuevo calendario de pagos constantes en la fecha $k$. La nueva cuota y la primera cuota de interés después del cambio son

$$
R_{\mathrm{nuevo}}=\frac{D_k}{a_{\overline m|j}},
\qquad I_{k+1}=jD_k.
$$

Las tasas ya aplicadas permanecen en efecto a través de la cuota $k$. La nueva tasa se aplica a los períodos posteriores al cambio. Si el contrato requiere nuevos restablecimientos de la tasa, el saldo pendiente en cada fecha de restablecimiento es el punto de partida del siguiente cálculo.
:::

:::esempio{titolo="Cambio de tipo después de un pago"}
Un prestatario acaba de pagar la cuota actual y todavía debe $1100\,\mathrm{EUR}$. Queda un pago anual y la tasa cambia de $10\%$ a $5\%$. El interés para el último año es $55\,\mathrm{EUR}$, y, por tanto, el pago restante único es $1155\,\mathrm{EUR}$. Dado que el cambio se produce después de la cuota actual, esa cuota ya se ha tenido en cuenta al calcular el saldo de $1100\,\mathrm{EUR}$.
:::

:::osservazione
La renegociación puede incluir un pago adicional inmediato $X$ y un nuevo plazo de $m$ períodos. Si es $0\leq X<D_k$, el principal a refinanciar es $D_k-X$. El nuevo pago vencido es $\dfrac{D_k-X}{a_{\overline m|j}}$. Si la cuota es fija en su lugar y se busca el nuevo plazo, entonces para $j>0$ un plazo finito es posible solo si el pago excede $j(D_k-X)$. Este producto es el interés del primer período. Cuando el pago es igual a esa cantidad, el saldo se mantiene constante. Cuando es más pequeño, el saldo aumenta si se capitalizan los intereses no pagados.
:::

:::esempio{titolo="Una cuota sin cambios y un pago final más pequeño"}
Después de un reembolso adicional, el capital pendiente es $1000\,\mathrm{EUR}$. La tasa para los períodos restantes es $10\%$. Si el prestatario mantiene la cuota en $600\,\mathrm{EUR}$, el saldo después del primer período es $1000\cdot1{,}1-600=500\,\mathrm{EUR}$. Inmediatamente antes de la segunda cuota, el saldo acumulado es $550\,\mathrm{EUR}$, y, por tanto, un pago más pequeño en esa fecha paga el préstamo. Si el saldo acumulado aún excede la cuota regular, el calendario continuaría por otro período. Por tanto, los saldos sucesivos determinan tanto el número de cuotas completas como la cantidad de cualquier pago final más pequeño. El cálculo comienza con el saldo después del pago adicional porque el capital devuelto en esa fecha ya no acumula intereses.
:::
