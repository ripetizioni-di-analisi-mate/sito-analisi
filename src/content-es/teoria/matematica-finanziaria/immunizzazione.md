---
titolo: "Inmunización y gestión del riesgo de tipos de interés"
sommario: "Uso del valor actual, la duración y la convexidad para cubrir obligaciones futuras y medir el efecto de una variación de los tipos de interés."
---

## Activos y pasivos

:::definizione{#valore-netto titolo="Valores actuales y excedentes"}
Una cartera destinada a financiar obligaciones futuras incluye **activos**, que generan cobros, y **pasivos**, que requieren pagos. Valorar ambos conjuntos de flujos de caja en la misma fecha y bajo la misma convención de descuento. En el modelo de este capítulo, los importes son ciertos y los vencimientos, medidos en años a partir de la fecha de valoración, son fijos. El factor de descuento para la fecha $t$ es $e^{-\delta t}$, donde $\delta$ es la fuerza anual de interés, común a todos los vencimientos.

Si $a_k>0$ es un cobro en el instante $t_k$ y $\ell_j>0$ un pago en el instante $u_j$, los valores actuales son
$$
\begin{aligned}
A(\delta)&=\sum_k a_k e^{-\delta t_k},\\[6pt]
L(\delta)&=\sum_j \ell_j e^{-\delta u_j}.
\end{aligned}
$$

El **excedente** es $S(\delta)=A(\delta)-L(\delta)$. Un excedente positivo significa que los activos exceden el valor actual de los pasivos en la fuerza de interés dada. Si $\delta_0$ es la fuerza de interés de referencia y $S(\delta_0)=0$, la cartera cubre exactamente el valor actual de las obligaciones en esa fuerza. La evaluación de $S$ a una fuerza de interés diferente muestra qué tan bien se mantiene la cobertura cuando cambian las tasas.
:::

:::esempio{titolo="Valores iguales en una fecha común"}
Una pasivo requiere un pago de $1210\,\mathrm{EUR}$ en el momento $2$. La fuerza de interés anual es $\delta_0=\log(1{,}1)$, y, por tanto, la tasa efectiva anual es $10\%$. El valor actual es $1210(1{,}1)^{-2}=1000\,\mathrm{EUR}$. Un bono que paga $1100\,\mathrm{EUR}$ en el momento $1$ también vale $1000\,\mathrm{EUR}$. La cobertura es exacta a los $\delta_0$ años, y el cobro precede al pago de la deuda. Para cumplir con la obligación en el momento $2$, los ingresos netos del bono deben reinvertirse durante un año.

::grafico{assi=0 uguale=1 xmin=-0.4 xmax=3.6 ymin=-1.65 ymax=1.5 linee="-0.2,0 3.3,0" vettori="1,0,1,1.1;2,0,2,-1.21" unicolore=1 punti="0,0,pieno" etichette="1,1.3,1100;2,-1.45,1210;0,-0.22,0;1,-0.22,1;2,0.22,2;3.3,-0.22,t" legenda=0 titolo="Un cobro de $1100$ euros en el momento $1$ (flecha hacia arriba) y un pago de $1210$ euros en el momento $2$ (flecha hacia abajo). A una tasa efectiva anual de $10\%$, ambos valen $1000$ euros en el momento $0$."}
:::

:::osservazione
La **fuerza de interés** $\delta$ y el **tipo efectivo anual** $i$ cumplen $1+i=e^\delta$. Si cambia $\delta$, el nuevo factor de descuento para el vencimiento $t$ es el factor antiguo multiplicado por $e^{-ht}$, donde $h$ es el cambio en la fuerza de interés. Si $i$ cambia, use la relación $\left(\dfrac{1+i_0}{1+i_0+\Delta i}\right)^t$, donde $i_0$ es la tasa inicial y $\Delta i$ su cambio. Las dos relaciones coinciden cuando $\Delta i=(1+i_0)(e^h-1)$. La elección del parámetro determina el significado de la derivada y la unidad utilizada para medir el choque.
:::

## Ajuste de duraciones

::::teorema{#duration-matching titolo="Inmunización del excedente frente a variaciones de primer orden"}
Considerar los flujos de caja positivos y ciertos a ambos lados del saldo. En una fuerza común de interés $\delta$, la **duración de Macaulay** es el promedio de los tiempos de pago ponderados por los valores actuales. Para los activos,
$$
D_A(\delta)=\frac{\sum_k t_k a_k e^{-\delta t_k}}{A(\delta)}.
$$
La duración del pasivo $D_L$ se calcula utilizando las fechas $u_j$ y las cantidades $\ell_j$. Con respecto a la fuerza de interés, los derivados del valor actual satisfacen
$$
S'(\delta)=-A(\delta)D_A(\delta)+L(\delta)D_L(\delta).
$$
Si es $A(\delta_0)=L(\delta_0)>0$, entonces $S'(\delta_0)=0$ si y solo si $D_A(\delta_0)=D_L(\delta_0)$. Las dos igualdades fijan el excedente inicial y eliminan el término lineal en su expansión.

:::dimostrazione
La tasa cambia en conjunto en todos los vencimientos, y, por tanto, cada término en la suma se puede diferenciar con respecto a la misma variable. La derivada de $a_k e^{-\delta t_k}$ es $-t_k a_k e^{-\delta t_k}$. Sumar y factorizar $A$ da $A'=-AD_A$. De manera similar, $L'=-LD_L$, que da la expresión para $S'$. Si los dos valores actuales coinciden, entonces $S'=L(D_L-D_A)$. Dado que $L>0$, este producto es cero precisamente cuando las duraciones coinciden.
:::
::::

:::esempio{titolo="Valores iniciales iguales y sensibilidades diferentes"}
En la fuerza inicial de interés, un activo vale $1000\,\mathrm{EUR}$ y tiene una duración de un año. Un pasivo de igual valor tiene una duración de dos años. La derivada del excedente con respecto a la fuerza de interés es
$$
-1000\cdot1+1000\cdot2=1000.
$$
Para un aumento de la fuerza de interés de $0{,}001\,\mathrm{año}^{-1}$, el término lineal es $1\,\mathrm{EUR}$. Ambas partes caen en valor. En primer lugar, el pasivo cae más porque los flujos de caja que determinan su valor están más lejos en el futuro.

::grafico{f="1000*exp(-x);1000*exp(-2*x)" xmin=-0.32 xmax=0.32 ymin=0 ymax=2000 nomi="h,euro" punti="0,1000,pieno" legenda="A=1000e^{-h};L=1000e^{-2h}" titolo="Los valores presentes después de un cambio $h$ en la fuerza de interés. A $h=0$ ambas curvas tienen un valor $1000$ euros, con pendientes $-1000$ para el activo y $-2000$ para el pasivo."}
:::

:::osservazione
Si el parámetro común es la tasa efectiva $i>-1$, el valor $A(i)$ se calcula usando los factores $(1+i)^{-t_k}$. Diferenciación $A'(i)=-A(i)D_A(i)(1+i)^{-1}$. La **duración modificada** con respecto a $i$ es la relación $\dfrac{D_A(i)}{1+i}$. La comparación de derivados requiere duraciones calculadas a la misma tasa común. Si $i$ es un tipo semestral, los vencimientos se miden en semestrales y el derivado se toma con respecto al tipo semestral.
:::

## Una cartera de dos bonos cupón cero

::::teorema{#portafoglio-due-titoli titolo="Cantidades para invertir en los dos bonos"}
Un **bono cupón cero** realiza un pago único al vencimiento, y, por tanto, su duración es igual a su tiempo hasta el vencimiento. Sean $T_1<T_2$ los vencimientos de los dos bonos disponibles y $X_1,X_2$ las cantidades invertidas hoy. El objetivo es cubrir un pasivo con valor actual $L_0>0$ y duración $D_L$ en la fuerza inicial de interés. Las condiciones de valor y duración dan al sistema
$$
\begin{cases}
X_1+X_2=L_0,\\
T_1X_1+T_2X_2=D_LL_0.
\end{cases}
$$
El sistema tiene una solución única. $w_r=\dfrac{X_r}{L_0}$ por $r=1,2$ da
$$
w_1=\frac{T_2-D_L}{T_2-T_1},\qquad
w_2=\frac{D_L-T_1}{T_2-T_1}.
$$
Ambos pesos no son negativos precisamente cuando $T_1\leq D_L\leq T_2$. Si la duración del pasivo es igual a cualquiera de los extremos, todo el capital se invierte en el bono que vence en ese extremo.

:::dimostrazione
Multiplicar la primera ecuación por $T_1$ y resta el resultado de la segunda. Esto da $(T_2-T_1)X_2=(D_L-T_1)L_0$. Dado que $T_2-T_1>0$, el valor de $X_2$ es único, y también lo es $X_1=L_0-X_2$. Dividir por $L_0$ da los pesos. Sus signos dependen de los numeradores porque ambos denominadores son positivos.
:::
::::

:::esempio{titolo="De las cantidades invertidas a los pagos de reembolso"}
El pasivo tiene un valor actual de $1200\,\mathrm{EUR}$ años y una duración de $3$ años. Los bonos disponibles vencen en $2$ y $6$ años. El peso del bono más largo es $\dfrac{3-2}{6-2}=\dfrac14$. Las cantidades invertidas son, por tanto, $900\,\mathrm{EUR}$ y $300\,\mathrm{EUR}$. Si la tasa efectiva anual es $10\%$, el pago de reembolso del primer bono es $900(1{,}1)^2=1089\,\mathrm{EUR}$. El pago de reembolso del segundo bono es $300(1{,}1)^6\,\mathrm{EUR}$. Descontar cada pago durante su propio plazo recupera las cantidades invertidas. Las ecuaciones de duración usan estas cantidades porque son valores en una fecha común.
:::

:::osservazione
Con $T_1=2$, $T_2=6$ y $D_L=7$, la solución es $w_1=-\dfrac14$ y $w_2=\dfrac54$. Esta solución algebraica requiere una posición corta en el bono más corto y la inversión de los ingresos netos en el bono más largo. Su viabilidad depende de los oficios permitidos. Si solo se permiten compras, una duración de siete años se encuentra fuera del rango alcanzable con estos dos bonos.

::grafico{f="(6-x)/4;(x-2)/4" xmin=0 xmax=8.4 ymin=-0.6 ymax=1.75 nomi="D,w" segmenti="2,-0.5,2,1.5;6,-0.5,6,1.5" punti="3,0.75,pieno;3,0.25,pieno;7,-0.25,vuoto;7,1.25,vuoto" legenda="w_1=\dfrac{6-D_L}{4};w_2=\dfrac{D_L-2}{4}" titolo="Pesos de los bonos que vencen en $2$ y $6$ en función de la duración del pasivo $D_L$, representada en el eje horizontal. Ambos pesos son no negativos entre las dos rectas discontinuas. Los puntos rellenos corresponden a $D_L=3$ y los huecos a $D_L=7$."}
:::

## Convexidad y dispersión de fechas de pago

:::definizione{#convexity-matching titolo="Sensibilidad de segundo orden"}
La **convexidad** con respecto a la fuerza de interés $\delta$ es la segunda derivada del valor dividido por el valor en sí. Para los activos, diferenciar los flujos de caja descontados por segunda vez da
$$
C_A(\delta)=\frac{A''(\delta)}{A(\delta)}
           =\frac{\sum_k t_k^2a_ke^{-\delta t_k}}{A(\delta)}.
$$
Esta es la media ponderada de los tiempos al cuadrado para el pago y se mide en años al cuadrado. La relación $C_L(\delta)=\dfrac{L''(\delta)}{L(\delta)}$ se calcula de la misma manera. La igualdad de los valores actuales en la fuerza inicial de interés da
$$
S''(\delta_0)=L_0(C_A(\delta_0)-C_L(\delta_0)).
$$
El efecto de segundo orden depende, por tanto, de la **diferencia en convexidad** entre activos y pasivos, multiplicado por su valor actual común.
:::

:::esempio{titolo="Carteras con el mismo vencimiento promedio"}
Un pasivo pagadero en su totalidad en el momento $3$ tiene un valor actual de $1000\,\mathrm{EUR}$. Una cartera invierte $500\,\mathrm{EUR}$ en el tiempo cero en cada uno de los dos bonos cupón cero que vencen en los instantes $1$ y $5$. La duración del activo es de $\dfrac{1+5}{2}=3$ años. Las convexidades son
$$
C_A=\frac{1^2+5^2}{2}=13\,\mathrm{años}^2,\qquad
C_L=3^2=9\,\mathrm{años}^2.
$$
La segunda derivada del excedente con respecto a la fuerza de interés es $1000(13-9)=4000$. El pasivo tiene solo una fecha de pago, y, por tanto, la variación de sus tiempos de pago es cero. Para los activos, la varianza es $13-3^2=4\,\mathrm{años}^2$. En general, la convexidad es igual a la varianza más el cuadrado de duración. Con duraciones iguales, comparar convexidades equivale, por tanto, a comparar la dispersión de las fechas de pago.

::grafico{assi=0 uguale=1 xmin=-0.4 xmax=6.6 ymin=-2.5 ymax=1.5 linee="-0.2,0 6.3,0" vettori="1,0,1,1;5,0,5,1;3,0,3,-2" unicolore=1 punti="0,0,pieno" etichette="1,1.25,500;5,1.25,500;3,-2.25,1000;0,-0.22,0;1,-0.22,1;3,0.22,3;5,-0.22,5;6.3,-0.22,t" legenda=0 titolo="Valores actuales en el momento $0$, en euros. Los cobros del activo se producen en $1$ y $5$ (flechas ascendentes), y el pago del pasivo, en $3$ (flecha descendente). El plazo medio es $3$ en ambos casos."}
:::

:::osservazione
Cuando se diferencia con respecto a $i$ en lugar de $\delta$, la segunda derivada del factor $(1+i)^{-t}$ es $t(t+1)(1+i)^{-t-2}$. Por tanto, la convexidad con respecto a $i$ es $\dfrac{C+D}{(1+i)^2}$, donde $C$ y $D$ se calculan con pesos del valor actual a la misma tasa. Si los valores y las duraciones de los activos y pasivos coinciden, la diferencia en sus convexidades con respecto a $i$ tiene el mismo signo que la diferencia con respecto a $\delta$. El término adicional lineal en $D$ se cancela en la diferencia.
:::

## Condiciones de Redington

::::teorema{#redington titolo="Un mínimo local del excedente"}
Sea $S$ dos veces continuamente diferenciable en una proximidad de la fuerza de referencia de interés $\delta_0$. Si las siguientes condiciones se cumplen simultáneamente,
$$
\begin{cases}
S(\delta_0)=0,\\
S'(\delta_0)=0,\\
S''(\delta_0)>0,
\end{cases}
$$
Entonces $\delta_0$ es un mínimo local estricto de $S$. Así, hay un intervalo alrededor de $\delta_0$ en el que el excedente es positivo para cada desplazamiento paralelo distinto de cero en la fuerza de interés. A partir de los flujos de caja, compruebe el valor inicial, luego la duración y luego la convexidad. Con valores y duraciones coincidentes, la condición estricta es equivalente a $C_A>C_L$.

:::dimostrazione
Desarrollar el excedente en una serie de Taylor alrededor de $\delta_0$ para identificar el primer término que puede determinar su signo. Si el $h$ es el cambio en la fuerza de interés, entonces
$$
S(\delta_0+h)=\frac12 S''(\delta_0)h^2+o(h^2).
$$
El resto dividido por $h^2$ tiende a cero. Dado que $S''(\delta_0)>0$, hay una vecindad en la que el valor absoluto del resto es menor que $\dfrac14 S''(\delta_0)h^2$. En el caso de $h\ne0$ en ese entorno, se deduce que $S(\delta_0+h)>0$.
:::
::::

:::esempio{titolo="Excedente ante dos perturbaciones de signo contrario"}
Consideremos nuevamente la cartera con valores actuales de $500\,\mathrm{EUR}$ en los instantes $1$ y $5$ y un pasivo con valor actual $1000\,\mathrm{EUR}$ pagadero en el instante $3$. Para un desplazamiento $h$ desde la fuerza de interés inicial, cada valor actual se multiplica por la relación del nuevo factor de descuento con respecto al antiguo. Por tanto
$$
S(\delta_0+h)=500e^{-h}+500e^{-5h}-1000e^{-3h}.
$$
El término cuadrático es $2000h^2$. Un desplazamiento de $0{,}01\,\mathrm{año}^{-1}$ en cualquier dirección da una estimación de $0{,}20\,\mathrm{EUR}$. En este caso, factorizar $500e^{-3h}$ y usar la desigualdad $e^{2h}+e^{-2h}\geq2$ da el signo exacto. La positividad por cada $h\ne0$ sigue el patrón particular de flujos de caja.
:::

::grafico{f="500*exp(-x)+500*exp(-5*x)-1000*exp(-3*x);2000*x^2" xmin=-0.12 xmax=0.12 ymin=-6 ymax=49 nomi="h,euro" etichette="-0.111,-4.2,−0.1;0.093,-4.2,0.1" segmenti="-0.1,-0.7,-0.1,0.7;0.1,-0.7,0.1,0.7" legenda="S(\delta_0+h);2000h^2" punti="0,0,pieno" titolo="Excedente exacto y su aproximación cuadrática para un desplazamiento paralelo en la fuerza de interés"}

:::attenzione
Si las convexidades son iguales, el signo aún necesita ser determinado. En la fuerza de interés inicial, supongamos que los activos tienen valores actuales de $3$ euros para un pago en el momento $1$ y $1$ euros para un pago en el momento $3$. Los pasivos tienen valores actuales de $1$ euros para un pago en el momento $0$ y $3$ euros para un pago en el momento $2$. Ambos totales son $4$ euros, ambas sumas de tiempo de pago ponderadas por valor son $6$, y ambas sumas correspondientes de tiempos al cuadrado son $12$. Sin embargo, el excedente es $(e^{-h}-1)^3$ y cambia de signo cuando cruza $h=0$. Una vez que los dos primeros derivados desaparecen, queda un término cúbico.

::grafico{f="(exp(-x)-1)^3" xmin=-0.65 xmax=0.65 ymin=-0.2 ymax=0.65 nomi="h,euro" punti="0,0,pieno" segmenti="-0.5,-0.02,-0.5,0.02;0.5,-0.02,0.5,0.02;-0.02,0.5,0.02,0.5" etichette="-0.5,-0.06,−0.5;0.5,0.05,0.5;-0.08,0.5,0.5" legenda="S(\delta_0+h)=(e^{-h}-1)^3" titolo="Excedente con valores coincidentes, duraciones y convexidades. Es positivo para $h<0$ y negativo para $h>0$, y tiene un punto de inflexión con una tangente horizontal en $h=0$."}
:::

## Precio y reinversión en el horizonte de inversión

::::teorema{#rischio-reinvestimento titolo="Sensibilidad del valor en la fecha objetivo"}
Sea $c_k>0$ el importe de una cartera de ciertos flujos de caja pagaderos en los momentos $t_k$. Consideremos un horizonte $H$ y supongamos que el choque ocurre inmediatamente, mueve la fuerza de interés al nivel plano $\delta$, y la deja allí para todos los descuentos y reinversiones. El valor en la fecha objetivo es
$$
W_H(\delta)=\sum_k c_ke^{\delta(H-t_k)}.
$$
Los flujos de caja recibidos antes de $H$ se reinvierten en el horizonte, y los flujos de caja posteriores se valoran en $H$. Un flujo de caja que ocurre exactamente en el instante $H$ entra en su cantidad nominal. Si $D$ es la duración de los flujos de caja en la fecha inicial, entonces $W_H'=(H-D)W_H$. En la fuerza inicial de interés, la sensibilidad de primer orden es cero precisamente cuando $D=H$.

:::dimostrazione
Para un pago antes de $H$, el exponente $\delta(H-t_k)$ representa acumulación. Para un pago posterior representa descuento. Factorizar $e^{\delta H}$ de la suma da $W_H=e^{\delta H}V$, donde $V$ es el valor actual de los flujos de caja. Diferenciar el producto y usar $V'=-VD$ da $W_H'=e^{\delta H}(HV-VD)=(H-D)W_H$. Dado que $W_H>0$, el signo depende de $H-D$.
:::
::::

:::esempio{titolo="Dos flujos de caja en lados opuestos del horizonte"}
Con una fuerza inicial de interés de cero, una cartera paga $400\,\mathrm{EUR}$ en un año y $400\,\mathrm{EUR}$ en tres años. Para $H=2$, su valor de horizonte es $W_2(\delta)=400e^\delta+400e^{-\delta}$. El primer término aumenta con la fuerza de interés porque describe la reinversión del primer pago. El segundo disminuye porque en el instante $2$ se descuenta el pago del instante $3$. En la fuerza inicial de interés, las dos contribuciones a la derivada son $400$ y $-400$, y, por tanto, la sensibilidad de primer orden desaparece.

::grafico{f="400*exp(x);400*exp(-x);400*exp(x)+400*exp(-x)" xmin=-0.55 xmax=0.55 ymin=0 ymax=1000 nomi="δ,euro" punti="0,800,pieno" segmenti="-0.5,-20,-0.5,20;0.5,-20,0.5,20" etichette="-0.5,-55,−0.5;0.5,-55,0.5" legenda="400e^{\delta};400e^{-\delta};W_2(\delta)" titolo="Valor en el momento $2$ de los dos pagos de reembolso en función de la fuerza de interés $\delta$. El valor acumulado del primer pago aumenta, el valor del segundo disminuye y su suma $W_2$ alcanza su mínimo de $800$ euros a $\delta=0$."}
:::

:::osservazione
El valor de horizonte describe los ingresos netos de una estrategia que puede reinvertir los cobros y vender los bonos restantes a precios basados en la misma curva plana. Si las tasas de reinversión reales varían a lo largo del camino, también deben especificarse. Una cantidad disponible a los $H$ años no se ve afectada por la fuerza de interés utilizada para mover los flujos de caja entre diferentes fechas.
:::

## Reequilibrio en una nueva fecha de valoración

:::definizione{#riequilibrio titolo="Valores actualizados y vencimientos restantes"}
Revalorizar la cartera en una fecha $s>0$. Los pagos ya liquidados se retiran del cálculo. Los cobros anteriores cuentan en la medida en que todavía están en posesión, por ejemplo, como efectivo en el instante $s$. Descuento en pagos futuros en las fechas originales $t_k>s$ utilizando los vencimientos restantes $t_k-s$ y la curva observada en $s$. El **reequilibrio** cambia las explotaciones para alcanzar los valores y sensibilidades objetivo en la nueva fecha. En la práctica, primero actualiza los valores de las posiciones actuales, luego determina los nuevos objetivos y las diferencias para comprar o vender.
:::

:::esempio{titolo="Calcular el coste del reequilibrio"}
En el momento $1$, las obligaciones pendientes de cobertura tienen un valor actual de $840\,\mathrm{EUR}$ y una duración de $3$ años. Los bonos disponibles tienen $1$ y $5$ años restantes. La duración de coincidencia requiere pesos iguales, y, por tanto, el objetivo es $420\,\mathrm{EUR}$ en cada bono. Las posiciones existentes valen $350\,\mathrm{EUR}$ y $460\,\mathrm{EUR}$. Compre $70\,\mathrm{EUR}$ de los bonos más cortos y venda $40\,\mathrm{EUR}$ de los más largos. Sin efectivo u otros ingresos netos disponibles, la diferencia de $30\,\mathrm{EUR}$ es el nuevo capital requerido. Las operaciones pueden redistribuir la duración, mientras que cambiar el total invertido requiere una transferencia de fondos.
:::

:::osservazione
Supongamos que la fuerza de interés permanece constante entre dos valoraciones, no se vencen los pagos y las posiciones no cambian. Cada valor actual restante es el valor anterior multiplicado por $e^{\delta s}$. Las ponderaciones se mantienen iguales y todas las duraciones caen en $s$ años. En estas condiciones se conserva la coincidencia en valores y duraciones. Después de un pago o un cambio en la curva, las ponderaciones deben ser recalculadas a partir de las posiciones actualizadas. El tiempo hasta el vencimiento del pasivo también se mide a partir de la nueva fecha para que la comparación utilice un origen de tiempo común.
:::

## Casamiento de flujos de caja y perturbaciones de la curva de tipos

:::definizione{#limiti-immunizzazione titolo="Casamiento de flujos de caja por fecha de pago"}
El **casamiento de flujos de caja** consiste en que los cobros de la cartera en cada fecha coincidan con los pagos que vencen en ella. Si los flujos de caja son ciertos y ambas partes usan los mismos factores de descuento, los términos excedentes cancelan fecha por fecha para cualquier curva. Matching también proporciona el efectivo requerido en las fechas de pago contractuales. Para una sola obligación en este modelo, un bono cupón cero con el mismo importe de reembolso y vencimiento da una coincidencia exacta.
:::

:::esempio{titolo="Variación limitada a un vencimiento"}
En la fuerza de referencia de interés, supongamos que cada pago de cartera en los momentos $1$ y $5$ tiene un valor de tiempo cero de $500\,\mathrm{EUR}$. El pasivo se debe a tiempo $3$ y vale $1000\,\mathrm{EUR}$ en la misma fecha de valoración. Si el factor de descuento de un año cae en $2\%$ en términos relativos, mientras que los otros factores permanecen iguales, el primer cobro se convierte en $490\,\mathrm{EUR}$. El nuevo excedente es $490+500-1000=-10\,\mathrm{EUR}$. El cambio afecta solo a una vencimiento, y, por tanto, el cálculo nodo por nodo aborda un choque diferente de los cambios paralelos cubiertos por el resultado de Redington.
:::

:::osservazione
Una forma de describir los desplazamientos no paralelos consiste en especificar una fuerza de interés al contado $\delta_t$ distinta para cada vencimiento $t$. El valor actual del flujo de caja neto $N_t$ en el instante $t$ es $N_te^{-\delta_t t}$. Si solo cambia $\delta_t$, la derivada del excedente con respecto a esa fuerza de interés es $-tN_te^{-\delta_t t}$. Si $N_t=0$ en cada fecha, todas estas sensibilidades son cero. En la coincidencia de duración sola, la suma de las sensibilidades para un cambio común puede ser cero incluso cuando los vencimientos individuales tienen sensibilidades distintas de cero.
:::

:::attenzione
El alcance de la cobertura depende de los flujos de caja y de cómo se supone que cambian las tasas. La positividad local del excedente se aplica a choques suficientemente pequeños. Para un choque finito específico, determine el signo descontando los flujos de caja con la curva desplazada real. Una cartera de bonos con pagos de reembolso inciertos también requiere suposiciones sobre los flujos de caja porque los cálculos de duración y convexidad utilizados aquí asumen pagos fijos.
:::
