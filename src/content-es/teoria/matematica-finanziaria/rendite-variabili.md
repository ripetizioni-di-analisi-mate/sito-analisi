---
titolo: "Rentas de términos variables, flujos continuos de caja y planes de ahorro"
sommario: "Valoración de pagos irregulares, sucesiones de pagos en progresión aritmética y geométrica, flujos continuos de caja y planes de ahorro."
---

## Valorar los pagos irregulares

:::definizione{#rendita-generica titolo="El valor de una renta con diferentes pagos"}
Una **renta de términos variables** es una sucesión de pagos cuyos importes pueden variar de una fecha de pago a la siguiente. Sea $R_k$ el pago número $k$ y $t_k$ su fecha de vencimiento medida a partir de hoy. Si $i>-1$ es la tasa efectiva por unidad de tiempo elegida, se establecen $q=1+i$ y $v=q^{-1}$. El **valor actual** $V_0$ y el **valor acumulado** $M_T$ en una fecha $T\geq t_n$ son
$$
V_0=\sum_{k=1}^n R_kv^{t_k},
\qquad
M_T=\sum_{k=1}^n R_kq^{T-t_k}.
$$
Para cada término, el período de descuento es el tiempo desde hoy hasta que venza el pago. El período de acumulación es el tiempo desde la fecha de vencimiento hasta la fecha final. Dado que $q^{T-t_k}=q^Tv^{t_k}$, el valor acumulado es también $M_T=q^TV_0$. Esta relación proporciona una comprobación del resultado obtenido acumulando cada pago directamente a la fecha final.
:::

:::esempio{titolo="Tres cobros en fechas distintas"}
Un contrato paga $220$ euros en un año, $363$ euros en dos años y $1331$ euros en tres años. A una tasa efectiva anual de $10\%$, los tres valores actuales son $200$, $300$ y $1000$ euros, respectivamente. Por tanto
$$
V_0=\frac{220}{1{,}1}+\frac{363}{1{,}1^2}
+\frac{1331}{1{,}1^3}=1500\,\mathrm{EUR}.
$$
En el momento $3$, el pago final cae en la fecha de valoración misma, y, por tanto, ingresa el valor acumulado en su cantidad nominal. Los otros dos pagos ganan intereses durante dos años y un año, respectivamente. Esto da $M_3=220\cdot1{,}1^2+363\cdot1{,}1+1331=1996{,}50\,\mathrm{EUR}$, la misma cantidad obtenida de $1500\cdot1{,}1^3$.

::grafico{assi=0 unicolore=1 legenda=0 xmin=-0.5 xmax=4.1 ymin=-0.45 ymax=2.35 linee="-0.3,0 3.5,0;3.38,0.06 3.5,0 3.38,-0.06;0,-0.04 0,0.04;1,-0.04 1,0.04;2,-0.04 2,0.04;3,-0.04 3,0.04" vettori="1,0,1,0.331;2,0,2,0.546;3,0,3,2.0" etichette="0.85,0.44,220;1.85,0.66,363;2.8,2.12,1331;-0.04,-0.2,0;0.96,-0.2,1;1.96,-0.2,2;2.96,-0.2,3;3.55,-0.03,t (años)" titolo="Cobros de $220$, $363$ y $1331$ euros en los momentos $1$, $2$ y $3$. Las flechas hacia arriba indican cobros, y sus alturas son proporcionales a las cantidades."}

:::

:::attenzione
El índice de un pago coincide con su fecha de vencimiento únicamente en una renta vencida con pagos separados por un período. Si los cobros de $100$ y $110$ euros vencen hoy y en un año, su valor actual en $10\%$ es de $100+100=200$ euros. Tratarlos como pagos en los instantes $1$ y $2$ haría retroceder la fecha de valoración un año completo y daría $\dfrac{200}{1{,}1}$ euros.
:::

## Pagos en progresión aritmética

::::teorema{#progressione-aritmetica titolo="Pagos con incremento fijo"}
Una renta con $n\geq1$ pagos vencidos es **variable en progresión aritmética** si la diferencia $d$ entre pagos consecutivos es constante. Dado que el primer pago es $R_1$, el número de pago $k$ es $R_k=R_1+(k-1)d$. Su valor actual puede ser escrito como
$$
V_0=R_1a_{\overline n|i}+dG_n(v),
\qquad
a_{\overline n|i}=\sum_{k=1}^n v^k,
\qquad
G_n(v)=\sum_{k=1}^n(k-1)v^k.
$$
Para $v\ne1$ se tiene
$$
G_n(v)=\frac{v^2-nv^{n+1}+(n-1)v^{n+2}}{(1-v)^2}.
$$
Para $i=0$ se deduce que $v=1$, y, por tanto, $G_n(1)=\dfrac{n(n-1)}{2}$ y $a_{\overline n|0}=n$. Esta descomposición muestra la parte del valor actual atribuible a la base común $R_1$ y la parte atribuible a los incrementos que se acumulan a partir del segundo pago posterior.

:::dimostrazione
Por linealidad de la suma podemos factorizar $R_1$ a partir de los términos constantes y $d$ a partir de los términos que dependen de $k$. Para obtener la fórmula para $G_n(v)$, comience a partir de la suma geométrica finita $S_n(v)=\sum_{j=0}^{n-1}v^j=\dfrac{1-v^n}{1-v}$. Diferenciar el término por término y multiplicar por $v^2$ da
$$
\begin{aligned}
v^2 S_n'(v)
&=\sum_{j=1}^{n-1}jv^{j+1}=G_n(v)\\[6pt]
&=\frac{v^2(1-v^n)-nv^{n+1}(1-v)}{(1-v)^2}.
\end{aligned}
$$
Expandir el numerador produce la expresión requerida. Cuando $v=1$, la suma que define $G_n(v)$ contiene los números enteros de $0$ a $n-1$, y, por tanto, se aplica la fórmula de suma aritmética.
:::
::::

:::esempio{titolo="Cálculo del pago inicial a partir del valor actual"}
Tres pagos anuales tienen un valor actual de $650$ euros a interés cero. Cada pago posterior al primero supera en $50$ euros el pago anterior. A interés cero, el valor actual es igual a la suma de las cantidades, por lo que
$$
650=R_1+(R_1+50)+(R_1+100)=3R_1+150.
$$
El primer pago es $\dfrac{500}{3}\,\mathrm{EUR}$ y el último es $\dfrac{800}{3}\,\mathrm{EUR}$. A un ritmo positivo, encontraríamos lo mismo desconocido al factorizar $R_1$ con el coeficiente $a_{\overline 3|i}$, dado que la cantidad base aparece una vez en cada pago.
:::

:::osservazione
Si es $d<0$, los pagos disminuyen. Para comprobar que todos los cobros no son negativos, basta con comprobar $R_1+(n-1)d\geq0$, dado que el último pago es el más pequeño. Esta condición también es útil cuando se resuelve para $n$. Por ejemplo, a partir de $240$ euros con una disminución de $70$ euros cada período, el cuarto pago es de $30$ euros y el quinto sería de $-40$ euros. Por tanto, un calendario que consista enteramente en cobros puede durar como máximo cuatro fechas de pago con estos parámetros.

::grafico{curve="t,240-70*(t-1),1,5" xmin=0 xmax=5.8 ymin=-80 ymax=320 nomi="k,euro" punti="1,240,pieno;2,170,pieno;3,100,pieno;4,30,pieno;5,-40,vuoto" segmenti="1,0,1,240;2,0,2,170;3,0,3,100;4,0,4,30;5,0,5,-40" etichette="1.12,262,240;2.12,192,170;3.12,122,100;4.12,52,30;5.15,-58,−40" legenda="R_k=240-70(k-1)" titolo="Una secuencia de pagos aritmética con $R_1=240$ euros y $d=-70$ euros. Los círculos rellenos marcan los primeros cuatro pagos. El círculo abierto marca el quinto, que sería negativo."}

:::

:::esempio{titolo="Valor de un aumento a partir del segundo año"}
El precio de una renta de dos años depende de dos pagos. El primero es de $200$ euros y el segundo de $260$ euros. A una tasa anual de $10\%$, el contrato se puede dividir en una renta de dos pagos de $200$ euros y un cobro adicional de $60$ euros en el momento $2$. Por tanto
$$
V_0=200(v+v^2)+60v^2.
$$
La diferencia $d=60$ aparece solo en el instante $2$ porque el primer pago ya es igual a la cantidad base. Si el segundo cobro cayera a $140$ euros, sustituiríamos $d=-60$ en la misma fórmula. El valor caería en $120v^2$ euros, el valor actual del cambio en el segundo pago solo.
:::

## Pagos en progresión geométrica

::::teorema{#progressione-geometrica titolo="Los pagos crecen a una tasa porcentual constante"}
Suponer que $n\geq1$ pagos vencidos con un primer pago de $R_1$ siguen la regla $R_k=R_1(1+g)^{k-1}$, donde $g>-1$. El parámetro $g$ es la tasa efectiva de cambio en el pago por período, y $i>-1$ es la tasa efectiva de interés para el mismo período. La relación de valores actuales sucesivos es $\rho=(1+g)v$. Por tanto, se mantienen las siguientes fórmulas.

- Si es $i\ne g$, entonces $V_0=\dfrac{R_1}{i-g}\left(1-\rho^n\right)$.
- Si es $i=g$, entonces $V_0=\dfrac{nR_1}{1+i}$.

En el numerador se utiliza el importe del *primer pago que se realiza efectivamente*. Si el contrato especifica un importe base hoy y exige el primer ajuste antes del pago, el primer importe a descontar es la base multiplicada por $1+g$.

:::dimostrazione
Dado que el pago $k$ ya ha sido objeto de $k-1$ ajustes y se debe en $k$ períodos, su valor actual es
$$
R_1(1+g)^{k-1}v^k=R_1v\,\rho^{k-1}.
$$
Si es $\rho\ne1$, la suma de los $n$ términos es $R_1v\dfrac{1-\rho^n}{1-\rho}$. Dado que $1-\rho=(i-g)v$, esto da la primera fórmula. Si $\rho=1$, cada término es igual a $R_1v$ y la suma da la segunda fórmula.
:::
::::

:::esempio{titolo="Pagos de igual valor descontado"}
Una suscripción proporciona cuatro cobros anuales, siendo el primero de $110$ euros en un año. Las cantidades aumentan en $10\%$ por año, y la tasa de valoración también es de $10\%$. Los dos primeros valores actuales son $\dfrac{110}{1{,}1}=100$ euros y $\dfrac{121}{1{,}1^2}=100$ euros. La relación $\rho$ es igual a $1$, y, por tanto, cada uno de los otros dos pagos también contribuye con $100$ euros y el valor actual total es de $400$ euros.
:::

:::osservazione
Si $i>g$, los valores actuales disminuyen debido a $\rho<1$, incluso cuando las cantidades nominales aumentan. Si es $i<g$, los valores actuales aumentan porque $\rho>1$. Para una renta temporal de pagos positivos, el valor sigue siendo positivo en ambos casos. Cuando $i<g$, el denominador $i-g$ y el factor $1-\rho^n$ son ambos negativos, y, por tanto, su relación es positiva. Por ejemplo, con $R_1=100$ euros, $g=10\%$ y $i=20\%$, el sexto pago es de $100\cdot1{,}1^5=161{,}05$ euros y su valor actual es de $\dfrac{161{,}05}{1{,}2^6}\approx53{,}94$ euros.

::grafico{curve="t,100*1.1^(t-1),1,6;t,100*1.1^(t-1)/1.2^t,1,6" xmin=0 xmax=6.6 ymin=0 ymax=200 nomi="k,euro" punti="1,100,pieno;2,110,pieno;3,121,pieno;4,133.1,pieno;5,146.41,pieno;6,161.051,pieno;1,83.333,vuoto;2,76.389,vuoto;3,70.023,vuoto;4,64.188,vuoto;5,58.839,vuoto;6,53.936,vuoto" legenda="R_k=100\cdot1{,}1^{k-1};R_kv^k\ \text{con}\ i=20\%" titolo="Pagos que crecen a un tipo $10\%$ por período (círculos rellenos) y sus valores actuales calculados al tipo $20\%$ (círculos huecos). Puesto que $\rho=\dfrac{1{,}1}{1{,}2}<1$, los valores actuales disminuyen aunque los pagos aumenten."}

:::

:::esempio{titolo="Valorar una renta diferida"}
Una renta con tres pagos proporciona su primer cobro de $121$ euros en el momento $2$. Los pagos aumentan en $10\%$ por período y la tasa de valoración es de $10\%$. En el instante $1$, las tres cantidades descontadas son iguales y suman $3\cdot\dfrac{121}{1{,}1}=330\,\mathrm{EUR}$. El tiempo $1$ es un año a partir de hoy, y, por tanto, el valor actual es $\dfrac{330}{1{,}1}=300\,\mathrm{EUR}$. Los pagos se aplazan un período en relación con las fechas $1,2,3$, y, por tanto, el factor de descuento adicional es $v$.
:::

## Rentas perpetuas crecientes y diferimiento

::::teorema{#perpetuita-crescente titolo="Valor de una perpetuidad creciente"}
Una perpetuidad hace su primer pago $R_1>0$ en el instante $1$ y sus pagos cambian a una tasa periódica $g>-1$. A una tasa de interés $i>-1$, el valor actual es finito si y solo si es $i>g$. Cuando esta condición se cumple,
$$
V_0=\frac{R_1}{i-g}.
$$
La fórmula da el valor un período antes del primer pago. Si el primer pago está en el instante $m+1$, donde $m\geq0$ es un número entero de períodos, el valor en el instante $m$ es $\dfrac{R_1}{i-g}$ y el valor en el instante $0$ es $\dfrac{R_1v^m}{i-g}$.

:::dimostrazione
El valor actual de los primeros $n$ pagos es la suma de los primeros $n$ términos de una secuencia geométrica con una relación común $\rho=(1+g)v>0$. Si es $i>g$, entonces $0<\rho<1$ y $\rho^n$ tienden a cero. La fórmula renta temporal por tanto converge a $\dfrac{R_1}{i-g}$. Si $i=g$, todos los pagos con descuento equivalen a $R_1v>0$ y las sumas parciales crecen sin límite. Si $i<g$, los pagos descontados aumentan y las sumas parciales vuelven a divergir.
:::
::::

:::esempio{titolo="Valor actual y valor residual tras un pago"}
Una perpetuidad paga $120$ euros en un año, con pagos que crecen en $2\%$ en cada fecha posterior. A un ritmo de $6\%$, hoy vale $\dfrac{120}{0{,}06-0{,}02}=3000\,\mathrm{EUR}$. Inmediatamente después del primer cobro, el siguiente pago es de $122{,}40$ euros. El valor de los pagos restantes en el instante $1$ es, por tanto, $\dfrac{122{,}40}{0{,}04}=3060\,\mathrm{EUR}$. De hecho, acumular el valor inicial por un año da $3180$ euros, de los cuales se deben restar los $120$ euros ya pagados.
:::

:::attenzione
La condición $i>g$ se aplica a la perpetuidad porque requiere sumar infinitamente muchos valores actuales. Si $i=g=5\%$ y el primer pago es de $105$ euros, diez pagos valen $1000$ euros. Por una perpetuidad en los mismos términos las sumas parciales son de $100n$ euros y crecen sin ataduras.

::grafico{f="3000*(1-(1.02/1.06)^x);100*x" xmin=0 xmax=54 ymin=0 ymax=6000 nomi="n,euro" asintoti="y=3000" legenda="i=6\%,\ g=2\%,\ R_1=120;i=g=5\%,\ R_1=105" titolo="Valor actual de los primeros $n$ pagos de dos rentas perpetuas crecientes. Con $i>g$ las sumas parciales se acercan a los $\dfrac{120}{0{,}04}=3000$ euros. Con $i=g$ equivalen a $100n$ euros y crecen sin límite."}

:::

## Intensidad de pago y fuerza de interés constante

:::definizione{#flussi-continui titolo="Intensidad de pago y valor de un flujo continuo de caja"}
Una **intensidad de pago** $c(t)$ indica el importe recibido por unidad de tiempo, por ejemplo, en euros al año. Durante un corto intervalo de longitud $\Delta t$, el pago es aproximadamente $c(t)\Delta t$. Para una intensidad de pago integrable en $[0,T]$ y una fuerza de interés constante $\delta$ expresada en la misma unidad de tiempo, hemos
$$
V_0=\int_0^T c(t)e^{-\delta t}\,dt,
\qquad
M_T=\int_0^T c(t)e^{\delta(T-t)}\,dt.
$$
Tomar el límite de las sumas en intervalos pequeños da la integral. El factor $e^{-\delta t}$ descuenta el pago hasta hoy, mientras que $e^{\delta(T-t)}$ lo acumula hasta la fecha final. Dado que el segundo factor es igual al primero multiplicado por $e^{\delta T}$, se deduce que $M_T=e^{\delta T}V_0$.
:::

:::esempio{titolo="Pagos continuos a tasa constante"}
Si la intensidad de pago es constante en $c$ euros por año, entonces para $\delta\ne0$ integración da
$$
V_0=\frac{c(1-e^{-\delta T})}{\delta},
\qquad
M_T=\frac{c(e^{\delta T}-1)}{\delta}.
$$
Cuando $\delta=0$, la cantidad total es $cT$ en ambas fechas porque los factores financieros son iguales a $1$. Con $c=600\,\mathrm{EUR/año}$ y $T=2$ años, el importe sin intereses es de $1200$ euros. Si $\delta>0$, el valor actual es inferior a $1200$ euros porque cada euro futuro se descuenta, mientras que el valor acumulado es mayor porque los depósitos realizados antes de $T$ ganan intereses. Con $\delta=0{,}05\,\mathrm{año}^{-1}$, los dos valores son $V_0=12000\left(1-e^{-0{,}1}\right)\approx1141{,}95$ euros y $M_2=12000\left(e^{0{,}1}-1\right)\approx1262{,}05$ euros.

::grafico{f="600;600*exp(-0.05*x)" area="600*exp(-0.05*x);0;0;2" xmin=0 xmax=3 ymin=0 ymax=750 nomi="t,euro/anno" legenda="c=600;600e^{-0{,}05t}" titolo="Una tasa de pago constante de $600$ euros al año y su tasa de descuento de $\delta=0{,}05$. La zona sombreada entre $0$ y $2$ da el valor actual de $V_0=12000\left(1-e^{-0{,}1}\right)$ euros."}

:::

:::osservazione
Una intensidad de pago de $1200\,\mathrm{EUR/año}$ distribuye $1200$ euros durante un año completo. Un pago de $1200$ euros al final del año entrega la misma cantidad en un instante. A la misma fuerza positiva de interés, la corriente continua tiene un valor actual más alto porque las cantidades recibidas antes de fin de año se descuentan por menos tiempo. Si el problema especifica la tasa anual efectiva $i$, la fuerza constante de interés a utilizar en la integral es $\delta=\log(1+i)$.
:::

:::esempio{titolo="Un flujo de caja continuo que comienza en un año"}
Una corriente con una intensidad de pago constante $c$ comienza en el instante $1$ y termina en el instante $3$. Con una fuerza de interés constante $\delta>0$, su valor en el instante $1$ es $c\dfrac{1-e^{-2\delta}}{\delta}$ porque la corriente dura dos años. Su valor actual es
$$
V_0=e^{-\delta}\frac{c(1-e^{-2\delta})}{\delta}.
$$
El factor $e^{-\delta}$ rebaja a la actualidad el valor total calculado en el momento $1$. En efecto, al integrar $ce^{-\delta t}$ directamente de $1$ a $3$ se obtiene $\dfrac{c}{\delta}(e^{-\delta}-e^{-3\delta})$.
:::

## Intensidad de pago de crecimiento exponencial

::::teorema{#flussi-crescenti titolo="Valorar un flujo con una intensidad de pago exponencial"}
Sea $c(t)=c_0e^{\gamma t}$, con $c_0>0$ y una fuerza de interés constante $\delta$. La intensidad de pago inicial $c_0$ es una cantidad por unidad de tiempo, y $\gamma$ es su tasa de crecimiento relativo instantáneo en la misma unidad de tiempo. Para finito $T$, la fórmula depende de cómo se compara la tasa de crecimiento con la fuerza de interés.

- Si es $\delta\ne\gamma$, entonces $V_0=c_0\dfrac{1-e^{-(\delta-\gamma)T}}{\delta-\gamma}$.
- Si es $\delta=\gamma$, entonces $V_0=c_0T$.

Sobre un horizonte infinito el valor actual es finito precisamente cuando $\delta>\gamma$. En este caso es igual a $\dfrac{c_0}{\delta-\gamma}$.

:::dimostrazione
Multiplicar la intensidad de pago por el factor de descuento da $c_0e^{(\gamma-\delta)t}$. Si $\gamma\ne\delta$, un antiderivado es $\dfrac{c_0}{\gamma-\delta}e^{(\gamma-\delta)t}$, y la evaluación de la diferencia en los puntos finales produce la fórmula. Si es $\gamma=\delta$, integramos la constante $c_0$. Como $T\to+\infty$, cuando $\delta>\gamma$ el exponencial tiende a cero y la fórmula tiene un límite finito. Cuando $\delta\leq\gamma$, el entero es siempre al menos $c_0>0$, y, por tanto, la integral crece sin ataduras.
:::
::::

:::esempio{titolo="Intensidades de pago sin descontar y descontadas"}
Con $c_0=100\,\mathrm{EUR/año}$, $\gamma=0{,}04\,\mathrm{año}^{-1}$ y $\delta=0{,}08\,\mathrm{año}^{-1}$, la intensidad de pago sin descuento es $100e^{0{,}04t}$ y la intensidad de pago con descuento es $100e^{-0{,}04t}$. El primero aumenta mientras que el segundo disminuye porque la fuerza de interés excede la tasa de crecimiento. En un horizonte infinito, el valor actual es $\dfrac{100}{0{,}04}=2500\,\mathrm{EUR}$.

::grafico{f="100*exp(0.04*x);100*exp(-0.04*x)" xmin=0 xmax=10 ymin=0 ymax=160 nomi="t,euro/anno" legenda="100e^{0{,}04t};100e^{-0{,}04t}" titolo="Tasa de pago sin descuento y tasa de pago descontada en el momento cero a una fuerza de interés anual de 0,08"}

:::

## Fuerza de interés variable en el tiempo

:::definizione{#intensita-variabile titolo="El factor descuento entre dos fechas"}
Si la fuerza de interés $\delta(u)$ es integrable durante el intervalo entre las fechas $s\leq t$, el factor de capitalización entre esas fechas es $\exp\!\left(\int_s^t\delta(u)\,du\right)$. El **factor de descuento** desde el instante $t$ hasta el tiempo $s$ es su recíproco,
$$
v(s,t)=\exp\left(-\int_s^t\delta(u)\,du\right).
$$
Una cantidad $C$ debida en el instante $t$ vale $Cv(s,t)$ en el instante $s$. Para pagos continuos de $s$ a $T$, cada contribución $c(t)\,dt$ se pondera por $v(s,t)$, y, por tanto, el valor es $\int_s^T c(t)v(s,t)\,dt$. Cuando valoramos la corriente en una fecha intermedia, la integral de la fuerza comienza en esa misma fecha.
:::

:::esempio{titolo="Dos niveles sucesivos de la fuerza de interés"}
La fuerza de interés es $0{,}03\,\mathrm{año}^{-1}$ hasta el tiempo $2$ y $0{,}05\,\mathrm{año}^{-1}$ desde el instante $2$ hasta el tiempo $5$. Un cobro de $1000$ euros en el momento $5$ tiene el siguiente valor en el momento $1$.
$$
1000\exp\bigl(-0{,}03\cdot1-0{,}05\cdot3\bigr)
=1000e^{-0{,}18}\,\mathrm{EUR}.
$$
Entre los instantes $1$ y $2$ transcurre un año con la primera fuerza de interés. Desde el instante $2$ hasta el $5$, pasan tres años en el segundo. Las integrales suman, y, por tanto, el factor global es el producto de los factores para los dos intervalos.

::grafico{curve="t,t<1.999?0.03:(t<2.001?0/0:0.05),0,5.5" area="0.03;0;1;2|0.05;0;2;5" segmenti="2,0.03,2,0.05;5,0,5,0.05" etichette="0.25,0.034,δ = 0.03;3.2,0.054,δ = 0.05" xmin=-0.2 xmax=6 ymin=0 ymax=0.07 nomi="u,δ(u)" legenda=0 titolo="Una fuerza de interés de dos niveles, en $\mathrm{año}^{-1}$. El área sombreada entre $1$ y $5$ es igual a $0{,}03\cdot1+0{,}05\cdot3=0{,}18$. Su negativo es el exponente del factor de descuento $e^{-0{,}18}$."}

:::

:::osservazione
Si $\delta(u)=a+bu$ y el tiempo $u$ se miden en años, $a$ se mide en $\mathrm{año}^{-1}$ y $b$ en $\mathrm{año}^{-2}$. La integral de $0$ a $T$ es $aT+\dfrac{bT^2}{2}$. Es adimensional, como debe ser un exponente. Durante un intervalo $[s,t]$, la misma integral es $a(t-s)+\dfrac{b(t^2-s^2)}{2}$, dado que la fuerza en el instante $s$ ya es igual a $a+bs$.
:::

:::esempio{titolo="Descuento de un flujo continuo con fuerza de interés constante por tramos"}
Un flujo de pago con una tasa de $100\,\mathrm{EUR/año}$ se ejecuta durante dos años. La fuerza de interés es cero en el primer año y $\delta>0$ en el segundo. El primer intervalo aporta $100$ euros. Un cobro en el instante $t\in[1,2]$ se descuenta solo durante el intervalo entre $1$ y $t$, y, por tanto, su factor de descuento es $e^{-\delta(t-1)}$. El segundo intervalo aporta $100\dfrac{1-e^{-\delta}}{\delta}$ euros. Valorar los intervalos por separado asegura que se utilice el factor exponencial apropiado en cada uno.
:::

## Constitución de un capital objetivo

:::definizione{#costituzione-capitale titolo="La ecuación del plan de ahorro"}
Un **plan de ahorro** especifica los depósitos necesarios para alcanzar un objetivo $K$ en un instante futuro $n$. Sea $C_0$ la cantidad depositada hoy y $R_k$ las cantidades depositadas en los instantes $t_k\leq n$. Para una tasa efectiva constante $i>-1$, la condición es
$$
K=C_0q^n+\sum_k R_kq^{n-t_k}.
$$
Cada término se valora en el instante $n$, y, por tanto, un depósito hecho en la fecha objetivo en sí entra con el factor $1$. Para $n$ depósitos anuales iguales de $R$ a final de período se obtiene
$$
R=\frac{K-C_0q^n}{s_{\overline n|i}},
\qquad
s_{\overline n|i}=\sum_{j=0}^{n-1}q^j.
$$
La diferencia en el numerador es la porción del objetivo que debe cubrirse con los nuevos depósitos. Si es cero, el depósito inicial alcanza el objetivo por sí solo. Si es negativo, se necesita un retiro o un depósito inicial más pequeño para llegar a $K$ exactamente porque agregar depósitos positivos aumentaría el valor acumulado.
:::

:::esempio{titolo="Depósito complementario final"}
Una cuenta gana $10\%$ por año. Se prevé depositar $1000$ euros hoy y $500$ euros dentro de un año. El objetivo es de $2000$ euros al final del segundo año. En esa fecha los depósitos previstos valen $1000\cdot1{,}1^2+500\cdot1{,}1=1760\,\mathrm{EUR}$. Por tanto, se deben depositar $240$ euros adicionales en la fecha objetivo. Si el depósito adicional se hiciera un año antes, la cantidad sería de $\dfrac{240}{1{,}1}\,\mathrm{EUR}$ porque ganaría los intereses de un año antes de cubrir el mismo déficit final.

::grafico{curve="t,t<0.999?1000*1.1^t:(t<1.001?0/0:(t<1.999?1600*1.1^(t-1):0/0)),0,2" segmenti="1,1100,1,1600;2,1760,2,2000" punti="0,1000,pieno;1,1100,vuoto;1,1600,pieno;2,1760,vuoto;2,2000,pieno" etichette="0.1,850,1000;1.06,1020,1100;0.68,1640,1600;1.8,1590,1760;1.65,2080,2000" xmin=-0.1 xmax=2.5 ymin=0 ymax=2500 nomi="t,euro" legenda=0 titolo="Saldo de cuenta en $10\%$ con depósitos de $1000$ euros en el momento $0$, $500$ euros en el momento $1$ y $240$ euros en el momento $2$. Los círculos abiertos muestran los saldos antes de los depósitos y los círculos llenos los saldos inmediatamente después."}

:::

:::osservazione
El valor acumulado puede comprobarse utilizando una recurrencia. Si $B_k$ es el saldo inmediatamente después del depósito en el instante $k$, entonces $B_k=qB_{k-1}+R_k$ con $B_0=C_0$. En primer lugar, se aplica interés al saldo que se invirtió durante el período. A continuación se añade el depósito. En el capítulo sobre amortización de préstamos el pago al final del periodo entra en la recurrencia del saldo con un signo negativo porque reduce el principal adeudado.
:::
