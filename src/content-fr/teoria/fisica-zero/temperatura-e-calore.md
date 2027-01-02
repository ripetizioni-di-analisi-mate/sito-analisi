---
titolo: "Température, chaleur et changements d’état"
sommario: "Comparer les échelles de température et étudier les transferts thermiques. Décrire le chauffage d’un corps, l’équilibre entre deux corps de températures initiales différentes et les changements d’état."
---

## Température et équilibre thermique

:::definizione{#temperatura titolo="Température"}
La **Température** est la grandeur qui permet de savoir si deux objets sont en équilibre thermique. Deux objets en contact sont en **équilibre thermique** lorsqu’ils ont la même température et que le transfert net d’énergie dû à une différence de température est nul.

Si l’on laisse une tasse d’eau chaude dans une pièce, l’eau cède de l’énergie à son environnement et se refroidit. Si la température de la pièce reste constante, l’eau finit par atteindre cette température. Par exemple, de l’eau initialement à $60\,^\circ\mathrm{C}$ tend vers la température ambiante de $20\,^\circ\mathrm{C}$.

La température est mesurée avec un thermomètre. Le thermomètre doit échanger l’énergie avec l’objet jusqu’à ce qu’il atteigne l’équilibre thermique, de sorte qu’une lecture n’est pas instantanée. Dans une mesure idéale, le thermomètre change la température de l’objet d’une quantité négligeable.
:::

:::teorema{#equilibrio-termico titolo="Principe zéro de la thermodynamique"}
Si deux objets sont chacun en équilibre thermique avec un troisième objet, ils sont également en équilibre thermique entre eux. Ce principe établi expérimentalement est la base de la comparaison des températures.

Un thermomètre qui lit $25\,^\circ\mathrm{C}$ après avoir atteint l’équilibre avec l’objet $A$ et aussi avec l’objet $B$ indique la même température pour les deux objets. Si $A$ et $B$ sont mis en contact, la différence de température entre eux est nulle.
:::

:::osservazione{titolo="Température mesurée et sens du toucher"}
La façon dont un objet se sent au toucher dépend également du taux de transfert d’énergie. Un objet métallique et un objet en bois, à la température ambiante, peuvent se sentir différents de la main. Le métal peut transférer l’énergie plus rapidement que le bois et refroidir la peau plus rapidement. Un thermomètre mis en équilibre avec chaque objet permet de comparer leurs températures. Une description du transfert de chaleur distingue donc la température mesurée du taux de transfert.
:::

## Les échelles Celsius et Kelvin

:::definizione{#scale-termometriche titolo="Degrés Celsius et kelvins"}
La température sur l’échelle Celsius est exprimée en **degrés Celsius**, avec le symbole $^\circ\mathrm{C}$. Pour l’eau pure à pression atmosphérique standard, $101\,325\,\mathrm{Pa}$, la glace fond à environ $0\,^\circ\mathrm{C}$ et l’eau bouillie à environ $100\,^\circ\mathrm{C}$.

L’unité du Système international d’unités est la **kelvin**, avec le symbole $\mathrm{K}$. Zéro sur l’échelle Kelvin correspond à $-273.15\,^\circ\mathrm{C}$ et est appelé zéro absolu. Un intervalle de température d’un kelvin est de la même taille qu’un intervalle d’un degré Celsius.

Soit $t_C$ indique la *valeur numérique* de la température en degrés Celsius et $T_K$ sa valeur numérique en kelvins. Les formules de conversion sont
$$
T_K=t_C+273.15,
\qquad
t_C=T_K-273.15.
$$
Par exemple, $20\,^\circ\mathrm{C}$ correspond à $293.15\,\mathrm{K}$. Le nombre augmente de $273.15$ parce que les deux échelles ont des points zéro différents. La température physique de l’objet reste la même.

::grafico{assi=0 uguale=1 linee="0,0 8,0;0,2 8,2;1,-0.2 1,0.2;4,-0.2 4,0.2;7,-0.2 7,0.2;1,1.8 1,2.2;4,1.8 4,2.2;7,1.8 7,2.2" etichette="0.6,2.65,0 °C;3.6,2.65,50 °C;6.5,2.65,100 °C;0.3,-0.8,273.15 K;3.3,-0.8,323.15 K;6.3,-0.8,373.15 K" xmin=-0.4 xmax=8.8 ymin=-1.3 ymax=3.2 titolo="Les intervalles sur les deux échelles sont égaux en taille. Une augmentation de $50\,^\circ\mathrm{C}$ correspond à une augmentation de $50\,\mathrm{K}$"}
:::

:::osservazione{#variazione-temperatura titolo="Changement de température"}
Le **changement de température** est la température finale moins la température initiale. Le symbole $\Delta$, lu « delta », indique cette différence. Le chauffage de $15\,^\circ\mathrm{C}$ à $35\,^\circ\mathrm{C}$ donne
$$
\Delta T=20\,\mathrm{K}.
$$
Sur l’échelle Kelvin, les deux mêmes températures sont $288.15\,\mathrm{K}$ et $308.15\,\mathrm{K}$, donc leur différence est toujours $20\,\mathrm{K}$. Le refroidissement de $35\,^\circ\mathrm{C}$ à $15\,^\circ\mathrm{C}$ donne $\Delta T=-20\,\mathrm{K}$ à la place.
:::

:::attenzione
N’ajoutez pas $273.15$ à une différence de température. Si la température augmente de $10\,^\circ\mathrm{C}$, elle augmente de $10\,\mathrm{K}$. La valeur $283.15\,\mathrm{K}$, en revanche, est la température correspondant à $10\,^\circ\mathrm{C}$.
:::

## Chaleur et énergie interne

:::definizione{#calore titolo="Transfert de chaleur"}
La **chaleur** est l’énergie transférée entre les objets en raison d’une différence de température. Il est marqué par $Q$ et mesuré en joules, avec le symbole $\mathrm{J}$. En contact thermique ordinaire, l’énergie circule spontanément de l’objet à la température supérieure à celle de la température inférieure.

Une fois qu’un objet est choisi comme système, prenez $Q>0$ lorsqu’il absorbe la chaleur et $Q<0$ lorsqu’il libère de la chaleur. Si un bloc libère $600\,\mathrm{J}$ dans l’eau, alors pour le bloc $Q=-600\,\mathrm{J}$. Si l’eau reçoit toute cette énergie, alors pour l’eau $Q=+600\,\mathrm{J}$.

L’**énergie interne** est l’énergie associée au mouvement microscopique et aux interactions des particules qui composent un objet. La chaleur décrit un transfert d’énergie, tandis que l’énergie interne est une propriété de l’objet dans son état actuel. Dans les procédés de chauffage considérés ici, le travail et d’autres formes de transfert d’énergie sont négligeables.
:::

:::osservazione
La température ne détermine pas à elle seule la quantité d’énergie nécessaire pour chauffer un objet. Pour la même substance et la même augmentation de température, une masse plus grande nécessite plus d’énergie. Par exemple, deux échantillons d’eau avec des masses de $1\,\mathrm{kg}$ et $2\,\mathrm{kg}$ peuvent être à $20\,^\circ\mathrm{C}$. Pour amener les deux à $30\,^\circ\mathrm{C}$, la seconde nécessite deux fois plus de chaleur que la première.
:::

## Capacité thermique massique et chauffage

:::definizione{#calore-specifico titolo="Capacité thermique massique"}
La **Capacité thermique spécifique** $c$ d’une substance est la chaleur nécessaire pour augmenter la température d’un kilogramme de cette substance par un kelvin dans les conditions données. Son unité est $\mathrm{J/(kg\cdot K)}$.

Pour l’eau liquide, nous utilisons la valeur approximative $c_a=4180\,\mathrm{J/(kg\cdot K)}$ et la prenons pour être constante sur la plage de température de chaque problème. Par conséquent, un kilogramme d’eau nécessite environ $4180\,\mathrm{J}$ pour une augmentation de température de $1\,\mathrm{K}$. Pour l’aluminium, nous utilisons $c_{\mathrm{Al}}=900\,\mathrm{J/(kg\cdot K)}$ où spécifié. Pour la même masse et la même augmentation de température, l’eau nécessite plus de chaleur que l’aluminium.
:::

:::teorema{#legge-calorimetria titolo="Relation entre chaleur et capacité thermique massique"}
Pour un objet homogène de masse $m$ avec une capacité thermique spécifique $c$ supposée constante, la chaleur transférée est
$$
Q=mc\Delta T
$$
lorsque sa température change de $\Delta T$ sans changement d’état dans les conditions pour lesquelles $c$ est donné. Cette relation empirique décrit le chauffage et le refroidissement de nombreux solides et liquides dans des conditions ordinaires.

La formule peut également être utilisée pour trouver l’une des autres grandeurs. Pour $m>0$ et $c>0$, il donne
$$
\Delta T=\frac{Q}{mc}.
$$
Multiplier les unités $\mathrm{kg}$, $\mathrm{J/(kg\cdot K)}$ et $\mathrm{K}$ donne $\mathrm{J}$, donc le résultat est une énergie. Si l’objet se refroidit, la variation de température est négative, donc $Q$ est négative aussi.
:::

:::esempio{titolo="Chauffer un demi-kilogramme d’eau"}
Pour chauffer $0.50\,\mathrm{kg}$ d’eau de $20\,^\circ\mathrm{C}$ à $30\,^\circ\mathrm{C}$ sans perte, calculez d’abord $\Delta T=10\,\mathrm{K}$. Alors
$$
Q=0.50\,\mathrm{kg}\cdot4180\,\mathrm{J/(kg\cdot K)}\cdot10\,\mathrm{K}
=20\,900\,\mathrm{J}.
$$
Le résultat est positif car l’eau absorbe l’énergie.

::grafico{f="2.09*x" xmin=0 xmax=20 ymin=0 ymax=45 nomi="ΔT,Q" legenda=0 punti="10,20.9,pieno" titolo="Pour $0.50\,\mathrm{kg}$ de l’eau, la chaleur $Q$ en kilojoules est proportionnelle à $\Delta T$ en kelvins. Une augmentation de $10\,\mathrm{K}$ correspond à $20.9\,\mathrm{kJ}$"}
:::

## Capacité thermique

:::definizione{#capacita-termica titolo="Capacité thermique d’un objet"}
La **Capacité thermique** $C$ d’un objet est la chaleur transférée divisée par le changement de température, à condition que le changement soit non nul et qu’il n’y ait pas de changement d’état. Il est mesuré en $\mathrm{J/K}$ et est donné par
$$
C=\frac{Q}{\Delta T}.
$$
Pour un objet homogène dans les conditions de l’équation de chaleur spécifique, cela donne $C=mc$. La capacité thermique dépend donc à la fois de la substance et de sa masse. Un bloc en aluminium de masse $2\,\mathrm{kg}$ avec $c=900\,\mathrm{J/(kg\cdot K)}$ a $C=1800\,\mathrm{J/K}$. L’augmentation de la température par $5\,\mathrm{K}$ nécessite $Q=C\Delta T=9000\,\mathrm{J}$.

La capacité thermique peut également décrire un objet composé de différentes parties si toutes les parties subissent le même changement de température. Dans ce cas, leurs capacités thermiques sont ajoutées. Un objet ayant une capacité thermique de $300\,\mathrm{J/K}$ nécessite $600\,\mathrm{J}$ pour une élévation de température de $2\,\mathrm{K}$.
:::

## Contact thermique et mélange

::::teorema{#bilancio-termico titolo="Température d’équilibre de deux objets"}
Deux objets sont mis en contact dans un conteneur isolé des environs. La capacité thermique du contenant est négligeable, il n’y a pas de changement d’état et les capacités thermiques spécifiques restent constantes. Soit $m_1,m_2$ indiquer les masses, $c_1,c_2$ les capacités thermiques spécifiques et $t_1,t_2$ les températures initiales en degrés Celsius. La température finale commune est :
$$
t_e=\frac{m_1c_1t_1+m_2c_2t_2}{m_1c_1+m_2c_2}.
$$
Les températures de cette formule sont des valeurs numériques, toutes exprimées sur la même échelle. La relation se maintient également lorsque les kelvins sont utilisés. L’objet plus frais absorbe la chaleur libérée par l’objet plus chaud, de sorte que la température finale se situe entre les deux températures initiales.

:::dimostrazione
La somme des transferts de chaleur doit être nulle car le système est isolé et le contenant absorbe une énergie négligeable. Par conséquent,
$$
m_1c_1(t_e-t_1)+m_2c_2(t_e-t_2)=0.
$$
Collecte des termes qui contiennent $t_e$ donne
$$
(m_1c_1+m_2c_2)t_e=m_1c_1t_1+m_2c_2t_2.
$$
Les masses et les capacités de chaleur spécifiques sont positives, donc la division par $m_1c_1+m_2c_2$ donne la formule.
:::
::::

:::esempio{titolo="Mélange de deux échantillons d’eau"}
Un échantillon de $1\,\mathrm{kg}$ d’eau à $60\,^\circ\mathrm{C}$ est mélangé avec $2\,\mathrm{kg}$ d’eau à $15\,^\circ\mathrm{C}$ dans les conditions supposées dans le bilan énergétique. Les capacités de chaleur spécifiques sont égales, donc elles annulent, donnant
$$
t_e=\frac{1\cdot60+2\cdot15}{1+2}=30.
$$
La température finale est $30\,^\circ\mathrm{C}$. La plus grande masse d’eau subit un changement de température plus faible. En fait, l’eau chaude refroidit par $30\,\mathrm{K}$ et l’eau froide se réchauffe par $15\,\mathrm{K}$.

::grafico{assi=0 uguale=1 linee="0,0 0,2 2,2 2,0 0,0;4,0 4,2 6,2 6,0 4,0;8,0 8,2 10,2 10,0 8,0" vettori="6.4,1,7.6,1" etichette="2.8,1,+;0.3,1.2,1 kg;0.2,0.5,60 °C;4.3,1.2,2 kg;4.2,0.5,15 °C;8.3,1.2,3 kg;8.2,0.5,30 °C" xmin=-0.5 xmax=10.5 ymin=-0.5 ymax=2.7 titolo="Le diagramme montre les deux premiers échantillons se combinant pour former $3\,\mathrm{kg}$ d’eau à une température commune de $30\,^\circ\mathrm{C}$"}
:::

:::osservazione{titolo="Hypothèses du bilan énergétique"}
Le bilan énergétique de deux objets explique l’énergie échangée tout au long du processus, du moment initial à l’équilibre. L’isolation thermique rend négligeable le transfert de chaleur vers ou depuis les environs. Comme le contenant a une capacité calorifique négligeable, l’énergie qu’il absorbe ou libère est également négligeable. Si le contenant participe à l’échange, la chaleur qu’il absorbe ou libère apparaît comme un terme supplémentaire dans la somme. Une température finale commune suppose également que les objets ont été en contact assez longtemps pour atteindre l’équilibre.
:::

## Changements d’état de la matière<span id="changements-entre-les-états-de-la-matière"></span>

:::definizione{#cambiamenti-di-stato titolo="Fusion, solidification et vaporisation"}
La **fusion** est le passage du solide au liquide. **Solidification** est le changement inverse. **Vaporisation** est le passage du liquide à la vapeur. **Condensation** est le changement inverse.

Lorsqu’une substance pure fond en équilibre à pression constante, sa température reste au point de fusion aussi longtemps que les deux phases sont présentes. La chaleur absorbée permet le changement d’état. Il en va de même pendant l’ébullition à pression constante. Par exemple, la glace et l’eau liquide pure peuvent coexister à environ $0\,^\circ\mathrm{C}$ à la pression atmosphérique standard.

L’évaporation se produit à la surface d’un liquide même à des températures inférieures à son point d’ébullition. Par contre, l’ébullition se produit dans tout le liquide sous forme de bulles de vapeur. Le point d’ébullition dépend de la pression, de sorte que la valeur de $100\,^\circ\mathrm{C}$ pour l’eau s’applique à la pression atmosphérique standard.
:::

:::teorema{#calore-latente titolo="Chaleur nécessaire pour un changement d’état"}
La chaleur absorbée par la fusion d’une masse $m$ déjà à son point de fusion est
$$
Q=mL_f,
$$
où $L_f$ est la chaleur latente spécifique de fusion, exprimée en $\mathrm{J/kg}$. Pour la vaporisation au point d’ébullition, la relation est $Q=mL_v$ à la place. Ce sont des relations empiriques pour la substance et la pression données.

Pour l’eau à pression atmosphérique standard, nous utilisons $L_f=334\,000\,\mathrm{J/kg}$ et $L_v=2\,260\,000\,\mathrm{J/kg}$. La fusion de $0.10\,\mathrm{kg}$ de glace déjà à $0\,^\circ\mathrm{C}$ nécessite $33\,400\,\mathrm{J}$. Lorsque la même masse gèle, il libère $33\,400\,\mathrm{J}$, donc pour l’eau $Q=-33\,400\,\mathrm{J}$.
:::

:::osservazione{#processi-in-piu-fasi titolo="Chauffage par étapes"}
La transformation de la glace à $0\,^\circ\mathrm{C}$ en eau à $20\,^\circ\mathrm{C}$ prend deux étapes. D’abord la glace fond, puis l’eau liquide se réchauffe. La chaleur totale est la somme
$$
Q_{\mathrm{tot}}=mL_f+mc_a\Delta T.
$$
Pour $0.10\,\mathrm{kg}$, cela donne $33\,400\,\mathrm{J}+8360\,\mathrm{J}=41\,760\,\mathrm{J}$. La température reste constante au cours de la première étape et augmente au cours de la seconde.

::grafico{linee="0,0 33.4,0 41.76,20" xmin=0 xmax=50 ymin=-5 ymax=25 nomi="Q,t" titolo="La fonte et le chauffage de $0.10\,\mathrm{kg}$ de glace initialement à $0\,^\circ\mathrm{C}$. La chaleur $Q$ est en kilojoules et la température est en degrés Celsius"}
:::

## Modes de transfert de chaleur

:::definizione{#propagazione-calore titolo="Conduction, convection et rayonnement"}
Dans **conductibilité**, l’énergie se déplace à travers un matériau sans mouvement en masse du matériau lui-même. Une cuillère en métal immergée dans l’eau chaude se réchauffe également le long de sa poignée, car l’énergie circule des parties plus chaudes aux parties plus froides.

**Convection** implique le mouvement d’un fluide, c’est-à-dire d’un liquide ou d’un gaz. Dans un pot chauffé par le bas, certaines parties du liquide peuvent se lever et d’autres s’enfoncer, en transportant de l’énergie avec elles. Cette circulation dépend des différences de masse volumique et des conditions dans le fluide.

Dans **rayonnement**, l’énergie est transportée par des ondes électromagnétiques, qui peuvent également voyager dans un vide. L’énergie du Soleil atteint la Terre de cette façon. Un objet émet et absorbe des radiations. Le transfert net dépend à la fois de l’objet et de son environnement.

Dans la pratique, plusieurs modes de transfert de chaleur peuvent agir ensemble. Dans un contenant d’eau chaude, par exemple, l’énergie peut passer par les murs par conduction et ensuite être transférée dans l’air par convection aussi bien. Un contenant isolé réduit le transfert de chaleur et, par conséquent, il se rapproche du système isolé utilisé pour les problèmes de mélange.
:::
