---
titolo: "Duración, convexidad y sensibilidad del precio"
sommario: "Cálculo de la duración de Macaulay y estimación de las variaciones del precio de los bonos y del valor de las carteras cuando cambia la rentabilidad."
---

## Plazo de cobro ponderado por el valor actual

:::definizione{#duration-macaulay titolo="Duración de Macaulay"}
Considerar un bono con ciertos pagos $C_k>0$ veces $t_k\geq 0$, medido en años a partir de la fecha de valoración. Sea $y>-1$ el rendimiento anual efectivo utilizado para descontar todos los flujos de caja. El descuento de un año es de $v=(1+y)^{-1}$. El valor actual del pago $k$ es $A_k=C_kv^{t_k}$, y el precio es $P(y)=\sum_k A_k$. La **duración de Macaulay**, denotada por $D$, es el tiempo promedio de pago, ponderado por la parte del precio de cada pago.

$$
\begin{aligned}
w_k&=\frac{A_k}{P(y)},\\[6pt]
D(y)&=\sum_k t_kw_k=\frac{\sum_k t_k C_kv^{t_k}}{P(y)}.
\end{aligned}
$$

Las ponderaciones son positivas y suman uno, y, por tanto, la duración se mide en años y se encuentra entre la primera y la última fecha de pago. Un pago que representa una gran parte del precio también tiene un peso sustancial en el tiempo promedio de pago. Las ponderaciones se basan en los valores actuales porque todos los importes deben expresarse a partir de la fecha de valoración.
:::

:::esempio{titolo="Desde el calendario de pagos hasta la duración"}
Un bono paga $55\,\mathrm{EUR}$ en un año y $121\,\mathrm{EUR}$ en dos años. Con un rendimiento anual efectivo de $10\%$, los valores actuales son

$$
A_1=\frac{55}{1{,}1}=50\,\mathrm{EUR},
\qquad
A_2=\frac{121}{1{,}1^2}=100\,\mathrm{EUR}.
$$

El precio es $150\,\mathrm{EUR}$, y, por tanto, las dos acciones del precio son $\dfrac13$ y $\dfrac23$. La duración es $1\cdot\dfrac13+2\cdot\dfrac23=\dfrac53\,\mathrm{años}$. El bono vence en dos años. Su tiempo promedio ponderado de pago es inferior a dos años porque el primer pago también contribuye al precio.

::grafico{xmin=0 xmax=2.6 ymin=0 ymax=150 nomi="t,euro" vettori="1,0,1,55,55;2,0,2,121,121" unicolore=1 punti="1,50,pieno,50;2,100,pieno,100;1.6667,0,pieno,D" legenda=0 titolo="Las flechas muestran las cantidades pagadas en los momentos $1$ y $2$. Los puntos rellenos muestran sus valores actuales en $10\%$. El punto $D$ en el eje de tiempo marca la duración, $\dfrac{5}{3}\,\mathrm{años}$."}
:::

:::osservazione
Dos bonos con las mismas fechas de pago pueden tener diferentes duraciones. Para las fechas $1$ y $2$ con valores actuales respectivos de $100$ y $100\,\mathrm{EUR}$, la duración es $1{,}5\,\mathrm{años}$. Si el primer valor actual cae en $40\,\mathrm{EUR}$ y el segundo sube en la misma cantidad, el precio se mantiene en $200\,\mathrm{EUR}$ y la duración aumenta a $1{,}7\,\mathrm{años}$. A un precio fijo, aumentar el peso del pago posterior aumenta el promedio.
:::

:::osservazione
Los pesos cambian a medida que cambia el rendimiento. Si se deben dos flujos de caja en $t_1<t_2$, la relación entre el valor actual del pago posterior y el del pago anterior es $\dfrac{C_2}{C_1}(1+y)^{-(t_2-t_1)}$. A medida que aumenta $y$, la relación disminuye debido a $t_2-t_1>0$. El pago posterior representa una parte más pequeña del precio, y, por tanto, la duración de Macaulay cae. Con un solo flujo de caja, su peso es siempre uno, y la duración sigue siendo igual al tiempo hasta el vencimiento.

::grafico{f="(55/(1+x/100)+242/(1+x/100)^2)/(55/(1+x/100)+121/(1+x/100)^2)" xmin=0 xmax=100 ymin=0 ymax=2.5 nomi="y,D" asintoti="y=1;y=2" punti="10,1.6667,pieno" legenda="D(y)" titolo="Duración de un bono que paga $55\,\mathrm{EUR}$ en el momento $1$ y $121\,\mathrm{EUR}$ en el momento $2$, con el rendimiento $y$ en puntos porcentuales. La curva disminuye y se mantiene entre la primera y la última fecha de pago. En $10\%$, la duración es $\dfrac{5}{3}$."}
:::

:::osservazione
El cálculo de dos flujos de caja se extiende a cualquier número finito de pagos positivos. Diferenciar el numerador y denominador del peso $w_k=\dfrac{A_k}{P(y)}$ usando la regla del cociente. Dado que $A'_k=-t_k \dfrac{A_k}{1+y}$ y $P'=-\dfrac{D P}{1+y}$, esto da

$$
w'_k=\frac{D-t_k}{1+y}w_k.
$$

Un pago debido antes de la duración gana peso a medida que aumenta el rendimiento. Un pago después de la duración pierde peso. Por tanto, la derivada del tiempo de pago promedio ponderado es

$$
\begin{aligned}
D'(y)&=\frac{D^2-\sum_k w_k t_k^2}{1+y}\\[6pt]
&=-\frac{\sum_k w_k(t_k-D)^2}{1+y}.
\end{aligned}
$$

La suma en el numerador mide la dispersión de los tiempos de pago alrededor de la duración. Es cero si todos los pagos caen en la misma fecha, y positivo si al menos dos fechas difieren. Por tanto, la duración es estrictamente decreciente en el rendimiento de cualquier flujo de flujos de caja con más de una fecha de pago distinta. Este resultado se refiere al promedio ponderado con todos los pesos recalculados con el mismo rendimiento.
:::

## Duración modificada

::::teorema{#duration-modificata titolo="Derivada del precio y duración modificada"}
Suponer que los flujos de caja son fijos y positivos, los vencimientos se expresan en años y al menos un pago es en el futuro. El precio $P(y)$ es diferenciable para $y>-1$. La **duración modificada** respecto a la rentabilidad efectiva anual $y$ es el opuesto de la derivada del precio dividido por el propio precio.

$$
D_{\mathrm{mod}}(y)=-\frac{P'(y)}{P(y)}=\frac{D(y)}{1+y}.
$$

El derivado mide el cambio en euros por unidad de cambio en el rendimiento. Dividir por el precio da el cambio relativo, permitiendo comparaciones entre bonos con diferentes precios. Dado que $P'(y)<0$, un rendimiento más alto reduce el precio.

::grafico{f="100*1.05/(1+x/100);100*(1.05/(1+x/100))^5" xmin=0 xmax=10 ymin=50 ymax=150 nomi="y,P" punti="5,100,pieno" legenda="T=1;T=5" titolo="Precios en euros de dos bonos cupón cero con vencimiento en $1$ y $5\,\mathrm{años}$, como funciones del rendimiento $y$ en puntos porcentuales. Ambos valen $100\,\mathrm{EUR}$ en un rendimiento de $5\%$. En su punto común la curva para $T=5$ es más pronunciada porque las sensibilidades respectivas son $D_{\mathrm{mod}}=\dfrac{5}{1{,}05}$ y $\dfrac{1}{1{,}05}$."}

:::dimostrazione
Diferenciar la suma de los valores actuales mientras se mantienen los pagos y las fechas fijadas. Para cada flujo de caja,

$$
\frac{\mathrm d}{\mathrm dy}\bigl[C_k(1+y)^{-t_k}\bigr]
=-\frac{t_k}{1+y}\,C_k(1+y)^{-t_k}.
$$

Todos los términos contienen el factor $-\dfrac{1}{1+y}$. Si se factoriza, la suma de los valores actuales se pondera por sus tiempos de pago. Dividir esta suma por $P(y)$ da $D(y)$.
:::
::::

:::esempio{titolo="El semestre como período de capitalización"}
Un bono hace su único pago después de tres semestres, y, por tanto, su duración de Macaulay es de $1{,}5\,\mathrm{años}$. Su rendimiento semestral efectivo es $2\%$. Si $j$ es el rendimiento nominal anual compuesto semestralmente, entonces $j=4\%$ y el precio es proporcional a $\left(1+\dfrac{j}{2}\right)^{-3}$. Su sensibilidad relativa con respecto a $j$ es

$$
D_{\mathrm{mod},j}
=\frac{3}{2(1+0{,}02)}
=\frac{1{,}5}{1{,}02}\approx 1{,}4706.
$$

Con respecto a la tasa semestral $i=\dfrac{j}{2}$, la sensibilidad relativa es $\dfrac{3}{1{,}02}$ porque un cambio numérico dado en $i$ corresponde a un cambio dos veces mayor en $j$. La unidad de tiempo para el promedio y la variable de diferenciación deben especificarse.
:::

:::osservazione
Si el rendimiento efectivo anual aumenta de $10\%$ a $11\%$, el cambio absoluto es $\Delta y=0{,}01$, o un punto porcentual, equivalente a cien puntos básicos. El rendimiento ha aumentado en $10\%$ con relación a su valor inicial debido a $\dfrac{0{,}01}{0{,}10}=0{,}10$. La aproximación de precios basada en derivados utiliza la diferencia absoluta, $0{,}01$.
:::

## Convexidad

::::teorema{#convexity titolo="Curvatura del precio en función del rendimiento"}
La **convexidad** con respecto al rendimiento efectivo anual $y$ es la segunda derivada del precio dividido por el precio. Para flujos de caja positivos fijos en los momentos $t_k\geq 0$, con al menos un pago futuro,

$$
\mathcal C(y)
=\frac{P''(y)}{P(y)}
=\frac{\sum_k t_k(t_k+1)w_k}{(1+y)^2}>0.
$$

La curva de precios es estrictamente convexa, y, por tanto, se encuentra por encima de su tangente lejos del punto de tangencia. Incluso un bono con un solo pago muestra esta diferencia porque el factor de descuento es una función no lineal del rendimiento.

::grafico{f="88/(1+x/100)+145.2/(1+x/100)^2;200-320/110*(x-10)" xmin=0 xmax=30 ymin=140 ymax=240 nomi="y,P" punti="10,200,pieno" legenda="P(y);\text{Recta tangente}" titolo="Precio en euros en función del rendimiento $y$ en puntos porcentuales para un bono que paga $88\,\mathrm{EUR}$ en el momento $1$ y $145{,}20\,\mathrm{EUR}$ en el momento $2$. La tangente se dibuja en el rendimiento $10\%$, donde $P=200\,\mathrm{EUR}$. La curva se encuentra por encima de la tangente en ambos lados."}

:::dimostrazione
Diferenciar el valor actual de cada pago por segunda vez. La diferenciación $(1+y)^{-t_k-1}$ introduce el factor $-t_k-1$, y, por tanto, la segunda derivada del término es $t_k(t_k+1)C_k(1+y)^{-t_k-2}$. Dividir la suma por $P(y)$ convierte el valor actual de cada pago en su peso $w_k$. Al menos uno $t_k$ es positivo, y, por tanto, el numerador en la fórmula ponderada es estrictamente positivo.
:::
::::

:::esempio{titolo="Convexidad con dos flujos de caja descontados"}
Con un rendimiento efectivo anual de $10\%$, dos flujos de caja en los momentos $1$ y $2$ contribuyen $80$ y $120\,\mathrm{EUR}$ al precio. El promedio ponderado de los factores $t_k(t_k+1)$ es $2\cdot 0{,}4+6\cdot 0{,}6=4{,}4$. Después de la división por $1{,}1^2$, la convexidad es $\dfrac{4{,}4}{1{,}21}\approx 3{,}6364$. El segundo pago representa $60\%$ del precio y contribuye $3{,}6$ de $4{,}4$ en el numerador. La segunda derivada da mayor peso a vencimientos distantes porque los factores crecen cuadráticamente con el tiempo.
:::

:::attenzione
La convexidad depende del parámetro utilizado para expresar el rendimiento. Si se usa la fuerza de interés $\delta=\log(1+y)$, cada valor actual es $C_k e^{-\delta t_k}$. Con esta variable, los dos derivados normalizados, con sus signos habituales, dan $\sum_k w_k t_k$ y $\sum_k w_k t_k^2$. Por ejemplo, una unión de cupón cero a dos años tiene convexidad $4$ con respecto a $\delta$ y $\dfrac{6}{(1+y)^2}$ con respecto a $y$. Describen el mismo precio expresado en dos variables diferentes.
:::

## Cambios de precios de primer orden

:::definizione{#sensibilita-prezzo titolo="Cambios relativos, cambios en euros y DV01"}
En el rendimiento inicial $y$, considere un desplazamiento $\Delta y$ tal que $y+\Delta y>-1$. Set $\Delta P=P(y+\Delta y)-P(y)$. El mismo movimiento tiene dos estimaciones de primer orden.

$$
\begin{aligned}
\frac{\Delta P}{P(y)}&\approx -D_{\mathrm{mod}}(y)\Delta y,\\[6pt]
\Delta P&\approx -P(y)D_{\mathrm{mod}}(y)\Delta y.
\end{aligned}
$$

El primero expresa el cambio como una fracción del precio y el segundo en euros. En este capítulo, **DV01** es la cantidad positiva de la pérdida estimada para un aumento de un punto básico, es decir, $P(y)D_{\mathrm{mod}}(y)10^{-4}$. La pérdida exacta para un punto básico se obtiene revalorizando todos los flujos de caja en el rendimiento $y+10^{-4}$.
:::

:::esempio{titolo="Desde puntos básicos hasta euros"}
Un bono vale $1200\,\mathrm{EUR}$ y tiene una duración modificada $4{,}5$. Su DV01 es $1200\cdot 4{,}5\cdot10^{-4}=0{,}54\,\mathrm{EUR}$ por punto básico. Una caída de $25$ puntos básicos corresponde a $\Delta y=-0{,}0025$. La sustitución en la expresión lineal da un cambio relativo de $+0{,}01125$ y un cambio absoluto de $+13{,}50\,\mathrm{EUR}$. El signo positivo indica un aumento de precio.
:::

:::osservazione
La duración modificada clasifica las sensibilidades porcentuales, mientras que DV01 también representa la cantidad invertida. Un bono de $1000\,\mathrm{EUR}$ con duración modificada $6$ tiene un DV01 de $0{,}60\,\mathrm{EUR}$. Un bono de $3000\,\mathrm{EUR}$ con duración modificada $3$ tiene un DV01 de $0{,}90\,\mathrm{EUR}$. Para el mismo cambio de rendimiento, el primero tiene el cambio de precio porcentual más grande. El segundo tiene el cambio más grande en euros porque su valor de partida es mayor.
:::

## Cambios de segundo orden

::::teorema{#taylor-prezzo titolo="Aproximación por duración y convexidad"}
Con pagos fijos y un rendimiento anual efectivo $y>-1$, el precio es tres veces diferenciable en un entorno de $y$. Para $\Delta y$ cerca de cero, la expansión Taylor de segundo orden da

$$
\frac{\Delta P}{P(y)}
=-D_{\mathrm{mod}}(y)\Delta y
+\frac{\mathcal C(y)}{2}(\Delta y)^2
+O\bigl((\Delta y)^3\bigr).
$$

El término $O\bigl((\Delta y)^3\bigr)$ indica un resto cuyo valor absoluto está limitado por un número constante de veces $|\Delta y|^3$ en una proximidad de cero. Con flujos de caja positivos, la corrección cuadrática es positiva para un cambio en cualquier dirección. Para dos desplazamientos admisibles de signo opuesto e igual tamaño, la convexidad estricta da $P(y-h)+P(y+h)>2P(y)$ para $h>0$. Por tanto, la ganancia de la disminución del rendimiento excede la pérdida del aumento del rendimiento.

:::dimostrazione
Aplicar el teorema de Taylor a $P$ a $y$. Restar $P(y)$ y divide entre el precio inicial. Los coeficientes de los términos de primer y segundo orden se convierten en $-D_{\mathrm{mod}}(y)$ y $\dfrac{\mathcal C(y)}{2}$, respectivamente. La tercera derivada es continua y está limitada en un pequeño intervalo cerrado alrededor de $y$, y, por tanto, el resto tiene el orden establecido.
:::
::::

:::esempio{titolo="Comparación con el nuevo precio exacto"}
Un bono a dos años paga $110{,}25\,\mathrm{EUR}$ al vencimiento. Con un rendimiento de $5\%$, el precio es $100\,\mathrm{EUR}$. Si el rendimiento sube a $9\%$, el desplazamiento es $\Delta y=0{,}04$. El precio estimado de primer orden es $100\bigl(1-\dfrac{2}{1{,}05}\cdot 0{,}04\bigr)\approx92{,}38\,\mathrm{EUR}$. La convexidad es $\dfrac{6}{1{,}05^2}$, y el término cuadrático añade aproximadamente $0{,}435\,\mathrm{EUR}$. La estimación de segundo orden es de aproximadamente $92{,}82\,\mathrm{EUR}$ y el precio exacto es de $\dfrac{110{,}25}{1{,}09^2}\approx92{,}80\,\mathrm{EUR}$. Antes del redondeo, el precio exacto y la estimación de segundo orden difieren en aproximadamente $0{,}021\,\mathrm{EUR}$.
:::

::grafico{f="110.25/(1.05+x/100)^2-100;-200/1.05*x/100;100*(-2/1.05*x/100+3/1.05^2*(x/100)^2)" xmin=-16 xmax=16 ymin=-32 ymax=44 nomi="h,ΔP" legenda="\text{Variación exacta};\text{Primer orden};\text{Segundo orden}" titolo="El bono de cupón cero a dos años con un rendimiento inicial de $5\%$. El cambio $h$ es en puntos porcentuales y el cambio de precio $\Delta P$ en euros."}

:::osservazione
Reducir a la mitad el cambio reduce el término cuadrático a un cuarto de su tamaño original. Para comparar estimaciones numéricamente, calcule el error en euros restando el precio exacto de la estimación. El gráfico muestra el cambio de rendimiento en puntos porcentuales sobre el eje horizontal y la variación de precios en euros sobre el eje vertical. Las tres curvas pasan por el punto para un desplazamiento cero y tienen la misma pendiente allí. La curva de precios exacta y la aproximación de segundo orden también tienen la misma curvatura local. La fórmula de convexidad da una estimación local. Para un cambio grande, la revalorización exacta también tiene en cuenta los términos de orden superior.
:::

## Carteras

::::teorema{#duration-portafoglio titolo="Pesos del valor de mercado y sensibilidad de la cartera"}
Sean $x_j\geq0$ las posiciones y $P_j(s)>0$ los precios de los bonos individuales cuando los rendimientos varían con un parámetro común $s$. Un ejemplo es un desplazamiento paralelo $s$, expresado como un decimal y añadido a cada rendimiento inicial. $V(s)=\sum_j x_jP_j(s)>0$ es el valor de la cartera. Las sensibilidades normalizadas respecto a $s$ se combinan mediante las **ponderaciones por valor de mercado** $\omega_j=\dfrac{x_jP_j(s)}{V(s)}$.

$$
\begin{aligned}
D_{\mathrm{mod},V}&=\sum_j\omega_jD_{\mathrm{mod},j},\\[6pt]
\mathcal C_V&=\sum_j\omega_j\mathcal C_j.
\end{aligned}
$$

En particular, la cartera DV01 es la suma de la posición DV01s. El peso de un bono depende del número de unidades mantenidas y su precio unitario. Incluso posiciones iguales de dos bonos pueden tener diferentes pesos.

:::dimostrazione
Las sujeciones son fijas, y, por tanto, $V'=\sum_j x_jP_j'$ y $V''=\sum_j x_jP_j''$. Dividiendo por $V$ y multiplicando cada suma por $\dfrac{P_j}{P_j}$ se obtienen los pesos $\omega_j$. La fórmula DV01 sigue multiplicando la duración modificada de la cartera por $V\cdot 10^{-4}$.
:::
::::

:::esempio{titolo="Cantidades iguales con diferentes valores de mercado"}
Una cartera tiene una unidad de un bono por valor de $300\,\mathrm{EUR}$ con duración modificada $2$ y una unidad de un bono por valor de $700\,\mathrm{EUR}$ con duración modificada $5$. Para un cambio de rendimiento común, la duración modificada de la cartera es de $0{,}3\cdot2+0{,}7\cdot5=4{,}1$. Su DV01 es $0{,}41\,\mathrm{EUR}$. Para un aumento de $20$ puntos básicos, la pérdida estimada es de $8{,}20\,\mathrm{EUR}$. Sumar $300\cdot 2\cdot0{,}002=1{,}20$ y $700\cdot 5\cdot0{,}002=7\,\mathrm{EUR}$ da la misma pérdida.
:::

:::attenzione
Si los cambios de rendimiento difieren, el cambio de primer orden es $\Delta V\approx-\sum_j x_jP_jD_{\mathrm{mod},j}\Delta y_j$. Un bono con precio $300\,\mathrm{EUR}$ y duración modificada $2$ pierde alrededor de $6\,\mathrm{EUR}$ si su rendimiento aumenta en un punto porcentual. Otro bono, con precio $600\,\mathrm{EUR}$ y duración modificada $2$, gana alrededor de $6\,\mathrm{EUR}$ si su rendimiento cae medio punto porcentual. El primer orden cambia de desplazamiento aunque ambas duraciones sean positivas. La inmunización estudia las condiciones bajo las cuales los cambios en los valores de activos y pasivos se compensan bajo supuestos específicos sobre los cambios de rendimiento.
:::

## Bonos cupón cero y rentas

:::teorema{#duration-zcb titolo="Sensibilidad de un solo pago"}
Un bono cupón cero, abreviado ZCB, realiza un único pago positivo $C$ en el memento $T>0$. Debido a que su precio total es atribuible al pago a $T$, su duración de Macaulay es de $D=T$. Con un rendimiento anual efectivo $y>-1$, se mantienen las siguientes identidades:

$$
D_{\mathrm{mod}}=\frac{T}{1+y},
\qquad
\mathcal C=\frac{T(T+1)}{(1+y)^2}.
$$

La primera identidad se deriva de la relación entre la derivada del precio y el precio. Diferenciar $C(1+y)^{-T}$ dos veces da el segundo. La cantidad $C$ se cancela en las relaciones, y, por tanto, ambas medidas relativas dependen de $T$ y $y$.
:::

:::esempio{titolo="Un bono con cupón y un bono cupón cero"}
Dos bonos vencen en tres años. El primero es un bono cupón cero, y, por tanto, su duración de Macaulay es $3\,\mathrm{años}$. Para el segundo, los pagos en los instantes $1$, $2$ y $3$ representan $0{,}1$, $0{,}1$ y $0{,}8$ de valor actual, respectivamente. Su duración es de $0{,}1+0{,}2+2{,}4=2{,}7\,\mathrm{años}$. Al mismo rendimiento efectivo anual, el bono cupón también tiene una duración modificada menor porque el divisor $1+y$ es el mismo para ambos bonos.

::grafico{xmin=0 xmax=3.6 ymin=0 ymax=1.2 nomi="t,peso" vettori="1,0,1,0.1,10%;2,0,2,0.1,10%;3,0,3,0.8,80%" unicolore=1 punti="2.7,0,pieno,D" legenda=0 titolo="Proporciones del valor actual del bono con cupones correspondientes a los pagos en $1$, $2$ y $3$. Su duración, $2{,}7\,\mathrm{años}$, es inferior al plazo hasta el vencimiento. En el bono cupón cero, todo el peso se concentra en el momento $3$."}
:::

:::osservazione
Para una renta perpetua de pagos anuales constantes vencidos de $R>0$ y rendimiento $y>0$, el precio es $P(y)=\dfrac R y$. Su primera derivada es $-\dfrac R {y^2}$ y su segunda derivada es $\dfrac{2R}{y^3}$. Por tanto, $D_{\mathrm{mod}}=\dfrac1y$, $D=\dfrac{1+y}{y}$ y $\mathcal C=\dfrac{2}{y^2}$. Con $y=5\%$, la duración de Macaulay es de $21\,\mathrm{años}$. El promedio es finito porque los valores actuales de los pagos a distancia disminuyen geométricamente.

::grafico{f="(1+x/100)/(x/100)" xmin=0 xmax=20 ymin=0 ymax=50 nomi="y,D" asintoti="y=1" punti="5,21,pieno" legenda="D=\dfrac{1+y}{y}" titolo="Duración de Macaulay de una renta perpetua pospagable, con el rendimiento $y$ en puntos porcentuales. Para $5\%$ la duración es $21\,\mathrm{años}$. Al aumentar el rendimiento, la duración se aproxima a $1$, la fecha del primer pago."}
:::

## Comprobación de la sensibilidad mediante derivadas

:::definizione{#derivate-prezzo titolo="Diferencias finitas centradas"}
Dados los precios a tres rendimientos cercanos, los derivados pueden estimarse sin calcular los pesos individuales. Sea $h>0$ un incremento de rendimiento expresado como un decimal, y supongamos $y-h>-1$. Las **diferencias finitas centradas** son

$$
\begin{aligned}
P'(y)&\approx\frac{P(y+h)-P(y-h)}{2h},\\[6pt]
P''(y)&\approx\frac{P(y+h)-2P(y)+P(y-h)}{h^2}.
\end{aligned}
$$

Cuando los precios se expanden alrededor de $y$, los términos constantes y pares se cancelan en la diferencia. El término lineal se cancela en la suma, y restando dos veces $P(y)$ elimina el término constante también. El denominador $2h$ es la distancia entre los dos rendimientos exteriores.

::grafico{f="5/(x/100)" xmin=2 xmax=8 ymin=0 ymax=200 nomi="y,P" punti="3,166.67,pieno;5,100,pieno;7,71.43,pieno;5,119.05,vuoto" segmenti="3,166.67,7,71.43;5,100,5,119.05" legenda="P(y)=\dfrac{5}{y}" titolo="Renta perpetua con pago $5\,\mathrm{EUR}$ y rendimiento $y$ en puntos porcentuales. Se indican los precios para los rendimientos $3\%$, $5\%$ y $7\%$ ($h=0{,}02$). La pendiente de la cuerda permite estimar $P'$. Su punto medio, situado en $119{,}05\,\mathrm{EUR}$, queda por encima del precio central $100\,\mathrm{EUR}$ y la distancia entre ambos es la mitad de $P(y+h)-2P(y)+P(y-h)$."}
:::

:::esempio{titolo="Estimación de la sensibilidad a partir de tres precios"}
Con el rendimiento inicial de $4\%$, un bono vale $100\,\mathrm{EUR}$. A los $3{,}9\%$ vale $100{,}402\,\mathrm{EUR}$, y a los $4{,}1\%$ vale $99{,}602\,\mathrm{EUR}$. Usando $h=0{,}001$ da

$$
\begin{aligned}
P'(y)&\approx \frac{99{,}602-100{,}402}{0{,}002}=-400,\\[6pt]
P''(y)&\approx \frac{99{,}602-200+100{,}402}{0{,}001^2}=4000.
\end{aligned}
$$

Dividir por el precio inicial da una duración modificada de aproximadamente $4$ y una convexidad de aproximadamente $40$. La primera diferencia capta la dirección del cambio de precio. El segundo compara el precio central con el promedio de los dos precios externos, que es más alto porque la curva de precios es convexa.
:::

:::attenzione
Si los precios son redondeados, un paso más pequeño puede dar una estimación más pobre. Redondear los tres precios de ejemplo al céntimo más cercano da $100{,}40$, $100{,}00$ y $99{,}60\,\mathrm{EUR}$. La segunda diferencia se convierte en cero porque el redondeo elimina la diferencia de cuatro milésimas. Medir la curvatura requiere precios cotizados con suficiente precisión para el tamaño de paso elegido.
:::
