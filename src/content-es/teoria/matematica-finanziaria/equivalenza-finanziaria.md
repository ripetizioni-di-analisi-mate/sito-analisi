---
titolo: "Equivalencia financiera y valoración del flujo de caja"
sommario: "Valoración de flujos de caja con distintos vencimientos, sustitución de deudas y comparación de calendarios de pagos con una ley de capitalización dada."
---

## Importes, fechas de pago y fecha focal

:::definizione{#valore-finanziario titolo="El valor de un flujo de caja"}
Un pago se especifica por su importe y la fecha en que se produce. Una **serie de flujos de caja ciertos** es una lista de pares $(t_k,C_k)$, donde $t_k$ es la fecha de pago y $C_k$ es el importe. Todas las fechas se miden en la misma unidad desde un origen de tiempo establecido. Desde la perspectiva de la parte que valora la corriente, $C_k>0$ representa un cobro y $C_k<0$ un gasto. El cambio de la perspectiva del prestatario a la del prestamista invierte los signos de todas las transferencias entre ellos.

Sea $i>-1$ la tasa efectiva constante por unidad de tiempo, $q=1+i$ el factor de capitalización de un período y $v=q^{-1}$ el factor de descuento correspondiente. La **fecha focal** $\tau$ es la fecha en la que se valoran todas las cantidades. El valor de la secuencia en esa fecha es

$$
V(\tau)=\sum_{k=1}^{n} C_k q^{\tau-t_k}.
$$

El exponente $\tau-t_k$ es la diferencia firmada entre las fechas. Para $t_k<\tau$ se acumula el pago, para $t_k>\tau$ se descuenta, y para $t_k=\tau$ su valor no cambia. Las cantidades resultantes se pueden agregar porque todas se valoran en la misma fecha.
:::

:::esempio{titolo="Fecha focal entre un cobro y un pago"}
Una empresa recibe $100$ euros después de un año y paga $121$ euros después de tres años. La fecha focal es el final del segundo año, y la tasa anual efectiva es $10\%$. Desde la perspectiva de la empresa esto da

$$
\begin{aligned}
V(2)&=100q^{2-1}-121q^{2-3}\\[6pt]
    &=100\cdot1{,}1-\frac{121}{1{,}1}=0.
\end{aligned}
$$

::grafico{xmin=0 xmax=4 ymin=-175 ymax=175 nomi="t,C" vettori="1,0,1,100,100;3,0,3,-121,−121" punti="2,0,pieno" titolo="El flujo original tiene una entrada de 100 euros en el momento 1 y una salida de 121 euros en el momento 3. El punto en el eje de tiempo marca la fecha focal."}

Un valor de cero significa que el cobro en el instante $1$, si se deja invertido hasta el tiempo $3$, es justo suficiente para cubrir el pago. Los dos eventos tienen dos años de diferencia, y, por tanto, el valor acumulado final es de $100q^2=121$ euros.
:::

:::osservazione
La valoración es lineal en los importes de pago. Si un crédito de $250$ euros y una factura de $40$ euros vencen en la misma fecha, el importe neto en esa fecha es de $210$ euros. Se pueden combinar antes de cambiar la fecha de valoración porque sus exponentes son los mismos. Si el crédito vence antes de la factura, los dos factores difieren y los importes deben valorarse por separado.
:::

## Equivalencia y cambios en la fecha de valoración

::::teorema{#equivalenza titolo="Equivalencia bajo interés compuesto"}
Dos calendarios de pagos son **financieramente equivalentes** en una fecha dada para una ley de capitalización determinada si sus valores en esa fecha coinciden. Bajo el interés compuesto a una tasa constante $i>-1$, dos listas equivalentes en la fecha $\tau$ son equivalentes en cada fecha $\sigma$. También se conserva el orden de sus valores.

:::dimostrazione
Cambiar la fecha de valoración de $\tau$ a $\sigma$ multiplica el valor de cada pago por el mismo factor positivo $q^{\sigma-\tau}$. En efecto,

$$
C_k q^{\sigma-t_k}=q^{\sigma-\tau}C_kq^{\tau-t_k}.
$$

Al sumar respecto a $k$ se obtiene $V(\sigma)=q^{\sigma-\tau}V(\tau)$. Así, para la diferencia entre dos calendarios de pagos $A$ y $B$ se tiene

$$
V_A(\sigma)-V_B(\sigma)=q^{\sigma-\tau}\bigl(V_A(\tau)-V_B(\tau)\bigr).
$$

El factor es positivo, y, por tanto, la diferencia tiene el mismo signo en ambas fechas. En particular, si es cero en una fecha, es cero en ambas.
:::
::::

:::esempio{titolo="Elegir una fecha que simplifique el cálculo"}
Comparar un pago de $1000$ euros hoy con un pago de $1210$ euros dentro de dos años a un tipo de interés compuesto anual del $10\%$. Con el final del segundo año como fecha focal, el primer pago vale $1000q^2=1210$ euros y el segundo ya está valorado en $1210$ euros. En la fecha intermedia, cada uno valdría $1100$ euros. Elegir una de las fechas de pago existentes como fecha focal deja al menos una cantidad que no requiere ajuste.
:::

:::attenzione
La independencia de la fecha de valoración requiere una ley de capitalización multiplicativa. Considerar el interés simple en $10\%$ por año, con el factor $1+i(t-s)$ entre las fechas $s$ y $t$. Un pago de $100$ euros hoy y un pago de $120$ euros en dos años valen cada uno $120$ euros en el momento $2$. En el instante $1$, el primero vale $110$ euros y el segundo $\dfrac{120}{1{,}1}\approx109{,}09$ euros. Los resultados difieren porque $1{,}1^2=1{,}21$, mientras que el factor de interés simple de dos años es $1{,}2$.

::grafico{f="100*(1+0.1*x)" curve="t,120/(1+0.1*(2-t)),0,2" xmin=0 xmax=2.3 ymin=94 ymax=124 nomi="t,euro" legenda="100(1+0{,}1t);\dfrac{120}{1+0{,}1(2-t)}" punti="0,100,pieno;2,120,pieno;1,110,pieno;1,109.09,vuoto" segmenti="1,94,1,110" titolo="Valores en el momento $t$, al 10 % de interés simple, de 100 euros disponibles hoy y 120 euros en el momento 2. Las curvas se encuentran en $t=0$ y $t=2$. A $t=1$, los valores son 110 euros y 109,09 euros."}
:::

:::osservazione
La equivalencia a una tasa dada no implica equivalencia a otra tasa. Un pago de $1210$ euros en dos años y un pago de $1000$ euros hoy tienen el mismo valor en $10\%$. A los $5\%$ años, el primer pago tiene un valor actual de $\dfrac{1210}{1{,}05^2}\approx1097{,}51$ euros. El segundo sigue siendo un valor de $1000$ euros porque su fecha de pago es la fecha de valoración. Cambiar la fecha a una tasa fija multiplica cada término por el mismo factor. Cambiar la tasa afecta a cada término de manera diferente según su fecha de pago.
:::

## Reemplazar deudas y encontrar pagos desconocidos

:::definizione{#capitale-unico titolo="Un pago único equivalente"}
Aquí un calendario de deudas utiliza cantidades positivas para representar las sumas adeudadas. Si usamos flujos de caja con signo desde la perspectiva del prestatario, cada cantidad tiene el signo opuesto, incluido el pago de reemplazo. En el caso de los intereses compuestos a tipo constante $i>-1$, un solo pago $X$ en una fecha determinada $T$ equivale a las deudas $(t_k,C_k)$ si

$$
X=\sum_{k=1}^{n}C_k q^{T-t_k}.
$$

La ecuación valora las cantidades directamente en la fecha $T$. Si una cuota se paga antes, su valor debe acumularse a $T$ y restarse del valor de las deudas en esa fecha.
:::

:::esempio{titolo="El saldo después de un pago parcial"}
Una deuda de $1210$ euros se debe en dos años. El prestatario paga $500$ euros después de un año y aplaza el saldo $X$ al tercer año. A un tipo de interés compuesto anual del $10\%$, la ecuación en la fecha de vencimiento original es

$$
\begin{aligned}
1210&=500q+Xq^{-1}\\[6pt]
X&=q(1210-500q)\\[6pt]
 &=1{,}1(1210-550)=726.
\end{aligned}
$$

Al final del segundo año el pago parcial es de $550$ euros, y, por tanto, el saldo pendiente es de $660$ euros. Un año después, ese saldo vale $726$ euros. En la fecha inicial el calendario de pagos original es de $1210q^{-2}=1000$ euros. El nuevo calendario tiene el mismo valor, dado que su valor actual es de $500q^{-1}+726q^{-3}=1000$ euros.

::grafico{assi=0 uguale=1 xmin=-0.4 xmax=4.6 ymin=-2.6 ymax=0.45 linee="-0.2,0 4.2,0;0,-0.07 0,0.07;1,-0.07 1,0.07;2,-0.07 2,0.07;3,-0.07 3,0.07;4,-0.07 4,0.07;-0.2,-1.7 4.2,-1.7;0,-1.77 0,-1.63;1,-1.77 1,-1.63;2,-1.77 2,-1.63;3,-1.77 3,-1.63;4,-1.77 4,-1.63" vettori="4.1,0,4.45,0;4.1,-1.7,4.45,-1.7;2,0,2,-1.21,1210;1,-1.7,1,-2.2,500;3,-1.7,3,-2.426,726" unicolore=1 etichette="4.3,0.15,t;-0.05,0.15,0;0.95,0.15,1;1.95,0.15,2;2.95,0.15,3;3.95,0.15,4;4.3,-1.55,t;-0.05,-1.55,0;0.95,-1.55,1;1.95,-1.55,2;2.95,-1.55,3;3.95,-1.55,4" titolo="Las flechas hacia abajo muestran los pagos del prestatario en euros. La línea de tiempo superior muestra el pago original de 1210 euros en el momento 2. La línea de tiempo inferior muestra los pagos de reemplazo de 500 euros en el momento 1 y 726 euros en el momento 3."}
:::

:::osservazione
Si los pagos de sustitución son $a_1X,\ldots,a_mX$ en las fechas $s_1,\ldots,s_m$, con coeficientes $a_j>0$ especificados, se puede factorizar el $X$ desconocido. Escribir $V_{\mathrm{deudas}}(0)$ por el valor actual del calendario original da

$$
X=\frac{V_{\mathrm{deudas}}(0)}
{\sum_{j=1}^{m} a_j q^{-s_j}}.
$$

Para dos pagos iguales los coeficientes son ambos $1$. Si el segundo pago debe ser el doble del primero, sus coeficientes son $1$ y $2$, respectivamente. Tal condición es necesaria para determinar las dos cantidades individuales a partir de una única ecuación de valor.
:::

:::esempio{titolo="Valoración de un calendario de pagos proporcionales"}
Una deuda de $310$ euros vencida en el momento $1$ se sustituye por dos pagos. La primera, en el instante $0$, es $X$ y la segunda, en el instante $2$, es $2X$. A un tipo de interés compuesto anual del $10\%$, la ecuación de valor en el instante $1$ es $310=qX+2q^{-1}X$. El coeficiente de $X$ es $\dfrac{321}{110}$, y, por tanto, el primer pago es $\dfrac{34100}{321}\approx106{,}23$ euros y el segundo es el doble de ese valor exacto. En los contratos que especifican cantidades al céntimo más cercano, cualquier diferencia de redondeo se liquida en el pago final.

::grafico{assi=0 uguale=1 xmin=-0.4 xmax=3.6 ymin=-2.9 ymax=0.45 linee="-0.2,0 3.2,0;0,-0.07 0,0.07;1,-0.07 1,0.07;2,-0.07 2,0.07;3,-0.07 3,0.07;-0.2,-1.6 3.2,-1.6;0,-1.67 0,-1.53;1,-1.67 1,-1.53;2,-1.67 2,-1.53;3,-1.67 3,-1.53" vettori="3.1,0,3.45,0;3.1,-1.6,3.45,-1.6;1,0,1,-1.24,310;0,-1.6,0,-2.025,X;2,-1.6,2,-2.45,2X" unicolore=1 etichette="3.3,0.15,t;-0.05,0.15,0;0.95,0.15,1;1.95,0.15,2;2.95,0.15,3;3.3,-1.45,t;-0.05,-1.45,0;0.95,-1.45,1;1.95,-1.45,2;2.95,-1.45,3" titolo="Las flechas hacia abajo muestran los pagos del prestatario. El cronograma superior muestra la deuda de 310 euros en el momento 1. El cronograma inferior muestra los pagos de $X$ en el momento 0 y $2X$ en el momento 2, donde $X\approx106{,}23$ euros."}
:::

## Encontrar la fecha de vencimiento común

:::definizione{#scadenza-comune titolo="Fecha de vencimiento equivalente para una cantidad especificada"}
Sea $X>0$ el pago de sustitución especificado y $V>0$ el valor actual del programa que se sustituye. Bajo el interés compuesto a una tasa constante $i>-1$, la **fecha de vencimiento común** es un tiempo $T$ para el cual $Xq^{-T}=V$. Si $i\ne0$, tomando logaritmos en $q^T=\dfrac{X}{V}$ da

$$
T=\frac{\log\!\left(\frac{X}{V}\right)}{\log q}.
$$

Dado que $\log q\ne0$, la solución real es única. Para $i>0$, la condición $T\ge0$ es equivalente a $X\ge V$. Para $-1<i<0$ la condición se hace $X\le V$ porque $\log q$ es negativo. Por cada fecha de vencimiento $i=0$ es equivalente si $X=V$, mientras que si $X\ne V$ no hay fecha de vencimiento equivalente.
:::

:::esempio{titolo="Cálculo del vencimiento a partir de potencias conocidas"}
El valor actual de un calendario de pagos es de $400$ euros. El importe de sustitución acordado es de $576$ euros y el tipo de interés compuesto anual es de $20\%$. Dado que $\dfrac{576}{400}=1{,}44=1{,}2^2$, un pago de $576$ euros es equivalente al final del segundo año.

::grafico{f="576*1.2^(-x);400" xmin=0 xmax=4.2 ymin=200 ymax=600 nomi="T,euro" legenda="576\cdot1{,}2^{-T};V=400" punti="2,400,pieno" segmenti="2,200,2,400" titolo="Valor actual de un pago de 576 euros en función de la fecha de vencimiento $T$, al 20 % de interés compuesto. La curva cruza el nivel $V=400$ en $T=2$."}

La relación entre la cantidad acordada y el valor actual es el factor de capitalización requerido. Si el contrato solo permite vencimientos de todo el año, una solución entre dos aniversarios no satisface esa restricción. El pago puede ser recalculado para una fecha admisible.
:::

## La fecha de vencimiento promedio equivalente

:::definizione{#scadenza-media titolo="Fecha de vencimiento para la suma de los importes nominales"}
Supongamos que $C_k>0$ son las cantidades en un calendario de pagos y $t_k\ge0$ sus fechas de vencimiento. La **fecha de vencimiento promedio equivalente** es la fecha de vencimiento equivalente cuando se elige la suma de los importes nominales $S=\sum_k C_k$ como pago de reemplazo. Bajo interés compuesto a una tasa constante $i>-1$, con $i\ne0$, se tiene

$$
q^{-T}=\sum_{k=1}^{n}w_k q^{-t_k},
\qquad w_k=\frac{C_k}{S}.
$$

Los pesos $w_k$ son positivos y suman uno. Por tanto, calculamos la media ponderada de los factores de descuento y encontramos la fecha con ese factor.
:::

::::teorema{titolo="Ubicación de la fecha de vencimiento promedio"}
Si todas las cantidades son positivas y $i\ne0$, la fecha de vencimiento promedio equivalente en el interés compuesto se encuentra entre la primera y la última fecha de vencimiento. Si al menos dos fechas difieren, el tiempo equivalente se encuentra estrictamente dentro del intervalo.

:::dimostrazione
El factor $q^{-T}$ es un promedio ponderado de los factores $q^{-t_k}$, y, por tanto, se encuentra entre su mínimo y máximo. Si las fechas difieren, ambas desigualdades son estrictas porque cada peso es positivo. Dado que $q\ne1$, la función $t\mapsto q^{-t}$ es estrictamente monótona y empareja los factores intermedios con exactamente las fechas intermedias.
:::
::::

:::esempio{titolo="Comparación con la media aritmética"}
Reemplazar $100$ euros hoy y $100$ euros en dos años con $200$ euros en la fecha de vencimiento promedio. A un tipo de interés compuesto del $10\%$, $q^{-T}=\dfrac{1+q^{-2}}{2}=\dfrac{221}{242}$. Esto nos da $T=\dfrac{\log\!\left(\frac{242}{221}\right)}{\log(1{,}1)}\approx0{,}9524$ años. Bajo descuento comercial a $10\%$, el valor actual es en cambio de $100+100(1-0{,}1\cdot2)=180$ euros. La ecuación $200(1-0{,}1T)=180$ da $T=1$ años.

::grafico{f="1.1^(-x)" xmin=-0.15 xmax=2.3 ymin=0.78 ymax=1.04 nomi="t,fattore" legenda="1{,}1^{-t}" segmenti="0,1,2,0.82645;0.9524,0.78,0.9524,0.91322;1,0.78,1,0.91322" punti="0,1,pieno;2,0.82645,pieno;1,0.91322,vuoto;0.9524,0.91322,pieno" etichette="0.84,0.795,T;1.03,0.795,1" titolo="La cuerda une los factores de descuento de los dos vencimientos. Su punto medio tiene ordenada $\dfrac{221}{242}$ y abscisa 1. La curva alcanza esa misma altura en $T\approx0{,}9524$."}
:::

:::osservazione
Bajo descuento comercial a una tasa $d\ne0$, con factores de descuento positivos desde el tiempo cero, el valor en el tiempo cero de una cantidad $S$ debida en el instante $T$ es $S(1-dT)$. Equiparar esto a $\sum_k C_k(1-dt_k)$ cancela las cantidades nominales y el factor $d$. Esto da la media aritmética ponderada $\bar t=\sum_k w_k t_k$. Bajo interés compuesto, se obtiene la misma media en el límite de $i\to0$. Para ver esto, se establece $z=\log q$ y se observa que la función $-\log\!\left(\sum_k w_k e^{-zt_k}\right)$ es cero en $z=0$ y tiene derivada $\bar t$ allí. La relación de esa función a $z$ tiende, por tanto, a $\bar t$.
:::

:::osservazione
Bajo interés compuesto a una tasa positiva, si al menos dos fechas de vencimiento difieren, la fecha de vencimiento promedio equivalente precede a la media aritmética ponderada de las fechas. La función $t\mapsto q^{-t}$ es estrictamente convexa porque su segunda derivada es $(\log q)^2q^{-t}>0$. La desigualdad de Jensen da $q^{-\bar t}<\sum_k w_kq^{-t_k}=q^{-T}$. Dado que el factor de descuento está disminuyendo, se sigue que $T<\bar t$. Esto explica la dirección de la diferencia en el ejemplo con dos pagos de $100$ euros. La media aritmética ponderada sigue siendo una buena aproximación cuando la tasa es cercana a cero.
:::

:::attenzione
Las fechas de vencimiento limitan la fecha de vencimiento promedio solo cuando las ponderaciones son positivas. Considerar un cobro de $200$ euros hoy y un desembolso de $100$ euros en un año. Su importe firmado es de $100$ euros. En $10\%$, el flujo tiene un valor actual de $200-\dfrac{100}{1{,}1}\approx109{,}09$ euros. Un único pago de $100$ euros con un valor actual superior a $100$ debe preceder al tiempo cero. El desembolso tiene un peso negativo y, por tanto, el promedio ponderado de los factores puede estar fuera del rango de los factores originales.
:::

## Tipos efectivos variables por período

:::definizione{#tassi-variabili titolo="Producto de los factores de capitalización periódica"}
Considerar una secuencia de fechas enteras. Sea $i_h>-1$ la tasa efectiva para el período de $h-1$ a $h$, y sea $q_h=1+i_h$ su factor de capitalización. Entre las fechas de enteros $s<t$, el factor global es

$$
r(s,t)=\prod_{h=s+1}^{t}q_h.
$$

El primer factor es $q_{s+1}$ porque el principal está disponible al final del período $s$. Para descontar una cantidad de $t$ a $s$, divida por el mismo producto. Un depósito intermedio solo gana intereses en los períodos posteriores a su fecha de depósito.
:::

:::esempio{titolo="Un depósito adicional en una cuenta"}
Una cuenta comienza con $1000$ euros. Otros $200$ euros se depositan al final del primer año. Las tasas efectivas para los dos primeros años son $5\%$ y $10\%$, respectivamente. Inmediatamente antes del depósito el saldo es de $1050$ euros, y, por tanto, inmediatamente después es de $1250$ euros. Al final del segundo año el saldo es de $1250\cdot1{,}1=1375$ euros. También podemos calcularlo rastreando las dos cantidades por separado. El capital inicial crece a $1000\cdot1{,}05\cdot1{,}1=1155$ euros, mientras que el depósito en el momento $1$ crece a $200\cdot1{,}1=220$ euros.

::grafico{curve="t,1000*1.05^t,0,1;t,1250*1.1^(t-1),1,2" xmin=0 xmax=2.3 ymin=900 ymax=1400 nomi="t,euro" legenda="\text{Primer año, }5\%;\text{Segundo año, }10\%" punti="0,1000,pieno;1,1050,vuoto;1,1250,pieno;2,1375,pieno" segmenti="1,1050,1,1250" titolo="Saldo de la cuenta. El tramo vertical en el momento 1 representa el depósito de 200 euros que eleva el saldo de 1050 a 1250 euros. Al final del segundo año el saldo es de 1375 euros."}
:::

:::osservazione
Sin depósitos intermedios, invertir el orden de los factores deja su producto sin cambios. En el ejemplo de la cuenta, invertir las tasas hace que el depósito adicional gane $5\%$, y, por tanto, su valor final se convierte en $210$ euros. El capital inicial sigue creciendo hasta los $1155$ euros, y, por tanto, el saldo de cierre cae hasta los $1365$ euros. La tasa anual constante equivalente a un producto de $n$ factores se encuentra elevando el producto a la potencia $\dfrac{1}{n}$ y restando uno.
:::

## Factores de capitalización entre dos fechas

:::definizione{#leggi-due-variabili titolo="Ley de capitalización de dos fechas"}
El **factor de capitalización** $r(s,t)>0$ es el valor en el instante $t$ de un euro disponible en el instante $s\le t$. Se supone que $r(t,t)=1$. La ley es multiplicativa si, por cada $s\le t\le u$,

$$
r(s,u)=r(s,t)r(t,u).
$$

Esto indica que pasar directamente de $s$ a $u$ da el mismo valor que moverse en dos pasos. A diferencia del factor $q^{t-s}$ bajo el interés compuesto de tasa constante, una ley de dos fechas puede asignar diferentes factores a intervalos de igual longitud.
:::

::::teorema{titolo="Representación por una cuenta con saldo inicial unitario"}
Sea $r$ una ley de capitalización positiva con $r(t,t)=1$ para las fechas $t\ge0$. La ley es multiplicativa si y solo si hay una función positiva $a(t)$ con $a(0)=1$ tal que $r(s,t)=\dfrac{a(t)}{a(s)}$ por $s\le t$.

:::dimostrazione
Si la ley es multiplicativa, define $a(t)=r(0,t)$. La multiplicatividad da $a(t)=a(s)r(s,t)$. Dado que $a(s)>0$, dividiendo por $a(s)$ da la relación requerida. Por el contrario, si se mantiene la representación, el producto $r(s,t)r(t,u)$ es igual a $\dfrac{a(t)}{a(s)}\dfrac{a(u)}{a(t)}=\dfrac{a(u)}{a(s)}=r(s,u)$.
:::
::::

:::esempio{titolo="Valoración con una ley de capitalización variable en el tiempo"}
Supongamos que $a(1)=1{,}05$, $a(2)=1{,}155$ y $a(3)=1{,}21275$. El valor en el momento $2$ de $210$ euros recibidos en el momento $1$ y $315$ euros recibidos en el momento $3$ es

$$
210\frac{a(2)}{a(1)}+315\frac{a(2)}{a(3)}
=210\cdot1{,}1+\frac{315}{1{,}05}=531.
$$

Cuando se valora una cantidad $C$ adeudada en el momento $t$ en la fecha de enfoque, su contribución contiene el factor $a(\tau)$. Cada pago en el calendario comparte este factor. En consecuencia, el valor del calendario es $V(\tau)=a(\tau)\sum_k\dfrac{C_k}{a(t_k)}$, y un cambio de fecha de valoración conserva la equivalencia incluso cuando las tasas varían, siempre que la ley sea multiplicativa.
:::

:::richiamo{titolo="Fuerza de interés determinista"}
Si $\delta(t)$ es la fuerza de interés y es integrable en los intervalos considerados, el factor de $s$ a $t$ es $r(s,t)=\exp\!\left(\int_s^t\delta(u)\,\mathrm du\right)$. La aditividad de la integral sobre intervalos adyacentes implica la multiplicatividad de los factores. Si la fuerza es $\delta_1$ por un año y $\delta_2$ por el año siguiente, el factor de dos años es $e^{\delta_1+\delta_2}$.
:::

:::osservazione
Dados los factores de descuento $v(0,s)=a(s)^{-1}$ y $v(0,t)=a(t)^{-1}$ desde el tiempo cero, el valor en el instante $s$ de un euro disponible en el instante $t$ es $\dfrac{v(0,t)}{v(0,s)}$. Por ejemplo, si $v(0,1)=0{,}96$ y $v(0,3)=0{,}864$, un euro en el momento $3$ vale $0{,}9$ euros en el momento $1$. De hecho, $0{,}9$ euros en el momento $1$ y un euro en el momento $3$ valen cada uno $0{,}864$ euros hoy. En el capítulo sobre la estructura temporal de los tipos de interés se utilizan estos cocientes para calcular los factores a plazo.
:::

## Comparación de los calendarios de pagos

:::definizione{#confronto-operazioni titolo="Comparación en una fecha común"}
Para comparar dos calendarios de pagos, tome la perspectiva de la misma parte, aplique la misma ley de capitalización y valor ambos en la misma fecha. Un prestatario que elige entre flujos que consisten solo en pagos puede expresar ambos costes como cantidades positivas. El calendario de pagos con el menor coste actual es menos costeso. Si los flujos de caja del prestatario están firmados, el programa menos costeso tiene el valor algebraico más alto porque los desembolsos son negativos.
:::

:::esempio{titolo="Tipo de equilibrio entre dos pagos"}
Un proveedor pide $500$ euros hoy o $550$ euros en un año. A un tipo de interés compuesto anual del $10\%$, el valor actual del pago aplazado es de $550q^{-1}=500$ euros, por lo que ambos calendarios son equivalentes. A los $5\%$ años, el pago diferido tiene un valor aproximado de $523{,}81$ euros y el pago inmediato cuesta menos. A los $15\%$ años, el pago diferido tiene un valor aproximado de $478{,}26$ euros y cuesta menos que el pago inmediato. La tasa de equilibrio depende de la relación de las dos cantidades, mientras que el coste actual del pago diferido disminuye a medida que la tasa aumenta.

::grafico{f="550/(1+x/100);500" xmin=0 xmax=20 ymin=400 ymax=600 nomi="i,euro" legenda="\dfrac{550}{1+i};500" punti="10,500,pieno;5,523.81,vuoto;15,478.26,vuoto" segmenti="10,400,10,500" titolo="Coste actual de un pago aplazado de 550 euros en función del tipo anual $i$, expresado como porcentaje en el eje horizontal. La segunda línea indica el coste del pago inmediato. Las líneas se cortan en el 10 %."}
:::

:::osservazione
Si un calendario incluye una comisión inmediata o un gasto en una fecha posterior, el coste ingresa la valoración en la fecha en que ocurre. En el ejemplo del proveedor, añadir una comisión inicial de $20$ euros al pago diferido eleva su coste actual de $500$ a $520$ euros a un ritmo de $10\%$. Por tanto, la comparación de costes incluye flujos de caja adicionales en sus propias fechas. El capítulo sobre evaluación de inversiones aplica el mismo método de valoración a los proyectos con gastos y cobros.
:::
