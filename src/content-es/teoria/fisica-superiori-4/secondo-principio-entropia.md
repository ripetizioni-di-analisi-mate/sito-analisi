---
titolo: "Segundo principio, máquinas térmicas y entropía"
sommario: "El sentido de los procesos espontáneos, el rendimiento de las máquinas térmicas, el ciclo de Carnot y el balance de entropía."
---

## Transformaciones reversibles e irreversibles

:::definizione{#reversibilita titolo="Reversibilidad"}
Una transformación es **reversible** si se puede invertir devolviendo tanto el sistema como el entorno a su estado inicial. Para lograrlo, debe ser posible invertir los intercambios mediante variaciones infinitesimales de las condiciones externas, en ausencia de rozamiento y de otras formas de disipación.

Un ejemplo es el de un gas bajo un pistón sin rozamiento. Si la presión externa supera muy ligeramente a la del gas, el pistón comprime el gas lentamente. Una disminución infinitesimal de la presión externa permite obtener una expansión lenta. En el modelo reversible, el gas pasa por los mismos estados intermedios en orden inverso. Del mismo modo, un contacto térmico reversible requiere que la diferencia de temperatura sea infinitesimal.
:::

:::osservazione
La lentitud mantiene al sistema cerca del equilibrio, por lo que la transformación es cuasiestática. Sin embargo, si hay rozamiento en el pistón, se disipa energía en ambos sentidos del movimiento. Al término de un recorrido de ida y vuelta, el gas puede encontrarse en el estado inicial, mientras que el entorno ha recibido energía que antes tenía otra forma. Por eso la transformación es **irreversible** aunque sea lenta.

El paso espontáneo de calor entre dos cuerpos a temperaturas distintas es otro proceso irreversible. Si el cuerpo caliente cede $100\,\mathrm{J}$, el cuerpo frío recibe $100\,\mathrm{J}$. El intercambio en sentido opuesto también cumpliría la conservación de la energía. El primer principio establece la cantidad de energía transferida, mientras que el segundo principio permite determinar el sentido espontáneo del intercambio.
:::

:::esempio{titolo="Energía disipada por el rozamiento en un recorrido de ida y vuelta"}
Un pistón realiza una carrera de compresión de $0{,}20\,\mathrm{m}$ y una carrera de expansión de $0{,}20\,\mathrm{m}$, con una fuerza de rozamiento constante de $15\,\mathrm{N}$. La distancia total recorrida es $0{,}40\,\mathrm{m}$, por lo que el rozamiento disipa $15\,\mathrm{N}\cdot0{,}40\,\mathrm{m}=6{,}0\,\mathrm{J}$. Esta energía pasa a las paredes y al entorno en forma de calor y no se recupera con el movimiento inverso. El gas vuelve al estado inicial, mientras que el entorno ha ganado $6{,}0\,\mathrm{J}$ de energía térmica, por lo que la transformación es irreversible.
:::

## Enunciados del segundo principio

:::teorema{#secondo-principio titolo="Enunciados de Clausius y Kelvin-Planck"}
El enunciado de **Clausius** excluye la posibilidad de un proceso cuyo único resultado sea la transferencia de calor de un cuerpo frío a uno caliente. En un frigorífico se produce una transferencia de este tipo y el compresor recibe además trabajo del exterior.

El enunciado de **Kelvin-Planck** excluye la posibilidad de una máquina cíclica cuyo único resultado sea la extracción de calor de un solo foco y su conversión íntegra en trabajo. Por tanto, en una máquina que intercambia calor únicamente con dos focos, una parte del calor absorbido del foco caliente debe cederse al foco frío.
:::

::::teorema{#equivalenza-enunciati titolo="Equivalencia de los dos enunciados"}
Una violación del enunciado de Clausius permitiría violar el de Kelvin-Planck y viceversa.

:::dimostrazione
Un motor ordinario absorbe $Q_h$ del foco caliente y cede $Q_c$ al frío. Supongamos que un dispositivo puede devolver exactamente $Q_c$ del foco frío al caliente sin recibir trabajo. El foco frío recupera su energía inicial. El sistema combinado extrae $Q_h-Q_c$ únicamente del foco caliente y realiza un trabajo de igual valor energético. Esto contradice el enunciado de Kelvin-Planck.

Supongamos ahora que una máquina puede producir un trabajo $W$ convirtiendo íntegramente una cantidad de calor $W$ extraída del foco caliente. Con ese trabajo se acciona un frigorífico que extrae $Q_c$ del foco frío y cede $Q_c+W$ al caliente. El trabajo se produce y se consume dentro del sistema combinado. El foco caliente recibe en total $Q_c$, por lo que el único resultado es la transferencia de calor del foco frío al caliente. Esto contradice el enunciado de Clausius.
:::
::::

:::attenzione
En una única expansión isotérmica reversible de un gas ideal, la energía interna permanece constante. Por tanto, el calor absorbido coincide con el trabajo realizado. El gas termina con un volumen mayor, por lo que la expansión por sí sola no constituye un ciclo. Para volver al estado inicial se necesitan otras transformaciones.
:::

:::esempio{titolo="Una máquina con un solo foco"}
Se afirma que una máquina cíclica absorbe $500\,\mathrm{J}$ por ciclo del agua de un lago a $290\,\mathrm{K}$ y produce $500\,\mathrm{J}$ de trabajo, sin ceder calor a otros focos. Se cumple el primer principio porque $Q_h-W=(500-500)\,\mathrm{J}=0=\Delta U$. El rendimiento declarado es $\eta=\dfrac{500\,\mathrm{J}}{500\,\mathrm{J}}=1$, con $Q_c=0$. El único resultado del ciclo sería la conversión íntegra de calor en trabajo con un solo foco, por lo que la máquina viola el enunciado de Kelvin-Planck y no puede existir.
:::

## Máquinas térmicas y rendimiento

:::definizione{#rendimento titolo="Balance de una máquina térmica"}
Un motor térmico cíclico absorbe una cantidad de calor $Q_h>0$ del foco caliente, cede una cantidad $Q_c>0$ al frío y realiza un trabajo neto $W>0$. Las letras $h$ y $c$ indican, respectivamente, el foco caliente y el frío. Las dos cantidades $Q_h$ y $Q_c$ son valores absolutos. Si se toma el signo del calor con respecto al fluido, el calor neto absorbido es, en cambio, $Q_h-Q_c$.

Como el fluido vuelve al estado inicial, se tiene $\Delta U=0$. Al aplicar el primer principio a todo el ciclo se obtiene
$$
0=Q_h-Q_c-W,\qquad W=Q_h-Q_c.
$$
El **rendimiento** es la fracción del calor absorbido que la máquina suministra en forma de trabajo útil,
$$
\eta=\frac{W}{Q_h}=1-\frac{Q_c}{Q_h}.
$$
El cociente no tiene unidades porque tanto el numerador como el denominador son energías. El calor neto coincide con $W$, por lo que en el denominador se usa el calor absorbido $Q_h$.
:::

:::esempio{titolo="Energía por ciclo y potencia"}
Una máquina absorbe $2000\,\mathrm{J}$ por ciclo y cede $1400\,\mathrm{J}$. El balance da
$$
\begin{aligned}
W &= (2000-1400)\,\mathrm{J}=600\,\mathrm{J},\\[6pt]
\eta &= \frac{600\,\mathrm{J}}{2000\,\mathrm{J}}=0{,}30.
\end{aligned}
$$
El rendimiento es, por tanto, del $30\%$. Con una frecuencia de $5\,\mathrm{Hz}$, la máquina repite el ciclo cinco veces en un segundo. La potencia media suministrada es $P=fW=(5\cdot600)\,\mathrm{W}=3000\,\mathrm{W}$. Al foco frío se le ceden $7000\,\mathrm{W}$, por lo que la suma de las dos potencias de salida es igual a los $10000\,\mathrm{W}$ absorbidos.

::grafico{assi=0 uguale=1 linee="-2,2 2,2 2,3 -2,3 -2,2;-1,-0.65 1,-0.65 1,0.65 -1,0.65 -1,-0.65;-2,-3 2,-3 2,-2 -2,-2 -2,-3" vettori="0,1.95,0,0.7,Q_h;0,-0.7,0,-1.95,Q_c;1.05,0,2.85,0,W" etichette="-1.37,2.5,Foco caliente;-0.61,0.03,Motor;-1.38,-2.5,Foco frío" xmin=-3 xmax=4 ymin=-3.6 ymax=3.6 titolo="Balance por ciclo. Entran $Q_h=2000\,\mathrm{J}$ y salen $Q_c=1400\,\mathrm{J}$ y $W=600\,\mathrm{J}$."}

:::

## Ciclo y teorema de Carnot

:::definizione{#ciclo-carnot titolo="Las cuatro transformaciones del ciclo"}
El ciclo de Carnot tiene lugar entre dos focos a temperaturas absolutas $T_h>T_c>0$. En el funcionamiento como motor, el fluido se expande en contacto con el foco caliente y absorbe calor a temperatura $T_h$. A continuación, prosigue su expansión adiabática reversible hasta $T_c$. A la temperatura $T_c$ se comprime y cede calor al foco frío. Finalmente, una compresión adiabática reversible lo devuelve a la temperatura y al estado iniciales.

En el plano temperatura-entropía, las isotermas tienen temperatura constante. En las adiabáticas reversibles se cumple $\Delta S=0$, por lo que la entropía es constante. Si $\Delta S_*>0$ es el aumento de entropía a lo largo de la isoterma caliente, entonces $Q_h=T_h\Delta S_*$. Como el ciclo se cierra, a lo largo de la isoterma fría la disminución tiene el mismo valor absoluto $\Delta S_*$ y se cumple $Q_c=T_c\Delta S_*$.

::grafico{linee="2,600 4,600 4,300 2,300 2,600" punti="2,600,pieno;4,600,pieno;4,300,pieno;2,300,pieno" vettori="2.55,600,3.45,600;4,515,4,385;3.45,300,2.55,300;2,385,2,515" etichette="1.78,644,A;4.05,644,B;4.05,262,C;1.78,262,D" xmin=0 xmax=5 ymin=0 ymax=750 nomi="S,T (K)" titolo="Ciclo reversible en el plano $T$–$S$. El calor absorbido en $AB$ es $600\cdot2\,\mathrm{J}$ y en $CD$ se ceden $300\cdot2\,\mathrm{J}$. En los tramos verticales, $S$ es constante."}

:::

:::osservazione
En el plano $T$–$S$, el ciclo es un rectángulo de base $\Delta S_*$ y altura $T_h-T_c$. Su área $(T_h-T_c)\,\Delta S_*$ es igual a $Q_h-Q_c$, es decir, al trabajo $W$ del ciclo. Con los valores de la figura, el área es $(600-300)\,\mathrm{K}\cdot2\,\mathrm{J/K}=600\,\mathrm{J}$. El rendimiento es $\eta=\dfrac{(T_h-T_c)\,\Delta S_*}{T_h\,\Delta S_*}=1-\dfrac{T_c}{T_h}=0{,}50$.
:::

:::esempio{titolo="El ciclo de Carnot en el plano presión-volumen"}
Un mol de gas ideal monoatómico, con $\gamma=\dfrac{5}{3}$, recorre el ciclo entre $T_h=600\,\mathrm{K}$ y $T_c=300\,\mathrm{K}$. Parte del estado $A$ con $V_A=10\,\mathrm{L}$ y se expande isotérmicamente hasta $V_B=20\,\mathrm{L}$. En las adiabáticas reversibles se cumple $TV^{\gamma-1}=\mathrm{constante}$, por lo que
$$
\begin{aligned}
V_C&=V_B\left(\frac{T_h}{T_c}\right)^{\frac{3}{2}}=20\,\mathrm{L}\cdot2^{\frac{3}{2}}\simeq56{,}6\,\mathrm{L},\\[6pt]
V_D&=V_A\left(\frac{T_h}{T_c}\right)^{\frac{3}{2}}=10\,\mathrm{L}\cdot2^{\frac{3}{2}}\simeq28{,}3\,\mathrm{L}.
\end{aligned}
$$
El calor absorbido es $Q_h=nRT_h\ln2\simeq3456\,\mathrm{J}$ y el cedido es $Q_c=nRT_c\ln2\simeq1728\,\mathrm{J}$. El trabajo neto es $W=Q_h-Q_c=1728\,\mathrm{J}$ y el rendimiento es $\eta=\dfrac{1728}{3456}=0{,}50$.

::grafico{curve="t,4986/t,10,20;t,249.3*(20/t)^(5/3),20,56.57;t,2493/t,28.28,56.57;t,88.14*(28.28/t)^(5/3),10,28.28" punti="10,498.6,pieno,A;20,249.3,pieno,B;56.57,44.07,pieno,C;28.28,88.14,pieno,D" etichette="14,420,600 K;48,95,300 K" legenda=0 xmin=0 xmax=65 ymin=0 ymax=560 nomi="V,p (kPa)" titolo="Ciclo de Carnot de un mol de gas ideal monoatómico, con $V$ en litros. $AB$ y $CD$ son isotermas a $600\,\mathrm{K}$ y $300\,\mathrm{K}$, mientras que $BC$ y $DA$ son adiabáticas reversibles."}

:::

::::teorema{#carnot titolo="Rendimiento máximo entre dos focos"}
Todo motor cíclico que intercambie calor únicamente con dos focos a las temperaturas $T_h>T_c>0$ tiene un rendimiento
$$
\eta\leq\eta_C=1-\frac{T_c}{T_h}.
$$
La igualdad se cumple para un funcionamiento reversible. En presencia de irreversibilidades, el rendimiento es inferior.

:::dimostrazione
La variación de entropía del fluido en un ciclo es cero. Las variaciones de entropía de los dos focos son $-\dfrac{Q_h}{T_h}$ y $\dfrac{Q_c}{T_c}$. La variación de la entropía total debe ser no negativa, por lo que
$$
\frac{Q_c}{T_c}-\frac{Q_h}{T_h}\geq0
\quad\Longrightarrow\quad
\frac{Q_c}{Q_h}\geq\frac{T_c}{T_h}.
$$
Al sustituir en la relación $\eta=1-\dfrac{Q_c}{Q_h}$ se obtiene el límite. Si el proceso es reversible, la variación total de entropía es nula y se alcanza el límite.
:::
::::

:::esempio{titolo="Rendimiento medido y límite teórico"}
Entre $600\,\mathrm{K}$ y $300\,\mathrm{K}$, el límite vale $\eta_C=1-\dfrac{300}{600}=0{,}50$. Para un mismo valor de $Q_h=1000\,\mathrm{J}$, un motor reversible produciría $500\,\mathrm{J}$ y cedería $500\,\mathrm{J}$.

Un motor que produce $400\,\mathrm{J}$ en el ciclo cede $600\,\mathrm{J}$ y tiene un rendimiento $0{,}40$. Los datos respetan el balance energético y el segundo principio. Una producción declarada de $600\,\mathrm{J}$ sería posible si solo se tuviera en cuenta el balance energético, pero correspondería a $\eta=0{,}60$ y violaría el límite de Carnot.

::grafico{f="100*(1-300/x)" xmin=300 xmax=900 ymin=0 ymax=80 punti="600,50,pieno" nomi="Tₕ,η_C (%)" titolo="Límite de Carnot en función de $T_h$ con $T_c=300\,\mathrm{K}$, en porcentaje. El punto destacado representa el límite a $T_h=600\,\mathrm{K}$, es decir, el $50\%$."}

:::

:::esempio{titolo="Comparación entre un motor real y el límite"}
Una central funciona entre $T_h=800\,\mathrm{K}$ y $T_c=300\,\mathrm{K}$ con un rendimiento efectivo $\eta=0{,}35$. El límite es $\eta_C=1-\dfrac{300}{800}=0{,}625$. Por cada $Q_h=1000\,\mathrm{J}$ absorbidos, la central produce $350\,\mathrm{J}$ y cede $650\,\mathrm{J}$, mientras que un motor reversible produciría $625\,\mathrm{J}$ y cedería $375\,\mathrm{J}$. La entropía de los focos aumenta en
$$
\Delta S_{\mathrm{tot}}=\left(\frac{650}{300}-\frac{1000}{800}\right)\mathrm{J/K}\simeq0{,}917\,\mathrm{J/K}.
$$
El producto $T_c\,\Delta S_{\mathrm{tot}}=275\,\mathrm{J}$ es igual a $625\,\mathrm{J}-350\,\mathrm{J}$, es decir, al trabajo que la central deja de producir con respecto al caso reversible.
:::

:::osservazione
El límite $\eta_C=1-\dfrac{T_c}{T_h}$ solo es igual a uno si $T_c=0$ o si $T_h$ es infinita. Con $T_c=300\,\mathrm{K}$, para tener $\eta_C=0{,}90$ se necesita $T_h=\dfrac{T_c}{1-\eta_C}=\dfrac{300\,\mathrm{K}}{0{,}10}=3000\,\mathrm{K}$. El límite crece cada vez más despacio al aumentar $T_h$. De $400$ a $500\,\mathrm{K}$ pasa de $0{,}25$ a $0{,}40$, mientras que de $800$ a $900\,\mathrm{K}$ pasa de $0{,}625$ a $0{,}667$.
:::

:::attenzione
En el cociente de Carnot se usan temperaturas absolutas. Para focos a $27\,{}^\circ\mathrm{C}$ y $327\,{}^\circ\mathrm{C}$, las temperaturas son aproximadamente $300$ y $600\,\mathrm{K}$, por lo que $\eta_C\simeq0{,}50$. El cociente entre los valores en grados Celsius daría un límite distinto porque el cero de la escala Celsius está desplazado con respecto al cero absoluto.
:::

## Frigoríficos y bombas de calor

:::definizione{#frigorifero titolo="Coeficientes de rendimiento"}
Un frigorífico extrae calor $Q_c>0$ del foco frío y recibe trabajo $W_{\mathrm{in}}>0$. El trabajo realizado por el fluido, con el convenio usado en el primer principio, es $-W_{\mathrm{in}}$. Como su energía interna vuelve al valor inicial,
$$
Q_h=Q_c+W_{\mathrm{in}}.
$$

En el funcionamiento como frigorífico, el efecto deseado es extraer $Q_c$, por lo que $\mathrm{COP}_f=\dfrac{Q_c}{W_{\mathrm{in}}}$. En el funcionamiento como bomba de calor, el efecto deseado es suministrar $Q_h$, por lo que $\mathrm{COP}_p=\dfrac{Q_h}{W_{\mathrm{in}}}=\mathrm{COP}_f+1$. Los coeficientes pueden superar la unidad porque el trabajo permite transferir energía desde el foco frío. Si $Q_c=600\,\mathrm{J}$ y $W_{\mathrm{in}}=200\,\mathrm{J}$, entonces $Q_h=800\,\mathrm{J}$ y los dos coeficientes valen $3$ y $4$.
:::

:::teorema{#cop-carnot titolo="Rendimiento en condiciones reversibles"}
Si el ciclo es reversible, los dos focos intercambian cantidades de entropía de igual valor absoluto, por lo que $\dfrac{Q_h}{T_h}=\dfrac{Q_c}{T_c}$. Al sustituir $Q_h=Q_c\dfrac{T_h}{T_c}$ en $W_{\mathrm{in}}=Q_h-Q_c$ se obtiene
$$
W_{\mathrm{in}}=Q_c\frac{T_h-T_c}{T_c}.
$$
De ahí se deducen los coeficientes máximos entre dos focos a temperaturas constantes,
$$
\mathrm{COP}_{f,C}=\frac{T_c}{T_h-T_c},\qquad
\mathrm{COP}_{p,C}=\frac{T_h}{T_h-T_c}.
$$
Entre $270$ y $300\,\mathrm{K}$, el frigorífico reversible tiene $\mathrm{COP}_{f,C}=9$. Por tanto, para extraer $360\,\mathrm{J}$ de la cámara se necesitan al menos $40\,\mathrm{J}$ de trabajo. Para la misma cantidad de calor extraído, un ciclo irreversible requiere más trabajo.

::grafico{assi=0 uguale=1 linee="-2,2 2,2 2,3 -2,3 -2,2;-1.45,-0.65 1.45,-0.65 1.45,0.65 -1.45,0.65 -1.45,-0.65;-2,-3 2,-3 2,-2 -2,-2 -2,-3" vettori="0,0.7,0,1.95,Q_h;0,-1.95,0,-0.7,Q_c;3.15,0,1.5,0,W_in" etichette="-1.37,2.5,Foco caliente;-1.06,0.03,Frigorífico;-1.38,-2.5,Foco frío" xmin=-3 xmax=4 ymin=-3.6 ymax=3.6 titolo="Flujos en el funcionamiento inverso. La cámara cede $Q_c$ al frigorífico, que también recibe trabajo y cede $Q_h$ al entorno."}

:::

:::esempio{titolo="Bomba de calor para una vivienda"}
El aire exterior está a $273\,\mathrm{K}$ y la vivienda a $293\,\mathrm{K}$. El coeficiente máximo es $\mathrm{COP}_{p,C}=\dfrac{293}{293-273}=14{,}65$. Para ceder a la vivienda $Q_h=3{,}6\,\mathrm{MJ}$, equivalentes a $1\,\mathrm{kWh}$, el trabajo mínimo es
$$
W_{\mathrm{in}}=\frac{Q_h}{\mathrm{COP}_{p,C}}=\frac{3{,}6\,\mathrm{MJ}}{14{,}65}\simeq0{,}246\,\mathrm{MJ},
$$
es decir, aproximadamente $0{,}068\,\mathrm{kWh}$. El resto, $3{,}35\,\mathrm{MJ}$, se extrae del aire exterior.
:::

:::attenzione
También en los coeficientes de rendimiento se usan temperaturas absolutas. Para una cámara a $0\,{}^\circ\mathrm{C}$ en un entorno a $27\,{}^\circ\mathrm{C}$ se tiene $T_c=273\,\mathrm{K}$ y $T_h=300\,\mathrm{K}$, por lo que $\mathrm{COP}_{f,C}=\dfrac{273}{27}\simeq10{,}1$. Con los valores en grados Celsius se obtendría $\dfrac{0}{27}=0$, lo que correspondería a un frigorífico incapaz de extraer calor.
:::

## Entropía del sistema

:::definizione{#entropia titolo="Variación de entropía"}
La **entropía** $S$ es una función de estado. Por tanto, la diferencia entre la entropía final y la inicial se puede calcular a lo largo de cualquier camino reversible que una los mismos estados, incluso cuando el proceso real sea irreversible.

En un intercambio reversible a temperatura constante $T$, con calor $Q_{\mathrm{rev}}$ positivo si se absorbe, se cumple
$$
\Delta S=\frac{Q_{\mathrm{rev}}}{T}.
$$
La unidad es el julio por kelvin, $\mathrm{J/K}$. Un foco ideal a $400\,\mathrm{K}$ mantiene constante su temperatura cuando cede $800\,\mathrm{J}$. Para el foco, el calor es negativo y la variación de entropía vale $-\dfrac{800\,\mathrm{J}}{400\,\mathrm{K}}=-2\,\mathrm{J/K}$.

Cuando varía la temperatura, se suman los cocientes entre las pequeñas cantidades de calor intercambiadas de forma reversible y las temperaturas respectivas. En términos de integrales, $\Delta S=\int_i^f\dfrac{\delta Q_{\mathrm{rev}}}{T}$. El calor intercambiado en un proceso irreversible y un único valor arbitrario de la temperatura no dan esta suma.
:::

:::teorema{#formule-entropia titolo="Calentamiento, cambios de fase y gases ideales"}
Para un cuerpo con capacidad calorífica $C$ constante, sin cambios de fase, el calor necesario para un pequeño aumento de temperatura es $C\,\mathrm{d}T$. La suma de las contribuciones $\dfrac{C\,\mathrm{d}T}{T}$ da
$$
\Delta S=C\ln\frac{T_f}{T_i}.
$$
Con $C=100\,\mathrm{J/K}$ y temperaturas de $300$ a $600\,\mathrm{K}$ se tiene $\Delta S=100\ln 2\,\mathrm{J/K}\simeq69{,}3\,\mathrm{J/K}$. Al invertir los estados, el cociente pasa a ser $\dfrac12$ y la entropía disminuye en la misma cantidad.

En una fusión reversible a la temperatura de equilibrio $T_{\mathrm{fus}}$, la temperatura es constante y el calor absorbido es $m\ell_f$. Por tanto, se obtiene $\Delta S=\dfrac{m\ell_f}{T_{\mathrm{fus}}}$. A la misma temperatura y para la misma masa, la solidificación presenta la variación opuesta.

Para una cantidad $n$ de gas ideal con capacidad calorífica molar $C_V$ constante, se puede elegir un camino reversible de dos tramos. En el primero se modifica la temperatura a volumen fijo y la contribución es $nC_V\ln\dfrac{T_f}{T_i}$. En el segundo se modifica el volumen a temperatura $T_f$ constante. En ese tramo $\delta Q_{\mathrm{rev}}=p\,\mathrm{d}V$ y $p=\dfrac{nRT_f}{V}$, por lo que la contribución es $nR\ln\dfrac{V_f}{V_i}$. La suma es
$$
\Delta S=nC_V\ln\frac{T_f}{T_i}+nR\ln\frac{V_f}{V_i}.
$$

::grafico{f="100*log(x/300)" punti="300,0,pieno;600,69.3,pieno" xmin=200 xmax=700 ymin=-30 ymax=90 nomi="T,ΔS (J/K)" titolo="Variación de entropía de un cuerpo con $C=100\,\mathrm{J/K}$ con respecto al estado a $300\,\mathrm{K}$, con $T$ en kelvin. El punto a $600\,\mathrm{K}$ corresponde a $100\ln2\,\mathrm{J/K}$."}

:::

:::esempio{titolo="Fusión del hielo"}
El calor latente de fusión del hielo es $\ell_f=3{,}34\cdot10^{5}\,\mathrm{J/kg}$. Para fundir $0{,}50\,\mathrm{kg}$ de hielo a $273\,\mathrm{K}$ se necesita $Q=m\ell_f=1{,}67\cdot10^{5}\,\mathrm{J}$. La temperatura permanece constante durante la fusión, por lo que
$$
\Delta S=\frac{1{,}67\cdot10^{5}\,\mathrm{J}}{273\,\mathrm{K}}\simeq612\,\mathrm{J/K}.
$$
:::

:::esempio{titolo="Expansión libre y camino reversible"}
Un mol de gas ideal se expande en el vacío dentro de un recipiente aislado. El gas no intercambia calor ni realiza trabajo sobre el exterior, por lo que $\Delta U=0$. La energía interna del gas ideal depende solo de la temperatura y se tiene $T_f=T_i$. Si el volumen se duplica, la fórmula de la variación entre los dos estados da
$$
\Delta S=R\ln2\simeq5{,}76\,\mathrm{J/K}.
$$
El calor intercambiado en el proceso real es cero, mientras que la entropía aumenta. El calor que aparece en la definición de $\Delta S$ corresponde a la isoterma reversible imaginada entre los mismos estados.

::grafico{f="2493/x" punti="10,249.3,pieno,A;20,124.65,pieno,B" xmin=0 xmax=30 ymin=0 ymax=320 nomi="V,p (kPa)" titolo="Estados inicial $A$ y final $B$ (volumen en litros) de un mol a $300\,\mathrm{K}$ cuyo volumen pasa de $10\,\mathrm{L}$ a $20\,\mathrm{L}$. Se encuentran en la misma isoterma. Durante la expansión libre, el gas no pasa por estados de equilibrio y la curva no representa el proceso real."}

:::



:::richiamo{titolo="Área bajo la gráfica de la función recíproca"}
Para $0<a<b$, el área comprendida entre la gráfica de $y=\dfrac{1}{x}$, el eje $x$ y las rectas $x=a$ y $x=b$ vale $\ln\dfrac{b}{a}$. El resultado se obtiene mediante integrales, como se explica en el tema correspondiente de Matemáticas de 5.º curso.
:::

::::teorema{#lavoro-isoterma titolo="Trabajo, calor y entropía en una expansión isotérmica"}
Una cantidad $n$ de gas ideal se expande de forma reversible a temperatura constante $T$, desde el volumen $V_i$ hasta el volumen $V_f>V_i$. El trabajo realizado por el gas y el calor absorbido son
$$
W=Q=nRT\ln\frac{V_f}{V_i},
$$
y la entropía del gas varía en $\Delta S=nR\ln\dfrac{V_f}{V_i}$.

:::dimostrazione
El trabajo realizado por el gas en una transformación reversible es el área bajo la gráfica de $p$ en función de $V$. Por la ecuación de estado, a temperatura constante, $p=\dfrac{nRT}{V}$. Por tanto, la gráfica es la de $\dfrac{1}{V}$ multiplicada por la constante $nRT$, y un factor constante multiplica el área. Según el resultado anterior, $W=nRT\ln\dfrac{V_f}{V_i}$.

La energía interna de un gas ideal depende solo de la temperatura, por lo que $\Delta U=0$. El primer principio $\Delta U=Q-W$ da entonces $Q=W$. La isoterma es un camino reversible a temperatura constante, de modo que $\Delta S=\dfrac{Q}{T}=nR\ln\dfrac{V_f}{V_i}$.
:::
::::

:::esempio{titolo="Duplicación del volumen a 300 K"}
Dos moles de gas ideal a $300\,\mathrm{K}$ duplican su volumen de $10\,\mathrm{L}$ a $20\,\mathrm{L}$. Con $R=8{,}31\,\mathrm{J/(mol\cdot K)}$ se tiene
$$
\begin{aligned}
W=Q&=2\cdot8{,}31\cdot300\cdot\ln2\,\mathrm{J}\simeq3456\,\mathrm{J},\\[6pt]
\Delta S&=\frac{3456\,\mathrm{J}}{300\,\mathrm{K}}\simeq11{,}5\,\mathrm{J/K}.
\end{aligned}
$$
El trabajo es el área bajo la isoterma de la figura. De la misma fórmula se obtiene $\Delta S=2R\ln2\simeq11{,}5\,\mathrm{J/K}$.

::grafico{f="4986/x" area="4986/x;0;10;20" punti="10,498.6,pieno,A;20,249.3,pieno,B" xmin=5 xmax=25 ymin=0 ymax=600 nomi="V,p (kPa)" titolo="Isoterma de dos moles a $300\,\mathrm{K}$, con $V$ en litros. El área coloreada entre $10\,\mathrm{L}$ y $20\,\mathrm{L}$ vale $3456\,\mathrm{J}$."}

:::

## Entropía total y procesos espontáneos

:::teorema{#entropia-totale titolo="Balance de entropía de un conjunto aislado"}
Para un conjunto aislado que incluye el sistema y todos los entornos que interactúan con él, el segundo principio adopta la forma
$$
\Delta S_{\mathrm{tot}}=\Delta S_{\mathrm{sist}}+\Delta S_{\mathrm{amb}}\geq0.
$$
En un proceso reversible se cumple la igualdad y en uno irreversible la variación es positiva. La entropía de una parte puede disminuir si la suma de las variaciones satisface el balance.
:::

:::esempio{titolo="Transferencia entre dos focos en condiciones de aislamiento"}
Dos focos a $600$ y $300\,\mathrm{K}$ intercambian $600\,\mathrm{J}$. Para evaluar la transferencia del caliente al frío se asigna signo negativo al calor del primero y positivo al calor del segundo. Como las temperaturas permanecen constantes,
$$
\begin{aligned}
\Delta S_h &= -\frac{600}{600}\,\mathrm{J/K}=-1\,\mathrm{J/K},\\[6pt]
\Delta S_c &= \frac{600}{300}\,\mathrm{J/K}=2\,\mathrm{J/K},\\[6pt]
\Delta S_{\mathrm{tot}} &= 1\,\mathrm{J/K}.
\end{aligned}
$$
El foco frío recibe la misma energía que pierde el caliente. Su aumento de entropía es mayor en valor absoluto porque la temperatura del denominador es menor. Al invertir el flujo se obtendría $\Delta S_{\mathrm{tot}}=-1\,\mathrm{J/K}$, incompatible con una transferencia directa en condiciones de aislamiento.

::grafico{assi=0 uguale=1 linee="-3,-0.65 -1,-0.65 -1,0.65 -3,0.65 -3,-0.65;1,-0.65 3,-0.65 3,0.65 1,0.65 1,-0.65" vettori="-0.95,0,0.95,0,600 J" etichette="-2.73,0,600 K;1.3,0,300 K" xmin=-3.5 xmax=3.5 ymin=-1.35 ymax=1.45 titolo="Transferencia directa de $600\,\mathrm{J}$. La entropía del foco caliente varía en $-1\,\mathrm{J/K}$ y la del frío en $+2\,\mathrm{J/K}$."}

:::

::::teorema{#passaggio-diretto titolo="Signo de la variación de entropía en la transferencia directa de calor"}
Un foco a temperatura $T_h$ cede directamente el calor $Q>0$ a un foco a temperatura $T_c<T_h$ (en kelvin). La variación total de entropía es
$$
\Delta S_{\mathrm{tot}}=Q\,\frac{T_h-T_c}{T_hT_c}>0.
$$
Para $T_h=600\,\mathrm{K}$, $T_c=300\,\mathrm{K}$ y $Q=600\,\mathrm{J}$ se obtiene $600\cdot\dfrac{300}{180000}\,\mathrm{J/K}=1\,\mathrm{J/K}$.

:::dimostrazione
El foco caliente pierde el calor $Q$ a temperatura constante, por lo que $\Delta S_h=-\dfrac{Q}{T_h}$. El foco frío lo recibe a temperatura constante, por lo que $\Delta S_c=\dfrac{Q}{T_c}$. La suma es $\Delta S_{\mathrm{tot}}=Q\left(\dfrac{1}{T_c}-\dfrac{1}{T_h}\right)=Q\,\dfrac{T_h-T_c}{T_hT_c}$. Como $Q>0$, $T_h>T_c>0$ y, por tanto, $T_h-T_c>0$, el valor es positivo. La transferencia en sentido opuesto cambia el signo de $Q$ y daría $\Delta S_{\mathrm{tot}}<0$, por lo que no puede producirse como único efecto.
:::
::::

:::attenzione
En una transformación adiabática se cumple $Q=0$, pero no siempre $\Delta S=0$. La entropía de un sistema en una adiabática permanece constante solo si la transformación es reversible. En la expansión libre de un mol que duplica su volumen, $Q=0$ y $\Delta S=R\ln2\simeq5{,}76\,\mathrm{J/K}>0$.
:::

:::richiamo{titolo="Entropía con capacidad calorífica constante"}
Para un cuerpo con capacidad calorífica $C$ constante que pasa de la temperatura $T_i$ a la temperatura $T_f$ sin cambios de fase, se cumple $\Delta S=C\ln\dfrac{T_f}{T_i}$.
:::

::::teorema{#miscelazione titolo="Mezcla de dos masas iguales"}
Dos cuerpos con la misma masa $m$ y el mismo calor específico $c$, a temperaturas $T_1\neq T_2$ (en kelvin), se ponen en contacto en un recipiente aislado y alcanzan el equilibrio sin cambios de fase. La temperatura final es $T_f=\dfrac{T_1+T_2}{2}$ y la variación total de entropía es
$$
\Delta S_{\mathrm{tot}}=mc\ln\frac{(T_1+T_2)^2}{4T_1T_2}>0.
$$

:::dimostrazione
El recipiente está aislado, por lo que la suma de las cantidades de calor intercambiadas es nula, $mc(T_f-T_1)+mc(T_f-T_2)=0$. De ello se deduce $T_f=\dfrac{T_1+T_2}{2}$. Según el resultado anterior, las variaciones de entropía de los dos cuerpos son $mc\ln\dfrac{T_f}{T_1}$ y $mc\ln\dfrac{T_f}{T_2}$, y su suma es $mc\ln\dfrac{T_f^2}{T_1T_2}$. Al sustituir $T_f$ se tiene $T_f^2=\dfrac{(T_1+T_2)^2}{4}$.

Se cumple $(T_1+T_2)^2-4T_1T_2=(T_1-T_2)^2>0$ porque $T_1\neq T_2$. Por tanto, $T_f^2>T_1T_2$ y el argumento del logaritmo es mayor que uno. El logaritmo es, pues, positivo y $\Delta S_{\mathrm{tot}}>0$.
:::
::::

:::esempio{titolo="Agua caliente y agua fría"}
Se mezclan $1{,}0\,\mathrm{kg}$ de agua a $300\,\mathrm{K}$ y $1{,}0\,\mathrm{kg}$ de agua a $360\,\mathrm{K}$, con $c=4{,}19\cdot10^{3}\,\mathrm{J/(kg\cdot K)}$. La temperatura final es $T_f=330\,\mathrm{K}$. Las variaciones de entropía son
$$
\begin{aligned}
\Delta S_1&=4190\ln\frac{330}{300}\,\mathrm{J/K}\simeq399{,}3\,\mathrm{J/K},\\[6pt]
\Delta S_2&=4190\ln\frac{330}{360}\,\mathrm{J/K}\simeq-364{,}6\,\mathrm{J/K},\\[6pt]
\Delta S_{\mathrm{tot}}&\simeq34{,}8\,\mathrm{J/K}.
\end{aligned}
$$
El agua fría gana más entropía de la que pierde el agua caliente porque el calor intercambiado, $4190\cdot30\,\mathrm{J}\simeq1{,}26\cdot10^{5}\,\mathrm{J}$, se divide por temperaturas que, en promedio, son más bajas.
:::


:::osservazione
En el ciclo de una máquina, el fluido vuelve al estado inicial, por lo que su variación de entropía es nula. Para el motor real de $400\,\mathrm{J}$, con $Q_h=1000\,\mathrm{J}$ a $600\,\mathrm{K}$ y $Q_c=600\,\mathrm{J}$ a $300\,\mathrm{K}$, el aumento de entropía de los focos vale
$$
\Delta S_{\mathrm{tot}}=\left(-\frac{1000}{600}+\frac{600}{300}\right)\,\mathrm{J/K}
=\frac13\,\mathrm{J/K}.
$$
El balance indica que el ciclo es irreversible. El mismo cálculo para el motor reversible, que cede $500\,\mathrm{J}$ al foco frío, da cero.
:::

## Interpretación microscópica

:::osservazione{#interpretazione titolo="Macroestados y microestados"}
Un **macroestado** describe el sistema mediante magnitudes medias como la presión, el volumen y la temperatura. Un **microestado** especifica una configuración microscópica compatible con el macroestado. Si los microestados compatibles son equiprobables, la fórmula de Boltzmann es $S=k_B\ln\Omega$, donde $\Omega$ es el número de microestados y $k_B$ es la constante de Boltzmann.

Para un gas ideal que ocupa el doble de volumen a la misma temperatura, el volumen disponible para la posición de cada partícula se duplica. Para $N$ partículas, el número de configuraciones de las posiciones aumenta en un factor $2^N$. La variación estadística es entonces $k_B\ln(2^N)=Nk_B\ln2=nR\ln2$, que coincide con la obtenida a partir del camino reversible.

Después de la expansión, la probabilidad de encontrar todas las partículas en la mitad inicial es $2^{-N}$ en el modelo de partículas independientes. Para una muestra macroscópica, este valor es despreciable. El cálculo explica cuantitativamente por qué la expansión espontánea es observable, mientras que el regreso espontáneo a la configuración inicial es extremadamente improbable.
:::

:::esempio{titolo="Probabilidad de la configuración inicial"}
Con $N=10$ partículas independientes, la probabilidad de encontrarlas todas en la mitad inicial del recipiente es $2^{-10}=\dfrac{1}{1024}\simeq9{,}8\cdot10^{-4}$. Con $N=100$ pasa a ser $2^{-100}\simeq7{,}9\cdot10^{-31}$. Cada partícula adicional reduce la probabilidad a la mitad, por lo que para un mol, con $N\simeq6{,}02\cdot10^{23}$, el exponente de $2$ es $-6{,}02\cdot10^{23}$.
:::
