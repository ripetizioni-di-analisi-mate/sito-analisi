---
titolo: "Estructura temporal de los tipos de interés, tipos a plazo y arbitraje"
sommario: "Los precios de los bonos cupón cero determinan la curva de tipos al contado, los tipos a plazo y el valor de los flujos de caja que se pueden replicar."
---

## Factores de descuento

:::definizione{#fattori-sconto titolo="El precio de un euro a pagar en el futuro"}
Tomar el tiempo cero como la fecha de valoración y mida los vencimientos en años. El **factor de descuento** $v(0,T)$ es el precio actual de un euro pagadero con certeza en el momento $T$. Por convención, $v(0,0)=1$. Si un bono cupón cero paga $N>0$ euros en el momento $T$ y su precio es $P>0$, entonces

$$
v(0,T)=\frac{P}{N}.
$$

El factor es una relación de cantidades en la misma moneda. Por tanto, puede multiplicarse por cualquier cantidad pagadera en la misma fecha, siempre que el pago sea igualmente cierto. La **estructura temporal de los tipos de interés** asigna un factor de descuento a cada fecha. Un problema puede especificar la curva en solo una cantidad finita de fechas, llamadas *nodos*.
:::

:::esempio{titolo="Precios en euros y factores de descuento por unidad"}
Un bono paga $250\,\mathrm{EUR}$ en dos años y cuesta $230$ hoy. El factor de descuento de dos años es $\dfrac{230}{250}=0{,}92$. Dos bonos idénticos pagan $500\,\mathrm{EUR}$ en la misma fecha, y, por tanto, cuestan $2\cdot230=460\,\mathrm{EUR}$. El descuento del mismo pago a dos años directamente también da $500\cdot0{,}92=460\,\mathrm{EUR}$. El número de bonos cambia con el pago prometido. El factor sigue siendo el mismo porque siempre se refiere a un euro que se recibirá en dos años.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 xmin=-0.6 xmax=3 ymin=-1.25 ymax=1.3 linee="-0.3,0 2.6,0;2.5,0.05 2.6,0 2.5,-0.05;0,-0.04 0,0.04;1,-0.04 1,0.04;2,-0.04 2,0.04" vettori="0,0,0,-0.92;2,0,2,1" etichette="0,-1.08,230;2,1.14,250;-0.12,0.12,0;1,-0.14,1;2.13,-0.14,2;2.75,0,t" titolo="Flujos de caja del comprador del bono cupón cero, en euros, con el tiempo $t$ en años. La flecha descendente indica el desembolso de $230$ hoy y la ascendente, el cobro de $250$ en el momento $2$. El cociente $\dfrac{230}{250}=0{,}92$ da el factor de descuento $v(0,2)$."}

:::

:::attenzione
Un factor de descuento positivo satisface $v(0,T)>0$. Una curva con $v(0,1)=0{,}98$ y $v(0,2)=0{,}99$ cumple esta condición aunque el factor aumenta entre los años uno y dos. La tasa a plazo implícita durante ese intervalo es negativa. Inferir una oportunidad de arbitraje del aumento requiere una suposición adicional, como la capacidad de llevar un euro desde la primera fecha hasta la segunda sin coste alguno. En un modelo que permite esta transacción, pagar $0{,}99\,\mathrm{EUR}$ hoy para recibir un euro en el segundo año costaría más que comprar un euro pagadero en el primer año y mantenerlo durante otro año.
:::

## Tipos al contado

