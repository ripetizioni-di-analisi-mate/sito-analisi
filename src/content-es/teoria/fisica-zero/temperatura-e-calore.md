---
titolo: Temperatura, calor y cambios de estado
sommario: La temperatura y sus escalas, la energía transferida en forma de calor, el calentamiento de los cuerpos, el equilibrio entre cuerpos a distinta temperatura y los cambios de estado.
---

## Temperatura y equilibrio térmico

:::definizione{#temperatura titolo="Temperatura"}
La **temperatura** es la magnitud que indica cuándo dos cuerpos están en equilibrio térmico. Dos cuerpos en contacto están en **equilibrio térmico** cuando tienen la misma temperatura y la transferencia neta de energía debida a una diferencia de temperatura es nula.

Si se deja una taza de agua caliente en una habitación, el agua transfiere energía al entorno y se enfría. Si la temperatura de la habitación se mantiene constante, el agua alcanza esa temperatura al cabo de un tiempo suficiente. Por ejemplo, el agua que inicialmente está a $60\,^\circ\mathrm{C}$ se acerca a la temperatura ambiente de $20\,^\circ\mathrm{C}$.

La temperatura se mide con un termómetro. El termómetro debe intercambiar energía con el cuerpo hasta que ambos alcanzan el equilibrio térmico, por lo que la lectura no es instantánea. En una medida ideal, el termómetro modifica la temperatura del cuerpo en una cantidad despreciable.
:::

:::teorema{#equilibrio-termico titolo="Principio cero de la termodinámica"}
Si dos cuerpos están cada uno en equilibrio térmico con un tercer cuerpo, también están en equilibrio térmico entre sí. Este principio, establecido experimentalmente, es la base para comparar temperaturas.

Un termómetro que marca $25\,^\circ\mathrm{C}$ tras alcanzar el equilibrio con el cuerpo $A$ y también con el cuerpo $B$ indica la misma temperatura para ambos cuerpos. Si $A$ y $B$ se ponen en contacto, la diferencia de temperatura entre ellos es nula.
:::

:::osservazione{titolo="Temperatura medida y sensación al tacto"}
La sensación que produce un cuerpo al tacto depende también de la rapidez con que se transfiere la energía. Un objeto de metal y uno de madera, ambos a temperatura ambiente, pueden parecer distintos al tocarlos con la mano. El metal puede transferir energía más rápido que la madera y enfriar la piel más deprisa. Un termómetro llevado al equilibrio con cada objeto permite comparar sus temperaturas. Por tanto, la descripción de la transferencia de calor distingue la temperatura medida de la rapidez de la transferencia.
:::

## Las escalas Celsius y Kelvin

:::definizione{#scale-termometriche titolo="Grados Celsius y kelvin"}
La temperatura en la escala Celsius se expresa en **grados Celsius**, con el símbolo $^\circ\mathrm{C}$. Para el agua pura a la presión atmosférica normal, $101\,325\,\mathrm{Pa}$, el hielo se funde a unos $0\,^\circ\mathrm{C}$ y el agua hierve a unos $100\,^\circ\mathrm{C}$.

La unidad del Sistema Internacional de Unidades es el **kelvin**, con el símbolo $\mathrm{K}$. El cero de la escala Kelvin corresponde a $-273{,}15\,^\circ\mathrm{C}$ y se denomina cero absoluto. Un intervalo de temperatura de un kelvin tiene la misma amplitud que un intervalo de un grado Celsius.

Sea $t_C$ el *valor numérico* de la temperatura en grados Celsius y $T_K$ su valor numérico en kelvin. Las fórmulas de conversión son
$$
T_K=t_C+273{,}15,
\qquad
t_C=T_K-273{,}15.
$$
Por ejemplo, $20\,^\circ\mathrm{C}$ corresponden a $293{,}15\,\mathrm{K}$. El número aumenta en $273{,}15$ porque las dos escalas tienen ceros distintos. La temperatura física del cuerpo no cambia.

::grafico{assi=0 uguale=1 linee="0,0 8,0;0,2 8,2;1,-0.2 1,0.2;4,-0.2 4,0.2;7,-0.2 7,0.2;1,1.8 1,2.2;4,1.8 4,2.2;7,1.8 7,2.2" etichette="0.6,2.65,0 °C;3.6,2.65,50 °C;6.5,2.65,100 °C;0.3,-0.8,273,15 K;3.3,-0.8,323,15 K;6.3,-0.8,373,15 K" xmin=-0.4 xmax=8.8 ymin=-1.3 ymax=3.2 titolo="Los intervalos de las dos escalas tienen la misma amplitud. Un aumento de $50\,^\circ\mathrm{C}$ corresponde a un aumento de $50\,\mathrm{K}$"}
:::

:::osservazione{#variazione-temperatura titolo="Variación de temperatura"}
La **variación de temperatura** es la temperatura final menos la temperatura inicial. El símbolo $\Delta$, que se lee «delta», representa esta diferencia. Al calentar de $15\,^\circ\mathrm{C}$ a $35\,^\circ\mathrm{C}$ se obtiene
$$
\Delta T=20\,\mathrm{K}.
$$
En la escala Kelvin, esas dos temperaturas son $288{,}15\,\mathrm{K}$ y $308{,}15\,\mathrm{K}$, por lo que su diferencia sigue siendo $20\,\mathrm{K}$. En cambio, al enfriar de $35\,^\circ\mathrm{C}$ a $15\,^\circ\mathrm{C}$ se obtiene $\Delta T=-20\,\mathrm{K}$.
:::

:::attenzione
A una diferencia de temperatura no se le suma $273{,}15$. Si la temperatura aumenta $10\,^\circ\mathrm{C}$, aumenta $10\,\mathrm{K}$. El valor $283{,}15\,\mathrm{K}$, en cambio, es la temperatura que corresponde a $10\,^\circ\mathrm{C}$.
:::

## Calor y energía interna

:::definizione{#calore titolo="Transferencia de calor"}
El **calor** es la energía que se transfiere entre cuerpos debido a una diferencia de temperatura. Se representa con $Q$ y se mide en julios, con el símbolo $\mathrm{J}$. En un contacto térmico ordinario, la energía fluye espontáneamente del cuerpo a mayor temperatura al cuerpo a menor temperatura.

Una vez elegido un cuerpo como sistema, se toma $Q>0$ cuando absorbe calor y $Q<0$ cuando cede calor. Si un bloque cede $600\,\mathrm{J}$ al agua, para el bloque $Q=-600\,\mathrm{J}$. Si el agua recibe toda esa energía, para el agua $Q=+600\,\mathrm{J}$.

La **energía interna** es la energía asociada al movimiento microscópico y a las interacciones de las partículas que forman un cuerpo. El calor describe una transferencia de energía, mientras que la energía interna es una propiedad del cuerpo en su estado actual. En los procesos de calentamiento que se consideran aquí, el trabajo y las demás formas de transferencia de energía son despreciables.
:::

:::osservazione
La temperatura por sí sola no determina cuánta energía hace falta para calentar un cuerpo. Para la misma sustancia y el mismo aumento de temperatura, una masa mayor requiere más energía. Por ejemplo, dos muestras de agua de masas $1\,\mathrm{kg}$ y $2\,\mathrm{kg}$ pueden estar ambas a $20\,^\circ\mathrm{C}$. Para llevar ambas a $30\,^\circ\mathrm{C}$, la segunda requiere el doble de calor que la primera.
:::

## Calor específico y calentamiento

:::definizione{#calore-specifico titolo="Calor específico"}
El **calor específico** $c$ de una sustancia es el calor necesario para aumentar en un kelvin la temperatura de un kilogramo de esa sustancia en las condiciones dadas. Su unidad es $\mathrm{J/(kg\cdot K)}$.

Para el agua líquida se usa el valor aproximado $c_a=4180\,\mathrm{J/(kg\cdot K)}$ y se considera constante en el intervalo de temperaturas de cada problema. Por tanto, un kilogramo de agua requiere unos $4180\,\mathrm{J}$ para un aumento de temperatura de $1\,\mathrm{K}$. Para el aluminio se usa $c_{\mathrm{Al}}=900\,\mathrm{J/(kg\cdot K)}$ cuando se indica. Para la misma masa y el mismo aumento de temperatura, el agua requiere más calor que el aluminio.
:::

:::teorema{#legge-calorimetria titolo="La ecuación fundamental de la calorimetría"}
Para un cuerpo homogéneo de masa $m$ con calor específico $c$ supuesto constante, el calor transferido es
$$
Q=mc\Delta T
$$
cuando su temperatura varía en $\Delta T$ sin cambio de estado, en las condiciones para las que se da $c$. Esta relación empírica describe el calentamiento y el enfriamiento de muchos sólidos y líquidos en condiciones ordinarias.

La fórmula también permite hallar una de las otras magnitudes. Para $m>0$ y $c>0$, se obtiene
$$
\Delta T=\frac{Q}{mc}.
$$
El producto de las unidades $\mathrm{kg}$, $\mathrm{J/(kg\cdot K)}$ y $\mathrm{K}$ da $\mathrm{J}$, por lo que el resultado es una energía. Si el cuerpo se enfría, la variación de temperatura es negativa, por lo que $Q$ también es negativo.
:::

:::esempio{titolo="Calentar medio kilogramo de agua"}
Para calentar $0{,}50\,\mathrm{kg}$ de agua de $20\,^\circ\mathrm{C}$ a $30\,^\circ\mathrm{C}$ sin pérdidas, primero se calcula $\Delta T=10\,\mathrm{K}$. Entonces
$$
Q=0{,}50\,\mathrm{kg}\cdot4180\,\mathrm{J/(kg\cdot K)}\cdot10\,\mathrm{K}
=20\,900\,\mathrm{J}.
$$
El resultado es positivo porque el agua absorbe energía.

::grafico{f="2.09*x" xmin=0 xmax=20 ymin=0 ymax=45 nomi="ΔT,Q" legenda=0 punti="10,20.9,pieno" titolo="Para $0{,}50\,\mathrm{kg}$ de agua, el calor $Q$ en kilojulios es proporcional a $\Delta T$ en kelvin. A un aumento de $10\,\mathrm{K}$ corresponden $20{,}9\,\mathrm{kJ}$"}
:::

## Capacidad calorífica

:::definizione{#capacita-termica titolo="Capacidad calorífica de un cuerpo"}
La **capacidad calorífica** $C$ de un cuerpo es el calor transferido dividido entre la variación de temperatura, siempre que la variación no sea nula y no haya cambio de estado. Se mide en $\mathrm{J/K}$ y viene dada por
$$
C=\frac{Q}{\Delta T}.
$$
Para un cuerpo homogéneo en las condiciones de la ecuación fundamental de la calorimetría, se obtiene $C=mc$. Por tanto, la capacidad calorífica depende tanto de la sustancia como de su masa. Un bloque de aluminio de masa $2\,\mathrm{kg}$ con $c=900\,\mathrm{J/(kg\cdot K)}$ tiene $C=1800\,\mathrm{J/K}$. Aumentar su temperatura en $5\,\mathrm{K}$ requiere $Q=C\Delta T=9000\,\mathrm{J}$.

La capacidad calorífica también puede describir un cuerpo formado por partes distintas si todas las partes experimentan la misma variación de temperatura. En ese caso, sus capacidades caloríficas se suman. Un cuerpo con una capacidad calorífica de $300\,\mathrm{J/K}$ requiere $600\,\mathrm{J}$ para un aumento de temperatura de $2\,\mathrm{K}$.
:::

## Contacto térmico y mezclas

::::teorema{#bilancio-termico titolo="Temperatura de equilibrio de dos cuerpos"}
Dos cuerpos se ponen en contacto en un recipiente aislado del entorno. La capacidad calorífica del recipiente es despreciable, no hay cambios de estado y los calores específicos se mantienen constantes. Sean $m_1,m_2$ las masas, $c_1,c_2$ los calores específicos y $t_1,t_2$ las temperaturas iniciales en grados Celsius. La temperatura final común es
$$
t_e=\frac{m_1c_1t_1+m_2c_2t_2}{m_1c_1+m_2c_2}.
$$
Las temperaturas de esta fórmula son valores numéricos, todos expresados en la misma escala. La relación también es válida cuando se usan kelvin. El cuerpo más frío absorbe el calor cedido por el cuerpo más caliente, por lo que la temperatura final está comprendida entre las dos temperaturas iniciales.

:::dimostrazione
La suma de los calores transferidos debe ser nula, ya que el sistema está aislado y el recipiente absorbe una energía despreciable. Por tanto,
$$
m_1c_1(t_e-t_1)+m_2c_2(t_e-t_2)=0.
$$
Agrupando los términos que contienen $t_e$ se obtiene
$$
(m_1c_1+m_2c_2)t_e=m_1c_1t_1+m_2c_2t_2.
$$
Las masas y los calores específicos son positivos, por lo que al dividir entre $m_1c_1+m_2c_2$ se obtiene la fórmula.
:::
::::

:::esempio{titolo="Mezcla de dos muestras de agua"}
Una muestra de $1\,\mathrm{kg}$ de agua a $60\,^\circ\mathrm{C}$ se mezcla con $2\,\mathrm{kg}$ de agua a $15\,^\circ\mathrm{C}$ en las condiciones supuestas en el balance energético. Los calores específicos son iguales, por lo que se simplifican y se obtiene
$$
t_e=\frac{1\cdot60+2\cdot15}{1+2}=30.
$$
La temperatura final es $30\,^\circ\mathrm{C}$. La masa de agua mayor experimenta una variación de temperatura menor. En efecto, el agua caliente se enfría $30\,\mathrm{K}$ y el agua fría se calienta $15\,\mathrm{K}$.

::grafico{assi=0 uguale=1 linee="0,0 0,2 2,2 2,0 0,0;4,0 4,2 6,2 6,0 4,0;8,0 8,2 10,2 10,0 8,0" vettori="6.4,1,7.6,1" etichette="2.8,1,+;0.3,1.2,1 kg;0.2,0.5,60 °C;4.3,1.2,2 kg;4.2,0.5,15 °C;8.3,1.2,3 kg;8.2,0.5,30 °C" xmin=-0.5 xmax=10.5 ymin=-0.5 ymax=2.7 titolo="El esquema muestra las dos muestras iniciales que se combinan para formar $3\,\mathrm{kg}$ de agua a una temperatura común de $30\,^\circ\mathrm{C}$"}
:::

:::osservazione{titolo="Hipótesis del balance energético"}
El balance energético de dos cuerpos tiene en cuenta la energía intercambiada durante todo el proceso, desde el instante inicial hasta el equilibrio. El aislamiento térmico hace despreciable la transferencia de calor hacia el entorno o desde él. Puesto que el recipiente tiene una capacidad calorífica despreciable, la energía que absorbe o cede también es despreciable. Si el recipiente participa en el intercambio, el calor que absorbe o cede aparece como un término adicional en la suma. Una temperatura final común supone además que los cuerpos han estado en contacto el tiempo suficiente para alcanzar el equilibrio.
:::

## Cambios entre estados de la materia

:::definizione{#cambiamenti-di-stato titolo="Fusión, solidificación y vaporización"}
La **fusión** es el paso de sólido a líquido. La **solidificación** es el cambio inverso. La **vaporización** es el paso de líquido a vapor. La **condensación** es el cambio inverso.

Cuando una sustancia pura se funde en equilibrio a presión constante, su temperatura se mantiene en el punto de fusión mientras están presentes las dos fases. El calor absorbido permite que se produzca el cambio de estado. Lo mismo ocurre durante la ebullición a presión constante. Por ejemplo, el hielo y el agua líquida pura pueden coexistir a unos $0\,^\circ\mathrm{C}$ a la presión atmosférica normal.

La evaporación se produce en la superficie de un líquido incluso a temperaturas inferiores a su punto de ebullición. La ebullición, en cambio, se produce en todo el líquido con la formación de burbujas de vapor. El punto de ebullición depende de la presión, por lo que el valor de $100\,^\circ\mathrm{C}$ para el agua es válido a la presión atmosférica normal.
:::

:::teorema{#calore-latente titolo="Calor necesario para un cambio de estado"}
El calor absorbido al fundir una masa $m$ que ya se encuentra en su punto de fusión es
$$
Q=mL_f,
$$
donde $L_f$ es el calor latente específico de fusión, expresado en $\mathrm{J/kg}$. Para la vaporización en el punto de ebullición, la relación es en cambio $Q=mL_v$. Son relaciones empíricas para la sustancia y la presión dadas.

Para el agua a la presión atmosférica normal se usan $L_f=334\,000\,\mathrm{J/kg}$ y $L_v=2\,260\,000\,\mathrm{J/kg}$. Fundir $0{,}10\,\mathrm{kg}$ de hielo que ya está a $0\,^\circ\mathrm{C}$ requiere $33\,400\,\mathrm{J}$. Cuando la misma masa se solidifica, cede $33\,400\,\mathrm{J}$, por lo que para el agua $Q=-33\,400\,\mathrm{J}$.
:::

:::osservazione{#processi-in-piu-fasi titolo="Calentamiento por etapas"}
Transformar hielo a $0\,^\circ\mathrm{C}$ en agua a $20\,^\circ\mathrm{C}$ requiere dos etapas. Primero el hielo se funde y después el agua líquida se calienta. El calor total es la suma
$$
Q_{\mathrm{tot}}=mL_f+mc_a\Delta T.
$$
Para $0{,}10\,\mathrm{kg}$, se obtiene $33\,400\,\mathrm{J}+8360\,\mathrm{J}=41\,760\,\mathrm{J}$. La temperatura se mantiene constante durante la primera etapa y aumenta durante la segunda.

::grafico{linee="0,0 33.4,0 41.76,20" xmin=0 xmax=50 ymin=-5 ymax=25 nomi="Q,t" titolo="Fusión y calentamiento de $0{,}10\,\mathrm{kg}$ de hielo inicialmente a $0\,^\circ\mathrm{C}$. El calor $Q$ está en kilojulios y la temperatura en grados Celsius"}
:::

## Formas de transmisión del calor

:::definizione{#propagazione-calore titolo="Conducción, convección y radiación"}
En la **conducción**, la energía se desplaza a través de un material sin que el propio material se desplace en su conjunto. Una cuchara de metal sumergida en agua caliente se calienta también a lo largo del mango, porque la energía fluye de las partes más calientes a las más frías.

La **convección** implica el movimiento de un fluido, es decir, de un líquido o de un gas. En una olla calentada desde abajo, algunas porciones del líquido pueden subir y otras bajar, transportando energía consigo. Esta circulación depende de las diferencias de densidad y de las condiciones del fluido.

En la **radiación**, la energía se transporta mediante ondas electromagnéticas, que también pueden propagarse en el vacío. La energía del Sol llega a la Tierra de este modo. Un cuerpo emite y absorbe radiación. La transferencia neta depende tanto del cuerpo como de su entorno.

En la práctica, varias formas de transmisión del calor pueden actuar a la vez. En un recipiente con agua caliente, por ejemplo, la energía puede atravesar las paredes por conducción y después transferirse al aire también por convección. Un recipiente aislado reduce la transferencia de calor y, por tanto, se aproxima al sistema aislado que se usa en los problemas de mezclas.
:::
