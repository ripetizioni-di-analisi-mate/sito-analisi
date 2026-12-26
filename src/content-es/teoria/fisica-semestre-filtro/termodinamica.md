---
titolo: "Temperatura, calor y termodinámica"
sommario: "Estados y gases ideales, calorimetría, transferencia de calor, trabajo, procesos reversibles e irreversibles, máquinas de Carnot y entropía."
---

## Sistemas, equilibrio y temperatura

:::definizione{#stato-termico titolo="Sistema y variables de estado"}
La termodinámica estudia los intercambios de energía entre un cuerpo y su entorno. El cuerpo bajo estudio, por ejemplo un gas encerrado en un cilindro, se llama **sistema**. Todo lo demás constituye el **entorno**. Un sistema es de tres tipos, según lo que intercambia con el entorno.

- Un sistema **abierto** intercambia materia y energía. Un organismo vivo es un sistema abierto.
- Un sistema **cerrado** intercambia energía y no materia. Un ejemplo es un gas en un cilindro cerrado por un pistón.
- Un sistema **aislado** no intercambia ni materia ni energía. Un ejemplo, aproximadamente, es el contenido de un matraz al vacío.

Una pared que no deja pasar el calor se denomina **adiabática**.

El **estado** de un sistema se describe mediante unas pocas cantidades medibles, llamadas **variables de estado**: presión $p$, volumen $V$, temperatura $T$ y cantidad de sustancia $n$, medidas en moles. Estas cantidades tienen un valor definido solo si el sistema está en **equilibrio**, es decir, si la presión y la temperatura son iguales en todos sus puntos y no cambian con el tiempo.

Una **función de estado** es una cantidad cuyo valor depende únicamente del estado en el que se encuentra el sistema, y no de cómo llegó allí. La energía interna $U$ y la entropía $S$ son funciones de estado. El calor y el trabajo no lo son: son cantidades de energía intercambiadas durante un proceso, y su valor depende de cómo se lleve a cabo el proceso.
:::

:::osservazione{titolo="Escalas de temperatura y termómetros"}
Dos cuerpos en contacto intercambian energía hasta que alcanzan la misma temperatura. En ese punto están en **equilibrio térmico**. La **ley cero** de la termodinámica establece que, si dos cuerpos están cada uno en equilibrio térmico con un tercer cuerpo, están en equilibrio térmico entre sí. El termómetro, que es el tercer cuerpo, se basa en esto. La temperatura se mide en grados Celsius o en kelvin, la unidad del Sistema Internacional. La temperatura en Kelvin también se llama temperatura absoluta. La conversión es:
$$
T\,(\mathrm K)=t\,({}^\circ\mathrm C)+273{,}15.
$$
Una temperatura de $15\,{}^\circ\mathrm C$ corresponde a $288{,}15\,\mathrm K$. Las dos escalas tienen grados del mismo tamaño, y, por tanto, una diferencia de temperatura tiene el mismo valor en ambas unidades: un aumento de $15\,{}^\circ\mathrm C$ es un aumento de $15\,\mathrm K$. En fórmulas que contienen una diferencia $\Delta T$ se puede usar cualquier escala. En fórmulas que contienen la temperatura $T$ sola, tales como las leyes de gases, o una relación de temperaturas, siempre se usan kelvin.
:::

## Gases ideales y capacidades caloríficas

:::teorema{#gas-ideale titolo="Ecuación de estado de un gas ideal"}
Un **gas ideal** es un modelo en el que las moléculas son puntos sin volumen, que no se atraen entre sí e interactúan solo por colisión. Los gases reales se comportan de esta manera cuando no son densos y están lejos de la temperatura a la que se vuelven líquidos. El aire a temperatura ambiente es un gas ideal para una buena aproximación. La presión, el volumen y la temperatura de $n$ moles de gas ideal están vinculados por la **ecuación de estado**:
$$
pV=nRT,\qquad R\simeq8{,}314\,\mathrm{J\,mol^{-1}K^{-1}}.
$$
La constante $R$ es la misma para todos los gases. En la fórmula la presión es absoluta, en pascales, el volumen es en metros cúbicos y la temperatura en kelvin. Un mol de gas a $0\,{}^\circ\mathrm C$ ($273{,}15\,\mathrm K$) y la presión atmosférica ($1{,}013\cdot10^5\,\mathrm{Pa}$) ocupa $V=\dfrac{nRT}{p}=\dfrac{1\cdot8{,}314\cdot273{,}15}{1{,}013\cdot10^5}\simeq0{,}0224\,\mathrm{m^3}=22{,}4\,\mathrm L$.

Si la cantidad de gas permanece igual, entre dos estados $\dfrac{p_1V_1}{T_1}=\dfrac{p_2V_2}{T_2}$ se mantiene. Tres leyes siguen, una por cada cantidad mantenida constante.

- A temperatura constante, la presión es inversamente proporcional al volumen (**ley de Boyle**). Si el volumen se reduce a la mitad, la presión se duplica.
- A presión constante, el volumen es proporcional a la temperatura absoluta (**ley de Charles**).
- A presión de volumen constante es proporcional a la temperatura absoluta (**ley de Gay-Lussac**).
:::

:::definizione{titolo="Energía interna y grados de libertad"}
La **energía interna** $U$ de un sistema es la suma de las energías de todas sus moléculas, es decir, la energía cinética de su movimiento desordenado y la energía potencial de sus interacciones. En un gas ideal las moléculas no interactúan, y, por tanto, la energía interna es solo energía cinética y depende de la temperatura solamente. Si la temperatura pasa de $T_i$ a $T_f$, la energía interna cambia:
$$
\Delta U=nC_V(T_f-T_i)
$$
La cantidad $C_V$ es la **capacidad calorífica molar a volumen constante**, es decir, la energía necesaria para elevar en un Kelvin la temperatura de un mol de gas mantenido a volumen fijo. Su valor depende del tipo de molécula. Para un gas **monoatómico**, como el helio, $C_V=\dfrac32R$. Para un gas **diatómico**, como nitrógeno y oxígeno, $C_V=\dfrac52R$, porque las moléculas giran y se mueven.

Si el gas se calienta a presión constante, se expande y trabaja en el entorno. Por tanto, se necesita más energía para obtener el mismo aumento de temperatura. La **capacidad calorífica molar a presión constante** $C_p$ es así mayor que $C_V$, y para un gas ideal $C_p=C_V+R$ (relación de Mayer). La relación $\gamma=\dfrac{C_p}{C_V}$ es $\dfrac53$ para un gas monoatómico y $\dfrac75$ para un gas diatómico.
:::

## Calor y balances calorimétricos

:::definizione{#calorimetria titolo="Capacidad calorífica y calor específico"}
El **calor** $Q$ es la energía que pasa de un cuerpo más caliente a uno más frío debido a la diferencia de temperatura. Se mide en julios. Por convención es positivo cuando entra en el sistema y negativo cuando sale. El calor y la temperatura son diferentes cantidades: la temperatura describe el estado de un cuerpo, el calor es energía en tránsito.

El calor necesario para cambiar en $\Delta T$ la temperatura de un cuerpo de masa $m$, sin un cambio de estado, es:
$$
Q=mc\Delta T=C\Delta T.
$$
El **calor específico** $c$ es la energía necesaria para elevar en un kelvin la temperatura de un kilogramo de sustancia. Se mide en $\mathrm{J\,kg^{-1}K^{-1}}$. El agua tiene un calor específico muy alto, $4186\,\mathrm{J\,kg^{-1}K^{-1}}$, y, por tanto, se calienta y enfría lentamente. La **capacidad calorífica** $C=mc$ es la misma cantidad referida a todo el cuerpo. El calentamiento $2\,\mathrm{kg}$ del agua de $20\,{}^\circ\mathrm C$ a $50\,{}^\circ\mathrm C$ requiere $Q=2\cdot4186\cdot30\simeq2{,}5\cdot10^5\,\mathrm J$.

Cuando varios cuerpos a diferentes temperaturas se ponen en contacto en un recipiente aislado, llamado **calorímetro**, el calor que dejan los cuerpos calientes es igual al que absorben los fríos. La suma de las calores intercambiadas, cada una con su signo, es por tanto cero: $\sum_i m_ic_i(T_f-T_i)=0$. Todos los cuerpos alcanzan la misma temperatura final $T_f$, que es lo desconocido. Para un cuerpo caliente $T_f-T_i$ es negativo y para un cuerpo frío es positivo.
:::

:::esempio{titolo="La temperatura final es una media ponderada"}
$0{,}20\,\mathrm{kg}$ de agua en $60\,{}^\circ\mathrm C$ y $0{,}30\,\mathrm{kg}$ de agua en $20\,{}^\circ\mathrm C$ se mezclan en un recipiente aislado. La suma de las calores intercambiados es cero, y el calor específico $c$ es el mismo para las dos masas:
$$
0{,}20c(t_f-60)+0{,}30c(t_f-20)=0,
$$
$$
t_f=\dfrac{0{,}20\cdot60+0{,}30\cdot20}{0{,}50}=36\,{}^\circ\mathrm C.
$$
Uno divide por $c$ y aísla $t_f$. La temperatura final, $36\,{}^\circ\mathrm C$, es más cercana a la de la masa más grande. No es la media de las dos temperaturas, que serían $40\,{}^\circ\mathrm C$. Si las dos sustancias son diferentes, cada temperatura es ponderada por el producto $mc$ del cuerpo correspondiente.
:::

## Cambios de fase y evaporación

:::definizione{#calore-latente titolo="Energía durante la coexistencia de fases"}
Una sustancia pasa de sólido a líquido (fusión) y de líquido a gas (vaporización) absorbiendo calor. Durante el cambio la temperatura se mantiene constante: toda la energía absorbida sirve para separar las moléculas, y no para aumentar su rapidez. El hielo derretido se mantiene en $0\,{}^\circ\mathrm C$ hasta que se haya derretido. El calor necesario para cambiar el estado de una masa $m$ es:
$$
Q=m\ell
$$
La cantidad $\ell$ es el **calor latente**, es decir, la energía necesaria para cambiar el estado de un kilogramo de sustancia. Para el agua, el calor latente de fusión es $3{,}34\cdot10^5\,\mathrm{J/kg}$ y el de vaporización es $2{,}26\cdot10^6\,\mathrm{J/kg}$. En los cambios inversos, congelación y condensación, la sustancia cede la misma cantidad de calor.

Llevar hielo a $-30\,{}^\circ\mathrm C$ para regar a $40\,{}^\circ\mathrm C$ requiere tres cantidades de calor, que se suman.

1. Calor para calentar el hielo de $-30\,{}^\circ\mathrm C$ a $0\,{}^\circ\mathrm C$, $mc_{\mathrm{hielo}}\Delta T$.
2. El calor para fundir el hielo en $0\,{}^\circ\mathrm C$, $m\ell_f$.
3. El calor para calentar el agua de $0\,{}^\circ\mathrm C$ a $40\,{}^\circ\mathrm C$, $mc_{\mathrm{agua}}\Delta T$.

En el gráfico de temperatura frente al calor suministrado, las etapas 1 y 3 son tramos inclinados y la etapa 2 es un tramo horizontal.

![Curva de calentamiento de 0,200 kg de hielo desde −30 grados hasta agua a 40 grados, con un tramo horizontal durante la fusión.](/figure/fisica-semestre-filtro/termodinamica/riscaldamento-es.svg)

Cuando se pone hielo en agua tibia, antes de escribir el balance se comparan dos energías: la que el agua cede al enfriarse a $0\,{}^\circ\mathrm C$ y la que se necesita para derretir todo el hielo. Si el primero es más grande, todo el hielo se derrite y la temperatura final está por encima de $0\,{}^\circ\mathrm C$. Si es más pequeño, solo parte del hielo se derrite y la mezcla permanece en $0\,{}^\circ\mathrm C$.
:::

:::osservazione{titolo="Evaporación y balance energético del cuerpo"}
La **evaporación** es el cambio de líquido a gas que tiene lugar en la superficie del líquido, a cualquier temperatura. La **ebullición** tiene lugar en todo el líquido, con formación de burbujas, a una temperatura determinada. La evaporación elimina el calor del líquido restante y de la superficie sobre la que se encuentra. El cuerpo humano se enfría de esta manera a través del sudor. A la temperatura corporal, el calor latente de vaporización del agua es de aproximadamente $2{,}4\,\mathrm{kJ/g}$, y, por tanto, la evaporación de $10\,\mathrm g$ de sudor elimina $10\cdot2{,}4=24\,\mathrm{kJ}$ del cuerpo. Solo el sudor que se evapora cuenta. El sudor que gotea no se enfría. En el aire muy húmedo, el sudor se evapora lentamente, y por esta razón el calor húmedo es más difícil de soportar.
:::

## Transferencia de calor

:::definizione{#trasmissione-calore titolo="Conducción, convección y radiación"}
El calor se transfiere de tres maneras: conducción, convección y radiación.

En **conducción**, el calor pasa a través de un material sin que el material se mueva. Las moléculas de la parte caliente, que son más rápidas, chocan con sus vecinas y les dan energía. Es el modo típico en sólidos. La potencia $P$ que cruza una losa de área $A$ y espesor $L$, con sus dos caras a temperaturas $T_h$ y $T_c$, está dada por la **ley de Fourier**:
$$
P=\kappa A\dfrac{T_h-T_c}{L}.
$$
La potencia es el calor que pasa en un segundo, en vatios, y, por tanto, en un tiempo $\Delta t$ pasa el calor $Q=P\,\Delta t$. La constante $\kappa$ es la **conductividad térmica** del material. Es alto en metales, que son buenos conductores, y bajo en aire, madera y grasa, que son aislantes. El paso de calor aumenta con el área y con la diferencia de temperatura y disminuye con el grosor. A través de un cristal de área $1{,}0\,\mathrm{m^2}$ y espesor $5{,}0\,\mathrm{mm}$, con $\kappa=0{,}80\,\mathrm{W\,m^{-1}K^{-1}}$ y una diferencia de $10\,\mathrm K$ entre las caras, $0{,}80\cdot1{,}0\cdot\dfrac{10}{0{,}0050}=1600\,\mathrm W$ pasadas.

La ley también se escribe como $P=\dfrac{T_h-T_c}{R_{\mathrm{térm}}}$, donde $R_{\mathrm{térm}}=\dfrac{L}{\kappa A}$ es la **resistencia térmica** de la losa. Si el calor cruza varias capas una tras otra, como una pared con un panel aislante, las resistencias térmicas se agregan. La mayor diferencia de temperatura se encuentra a través de la capa con la mayor resistencia, es decir, la capa más aislante.

![Perfil estacionario de temperatura en dos capas en serie, con mayor caída en la capa de mayor resistencia térmica.](/figure/fisica-semestre-filtro/termodinamica/conduzione-es.svg)

En la **convección**, el calor es transportado por un fluido en movimiento. El aire en contacto con un radiador se calienta, se vuelve menos denso y se eleva, y el aire frío toma su lugar. El movimiento es espontáneo, como en este caso, o forzado por una bomba o un ventilador. La sangre transporta calor desde el interior del cuerpo a la piel por convección forzada. La potencia intercambiada entre una superficie a temperatura $T_s$ y un fluido a temperatura $T_f$ es $P=hA(T_s-T_f)$. El coeficiente $h$ depende del fluido y de su rapidez, y esta es la razón por la que el viento se enfría.
:::

:::teorema{titolo="Intercambio radiativo neto"}
En la **radiación**, el calor es transportado por ondas electromagnéticas, que también se propagan en el vacío. Es la forma en que el calor del Sol llega a la Tierra. Cada cuerpo emite radiación, cuanto más caliente es, y absorbe lo que emiten los cuerpos a su alrededor. Un cuerpo de área $A$ a temperatura $T$, en un entorno a temperatura $T_a$, pierde por radiación la potencia neta dada por la **ley de Stefan-Boltzmann**:
$$
P_{\mathrm{neta}}=\varepsilon\sigma A(T^4-T_a^4),
$$
En la fórmula $\sigma\simeq5{,}67\cdot10^{-8}\,\mathrm{W\,m^{-2}K^{-4}}$ es una constante universal y las temperaturas están en kelvin. La **emisividad** $\varepsilon$ es un número entre 0 y 1 que depende de la superficie. Es casi 1 para una superficie mate oscura, y también para la piel humana, y casi 0 para una superficie brillante. El término $T^4$ es la radiación emitida y el término $T_a^4$ es el absorbido. Si el cuerpo está más caliente que el entorno, la potencia neta es positiva y el cuerpo pierde energía. Si está a la misma temperatura, la potencia neta es cero.

![Potencia radiativa neta de una superficie de 1 m² y emisividad 0,90 en un entorno a 293,15 K.](/figure/fisica-semestre-filtro/termodinamica/irraggiamento-es.svg)

La potencia emitida depende de la cuarta potencia de la temperatura absoluta. A la temperatura absoluta es $2^4=16$ veces mayor. Una persona en reposo en una habitación deja el calor a los alrededores en todas las formas juntas: radiación, convección, conducción y evaporación del sudor. En un balance cada contribución se calcula por separado.
:::

## Trabajo, trayectorias y primer principio de la termodinámica

:::teorema{#primo-principio titolo="Convenio de signos y balance energético"}
Un sistema intercambia energía con su entorno de dos maneras, como calor $Q$ y como trabajo $W$. La **primera ley de la termodinámica** es la conservación de la energía: el cambio en la energía interna es igual a la energía que entra menos la energía que sale. Con la convención usada aquí, $Q$ es positivo si entra calor en el sistema y $W$ es positivo si el sistema realiza trabajo en los alrededores. Entonces:
$$
\Delta U=Q-W.
$$
Un gas que absorbe $500\,\mathrm J$ de calor y hace $200\,\mathrm J$ de trabajo a medida que se expande aumenta su energía interna en $500-200=300\,\mathrm J$. Un gas comprimido sin intercambiar calor recibe trabajo, y, por tanto, $W$ es negativo. Con $Q=0$ y $W=-200\,\mathrm J$ uno tiene $\Delta U=0-(-200)=+200\,\mathrm J$: el gas se calienta. Algunos textos usan la convención opuesta para el trabajo y escriben $\Delta U=Q+W$, con $W$ positivos si son recibidos por el sistema.

Un gas funciona cuando cambia de volumen. Si se expande empuja el pistón y el trabajo es positivo, si se comprime el trabajo es negativo. A presión constante $W=p\,\Delta V$. Si la presión cambia, el trabajo es la integral:
$$
W=\int_{V_i}^{V_f}p_{\mathrm{ext}}\,dV.
$$
Si el proceso es lento, la presión externa es en cada instante igual a la del gas. En un gráfico con volumen en el eje horizontal y presión en el eje vertical, llamado el plano $p$-$V$, el trabajo es el área bajo la curva que representa el proceso. Con presión en kPa y volumen en litros el producto da julios directamente, porque $1\,\mathrm{kPa}\cdot1\,\mathrm L=10^3\,\mathrm{Pa}\cdot10^{-3}\,\mathrm{m^3}=1\,\mathrm J$.

![Dos trayectorias mecánicamente reversibles entre los mismos estados. Expansión a presión alta o baja con áreas de trabajo distintas.](/figure/fisica-semestre-filtro/termodinamica/lavoro-es.svg)

La figura muestra que el trabajo depende del camino. El gas pasa del estado A al estado B, con un aumento de volumen de $2\,\mathrm L$, de dos maneras. Si se expande a una presión de $300\,\mathrm{kPa}$, lo hace a $300\cdot2=600\,\mathrm J$. Si se expande en $100\,\mathrm{kPa}$, lo hace en $100\cdot2=200\,\mathrm J$. La energía interna es una función de estado, y, por tanto, $\Delta U$ es la misma en ambos casos. Según la primera ley, $Q=\Delta U+W$, el calor también difiere entre los dos caminos, por $400\,\mathrm J$.
:::

## Procesos canónicos y reversibilidad

:::definizione{titolo="Procesos cuasiestáticos y reversibles"}
Un proceso es **reversible** si tiene lugar tan lentamente que el sistema permanece en equilibrio en cada instante, sin rozamiento, y puede ser retrocedido hacia atrás, llevando el sistema y sus alrededores exactamente de vuelta al estado inicial. Es un caso límite ideal. Los procesos reales son **irreversibles**, pues tienen lugar en un tiempo finito, con rozamiento o con transferencia de calor entre cuerpos a distintas temperaturas. Solo un proceso reversible se representa por una curva en el plano $p$-$V$, porque solo en él se definen la presión y el volumen en cada instante.

La **expansión libre** es un ejemplo de proceso irreversible. Un gas ideal ocupa la mitad de un recipiente aislado, y la otra mitad está vacía. Se retira la pared divisoria y el gas ocupa todo el recipiente. El gas no empuja nada, y, por tanto, $W=0$. El recipiente está aislado, y, por tanto, $Q=0$. Por la primera ley $\Delta U=0$, y en un gas ideal esto significa que la temperatura no cambia. El gas no vuelve por sí solo a la mitad inicial.
:::

:::osservazione{#trasformazioni titolo="Cuatro procesos de un gas ideal"}
Los procesos más simples de un gas ideal son cuatro. En cada uno de ellos una cantidad permanece constante, o no hay intercambio de calor. El nombre indica qué magnitud permanece constante. Es el volumen en el proceso **isócoro**, la presión en el **isóbaro** y la temperatura en el **isotermo**. En el proceso **adiabático** el calor intercambiado es cero.

| Proceso | Condición | Balance y relación entre magnitudes |
| --- | --- | --- |
| Isócoro | Volumen constante | $W=0$, $Q=\Delta U=nC_V\Delta T$ |
| Isobárico mecánicamente reversible | Presión constante | $W=p\Delta V=nR\Delta T$, $Q=nC_p\Delta T$ |
| Isotermo reversible | Temperatura constante | $\Delta U=0$, $W=Q=nRT\ln\dfrac{V_f}{V_i}$ |
| Adiabático | Sin intercambio de calor | $Q=0$, $\Delta U=-W$ |

La tabla se lee fila por fila con la primera ley.

- En el proceso isocórico el volumen no cambia, y, por tanto, el trabajo es cero y todo el calor absorbido aumenta la energía interna.
- En el proceso isobárico, los intercambios de gases funcionan y calientan.
- En el proceso isotérmico la temperatura no cambia, y, por tanto, $\Delta U=0$ y todo el calor absorbido se convierte en trabajo. El logaritmo proviene de la integral de $p=\dfrac{nRT}{V}$.
- En el proceso adiabático no hay calor, y, por tanto, el trabajo se realiza a expensas de la energía interna. Un gas que se expande adiabáticamente se enfría, y uno que se comprime se calienta.

Para un proceso adiabático reversible se mantienen también las siguientes relaciones, en las que aparece la relación $\gamma=\dfrac{C_p}{C_V}$:
$$
TV^{\gamma-1}=\text{constante},\qquad pV^\gamma=\text{constante}.
$$
El trabajo en un proceso adiabático reversible es $W=\dfrac{p_iV_i-p_fV_f}{\gamma-1}$. En el plano $p$-$V$, el adiabat cae más abruptamente que la isoterma comenzando desde el mismo punto. En una expansión adiabática, de hecho, además del aumento de volumen, la temperatura disminuye y la presión cae por ambas razones. Estas fórmulas se mantienen para procesos adiabáticos reversibles. No se sostienen para la expansión libre, que es adiabática e irreversible.

![Isóbara, isoterma y adiabática reversible de un gas monoatómico que pasan por el mismo estado inicial.](/figure/fisica-semestre-filtro/termodinamica/trasformazioni-es.svg)
:::

## Segundo principio de la termodinámica, ciclos y máquinas

:::teorema{#secondo-principio titolo="Sentido de los procesos y máquinas cíclicas"}
La primera ley dice que la energía se conserva. No dice en qué dirección ocurren los procesos. Un café caliente en una habitación se enfría y no se calienta por sí solo, aunque la energía se conservaría en ambos casos. La **segunda ley de la termodinámica** establece la dirección. Tiene dos declaraciones equivalentes.

- **Enunciado de Clausius.** El calor no pasa espontáneamente de un cuerpo frío a uno caliente. Hacerlo pasar requiere trabajo, y esto es lo que hace un refrigerador.
- **Enunciado de Kelvin-Planck.** Ninguna máquina que funcione por ciclos convierte en trabajo todo el calor que recibe de un único foco. Parte del calor siempre se entrega a una fuente más fría.

Una **máquina térmica** es un dispositivo que convierte calor en trabajo repitiendo un **ciclo**, es decir, una serie de procesos que devuelven el sistema a su estado inicial. Un motor de gasolina es un motor térmico. Al final de cada ciclo, la energía interna ha vuelto a su valor inicial, y, por tanto, $\Delta U=0$ y el trabajo realizado es igual al calor neto absorbido. En el plano $p$-$V$ un ciclo es una curva cerrada y el trabajo es el área cerrada, positivo si el ciclo se atraviesa en sentido horario.

En cada ciclo, el motor absorbe calor $Q_h$ de una fuente caliente, convierte parte de él en trabajo $W$ y entrega el resto, $Q_c$, a una fuente fría. La **eficiencia** $\eta$ es la fracción del calor absorbido que se convierte en trabajo:
$$
W=Q_h-Q_c,\qquad \eta=\dfrac{W}{Q_h}=1-\dfrac{Q_c}{Q_h}.
$$
En las fórmulas $Q_h$ y $Q_c$ se toman ambos como números positivos. Un motor que en cada ciclo absorbe $1000\,\mathrm J$ y cede $700\,\mathrm J$ hace $300\,\mathrm J$ de trabajo y tiene eficiencia $\dfrac{300}{1000}=0{,}30$, es decir, 30%. Por la segunda ley $Q_c$ nunca es cero, y, por tanto, la eficiencia es siempre menor que 1.
:::

:::teorema{titolo="Rendimiento de Carnot y eficiencia de un frigorífico"}
El **ciclo de Carnot** es el ciclo ideal que permite obtener el máximo rendimiento posible entre dos focos a temperaturas $T_h$ y $T_c$. Consiste en cuatro procesos reversibles de un gas.

1. Una expansión isotérmica a temperatura $T_h$, en la que el gas absorbe calor $Q_h$.
2. Una expansión adiabática, en la que el gas se enfría de $T_h$ a $T_c$.
3. Una compresión isotérmica a temperatura $T_c$, en la que el gas cede calor $Q_c$.
4. Compresión adiabática, en la que el gas se calienta de $T_c$ a $T_h$ y vuelve al estado inicial.

![Ciclo de Carnot de un gas monoatómico con dos isotermas cuyas temperaturas están en razón 2 a 1 y dos adiabáticas reversibles.](/figure/fisica-semestre-filtro/termodinamica/carnot-es.svg)

En este ciclo, los calores intercambiados están en la misma proporción que las temperaturas absolutas de las fuentes, $\dfrac{Q_c}{Q_h}=\dfrac{T_c}{T_h}$. La eficiencia es por tanto:
$$
\eta_C=1-\dfrac{T_c}{T_h}.
$$
Las temperaturas están en Kelvin. **El teorema de Carnot** establece que ningún motor que funcione entre las mismas dos temperaturas tiene una mayor eficiencia. Entre una fuente en $500\,\mathrm K$ y una en $300\,\mathrm K$, la eficiencia máxima es $1-\dfrac{300}{500}=0{,}40$. Un motor real entre las mismas temperaturas es menos eficiente, debido al rozamiento y otras irreversibilidades. La eficiencia máxima aumenta si la diferencia entre las dos temperaturas aumenta.

Un **refrigerador** es un motor térmico que funciona en reversa. Recibe el trabajo $W_{\mathrm{ent}}$, elimina el calor $Q_c$ de la fuente de frío, es decir, el interior del refrigerador, y cede el calor $Q_h=Q_c+W_{\mathrm{ent}}$ a la fuente de calor, es decir, la habitación. Su efectividad se mide por el **coeficiente de rendimiento**, $\mathrm{COP}_R=\dfrac{Q_c}{W_{\mathrm{ent}}}$, que es el calor eliminado por julio de trabajo gastado. Una **bomba de calor** es la misma máquina utilizada para calentar, y su coeficiente es $\mathrm{COP}_H=\dfrac{Q_h}{W_{\mathrm{ent}}}=\mathrm{COP}_R+1$. Estos coeficientes son generalmente mayores que 1, porque la máquina mueve el calor que ya existe y no lo produce. El valor máximo para un refrigerador, alcanzado con un ciclo Carnot, es $\dfrac{T_c}{T_h-T_c}$.
:::

## Entropía e irreversibilidad

:::definizione{#entropia titolo="Cambio de entropía entre dos estados"}
La **entropía** $S$ es la cantidad que permite que la segunda ley se exprese con un número. Es una función de estado y se mide en $\mathrm{J\,K^{-1}}$. Cuando un sistema a temperatura $T$ absorbe una pequeña cantidad de calor de forma reversible, su entropía aumenta por ese calor dividido por la temperatura. Para un proceso entre dos estados el cambio es:
$$
\Delta S=\int_i^f\dfrac{\delta Q_{\mathrm{rev}}}{T}.
$$
La entropía es una función de estado, y, por tanto, su cambio depende solo de los estados inicial y final. Para un proceso irreversible se calcula a lo largo de cualquier proceso reversible entre los mismos dos estados. Hay cuatro casos frecuentes.

- **Intercambio de calor a temperatura constante.** Un cuerpo que absorbe calor $Q$ manteniéndose a temperatura $T$ tiene $\Delta S=\dfrac{Q}{T}$. Si cede calor, $Q$ es negativo y la entropía disminuye.
- **Cambio de estado.** La temperatura es constante, y, por tanto, para la fusión $\Delta S=\dfrac{m\ell_f}{T_0}$. Un kilogramo de hielo que se derrite a $273\,\mathrm K$ aumenta su entropía en $\dfrac{3{,}34\cdot10^5}{273}\simeq1220\,\mathrm{J\,K^{-1}}$.
- **Calentamiento de un cuerpo.** La temperatura cambia durante el intercambio, y, por tanto, $\dfrac{mc\,dT}{T}$ está integrado y se obtiene $\Delta S=mc\ln\left(\dfrac{T_f}{T_i}\right)$.
- **Gas ideal.** La entropía cambia tanto con la temperatura como con el volumen:
$$
\Delta S=nC_V\ln\dfrac{T_f}{T_i}+nR\ln\dfrac{V_f}{V_i}.
$$
En todas las fórmulas las temperaturas están en kelvin. En la expansión libre de un gas ideal la temperatura no cambia y el volumen aumenta, y, por tanto, $\Delta S=nR\ln\left(\dfrac{V_f}{V_i}\right)>0$. La entropía del gas aumenta aunque el gas no haya intercambiado calor, porque el proceso es irreversible.
:::

:::teorema{titolo="Entropía total e interpretación estadística"}
La segunda ley se establece en términos de entropía de la siguiente manera. En cada proceso la entropía total, es decir, la suma de la entropía del sistema y la del entorno, no disminuye:
$$
\Delta S_{\mathrm{tot}}=\Delta S_{\mathrm{sist}}+\Delta S_{\mathrm{entorno}}\ge0.
$$
La entropía total permanece constante en los procesos reversibles y aumenta en los irreversibles, es decir, en todos los procesos reales. La entropía de una sola parte puede disminuir, siempre que la del resto aumente más. La congelación del agua en un congelador pierde entropía, y la habitación, que recibe calor del congelador, gana más.

Un ejemplo muestra el enlace con la declaración Clausius. Un calor de $2000\,\mathrm J$ pasa de un cuerpo en $400\,\mathrm K$ a un cuerpo en $250\,\mathrm K$. El cuerpo caliente pierde entropía, $\Delta S_h=\dfrac{-2000}{400}=-5\,\mathrm{J\,K^{-1}}$. El cuerpo frío gana, $\Delta S_c=\dfrac{+2000}{250}=+8\,\mathrm{J\,K^{-1}}$. El total es $+3\,\mathrm{J\,K^{-1}}$, positivo, y, por tanto, la transferencia ocurre espontáneamente. La transferencia opuesta, del cuerpo frío al caliente, daría $-3\,\mathrm{J\,K^{-1}}$ y no ocurre por sí sola.

![Variaciones de entropía de los focos caliente y frío y aumento total al transferir 2000 J de 400 a 250 K.](/figure/fisica-semestre-filtro/termodinamica/entropia-es.svg)

La entropía también tiene un significado microscópico. Uno y el mismo estado del gas, con una presión y temperatura dadas, corresponde a un gran número de diferentes disposiciones de las moléculas individuales, llamadas **microestados**. **La fórmula de Boltzmann** vincula la entropía con el número $\Omega$ de microestados: $S=k_B\ln\Omega$, con $k_B=1{,}38\cdot10^{-23}\,\mathrm{J\,K^{-1}}$. Un estado con más microestados es más probable y tiene una entropía más alta. Un gas libre para ocupar un contenedor entero tiene muchas más formas de disponerse que un gas recogido en una mitad, y por esta razón se expande y no se recoge por sí solo. El aumento de la entropía es, por tanto, el paso hacia los estados más probables.
:::
