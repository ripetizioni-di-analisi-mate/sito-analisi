---
titolo: "Conducteurs, condensateurs et diélectriques"
sommario: "Champ nul et répartition des charges à la surface d’un conducteur en équilibre électrostatique. Calcul de la capacité des condensateurs plans, sphériques et cylindriques et de leurs associations. Énergie du champ électrique et effets d’un diélectrique sur la capacité, le champ et l’énergie."
---

## Conducteurs en équilibre électrostatique

Dans ce chapitre, les charges sont immobiles et les conducteurs homogènes. L’espace qui les entoure est vide, sauf lorsqu’on y introduit des diélectriques. Le travail est noté $W$.

:::definizione{#conduttore-in-equilibrio titolo="Conducteur en équilibre électrostatique"}
Un **conducteur** est un matériau qui contient des charges libres de se déplacer en son sein, comme les électrons de conduction d’un métal. Un conducteur est en **équilibre électrostatique** lorsqu’aucune charge en son sein ou à sa surface n’est animée d’un mouvement macroscopique. Lorsqu’on charge un conducteur ou qu’on le place dans un champ extérieur, les charges libres se déplacent. L’équilibre s’établit en un temps très court, que l’on néglige dans les problèmes d’électrostatique. Toutes les propriétés suivantes s’appliquent aux conducteurs à l’équilibre. Elles permettent de déterminer la répartition des charges et le champ électrique sans connaître le mouvement des charges pendant leur redistribution.
:::

::::teorema{#campo-interno-nullo titolo="Champ électrique à l’intérieur d’un conducteur"}
En tout point du matériau constituant un conducteur en équilibre électrostatique, le champ électrique est nul.
$$
\vec{E} = \vec{0} .
$$
Le champ intérieur est zéro même lorsque le conducteur est dans un champ externe $\vec{E}_0$. Les charges libres se répartissent alors à la surface. Les charges négatives s’accumulent du côté d’où arrivent les lignes de $\vec{E}_0$ et les positives du côté opposé. Le champ créé par ces charges, appelé **charges induites**, compense $\vec{E}_0$ dans le matériau. Le phénomène est appelé induction électrostatique, et la charge totale d’un conducteur neutre isolé reste nulle.

:::dimostrazione
Supposons qu’à un point intérieur $P$ le champ soit $\vec{E} \neq \vec{0}$. Une charge libre $q$ située en $P$ subit la force $q\vec{E} \neq \vec{0}$. Elle se met donc en mouvement. Ceci contredit l’hypothèse selon laquelle le conducteur est en équilibre, donc $\vec{E} = \vec{0}$ à chaque point intérieur.
:::
::::

:::richiamo{titolo="Théorème de Gauss"}
Le flux du champ électrique à travers une surface fermée $S$ est égal à la charge $Q_{\text{int}}$ enfermée par $S$ divisée par $\varepsilon_0$ : $\Phi_E = \displaystyle\oint_S \vec{E} \cdot \hat{n}\,dA = \dfrac{Q_{\text{int}}}{\varepsilon_0}$. Voir le sujet sur la loi de Gauss et, pour les intégrales de surface, le sujet sur les surfaces et les flux dans l’analyse mathématique 2.
:::

::::teorema{#carica-sulla-superficie titolo="Charge à la surface d’un conducteur"}
Dans un conducteur en équilibre électrostatique, la densité de charge de volume est nulle à chaque point intérieur, et toute charge nette du conducteur est répartie sur sa surface avec la densité de surface $\sigma$.

Ce résultat montre que pour décrire un conducteur chargé, il suffit de connaître $\sigma$ sur la surface. La distribution de $\sigma$ dépend de la forme du conducteur et des charges voisines ; sur une sphère isolée, par symétrie, elle est uniforme, et une sphère de rayon $R$ avec charge $Q$ a $\sigma = \dfrac{Q}{4\pi R^2}$.

::grafico{unicolore=1 assi=0 uguale=1 poligoni="1.300,0.000 1.293,0.136 1.272,0.270 1.236,0.402 1.188,0.529 1.126,0.650 1.052,0.764 0.966,0.870 0.870,0.966 0.764,1.052 0.650,1.126 0.529,1.188 0.402,1.236 0.270,1.272 0.136,1.293 0.000,1.300 -0.136,1.293 -0.270,1.272 -0.402,1.236 -0.529,1.188 -0.650,1.126 -0.764,1.052 -0.870,0.966 -0.966,0.870 -1.052,0.764 -1.126,0.650 -1.188,0.529 -1.236,0.402 -1.272,0.270 -1.293,0.136 -1.300,0.000 -1.293,-0.136 -1.272,-0.270 -1.236,-0.402 -1.188,-0.529 -1.126,-0.650 -1.052,-0.764 -0.966,-0.870 -0.870,-0.966 -0.764,-1.052 -0.650,-1.126 -0.529,-1.188 -0.402,-1.236 -0.270,-1.272 -0.136,-1.293 -0.000,-1.300 0.136,-1.293 0.270,-1.272 0.402,-1.236 0.529,-1.188 0.650,-1.126 0.764,-1.052 0.870,-0.966 0.966,-0.870 1.052,-0.764 1.126,-0.650 1.188,-0.529 1.236,-0.402 1.272,-0.270 1.293,-0.136 1.300,-0.000" vettori="1.65,0.0,2.45,0.0,E;1.167,1.167,1.732,1.732;0.0,1.65,0.0,2.45;-1.167,1.167,-1.732,1.732;-1.65,0.0,-2.45,0.0;-1.167,-1.167,-1.732,-1.732;-0.0,-1.65,-0.0,-2.45;1.167,-1.167,1.732,-1.732" etichette="1.33,0.30,+;0.96,0.95,+;0.31,1.32,+;-0.45,1.32,+;-1.10,0.95,+;-1.47,0.30,+;-1.47,-0.46,+;-1.10,-1.11,+;-0.45,-1.48,+;0.31,-1.48,+;0.96,-1.11,+;1.33,-0.46,+;-0.4,-0.1,E = 0" xmin=-4 xmax=4 ymin=-2.6 ymax=2.6 titolo="Sphère conductrice chargée en équilibre : la charge se trouve sur la surface, le champ intérieur est nul et le champ extérieur est perpendiculaire à la surface"}

:::dimostrazione
Soit $P$ soit un point à l’intérieur du matériau et que $S$ soit une surface fermée qui enferme $P$ et se trouve entièrement à l’intérieur du matériau. Par le théorème sur le champ à l’intérieur d’un conducteur $\vec{E} = \vec{0}$ à chaque point de $S$, le flux passant par $S$ est donc nul. Par **Théorème de Gauss**, la charge de $S$ est alors zéro. Puisque $S$ peut être choisi arbitrairement petit autour de $P$, la densité de charge de volume à $P$ est nulle. D’où la charge nette, qui est conservée, ne peut être que sur la surface.
:::
::::

:::richiamo{titolo="Différence de potentiel et champ électrique"}
Le champ électrostatique est conservateur, et pour deux points $A$ et $B$, nous avons $V_A - V_B = \displaystyle\int_A^B \vec{E} \cdot d\vec{\ell}$ le long du chemin *n’importe lequel* de $A$ à $B$. Voir le sujet sur le potentiel électrique et, pour les intégrales de ligne, le sujet sur les courbes et les intégrales de ligne dans l’analyse mathématique 2.
:::

::::teorema{#conduttore-equipotenziale titolo="Conducteurs équipotentiels"}
Tous les points d’un conducteur en équilibre électrostatique, intérieur et à la surface, sont au même potentiel. La surface du conducteur est donc une surface d’équipement, et le champ en des points juste à l’extérieur est **perpendiculaire à la surface**.

Une valeur unique du potentiel est donc attribuée au conducteur, au potentiel du conducteur et deux conducteurs reliés par un fil conducteur forment un seul conducteur, de sorte qu’ils atteignent le même potentiel. Cette propriété permet de calculer la répartition de la charge entre les conducteurs connectés.

:::dimostrazione
Soient $A$ et $B$ soient deux points du conducteur, reliés par un chemin qui court à l’intérieur du matériau. Le long du chemin $\vec{E} = \vec{0}$, donc $V_A - V_B = \displaystyle\int_A^B \vec{E} \cdot d\vec{\ell} = 0$. Si le champ juste en dehors de la surface avait un composant tangent à la surface, les charges libres de la surface se déplaceraient le long de celle-ci, contrairement à l’hypothèse d’équilibre ; par conséquent, le champ extérieur est perpendiculaire à la surface, ce qui concorde avec le fait que le champ est perpendiculaire à des surfaces d’équipement.
:::
::::

:::osservazione{#cavita-nel-conduttore titolo="Cavité dans un conducteur et blindage électrostatique"}
Considérer un conducteur avec une cavité à l’intérieur.

- Si la cavité ne contient *pas* de charge, le champ de la cavité est nul et il n’y a aucune charge sur la paroi de la cavité. En effet, une ligne de champ dans la cavité passerait d’une charge positive à une charge négative du mur, et l’intégrale du champ le long de cette ligne serait positive, alors que le mur est équipotentiel. Une enceinte fermée qui conduit isole donc son intérieur des champs extérieurs, et elle est appelée cage **bouclier électrostatique** ou Faraday.
- Si la cavité contient une charge $q$, la charge $-q$ est induite sur la paroi de la cavité. En effet, une surface fermée contenue dans le matériau et entourant la cavité a un flux zéro, donc elle contient une charge totale nulle. Si le conducteur a une charge nette $Q$, la charge $Q + q$ est sur la surface extérieure.

Par exemple, une coque sphérique à commande neutre contenant une charge $q = 5{,}0\,\mathrm{nC}$ porte $-5{,}0\,\mathrm{nC}$ sur la surface intérieure et $+5{,}0\,\mathrm{nC}$ sur la surface extérieure, et à l’extérieur du champ est celle d’une charge $q$ placée au centre de la coque, quelle que soit la position de $q$ dans la cavité.
:::

## Champ à la surface et effet de pointe

::::teorema{#teorema-di-coulomb titolo="Théorème de Coulomb"}
Soit $\sigma$ soit la densité de charge de surface à un point de la surface d’un conducteur en équilibre, et que $\hat{n}$ soit l’unité normale à la surface dirigée vers l’extérieur. En des points juste à l’extérieur, le champ électrique est
$$
\vec{E} = \frac{\sigma}{\varepsilon_0}\,\hat{n} .
$$
Le théorème donne le champ près d’un conducteur de la densité de charge locale, et vice versa ; le champ pointe vers l’extérieur où $\sigma > 0$ et vers l’intérieur où $\sigma < 0$. Par exemple, où $\sigma = 1{,}0\,\mu\mathrm{C/m^2}$ le champ est $E = \dfrac{1{,}0 \cdot 10^{-6}}{8{,}85 \cdot 10^{-12}}\,\mathrm{V/m} \approx 1{,}1 \cdot 10^{5}\,\mathrm{V/m}$.

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 6,2 0,2" linee="0,2 6,2;2.4,1.4 3.6,1.4 3.6,2.6 2.4,2.6 2.4,1.4" vettori="3,2.6,3,3.8,E" etichette="0.33,2.10,+;0.93,2.10,+;1.53,2.10,+;2.13,2.10,+;2.68,2.10,+;3.18,2.10,+;3.73,2.10,+;4.33,2.10,+;4.93,2.10,+;5.53,2.10,+;3.75,2.75,ΔA;0.5,0.8,E = 0;4.3,0.8,conducteur" xmin=-0.2 xmax=6.2 ymin=-0.2 ymax=4.1 titolo="Le petit cylindre avec des bases de la zone $\Delta A$ chevauchant la surface enferme la charge $\sigma\,\Delta A$ ; le flux ne part que par la base extérieure"}

:::dimostrazione
Considérer un petit cylindre avec des bases de la zone $\Delta A$ parallèles à la surface, un juste à l’extérieur et un juste à l’intérieur du conducteur, et une hauteur négligeable. La surface de base est si petite que $\sigma$ et le champ extérieur peuvent être considérés comme constants sur elle. Sur la base intérieure, le champ est nul ; sur la surface latérale, de superficie négligeable, le flux est négligeable ; sur la base extérieure, le champ est perpendiculaire à la surface, par le théorème sur le conducteur d’équipement, donc le flux est $E_n\,\Delta A$, où $E_n$ est la composante de $\vec{E}$ le long de $\hat{n}$. Le cylindre contient la charge $\sigma\,\Delta A$, donc **Théorème de Gauss** donne
$$
E_n\,\Delta A = \frac{\sigma\,\Delta A}{\varepsilon_0}
\quad\Longrightarrow\quad
E_n = \frac{\sigma}{\varepsilon_0} .
$$
:::
::::

:::osservazione{#confronto-piano-carico titolo="Comparaison avec le plan chargé"}
Un plan infini isolé avec densité $\sigma$ produit de chaque côté le champ $\dfrac{\sigma}{2\varepsilon_0}$, comme le montre le sujet sur la loi de Gauss. Près d’un conducteur, le champ est deux fois plus grand, $\dfrac{\sigma}{\varepsilon_0}$, car le champ de la charge locale ajoute à celui de toutes les autres charges du conducteur ; ces charges s’arrangent de sorte que à l’intérieur du conducteur les deux contributions annulent et à l’extérieur elles ajoutent. Le facteur $2$ réapparaît dans la force entre les plaques d’un condensateur.
:::

::::teorema{#potere-delle-punte titolo="Effet de pointe"}
Considérer deux sphères conductrices de rayons $R_1$ et $R_2$, à une distance beaucoup plus grande que les rayons et reliées par un fil conducteur mince, sur lequel la charge est négligeable. À l’équilibre, les densités de charge de surface sont inversement proportionnelles aux rayons :
$$
\frac{\sigma_1}{\sigma_2} = \frac{R_2}{R_1} .
$$
Par le théorème de Coulomb, les champs aux surfaces sont dans le même rapport. Le résultat s’étend qualitativement à un conducteur de toute forme, sur lequel la densité de charge et la résistance au champ sont plus grandes lorsque le rayon de courbure de la surface est plus petit, c’est-à-dire près des points et des bords. Si le champ près d’un point dépasse la force diélectrique de l’air, l’air devient conducteur et le point décharge ; la tige de foudre fonctionne sur ce principe. Avec $R_1 = 1\,\mathrm{cm}$ et $R_2 = 10\,\mathrm{cm}$, nous avons $\sigma_1 = 10\,\sigma_2$.

::grafico{unicolore=1 assi=0 uguale=1 poligoni="0.662,1.346 0.551,1.395 0.436,1.435 0.318,1.466 0.198,1.487 0.077,1.498 -0.045,1.499 -0.166,1.491 -0.286,1.472 -0.405,1.444 -0.520,1.407 -0.632,1.360 -0.741,1.304 -0.844,1.240 -0.942,1.168 -1.033,1.088 -1.118,1.000 -1.195,0.906 -1.265,0.807 -1.326,0.702 -1.378,0.592 -1.422,0.478 -1.456,0.361 -1.480,0.242 -1.495,0.122 -1.500,0.000 -1.495,-0.122 -1.480,-0.242 -1.456,-0.361 -1.422,-0.478 -1.378,-0.592 -1.326,-0.702 -1.265,-0.807 -1.195,-0.906 -1.118,-1.000 -1.033,-1.088 -0.942,-1.168 -0.844,-1.240 -0.741,-1.304 -0.632,-1.360 -0.520,-1.407 -0.405,-1.444 -0.286,-1.472 -0.166,-1.491 -0.045,-1.499 0.077,-1.498 0.198,-1.487 0.318,-1.466 0.436,-1.435 0.551,-1.395 0.662,-1.346 3.4,0" vettori="0.0,1.6,0.0,2.25;-1.131,1.131,-1.591,1.591;-1.6,0.0,-2.25,0.0;-1.131,-1.131,-1.591,-1.591;-0.0,-1.6,-0.0,-2.25;2.075,0.763,2.472,1.57;2.075,-0.763,2.472,-1.57;3.5,0,5.2,0,E" etichette="-0.64,1.50,+;-1.65,0.49,+;-1.65,-0.65,+;-0.64,-1.66,+;2.17,0.68,+;2.17,-0.84,+;2.72,0.41,+;2.72,-0.57,+;3.13,0.21,+;3.13,-0.37,+;3.41,0.14,+" xmin=-2.6 xmax=5.6 ymin=-2.5 ymax=2.5 titolo="Sur un conducteur pointu, la densité de charge et la résistance au champ sont plus grandes lorsque le rayon de courbure est plus petit, c’est-à-dire près du point"}

:::dimostrazione
Les deux sphères et le fil forment un seul conducteur, donc par le théorème sur le conducteur d’équipement ils sont au même potentiel. Comme les sphères sont très éloignées, le potentiel de chacune est celui d’une sphère isolée avec sa propre charge, donc
$$
\frac{k Q_1}{R_1} = \frac{k Q_2}{R_2}
\quad\Longrightarrow\quad
\frac{Q_1}{Q_2} = \frac{R_1}{R_2} .
$$
Les densités sont de $\sigma_i = \dfrac{Q_i}{4\pi R_i^2}$, donc de $\dfrac{\sigma_1}{\sigma_2} = \dfrac{Q_1}{Q_2} \cdot \dfrac{R_2^2}{R_1^2} = \dfrac{R_2}{R_1}$.
:::
::::

## Capacité d’un conducteur et condensateurs

:::definizione{#capacita titolo="Capacité d’un conducteur isolé"}
Considérer un conducteur isolé, loin des autres corps, avec charge $Q$ et potentiel $V$, avec la référence potentielle à l’infini. La **Capacité** du conducteur est
$$
C = \frac{Q}{V} .
$$
Le rapport ne dépend pas de $Q$. En effet, multiplier la charge par un nombre multiplie la densité $\sigma$ à chaque point, le champ et le potentiel par le même nombre, parce que la loi de Coulomb est linéaire dans les charges ; donc $C$ dépend uniquement de la forme et de la taille du conducteur. L’unité est la **Farad**, $1\,\mathrm{F} = 1\,\mathrm{C/V}$, et dans la pratique les sous-multiples $1\,\mu\mathrm{F} = 10^{-6}\,\mathrm{F}$, $1\,\mathrm{nF} = 10^{-9}\,\mathrm{F}$, $1\,\mathrm{pF} = 10^{-12}\,\mathrm{F}$ sont utilisés. La capacité mesure la charge nécessaire pour amener le conducteur à un potentiel donné.
:::

::::teorema{#capacita-sfera titolo="Capacité d’une sphère conductrice"}
Une sphère conductrice isolée du rayon $R$ a une capacité
$$
C = 4\pi\varepsilon_0 R = \frac{R}{k} .
$$
Une sphère de rayon $10\,\mathrm{cm}$ a $C = \dfrac{0{,}10}{8{,}99 \cdot 10^{9}}\,\mathrm{F} \approx 11\,\mathrm{pF}$, et la Terre, avec $R \approx 6{,}37 \cdot 10^{6}\,\mathrm{m}$, a $C \approx 7{,}1 \cdot 10^{-4}\,\mathrm{F}$. Le farad est donc une très grande unité pour conducteurs isolés.

:::dimostrazione
La charge $Q$ est répartie uniformément sur la surface, donc par la loi de Gauss en dehors de la sphère le champ est celui d’une charge ponctuelle $Q$ placée au centre. Le potentiel à la surface, avec référence à l’infini, est donc $V = \dfrac{kQ}{R}$ et $C = \dfrac{Q}{V} = \dfrac{R}{k} = 4\pi\varepsilon_0 R$.
:::
::::

:::definizione{#condensatore titolo="Condensateur"}
Un **condensateur** est un système de deux conducteurs, appelé **armatures**, en induction électrostatique complète, c’est-à-dire disposé de façon à ce que toutes les lignes de champ laissant une extrémité de plaque sur l’autre. Dans ces conditions, les plaques transportent des charges opposées $+Q$ et $-Q$, et la capacité du condensateur est
$$
C = \frac{Q}{\Delta V} ,
$$
où $\Delta V = V_+ - V_- > 0$ est la différence de potentiel entre la plaque positive et la plaque négative et $Q > 0$ est la charge de la plaque positive. Quant au conducteur isolé, $C$ dépend uniquement de la géométrie des plaques et du matériau entre elles. Un condensateur connecté à une source qui maintient la différence de potentiel de charge $\Delta V$ à $Q = C\,\Delta V$ ; les condensateurs servent à stocker la charge et l’énergie dans les circuits, et pour charger et décharger à travers une résistance voir le sujet sur le courant électrique et les circuits à courant continu. Dans les circuits, le condensateur est dessiné en deux segments parallèles.
:::

:::osservazione{#calcolo-capacita titolo="Comment calculer une capacité"}
La capacité d’un condensateur est obtenue en quatre étapes.

1. Attribuer les charges $+Q$ et $-Q$ aux plaques.
2. Calculer le champ entre les plaques, généralement avec la loi de Gauss exploitant la symétrie.
3. Calculer $\Delta V = \displaystyle\int_{+}^{-} \vec{E} \cdot d\vec{\ell}$ le long d’un chemin allant de la plaque positive à la plaque négative.
4. Calculer $C = \dfrac{Q}{\Delta V}$. La charge $Q$ se simplifie, comme le prévoit la définition.

La procédure est appliquée dans les trois cas suivants, et elle peut être répétée pour toute géométrie suffisamment symétrique.
:::

## Condensateurs plans, sphériques et cylindriques

::::teorema{#condensatore-piano titolo="Condensateur plan"}
Considérer deux plaques parallèles plates de la zone $A$, à une distance de $d$ beaucoup plus petite que leurs dimensions, dans le vide, et négligez les effets de bord. La capacité est
$$
C = \frac{\varepsilon_0 A}{d} ,
$$
et entre les plaques, le champ est uniforme, perpendiculaire aux plaques, avec norme
$$
E = \frac{\sigma}{\varepsilon_0} = \frac{\Delta V}{d} , \qquad \sigma = \frac{Q}{A} .
$$
La capacité augmente avec la zone et diminue avec la distance. Avec $A = 1{,}0\,\mathrm{m^2}$ et $d = 1{,}0\,\mathrm{mm}$, on obtient $C = \dfrac{8{,}85 \cdot 10^{-12} \cdot 1{,}0}{1{,}0 \cdot 10^{-3}}\,\mathrm{F} = 8{,}85\,\mathrm{nF}$ ; les capacités de l’ordre d’une microfarade nécessitent donc de grandes surfaces, de petites distances et un diélectrique entre les plaques.

::grafico{unicolore=1 assi=0 uguale=1 linee="1,0 1,3;5,0 5,3" vettori="1.4,0.6,4.6,0.6;1.4,1.2,4.6,1.2;1.4,1.8,4.6,1.8;1.4,2.4,4.6,2.4,E" segmenti="1,-0.35,5,-0.35" etichette="1.08,0.22,+;1.08,0.82,+;1.08,1.42,+;1.08,2.02,+;1.08,2.62,+;4.75,0.22,−;4.75,0.82,−;4.75,1.42,−;4.75,2.02,−;4.75,2.62,−;2.95,-0.75,d;0.6,3.25,+Q;4.75,3.25,−Q" xmin=-0.5 xmax=6.5 ymin=-1 ymax=3.5 titolo="Condensateur de plaque parallèle : les charges $+Q$ et $-Q$ sont situées sur les côtés de face des plaques et entre les plaques le champ est uniforme, $E = \dfrac{\sigma}{\varepsilon_0}$"}

:::dimostrazione
Les charges $\pm Q$ s’arrangent sur les faces des plaques avec des densités uniformes $\pm\sigma$, et chaque côté, traité comme un plan infini, produit un champ de norme $\dfrac{\sigma}{2\varepsilon_0}$, dirigé loin du côté positif et vers le côté négatif. Entre les plaques les deux champs ont la même direction et ajoutent, en dehors ils ont des directions opposées et annulent, donc entre les plaques $E = \dfrac{\sigma}{\varepsilon_0}$, en accord avec **Théorème de Coulomb**. Le champ est uniforme, donc le long d’un segment perpendiculaire aux plaques
$$
\Delta V = \int_{+}^{-} \vec{E} \cdot d\vec{\ell} = E\,d = \frac{Q\,d}{\varepsilon_0 A}
\quad\Longrightarrow\quad
C = \frac{Q}{\Delta V} = \frac{\varepsilon_0 A}{d} .
$$
:::
::::

::::teorema{#condensatore-sferico titolo="Condensateur sphérique"}
Considérer deux plaques sphériques concentriques, une sphère conductrice de rayon $R_1$ et une coque de conduite de rayon intérieur $R_2 > R_1$, avec vide entre les deux. La capacité est
$$
C = 4\pi\varepsilon_0\,\frac{R_1 R_2}{R_2 - R_1} .
$$
Pour $R_2 \to +\infty$ on récupère la capacité de la sphère isolée, $4\pi\varepsilon_0 R_1$. Si la distance $d = R_2 - R_1$ est bien plus petite que $R_1$, nous avons $R_1 R_2 \approx R_1^2$ et $C \approx \dfrac{\varepsilon_0 \cdot 4\pi R_1^2}{d}$, c’est-à-dire la formule du condensateur de plaque parallèle avec la zone de la sphère. Avec $R_1 = 10\,\mathrm{cm}$ et $R_2 = 11\,\mathrm{cm}$, on obtient $C \approx 1{,}2 \cdot 10^{-10}\,\mathrm{F} = 120\,\mathrm{pF}$.

::grafico{f="4/x^2+0*sqrt((x-1)*(2.5-x))" punti="1,4,pieno;2.5,0.64,pieno;1,0,vuoto;2.5,0,vuoto" segmenti="1,0,1,4;2.5,0,2.5,0.64" xmin=0 xmax=3.6 ymin=-0.4 ymax=4.8 nomi="r,E" legenda="E(r)" titolo="Champ d’un condensateur sphérique avec $R_1 = 1$ et $R_2 = 2{,}5$ : $E = \dfrac{Q}{4\pi\varepsilon_0 r^2}$ entre les plaques, zéro pour $r < R_1$ et pour $r > R_2$"}

:::dimostrazione
Attribuer la charge $+Q$ à la sphère intérieure et $-Q$ à la coque. Pour $R_1 < r < R_2$, la surface sphérique du rayon $r$ renferme la charge $Q$, donc par **Théorème de Gauss** et la symétrie sphérique le champ est radial avec la norme $E(r) = \dfrac{Q}{4\pi\varepsilon_0 r^2}$. Intégrer le long d’un rayon,
$$
\Delta V = \int_{R_1}^{R_2} \frac{Q}{4\pi\varepsilon_0 r^2}\,dr = \frac{Q}{4\pi\varepsilon_0} \left( \frac{1}{R_1} - \frac{1}{R_2} \right) = \frac{Q}{4\pi\varepsilon_0}\,\frac{R_2 - R_1}{R_1 R_2} ,
$$
donc $C = \dfrac{Q}{\Delta V} = 4\pi\varepsilon_0\,\dfrac{R_1 R_2}{R_2 - R_1}$.
:::
::::

::::teorema{#condensatore-cilindrico titolo="Condensateur cylindrique"}
Considérer deux plaques cylindriques coaxiales de longueur $\ell$, un cylindre conducteur de rayon $a$ et une coque cylindrique de rayon intérieur $b > a$, avec vide entre et $\ell$ beaucoup plus grand que $b$, de sorte que les effets de bord sont négligeables. La capacité est
$$
C = \frac{2\pi\varepsilon_0\,\ell}{\ln \dfrac{b}{a}} .
$$
La capacité est proportionnelle à la longueur, et la **Capacité par unité de longueur** $\dfrac{C}{\ell}$ dépend uniquement du rapport $\dfrac{b}{a}$. Le modèle décrit le câble coaxial ; avec $b = 2a$ on obtient $\dfrac{C}{\ell} = \dfrac{2\pi \cdot 8{,}85 \cdot 10^{-12}}{\ln 2}\,\mathrm{F/m} \approx 80\,\mathrm{pF/m}$.

:::dimostrazione
Attribuer la charge $+Q$ au cylindre intérieur et $-Q$ à la coque, avec une densité linéaire $\lambda = \dfrac{Q}{\ell}$. Pour $a < r < b$ appliquer **Théorème de Gauss** sur un cylindre coaxial de rayon $r$ et de longueur $h$. Par symétrie, le champ est radial et le flux ne traverse que la surface latérale, donc $E \cdot 2\pi r h = \dfrac{\lambda h}{\varepsilon_0}$ et $E(r) = \dfrac{\lambda}{2\pi\varepsilon_0 r}$. Intégrer le long d’un rayon,
$$
\Delta V = \int_a^b \frac{\lambda}{2\pi\varepsilon_0 r}\,dr = \frac{\lambda}{2\pi\varepsilon_0} \ln\frac{b}{a} = \frac{Q}{2\pi\varepsilon_0\,\ell} \ln\frac{b}{a} ,
$$
donc $C = \dfrac{Q}{\Delta V} = \dfrac{2\pi\varepsilon_0\,\ell}{\ln \dfrac{b}{a}}$.
:::
::::

## Condensateurs en série et en parallèle

::::teorema{#condensatori-in-parallelo titolo="Condensateurs en parallèle"}
Considérer les condensateurs $n$ de capacités $C_1, \dots, C_n$ connectés en **parallèle**, c’est-à-dire les plaques d’un côté reliées au même fil et celles de l’autre côté à un second fil. Le système est équivalent à un condensateur de capacité unique
$$
C_{\text{eq}} = C_1 + C_2 + \dots + C_n .
$$
Tous les condensateurs ont la même différence de potentiel $\Delta V$, et la charge est partagée proportionnellement aux capacités, $Q_i = C_i\,\Delta V$. La capacité équivalente est plus grande que la capacité de chaque condensateur ; deux condensateurs de $2{,}0\,\mu\mathrm{F}$ et $3{,}0\,\mu\mathrm{F}$ en parallèle sont équivalents à $5{,}0\,\mu\mathrm{F}$.

::grafico{assi=0 uguale=1 linee="0,0 0,1.35;-0.2,1.35 0.2,1.35;-0.4,1.65 0.4,1.65;0,1.65 0,3 6,3 6,1.65;5.6,1.65 6.4,1.65;5.6,1.35 6.4,1.35;6,1.35 6,0 0,0;3,3 3,1.65;2.6,1.65 3.4,1.65;2.6,1.35 3.4,1.35;3,1.35 3,0" punti="3,3,pieno;3,0,pieno" etichette="0.5,1.75,+;0.35,1.05,−;-1.05,1.4,ΔV;3.55,1.4,C₁;6.55,1.4,C₂" xmin=-1.4 xmax=7.4 ymin=-0.5 ymax=3.5 titolo="Condensateurs en parallèle : les plaques reliées au même fil sont au même potentiel, donc tous les condensateurs ont le même $\Delta V$"}

:::dimostrazione
Les plaques reliées au même fil forment un seul conducteur, donc par le théorème sur le conducteur d’équipement, elles sont au même potentiel ; par conséquent, chaque condensateur a le même $\Delta V$ et la charge $Q_i = C_i\,\Delta V$. La charge totale fournie par la source est
$$
Q = Q_1 + \dots + Q_n = (C_1 + \dots + C_n)\,\Delta V ,
$$
et le rapport $\dfrac{Q}{\Delta V}$ est la somme des capacités.
:::
::::

::::teorema{#condensatori-in-serie titolo="Condensateurs en série"}
Considérer les condensateurs $n$, initialement non chargés, des capacités $C_1, \dots, C_n$ connectées en **série**, c’est-à-dire l’un après l’autre, avec la plaque négative de chacune connectée à la plaque positive de la suivante. Le système est équivalent à un condensateur de capacité $C_{\text{eq}}$ avec
$$
\frac{1}{C_{\text{eq}}} = \frac{1}{C_1} + \frac{1}{C_2} + \dots + \frac{1}{C_n} .
$$
Tous les condensateurs ont la même charge $Q$ et la différence de potentiel est partagée en proportion inverse des capacités, $\Delta V_i = \dfrac{Q}{C_i}$, donc le condensateur avec la plus petite capacité a la tension la plus élevée. La capacité équivalente est inférieure à la plus petite des capacités ; pour deux condensateurs $C_{\text{eq}} = \dfrac{C_1 C_2}{C_1 + C_2}$, et pour $2{,}0\,\mu\mathrm{F}$ et $3{,}0\,\mu\mathrm{F}$, on obtient $1{,}2\,\mu\mathrm{F}$.

::grafico{assi=0 uguale=1 linee="0,0 0,1.35;-0.2,1.35 0.2,1.35;-0.4,1.65 0.4,1.65;0,1.65 0,3 2.35,3;2.35,2.6 2.35,3.4;2.65,2.6 2.65,3.4;2.65,3 4.35,3;4.35,2.6 4.35,3.4;4.65,2.6 4.65,3.4;4.65,3 6,3 6,0 0,0" etichette="0.5,1.75,+;0.35,1.05,−;-1.05,1.4,ΔV;2.25,3.65,C₁;4.25,3.65,C₂;2.0,3.1,+;2.85,3.1,−;4.0,3.1,+;4.85,3.1,−" xmin=-1.4 xmax=7 ymin=-0.5 ymax=4.1 titolo="Condensateurs en série : les plaques intérieures, reliées entre elles et isolées, forment un conducteur neutre, donc tous les condensateurs ont la même charge $Q$"}

:::dimostrazione
La plaque négative d’un condensateur et la plaque positive du suivant, avec le fil qui les relie, forment un conducteur isolé, initialement non chargé, donc avec une charge totale nulle par conservation de la charge. Si l’armature positive du premier condensateur reçoit la charge $Q$, son armature négative porte la charge $-Q$ par influence électrostatique totale. L’armature positive du deuxième condensateur porte donc la charge $+Q$, et ainsi de suite. Chaque condensateur porte donc la charge $Q$. Les différences de potentiel s’ajoutent à la série,
$$
\Delta V = \Delta V_1 + \dots + \Delta V_n = Q \left( \frac{1}{C_1} + \dots + \frac{1}{C_n} \right) ,
$$
et $\dfrac{\Delta V}{Q} = \dfrac{1}{C_{\text{eq}}}$ donne la réclamation.
:::
::::

:::esempio{titolo="Réduction d’un réseau de condensateurs"}
Un condensateur $C_1 = 3{,}0\,\mu\mathrm{F}$ est connecté en série avec la combinaison parallèle de $C_2 = 2{,}0\,\mu\mathrm{F}$ et $C_3 = 4{,}0\,\mu\mathrm{F}$, et la différence de potentiel de $\Delta V = 12\,\mathrm{V}$ est appliquée sur l’ensemble du réseau. D’abord la combinaison parallèle est remplacée par $C_{23} = C_2 + C_3 = 6{,}0\,\mu\mathrm{F}$, puis la série par
$$
C_{\text{eq}} = \frac{C_1 C_{23}}{C_1 + C_{23}} = \frac{3{,}0 \cdot 6{,}0}{9{,}0}\,\mu\mathrm{F} = 2{,}0\,\mu\mathrm{F} .
$$
La charge fournie par la source est $Q = C_{\text{eq}}\,\Delta V = 24\,\mu\mathrm{C}$, et c’est aussi la charge de $C_1$ et de la combinaison parallèle. $\Delta V_1 = \dfrac{24}{3{,}0}\,\mathrm{V} = 8{,}0\,\mathrm{V}$ et la combinaison parallèle ont donc $\Delta V_{23} = 4{,}0\,\mathrm{V}$, à partir de laquelle $Q_2 = 8{,}0\,\mu\mathrm{C}$ et $Q_3 = 16\,\mu\mathrm{C}$. En d’autres termes, le réseau est rétrogradé, du condensateur équivalent aux condensateurs individuels.
:::

## Énergie du condensateur et du champ électrique

::::teorema{#energia-condensatore titolo="Énergie d’un condensateur chargé"}
Un condensateur de capacité $C$ avec charge $Q$ et différence de potentiel $\Delta V$ stocke l’énergie potentielle électrique
$$
U = \frac{Q^2}{2C} = \frac{1}{2} C\,\Delta V^2 = \frac{1}{2} Q\,\Delta V .
$$
L’énergie est égale au travail nécessaire pour charger le condensateur, et elle est retournée lorsque le condensateur se décharge, par exemple dans le flash d’une caméra. Parmi les trois formes, celle qui convient est celle qui contient la quantité qui reste constante dans le problème : $\dfrac{Q^2}{2C}$ pour un condensateur isolé, $\dfrac{1}{2} C\,\Delta V^2$ pour un condensateur connecté à une source. Un condensateur $100\,\mu\mathrm{F}$ dans les magasins $50\,\mathrm{V}$ $U = \dfrac{1}{2} \cdot 100 \cdot 10^{-6} \cdot 50^2\,\mathrm{J} = 0{,}125\,\mathrm{J}$.

::grafico{f="2*x+0*sqrt(x*(3-x))" area="2*x;0;0;3" segmenti="3,0,3,6;0,6,3,6" punti="3,6,pieno" etichette="1.9,1.4,U" xmin=-0.4 xmax=4 ymin=-0.6 ymax=7.4 nomi="q,ΔV" legenda="\Delta V(q)" titolo="Pendant la charge $\Delta V = \dfrac{q}{C}$ pousse linéairement avec $q$ ; le travail pour amener la charge de $0$ à $Q$ est la zone du triangle, $\dfrac{1}{2} Q\,\Delta V$"}

:::dimostrazione
Le condensateur est chargé en transportant en petites quantités $dq$ du négatif à la plaque positive. Lorsque la charge de la plaque positive est de $q$, la différence de potentiel est de $\dfrac{q}{C}$, donc le travail de transport de $dq$ contre la force électrique est de $dW = \dfrac{q}{C}\,dq$. Le travail total à faire de $q = 0$ à $q = Q$ est
$$
W = \int_0^Q \frac{q}{C}\,dq = \frac{Q^2}{2C} ,
$$
et ce travail reste stocké comme énergie potentielle $U$. Les deux autres formes suivent en remplaçant $Q = C\,\Delta V$.
:::
::::

::::teorema{#densita-energia titolo="Densité d’énergie du champ électrique"}
Dans une région d’espace vide où il y a le champ électrique $\vec{E}$, l’énergie par unité de volume est
$$
u = \frac{1}{2} \varepsilon_0 E^2 ,
$$
qui est mesurée en $\mathrm{J/m^3}$. On peut donc penser à l’énergie d’un système de charges tel qu’il est distribué dans la région occupée par le champ, avec la densité $u$, et on l’obtient en intégrant $u$ sur le volume. La formule est dérivée pour le condensateur de plaque parallèle et tient pour tout champ électrostatique dans le vide. Où $E = 1{,}0 \cdot 10^{6}\,\mathrm{V/m}$ nous avons $u = \dfrac{1}{2} \cdot 8{,}85 \cdot 10^{-12} \cdot 10^{12}\,\mathrm{J/m^3} \approx 4{,}4\,\mathrm{J/m^3}$.

:::dimostrazione
Dans un condensateur en plaques parallèles, le champ est uniforme et se limite au volume $A\,d$ entre les plaques. Comme $C = \dfrac{\varepsilon_0 A}{d}$ et $\Delta V = E\,d$, l’énergie du condensateur est
$$
U = \frac{1}{2} \frac{\varepsilon_0 A}{d}\,(E\,d)^2 = \frac{1}{2} \varepsilon_0 E^2 \cdot A\,d ,
$$
donc l’énergie par unité de volume est $u = \dfrac{U}{A\,d} = \dfrac{1}{2} \varepsilon_0 E^2$.
:::
::::

::::teorema{#forza-tra-armature titolo="Force entre les armatures d’un condensateur plan"}
Les plaques d’un condensateur de plaque parallèle avec charge $Q$ s’attirent mutuellement avec une force d’intensité
$$
F = \frac{Q^2}{2\varepsilon_0 A} = \frac{1}{2} \varepsilon_0 E^2 A .
$$
La force égale la densité énergétique par rapport à la surface, et elle correspond au champ $\dfrac{\sigma}{2\varepsilon_0}$ produit par une seule plaque, agissant sur la charge $Q$ de l’autre ; en effet, le champ $\dfrac{\sigma}{\varepsilon_0}$ total inclut également la contribution de la plaque sur laquelle la force agit, et une plaque n’exerce aucune force sur elle-même. Avec $A = 0{,}010\,\mathrm{m^2}$ et $Q = 0{,}10\,\mu\mathrm{C}$, on obtient $F = \dfrac{(1{,}0 \cdot 10^{-7})^2}{2 \cdot 8{,}85 \cdot 10^{-12} \cdot 0{,}010}\,\mathrm{N} \approx 0{,}056\,\mathrm{N}$.

:::dimostrazione
Considérer le condensateur isolé, donc avec la constante $Q$, et déplacez lentement une plaque par $dx$ avec une force externe qui équilibre l’attraction. L’énergie avec les plaques à distance $x$ est $U(x) = \dfrac{Q^2}{2C} = \dfrac{Q^2\,x}{2\varepsilon_0 A}$. Le travail de la force externe, $F\,dx$, égale l’augmentation de l’énergie $dU$, parce que le condensateur est isolé et aucune source ne fonctionne ;
$$
F = \frac{dU}{dx} = \frac{Q^2}{2\varepsilon_0 A} ,
$$
et avec $Q = \sigma A = \varepsilon_0 E A$ on obtient $F = \dfrac{1}{2} \varepsilon_0 E^2 A$.
:::
::::

## Diélectriques

:::teorema{#condensatore-con-dielettrico titolo="Condensateur avec diélectrique"}
C’est une loi expérimentale. Si l’espace entre les plaques d’un condensateur de capacité $C_0$ dans le vide est de *complètement* rempli par un isolant isotrope homogène, appelé un **diélectrique**, la capacité devient
$$
C = \varepsilon_r\,C_0 , \qquad \varepsilon_r \geq 1 ,
$$
où $\varepsilon_r$ est un nombre qui dépend uniquement du matériau, quelle que soit la forme du condensateur. La loi permet d’obtenir des capacités plus grandes pour les mêmes dimensions, et pour cette raison, les condensateurs réels contiennent un diélectrique. Par exemple, un condensateur $10\,\mathrm{pF}$ sous vide rempli de Teflon, avec $\varepsilon_r \approx 2{,}1$, a une capacité $21\,\mathrm{pF}$.
:::

:::definizione{#costante-dielettrica-relativa titolo="Permittivité relative"}
Le nombre $\varepsilon_r$ sans dimension dans la loi du condensateur avec un diélectrique est appelé le **permittivité relative** du matériau, et le produit $\varepsilon = \varepsilon_0\,\varepsilon_r$ est appelé la permistivité absolue. L’aspiration a $\varepsilon_r = 1$, air $\varepsilon_r \approx 1{,}0006$, polyéthylène $\varepsilon_r \approx 2{,}3$, valeurs de verre approximativement entre $4$ et $10$ et eau $\varepsilon_r \approx 80$. Puisque $\varepsilon_r$ de l’air diffère de $1$ par moins d’une partie sur mille, dans les problèmes l’air est traité comme vide. La capacité d’un condensateur rempli d’un diélectrique est obtenue en remplaçant $\varepsilon_0$ par $\varepsilon$ ; par exemple, un condensateur à plaque parallèle rempli a $C = \dfrac{\varepsilon_0 \varepsilon_r A}{d}$.
:::

:::osservazione{#polarizzazione titolo="Polarisation du diélectrique"}
Dans un diélectrique, les charges ne sont *pas* libres de se déplacer sur des distances macroscopiques. Dans un champ électrique, cependant, chaque molécule se déforme ou s’oriente et devient un petit dipôle aligné sur le champ ; le diélectrique est dit être **polarisée**. A l’intérieur d’un diélectrique homogène, les charges des dipôles voisins se compensent, tandis que sur les faces adjacentes aux plaques il reste une couche de **charges de polarisation**, négative près de la plaque positive et positive près de la plaque négative. Le champ créé par ces charges s’oppose à celui des charges libres des armatures et réduit le champ résultant. Pour le dipôle dans un champ électrique, voir le sujet sur le champ électrique.
:::

::::teorema{#campo-nel-dielettrico titolo="Champ électrique et charges de polarisation"}
Considérer un condensateur de plaque parallèle avec densité de charge libre $\sigma$ sur les plaques, complètement rempli par un diélectrique avec la permittivité relative $\varepsilon_r$, et soit $E_0 = \dfrac{\sigma}{\varepsilon_0}$ être le champ qui existerait dans le vide avec la même charge. Dans le diélectrique le champ et la densité des charges de polarisation sont
$$
E = \frac{E_0}{\varepsilon_r} = \frac{\sigma}{\varepsilon_0 \varepsilon_r} ,
\qquad
\sigma_p = \sigma \left( 1 - \frac{1}{\varepsilon_r} \right) .
$$
La densité $\sigma_p$ est inférieure à $\sigma$, donc le champ est réduit sans disparaître ; dans la limite $\varepsilon_r \to +\infty$, on aurait un champ $\sigma_p = \sigma$ et zéro, comme dans un conducteur. Pour la même raison, deux charges ponctuelles immergées dans un diélectrique s’attirent ou se repoussent l’une l’autre avec une force $\varepsilon_r$ fois plus faible que dans le vide, et la densité d’énergie dans le diélectrique est $u = \dfrac{1}{2} \varepsilon_0 \varepsilon_r E^2$.

::grafico{unicolore=1 assi=0 uguale=1 poligoni="1,0 5,0 5,3 1,3" linee="1,0 1,3;5,0 5,3" vettori="1.85,0.3,4.15,0.3;1.85,1.5,4.15,1.5,E;1.85,2.7,4.15,2.7" etichette="1.08,0.22,+;1.08,0.82,+;1.08,1.42,+;1.08,2.02,+;1.08,2.62,+;4.75,0.22,−;4.75,0.82,−;4.75,1.42,−;4.75,2.02,−;4.75,2.62,−;1.43,0.52,−;1.43,1.12,−;1.43,1.72,−;1.43,2.32,−;4.41,0.52,+;4.41,1.12,+;4.41,1.72,+;4.41,2.32,+;0.7,3.3,σ;1.25,3.3,−σₚ;4.25,3.3,+σₚ;4.85,3.3,−σ" xmin=-0.5 xmax=6.5 ymin=-0.3 ymax=3.7 titolo="Diélectrique polarisé : la polarisation charge $\mp\sigma_p$ sur les faces adjacentes aux plaques, réduisant le champ à $E = \dfrac{E_0}{\varepsilon_r}$"}

:::dimostrazione
Pour la même charge $Q$, par la loi du condensateur avec un diélectrique, la différence de potentiel est $\Delta V = \dfrac{Q}{\varepsilon_r C_0} = \dfrac{\Delta V_0}{\varepsilon_r}$. Le champ est uniforme, donc $E = \dfrac{\Delta V}{d} = \dfrac{E_0}{\varepsilon_r}$. Ensuite, appliquer **Théorème de Gauss** sur un petit cylindre avec une base à l’intérieur de la plaque positive et l’autre dans le diélectrique. La charge enfermée par unité de surface est la somme de la charge libre surfacique de l’armature, $\sigma$, et de la charge surfacique de polarisation sur la face du diélectrique, $-\sigma_p$. On obtient donc
$$
E = \frac{\sigma - \sigma_p}{\varepsilon_0}
\quad\Longrightarrow\quad
\sigma_p = \sigma - \varepsilon_0 E = \sigma - \frac{\sigma}{\varepsilon_r} = \sigma \left( 1 - \frac{1}{\varepsilon_r} \right) .
$$
:::
::::

:::osservazione{#inserimento-del-dielettrico titolo="Insertion d’un diélectrique à charge constante ou à tension constante"}
Lorsqu’un diélectrique est inséré jusqu’à ce qu’il remplisse un condensateur chargé, l’effet dépend de la quantité restant constante.

- Condensateur isolé : la charge $Q$ reste constante, donc $\Delta V$ et $E$ deviennent $\varepsilon_r$ fois plus petits et l’énergie $U = \dfrac{Q^2}{2C}$ devient $\dfrac{U_0}{\varepsilon_r}$. L’énergie diminue parce que le champ tire le diélectrique à l’intérieur et fait un travail positif sur elle.
- Condensateur connecté à une source : la différence de potentiel $\Delta V$ reste constante, donc le champ $E = \dfrac{\Delta V}{d}$ reste inchangé, la charge devient $\varepsilon_r Q_0$ et l’énergie $U = \dfrac{1}{2} C\,\Delta V^2$ devient $\varepsilon_r U_0$. La source déplace la charge $(\varepsilon_r - 1)\,Q_0$ et effectue le travail $W_{\text{gen}} = \Delta V\,(\varepsilon_r - 1)\,Q_0$, qui est le double de l’augmentation d’énergie ; la moitié du travail va au champ et la moitié est le travail effectué par le champ sur le diélectrique à son entrée.
:::

:::definizione{#rigidita-dielettrica titolo="Rigidité diélectrique"}
La **résistance diélectrique** d’un isolant est la norme maximale $E_{\max}$ du champ électrique que le matériau supporte sans être conduit. Au-delà de cette valeur, un déversement se produit dans le matériau, et le condensateur est endommagé ou décharge. Pour l’air dans des conditions normales $E_{\max} \approx 3 \cdot 10^{6}\,\mathrm{V/m}$. Dans un condensateur en plaques parallèles, la différence maximale de potentiel qui peut être appliquée est $\Delta V_{\max} = E_{\max}\,d$ ; avec $1{,}0\,\mathrm{mm}$ d’air on obtient environ $3\,\mathrm{kV}$. Les diélectriques solides utilisés dans les condensateurs ont généralement une résistance diélectrique plus élevée que l’air, et augmentent donc à la fois la capacité et la tension de fonctionnement.
:::

## Condensateurs partiellement remplis

::::teorema{#condensatore-parzialmente-riempito titolo="Lame diélectrique parallèle aux armatures"}
Dans un condensateur de plaque parallèle de la zone $A$ et de la séparation $d$, avec des effets de bord négligeables, insérer une dalle diélectrique avec la permittivité relative $\varepsilon_r$, l’épaisseur $s < d$ et la surface $A$, parallèlement aux plaques. La capacité devient
$$
C = \frac{\varepsilon_0 A}{d - s + \dfrac{s}{\varepsilon_r}} .
$$
La capacité dépend uniquement de l’épaisseur de la dalle, et sa position entre les plaques est sans importance. Le condensateur est équivalent à deux condensateurs en série, un de l’épaisseur $d - s$ sous vide et un de l’épaisseur $s$ rempli de diélectrique. Avec $s = \dfrac{d}{2}$ et $\varepsilon_r = 3$, on obtient $C = \dfrac{\varepsilon_0 A}{\dfrac{d}{2} + \dfrac{d}{6}} = \dfrac{3}{2}\,C_0$.

::grafico{unicolore=1 assi=0 uguale=1 poligoni="3,0 5,0 5,3 3,3" linee="1,0 1,3;5,0 5,3" vettori="1.15,0.4,2.85,0.4;1.15,1.1,2.85,1.1;1.15,1.8,2.85,1.8;1.15,2.5,2.85,2.5,E₀;3.15,0.75,4.85,0.75;3.15,2.15,4.85,2.15,E" segmenti="1,-0.35,3,-0.35;3,-0.35,5,-0.35" etichette="1.75,-0.75,d − s;3.95,-0.75,s;3.9,1.35,εᵣ" xmin=-0.5 xmax=6.5 ymin=-1 ymax=3.4 titolo="Plaque diélectrique d’épaisseur $s$ parallèle aux plaques : le champ est $E_0$ sous vide et $E = \dfrac{E_0}{\varepsilon_r}$ dans la plaque"}

:::dimostrazione
La charge libre $\pm Q$ des armatures a pour densité surfacique $\sigma = \dfrac{Q}{A}$. Dans le vide, le champ est $E_0 = \dfrac{\sigma}{\varepsilon_0}$ et dans la dalle, par le théorème sur les charges de champ et de polarisation, il est $\dfrac{E_0}{\varepsilon_r}$. Ajouter les contributions des étirements sous vide, de l’épaisseur totale $d - s$, et de l’étirement dans la dalle,
$$
\Delta V = E_0\,(d - s) + \frac{E_0}{\varepsilon_r}\,s = \frac{Q}{\varepsilon_0 A} \left( d - s + \frac{s}{\varepsilon_r} \right) ,
$$
et $C = \dfrac{Q}{\Delta V}$ donne la réclamation. La position de la dalle ne change que la façon dont l’étirement en vide est divisé, et non sa longueur totale $d - s$.
:::
::::

::::teorema{#dielettrico-affiancato titolo="Diélectrique occupant une partie de la surface"}
Dans un condensateur de plaque parallèle de la zone $A$ et de séparation $d$, un diélectrique avec la permittivité relative $\varepsilon_r$ remplit toute l’épaisseur sur une partie $A_1$ de la zone, tandis que la partie restante $A_2 = A - A_1$ est vide. La capacité est
$$
C = \frac{\varepsilon_0 \left( A_2 + \varepsilon_r A_1 \right)}{d} .
$$
Le condensateur est équivalent à deux condensateurs en parallèle. Le champ est identique dans les deux régions et vaut $E = \dfrac{\Delta V}{d}$. En revanche, la densité surfacique de charge libre sur les armatures vaut $\varepsilon_0 E$ dans la région vide et $\varepsilon_r \varepsilon_0 E$ dans celle contenant le diélectrique. Si le diélectrique occupe la moitié de la zone, $C = \dfrac{1 + \varepsilon_r}{2}\,C_0$.

:::dimostrazione
Les deux parties partagent les plaques, donc elles ont la même différence de potentiel $\Delta V$ ; par conséquent, elles sont deux condensateurs en parallèle, des capacités $\dfrac{\varepsilon_0 \varepsilon_r A_1}{d}$ et $\dfrac{\varepsilon_0 A_2}{d}$. Par le théorème sur **condensateurs en parallèle** la capacité est la somme des deux.
:::
::::

:::osservazione{#lastra-conduttrice titolo="Lame conductrice entre les armatures"}
Si une dalle *conduite* d’épaisseur $s$ et de surface $A$ non chargée est insérée parallèlement aux plaques, entre les plaques d’un condensateur de plaque parallèle, le champ de la dalle est nul et les charges $-Q$ et $+Q$ sont induites sur ses faces. Le condensateur est équivalent à deux condensateurs sous vide en série, avec des épaisseurs qui s’additionnent jusqu’à $d - s$, donc
$$
C = \frac{\varepsilon_0 A}{d - s} ,
$$
Quelle que soit la position de la dalle. Le même résultat est obtenu à partir de la formule de la dalle diélectrique dans la limite $\varepsilon_r \to +\infty$, ce qui correspond au fait qu’un conducteur annule complètement le champ à l’intérieur.
:::
