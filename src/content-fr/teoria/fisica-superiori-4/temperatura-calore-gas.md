---
titolo: "Température, chaleur et gaz parfaits"
sommario: "Étudier l’équilibre thermique, la dilatation et les transferts de chaleur. Établir des bilans énergétiques avec ou sans changement d’état et appliquer les lois des gaz parfaits."
---

## Température et équilibre thermique

:::definizione{#temperatura titolo="Température et équilibre thermique"}
Deux corps sont en **équilibre thermique** s’ils restent à la même température lorsqu’on les met en contact à travers une paroi qui laisse passer la chaleur. Le principe zéro de la thermodynamique énonce que, si deux corps sont chacun en équilibre thermique avec un même troisième corps, ils sont en équilibre thermique entre eux. Un thermomètre mesure la température d’un corps une fois atteint l’équilibre thermique avec celui-ci. La mesure reflète fidèlement l’état initial du corps si le thermomètre absorbe ou cède une quantité négligeable d’énergie.

Notons $t$ la valeur numérique de la température en degrés Celsius et $T$ sa valeur en kelvins. Une variation d’un degré Celsius correspond à une variation d’un kelvin, d’où
$$
T=t+273.15,
\qquad
T_2-T_1=t_2-t_1
$$
comme des parités entre les valeurs numériques. Par exemple, $20\,{}^\circ\mathrm C$ correspond à $293.15\,\mathrm K$, et une augmentation de $20\,{}^\circ\mathrm C$ correspond à une augmentation de $20\,\mathrm K$. À la pression atmosphérique standard, l’eau pure fond à environ $0\,{}^\circ\mathrm C$ et ébullition à environ $100\,{}^\circ\mathrm C$.
:::

:::attenzione
Les rapports de température dans les lois sur les gaz utilisent kelvin. Si un gaz parfait dans un réservoir rigide scellé va de $20$ à $40\,{}^\circ\mathrm C$, le rapport de la pression finale à la pression initiale est
$$
\frac{p_2}{p_1}=\frac{313.15}{293.15}\simeq1.068.
$$
La pression augmente d’environ $6.8\%$. Le rapport $\dfrac{40}{20}$ donnerait un doublement parce qu’il utilise une échelle dont le zéro ne correspond pas au zéro absolu.
:::

:::esempio{titolo="Conversions entre les échelles"}
La température du corps humain, $37\,{}^\circ\mathrm C$, correspond à $T=37+273.15=310.15\,\mathrm K$. L’azote liquide se fait bouillir à $77\,\mathrm K$, c’est-à-dire à $t=77-273.15=-196.15\,{}^\circ\mathrm C$. Le zéro absolu, $T=0\,\mathrm K$, correspond à $-273.15\,{}^\circ\mathrm C$.
:::

## Dilatation thermique

:::teorema{#dilatazione titolo="Dilatations linéaire et volumique"}
Soit $L_0$ soit la longueur initiale d’une tige non contrainte et que $\Delta T$ soit la variation de température, uniforme le long de la tige. Le **coefficient d’expansion linéaire** $\alpha$, mesuré en $\mathrm{K^{-1}}$, est le changement fractionnel de longueur par kelvin. Si $\alpha$ est approximativement constant sur l’intervalle de température et $|\alpha\Delta T|$ est faible par rapport à $1$, les approximations sont
$$
\Delta L=\alpha L_0\Delta T,
\qquad L=L_0(1+\alpha\Delta T).
$$
Pour $\alpha>0$, le signe de $\Delta L$ est le même que celui de $\Delta T$. Le modèle décrit une tige libre à allonger ou à raccourcir. Si ses extrémités sont fixées, la contrainte empêche l’expansion libre et peut produire des contraintes dans la tige.

Pour une variation de volume, $\Delta V=\beta V_0\Delta T$, où $\beta$ est le coefficient d’expansion volumétrique. Dans un solide isotrope, les trois dimensions changent d’un même facteur. Un cube de longueur du côté $L_0$ va donc du volume $L_0^3$ au volume $L_0^3(1+\alpha\Delta T)^3$. L’élargissement du cube donne
$$
\frac{\Delta V}{V_0}
=3\alpha\Delta T+3(\alpha\Delta T)^2+(\alpha\Delta T)^3
\simeq3\alpha\Delta T.
$$
Les deux derniers termes sont négligeables dans le modèle linéaire, donc $\beta\simeq3\alpha$. Un liquide a son propre coefficient d’expansion volumétrique. Entre $0$ et $4\,{}^\circ\mathrm C$, le volume d’eau diminue à mesure que sa température augmente.
:::

:::esempio{titolo="Dilatation et pente de la courbe"}
Une tige en acier $2.0\,\mathrm m$ a $\alpha=1.2\cdot10^{-5}\,\mathrm{K^{-1}}$. Lorsque la température augmente de $50\,\mathrm K$, la tige s’allonge par
$$
\Delta L=(1.2\cdot10^{-5})\cdot2.0\cdot50\,\mathrm m
=1.2\cdot10^{-3}\,\mathrm m
=1.2\,\mathrm{mm}.
$$
La pente $\alpha L_0$ de la droite donne l’augmentation de la longueur par kelvin. Une tige du même matériau deux fois plus longue donnerait deux fois la pente.

::grafico{f="0.024*x" punti="50,1.2,pieno" xmin=-7 xmax=63 ymin=-0.2 ymax=2 nomi="ΔT,ΔL (mm)" titolo="Pour cette tige, la pente est de 0,024 mm par kelvin"}
:::

:::esempio{titolo="Joints de dilatation d’un rail"}
Un rail en acier $12\,\mathrm m$ long va de $-5\,{}^\circ\mathrm C$ à $35\,{}^\circ\mathrm C$, donc $\Delta T=40\,\mathrm K$. Avec $\alpha=1.2\cdot10^{-5}\,\mathrm{K^{-1}}$,
$$
\Delta L=(1.2\cdot10^{-5})\cdot12\cdot40\,\mathrm m=5.76\cdot10^{-3}\,\mathrm m.
$$
L’écart entre deux rails consécutifs doit donc être d’au moins $5.76\,\mathrm{mm}$ de sorte que les extrémités ne touchent pas pendant le chauffage.
:::

:::osservazione
Une cavité dans une plaque s’étend comme si elle était faite du même matériau que la plaque. Pour un trou circulaire de diamètre $d_0=20.0\,\mathrm{mm}$ dans une plaque en aluminium, avec $\alpha=2.4\cdot10^{-5}\,\mathrm{K^{-1}}$, chauffé par $100\,\mathrm K$, le diamètre augmente de
$$
\Delta d=(2.4\cdot10^{-5})\cdot20.0\cdot100\,\mathrm{mm}=0.048\,\mathrm{mm}.
$$
Chaque segment tiré sur la plaque, y compris le diamètre du trou, change du même facteur $\alpha\Delta T$, de sorte que le trou s’élargit avec la plaque.
:::

:::attenzione
Le changement relatif de volume est trois fois plus long que le changement relatif de longueur. Avec $\alpha\Delta T=4.8\cdot10^{-4}$, la longueur d’une tige augmente en proportion $4.8\cdot10^{-4}$, alors qu’un bloc du même matériau avec le volume $1000\,\mathrm{cm^3}$ augmente en proportion $3\cdot4.8\cdot10^{-4}=1.44\cdot10^{-3}$, c’est-à-dire de $1.44\,\mathrm{cm^3}$. Utiliser $\alpha$ à la place de $\beta=3\alpha$ donnerait $0.48\,\mathrm{cm^3}$, un tiers de la valeur correcte.
:::

## Chaleur et capacité thermique

:::definizione{#calorimetria titolo="Capacité thermique massique et capacité thermique"}
La **chaleur** est l’énergie transférée en raison d’une différence de température, et elle est mesurée en joules. La chaleur absorbée par un corps est positive, et la chaleur libérée par lui est négative. L’énergie interne, contrairement à la chaleur, est une propriété de l’état du corps.

Pour une matière de masse $m$ qui reste dans la même phase, avec une capacité thermique spécifique à peu près constante $c$ et dans les conditions pour lesquelles cette valeur de $c$ s’applique,
$$
Q=mc(T_f-T_i),\qquad C=mc.
$$
La **Capacité thermique spécifique** $c$ est l’énergie nécessaire pour augmenter la température d’un kilogramme de la substance par un kelvin dans ces conditions. La **Capacité thermique** $C$ fait référence à l’ensemble du corps. Les unités correspondantes sont $\mathrm{J/(kg\,K)}$ et $\mathrm{J/K}$. Pour des quantités égales de chaleur absorbées, $\Delta T=\dfrac QC$ montre que le corps avec une capacité de chaleur inférieure se réchauffe d’une plus grande quantité.
:::

:::esempio{titolo="Énergie absorbée et temps de chauffage"}
Un échantillon d’eau $0.50\,\mathrm{kg}$ est chauffé par $10\,\mathrm K$, avec $c=4180\,\mathrm{J/(kg\,K)}$. Il nécessite $Q=0.50\cdot4180\cdot10\,\mathrm J=20\,900\,\mathrm J$. Si l’eau reçoit de l’énergie à un débit constant de $1000\,\mathrm{J/s}$, le temps nécessaire est
$$
\Delta t=\frac QP=\frac{20\,900}{1000}\,\mathrm s=20.9\,\mathrm s.
$$
La puissance utilisée est la puissance fournie à l’eau.
:::

:::teorema{#equilibrio-calorimetrico titolo="Bilan calorimétrique"}
Soient $C_h$ et $C_c$ soient les capacités thermiques de deux corps, et que $t_h>t_c$ soit leur température initiale. Si le système est isolé, les échanges sont limités à la chaleur, et ni l’un ni l’autre ne change la phase, l’énergie libérée par le corps plus chaud est absorbée par le corps plus frais. À leur température finale commune $t_f$,
$$
C_h(t_f-t_h)+C_c(t_f-t_c)=0.
$$
Collecte des termes en $t_f$ donne
$$
t_f=\frac{C_ht_h+C_ct_c}{C_h+C_c}.
$$
Il s’agit d’une moyenne pondérée avec des poids positifs, donc $t_c<t_f<t_h$.

Si le réservoir a une capacité calorifique appréciable $C_r$ et est initialement à $t_r$, ajouter $C_r(t_f-t_r)$ au bilan. La température finale se déplace vers $t_r$ par rapport à la valeur calculée sans le conteneur, car la moyenne pondérée inclut désormais le poids $C_r$.
:::

:::esempio{titolo="Même énergie, différentes substances"}
Une quantité de $10\,\mathrm{kJ}$ est fournie à $1.0\,\mathrm{kg}$ d’eau et à $1.0\,\mathrm{kg}$ de cuivre, avec $c_{\mathrm{cuivre}}=385\,\mathrm{J/(kg\,K)}$. Depuis $\Delta T=\dfrac{Q}{mc}$,
$$
\Delta T_{\mathrm{eau}}=\frac{10\,000}{1.0\cdot4180}\,\mathrm K\simeq2.4\,\mathrm K,
\qquad
\Delta T_{\mathrm{cuivre}}=\frac{10\,000}{1.0\cdot385}\,\mathrm K\simeq26.0\,\mathrm K.
$$
Pour une masse égale et une énergie égale absorbée, la hausse de la température du cuivre est environ onze fois plus élevée que celle de l’eau, car sa capacité thermique spécifique est environ onze fois plus faible.
:::

:::attenzione
La température finale d’un mélange n’est égale à la moyenne arithmétique des températures initiales que si les deux capacités de chaleur sont égales. Si $0.20\,\mathrm{kg}$ d’eau à $60\,{}^\circ\mathrm C$ est mélangé avec $0.30\,\mathrm{kg}$ à $20\,{}^\circ\mathrm C$, la capacité thermique spécifique est la même et annule. Le solde donne $t_f=\dfrac{0.20\cdot60+0.30\cdot20}{0.20+0.30}\,{}^\circ\mathrm C=36\,{}^\circ\mathrm C$, alors que la moyenne arithmétique donnerait $40\,{}^\circ\mathrm C$. La masse froide est plus grande et pèse plus dans la moyenne.
:::

:::esempio{titolo="Température finale en fonction de la masse du corps froid"}
$0.20\,\mathrm{kg}$ d’eau à $60\,{}^\circ\mathrm C$ est versé dans une masse $x$ d’eau à $20\,{}^\circ\mathrm C$, avec $x$ exprimé en kilogrammes. Le bilan calorimétrique donne
$$
t_f(x)=\frac{0.20\cdot60+20\,x}{0.20+x}\,{}^\circ\mathrm C.
$$
Pour $x=1.0$ le résultat est $\dfrac{32}{1.2}\,{}^\circ\mathrm C\simeq26.7\,{}^\circ\mathrm C$. Avec l’augmentation de $x$, la température finale diminue et s’approche de $20\,{}^\circ\mathrm C$ sans l’atteindre, car la masse froide devient beaucoup plus grande que la masse chaude. Comme $x$ tend vers zéro, il tend vers $60\,{}^\circ\mathrm C$.

::grafico{f="(12+20*x)/(0.2+x)" punti="0.3,36,pieno,36 °C" xmin=0 xmax=2 ymin=10 ymax=60 nomi="x,t" titolo="Température finale $t_f$ en degrés Celsius en fonction de la masse $x$ en kilogrammes d’eau à $20\,{}^\circ\mathrm C$"}
:::

## Changements d’état

:::definizione{#calore-latente titolo="Chaleur latente et courbes de chauffage"}
À la pression d’équilibre, une substance pure fond à une température fixe. Alors que le solide et le liquide coexistent, l’énergie absorbée transforme une partie du solide en liquide. La **chaleur latente spécifique de fusion** $\ell_f$ est l’énergie par unité de masse transformée, donc $Q=m_{\mathrm{fondu}}\ell_f$. Lorsque la même masse gèle, la norme de la chaleur libérée est la même. La relation s’applique pendant la phase de changement. Intervalles dans lesquels une seule phase de réchauffement est calculée séparément en utilisant $Q=mc\Delta T$.

Pour transformer $0.10\,\mathrm{kg}$ de glace à $0\,{}^\circ\mathrm C$ en eau à $20\,{}^\circ\mathrm C$ nécessite
$$
\begin{aligned}
Q_{\mathrm{fus}}&=0.10\cdot334\,000\,\mathrm J=33\,400\,\mathrm J,\\
Q_{\mathrm{liq}}&=0.10\cdot4180\cdot20\,\mathrm J=8360\,\mathrm J,\\
Q&=41\,760\,\mathrm J.
\end{aligned}
$$
La chaleur latente se produit également pendant l’ébullition et la condensation. L’évaporation de la surface peut, par contre, se produire sous la température d’ébullition.
:::

:::esempio{titolo="Chauffage de la glace, fusion et réchauffement de l’eau"}
Pour $1\,\mathrm{kg}$ de glace initialement à $-20\,{}^\circ\mathrm C$, avec $c_s=2100\,\mathrm{J/(kg\,K)}$, la glace atteint $0\,{}^\circ\mathrm C$ après avoir reçu $42\,\mathrm{kJ}$. La fonte de toute la glace prend un autre $334\,\mathrm{kJ}$, donc le segment horizontal se termine lorsque la chaleur totale atteint $376\,\mathrm{kJ}$. Après fusion, la pente est $\dfrac{1}{mc}$, où $c=4180\,\mathrm{J/(kg\,K)}$. Reaching $20\,{}^\circ\mathrm C$ prend un autre $83.6\,\mathrm{kJ}$.

::grafico{linee="0,-20 42,0 376,0 459.6,20" punti="42,0,pieno,42 kJ;376,0,pieno,376 kJ" xmin=0 xmax=500 ymin=-25 ymax=25 nomi="Q,t (°C)" titolo="La fusion se produit entre 42 kJ et 376 kJ à 0 °C"}
:::

:::esempio{titolo="Fusion partielle dans un contenant isolé"}
Mélanger $0.20\,\mathrm{kg}$ de glace à $0\,{}^\circ\mathrm C$ avec $0.30\,\mathrm{kg}$ d’eau à $40\,{}^\circ\mathrm C$. Le réservoir est isolé et sa capacité thermique est négligeable. Avant d’écrire le bilan, comparez la chaleur que l’eau peut libérer en refroidissant à $0\,{}^\circ\mathrm C$ avec la chaleur nécessaire pour fondre toute la glace :
$$
Q_{\mathrm{disp}}=0.30\cdot4180\cdot40\,\mathrm J=50\,160\,\mathrm J,
\quad
Q_{\mathrm{fus}}=0.20\cdot334\,000\,\mathrm J=66\,800\,\mathrm J.
$$
Comme $Q_{\mathrm{disp}}<Q_{\mathrm{fus}}$, les deux phases restent à l’équilibre de $0\,{}^\circ\mathrm C$. La masse de glace qui fond est $\dfrac{Q_{\mathrm{disp}}}{\ell_f}\simeq0.150\,\mathrm{kg}$, donc environ $0.050\,\mathrm{kg}$ de glace reste.
:::

:::attenzione
Pendant la fusion, la température reste constante, de sorte que la formule $Q=mc\Delta T$ avec $\Delta T=0$ donne zéro chaleur. La chaleur absorbée par la glace de fusion est plutôt $m\ell_f$, qui pour $0.10\,\mathrm{kg}$ est $33\,400\,\mathrm J$, et elle sert à changer la phase de la substance.
:::

:::esempio{titolo="Vaporisation de l’eau"}
La chaleur latente spécifique de la vaporisation de l’eau à la pression atmosphérique standard est $\ell_v=2.26\cdot10^{6}\,\mathrm{J/kg}$. Pour transformer $0.10\,\mathrm{kg}$ de l’eau déjà à $100\,{}^\circ\mathrm C$ en vapeur nécessite
$$
Q_{\mathrm{vap}}=0.10\cdot2.26\cdot10^6\,\mathrm J=2.26\cdot10^5\,\mathrm J,
$$
alors que le réchauffement de la même masse de $0$ à $100\,{}^\circ\mathrm C$ nécessite $0.10\cdot4180\cdot100\,\mathrm J=4.18\cdot10^4\,\mathrm J$. La vaporisation nécessite donc environ $5.4$ fois l’énergie du chauffage. En condensation, la vapeur libère la même énergie.
:::

:::richiamo{titolo="Chaleur latente de fusion et capacité thermique massique"}
Une masse $m_{\mathrm{fondu}}$ d’une substance pure qui fond à température constante absorbe la chaleur $Q=m_{\mathrm{fondu}}\ell_f$. Une masse $m$ qui reste dans la même phase et change la température par $\Delta T$ échange la chaleur $Q=mc\Delta T$.
:::

::::teorema{#equilibrio-con-ghiaccio titolo="Équilibre entre l’eau et la glace"}
Dans un contenant isolé à capacité calorifique négligeable, à pression atmosphérique normale, une masse d’eau $m_a$ à $t_a>0\,{}^\circ\mathrm C$ est mélangée avec une masse de glace $m_g$ à $0\,{}^\circ\mathrm C$. Soit $c$ soit la capacité thermique spécifique de l’eau, $Q_{\mathrm{disp}}=m_ac\,t_a$ la chaleur que l’eau libère dans le refroidissement à $0\,{}^\circ\mathrm C$, et $Q_{\mathrm{fus}}=m_g\ell_f$ la chaleur nécessaire pour fondre toute la glace. Alors
$$
\begin{cases}
Q_{\mathrm{disp}}\le Q_{\mathrm{fus}}\ \Rightarrow\ t_f=0\,{}^\circ\mathrm C\ \text{et}\ m_{\mathrm{fondu}}=\dfrac{Q_{\mathrm{disp}}}{\ell_f},\\[10pt]
Q_{\mathrm{disp}}>Q_{\mathrm{fus}}\ \Rightarrow\ t_f=\dfrac{m_ac\,t_a-m_g\ell_f}{(m_a+m_g)\,c}.
\end{cases}
$$
La comparaison entre $Q_{\mathrm{disp}}$ et $Q_{\mathrm{fus}}$ établit lequel des deux cas se produit avant la rédaction du solde.

:::dimostrazione
Si $Q_{\mathrm{disp}}\le Q_{\mathrm{fus}}$, le refroidissement de l’eau à $0\,{}^\circ\mathrm C$ ne libère pas assez d’énergie pour faire fondre toute la glace. L’eau et la glace peuvent coexister en équilibre seulement à $0\,{}^\circ\mathrm C$, donc $t_f=0\,{}^\circ\mathrm C$. Toute la chaleur libérée sert à fondre une partie de la glace, donc $m_{\mathrm{fondu}}\ell_f=Q_{\mathrm{disp}}$ et $m_{\mathrm{fondu}}$ suivent.

Si $Q_{\mathrm{disp}}>Q_{\mathrm{fus}}$, la glace fond complètement et l’énergie résiduelle réchauffe l’eau. Lorsque l’équilibre est atteint, toute l’eau est liquide à la température $t_f>0\,{}^\circ\mathrm C$. L’eau initiale libère $m_ac(t_a-t_f)$. La glace absorbe $m_g\ell_f$ pour fondre, puis $m_gc\,t_f$ pour amener l’eau résultante de $0\,{}^\circ\mathrm C$ à $t_f$. Comme le réservoir est isolé, la chaleur libérée équivaut à la chaleur absorbée :
$$
\begin{aligned}
m_ac(t_a-t_f)&=m_g\ell_f+m_gc\,t_f\\[6pt]
m_ac\,t_a-m_g\ell_f&=(m_a+m_g)\,c\,t_f\\[6pt]
t_f&=\frac{m_ac\,t_a-m_g\ell_f}{(m_a+m_g)\,c}.
\end{aligned}
$$
Le numérateur est $Q_{\mathrm{disp}}-Q_{\mathrm{fus}}$ et est positif par hypothèse, donc $t_f>0\,{}^\circ\mathrm C$, selon les besoins.
:::
::::

:::esempio{titolo="Eau chaude versée sur une petite quantité de glace"}
$0.50\,\mathrm{kg}$ d’eau à $40\,{}^\circ\mathrm C$ est versé sur $0.10\,\mathrm{kg}$ de glace à $0\,{}^\circ\mathrm C$. Les chaleurs sont $Q_{\mathrm{disp}}=0.50\cdot4180\cdot40\,\mathrm J=83\,600\,\mathrm J$ et $Q_{\mathrm{fus}}=0.10\cdot334\,000\,\mathrm J=33\,400\,\mathrm J$. Comme $Q_{\mathrm{disp}}>Q_{\mathrm{fus}}$, la glace fond complètement et
$$
t_f=\frac{83\,600-33\,400}{(0.50+0.10)\cdot4180}\,{}^\circ\mathrm C=\frac{50\,200}{2508}\,{}^\circ\mathrm C\simeq20.0\,{}^\circ\mathrm C.
$$
Avec $0.20\,\mathrm{kg}$ de glace, la température finale en fonction de la masse $x$ d’eau à $40\,{}^\circ\mathrm C$ est nulle tant que l’eau ne suffit pas à fondre la glace, c’est-à-dire pour $x\le\dfrac{66\,800}{167\,200}\,\mathrm{kg}\simeq0.40\,\mathrm{kg}$. Pour les plus grands $x$, il pousse selon la deuxième formule du théorème.

::grafico{f="max(0,(167200*x-66800)/(4180*(x+0.2)))" punti="0.4,0,pieno,seuil" xmin=0 xmax=2 ymin=-4 ymax=36 nomi="x,t" titolo="Température finale $t_f$ en degrés Celsius, avec $0.20\,\mathrm{kg}$ de glace et une masse $x$ d’eau à $40\,{}^\circ\mathrm C$"}
:::

## Transfert de chaleur

:::teorema{#trasmissione titolo="Conduction, convection et rayonnement"}
Dans **conductibilité**, l’énergie traverse la matière sans mouvement de matière en vrac. Soit $\kappa$ soit la conductivité thermique d’une paroi plane uniforme de la zone $A$ et de l’épaisseur $d$. En état d’équilibre, si les températures des deux faces sont $T_h>T_c$, le taux de transfert de chaleur du côté chaud vers le côté frais est de
$$
P=\kappa A\frac{T_h-T_c}{d}.
$$
L’état stable implique que le mur ne stocke pas d’énergie. Si deux couches sont en contact parfait et que les pertes latérales sont négligeables, le taux de transfert de chaleur par la première équivaut au taux par la seconde. Pour chaque couche $\Delta T_i=P\dfrac{d_i}{\kappa_i A}$. Ajouter les chutes de température donne
$$
P=\frac{T_h-T_c}{\dfrac{d_1}{\kappa_1 A}+\dfrac{d_2}{\kappa_2 A}}.
$$
Le terme $\dfrac d{\kappa A}$ est la résistance thermique d’une couche, mesurée en $\mathrm{K/W}$. Deux couches identiques ont deux fois la résistance thermique d’une seule couche, donc elles transfèrent la moitié de la puissance pour les mêmes températures extérieures.

Dans **convection**, le mouvement d’un fluide transporte de l’énergie. Dans **rayonnement**, l’énergie se déplace comme rayonnement électromagnétique, y compris par un vide. Pour une surface grise de la zone $A$ et de l’émissivité $\varepsilon$, entourée d’un grand environnement isotherme à $T_a$, la puissance extérieure nette est
$$
P_{\mathrm{net}}=\varepsilon\sigma A(T^4-T_a^4),
\qquad
\sigma=5.67\cdot10^{-8}\,\mathrm{W/(m^2\,K^4)}.
$$
Les températures sont absolues. Si la surface est plus froide que l’environnement, alors $P_{\mathrm{net}}<0$, donc plus d’énergie entre par radiation que les feuilles.
:::

:::esempio{titolo="Mur avec couche isolante"}
Un mur en briques de la surface $10\,\mathrm{m^2}$, épaisseur $0.25\,\mathrm m$, et la conductivité $0.80\,\mathrm{W/(m\,K)}$ sépare une pièce à $20\,{}^\circ\mathrm C$ de l’extérieur à $0\,{}^\circ\mathrm C$. Sa résistance thermique est $R_1=\dfrac{0.25}{0.80\cdot10}\,\mathrm{K/W}=0.03125\,\mathrm{K/W}$, donc $P=\dfrac{20}{0.03125}\,\mathrm W=640\,\mathrm W$. Une couche isolante d’épaisseur $0.060\,\mathrm m$ et de conductivité $0.040\,\mathrm{W/(m\,K)}$ est ajoutée, avec $R_2=\dfrac{0.060}{0.040\cdot10}\,\mathrm{K/W}=0.15\,\mathrm{K/W}$. Tout de suite
$$
P=\frac{20}{0.03125+0.15}\,\mathrm W\simeq110\,\mathrm W.
$$
La puissance est réduite à environ un sixième. La chute de température à travers les briques est de $PR_1\simeq3.4\,\mathrm K$, donc l’interface est à environ $16.6\,{}^\circ\mathrm C$ et presque toute la différence de température se trouve dans la couche avec la plus grande résistance.

::grafico{linee="0,20 25,16.55 31,0" punti="25,16.55,pieno,interface" xmin=-4 xmax=36 ymin=-3 ymax=27 nomi="x,t" titolo="Température $t$ en degrés Celsius dans la paroi à deux couches : briques de $0$ à $25\,\mathrm{cm}$, isolant de $25$ à $31\,\mathrm{cm}$"}
:::

:::richiamo{titolo="Conduction dans une paroi plane"}
À l’état stable, à travers une paroi plane uniforme de la surface $A$, l’épaisseur $d$ et la conductivité $\kappa$, avec des faces à des températures $T_h>T_c$, le taux de transfert de chaleur est $P=\kappa A\dfrac{T_h-T_c}{d}=\dfrac{T_h-T_c}{R}$, avec $R=\dfrac{d}{\kappa A}$.
:::

::::teorema{#resistenze-parallelo titolo="Parois côte à côte et addition des puissances thermiques"}
Une paroi est constituée de deux parties côte à côte, avec des résistances thermiques $R_1$ et $R_2$, qui ont les mêmes températures $T_h$ et $T_c$ sur les faces extérieures. En état d’équilibre et sans échange de chaleur entre les deux parties, la puissance totale est
$$
P=(T_h-T_c)\left(\frac{1}{R_1}+\frac{1}{R_2}\right),
$$
c’est-à-dire que le mur a une résistance équivalente $R_{\mathrm{eq}}$ avec $\dfrac{1}{R_{\mathrm{eq}}}=\dfrac{1}{R_1}+\dfrac{1}{R_2}$. La résistance équivalente est plus petite que la plus petite de $R_1$ et $R_2$.

:::dimostrazione
Les deux parties ont les mêmes températures sur les faces extérieures, donc la même différence $\Delta T=T_h-T_c$. Pour la conduction dans chaque partie, $P_1=\dfrac{\Delta T}{R_1}$ et $P_2=\dfrac{\Delta T}{R_2}$. Comme il n’y a pas d’échange latéral, la puissance totale est la somme des deux :
$$
P=P_1+P_2=\Delta T\left(\frac{1}{R_1}+\frac{1}{R_2}\right).
$$
Pour un seul mur équivalent, la même puissance est $P=\dfrac{\Delta T}{R_{\mathrm{eq}}}$. La comparaison des deux résultats donne $\dfrac{1}{R_{\mathrm{eq}}}=\dfrac{1}{R_1}+\dfrac{1}{R_2}$. Comme $\dfrac{1}{R_{\mathrm{eq}}}>\dfrac{1}{R_1}$ et $\dfrac{1}{R_{\mathrm{eq}}}>\dfrac{1}{R_2}$, il s’ensuit que $R_{\mathrm{eq}}<R_1$ et $R_{\mathrm{eq}}<R_2$.
:::
::::

:::esempio{titolo="Mur avec une porte"}
Un mur de la surface totale $10\,\mathrm{m^2}$ se compose d’une partie brique de la surface $8\,\mathrm{m^2}$, épaisseur $0.25\,\mathrm m$ et $\kappa=0.80\,\mathrm{W/(m\,K)}$, et d’une porte en bois de la surface $2\,\mathrm{m^2}$, épaisseur $0.040\,\mathrm m$ et $\kappa=0.15\,\mathrm{W/(m\,K)}$. La différence de température entre les faces est de $20\,\mathrm K$. Les résistances sont $R_p=\dfrac{0.25}{0.80\cdot8}\,\mathrm{K/W}\simeq0.0391\,\mathrm{K/W}$ et $R_d=\dfrac{0.040}{0.15\cdot2}\,\mathrm{K/W}\simeq0.133\,\mathrm{K/W}$. Les puissances sont $P_p=\dfrac{20}{R_p}=512\,\mathrm W$ et $P_d=\dfrac{20}{R_d}=150\,\mathrm W$, donc
$$
P=512\,\mathrm W+150\,\mathrm W=662\,\mathrm W.
$$
La porte occupe $20\%$ de la zone et transmet environ $23\%$ de la puissance totale.
:::

:::esempio{titolo="Puissance irradiée par la peau"}
La surface de peau d’une personne, de la zone $1.5\,\mathrm{m^2}$ et avec $\varepsilon=0.95$, est à $34\,{}^\circ\mathrm C$, c’est-à-dire $307.15\,\mathrm K$, dans une pièce à $20\,{}^\circ\mathrm C$, c’est-à-dire $293.15\,\mathrm K$. La puissance extérieure nette est
$$
P_{\mathrm{net}}=0.95\cdot5.67\cdot10^{-8}\cdot1.5\cdot\left(307.15^4-293.15^4\right)\,\mathrm W\simeq122\,\mathrm W.
$$
Le signe positif indique que la personne émet plus d’énergie qu’elle absorbe des murs.
:::

:::attenzione
Dans la formule de rayonnement, les températures sont absolues. Pour $30\,{}^\circ\mathrm C$ et $10\,{}^\circ\mathrm C$, le terme $T^4-T_a^4$ est égal à $303.15^4-283.15^4\simeq2.0\cdot10^9\,\mathrm K^4$, alors qu’avec les valeurs en degrés Celsius on trouve $30^4-10^4=8\cdot10^5\,\mathrm K^4$, environ $2500$ fois plus petit.
:::

## État d’un gaz parfait

:::teorema{#gas-ideale titolo="Équation d’état du gaz parfait"}
Un **gaz parfait** est un modèle dans lequel les particules ont un volume négligeable et se déplacent sans interagir entre collisions élastiques. Le modèle est proche de plusieurs gaz dilués loin de la condensation. En équilibre,
$$
pV=nRT,
\qquad R=8.314\,\mathrm{J/(mol\,K)}.
$$
Ici $p$ est la pression absolue, $V$ est le volume, $n$ est la quantité de substance dans les moles, et $T$ est la température absolue. Si la masse est $m$ et la masse molaire est $M$, alors $n=\dfrac mM$, avec des unités de masse cohérentes. Avec $R$ exprimé dans les unités données, pascals, mètres cubes, et kelvin sont utilisés.

Si les deux états contiennent la même quantité de gaz, $nR$ est constant et
$$
\frac{p_1V_1}{T_1}=\frac{p_2V_2}{T_2}.
$$
À température constante, $pV$ est constant, donc la réduction de moitié du volume double la pression. À pression constante, $V$ est proportionnel à $T$. Au volume constant, $p$ est proportionnel à $T$. Ces proportions se rapportent à une quantité fixe de gaz. Si un contenant est ouvert et que la quantité de substance change, appliquer $pV=nRT$ en utilisant la valeur de $n$ dans chaque état.
:::

:::esempio{titolo="De la pression manométrique à la pression absolue"}
Un manomètre lit $50\,\mathrm{kPa}$ dans un contenant où la pression atmosphérique est $100\,\mathrm{kPa}$. La lecture de la jauge est $p_{\mathrm{man}}=p-p_{\mathrm{atm}}$, donc l’équation d’état utilise $p=150\,\mathrm{kPa}$. Si le volume du gaz scellé double à température constante, sa pression absolue tombe à $75\,\mathrm{kPa}$. Dans le même environnement, la nouvelle pression manométrique est donc $-25\,\mathrm{kPa}$. Le signe négatif signifie que la pression intérieure est inférieure à la pression atmosphérique.
:::

:::esempio{titolo="Comparaison des états le long d’une isotherme"}
À température et quantité constantes de substance, considérer un état avec $p=200\,\mathrm{kPa}$ et $V=6\,\mathrm L$. Puis $pV=1200\,\mathrm{kPa\,L}=1200\,\mathrm J$. À $12\,\mathrm L$, la pression est de $100\,\mathrm{kPa}$. Les deux points du graphique se trouvent sur la même branche d’une hyperbole. La norme de sa pente diminue avec l’augmentation de $V$, de sorte que les augmentations égales du volume produisent des diminutions de pression progressivement plus faibles.

::grafico{f="1200/x" punti="6,200,pieno,A;12,100,pieno,B" xmin=4 xmax=16 ymin=0 ymax=320 nomi="V,p (kPa)" titolo="Le long de l’isotherme, le produit pV est de 1200 kPa L"}
:::

:::esempio{titolo="Moles et masse d’oxygène"}
Une masse $8.0\,\mathrm g$ d’oxygène moléculaire $\mathrm O_2$, avec une masse molaire $M=32\,\mathrm{g/mol}$, contient $n=\dfrac mM=\dfrac{8.0}{32}\,\mathrm{mol}=0.25\,\mathrm{mol}$. Dans un volume de $10\,\mathrm L=0.010\,\mathrm{m^3}$ à $300\,\mathrm K$, la pression absolue est de
$$
p=\frac{nRT}{V}=\frac{0.25\cdot8.314\cdot300}{0.010}\,\mathrm{Pa}\simeq6.24\cdot10^4\,\mathrm{Pa}.
$$
:::

::::teorema{#leggi-dei-gas titolo="Isothermes, isobares et isochores du gaz parfait"}
Pour une quantité fixe de $n$ de gaz parfait en équilibre, avec $T$ en kelvin :
- si $T$ est constant, $pV$ est constant (isotherme) ;
- si $p$ est constant, $\dfrac VT$ est constant (isobar) ;
- si $V$ est constant, $\dfrac pT$ est constant (isochore).

Dans le plan $p$-$V$, l’isotherme est la branche hyperbole $p=\dfrac{nRT}{V}$ et la tangente à l’un de ses points a la pente $-\dfrac pV$.

:::dimostrazione
L’équation de l’état $pV=nRT$ est maintenue avec $n$ fixe, de sorte que le produit $nR$ est constant dans tous les processus considérés. À la constante $T$ le côté droit $nRT$ est constant, donc $pV$ est aussi. À la constante $p$, diviser par $pT$ donne $\dfrac VT=\dfrac{nR}{p}$, qui est constante. À la constante $V$, diviser par $VT$ donne $\dfrac pT=\dfrac{nR}{V}$, qui est constante.

Sur l’isotherme $p(V)=\dfrac{C}{V}$, avec la constante $C=nRT$. La dérivée est
$$
\frac{dp}{dV}=-\frac{C}{V^2}=-\frac{1}{V}\cdot\frac{C}{V}=-\frac{p}{V},
$$
qui est la pente de la tangente.
:::
::::

:::esempio{titolo="Pression à volume constant et zéro absolu"}
Un gaz parfait dans un réservoir rigide a une pression $100\,\mathrm{kPa}$ à $0\,{}^\circ\mathrm C$, c’est-à-dire $273.15\,\mathrm K$. Comme $\dfrac pT$ est constant, à $t$ degrés Celsius la pression est
$$
p(t)=100\cdot\frac{t+273.15}{273.15}\,\mathrm{kPa}.
$$
À $20\,{}^\circ\mathrm C$, il est égal à $107.3\,\mathrm{kPa}$ et à $40\,{}^\circ\mathrm C$, il est égal à $114.6\,\mathrm{kPa}$. La droite disparaît à $t=-273.15\,{}^\circ\mathrm C$, c’est-à-dire à $T=0\,\mathrm K$. Il s’agit d’une extrapolation du modèle : les gaz réels se condensent avant d’atteindre cette température.

::grafico{f="100*(1+x/273.15)" punti="-273.15,0,pieno,zéro absolu;20,107.3,pieno;40,114.6,pieno" xmin=-320 xmax=80 ymin=-15 ymax=135 nomi="t,p" titolo="Pression d’un gaz parfait à volume constant en fonction de la température en degrés Celsius"}
:::

:::attenzione
Avec $R=8.314\,\mathrm{J/(mol\,K)}$, le volume doit être exprimé en mètres cubes. Pour $1\,\mathrm{mol}$ à $300\,\mathrm K$ dans $25\,\mathrm L$, la valeur correcte est $V=0.025\,\mathrm{m^3}$, ce qui donne $p\simeq9.98\cdot10^4\,\mathrm{Pa}$. L’écriture de $V=25$ donnerait $p\simeq99.8\,\mathrm{Pa}$, mille fois plus petit.
:::

## Le modèle microscopique

:::definizione{#modello-cinetico titolo="Agitation thermique et énergie interne"}
Les particules de gaz entrent en collision avec les parois et changent leur élan. Les impulsions répétées produisent une force moyenne sur la paroi, ce qui donne lieu à une pression. Dans le modèle classique, la température à l’équilibre détermine l’énergie cinétique de translation moyenne par particule :
$$
\langle K_{\mathrm{transl}}\rangle=\frac32 k_BT,
\qquad k_B=1.381\cdot10^{-23}\,\mathrm{J/K}.
$$
Les particules à des vitesses différentes contribuent à la même moyenne. Pour une particule de masse $m_0$, $\langle K_{\mathrm{transl}}\rangle=\frac12 m_0\langle v^2\rangle$. Deux gaz à la même température ont donc la même énergie de conversion moyenne par particule. Les particules plus légères ont une vitesse carré moyenne racine plus élevée, selon $v_{\mathrm{rms}}=\sqrt{\dfrac{3k_BT}{m_0}}$.

Pour un gaz parfait monatomique, l’énergie interne est la somme des énergies translationnelles. Comme le nombre de particules est $N=nN_A$ et $N_Ak_B=R$, il s’ensuit que
$$
U=N\langle K_{\mathrm{transl}}\rangle=\frac32nRT,
\qquad
\Delta U=\frac32nR(T_f-T_i).
$$
À $300\,\mathrm K$, une mole a $U\simeq3741\,\mathrm J$ par rapport à la référence dans ce modèle. Si un gaz parfait monatomique change de volume mais retourne à la même température et conserve le même nombre de moles, son changement d’énergie interne est nul. Dans les molécules polyatomiques, les rotations et les vibrations peuvent également contribuer à l’énergie interne, de sorte que la valeur $\dfrac32 R$ de la capacité thermique molaire à volume constant s’applique au modèle monatomique classique.
:::

:::richiamo{titolo="Théorème de la quantité de mouvement"}
Si une force moyenne $F$ agit sur une masse de points le long d’une direction pour un intervalle de temps $\Delta t$, le changement de la composante de la quantité de mouvement le long de cette direction est $\Delta p=F\Delta t$. Cette relation s’applique également à la force moyenne exercée par un ensemble de particules sur une paroi, avec le signe opposé.
:::

::::teorema{#pressione-cinetica titolo="Pression et énergie cinétique de translation"}
Un contenant de volume $V$ contient $N$ des particules identiques de masse $m_0$ qui entrent en collision élastique avec les parois et n’interagissent pas entre elles. Aucune direction n’est privilégiée, c’est-à-dire $\langle v_x^2\rangle=\langle v_y^2\rangle=\langle v_z^2\rangle$. Alors
$$
p=\frac13\,\frac NV\,m_0\langle v^2\rangle,
\qquad
pV=\frac23\,N\langle K_{\mathrm{transl}}\rangle.
$$
La comparaison avec $pV=nRT=Nk_BT$ donne $\langle K_{\mathrm{transl}}\rangle=\dfrac32k_BT$, c’est-à-dire la relation entre la température et l’énergie cinétique moyenne utilisée dans la définition du mouvement thermique.

:::dimostrazione
Considérer un conteneur cube de côté $L$ et volume $V=L^3$. Une particule avec composant de vitesse $v_x$ frappe la paroi perpendiculairement à l’axe $x$. La collision est élastique, donc $v_x$ change de signe et le changement de la quantité de mouvement de la particule a norme $2m_0|v_x|$. Le mur reçoit une impulsion égale et opposée.

Entre deux collisions successives avec la même paroi, la particule voyage $2L$ le long de $x$, dans un temps $\dfrac{2L}{|v_x|}$. Le nombre de collisions par unité de temps est donc $\dfrac{|v_x|}{2L}$. Par le théorème de l’impulsion, la force moyenne d’une particule sur la paroi est
$$
F_1=2m_0|v_x|\cdot\frac{|v_x|}{2L}=\frac{m_0v_x^2}{L}.
$$
Si l’on additionne les particules $N$, la force totale est $F=\dfrac{m_0}{L}\,N\langle v_x^2\rangle$. Le mur a la zone $L^2$, donc
$$
p=\frac{F}{L^2}=\frac{N m_0\langle v_x^2\rangle}{L^3}=\frac NV\,m_0\langle v_x^2\rangle.
$$
Puisque $v^2=v_x^2+v_y^2+v_z^2$ et aucune direction n’est privilégiée, $\langle v_x^2\rangle=\dfrac{\langle v^2\rangle}{3}$. Cela donne $p=\dfrac13\dfrac NVm_0\langle v^2\rangle$. Multiplier par $V$ et utiliser $\langle K_{\mathrm{transl}}\rangle=\dfrac12m_0\langle v^2\rangle$ donne
$$
pV=\frac13\,N m_0\langle v^2\rangle=\frac23\,N\,\frac12m_0\langle v^2\rangle=\frac23\,N\langle K_{\mathrm{transl}}\rangle.
$$
L’équation à $Nk_BT$ donne $\langle K_{\mathrm{transl}}\rangle=\dfrac32k_BT$.
:::
::::

:::esempio{titolo="Vitesse quadratique moyenne des molécules de diazote et des atomes d’hélium"}
À $300\,\mathrm K$ chaque particule a l’énergie de translation moyenne $\dfrac32\cdot1.381\cdot10^{-23}\cdot300\,\mathrm J\simeq6.21\cdot10^{-21}\,\mathrm J$, quel que soit le gaz. La masse d’une molécule d’azote est $m_0=\dfrac{28\cdot10^{-3}\,\mathrm{kg/mol}}{6.022\cdot10^{23}\,\mathrm{mol^{-1}}}\simeq4.65\cdot10^{-26}\,\mathrm{kg}$, donc
$$
v_{\mathrm{rms}}=\sqrt{\frac{3k_BT}{m_0}}\simeq517\,\mathrm{m/s}.
$$
Pour l’hélium, avec la masse molaire $4\cdot10^{-3}\,\mathrm{kg/mol}$, on trouve $v_{\mathrm{rms}}\simeq1370\,\mathrm{m/s}$. Le rapport des deux vitesses est $\sqrt{7}$, égal à la racine carrée du rapport des masses. Pour un gaz donné, la vitesse augmente sous $\sqrt T$.

::grafico{f="517*sqrt(x/300);1368*sqrt(x/300)" legenda="Azote;Hélium" punti="300,517,pieno;300,1368,pieno" xmin=0 xmax=400 ymin=0 ymax=1600 nomi="T,v" titolo="Vitesse moyenne-carré de la racine $v$ en $\mathrm{m/s}$ en fonction de la température absolue $T$ en kelvin"}
:::

:::esempio{titolo="Variations d’énergie interne"}
Un gaz monatomique idéal de $2.0\,\mathrm{mol}$ est chauffé par $50\,\mathrm K$. Dans le modèle classique
$$
\Delta U=\frac32\,nR\,\Delta T=\frac32\cdot2.0\cdot8.314\cdot50\,\mathrm J\simeq1.25\cdot10^3\,\mathrm J.
$$
La valeur dépend uniquement des températures initiales et finales. Que le chauffage se produise à volume constant, à pression constante ou autrement, le changement d’énergie interne est le même.
:::

## Lecture des états et des transformations<span id="les-états-et-les-processus-de-lecture"></span>

:::osservazione{#lettura-grafici titolo="États et procédés sur un diagramme de volume de pression"}
Un point sur un diagramme $p$-$V$ représente un état d’équilibre. Une droite représente une séquence d’états lorsque le processus est suffisamment lent pour que le gaz ait une pression et une température uniformes. Un segment horizontal est un isobare. Un segment vertical est un isochore. Un isotherme de gaz parfait est une branche d’une hyperbole.

Entre deux états avec $p_1V_1=p_2V_2$ et le même nombre de moles, l’équation d’état donne $T_1=T_2$.

L’équation d’état permet de comparer les états initiaux et les états finaux. Le calcul du travail et de la chaleur échangée nécessite de préciser comment le gaz va entre eux. Le chapitre sur la première loi utilise cette distinction pour relier l’équilibre énergétique aux différents segments d’un diagramme.
:::

:::esempio{titolo="Un chemin A-B-C et l’isotherme de comparaison"}
Considérer les états $A(6\,\mathrm L,\,100\,\mathrm{kPa})$, $B(6\,\mathrm L,\,200\,\mathrm{kPa})$ et $C(3\,\mathrm L,\,200\,\mathrm{kPa})$, connectés par un isochore $AB$ et un isobare $BC$. Les produits $pV$ sont $600\,\mathrm J$ à $A$, $1200\,\mathrm J$ à $B$ et $600\,\mathrm J$ à $C$. Pour un nombre fixe de moles, la température est proportionnelle à $pV$, donc $T_B=2T_A$ et $T_C=T_A$. Les états $A$ et $C$ sont sur la même isotherme, $p=\dfrac{600}{V}$, mais le gaz passe par une température doublée à l’état intermédiaire $B$.

::grafico{f="600/x" vettori="6,100,6,200;6,200,3,200" punti="6,100,pieno,A;6,200,pieno,B;3,200,pieno,C" xmin=2 xmax=10 ymin=0 ymax=250 nomi="V,p" titolo="Volume en litres et pression en kilopascals. Le chemin $A\to B\to C$ et l’isotherme $pV=600\,\mathrm J$ à travers $A$ et $C$"}
:::

:::attenzione
Deux états avec la même pression n’ont pas la même température. Les États $A(6\,\mathrm L,\,100\,\mathrm{kPa})$ et $D(12\,\mathrm L,\,100\,\mathrm{kPa})$ ont une pression égale, mais $pV$ est égale à $600\,\mathrm J$ à $A$ et $1200\,\mathrm J$ à $D$. Pour le même nombre de taupes, il s’ensuit que $T_D=2T_A$.
:::
