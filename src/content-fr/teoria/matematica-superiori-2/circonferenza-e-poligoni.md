---
titolo: "Cercles, disques et polygones"
sommario: "Étudier les cordes, les angles, les tangentes et les polygones réguliers. Démontrer leurs propriétés et résoudre des problèmes directs et inverses sur les longueurs d’arc et les aires."
---

## Le cercle et le disque

:::definizione{#definizione titolo="Le rôle de la distance par rapport au centre"}

Fixer un point $O$, le **Centre** et une longueur $r>0$, le **rayon**. Le **cercle** est la droite composée de tous les points $P$ à distance exactement $r$ du centre, c’est-à-dire avec $OP=r$. Le **disque** est la partie du plan fermée par le cercle, limite incluse, de sorte qu’il est fait des points avec $OP\le r$.

En ce qui concerne le cercle, un point $P$ se trouve dans l’une de ces trois positions.

- C’est **à l’intérieur** si $OP<r$.
- Il se trouve **sur le cercle** si $OP=r$.
- C’est **extérieur** si $OP>r$.

Par exemple, avec $r=6$ cm, un point $5$ cm du centre est à l’intérieur, un point $6$ cm se trouve sur le cercle et un point $7$ cm à l’extérieur. Le point $6$ cm de distance appartient à la fois au cercle et au disque. Dans ce chapitre, nous calculons la longueur du cercle, sa circonférence et l’aire du disque.

Les segments qui rejoignent le centre à un point du cercle sont également appelés rayons ; ils mesurent tous $r$. Un **accord** est un segment qui relie deux points distincts sur le cercle. Un accord à travers le centre est un **diamètre** et mesure $2r$, car le centre se situe entre ses deux extrémités et chaque moitié est un rayon. Les paramètres d’une corde divisent le cercle en deux **arcs**, soit deux parties du cercle. Si les deux parties sont différentes, la plus courte est appelée arc mineur et la plus longue est l’arc majeur. Un diamètre divise le cercle en deux arcs égaux, appelés **semi-cercles**.

Dans la figure $AB$ est un diamètre et $OP$ est un rayon. Le point $Q$ est à l’intérieur et le point $S$ est à l’extérieur.

::grafico{assi=0 uguale=1 xmin=-4.1 xmax=4.5 ymin=-3.75 ymax=3.75 curve="3*cos(t),3*sin(t),0.000000000000,6.283185307180" linee="-3,0 3,0;0,0 0,-3" punti="0,0;-3,0;3,0;0,-3;1,1.2;3.55,1.4" etichette="-0.28,0.36,O;-3.32,-0.25,A;3.34,-0.26,B;0,-3.43,P;1.25,1.5,Q;3.76,1.7,S" titolo="$P$ est sur le cercle, $Q$ est à l’intérieur et $S$ est à l’extérieur"}

:::

## Cordes et distances

::::teorema{#corde titolo="La perpendiculaire issue du centre"}

Du centre $O$ dessine la perpendiculaire à la droite à travers une corde $AB$, c’est-à-dire la droite qui la rejoint à un angle droit. Le point $H$ où il rencontre cette droite est appelé le **pied** de la perpendiculaire, et la longueur $d=OH$ est la **distance** de la corde du centre.

Le pied $H$ est la **Moyenne** de la corde, donc $AH=HB$. Si $0\le d<r$, la corde a de la longueur

$$
AB=2\sqrt{r^2-d^2}.
$$

Dans la figure $r=5$, $d=3$, et la moitié de la corde $AH$ mesure $\sqrt{5^2-3^2}=\sqrt{16}=4$, donc $AB=8$.

:::dimostrazione

La preuve utilise le **Théorème pythagore**. Dans un triangle rectangle, le côté opposé à l’angle droit s’appelle l’hypoténuse. Les deux autres côtés sont les côtés de l’angle droit. Le carré de la longueur de l’hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés.

Si la corde passe par $O$, le pied est $H=O$ et la corde est un diamètre, donc $AB=2r$. La formule donne la même valeur, car $d=0$ donne $2\sqrt{r^2}=2r$.

Dans les autres cas, les triangles $OHA$ et $OHB$ ont un angle droit à $H$. Leurs hypoténuses sont les rayons $OA$ et $OB$. Par le théorème de Pythagore

$$
\begin{aligned}
AH^2&=OA^2-OH^2=r^2-d^2,\\[6pt]
BH^2&=OB^2-OH^2=r^2-d^2.
\end{aligned}
$$

Les deux côtés droits sont égaux, donc $AH=BH=\sqrt{r^2-d^2}$. Le point $H$ se trouve sur la droite $AB$ à la même distance de $A$ et de $B$, donc c’est le point médian de la corde. Puis $AB=2AH=2\sqrt{r^2-d^2}$.

L’inverse tient aussi. Soit $H$ le point médian d’une corde qui ne passe pas par $O$. Les triangles $OHA$ et $OHB$ ont $OA=OB$ (radi), $AH=HB$ ($H$ est le point médian) et le côté $OH$ est en commun. Deux triangles dont les trois côtés sont congruents, c’est-à-dire d’égale longueur, sont congruents, c’est-à-dire qu’ils peuvent être superposés (critère côté côté). Les angles $\widehat{OHA}$ et $\widehat{OHB}$ sont donc égaux. Ensemble, ces deux angles forment un angle plat, qui mesure $180^\circ$, et donc chacun mesure $90^\circ$ et $OH$ est perpendiculaire à la corde.

:::

::grafico{assi=0 uguale=1 xmin=-5.7 xmax=5.7 ymin=-5.5 ymax=5.7 curve="5*cos(t),5*sin(t),0.000000000000,6.283185307180" linee="-4,3 4,3;0,0 0,3;0,0 4,3;0,2.7 0.3,2.7 0.3,3" punti="0,0;-4,3;4,3;0,3" etichette="-0.42,-0.32,O;-4.24,3.42,A;4.25,3.42,B;0,3.43,H;2.16,1.35,5;-0.38,1.44,3;2.05,3.4,4" titolo="Le rayon, la distance $OH$, et la moitié de la corde forment un triangle droit"}

::::

:::esempio{titolo="Lecture de la formule en sens inverse"}

La formule relie trois longueurs : rayon, distance du centre et accord. Connaître deux d’entre eux donne le troisième.

Dans le même cercle, le rayon $r$ est fixé. Deux cordes de même longueur ont donc la même distance du centre. Si la distance $d$ augmente, le nombre $r^2-d^2$ sous la racine carrée diminue, de sorte que la corde est plus court. Le plus long accord est le diamètre, qui a $d=0$. A $d=r$, la droite touche le cercle en un seul point, de sorte que les deux points d’arrêt de la corde coïncident et qu’il n’y a plus d’accord.

Un accord de longueur $16$ cm se trouve dans un cercle de rayon $10$ cm. Nous cherchons sa distance du centre. Le triangle rectangle a pour hypoténuse le rayon et pour côté de l’angle droit la moitié de la corde.

$$
\begin{aligned}
AH&=\frac{16}{2}=8\,\mathrm{cm},\\[6pt]
d&=\sqrt{10^2-8^2}=\sqrt{100-64}=\sqrt{36}=6\,\mathrm{cm}.
\end{aligned}
$$

:::

:::attenzione

Le côté de l’angle droit mesure la moitié de la corde. L’utilisation de la corde $16$ cm entier donnerait $10^2-16^2=100-256=-156$, un nombre négatif sous la racine carrée, ce qui ne donne aucune longueur.

:::

## Angles sous-tendus par un arc

::::teorema{#angoli titolo="Angles au centre et angles inscrits"}

Un **angle central** a son sommet au centre $O$ et ses côtés le long de deux rayons. La partie du disque entre les deux rayons est appelée un **secteur circulaire**, et sa limite courbée est un arc. Par définition, la mesure de l’arc est la mesure de l’angle central correspondant. L’arc peut aussi être plus grand qu’un demi-cercle. Dans ce cas, l’angle central est supérieur à $180^\circ$ et est appelé **réflexe**.

Un **angle inscrit** a son sommet $C$ sur le cercle, et ses deux côtés rencontrent le cercle à nouveau en deux points distincts $A$ et $B$. L’angle est dit à **Intercepter** l’arc entre $A$ et $B$ qui ne contient pas $C$ (ou doit être sous-tendu par cet arc).

L’angle $\widehat{ACB}$ inscrit mesure la moitié de l’angle central sur le même arc :

$$
\widehat{ACB}=\frac{\widehat{AOB}}{2}.
$$

Par exemple, un arc de $100^\circ$ donne un angle inscrit de $\dfrac{100^\circ}{2}=50^\circ$. Inversement, un angle inscrit de $20^\circ$ intercepte un arc de $2\cdot20^\circ=40^\circ$. Les deux paramètres d’une corde déterminent deux arcs de mesures différentes, de sorte que le même accord peut donner deux angles différents inscrits.

:::dimostrazione

Dessiner le diamètre à partir de $C$ et appeler son autre paramètre $D$. Il y a trois cas, selon la position du diamètre $CD$ par rapport à l’angle.

*Premier cas : un côté de l’angle est situé sur le diamètre* (première figure). Appeler $A$ le point final de l’autre côté. Triangle $OCA$ est isocèle, c’est-à-dire qu’il a deux côtés égaux, parce que $OC$ et $OA$ sont des rayons. Dans un triangle isocèle, les angles de base sont égaux, donc $\widehat{CAO}=\widehat{OCA}=\widehat{ACD}$. L’angle $\widehat{AOD}$ est un **angle extérieur** du triangle, c’est-à-dire l’angle formé par un côté et l’extension du côté adjacent. Un angle extérieur d’un triangle correspond donc à la somme des deux angles intérieurs non adjacents.

$$
\widehat{AOD}=\widehat{OCA}+\widehat{CAO}=2\,\widehat{ACD}.
$$

L’angle central est donc deux fois l’angle inscrit.

*Deuxième cas : le diamètre se trouve à l’intérieur de l’angle* (deuxième chiffre). Le diamètre $CD$ divise $\widehat{ACB}$ en deux angles $\widehat{ACD}$ et $\widehat{DCB}$, et au point $D$, il divise également l’arc intercepté en deux arcs. Dans le premier cas, chacun des deux arcs mesure deux fois l’angle correspondant. En plus, l’arc entier mesure deux fois $\widehat{ACD}+\widehat{DCB}=\widehat{ACB}$.

*Troisième cas : le diamètre est situé en dehors de l’angle* (troisième chiffre). L’angle $\widehat{ACB}$ est la différence entre $\widehat{ACD}$ et $\widehat{BCD}$, plus la différence est grande moins la plus petite. L’arc intercepté est aussi la différence entre les deux arcs qui ne contiennent pas $C$, car l’un se trouve à l’intérieur de l’autre. Dans le premier cas, chaque arc est deux fois plus grand que l’angle, de sorte que la différence entre les arcs est deux fois plus grande que l’angle.

:::

::grafico{assi=0 uguale=1 xmin=-3.8 xmax=3.8 ymin=-3.6 ymax=3.65 curve="3*cos(t),3*sin(t),0.000000000000,6.283185307180" linee="-3,0 3,0;-3,0 1.5,2.598076 0,0" punti="-3,0;0,0;3,0;1.5,2.598076" etichette="-3.35,-0.28,C;0,-0.39,O;3.32,-0.28,D;1.67,2.89,A" titolo="Avec un côté sur le diamètre, utiliser l’angle extérieur à $O$"}

::grafico{assi=0 uguale=1 xmin=-3.8 xmax=3.8 ymin=-3.8 ymax=3.6 curve="3*cos(t),3*sin(t),0.000000000000,6.283185307180" linee="-3,0 1.5,2.598076; -3,0 0,-3;0,0 1.5,2.598076;0,0 0,-3" segmenti="-3,0,3,0" punti="-3,0;0,0;3,0;1.5,2.598076;0,-3" etichette="-3.36,-0.22,C;0.29,-0.28,O;3.35,-0.24,D;1.71,2.91,A;0,-3.39,B" titolo="Le diamètre se trouve à l’intérieur de l’angle et divise l’arc intercepté en deux"}

::grafico{assi=0 uguale=1 xmin=-3.8 xmax=3.8 ymin=-3.6 ymax=3.6 curve="3*cos(t),3*sin(t),0.000000000000,6.283185307180" linee="-3,0 1.5,2.598076;-3,0 -1.5,2.598076;1.5,2.598076 0,0 -1.5,2.598076" segmenti="-3,0,3,0" punti="-3,0;0,0;3,0;1.5,2.598076;-1.5,2.598076" etichette="-3.34,-0.27,C;0,-0.4,O;3.3,-0.25,D;1.63,2.93,A;-1.65,2.93,B" titolo="Le diamètre est situé en dehors de l’angle et deux mesures sont soustraites"}

::::

:::esempio{titolo="Une même corde vue de part et d’autre"}

Le chord $AB$ divise le cercle en un arc mineur de $90^\circ$ et un arc majeur de $360^\circ-90^\circ=270^\circ$. Dans la figure $C$ se trouve l’arc majeur et $D$ l’arc mineur. Chaque angle intercepte l’arc qui ne contient pas son sommet :

$$
\begin{aligned}
\widehat{ACB}&=\frac{90^\circ}{2}=45^\circ,\\[6pt]
\widehat{ADB}&=\frac{270^\circ}{2}=135^\circ.
\end{aligned}
$$

Les deux mesures ajoutent à $180^\circ$, car les deux arcs forment ensemble le cercle entier. Si le sommet se déplace le long du même arc, l’arc intercepté reste le même, de sorte que l’angle inscrit reste le même.

::grafico{assi=0 uguale=1 xmin=-4.7 xmax=4.7 ymin=-4.45 ymax=4.82 curve="4*cos(t),4*sin(t),0.000000000000,6.283185307180" linee="4,0 0,4;-4,0 0,4;-4,0 4,0;4,0 2.828427,2.828427 0,4" punti="4,0;0,4;-4,0;2.828427,2.828427" etichette="4.31,-0.28,A;0,4.46,B;-4.32,-0.29,C;3.12,3.12,D" titolo="$C$ et $D$ interceptent différents arcs de la corde $AB$"}

:::

## Diamètres et quadrilatères inscrits

:::teorema{#semicirconferenza titolo="Un diamètre sous-tend un angle droit"}

Si $AB$ est un diamètre et $C$ est un autre point du cercle, l’angle $\widehat{ACB}$ est un **angle droit**. En effet, l’angle intercepte un demi-cercle, qui mesure $180^\circ$, donc il mesure $\dfrac{180^\circ}{2}=90^\circ$.

L’inverse tient aussi. Soit $A$, $B$, $C$ soit trois points sur le cercle avec $\widehat{ACB}=90^\circ$. L’arc qui ne contient pas de mesures $C$ $2\cdot90^\circ=180^\circ$. Puis les rayons $OA$ et $OB$ sont situés sur la même droite, sur les côtés opposés de $O$, donc $AB$ est un diamètre.

Dans les deux sens, les trois points doivent être situés sur le cercle. Par exemple, le cercle à travers les trois sommets d’un triangle droit a l’hypoténuse comme un diamètre. Si les côtés de l’angle droit mesurent $9$ cm et $12$ cm, l’hypoténuse mesure $\sqrt{9^2+12^2}=\sqrt{225}=15$ cm et le rayon $\dfrac{15}{2}$ cm.

:::

::::teorema{#inscritti titolo="Angles opposés d’un quadrilatère inscrit"}

Un polygone est **inscrits** dans un cercle si tous ses sommets sont situés sur le cercle. Un quadrilatère est **convexe** si chacun de ses angles intérieurs est inférieur à $180^\circ$. Deux angles sont **supplémentaire** si leur somme est $180^\circ$.

Si un quadrilatère convexe $ABCD$ est inscrit dans un cercle, ses angles opposés sont supplémentaires :

$$
\begin{aligned}
\widehat{A}+\widehat{C}&=180^\circ,\\[6pt]
\widehat{B}+\widehat{D}&=180^\circ.
\end{aligned}
$$

Par exemple, si un angle mesure $110^\circ$, l’angle opposé mesure $180^\circ-110^\circ=70^\circ$.

:::dimostrazione

Les angles $\widehat{ABC}$ et $\widehat{ADC}$ sont inscrits des angles interceptant les deux arcs avec les points de terminaison $A$ et $C$. L’angle à $B$ intercepte l’arc à travers $D$, l’angle à $D$ l’arc à travers $B$. Ensemble, les deux arcs forment le cercle, de sorte que leurs mesures ajoutent à $360^\circ$. Chaque angle est la moitié de son arc, donc la somme des deux angles est $\dfrac{360^\circ}{2}=180^\circ$. Avec la corde $BD$ à la place de $AC$ le même raisonnement s’applique aux angles de $A$ et $C$.

:::

::grafico{assi=0 uguale=1 xmin=-4.65 xmax=4.65 ymin=-4.7 ymax=4.7 curve="4*cos(t),4*sin(t),0.000000000000,6.283185307180" linee="4.000000,0.000000 2.000000,3.464102 -3.064178,2.571150 -1.368081,-3.758770 4.000000,0.000000" segmenti="4.000000,0.000000,-3.064178,2.571150" punti="4.000000,0.000000;2.000000,3.464102;-3.064178,2.571150;-1.368081,-3.758770" etichette="4.29,-0.25,A;2.32,3.71,B;-3.37,2.81,C;-1.52,-4.13,D" titolo="Les angles à $B$ et $D$ interceptent les deux arcs de la corde $AC$"}

::::

:::esempio{titolo="Vérifier si un quadrilatère est inscriptible"}

Dans un quadrilatère $\widehat{ABC}=112^\circ$ et $\widehat{ADC}=71^\circ$. Les deux angles sont opposés et leur somme est $112^\circ+71^\circ=183^\circ$, ce qui n’est pas $180^\circ$. La propriété des angles opposés tient pour *chaque* quadrilatère inscrit, de sorte que les quatre sommets ne peuvent pas tous se trouver sur un seul cercle.

Dans un rectangle, les quatre angles sont des angles droits et les angles opposés s’ajoutent à $90^\circ+90^\circ=180^\circ$. On peut également trouver le centre du cercle à travers les quatre sommets. Les deux diagonales d’un rectangle ont une longueur égale et se biscendent à leur point commun $M$. Par conséquent, $M$ est à moitié diagonale de chaque sommet, et c’est le centre requis.

:::

## Tangentes et points de contact

::::teorema{#tangenti titolo="Distance à une droite et perpendiculaire"}

Une droite est **tangente** au cercle si elle a un point *exactement un* en commun avec lui, appelé le point de contact ou le point de tangence. Soit $H$ le pied de la perpendiculaire du centre à la droite. Le nombre de points communs dépend de la distance $OH$ de la droite par rapport au centre.

- Si $OH<r$, la droite correspond au cercle en deux points (une droite **Secant**).
- Si $OH=r$, la droite n’a qu’un seul point commun, $H$, et est tangente.
- Si $OH>r$, la droite n’a pas de points communs (une droite **extérieur**).

Pour la droite de tangente, le point de contact $T$ est le pied $H$, donc le rayon $OT$ est **perpendiculaire** à la tangente.

Par exemple, avec $r=4$ cm, les droites à des distances de $2$ cm, $4$ cm et $6$ cm du centre ont des points $2$, $1$ et $0$ en commun avec le cercle respectivement.

:::dimostrazione

Soit $Q$ un point sur la droite. Triangle $OHQ$ a un angle droit à $H$, donc par le théorème Pythagore $OQ^2=OH^2+HQ^2$. Le point $Q$ se trouve sur le cercle lorsque $OQ=r$, c’est-à-dire lorsque

$$
HQ^2=r^2-OH^2.
$$

- Si $OH<r$, le côté droit est positif et il y a deux points $Q$, un de chaque côté de $H$, à la distance $\sqrt{r^2-OH^2}$.
- Si $OH=r$, le côté droit est zéro, donc $HQ=0$ et le seul point est $Q=H$.
- Si $OH>r$, le côté droit est négatif. Un carré n’est jamais négatif, il n’y a donc pas de point commun.

L’argument s’applique également à une droite traversant le centre, qui a $OH=0$.

:::

::grafico{assi=0 uguale=1 xmin=-4.5 xmax=4.5 ymin=-3.6 ymax=5.03 curve="3*cos(t),3*sin(t),0.000000000000,6.283185307180" linee="-4.1,1 4.1,1;-4.1,3 4.1,3;-4.1,4.22 4.1,4.22;0,2.76 0.24,2.76 0.24,3" segmenti="0,0,0,4.22" punti="0,0;-2.828427,1;2.828427,1;0,3" etichette="-0.34,-0.36,O;-3.88,1.32,s;-3.88,3.35,t;-3.88,4.55,e;0,3.37,T" titolo="$s$ a deux intersections, $t$ est tangent, et $e$ est à l’extérieur"}

::::

:::esempio{titolo="Les deux tangentes issues d’un même point"}

Le nombre de tangents à travers un point $P$ dépend de la position de $P$.

- Deux tangentes traversent un point extérieur $P$.
- Une seule tangente traverse un point du cercle, perpendiculaire au rayon à ce point.
- Aucune tangente ne passe par un point intérieur.

Pour un point extérieur $P$, les points de contact $S$ et $T$ sont les intersections du cercle donné avec le cercle ayant un diamètre $OP$. À chaque point commun, l’angle sur le diamètre $OP$ est un angle droit, de sorte que le rayon est perpendiculaire à la droite qui l’attache à $P$. Les deux points sont symétriques par rapport à la droite $OP$.

Les triangles $OSP$ et $OTP$ ont des angles droits à $S$ et à $T$. Ils ont la même hypoténuse $OP$ et leurs côtés $OS$ et $OT$ ont pour longueur le rayon. Par le théorème Pythagore les deux **segments tangents** sont égaux :

$$
PS=PT=\sqrt{OP^2-r^2}.
$$

Avec $OP=5$ et $r=3$ chaque segment tangent mesure $\sqrt{25-9}=\sqrt{16}=4$. La distance $OP$ va du centre au point extérieur et est l’hypoténuse, car elle se trouve en face de l’angle droit.

Le segment tangent donne aussi le rayon. Si $PT=12$ cm et $OP=13$ cm, alors

$$
OT^2=OP^2-PT^2=13^2-12^2=169-144=25,
$$

Donc $r=5$ cm. Les deux droites perpendiculaires sont $OT$ et $PT$, qui se rencontrent au point de contact $T$. La droite $OP$ traverse le centre et est distincte des deux tangentes.

::grafico{assi=0 uguale=1 xmin=-3.6 xmax=5.8 ymin=-3.5 ymax=3.65 curve="3*cos(t),3*sin(t),0.000000000000,6.283185307180" linee="0,0 1.8,2.4 5,0 1.8,-2.4 0,0" segmenti="0,0,5,0" punti="0,0;5,0;1.8,2.4;1.8,-2.4" etichette="-0.34,-0.33,O;5.3,-0.32,P;1.96,2.73,T;1.93,-2.83,S" titolo="Les deux points de tangence sont des reflets de la droite $OP$"}

:::

## Polygones réguliers et apothème

::::teorema{#poligoni titolo="Angles, rayons et aire d’un polygone régulier"}

Un polygone est **régulière** s’il a *tous* les côtés congruents et *tous* les angles intérieurs congruents. Les deux conditions sont nécessaires ensemble. Un losange avec un angle $75^\circ$ a quatre côtés égaux, mais ses angles mesurent $75^\circ$ et $105^\circ$, donc il n’est pas régulier. Ici, nous considérons les polygones convexes réguliers avec les côtés $n\ge3$.

Chaque polygone ordinaire possède un centre $O$ avec ces propriétés.

- Les sommets sont situés sur un cercle avec le centre $O$, le **circoncire**. Son rayon $R$ est le segment du centre à un sommet.
- Les côtés sont tangents à un cercle avec le centre $O$, le **encercle**.
- Le **apothème** $a$ est le segment perpendiculaire du centre vers un côté, c’est-à-dire la distance du centre par rapport à un côté. Sa longueur est égale au rayon de l’incircle.

Les angles et la surface sont calculés à partir du nombre de côtés $n$, du **périmètre** $p$ (la somme des côtés) et de l’apothème :

$$
\begin{aligned}
\text{angle central entre les sommets consécutifs}&=\frac{360^\circ}{n},\\[6pt]
\text{angle intérieur}&=180^\circ-\frac{360^\circ}{n},\\[6pt]
\text{aire}&=\frac{p\,a}{2}.
\end{aligned}
$$

L’**angle extérieur** à un sommet est l’angle qui, ajouté à l’angle intérieur, donne $180^\circ$. Dans un polygone régulier, il est égal à $180^\circ$ moins l’angle intérieur, donc $\dfrac{360^\circ}{n}$. Les angles extérieurs $n$ ajoutent donc à $n\cdot\dfrac{360^\circ}{n}=360^\circ$. En effet, en passant par la frontière, à chaque sommet, un tour par l’angle extérieur et à la fin, un tour a fait un tour complet. Par exemple, avec un angle intérieur de $156^\circ$, l’angle extérieur est $180^\circ-156^\circ=24^\circ$ et il y a des côtés $\dfrac{360^\circ}{24^\circ}=15$.

La somme des angles intérieurs d’un polygone convexe avec des côtés $n$ est $(n-2)\cdot180^\circ$, car les diagonales d’un sommet le divisent en triangles $n-2$. Pour $n=9$, cela donne $7\cdot180^\circ=1260^\circ$, et chaque angle du polygone régulier mesure $\dfrac{1260^\circ}{9}=140^\circ$.

:::dimostrazione

Une **rotation** autour de $O$ est le mouvement qui tourne chaque point du plan autour de $O$ dans le même angle. Une rotation ne change pas de distance.

Considérer le mouvement qui prend un côté du polygone sur le côté suivant, avec la même direction de déplacement. Tous les côtés ont la même longueur et le tour à chaque sommet est le même. Ainsi, le même mouvement prend chaque côté du côté suivant et le polygone sur lui-même. Ce mouvement change la direction des côtés, donc c’est une rotation, autour d’un centre appelé $O$.

Le centre $O$ reste fixé dans la rotation, qui prend chaque sommet à la suivante. Donc $O$ a la même distance de tous les sommets et la même distance de tous les côtés. C’est pourquoi les sommets sont situés sur un cercle avec le centre $O$ et les côtés sont tangents à un autre cercle avec le centre $O$.

La combinaison de $O$ aux sommets donne des triangles d’isoscèles égaux à $n$. Leurs angles à $O$ divisent l’angle complet, qui mesure $360^\circ$, en parties égales de $n$, de sorte que chaque mesure $\dfrac{360^\circ}{n}$. Chaque triangle a deux angles de base égaux, qui ajoutent à $180^\circ-\dfrac{360^\circ}{n}$. À chaque sommet du polygone, deux angles de base se rencontrent, un de chacun des deux triangles voisins. Leur somme est égale à la somme des deux angles de base d’un triangle unique, donc l’angle intérieur mesure $180^\circ-\dfrac{360^\circ}{n}$.

Chaque triangle a un côté $\ell$ comme base et l’apothème $a$ comme hauteur, donc sa surface est $\dfrac{\ell\,a}{2}$. En ajoutant les zones $n$, les bases s’additionnent au périmètre, de sorte que l’aire du polygone est $\dfrac{p\,a}{2}$.

:::

::grafico{assi=0 uguale=1 xmin=-4.6 xmax=4.65 ymin=-4.55 ymax=4.65 curve="4*cos(t),4*sin(t),0.000000000000,6.283185307180;3.464101615*cos(t),3.464101615*sin(t),0.000000000000,6.283185307180" linee="4.000000,0.000000 2.000000,3.464102 -2.000000,3.464102 -4.000000,0.000000 -2.000000,-3.464102 2.000000,-3.464102 4.000000,0.000000;0,0 4,0;0,0 2,3.464102;0,0 3,1.732051" punti="0,0;4,0;2,3.464102;3,1.732051" etichette="-0.27,-0.35,O;4.32,-0.24,A;2.17,3.79,B;3.22,1.98,H;1.76,-0.31,R;1.33,1.03,a" titolo="$OA$ est un circonradius, et $OH$ est l’apothème"}

::::

:::esempio{titolo="L’hexagone et l’octogone"}

Dans un hexagone régulier, l’angle central est $\dfrac{360^\circ}{6}=60^\circ$. Chaque triangle central d’isoscèles a donc des angles de base qui ajoutent à $180^\circ-60^\circ=120^\circ$, c’est-à-dire $60^\circ$ chacun. Le triangle a trois angles $60^\circ$ et est équilatéral, donc le côté de l’hexagone est égal au rayon du circoncire.

Avec $8$ cm latéral, le périmètre est $6\cdot8=48$ cm. L’apothème est un côté de l’angle droit du triangle dont l’hypoténuse est le rayon de $8$ cm et dont l’autre côté de l’angle droit mesure la moitié d’un côté du polygone, soit $4$ cm.

$$
a=\sqrt{8^2-4^2}=\sqrt{48}=4\sqrt3\,\mathrm{cm}.
$$

Dans un octogone régulier, l’angle central mesure $\dfrac{360^\circ}{8}=45^\circ$ et l’angle intérieur $180^\circ-45^\circ=135^\circ$. L’angle extérieur est $180^\circ-135^\circ=45^\circ$. L’angle extérieur et l’angle central ont la même mesure, mais ils sont différents, parce que l’angle central a son sommet à $O$ et l’angle extérieur a son sommet à un sommet du polygone.

:::

## Polygones inscrits et circonscrits

:::osservazione{#circoscritti titolo="Sommets sur un cercle et côtés tangents"}

Un polygone est **inscrits** dans un cercle si tous ses sommets sont situés sur le cercle. C’est **circonscrit** autour d’un cercle si tous ses côtés sont tangents au cercle, qui se trouve alors à l’intérieur du polygone. Dans un polygone régulier, le circoncircle passe par les sommets et l’incircle touche les côtés, ce qui fait qu’il y a deux cercles différents avec le même centre. Un quadrilatère avec des côtés de différentes longueurs peut également être circonscrit autour d’un cercle.

Dans un quadrilatère circonscrit $ABCD$, les sommes des parties opposées sont égales :

$$
AB+CD=BC+DA.
$$

La raison en est les segments tangents. De chaque sommet, deux segments tangents égaux commencent, atteignant les points de contact des deux côtés qui laissent ce sommet. Appeler $u$, $v$, $w$, $z$ leurs longueurs à partir de $A$, $B$, $C$, $D$. Chaque côté est constitué d’un segment de chacun de ses deux paramètres :

$$
\begin{aligned}
AB+CD&=(u+v)+(w+z)=u+v+w+z,\\[6pt]
BC+DA&=(v+w)+(z+u)=u+v+w+z.
\end{aligned}
$$

Par exemple, si $AB=8$, $BC=6$ et $CD=5$, alors $DA=AB+CD-BC=8+5-6=7$.

::grafico{assi=0 uguale=1 xmin=-3.08 xmax=2.8 ymin=-2.66 ymax=3.72 curve="2*cos(t),2*sin(t),0.000000000000,6.283185307180" linee="2,-2 2,1.400415 -2.571150,3.064178 -1.678199,-2 2,-2" punti="2,-2;2,1.400415;-2.571150,3.064178;-1.678199,-2;2,0;0.684040,1.879385;-1.969616,-0.347296;0,-2" etichette="2.15,-2.36,A;2.31,1.58,B;-2.78,3.4,C;-1.8,-2.35,D" titolo="Le point de tangence partage chaque côté en deux segments issus de ses extrémités"}

:::

## Circonférences et longueurs d’arc

:::teorema{#lunghezze titolo="La fraction d’un tour complet"}

Le nombre $\pi$ (lire «pi») est le rapport entre la longueur d’un cercle et son diamètre, et est d’environ $3.14$. La circonférence est donc

$$
C=2\pi r=\pi d,
$$

où $d=2r$ est le diamètre. Par exemple, avec $r=3$ cm, nous obtenons $C=6\pi$ cm. Dans les résultats exacts, $\pi$ est conservé tel quel. Une roue qui roule sans glisser avance, à chaque tour, par une longueur égale à sa circonférence.

Un arc avec angle central $\alpha$ est la fraction $\dfrac{\alpha}{360^\circ}$ de l’ensemble du cercle. Pour $0<\alpha<360^\circ$, sa longueur est

$$
\ell=\dfrac{\alpha}{360^\circ}\,2\pi r.
$$

Sur le même cercle, les arcs de mesure égale ont des longueurs égales, car une rotation autour du centre prend l’un sur l’autre. Ainsi, une fraction donnée d’un tour complet correspond à la même fraction de la longueur totale. Avec $\alpha=60^\circ$ et $r=6$ cm, l’arc est $\dfrac{60^\circ}{360^\circ}=\dfrac16$ du cercle :

$$
\ell=\frac16\cdot2\pi\cdot6=2\pi\,\mathrm{cm}.
$$

Si un angle inscrit est donné, sa mesure est d’abord doublée pour trouver la mesure de l’arc.

La relation est également utilisée pour trouver l’angle. Un arc de $5\pi$ cm se trouve sur un cercle de rayon $10$ cm, dont la longueur est de $2\pi\cdot10=20\pi$ cm. Le rapport entre les deux longueurs, mesuré dans la même unité, est

$$
\frac{5\pi}{20\pi}=\frac14,
$$

l’angle central est donc $\dfrac14\cdot360^\circ=90^\circ$.

:::

## Aires des disques, des secteurs et des couronnes circulaires

:::teorema{#aree titolo="Aire et contour d’un secteur circulaire"}

L’aire du disque de rayon $r$ est $\pi r^2$. Par exemple, pour $r=3$ cm, l’aire vaut $9\pi$ cm$^2$. L’aire dépend du carré du rayon, donc si le rayon double, l’aire devient $2^2=4$ fois plus grande, tandis que la circonférence double.

Un secteur circulaire avec angle central $\alpha$ est la fraction $\dfrac{\alpha}{360^\circ}$ du disque. Sa limite est constituée de l’arc $\ell$ et des deux rayons. Pour $0<\alpha<360^\circ$, sa zone et son périmètre sont

$$
\begin{aligned}
A_{\mathrm{s}}&=\dfrac{\alpha}{360^\circ}\,\pi r^2,\\[6pt]
P_{\mathrm{s}}&=\ell+2r .
\end{aligned}
$$

La figure montre un quart de disque avec $r=4$ cm, c’est-à-dire $\alpha=90^\circ$ et fraction $\dfrac14$. Nous calculons l’arc, le périmètre, qui comprend l’arc $AB$ et les deux rayons, et l’aire :

$$
\begin{aligned}
\ell&=\frac14\cdot2\pi\cdot4=2\pi\,\mathrm{cm},\\[6pt]
P_{\mathrm{s}}&=(2\pi+8)\,\mathrm{cm},\\[6pt]
A_{\mathrm{s}}&=\frac14\cdot\pi\cdot4^2=4\pi\,\mathrm{cm^2}.
\end{aligned}
$$

Les formules d’arc et de surface contiennent la même fraction $\dfrac{\alpha}{360^\circ}$. De la formule à arc $\dfrac{\alpha}{360^\circ}=\dfrac{\ell}{2\pi r}$ et, en remplaçant la formule à arc,

$$
A_{\mathrm{s}}=\frac{\ell}{2\pi r}\cdot\pi r^2=\frac{r\ell}{2}.
$$

Pour un arc de $9$ cm et un rayon de $6$ cm, on obtient une aire de $\dfrac{6\cdot9}{2}=27$ cm$^2$ sans avoir à calculer l’angle.

::grafico{assi=0 uguale=1 xmin=-0.8 xmax=4.65 ymin=-0.74 ymax=4.65 curve="4*cos(t),4*sin(t),0.000000000000,1.570796326795" poligoni="0,0 4.000000,0.000000 3.984779,0.348623 3.939231,0.694593 3.863703,1.035276 3.758770,1.368081 3.625231,1.690473 3.464102,2.000000 3.276608,2.294306 3.064178,2.571150 2.828427,2.828427 2.571150,3.064178 2.294306,3.276608 2.000000,3.464102 1.690473,3.625231 1.368081,3.758770 1.035276,3.863703 0.694593,3.939231 0.348623,3.984779 0.000000,4.000000" linee="4,0 0,0 0,4" punti="0,0;4,0;0,4" etichette="-0.19,-0.37,O;4.16,-0.37,A;-0.18,4.32,B;2,-0.37,4;-0.3,2,4" titolo="La limite du secteur comprend deux rayons et arc $AB$"}

:::

:::esempio{titolo="Une couronne circulaire et une portion de cette couronne"}

Deux cercles sont **concentrique** s’ils ont le même centre. Un **annulaire** est la partie du plan entre deux cercles concentriques de rayons $R>r$. Sa zone est la différence entre les zones des deux disques :

$$
\pi R^2-\pi r^2=\pi(R^2-r^2).
$$

Une partie d’un annulaire entre deux rayons est calculée en prenant la même fraction d’un tour des deux disques. Avec $R=8$ cm, $r=5$ cm et $\alpha=120^\circ$, la fraction est $\dfrac{120^\circ}{360^\circ}=\dfrac13$ et l’aire est

$$
\frac13\,\pi\,(64-25)=\frac13\cdot39\pi=13\pi\,\mathrm{cm^2}.
$$

La limite de cette portion est constituée de deux arcs, un sur chaque cercle, et deux segments de longueur $R-r$ chacun.

:::
