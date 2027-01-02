---
titolo: "Premier principe de la thermodynamique et transformations"
sommario: "Choisir les signes de la chaleur et du travail, calculer les variations d’énergie interne et représenter les transformations d’un gaz parfait dans un diagramme pression-volume. Établir le bilan énergétique d’un cycle."
---

## Le système et la convention des signes

:::definizione{#sistema titolo="Systèmes fermés et transferts d’énergie"}
Le **système** est la portion de matière choisie pour l’étude. Tout le reste constitue le milieu extérieur. Un système fermé peut échanger de l’énergie sans échanger de matière. Un gaz contenu dans un cylindre fermé par un piston peut recevoir de l’énergie de la paroi chaude et en céder une partie en déplaçant le piston. La paroi mobile fait partie de la frontière du système à travers laquelle s’effectue le transfert.

La chaleur $Q$ est comptée positivement lorsqu’elle entre dans le système. Le travail $W$ est positif lorsque le système fournit du travail au milieu extérieur. Lors d’une détente contre une pression extérieure positive, on a donc $W>0$. Lors d’une compression, le milieu extérieur exerce une force dans le sens du déplacement du piston et transfère de l’énergie au système. Le travail fourni **par le gaz** est donc négatif. Dans ce chapitre, on étudie des systèmes fermés globalement au repos, dont les variations d’énergie cinétique macroscopique et d’énergie potentielle sont négligeables.
:::

:::esempio{titolo="Choisir la frontière du système"}
Un élément chauffant réchauffe le gaz à l’intérieur d’un contenant rigide et isolé. Si le système comprend à la fois le gaz et l’élément, l’énergie entre dans les fils comme travail électrique. Si le système est constitué du gaz seul, l’élément chaud se trouve en dehors de la limite choisie et peut transférer l’énergie au gaz comme chaleur. Le bilan énergétique est écrit après avoir déterminé quels objets appartiennent au système.
:::

:::osservazione{titolo="Cylindre avec piston"}
Dans le diagramme, le gaz occupe la partie de la bouteille située sous le piston. La flèche de chaleur pointée vers le gaz indique $Q>0$, et la flèche de travail pointée vers l’extérieur indique $W>0$. Lorsque le piston monte, le volume augmente et le gaz fonctionne. Lorsque le piston descend, la flèche de travail s’inverse et $W<0$.

::grafico{linee="2,1 2,4.6;5,1 5,4.6;2,1 5,1;2,3 5,3" vettori="3.5,0.1,3.5,0.9,Q;3.5,3.1,3.5,4.4,W" etichette="3.5,2,Gaz" xmin=0 xmax=7 ymin=0 ymax=5.5 assi=0 titolo="La chaleur $Q$ pénètre dans le gaz par la base du cylindre. Le travail $W$ est effectué par le gaz sur le piston."}
:::

:::attenzione
Certains textes utilisent $W$ pour le travail effectué *sur* le gaz et écrire $\Delta U=Q+W$. Avec cette convention, la compression a un travail positif. Un gaz qui reçoit $500\,\mathrm{J}$ sous forme de chaleur et $300\,\mathrm{J}$ sous forme de travail du piston a $\Delta U=800\,\mathrm{J}$ dans les deux conventions. Dans le présent chapitre, $W$ est le travail effectué par le gaz, donc $W=-300\,\mathrm{J}$ et
$$
\Delta U=500\,\mathrm{J}-(-300\,\mathrm{J})=800\,\mathrm{J}.
$$
:::

## Premier principe de la thermodynamique

:::teorema{#primo-principio titolo="Conservation de l’énergie"}
Selon les hypothèses énoncées, la conservation de l’énergie pour un système fermé donne
$$
\Delta U=Q-W,
$$
où $\Delta U=U_f-U_i$ est le changement d’énergie interne, l’énergie microscopique du système. Lorsque le gaz absorbe $800\,\mathrm{J}$ et fait $300\,\mathrm{J}$ de travail, $800\,\mathrm{J}$ entre et $300\,\mathrm{J}$ part. L’énergie interne augmente donc de $500\,\mathrm{J}$.

L’énergie interne est une **fonction d’état** car son changement dépend uniquement des états initiaux et finaux. Le calcul de la chaleur et du travail exige également de connaître le processus qui les relie. Deux mesures indépendantes peuvent être utilisées pour trouver la troisième quantité par $Q=\Delta U+W$ ou $W=Q-\Delta U$.
:::

:::esempio{titolo="Compression avec perte de chaleur"}
Un gaz libère $200\,\mathrm{J}$ et reçoit $500\,\mathrm{J}$ de travail du piston. Avec la convention choisie, $Q=-200\,\mathrm{J}$ et $W=-500\,\mathrm{J}$. Par conséquent
$$
\Delta U=-200\,\mathrm{J}-(-500\,\mathrm{J})=300\,\mathrm{J}.
$$
Le gaz perd de l’énergie à travers la paroi, tandis que le piston lui transfère une plus grande quantité. L’équilibre est positif et l’énergie interne augmente.
:::

:::esempio{titolo="Combinaisons de signes"}
Le solde $\Delta U=Q-W$ donne des résultats différents selon les signes des échanges.
- Avec $Q=+600\,\mathrm{J}$ et $W=+200\,\mathrm{J}$, $\Delta U=+400\,\mathrm{J}$.
- Avec $Q=+200\,\mathrm{J}$ et $W=+600\,\mathrm{J}$, $\Delta U=-400\,\mathrm{J}$. Le gaz fait plus de travail que la chaleur qu’il reçoit, et la différence vient de son énergie interne.
- Avec $Q=0$ et $W=+300\,\mathrm{J}$, $\Delta U=-300\,\mathrm{J}$.
- Avec $Q=-300\,\mathrm{J}$ et $W=0$, $\Delta U=-300\,\mathrm{J}$.

Les deux derniers cas ont le même changement d’énergie interne. Dans le troisième, le gaz perd de l’énergie en faisant du travail, dans le quatrième, il perd en libérant de la chaleur.
:::

:::attenzione
La chaleur absorbée équivaut à l’augmentation de l’énergie interne seulement lorsque le travail total est nul. Dans une expansion isotherme réversible d’un gaz parfait, $\Delta U=0$ et $Q=W>0$. Toute l’énergie reçue sous forme de chaleur est transférée dans l’environnement comme travail.
:::

## Travail sur un diagramme pression-volume

::::teorema{#lavoro-volume titolo="Travail lors d’une détente ou d’une compression"}
Considérer un gaz dans une bouteille avec un piston idéal de masse négligeable et de frottement. La pression externe $p_{\mathrm{est}}$ est constante, et le seul travail est le travail de volume. Le volume de travail effectué par le gaz est $W=p_{\mathrm{est}}(V_f-V_i)$. Si le processus est quasi statique, la pression de gaz $p$ peut être utilisée sur le diagramme $p$-$V$. Le travail est la zone signée sous le chemin, positive pendant l’expansion et négative pendant la compression.

:::dimostrazione
Le piston a la surface $A$ et son déplacement $\Delta x$ est positif vers l’extérieur. La force de résistance sur le piston a une norme $p_{\mathrm{est}}A$, et le changement de volume est $\Delta V=A\Delta x$. Le travail transféré est donc $W=p_{\mathrm{est}}A\Delta x=p_{\mathrm{est}}\Delta V$. Si la pression varie de façon quasi statique, le chemin peut être divisé en étapes de plus en plus petites, sur chacune desquelles le produit $p\Delta V$ est approximatif du travail. La somme de ces produits est la surface signée sous la courbe dans la limite d’une subdivision toujours plus fine. Pour un segment droit, la zone est celle d’un trapèze et égale
$$
W=\frac{p_i+p_f}{2}(V_f-V_i).
$$
:::
::::

:::esempio{titolo="Travail lors d’une détente isobare"}
À $150\,\mathrm{kPa}$ le volume augmente de $1$ à $3\,\mathrm{L}$. Comme $1\,\mathrm{kPa}\cdot\mathrm{L}=10^3\,\mathrm{Pa}\cdot10^{-3}\,\mathrm{m^3}=1\,\mathrm{J}$, le rectangle de hauteur $150\,\mathrm{kPa}$ et la largeur $2\,\mathrm{L}$ donnent directement $W=300\,\mathrm{J}$. La traversée du même segment de compression inverse le signe de l’œuvre parce que $\Delta V=-2\,\mathrm{L}$.

::grafico{linee="1,150 3,150" area="150;0;1;3" punti="1,150,pieno,A;3,150,pieno,B" vettori="1.5,150,2.55,150" xmin=0 xmax=4 ymin=0 ymax=200 nomi="V,p (kPa)" titolo="Le segment de A à B est traversé vers des volumes plus importants. La zone ombragée est $300\,\mathrm{J}$. Le volume est en litres."}
:::

:::esempio{titolo="Travail le long d’un segment de droite"}
Un gaz passe quasi statiquement de $A=(2\,\mathrm{L},240\,\mathrm{kPa})$ à $B=(6\,\mathrm{L},120\,\mathrm{kPa})$ le long d’un segment. La zone sous le segment est celle d’un trapèze avec les bases $240\,\mathrm{kPa}$ et $120\,\mathrm{kPa}$ et la hauteur $4\,\mathrm{L}$. Par conséquent
$$
W=\frac{240+120}{2}\cdot4\,\mathrm{J}=720\,\mathrm{J}.
$$
Le volume augmente, donc le travail est positif. La pression moyenne le long du segment est $180\,\mathrm{kPa}$, une valeur intermédiaire entre ceux aux points de départ, et multipliée par $\Delta V=4\,\mathrm{L}$, elle donne la même $720\,\mathrm{J}$.

::grafico{linee="2,240 6,120" area="300-30*x;0;2;6" punti="2,240,pieno,A;6,120,pieno,B" vettori="3.5,195,4.5,165" xmin=0 xmax=7 ymin=0 ymax=300 nomi="V,p (kPa)" titolo="Le trapèze sous le segment $AB$ a la zone $720\,\mathrm{J}$. Le volume est en litres."}
:::

:::osservazione{titolo="Pression exprimée en atmosphères"}
Si la pression est donnée dans les atmosphères et le volume dans les litres, le produit $1\,\mathrm{atm}\cdot\mathrm{L}$ est d’environ $101.3\,\mathrm{J}$, parce que $1\,\mathrm{atm}\simeq1.013\cdot10^{5}\,\mathrm{Pa}$ et $1\,\mathrm{L}=10^{-3}\,\mathrm{m^3}$. Un gaz qui se développe par $3\,\mathrm{L}$ à la pression constante de $2\,\mathrm{atm}$ fait $6\,\mathrm{atm\cdot L}\simeq608\,\mathrm{J}$.
:::

:::attenzione
Lors d’un processus rapide, la pression interne peut varier de point en point dans le gaz. Dans ce cas, une courbe tracée entre les états d’équilibre initial et final est insuffisante pour trouver le travail. Dans le modèle idéal-piston, la pression extérieure pendant le déplacement est nécessaire.
:::

## Énergie interne et capacités thermiques molaires

:::definizione{#calori-molari titolo="Capacités thermiques molaires à volume et pression constants"}
L’énergie interne d’un gaz parfait dépend uniquement de la température. Si la capacité calorifique molaire à volume constant $C_V$ est approximativement constante dans la plage de température considérée, alors $\Delta U=nC_V\Delta T$, où $n$ est la quantité en moles et $\Delta T=T_f-T_i$. $C_V$ mesure l’énergie qui doit être fournie sous forme de chaleur par mole par kelvin, tandis que le volume est maintenu constant. Un gaz classique idéal monatomique a $C_V=\dfrac{3}{2}R$. Un gaz diatomique idéal avec rotations actives et vibrations négligeables a $C_V\simeq\dfrac{5}{2}R$. Ces capacités molaires sont mesurées en $\mathrm{J/(mol\,K)}$.

Pour une mole de gaz monatomique chauffé par $20\,\mathrm{K}$, avec $R=8.314\,\mathrm{J/(mol\,K)}$, le résultat est $\Delta U=1\cdot\dfrac{3}{2}\cdot8.314\cdot20\,\mathrm{J}\simeq249\,\mathrm{J}$. La chaleur est égale à cette valeur lorsque le gaz est enfermé dans un récipient rigide et ne peut faire que du volume. Un cylindre avec un piston permet également d’échanger des travaux.
:::

:::esempio{titolo="Gaz diatomique"}
Deux moles de gaz parfait diatomique, avec $C_V=\dfrac{5}{2}R$, sont chauffées par $30\,\mathrm{K}$. Le changement de l’énergie interne est
$$
\Delta U=2\cdot\frac{5}{2}\cdot8.314\cdot30\,\mathrm{J}\simeq1247\,\mathrm{J}.
$$
Avec les mêmes moles et la même température, un gaz monatomique aurait $\Delta U=2\cdot\dfrac{3}{2}\cdot8.314\cdot30\,\mathrm{J}\simeq748\,\mathrm{J}$. Les molécules diatomiques stockent également l’énergie en rotation, de sorte que pour le même $\Delta T$ elles ont besoin de plus d’énergie.
:::

:::attenzione
La formule $\Delta U=nC_V\Delta T$ est valable pour tout processus de gaz parfait, non seulement à volume constant. Pour une mole de gaz monatomique chauffé par $100\,\mathrm{K}$ à pression constante, $\Delta U=\dfrac{3}{2}R\cdot100\,\mathrm{K}\simeq1247\,\mathrm{J}$. Le produit $nC_p\Delta T\simeq2079\,\mathrm{J}$ est la chaleur absorbée et dépasse $\Delta U$ car il inclut également le travail d’environ $831\,\mathrm{J}$.
:::

:::richiamo{titolo="Équation d’état du gaz parfait"}
Pour les moles $n$ de gaz parfait avec la pression $p$, volume $V$ et la température absolue $T$, $pV=nRT$ tient, avec $R=8.314\,\mathrm{J/(mol\,K)}$. Si la pression est constante, $p\,\Delta V=nR\,\Delta T$. Voir le chapitre sur la température, la chaleur et les gaz parfaits.
:::

::::teorema{#relazione-mayer titolo="Relation de Mayer"}
Pour un gaz parfait, la capacité calorifique molaire à pression constante $C_p$ et celle à volume constant satisfont $C_p-C_V=R$. Pour la même augmentation de température, le maintien de la pression constante nécessite plus de chaleur parce que le gaz se développe et fonctionne.

:::dimostrazione
Dans un procédé de chauffage isobarique quasi statique, l’équation de l’état donne $p\Delta V=nR\Delta T$. Puisque $nC_p\Delta T$ entre comme chaleur et que le gaz fait $nR\Delta T$ de travail, la première loi donne
$$
nC_V\Delta T=nC_p\Delta T-nR\Delta T.
$$
La division par $n\Delta T$ pour un changement non nul donne $C_V=C_p-R$.
:::
::::

## Transformations isochores et isobares

::::teorema{#isocora-isobara titolo="Deux transformations où une grandeur reste constante"}
Dans un **processus isochorique**, le volume est constant. Si le travail en volume est la seule forme possible de travail, alors $W=0$ et $Q=nC_V\Delta T$. Le segment du diagramme est vertical et a une zone zéro. Avec le volume et la quantité de gaz, $p\propto T$, pour que le changement de pression puisse être utilisé pour trouver le changement de température.

Dans un **Processus isobarique** quasi statique, la pression est constante. Pour un gaz parfait, $W=nR\Delta T$ et $Q=nC_p\Delta T$. Dans le refroidissement isobare, $\Delta T<0$, donc le gaz se contracte, fait des travaux négatifs, et libère la chaleur. Pour une mole de gaz monatomique chauffé de $300$ à $400\,\mathrm{K}$, $\Delta U\simeq1247\,\mathrm{J}$ dans les deux processus. Dans le processus isochorique c’est aussi la chaleur absorbée. Dans le processus isobarique, le travail est d’environ $831\,\mathrm{J}$ et la chaleur est d’environ $2079\,\mathrm{J}$, calculé avant d’arrondir les contributions.

:::dimostrazione
Dans le processus isochorique $\Delta V=0$, donc $W=p\,\Delta V=0$ et la première loi donne $Q=\Delta U$. Pour un gaz parfait $\Delta U=nC_V\Delta T$, donc $Q=nC_V\Delta T$. Dans le processus isobarique quasi statique, l’équation d’état donne $W=p\,\Delta V=nR\,\Delta T$. L’énergie interne change toujours de $\Delta U=nC_V\Delta T$, car elle dépend uniquement de la température. La première loi donne alors
$$
Q=\Delta U+W=n(C_V+R)\Delta T.
$$
La relation de Mayer donne $C_V+R=C_p$, donc $Q=nC_p\Delta T$.
:::
::::

:::esempio{titolo="Chauffage à volume constant"}
Un gaz dans un réservoir rigide passe de $300$ à $450\,\mathrm{K}$ à partir de $100\,\mathrm{kPa}$. Avec volume et quantité constants de gaz, $\dfrac{p_f}{p_i}=\dfrac{T_f}{T_i}=\dfrac{450}{300}=\dfrac{3}{2}$, donc $p_f=150\,\mathrm{kPa}$. Si le gaz est composé de $0.5\,\mathrm{mol}$ de particules monatomiques, la chaleur absorbée est
$$
Q=\Delta U=0.5\cdot\frac{3}{2}\cdot8.314\cdot150\,\mathrm{J}\simeq935\,\mathrm{J}.
$$
:::

:::esempio{titolo="Processus isochoriques et isobariques avec le même changement de température"}
Un gaz parfait monatomique commence par l’état $A=(2\,\mathrm{L},100\,\mathrm{kPa})$. Un processus isochorique le conduit à $B=(2\,\mathrm{L},150\,\mathrm{kPa})$ et un processus isobarique le conduit à $C=(3\,\mathrm{L},100\,\mathrm{kPa})$. Comme $p_BV_B=300\,\mathrm{J}=p_CV_C$, les états $B$ et $C$ ont la même température et dans les deux processus
$$
nR\Delta T=(300-200)\,\mathrm{J}=100\,\mathrm{J},
\qquad
\Delta U=\frac{3}{2}\cdot100\,\mathrm{J}=150\,\mathrm{J}.
$$
Dans le processus isochorique $Q_{AB}=150\,\mathrm{J}$. Dans le processus isobarique, le travail est $W=100\cdot1\,\mathrm{J}=100\,\mathrm{J}$, donc $Q_{AC}=(150+100)\,\mathrm{J}=250\,\mathrm{J}$. La chaleur supplémentaire par rapport au processus isochorique est égale au travail.

::grafico{f="300/x" punti="2,100,pieno,A;2,150,pieno,B;3,100,pieno,C" linee="2,100 2,150;2,100 3,100" vettori="2,115,2,140;2.3,100,2.75,100" xmin=0 xmax=4 ymin=0 ymax=250 nomi="V,p (kPa)" legenda="\text{isotherme }pV=300\,\mathrm{J}" titolo="Les états $B$ et $C$ sont sur la même isotherme et ont la même température. Le volume est en litres."}
:::

:::esempio{#cammini titolo="Mêmes états initial et final, travaux différents"}
Un gaz parfait monatomique passe de $A=(2\,\mathrm{L},100\,\mathrm{kPa})$ à $C=(4\,\mathrm{L},200\,\mathrm{kPa})$. Son changement d’énergie interne peut être calculé même sans connaître $n$ parce que $nR\Delta T=\Delta(pV)$. Par conséquent
$$
\Delta U=\frac32\left(p_CV_C-p_AV_A\right)
=\frac32(800-200)\,\mathrm{J}=900\,\mathrm{J}.
$$

::grafico{linee="2,100 2,200 4,200;2,100 4,100 4,200" punti="2,100,pieno,A;2,200,pieno,B;4,200,pieno,C;4,100,pieno,D" vettori="2,123,2,173;2.5,200,3.5,200;2.5,100,3.5,100;4,123,4,173" xmin=0 xmax=5 ymin=0 ymax=250 nomi="V,p (kPa)" titolo="Les voies A-B-C et A-D-C ont les mêmes paramètres. Le segment horizontal supérieur correspond à un travail plus important. Le volume est en litres."}

Le travail effectué le long du segment isochorique $AB$ est nul. La pression le long du segment isobare $BC$ est de $200\,\mathrm{kPa}$, donc $W_{ABC}=200\cdot2\,\mathrm{J}=400\,\mathrm{J}$. Le long du chemin $ADC$, l’expansion se produit seulement à $100\,\mathrm{kPa}$, donc $W_{ADC}=100\cdot2\,\mathrm{J}=200\,\mathrm{J}$. Dans les deux cas, le gaz doit obtenir la même valeur $900\,\mathrm{J}$ d’énergie interne. L’application de $Q=\Delta U+W$ donne $1300\,\mathrm{J}$ le long de $ABC$ et $1100\,\mathrm{J}$ le long de $ADC$.
:::

## Transformations isothermes et adiabatiques

::::teorema{#isoterma titolo="Transformation isotherme réversible d’un gaz parfait"}
Dans un **processus isotherme**, la température reste constante. Pour un gaz parfait, $\Delta U=0$, donc $Q=W$. Si le processus est réversible, le travail est la zone signée sous l’hyperbole $p=\dfrac{nRT}{V}$ et égale
$$
W=nRT\ln\frac{V_f}{V_i}.
$$
Le rapport de volume est sans dimension, et le logarithme est naturel. À $300\,\mathrm{K}$ une mole de gaz qui double son volume fait $W\simeq1729\,\mathrm{J}$ et absorbe la même chaleur. Si le chemin isotherme est traversé en sens inverse, le rapport de volume est inversé, le logarithme change de signe et le gaz libère la même quantité de chaleur.

:::dimostrazione
Dans chaque état de l’isotherme, la loi sur le gaz donne $p=\dfrac{nRT}{V}$, avec la constante $nRT$. Le travail est la zone signée sous cette courbe entre $V_i$ et $V_f$, donc il est $nRT$ fois la zone sous la courbe $\dfrac{1}{V}$ sur le même intervalle. Puisque la dérivée de $\ln V$ est $\dfrac1V$, cette surface est égale à $\ln V_f-\ln V_i=\ln\dfrac{V_f}{V_i}$. Il s’ensuit que
$$
W=nRT\ln\frac{V_f}{V_i}.
$$
Comme $nRT=p_iV_i$, l’œuvre peut également être écrite $W=p_iV_i\ln\dfrac{V_f}{V_i}$, et pour un gaz parfait $\Delta U=0$ donne $Q=W$.
:::
::::

:::esempio{titolo="Isotherme de 1 à 3 litres"}
Un gaz parfait avec $nRT=600\,\mathrm{J}$ s’étend de façon réversible à température constante de $1$ à $3\,\mathrm{L}$. La pression tombe de $600$ à $200\,\mathrm{kPa}$ et le travail est
$$
W=600\ln3\,\mathrm{J}\simeq659\,\mathrm{J}.
$$
La valeur se situe entre $200\cdot2\,\mathrm{J}=400\,\mathrm{J}$ et $600\cdot2\,\mathrm{J}=1200\,\mathrm{J}$, c’est-à-dire entre le travail de deux processus isobares à la pression minimale et à la pression maximale sur la même plage de volumes.

::grafico{f="600/x" area="600/x;0;1;3" punti="1,600,pieno,A;3,200,pieno,B" xmin=0 xmax=4 ymin=0 ymax=800 nomi="V,p (kPa)" legenda="p=\dfrac{600}{V}" titolo="La zone sous l’hyperbole entre $1$ et $3\,\mathrm{L}$ est $600\ln3\,\mathrm{J}\simeq659\,\mathrm{J}$. Le volume est en litres."}
:::

:::richiamo{titolo="Relation de Mayer"}
Pour un gaz parfait avec une puissance thermique constante $C_V$, la capacité molaire à pression constante satisfait $C_p-C_V=R$. Le rapport $\gamma=\dfrac{C_p}{C_V}$ est donc $1+\dfrac{R}{C_V}$, c’est-à-dire $\dfrac{5}{3}$ pour un gaz monatomique.
:::

::::teorema{#adiabatica titolo="Transformation adiabatique"}
Un processus est **adiabatique** lorsque $Q=0$. La première loi donne $\Delta U=-W$. Un gaz parfait qui se développe et qui fait du travail perd donc de l’énergie interne et se refroidit. Pour une mole de gaz monatomique qui va de $400$ à $300\,\mathrm{K}$ pendant une expansion adiabatique, $\Delta U=\dfrac32 R\cdot(-100\,\mathrm{K})\simeq-1247\,\mathrm{J}$, donc $W\simeq1247\,\mathrm{J}$.

Pour un processus adiabatique *réversible* d’un gaz parfait avec des capacités molaires constantes,
$$
pV^\gamma=\text{constante},
\qquad TV^{\gamma-1}=\text{constante},
\qquad \gamma=\frac{C_p}{C_V}.
$$
La deuxième relation découle de la première parce que $p=\dfrac{nRT}{V}$. Pour un gaz monatomique, $\gamma=\dfrac53$. Si le volume double de façon réversible, le rapport entre la température finale et la température initiale est de $2^{-\frac23}\simeq0.63$. Pour un gaz initialement à $400\,\mathrm{K}$, la température tombe donc à environ $252\,\mathrm{K}$. Les relations entre pression, volume et température exigent une réversibilité, tandis que l’équilibre $\Delta U=-W$ est maintenu pour tout processus adiabatique selon les hypothèses du chapitre.


:::dimostrazione
Pendant une petite étape réversible, le gaz fonctionne $p\,dV$. Comme $Q=0$, la diminution de l’énergie interne satisfait $nC_V\,dT=-p\,dV$. Substituer $p=\dfrac{nRT}{V}$ et diviser par $nT$ donne
$$
C_V\frac{dT}{T}=-R\frac{dV}{V}.
$$
Lorsque les petits pas sont résumés, le terme $\dfrac{dT}{T}$ donne le logarithme du rapport de température parce que la dérivée de $\ln T$ est $\dfrac1T$. Il en va de même pour les volumes. Par conséquent
$$
\ln\frac{T_f}{T_i}=-\frac{R}{C_V}\ln\frac{V_f}{V_i}.
$$
La relation de Mayer donne $\dfrac{R}{C_V}=\gamma-1$. Le passage du logarithme à son argument donne $T_fV_f^{\gamma-1}=T_iV_i^{\gamma-1}$. Puisque $T=\dfrac{pV}{nR}$ avec la constante $n$, le remplacement dans la relation précédente donne également $p_fV_f^\gamma=p_iV_i^\gamma$.
:::

::grafico{f="400/x;400/x^(5/3)" punti="1,400,pieno,A;2,200,pieno,B;2,125.992,pieno,C" xmin=0 xmax=3.1 ymin=0 ymax=500 nomi="V,p (kPa)" legenda="\text{isotherme};\text{adiabatique}" titolo="De l’état A, avec $V=1\,\mathrm{L}$ et $p=400\,\mathrm{kPa}$, l’expansion à $2\,\mathrm{L}$ conduit à une pression plus faible le long de la voie adiabatique réversible parce que le gaz se refroidit. Le volume est en litres."}
::::

:::esempio{titolo="Compression adiabatique réversible"}
Un gaz monatomique idéal à $300\,\mathrm{K}$ est comprimé de façon réversible, sans échange de chaleur, à la moitié de son volume initial. De la relation $TV^{\gamma-1}=\text{constante}$ avec $\gamma=\dfrac{5}{3}$,
$$
\frac{T_f}{T_i}=\left(\frac{V_i}{V_f}\right)^{\frac{2}{3}}=2^{\frac{2}{3}}\simeq1.59,
$$
donc $T_f\simeq476\,\mathrm{K}$. La pression finale est $2^{\frac{5}{3}}\simeq3.17$ fois la pression initiale, car $p_fV_f^\gamma=p_iV_i^\gamma$. Le gaz se réchauffe, puisque le travail reçu augmente entièrement l’énergie interne.
:::

:::esempio{titolo="Calcul du travail adiabatique à partir des variables d’état"}
Un gaz parfait monatomique s’étend de façon réversible et adiabatique de $V_i=1\,\mathrm{L}$ et $p_i=400\,\mathrm{kPa}$ à $V_f=2\,\mathrm{L}$. La pression finale est $p_f=400\cdot2^{-\frac{5}{3}}\,\mathrm{kPa}\simeq126\,\mathrm{kPa}$. Comme $nR\Delta T=\Delta(pV)$ et $\Delta U=\dfrac{3}{2}nR\Delta T$, le travail est
$$
W=-\Delta U=\frac{3}{2}\left(p_iV_i-p_fV_f\right)\simeq\frac{3}{2}(400-252)\,\mathrm{J}\simeq222\,\mathrm{J}.
$$
L’isotherme réversible entre les mêmes volumes donnerait $400\ln2\,\mathrm{J}\simeq277\,\mathrm{J}$. Le processus adiabatique fonctionne moins parce que la pression diminue plus rapidement.
:::

## Cycles et influence du chemin suivi

:::definizione{#ciclo titolo="Bilan énergétique pour un cycle"}
Un **cycle** ramène le système à son état initial. L’énergie interne revient à sa valeur de départ, donc
$$
\Delta U_{\mathrm{cycle}}=0,\qquad Q_{\mathrm{tot}}=W_{\mathrm{tot}}.
$$
Dans le sens horaire, le gaz se développe à la pression $p_h$ et est comprimé à la pression $p_l<p_h$. Soient $V_h$ et $V_l$ indiquent les volumes plus grands et plus petits, respectivement. Les segments horizontaux donnent $p_h(V_h-V_l)$ et $-p_l(V_h-V_l)$. Le travail le long des côtés verticaux est nul. Le travail total est donc la zone fermée, $(p_h-p_l)(V_h-V_l)$. Lorsque le cycle est dans le sens antihoraire, chaque segment est traversé en sens inverse et le travail total change de signe.
:::

:::esempio{titolo="Expansion et compression dans le sens horaire"}
Avec des pressions de $300$ et $100\,\mathrm{kPa}$ et des volumes de $1$ et $3\,\mathrm{L}$, l’expansion donne $W_{\mathrm{esp}}=600\,\mathrm{J}$ et la compression donne $W_{\mathrm{comp}}=-200\,\mathrm{J}$. Les résultats sont $W_{\mathrm{tot}}=400\,\mathrm{J}$ et $Q_{\mathrm{tot}}=400\,\mathrm{J}$. La chaleur nette est la somme signée de tous les transferts de chaleur. Pour le calcul de l’efficacité du moteur thermique, cette valeur est distincte de la chaleur totale absorbée pendant les segments avec $Q>0$.

::grafico{linee="1,100 1,300 3,300 3,100 1,100" area="300;100;1;3" vettori="1,145,1,240;1.45,300,2.55,300;3,250,3,155;2.55,100,1.45,100" xmin=0 xmax=4 ymin=0 ymax=350 nomi="V,p (kPa)" titolo="Dans le cycle dans le sens horaire, la zone du rectangle est le travail net de $400\,\mathrm{J}$. Le volume est en litres."}
:::

:::esempio{titolo="Cycle triangulaire d’un gaz monatomique"}
Un gaz monatomique idéal traverse le cycle $A\to C\to B\to A$ dans le sens horaire, avec $A=(1\,\mathrm{L},100\,\mathrm{kPa})$, $C=(3\,\mathrm{L},300\,\mathrm{kPa})$ et $B=(3\,\mathrm{L},100\,\mathrm{kPa})$. Les produits $pV$ sont $100\,\mathrm{J}$ à $A$, $900\,\mathrm{J}$ à $C$ et $300\,\mathrm{J}$ à $B$.
- Dans les segments $AC$, $W=\dfrac{100+300}{2}\cdot2\,\mathrm{J}=400\,\mathrm{J}$ et $\Delta U=\dfrac{3}{2}(900-100)\,\mathrm{J}=1200\,\mathrm{J}$, donc $Q=1600\,\mathrm{J}$.
- Dans le processus isochorique $CB$, $W=0$ et $\Delta U=\dfrac{3}{2}(300-900)\,\mathrm{J}=-900\,\mathrm{J}$, donc $Q=-900\,\mathrm{J}$.
- Dans le processus isobarique $BA$, $W=100\cdot(-2)\,\mathrm{J}=-200\,\mathrm{J}$ et $\Delta U=\dfrac{3}{2}(100-300)\,\mathrm{J}=-300\,\mathrm{J}$, donc $Q=-500\,\mathrm{J}$.

Les trois changements de la somme de l’énergie interne à zéro. Le travail net est $W_{\mathrm{tot}}=(400-200)\,\mathrm{J}=200\,\mathrm{J}$, égal à la chaleur nette $(1600-900-500)\,\mathrm{J}$ et à la zone du triangle, $\dfrac{1}{2}\cdot2\,\mathrm{L}\cdot200\,\mathrm{kPa}$. Le long de $AC$ le produit $pV$ se développe et le volume augmente, donc sur chaque partie de $\Delta U$ et $W$ sont positifs et la chaleur pénètre sur tout le segment. La chaleur absorbée est donc $1600\,\mathrm{J}$ et le travail net est la fraction $\dfrac{200}{1600}=\dfrac{1}{8}$ de celle-ci.

::grafico{linee="1,100 3,300 3,100 1,100" area="100*x;100;1;3" punti="1,100,pieno,A;3,300,pieno,C;3,100,pieno,B" vettori="1.7,170,2.3,230;3,230,3,170;2.5,100,1.5,100" xmin=0 xmax=4 ymin=0 ymax=350 nomi="V,p (kPa)" titolo="Le cycle $A\to C\to B\to A$ est traversé dans le sens horaire. La zone du triangle est le travail net de $200\,\mathrm{J}$. Le volume est en litres."}
:::

## Transformations réelles et vérification du bilan énergétique

:::osservazione{#controlli titolo="Détente libre et vérification des signes"}
À l’intérieur d’un contenant rigide et isolé, un gaz occupe une chambre, séparée d’une seconde chambre vide. Lorsque la cloison est enlevée, le gaz s’étend dans le vide et le système reste isolé. Parce que l’expansion se produit contre la pression extérieure zéro, $W=0$, et parce que l’isolation empêche l’échange de chaleur, $Q=0$. La première loi donne $\Delta U=0$. Pour un gaz parfait, il s’ensuit également que $\Delta T=0$.

L’expansion libre est adiabatique et irréversible. $\Delta U=-W$ s’applique donc, tandis que $pV^\gamma=\text{constante}$ décrit une classe de processus différente. Si le volume final est deux fois plus grand et que la température est inchangée, la loi idéale sur le gaz donne $p_f=\dfrac12p_i$. Une expansion adiabatique *réversible* entre les mêmes volumes donnerait une pression finale plus faible parce que le gaz refroidirait en faisant du travail.
:::

:::esempio{titolo="Dilatation libre et isotherme entre les mêmes deux états"}
Un gaz parfait commence par $V_i=2\,\mathrm{L}$ et $p_i=200\,\mathrm{kPa}$. Dans une expansion libre isolée jusqu’à un volume final de $4\,\mathrm{L}$, l’énergie interne et la température restent constantes. Le gaz atteint donc $p_f=100\,\mathrm{kPa}$ avec $Q=W=0$. Les mêmes états peuvent également être connectés par un processus isotherme réversible. Son travail est
$$
W=p_iV_i\ln\frac{V_f}{V_i}=400\ln2\,\mathrm{J}\simeq277\,\mathrm{J}.
$$
Le long du chemin isotherme, $277\,\mathrm{J}$ entre comme chaleur et la même quantité laisse travailler. La variation de l’énergie interne est nulle pour les deux processus, comme suit à partir des températures égales à leurs valeurs terminales.
:::

:::esempio{titolo="Isotherme contre une pression extérieure constante"}
Un gaz parfait, en contact avec un réservoir qui maintient la température constante, va de $V_i=2\,\mathrm{L}$ à $p_i=200\,\mathrm{kPa}$ à $V_f=4\,\mathrm{L}$ et $p_f=100\,\mathrm{kPa}$. Le piston se déplace contre une pression extérieure constante de $100\,\mathrm{kPa}$. Le travail est
$$
W=p_{\mathrm{est}}(V_f-V_i)=100\cdot2\,\mathrm{J}=200\,\mathrm{J},
$$
et depuis $\Delta U=0$, la chaleur absorbée est $Q=W=200\,\mathrm{J}$. Les états initial et final sont les mêmes que dans le processus isotherme réversible, qui nécessite $277\,\mathrm{J}$. Le changement d’énergie interne est le même dans les deux processus, alors que le travail et la chaleur dépendent du processus suivi.
:::
