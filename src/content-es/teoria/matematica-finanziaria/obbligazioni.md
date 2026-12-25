---
titolo: "Bonos, precios y rendimientos"
sommario: "Valoración de bonos con y sin cupón, rentabilidad al vencimiento, cupón corrido, precio ex cupón y rentabilidad obtenida durante el período de tenencia."
---

## Bonos cupón cero

:::definizione{#zero-coupon titolo="Precio y rendimiento de un bono cupón cero"}
El precio de un bono es la cantidad que el comprador paga en la fecha de liquidación. El contrato especifica los importes que el titular tiene derecho a recibir y sus fechas de pago. Un **bono cupón cero**, abreviado ZCB, hace un solo pago futuro. Sea $M>0$ su valor de reembolso, pagadero en $T>0$ años. En el interés compuesto, un rendimiento anual efectivo $y>-1$ corresponde a un precio $P$ dado por

$$
P=\frac{M}{(1+y)^T}.
$$

El factor $(1+y)^T$ acumula una cantidad desde hoy hasta el vencimiento. Dividiendo por ese factor descuenta el pago de reembolso a la fecha de compra. Si el precio es conocido y $P>0$, la misma ecuación puede ser resuelta para $y$.

$$
1+y=\left(\frac{M}{P}\right)^{\frac{1}{T}},
\qquad
y=\left(\frac{M}{P}\right)^{\frac{1}{T}}-1.
$$

La relación $\dfrac{M}{P}$ es el factor de crecimiento a lo largo del plazo. Elevarlo a la potencia $\dfrac{1}{T}$ expresa el mismo crecimiento sobre una base anual. Cuando $T$ es fraccional, se aplica la convención exponencial.
:::

:::esempio{titolo="Rentabilidad anual y rentabilidad total"}
Un bono cupón cero comprado por $800\,\mathrm{EUR}$ paga $968\,\mathrm{EUR}$ después de dos años. La relación $\dfrac{968}{800}$ es igual a $1{,}21$, y, por tanto, el retorno total es $21\%$. El factor anual es $\sqrt{1{,}21}=1{,}1$, dando un rendimiento anual efectivo de $10\%$. Combinando $800\,\mathrm{EUR}$ durante dos años a $10\%$ verifica el resultado.

::grafico{assi=0 unicolore=1 legenda=0 xmin=-0.5 xmax=3.25 ymin=-1.2 ymax=1.25 linee="-0.3,0 2.55,0;0,-0.035 0,0.035;1,-0.035 1,0.035;2,-0.035 2,0.035" vettori="0,0,0,-0.826;2,0,2,1.0" etichette="-0.08,-0.976,800;1.92,1.09,968;0.04,0.07,0;1.04,-0.15,1;2.04,-0.15,2;2.6,-0.03,t (años)" titolo="Flujos de efectivo del bono cupón cero. El comprador paga 800 euros hoy y recibe 968 euros en dos años. Las flechas hacia arriba indican cobros y las flechas hacia abajo indican gastos. Los importes están en euros."}

:::

:::osservazione
El valor nominal $N$ es la base contractual para la presentación de cupones y cotizaciones de precios. El valor de reembolso $M$ es el principal realmente pagado en los flujos de caja. Si un bono con valor nominal $1000\,\mathrm{EUR}$ se canjea a $102\%$ de valor nominal, entonces $M=1020\,\mathrm{EUR}$. Si se cotiza a $96$ por $100$ de valor nominal, su precio es $960\,\mathrm{EUR}$. La fórmula de rendimiento utiliza $1020$ y $960$, y, por tanto, el resultado también representa la prima de reembolso.
:::

:::attenzione
Un bono cupón cero puede tener un rendimiento negativo. Si cuesta $1050\,\mathrm{EUR}$ y paga $1000\,\mathrm{EUR}$ en un año, su rendimiento es $\dfrac{1000}{1050}-1=-\dfrac{1}{21}$. El signo depende de cómo se compara el desembolso inicial con la cantidad recibida al vencimiento.
:::

## Bonos con cupón

:::definizione{titolo="Cupón, valor nominal y pago de reembolso"}
Un **cupón** es un pago periódico especificado en el contrato. Para un bono de tasa fija con un cupón por año, el importe es $C=Nr_c$, donde $N$ es el valor nominal y $r_c$ la tasa anual de cupones. Al vencimiento, el tenedor recibe tanto el cupón final como el pago del principal $M$. Por ejemplo, con el valor nominal $2000\,\mathrm{EUR}$, una tasa de cupón anual de $3\%$ y un pago de reembolso de $2040\,\mathrm{EUR}$, la entrada final de efectivo es $60+2040=2100\,\mathrm{EUR}$.
:::

::::teorema{#prezzo-obbligazione titolo="El precio como valor actual de los pagos"}
Sea $n\geq1$ el número de cupones restantes, cada uno de la cantidad $C\geq0$. La liquidación se produce inmediatamente después de la fecha de un cupón, y el próximo cupón vence en un período. El bono devuelve $M>0$ junto con el último cupón. Con un rendimiento efectivo por periodo de $i>-1$, series $q=1+i$ y $v=q^{-1}$. El precio es

$$
P(i)=C a_{\overline n|i}+Mv^n,
\qquad
a_{\overline n|i}=\sum_{k=1}^{n}v^k.
$$

El primer término valora el flujo de cupones. El segundo valora únicamente el reembolso del capital.

:::dimostrazione
La equivalencia financiera en la fecha de liquidación da $\sum_{k=1}^{n-1} Cv^k+(C+M)v^n$. Dividir el cobro final en sus dos componentes da $C\sum_{k=1}^{n}v^k+Mv^n$. Si es $i\ne0$, la suma geométrica produce $a_{\overline n|i}=\dfrac{1-v^n}{i}$. Si $i=0$, cada factor de descuento $v^k$ es igual a uno, y, por tanto, $a_{\overline n|0}=n$.
:::
::::

:::esempio{titolo="Dos fechas de pago y un reembolso final"}
Un bono paga $55\,\mathrm{EUR}$ en un año y $1155\,\mathrm{EUR}$ en dos años, de los cuales $1100\,\mathrm{EUR}$ es el reembolso principal. Con un rendimiento anual efectivo de $10\%$, el primer cupón tiene un valor actual de $50\,\mathrm{EUR}$. La entrada de efectivo final vale $\dfrac{1155}{1{,}21}=\dfrac{10500}{11}\,\mathrm{EUR}$ hoy. El precio es, por tanto, de $\dfrac{11050}{11}\,\mathrm{EUR}$, o aproximadamente $1004{,}55\,\mathrm{EUR}$. Los exponentes difieren porque los pagos llegan con un año de diferencia.
:::

:::osservazione
Si los cupones difieren en cantidad, cada flujo de caja se descuenta de su propia fecha de pago. Por ejemplo, los cupones de $30$ y $45\,\mathrm{EUR}$ con un pago de reembolso de $1000\,\mathrm{EUR}$ junto con el segundo cupón dan $P=30v+1045v^2$. La fórmula de renta constante se aplica a cuotas iguales. Cuando se utiliza una tasa de interés al contado separada para cada vencimiento, cada flujo de caja tiene su propio factor de descuento, como en el capítulo sobre la estructura temporal de las tasas de interés.
:::

## Rentabilidad al vencimiento

:::definizione{#rendimento-scadenza titolo="Rendimiento efectivo al vencimiento"}
La **rentabilidad efectiva al vencimiento** es la tasa interna de rentabilidad de la operación de comprar un bono y recibir sus flujos de caja contractuales hasta el reembolso. Se llama comúnmente rendimiento al vencimiento, o *Rentabilidad al vencimiento*. Sea $P_{\mathrm{obs}}>0$ el precio pagado en el momento de la liquidación y $F_k>0$ los importes recibidos en las fechas de pago restantes $t_k>0$, todos medidos en la misma unidad de tiempo. El rendimiento $i$ por unidad de tiempo satisface

$$
P_{\mathrm{obs}}=\sum_{k=1}^{n}\frac{F_k}{(1+i)^{t_k}}.
$$

Los insumos son el precio de compra, los importes de pago y sus fechas. Si la liquidación cae entre las fechas de cupón, el precio incluye el cupón corrido y cada vez se mide a partir de la liquidación.
:::

::::teorema{titolo="Existencia y unicidad de la rentabilidad al vencimiento"}
Para un precio positivo y una secuencia finita de ingresos futuros positivos, la ecuación Rentabilidad al vencimiento tiene exactamente una solución $i>-1$. Por tanto, un intervalo en el que el precio teórico disminuye desde un valor superior al precio observado hasta otro inferior contiene exactamente la rentabilidad buscada.

:::dimostrazione
Cada término $F_k(1+i)^{-t_k}$ es continuo y estrictamente decreciente para $i>-1$ porque $F_k>0$ y $t_k>0$. La suma tiene las mismas propiedades. Como $i$ tiende a $-1$ desde la derecha, cada término tiende a $+\infty$. Como $i$ tiende a $+\infty$, cada término tiende a cero. El teorema del valor intermedio garantiza la existencia de cada precio positivo, y la monotonía estricta garantiza la unicidad.
:::
::::

:::esempio{titolo="Hallar el rendimiento por ensayos sucesivos"}
Un bono cuesta $900\,\mathrm{EUR}$ y paga $60\,\mathrm{EUR}$ en un año y $1060\,\mathrm{EUR}$ en dos años. Con un rendimiento anual de $10\%$, el precio teórico es de aproximadamente $930{,}58\,\mathrm{EUR}$. En $15\%$ es aproximadamente $853{,}69\,\mathrm{EUR}$. El precio observado se encuentra entre estos valores, y, por tanto, el Rentabilidad al vencimiento se encuentra entre $10\%$ y $15\%$. La bisección evalúa el precio teórico en el punto medio. Si supera el precio observado, conservar la mitad con mayores rendimientos. Si cae por debajo del precio observado, conservar la mitad con rendimientos más bajos. Multiplicar la ecuación $900=\dfrac{60}{q}+\dfrac{1060}{q^2}$ por $q^2$, con $q=1+i$, da $900q^2-60q-1060=0$. Su raíz positiva es $q=\dfrac{1+\sqrt{1061}}{30}$, y, por tanto, el Rentabilidad al vencimiento es aproximadamente $11{,}91\%$.

::grafico{f="60/(1+x/100)+1060/(1+x/100)^2;900" xmin=0 xmax=20 ymin=760 ymax=1160 nomi="i,P" legenda="P(i);P_{\mathrm{obs}}=900" punti="10,930.58,vuoto;15,853.69,vuoto;11.91,900,pieno" segmenti="11.91,760,11.91,900" etichette="12.3,785,i ≈ 11.91" titolo="Precio teórico en euros en función del rendimiento anual expresado en porcentaje. La intersección con la recta del precio observado determina el rendimiento al vencimiento. Los círculos huecos indican las pruebas al 10 % y al 15 %."}

:::

:::attenzione
El **rendimiento actual** de un bono con cupón anual $C$ es la relación $\dfrac{C}{P_{\mathrm{obs}}}$. Mide los ingresos de un año de cupones en relación con el precio. Para un bono que cuesta $800\,\mathrm{EUR}$ y paga un cupón de $40\,\mathrm{EUR}$ y un importe de reembolso de $840\,\mathrm{EUR}$ en un año, el rendimiento actual es $5\%$. El Rentabilidad al vencimiento es $\dfrac{880}{800}-1=10\%$ porque también incluye la ganancia de capital de $800$ a $840\,\mathrm{EUR}$.
:::

## Cupones pagados más de una vez al año

:::definizione{#cedole-infrannuali titolo="Período del cupón y rendimiento equivalente"}
Sea $m$ el número de cupones iguales por año, $N$ el valor nominal y $r_c$ la tasa nominal anual de cupones. Cada cupón es $C=\dfrac{Nr_c}{m}$. Descontarlo al rendimiento efectivo $i$ durante un período del cupón. Si se da el rendimiento anual efectivo $y>-1$, el rendimiento por período se deriva de la equivalencia

$$
(1+i)^m=1+y,
\qquad
i=(1+y)^{\frac{1}{m}}-1.
$$

Si el rendimiento nominal anual cotizado es convertible $m$ veces por año y se denota por $j^{(m)}$, su definición da $i=\dfrac{j^{(m)}}{m}$. En la fórmula de precios, el cupón y el rendimiento se refieren al mismo período, y el exponente cuenta los períodos restantes hasta el pago.
:::

:::esempio{titolo="Valoración con dos cupones semestrales"}
Un bono con valor nominal $1000\,\mathrm{EUR}$ paga cupones semestrales a una tasa nominal anual de $6\%$ y canjea a la par en un año. El rendimiento anual efectivo es de $10{,}25\%$, y la liquidación se produce inmediatamente después de un pago de cupón. Cada cupón es $\dfrac{1000\cdot0{,}06}{2}=30\,\mathrm{EUR}$. Dado que $1{,}1025=1{,}05^2$, el rendimiento semestral es $5\%$. El precio es por tanto

$$
\begin{aligned}
P&=\frac{30}{1{,}05}+\frac{1030}{1{,}05^2}\\[6pt]
 &\approx962{,}81\,\mathrm{EUR}.
\end{aligned}
$$

::grafico{assi=0 unicolore=1 legenda=0 xmin=-0.5 xmax=3.25 ymin=-1.2 ymax=1.25 linee="-0.3,0 2.55,0;0,-0.035 0,0.035;1,-0.035 1,0.035;2,-0.035 2,0.035" vettori="0,0,0,-0.935;1,0,1,0.2;2,0,2,1.0" etichette="-0.16,-1.085,962.81;0.947,0.29,30;1.893,1.09,1030;0.04,0.07,0;1.04,-0.15,1;2.04,-0.15,2;2.6,-0.03,t (semestres)" titolo="Flujos de efectivo del bono cupón semestral, valorado en 5 % por semestre. Las flechas hacia arriba muestran los cobros y las flechas hacia abajo muestran los desembolsos. Los importes están en euros. Las longitudes de las flechas no están a escala."}

:::

:::osservazione
Un rendimiento semestral del $5\%$ se puede expresar como un rendimiento nominal anual del $10\%$ con capitalización semestral o como un rendimiento efectivo anual del $10{,}25\%$. La aplicación de las definiciones respectivas da el mismo factor de medio año, $1{,}05$. La tasa nominal de cupón del bono todavía determina la cantidad de cada cupón. Con tres años restantes y liquidación al comienzo del período, quedan seis pagos semestrales. Durante un período de duración irregular, las cantidades y los intervalos de tiempo siguen la convención especificada en el problema.
:::

## Precios sin cupón corrido y con cupón corrido

:::definizione{#corso-secco titolo="Precio de liquidación y cupón corrido"}
Un comprador con derecho al siguiente cupón paga el **precio completo** $P_{\mathrm{tq}}$, también llamado *precio con cupón corrido*. La cotización de mercado puede indicar el **precio sin cupón corrido** $P_{\mathrm{s}}$, llamado *precio ex cupón*. Bajo la convención de acumulación lineal, para un cupón $C$ y una fracción $\alpha$ transcurrida del período de cupón, el cupón corrido $A$ es

$$
A=\alpha C,
\qquad
P_{\mathrm{tq}}=P_{\mathrm{s}}+A.
$$

Si el problema especifica los días reales en el período de cupón, $\alpha$ es la relación de los días desde el cupón anterior a la liquidación a los días en todo el período de cupón. Ambos utilizan la misma convención. Restar la porción del cupón acumulado bajo esa convención del total da el precio ex cupón.
:::

:::esempio{titolo="De la cotización por cada cien unidades de nominal al importe de liquidación"}
Un bono con valor nominal $2000\,\mathrm{EUR}$ tiene una cotización limpia de $98{,}5$ por $100$ de valor nominal. El siguiente cupón es $40\,\mathrm{EUR}$. En un recuento de días reales, $45$ de los $180$ días en el período han transcurrido en el momento de la liquidación. El precio ex cupón en euros es de $98{,}5\cdot20=1970\,\mathrm{EUR}$, y el cupón corrido es de $40\cdot\dfrac{45}{180}=10\,\mathrm{EUR}$. El comprador paga $1980\,\mathrm{EUR}$. En el cálculo de la rentabilidad al vencimiento, este es el desembolso inicial que se compara con los cobros pendientes.
:::

:::osservazione
Entre dos cupones, el valor actual depende del tiempo que *falta* para el siguiente pago. Si el mismo día se utiliza para la acumulación y el descuento, el siguiente flujo de caja está a $1-\alpha$ períodos de distancia. Para cupones regulares, $t_k=k-\alpha$ para el pago restante número $k$. Por tanto, el precio teórico con cupón corrido es $q^{\alpha}\sum_{k=1}^{n}F_kv^k$. Equivalentemente, acumula el valor inmediatamente después del cupón anterior durante $\alpha$ períodos, porque el bono no realiza pagos en ese intervalo. Restar el cupón corrido, calculados por la regla lineal, luego da el precio ex cupón.
:::

:::esempio{titolo="Precios con y sin cupón corrido durante un período de cupón"}
Un bono con valor nominal $1000\,\mathrm{EUR}$ paga un cupón anual de $50\,\mathrm{EUR}$ y tiene tres cupones restantes inmediatamente después de un pago de cupón. Con un rendimiento anual efectivo de $4\%$, su precio en esa fecha es

$$
P_0=50\,a_{\overline 3|0{,}04}+\frac{1000}{1{,}04^3}\approx1027{,}75\,\mathrm{EUR}.
$$

Hasta el próximo cupón, el bono no hace pagos. Después de una fracción $\alpha$ del período, el precio con cupón corrido es por tanto, $P_{\mathrm{tq}}(\alpha)=1027{,}75\cdot1{,}04^{\alpha}$ y el precio ex cupón es $P_{\mathrm{s}}(\alpha)=P_{\mathrm{tq}}(\alpha)-50\alpha$. En el punto medio son $P_{\mathrm{tq}}\approx1048{,}10\,\mathrm{EUR}$ y $P_{\mathrm{s}}\approx1023{,}10\,\mathrm{EUR}$, respectivamente. Inmediatamente antes del pago del cupón, el precio con cupón corrido es de aproximadamente $1068{,}86\,\mathrm{EUR}$, que comprende el cupón de $50\,\mathrm{EUR}$ y el precio $1018{,}86\,\mathrm{EUR}$ del bono con dos cupones restantes. Inmediatamente después del pago, el precio con cupón corrido cae a $1018{,}86\,\mathrm{EUR}$, que también es el precio ex cupón al final del período. Así, en la fecha del cupón, el precio con cupón corrido cae por la cantidad del cupón, mientras que el precio ex cupón varía continuamente.

::grafico{curve="t,1027.7509*1.04^t,0,1;t,1027.7509*1.04^t-50*t,0,1" xmin=0 xmax=1.15 ymin=1000 ymax=1100 nomi="α,euro" legenda="P_{\mathrm{tq}}(\alpha);P_{\mathrm{s}}(\alpha)" punti="0,1027.75,pieno;1,1068.86,vuoto;1,1018.86,pieno" titolo="Precio con cupón corrido y precio ex cupón durante el período anterior al próximo pago de un bono con cupón de 50 euros, tres cupones pendientes y rendimiento anual del 4 %."}
:::

:::attenzione
En una fecha de cupón, se debe especificar la propiedad del cupón vencido. Si la liquidación se produce inmediatamente después del pago, el vendedor ya ha recibido ese cupón. El comprador paga un precio con cupón corrido igual al precio ex cupón y recibe los cupones posteriores. Por ejemplo, si el único pago restante es $1050\,\mathrm{EUR}$ en un año, el precio en $5\%$ es $1000\,\mathrm{EUR}$. También asignar los $50\,\mathrm{EUR}$ que acaba de pagar al comprador elevaría el precio a $1050\,\mathrm{EUR}$.
:::

## Relación entre precio y rentabilidad

::::teorema{#tassi-prezzi titolo="Precios sobre la par, a la par y bajo la par"}
Sea $N>0$ tanto el valor nominal como el de reembolso, $C\geq0$ el cupón constante, $n\geq1$ el número de cupones pendientes y $i>-1$ el rendimiento de cada período del cupón. Valorar el bono justo después del pago de un cupón, cuando falta un período para el siguiente. Entonces

$$
P-N=(C-iN)a_{\overline n|i}.
$$

El factor $a_{\overline n|i}$ es positivo. Por tanto, el bono cotiza sobre la par si su tasa de cupón por período $\dfrac{C}{N}$ excede de $i$, a la par si las tasas son iguales, y bajo la par si su tasa de cupón es menor.

:::dimostrazione
El ajuste $v=(1+i)^{-1}$ da $iv^k=v^{k-1}-v^k$ por cada $k\geq1$. La suma da $ia_{\overline n|i}=1-v^n$, una identidad que también se mantiene para $i=0$. Sustituir $Nv^n=N-Nia_{\overline n|i}$ en la expresión de precios. Factorizar el factor de renta da la fórmula.
:::
::::

:::esempio{titolo="Prima de precio y prima de reembolso"}
Un bono con valor nominal $1000\,\mathrm{EUR}$ paga $60\,\mathrm{EUR}$ en un año y se canjea a la par en la misma fecha. Con un rendimiento de $5\%$, su precio supera el valor nominal en $(60-50)\dfrac{1}{1{,}05}$, aproximadamente $9{,}52\,\mathrm{EUR}$. Si el pago del rescate aumentara a $1021\,\mathrm{EUR}$, el precio aumentaría en el valor actual del $21\,\mathrm{EUR}$ adicional, que es $20\,\mathrm{EUR}$.
:::

:::osservazione
Para un importe de rescate $M$ diferente del valor nominal, la misma identidad da $P-M=(C-iM)a_{\overline n|i}$. La comparación con $M$ depende, por tanto, de $\dfrac{C}{M}$, mientras que una comparación con $N$ también debe tener en cuenta $M-N$. Por ejemplo, con $N=1000$, $M=1050$, $C=20$, una fecha de pago y $i=5\%$, el precio $\dfrac{1070}{1{,}05}$ está por encima del valor nominal y por debajo del valor de reembolso.
:::

:::esempio{titolo="Convergencia del precio hacia la par"}
Dos bonos con valor nominal y amortización de $1000\,\mathrm{EUR}$ tienen diez cupones anuales restantes. El primero paga $60\,\mathrm{EUR}$ por cupón y el segundo $40\,\mathrm{EUR}$. Ambos se valoran en un rendimiento constante de $5\%$. Después de $k$ pagos de cupones, quedan $10-k$ cupones, y, por tanto, la relación entre el precio y el valor nominal da $P=1000\pm10\,a_{\overline{10-k}|0{,}05}$, con el signo más para el primer bono. Los precios de hoy son aproximadamente $1077{,}22$ y $922{,}78\,\mathrm{EUR}$. Después de cinco años $a_{\overline 5|0{,}05}\approx4{,}3295$, y, por tanto, los precios respectivos son aproximadamente $1043{,}29$ y $956{,}71\,\mathrm{EUR}$. El factor de renta disminuye a medida que el número de cupones restantes disminuye. En consecuencia, la prima y el descuento se reducen después de cada pago hasta que solo el importe de reembolso de $1000\,\mathrm{EUR}$ permanece en vencimiento.

::grafico{curve="t,1000+10*(1-1.05^(t-10))/0.05,0,10;t,1000-10*(1-1.05^(t-10))/0.05,0,10" xmin=0 xmax=10.8 ymin=900 ymax=1100 nomi="t,P" legenda="\text{cupón }60;\text{cupón }40" punti="0,1077.22,pieno;0,922.78,pieno;10,1000,pieno" asintoti="y=1000" titolo="Precios en euros inmediatamente después del pago de cada cupón con un rendimiento constante del 5 %, una vez transcurridos t años de los diez que dura el bono. Las curvas unen los valores calculados en las fechas de pago de los cupones t = 0, 1, …, 10."}
:::

:::esempio{titolo="La curva de precios para los flujos de caja fijos"}
Un bono con valor nominal $1000\,\mathrm{EUR}$ paga $50\,\mathrm{EUR}$ al final del primer año y $1050\,\mathrm{EUR}$ al final del segundo año. Su rendimiento anual efectivo es de $i$. A los $5\%$ el bono cotiza a la par. Debido a que ambos flujos de caja son positivos, cualquier aumento en $i$ reduce el valor actual de cada uno. La sensibilidad de los precios a estos cambios se discute en el capítulo sobre duración y convexidad.

::grafico{f="50/(1+x/100)+1050/(1+x/100)^2" xmin=0 xmax=13 ymin=850 ymax=1150 nomi="i,P" punti="5,1000,pieno" etichette="5.8,1015,A la par" legenda="P(i)" titolo="Precio en euros frente a rendimiento anual como porcentaje de un bono con dos años restantes"}

:::

## Rentabilidad durante el período de tenencia

:::definizione{#rendimento-periodo titolo="Rentabilidad obtenida durante el período de tenencia"}
El rendimiento obtenido mide lo que una inversión ganó entre la compra y una fecha de finalización elegida. Sea $P_0>0$ el precio de compra sucio, $P_H$ el precio de venta sucio en el instante $H$, y $W_H$ el valor en el instante $H$ de los cupones recibidos durante el período de tenencia. Si el bono se vende inmediatamente después de un pago de cupón, ese cupón se incluye en $W_H$ y el precio de venta cubre solo los pagos posteriores. El retorno total es

$$
h=\frac{P_H+W_H-P_0}{P_0}.
$$

Si $H$ se mide en años y $P_H+W_H>0$, el rendimiento efectivo anual equivalente es $(1+h)^{\frac{1}{H}}-1$. Si el bono se mantiene para el reembolso, use el principal devuelto en lugar del precio de venta. En ambos casos, cada cobro de efectivo ingresa al cálculo final exactamente una vez.
:::

:::esempio{titolo="Precio de venta y rentabilidad a un año"}
Un bono se compra por $980\,\mathrm{EUR}$ y se vende por $970\,\mathrm{EUR}$ un año después, inmediatamente después de recibir un cupón de $50\,\mathrm{EUR}$. Al final del año el titular ha recibido $1020\,\mathrm{EUR}$. La ganancia sobre el precio de compra es de $40\,\mathrm{EUR}$, y, por tanto, la rentabilidad es de $\dfrac{40}{980}=\dfrac{2}{49}$, aproximadamente $4{,}08\%$. El cupón compensa la caída del precio y deja una ganancia neta.
:::

:::osservazione
Si se recibe un cupón antes de la fecha de finalización, su contribución a la riqueza terminal depende de la reinversión. A una tasa de reinversión anual efectiva $r>-1$, un cupón $C_k$ recibido en el memento $t_k$ contribuye $C_k(1+r)^{H-t_k}$. La cantidad de cupones en efectivo es $r=0$. Si el bono se mantiene hasta el canje y todos los cupones intermedios se reinvierten en el Rentabilidad al vencimiento, el rendimiento anual equivalente es igual al Rentabilidad al vencimiento. De hecho, multiplicar ambos miembros de la ecuación de precios por el factor de capitalización hasta el vencimiento da precisamente la riqueza terminal.
:::

:::esempio{titolo="Riqueza terminal con reinversión"}
Un bono cuesta $1000\,\mathrm{EUR}$, paga dos cupones anuales de $50\,\mathrm{EUR}$ y devuelve $1000\,\mathrm{EUR}$ en el segundo año. Su Rentabilidad al vencimiento es $5\%$. Si el primer cupón se reinvierte a $2\%$, vale $51\,\mathrm{EUR}$ en el segundo año. La riqueza terminal es $51+50+1000=1101\,\mathrm{EUR}$. El rendimiento anual realizado es $\sqrt{1{,}101}-1$, por debajo de $5\%$ porque $1{,}101<1{,}05^2$.

::grafico{assi=0 unicolore=1 legenda=0 xmin=-0.5 xmax=3.25 ymin=-1.2 ymax=1.25 linee="-0.3,0 2.55,0;0,-0.035 0,0.035;1,-0.035 1,0.035;2,-0.035 2,0.035" vettori="0,0,0,-0.952;1,0,1,0.2;2,0,2,1.0" segmenti="1,0.2,2,0.2" etichette="-0.107,-1.102,1000;0.947,0.29,50;1.893,1.09,1050;0.04,0.07,0;1.04,-0.15,1;2.04,-0.15,2;2.6,-0.03,t (años);1.3,0.26,51 en t = 2" titolo="El bono cuesta 1,000 euros y paga 50 euros en el primer año y 1,050 euros en el segundo año. Reinvertido al 2 %, el primer cupón vale 51 euros en el segundo año. Las flechas hacia arriba muestran los cobros y las flechas hacia abajo muestran los gastos. Las cantidades están en euros. Las longitudes de las flechas no están a escala."}

:::

## Carteras de bonos

:::definizione{#portafoglio-titoli titolo="Valor agregado y flujos de caja"}
Sea $x_j$ el número de unidades mantenidas del bono $j$ y $P_j$ el precio unitario, todos en la misma fecha. El valor de la **cartera** es $\sum_j x_jP_j$. El flujo de caja agregado en cada fecha futura es $\sum_j x_j F_j(t)$, donde $F_j(t)$ es el pago por unidad por bono $j$ en esa fecha. El valor de mercado asciende a las posiciones valoradas en una fecha común, mientras que el flujo de caja agregado asciende a los cobros con vencimiento en la misma fecha. Esta distinción da tanto la cantidad invertida como el calendario de pagos, por separado.
:::

:::esempio{titolo="De las ponderaciones de valor de mercado a las tenencias"}
Una inversión de $4500\,\mathrm{EUR}$ se asigna a dos bonos cupón cero, $40\%$ al primero y $60\%$ al segundo. El primero cuesta $90\,\mathrm{EUR}$ unidades y devuelve $100\,\mathrm{EUR}$ en un año. El segundo cuesta $75\,\mathrm{EUR}$ y devuelve $100\,\mathrm{EUR}$ en dos años. Las posiciones son $\dfrac{1800}{90}=20$ unidades de la primera unión y $\dfrac{2700}{75}=36$ de la segunda. La cartera paga $2000\,\mathrm{EUR}$ en el primer año y $3600\,\mathrm{EUR}$ en el segundo. Las acciones de los cobros de efectivo difieren de las ponderaciones del valor de mercado porque los dos bonos tienen precios unitarios diferentes.

::grafico{assi=0 unicolore=1 legenda=0 xmin=-0.5 xmax=3.25 ymin=-1.2 ymax=1.25 linee="-0.3,0 2.55,0;0,-0.035 0,0.035;1,-0.035 1,0.035;2,-0.035 2,0.035" vettori="0,0,0,-1.0;1,0,1,0.444;2,0,2,0.8" etichette="-0.107,-1.15,4500;0.893,0.534,2000;1.893,0.89,3600;0.04,0.07,0;1.04,-0.15,1;2.04,-0.15,2;2.6,-0.03,t (años)" titolo="Flujos de caja agregados de la cartera con 20 unidades de un bono de cupón cero y 36 de otro. Las flechas hacia arriba muestran los cobros y las flechas hacia abajo muestran los desembolsos. Los importes están en euros."}

:::

:::osservazione
Si $h_j$ es el rendimiento realizado sobre el bono $j$ en el mismo horizonte y bajo la misma regla de reinversión de cupones, el rendimiento realizado sobre una cartera sin transacciones intermedias es $\sum_j w_j h_j$. Su peso inicial $w_j=\dfrac{x_j P_j}{\sum_k x_kP_k}$ es la parte del capital invertido en el bono $j$. De hecho, el bono aporta $x_jP_jh_j$ euros al cambio de riqueza. Dividiendo la suma de estos cambios por el valor inicial se obtiene el promedio ponderado.
:::

:::attenzione
La cartera Rentabilidad al vencimiento se calcula utilizando el precio total y el calendario de cobros de efectivo agregados. Por ejemplo, supongamos que dos bonos cupón cero cuestan $100\,\mathrm{EUR}$ cada uno. Uno paga $100\,\mathrm{EUR}$ después de un año y el otro $144\,\mathrm{EUR}$ después de dos años. Sus Rentabilidad al vencimiento individuales son $0\%$ y $20\%$, con una media aritmética de $10\%$. A ese ritmo, su valor actual agregado es $\dfrac{100}{1{,}1}+\dfrac{144}{1{,}21}\approx209{,}92\,\mathrm{EUR}$, por encima del precio total de $200\,\mathrm{EUR}$. Dado que el valor actual disminuye a medida que aumenta la tasa, la cartera Rentabilidad al vencimiento supera los $10\%$.
:::
