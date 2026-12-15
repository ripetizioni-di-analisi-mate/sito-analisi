---
titolo: "Primer principio y transformaciones termodinámicas"
sommario: "Signos del calor y del trabajo, energía interna, transformaciones de los gases ideales, diagramas de presión y volumen y balances en los ciclos."
---

## Sistema y convenios de signos

:::definizione{#sistema titolo="Sistema cerrado e intercambios de energía"}
El **sistema** es la porción de materia que se elige para su estudio. Todo lo demás constituye el entorno. Un sistema cerrado intercambia energía sin intercambiar materia. El gas de un cilindro cerrado por un pistón puede recibir energía de la pared caliente y transferir una parte al desplazar el pistón. La pared móvil forma parte de la frontera a través de la cual se produce el intercambio.

El calor $Q$ es positivo cuando entra en el sistema. El trabajo $W$ es positivo cuando el sistema lo realiza sobre el entorno. Por tanto, en una expansión contra una presión externa positiva se cumple $W>0$. Durante una compresión, el entorno ejerce la fuerza en el sentido del desplazamiento del pistón y cede energía al sistema, por lo que el trabajo **del gas** es negativo. En este capítulo se consideran sistemas cerrados en reposo como conjunto, con variaciones macroscópicas de energía cinética y potencial despreciables.
:::

:::esempio{titolo="Elección de la frontera"}
En un recipiente rígido y aislado, una resistencia eléctrica calienta el gas. Si el sistema incluye el gas y la resistencia, la energía entra a través de los cables en forma de trabajo eléctrico. Si el sistema es solo el gas, la resistencia caliente se encuentra fuera de la frontera elegida y puede transferir energía al gas en forma de calor. El balance se escribe después de establecer qué cuerpos pertenecen al sistema.
:::

:::osservazione{titolo="Cilindro con pistón"}
En el esquema, el gas ocupa la parte del cilindro situada bajo el pistón. La flecha del calor dirigida hacia el gas indica $Q>0$ y la flecha del trabajo dirigida hacia el exterior indica $W>0$. Cuando el pistón sube, el volumen aumenta y el gas realiza trabajo. Cuando el pistón baja, la flecha del trabajo se invierte y $W<0$.

::grafico{linee="2,1 2,4.6;5,1 5,4.6;2,1 5,1;2,3 5,3" vettori="3.5,0.1,3.5,0.9,Q;3.5,3.1,3.5,4.4,W" etichette="3.5,2,Gas" xmin=0 xmax=7 ymin=0 ymax=5.5 assi=0 titolo="El calor $Q$ entra en el gas por la base del cilindro. El gas realiza el trabajo $W$ sobre el pistón."}
:::

:::attenzione
Algunos textos denotan por $W$ el trabajo realizado *sobre* el gas y escriben $\Delta U=Q+W$. Con ese convenio, el trabajo es positivo en una compresión. Para un gas que recibe $500\,\mathrm{J}$ en forma de calor y $300\,\mathrm{J}$ en forma de trabajo del pistón se cumple $\Delta U=800\,\mathrm{J}$ con ambos convenios. En este capítulo $W$ es el trabajo realizado por el gas, por lo que $W=-300\,\mathrm{J}$ y
$$
\Delta U=500\,\mathrm{J}-(-300\,\mathrm{J})=800\,\mathrm{J}.
$$
:::

## Primer principio

:::teorema{#primo-principio titolo="Conservación de la energía"}
Bajo las hipótesis indicadas, la conservación de la energía para un sistema cerrado se escribe
$$
\Delta U=Q-W,
$$
donde $\Delta U=U_f-U_i$ es la variación de la energía interna, es decir, de la energía microscópica del sistema. Cuando el gas absorbe $800\,\mathrm{J}$ y realiza $300\,\mathrm{J}$ de trabajo, entran $800\,\mathrm{J}$ y salen $300\,\mathrm{J}$. Por tanto, la energía interna aumenta en $500\,\mathrm{J}$.

La energía interna es una **función de estado** porque su variación solo depende de los estados inicial y final. Para calcular el calor y el trabajo también hay que conocer el proceso que los conecta. A partir de dos medidas independientes se puede hallar la tercera magnitud utilizando $Q=\Delta U+W$ o $W=Q-\Delta U$.
:::

:::esempio{titolo="Compresión con cesión de calor"}
Un gas cede $200\,\mathrm{J}$ y recibe $500\,\mathrm{J}$ de trabajo del pistón. Con el convenio adoptado, $Q=-200\,\mathrm{J}$ y $W=-500\,\mathrm{J}$. Por tanto,
$$
\Delta U=-200\,\mathrm{J}-(-500\,\mathrm{J})=300\,\mathrm{J}.
$$
El gas pierde energía a través de la pared, mientras que el pistón le transfiere una cantidad mayor. El balance es positivo y la energía interna aumenta.
:::

:::esempio{titolo="Combinaciones de signos"}
El balance $\Delta U=Q-W$ da resultados distintos según los signos de los intercambios.
- Con $Q=+600\,\mathrm{J}$ y $W=+200\,\mathrm{J}$ se obtiene $\Delta U=+400\,\mathrm{J}$.
- Con $Q=+200\,\mathrm{J}$ y $W=+600\,\mathrm{J}$ se obtiene $\Delta U=-400\,\mathrm{J}$. El gas realiza más trabajo que el calor que recibe y la diferencia procede de su energía interna.
- Con $Q=0$ y $W=+300\,\mathrm{J}$ se obtiene $\Delta U=-300\,\mathrm{J}$.
- Con $Q=-300\,\mathrm{J}$ y $W=0$ se obtiene $\Delta U=-300\,\mathrm{J}$.

Los dos últimos casos tienen la misma variación de energía interna. En el tercero el gas pierde energía al realizar trabajo y en el cuarto la pierde al ceder calor.
:::

:::attenzione
El calor absorbido coincide con el aumento de energía interna solo si el trabajo total es nulo. En una expansión isotérmica reversible de un gas ideal, $\Delta U=0$ y $Q=W>0$. La energía recibida en forma de calor se transfiere íntegramente al entorno en forma de trabajo.
:::

## Trabajo en el diagrama presión-volumen

::::teorema{#lavoro-volume titolo="Trabajo de expansión y compresión"}
Consideremos un gas en un cilindro con un pistón ideal, de masa y rozamiento despreciables. La presión externa $p_{\mathrm{est}}$ es constante y el único trabajo es el de cambio de volumen. El trabajo de cambio de volumen realizado por el gas es $W=p_{\mathrm{est}}(V_f-V_i)$. Si el proceso es cuasiestático, se puede utilizar la presión del gas $p$ en el diagrama $p$-$V$. El trabajo es el área con signo bajo la trayectoria, positiva en la expansión y negativa en la compresión.

:::dimostrazione
El pistón tiene un área $A$ y el desplazamiento $\Delta x$ es positivo hacia el exterior. La fuerza resistente ejercida sobre el pistón tiene módulo $p_{\mathrm{est}}A$ y la variación de volumen es $\Delta V=A\Delta x$. Por tanto, el trabajo intercambiado es $W=p_{\mathrm{est}}A\Delta x=p_{\mathrm{est}}\Delta V$. Si la presión varía de forma cuasiestática, la trayectoria se puede dividir en tramos cada vez más pequeños, en cada uno de los cuales el producto $p\Delta V$ aproxima el trabajo. La suma de estos productos es el área con signo bajo la curva en el límite de una subdivisión cada vez más fina. Para un tramo rectilíneo el área es la de un trapecio y vale
$$
W=\frac{p_i+p_f}{2}(V_f-V_i).
$$
:::
::::

:::esempio{titolo="Trabajo de una expansión isobárica"}
A $150\,\mathrm{kPa}$ el volumen pasa de $1$ a $3\,\mathrm{L}$. Como $1\,\mathrm{kPa}\cdot\mathrm{L}=10^3\,\mathrm{Pa}\cdot10^{-3}\,\mathrm{m^3}=1\,\mathrm{J}$, el rectángulo de altura $150\,\mathrm{kPa}$ y base $2\,\mathrm{L}$ da directamente $W=300\,\mathrm{J}$. Recorrer el mismo tramo en compresión cambia el signo del trabajo porque $\Delta V=-2\,\mathrm{L}$.

::grafico{linee="1,150 3,150" area="150;0;1;3" punti="1,150,pieno,A;3,150,pieno,B" vettori="1.5,150,2.55,150" xmin=0 xmax=4 ymin=0 ymax=200 nomi="V,p (kPa)" titolo="El tramo de A a B se recorre hacia volúmenes mayores. El área coloreada vale $300\,\mathrm{J}$. El volumen se expresa en litros."}
:::

:::esempio{titolo="Trabajo a lo largo de un tramo rectilíneo"}
Un gas pasa de forma cuasiestática de $A=(2\,\mathrm{L},240\,\mathrm{kPa})$ a $B=(6\,\mathrm{L},120\,\mathrm{kPa})$ a lo largo de un segmento. El área bajo el segmento es la de un trapecio de bases $240\,\mathrm{kPa}$ y $120\,\mathrm{kPa}$ y altura $4\,\mathrm{L}$. Por tanto,
$$
W=\frac{240+120}{2}\cdot4\,\mathrm{J}=720\,\mathrm{J}.
$$
El volumen aumenta, por lo que el trabajo es positivo. La presión media a lo largo del segmento es $180\,\mathrm{kPa}$, un valor intermedio entre los de los extremos, y al multiplicarla por $\Delta V=4\,\mathrm{L}$ se obtienen los mismos $720\,\mathrm{J}$.

::grafico{linee="2,240 6,120" area="300-30*x;0;2;6" punti="2,240,pieno,A;6,120,pieno,B" vettori="3.5,195,4.5,165" xmin=0 xmax=7 ymin=0 ymax=300 nomi="V,p (kPa)" titolo="El trapecio bajo el segmento $AB$ tiene un área de $720\,\mathrm{J}$. El volumen se expresa en litros."}
:::

:::osservazione{titolo="Presión en atmósferas"}
Si la presión se da en atmósferas y el volumen en litros, el producto $1\,\mathrm{atm}\cdot\mathrm{L}$ vale aproximadamente $101{,}3\,\mathrm{J}$ porque $1\,\mathrm{atm}\simeq1{,}013\cdot10^{5}\,\mathrm{Pa}$ y $1\,\mathrm{L}=10^{-3}\,\mathrm{m^3}$. Un gas que se expande $3\,\mathrm{L}$ a una presión constante de $2\,\mathrm{atm}$ realiza un trabajo de $6\,\mathrm{atm\cdot L}\simeq608\,\mathrm{J}$.
:::

:::attenzione
En un proceso rápido la presión interna puede variar de un punto a otro del gas. En ese caso, la curva trazada entre los estados de equilibrio inicial y final es insuficiente para hallar el trabajo. En el modelo del pistón ideal se necesita la presión externa durante el desplazamiento.
:::

## Energía interna y capacidades caloríficas molares

:::definizione{#calori-molari titolo="Capacidades caloríficas molares a volumen y a presión constantes"}
Para un gas ideal la energía interna solo depende de la temperatura. Si la capacidad calorífica molar a volumen constante $C_V$ es aproximadamente constante en el intervalo de temperatura considerado, entonces $\Delta U=nC_V\Delta T$, donde $n$ es el número de moles y $\Delta T=T_f-T_i$. La magnitud $C_V$ mide cuánta energía por mol y por kelvin hay que suministrar en forma de calor manteniendo el volumen constante. Para el gas ideal monoatómico clásico se cumple $C_V=\dfrac{3}{2}R$. Para un gas ideal diatómico con rotaciones activas y vibraciones despreciables se cumple $C_V\simeq\dfrac{5}{2}R$. Estas capacidades caloríficas molares se miden en $\mathrm{J/(mol\,K)}$.

Para un mol de gas monoatómico cuya temperatura aumenta $20\,\mathrm{K}$, con $R=8{,}314\,\mathrm{J/(mol\,K)}$, se obtiene $\Delta U=1\cdot\dfrac{3}{2}\cdot8{,}314\cdot20\,\mathrm{J}\simeq249\,\mathrm{J}$. El calor coincide con este valor cuando el gas está encerrado en un recipiente rígido y solo puede realizar trabajo de cambio de volumen. Un cilindro con pistón permite también un intercambio de trabajo.
:::

:::esempio{titolo="Gas diatómico"}
La temperatura de dos moles de gas ideal diatómico, con $C_V=\dfrac{5}{2}R$, aumenta $30\,\mathrm{K}$. La variación de energía interna es
$$
\Delta U=2\cdot\frac{5}{2}\cdot8{,}314\cdot30\,\mathrm{J}\simeq1247\,\mathrm{J}.
$$
Con el mismo número de moles y el mismo aumento de temperatura, un gas monoatómico tendría $\Delta U=2\cdot\dfrac{3}{2}\cdot8{,}314\cdot30\,\mathrm{J}\simeq748\,\mathrm{J}$. Las moléculas diatómicas también almacenan energía en la rotación, por lo que para el mismo $\Delta T$ requieren más energía.
:::

:::attenzione
La fórmula $\Delta U=nC_V\Delta T$ es válida para cualquier transformación de un gas ideal, no solo a volumen constante. Para un mol de gas monoatómico cuya temperatura aumenta $100\,\mathrm{K}$ a presión constante se tiene $\Delta U=\dfrac{3}{2}R\cdot100\,\mathrm{K}\simeq1247\,\mathrm{J}$. El producto $nC_p\Delta T\simeq2079\,\mathrm{J}$ es el calor absorbido y supera a $\Delta U$ porque también incluye el trabajo de aproximadamente $831\,\mathrm{J}$.
:::

:::richiamo{titolo="Ecuación de estado del gas ideal"}
Para $n$ moles de gas ideal a presión $p$, volumen $V$ y temperatura absoluta $T$ se cumple $pV=nRT$, con $R=8{,}314\,\mathrm{J/(mol\,K)}$. Si la presión es constante, $p\,\Delta V=nR\,\Delta T$. Véase el capítulo sobre temperatura, calor y gases ideales.
:::

::::teorema{#relazione-mayer titolo="Relación de Mayer"}
Para un gas ideal, la capacidad calorífica molar a presión constante $C_p$ y la correspondiente a volumen constante cumplen $C_p-C_V=R$. Para un mismo aumento de temperatura, mantener la presión constante exige más calor porque el gas se expande y realiza trabajo.

:::dimostrazione
En un calentamiento isobárico cuasiestático, la ecuación de estado da $p\Delta V=nR\Delta T$. Como entran $nC_p\Delta T$ en forma de calor y el gas realiza $nR\Delta T$ de trabajo, el primer principio da
$$
nC_V\Delta T=nC_p\Delta T-nR\Delta T.
$$
Al dividir por $n\Delta T$ para una variación no nula se obtiene $C_V=C_p-R$.
:::
::::

## Isócoras e isóbaras

::::teorema{#isocora-isobara titolo="Dos transformaciones con una magnitud constante"}
En una **isócora** el volumen es constante. Si el único trabajo posible es el de cambio de volumen, resulta $W=0$ y $Q=nC_V\Delta T$. En el diagrama el segmento es vertical y tiene área nula. A volumen y número de moles constantes, $p\propto T$, por lo que la variación de la presión permite hallar la de la temperatura.

En una **isóbara** cuasiestática la presión es constante. Para un gas ideal se tiene $W=nR\Delta T$ y $Q=nC_p\Delta T$. En un enfriamiento isobárico se cumple $\Delta T<0$, por lo que el gas se contrae, realiza trabajo negativo y cede calor. Para un mol de gas monoatómico que se calienta de $300$ a $400\,\mathrm{K}$, se cumple $\Delta U\simeq1247\,\mathrm{J}$ en ambos procesos. En la isócora este es también el calor absorbido. En la isóbara el trabajo vale aproximadamente $831\,\mathrm{J}$ y el calor es de unos $2079\,\mathrm{J}$, calculado antes de redondear las contribuciones.

:::dimostrazione
En la isócora, $\Delta V=0$, por lo que $W=p\,\Delta V=0$ y el primer principio da $Q=\Delta U$. Para un gas ideal, $\Delta U=nC_V\Delta T$ y, por tanto, $Q=nC_V\Delta T$. En la isóbara cuasiestática la ecuación de estado da $W=p\,\Delta V=nR\,\Delta T$. La energía interna vuelve a variar en $\Delta U=nC_V\Delta T$ porque solo depende de la temperatura. El primer principio da entonces
$$
Q=\Delta U+W=n(C_V+R)\Delta T.
$$
La relación de Mayer da $C_V+R=C_p$, por lo que $Q=nC_p\Delta T$.
:::
::::

:::esempio{titolo="Calentamiento a volumen constante"}
Un gas en un recipiente rígido pasa de $300$ a $450\,\mathrm{K}$ partiendo de $100\,\mathrm{kPa}$. Con volumen y número de moles constantes, $\dfrac{p_f}{p_i}=\dfrac{T_f}{T_i}=\dfrac{450}{300}=\dfrac{3}{2}$, por lo que $p_f=150\,\mathrm{kPa}$. Si se tienen $0{,}5\,\mathrm{mol}$ de gas monoatómico, el calor absorbido es
$$
Q=\Delta U=0{,}5\cdot\frac{3}{2}\cdot8{,}314\cdot150\,\mathrm{J}\simeq935\,\mathrm{J}.
$$
:::

:::esempio{titolo="Isócora e isóbara con la misma variación de temperatura"}
Un gas ideal monoatómico parte del estado $A=(2\,\mathrm{L},100\,\mathrm{kPa})$. Una isócora lo lleva a $B=(2\,\mathrm{L},150\,\mathrm{kPa})$ y una isóbara lo lleva a $C=(3\,\mathrm{L},100\,\mathrm{kPa})$. Como $p_BV_B=300\,\mathrm{J}=p_CV_C$, los estados $B$ y $C$ tienen la misma temperatura y en ambos procesos
$$
nR\Delta T=(300-200)\,\mathrm{J}=100\,\mathrm{J},
\qquad
\Delta U=\frac{3}{2}\cdot100\,\mathrm{J}=150\,\mathrm{J}.
$$
En la isócora se cumple $Q_{AB}=150\,\mathrm{J}$. En la isóbara el trabajo es $W=100\cdot1\,\mathrm{J}=100\,\mathrm{J}$, por lo que $Q_{AC}=(150+100)\,\mathrm{J}=250\,\mathrm{J}$. El calor adicional respecto a la isócora coincide con el trabajo.

::grafico{f="300/x" punti="2,100,pieno,A;2,150,pieno,B;3,100,pieno,C" linee="2,100 2,150;2,100 3,100" vettori="2,115,2,140;2.3,100,2.75,100" xmin=0 xmax=4 ymin=0 ymax=250 nomi="V,p (kPa)" legenda="\text{isoterma }pV=300\,\mathrm{J}" titolo="Los estados $B$ y $C$ están en la misma isoterma y tienen la misma temperatura. El volumen se expresa en litros."}
:::

:::esempio{#cammini titolo="Mismos estados, dos trabajos distintos"}
Un gas ideal monoatómico pasa de $A=(2\,\mathrm{L},100\,\mathrm{kPa})$ a $C=(4\,\mathrm{L},200\,\mathrm{kPa})$. Aun sin conocer $n$ se puede hallar la variación de energía interna porque $nR\Delta T=\Delta(pV)$. Por tanto,
$$
\Delta U=\frac32\left(p_CV_C-p_AV_A\right)
=\frac32(800-200)\,\mathrm{J}=900\,\mathrm{J}.
$$

::grafico{linee="2,100 2,200 4,200;2,100 4,100 4,200" punti="2,100,pieno,A;2,200,pieno,B;4,200,pieno,C;4,100,pieno,D" vettori="2,123,2,173;2.5,200,3.5,200;2.5,100,3.5,100;4,123,4,173" xmin=0 xmax=5 ymin=0 ymax=250 nomi="V,p (kPa)" titolo="Las trayectorias A-B-C y A-D-C tienen los mismos extremos. El tramo horizontal superior corresponde al trabajo mayor. El volumen se expresa en litros."}

En la isócora $AB$ el trabajo es nulo. En la isóbara $BC$ la presión es $200\,\mathrm{kPa}$, por lo que $W_{ABC}=200\cdot2\,\mathrm{J}=400\,\mathrm{J}$. En la trayectoria $ADC$ la expansión se produce a solo $100\,\mathrm{kPa}$, por lo que $W_{ADC}=100\cdot2\,\mathrm{J}=200\,\mathrm{J}$. En ambos casos el gas debe ganar los mismos $900\,\mathrm{J}$ de energía interna. Al aplicar $Q=\Delta U+W$ se obtienen $1300\,\mathrm{J}$ a lo largo de $ABC$ y $1100\,\mathrm{J}$ a lo largo de $ADC$.
:::

## Isotermas y adiabáticas

::::teorema{#isoterma titolo="Isoterma reversible del gas ideal"}
En una **isoterma** la temperatura permanece constante. Para un gas ideal, $\Delta U=0$, por lo que $Q=W$. Si la transformación es reversible, el trabajo es el área con signo bajo la hipérbola $p=\dfrac{nRT}{V}$ y vale
$$
W=nRT\ln\frac{V_f}{V_i}.
$$
El cociente entre los volúmenes no tiene unidades y el logaritmo es natural. A $300\,\mathrm{K}$, un mol de gas que duplica su volumen realiza un trabajo de $W\simeq1729\,\mathrm{J}$ y absorbe la misma cantidad de calor. Si se recorre la isoterma en sentido contrario, el cociente de los volúmenes se invierte, el logaritmo cambia de signo y el gas cede la misma cantidad de calor.

:::dimostrazione
En cada estado de la isoterma la ley de los gases da $p=\dfrac{nRT}{V}$, con $nRT$ constante. El trabajo es el área con signo bajo esta curva entre $V_i$ y $V_f$, por lo que es $nRT$ veces el área bajo la curva $\dfrac{1}{V}$ en el mismo intervalo. Como la derivada de $\ln V$ es $\dfrac1V$, esa área vale $\ln V_f-\ln V_i=\ln\dfrac{V_f}{V_i}$. Se deduce que
$$
W=nRT\ln\frac{V_f}{V_i}.
$$
Como $nRT=p_iV_i$, el trabajo también se escribe $W=p_iV_i\ln\dfrac{V_f}{V_i}$ y, para un gas ideal, $\Delta U=0$ da $Q=W$.
:::
::::

:::esempio{titolo="Isoterma de 1 a 3 litros"}
Un gas ideal con $nRT=600\,\mathrm{J}$ se expande reversiblemente a temperatura constante de $1$ a $3\,\mathrm{L}$. La presión disminuye de $600$ a $200\,\mathrm{kPa}$ y el trabajo es
$$
W=600\ln3\,\mathrm{J}\simeq659\,\mathrm{J}.
$$
El valor está comprendido entre $200\cdot2\,\mathrm{J}=400\,\mathrm{J}$ y $600\cdot2\,\mathrm{J}=1200\,\mathrm{J}$, es decir, entre los trabajos de dos isóbaras a la presión mínima y a la presión máxima del mismo intervalo de volúmenes.

::grafico{f="600/x" area="600/x;0;1;3" punti="1,600,pieno,A;3,200,pieno,B" xmin=0 xmax=4 ymin=0 ymax=800 nomi="V,p (kPa)" legenda="p=\dfrac{600}{V}" titolo="El área bajo la hipérbola entre $1$ y $3\,\mathrm{L}$ vale $600\ln3\,\mathrm{J}\simeq659\,\mathrm{J}$. El volumen se expresa en litros."}
:::

:::richiamo{titolo="Relación de Mayer"}
Para un gas ideal con $C_V$ constante, la capacidad calorífica molar a presión constante cumple $C_p-C_V=R$. Por tanto, el cociente $\gamma=\dfrac{C_p}{C_V}$ vale $1+\dfrac{R}{C_V}$, es decir, $\dfrac{5}{3}$ para un gas monoatómico.
:::

::::teorema{#adiabatica titolo="Transformación adiabática"}
Una transformación es **adiabática** cuando $Q=0$. El primer principio da $\Delta U=-W$. Por tanto, un gas ideal que se expande realizando trabajo disminuye su energía interna y se enfría. Para un mol de gas monoatómico que pasa de $400$ a $300\,\mathrm{K}$ durante una expansión adiabática, $\Delta U=\dfrac32 R\cdot(-100\,\mathrm{K})\simeq-1247\,\mathrm{J}$ y, por tanto, $W\simeq1247\,\mathrm{J}$.

Para una adiabática *reversible* de un gas ideal con capacidades caloríficas molares constantes,
$$
pV^\gamma=\text{constante},
\qquad TV^{\gamma-1}=\text{constante},
\qquad \gamma=\frac{C_p}{C_V}.
$$
La segunda relación se deduce de la primera porque $p=\dfrac{nRT}{V}$. Para un gas monoatómico, $\gamma=\dfrac53$. Si el volumen se duplica reversiblemente, el cociente entre las temperaturas final e inicial es $2^{-\frac23}\simeq0{,}63$. Por tanto, para un gas inicialmente a $400\,\mathrm{K}$, la temperatura desciende hasta unos $252\,\mathrm{K}$. Las relaciones entre presión, volumen y temperatura requieren reversibilidad, mientras que el balance $\Delta U=-W$ es válido para cualquier adiabática bajo las hipótesis del capítulo.


:::dimostrazione
En un pequeño paso reversible el gas realiza un trabajo $p\,dV$. Como $Q=0$, la disminución de energía interna cumple $nC_V\,dT=-p\,dV$. Al sustituir $p=\dfrac{nRT}{V}$ y dividir por $nT$ se obtiene
$$
C_V\frac{dT}{T}=-R\frac{dV}{V}.
$$
Al sumar los pequeños pasos, el término $\dfrac{dT}{T}$ da el logaritmo del cociente de las temperaturas porque la derivada de $\ln T$ es $\dfrac1T$. Lo mismo ocurre con los volúmenes. Así pues,
$$
\ln\frac{T_f}{T_i}=-\frac{R}{C_V}\ln\frac{V_f}{V_i}.
$$
La relación de Mayer da $\dfrac{R}{C_V}=\gamma-1$. Al pasar del logaritmo a su argumento se obtiene $T_fV_f^{\gamma-1}=T_iV_i^{\gamma-1}$. Como $T=\dfrac{pV}{nR}$ con $n$ constante, al sustituir en la relación anterior se obtiene también $p_fV_f^\gamma=p_iV_i^\gamma$.
:::

::grafico{f="400/x;400/x^(5/3)" punti="1,400,pieno,A;2,200,pieno,B;2,125.992,pieno,C" xmin=0 xmax=3.1 ymin=0 ymax=500 nomi="V,p (kPa)" legenda="\text{isoterma};\text{adiabática}" titolo="Desde el estado A, con $V=1\,\mathrm{L}$ y $p=400\,\mathrm{kPa}$, la expansión hasta $2\,\mathrm{L}$ conduce a una presión menor a lo largo de la adiabática reversible porque el gas se enfría. El volumen se expresa en litros."}
::::

:::esempio{titolo="Compresión adiabática reversible"}
Un gas ideal monoatómico a $300\,\mathrm{K}$ se comprime reversiblemente, sin intercambio de calor, hasta la mitad del volumen inicial. De la relación $TV^{\gamma-1}=\text{constante}$ con $\gamma=\dfrac{5}{3}$ se obtiene
$$
\frac{T_f}{T_i}=\left(\frac{V_i}{V_f}\right)^{\frac{2}{3}}=2^{\frac{2}{3}}\simeq1{,}59,
$$
por lo que $T_f\simeq476\,\mathrm{K}$. La presión final es $2^{\frac{5}{3}}\simeq3{,}17$ veces la inicial porque $p_fV_f^\gamma=p_iV_i^\gamma$. El gas se calienta porque todo el trabajo recibido aumenta la energía interna.
:::

:::esempio{titolo="Trabajo adiabático a partir de los datos de estado"}
Un gas ideal monoatómico experimenta una expansión adiabática reversible desde $V_i=1\,\mathrm{L}$ y $p_i=400\,\mathrm{kPa}$ hasta $V_f=2\,\mathrm{L}$. La presión final es $p_f=400\cdot2^{-\frac{5}{3}}\,\mathrm{kPa}\simeq126\,\mathrm{kPa}$. Como $nR\Delta T=\Delta(pV)$ y $\Delta U=\dfrac{3}{2}nR\Delta T$, el trabajo es
$$
W=-\Delta U=\frac{3}{2}\left(p_iV_i-p_fV_f\right)\simeq\frac{3}{2}(400-252)\,\mathrm{J}\simeq222\,\mathrm{J}.
$$
La isoterma reversible entre los mismos volúmenes daría $400\ln2\,\mathrm{J}\simeq277\,\mathrm{J}$. En la adiabática se realiza menos trabajo porque la presión disminuye más deprisa.
:::

## Ciclos y dependencia de la trayectoria

:::definizione{#ciclo titolo="Balance en un ciclo"}
Un **ciclo** devuelve el sistema al estado inicial. Por tanto, la energía interna recupera su valor de partida y
$$
\Delta U_{\mathrm{ciclo}}=0,\qquad Q_{\mathrm{tot}}=W_{\mathrm{tot}}.
$$
En un ciclo rectangular recorrido en sentido horario, el gas se expande a la presión $p_h$ y se comprime a la presión $p_l<p_h$. Si se denotan por $V_h$ y $V_l$ el volumen mayor y el menor, respectivamente, los tramos horizontales dan $p_h(V_h-V_l)$ y $-p_l(V_h-V_l)$. En los lados verticales el trabajo es nulo. Por tanto, el trabajo total es el área encerrada por el ciclo, $(p_h-p_l)(V_h-V_l)$. En sentido antihorario cada tramo se recorre en sentido contrario y el trabajo total cambia de signo.
:::

:::esempio{titolo="Expansión y compresión en un ciclo horario"}
Con presiones $300$ y $100\,\mathrm{kPa}$ y volúmenes $1$ y $3\,\mathrm{L}$, la expansión da $W_{\mathrm{esp}}=600\,\mathrm{J}$ y la compresión da $W_{\mathrm{comp}}=-200\,\mathrm{J}$. Se obtienen $W_{\mathrm{tot}}=400\,\mathrm{J}$ y $Q_{\mathrm{tot}}=400\,\mathrm{J}$. El calor neto es la suma con signo de todos los intercambios. Para calcular el rendimiento de una máquina térmica se distingue este valor del calor total absorbido únicamente en los tramos con $Q>0$.

::grafico{linee="1,100 1,300 3,300 3,100 1,100" area="300;100;1;3" vettori="1,145,1,240;1.45,300,2.55,300;3,250,3,155;2.55,100,1.45,100" xmin=0 xmax=4 ymin=0 ymax=350 nomi="V,p (kPa)" titolo="En el ciclo horario el área del rectángulo es el trabajo neto de $400\,\mathrm{J}$. El volumen se expresa en litros."}
:::

:::esempio{titolo="Ciclo triangular de un gas monoatómico"}
Un gas ideal monoatómico recorre en sentido horario el ciclo $A\to C\to B\to A$, con $A=(1\,\mathrm{L},100\,\mathrm{kPa})$, $C=(3\,\mathrm{L},300\,\mathrm{kPa})$ y $B=(3\,\mathrm{L},100\,\mathrm{kPa})$. Los productos $pV$ valen $100\,\mathrm{J}$ en $A$, $900\,\mathrm{J}$ en $C$ y $300\,\mathrm{J}$ en $B$.
- En el segmento $AC$ se tiene $W=\dfrac{100+300}{2}\cdot2\,\mathrm{J}=400\,\mathrm{J}$ y $\Delta U=\dfrac{3}{2}(900-100)\,\mathrm{J}=1200\,\mathrm{J}$, por lo que $Q=1600\,\mathrm{J}$.
- En la isócora $CB$ se tiene $W=0$ y $\Delta U=\dfrac{3}{2}(300-900)\,\mathrm{J}=-900\,\mathrm{J}$, por lo que $Q=-900\,\mathrm{J}$.
- En la isóbara $BA$ se tiene $W=100\cdot(-2)\,\mathrm{J}=-200\,\mathrm{J}$ y $\Delta U=\dfrac{3}{2}(100-300)\,\mathrm{J}=-300\,\mathrm{J}$, por lo que $Q=-500\,\mathrm{J}$.

Las tres variaciones de energía interna suman cero. El trabajo neto es $W_{\mathrm{tot}}=(400-200)\,\mathrm{J}=200\,\mathrm{J}$, igual al calor neto $(1600-900-500)\,\mathrm{J}$ y al área del triángulo, $\dfrac{1}{2}\cdot2\,\mathrm{L}\cdot200\,\mathrm{kPa}$. A lo largo de $AC$ el producto $pV$ crece y el volumen aumenta, por lo que en cada tramo tanto $\Delta U$ como $W$ son positivos y el calor entra a lo largo de todo el segmento. Por tanto, el calor absorbido es $1600\,\mathrm{J}$ y el trabajo neto representa una fracción $\dfrac{200}{1600}=\dfrac{1}{8}$ de ese calor.

::grafico{linee="1,100 3,300 3,100 1,100" area="100*x;100;1;3" punti="1,100,pieno,A;3,300,pieno,C;3,100,pieno,B" vettori="1.7,170,2.3,230;3,230,3,170;2.5,100,1.5,100" xmin=0 xmax=4 ymin=0 ymax=350 nomi="V,p (kPa)" titolo="El ciclo $A\to C\to B\to A$ se recorre en sentido horario. El área del triángulo es el trabajo neto de $200\,\mathrm{J}$. El volumen se expresa en litros."}
:::

## Transformaciones reales y comprobaciones del balance

:::osservazione{#controlli titolo="Expansión libre y comprobación de los signos"}
En un recipiente rígido y aislado, un gas ocupa una cámara separada de una segunda cámara vacía. Cuando se retira la separación, el gas se expande en el vacío y el sistema permanece aislado. Como la expansión se produce contra una presión externa nula, $W=0$, y como el aislamiento impide el intercambio de calor, $Q=0$. El primer principio da $\Delta U=0$. Para un gas ideal se deduce también que $\Delta T=0$.

La expansión libre es adiabática e irreversible. Por tanto, se puede utilizar $\Delta U=-W$, mientras que la ley $pV^\gamma=\text{constante}$ describe otra clase de procesos. Si el volumen final es el doble y la temperatura no cambia, la ley de los gases da $p_f=\dfrac12p_i$. Una expansión adiabática *reversible* entre los mismos volúmenes daría una presión final menor porque en ese caso el gas se enfría al realizar trabajo.
:::

:::esempio{titolo="Expansión libre e isoterma entre los mismos dos estados"}
Un gas ideal parte de $V_i=2\,\mathrm{L}$ y $p_i=200\,\mathrm{kPa}$. En una expansión libre aislada con volumen final $4\,\mathrm{L}$, la energía interna y la temperatura permanecen constantes. Por tanto, el gas llega a $p_f=100\,\mathrm{kPa}$ con $Q=W=0$. Los mismos estados también pueden conectarse mediante una isoterma reversible. En ese caso el trabajo es
$$
W=p_iV_i\ln\frac{V_f}{V_i}=400\ln2\,\mathrm{J}\simeq277\,\mathrm{J}.
$$
A lo largo de la isoterma entran $277\,\mathrm{J}$ en forma de calor y sale la misma cantidad de energía en forma de trabajo. En ambos procesos la variación de energía interna es nula, como se deduce de la igualdad de las temperaturas en los extremos.
:::

:::esempio{titolo="Isoterma contra una presión externa constante"}
Un gas ideal, en contacto con un foco térmico que mantiene la temperatura constante, pasa de $V_i=2\,\mathrm{L}$ y $p_i=200\,\mathrm{kPa}$ a $V_f=4\,\mathrm{L}$ y $p_f=100\,\mathrm{kPa}$. El pistón se desplaza contra una presión externa constante de $100\,\mathrm{kPa}$. El trabajo es
$$
W=p_{\mathrm{est}}(V_f-V_i)=100\cdot2\,\mathrm{J}=200\,\mathrm{J},
$$
y como $\Delta U=0$, el calor absorbido es $Q=W=200\,\mathrm{J}$. Los estados inicial y final son los mismos que los de la isoterma reversible, que requiere $277\,\mathrm{J}$. La variación de energía interna es igual en ambos procesos, mientras que el trabajo y el calor dependen del proceso seguido.
:::