:::definizione{#tassi-spot titolo="Tipo efectivo anual al contado"}
El **tipo al contado** $s_T$ es el tipo compuesto anual equivalente de una operación que comienza hoy y termina en el instante $T>0$. El valor actual de un euro pagadero al vencimiento es $(1+s_T)^{-T}$, por lo que

$$
v(0,T)=(1+s_T)^{-T},
\qquad s_T=v(0,T)^{-\frac{1}{T}}-1.
$$

El factor de capitalización $1+s_T$ es positivo, y, por tanto, $s_T>-1$. El subíndice $T$ identifica la fecha de pago. El exponente representa el período de tiempo durante el cual se aplica la tasa anual. La tasa al contado expresa como un porcentaje anual la misma información que el factor de descuento transmite como un precio.
:::

:::esempio{titolo="Tasa anual y rendimiento a dos años"}
Un pago de $121\,\mathrm{EUR}$ en dos años cuesta $100\,\mathrm{EUR}$. El factor de capitalización de dos años es $\dfrac{121}{100}=1{,}21$. El factor anual es la raíz cuadrada positiva de $1{,}21$, y, por tanto, es igual a $1{,}1$ y la tasa al contado es $10\%$. El rendimiento total es $21\%$ porque el capital inicial se multiplica por $1{,}1$ dos veces. Así, el segundo año también gana intereses sobre los intereses acumulados en el primer año.
:::

:::osservazione
Las tasas al contado pueden ser constantes, aumentando o disminuyendo a través de los vencimientos. Por ejemplo, si $s_1=s_2=5\%$, entonces $v(0,2)=(1{,}05)^{-2}<v(0,1)=(1{,}05)^{-1}$. Una curva plana de tasas positivas, por tanto, da factores de descuento decrecientes porque el período de descuento se hace más largo. El rendimiento al vencimiento de un bono cupón, discutido en el capítulo sobre bonos, es la tasa única que reproduce un precio dado cuando todos los flujos de caja del bono se descuentan a esa tasa. Su valor depende de los cupones y el pago de reembolso porque estas cantidades ingresan en la ecuación de precios.

::grafico{f="1.05^(-x)" xmin=0 xmax=6 ymin=0 ymax=1.2 nomi="T,v" punti="0,1,pieno;1,0.9524,pieno;2,0.907,pieno" segmenti="1,0,1,0.9524;2,0,2,0.907" legenda="v(0,T)=1{,}05^{-T}" titolo="Los factores de descuento a una tasa al contado constante de $5\%$. Los factores disminuyen con el vencimiento $T$, medido en años. Por ejemplo, $v(0,1)=\dfrac{1}{1{,}05}\approx0{,}952$ y $v(0,2)=\dfrac{1}{1{,}05^2}\approx0{,}907$."}

:::

## Tipos a plazo

::::teorema{#tassi-forward titolo="Tipo a plazo implícito"}
Dos fechas que satisfacen $0\le s<t$. Asumir factores de descuento positivos, sin costes de transacción y la capacidad de comprar o vender bonos cortos de cupón cero con valor nominal unitario que venza en cualquier fecha. El **tipo a plazo** efectivo anual $f_{s,t}$ acordado hoy para un préstamo de $s$ a $t$ cuyo valor actual es cero satisface

$$
1+f_{s,t}=\left(\frac{v(0,s)}{v(0,t)}\right)^{\frac{1}{t-s}}.
$$

La fórmula determina hoy los términos implícitos de un intercambio entre dos fechas futuras. Por ejemplo, permite una comparación entre un préstamo a un año que comienza inmediatamente y un préstamo a un año que comienza al final del año en curso.

:::dimostrazione
Usar bonos cupón cero para construir los dos flujos de caja del préstamo. El prestamista paga un euro en el momento $s$ y recibe $K$ en el momento $t$, donde $K=(1+f_{s,t})^{t-s}$. Vender un bono unitario corto hoy que madura a los $s$ años replica el desembolso futuro. Comprar $K$ bonos unitarios hoy que vencen a $t$ replica el cobro. El coste inicial total debe ser cero, y, por tanto, $Kv(0,t)-v(0,s)=0$. Dividir por $v(0,t)>0$ da $K$. Elevar este factor a la potencia $\dfrac{1}{t-s}$ lo anualiza.
:::
::::

:::esempio{titolo="Tipo implícito entre el primer año y el tercero"}
$v(0,1)=0{,}968$ y $v(0,3)=0{,}8$. El factor de capitalización entre las dos fechas es $\dfrac{0{,}968}{0{,}8}=1{,}21$. El intervalo dura dos años, y, por tanto, el factor anual es $\sqrt{1{,}21}=1{,}1$ y $f_{1,3}=10\%$. La misma relación compara los precios actuales de un euro pagadero en cada fecha. En efecto, $1{,}21\cdot0{,}8=0{,}968$, y, por tanto, el valor actual del reembolso es igual al valor actual del principal prestado.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 xmin=-0.6 xmax=4 ymin=-1.1 ymax=1.3 linee="-0.3,0 3.6,0;3.5,0.05 3.6,0 3.5,-0.05;0,-0.04 0,0.04;1,-0.04 1,0.04;2,-0.04 2,0.04;3,-0.04 3,0.04" vettori="1,0,1,-0.826;3,0,3,1" etichette="1,-0.97,100;3,1.14,121;-0.12,0.12,0;0.87,0.12,1;2,-0.14,2;2.87,-0.14,3;3.75,0,t" titolo="Los flujos de efectivo del prestamista en un préstamo a plazo de $100$ euros desde el año uno hasta el año tres, con tiempo de $t$ en años. El prestamista paga $100$ en el momento $1$ y recibe $121$ en el momento $3$. Ambas cantidades valen $96{,}8$ euros hoy porque $100\cdot0{,}968=121\cdot0{,}8$."}

:::

:::osservazione
Que la fecha intermedia satisfaga $s<u<t$. El producto de las relaciones $\dfrac{v(0,s)}{v(0,u)}$ y $\dfrac{v(0,u)}{v(0,t)}$ es $\dfrac{v(0,s)}{v(0,t)}$. Por tanto, los factores de capitalización a plazo se combinan mediante multiplicación. Para dos intervalos de un año en $5\%$ y $10\%$, el factor de dos años es $1{,}05\cdot1{,}10=1{,}155$. La tasa anual equivalente es $\sqrt{1{,}155}-1$. Los precios de hoy determinan la tasa a plazo. El tipo al contado observado en el instante $s$ puede ser diferente si los precios cambian mientras tanto.
:::

## Capitalización continua

:::definizione{#forward-continuo titolo="Tipos al contado y a plazo expresados como fuerzas de interés constantes equivalentes"}
En capitalización continua, el factor de descuento al contado es $v(0,T)=e^{-z(T)T}$, donde $z(T)$ es el **tipo al contado en capitalización continua** para $T>0$. Entre dos fechas $s<t$, se escribe el factor de capitalización como $e^{\phi_{s,t}(t-s)}$, donde $\phi_{s,t}$ es el **tipo medio a plazo en capitalización continua**. Tomando logaritmos da

$$
\begin{aligned}
z(T)&=-\frac{\log v(0,T)}{T},\\[6pt]
\phi_{s,t}&=\frac{\log v(0,s)-\log v(0,t)}{t-s}.
\end{aligned}
$$

Aquí $\log$ denota el logaritmo natural. Para convertir a una tasa anual efectiva, iguale los factores de capitalización en un año. Por tanto, una tasa compuesta continua $z$ corresponde a $e^z-1$ con la capitalización anual.
:::

:::esempio{titolo="Vencimientos con distintos tipos al contado en capitalización continua"}
Supongamos que las tasas observadas son $z(1)=2\%$ y $z(3)=4\%$. Los logaritmos de los dos factores de descuento son $-0{,}02$ y $-0{,}12$. El logaritmo del factor de capitalización desde el primer año hasta el tercer año es, por tanto, $0{,}12-0{,}02=0{,}10$. Dividir por el término de dos años da $\phi_{1,3}=5\%$. Para comprobar el cálculo, agregue los factores de capitalización de log para el primer y segundo intervalos. En efecto, $0{,}02+2\cdot0{,}05=0{,}12$.
:::

:::osservazione
Cuando $T\mapsto v(0,T)>0$ es derivable, el tipo a plazo **instantáneo** en el instante $T$ es $g(T)=-\dfrac{\mathrm d}{\mathrm dT}\log v(0,T)$. Es el límite de la tasa de transmisión compuesta continua promedio, ya que la longitud del intervalo tiende a cero. Si la derivada es continua, el teorema fundamental del cálculo da $\log v(0,s)-\log v(0,t)=\int_s^t g(u)\,\mathrm du$. La tasa media a plazo en capitalización continua es, por tanto, el promedio integral de $g$ durante el intervalo. Dado que $-\log v(0,T)=Tz(T)$, la diferenciabilidad de $z$ también da $g(T)=z(T)+Tz'(T)$.
:::

::grafico{f="2+x;2+2*x" xmin=0 xmax=4.3 ymin=0 ymax=11.2 nomi="T,tasso (%)" legenda="z(T);g(T)" punti="2,4,pieno;2,6,pieno" titolo="Tipo de interés al contado $z(T)=0{,}02+0{,}01T$ con capitalización continua y tipo a plazo instantáneo $g(T)=0{,}02+0{,}02T$, con $T$ en años y los tipos en puntos porcentuales en el eje vertical. En el segundo año los tipos son $4\%$ y $6\%$."}

## Obtención secuencial de la curva de tipos

::::teorema{#bootstrap titolo="Cálculo sucesivo de los factores de descuento"}
Supongamos que los factores $v(0,t_k)$ son conocidos para los primeros $n-1$ vencimientos. Sea $P$ el precio de un bono que paga cantidades $C_k$ en las fechas $t_k$, donde $0<t_1<\dots<t_n$ y el pago final satisface $C_n>0$. El factor que falta es

$$
v(0,t_n)=\frac{P-\sum_{k=1}^{n-1} C_kv(0,t_k)}{C_n}.
$$

La repetición de este procedimiento para una secuencia de bonos se llama **bootstrapping**. Encontrar un nuevo factor requiere una ecuación de precios en la que su coeficiente es distinto de cero. Tanto el último reembolso de capital como el cupón pagadero en esa misma fecha intervienen en $C_n$.

:::dimostrazione
El precio del bono es la suma de los valores actuales de los pagos. Restar de $P$ las contribuciones de fechas con factores conocidos. Esto deja $C_n v(0,t_n)$ porque $t_n$ es la única fecha cuyo pago aún debe valorarse. Dividir por $C_n$ determina un valor único para el factor faltante.
:::
::::

:::esempio{titolo="Construcción de la curva a partir de dos bonos"}
Un bono cupón cero a un año con un pago de reembolso de $100\,\mathrm{EUR}$ cuesta $96\,\mathrm{EUR}$, y, por tanto, $v(0,1)=0{,}96$. Un bono a dos años paga un cupón anual de $5\,\mathrm{EUR}$, paga $100\,\mathrm{EUR}$ al vencimiento y cuesta $99{,}30\,\mathrm{EUR}$. El primer cupón vale $4{,}80\,\mathrm{EUR}$ hoy. El pago final de $105\,\mathrm{EUR}$ contribuye, por tanto, con $94{,}50\,\mathrm{EUR}$ al precio, y el segundo factor de descuento es

$$
v(0,2)=\frac{99{,}30-4{,}80}{105}=0{,}9.
$$

Si ya está disponible un bono a tres años con pagos en los tres años, $0{,}96$ y $0{,}9$ determinan las dos primeras contribuciones. El factor de contribución restante determina el factor de tercer año.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 xmin=-0.6 xmax=3 ymin=-1.2 ymax=1.3 linee="-0.3,0 2.6,0;2.5,0.05 2.6,0 2.5,-0.05;0,-0.04 0,0.04;1,-0.04 1,0.04;2,-0.04 2,0.04" vettori="0,0,0,-0.946;1,0,1,0.25;2,0,2,1" etichette="0,-1.1,99.30;1,0.36,5;2,1.14,105;-0.12,0.12,0;1.07,-0.14,1;2.07,-0.14,2;2.75,0,t" titolo="Los flujos de efectivo del comprador del bono de dos años, en euros, con el tiempo $t$ en años. Su precio es $99{,}30$ hoy. Paga un cupón de $5$ en el momento $1$ y un cupón final y pago de reembolso por un total de $105$ en el momento $2$. La flecha del cupón no se dibuja a escala."}

:::

:::attenzione
Con un pago final positivo, el bootstrapping requiere que el precio del bono exceda la suma de las contribuciones de fechas con factores conocidos. Supongamos que $v(0,1)=0{,}96$ y un bono paga $10\,\mathrm{EUR}$ en un año y $100\,\mathrm{EUR}$ en dos años. Si su precio es $9\,\mathrm{EUR}$, el primer cupón vale $9{,}60\,\mathrm{EUR}$ hoy. Esto daría $v(0,2)=-0{,}006$, lo que es incompatible con un precio positivo de un euro pagadero con certeza en la segunda fecha. Un bono con dos nuevos vencimientos presenta una dificultad diferente. Una ecuación única deja dos factores desconocidos, y, por tanto, se necesita otro precio independiente o una suposición sobre la curva.
:::

## Precios a partir de la curva de tipos al contado

:::definizione{#prezzo-curva titolo="Valoración de una serie de flujos de caja ciertos"}
Sea $C_k$ el flujo de caja firmado en las fechas $t_k$. Una cantidad positiva es un cobro desde la perspectiva elegida. Si cada fecha tiene asociado un factor de descuento y los pagos se pueden replicar con los bonos cupón cero correspondientes, el **valor implícito en la curva** es

$$
P=\sum_k C_kv(0,t_k).
$$

El factor para cada fecha se aplica al importe total adeudado en esa fecha. Por tanto, dos flujos con el mismo total nominal pueden tener valores diferentes si los pagos caen en años diferentes.
:::

:::esempio{titolo="Valoración de un bono nuevo"}
Dados $v(0,1)=0{,}96$ y $v(0,2)=0{,}9$, un bono paga $8\,\mathrm{EUR}$ en el primer año y $108\,\mathrm{EUR}$ en el segundo. El precio que implica la curva es

$$
\begin{aligned}
P&=8\cdot0{,}96+108\cdot0{,}9\\[6pt]
 &=7{,}68+97{,}20=104{,}88\,\mathrm{EUR}.
\end{aligned}
$$

Mover $4\,\mathrm{EUR}$ del segundo año al primero aumenta el precio en $4(0{,}96-0{,}9)=0{,}24\,\mathrm{EUR}$. El efecto depende de la diferencia entre los factores porque el pago total no se ha modificado.
:::

:::osservazione
Un pago puede caer entre dos nodos de la curva. Bajo interpolación lineal de factores de descuento logarítmico, promediando los logaritmos en el punto medio da la media geométrica de los dos factores. Por ejemplo, entre $v(0,1)=0{,}96$ y $v(0,3)=0{,}864$, esta convención da $v(0,2)=\sqrt{0{,}96\cdot0{,}864}$. La interpolación lineal de los propios factores da la media aritmética $0{,}912$. Ambos métodos reproducen los nodos dados exactamente. El precio de un flujo de caja en una fecha intermedia requiere especificar la convención porque el valor depende del factor interpolado.
:::

:::esempio{titolo="Cupón que sitúa el precio del bono a la par"}
Un bono con valor nominal $100\,\mathrm{EUR}$ y cupón anual constante $c$ paga al final de los años uno y dos. Con $v(0,1)=0{,}96$ y $v(0,2)=0{,}9$, el pago final del principal vale $90\,\mathrm{EUR}$ hoy. Para dar un precio de $100\,\mathrm{EUR}$, los dos cupones deben contribuir $10\,\mathrm{EUR}$ en valor actual. Dado que $0{,}96c+0{,}9c=10$, el resultado es $c=\dfrac{10}{1{,}86}\approx 5{,}38\,\mathrm{EUR}$. Este es el cupón par. Dividirlo por el valor nominal da una tasa de cupón de aproximadamente $5{,}38\%$. Cada tipo al contado se obtiene por separado a partir de su factor de descuento. La primera es de aproximadamente $4{,}17\%$ y la segunda de aproximadamente $5{,}41\%$. El cupón de par resuelve una ecuación que depende de ambas fechas.

::grafico{f="5.376" xmin=0 xmax=2.7 ymin=0 ymax=7 nomi="T,tasso (%)" punti="1,4.167,pieno,s₁;2,5.409,pieno,s₂" segmenti="1,0,1,4.167;2,0,2,5.409;1,4.167,2,5.409" legenda="\text{tipo de cupón a la par}\approx5{,}38\%" titolo="Tasas al contado obtenidas de $v(0,1)=0{,}96$ y $v(0,2)=0{,}9$, en puntos porcentuales. Son $s_1\approx4{,}17\%$ y $s_2\approx5{,}41\%$. La línea horizontal es la tasa de cupón par del bono a dos años, que se encuentra entre las dos tasas al contado."}

:::

:::osservazione
Si los factores de descuento de registro se interpolan linealmente entre dos vencimientos, la tasa de transmisión compuesta continua promedio es la misma en cada subintervalo entre esos nodos. El numerador de la fórmula del tipo a plazo es la disminución de una función afín, por lo que es proporcional a la longitud del subintervalo. Esta interpolación corresponde así a una fuerza constante de interés entre nodos. Por ejemplo, si $v(0,1)=0{,}9$ y $v(0,3)=0{,}729$, el factor en el segundo año es $0{,}81$. Ambos ratios de un año son $\dfrac{10}{9}$. Comenzando con el factor de descuento para el primer año, multiplique por el factor de descuento de un año de $0{,}9$ para cada uno de los próximos dos años para obtener el factor de descuento para el tercer año.
:::

## Arbitraje

:::definizione{#arbitraggio titolo="Arbitraje con ciertos flujos de caja"}
En un modelo determinista, un **arbitraje** es una estrategia factible con coste inicial cero o negativo, flujos de caja posteriores no negativos y al menos una ganancia estrictamente positiva. Un coste inicial negativo significa que la apertura de la posición genera un cobro. La construcción de la estrategia requiere verificar cada fecha porque una suma nominal positiva de los flujos de caja futuros aún puede incluir un desembolso intermedio. Las operaciones disponibles son las que el modelo permite, incluidas las ventas cortas.
:::

:::esempio{titolo="El mismo pago de reembolso a dos precios"}
Dos instrumentos pagan $100\,\mathrm{EUR}$ en un año, sin otros flujos de caja. El primero cuesta $96\,\mathrm{EUR}$ y el segundo $97\,\mathrm{EUR}$. Si el segundo se puede vender en corto al precio indicado, la venta trae en $97\,\mathrm{EUR}$ inicialmente. Comprar el primero requiere $96$, dejando un cobro inmediato de $1\,\mathrm{EUR}$. En un año el primer instrumento paga $100\,\mathrm{EUR}$, exactamente la cantidad adeudada a la contraparte a la venta. El flujo de caja neto futuro es cero. Bajo los supuestos de mercado establecidos, los dos precios violan la **ley de un precio**.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 xmin=-0.6 xmax=2.2 ymin=-0.78 ymax=0.82 linee="-0.4,0 1.8,0;1.72,0.035 1.8,0 1.72,-0.035;0,-0.03 0,0.03;1,-0.03 1,0.03" vettori="-0.1,0,-0.1,0.582;0.1,0,0.1,-0.576;0.9,0,0.9,0.6;1.1,0,1.1,-0.6" etichette="-0.2,0.68,97;0.04,-0.68,96;0.8,0.7,100;1.04,-0.7,100;-0.22,-0.09,0;0.97,0.09,1;1.9,0,t" titolo="Flujos de caja de la estrategia en euros, con el tiempo $t$ en años. En el momento $0$ la venta en corto genera $97$ y la compra cuesta $96$. En el momento $1$ el cobro de $100$ coincide con la deuda de $100$, por lo que solo queda el cobro inicial de $1$ euros."}

:::

:::attenzione
La estrategia asume que tanto la venta como la compra se pueden ejecutar a los precios establecidos. Con un spread de bid-ask, el bono de mayor precio podría venderse por $95\,\mathrm{EUR}$, mientras que el bono de menor precio cuesta $96\,\mathrm{EUR}$ para comprar. En ese caso, la operación requiere un desembolso de $1\,\mathrm{EUR}$ y los flujos de caja se cancelan al vencimiento. Por tanto, el arbitraje descrito requiere que los ingresos netos reales de venta excedan el coste de compra real después de las comisiones.
:::

## Réplica

::::teorema{#replicazione titolo="Valoración de un flujo de caja replicable"}
Sea $b$ el vector de flujo de caja de un bono. Sea $A$ la matriz cuyas columnas contienen los flujos de caja de instrumentos negociables en las mismas fechas. Si las posiciones con signo $x_j$ son factibles y el vector $x$ satisface $Ax=b$, la cartera **replica** el bono. Si no hay arbitraje y el bono en sí puede ser comprado o vendido en corto, su precio es $\sum_j x_jP_j$, donde $P_j$ son los precios de los instrumentos.

:::dimostrazione
El bono y la cartera producen el mismo flujo de caja en cada fecha. Si uno cuesta menos que el otro, uno podría comprar el más barato y vender el más caro. Sus flujos de caja futuros se cancelarían, y la diferencia de precio generaría un cobro hoy. La ausencia de arbitraje requiere, por tanto, costes iniciales iguales.
:::
::::

:::esempio{titolo="Réplica mediante un bono con cupón"}
Un bono a un año $A$ paga $100\,\mathrm{EUR}$ en el primer año y cuesta $96\,\mathrm{EUR}$. El bono a dos años $B$ paga $10\,\mathrm{EUR}$ en el primer año y $110\,\mathrm{EUR}$ en el segundo año y cuesta $108{,}60\,\mathrm{EUR}$. El objetivo es replicar un flujo de caja de $60\,\mathrm{EUR}$ en el primer año y $110\,\mathrm{EUR}$ en el segundo. El segundo pago requiere una unidad de $B$. El primer pago de $B$ cubre $10\,\mathrm{EUR}$, y, por tanto, la posición en $A$ debe proporcionar los $50\,\mathrm{EUR}$ restantes. Las propiedades y su coste son

$$
\begin{aligned}
x_B&=\frac{110}{110}=1,\\[6pt]
x_A&=\frac{60-10x_B}{100}=0{,}5,\\[6pt]
P&=0{,}5\cdot96+108{,}60=156{,}60\,\mathrm{EUR}.
\end{aligned}
$$

Si el objetivo fuera recibir solo $110\,\mathrm{EUR}$ en el segundo año, el cupón del año uno tendría que ser compensado vendiendo $0{,}1$ unidades de $A$ cortas. Una posición negativa representa esa posición. De hecho, el flujo de caja del año uno es $10-0{,}1\cdot100=0$.

::grafico{assi=0 uguale=1 unicolore=1 legenda=0 xmin=-0.6 xmax=3 ymin=-1.2 ymax=1.3 linee="-0.3,0 2.6,0;2.5,0.05 2.6,0 2.5,-0.05;0,-0.04 0,0.04;1,-0.04 1,0.04;2,-0.04 2,0.04" vettori="0,0,0,-1;0.9,0,0.9,0.5;1.1,0,1.1,0.2;2,0,2,1" etichette="0,-1.12,156.60;0.62,0.62,50 de A;1.1,0.32,10 de B;2,1.14,110 de B;-0.12,0.12,0;1,-0.14,1;2.07,-0.14,2;2.75,0,t" titolo="Cartera de réplica, en euros, con tiempo $t$ en años. Su coste hoy es de $156{,}60$. En el momento $1$ media unidad de $A$ paga $50$ y la unidad de $B$ paga $10$, para un total de $60$. En el momento $2$ la unidad de $B$ paga $110$. Las flechas no están dibujadas a escala."}

:::


:::osservazione
Cuando dos carteras diferentes replican los mismos flujos de caja, el sistema $Ax=b$ puede tener más de una solución. En un mercado libre de arbitraje, cada solución tiene el mismo coste. Del opuesto, comprar la cartera más barata y vender la otra generaría un cobro inicial con cero flujos de caja futuros. Por ejemplo, si dos instrumentos pagan $100$ y $50\,\mathrm{EUR}$ respectivamente en la misma fecha, una unidad del primero y dos del segundo producen el mismo pago de reembolso. Por tanto, un precio de $96\,\mathrm{EUR}$ para el primero requiere un precio de $48\,\mathrm{EUR}$ para el segundo, siempre que la moneda y la certeza del pago sean las mismas.
:::
