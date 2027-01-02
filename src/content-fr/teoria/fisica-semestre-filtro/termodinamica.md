---
titolo: "Température, chaleur et thermodynamique"
sommario: "Décrire les états d’un gaz parfait et calculer la chaleur échangée et le travail. Étudier la calorimétrie, les transferts thermiques, les transformations réversibles et irréversibles, les machines de Carnot et l’entropie."
---

## Systèmes, équilibre et température

:::definizione{#stato-termico titolo="Système et variables d’état"}
La thermodynamique étudie les échanges d’énergie entre un corps et son milieu extérieur. Le corps étudié, par exemple un gaz enfermé dans un cylindre, est appelé le **système**. Tout ce qui l’entoure constitue le **milieu extérieur**. On distingue trois types de systèmes selon leurs échanges avec le milieu extérieur.

- Un système **ouvert** échange de la matière et de l’énergie avec son environnement. Un organisme vivant est un système ouvert.
- Un système **fermé** échange de l’énergie mais pas de matière. C’est le cas d’un gaz enfermé dans un cylindre fermé par un piston.
- Un système **isolé** n’échange ni matière ni énergie avec le milieu extérieur. Le contenu d’une bouteille isotherme en est un exemple approximatif.

Une paroi qui ne laisse pas passer la chaleur est dite **adiabatique**.

L’**état** d’un système est décrit par quelques grandeurs mesurables, appelées **variables d’état**, parmi lesquelles la pression $p$, le volume $V$, la température $T$ et la quantité de matière $n$ exprimée en moles. Ces grandeurs n’ont de valeur bien définie que si le système est en **équilibre**, c’est-à-dire si la pression et la température sont uniformes et ne varient pas au cours du temps.

Une **fonction d’état** est une grandeur dont la valeur dépend uniquement de l’état du système et non de la façon dont il y est parvenu. L’énergie interne $U$ et l’entropie $S$ sont des fonctions d’état. La chaleur et le travail, en revanche, sont des quantités d’énergie échangées au cours d’une transformation et leur valeur dépend du déroulement de celle-ci.
:::

:::osservazione{titolo="Échelles de température et thermomètres"}
Deux corps en énergie d’échange de contact jusqu’à ce qu’ils atteignent la même température. À ce moment, ils sont dans **équilibre thermique**. Le **principe zéro** de la thermodynamique énonce que deux corps en équilibre thermique avec un même troisième corps sont en équilibre thermique entre eux. Le thermomètre, qui est le troisième corps, est basé sur cela. La température est mesurée en degrés Celsius ou en kelvin, l’unité du Système International. La température en kelvin est aussi appelée température absolue. La conversion est :
$$
T\,(\mathrm K)=t\,({}^\circ\mathrm C)+273.15.
$$
Une température de $15\,{}^\circ\mathrm C$ correspond à $288.15\,\mathrm K$. Les deux échelles ont des degrés de même taille, donc une différence de température a la même valeur dans les deux unités : une augmentation de $15\,{}^\circ\mathrm C$ est une augmentation de $15\,\mathrm K$. Dans les formules contenant une différence $\Delta T$, l’une ou l’autre échelle peut être utilisée. Dans les formules contenant la température $T$ seule, comme les lois sur les gaz, ou un rapport de température, kelvin est toujours utilisé.
:::

## Gaz parfaits et capacités thermiques

:::teorema{#gas-ideale titolo="Équation d’état des gaz parfaits"}
Un **gaz parfait** est un modèle dans lequel les molécules sont des points sans volume, qui ne s’attirent pas et n’interagissent que par collision. Les gaz réels se comportent ainsi lorsqu’ils ne sont pas denses et sont loin de la température à laquelle ils deviennent liquides. L’air à température ambiante est un gaz parfait à une bonne approximation. La pression, le volume et la température des moles de gaz idéales $n$ sont liés par l’**équation d’état** :
$$
pV=nRT,\qquad R\simeq8.314\,\mathrm{J\,mol^{-1}K^{-1}}.
$$
La constante $R$ est la même pour tous les gaz. Dans la formule la pression est absolue, dans les pascals, le volume est en mètres cubes et la température en kelvin. Une mole de gaz à $0\,{}^\circ\mathrm C$ ($273.15\,\mathrm K$) et à la pression atmosphérique ($1.013\cdot10^5\,\mathrm{Pa}$) occupe $V=\dfrac{nRT}{p}=\dfrac{1\cdot8.314\cdot273.15}{1.013\cdot10^5}\simeq0.0224\,\mathrm{m^3}=22.4\,\mathrm L$.

Si la quantité de gaz reste la même, entre deux états $\dfrac{p_1V_1}{T_1}=\dfrac{p_2V_2}{T_2}$ détient. Trois lois suivent, une pour chaque quantité maintenue constante.

- À température constante, la pression est inversement proportionnelle au volume (**La loi de Boyle**). Si le volume se réduit de moitié, la pression double.
- À pression constante, le volume est proportionnel à la température absolue (**La loi de Charles**).
- À pression de volume constante est proportionnelle à la température absolue (**Loi de Gay-Lussac**).
:::

:::definizione{titolo="Énergie interne et degrés de liberté"}
L’**énergie interne** $U$ d’un système est la somme des énergies de toutes ses molécules, c’est-à-dire l’énergie cinétique de leur mouvement désordonné et l’énergie potentielle de leurs interactions. Dans un gaz parfait, les molécules n’interagissent pas, donc l’énergie interne n’est que cinétique et dépend de la température seule. Si la température passe de $T_i$ à $T_f$, l’énergie interne change par :
$$
\Delta U=nC_V(T_f-T_i)
$$
La quantité $C_V$ est la **Capacité calorifique molaire à volume constant**, c’est-à-dire l’énergie nécessaire pour élever par un kelvin la température d’une mole de gaz maintenue à volume fixe. Sa valeur dépend du type de molécule. Pour un gaz **monoatomique**, tel que l’hélium, $C_V=\dfrac32R$. Pour un gaz **diatomique**, comme l’azote et l’oxygène, $C_V=\dfrac52R$, car les molécules tournent aussi bien que se déplacent.

Si l’on chauffe le gaz à pression constante, il se dilate et fournit un travail au milieu extérieur. Il faut donc plus d’énergie pour obtenir la même hausse de température. La **Capacité thermique molaire à pression constante** $C_p$ est donc plus grand que $C_V$, et pour un gaz parfait $C_p=C_V+R$ (la relation de Mayer). Le rapport $\gamma=\dfrac{C_p}{C_V}$ est $\dfrac53$ pour un gaz monatomique et $\dfrac75$ pour un gaz diatomique.
:::

## Chaleur et bilans calorimétriques

:::definizione{#calorimetria titolo="Capacité thermique et capacité thermique massique"}
**Chaleur** $Q$ est l’énergie passant d’un corps plus chaud à un corps plus froid en raison de la différence de température. Il est mesuré en joules. Par convention, elle est positive lorsqu’elle entre dans le système et négative lorsqu’elle part. La chaleur et la température sont différentes quantités : la température décrit l’état d’un corps, la chaleur est l’énergie en transit.

La chaleur nécessaire pour changer de $\Delta T$ la température d’un corps de masse $m$, sans changement d’état, est :
$$
Q=mc\Delta T=C\Delta T.
$$
**Chaleur spécifique** $c$ est l’énergie nécessaire pour augmenter par un kelvin la température d’un kilogramme de substance. Il est mesuré en $\mathrm{J\,kg^{-1}K^{-1}}$. L’eau a une chaleur spécifique très élevée, $4186\,\mathrm{J\,kg^{-1}K^{-1}}$, donc elle se réchauffe et se refroidit lentement. **Capacité thermique** $C=mc$ est la même quantité que celle qui est destinée à l’ensemble du corps. Le chauffage $2\,\mathrm{kg}$ de l’eau de $20\,{}^\circ\mathrm C$ à $50\,{}^\circ\mathrm C$ nécessite $Q=2\cdot4186\cdot30\simeq2.5\cdot10^5\,\mathrm J$.

Lorsque plusieurs corps à différentes températures sont mis en contact dans un contenant isolé, appelé un **calorimètre**, la chaleur donnée par les corps chauds est égale à celle absorbée par les corps froids. La somme des chaleurs échangées, chacune avec son signe, est donc zéro : $\sum_i m_ic_i(T_f-T_i)=0$. Tous les corps atteignent la même température finale $T_f$, qui est l’inconnu. Pour un corps chaud $T_f-T_i$ est négatif et pour un corps froid il est positif.
:::

:::esempio{titolo="La température finale est une moyenne pondérée"}
$0.20\,\mathrm{kg}$ d’eau à $60\,{}^\circ\mathrm C$ et $0.30\,\mathrm{kg}$ d’eau à $20\,{}^\circ\mathrm C$ sont mélangés dans un contenant isolé. La somme des chaleurs échangées est zéro, et la chaleur spécifique $c$ est la même pour les deux masses :
$$
0.20c(t_f-60)+0.30c(t_f-20)=0,
$$
$$
t_f=\dfrac{0.20\cdot60+0.30\cdot20}{0.50}=36\,{}^\circ\mathrm C.
$$
Une division par $c$ et isolats $t_f$. La température finale, $36\,{}^\circ\mathrm C$, est plus proche de celle de la masse la plus grande. Ce n’est pas la moyenne des deux températures, qui serait $40\,{}^\circ\mathrm C$. Si les deux substances sont différentes, chaque température est pondérée par le produit $mc$ du corps correspondant.
:::

## Changements d’état et évaporation

:::definizione{#calore-latente titolo="Énergie lors de la coexistence de deux phases"}
Une matière passe du solide au liquide (fondation) et du liquide au gaz (vaporisation) par absorption de chaleur. Pendant le changement, la température reste constante : toute l’énergie absorbée sert à séparer les molécules, et non à augmenter leur vitesse. La fonte de la glace reste à $0\,{}^\circ\mathrm C$ jusqu’à ce qu’elle ait fondu. La chaleur nécessaire pour changer l’état d’une masse $m$ est :
$$
Q=m\ell
$$
La quantité $\ell$ est la **chaleur latente**, c’est-à-dire l’énergie nécessaire pour changer l’état d’un kilogramme de substance. Pour l’eau, la chaleur latente de fusion est $3.34\cdot10^5\,\mathrm{J/kg}$ et celle de la vaporisation est $2.26\cdot10^6\,\mathrm{J/kg}$. Dans les changements inverses, le gel et la condensation, la substance abandonne la même quantité de chaleur.

L’apport de glace à $-30\,{}^\circ\mathrm C$ dans l’eau à $40\,{}^\circ\mathrm C$ nécessite trois quantités de chaleur, qui ajoutent.

1. La chaleur pour réchauffer la glace de $-30\,{}^\circ\mathrm C$ à $0\,{}^\circ\mathrm C$, $mc_{\mathrm{ice}}\Delta T$.
2. La chaleur pour faire fondre la glace à $0\,{}^\circ\mathrm C$, $m\ell_f$.
3. La chaleur pour réchauffer l’eau de $0\,{}^\circ\mathrm C$ à $40\,{}^\circ\mathrm C$, $mc_{\mathrm{eau}}\Delta T$.

Dans le graphique de la température contre la chaleur fournie, les étapes 1 et 3 sont en pente et l’étape 2 est un étirement horizontal.

![Courbe de chauffage pour 0,200 kg de glace de moins 30 degrés à l’eau à 40 degrés, avec un plateau de fusion](/figure/fisica-semestre-filtro/termodinamica/riscaldamento-fr.svg)

Lorsque la glace est mise dans l’eau tiède, avant d’écrire l’équilibre, deux énergies sont comparées : celle que l’eau laisse tomber dans le refroidissement à $0\,{}^\circ\mathrm C$ et celle qui est nécessaire pour fondre toute la glace. Si la première est plus grande, toute la glace fond et la température finale est au-dessus de $0\,{}^\circ\mathrm C$. Si elle est plus petite, seule une partie de la glace fond et le mélange reste à $0\,{}^\circ\mathrm C$.
:::

:::osservazione{titolo="Évaporation et bilan énergétique du corps"}
L’**évaporation** est le passage du liquide au gaz à la surface du liquide, à n’importe quelle température. **Brouillage** se déroule dans tout le liquide, avec formation de bulles, à une température précise. L’évaporation élimine la chaleur du liquide restant et de la surface sur laquelle elle se trouve. Le corps humain se refroidit ainsi par la sueur. À la température du corps, la chaleur latente de la vaporisation de l’eau est d’environ $2.4\,\mathrm{kJ/g}$, de sorte que l’évaporation de $10\,\mathrm g$ de la sueur enlève $10\cdot2.4=24\,\mathrm{kJ}$ du corps. Seulement la sueur qui s’évapore compte. La sueur qui coule ne refroidit pas. Dans l’air très humide, la sueur s’évapore lentement, et c’est pourquoi la chaleur humide est plus difficile à supporter.
:::

## Transferts thermiques

:::definizione{#trasmissione-calore titolo="Conduction, convection et rayonnement"}
La chaleur est transférée de trois façons : conduction, convection et rayonnement.

Dans **conduction**, la chaleur passe par un matériau sans que le matériau se déplace. Les molécules de la partie chaude, qui sont plus rapides, entrent en collision avec leurs voisins et leur donnent de l’énergie. C’est le mode typique des solides. La puissance $P$ traversant une dalle de surface $A$ et d’épaisseur $L$, avec ses deux faces aux températures $T_h$ et $T_c$, est donnée par **La loi de Fourier** :
$$
P=\kappa A\dfrac{T_h-T_c}{L}.
$$
La puissance est la chaleur passant en une seconde, en watts, donc dans un temps $\Delta t$ la chaleur passe $Q=P\,\Delta t$. La constante $\kappa$ est la **conductivité thermique** du matériau. Il est riche en métaux, qui sont de bons conducteurs, et faible en air, bois et gras, qui sont des isolants. Le passage de chaleur augmente avec la surface et avec la différence de température et diminue avec l’épaisseur. Par une vitre de la surface $1.0\,\mathrm{m^2}$ et l’épaisseur $5.0\,\mathrm{mm}$, avec $\kappa=0.80\,\mathrm{W\,m^{-1}K^{-1}}$ et une différence de $10\,\mathrm K$ entre les faces, $0.80\cdot1.0\cdot\dfrac{10}{0.0050}=1600\,\mathrm W$ passe.

La loi est aussi écrite comme $P=\dfrac{T_h-T_c}{R_{\mathrm{th}}}$, où $R_{\mathrm{th}}=\dfrac{L}{\kappa A}$ est la **résistance thermique** de la dalle. Si la chaleur traverse plusieurs couches l’une après l’autre, comme une paroi avec un panneau isolant, les résistances thermiques s’ajoutent. La plus grande différence de température se trouve à travers la couche avec la plus grande résistance, c’est-à-dire la couche la plus isolante.

![Profil de température stable à travers deux couches en série, avec une plus grande chute sur la couche la plus résistante](/figure/fisica-semestre-filtro/termodinamica/conduzione-fr.svg)

En **convection**, la chaleur est transportée par un fluide mobile. L’air en contact avec un radiateur se réchauffe, devient moins dense et s’élève, et l’air froid prend sa place. Le mouvement peut être spontané, comme ici, ou forcé par une pompe ou un ventilateur. Le sang transporte la chaleur de l’intérieur du corps vers la peau par convection forcée. La puissance échangée entre une surface à la température $T_s$ et un fluide à la température $T_f$ est $P=hA(T_s-T_f)$. Le coefficient $h$ dépend du fluide et de sa vitesse, et c’est pourquoi le vent se refroidit.
:::

:::teorema{titolo="Échange radiatif net"}
Dans **rayonnement**, la chaleur est transportée par des ondes électromagnétiques, qui se propagent également dans un vide. C’est la façon dont la chaleur du Soleil atteint la Terre. Chaque corps émet des radiations, plus il est chaud, et absorbe ce qui est émis par les corps autour. Un corps de l’aire $A$ à la température $T$, dans l’environnement à la température $T_a$, perd par rayonnement la puissance nette donnée par le **Droit Stefan-Boltzmann** :
$$
P_{\mathrm{net}}=\varepsilon\sigma A(T^4-T_a^4),
$$
Dans la formule $\sigma\simeq5.67\cdot10^{-8}\,\mathrm{W\,m^{-2}K^{-4}}$ est une constante universelle et les températures sont en kelvin. Le **émissivité** $\varepsilon$ est un nombre entre 0 et 1 qui dépend de la surface. Il est presque 1 pour une surface mate foncée, et aussi pour la peau humaine, et près de 0 pour une surface brillante. Le terme $T^4$ est le rayonnement émis et le terme $T_a^4$ est celui qui est absorbé. Si le corps est plus chaud que l’environnement, la puissance nette est positive et le corps perd de l’énergie. Si elle est à la même température, la puissance nette est de zéro.

![Puissance radiative nette d’une surface d’un mètre carré avec émissivité 0,90 dans les environs à 293,15 kelvin](/figure/fisica-semestre-filtro/termodinamica/irraggiamento-fr.svg)

La puissance émise dépend de la quatrième puissance de la température absolue. À la température absolue double, elle est $2^4=16$ fois plus grande. Une personne au repos dans une pièce donne de la chaleur à l’environnement de toutes les manières ensemble : rayonnement, convection, conduction et évaporation de la sueur. Dans un bilan, on calcule séparément chaque contribution.
:::

## Travail, chemins de transformation et premier principe

:::teorema{#primo-principio titolo="Convention de signe et bilan énergétique"}
Un système échange l’énergie avec son environnement de deux façons, comme chaleur $Q$ et comme travail $W$. Le **premier principe de la thermodynamique** exprime la conservation de l’énergie. La variation de l’énergie interne est égale à l’énergie reçue moins l’énergie cédée. Avec la convention utilisée ici, $Q$ est positif si la chaleur entre dans le système et $W$ est positive si le travail est fait par le système sur les environs. Alors :
$$
\Delta U=Q-W.
$$
Un gaz absorbant $500\,\mathrm J$ de chaleur et faisant $200\,\mathrm J$ de travail en augmentant augmente son énergie interne de $500-200=300\,\mathrm J$. Un gaz comprimé sans échange de chaleur reçoit du travail, donc $W$ est négatif. Avec $Q=0$ et $W=-200\,\mathrm J$ on a $\Delta U=0-(-200)=+200\,\mathrm J$ : le gaz se réchauffe. Certains textes utilisent la convention opposée pour le travail et écrire $\Delta U=Q+W$, avec $W$ positif si reçu par le système.

Un gaz effectue un travail lorsque son volume varie. Si elle s’étend, elle pousse le piston et le travail est positif, si elle est comprimée, le travail est négatif. À pression constante $W=p\,\Delta V$. Si la pression varie, le travail est donné par l’intégrale
$$
W=\int_{V_i}^{V_f}p_{\mathrm{ext}}\,dV.
$$
Si le processus est lent, la pression externe est à chaque instant égale à celle du gaz. Dans un graphique avec volume sur l’axe horizontal et pression sur l’axe vertical, appelé plan $p$-$V$, le travail est l’aire sous la courbe représentant le processus. Avec pression en kPa et volume en litres, le produit donne des joules directement, parce que $1\,\mathrm{kPa}\cdot1\,\mathrm L=10^3\,\mathrm{Pa}\cdot10^{-3}\,\mathrm{m^3}=1\,\mathrm J$.

![Deux chemins mécaniquement réversibles entre des états identiques : expansion à haute ou basse pression avec différentes aires de travail](/figure/fisica-semestre-filtro/termodinamica/lavoro-fr.svg)

La figure montre que le travail dépend du chemin. Le gaz passe de l’état A à l’état B, avec une augmentation de volume de $2\,\mathrm L$, de deux façons. Si elle se développe à une pression de $300\,\mathrm{kPa}$, elle fait $300\cdot2=600\,\mathrm J$. Si elle se développe à $100\,\mathrm{kPa}$, elle fait $100\cdot2=200\,\mathrm J$. L’énergie interne est une fonction d’état, donc $\Delta U$ est la même dans les deux cas. Par la première loi, $Q=\Delta U+W$, la chaleur diffère aussi entre les deux chemins, par $400\,\mathrm J$.
:::

## Transformations usuelles et réversibilité

:::definizione{titolo="Transformations quasi statiques et transformations réversibles"}
Un processus est **réversible** s’il se déroule si lentement que le système reste en équilibre à chaque instant, sans frottement, et peut être retracé en arrière, ce qui ramène exactement le système et l’environnement à l’état initial. C’est un cas limite idéal. Les processus réels sont **irréversible** : ils se déroulent dans un temps fini, avec friction ou avec la chaleur passant entre les corps à différentes températures. Seul un processus réversible est représenté par une courbe dans le plan $p$-$V$, car seulement dans celui-ci sont la pression et le volume définis à chaque instant.

La **détente libre** est un exemple de processus irréversible. Un gaz parfait occupe la moitié d’un contenant isolé, et l’autre moitié est vide. La paroi de séparation est enlevée et le gaz occupe l’ensemble du conteneur. Le gaz ne pousse rien, donc $W=0$. Le conteneur est isolé, donc $Q=0$. Par la première loi $\Delta U=0$, et dans un gaz parfait cela signifie que la température ne change pas. Le gaz ne revient pas seul à la moitié initiale.
:::

:::osservazione{#trasformazioni titolo="Quatre transformations d’un gaz parfait"}
Les procédés les plus simples d’un gaz parfait sont quatre. Dans chacun d’eux, une quantité reste constante, ou il n’y a pas d’échange de chaleur. Le nom indique ce qui reste constant : volume dans le processus **isochore**, pression dans la température **isobare**, dans le **isotherme**. Dans le processus **adiabatique**, la chaleur échangée est zéro.

| Processus | Contrainte | Bilan et relation |
| --- | --- | --- |
| isochore | volume constant | $W=0$, $Q=\Delta U=nC_V\Delta T$ |
| isobare mécaniquement réversible | pression constante | $W=p\Delta V=nR\Delta T$, $Q=nC_p\Delta T$ |
| isotherme réversible | température constante | $\Delta U=0$, $W=Q=nRT\ln\dfrac{V_f}{V_i}$ |
| adiabatique | aucun échange de chaleur | $Q=0$, $\Delta U=-W$ |

Le tableau est lu ligne par ligne avec la première loi.

- Dans le processus isochorique, le volume ne change pas, donc le travail est nul et toute la chaleur absorbée augmente l’énergie interne.
- Dans le processus isobare, le gaz échange à la fois le travail et la chaleur.
- Dans le processus isotherme, la température ne change pas, donc $\Delta U=0$ et toute la chaleur absorbée devient un travail. Le logarithme provient de l’intégrale de $p=\dfrac{nRT}{V}$.
- Dans le processus adiabatique il n’y a pas de chaleur, donc le travail est fait au détriment de l’énergie interne. Un gaz qui se refroidit adiabatiquement, et un comprimé se réchauffe.

Pour un processus adiabatique réversible, les relations suivantes sont également maintenues, dans lesquelles le rapport $\gamma=\dfrac{C_p}{C_V}$ apparaît :
$$
TV^{\gamma-1}=\text{constante},\qquad pV^\gamma=\text{constante}.
$$
Le travail dans un processus adiabatique réversible est $W=\dfrac{p_iV_i-p_fV_f}{\gamma-1}$. Dans le plan $p$-$V$, l’adiabatique tombe plus fortement que l’isotherme à partir du même point. Dans une expansion adiabatique, en effet, outre le volume croissant, la température diminue, et la pression diminue pour les deux raisons. Ces formules sont utilisées pour les processus adiabatiques réversibles. Ils ne tiennent pas pour la liberté d’expansion, qui est adiabatique et irréversible.

![Isobar, isotherme et adiabatique monatomique réversible passant par le même état initial](/figure/fisica-semestre-filtro/termodinamica/trasformazioni-fr.svg)
:::

## Deuxième principe, cycles et machines

:::teorema{#secondo-principio titolo="Sens des transformations et machines cycliques"}
La première loi stipule que l’énergie est conservée. Il ne dit pas dans quelle direction les processus se produisent. Un café chaud dans une pièce se refroidit et ne se réchauffe pas seul, bien que l’énergie serait conservée dans les deux cas. Le **deuxième principe de la thermodynamique** établit la direction. Il a deux propositions équivalentes.

- **Proposition de Clausius.** La chaleur ne passe pas spontanément d’un corps froid à un corps chaud. Pour réussir, il faut travailler, et c’est ce qu’un réfrigérateur fait.
- **Proposition de Kelvin-Planck.** Aucune machine fonctionnant dans un cycle ne convertit en travail toute la chaleur qu’elle prend d’une seule source. Une partie de la chaleur est toujours laissée à une source plus froide.

Un **moteur thermique** est un dispositif qui convertit la chaleur en travail en répétant un **cycle**, c’est-à-dire une série de processus qui ramène le système à son état initial. Un moteur à essence est un moteur thermique. A la fin de chaque cycle, l’énergie interne est revenue à sa valeur initiale, donc $\Delta U=0$ et le travail effectué est égal à la chaleur nette absorbée. Dans le plan $p$-$V$, un cycle est une courbe fermée et le travail est l’aire fermée, positive si le cycle est traversé dans le sens horaire.

À chaque cycle, le moteur absorbe la chaleur $Q_h$ de la source chaude, en convertit une partie en travail $W$ et cède le reste, $Q_c$, à la source froide. Le **rendement** $\eta$ est la fraction de la chaleur absorbée qui devient un travail :
$$
W=Q_h-Q_c,\qquad \eta=\dfrac{W}{Q_h}=1-\dfrac{Q_c}{Q_h}.
$$
Dans les formules $Q_h$ et $Q_c$, les deux sont prises comme des nombres positifs. Un moteur qui, dans chaque cycle, absorbe $1000\,\mathrm J$ et qui abandonne $700\,\mathrm J$ fait $300\,\mathrm J$ de travail et a un rendement $\dfrac{300}{1000}=0.30$, soit 30%. Par la deuxième loi $Q_c$ n’est jamais zéro, donc l’efficacité est toujours inférieure à 1.
:::

:::teorema{titolo="Cycle de Carnot et performance d’un réfrigérateur"}
Le **Cycle de Carnot** est le cycle idéal pour un rendement maximal entre deux sources aux températures $T_h$ et $T_c$. Il se compose de quatre processus réversibles d’un gaz.

1. Dilatation isotherme à la température $T_h$, dans laquelle le gaz absorbe la chaleur $Q_h$.
2. Dilatation adiabatique, dans laquelle le gaz se refroidit de $T_h$ à $T_c$.
3. Une compression isotherme à la température $T_c$, dans laquelle le gaz abandonne la chaleur $Q_c$.
4. Une compression adiabatique, dans laquelle le gaz se réchauffe de $T_c$ à $T_h$ et retourne à l’état initial.

![Cycle monotomique-gaz Carnot avec deux isothermes à un rapport de température de deux à un et deux adiabatiques réversibles](/figure/fisica-semestre-filtro/termodinamica/carnot-fr.svg)

Dans ce cycle, les chaleurs échangées sont dans le même rapport que les températures absolues des sources, $\dfrac{Q_c}{Q_h}=\dfrac{T_c}{T_h}$. L’efficacité est donc :
$$
\eta_C=1-\dfrac{T_c}{T_h}.
$$
Les températures sont en kelvin. **Théorème de Carnot** indique qu’aucun moteur fonctionnant entre les mêmes deux températures n’a un rendement supérieur. Entre une source à $500\,\mathrm K$ et une source à $300\,\mathrm K$, l’efficacité maximale est de $1-\dfrac{300}{500}=0.40$. Un vrai moteur entre les mêmes températures est moins efficace, en raison de frictions et d’autres irréversibilités. L’efficacité maximale augmente si la différence entre les deux températures augmente.

Un **réfrigérateur** est un moteur thermique tournant en marche arrière. Il reçoit le travail $W_{\mathrm{in}}$, élimine la chaleur $Q_c$ de la source froide, c’est-à-dire l’intérieur du réfrigérateur, et donne la chaleur $Q_h=Q_c+W_{\mathrm{in}}$ à la source chaude, c’est-à-dire la pièce. Son efficacité est mesurée par le **coefficient de performance**, $\mathrm{COP}_R=\dfrac{Q_c}{W_{\mathrm{in}}}$, qui est la chaleur enlevée par joule de travail dépensé. Un **pompe à chaleur** est la même machine utilisée pour le chauffage, et son coefficient est $\mathrm{COP}_H=\dfrac{Q_h}{W_{\mathrm{in}}}=\mathrm{COP}_R+1$. Ces coefficients sont généralement supérieurs à 1, car la machine déplace la chaleur qui existe déjà et ne la produit pas. La valeur maximale pour un réfrigérateur, atteinte avec un cycle de Carnot, est $\dfrac{T_c}{T_h-T_c}$.
:::

## Entropie et irréversibilité

:::definizione{#entropia titolo="Variation d’entropie entre deux états"}
**Entropie** $S$ est la quantité qui permet d’exprimer la deuxième loi avec un nombre. C’est une fonction d’état et elle est mesurée en $\mathrm{J\,K^{-1}}$. Lorsqu’un système à température $T$ absorbe une petite quantité de chaleur réversible, son entropie augmente par cette chaleur divisée par la température. Pour un processus entre deux états, le changement est le suivant :
$$
\Delta S=\int_i^f\dfrac{\delta Q_{\mathrm{rev}}}{T}.
$$
L’entropie est une fonction d’état, donc son changement dépend uniquement des états initiaux et finaux. Pour un processus irréversible, il est calculé selon tout processus réversible entre les mêmes deux états. Il y a quatre cas fréquents.

- **Échange de chaleur à température constante.** Un corps absorbant la chaleur $Q$ tout en restant à la température $T$ a $\Delta S=\dfrac{Q}{T}$. Si elle abandonne la chaleur, $Q$ est négatif et l’entropie diminue.
- **Changement d’état.** La température est constante, donc pour la fusion $\Delta S=\dfrac{m\ell_f}{T_0}$. Un kilogramme de fonte de glace à $273\,\mathrm K$ augmente son entropie de $\dfrac{3.34\cdot10^5}{273}\simeq1220\,\mathrm{J\,K^{-1}}$.
- **Chauffage d’un corps.** La température change pendant l’échange, donc $\dfrac{mc\,dT}{T}$ est intégré et on obtient $\Delta S=mc\ln\left(\dfrac{T_f}{T_i}\right)$.
- **Le gaz parfait.** L’entropie change à la fois en fonction de la température et du volume :
$$
\Delta S=nC_V\ln\dfrac{T_f}{T_i}+nR\ln\dfrac{V_f}{V_i}.
$$
Dans toutes les formules, les températures sont en kelvin. Dans l’expansion libre d’un gaz parfait, la température ne change pas et le volume augmente, donc $\Delta S=nR\ln\left(\dfrac{V_f}{V_i}\right)>0$. L’entropie du gaz augmente même si le gaz n’a pas échangé de chaleur, parce que le processus est irréversible.
:::

:::teorema{titolo="Entropie totale et interprétation statistique"}
La deuxième loi est énoncée en termes d’entropie comme suit. Dans chaque processus, l’entropie totale, c’est-à-dire la somme de l’entropie du système et celle des environs, ne diminue pas :
$$
\Delta S_{\mathrm{tot}}=\Delta S_{\mathrm{sys}}+\Delta S_{\mathrm{surr}}\ge0.
$$
L’entropie totale reste constante dans les processus réversibles et augmente dans les processus irréversibles, c’est-à-dire dans tous les processus réels. L’entropie d’une seule partie peut diminuer, à condition que le reste augmente davantage. La congélation dans un congélateur perd l’entropie, et la pièce, qui reçoit la chaleur du congélateur, gagne plus.

Un exemple montre le lien avec la proposition de Clausius. Une chaleur de $2000\,\mathrm J$ passe d’un corps à $400\,\mathrm K$ à un corps à $250\,\mathrm K$. Le corps chaud perd l’entropie, $\Delta S_h=\dfrac{-2000}{400}=-5\,\mathrm{J\,K^{-1}}$. Le corps froid le gagne, $\Delta S_c=\dfrac{+2000}{250}=+8\,\mathrm{J\,K^{-1}}$. Le total est $+3\,\mathrm{J\,K^{-1}}$, positif, donc le transfert se produit spontanément. Le transfert opposé, du corps froid au corps chaud, donnerait $-3\,\mathrm{J\,K^{-1}}$ et ne se produit pas seul.

![Changements entropieux des réservoirs chauds et froids et augmentation totale pour 2000 joules transférées de 400 à 250 kelvins](/figure/fisica-semestre-filtro/termodinamica/entropia-fr.svg)

L’entropie a aussi une signification microscopique. Un seul et même état du gaz, avec une pression et une température données, correspond à un très grand nombre de dispositions différentes des molécules uniques, appelées **micro-États**. **Formule de Boltzmann** relie l’entropie au nombre $\Omega$ de micro-états : $S=k_B\ln\Omega$, avec $k_B=1.38\cdot10^{-23}\,\mathrm{J\,K^{-1}}$. Un état avec plus de micro-états est plus probable et a une entropie plus élevée. Un gaz libre d’occuper un conteneur entier a beaucoup plus de façons de s’organiser qu’un gaz recueilli en deux, et pour cette raison il s’étend et ne se rassemble pas de lui-même. L’augmentation de l’entropie est donc le passage vers les états les plus probables.
:::
