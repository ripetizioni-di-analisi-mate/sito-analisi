---
titolo: Segunda ley de la termodinámica, máquinas térmicas y entropía
sommario: Cómo limita la segunda ley la transformación de calor en trabajo, por qué el ciclo de Carnot fija el rendimiento máximo entre dos temperaturas y cómo mide la entropía la irreversibilidad de los procesos.
---

## Procesos reversibles e irreversibles

:::definizione{#serbatoio-termico titolo="Foco térmico"}
Un **foco térmico** (o fuente de calor) es un sistema con una capacidad calorífica tan grande que el calor intercambiado con otros cuerpos no modifica su temperatura de forma apreciable. Por tanto, un foco se describe mediante una sola magnitud, su temperatura $T$, que permanece constante. La atmósfera, un lago y la caldera de una central mantenida a temperatura fija son buenas aproximaciones a los focos térmicos. Las máquinas térmicas se describen indicando con qué focos intercambian calor.
:::

:::definizione{#trasformazione-reversibile titolo="Proceso reversible"}
Un proceso de un sistema es **reversible** si puede recorrerse en sentido contrario devolviendo al estado inicial tanto el sistema como el entorno con el que ha interactuado. Un proceso reversible es cuasiestático, es decir, está formado por estados de equilibrio, y carece de efectos disipativos. Además, en él solo se intercambia calor entre cuerpos cuyas temperaturas difieren en una cantidad infinitesimal.

Los procesos reales son **irreversibles**. Las causas típicas son el rozamiento, los intercambios de calor entre cuerpos a distintas temperaturas, la expansión libre de un gas en el vacío y la mezcla de sustancias distintas. Por tanto, un proceso reversible es un modelo ideal. Sirve como referencia para las comparaciones, ya que, como muestra el teorema de Carnot, una máquina reversible tiene el rendimiento máximo entre dos focos dados.
:::

:::richiamo{titolo="Primera ley de la termodinámica"}
Para un sistema cerrado que pasa de un estado $A$ a un estado $B$ se cumple $\Delta U = Q - L$, donde $Q$ es el calor absorbido por el sistema y $L$ el trabajo realizado por el sistema. En un ciclo, el estado final coincide con el inicial, por lo que $\Delta U = 0$ y $L = Q$. Se remite al tema de la primera ley de la termodinámica.
:::

## Máquinas térmicas y rendimiento

:::definizione{#macchina-termica titolo="Máquina térmica"}
Una **máquina térmica** es un sistema que realiza un proceso cíclico, absorbe calor de uno o varios focos, cede parte de él a otros focos y produce un trabajo positivo. Se denota por $Q_{\text{ass}} > 0$ la suma de los calores absorbidos en un ciclo y por $Q_{\text{ced}} > 0$ la suma de los valores absolutos de los calores cedidos. Puesto que en un ciclo $L = Q$, el trabajo producido en un ciclo es
$$
L = Q_{\text{ass}} - Q_{\text{ced}} .
$$
En el caso más sencillo, la máquina funciona entre dos focos a temperaturas $T_1 > T_2$. Se denotan entonces por $Q_1$ y $Q_2$ los calores intercambiados con el foco caliente y con el frío, con los signos del convenio de la primera ley. Para un motor se tiene $Q_1 > 0$, $Q_2 < 0$ y $L = Q_1 + Q_2 > 0$. Si el fluido de la máquina recorre un ciclo cuasiestático, el trabajo es el área encerrada por el ciclo en el plano $(V, p)$, positiva cuando el ciclo se recorre en sentido horario.

::grafico{curve="3+2*cos(t),3+1.5*sin(t),0,6.29" area="3+1.5*sqrt(1-((x-3)/2)^2);3-1.5*sqrt(1-((x-3)/2)^2);1;5" vettori="2.6,4.47,3.4,4.47;3.4,1.53,2.6,1.53" etichette="2.2,3.1,L = área" xmin=-0.5 xmax=6 ymin=-0.5 ymax=5.5 nomi="V,p" titolo="Ciclo recorrido en sentido horario en el plano $(V, p)$, en unidades arbitrarias. El trabajo realizado por el fluido en un ciclo es positivo e igual al área encerrada"}

:::

:::definizione{#rendimento titolo="Rendimiento"}
El **rendimiento** de una máquina térmica es el cociente entre el trabajo producido en un ciclo y el calor absorbido en ese mismo ciclo, es decir,
$$
\eta = \frac{L}{Q_{\text{ass}}} = 1 - \frac{Q_{\text{ced}}}{Q_{\text{ass}}} .
$$
Para una máquina que funciona entre dos focos, la fórmula se convierte en $\eta = 1 + \dfrac{Q_2}{Q_1} = 1 - \dfrac{|Q_2|}{Q_1}$. El rendimiento es un número adimensional y mide qué fracción del calor absorbido se convierte en trabajo. De la fórmula se deduce que $\eta < 1$ siempre que la máquina ceda calor. La segunda ley afirma que esta cesión es inevitable. Por ejemplo, una máquina que en cada ciclo absorbe $2000\,\mathrm{J}$ y cede $1500\,\mathrm{J}$ produce $L = 500\,\mathrm{J}$ y tiene un rendimiento $\eta = 0{,}25$.
:::

## Máquinas frigoríficas y bombas de calor

:::definizione{#macchina-frigorifera titolo="Máquina frigorífica"}
Una **máquina frigorífica** es una máquina que recorre un ciclo en el que absorbe calor de un foco frío a temperatura $T_2$ y cede calor a un foco caliente a temperatura $T_1 > T_2$, y recibe trabajo del exterior. Con el convenio de signos se tiene $Q_2 > 0$, $Q_1 < 0$ y $L < 0$, y el balance del ciclo $L = Q_1 + Q_2$ da
$$
|Q_1| = Q_2 + |L| ,
$$
es decir, el foco caliente recibe tanto el calor extraído del foco frío como el equivalente del trabajo empleado. En el plano $(V, p)$ el ciclo de un frigorífico se recorre en sentido antihorario y el área encerrada es el trabajo recibido. Un frigorífico doméstico extrae calor de su interior y lo cede a la cocina. Una **bomba de calor** es la misma máquina utilizada para calentar un recinto con el calor extraído del exterior, que está más frío.
:::

:::definizione{#efficienza titolo="Eficiencia de los frigoríficos y las bombas de calor"}
La **eficiencia** (o coeficiente de operación) de una máquina frigorífica es el cociente entre el calor extraído del foco frío y el trabajo empleado, es decir,
$$
\varepsilon = \frac{Q_2}{|L|} .
$$
Para una bomba de calor, el efecto útil es el calor cedido al foco caliente, por lo que su eficiencia es
$$
\varepsilon_{\text{pc}} = \frac{|Q_1|}{|L|} = \frac{Q_2 + |L|}{|L|} = \varepsilon + 1 .
$$
Las eficiencias pueden superar $1$, puesto que el trabajo empleado solo sirve para transferir calor de un foco al otro. Por ejemplo, un frigorífico que extrae $300\,\mathrm{J}$ de su interior empleando un trabajo de $100\,\mathrm{J}$ tiene $\varepsilon = 3$ y cede a la cocina $400\,\mathrm{J}$. La misma máquina utilizada como bomba de calor tiene $\varepsilon_{\text{pc}} = 4$.
:::

## Enunciados de la segunda ley

:::teorema{#enunciato-di-kelvin-planck titolo="Enunciado de Kelvin-Planck de la segunda ley"}
Es imposible realizar un proceso cuyo *único* resultado sea la absorción de calor de un solo foco y su transformación íntegra en trabajo.

Es un principio, es decir, una ley que se deduce de la experiencia y no se puede demostrar a partir de otras leyes. La palabra *único* tiene una función precisa. En una expansión isotérmica, un gas ideal transforma en trabajo todo el calor absorbido de un foco, pero su volumen aumenta, por lo que el resultado no es único. Para una máquina cíclica, el enunciado afirma que no existe un motor que funcione con un solo foco. Por tanto, todo motor debe ceder calor a un foco más frío y, en consecuencia, tiene un rendimiento $\eta < 1$.
:::

:::teorema{#enunciato-di-clausius titolo="Enunciado de Clausius de la segunda ley"}
Es imposible realizar un proceso cuyo *único* resultado sea el paso de calor de un cuerpo a menor temperatura a otro a mayor temperatura.

Este es también un principio deducido de la experiencia, según la cual el calor solo pasa espontáneamente del cuerpo más caliente al más frío. Un frigorífico transfiere calor del interior frío a la cocina, pero para ello recibe trabajo del exterior. En términos de eficiencia, el enunciado afirma que en todo frigorífico se cumple $|L| > 0$, es decir, que $\varepsilon$ es finita.
:::

::::teorema{#equivalenza-degli-enunciati titolo="Equivalencia de los enunciados"}
El enunciado de Kelvin-Planck y el de Clausius son equivalentes, es decir, si uno de ellos fuera falso, el otro también lo sería.

La equivalencia permite usar en cada razonamiento el enunciado más conveniente. Las demostraciones del teorema de Carnot y de la desigualdad de Clausius se basan en el enunciado de Kelvin-Planck.

:::dimostrazione
Sean dos focos a temperaturas $T_1 > T_2$.

Supóngase falso el enunciado de Kelvin-Planck. Entonces existe una máquina $M$ que en un ciclo absorbe $Q$ del foco caliente y produce el trabajo $L = Q$. Este trabajo se usa para accionar un frigorífico $F$ que absorbe $Q_2' > 0$ del foco frío y cede $Q_2' + L$ al foco caliente. La máquina compuesta por $M$ y $F$ no intercambia trabajo con el exterior. El foco caliente recibe en total $Q_2' + L - Q = Q_2'$ y el foco frío cede $Q_2'$. Por tanto, el único resultado es el paso de $Q_2'$ del cuerpo frío al cuerpo caliente, y el enunciado de Clausius es falso.

Supóngase falso el enunciado de Clausius. Entonces existe un dispositivo $D$ que transfiere una cantidad de calor $Q$ del foco frío al caliente sin otros efectos. Se hace funcionar entre los dos focos un motor que absorbe $Q_1$ del foco caliente, produce $L > 0$ y cede $Q$ al foco frío, y se usa $D$ para devolver $Q$ al foco caliente. El foco frío no experimenta variaciones y el foco caliente cede en total $Q_1 - Q = L$. Por tanto, el único resultado es la transformación íntegra en trabajo del calor extraído de un solo foco, y el enunciado de Kelvin-Planck es falso.
:::
::::

## Ciclo de Carnot

:::definizione{#ciclo-di-carnot titolo="Ciclo de Carnot"}
El **ciclo de Carnot** es un ciclo reversible que intercambia calor con solo dos focos, a temperaturas $T_1 > T_2$. Consta de cuatro procesos cuasiestáticos.

- En $A \to B$ tiene lugar una expansión isotérmica a la temperatura $T_1$, en la que el fluido absorbe $Q_1 > 0$.
- En $B \to C$ tiene lugar una expansión adiabática en la que la temperatura desciende de $T_1$ a $T_2$.
- En $C \to D$ tiene lugar una compresión isotérmica a la temperatura $T_2$, en la que el fluido cede calor, $Q_2 < 0$.
- En $D \to A$ tiene lugar una compresión adiabática en la que la temperatura vuelve a subir de $T_2$ a $T_1$.

Los intercambios de calor solo se producen a lo largo de las isotermas, a la misma temperatura que el foco con el que está en contacto el fluido, y por este motivo el ciclo es reversible. Recorrido en sentido contrario, $A \to D \to C \to B \to A$, el ciclo de Carnot funciona como un frigorífico.

::grafico{curve="t<1?(1+(1.5)*(t-0)):(t<2?(2.5+(2.5)*(t-1)):(t<3?(5+(-3)*(t-2)):((2+(-1)*(t-3))))),t<1?8/(1+(1.5)*(t-0)):(t<2?14.74/(2.5+(2.5)*(t-1))^1.6667:(t<3?5.04/(5+(-3)*(t-2)):(8/(2+(-1)*(t-3))^1.6667))),0,4" vettori="1.6,5,1.9,4.21;3.5,1.83,4,1.46;3.8,1.33,3.2,1.57;1.6,3.65,1.4,4.57" punti="1,8,pieno,A;2.5,3.2,pieno,B;5,1.01,pieno,C;2,2.52,pieno,D" etichette="1.95,5.3,T₁;3.4,1.05,T₂" xmin=-0.3 xmax=6 ymin=-0.5 ymax=9 nomi="V,p" titolo="Ciclo de Carnot de un gas ideal monoatómico en el plano $(V, p)$, en unidades arbitrarias, con las isotermas $AB$ y $CD$ y las adiabáticas $BC$ y $DA$, más inclinadas que las isotermas"}

:::

:::richiamo{titolo="Adiabática reversible del gas ideal"}
En un proceso adiabático reversible de un gas ideal se cumple $T V^{\gamma - 1} = \text{constante}$, con $\gamma = \dfrac{c_p}{c_V}$. Se remite al tema de la primera ley de la termodinámica.
:::

::::teorema{#rendimento-di-carnot titolo="Rendimiento del ciclo de Carnot"}
Considérese un gas ideal que recorre un ciclo de Carnot entre los focos a temperaturas $T_1 > T_2$. Entonces
$$
\frac{Q_2}{Q_1} = -\frac{T_2}{T_1}
\qquad\text{y}\qquad
\eta_C = 1 - \frac{T_2}{T_1} .
$$
El rendimiento depende solo de las temperaturas de los dos focos, expresadas en kelvin. Para una máquina de Carnot entre $T_1 = 800\,\mathrm{K}$ y $T_2 = 300\,\mathrm{K}$ se obtiene $\eta_C = 1 - \dfrac{3}{8} = 0{,}625$. La primera relación puede escribirse como $\dfrac{Q_1}{T_1} + \dfrac{Q_2}{T_2} = 0$, y de esta forma se derivan la desigualdad de Clausius y la entropía.

:::dimostrazione
A lo largo de la isoterma $A \to B$, la energía interna del gas ideal no cambia, porque depende solo de la temperatura. Por tanto, según la primera ley, el calor absorbido es igual al trabajo realizado por el gas y viene dado por
$$
Q_1 = L_{AB} = \int_{V_A}^{V_B} \frac{nRT_1}{V}\, dV = nRT_1 \ln\frac{V_B}{V_A} > 0 .
$$
Análogamente, a lo largo de la isoterma $C \to D$ se tiene
$$
Q_2 = nRT_2 \ln\frac{V_D}{V_C} = -\,nRT_2 \ln\frac{V_C}{V_D} < 0 .
$$
Los procesos $B \to C$ y $D \to A$ son adiabáticos y reversibles, por lo que
$$
\begin{cases}
T_1 V_B^{\gamma - 1} = T_2 V_C^{\gamma - 1} \\[4pt]
T_1 V_A^{\gamma - 1} = T_2 V_D^{\gamma - 1}
\end{cases}
$$
Al dividir miembro a miembro la primera ecuación por la segunda se obtiene $\left(\dfrac{V_B}{V_A}\right)^{\gamma - 1} = \left(\dfrac{V_C}{V_D}\right)^{\gamma - 1}$, luego $\dfrac{V_B}{V_A} = \dfrac{V_C}{V_D}$. Por tanto, los dos logaritmos coinciden y
$$
\frac{Q_2}{Q_1} = -\frac{nRT_2 \ln\dfrac{V_C}{V_D}}{nRT_1 \ln\dfrac{V_B}{V_A}} = -\frac{T_2}{T_1} .
$$
Por último, $\eta_C = 1 + \dfrac{Q_2}{Q_1} = 1 - \dfrac{T_2}{T_1}$.
:::
::::

:::osservazione{#efficienza-di-carnot titolo="Frigorífico y bomba de calor de Carnot"}
El ciclo de Carnot recorrido en sentido inverso intercambia los mismos calores con signo opuesto, por lo que sigue cumpliéndose $\dfrac{|Q_1|}{Q_2} = \dfrac{T_1}{T_2}$. De las definiciones de eficiencia se deduce
$$
\varepsilon_C = \frac{Q_2}{|Q_1| - Q_2} = \frac{T_2}{T_1 - T_2} ,
\qquad
\varepsilon_{\text{pc},C} = \frac{|Q_1|}{|Q_1| - Q_2} = \frac{T_1}{T_1 - T_2} .
$$
Las eficiencias aumentan cuando las dos temperaturas son próximas. Un frigorífico de Carnot entre $T_2 = 260\,\mathrm{K}$ y $T_1 = 300\,\mathrm{K}$ tiene $\varepsilon_C = \dfrac{260}{40} = 6{,}5$. Una bomba de calor de Carnot que calienta una casa a $300\,\mathrm{K}$ extrayendo calor del exterior a $270\,\mathrm{K}$ tiene $\varepsilon_{\text{pc},C} = \dfrac{300}{30} = 10$.
:::

## Teorema de Carnot y temperatura termodinámica

::::teorema{#teorema-di-carnot titolo="Teorema de Carnot"}
Sean dos focos a temperaturas $T_1 > T_2$. Entonces se cumple lo siguiente.

- Todas las máquinas reversibles que funcionan entre los dos focos tienen el mismo rendimiento.
- Toda máquina que funciona entre los dos focos tiene un rendimiento menor o igual que el de una máquina reversible.

Puesto que el ciclo de Carnot de un gas ideal es una máquina reversible, el rendimiento común a las máquinas reversibles es $\eta_C = 1 - \dfrac{T_2}{T_1}$, cualquiera que sea el fluido. Por tanto, toda máquina entre $T_1$ y $T_2$ satisface $\eta \leq 1 - \dfrac{T_2}{T_1}$, y el teorema fija el rendimiento máximo de un motor entre dos temperaturas dadas.

:::dimostrazione
Sean $R$ una máquina reversible y $M$ una máquina cualquiera entre los dos focos. Se hace funcionar $M$ de modo que en un ciclo absorba $Q_1 > 0$ del foco caliente. Entonces produce el trabajo $L_M = \eta_M Q_1$. Puesto que $R$ es reversible, se la hace funcionar en sentido inverso, como frigorífico, y se la ajusta de modo que ceda al foco caliente el mismo calor $Q_1$. De este modo $R$ recibe el trabajo $L_R = \eta_R Q_1$ y extrae del foco frío el calor $Q_1 - L_R$.

La máquina compuesta por $M$ y $R$ no intercambia calor con el foco caliente. Con el foco frío intercambia en total
$$
(Q_1 - L_R) - (Q_1 - L_M) = L_M - L_R ,
$$
calor que absorbe, y produce el trabajo neto $L_M - L_R$. Si se cumpliera $L_M - L_R > 0$, la máquina compuesta transformaría íntegramente en trabajo el calor extraído de un solo foco, en contra del **enunciado de Kelvin-Planck**. Por tanto, $L_M \leq L_R$, es decir, $\eta_M \leq \eta_R$. Si $M$ también es reversible, se repite el razonamiento intercambiando los papeles de las dos máquinas y se obtiene $\eta_R \leq \eta_M$, por lo que $\eta_M = \eta_R$.
:::
::::

:::osservazione{#bilancio-di-una-macchina titolo="Balance de una máquina entre dos focos"}
Para una máquina cualquiera entre $T_1$ y $T_2$ con $Q_1 > 0$, el teorema de Carnot da $1 + \dfrac{Q_2}{Q_1} \leq 1 - \dfrac{T_2}{T_1}$. Al multiplicar por $\dfrac{Q_1}{T_2} > 0$ se obtiene
$$
\frac{Q_1}{T_1} + \frac{Q_2}{T_2} \leq 0 ,
$$
con el signo de igualdad *solo* para las máquinas reversibles. Esta relación es el criterio práctico para determinar si una máquina con las características indicadas es posible. Un motor entre $400\,\mathrm{K}$ y $300\,\mathrm{K}$ que absorbe $5000\,\mathrm{J}$ y produce $1500\,\mathrm{J}$ cedería $3500\,\mathrm{J}$, y $\dfrac{5000}{400} - \dfrac{3500}{300} \approx 0{,}83\,\mathrm{J/K} > 0$. Por tanto, un motor con estas prestaciones **no existe**. En efecto, el rendimiento indicado, $0{,}30$, supera $\eta_C = 0{,}25$.
:::

:::definizione{#temperatura-termodinamica titolo="Temperatura termodinámica"}
Por el teorema de Carnot, el cociente $\dfrac{|Q_2|}{Q_1}$ es el mismo para todas las máquinas reversibles entre dos focos y, por tanto, depende solo de los focos y de ninguna propiedad del fluido. La **temperatura termodinámica** es la escala definida por la relación
$$
\frac{T_2}{T_1} = \frac{|Q_2|}{Q_1} \qquad \text{(máquina reversible entre } T_1 \text{ y } T_2\text{)} ,
$$
cuya unidad se fija asignando $T = 273{,}16\,\mathrm{K}$ al punto triple del agua. La escala no depende de ninguna sustancia termométrica. El **rendimiento del ciclo de Carnot** calculado para el gas ideal muestra que el cociente entre los calores coincide con el cociente entre las temperaturas del gas ideal, por lo que las dos escalas coinciden y el kelvin del termómetro de gas es el kelvin termodinámico.
:::

## Desigualdad de Clausius

::::teorema{#disuguaglianza-di-clausius titolo="Desigualdad de Clausius"}
Considérese un sistema que realiza un ciclo en el que intercambia los calores $Q_1, Q_2, \dots, Q_n$ con $n$ focos a las temperaturas $T_1, T_2, \dots, T_n$, donde $Q_i$ es el calor que el sistema absorbe del foco $i$. Entonces
$$
\sum_{i=1}^{n} \frac{Q_i}{T_i} \leq 0 ,
$$
y se cumple la igualdad si el ciclo es reversible. Cuando los intercambios son continuos, la suma se convierte en la integral a lo largo del ciclo
$$
\oint \frac{\delta Q}{T} \leq 0 ,
$$
donde $\delta Q$ es el calor infinitesimal absorbido y $T$ es la temperatura del foco que lo suministra. El símbolo $\delta Q$ indica que el calor depende del proceso y, por tanto, no es la diferencial de una función de estado. Para dos focos, la desigualdad es el balance $\dfrac{Q_1}{T_1} + \dfrac{Q_2}{T_2} \leq 0$ obtenido a partir del teorema de Carnot. De esta desigualdad se deriva la definición de entropía.

:::dimostrazione
Se introduce un foco auxiliar a temperatura $T_0$ y, para cada $i$, una máquina de Carnot $C_i$ entre $T_0$ y $T_i$, ajustada de modo que en un ciclo ceda al foco $i$ exactamente el calor $Q_i$ que el sistema extrae de él (si $Q_i < 0$, la máquina $C_i$ extrae del foco el calor $|Q_i|$). Puesto que $C_i$ es reversible, el calor $Q_{0,i}$ que intercambia con el foco auxiliar satisface $\dfrac{Q_{0,i}}{T_0} + \dfrac{-Q_i}{T_i} = 0$, es decir,
$$
Q_{0,i} = T_0\, \frac{Q_i}{T_i} .
$$
Se considera la máquina compuesta por el sistema y las $n$ máquinas de Carnot. Al término de un ciclo, cada foco $i$ ha vuelto a su estado inicial y la máquina compuesta solo ha intercambiado calor con el foco auxiliar, del que ha absorbido en total
$$
Q_0 = \sum_{i=1}^{n} Q_{0,i} = T_0 \sum_{i=1}^{n} \frac{Q_i}{T_i} .
$$
Por la primera ley aplicada al ciclo, la máquina compuesta ha producido el trabajo $L = Q_0$. Por el **enunciado de Kelvin-Planck**, no es posible que $Q_0 > 0$, porque la máquina transformaría íntegramente en trabajo el calor extraído de un solo foco. Por tanto, $Q_0 \leq 0$, y puesto que $T_0 > 0$, se tiene $\displaystyle\sum_{i=1}^{n} \frac{Q_i}{T_i} \leq 0$.

Si el ciclo del sistema es reversible, se recorre en sentido contrario junto con las máquinas de Carnot. De este modo, todos los calores cambian de signo y el mismo razonamiento da $-\displaystyle\sum_{i=1}^{n} \frac{Q_i}{T_i} \leq 0$. Las dos desigualdades juntas dan la igualdad.
:::
::::

## Entropía

::::teorema{#indipendenza-dal-cammino titolo="Integral de Clausius en procesos reversibles"}
Sean $A$ y $B$ dos estados de equilibrio de un sistema. Entonces la integral
$$
\int_A^B \frac{\delta Q}{T}
$$
calculada a lo largo de un proceso reversible de $A$ a $B$ tiene el mismo valor para *todo* proceso reversible que une los dos estados.

El teorema afirma que, en los procesos reversibles, $\dfrac{\delta Q}{T}$ es la diferencial de una función de estado, mientras que $\delta Q$ por sí solo depende de la trayectoria. En un proceso reversible, la temperatura del sistema es igual a la del foco con el que intercambia calor, por lo que $T$ es también la temperatura del sistema.

:::dimostrazione
Sean $\gamma_1$ y $\gamma_2$ dos procesos reversibles de $A$ a $B$. Al recorrer $\gamma_1$ de $A$ a $B$ y luego $\gamma_2$ en sentido contrario de $B$ a $A$ se obtiene un ciclo reversible. En el proceso inverso, cada calor intercambiado cambia de signo, por lo que la **desigualdad de Clausius** con el signo de igualdad da
$$
\int_{\gamma_1} \frac{\delta Q}{T} - \int_{\gamma_2} \frac{\delta Q}{T} = 0 ,
$$
es decir, las dos integrales son iguales.
:::
::::

:::definizione{#entropia titolo="Entropía"}
La **entropía** es la función de estado $S$ definida, salvo una constante aditiva, por la relación
$$
S(B) - S(A) = \int_A^B \left( \frac{\delta Q}{T} \right)_{\text{rev}} ,
$$
donde la integral se calcula a lo largo de un proceso reversible cualquiera de $A$ a $B$. La unidad de medida es el $\mathrm{J/K}$. Puesto que $S$ es una función de estado, la variación $\Delta S$ depende solo de los estados inicial y final. Por tanto, para un proceso irreversible se calcula a lo largo de un proceso reversible que se elige por conveniencia entre los mismos estados. En un proceso reversible se tiene $dS = \dfrac{\delta Q}{T}$, luego $\delta Q = T\, dS$. Un proceso adiabático reversible cumple $\Delta S = 0$ y se denomina **isentrópico**. Por ejemplo, un sistema que absorbe reversiblemente $1200\,\mathrm{J}$ a la temperatura constante de $300\,\mathrm{K}$ tiene $\Delta S = \dfrac{1200}{300} = 4{,}0\,\mathrm{J/K}$.
:::

:::osservazione{#diagramma-ts titolo="El plano TS"}
A lo largo de un proceso reversible representado en el plano $(S, T)$ se cumple $Q = \displaystyle\int_{S_A}^{S_B} T\, dS$, por lo que el calor absorbido es el área bajo la curva, positiva cuando la entropía aumenta.

::grafico{f="250+150*(x-1)-25*(x-1)^2" area="250+150*(x-1)-25*(x-1)^2;0;1.5;4" punti="1.5,318.75,pieno,A;4,475,pieno,B" segmenti="1.5,0,1.5,318.75;4,0,4,475" xmin=-0.3 xmax=5 ymin=0 ymax=1000 nomi="S,T" titolo="En un proceso reversible de $A$ a $B$, el calor absorbido es $Q = \displaystyle\int_{S_A}^{S_B} T\, dS$, el área bajo la curva en el plano $(S, T)$, con $T$ en kelvin y $S$ en unidades arbitrarias"}

En un ciclo reversible el área encerrada es el calor neto absorbido, es decir, el trabajo. El ciclo de Carnot en el plano $(S, T)$ es un rectángulo, porque las isotermas son segmentos horizontales y las adiabáticas reversibles son segmentos verticales. El calor absorbido es $Q_1 = T_1 \Delta S$, el trabajo es $(T_1 - T_2)\,\Delta S$ y su cociente vuelve a ser $\eta_C = 1 - \dfrac{T_2}{T_1}$.

::grafico{vettori="1,800,4,800,Q₁;4,800,4,300;4,300,1,300,Q₂;1,300,1,800" area="800;300;1;4" etichette="2.3,550,L" xmin=-0.3 xmax=5 ymin=0 ymax=1000 nomi="S,T" titolo="Ciclo de Carnot entre $T_1 = 800\,\mathrm{K}$ y $T_2 = 300\,\mathrm{K}$ en el plano $(S, T)$, con $S$ en unidades arbitrarias. El área del rectángulo es el trabajo $L = (T_1 - T_2)\,\Delta S$"}

:::

::::teorema{#entropia-e-irreversibilita titolo="Entropía en los procesos irreversibles"}
Considérese un sistema que pasa del estado de equilibrio $A$ al estado de equilibrio $B$ mediante un proceso cualquiera, intercambiando calor con focos cuyas temperaturas se denotan por $T$. Entonces
$$
S(B) - S(A) \geq \int_A^B \frac{\delta Q}{T} ,
$$
con el signo de igualdad si el proceso es reversible. Por tanto, en un proceso irreversible la variación de entropía supera la integral de Clausius. La diferencia es la entropía generada por la irreversibilidad.

:::dimostrazione
Sea $\gamma$ el proceso de $A$ a $B$ y sea $\rho$ un proceso reversible de $B$ a $A$. El ciclo formado por $\gamma$ y $\rho$ satisface la **desigualdad de Clausius**
$$
\int_{\gamma} \frac{\delta Q}{T} + \int_{\rho} \frac{\delta Q}{T} \leq 0 .
$$
Puesto que $\rho$ es reversible, por la definición de entropía se tiene $\displaystyle\int_{\rho} \frac{\delta Q}{T} = S(A) - S(B)$. Al sustituir se obtiene $\displaystyle\int_{\gamma} \frac{\delta Q}{T} \leq S(B) - S(A)$, es decir, la tesis.
:::
::::

## Entropía del gas ideal

:::richiamo{titolo="Integral del recíproco"}
Para $0 < a < b$ se cumple $\displaystyle\int_a^b \frac{dx}{x} = \ln b - \ln a = \ln\frac{b}{a}$. Se remite al tema de las integrales de Cálculo I.
:::

::::teorema{#entropia-del-gas-perfetto titolo="Variación de entropía del gas ideal"}
Considérense $n$ moles de gas ideal con capacidad calorífica molar a volumen constante $c_V$, que pasan del estado $(T_A, V_A)$ al estado $(T_B, V_B)$ mediante un proceso cualquiera. Entonces
$$
\Delta S = n c_V \ln\frac{T_B}{T_A} + nR \ln\frac{V_B}{V_A} = n c_p \ln\frac{T_B}{T_A} - nR \ln\frac{p_B}{p_A} .
$$
La fórmula también es válida para procesos irreversibles, porque $S$ es una función de estado y solo importa el par de estados. Por ejemplo, para $2{,}0$ moles de gas monoatómico, con $c_V = \dfrac{3}{2}R$, calentados a volumen constante de $300\,\mathrm{K}$ a $450\,\mathrm{K}$, se tiene $\Delta S = 2{,}0 \cdot \dfrac{3}{2} \cdot 8{,}314 \cdot \ln 1{,}5 \approx 10{,}1\,\mathrm{J/K}$.

:::dimostrazione
Se calcula $\Delta S$ a lo largo de un proceso reversible de $A$ a $B$. En un tramo infinitesimal, la primera ley da $\delta Q = dU + p\, dV$, con $dU = n c_V\, dT$ por tratarse de un gas ideal y $p = \dfrac{nRT}{V}$ por la ecuación de estado. Por tanto,
$$
dS = \frac{\delta Q}{T} = n c_V \frac{dT}{T} + nR \frac{dV}{V} ,
$$
y al integrar cada término se obtiene la primera fórmula. Para la segunda se usan $\dfrac{V_B}{V_A} = \dfrac{T_B}{T_A} \cdot \dfrac{p_A}{p_B}$, que se deduce de la ecuación de estado, y la **relación de Mayer** $c_p = c_V + R$.
$$
\begin{aligned}
\Delta S &= n c_V \ln\frac{T_B}{T_A} + nR \ln\frac{T_B}{T_A} - nR \ln\frac{p_B}{p_A} \\[6pt]
&= n c_p \ln\frac{T_B}{T_A} - nR \ln\frac{p_B}{p_A} .
\end{aligned}
$$
:::
::::

:::osservazione{#trasformazioni-del-gas-perfetto titolo="Casos particulares"}
De la fórmula general se deducen las variaciones de entropía en los procesos elementales.

- En una isoterma se tiene $\Delta S = nR \ln\dfrac{V_B}{V_A} = \dfrac{Q}{T}$, positiva en las expansiones.
- En una isócora se tiene $\Delta S = n c_V \ln\dfrac{T_B}{T_A}$.
- En una isóbara se tiene $\Delta S = n c_p \ln\dfrac{T_B}{T_A}$.
- En una adiabática reversible se tiene $\Delta S = 0$, puesto que $T V^{\gamma - 1}$ es constante y los dos logaritmos se compensan.

Para un mismo aumento de temperatura, la variación de entropía en una isóbara es mayor que en una isócora, puesto que $c_p > c_V$. A presión constante el gas absorbe más calor, porque devuelve una parte en forma de trabajo de expansión.

::grafico{curve="t,300*exp((t-1)/3),1,4.3;t,300*exp((t-1)/5),1,4.3" punti="1,300,pieno,A" etichette="2.3,640,isócora;3.5,420,isóbara" xmin=-0.3 xmax=5 ymin=0 ymax=1000 nomi="S,T" titolo="En el plano $(S, T)$, con $T$ en kelvin y $S$ en unidades arbitrarias, la isócora $T = T_A \exp\left(\dfrac{S - S_A}{n c_V}\right)$ tiene mayor pendiente que la isóbara $T = T_A \exp\left(\dfrac{S - S_A}{n c_p}\right)$ que parte del mismo estado $A$"}

:::

:::esempio{titolo="Expansión libre"}
Un gas ideal está encerrado en una de las mitades de un recipiente de paredes rígidas y aislantes. La otra mitad está vacía. Cuando se rompe el tabique, el gas ocupa todo el recipiente sin intercambiar calor ni trabajo, por lo que $\Delta U = 0$ y la temperatura final es igual a la inicial. El proceso es irreversible y cumple $Q = 0$, pero la variación de entropía se calcula a lo largo de una isoterma reversible entre los mismos estados.
$$
\Delta S = nR \ln\frac{V_B}{V_A} = nR \ln 2 .
$$
Para un mol, $\Delta S = 8{,}314 \cdot \ln 2 \approx 5{,}76\,\mathrm{J/K} > 0 = \displaystyle\int \frac{\delta Q}{T}$, de acuerdo con el teorema sobre la entropía en los procesos irreversibles.
:::

## Entropía de los cuerpos y los focos

:::teorema{#entropia-di-corpi-e-serbatoi titolo="Entropía en los focos, los cuerpos y los cambios de estado"}
Se cumplen las siguientes fórmulas, donde $Q$ es el calor absorbido.

- Para un foco a temperatura $T$ que absorbe el calor $Q$ se tiene $\Delta S = \dfrac{Q}{T}$.
- Para un cuerpo de masa $m$ y calor específico $c$ constante que se calienta o se enfría de $T_A$ a $T_B$ se tiene $\Delta S = m c \ln\dfrac{T_B}{T_A}$.
- Para una masa $m$ que cambia de estado a la temperatura $T$ con calor latente $\lambda$ se tiene $\Delta S = \pm\dfrac{m \lambda}{T}$, con signo positivo en la fusión y en la vaporización.

El foco intercambia calor a temperatura constante y el intercambio puede considerarse reversible para el foco, por lo que $\Delta S = \dfrac{Q}{T}$ incluso cuando el cuerpo con el que está en contacto se encuentra a otra temperatura. Para el cuerpo se considera un calentamiento mediante una sucesión de focos a temperaturas cada vez mayores, de modo que cada intercambio sea reversible. Entonces $\delta Q = m c\, dT$ y $\Delta S = \displaystyle\int_{T_A}^{T_B} \frac{m c\, dT}{T}$. En el cambio de estado, la temperatura permanece constante, por lo que se divide el calor $m\lambda$ por $T$. Por ejemplo, para $1{,}0\,\mathrm{kg}$ de agua que se calienta de $293\,\mathrm{K}$ a $353\,\mathrm{K}$, con $c = 4186\,\mathrm{J/(kg\cdot K)}$, se tiene $\Delta S = 4186 \ln\dfrac{353}{293} \approx 780\,\mathrm{J/K}$, y para $1{,}0\,\mathrm{kg}$ de hielo que se funde a $273\,\mathrm{K}$, con $\lambda_f = 3{,}33 \cdot 10^5\,\mathrm{J/kg}$, se tiene $\Delta S \approx 1{,}22 \cdot 10^3\,\mathrm{J/K}$.
:::

## Principio de aumento de la entropía

::::teorema{#aumento-dell-entropia titolo="Principio de aumento de la entropía"}
Considérese un sistema aislado, es decir, que no intercambia calor ni trabajo con el exterior, que pasa del estado $A$ al estado $B$. Entonces
$$
\Delta S = S(B) - S(A) \geq 0 ,
$$
con el signo de igualdad solo si el proceso es reversible. El sistema formado por un cuerpo y todos los focos y cuerpos con los que interactúa se denomina **universo** y está aislado. Por tanto, si se denota por $\Delta S_{\text{u}}$ la variación de su entropía, en todo proceso real se cumple $\Delta S_{\text{u}} > 0$. El principio establece el sentido de los procesos espontáneos, puesto que excluye todo proceso que disminuya la entropía de un sistema aislado.

:::dimostrazione
El sistema está aislado, por lo que en cada tramo del proceso se cumple $\delta Q = 0$ y la integral de Clausius es nula. Por el teorema sobre la **entropía en los procesos irreversibles** se tiene entonces $S(B) - S(A) \geq 0$, con igualdad solo en el caso reversible.
:::
::::

:::esempio{titolo="Transferencia de calor entre dos focos"}
Una cantidad de calor $Q = 1000\,\mathrm{J}$ pasa por conducción de un foco a $500\,\mathrm{K}$ a otro a $250\,\mathrm{K}$. El foco caliente absorbe $-1000\,\mathrm{J}$ y el frío $+1000\,\mathrm{J}$, por lo que
$$
\Delta S_{\text{u}} = -\frac{1000}{500} + \frac{1000}{250} = -2{,}0 + 4{,}0 = 2{,}0\,\mathrm{J/K} > 0 .
$$
La transferencia inversa daría $\Delta S_{\text{u}} = -2{,}0\,\mathrm{J/K}$ y el principio la excluye. Así se recupera el **enunciado de Clausius**.
:::

:::osservazione{#equilibrio-e-massimo-di-entropia titolo="Equilibrio y máximo de la entropía"}
Dos cuerpos de capacidad calorífica $C = 50\,\mathrm{J/K}$ a las temperaturas $400\,\mathrm{K}$ y $200\,\mathrm{K}$ forman un sistema aislado. Si el primero cede al segundo el calor $Q$, las temperaturas pasan a ser $400 - \dfrac{Q}{C}$ y $200 + \dfrac{Q}{C}$, y la entropía del sistema experimenta una variación de
$$
\Delta S(Q) = C \ln\frac{400 - \dfrac{Q}{C}}{400} + C \ln\frac{200 + \dfrac{Q}{C}}{200} .
$$
La función crece mientras la temperatura del cuerpo caliente supera la del otro y alcanza su máximo para $Q = 5\,\mathrm{kJ}$, cuando ambas temperaturas valen $300\,\mathrm{K}$. En ese punto, $\Delta S \approx 5{,}9\,\mathrm{J/K}$. Por tanto, el estado de equilibrio de un sistema aislado es el estado de **máxima entropía** compatible con las restricciones.

::grafico{f="50*(log(1-x*20/400)+log(1+x*20/200))" punti="5,5.89,pieno" segmenti="5,0,5,5.89" xmin=-0.5 xmax=10.5 ymin=-0.5 ymax=7 nomi="Q,ΔS" titolo="Variación de entropía (en $\mathrm{J/K}$) en función del calor transferido $Q$ (en $\mathrm{kJ}$). El máximo corresponde al equilibrio térmico a $300\,\mathrm{K}$"}

:::

:::osservazione{#lavoro-perso titolo="Entropía y trabajo perdido"}
Considérese un motor que funciona entre los focos $T_1 > T_2$, absorbe $Q_1$ y produce $L = Q_1 + Q_2$. En un ciclo la entropía del fluido no cambia, por lo que la entropía del universo es la suma de las de los focos, $\Delta S_{\text{u}} = -\dfrac{Q_1}{T_1} - \dfrac{Q_2}{T_2}$. Una máquina reversible que absorbiera el mismo calor $Q_1$ produciría $L_{\text{rev}} = Q_1\left(1 - \dfrac{T_2}{T_1}\right)$, y la diferencia vale
$$
L_{\text{rev}} - L = -\,Q_2 - \frac{T_2}{T_1}\, Q_1 = T_2\, \Delta S_{\text{u}} .
$$
Por tanto, el trabajo perdido a causa de las irreversibilidades es proporcional a la entropía generada. Por ejemplo, un motor entre $500\,\mathrm{K}$ y $300\,\mathrm{K}$ que absorbe $1000\,\mathrm{J}$ y produce $250\,\mathrm{J}$ genera $\Delta S_{\text{u}} = -2{,}0 + 2{,}5 = 0{,}5\,\mathrm{J/K}$ y pierde $300 \cdot 0{,}5 = 150\,\mathrm{J}$ respecto a los $400\,\mathrm{J}$ de la máquina reversible.
:::
