---
titolo: "Géométrie plane et triangles"
sommario: "Segments, angles, cas d’égalité des triangles et constructions géométriques. Démonstrations et recherche de contre-exemples."
---

## Points, droites et segments

:::definizione{#concetti titolo="Partir de deux points distincts"}

Une **droite** est un sentier droit qui continue sans fin dans les deux sens. Les points sont nommés avec des lettres majuscules. Par deux points distincts $A$ et $B$, c’est-à-dire deux points qui ne coïncident pas, il y a exactement une droite, appelée droite $AB$.

Les deux mêmes points déterminent également :

- le **Rayon** commençant à $A$ et passant par $B$ est la partie de la droite qui commence à $A$ et continue sans fin sur le côté de $B$. Le point $A$ est l’**origine** du rayon ;
- le **Débat** $AB$ est la partie de la droite composée de $A$, $B$, et les points entre eux. Les points $A$ et $B$ sont les **les paramètres** du segment.

La notation $AB$ indique le segment et, dans une égalité telle que $AB=6$, sa longueur, mesurée par exemple en centimètres (symbole $\mathrm{cm}$). La **distance** entre deux points est la longueur du segment qui les rejoint.

Trois points ou plus sont **collinéaire** s’ils appartiennent à la même droite.

Un point $M$ du segment $AB$ le divise en parties $AM$ et $MB$, et la longueur du segment est la somme de leurs longueurs :

$$
AB=AM+MB.
$$

La **Moyenne** de $AB$ est le point $M$ du segment pour lequel $AM=MB$. Chaque partie est donc la moitié du segment :

$$
AM=MB=\frac{AB}{2}.
$$

::grafico{assi=0 uguale=1 xmin=-0.8 xmax=8.8 ymin=-0.85 ymax=0.85 linee="0,0 8,0" punti="0,0;3,0;6,0;8,0" etichette="0,-0.44,A;3,-0.44,M;6,-0.44,B;8,-0.44,C;1.5,0.36,3;4.5,0.36,3;7,0.36,2" titolo="$M$ est le point médian de $AB$, et $AC=AB+BC$"}

Dans les figures $AB=6$ et $M$ est le point médian de $AB$, donc $AM=MB=\dfrac{6}{2}=3$. Le point $B$ se situe entre $A$ et $C$, donc $AC=AB+BC=6+2=8$.

Sachant seulement que $A,B,C$ sont collinéaires laisse ouvrir l’ordre des points sur la ligne, sur laquelle dépend la somme à écrire. Si $C$ se situe entre $A$ et $B$, alors $AB=AC+CB$. Avec $AB=8$ et $AC=5$, si $C$ se situe entre $A$ et $B$, alors $BC=8-5=3$, alors que si $A$ se situe entre $B$ et $C$, alors $BC=8+5=13$.

Dans la définition du point médian, il est nécessaire d’appartenir au segment, car il y a aussi des points de la droite $AB$ à la même distance de $A$ et de $B$.

:::

## Relations entre angles<span id="relations-dangle"></span>

::::teorema{#regole titolo="Angles complémentaires, supplémentaires et opposés par le sommet"}

Un **angle** est la partie du plan entre deux rayons qui ont la même origine. Les deux rayons sont les **côtés** de l’angle et leur origine commune est le **sommet**. La **mesure** d’un angle indique la distance entre les côtés ouverts et est exprimé en degrés (symbole $^\circ$).

Les angles sont nommés avec les lettres grecques en minuscules $\alpha$ (alpha), $\beta$ (bêta), $\gamma$ (gamma), $\delta$ (delta). L’angle avec le sommet $O$ dont les côtés passent par $A$ et $B$ est écrit $\widehat{AOB}$, avec la lettre du sommet au milieu. Deux angles sont **Congruent** s’ils ont la même mesure. Deux segments sont congruents s’ils ont la même longueur.

Les angles sont nommés selon leur mesure.

- Un angle **aiguë** est inférieur à $90^\circ$, par exemple $40^\circ$.
- Un angle **droite** mesure $90^\circ$.
- Un angle **Œufs** est supérieur à $90^\circ$ et inférieur à $180^\circ$, par exemple $130^\circ$.
- Un angle **droit** mesure $180^\circ$. Ses côtés sont **rayons opposés**, c’est-à-dire deux rayons de même origine qui forment ensemble une droite.
- Une mesure **plein tour** $360^\circ$.

Les relations suivantes se maintiennent entre deux angles.

- Deux angles sont **complémentaire** si leurs mesures s’ajoutent à $90^\circ$. Les angles de $23^\circ$ et $67^\circ$ sont complémentaires, car $23^\circ+67^\circ=90^\circ$.
- Deux angles sont **supplémentaire** si leurs mesures s’ajoutent à $180^\circ$.
- Deux angles sont **consécutive** s’ils ont le même sommet et un côté en commun, et se trouvent sur les côtés opposés de ce côté commun.
- Deux angles forment un **paire linéaire** s’ils sont consécutifs et leurs deux autres côtés sont des rayons opposés. Ensemble, ils forment un angle plat, de sorte que les deux angles d’une paire d’angles adjacents supplémentaires sont supplémentaires.
- Deux droites **entre les deux**, c’est-à-dire deux droites qui se rencontrent à un point exactement, forment quatre angles autour de ce point. Deux de ces angles sont **angles opposés par le sommet** si les côtés de l’un sont les rayons opposés aux côtés de l’autre. Deux angles opposés par le sommet sont congruents.

Deux droites sont **perpendiculaire** si elles se rencontrent formant quatre angles droits.

:::dimostrazione

Dans la figure, les deux droites se rencontrent à $O$. Les angles $\alpha$ et $\gamma$ sont des angles opposés par le sommet, et l’angle $\beta$ forme une paire d’angles adjacents supplémentaires avec chacun d’eux.

Les angles $\alpha$ et $\beta$ forment une paire d’angles adjacents supplémentaires, donc $\alpha+\beta=180^\circ$. Les angles $\beta$ et $\gamma$ forment également une paire d’angles adjacents supplémentaires, donc $\beta+\gamma=180^\circ$. Les deux sommes sont donc égales, $\alpha+\beta=\beta+\gamma$, et la soustraction de $\beta$ à gauche et à droite du signe égal laisse $\alpha=\gamma$.

Le raisonnement est également valable lorsque les deux droites sont perpendiculaires et que les quatre angles mesurent $90^\circ$.

:::

::grafico{assi=0 uguale=1 xmin=-3 xmax=3 ymin=-2.25 ymax=2.25 linee="-2.7,0 2.7,0;-2.4,-1.75 2.4,1.75" punti="0,0" etichette="1.35,0.43,α;-0.28,1.05,β;-1.35,-0.58,γ;0.3,-0.25,O" titolo="Les angles $\alpha$ et $\gamma$ sont chacun supplémentaires à $\beta$"}

::::

:::esempio{titolo="Bissectrices et angles adjacents supplémentaires"}

Le **bisectoriel** d’un angle est le rayon qui commence au sommet, se trouve à l’intérieur de l’angle, et le divise en deux angles congruents. Si l’angle mesure $68^\circ$, chaque partie mesure $\dfrac{68^\circ}{2}=34^\circ$.

L’extension d’un côté de l’angle $68^\circ$ au-delà du sommet donne l’angle qui forme une paire d’angles adjacents supplémentaires avec lui, c’est-à-dire son supplément, qui mesure $180^\circ-68^\circ=112^\circ$. Son bissectrice le divise en deux parties de $\dfrac{112^\circ}{2}=56^\circ$.

L’angle entre les deux bisecteurs est constitué des deux moitiés à côté du côté partagé, donc il mesure $34^\circ+56^\circ=90^\circ$.

:::

## Triangles et critères d’égalité

:::definizione{titolo="Sommets et correspondance"}

Un **triangle** est la figure formée par trois points non collinéaires, le **verticilles**, et les trois segments qui les rejoignent, les **côtés**. Le triangle avec les sommets $A$, $B$, $C$ est écrit $ABC$. Ses **angles intérieurs** ont leurs sommets à $A$, $B$ et $C$. L’angle à $A$ est écrit $\widehat A$ ou $\widehat{BAC}$.

Chaque côté est **opposé** le sommet qui ne lui appartient pas et l’angle à ce sommet. Le côté $BC$ est opposé au sommet $A$. Le **périmètre** est la somme des longueurs des trois côtés. Un triangle avec des côtés de $3$, $4$ et $5$ centimètres a un périmètre $3+4+5=12\,\mathrm{cm}$.

Par ses côtés, un triangle est

- **Échelle** si les trois côtés ont des longueurs différentes, comme $3$, $4$, $5$ ;
- **isocèles** si au moins deux côtés sont congruents, comme $5$, $5$, $6$ ;
- **équilatéral** si les trois côtés sont congruents, comme $4$, $4$, $4$. Un triangle équilatéral est donc aussi isocèle.

Par ses angles, un triangle est

- **aiguë** si les trois angles sont aigus ;
- **droite** si un angle est un angle droit. Les deux côtés qui forment l’angle droit sont appelés **cathètes**, et le côté opposé à l’angle droit est appelé **hypoténuse** ;
- **Œufs** si un angle est obtus.

Deux triangles sont **Congruent** s’ils peuvent être placés l’un sur l’autre de façon à coïncider point par point. Ceci est fait avec **mouvements rigides**, qui laisse les longueurs et l’angle ne change pas : la translation (la figure glisse sans tourner), la rotation autour d’un point, et la réflexion sur une droite, comme dans un miroir. Les côtés et les angles qui coïncident lorsque les triangles sont placés l’un sur l’autre sont appelés **correspondant** et sont congruents.

Le symbole $\cong$ est libellé comme suit : « est conforme à ». Dans la notation $ABC\cong DEF$, l’ordre des lettres indique les sommets correspondants. Sommet $A$ correspond à $D$, $B$ à $E$, et $C$ à $F$. Par conséquent, le côté $AB$ correspond à $DE$, le côté $BC$ à $EF$, et le côté $AC$ à $DF$. La même congruence est également écrite $BCA\cong EFD$, car l’ordre des sommets a changé de la même manière dans les deux triangles.

:::

::::teorema{#metodo titolo="Données suffisantes pour la congruence"}

Un triangle comporte six éléments, trois côtés et trois angles. Un **critère de congruence** est un ensemble de trois égalités entre les éléments correspondants qui suffit pour conclure que deux triangles sont congruents. Chacun des trois critères a une abréviation dans laquelle S représente le côté et A représente l’angle. L’ordre des lettres indique la position des éléments. Dans le SAS, l’angle se situe entre les deux côtés, et dans le ASA, le côté se situe entre les deux angles.

| Critère | Données à vérifier |
|---|---|
| Côté angle, SAS | Deux côtés et l’angle inclus |
| Angle côté angle, ASA | Un côté et les deux angles à ses extrémités |
| Côté côté, SSS | Les trois côtés |

L’**Angle inclus** entre deux côtés est l’angle dont le sommet est le point commun aux deux côtés. Dans le triangle $ABC$, l’angle compris entre $AB$ et $AC$ est l’angle à $A$.

Les égalités concernent toujours les éléments correspondants. Une fois la congruence établie, les trois autres paires d’éléments correspondants sont également congruentes.

:::dimostrazione

L’idée est de montrer que les données de chaque critère ne laissent qu’une seule position possible pour le troisième sommet.

Un côté du premier triangle est placé sur le côté correspondant du second, qui a la même longueur. La droite de ce côté divise le plan en deux parties, appelées **demi-plans**. Les troisièmes sommets des deux triangles sont introduits dans le même demi-plan, reflétant l’un des triangles au-dessus de cette droite si nécessaire.

- **SAS. - Oui.** L’angle inclus fixe le rayon, en commençant par un point d’arrêt du côté correspondant, sur lequel se trouve le second côté. Sur un rayon, il n’y a qu’un seul point à une distance donnée de l’origine. La longueur du deuxième côté fixe donc le troisième sommet.
- **ASA.** Les deux angles aux extrémités du côté correspondant fixent deux rayons, l’un commençant à chaque extrémité. Deux rayons, couchés sur des droites différentes, ont au plus un point en commun, c’est-à-dire un ou aucun. Un point commun existe, car les triangles existent, et ce point est le troisième sommet.
- **SSS.** Les longueurs des deux autres côtés sont les distances entre le troisième sommet et les deux extrémités du côté correspondant. Le **cercle** avec centre $P$ et rayon $r$ est composé des points à la distance $r$ de $P$. Le troisième sommet appartient donc à deux cercles, dont les centres sont les deux extrémités et dont les rayons sont les deux longueurs. Deux de ces cercles ont au plus un point commun dans chaque demi-plan. Les deux points, un dans chaque demi-plan, sont des images miroirs sur la droite du côté, de sorte que les deux triangles obtenus sont congruents.

Dans les trois cas, les troisièmes sommets coïncident, de sorte que les deux triangles se trouvent exactement l’un sur l’autre et sont donc congruents.

:::

::::

:::esempio{titolo="Côtés et sommets correspondants"}

Dans les deux triangles de la première figure, $AB=DE=3$, $AC=DF=2$, et les angles aux $A$ et $D$ sont des angles droits. Chacun des deux angles de droite est inclus entre les deux côtés, donc par SAS nous avons $ABC\cong DEF$. Les côtés $BC$ et $EF$ rejoignent les sommets correspondants, donc $BC=EF$, même sans connaître leur longueur.

::grafico{assi=0 uguale=1 xmin=-0.9 xmax=9 ymin=-0.85 ymax=2.9 linee="0,0 3,0 0,2 0,0;5,0 8,0 5,2 5,0;0,0.25 0.25,0.25 0.25,0;5,0.25 5.25,0.25 5.25,0" punti="0,0;3,0;0,2;5,0;8,0;5,2" etichette="-0.15,-0.42,A;3.1,-0.42,B;-0.18,2.35,C;4.85,-0.42,D;8.1,-0.42,E;4.82,2.35,F;1.5,-0.42,3;6.5,-0.42,3;-0.45,1,2;4.55,1,2" titolo="Les angles droits sont compris entre les deux côtés donnés"}

La deuxième figure montre la construction d’un triangle avec le côté $AB=6$ et les deux autres côtés de la longueur $5$. Le troisième sommet est à la distance $5$ de $A$ et de $B$, donc il appartient aux deux cercles de rayon $5$ avec les centres $A$ et $B$. La figure ne montre que deux arcs. Il y a deux points communs, $C$ au-dessus de la droite $AB$ et $C'$ (lire « C prime ») au-dessous de celle-ci.

Les triangles $ABC$ et $ABC'$ ont des côtés de longueur $6$, $5$ et $5$. Par SSS, ils sont congruents. Les deux triangles sont des images miroirs sur la droite $AB$, c’est-à-dire une réflexion sur cette droite place l’un sur l’autre.

::grafico{assi=0 uguale=1 xmin=-0.7 xmax=6.75 ymin=-4.8 ymax=4.8 curve="5*cos(t),5*sin(t),-1.04,1.04;6+5*cos(t),5*sin(t),2.1,4.18" linee="0,0 6,0 3,4 0,0;0,0 3,-4 6,0" punti="0,0;6,0;3,4;3,-4" etichette="-0.25,0.04,A;6.25,0.04,B;3,4.4,C;3,-4.55,C′" titolo="Pour le SSS, les deux intersections donnent des triangles congruents"}

:::

:::attenzione{titolo="Deux côtés et un angle non inclus"}

Deux côtés et un angle qui n’est *pas* inclus entre eux ne suffisent pas pour la congruence. Ceci est démontré par un **contre-exemple**, c’est-à-dire un cas où les données sont égales et la conclusion est fausse.

Sur un rayon commençant à $A$, prenez les points $B_1$, $H$, $B_2$ dans cet ordre, avec $AH=5$ et $HB_1=HB_2=4$. D’où $AB_1=5-4=1$ et $AB_2=5+4=9$. Sur la perpendiculaire au rayon à $H$, prendre un point $C$ avec $HC=3$.

Les triangles $HB_1C$ et $HB_2C$ ont des côtés $HC$ communs, des côtés congruents $HB_1$ et $HB_2$, et des angles droits à $H$. Chaque angle droit est inclus entre les deux côtés considérés. Par SAS les deux triangles sont congruents, donc $CB_1=CB_2$.

Maintenant, comparez les triangles $AB_1C$ et $AB_2C$. Ils ont les côtés $AC$ en commun, les côtés congruents $CB_1$ et $CB_2$, et l’angle à $A$ en commun. Les deux côtés égaux se rencontrent cependant au sommet $C$, de sorte que l’angle à $A$ n’est pas l’angle inclus et SAS ne s’applique pas. Les troisièmes côtés sont différents, $AB_1=1$ et $AB_2=9$, d’où les deux triangles ne sont pas congruents.

::grafico{assi=0 uguale=1 xmin=-0.8 xmax=9.9 ymin=-0.85 ymax=3.8 linee="0,0 9,0;0,0 5,3 1,0;5,3 9,0;5,0.23 5.23,0.23 5.23,0" segmenti="5,0,5,3" punti="0,0;1,0;5,0;9,0;5,3" etichette="-0.14,-0.4,A;1,-0.47,B_1;5,-0.44,H;9,-0.47,B_2;5,3.36,C" titolo="Les deux choix pour $B$ donnent des bases différentes avec le même angle à $A$"}

Trois angles égaux ne suffisent pas non plus. Deux triangles équilatéral avec les côtés $3$ et $6$ ont tous les angles correspondants de la même mesure et les périmètres différents, $9$ et $18$. Les trois angles fixent la forme du triangle et laissent sa taille libre.

:::

## Somme des angles d’un triangle et angles extérieurs

::::teorema{#esempi titolo="Un angle plat dans chaque triangle"}

Dans chaque triangle, les trois angles intérieurs ajoutent à $180^\circ$, c’est-à-dire un angle plat. Si les angles intérieurs sont $\alpha$, $\beta$ et $\gamma$, alors

$$
\alpha+\beta+\gamma=180^\circ.
$$

Chaque angle intérieur a une mesure supérieure à $0^\circ$.

Un **angle extérieur** d’un triangle est l’angle formé par un côté et l’extension d’un autre côté au-delà de leur sommet commun. Il forme une paire d’angles adjacents supplémentaires avec l’angle intérieur au même sommet. Chaque angle extérieur correspond à la somme des deux angles intérieurs qui ne sont pas adjacents à celui-ci. Dans la deuxième figure, l’angle extérieur à $B$ est indiqué par la lettre grecque $\varepsilon$ (épsilon), et

$$
\varepsilon=\alpha+\gamma.
$$

:::dimostrazione

Deux droites sont **parallèle** si elles sont dans le même plan et ne se rencontrent pas. Lorsqu’une troisième droite traverse deux droites parallèles, deux angles qui se trouvent entre les parallèles, sur les côtés opposés de la troisième droite et avec des sommets différents, sont appelés **angles intérieurs alternés** et sont congruents.

Dans la première figure, la droite parallèle à la $AB$ latérale est tracée par $C$. La droite $AC$ croise les deux parallèles, et l’angle $\alpha$ à $A$ et l’angle à $C$ entre le parallèle et $AC$, à gauche de $AC$, sont des angles intérieurs alternés. Cet angle mesure donc $\alpha$. De la même manière, avec la droite $BC$, l’angle à $C$ entre le parallèle et $BC$, à droite de $BC$, mesure $\beta$.

En dessous du parallèle, autour de $C$, les trois angles $\alpha$, $\gamma$ et $\beta$ se trouvent côte à côte et forment l’angle plat avec le sommet $C$ et les côtés sur le parallèle. Donc $\alpha+\gamma+\beta=180^\circ$.

Pour l’angle extérieur, dans la deuxième figure, $AB$ est étendu au-delà de $B$ à $D$. L’angle extérieur $\varepsilon=\widehat{CBD}$ et l’angle intérieur $\beta$ forment une paire d’angles adjacents supplémentaires, donc $\varepsilon+\beta=180^\circ$, c’est-à-dire $\varepsilon=180^\circ-\beta$. La somme des angles intérieurs donne $\alpha+\gamma=180^\circ-\beta$. Les deux expressions sont égales à $180^\circ-\beta$, donc $\varepsilon=\alpha+\gamma$.

:::

::grafico{assi=0 uguale=1 xmin=-1.6 xmax=5.5 ymin=-0.8 ymax=2.9 linee="0,0 4,0 1,2 0,0;-1.2,2 5.15,2" punti="0,0;4,0;1,2" etichette="-0.12,-0.4,A;4.18,-0.4,B;1,2.39,C;0.58,0.28,α;3.12,0.19,β;0.35,1.62,α;1.23,1.48,γ;2.25,1.68,β" titolo="Les angles $\alpha$, $\gamma$ et $\beta$ font un angle plat à $C$"}

::grafico{assi=0 uguale=1 xmin=-0.65 xmax=6.4 ymin=-0.75 ymax=2.65 linee="0,0 6,0;0,0 1.5,2 4,0" punti="0,0;4,0;1.5,2;6,0" etichette="-0.13,-0.38,A;4,-0.38,B;1.46,2.36,C;6,-0.38,D;0.63,0.29,α;3.2,0.2,β;1.5,1.43,γ;4.37,0.49,ε" titolo="L’extension du côté à $D$ forme l’angle extérieur $\varepsilon=\alpha+\gamma$"}

::::

:::esempio{titolo="Recherche et vérification du troisième angle"}

Deux angles intérieurs d’un triangle sont connus, de $48^\circ$ et $67^\circ$. Leur somme est $48^\circ+67^\circ=115^\circ$. Le troisième angle est ce qui manque pour atteindre $180^\circ$ :

$$
180^\circ-115^\circ=65^\circ.
$$

Les trois angles, $48^\circ$, $67^\circ$ et $65^\circ$, sont tous inférieurs à $90^\circ$, donc le triangle est aigu.

Dans un triangle droit, l’angle droit mesure $90^\circ$, donc $180^\circ-90^\circ=90^\circ$ est laissé pour les deux autres angles. Les deux angles aigus d’un triangle droit sont donc complémentaires. Si l’une mesure $31^\circ$, l’autre mesure $90^\circ-31^\circ=59^\circ$.

Dans un triangle $ABC$, l’angle extérieur à $B$ mesure $124^\circ$ et l’angle intérieur à $A$ mesure $46^\circ$. L’angle intérieur à $B$ forme une paire d’angles adjacents supplémentaires avec l’angle extérieur, donc il mesure $180^\circ-124^\circ=56^\circ$. L’angle extérieur à $B$ est la somme des angles intérieurs à $A$ et $C$, de sorte que l’angle à $C$ mesure $124^\circ-46^\circ=78^\circ$. Pour vérifier, la somme des trois angles intérieurs est $46^\circ+56^\circ+78^\circ=180^\circ$.

:::

## Médianes, hauteurs et bissectrices

:::definizione{#segmenti-triangolo titolo="Trois segments issus d’un même sommet"}

Trois segments nommés commencent à partir de chaque sommet d’un triangle. Pour le sommet $A$ du triangle $ABC$, il s’agit de :

- La **médiane** est le segment qui relie $A$ au point médian $M$ du côté opposé $BC$.
- Le **altitude** est le segment qui commence à $A$ et atteint la droite $BC$ formant un angle droit avec elle. Le point $H$ où il arrive est appelé le **pied** de la hauteur.
- Le **orientable bissectrice** à $A$ correspond au $BC$ latéral à un point $D$, et les deux angles $\widehat{BAD}$ et $\widehat{DAC}$ sont congruents. Le bissectrice de l’angle de nom du triangle se réfère également au segment $AD$.

Chacun de ces segments est dit être tiré *à* côté $BC$, c’est-à-dire, du côté qu’il atteint.

::grafico{assi=0 uguale=1 xmin=-1.75 xmax=5.65 ymin=-0.85 ymax=3.25 linee="-1,2.6 0,0 5,0 -1,2.6 2.5,0;-1,0 0,0;-1,0.24 -0.76,0.24 -0.76,0" segmenti="-1,2.6,-1,0" punti="-1,2.6;-1,0;0,0;2.5,0;5,0" etichette="-1.14,2.97,A;-1.06,-0.43,H;-0.03,-0.43,B;2.5,-0.43,M;5.12,-0.43,C" titolo="Dans ce triangle $AM$ atteint le point médian et la hauteur $AH$ se trouve à l’extérieur"}

Dans le triangle de la figure $BC=5$. Le point $M$ est le point médian de $BC$, donc $BM=MC=2.5$ et $AM$ sont la médiane. L’angle à $B$ est obtus, d’où la perpendiculaire tirée de $A$ correspond à la droite $BC$ sur l’extension du côté au-delà de $B$, et la hauteur $AH$ se trouve en dehors du triangle. Le pied se trouve à la place sur le côté $BC$ lorsque les angles de $B$ et $C$ sont aigus. Si l’angle à $B$ est un angle droit, le pied coïncide avec $B$ et la hauteur est le côté $AB$.

Chaque segment est reconnu à partir d’un autre élément d’information.

- L’égalité $BM=MC$, avec $M$ sur le côté $BC$, montre que $AM$ est la médiane.
- Un angle droit entre le segment et la droite $BC$ indique la hauteur.
- L’égalité $\widehat{BAD}=\widehat{DAC}$, entre les angles à $A$, montre le bissectrice de l’angle. Les angles que $AD$ forme avec $BC$ à $D$ sont utilisés pour reconnaître une hauteur.

:::

## Le triangle isocèle

::::teorema{#problemi titolo="Côtés égaux, angles à la base et segment issu du sommet principal"}

Dans un triangle isocèle, les deux côtés congruents sont appelés **cathètes** et le troisième côté est appelé **base**. L’**angle sommet** est l’angle compris entre les deux côtés de l’angle droit. Les **angles de base** sont les deux autres, dont les sommets sont les paramètres de la base.

Si $AB=AC$ dans le triangle $ABC$, la base est $BC$ et deux propriétés sont maintenues.

- Les angles de base, c’est-à-dire les angles $B$ et $C$, sont congruents.
- Le bisecteur de l’angle du sommet à $A$ est aussi la médiane et la hauteur à la base.

Dans le triangle de la figure $BC=4$ et le bisecteur $AD$ atteint le point médian de la base, avec $BD=DC=2$, formant un angle droit.

:::dimostrazione

Dessiner le bisecteur de l’angle à $A$ et appeler $D$ le point où il rencontre le côté $BC$. Trois égalités sont maintenues dans les deux triangles $ABD$ et $ACD$.

- $AB=AC$ par hypothèse, c’est-à-dire parce que l’énoncé le dit.
- $\widehat{BAD}=\widehat{DAC}$, parce que $AD$ est le bissectrice.
- Le côté $AD$ est partagé.

Les angles $\widehat{BAD}$ et $\widehat{DAC}$ sont inclus entre ces côtés, donc par SAS nous avons $ABD\cong ACD$, avec $A$ correspondant à $A$, $B$ à $C$, et $D$ à $D$. Les éléments correspondants sont congruents, donc

$$
\widehat{ABD}=\widehat{ACD},\qquad BD=DC,\qquad \widehat{ADB}=\widehat{ADC}.
$$

La première égalité dit que les angles de base sont congruents. D’ici la seconde, $D$ est le point médian de $BC$, donc $AD$ est la médiane. Dans le troisième, les deux angles à $D$ forment une paire d’angles adjacents supplémentaires et donc leur somme est $180^\circ$. Étant congruent, chaque mesure $\dfrac{180^\circ}{2}=90^\circ$. Le segment $AD$ est donc perpendiculaire à $BC$, c’est-à-dire à la hauteur.

:::

::grafico{assi=0 uguale=1 xmin=-2.8 xmax=2.8 ymin=-0.95 ymax=3.7 linee="-2,0 2,0 0,3 -2,0;0,3 0,0;0,0.24 0.24,0.24 0.24,0;-1,-0.1 -1,0.1;1,-0.1 1,0.1" punti="0,3;-2,0;2,0;0,0" etichette="0,3.36,A;-2.14,-0.38,B;2.14,-0.38,C;0,-0.43,D" titolo="Le bisecteur $AD$ est aussi la hauteur et la médiane"}

::::

::::teorema{#isoscele-converso titolo="Des angles à la base aux côtés"}

Si les angles de $B$ et de $C$ dans un triangle $ABC$ sont congruents, alors $AB=AC$. Le triangle est donc isocèle avec la base $BC$.

Ce théorème est l’inverse du théorème sur les angles de base et est utilisé pour reconnaître un triangle isocèle de ses angles. Un triangle avec des angles de $70^\circ$, $70^\circ$ et $40^\circ$ a congruent les deux côtés en face des angles $70^\circ$.

:::dimostrazione

Le triangle est comparé à lui-même, lu avec les sommets $B$ et $C$, c’est-à-dire $ABC$ avec $ACB$. Le symbole $\leftrightarrow$ est lu « correspond à ». Les correspondances sont $A\leftrightarrow A$, $B\leftrightarrow C$ et $C\leftrightarrow B$.

- Le côté $BC$ du premier correspond au côté $CB$ du second. C’est le même segment, donc les longueurs sont égales.
- L’angle à $B$ du premier correspond à l’angle à $C$ du second. Les deux angles sont congruents par hypothèse.
- L’angle à $C$ du premier correspond à l’angle à $B$ du second. Ces deux éléments sont également congruents par hypothèse.

Un côté et les deux angles à ses extrémités sont égaux, de sorte que l’ASA donne $ABC\cong ACB$. Dans ce côté de congruence $AB$ du premier triangle correspond au côté $AC$ du second, donc $AB=AC$.

:::

::::

:::esempio{titolo="Quel angle se produit deux fois"}

Si l’angle sommet mesure $44^\circ$, chaque angle de base mesure

$$
\frac{180^\circ-44^\circ}{2}=\frac{136^\circ}{2}=68^\circ.
$$

Si au contraire on connaît un angle de base de $52^\circ$, l’autre angle de base mesure aussi $52^\circ$ et l’angle du sommet mesure

$$
180^\circ-2\cdot52^\circ=180^\circ-104^\circ=76^\circ.
$$

Si un angle de $40^\circ$ d’un triangle isocèle est connu sans savoir lequel il est, les angles sont $40^\circ$, $70^\circ$, $70^\circ$ lorsque cet angle est l’angle sommet et $40^\circ$, $40^\circ$, $100^\circ$ lorsqu’il est un angle de base.

Un angle de base d’un triangle isocèle est toujours aigu. Deux angles de base de $90^\circ$ ou plus ajouteraient au moins $180^\circ$, et une mesure zéro ou négative serait laissée pour l’angle du sommet.

:::

## Construction d’un triangle à partir de trois longueurs

::::teorema{#disuguaglianza titolo="L’inégalité des triangles"}

Dans chaque triangle, chaque côté est inférieur à la somme des deux autres et supérieur à leur différence. Cette propriété s’appelle les **inégalités triangulaires**.

Soient $a$ et $b$ soient les longueurs des deux côtés, les deux positifs. Une longueur $c$ est le troisième côté d’un triangle si et seulement si

$$
|a-b|<c<a+b.
$$

Le symbole $|a-b|$ est la **valeur absolue** de $a-b$ et indique la différence entre la longueur plus grande et la longueur plus petite, par exemple $|3-5|=5-3=2$. L’expression « si et seulement si » signifie que le triangle existe lorsque $c$ satisfait à la double inégalité et n’existe pas dans les autres cas.

:::dimostrazione

La première étape consiste à montrer que les inégalités se maintiennent dans un triangle. Le plus court chemin entre deux points est le segment qui les rejoint. Le côté de la longueur $c$ rejoint deux sommets, tandis que le chemin entre les mêmes sommets qui passe par le troisième sommet est composé des deux autres côtés et a une longueur $a+b$. Le troisième sommet est hors de la droite du côté, donc ce chemin est plus long que le côté et $c<a+b$. Le même raisonnement sur les deux autres côtés donne $a<b+c$ et $b<a+c$. Soustraire $b$ à gauche et à droite dans $a<b+c$ donne $a-b<c$, et soustraire $a$ dans $b<a+c$ donne $b-a<c$. L’un des deux nombres $a-b$ et $b-a$ est $|a-b|$, donc $|a-b|<c$.

La deuxième étape consiste à montrer comment le triangle est construit. Dessiner un segment $AB$ de longueur $c$ et deux cercles, l’un avec le centre $A$ et le rayon $a$, l’autre avec le centre $B$ et le rayon $b$. Le troisième sommet est un point commun aux deux cercles. Le nombre de points communs dépend de la distance $c$ entre les centres.

- Si $|a-b|<c<a+b$, les cercles se croisent en deux points, un dans chaque demi-plan par rapport à la droite $AB$. Chacun des deux points est un troisième sommet possible. Par SSS, les deux triangles obtenus sont congruents.
- Si $c=a+b$ ou $c=|a-b|$, les cercles touchent en un seul point, appelé le point de tangence, qui se trouve sur la droite $AB$. Dans ce cas, le résultat est trois points collinéaires et aucun triangle. La figure montre les cas $a=5$, $b=3$ et $c=8=5+3$.
- Dans les autres cas, les cercles n’ont pas de points communs.

:::

::grafico{assi=0 uguale=1 xmin=-0.7 xmax=8.7 ymin=-1.75 ymax=1.8 curve="5*cos(t),5*sin(t),-0.30,0.30;8+3*cos(t),3*sin(t),2.66,3.62" linee="0,0 8,0" punti="0,0;5,0;8,0" etichette="0,-0.35,A;5,-0.43,C;8,-0.35,B;2.5,0.28,5;6.5,0.28,3" titolo="Avec $AB=5+3$ les arcs touchent à un point colinéaire"}

::::

:::esempio{titolo="Vérification des données"}

Les deux côtés mesurent $4$ et $7$ centimètres. Nous avons $|4-7|=3$ et $4+7=11$, donc la condition sur le troisième côté est $3<c<11$. Les valeurs de $c$ supérieures à $3$ et inférieures à $11$ forment un **intervalle**, également écrit $\left(3,\,11\right)$. Les valeurs $3$ et $11$ sont les paramètres de l’intervalle et sont exclues.

Les longueurs de $5$ et $10$ centimètres satisfont à l’état. Avec $c=3$, nous avons $7=4+3$. Le côté le plus long serait égal à la somme des deux autres, de sorte que les trois points seraient collinéaires.

Lorsque trois longueurs positives sont déjà connues, une seule comparaison suffit, celle entre la plus grande longueur et la somme des deux autres. Les inégalités pour les deux longueurs plus petites sont vraies dans tous les cas, parce que le côté droit contient la plus grande longueur ajoutée à un nombre positif.

:::

## Déterminer les longueurs des côtés à partir du périmètre<span id="trouver-des-côtés-du-périmètre"></span>

:::esempio{#applicazioni titolo="Distinguer la base des côtés de l’angle droit égales"}

Un triangle isocèle a un périmètre $32\,\mathrm{cm}$ et une base $8\,\mathrm{cm}$. Soit $l$ la longueur en centimètres de chacune des deux côtés de l’angle droit. Le périmètre est la somme des trois côtés, donc $l+l+8=32$ :

$$
\begin{aligned}
2l+8&=32,\\[6pt]
2l&=32-8=24,\\[6pt]
l&=\frac{24}{2}=12.
\end{aligned}
$$

Dans la deuxième étape, $8$ est soustrait à gauche et à droite du signe égal. Dans le troisième côté, les deux membres sont divisés par $2$. Les côtés mesurent $12$, $12$ et $8$ centimètres. L’inégalité du triangle est satisfaite, car la plus grande partie vérifie $12<12+8$. Le côté de $8\,\mathrm{cm}$ est connu pour être la base, il n’y a donc qu’une seule équation à écrire.

Un autre triangle isocèle a le périmètre $36\,\mathrm{cm}$ et un côté de $10\,\mathrm{cm}$, sans savoir si ce côté est la base. Il y a deux affaires.

- Si le côté de $10\,\mathrm{cm}$ est la base, $2l+10=36$ donne $2l=26$ et chaque côté mesure $l=\dfrac{36-10}{2}=13\,\mathrm{cm}$. Les côtés sont $13$, $13$ et $10$, avec $13<13+10$.
- Si le côté de $10\,\mathrm{cm}$ est un côté, l’autre côté mesure également $10\,\mathrm{cm}$ et la base mesure $36-10-10=16\,\mathrm{cm}$. Les côtés sont $10$, $10$ et $16$, avec $16<10+10$.

Les deux triples satisfont l’inégalité du triangle, donc le problème a deux solutions. L’inégalité de triangle établit quelles solutions de l’équation correspondent à un triangle qui peut être construit.

:::

## Construction et vérification d’une preuve

:::esempio{#controlli titolo="Hypothèses, objectif et utilisation de la congruence"}

Un **démonstration** est une chaîne de raisonnement qui part de ce qui est connu et arrive, une étape à la fois, à ce qui doit être prouvé. L’**hypothèse** est ce que l’énoncé donne comme connu. La thèse **Objectif** est ce qui doit être prouvé. Chaque étape est justifiée par une hypothèse, par une définition, ou par un théorème déjà prouvé.

Dans l’exemple, l’hypothèse est que les segments $AB$ et $CD$ se trouvent sur deux droites différentes et se rencontrent au point $M$, qui est le point médian des deux. Le but est $AC=BD$.

1. $M$ est le point médian de $AB$, donc $AM=MB$ par la définition du point médian.
2. $M$ est le point médian de $CD$, donc $CM=MD$ selon la même définition.
3. Les droites $AB$ et $CD$ se croisent à $M$. Les angles $\widehat{AMC}$ et $\widehat{BMD}$ sont des angles opposés par le sommet, donc $\widehat{AMC}=\widehat{BMD}$.
4. Dans le triangle $AMC$, l’angle $\widehat{AMC}$ est inclus entre les côtés $AM$ et $CM$. Dans le triangle $BMD$, l’angle $\widehat{BMD}$ est inclus entre les côtés $MB$ et $MD$. Par SAS nous avons $AMC\cong BMD$, avec $A$ correspondant à $B$, $M$ à $M$, et $C$ à $D$.
5. Les côtés $AC$ et $BD$ rejoignent les sommets correspondants, donc $AC=BD$.

::grafico{assi=0 uguale=1 xmin=-2.8 xmax=2.8 ymin=-3.8 ymax=3.8 linee="-2,-1 2,1;1,-3 -1,3;-2,-1 1,-3;2,1 -1,3" punti="-2,-1;2,1;1,-3;-1,3;0,0" etichette="-2.28,-1.08,A;2.28,1.12,B;1.05,-3.43,C;-1.03,3.43,D;0.4,-0.19,M" titolo="Les angles de $M$ utilisés dans le SAS sont des angles opposés par le sommet"}

À l’étape 4, le SAS exige les trois égalités des étapes 1, 2 et 3. Si $M$ n’était que l’intersection des deux segments, les angles opposés par le sommet seraient toujours congruents, tandis que les parités $AM=MB$ et $CM=MD$ auraient besoin de plus de données.

Dans ce contrôle, étape par étape, les informations fournies par l’hypothèse se distinguent des propriétés que la preuve doit encore établir.

:::
