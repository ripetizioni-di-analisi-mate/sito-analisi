---
titolo: "Chaleur et calorimétrie"
sommario: "Distinguer capacité thermique massique et capacité thermique. Calculer une température d’équilibre, une puissance et une quantité de chaleur transférée."
---

## Chaleur et température

:::definizione{#calore titolo="Énergie transférée en raison d’une différence de température"}
La **Chaleur** est l’énergie transférée d’un objet à un autre en raison d’une différence de température. La chaleur passe de l’objet le plus chaud à l’objet le plus froid. On la note $Q$ et on la mesure en joules ($\mathrm J$), l’unité d’énergie du Système international d’unités (SI). Deux objets à la même température n’échangent pas de chaleur, et on dit qu’ils sont en **équilibre thermique**.

Le **système** est l’objet, ou le groupe d’objets, choisi pour l’étude. Le **bilan énergétique** du système recense l’énergie qui y entre et celle qui en sort. Dans ce bilan, on écrit $Q>0$ si le système reçoit de l’énergie sous forme de chaleur et $Q<0$ s’il en cède. Les termes « *absorbé* » et « *libéré* » indiquent à quel objet se rapporte le bilan.
:::

:::osservazione{titolo="Signe de la chaleur échangée dans le bilan"}
Une tasse chaude placée sur une soucoupe plus fraîche lui donne de l’énergie. Pour la tasse, le transfert est négatif, car la tasse perd de l’énergie. Pour la soucoupe, le même transfert est positif, car la soucoupe reçoit de l’énergie. Si le système est la tasse et la soucoupe ensemble, le transfert a lieu à l’intérieur et ne change pas l’énergie totale. Les transferts vers l’air, cependant, traversent la limite du système combiné, c’est-à-dire la surface qui le sépare de ce qui se trouve à l’extérieur.
:::

:::osservazione{#confine-termico titolo="Délimiter le système"}
La **limite** du système est la surface qui le sépare de tout ce qui l’entoure, appelé l’**environnement**. Si le système est juste l’eau dans une tasse, la tasse et l’air se trouvent à l’extérieur de la limite. Comme l’eau se réchauffe, une partie de l’énergie fournie à la tasse et l’eau ensemble restent dans la tasse, de sorte que la mesure de l’énergie fournie à la combinaison ne suffit pas à dire combien d’énergie l’eau reçue.

Si le système est la tasse et l’eau ensemble, l’échange entre la tasse et l’eau est interne et n’apparaît pas dans l’équilibre. Le solde comprend à la place :
- les échanges avec l’air ;
- l’énergie fournie par tout chauffage ;
- toute autre énergie qui franchit la limite choisie.

C’est pourquoi le système est nommé avant que le solde soit écrit, de sorte que chaque contribution soit attribuée à l’objet droit.

Deux procédures différentes peuvent amener la même eau à la même température finale.
- L’eau se réchauffe dans un récipient plus chaud. Dans ce cas, il reçoit de l’énergie comme chaleur, en raison de la différence de température.
- L’eau se réchauffe dans un récipient **isolé**, c’est-à-dire qu’elle n’échange pas de chaleur avec l’extérieur, tandis qu’un agitateur le mélange longtemps. Dans ce cas, il reçoit de l’énergie comme **travail**, c’est-à-dire par la force que l’agitateur exerce pendant qu’il bouge.

Le changement de température peut donc être le même, tandis que la façon dont l’énergie est arrivée est différente. Par conséquent, la chaleur échangée ne se trouve à partir de la variation de température que lorsque le problème indique les autres contributions, par exemple en disant qu’elles sont négligeables.
:::

## Capacité thermique massique

:::teorema{#specifico titolo="Chauffage sans changement de phase"}
Un objet de masse $m$ reste dans le même **phase**, c’est-à-dire qu’il reste solide, liquide ou gazeux, et change de température uniquement parce qu’il échange de la chaleur. La chaleur nécessaire est **proportionnelle** à la masse, c’est-à-dire double la masse nécessite double la chaleur. Il est également proportionnel à la variation de température, donc doubler la hausse nécessite double la chaleur. Enfin, cela dépend du matériel. Avec des signes inclus, la relation est

$$
Q=mc\Delta T,\qquad \Delta T=T_f-T_i.
$$

La lettre grecque $\Delta$ (*delta*) indique un changement, c’est-à-dire la valeur finale moins la valeur initiale. Ici $T_i$ est la température initiale et $T_f$ la température finale. Un changement de $1\,{}^\circ\mathrm C$ (degré Celsius) est égal à un changement de $1\,\mathrm K$ (kelvin), donc $\Delta T$ a la même valeur dans les deux unités. De $10\,{}^\circ\mathrm C$ à $40\,{}^\circ\mathrm C$ on a $\Delta T=(40-10)\,\mathrm K=30\,\mathrm K$.

Le numéro $c$ est la **Capacité thermique spécifique** du matériau. C’est l’énergie nécessaire pour augmenter la température d’un kilogramme de ce matériau par un kelvin, et elle est mesurée en $\mathrm{J/(kg\,K)}$, *joules par kilogramme par kelvin*. La relation se maintient lorsque $c$ est approximativement constante dans la plage de température considérée.

Puisque $m>0$ et $c>0$ pour les matériaux considérés, le signe de $Q$ est le signe de $\Delta T$.
- Si l’objet se réchauffe, $\Delta T>0$ et $Q>0$, c’est-à-dire que la chaleur est absorbée.
- Si l’objet se refroidit, $\Delta T<0$ et le calcul donnent un nombre négatif. La **norme** $|Q|$, c’est-à-dire la valeur sans son signe, est la chaleur libérée.

Pendant un changement d’état, comme la fonte de la glace ou l’ébullition de l’eau, l’objet absorbe la chaleur pendant que sa température reste constante. Par conséquent, la relation $Q=mc\Delta T$ ne s’applique pas dans ce tronçon. Ces cas sont étudiés dans le chapitre sur les changements d’état, avec chaleur latente.
:::

:::esempio{titolo="La même énergie dans le cuivre et l’eau"}
Deux échantillons, c’est-à-dire deux parties de matériau, ont chacun une masse $0.50\,\mathrm{kg}$ et absorbent séparément $2100\,\mathrm J$. L’un est l’eau, avec les symboles chimiques $\mathrm{H_2O}$ et $c=4200\,\mathrm{J/(kg\,K)}$. L’autre est en cuivre, avec les symboles $\mathrm{Cu}$ et $c=400\,\mathrm{J/(kg\,K)}$. Les deux restent dans la même phase. La division des deux côtés de $Q=mc\Delta T$ par $mc$ donne $\Delta T=\dfrac{Q}{mc}$, donc

$$
\Delta T_{\mathrm{H_2O}}=\frac{2100}{0.50\cdot4200}\,\mathrm K=\frac{2100}{2100}\,\mathrm K=1.0\,\mathrm K,\qquad \Delta T_{\mathrm{Cu}}=\frac{2100}{0.50\cdot400}\,\mathrm K=\frac{2100}{200}\,\mathrm K=10.5\,\mathrm K.
$$

Avec la même énergie, le cuivre se réchauffe davantage, car chaque kelvin de montée nécessite $200\,\mathrm J$ pour le cuivre et $2100\,\mathrm J$ pour l’eau. Dans le graphique de $Q$ en kilojoules ($1\,\mathrm{kJ}=1000\,\mathrm J$) contre $\Delta T$, chaque matériau est une droite à travers l’origine, et la droite pour l’eau est la plus raide.

::grafico{f="2.1*x;0.2*x" legenda="\mathrm{H_2O};\mathrm{Cu}" punti="1,2.1,pieno;10.5,2.1,pieno" xmin=0 xmax=12 ymin=0 ymax=4 nomi="ΔT (K),Q (kJ)" titolo="Les deux points à la même hauteur correspondent à 2,1 kJ. Leurs coordonnées horizontales diffèrent."}
:::

:::esempio{titolo="Réchauffement et refroidissement du même échantillon"}
Un échantillon de masse $0.30\,\mathrm{kg}$ a une capacité thermique spécifique $900\,\mathrm{J/(kg\,K)}$ et reste dans la même phase. Chaque kelvin de montée nécessite $0.30\cdot900=270\,\mathrm J$.
- Si elle passe de $10$ à $40\,{}^\circ\mathrm C$, la variation est de $+30\,\mathrm K$ et la chaleur absorbée est de $270\cdot30=+8100\,\mathrm J$.
- Si elle retourne de $40$ à $10\,{}^\circ\mathrm C$, la modification est $-30\,\mathrm K$ et la chaleur est $270\cdot(-30)=-8100\,\mathrm J$.

Le deuxième résultat est valable si la capacité thermique spécifique est la même et qu’il n’y a pas d’autres transferts d’énergie.

Le réchauffement peut également être divisé en deux tronçons, de $10$ à $25\,{}^\circ\mathrm C$ et de $25$ à $40\,{}^\circ\mathrm C$. Chaque stretch s’étend sur $15\,\mathrm K$, donc chaque contribution est $270\cdot15=4050\,\mathrm J$. La somme $4050+4050$ donne $8100\,\mathrm J$, car dans les deux étirements chaque kelvin nécessite le même $270\,\mathrm J$. La **pente** d’une droite est la hauteur de la droite pour chaque unité de mouvement horizontal. Si les mesures montrent que le graphique de la chaleur contre la température a des pentes différentes dans les deux tronçons, chaque tronçon est traité avec son propre nombre de joules par kelvin.
:::

## Capacité thermique

:::definizione{#capacita titolo="La réponse thermique de l’objet entier"}
La **Capacité thermique** $C$ d’un objet est l’énergie que l’objet entier absorbe pour chaque kelvin de hausse de température, dans les conditions indiquées. Il est mesuré en $\mathrm{J/K}$, *joules par kelvin*. Pour un objet **homogène**, c’est-à-dire un objet fait du même matériau à chaque point de la masse $m$, la capacité thermique est la capacité thermique spécifique multipliée par la masse. Le remplacement du produit $mc$ par $C$ dans la relation thermique donne la deuxième équation.

$$
C=mc,\qquad Q=C\Delta T.
$$

Deux parties déjà en équilibre, c’est-à-dire à la même température, se réchauffent ensemble par $\Delta T$. L’énergie totale est $C_1\Delta T+C_2\Delta T$ et la prise en compte de $\Delta T$ donne $(C_1+C_2)\Delta T$. Les capacités thermiques ne s’ajoutent que pour les pièces qui subissent le même changement de température.

Dans un graphique avec $Q$ sur l’axe vertical et $\Delta T$ sur l’axe horizontal, un objet est représenté par une droite à travers l’origine. Sa pente, c’est-à-dire l’augmentation de $Q$ lorsque $\Delta T$ augmente de $1\,\mathrm K$, est la capacité thermique de $\mathrm{J/K}$. Si les axes sont échangés, avec $\Delta T$ vertical et $Q$ horizontal, la pente est $\dfrac1C$ et est mesurée en $\mathrm{K/J}$.
:::

:::esempio{titolo="Distinguer le rôle de l’échantillon de celui du récipient"}
Une masse $0.40\,\mathrm{kg}$ se réchauffe avec son récipient. Le graphique mesuré de $Q$ contre $\Delta T$ a la pente $500\,\mathrm{J/K}$, qui est la capacité thermique de l’échantillon et du récipient ensemble. Le contenant seul a une capacité thermique $80\,\mathrm{J/K}$. La capacité thermique de l’échantillon est donc de $(500-80)\,\mathrm{J/K}=420\,\mathrm{J/K}$. La division par la masse donne $c=\dfrac{420}{0.40}\,\mathrm{J/(kg\,K)}=1050\,\mathrm{J/(kg\,K)}$. L’attribution de la pente entière à l’échantillon donnerait $\dfrac{500}{0.40}\,\mathrm{J/(kg\,K)}=1250\,\mathrm{J/(kg\,K)}$, une valeur trop grande.

::grafico{f="0.5*x;0.42*x;0.08*x" punti="10,5,pieno;10,4.2,pieno;10,0.8,pieno" xmin=0 xmax=12 ymin=0 ymax=7 nomi="ΔT (K),Q (kJ)" legenda="\mathrm{total};\text{échantillon};\text{récipient}" titolo="Pour une augmentation de 10 K, l’échantillon absorbe 4,2 kJ et le réservoir 0,8 kJ."}
:::

:::esempio{#pendenze-calorimetro titolo="Déterminer la capacité thermique massique à partir de deux masses"}
Le même récipient est utilisé, en deux cycles, pour chauffer deux masses différentes du même matériau. Dans chaque essai, la masse et le réservoir ont toujours la même température. La **puissance perdue**, c’est-à-dire l’énergie qui va à l’air chaque seconde, est négligeable, c’est-à-dire si petite qu’on peut l’ignorer. Le graphique de l’apport de chaleur par rapport à la hausse de température commune a comme pente la capacité thermique de la combinaison. Il s’agit de la somme de la capacité thermique du réservoir $C_{\mathrm{rec}}$ et de la capacité thermique de l’échantillon $mc$, $C_{\mathrm{tot}}=C_{\mathrm{rec}}+mc$.
- Avec $m_1=0.20\,\mathrm{kg}$, la pente est $120\,\mathrm{J/K}$.
- Avec $m_2=0.60\,\mathrm{kg}$, la pente est $280\,\mathrm{J/K}$.

De la première course à la seconde, la masse augmente de $(0.60-0.20)\,\mathrm{kg}=0.40\,\mathrm{kg}$ et la pente augmente de $(280-120)\,\mathrm{J/K}=160\,\mathrm{J/K}$. Le terme conteneur est le même dans les deux parcours, de sorte que la soustraction l’élimine et l’augmentation de pente est due seulement à la masse ajoutée. Ensuite, on trouve $C_{\mathrm{rec}}$ à partir du premier essai, en soustrayant la capacité thermique de l’échantillon de la pente.

$$
\begin{aligned}
c&=\frac{280-120}{0.60-0.20}\,\mathrm{J/(kg\,K)}=\frac{160}{0.40}\,\mathrm{J/(kg\,K)}=400\,\mathrm{J/(kg\,K)}\\[6pt]
C_{\mathrm{rec}}&=(120-0.20\cdot 400)\,\mathrm{J/K}=(120-80)\,\mathrm{J/K}=40\,\mathrm{J/K}.
\end{aligned}
$$

Dans la deuxième phase, le conteneur et l’échantillon donnent ensemble $(40+0.60\cdot400)\,\mathrm{J/K}=(40+240)\,\mathrm{J/K}=280\,\mathrm{J/K}$, tel que mesuré. Avec une seule course, on ne trouve que la capacité thermique totale. Pour le diviser entre le récipient et l’échantillon, il faut connaître l’une des deux capacités thermiques ou effectuer une mesure indépendante.

::grafico{f="120*x;280*x" punti="10,1200,pieno;10,2800,pieno" xmin=0 xmax=12 ymin=0 ymax=3500 nomi="ΔT (K),Q (J)" legenda="0.20\,\mathrm{kg};0.60\,\mathrm{kg}" titolo="Chaque pente comprend l’échantillon et le contenant. La soustraction des pentes isole la contribution de 0,40 kg supplémentaire."}
:::

## Équilibre thermique

::::teorema{#equilibrio titolo="Bilan énergétique dans un système isolé"}
Deux objets à différentes températures placés dans la chaleur d’échange de contact jusqu’à ce qu’ils atteignent une température commune $T_f$, appelée la **température d’équilibre**. L’objet 1 a une capacité thermique $C_1>0$ et une température initiale $T_{1,i}$. L’objet 2 a une capacité thermique $C_2>0$ et une température initiale $T_{2,i}$ ; dans les sous-scripts, $i$ représente *initiale*. Il y a trois hypothèses :
- le système est isolé, c’est-à-dire qu’il n’échange pas d’énergie avec l’extérieur ;
- les objets restent dans la même phase ;
- les seuls transferts entre les objets sont les transferts de chaleur.

Alors le solde donne

$$
T_f=\frac{C_1T_{1,i}+C_2T_{2,i}}{C_1+C_2}.
$$

C’est une **moyenne pondérée**, c’est-à-dire une moyenne dans laquelle chaque valeur compte en proportion de son poids, qui est ici la capacité thermique de l’objet. $T_f$ se situe donc entre les deux températures initiales et est plus proche de celle de l’objet avec une plus grande capacité thermique. Si les capacités de chaleur sont égales, le résultat est la moyenne arithmétique $\dfrac{T_{1,i}+T_{2,i}}{2}$. Si les objets sont faits de la même substance, on remplace $C=mc$ et la capacité thermique spécifique s’annule, de sorte que les poids sont les masses. Avec trois ou plus d’objets, un terme par objet est ajouté au numérateur et au dénominateur.

:::dimostrazione
Le système est isolé, de sorte que l’énergie totale ne change pas et que la chaleur libérée par un objet est absorbée par l’autre. Dans les symboles, $Q_1+Q_2=0$. La substitution de $Q_1=C_1(T_f-T_{1,i})$ et $Q_2=C_2(T_f-T_{2,i})$ donne

$$
C_1(T_f-T_{1,i})+C_2(T_f-T_{2,i})=0.
$$

Par la propriété distributive $C_1(T_f-T_{1,i})=C_1T_f-C_1T_{1,i}$, et la même pour le second mandat. Les termes sans $T_f$ sont ensuite déplacés à droite, en changeant leur signe :

$$
C_1T_f+C_2T_f=C_1T_{1,i}+C_2T_{2,i}.
$$

La mise en valeur de $T_f$ à gauche donne $(C_1+C_2)T_f$, et une division par $C_1+C_2$, ce qui est positif et donc pas zéro. Les poids $\dfrac{C_1}{C_1+C_2}$ et $\dfrac{C_2}{C_1+C_2}$ sont positifs et leur somme est $\dfrac{C_1+C_2}{C_1+C_2}=1$. Par conséquent, $T_f$ se situe entre les deux températures initiales.
:::
::::

:::esempio{titolo="Interpréter les deux quantités de chaleur"}
$0.25\,\mathrm{kg}$ d’eau à $60\,{}^\circ\mathrm C$ et $0.75\,\mathrm{kg}$ d’eau à $20\,{}^\circ\mathrm C$ sont mélangés, négligeant le conteneur et l’échange de chaleur avec les environs. La substance est la même, donc les poids sont les masses :

$$
T_f=\frac{0.25\cdot60+0.75\cdot20}{0.25+0.75}\,{}^\circ\mathrm C=\frac{15+15}{1.00}\,{}^\circ\mathrm C=30\,{}^\circ\mathrm C.
$$

La capacité thermique spécifique est commune, de sorte que les deux valeurs de chaleur peuvent être comparées même sans le savoir, en divisant chacune par $c$. Cela donne $\dfrac{Q_1}{c}=0.25\cdot(30-60)\,\mathrm{kg\,K}=-7.5\,\mathrm{kg\,K}$ et $\dfrac{Q_2}{c}=0.75\cdot(30-20)\,\mathrm{kg\,K}=+7.5\,\mathrm{kg\,K}$. Les deux résultats ont la même norme et les mêmes signes opposés, de sorte que l’eau chaude libère exactement l’énergie que l’eau froide absorbe.

Dans le graphique, pour toute température finale $T$, les courbes $0.25\,(60-T)$ et $0.75\,(T-20)$ se rencontrent au point $E$, à $30\,{}^\circ\mathrm C$.

::grafico{curve="t,0.25*(60-t),20,60;t,0.75*(t-20),20,60" punti="30,7.5,pieno,E" xmin=20 xmax=68 ymin=0 ymax=32 nomi="T finale (°C),|Q|/c (kg K)" legenda="\text{libérée};\text{absorbée}" titolo="L’intersection montre la température à laquelle les deux transferts de chaleur ont une norme égale."}
:::

:::teorema{#bilancio-aperto titolo="Quand peut-on utiliser la moyenne des températures ?"}
La température d’équilibre est la moyenne pondérée des températures initiales lorsque trois conditions se maintiennent ensemble :
- la chaleur n’est échangée que dans le système ;
- toutes les parties restent dans la même phase ;
- chaque partie atteint la même température finale.

Si l’énergie atteint le système de l’extérieur et que les autres contributions au solde sont négligeables, la somme des valeurs thermiques des parties est égale à l’énergie **net** $E_{\mathrm{est}}$ reçue de l’extérieur, c’est-à-dire à l’énergie qui est entrée moins l’énergie qui reste. Avec deux parties, une écrit

$$
C_1(T_f-T_{1,i})+C_2(T_f-T_{2,i})=E_{\mathrm{est}}.
$$

Le fait de se résoudre à $T_f$ avec les mêmes étapes que dans le cas isolé donne la moyenne pondérée plus le terme $\dfrac{E_{\mathrm{est}}}{C_1+C_2}$ :

$$
T_f=\frac{C_1T_{1,i}+C_2T_{2,i}}{C_1+C_2}+\frac{E_{\mathrm{est}}}{C_1+C_2}.
$$

Avec plus de parties, le dénominateur est la somme de toutes les capacités thermiques, écrit $\sum_j C_j$ ; la lettre grecque $\Sigma$ (capital *Sigma*) indique une somme. Les capacités thermiques sont positives et sont considérées comme constantes sur les intervalles indiqués. Si un chauffage fournit une certaine énergie et une partie de celle-ci va aux environs, $E_{\mathrm{est}}$ est la différence entre les deux. Par exemple, les pièces avec une capacité thermique totale $400\,\mathrm{J/K}$ qui se réchauffent par $10\,\mathrm K$ reçoivent $400\cdot10=4000\,\mathrm J$. Si le chauffage a fourni $5000\,\mathrm J$, l’autre $5000-4000=1000\,\mathrm J$ est allé à l’environnement.

Deux capacités thermiques sont considérées, $160\,\mathrm{J/K}$ et $640\,\mathrm{J/K}$, à $70$ et à $20\,{}^\circ\mathrm C$. La moyenne pondérée est $\dfrac{160\cdot70+640\cdot20}{800}\,{}^\circ\mathrm C=\dfrac{24000}{800}\,{}^\circ\mathrm C=30\,{}^\circ\mathrm C$. Si $4000\,\mathrm J$ est fourni de l’extérieur pendant le processus, le terme supplémentaire est $\dfrac{4000}{800}\,\mathrm K=5\,\mathrm K$ et $T_f=35\,{}^\circ\mathrm C$. L’objet initialement chaud échange $160\cdot(35-70)\,\mathrm J=-5600\,\mathrm J$, c’est-à-dire qu’il libère $5600\,\mathrm J$. L’objet initialement frais absorbe $640\cdot(35-20)\,\mathrm J=9600\,\mathrm J$. Par conséquent, la somme des deux contributions est de $-5600+9600=+4000\,\mathrm J$, égale à l’énergie fournie de l’extérieur.

Le tableau compare trois essais avec les mêmes capacités thermiques et les mêmes températures initiales. Une énergie nette de $-4\,\mathrm{kJ}$ signifie que $4\,\mathrm{kJ}$ quitte le système. Dans ce cas, la température finale tombe de cinq kelvins, de $30$ à $25\,{}^\circ\mathrm C$, et le corps chaud libère plus d’énergie.

| Énergie nette | Température finale | Contribution du corps chaud |
| --- | --- | --- |
| $-4\,\mathrm{kJ}$ | $25\,{}^\circ\mathrm C$ | $-7.2\,\mathrm{kJ}$ |
| $0\,\mathrm{kJ}$ | $30\,{}^\circ\mathrm C$ | $-6.4\,\mathrm{kJ}$ |
| $+4\,\mathrm{kJ}$ | $35\,{}^\circ\mathrm C$ | $-5.6\,\mathrm{kJ}$ |

Dans le graphique, chaque essai est un point, et les trois points sont en ligne droite. La droite traverse l’axe horizontal à $30\,{}^\circ\mathrm C$, la température d’équilibre sans échange avec l’extérieur.

::grafico{linee="20,-8 45,12" punti="25,-4,pieno;30,0,pieno;35,4,pieno" xmin=19 xmax=46 ymin=-9 ymax=13 nomi="T finale (°C),Énergie nette (kJ)" titolo="L’interception horizontale donne l’équilibre isolé à 30 °C. Atteindre 35 °C prend une entrée nette de 4 kJ."}
:::

## Calorimètres et puissance de chauffage

:::osservazione{#riscaldamento titolo="Tenir compte de tous les corps qui absorbent de l’énergie"}
Un **calorimètre** est un récipient isolé dans lequel des objets sont mis en contact pour mesurer la chaleur qu’ils échangent. Les parois du calorimètre sont également chaudes ou fraîches. Si sa capacité thermique $C_{\mathrm{cal}}$ n’est pas négligeable, le bilan comprend le terme $C_{\mathrm{cal}}(T_f-T_{\mathrm{cal},i})$, où $T_{\mathrm{cal},i}$ est la température initiale du calorimètre.
- Si le calorimètre était en équilibre avec le liquide froid qu’il contient, son terme a le même intervalle de température que le liquide froid. Par conséquent, les deux capacités thermiques peuvent être ajoutées. Avec $0.20\,\mathrm{kg}$ d’eau, de puissance thermique $0.20\cdot4200=840\,\mathrm{J/K}$, dans un calorimètre $160\,\mathrm{J/K}$, le côté froid a une capacité thermique $(840+160)\,\mathrm{J/K}=1000\,\mathrm{J/K}$.
- Si le calorimètre commence à une température différente, un troisième terme est écrit.

La capacité thermique d’un calorimètre est également exprimée par une **masse équivalente d’eau**, c’est-à-dire la masse d’eau ayant la même capacité thermique. Il est trouvé à partir de $m_{\mathrm{eq}}=\dfrac{C_{\mathrm{cal}}}{c_{\mathrm{eau}}}$. Pour $C_{\mathrm{cal}}=420\,\mathrm{J/K}$ et $c_{\mathrm{eau}}=4200\,\mathrm{J/(kg\,K)}$, cela donne $m_{\mathrm{eq}}=0.10\,\mathrm{kg}$.
:::

:::definizione{#potenza-utile titolo="De la puissance au temps"}
La **puissance** est l’énergie transférée chaque seconde. Il est mesuré en watts ($\mathrm W$) et en $1\,\mathrm W=1\,\mathrm{J/s}$, c’est-à-dire une joule par seconde. Un chauffage électrique tire une puissance constante $P$ du secteur, écrit sur l’appareil et appelé la **Puissance nominale**. Seule une partie de cette énergie atteint l’objet chauffé, tandis que le reste va aux environs. L’**efficacité** $\eta$ (lettre grecque *eta*) est le rapport de l’énergie qui atteint l’objet avec l’énergie tirée. C’est un nombre entre $0$ et $1$, souvent écrit en pourcentage : $\eta=0.80$ est le même que $80\%$. La **puissance utile**, c’est-à-dire la puissance qui atteint l’objet, est donc $\eta P$.

Avec une puissance utile constante, dans un temps $t$ l’objet reçoit $Q=\eta Pt$. La division des deux côtés par $\eta P$ donne le temps nécessaire pour transférer $Q$ :

$$
t=\frac{Q}{\eta P}.
$$

Un chauffage $600\,\mathrm W$ avec efficacité $0.75$ transfère $0.75\cdot600=450\,\mathrm J$ à l’objet chaque seconde. Pour que l’objet absorbe $18\,\mathrm{kJ}=18000\,\mathrm J$ prend $\dfrac{18000}{450}\,\mathrm s=40\,\mathrm s$. Dans le même temps, le chauffage tire $600\cdot40=24000\,\mathrm J=24\,\mathrm{kJ}$ du secteur. Si l’efficacité changeait pendant le chauffage, la relation serait utilisée avec une valeur d’efficacité adaptée à chaque intervalle.

::grafico{f="0.6*x;0.45*x" punti="40,24,pieno;40,18,pieno" xmin=0 xmax=50 ymin=0 ymax=31 nomi="t (s),E (kJ)" legenda="\text{entrée};\mathrm{utile}" titolo="En 40 s, il y a 24 kJ d’entrée, dont 18 kJ atteignent le corps."}
:::

:::esempio{#potenze-a-tratti titolo="Puissance utile sur deux intervalles"}
Un chauffage fonctionne pour $40\,\mathrm s$ à $200\,\mathrm W$ avec un rendement $0.70$, puis pour $20\,\mathrm s$ à $350\,\mathrm W$ avec un rendement $0.80$. Dans chaque intervalle, la puissance utile est constante. L’énergie utile de chaque étirement est sa puissance utile multipliée par sa durée.

$$
\begin{aligned}
E_1&=0.70\cdot200\cdot40\,\mathrm J=140\cdot40\,\mathrm J=5600\,\mathrm J\\[6pt]
E_2&=0.80\cdot350\cdot20\,\mathrm J=280\cdot20\,\mathrm J=5600\,\mathrm J.
\end{aligned}
$$

Les deux étirements donnent à l’objet la même contribution, car dans la seconde phase la puissance utile est double ($280$ contre $140\,\mathrm W$) et la durée est moitié ($20$ contre $40\,\mathrm s$). L’objet reçoit $11200\,\mathrm J$ au total. Si sa capacité thermique est de $560\,\mathrm{J/K}$ et inclut déjà tout ce qui chauffe, la température augmente de $\dfrac{11200}{560}\,\mathrm K=20\,\mathrm K$.

On calcule l’énergie fournie comme l’énergie utile, tronçon par tronçon, ce qui donne $200\cdot40+350\cdot20=8000+7000=15000\,\mathrm J$. L’efficacité globale est donc $\dfrac{11200}{15000}\simeq0.747$, où le symbole $\simeq$ est lu *approximativement égal à*. Cette valeur est la moyenne des deux gains d’efficacité pondérés par l’énergie d’entrée de chaque étirement : $\dfrac{0.70\cdot8000+0.80\cdot7000}{15000}=\dfrac{11200}{15000}$.

Dans le graphique de puissance utile contre temps chaque étirement est un rectangle, et sa surface, base temps hauteur, est l’énergie utile de cet étirement.

::grafico{linee="0,140 40,140;40,280 60,280" segmenti="40,140,40,280" poligoni="0,0 40,0 40,140 0,140;40,0 60,0 60,280 40,280" xmin=0 xmax=65 ymin=0 ymax=320 nomi="t (s),P utile (W)" titolo="Les rectangles avec des largeurs de 40 et 20 s ont la même surface. Chaque zone représente 5,6 kJ transféré au corps."}
:::

:::osservazione{#limite-riscaldamento titolo="Température limite avec perte de chaleur"}
Un objet peut continuer à recevoir de l’énergie électrique pendant que sa température reste constante. Cela se produit lorsque la puissance qu’il reçoit est égal à la puissance qu’il donne à l’environnement, appelé la puissance perdu. Un échantillon reçoit $240\,\mathrm W$ et l’air environnant est à $20\,{}^\circ\mathrm C$. L’échantillon donne $8\,\mathrm W$ à l’air pour chaque kelvin de différence entre sa température $T$ et celle de l’air, de sorte que la puissance perdue est $8\,(T-20)\,\mathrm W$.
- À $40\,{}^\circ\mathrm C$, l’échantillon perd $8\cdot20=160\,\mathrm W$, moins que le $240\,\mathrm W$ qu’il reçoit. Son énergie augmente et la température augmente.
- À $50\,{}^\circ\mathrm C$, il perd $8\cdot30=240\,\mathrm W$. La puissance nette est nulle et la température reste constante.
- À une température légèrement plus élevée, les pertes dépasseraient la puissance d’entrée. Par conséquent, la température chuterait à nouveau.

La valeur $50\,{}^\circ\mathrm C$ vient de $8\,(T-20)=240$, c’est-à-dire $T-20=30$. C’est la température **à l’état stable** de l’appareil, celle à laquelle l’objet se dépose, et elle montre si une température cible peut être atteinte. Dans le graphique, les deux droites se rencontrent au point $E$, à $50\,{}^\circ\mathrm C$.

::grafico{f="240;8*(x-20)" punti="50,240,pieno,E" xmin=20 xmax=61 ymin=0 ymax=330 nomi="T (°C),P (W)" legenda="P_{in};P_{disp}" titolo="La perte de chaleur correspond à la puissance d’entrée à 50 °C. À gauche de l’intersection, le corps se réchauffe."}
:::

## Conduction, convection et rayonnement

:::definizione{#trasmissione titolo="Trois façons de transférer l’énergie"}
- Dans l’énergie **conductibilité**, l’énergie passe par un matériau stationnaire, car ses parties plus chaudes le transfèrent aux parties plus froides voisines. C’est ainsi que la poignée d’une cuillère dans la soupe chaude se réchauffe.
- Dans **convection**, un fluide, c’est-à-dire un liquide ou un gaz, se déplace et transporte la matière et l’énergie avec lui. C’est ainsi que l’eau chauffée au fond d’une casserole s’élève et que l’eau plus froide coule.
- Dans **rayonnement**, l’énergie est transportée par des ondes électromagnétiques, comme la lumière, qui se déplacent également dans un vide. C’est ainsi que l’énergie du Soleil atteint la Terre.

Les trois façons d’agir peuvent être ensemble. Un mur, par exemple, conduit l’énergie à travers son intérieur tandis que l’air près de ses faces échange l’énergie par convection.
:::

:::teorema{#parete titolo="Puissance thermique traversant une paroi plane"}
Considérer une paroi plate homogène d’épaisseur $d$ et de surface $A$. Le **conductivité thermique** $k$ est une propriété du matériau et est mesuré en $\mathrm{W/(m\,K)}$. Il indique combien de watts passent à travers un mètre carré d’une couche d’un mètre d’épaisseur lorsque ses faces diffèrent par un kelvin. Les hypothèses sont les suivantes :
- $k$ est approximativement constant ;
- chaque face a la même température à tous ses points, et les deux températures sont maintenues fixes ;
- le mur est en **stabilité**, c’est-à-dire que les températures à l’intérieur ne changent plus avec le temps ;
- les pertes aux bords sont négligeables.

Puis la norme de la puissance conduite, c’est-à-dire de l’énergie traversant le mur chaque seconde, est

$$
P=\frac{kA(T_{\mathrm{chaud}}-T_{\mathrm{froid}})}{d}.
$$

À l’intérieur du mur, la température tombe le long d’une droite depuis la face chaude jusqu’à la face froide. La différence de température divisée par l’épaisseur, $\dfrac{T_{\mathrm{chaud}}-T_{\mathrm{froid}}}{d}$, est la norme du **gradient de température**, c’est-à-dire la pente de cette droite, et elle est mesurée en $\mathrm{K/m}$. La puissance est proportionnelle à la surface et à la différence de température et est **inversement proportionnelle** à l’épaisseur, c’est-à-dire, double l’épaisseur donne la moitié de la puissance. En effet, pour la même différence de température, doubler l’épaisseur réduit de moitié le gradient.

Pour $k=0.04\,\mathrm{W/(m\,K)}$, $A=5\,\mathrm{m^2}$, $d=0.10\,\mathrm m$ et une différence de $20\,\mathrm K$ on obtient

$$
P=\frac{0.04\cdot5\cdot20}{0.10}\,\mathrm W=\frac{4}{0.10}\,\mathrm W=40\,\mathrm W.
$$

La division par la zone donne la puissance traversant chaque mètre carré, $\dfrac{40}{5}=8\,\mathrm{W/m^2}$.

::grafico{linee="0,25 10,5" punti="0,25,pieno;10,5,pieno" xmin=0 xmax=11 ymin=0 ymax=30 nomi="x (cm),T (°C)" titolo="Profil linéaire pour une paroi de 10 cm, entre 25 °C et 5 °C."}
:::

:::osservazione{#resistenza-termica titolo="Couches en série"}
La relation murale peut être écrite $P=\dfrac{T_{\mathrm{chaud}}-T_{\mathrm{froid}}}{R}$ avec $R=\dfrac{d}{kA}$. Le nombre $R$ est la **résistance thermique** de la couche ; il est mesuré en $\mathrm{K/W}$ et indique combien de kelvin de différence sont nécessaires pour faire un watt de passage. De ce fait, la chute de température sur une couche est $\Delta T=PR$.

Deux couches avec la même zone sont **en série** quand la chaleur passe à travers eux l’une après l’autre. En état d’équilibre, la même puissance $P$ traverse chaque couche, car aucune couche ne stocke d’énergie. La chute totale est la somme des gouttes à travers les deux couches, $PR_1+PR_2=P(R_1+R_2)$, donc les résistances ajoutent. Avec $R_1=0.25\,\mathrm{K/W}$, $R_2=0.75\,\mathrm{K/W}$ et une différence totale de $20\,\mathrm K$, on a $P=\dfrac{20}{0.25+0.75}\,\mathrm W=20\,\mathrm W$. Les gouttes à travers les deux couches sont $20\cdot0.25=5\,\mathrm K$ et $20\cdot0.75=15\,\mathrm K$.

Dans le graphique, les couches sont épaisses $4$ et $5\,\mathrm{cm}$. La température tombe de $25$ à $20\,{}^\circ\mathrm C$ dans la première couche et de $20$ à $5\,{}^\circ\mathrm C$ dans la seconde. Le point $I$ est le **interface**, c’est-à-dire la surface de contact entre les deux couches.

::grafico{linee="0,25 4,20 9,5" punti="4,20,pieno,I" xmin=0 xmax=10 ymin=0 ymax=30 nomi="x (cm),T (°C)" titolo="Avec des épaisseurs de 4 et 5 cm, je suis l’interface à 20 °C."}
:::

:::osservazione{#vie-termiche-parallele titolo="Deux voies parallèles pour le transfert thermique"}
Un mur composé de deux sections côte à côte offre deux voies de chauffage, appelées **en parallèle**, car la chaleur traverse une section ou l’autre. Supposons que les faces des deux sections soient à deux températures identiques et que la conduction latérale entre les sections soit négligeable. Ensuite, la différence de température $\Delta T$ est la même pour les deux chemins.
- Avec les résistances $R_1$ et $R_2$, les puissances sont $\dfrac{\Delta T}{R_1}$ et $\dfrac{\Delta T}{R_2}$.
- La perte de chaleur totale est la somme des deux puissances.
- La résistance équivalente, c’est-à-dire la résistance d’un seul mur qui permet la même puissance, est la réciproque de $\dfrac{1}{R_1}+\dfrac{1}{R_2}$.

Une section qui conduit beaucoup plus que le reste du mur est appelée un **pont thermique**.

Avec $\Delta T=18\,\mathrm K$, $R_1=0.60\,\mathrm{K/W}$ et $R_2=1.80\,\mathrm{K/W}$, le premier chemin transfère $\dfrac{18}{0.60}=30\,\mathrm W$ et le second $\dfrac{18}{1.80}=10\,\mathrm W$. Le total est $40\,\mathrm W$, donc la résistance équivalente est $\dfrac{18}{40}\,\mathrm{K/W}=0.45\,\mathrm{K/W}$. Il est plus petit que l’une ou l’autre résistance, car pour la même différence de température la chaleur a deux chemins disponibles. En comparaison, en couches de série, la puissance est commune et les baisses de température s’ajoutent, tandis que en parallèle la différence de température est commune et les puissances s’ajoutent.
:::

:::esempio{#temperatura-interfaccia titolo="Inverser l’ordre des couches d’une paroi"}
Deux couches sont en contact et la zone à travers laquelle la chaleur circule est la même pour les deux. Les faces extérieures sont à $24\,{}^\circ\mathrm C$ et à $-6\,{}^\circ\mathrm C$, donc la différence totale est $24-(-6)=30\,\mathrm K$. La première couche a une résistance $0.20\,\mathrm{K/W}$ et la seconde $1.30\,\mathrm{K/W}$. En état d’équilibre sans pertes latérales, la même énergie traverse les deux couches chaque seconde, de sorte que les résistances s’additionnent et la résistance totale est $0.20+1.30=1.50\,\mathrm{K/W}$. La puissance est $\dfrac{30}{1.50}\,\mathrm W=20\,\mathrm W$. De la face chaude à la surface de contact, la température chute par $20\cdot0.20=4\,\mathrm K$, de sorte que l’interface est à $24-4=20\,{}^\circ\mathrm C$.

L’ordre des couches est maintenant inversé. La résistance totale et les températures des faces extérieures ne changent pas, donc la puissance reste $20\,\mathrm W$. Le premier calque est maintenant $1.30\,\mathrm{K/W}$, donc la goutte à travers elle devient $20\cdot1.30=26\,\mathrm K$ et l’interface atteint $24-26=-2\,{}^\circ\mathrm C$. Par conséquent, une mesure de la température de l’interface distingue deux parois qui transfèrent la même puissance à l’extérieur. Le calcul est maintenu à des températures fixes et une fois l’état d’équilibre atteint. Alors que le mur se refroidit, les deux couches peuvent stocker ou libérer de l’énergie à des vitesses différentes.

Les couches sont épaisses $4\,\mathrm{cm}$ (résistance $0.20\,\mathrm{K/W}$) et épaisses $7\,\mathrm{cm}$ (résistance $1.30\,\mathrm{K/W}$), donc inverser l’ordre déplace l’interface de $4$ à $7\,\mathrm{cm}$. Dans le graphique, les deux droites commencent et se terminent à la même température, tandis que la position et la température de l’interface changent.

::grafico{linee="0,24 4,20 11,-6" segmenti="0,24,7,-2;7,-2,11,-6" punti="4,20,pieno,A;7,-2,pieno,B" xmin=0 xmax=12 ymin=-11 ymax=28 nomi="x (cm),T (°C)" titolo="La trait plein atteint l’interface A à 20 °C. Dans l’ordre inverse, la droite en tirets atteint l’interface B à −2 °C."}
:::
