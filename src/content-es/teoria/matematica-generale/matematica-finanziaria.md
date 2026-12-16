---
titolo: "Capitalización, rentas y amortización de préstamos"
sommario: "Cómo crece un capital con la capitalización simple, compuesta y continua, cómo se llevan los importes a una misma fecha mediante el valor actual y los tipos de interés equivalentes, cómo se valoran las rentas y los planes de amortización y cómo se evalúa una inversión mediante el VAN y la TIR."
---

## Interés simple e interés compuesto

:::definizione{#capitale-montante titolo="Capital, interés y montante"}
Quien presta hoy un **capital** $C$ recibe al cabo de un tiempo $t$, medido en años, una suma mayor, el **montante** $M$. La diferencia $I = M - C$ es el **interés**, es decir, la compensación por haber renunciado a disponer del dinero. El **tipo de interés anual** $i$ es el interés que produce en un año un capital de $1$ euro y se expresa como número decimal o como porcentaje. Por ejemplo, $i = 0{,}05$ equivale a $i = 5\%$. El **factor de capitalización** es el cociente $\dfrac{M}{C}$, es decir, el valor que tiene al cabo de un tiempo $t$ la inversión de $1$ euro realizada hoy. La ley que expresa ese factor en función de $t$ se llama **régimen de capitalización**. Los dos regímenes que se utilizan en la práctica se diferencian por el tratamiento de los intereses ya devengados.
:::

:::definizione{#interesse-semplice titolo="Capitalización simple"}
En la **capitalización simple**, el interés es proporcional al capital y al tiempo, $I = C\,i\,t$, por lo que el montante es
$$
M = C\,(1 + i\,t), \qquad t \geq 0 .
$$
Los intereses devengados no generan a su vez intereses, por lo que el capital produce cada año el mismo interés $C\,i$ y el montante es una función lineal del tiempo, de pendiente $C\,i$. Este régimen se utiliza en operaciones de duración inferior a un año. Un capital de $2000$ euros al $4\%$ durante $3$ años produce un interés de $2000 \cdot 0{,}04 \cdot 3 = 240$ euros, por lo que el montante es de $2240$ euros. Para $9$ meses se toma $t = \dfrac{9}{12} = \dfrac{3}{4}$ y el interés es de $60$ euros.
:::

:::definizione{#interesse-composto titolo="Capitalización compuesta"}
En la **capitalización compuesta**, los intereses devengados al final de cada año se añaden al capital y generan intereses en los años siguientes. Por tanto, al final de cada año el montante se multiplica por $1 + i$ y al cabo de $n$ años vale $C\,(1 + i)^{n}$, es decir, es un término de una progresión geométrica de razón $1 + i$. La fórmula se extiende a cualquier plazo $t \geq 0$ y queda
$$
M = C\,(1 + i)^{t} .
$$
El montante es una función exponencial del tiempo. Con $C = 2000$ euros e $i = 4\%$, al cabo de $3$ años se tienen $M = 2000 \cdot 1{,}04^{3} = 2249{,}73$ euros, es decir, $9{,}73$ euros más que en la capitalización simple. La diferencia se debe a los intereses que han generado los intereses de los dos primeros años.

::grafico{f="1000*1.1^x+0*sqrt(x);1000*(1+0.1*x)+0*sqrt(x)" punti="1,1100,pieno" xmin=-1 xmax=5 ymin=-200 ymax=1800 nomi="t,M" legenda="M = 1000 \cdot 1{,}1^{t};M = 1000\,(1 + 0{,}1\,t)" titolo="Montante de $1000$ euros al $10\%$ anual en capitalización compuesta y simple. Los dos montantes coinciden para $t = 1$"}

:::

:::teorema{#confronto-regimi titolo="Comparación de los dos regímenes"}
Sea $i > 0$. Entonces
$$
\begin{cases}
(1 + i)^{t} < 1 + i\,t & \text{si } 0 < t < 1 , \\[4pt]
(1 + i)^{t} > 1 + i\,t & \text{si } t > 1 ,
\end{cases}
$$
y los dos factores de capitalización coinciden para $t = 0$ y para $t = 1$. El resultado se deduce de la convexidad de la función exponencial, que se estudia en el tema sobre el estudio de funciones y la optimización. En efecto, la gráfica de $(1 + i)^{t}$ queda por debajo de la recta que pasa por los puntos de abscisas $0$ y $1$ entre esos dos puntos, y por encima fuera de ese intervalo. Por tanto, para plazos inferiores a un año, la capitalización simple da un montante mayor. Con $1000$ euros al $10\%$ durante seis meses se obtienen $1050$ euros en régimen simple y $1000 \cdot \sqrt{1{,}1} \approx 1048{,}81$ euros en régimen compuesto.
:::

## Valor actual y descuento

:::definizione{#valore-attuale titolo="Valor actual"}
El **valor actual** $V$ de un importe $M$ disponible dentro de $t$ años es el capital que, invertido hoy, produce un montante $M$ al cabo de un tiempo $t$. Se obtiene despejando $C$ en la fórmula del montante
$$
V = M\,(1 + i)^{-t} \quad \text{(capitalización compuesta)},
\qquad
V = \frac{M}{1 + i\,t} \quad \text{(capitalización simple)} .
$$
El paso de $M$ a $V$ se llama **actualización** y el número $v = \dfrac{1}{1 + i}$ es el **factor de descuento** anual, con el que se obtiene $V = M\,v^{t}$. El valor actual permite comparar importes disponibles en fechas distintas al llevarlos todos a la fecha de hoy. Al $3\%$ de interés compuesto, $5000$ euros disponibles dentro de $4$ años valen hoy $5000 \cdot 1{,}03^{-4} \approx 4442{,}44$ euros. Como $0 < v < 1$, el valor actual disminuye a medida que se aleja el vencimiento y tiende a $0$ cuando $t \to +\infty$.

::grafico{f="1000*1.05^(-x)+0*sqrt(x);1000*1.1^(-x)+0*sqrt(x)" xmin=-4 xmax=36 ymin=-125 ymax=1125 nomi="t,V" legenda="V = 1000 \cdot 1{,}05^{-t};V = 1000 \cdot 1{,}1^{-t}" titolo="Valor actual de $1000$ euros disponibles dentro de $t$ años, al $5\%$ y al $10\%$. Cuanto mayor es el tipo de interés, menor es el valor actual"}

:::

:::definizione{#sconto titolo="Descuento y tipo de descuento"}
El **descuento** es la diferencia $D = M - V$ entre el importe al vencimiento y su valor actual. Es el interés desde el punto de vista de quien adelanta el pago. El **tipo de descuento anual** $d$ es el descuento sobre $1$ euro exigible dentro de un año, por lo que
$$
d = 1 - v = 1 - \frac{1}{1 + i} = \frac{i}{1 + i} .
$$
En el **descuento comercial**, que se utiliza en operaciones a corto plazo, el descuento es proporcional al importe y al tiempo, $D = M\,d\,t$, por lo que
$$
V = M\,(1 - d\,t), \qquad 0 \leq t < \frac{1}{d} .
$$
La restricción sobre $t$ garantiza que el valor actual sea positivo. Una letra de cambio de $5000$ euros con vencimiento dentro de $9$ meses, descontada hoy al tipo de descuento comercial $d = 4\%$, tiene un valor actual de $5000 \left( 1 - 0{,}04 \cdot \dfrac{3}{4} \right) = 4850$ euros. Con el descuento racional, es decir, la actualización en régimen simple, y el tipo de interés $i = 4\%$ se obtendrían $\dfrac{5000}{1{,}03} \approx 4854{,}37$ euros.
:::

:::teorema{#tempo-e-tasso titolo="El plazo y el tipo de interés como incógnitas"}
En capitalización compuesta, dados $C$, $M$ con $M > C > 0$ y el tipo de interés $i > 0$, el tiempo necesario para que $C$ se convierta en $M$ es
$$
t = \frac{\ln \dfrac{M}{C}}{\ln(1 + i)} ;
$$
y, dados $C$, $M$ y $t > 0$, el tipo de interés que los relaciona es
$$
i = \left( \frac{M}{C} \right)^{\frac{1}{t}} - 1 .
$$
Las fórmulas se deducen de $(1 + i)^{t} = \dfrac{M}{C}$ al tomar el logaritmo de ambos miembros en el primer caso y la raíz de índice $t$ en el segundo, como en el tema sobre funciones reales y modelos económicos. Por ejemplo, $1000$ euros al $4\%$ se convierten en $1500$ euros al cabo de $t = \dfrac{\ln 1{,}5}{\ln 1{,}04} \approx 10{,}34$ años, y un capital que en $2$ años pasa de $1000$ a $1210$ euros se ha invertido al tipo de interés $\sqrt{1{,}21} - 1 = 10\%$.
:::

## Tipos de interés equivalentes y tipo nominal

:::definizione{#tassi-equivalenti titolo="Tipos de interés equivalentes"}
Se divide el año en $k$ periodos iguales (por ejemplo, $k = 2$ para los semestres, $k = 4$ para los trimestres y $k = 12$ para los meses). El tipo de interés por periodo $i_k$ es **equivalente** al tipo anual $i$ si un capital invertido durante un año produce el mismo montante en ambos casos, es decir, si
$$
(1 + i_k)^{k} = 1 + i .
$$
En otras palabras, se obtiene el mismo resultado al capitalizar $k$ veces al año al tipo $i_k$ que al capitalizar una sola vez al tipo $i$. Al despejar cada tipo de interés se obtienen las fórmulas de conversión
$$
i_k = (1 + i)^{\frac{1}{k}} - 1,
\qquad
i = (1 + i_k)^{k} - 1 .
$$
El tipo anual del $8{,}16\%$ equivale al tipo semestral $i_2 = \sqrt{1{,}0816} - 1 = 4\%$. El tipo mensual equivalente al $6\%$ anual es $1{,}06^{\frac{1}{12}} - 1 \approx 0{,}487\%$, algo menos de $\dfrac{6\%}{12} = 0{,}5\%$. En cambio, en capitalización simple los tipos equivalentes son proporcionales, $i_k = \dfrac{i}{k}$, porque el montante es una función lineal del tiempo.
:::

:::definizione{#tasso-nominale titolo="Tipo nominal convertible k veces al año"}
El **tipo nominal anual convertible** $k$ veces es el número $j_k = k\,i_k$, es decir, el tipo de interés por periodo multiplicado por el número de periodos del año. Es el tipo de interés nominal (TIN) que figura en los contratos. El tipo efectivo anual $i$, que en ausencia de gastos coincide con la tasa anual equivalente (TAE), es el tipo anual equivalente al tipo de cada periodo
$$
i = \left( 1 + \frac{j_k}{k} \right)^{k} - 1 .
$$
Como el desarrollo de $\left( 1 + \dfrac{j_k}{k} \right)^{k}$ mediante el binomio de Newton contiene, además de $1 + j_k$, otros términos positivos, para $k \geq 2$ el tipo efectivo es mayor que el nominal. Una cuenta que remunera los depósitos al $12\%$ nominal con capitalización mensual aplica cada mes el $1\%$, por lo que el tipo efectivo es $1{,}01^{12} - 1 \approx 12{,}68\%$. Al tipo nominal del $8\%$ convertible trimestralmente le corresponde el tipo efectivo $1{,}02^{4} - 1 \approx 8{,}24\%$.
:::

## Capitalización continua

:::richiamo{titolo="Límites notables"}
Para todo número real $r$ se cumple
$$
\lim_{x \to +\infty} \left( 1 + \frac{r}{x} \right)^{x} = e^{r} .
$$
:::

::::teorema{#capitalizzazione-continua titolo="Capitalización continua"}
Sea $\delta > 0$ un tipo nominal anual. Si se capitaliza $k$ veces al año al tipo de interés por periodo $\dfrac{\delta}{k}$, al aumentar $k$ el montante de un capital $C$ al cabo de $t$ años tiende a
$$
M = C\,e^{\delta t} .
$$
Esta ley se llama **capitalización continua** y $\delta$ es el **tipo de interés instantáneo**. La capitalización continua equivale a la capitalización compuesta al tipo anual $i$ cuando $e^{\delta} = 1 + i$, es decir, cuando
$$
\delta = \ln(1 + i),
\qquad
i = e^{\delta} - 1 .
$$
Al tipo nominal del $12\%$ se obtienen, al cabo de un año, $1120$ euros por cada $1000$ euros si se capitaliza una sola vez, $1126{,}83$ euros si se capitaliza cada mes y $1000\,e^{0{,}12} \approx 1127{,}50$ euros si se capitaliza de forma continua. Al tipo anual del $5\%$ le corresponde el tipo instantáneo $\delta = \ln 1{,}05 \approx 4{,}879\%$. La capitalización continua se utiliza en los modelos teóricos porque la función $e^{\delta t}$ es fácil de derivar y de integrar, como en el cálculo del valor actual de un flujo continuo que se estudia en el tema de cálculo integral.

::grafico{punti="1,1120,pieno;2,1123.6,pieno;3,1124.864,pieno;4,1125.509,pieno;5,1125.882,pieno;6,1126.162,pieno;7,1126.351,pieno;8,1126.493,pieno;9,1126.603,pieno;10,1126.691,pieno;11,1126.763,pieno;12,1126.825,pieno" asintoti="y=1127.497" xmin=-2 xmax=14 ymin=1116 ymax=1130 nomi="k,M" titolo="Montante al cabo de un año de $1000$ euros al tipo nominal del $12\%$ con $k$ capitalizaciones al año. Los valores aumentan con $k$ y se aproximan a $1000\,e^{0{,}12} \approx 1127{,}50$ euros"}

:::dimostrazione
La idea es escribir el montante al cabo de $t$ años como potencia de una expresión a la que se aplica el límite notable. En $t$ años hay $k\,t$ periodos, por lo que el montante es
$$
C \left( 1 + \frac{\delta}{k} \right)^{k t} = C \left[ \left( 1 + \frac{\delta}{k} \right)^{k} \right]^{t} .
$$
Por el límite notable con $r = \delta$, la expresión entre corchetes tiende a $e^{\delta}$ cuando $k \to +\infty$. Como la función $y \mapsto y^{t}$ es continua, el montante tiende a $C\,(e^{\delta})^{t} = C\,e^{\delta t}$. La equivalencia con el tipo anual $i$ exige que los dos montantes coincidan al cabo de un año, es decir, que $e^{\delta} = 1 + i$. Al tomar el logaritmo se obtiene $\delta = \ln(1 + i)$ y, por tanto, $e^{\delta t} = (1 + i)^{t}$ para todo $t$.
:::
::::

## Equivalencia financiera y vencimiento medio

:::definizione{#equivalenza-finanziaria titolo="Equivalencia financiera"}
Dos importes, $C_1$ disponible en el instante $t_1$ y $C_2$ disponible en el instante $t_2$, son **financieramente equivalentes** al tipo de interés $i$ en régimen compuesto si tienen el mismo valor actual, es decir, si
$$
C_1\,(1 + i)^{-t_1} = C_2\,(1 + i)^{-t_2} .
$$
En general, dos conjuntos de importes son equivalentes si coinciden las sumas de sus valores actuales. La equivalencia permite sustituir un plan de pagos por otro sin que ninguna de las dos partes obtenga ventaja. Al $5\%$, $1000$ euros dentro de un año equivalen a $1050$ euros dentro de dos años, porque $1000 \cdot 1{,}05^{-1} = 1050 \cdot 1{,}05^{-2}$.
:::

::::teorema{#equivalenza-data titolo="Independencia de la fecha de valoración"}
En capitalización compuesta, si dos conjuntos de importes tienen el mismo valor en una fecha $\tau$, también tienen el mismo valor en cualquier otra fecha.

Por esta razón, la equivalencia puede definirse utilizando únicamente el valor actual. Al resolver problemas se puede elegir la fecha de comparación más cómoda, por ejemplo, la del vencimiento del último pago, y evitar así los exponentes negativos.

:::dimostrazione
La idea es que trasladar todos los importes de una fecha a otra equivale a multiplicarlos por un mismo factor. El valor en $\tau$ de un importe $C_h$ disponible en el instante $t_h$ es $C_h\,(1 + i)^{\tau - t_h}$, tanto para $t_h \leq \tau$ (montante) como para $t_h > \tau$ (valor actual). Se cumple
$$
\sum_h C_h\,(1 + i)^{\tau' - t_h} = (1 + i)^{\tau' - \tau} \sum_h C_h\,(1 + i)^{\tau - t_h} ,
$$
por lo que el valor en $\tau'$ de cada conjunto es su valor en $\tau$ multiplicado por $(1 + i)^{\tau' - \tau}$. Si coinciden los valores en $\tau$, también coinciden los valores en $\tau'$.
:::
::::

:::attenzione
En capitalización simple la equivalencia *depende* de la fecha elegida. Al $10\%$ de interés simple, $1000$ euros hoy y $1100$ euros dentro de un año tienen el mismo valor en la fecha $1$, porque $1000 \cdot (1 + 0{,}1) = 1100$. En cambio, en la fecha $2$ el primer importe vale $1000 \cdot (1 + 0{,}2) = 1200$ euros y el segundo, $1100 \cdot (1 + 0{,}1) = 1210$ euros, por lo que los dos importes ya no son equivalentes.
:::

:::definizione{#scadenza-media titolo="Vencimiento medio"}
Sean $C_1, \dots, C_n$ importes positivos disponibles en los instantes $t_1, \dots, t_n$. La suma de los importes es $S = C_1 + \dots + C_n$. El **vencimiento medio** es el instante $t^*$ en el que un pago único de $S$ equivale al conjunto de los pagos. En régimen compuesto la condición es
$$
S\,(1 + i)^{-t^*} = \sum_{h=1}^{n} C_h\,(1 + i)^{-t_h} ,
$$
y al tomar el logaritmo se obtiene
$$
t^* = \frac{\ln S - \ln \displaystyle\sum_{h=1}^{n} C_h\,(1 + i)^{-t_h}}{\ln(1 + i)} .
$$
El vencimiento medio permite sustituir varias deudas por un único pago del mismo importe total. Si se deben $2000$ euros dentro de un año y $3000$ euros dentro de tres años y se toma $i = 5\%$, el valor actual de las dos deudas es de $2000 \cdot 1{,}05^{-1} + 3000 \cdot 1{,}05^{-3} \approx 4496{,}27$ euros, por lo que
$$
t^* = \frac{\ln 5000 - \ln 4496{,}27}{\ln 1{,}05} \approx 2{,}18 \text{ años} .
$$
:::

:::teorema{#scadenza-media-aritmetica titolo="Vencimiento medio con descuento comercial"}
Si los importes se actualizan mediante el descuento comercial a un tipo $d$ y todos los plazos son menores que $\dfrac{1}{d}$, el vencimiento medio es la media aritmética de los plazos ponderada por los importes,
$$
t^* = \frac{C_1 t_1 + \dots + C_n t_n}{C_1 + \dots + C_n} ,
$$
y es independiente de $d$. En efecto, la condición $S\,(1 - d\,t^*) = \sum_h C_h\,(1 - d\,t_h)$ se reduce a $S\,d\,t^* = d \sum_h C_h\,t_h$ porque $S = \sum_h C_h$, y basta con dividir por $S\,d$. En el ejemplo anterior la media ponderada es de $\dfrac{2000 \cdot 1 + 3000 \cdot 3}{5000} = 2{,}2$ años, un valor cercano al que se obtiene en régimen compuesto, y la fórmula se utiliza a menudo como aproximación.
:::

## Rentas

:::definizione{#rendita titolo="Renta"}
Una **renta** es una sucesión de importes, los **términos de la renta**, disponibles a intervalos regulares. Aquí los términos son constantes e iguales a $R$, y el periodo es aquel al que se refiere el tipo de interés $i$. Las rentas se clasifican según los siguientes criterios.

- La renta es **pospagable** si cada pago se realiza al final de su periodo y **prepagable** si se realiza al principio.
- Es **inmediata** si el primer periodo comienza hoy y **diferida** en $p$ periodos si comienza dentro de $p$ periodos.
- Es **temporal** si consta de $n$ pagos y **perpetua** si los pagos se prolongan indefinidamente.

El **valor actual** de la renta es la suma de los valores actuales de los pagos y el **montante** es la suma de sus valores al final del último periodo. Un alquiler que se paga al principio de cada mes es una renta prepagable. Las cuotas de un préstamo que se pagan al final de cada periodo forman una renta pospagable.
:::

:::richiamo{titolo="Suma de los términos de una progresión geométrica"}
Si $q \neq 1$, entonces $a_1 + a_1 q + \dots + a_1 q^{\,n-1} = a_1\,\dfrac{1 - q^{\,n}}{1 - q}$.
:::

::::teorema{#rendita-posticipata titolo="Renta inmediata pospagable"}
Sean $i > 0$ y $n \geq 1$. El valor actual y el montante de una renta inmediata pospagable de $n$ términos iguales a $R$ son
$$
V = R\,a_{\overline{n}|i},
\qquad
M = R\,s_{\overline{n}|i},
\qquad
\text{con} \quad
a_{\overline{n}|i} = \frac{1 - (1 + i)^{-n}}{i},
\quad
s_{\overline{n}|i} = \frac{(1 + i)^{n} - 1}{i} .
$$
Los números $a_{\overline{n}|i}$ y $s_{\overline{n}|i}$ (el primero se lee «$a$ ángulo $n$ al tipo $i$») son el valor actual y el montante de una renta de término $1$, y se cumple $s_{\overline{n}|i} = (1 + i)^{n}\,a_{\overline{n}|i}$. Diez pagos anuales vencidos de $1000$ euros al $4\%$ tienen un valor actual de $1000\,a_{\overline{10}|0{,}04} \approx 8110{,}90$ euros y un montante de $1000\,s_{\overline{10}|0{,}04} \approx 12\,006{,}11$ euros, como en el ejemplo de las aportaciones periódicas del tema de sucesiones y series.

::grafico{assi=0 uguale=1 linee="-0.4,0 6.2,0" vettori="1,0,1,1.4,R;2,0,2,1.4,R;3,0,3,1.4,R;4,0,4,1.4,R;5,0,5,1.4,R" unicolore=1 punti="0,0,pieno;5,0,pieno" etichette="0,-0.45,0;1,-0.45,1;2,-0.45,2;3,-0.45,3;4,-0.45,4;5,-0.45,n;0,0.45,V;5.4,0.35,M" xmin=-1 xmax=7 ymin=-1 ymax=2 titolo="Renta inmediata pospagable. Los $n$ pagos de importe $R$ se realizan al final de los periodos $1, 2, \dots, n$. El valor actual $V$ se refiere al instante $0$ y el montante $M$ al instante $n$"}

:::dimostrazione
La idea es reconocer en el valor actual la suma de los términos de una progresión geométrica. El pago que se realiza en el instante $h$ vale hoy $R\,v^{h}$, con $v = (1 + i)^{-1}$, por lo que
$$
V = R\,v + R\,v^{2} + \dots + R\,v^{n} .
$$
Es la suma de $n$ términos de una progresión geométrica de primer término $R\,v$ y razón $v \neq 1$, por lo que
$$
V = R\,v\,\frac{1 - v^{n}}{1 - v} = R\,\frac{1 - (1 + i)^{-n}}{i} ,
$$
ya que $1 - v = \dfrac{i}{1 + i}$ y, por tanto, $\dfrac{v}{1 - v} = \dfrac{1}{i}$. El montante se obtiene llevando el valor de $V$ al instante $n$, es decir, $M = V\,(1 + i)^{n} = R\,\dfrac{(1 + i)^{n} - 1}{i}$.
:::
::::

:::teorema{#rendita-anticipata titolo="Renta inmediata prepagable"}
Bajo las mismas hipótesis, el valor actual y el montante de una renta inmediata prepagable de $n$ términos de importe $R$ son
$$
V = R\,(1 + i)\,a_{\overline{n}|i},
\qquad
M = R\,(1 + i)\,s_{\overline{n}|i} .
$$
Cada pago se realiza un periodo antes que en la renta pospagable, por lo que hay que multiplicar cada valor por $1 + i$. Los diez pagos de $1000$ euros al $4\%$ que se realizan al principio de cada año valen hoy $1{,}04 \cdot 8110{,}90 \approx 8435{,}33$ euros.
:::

:::teorema{#rendita-differita titolo="Renta diferida"}
Una renta pospagable de $n$ términos de importe $R$, diferida en $p$ periodos y con el primer pago en el instante $p + 1$, tiene por valor actual
$$
V = R\,(1 + i)^{-p}\,a_{\overline{n}|i} .
$$
En el instante $p$ la renta es inmediata y pospagable y su valor en esa fecha es $R\,a_{\overline{n}|i}$. El factor $(1 + i)^{-p}$ permite llevar ese valor al instante $0$. Los diez pagos de $1000$ euros al $4\%$ diferidos en $2$ años valen hoy $1{,}04^{-2} \cdot 8110{,}90 \approx 7498{,}98$ euros.

::grafico{assi=0 uguale=1 linee="-0.4,0 6.6,0" vettori="3,0,3,1.4,R;4,0,4,1.4,R;5,0,5,1.4,R;6,0,6,1.4,R" unicolore=1 punti="0,0,pieno;2,0,pieno" etichette="0,-0.45,0;1,-0.45,1;2,-0.45,p;3,-0.45,p + 1;6,-0.45,p + n;0,0.45,V;1,0.45,diferimiento" segmenti="0,0.2,2,0.2" xmin=-1 xmax=7 ymin=-1 ymax=2 titolo="Renta pospagable diferida en $p$ periodos. El primer pago se realiza en el instante $p + 1$ y el último en el instante $p + n$"}

:::

::::teorema{#rendita-perpetua titolo="Renta perpetua"}
Sea $i > 0$. Los valores actuales de la renta perpetua pospagable de término $R$ y de la correspondiente renta prepagable son
$$
V = \frac{R}{i}
\qquad \text{y} \qquad
V = \frac{R\,(1 + i)}{i} .
$$
Una renta perpetua carece de montante porque no tiene un último vencimiento. El valor actual permite valorar un bien que produce ingresos constantes de forma indefinida, como un terreno arrendado. Al $5\%$, un alquiler anual de $500$ euros pagadero a año vencido vale $\dfrac{500}{0{,}05} = 10\,000$ euros y, si se paga por adelantado, vale $10\,500$ euros.

:::dimostrazione
El valor actual de la renta perpetua pospagable es el límite, cuando $n \to +\infty$, del valor actual de una renta de $n$ términos. Como $0 < (1 + i)^{-1} < 1$, por el límite de la sucesión geométrica se tiene $(1 + i)^{-n} \to 0$, por lo que
$$
R\,a_{\overline{n}|i} = R\,\frac{1 - (1 + i)^{-n}}{i} \to \frac{R}{i} .
$$
Es el mismo resultado que se obtiene para la serie geométrica en el tema de sucesiones y series. En la renta prepagable se adelanta cada pago un periodo, de modo que se multiplica el valor por $1 + i$.
:::
::::

:::esempio{titolo="Importe y número de pagos"}
La fórmula $V = R\,a_{\overline{n}|i}$ relaciona cuatro magnitudes y permite obtener una de ellas a partir de las otras tres. Para devolver un préstamo de $20\,000$ euros en $5$ cuotas anuales vencidas al $3\%$, el importe de cada cuota debe ser
$$
R = \frac{20\,000}{a_{\overline{5}|0{,}03}} = \frac{20\,000 \cdot 0{,}03}{1 - 1{,}03^{-5}} \approx 4367{,}09 \text{ euros} .
$$
Si, en cambio, se fija la cuota, de $1 - (1 + i)^{-n} = \dfrac{V\,i}{R}$ se obtiene
$$
n = -\frac{\ln\left( 1 - \dfrac{V\,i}{R} \right)}{\ln(1 + i)} ,
$$
expresión que *solo* tiene sentido si $R > V\,i$, es decir, si la cuota supera los intereses del primer periodo. De lo contrario, la deuda nunca disminuye. En general, $n$ no es entero, por lo que se redondea al entero superior y se modifica la última cuota.
:::

## Amortización de préstamos

:::definizione{#ammortamento titolo="Plan de amortización"}
Una deuda $S$ contraída en el instante $0$ al tipo de interés $i$ se **amortiza** mediante $n$ cuotas $R_1, \dots, R_n$ que se pagan al final de cada periodo. Cada cuota se divide en dos partes,
$$
R_k = Q_k + I_k ,
$$
donde la **cuota de intereses** $I_k = i\,S_{k-1}$ cubre los intereses del periodo sobre el capital que queda por devolver y la **cuota de amortización** $Q_k$ reduce la deuda. El **capital pendiente** después del pago de la cuota $k$ es $S_k = S_{k-1} - Q_k$, con $S_0 = S$. Las condiciones para que la deuda quede saldada son
$$
S_n = 0,
\qquad \text{es decir} \qquad
Q_1 + Q_2 + \dots + Q_n = S .
$$
El **plan de amortización** es el cuadro que recoge, periodo a periodo, la cuota total, la cuota de amortización, la cuota de intereses y el capital pendiente. Los dos sistemas más utilizados son el francés y el italiano.
:::

::::teorema{#debito-residuo titolo="Capital pendiente"}
En un plan de amortización, el capital pendiente satisface $S_k = (1 + i)\,S_{k-1} - R_k$ y después de $k$ cuotas vale
$$
S_k = \sum_{h=k+1}^{n} R_h\,(1 + i)^{-(h - k)}
\qquad \text{(método prospectivo)} ,
$$
es decir, el valor, en el instante $k$, de las cuotas que quedan por pagar. En particular, $S = S_0$ es el valor actual de todas las cuotas, por lo que el préstamo y las cuotas son financieramente equivalentes. El capital pendiente es la suma que hay que abonar para cancelar el préstamo de forma anticipada justo después de pagar la cuota $k$.

:::dimostrazione
La idea es obtener una relación entre los capitales pendientes de dos periodos consecutivos y aplicarla hacia atrás a partir de $S_n = 0$. Como $Q_k = R_k - I_k = R_k - i\,S_{k-1}$, se tiene
$$
S_k = S_{k-1} - Q_k = S_{k-1} + i\,S_{k-1} - R_k = (1 + i)\,S_{k-1} - R_k .
$$
De aquí se deduce que $S_{k-1} = \dfrac{S_k + R_k}{1 + i}$. Al aplicar esta relación con $k = n$ y $S_n = 0$ se obtiene $S_{n-1} = R_n\,(1 + i)^{-1}$. Al aplicarla de nuevo se obtiene $S_{n-2} = R_{n-1}\,(1 + i)^{-1} + R_n\,(1 + i)^{-2}$ y, si se continúa hasta el índice $k$, se llega a la fórmula.
:::
::::

::::teorema{#ammortamento-francese titolo="Sistema francés de amortización"}
En el **sistema francés de amortización** las $n$ cuotas son constantes. Entonces
$$
R = \frac{S}{a_{\overline{n}|i}},
\qquad
Q_1 = R - i\,S,
\qquad
Q_{k+1} = Q_k\,(1 + i),
\qquad
S_k = R\,a_{\overline{n-k}|i} .
$$
Las cuotas de amortización forman una progresión geométrica creciente de razón $1 + i$, mientras que las cuotas de intereses disminuyen porque disminuye el capital sobre el que se calculan. Es el sistema de los préstamos de cuota fija. Con $S = 3000$ euros, $n = 3$ e $i = 10\%$, la cuota es de $R = \dfrac{3000}{a_{\overline{3}|0{,}1}} \approx 1206{,}34$ euros y se obtiene el siguiente plan (importes en euros redondeados al céntimo).

| $k$ | $R_k$ | $Q_k$ | $I_k$ | $S_k$ |
| --- | --- | --- | --- | --- |
| $0$ | | | | $3000{,}00$ |
| $1$ | $1206{,}34$ | $906{,}34$ | $300{,}00$ | $2093{,}66$ |
| $2$ | $1206{,}34$ | $996{,}98$ | $209{,}37$ | $1096{,}68$ |
| $3$ | $1206{,}34$ | $1096{,}68$ | $109{,}67$ | $0{,}00$ |

:::dimostrazione
Por el teorema del capital pendiente, $S$ es el valor actual de las cuotas, que forman una renta inmediata pospagable, por lo que $S = R\,a_{\overline{n}|i}$ y se obtiene $R$. Del mismo modo, $S_k$ es el valor en el instante $k$ de las $n - k$ cuotas restantes, es decir, $R\,a_{\overline{n-k}|i}$. La primera cuota de amortización es la cuota total menos los intereses sobre el capital inicial. Para dos cuotas consecutivas se tiene $R = Q_k + i\,S_{k-1} = Q_{k+1} + i\,S_k$. Al restar se obtiene $Q_{k+1} - Q_k = i\,(S_{k-1} - S_k) = i\,Q_k$ y, por tanto, $Q_{k+1} = Q_k\,(1 + i)$.
:::
::::

:::teorema{#ammortamento-italiano titolo="Sistema italiano de amortización"}
En el **sistema italiano de amortización** las cuotas de amortización son constantes. Entonces
$$
Q = \frac{S}{n},
\qquad
S_k = S \left( 1 - \frac{k}{n} \right),
\qquad
I_k = i\,S\,\frac{n - k + 1}{n},
\qquad
R_k = \frac{S}{n} + I_k .
$$
Las fórmulas se deducen de las definiciones, porque después de $k$ pagos la deuda ha disminuido en el importe de $k$ cuotas de amortización iguales. Las cuotas totales forman una progresión aritmética decreciente de diferencia $-\dfrac{i\,S}{n}$, por lo que las primeras cuotas son mayores que las del sistema francés con los mismos datos. Con $S = 12\,000$ euros, $n = 4$ e $i = 5\%$, la cuota de amortización es de $3000$ euros y se obtiene el siguiente plan.

| $k$ | $R_k$ | $Q_k$ | $I_k$ | $S_k$ |
| --- | --- | --- | --- | --- |
| $0$ | | | | $12\,000$ |
| $1$ | $3600$ | $3000$ | $600$ | $9000$ |
| $2$ | $3450$ | $3000$ | $450$ | $6000$ |
| $3$ | $3300$ | $3000$ | $300$ | $3000$ |
| $4$ | $3150$ | $3000$ | $150$ | $0$ |

Los intereses suman $1500$ euros. En el sistema francés, la deuda disminuye más lentamente al principio porque las primeras cuotas de amortización son pequeñas. El capital pendiente se mantiene por encima del que corresponde al sistema italiano, como muestra la gráfica.

::grafico{f="1000*(1-1.1^(-(10-x)))/(1-1.1^(-10))+0*sqrt(x*(10-x));1000*(1-x/10)+0*sqrt(x*(10-x))" punti="5,616.93,pieno;5,500,pieno" xmin=-2 xmax=12 ymin=-125 ymax=1125 nomi="k,S" legenda="\text{francés};\text{italiano}" titolo="Capital pendiente de un préstamo de $1000$ euros en $10$ cuotas al $10\%$. Después de $5$ cuotas quedan $616{,}93$ euros en el sistema francés y $500$ euros en el italiano"}

:::

## Valor actual neto y tasa interna de rentabilidad

:::definizione{#van titolo="Valor actual neto"}
Una inversión se describe mediante los flujos de caja $a_0, a_1, \dots, a_n$ en los instantes $0, 1, \dots, n$. Las salidas son negativas y las entradas, positivas. El **valor actual neto** al tipo de valoración $i$ es
$$
\operatorname{VAN}(i) = \sum_{k=0}^{n} a_k\,(1 + i)^{-k} = a_0 + \frac{a_1}{1 + i} + \dots + \frac{a_n}{(1 + i)^{n}} .
$$
El tipo $i$ es la rentabilidad de las alternativas disponibles, por ejemplo, el tipo al que se puede invertir en un título seguro. Según el **criterio del VAN**, la inversión es rentable si $\operatorname{VAN}(i) > 0$, porque las entradas, una vez actualizadas, superan las salidas. Entre dos inversiones se prefiere la de mayor VAN. Para una inversión que cuesta $1000$ euros y genera $400$ euros al final de cada uno de los tres años siguientes se obtiene, al $5\%$,
$$
\operatorname{VAN}(0{,}05) = -1000 + 400\,a_{\overline{3}|0{,}05} \approx 89{,}30 \text{ euros} ,
$$
por lo que resulta preferible a la inversión al $5\%$.
:::

:::definizione{#tir titolo="Tasa interna de rentabilidad"}
La **tasa interna de rentabilidad** (TIR) de una inversión es el tipo de interés $i^* > -1$ que anula el valor actual neto, es decir, el que satisface
$$
\operatorname{VAN}(i^*) = 0 .
$$
Al tipo $i^*$, las entradas y las salidas son financieramente equivalentes, por lo que $i^*$ es la rentabilidad de la propia inversión. Según el **criterio de la TIR**, la inversión resulta conveniente si su TIR supera el tipo de interés de las alternativas. Con solo dos periodos, la ecuación es de segundo grado en la incógnita $v = (1 + i^*)^{-1}$. Por ejemplo, de $-100 + 60\,v + 60\,v^{2} = 0$ se obtiene $v = \dfrac{-3 + \sqrt{69}}{6} \approx 0{,}8844$ y, por tanto, $i^* \approx 13{,}07\%$. En general, la ecuación no se puede resolver mediante una fórmula y se calcula una aproximación de la TIR.
:::

:::richiamo{titolo="Teorema de Bolzano"}
Sea $f$ una función continua en el intervalo cerrado $[a, b]$, con $f(a)$ y $f(b)$ de signos opuestos. Entonces existe al menos un punto $c \in (a, b)$ tal que $f(c) = 0$.
:::

::::teorema{#esistenza-tir titolo="Existencia y unicidad de la TIR"}
Consideremos una inversión con $a_0 < 0$, con $a_k \geq 0$ para $k = 1, \dots, n$, sin que todos estos flujos sean nulos, y tal que
$$
a_0 + a_1 + \dots + a_n > 0 .
$$
Entonces la función $\operatorname{VAN}(i)$ es continua y estrictamente decreciente para $i \geq 0$ y tiene un único cero $i^* > 0$. Además, $\operatorname{VAN}(i) > 0$ para $0 \leq i < i^*$ y $\operatorname{VAN}(i) < 0$ para $i > i^*$.

Para una inversión de este tipo, con una salida inicial seguida únicamente de entradas que en total superan esa salida, los dos criterios dan la misma respuesta, porque el VAN al tipo $i$ es positivo *si y solo si* $i < i^*$. Además, la TIR se puede aproximar mediante el **método de bisección**, porque el VAN es continuo y cambia de signo.

::grafico{f="-1000+400/(1+x/100)+400/(1+x/100)^2+400/(1+x/100)^3+0*sqrt(x)" punti="0,200,pieno;5,89.3,pieno;9.701,0,vuoto" segmenti="5,0,5,89.3" xmin=-4 xmax=36 ymin=-500 ymax=500 nomi="i,VAN" legenda="\operatorname{VAN}(i) = -1000 + 400\,a_{\overline{3}|i}" titolo="El VAN de la inversión $(-1000, 400, 400, 400)$ disminuye al aumentar el tipo de interés, vale $89{,}30$ euros al $5\%$ y se anula en la TIR $i^* \approx 9{,}70\%$ (tipo de interés en porcentaje en el eje horizontal)"}

:::dimostrazione
La idea es aplicar el teorema de Bolzano en un intervalo $[0, b]$ con $b$ suficientemente grande y deducir de la monotonía que el cero es único. Cada término $a_k\,(1 + i)^{-k}$ es continuo para $i > -1$, por lo que la función $\operatorname{VAN}$ es continua. Para $k \geq 1$ con $a_k > 0$, el término $a_k\,(1 + i)^{-k}$ es estrictamente decreciente porque $(1 + i)^{k}$ es creciente. Los términos con $a_k = 0$ son nulos. Al menos uno de los flujos $a_k$ es positivo, por lo que la función $\operatorname{VAN}$ es estrictamente decreciente.

Para $i = 0$ se tiene $\operatorname{VAN}(0) = a_0 + a_1 + \dots + a_n > 0$ por hipótesis. Cuando $i \to +\infty$, cada término con $k \geq 1$ tiende a $0$, por lo que $\operatorname{VAN}(i) \to a_0 < 0$ y, por la definición de límite, existe $b > 0$ tal que $\operatorname{VAN}(b) < 0$. El teorema de Bolzano se aplica a la función $\operatorname{VAN}$ en el intervalo $[0, b]$ y garantiza la existencia de un cero $i^* \in (0, b)$. Una función estrictamente decreciente toma cada valor a lo sumo una vez, por lo que el cero es único y el signo de $\operatorname{VAN}$ es positivo antes de $i^*$ y negativo después.
:::
::::

:::esempio{titolo="Cálculo de la TIR mediante el método de bisección"}
Para la inversión $(-1000, 400, 400, 400)$ se tiene $\operatorname{VAN}(0) = 200 > 0$ y $\operatorname{VAN}(0{,}2) \approx -157{,}41 < 0$, por lo que la TIR pertenece a $(0;\ 0{,}2)$. En cada paso se calcula el VAN en el punto medio y se conserva la mitad del intervalo en cuyos extremos el VAN tiene signos opuestos.

| intervalo | punto medio | VAN en el punto medio | mitad que se conserva |
| --- | --- | --- | --- |
| $[0;\ 0{,}2]$ | $0{,}1$ | $-5{,}26$ | izquierda |
| $[0;\ 0{,}1]$ | $0{,}05$ | $89{,}30$ | derecha |
| $[0{,}05;\ 0{,}1]$ | $0{,}075$ | $40{,}21$ | derecha |
| $[0{,}075;\ 0{,}1]$ | $0{,}0875$ | $17{,}05$ | derecha |
| $[0{,}0875;\ 0{,}1]$ | $0{,}09375$ | $5{,}79$ | derecha |

Tras cinco pasos, la TIR pertenece a $[0{,}09375;\ 0{,}1]$, un intervalo de amplitud $0{,}00625$. Si se continúa, se obtiene $i^* \approx 9{,}70\%$. En cada paso la amplitud del intervalo se reduce a la mitad, por lo que, para obtener la TIR con un error inferior a $0{,}01\%$ a partir de un intervalo de amplitud $0{,}2$, bastan $11$ pasos, ya que $\dfrac{0{,}2}{2^{11}} < 0{,}0001$.
:::

:::attenzione
Si los flujos cambian de signo más de una vez, la TIR puede no ser única. La operación $(-10\,000,\ 26\,000,\ -16\,800)$ tiene un valor actual neto
$$
\operatorname{VAN}(i) = -10\,000 + 26\,000\,v - 16\,800\,v^{2}, \qquad v = (1 + i)^{-1},
$$
que se anula para $v = \dfrac{5}{6}$ y para $v = \dfrac{5}{7}$, es decir, para $i = 20\%$ y para $i = 40\%$. En este caso la TIR no determina una rentabilidad única y se utiliza el criterio del VAN.

::grafico{f="-10000+26000/(1+x/100)-16800/(1+x/100)^2+0*sqrt((x-10)*(50-x))" punti="20,0,vuoto;40,0,vuoto" xmin=0 xmax=50 ymin=-400 ymax=100 nomi="i,VAN" legenda="\operatorname{VAN}(i)" titolo="El VAN de la operación $(-10\,000,\ 26\,000,\ -16\,800)$, con el tipo de interés expresado en porcentaje en el eje horizontal, se anula para $i = 20\%$ y para $i = 40\%$"}

:::
