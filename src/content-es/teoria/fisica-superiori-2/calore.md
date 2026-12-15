---
titolo: "Calor y calorimetría"
sommario: "Calor específico, capacidad calorífica, equilibrio, potencia y transmisión del calor."
---

## Calor y temperatura

:::definizione{#calore titolo="Energía transferida por una diferencia de temperatura"}
El **calor** es la energía que pasa de un cuerpo a otro porque los dos tienen temperaturas distintas. El calor pasa del cuerpo más caliente al más frío. Se representa por $Q$ y se mide en julios ($\mathrm J$), la unidad de energía del Sistema Internacional (SI) de unidades. Dos cuerpos a la misma temperatura no intercambian calor y se dice que están en **equilibrio térmico**.

El **sistema** es el cuerpo o conjunto de cuerpos que se elige estudiar. El **balance** del sistema es el recuento de la energía que entra y de la que sale. En el balance se escribe $Q>0$ si el sistema recibe energía en forma de calor y $Q<0$ si la cede. Las palabras *absorbido* y *cedido* indican para qué cuerpo se está escribiendo el balance.
:::

:::osservazione{titolo="Signo del calor en el balance"}
Una taza caliente sobre un platillo más frío le cede energía. Para la taza, el intercambio tiene signo negativo porque pierde energía. Para el platillo, el mismo intercambio tiene signo positivo porque recibe energía. Si el sistema es el conjunto de la taza y el platillo, el intercambio se produce en su interior y no cambia la energía total. En cambio, los intercambios con el aire atraviesan la frontera del conjunto, es decir, la superficie que lo separa del exterior.
:::

:::osservazione{#confine-termico titolo="Elección de la frontera del sistema"}
La **frontera** del sistema es la superficie que lo separa de todo lo demás, que se denomina **entorno**. Si el sistema es únicamente el agua contenida en una taza, tanto la taza como el aire están fuera de la frontera. Cuando el agua se calienta, una parte de la energía que recibe el conjunto de la taza y el agua queda en la taza, por lo que medir la energía que recibe el conjunto no basta para saber cuánta ha recibido el agua.

Si el sistema es el conjunto de la taza y el agua, el intercambio entre ambas es interno y no aparece en el balance. En él sí se incluyen las siguientes contribuciones.
- Los intercambios con el aire.
- La energía suministrada por un calentador, si lo hay.
- Cualquier otra energía que atraviese la frontera elegida.

Por eso se escribe el nombre del sistema antes del balance, de modo que cada contribución se asigne al cuerpo correspondiente.

Dos procedimientos distintos pueden llevar la misma agua a la misma temperatura final.
- El agua se calienta en un recipiente más caliente. En este caso recibe energía en forma de calor debido a la diferencia de temperatura.
- El agua se calienta en un recipiente **aislado**, es decir, que no intercambia calor con el exterior, mientras un agitador la remueve durante mucho tiempo. En este caso recibe energía en forma de **trabajo**, es decir, por efecto de la fuerza que ejerce el agitador al moverse.

Por tanto, la variación de temperatura puede ser la misma aunque la energía haya llegado de distinta forma. De ahí que solo se pueda obtener el calor intercambiado a partir de la variación de temperatura cuando el enunciado especifica las demás contribuciones, por ejemplo indicando que son despreciables.
:::

## Calor específico

:::teorema{#specifico titolo="Calentamiento sin cambios de estado"}
Un cuerpo de masa $m$ permanece en la misma **fase**, es decir, sigue siendo sólido, líquido o gaseoso, y su temperatura solo cambia porque intercambia calor. El calor necesario es **proporcional** a la masa, es decir, el doble de masa requiere el doble de calor. También es proporcional a la variación de temperatura, por lo que un aumento doble requiere el doble de calor. Por último, depende del material. Con los signos se escribe

$$
Q=mc\Delta T,\qquad \Delta T=T_f-T_i.
$$

La letra griega $\Delta$ (*delta*) indica una variación, es decir, el valor final menos el inicial. Aquí $T_i$ es la temperatura inicial y $T_f$ la final. Una variación de $1\,{}^\circ\mathrm C$ (grado Celsius) es igual a una variación de $1\,\mathrm K$ (kelvin), por lo que $\Delta T$ tiene el mismo valor en las dos unidades. De $10\,{}^\circ\mathrm C$ a $40\,{}^\circ\mathrm C$ se tiene $\Delta T=(40-10)\,\mathrm K=30\,\mathrm K$.

El número $c$ es el **calor específico** del material. Es la energía necesaria para aumentar un kelvin la temperatura de un kilogramo de ese material y se mide en $\mathrm{J/(kg\,K)}$, *julios por kilogramo y kelvin*. La fórmula es válida cuando $c$ se mantiene aproximadamente constante en el intervalo de temperatura considerado.

Como $m>0$ y $c>0$ para los materiales estudiados, el signo de $Q$ es el de $\Delta T$.
- Si el cuerpo se calienta, $\Delta T>0$ y $Q>0$, es decir, se absorbe calor.
- Si el cuerpo se enfría, $\Delta T<0$ y el cálculo da un número negativo. El **módulo** $|Q|$, es decir, el valor sin signo, es el calor cedido.

Durante un cambio de estado, como la fusión del hielo o la ebullición del agua, el cuerpo absorbe calor mientras su temperatura se mantiene constante. Por tanto, en ese tramo no se aplica la fórmula $Q=mc\Delta T$. Estos casos se estudian en el capítulo sobre los cambios de estado, mediante el calor latente.
:::

:::esempio{titolo="La misma energía en el cobre y en el agua"}
Dos muestras, es decir, dos porciones de material, tienen ambas masa $0{,}50\,\mathrm{kg}$ y absorben por separado $2100\,\mathrm J$. Una es de agua, de fórmula química $\mathrm{H_2O}$, con $c=4200\,\mathrm{J/(kg\,K)}$. La otra es de cobre, de símbolo $\mathrm{Cu}$, con $c=400\,\mathrm{J/(kg\,K)}$. Ambas permanecen en la misma fase. Al dividir ambos miembros de $Q=mc\Delta T$ por $mc$ se obtiene $\Delta T=\dfrac{Q}{mc}$, de modo que

$$
\Delta T_{\mathrm{H_2O}}=\frac{2100}{0{,}50\cdot4200}\,\mathrm K=\frac{2100}{2100}\,\mathrm K=1{,}0\,\mathrm K,\qquad \Delta T_{\mathrm{Cu}}=\frac{2100}{0{,}50\cdot400}\,\mathrm K=\frac{2100}{200}\,\mathrm K=10{,}5\,\mathrm K.
$$

Con la misma energía, el cobre se calienta más porque cada kelvin de aumento requiere $200\,\mathrm J$ para el cobre y $2100\,\mathrm J$ para el agua. En la gráfica de $Q$ en kilojulios ($1\,\mathrm{kJ}=1000\,\mathrm J$) en función de $\Delta T$, cada material se representa mediante una recta que parte del origen y la del agua es la de mayor pendiente.

::grafico{f="2.1*x;0.2*x" legenda="\mathrm{H_2O};\mathrm{Cu}" punti="1,2.1,pieno;10.5,2.1,pieno" xmin=0 xmax=12 ymin=0 ymax=4 nomi="ΔT (K),Q (kJ)" titolo="Los dos puntos a la misma altura corresponden a 2,1 kJ. Sus abscisas son distintas."}
:::

:::esempio{titolo="Calentamiento y enfriamiento de una misma muestra"}
Una muestra de masa $0{,}30\,\mathrm{kg}$ tiene calor específico $900\,\mathrm{J/(kg\,K)}$ y permanece en la misma fase. Cada kelvin de aumento requiere $0{,}30\cdot900=270\,\mathrm J$.
- Si pasa de $10$ a $40\,{}^\circ\mathrm C$, la variación es $+30\,\mathrm K$ y el calor absorbido vale $270\cdot30=+8100\,\mathrm J$.
- Si vuelve de $40$ a $10\,{}^\circ\mathrm C$, la variación es $-30\,\mathrm K$ y el calor vale $270\cdot(-30)=-8100\,\mathrm J$.

El segundo resultado es válido si el calor específico es el mismo y no hay otros intercambios de energía.

También se puede dividir el calentamiento en dos tramos, de $10$ a $25\,{}^\circ\mathrm C$ y de $25$ a $40\,{}^\circ\mathrm C$. Cada tramo mide $15\,\mathrm K$, por lo que cada contribución vale $270\cdot15=4050\,\mathrm J$. La suma $4050+4050$ da de nuevo $8100\,\mathrm J$, porque en los dos tramos cada kelvin requiere los mismos $270\,\mathrm J$. La **pendiente** de una recta indica cuánto sube por cada unidad de desplazamiento horizontal. Si las medidas muestran que la gráfica del calor en función de la temperatura tiene pendientes distintas en los dos tramos, para cada tramo se utiliza su propio número de julios por kelvin.
:::

## Capacidad calorífica

:::definizione{#capacita titolo="La respuesta térmica del cuerpo completo"}
La **capacidad calorífica** $C$ de un cuerpo es la energía que absorbe el cuerpo completo por cada kelvin de aumento de su temperatura en las condiciones consideradas. Se mide en $\mathrm{J/K}$, *julios por kelvin*. Para un cuerpo **homogéneo**, es decir, formado por el mismo material en todos sus puntos, de masa $m$, la capacidad calorífica es el calor específico multiplicado por la masa. Al sustituir por $C$ el producto $mc$ en la fórmula del calor se obtiene la segunda relación.

$$
C=mc,\qquad Q=C\Delta T.
$$

Dos partes que ya están en equilibrio, es decir, a la misma temperatura, se calientan juntas en $\Delta T$. La energía total es $C_1\Delta T+C_2\Delta T$ y al sacar $\Delta T$ como factor común se obtiene $(C_1+C_2)\Delta T$. La suma de las capacidades solo es válida para las partes que experimentan la misma variación de temperatura.

En una gráfica con $Q$ en el eje vertical y $\Delta T$ en el horizontal, un cuerpo se representa mediante una recta que parte del origen. Su pendiente, es decir, el aumento de $Q$ cuando $\Delta T$ aumenta en $1\,\mathrm K$, es la capacidad calorífica en $\mathrm{J/K}$. Si se intercambian los ejes, con $\Delta T$ en vertical y $Q$ en horizontal, la pendiente vale $\dfrac1C$ y se mide en $\mathrm{K/J}$.
:::

:::esempio{titolo="Separación de la muestra y el recipiente"}
Una masa de $0{,}40\,\mathrm{kg}$ se calienta junto con su recipiente. La gráfica medida de $Q$ en función de $\Delta T$ tiene pendiente $500\,\mathrm{J/K}$, que es la capacidad calorífica de la muestra y el recipiente juntos. El recipiente solo tiene capacidad $80\,\mathrm{J/K}$. Por tanto, la capacidad de la muestra es $(500-80)\,\mathrm{J/K}=420\,\mathrm{J/K}$. Al dividir por la masa se obtiene $c=\dfrac{420}{0{,}40}\,\mathrm{J/(kg\,K)}=1050\,\mathrm{J/(kg\,K)}$. Si se atribuyese a la muestra toda la pendiente, se obtendría $\dfrac{500}{0{,}40}\,\mathrm{J/(kg\,K)}=1250\,\mathrm{J/(kg\,K)}$, un valor demasiado grande.

::grafico{f="0.5*x;0.42*x;0.08*x" punti="10,5,pieno;10,4.2,pieno;10,0.8,pieno" xmin=0 xmax=12 ymin=0 ymax=7 nomi="ΔT (K),Q (kJ)" legenda="\mathrm{total};\mathrm{muestra};\mathrm{recipiente}" titolo="Con un aumento de 10 K, la muestra absorbe 4,2 kJ y el recipiente 0,8 kJ."}
:::

:::esempio{#pendenze-calorimetro titolo="Determinación del calor específico con dos masas"}
Se utiliza el mismo recipiente para calentar, en dos ensayos, dos masas distintas del mismo material. En cada ensayo, la masa y el recipiente tienen siempre la misma temperatura. La **potencia disipada**, es decir, la energía que pasa al aire cada segundo, es despreciable, o sea, tan pequeña que puede ignorarse. La pendiente de la gráfica del calor necesario en función de la variación común de temperatura es la capacidad del conjunto. Esta es la suma de la capacidad $C_{\mathrm{rec}}$ del recipiente y la capacidad $mc$ de la muestra, $C_{\mathrm{tot}}=C_{\mathrm{rec}}+mc$.
- Para $m_1=0{,}20\,\mathrm{kg}$ la pendiente es $120\,\mathrm{J/K}$.
- Para $m_2=0{,}60\,\mathrm{kg}$ la pendiente es $280\,\mathrm{J/K}$.

Del primer ensayo al segundo la masa aumenta en $(0{,}60-0{,}20)\,\mathrm{kg}=0{,}40\,\mathrm{kg}$ y la pendiente aumenta en $(280-120)\,\mathrm{J/K}=160\,\mathrm{J/K}$. El término del recipiente es igual en ambos ensayos, por lo que la resta lo elimina y el aumento de pendiente se debe únicamente a la masa añadida. Después se obtiene $C_{\mathrm{rec}}$ a partir del primer ensayo, restando de la pendiente la capacidad de la muestra.

$$
\begin{aligned}
c&=\frac{280-120}{0{,}60-0{,}20}\,\mathrm{J/(kg\,K)}=\frac{160}{0{,}40}\,\mathrm{J/(kg\,K)}=400\,\mathrm{J/(kg\,K)}\\[6pt]
C_{\mathrm{rec}}&=(120-0{,}20\cdot 400)\,\mathrm{J/K}=(120-80)\,\mathrm{J/K}=40\,\mathrm{J/K}.
\end{aligned}
$$

En el segundo ensayo, el recipiente y la muestra dan juntos $(40+0{,}60\cdot400)\,\mathrm{J/K}=(40+240)\,\mathrm{J/K}=280\,\mathrm{J/K}$, como en la medida. Con un solo ensayo únicamente se halla la capacidad total. Para repartirla entre el recipiente y la muestra hay que conocer una de las dos capacidades o realizar una medida independiente.

::grafico{f="120*x;280*x" punti="10,1200,pieno;10,2800,pieno" xmin=0 xmax=12 ymin=0 ymax=3500 nomi="ΔT (K),Q (J)" legenda="0{,}20\,\mathrm{kg};0{,}60\,\mathrm{kg}" titolo="Las dos pendientes corresponden al conjunto de la muestra y el recipiente. Su diferencia aísla la contribución de los 0,40 kg añadidos."}
:::

## Equilibrio térmico

::::teorema{#equilibrio titolo="Balance de energía en un sistema aislado"}
Dos cuerpos a distinta temperatura puestos en contacto intercambian calor hasta alcanzar una temperatura común $T_f$, llamada **temperatura de equilibrio**. El cuerpo 1 tiene capacidad calorífica $C_1>0$ y temperatura inicial $T_{1,i}$. El cuerpo 2 tiene capacidad $C_2>0$ y temperatura inicial $T_{2,i}$. En los subíndices, la $i$ significa *inicial*. Se parte de tres hipótesis.
- El sistema está aislado, es decir, no intercambia energía con el exterior.
- Los cuerpos permanecen en la misma fase.
- Entre los cuerpos solo se intercambia calor.

Entonces el balance da

$$
T_f=\frac{C_1T_{1,i}+C_2T_{2,i}}{C_1+C_2}.
$$

Esta es una **media ponderada**, es decir, una media en la que cada valor cuenta en proporción a su peso, que aquí es la capacidad calorífica del cuerpo. Por tanto, $T_f$ está comprendida entre las dos temperaturas iniciales y más cerca de la del cuerpo de mayor capacidad. Si las capacidades son iguales, se obtiene la media aritmética $\dfrac{T_{1,i}+T_{2,i}}{2}$. Si los cuerpos son de la misma sustancia, se sustituye $C=mc$ y se simplifica el calor específico, por lo que los pesos son las masas. Con tres o más cuerpos se añade un término por cada cuerpo en el numerador y en el denominador.

:::dimostrazione
El sistema está aislado, por lo que la energía total no cambia y el calor cedido por un cuerpo es absorbido por el otro. En símbolos se escribe $Q_1+Q_2=0$. Al sustituir $Q_1=C_1(T_f-T_{1,i})$ y $Q_2=C_2(T_f-T_{2,i})$ se obtiene

$$
C_1(T_f-T_{1,i})+C_2(T_f-T_{2,i})=0.
$$

Por la propiedad distributiva, $C_1(T_f-T_{1,i})=C_1T_f-C_1T_{1,i}$, y lo mismo vale para el segundo término. Después se pasan a la derecha los términos sin $T_f$, cambiándoles el signo.

$$
C_1T_f+C_2T_f=C_1T_{1,i}+C_2T_{2,i}.
$$

Se saca $T_f$ como factor común a la izquierda, con lo que se obtiene $(C_1+C_2)T_f$, y se divide por $C_1+C_2$, que es positivo y, por tanto, distinto de cero. Los pesos $\dfrac{C_1}{C_1+C_2}$ y $\dfrac{C_2}{C_1+C_2}$ son positivos y su suma es $\dfrac{C_1+C_2}{C_1+C_2}=1$. Por ello, $T_f$ está comprendida entre las dos temperaturas iniciales.
:::
::::

:::esempio{titolo="Interpretación de las dos cantidades de calor"}
Se mezclan $0{,}25\,\mathrm{kg}$ de agua a $60\,{}^\circ\mathrm C$ y $0{,}75\,\mathrm{kg}$ de agua a $20\,{}^\circ\mathrm C$, despreciando el recipiente y los intercambios con el entorno. La sustancia es la misma, por lo que los pesos son las masas.

$$
T_f=\frac{0{,}25\cdot60+0{,}75\cdot20}{0{,}25+0{,}75}\,{}^\circ\mathrm C=\frac{15+15}{1{,}00}\,{}^\circ\mathrm C=30\,{}^\circ\mathrm C.
$$

El calor específico es común, por lo que se pueden comparar las dos cantidades de calor incluso sin conocer su valor, dividiendo cada una por $c$. Se obtienen $\dfrac{Q_1}{c}=0{,}25\cdot(30-60)\,\mathrm{kg\,K}=-7{,}5\,\mathrm{kg\,K}$ y $\dfrac{Q_2}{c}=0{,}75\cdot(30-20)\,\mathrm{kg\,K}=+7{,}5\,\mathrm{kg\,K}$. Los dos resultados tienen el mismo módulo y signos opuestos, por lo que el agua caliente cede exactamente la energía que absorbe el agua fría.

En la gráfica, para una temperatura final $T$ cualquiera, las curvas $0{,}25\,(60-T)$ y $0{,}75\,(T-20)$ se cortan en el punto $E$, a $30\,{}^\circ\mathrm C$.

::grafico{curve="t,0.25*(60-t),20,60;t,0.75*(t-20),20,60" punti="30,7.5,pieno,E" xmin=20 xmax=68 ymin=0 ymax=32 nomi="T final (°C),|Q|/c (kg K)" legenda="\mathrm{cedido};\mathrm{absorbido}" titolo="La intersección muestra la temperatura a la que las dos cantidades de calor tienen el mismo módulo."}
:::

:::teorema{#bilancio-aperto titolo="Cuándo es válida la media de temperaturas"}
La temperatura de equilibrio es la media ponderada de las temperaturas iniciales cuando se cumplen simultáneamente tres condiciones.
- El sistema solo intercambia calor en su interior.
- Todas las partes permanecen en la misma fase.
- Cada parte alcanza la misma temperatura final.

Si, en cambio, el sistema recibe energía del exterior y las demás contribuciones al balance son despreciables, la suma de las cantidades de calor de las partes es igual a la energía **neta** $E_{\mathrm{est}}$ recibida del exterior, es decir, la energía que entra menos la que sale. Para dos partes se escribe

$$
C_1(T_f-T_{1,i})+C_2(T_f-T_{2,i})=E_{\mathrm{est}}.
$$

Al despejar $T_f$ siguiendo los mismos pasos que en el caso aislado se obtiene la media ponderada más el término $\dfrac{E_{\mathrm{est}}}{C_1+C_2}$.

$$
T_f=\frac{C_1T_{1,i}+C_2T_{2,i}}{C_1+C_2}+\frac{E_{\mathrm{est}}}{C_1+C_2}.
$$

Con más partes, el denominador es la suma de todas las capacidades, que se escribe $\sum_j C_j$. La letra griega $\Sigma$ (*sigma* mayúscula) indica una suma. Las capacidades son positivas y se suponen constantes en los intervalos considerados. Si un calentador suministra energía y parte de ella pasa al entorno, $E_{\mathrm{est}}$ es la diferencia entre ambas cantidades. Por ejemplo, unas partes de capacidad total $400\,\mathrm{J/K}$ que se calientan en $10\,\mathrm K$ reciben $400\cdot10=4000\,\mathrm J$. Si el calentador ha suministrado $5000\,\mathrm J$, los otros $5000-4000=1000\,\mathrm J$ han pasado al entorno.

Se consideran dos capacidades de $160\,\mathrm{J/K}$ y $640\,\mathrm{J/K}$, a $70$ y a $20\,{}^\circ\mathrm C$. La media ponderada vale $\dfrac{160\cdot70+640\cdot20}{800}\,{}^\circ\mathrm C=\dfrac{24000}{800}\,{}^\circ\mathrm C=30\,{}^\circ\mathrm C$. Si durante el proceso llegan $4000\,\mathrm J$ del exterior, el término adicional vale $\dfrac{4000}{800}\,\mathrm K=5\,\mathrm K$ y $T_f=35\,{}^\circ\mathrm C$. El cuerpo inicialmente caliente intercambia $160\cdot(35-70)\,\mathrm J=-5600\,\mathrm J$, es decir, cede $5600\,\mathrm J$. El que inicialmente estaba frío absorbe $640\cdot(35-20)\,\mathrm J=9600\,\mathrm J$. Por tanto, la suma de las dos contribuciones es $-5600+9600=+4000\,\mathrm J$, igual a la energía recibida del exterior.

La tabla compara tres ensayos con las mismas capacidades y las mismas temperaturas iniciales. Una energía neta de $-4\,\mathrm{kJ}$ significa que $4\,\mathrm{kJ}$ salen del sistema. En ese caso la temperatura final disminuye cinco kelvin, de $30$ a $25\,{}^\circ\mathrm C$, y el cuerpo caliente cede más energía.

| Energía neta | Temperatura final | Contribución del cuerpo caliente |
| --- | --- | --- |
| $-4\,\mathrm{kJ}$ | $25\,{}^\circ\mathrm C$ | $-7{,}2\,\mathrm{kJ}$ |
| $0\,\mathrm{kJ}$ | $30\,{}^\circ\mathrm C$ | $-6{,}4\,\mathrm{kJ}$ |
| $+4\,\mathrm{kJ}$ | $35\,{}^\circ\mathrm C$ | $-5{,}6\,\mathrm{kJ}$ |

En la gráfica, cada ensayo es un punto y los tres puntos están en una recta. La recta corta al eje horizontal en $30\,{}^\circ\mathrm C$, la temperatura de equilibrio sin intercambios con el exterior.

::grafico{linee="20,-8 45,12" punti="25,-4,pieno;30,0,pieno;35,4,pieno" xmin=19 xmax=46 ymin=-9 ymax=13 nomi="T final (°C),Energía neta (kJ)" titolo="La intersección con el eje horizontal da el equilibrio del sistema aislado a 30 °C. Para llegar a 35 °C se necesitan 4 kJ netos del exterior."}
:::

## Calorímetro y potencia de calentamiento

:::osservazione{#riscaldamento titolo="Inclusión de los cuerpos que absorben energía"}
El **calorímetro** es un recipiente aislado en el que se ponen en contacto varios cuerpos para medir el calor que intercambian. Las paredes del calorímetro también se calientan o se enfrían. Si su capacidad calorífica $C_{\mathrm{cal}}$ no es despreciable, en el balance aparece el término $C_{\mathrm{cal}}(T_f-T_{\mathrm{cal},i})$, donde $T_{\mathrm{cal},i}$ es la temperatura inicial del calorímetro.
- Si el calorímetro estaba en equilibrio con el líquido frío que contiene, su término tiene el mismo intervalo de temperatura que el líquido frío. Por tanto, se pueden sumar las dos capacidades caloríficas. Con $0{,}20\,\mathrm{kg}$ de agua, de capacidad $0{,}20\cdot4200=840\,\mathrm{J/K}$, en un calorímetro de $160\,\mathrm{J/K}$, la parte fría tiene una capacidad de $(840+160)\,\mathrm{J/K}=1000\,\mathrm{J/K}$.
- Si el calorímetro parte de una temperatura distinta, se escribe un tercer término.

La capacidad de un calorímetro también se expresa como **masa equivalente de agua**, es decir, la masa de agua que tiene la misma capacidad calorífica. Se obtiene a partir de $m_{\mathrm{eq}}=\dfrac{C_{\mathrm{cal}}}{c_{\mathrm{agua}}}$. Para $C_{\mathrm{cal}}=420\,\mathrm{J/K}$ y $c_{\mathrm{agua}}=4200\,\mathrm{J/(kg\,K)}$ se obtiene $m_{\mathrm{eq}}=0{,}10\,\mathrm{kg}$.
:::

:::definizione{#potenza-utile titolo="De la potencia al tiempo"}
La **potencia** es la energía transferida cada segundo. Se mide en vatios ($\mathrm W$) y $1\,\mathrm W=1\,\mathrm{J/s}$, es decir, un julio por segundo. Un calentador eléctrico absorbe de la red una potencia constante $P$, indicada en el aparato y denominada **potencia nominal**. Solo una parte de esta energía llega al cuerpo que se quiere calentar y el resto pasa al entorno. El **rendimiento** $\eta$ (letra griega *eta*) es el cociente entre la energía que llega al cuerpo y la energía absorbida. Es un número comprendido entre $0$ y $1$ que suele expresarse en porcentaje. Así, $\eta=0{,}80$ equivale al $80\%$. La **potencia útil**, es decir, la que llega al cuerpo, es por tanto $\eta P$.

Con potencia útil constante, en un tiempo $t$ el cuerpo recibe $Q=\eta Pt$. Al dividir ambos miembros por $\eta P$ se obtiene el tiempo necesario para transferir $Q$.

$$
t=\frac{Q}{\eta P}.
$$

Un calentador de $600\,\mathrm W$ con rendimiento $0{,}75$ transfiere al cuerpo $0{,}75\cdot600=450\,\mathrm J$ cada segundo. Para que el cuerpo absorba $18\,\mathrm{kJ}=18000\,\mathrm J$ se necesitan $\dfrac{18000}{450}\,\mathrm s=40\,\mathrm s$. En ese mismo tiempo el calentador absorbe de la red $600\cdot40=24000\,\mathrm J=24\,\mathrm{kJ}$. Si el rendimiento cambiase durante el calentamiento, habría que usar la fórmula con un valor del rendimiento adecuado para cada intervalo.

::grafico{f="0.6*x;0.45*x" punti="40,24,pieno;40,18,pieno" xmin=0 xmax=50 ymin=0 ymax=31 nomi="t (s),E (kJ)" legenda="\mathrm{entrada};\text{útil}" titolo="En 40 s entran 24 kJ, de los que 18 kJ llegan al cuerpo."}
:::

:::esempio{#potenze-a-tratti titolo="Potencia útil en dos intervalos"}
Un calentador funciona durante $40\,\mathrm s$ a $200\,\mathrm W$ con rendimiento $0{,}70$ y luego durante $20\,\mathrm s$ a $350\,\mathrm W$ con rendimiento $0{,}80$. En cada intervalo la potencia útil es constante. La energía útil de cada tramo es su potencia útil multiplicada por su duración.

$$
\begin{aligned}
E_1&=0{,}70\cdot200\cdot40\,\mathrm J=140\cdot40\,\mathrm J=5600\,\mathrm J\\[6pt]
E_2&=0{,}80\cdot350\cdot20\,\mathrm J=280\cdot20\,\mathrm J=5600\,\mathrm J.
\end{aligned}
$$

Los dos tramos aportan al cuerpo la misma energía porque en la segunda fase la potencia útil es el doble ($280$ frente a $140\,\mathrm W$) y la duración es la mitad ($20$ frente a $40\,\mathrm s$). El cuerpo recibe en total $11200\,\mathrm J$. Si su capacidad calorífica es $560\,\mathrm{J/K}$ e incluye ya todo lo que se calienta, la temperatura aumenta en $\dfrac{11200}{560}\,\mathrm K=20\,\mathrm K$.

La energía de entrada se calcula igual que la útil, tramo a tramo, y vale $200\cdot40+350\cdot20=8000+7000=15000\,\mathrm J$. El rendimiento total es, por tanto, $\dfrac{11200}{15000}\simeq0{,}747$, donde el símbolo $\simeq$ se lee *aproximadamente igual a*. Este valor es la media de los dos rendimientos ponderada por la energía de entrada de cada tramo, $\dfrac{0{,}70\cdot8000+0{,}80\cdot7000}{15000}=\dfrac{11200}{15000}$.

En la gráfica de la potencia útil en función del tiempo, cada tramo forma un rectángulo y su área, base por altura, es la energía útil del tramo.

::grafico{linee="0,140 40,140;40,280 60,280" segmenti="40,140,40,280" poligoni="0,0 40,0 40,140 0,140;40,0 60,0 60,280 40,280" xmin=0 xmax=65 ymin=0 ymax=320 nomi="t (s),P útil (W)" titolo="Los rectángulos de bases 40 s y 20 s tienen la misma área. Cada área representa 5,6 kJ transferidos al cuerpo."}
:::

:::osservazione{#limite-riscaldamento titolo="Temperatura límite con pérdidas"}
Un cuerpo puede seguir recibiendo energía eléctrica mientras su temperatura permanece constante. Esto ocurre cuando la potencia que recibe es igual a la potencia que cede al entorno, llamada potencia disipada. Una muestra recibe $240\,\mathrm W$ y el aire que la rodea está a $20\,{}^\circ\mathrm C$. La muestra cede al aire $8\,\mathrm W$ por cada kelvin de diferencia entre su temperatura $T$ y la del aire, por lo que la potencia disipada es $8\,(T-20)\,\mathrm W$.
- A $40\,{}^\circ\mathrm C$ la muestra pierde $8\cdot20=160\,\mathrm W$, menos que los $240\,\mathrm W$ que recibe. Por tanto, su energía sigue aumentando y la temperatura sube.
- A $50\,{}^\circ\mathrm C$ pierde $8\cdot30=240\,\mathrm W$. La potencia neta es cero y la temperatura permanece constante.
- A una temperatura ligeramente superior, las pérdidas superarían la potencia de entrada. Por tanto, la temperatura volvería a disminuir.

El valor $50\,{}^\circ\mathrm C$ se obtiene de $8\,(T-20)=240$, es decir, $T-20=30$. Es la temperatura de **régimen** del aparato, aquella a la que se estabiliza el cuerpo, y permite saber si se puede alcanzar una temperatura deseada. En la gráfica, las dos rectas se cortan en el punto $E$, a $50\,{}^\circ\mathrm C$.

::grafico{f="240;8*(x-20)" punti="50,240,pieno,E" xmin=20 xmax=61 ymin=0 ymax=330 nomi="T (°C),P (W)" legenda="P_{in};P_{disp}" titolo="La potencia disipada iguala a la de entrada a 50 °C. A la izquierda de la intersección, el cuerpo se calienta."}
:::

## Conducción, convección y radiación

:::definizione{#trasmissione titolo="Tres formas de transferir energía"}
- En la **conducción**, la energía pasa a través de un material en reposo porque sus partes más calientes la transfieren a las partes vecinas más frías. Así se calienta el mango de una cuchara sumergida en sopa caliente.
- En la **convección**, un fluido, es decir, un líquido o un gas, se mueve y transporta materia y energía. Así, el agua calentada en el fondo de una olla asciende y la más fría desciende.
- En la **radiación**, la energía es transportada por ondas electromagnéticas, como la luz, que también se propagan en el vacío. Así llega a la Tierra la energía del Sol.

Los tres mecanismos pueden actuar a la vez. Por ejemplo, una pared conduce energía en su interior mientras el aire cercano a sus caras intercambia energía por convección.
:::

:::teorema{#parete titolo="Potencia a través de una pared plana"}
Se considera una pared plana homogénea de espesor $d$ y área $A$. La **conductividad térmica** $k$ es una propiedad del material y se mide en $\mathrm{W/(m\,K)}$. Indica cuántos vatios atraviesan un metro cuadrado de una capa de un metro de espesor cuando sus caras difieren en un kelvin. Se establecen las siguientes hipótesis.
- $k$ es aproximadamente constante.
- Cada cara tiene la misma temperatura en todos sus puntos y las dos temperaturas se mantienen fijas.
- La pared está en **régimen estacionario**, es decir, las temperaturas de su interior ya no cambian con el tiempo.
- Las pérdidas por los bordes son despreciables.

Entonces el módulo de la potencia transmitida por conducción, es decir, de la energía que atraviesa la pared cada segundo, es

$$
P=\frac{kA(T_{\mathrm{caliente}}-T_{\text{fría}})}{d}.
$$

Dentro de la pared la temperatura disminuye linealmente desde la cara caliente hasta la fría. La diferencia de temperatura dividida por el espesor, $\dfrac{T_{\mathrm{caliente}}-T_{\text{fría}}}{d}$, es el módulo del **gradiente** de temperatura, es decir, el valor absoluto de la pendiente de esa recta, y se mide en $\mathrm{K/m}$. La potencia es proporcional al área y a la diferencia de temperatura y es **inversamente proporcional** al espesor, es decir, el doble de espesor da la mitad de potencia. En efecto, para una misma diferencia de temperatura, el doble de espesor reduce el gradiente a la mitad.

Para $k=0{,}04\,\mathrm{W/(m\,K)}$, $A=5\,\mathrm{m^2}$, $d=0{,}10\,\mathrm m$ y una diferencia de $20\,\mathrm K$ se obtiene

$$
P=\frac{0{,}04\cdot5\cdot20}{0{,}10}\,\mathrm W=\frac{4}{0{,}10}\,\mathrm W=40\,\mathrm W.
$$

Al dividir por el área se obtiene la potencia que atraviesa cada metro cuadrado, $\dfrac{40}{5}=8\,\mathrm{W/m^2}$.

::grafico{linee="0,25 10,5" punti="0,25,pieno;10,5,pieno" xmin=0 xmax=11 ymin=0 ymax=30 nomi="x (cm),T (°C)" titolo="Perfil lineal para una pared de 10 cm de espesor, entre 25 °C y 5 °C."}
:::

:::osservazione{#resistenza-termica titolo="Capas en serie"}
La fórmula de la pared se puede escribir como $P=\dfrac{T_{\mathrm{caliente}}-T_{\text{fría}}}{R}$ con $R=\dfrac{d}{kA}$. El número $R$ es la **resistencia térmica** de la capa, se mide en $\mathrm{K/W}$ e indica cuántos kelvin de diferencia se necesitan para que pase un vatio. De aquí que la diferencia de temperatura en una capa sea $\Delta T=PR$.

Dos capas de la misma área están **en serie** cuando el calor las atraviesa una tras otra. En régimen estacionario, la misma potencia $P$ atraviesa cada capa porque ninguna acumula energía. La diferencia total de temperatura es la suma de las diferencias en las dos capas, $PR_1+PR_2=P(R_1+R_2)$, por lo que las resistencias se suman. Con $R_1=0{,}25\,\mathrm{K/W}$ y $R_2=0{,}75\,\mathrm{K/W}$ y una diferencia total de $20\,\mathrm K$ se tiene $P=\dfrac{20}{0{,}25+0{,}75}\,\mathrm W=20\,\mathrm W$. Las diferencias de temperatura en las dos capas son $20\cdot0{,}25=5\,\mathrm K$ y $20\cdot0{,}75=15\,\mathrm K$.

En la gráfica, las capas tienen espesores $4$ y $5\,\mathrm{cm}$. La temperatura desciende de $25$ a $20\,{}^\circ\mathrm C$ en la primera capa y de $20$ a $5\,{}^\circ\mathrm C$ en la segunda. El punto $I$ es la **interfaz**, es decir, la superficie de contacto entre las dos capas.

::grafico{linee="0,25 4,20 9,5" punti="4,20,pieno,I" xmin=0 xmax=10 ymin=0 ymax=30 nomi="x (cm),T (°C)" titolo="Con espesores de 4 y 5 cm, I es la interfaz a 20 °C."}
:::

:::osservazione{#vie-termiche-parallele titolo="Dos caminos alternativos para el calor"}
Una pared formada por dos secciones contiguas ofrece al calor dos caminos, llamados **en paralelo**, porque el calor pasa a través de una sección o de la otra. Se supone que las caras de ambas secciones están a las mismas dos temperaturas y que la conducción lateral entre las secciones es despreciable. Entonces la diferencia de temperatura $\Delta T$ es la misma para ambos caminos.
- Con resistencias $R_1$ y $R_2$, las potencias son $\dfrac{\Delta T}{R_1}$ y $\dfrac{\Delta T}{R_2}$.
- La pérdida total es la suma de las dos potencias.
- La resistencia equivalente, es decir, la resistencia de una pared única que deja pasar la misma potencia, es el recíproco de $\dfrac{1}{R_1}+\dfrac{1}{R_2}$.

Una sección que conduce mucho más que el resto de la pared se llama **puente térmico**.

Con $\Delta T=18\,\mathrm K$, $R_1=0{,}60\,\mathrm{K/W}$ y $R_2=1{,}80\,\mathrm{K/W}$, el primer camino transfiere $\dfrac{18}{0{,}60}=30\,\mathrm W$ y el segundo $\dfrac{18}{1{,}80}=10\,\mathrm W$. El total vale $40\,\mathrm W$, por lo que la resistencia equivalente es $\dfrac{18}{40}\,\mathrm{K/W}=0{,}45\,\mathrm{K/W}$. Es menor que ambas resistencias porque, para una misma diferencia de temperatura, el calor dispone de dos caminos. En comparación, en las capas en serie la potencia es común y se suman las diferencias de temperatura, mientras que en paralelo la diferencia de temperatura es común y se suman las potencias.
:::

:::esempio{#temperatura-interfaccia titolo="Inversión del orden de las capas de una pared"}
Dos capas están en contacto y el área atravesada es la misma para ambas. Las caras exteriores están a $24\,{}^\circ\mathrm C$ y a $-6\,{}^\circ\mathrm C$, por lo que la diferencia total de temperatura es $24-(-6)=30\,\mathrm K$. La primera capa tiene resistencia $0{,}20\,\mathrm{K/W}$ y la segunda $1{,}30\,\mathrm{K/W}$. En régimen estacionario y sin pérdidas laterales, la misma energía atraviesa cada segundo ambas capas, por lo que las resistencias se suman y la resistencia total es $0{,}20+1{,}30=1{,}50\,\mathrm{K/W}$. La potencia es $\dfrac{30}{1{,}50}\,\mathrm W=20\,\mathrm W$. Desde la cara caliente hasta el contacto, la temperatura disminuye en $20\cdot0{,}20=4\,\mathrm K$, por lo que la interfaz está a $24-4=20\,{}^\circ\mathrm C$.

Se invierte el orden de las capas. La resistencia total y las temperaturas de las caras exteriores no cambian, por lo que la potencia sigue siendo $20\,\mathrm W$. La primera capa es ahora la de $1{,}30\,\mathrm{K/W}$, por lo que la diferencia de temperatura en ella pasa a ser $20\cdot1{,}30=26\,\mathrm K$ y la interfaz alcanza $24-26=-2\,{}^\circ\mathrm C$. Así, medir la temperatura en la interfaz permite distinguir dos paredes que transfieren la misma potencia al exterior. El cálculo es válido con las temperaturas de las caras fijas y una vez alcanzado el régimen estacionario. Mientras la propia pared se enfría, las dos capas pueden acumular o ceder energía a ritmos distintos.

Las capas tienen espesores de $4\,\mathrm{cm}$ (resistencia $0{,}20\,\mathrm{K/W}$) y $7\,\mathrm{cm}$ (resistencia $1{,}30\,\mathrm{K/W}$), por lo que al invertir el orden la interfaz pasa de $4$ a $7\,\mathrm{cm}$. En la gráfica, ambas líneas empiezan y terminan a las mismas temperaturas, mientras que cambian la posición y la temperatura de la interfaz.

::grafico{linee="0,24 4,20 11,-6" segmenti="0,24,7,-2;7,-2,11,-6" punti="4,20,pieno,A;7,-2,pieno,B" xmin=0 xmax=12 ymin=-11 ymax=28 nomi="x (cm),T (°C)" titolo="La línea continua alcanza la interfaz en A a 20 °C. En el orden inverso, la línea discontinua la alcanza en B a −2 °C."}
:::
