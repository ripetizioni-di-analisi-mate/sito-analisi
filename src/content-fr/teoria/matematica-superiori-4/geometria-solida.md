---
titolo: "Géométrie euclidienne dans l’espace"
sommario: "Décrire les positions relatives des points, des droites et des plans. Étudier la perpendicularité, les distances et les angles. Reconnaître les polyèdres et les solides de révolution, calculer leurs aires et leurs volumes et appliquer le principe de Cavalieri. Étudier les solides inscrits et circonscrits."
---

## Points, droites et plans dans l’espace

:::definizione{#postulati-spazio titolo="Axiomes d’incidence dans l’espace"}
Les objets primitifs de la géométrie solide sont les **point**, les **droite** et les **plan**. Les objets primitifs sont laissés indéfinis, et leurs propriétés sont spécifiées par postulats. Les postulats d’incidence sont les suivants.
- Un plan passe par trois points non collinéaires.
- Si deux points sur une droite se trouvent dans un plan, alors la droite entière se trouve dans ce dernier.
- Si deux plans distincts partagent un point, ils partagent une droite passant par ce point.

Les postulats aident à déterminer quand plusieurs points ou plusieurs droites se trouvent dans le même plan. Une table à trois pattes est toujours debout sur le sol, les trois jambes touchant, puisque les extrémités des jambes sont trois points non collinéaires et déterminent donc un plan. Avec quatre côtés de l’angle droit, le quatrième point peut se trouver à l’extérieur de cet avion.
:::

:::teorema{#individuare-piano titolo="Comment déterminer un plan"}
Un plan est déterminé uniquement par trois points non collinéaires, par une ligne et un point à l’extérieur, par deux lignes d’intersection, ou par deux lignes parallèles distinctes. Les trois derniers cas se réduisent au premier en choisissant trois points non collinéaires à partir des lignes et des points donnés. Dans le cube $ABCDEFGH$, avec la base $ABCD$ et les bords latéraux $AE$, $BF$, $CG$ et $DH$, les bords parallèles $AE$ et $CG$ déterminent un plan qui coupe le cube dans le rectangle $ACGE$.
:::

:::definizione{#posizioni-rette titolo="Positions relatives de deux droites"}
Deux droites distinctes dans l’espace sont :
- **entre les deux** s’ils ont exactement un point en commun.
- **parallèle** s’ils sont situés dans le même plan et n’ont aucun point en commun.
- **skew** si aucun plan ne les contient tous les deux.

Les droites intersectrices et parallèles sont **coplanaire**, ce qui signifie qu’elles sont dans le même plan. Deux droites de brochet n’ont pas de points communs, comme c’est également le cas de deux droites parallèles. Ce qui distingue les deux cas, c’est que les droites parallèles se trouvent dans un plan commun, alors que les droites de skew ne le font pas. Dans le cube de la figure, les bords $AB$ et $BC$ se croisent à $B$. Les bords $AB$ et $HG$ sont parallèles puisqu’ils sont situés dans le plan $ABGH$ et n’ont aucun point en commun, et les bords $AB$ et $CG$ sont biaisés.

::grafico{assi=0 uguale=1 linee="0,0 4,0 5.41,1.41;0,0 0,4 4,4 4,0;4,4 5.41,5.41 5.41,1.41;0,4 1.41,5.41 5.41,5.41" segmenti="0,0,1.41,1.41;1.41,1.41,5.41,1.41;1.41,1.41,1.41,5.41" etichette="-0.5,-0.5,A;4.15,-0.5,B;5.61,1.11,C;0.86,1.56,D;-0.5,4.1,E;4.15,3.55,F;5.56,5.56,G;0.96,5.61,H" xmin=-1.1 xmax=6.21 ymin=-1.1 ymax=6.21 legenda=0 titolo="Dans le cube $ABCDEFGH$, les droites $AB$ et $CG$ n’ont pas de points en commun et ne sont pas dans le même plan, donc elles sont biaisées"}

:::

:::attenzione
Deux droites sans points communs ne doivent pas être parallèles. Si $AB$ et $CG$ étaient parallèles, ils seraient situés dans un plan contenant $A$, $B$ et $C$, c’est-à-dire le plan de la base. Cependant, le point $G$ ne se trouve pas dans le plan de la base, de sorte que les deux droites sont **skew**.
:::

:::definizione{#posizioni-retta-piano titolo="Positions relatives d’une droite et d’un plan, et de deux plans"}
Une droite et un plan peuvent avoir trois positions relatives :
- la droite **dans les** le plan si au moins deux points de la droite sont dans le plan.
- la droite **intersectes** du plan si elle a exactement un point en commun avec le plan.
- la droite est **parallèle** vers le plan si elle n’a pas de points communs avec le plan.

Deux plans distincts **entre les** s’ils partagent une droite et sont **parallèle** s’ils n’ont pas de points en commun. Le troisième postulat de l’incidence exclut les autres cas. Une droite située à l’extérieur d’un plan est parallèle à ce plan si elle est parallèle à une droite dans le plan. Dans le cube, le bord $EF$ est parallèle au bord $AB$ de la base et est donc parallèle au plan de la base, tandis que le bord $AE$ se croise le plan de la base à $A$. Le plan de la base et le plan de la face $ABFE$ se croisent le long de la droite $AB$. Le plan de la base et celui de la face $EFGH$ sont parallèles.
:::

## Perpendicularité des droites et des plans

:::definizione{#retta-perpendicolare-piano titolo="Droite perpendiculaire à un plan"}
Une droite $r$ reliant un plan $\alpha$ au point $H$ est **perpendiculaire** au plan s’il est perpendiculaire à *chaque* droite de $\alpha$ à $H$. Le point $H$ est appelé **pied** de la perpendiculaire. Un poteau vertical placé dans le sol est un exemple concret. Il fait un angle droit avec chaque droite au sol passant par sa base.

Une droite exactement à travers un point donné dans l’espace est perpendiculaire à un plan donné, et un plan exactement à travers un point donné est perpendiculaire à une droite donnée. Ces deux propriétés nous permettent de parler de la perpendiculaire d’un point à un plan.
:::

:::teorema{#criterio-perpendicolarita titolo="Critère d’une droite perpendiculaire à un plan"}
Si une droite $r$ se croise au plan $\alpha$ au point $H$ et est perpendiculaire à deux droites distinctes dans $\alpha$ à $H$, alors $r$ est perpendiculaire au plan $\alpha$.

Avec ce critère, il faut vérifier seulement deux droites au lieu d’infiniment nombreuses. Dans le cube avec la longueur de bord $4$, le bord $AE$ est perpendiculaire aux bords $AB$ et $AD$ parce que les faces sont carrées. $AE$ est donc perpendiculaire au plan de la base et, en particulier, à la diagonale $AC$. Ainsi, le triangle $ACE$ a un angle droit à $A$. Comme $AC = 4\sqrt{2}$, la diagonale de l’espace du cube a la longueur
$$
CE = \sqrt{AE^2 + AC^2} = \sqrt{16 + 32} = \sqrt{48} = 4\sqrt{3} .
$$
:::

:::teorema{#tre-perpendicolari titolo="Théorème des trois perpendiculaires"}
Soit $PH$ un segment perpendiculaire au plan $\alpha$, avec $H$ dans $\alpha$, et que $r$ soit une droite dans $\alpha$ qui ne passe pas par $H$. Si $A$ est le pied de la droite de $H$ à la droite $r$, le segment $PA$ est perpendiculaire à la droite $r$.

::grafico{assi=0 uguale=1 curve="1.89+(7.4)*t,1.59+(0)*t,0,1" poligoni="0,0 8,0 10.12,2.12 2.12,2.12" linee="0,0 8,0 10.12,2.12 2.12,2.12 0,0;3.42,4.42 3.42,0.42;3.42,0.42 4.59,1.59;3.42,4.42 4.59,1.59;3.58,0.58 3.58,1.03 3.42,0.87;4.43,1.43 4.88,1.43 5.04,1.59" punti="3.42,4.42,pieno,P;4.59,1.59,pieno,A;3.42,0.42,pieno" etichette="2.72,0.12,H;9.29,1.84,r;7.31,0.11,α" xmin=-0.6 xmax=10.72 ymin=-0.6 ymax=5.02 legenda=0 titolo="Trois théorèmes perpendiculaires. Puisque $PH$ est perpendiculaire au plan $\alpha$ et $HA$ est perpendiculaire à la droite $r$, $PA$ est également perpendiculaire à $r$"}

Les trois perpendiculaires sont $PH$ au plan, $HA$ à la droite $r$ et $PA$ à la droite $r$. Le théorème peut être utilisé pour trouver la distance d’un point à une droite dans un plan. Par exemple, si $PH = 3$ et la distance entre $H$ et la droite $r$ est $HA = 4$, alors $PA$ est perpendiculaire à $r$ et le triangle $PHA$ a un angle droit à $H$, de sorte que la distance entre $P$ et $r$ est
$$
PA = \sqrt{3^2 + 4^2} = 5 .
$$
Nous utiliserons ce théorème pour identifier la hauteur d’une face latérale d’une pyramide.
:::

## Projections et distances

::::teorema{#perpendicolare-obliqua titolo="Segments perpendiculaires et obliques"}
Soit $P$ un point situé à l’extérieur du plan $\alpha$ et que $H$ soit le pied de la perpendiculaire de $P$ à $\alpha$. Le point $H$ est appelé la **projection orthogonale** de $P$ sur $\alpha$, et le segment $HA$ est la projection du segment oblique $PA$. Alors :
- pour chaque point $A$ dans $\alpha$ distinct de $H$, nous avons $PA > PH$.
- deux segments obliques $PA$ et $PB$ sont congruents si et seulement si leurs projections $HA$ et $HB$ sont congruentes.

::grafico{assi=0 uguale=1 curve="3.71+(4)*t,4.71+(-4)*t,0,1" poligoni="0,0 9,0 11.12,2.12 2.12,2.12" linee="0,0 9,0 11.12,2.12 2.12,2.12 0,0;3.71,4.71 3.71,0.71;3.71,0.71 7.71,0.71;4.16,0.71 4.16,1.16 3.71,1.16" punti="3.71,4.71,pieno,P;3.71,0.71,pieno,H;7.71,0.71,pieno,A" etichette="8.31,0.11,α" xmin=-0.6 xmax=11.72 ymin=-0.6 ymax=5.31 legenda=0 titolo="Segment perpendiculaire $PH$ et segment oblique $PA$. Triangle $PHA$ a un angle droit à $H$, donc $PA > PH$"}

Le théorème indique que $PH$ est le segment le plus court entre $P$ et le plan. Par exemple, avec $PH = 5$ et $HA = 12$, le segment oblique a une longueur $PA = \sqrt{25 + 144} = 13$, qui est supérieure à $5$. La deuxième partie montre que les points du plan à une distance fixe de $P$ forment un cercle avec le centre $H$.

:::dimostrazione
L’idée est d’utiliser le théorème Pythagore dans le triangle $PHA$. La droite $PH$ est perpendiculaire à $\alpha$, de sorte qu’elle est perpendiculaire à la droite $HA$, qui se trouve dans $\alpha$ et passe par $H$. Le triangle $PHA$ a donc un angle droit à $H$, et
$$
PA^2 = PH^2 + HA^2 .
$$
Comme $A \neq H$, nous avons $HA^2 > 0$, donc $PA^2 > PH^2$ et $PA > PH$. Pour la deuxième partie, écrivez la même relation pour $B$, à savoir $PB^2 = PH^2 + HB^2$. Ainsi, $PA = PB$ si et seulement si $HA^2 = HB^2$, c’est-à-dire si et seulement si $HA = HB$.
:::
::::

:::definizione{#distanze titolo="Distances dans l’espace"}
La **distance d’un point à un plan** est la longueur du segment perpendiculaire $PH$, qui est le plus court de tous les segments reliant le point au plan. Les autres distances se réduisent à celle-ci.
- La distance entre deux plans parallèles est la distance entre n’importe quel point d’un plan et l’autre.
- La distance entre une droite et un plan parallèle est la distance entre n’importe quel point de la droite et le plan.
- La distance entre deux droites de broche est la longueur du segment qui les relie et est perpendiculaire aux deux. Ce segment est appelé le **fréquent perpendiculaire**, et exactement un tel segment existe pour chaque paire de droites de brochet.

Dans le cube avec la longueur de bord $4$, le sommet $G$ est à une distance de $4$ du plan de la base, et la face supérieure est à une distance de $4$ de la base. Pour les droites de broche $AB$ et $CG$, la perpendiculaire commune est le bord $BC$, qui est perpendiculaire à $AB$ dans la base et à $CG$ dans la face $BCGF$. Par conséquent, la distance entre les droites est $BC = 4$.
:::

## Angles entre les droites et les plans, et angles dièdres

:::definizione{#angolo-retta-piano titolo="Angle entre une droite et un plan"}
Si une droite $r$ est oblique au plan $\alpha$, ce qui signifie qu’elle coupe le plan sans être perpendiculaire à lui, l’**angle entre la droite et le plan** est l’angle aigu entre $r$ et sa projection orthogonale sur $\alpha$. Si $r$ est perpendiculaire à $\alpha$, l’angle est un angle droit. Si $r$ est parallèle à $\alpha$ ou se trouve dans $\alpha$, l’angle est zéro.

Dans le triangle droit $PHA$, l’angle $\theta$ à $A$ peut être trouvé en trigonométrie, puisque $PH = PA \sin\theta$ et $HA = PA \cos\theta$. Dans le cube avec la longueur de bord $4$, la diagonale $CE$ projette sur la diagonale de base $CA$, puisque $A$ est la projection de $E$. L’angle $\theta$ entre la diagonale de l’espace et la base satisfait donc
$$
\tan\theta = \frac{AE}{AC} = \frac{4}{4\sqrt{2}} = \frac{\sqrt{2}}{2} ,
\qquad
\theta = \arctan\frac{\sqrt{2}}{2} \approx 35.3° .
$$
:::

:::definizione{#diedro titolo="Angle dièdre et section normale"}
Deux demi-plans $\alpha$ et $\beta$ avec la même droite de démarcation $s$ divisent l’espace en deux régions. Chaque région avec les deux demi-plans est appelée un **angle dièdre**. La droite $s$ est la **bord** de l’angle dièdre, et les demi-plans sont sa **faces**. La **section normale** d’un angle dièdre est l’angle obtenu en le coupant avec un plan perpendiculaire au bord. C’est l’angle entre deux rayons, un dans chaque face, perpendiculaire à $s$ au même point.

::grafico{assi=0 uguale=1 poligoni="0,0 5,0 7.12,2.12 2.12,2.12;0,0 2.5,4.33 4.62,6.45 2.12,2.12" linee="0,0 5,0 7.12,2.12 2.12,2.12;0,0 2.5,4.33 4.62,6.45 2.12,2.12;-0.28,-0.28 2.4,2.4;5.06,1.06 1.06,1.06 3.06,4.52;2.16,1.06 2.16,1.16 2.14,1.25 2.12,1.35 2.09,1.44 2.06,1.53 2.01,1.61 1.96,1.69 1.9,1.77 1.84,1.84 1.77,1.9 1.69,1.96 1.61,2.01" etichette="2.29,1.71,θ;2.5,2.5,s;4.54,0.14,α;2.44,3.87,β" xmin=-0.88 xmax=7.72 ymin=-0.88 ymax=7.05 legenda=0 titolo="Angle dièdre avec bord $s$ et faces $\alpha$ et $\beta$. Sa section normale est l’angle $\theta$ entre deux rayons perpendiculaires au bord"}

Toutes les sections normales d’un angle dièdre sont congruentes, de sorte que la **mesure d’un angle dièdre** est défini comme la mesure de sa section normale. Un angle dièdre est droit quand sa section normale est un angle droit. Dans ce cas, les plans contenant ses faces sont **perpendiculaire**. Par exemple, deux faces adjacentes d’un cube forment un angle dièdre droit parce que la section normale le long du bord $AB$ est l’angle $\widehat{DAE}$, qui est un angle droit.
:::

:::esempio{titolo="Angle dièdre entre la base et la face latérale d’une pyramide"}
Une pyramide régulière a une base carrée $ABCD$ avec la longueur du côté $6$ et la hauteur $VH = 4$, où $H$ est le centre de la place. Nous cherchons la mesure de l’angle dièdre avec le bord $AB$ formé par la base et la face $VAB$. Soit $M$ le point médian de $AB$. Le segment $HM$ est perpendiculaire à $AB$ et a une longueur $3$, la moitié de la longueur du côté. Par le **trois théorèmes perpendiculaires**, appliqué au $VH$ perpendiculaire à la base et au $HM$ perpendiculaire à $AB$, il s’ensuit que $VM$ est également perpendiculaire à $AB$. Par conséquent, l’angle $\widehat{VMH}$ est la section normale de l’angle dièdre, et dans le triangle $VHM$, avec un angle droit à $H$, nous avons
$$
\tan\widehat{VMH} = \frac{VH}{HM} = \frac{4}{3} ,
\qquad
\widehat{VMH} = \arctan\frac{4}{3} \approx 53.1° .
$$

::grafico{assi=0 uguale=1 curve="0+(-1.06)*t,4+(-5.06)*t,0,1" linee="-4.06,-1.06 1.94,-1.06 4.06,1.06;-4.06,-1.06 0,4 1.94,-1.06;0,4 4.06,1.06" segmenti="4.06,1.06,-1.94,1.06;-1.94,1.06,-4.06,-1.06;0,4,-1.94,1.06;0,4,0,0;0,0,-1.06,-1.06" etichette="-4.56,-1.56,A;2.09,-1.56,B;4.26,0.86,C;-2.49,1.16,D;0.1,4.2,V;0.15,-0.1,H;-1.01,-1.66,M;-1.13,-0.48,3;0.15,2,4" xmin=-5.16 xmax=4.86 ymin=-2.26 ymax=4.8 legenda=0 titolo="Dans la pyramide régulière avec base carrée $ABCD$, la hauteur de l’inclinaison $VM$ et le segment $HM$ sont perpendiculaires au bord $AB$. Angle $\widehat{VMH}$ est la section normale de l’angle dièdre avec le bord $AB$"}

:::

## Polyèdres, prismes et parallélépipèdes

:::definizione{#poliedro titolo="Polyèdre"}
Un **polyèdre** est la région d’espace bornée par un nombre fini de polygones disposés de sorte que chaque côté d’un polygone soit un côté exactement d’un autre polygone. Les polygones sont les **faces**, leurs côtés sont les **bords**, et leurs sommets sont les **verticilles** du polyèdre. Un polyèdre est **convexe** si, pour chaque face, le polyèdre entier se trouve d’un côté du plan de cette face. Un cube est un polyèdre convexe avec des faces carrées $6$, des bords $12$ et des sommets $8$.
:::

:::definizione{#prisma titolo="Prisme"}
A **prisme** est un polyèdre borné par deux polygones congruents dans des plans parallèles, son **bases**, et par les parallélogrammes joignant les côtés correspondants des bases, son **faces latérales**. L’**hauteur** d’un prisme est la distance entre les plans de ses bases. Un prisme est **droite** si ses bords latéraux sont perpendiculaires à ses bases. Dans ce cas, ses faces latérales sont rectangles et sa hauteur égale la longueur d’un bord latéral. Un prisme droit est **régulière** si ses bases sont des polygones réguliers. Un prisme régulier avec une base hexagonale a des faces $8$, des bords $18$ et des sommets $12$.
:::

::::teorema{#aree-prisma titolo="Aire latérale et aire totale d’un prisme droit"}
Considérer un prisme droit avec l’aire de base $B$, périmètre de base $2p$ et hauteur $h$. Sa surface latérale $A_l$ et sa surface totale $A_t$ sont
$$
A_l = 2p \cdot h ,
\qquad
A_t = A_l + 2B .
$$
Par exemple, considérez un prisme droit de hauteur $10$ dont la base est un triangle droit avec les côtés de l’angle droit $3$ et $4$. La base est hypoténueuse $5$, périmètre $2p = 12$ et zone $B = 6$. Par conséquent, $A_l = 12 \cdot 10 = 120$ et $A_t = 120 + 12 = 132$.

:::dimostrazione
Les faces latérales d’un prisme droit sont rectangles. La base de chaque rectangle est un côté du polygone de base et sa hauteur est le bord latéral du prisme, de longueur $h$. Si les côtés de la base sont $l_1, l_2, \dots, l_n$, la somme des surfaces des faces latérales est $l_1 h + l_2 h + \dots + l_n h = (l_1 + l_2 + \dots + l_n)\, h = 2p \cdot h$. Pour la surface totale, ajouter les zones des deux bases congruentes, chacune de l’aire $B$.
:::
::::

:::definizione{#parallelepipedo titolo="Parallélépipède"}
Un **parallélépipéd** est un prisme dont les bases sont des parallélogrammes. Les six faces sont donc des parallélogrammes, et les faces opposées sont congruentes et reposent dans des plans parallèles. Un parallélépipédaire droit avec une base rectangulaire est appelé un **prisme rectangulaire**. Il a six faces rectangulaires, et les trois bords du même sommet ont des longueurs $a$, $b$ et $c$, appelé son **dimensions**. Un **cube** est un prisme rectangulaire dont les trois dimensions sont égales. La surface totale d’un prisme rectangulaire est $A_t = 2\,(ab + ac + bc)$, puisque les faces forment trois paires de rectangles congruents. Pour $a = 3$, $b = 4$ et $c = 12$, nous obtenons $A_t = 2\,(12 + 36 + 48) = 192$.
:::

::::teorema{#diagonale-parallelepipedo titolo="Diagonale d’un pavé droit"}
Dans un prisme rectangulaire aux dimensions $a$, $b$ et $c$, la diagonale de l’espace a une longueur
$$
d = \sqrt{a^2 + b^2 + c^2} .
$$
En particulier, la diagonale de l’espace d’un cube avec la longueur de bord $l$ a la longueur $d = \sqrt{3l^2} = l\sqrt{3}$. Pour les dimensions $3$, $4$ et $12$, nous obtenons $d = \sqrt{9 + 16 + 144} = \sqrt{169} = 13$. La formule peut également être utilisée en sens inverse pour trouver une dimension compte tenu de la diagonale et des deux autres dimensions.

::grafico{assi=0 uguale=1 curve="0+(7.41)*t,0+(1.41)*t,0,1;0+(7.41)*t,0+(4.41)*t,0,1" linee="0,0 6,0 7.41,1.41;0,0 0,3 6,3 6,0;6,3 7.41,4.41 7.41,1.41;0,3 1.41,4.41 7.41,4.41" segmenti="0,0,1.41,1.41;1.41,1.41,7.41,1.41;1.41,1.41,1.41,4.41" etichette="-0.5,-0.5,A;6.15,-0.5,B;7.61,1.11,C;0.86,1.56,D;-0.5,3.1,E;6.15,2.55,F;7.56,4.56,G;0.96,4.61,H;3,-0.55,a;6.91,0.51,b;6.15,1.5,c" xmin=-1.1 xmax=8.21 ymin=-1.15 ymax=5.21 legenda=0 titolo="La diagonale de l’espace $AG$ du prisme rectangulaire est l’hypoténuse du triangle $ACG$, qui a un angle droit à $C$. Le segment $AC$ est une diagonale de la base."}

:::dimostrazione
L’idée est d’appliquer le théorème Pythagore deux fois, d’abord dans la base, puis dans le triangle $ACG$. Soit $AB = a$, $BC = b$ et $CG = c$. Triangle $ABC$ a un angle droit à $B$, donc la diagonale de base a une longueur
$$
AC^2 = a^2 + b^2 .
$$
Le bord $CG$ est perpendiculaire aux bords $CB$ et $CD$, qui se trouvent dans la base et passent par $C$. Par le critère de la perpendiculaire, $CG$ est perpendiculaire au plan de la base et donc à la droite $CA$. Ainsi, le triangle $ACG$ a un angle droit à $C$, et
$$
AG^2 = AC^2 + CG^2 = a^2 + b^2 + c^2 .
$$
Prendre la racine carrée donne la formule.
:::
::::

## Pyramides et troncs de pyramide

:::definizione{#piramide titolo="Pyramides, pyramides droites et pyramides régulières"}
Un **pyramide** est un polyèdre borné par un polygone, sa **base**, et les triangles dont les bases sont les côtés de ce polygone et dont le sommet commun est un point $V$ en dehors du plan de la base. L’**hauteur** est la distance $VH$ du sommet au plan de la base. Une pyramide avec une base triangulaire est appelée un **tétraèdre**.

Une pyramide est **droite** si sa base a un cercle inscrit et le pied $H$ de son altitude est le centre de ce cercle. C’est **régulière** si, en plus, la base est un polygone régulier. Dans une pyramide droite, les hauteurs de ses faces latérales tirées de $V$ sont concordantes, et leur longueur commune est appelée l’**Hauteur de l’inclinaison** de la pyramide.
:::

:::richiamo{titolo="Théorème des trois perpendiculaires"}
Si $PH$ est perpendiculaire au plan $\alpha$, avec $H$ dans $\alpha$, et $HA$ est perpendiculaire à la droite $r$ dans $\alpha$, avec $A$ sur $r$, alors $PA$ est perpendiculaire à $r$.
:::

::::teorema{#apotema-piramide titolo="Apothème d’une pyramide droite"}
Considérer une pyramide droite de hauteur $h$, et soit $r$ être le rayon du cercle inscrit dans sa base. La hauteur de l’inclinaison $a$ de la pyramide satisfait
$$
a = \sqrt{h^2 + r^2} .
$$
Dans une pyramide régulière avec une base carrée de côté $6$ et de hauteur $4$, le rayon du cercle inscrit dans le carré est la moitié de son côté, à savoir $3$, de sorte que la hauteur de l’inclinaison est $a = \sqrt{16 + 9} = 5$. Pour trouver le bord latéral $VA$, utilisez la distance $HA = 3\sqrt{2}$, la moitié de la diagonale du carré. Le bord a la longueur $VA = \sqrt{16 + 18} = \sqrt{34}$.

:::dimostrazione
L’idée est d’identifier la hauteur d’une face latérale en utilisant les trois théorèmes perpendiculaires. Soit $M$ le point où le cercle inscrit dans la base touche le côté $AB$. Le rayon $HM$ est perpendiculaire à $AB$, car un rayon est perpendiculaire à la tangente au point de tangence, et a une longueur $r$. Le segment $VH$ est perpendiculaire au plan de la base, de sorte que par le théorème des trois perpendiculaires, $VM$ est perpendiculaire également à $AB$. Par conséquent, $VM$ est la hauteur de la face $VAB$, c’est-à-dire la hauteur de l’inclinaison $a$. Le triangle $VHM$ a un angle droit à $H$ car $VH$ est perpendiculaire à chaque droite de la base par $H$, et le théorème de Pythagore donne $a^2 = h^2 + r^2$.
:::
::::

:::teorema{#aree-piramide titolo="Surface latérale et totale d’une pyramide droite"}
Pour une pyramide droite avec l’aire de base $B$, périmètre de base $2p$ et hauteur de pente $a$, nous avons
$$
A_l = p \cdot a ,
\qquad
A_t = A_l + B .
$$
La formule suit parce que les faces latérales sont des triangles dont les bases sont les côtés du polygone de base et dont les hauteurs sont toutes $a$. Leurs zones se complètent donc à $\dfrac{1}{2}\,(l_1 + \dots + l_n)\,a = \dfrac{2p \cdot a}{2} = p \cdot a$. Pour la pyramide carrée avec le côté de base $6$ et la hauteur de l’inclinaison $5$, le semi-périmètre est $p = 12$, donc $A_l = 12 \cdot 5 = 60$ et $A_t = 60 + 36 = 96$.
:::

:::teorema{#sezione-parallela-piramide titolo="Section d’une pyramide par un plan parallèle à la base"}
Couper une pyramide de hauteur $h$ et la surface de base $B$ avec un plan parallèle à sa base à une distance de $x$ de l’apex, avec $0 < x < h$. La section transversale est un polygone semblable à la base avec le facteur d’échelle $\dfrac{x}{h}$, et sa surface $B'$ est
$$
B' = B \left( \frac{x}{h} \right)^2 .
$$
Le rapport des surfaces est le carré du facteur d’échelle, comme pour les polygones similaires dans le plan. Pour une pyramide de hauteur $12$ avec la surface de base $81$, la section à une distance de $8$ de l’apex a la surface $81 \cdot \left( \dfrac{8}{12} \right)^2 = 81 \cdot \dfrac{4}{9} = 36$.
:::

:::definizione{#tronco-piramide titolo="Tronc de pyramide"}
Le **tronc de pyramide** est la partie de la pyramide entre sa base et une section transversale parallèle à la base. Les deux bases sont des polygones similaires dans les plans parallèles, les faces latérales sont des trapèzes, et la hauteur du frustum est la distance entre ses bases. Si la pyramide originale est régulière, les faces latérales sont des isocèles congruents trapèzes et leur hauteur est appelée le **apothème du tronc de pyramide**. L’aire latérale d’un tronc de pyramide régulière vaut
$$
A_l = (p + p') \cdot a ,
$$
où $p$ et $p'$ sont les semi-périmètres des bases et $a$ est la hauteur de l’inclinaison, puisque la surface de chaque trapèze égale la moitié de la somme de ses bases par sa hauteur. Considérons un tronc de pyramide dont les bases carrées ont pour côtés $10$ et $4$ et dont la hauteur vaut $4$. Coupez-le avec le plan à travers les centres des bases perpendiculaires à deux côtés opposés. La section est un trapèze isocèle de hauteur $4$ et de bases $10$ et $4$. Ses côtés non parallèles sont des apothèmes du tronc de pyramide. La différence entre les demi-longueurs des bases est de $5 - 2 = 3$, donc $a = \sqrt{16 + 9} = 5$. Les semi-périmètres sont $20$ et $8$, donc $A_l = 28 \cdot 5 = 140$ et $A_t = 140 + 100 + 16 = 256$.
:::

## Polyèdres réguliers et formule d’Euler

:::definizione{#poliedro-regolare titolo="Polyèdre régulier"}
Un polyèdre convexe est **régulière** si ses faces sont des polygones réguliers congruents et que le même nombre de faces se rencontrent à chaque sommet. Le cube est régulier car il a six faces carrées congruentes et trois faces se rencontrent à chaque sommet. Un prisme droit avec des bases triangulaires équilatérales et des faces latérales carrées n’est *pas* régulier, car il a deux types de faces différents.
:::

::::teorema{#cinque-poliedri-regolari titolo="Les cinq polyèdres réguliers"}
Il y a exactement cinq polyèdres ordinaires. Les **tétraèdre**, **octaèdre** et **icosaèdre** ont des faces triangulaires, les **cube** ont des faces carrées et les **dodécaèdre** ont des faces pentagonales.

| polyèdre | faces $F$ | Sommets $V$ | bords $S$ | faces à un sommet |
| --- | --- | --- | --- | --- |
| tétraèdre | $4$ | $4$ | $6$ | Triangles $3$ |
| octaèdre | $8$ | $6$ | $12$ | Triangles $4$ |
| icosaèdre | $20$ | $12$ | $30$ | Triangles $5$ |
| cube | $6$ | $8$ | $12$ | $3$ carrés |
| dodécaèdre | $12$ | $20$ | $30$ | pentagones $3$ |

:::dimostrazione
L’idée est de compter combien de faces peuvent se rencontrer à un sommet. Dans un polyèdre convexe, les angles de la face à chaque sommet s’additionnent jusqu’à moins de $360°$. Nous acceptons cette propriété sans preuve. On peut le voir avec un modèle en papier, car si les angles s’additionnent à $360°$, les faces sont plates et ne forment pas un point. De plus, au moins trois faces se rencontrent à un sommet, puisque deux faces seuls ne peuvent pas enfermer une région d’espace. Si les faces $k$, chacune avec l’angle $\varphi$, se rencontrent à un sommet, nous devons donc avoir $k \cdot \varphi < 360°$ avec $k \geq 3$.
- Pour les triangles équilatéraux, $\varphi = 60°$, donc $k \cdot 60° < 360°$ donne $k < 6$. Les valeurs possibles sont $k = 3, 4, 5$, qui correspondent au tétraèdre, à l’octaèdre et à l’icosaèdre.
- Pour les carrés, $\varphi = 90°$, donc $k < 4$, et la seule valeur est $k = 3$, correspondant au cube.
- Pour les pentagones réguliers, $\varphi = 108°$, donc $k < \dfrac{360}{108} \approx 3.3$, et la seule valeur est $k = 3$, correspondant au dodécaèdre.
- Pour les hexagones réguliers, $\varphi = 120°$, et déjà $3 \cdot 120° = 360°$. Par conséquent, aucune valeur $k \geq 3$ ne satisfait à la condition. Pour les polygones avec plus de côtés, l’angle est encore plus grand.

Il y a donc cinq combinaisons possibles. La construction des cinq polyèdres vérifie leur existence.
:::
::::

:::teorema{#relazione-eulero titolo="Formule d’Euler"}
Dans chaque polyèdre convexe, le nombre de faces $F$, le nombre de sommets $V$ et le nombre de bords $S$ satisfont
$$
F + V - S = 2 .
$$
Nous pouvons vérifier cette relation dans le tableau de polyèdre ordinaire. Pour le cube, $6 + 8 - 12 = 2$, et pour l’icosaèdre, $20 + 12 - 30 = 2$. Il tient également pour polyèdre qui ne sont pas réguliers. Pour le prisme hexagonal, $8 + 12 - 18 = 2$. Nous pouvons utiliser la relation pour trouver l’un des trois nombres des deux autres. Le dodécaèdre a des faces pentagonaux $12$. Chaque bord appartient à deux faces, donc $S = \dfrac{12 \cdot 5}{2} = 30$, et la formule d’Euler donne $V = 2 - F + S = 2 - 12 + 30 = 20$.
:::

## Solides de révolution

:::definizione{#solidi-rotazione titolo="Solides de révolution"}
Un **solide de la révolution** est le solide balayé par une figure plane car il fait un tour complet sur une droite dans son plan, appelé l’**axe de rotation**.
- Un **cylindre** est généré par rotation d’un rectangle autour d’un de ses côtés.
- Un **cône** est généré par rotation d’un triangle droit autour d’une de ses côtés de l’angle droit.
- Un **tronc de cône** est généré par rotation d’un trapèze droit autour de la jambe perpendiculaire à ses bases.
- Une **sphère solide** est généré par rotation d’un disque semi-circulaire autour de son diamètre.

Le côté qui balaye la surface latérale pendant qu’elle tourne est appelé le **Générateur**. Les sections transversales d’un solide de révolution par des plans perpendiculaires à son axe sont des disques. Par exemple, la rotation d’un rectangle avec des longueurs latérales $3$ et $5$ autour du côté de la longueur $5$ génère un cylindre avec un rayon $3$ et une hauteur $5$.
:::

:::teorema{#aree-cilindro titolo="Aire latérale et aire totale d’un cylindre"}
Pour un cylindre avec rayon de base $r$ et hauteur $h$, nous avons
$$
A_l = 2\pi r h ,
\qquad
A_t = 2\pi r h + 2\pi r^2 = 2\pi r\,(h + r) .
$$
La coupe de la surface latérale le long d’un générateur et le déroulant sur un plan donne un rectangle avec la base $2\pi r$, la circonférence du cercle de base, et la hauteur $h$. Cela donne la première formule. Un cylindre avec rayon $3$ et hauteur $5$ a $A_l = 30\pi$ et $A_t = 30\pi + 18\pi = 48\pi$. Un cylindre est appelé **équilatéral** si $h = 2r$, c’est-à-dire si sa section transversale par un plan contenant son axe est un carré.

::grafico{assi=0 uguale=1 curve="0+(3)*t,5+(0)*t,0,1" linee="-3,0 -2.97,-0.12 -2.9,-0.23 -2.77,-0.34 -2.6,-0.45 -2.38,-0.55 -2.12,-0.64 -1.83,-0.71 -1.5,-0.78 -1.15,-0.83 -0.78,-0.87 -0.39,-0.89 0,-0.9 0.39,-0.89 0.78,-0.87 1.15,-0.83 1.5,-0.78 1.83,-0.71 2.12,-0.64 2.38,-0.55 2.6,-0.45 2.77,-0.34 2.9,-0.23 2.97,-0.12 3,0;3,5 2.97,5.12 2.9,5.23 2.77,5.34 2.6,5.45 2.38,5.55 2.12,5.64 1.83,5.71 1.5,5.78 1.15,5.83 0.78,5.87 0.39,5.89 0,5.9 -0.39,5.89 -0.78,5.87 -1.15,5.83 -1.5,5.78 -1.83,5.71 -2.12,5.64 -2.38,5.55 -2.6,5.45 -2.77,5.34 -2.9,5.23 -2.97,5.12 -3,5 -2.97,4.88 -2.9,4.77 -2.77,4.66 -2.6,4.55 -2.38,4.45 -2.12,4.36 -1.83,4.29 -1.5,4.22 -1.15,4.17 -0.78,4.13 -0.39,4.11 0,4.1 0.39,4.11 0.78,4.13 1.15,4.17 1.5,4.22 1.83,4.29 2.12,4.36 2.38,4.45 2.6,4.55 2.77,4.66 2.9,4.77 2.97,4.88 3,5;-3,0 -3,5;3,0 3,5" segmenti="3,0,2.94,0.18;2.94,0.18,2.77,0.34;2.77,0.34,2.49,0.5;2.49,0.5,2.12,0.64;2.12,0.64,1.67,0.75;1.67,0.75,1.15,0.83;1.15,0.83,0.59,0.88;0.59,0.88,0,0.9;0,0.9,-0.59,0.88;-0.59,0.88,-1.15,0.83;-1.15,0.83,-1.67,0.75;-1.67,0.75,-2.12,0.64;-2.12,0.64,-2.49,0.5;-2.49,0.5,-2.77,0.34;-2.77,0.34,-2.94,0.18;-2.94,0.18,-3,0;0,0,0,5;0,0,3,0" etichette="1.2,5.25,r;0.15,2.5,h;0.15,-0.45,O;0.15,5.15,O′" xmin=-3.6 xmax=3.6 ymin=-1.5 ymax=6.5 legenda=0 titolo="Cylindre avec rayon $r$ et hauteur $h$. Son axe $OO'$ est perpendiculaire aux deux bases"}

:::

::::teorema{#aree-cono titolo="Aire latérale et aire totale d’un cône"}
Pour un cône avec rayon de base $r$ et hauteur $h$, l’**Hauteur de l’inclinaison**, c’est-à-dire la longueur d’un générateur, est $a = \sqrt{h^2 + r^2}$, et
$$
A_l = \pi r a ,
\qquad
A_t = \pi r a + \pi r^2 = \pi r\,(a + r) .
$$
Un cône avec rayon $3$ et hauteur $4$ a une hauteur d’inclinaison $a = \sqrt{16 + 9} = 5$, donc $A_l = 15\pi$ et $A_t = 15\pi + 9\pi = 24\pi$.

::grafico{assi=0 uguale=1 curve="3+(-3)*t,0+(4)*t,0,1" linee="-3,0 -2.97,-0.12 -2.9,-0.23 -2.77,-0.34 -2.6,-0.45 -2.38,-0.55 -2.12,-0.64 -1.83,-0.71 -1.5,-0.78 -1.15,-0.83 -0.78,-0.87 -0.39,-0.89 0,-0.9 0.39,-0.89 0.78,-0.87 1.15,-0.83 1.5,-0.78 1.83,-0.71 2.12,-0.64 2.38,-0.55 2.6,-0.45 2.77,-0.34 2.9,-0.23 2.97,-0.12 3,0;-3,0 0,4 3,0" segmenti="3,0,2.94,0.18;2.94,0.18,2.77,0.34;2.77,0.34,2.49,0.5;2.49,0.5,2.12,0.64;2.12,0.64,1.67,0.75;1.67,0.75,1.15,0.83;1.15,0.83,0.59,0.88;0.59,0.88,0,0.9;0,0.9,-0.59,0.88;-0.59,0.88,-1.15,0.83;-1.15,0.83,-1.67,0.75;-1.67,0.75,-2.12,0.64;-2.12,0.64,-2.49,0.5;-2.49,0.5,-2.77,0.34;-2.77,0.34,-2.94,0.18;-2.94,0.18,-3,0;0,0,0,4;0,0,3,0" etichette="1.3,-0.5,r;0.15,1.7,h;1.75,2.2,a;0.15,4.1,V" xmin=-3.6 xmax=3.6 ymin=-1.5 ymax=4.7 legenda=0 titolo="Cône avec rayon $r$ et hauteur $h$. Sa hauteur d’inclinaison $a$ est l’hypoténue d’un triangle droit avec les côtés de l’angle droit $r$ et $h$"}

:::dimostrazione
L’idée est de dérouler la surface latérale sur un plan. La coupe le long d’un générateur donne un secteur circulaire de rayon $a$ dont l’arc a une longueur $2\pi r$, la circonférence de la base. La surface d’un secteur circulaire équivaut à la moitié du produit de sa longueur d’arc et de son rayon, tout comme la surface d’un triangle équivaut à la moitié du produit de sa base et de sa hauteur. Par conséquent
$$
A_l = \frac{1}{2} \cdot 2\pi r \cdot a = \pi r a .
$$
Pour un cône avec rayon $3$ et hauteur de rainure $5$, le secteur a un angle central de $\dfrac{2\pi r}{a} = \dfrac{6\pi}{5}$ radians, ou $216°$.
:::
::::

:::teorema{#aree-tronco-cono titolo="Aire latérale d’un tronc de cône"}
Pour un frustum conique avec radius de base $R$ et $r$, où $R > r$ et hauteur $h$, la hauteur de l’inclinaison est $a = \sqrt{h^2 + (R - r)^2}$ et la surface latérale est
$$
A_l = \pi\,(R + r)\,a .
$$
La hauteur de l’inclinaison est l’hypoténuse d’un triangle droit dont les jambes sont la hauteur et la différence des rayons, comme le montre le trapèze droit qui génère le frustum. La formule de surface suit en soustrayant les surfaces latérales des deux cônes. Pour $R = 6$, $r = 3$ et $h = 4$, nous obtenons $a = \sqrt{16 + 9} = 5$, donc $A_l = 45\pi$ et la surface totale est $A_t = 45\pi + 36\pi + 9\pi = 90\pi$.
:::

::::teorema{#sezione-sfera titolo="Sections planes d’une sphère"}
La **surface sphérique** avec centre $O$ et rayon $R$ est l’ensemble de tous les points dans l’espace à une distance de $R$ de $O$. La **sphère solide** est constitué de la surface sphérique et de son intérieur. Un plan à une distance de $d$ du centre, avec $0 \leq d < R$, coupe la sphère solide dans un disque de rayon
$$
r = \sqrt{R^2 - d^2} .
$$
Si $d = R$, le plan est **tangente** à la sphère et a exactement un point en commun avec elle. Si $d > R$, le plan se trouve à l’extérieur de la sphère. Pour $d = 0$, la section transversale est un **disque limité par un grand cercle** de rayon $R$. Pour les $R = 5$ et $d = 3$, la section transversale a un rayon $4$ et une surface $16\pi$.

::grafico{assi=0 uguale=1 linee="5,0 4.98,0.44 4.92,0.87 4.83,1.29 4.7,1.71 4.53,2.11 4.33,2.5 4.1,2.87 3.83,3.21 3.54,3.54 3.21,3.83 2.87,4.1 2.5,4.33 2.11,4.53 1.71,4.7 1.29,4.83 0.87,4.92 0.44,4.98 0,5 -0.44,4.98 -0.87,4.92 -1.29,4.83 -1.71,4.7 -2.11,4.53 -2.5,4.33 -2.87,4.1 -3.21,3.83 -3.54,3.54 -3.83,3.21 -4.1,2.87 -4.33,2.5 -4.53,2.11 -4.7,1.71 -4.83,1.29 -4.92,0.87 -4.98,0.44 -5,0 -4.98,-0.44 -4.92,-0.87 -4.83,-1.29 -4.7,-1.71 -4.53,-2.11 -4.33,-2.5 -4.1,-2.87 -3.83,-3.21 -3.54,-3.54 -3.21,-3.83 -2.87,-4.1 -2.5,-4.33 -2.11,-4.53 -1.71,-4.7 -1.29,-4.83 -0.87,-4.92 -0.44,-4.98 0,-5 0.44,-4.98 0.87,-4.92 1.29,-4.83 1.71,-4.7 2.11,-4.53 2.5,-4.33 2.87,-4.1 3.21,-3.83 3.54,-3.54 3.83,-3.21 4.1,-2.87 4.33,-2.5 4.53,-2.11 4.7,-1.71 4.83,-1.29 4.92,-0.87 4.98,-0.44 5,0;-5,0 -4.96,-0.2 -4.83,-0.39 -4.62,-0.57 -4.33,-0.75 -3.97,-0.91 -3.54,-1.06 -3.04,-1.19 -2.5,-1.3 -1.91,-1.39 -1.29,-1.45 -0.65,-1.49 0,-1.5 0.65,-1.49 1.29,-1.45 1.91,-1.39 2.5,-1.3 3.04,-1.19 3.54,-1.06 3.97,-0.91 4.33,-0.75 4.62,-0.57 4.83,-0.39 4.96,-0.2 5,0;-4,3 -3.97,2.84 -3.86,2.69 -3.7,2.54 -3.46,2.4 -3.17,2.27 -2.83,2.15 -2.44,2.05 -2,1.96 -1.53,1.89 -1.04,1.84 -0.52,1.81 0,1.8 0.52,1.81 1.04,1.84 1.53,1.89 2,1.96 2.44,2.05 2.83,2.15 3.17,2.27 3.46,2.4 3.7,2.54 3.86,2.69 3.97,2.84 4,3" segmenti="5,0,4.9,0.29;4.9,0.29,4.62,0.57;4.62,0.57,4.16,0.83;4.16,0.83,3.54,1.06;3.54,1.06,2.78,1.25;2.78,1.25,1.91,1.39;1.91,1.39,0.98,1.47;0.98,1.47,0,1.5;0,1.5,-0.98,1.47;-0.98,1.47,-1.91,1.39;-1.91,1.39,-2.78,1.25;-2.78,1.25,-3.54,1.06;-3.54,1.06,-4.16,0.83;-4.16,0.83,-4.62,0.57;-4.62,0.57,-4.9,0.29;-4.9,0.29,-5,0;4,3,3.92,3.23;3.92,3.23,3.7,3.46;3.7,3.46,3.33,3.67;3.33,3.67,2.83,3.85;2.83,3.85,2.22,4;2.22,4,1.53,4.11;1.53,4.11,0.78,4.18;0.78,4.18,0,4.2;0,4.2,-0.78,4.18;-0.78,4.18,-1.53,4.11;-1.53,4.11,-2.22,4;-2.22,4,-2.83,3.85;-2.83,3.85,-3.33,3.67;-3.33,3.67,-3.7,3.46;-3.7,3.46,-3.92,3.23;-3.92,3.23,-4,3;0,0,0,3;0,3,4,3;0,0,4,3" etichette="0.15,-0.6,O;-0.55,3.15,O′;0.25,1.4,d;1.8,3.15,r;2.3,1,R" xmin=-5.6 xmax=5.6 ymin=-5.6 ymax=5.6 legenda=0 titolo="Le plan à une distance de $d$ du centre $O$ coupe la sphère de rayon $R$ dans un disque avec centre $O'$ et rayon $r = \sqrt{R^2 - d^2}$"}

:::dimostrazione
Soit $O'$ la projection de $O$ sur le plan, de sorte que $OO' = d$, et que $P$ soient un point commun au plan et à la surface sphérique. La droite $OO'$ est perpendiculaire au plan, de sorte que le triangle $OO'P$ a un angle droit à $O'$. Par le théorème pythagore,
$$
O'P^2 = OP^2 - OO'^2 = R^2 - d^2 .
$$
Chaque point commun au plan et à la surface est donc à la même distance $\sqrt{R^2 - d^2}$ de $O'$, de sorte que la section transversale est le disque avec centre $O'$ et rayon $\sqrt{R^2 - d^2}$.
:::
::::

## Volumes et principe de Cavalieri

:::teorema{#principio-cavalieri titolo="Principe de Cavalieri"}
Considérer deux solides et un plan $\pi$. Si chaque plan parallèle à $\pi$ coupe les deux solides en sections transversales équivalentes, c’est-à-dire des sections de surface égale, alors les deux solides ont un volume égal.

Deux solides avec le même volume sont appelés **équivalent**, et ce principe permet de comparer un solide avec celui dont nous connaissons déjà le volume. Une pile verticale de pièces et la même pile poussée latéralement ont des volumes égaux parce que la surface de chaque pièce reste la même à chaque hauteur. De même, un prisme oblique et un prisme droit avec des bases à aire égale dans le même plan et des hauteurs égales ont des volumes égaux, puisque chaque section parallèle à l’une ou l’autre base est en accord avec cette base.
:::

:::teorema{#volume-prisma-cilindro titolo="Volumes de prismes et cylindres"}
Un prisme, droit ou oblique, et un cylindre, chacun avec la surface de base $B$ et la hauteur $h$, ont un volume
$$
V = B \cdot h .
$$
Nous commençons par le prisme rectangulaire avec les dimensions $a$, $b$ et $c$. Lorsque ses dimensions sont des entiers, il peut être décomposé en petits cubes $abc$ avec la longueur de bord $1$, de sorte que son volume est $V = abc$. Les autres cas suivent le principe de Cavalieri en comparant chaque solide avec un prisme rectangulaire de la même surface de base et de la même hauteur. Pour le cylindre, $B = \pi r^2$, donc $V = \pi r^2 h$. Un prisme droit de hauteur $10$ dont la base est un triangle droit avec les côtés de l’angle droit $3$ et $4$ a volume $6 \cdot 10 = 60$. Un cylindre avec rayon $3$ et hauteur $5$ a un volume $\pi \cdot 9 \cdot 5 = 45\pi$.
:::

:::teorema{#volume-piramide-cono titolo="Volumes de pyramides et de cônes"}
Une pyramide et un cône, chacun avec la surface de base $B$ et la hauteur $h$, ont un volume
$$
V = \frac{1}{3}\, B \cdot h .
$$
Un prisme triangulaire peut être décomposé en trois pyramides qui, prises en paires, ont des zones de base égales et des hauteurs égales, et donc des volumes égaux. L’un des trois a la même base et la même hauteur que le prisme, de sorte que son volume est un tiers de celui du prisme. Le principe de Cavalieri étend alors la formule à toutes les pyramides et cônes. Une pyramide carrée avec le côté de base $6$ et la hauteur $4$ a volume $\dfrac{1}{3} \cdot 36 \cdot 4 = 48$. Un cône avec rayon $3$ et hauteur $4$ a un volume $\dfrac{1}{3}\,\pi \cdot 9 \cdot 4 = 12\pi$, un tiers du volume d’un cylindre avec la même base et la même hauteur.
:::

:::teorema{#volume-tronchi titolo="Volumes des troncs de cône et de pyramide"}
Un frustum pyramidal avec les zones de base $B$ et $B'$ et la hauteur $h$, et un frustum conique avec les rayons de base $R$ et $r$ et la hauteur $h$, ont des volumes
$$
V = \frac{h}{3} \left( B + B' + \sqrt{B B'} \right) ,
\qquad
V = \frac{\pi h}{3} \left( R^2 + R r + r^2 \right) .
$$
Les formules suivent en soustrayant du volume de la pyramide ou du cône complet le volume de la pyramide ou du cône plus petit coupé par la section. Un tronc de pyramide dont les bases carrées ont pour côtés $10$ et $4$ et dont la hauteur vaut $4$ a pour volume $\dfrac{4}{3}\,(100 + 16 + 40) = 208$. Un tronc de cône caractérisé par $R = 6$, $r = 3$ et $h = 4$ a pour volume $\dfrac{4\pi}{3}\,(36 + 18 + 9) = 84\pi$.
:::

::::teorema{#volume-sfera titolo="Volume d’une boule"}
Une sphère de rayon $R$ a un volume
$$
V = \frac{4}{3}\,\pi R^3 .
$$
Une sphère de rayon $3$ a un volume $\dfrac{4}{3}\,\pi \cdot 27 = 36\pi$. Le volume de la sphère est les deux tiers du volume de son cylindre circonscrit, qui a rayon $R$ et hauteur $2R$, puisque $\dfrac{4}{3}\,\pi R^3 = \dfrac{2}{3} \cdot 2\pi R^3$.

:::dimostrazione
L’idée est d’utiliser le principe de Cavalieri pour comparer un hémisphère de rayon $R$ avec un solide dont on peut calculer le volume. Ce solide est un **cylindre avec cavité conique**. Commencez par un cylindre de rayon $R$ et de hauteur $R$, puis retirez le cône dont la base est la base supérieure du cylindre et dont l’apex est le centre de sa base inférieure. Placer l’hémisphère et le cylindre avec une cavité conique sur le même plan et les couper avec un plan parallèle à une distance de $d$, avec $0 \leq d \leq R$.

Par le théorème sur les sections planes d’une sphère, la section transversale de l’hémisphère est un disque de rayon $\sqrt{R^2 - d^2}$ et a l’aire $\pi\,(R^2 - d^2)$. La section transversale du cylindre avec une cavité conique est un annulaire du rayon extérieur $R$. Son rayon intérieur est $d$ parce que le cône a un rayon égal à sa hauteur, de sorte qu’à une distance de $d$ de son sommet sa section transversale a un rayon $d$. La surface de l’annulaire est donc $\pi R^2 - \pi d^2 = \pi\,(R^2 - d^2)$.

::grafico{assi=0 uguale=1 poligoni="-2.4,1.7 2.4,1.7 2.4,1.9 -2.4,1.9;5,1.7 6.2,1.7 6.2,1.9 5,1.9;9.8,1.7 11,1.7 11,1.9 9.8,1.9" linee="3,0 2.99,0.2 2.97,0.39 2.94,0.59 2.9,0.78 2.84,0.96 2.77,1.15 2.69,1.33 2.6,1.5 2.49,1.67 2.38,1.83 2.26,1.98 2.12,2.12 1.98,2.26 1.83,2.38 1.67,2.49 1.5,2.6 1.33,2.69 1.15,2.77 0.96,2.84 0.78,2.9 0.59,2.94 0.39,2.97 0.2,2.99 0,3 -0.2,2.99 -0.39,2.97 -0.59,2.94 -0.78,2.9 -0.96,2.84 -1.15,2.77 -1.33,2.69 -1.5,2.6 -1.67,2.49 -1.83,2.38 -1.98,2.26 -2.12,2.12 -2.26,1.98 -2.38,1.83 -2.49,1.67 -2.6,1.5 -2.69,1.33 -2.77,1.15 -2.84,0.96 -2.9,0.78 -2.94,0.59 -2.97,0.39 -2.99,0.2 -3,0;-3,0 3,0;5,0 11,0 11,3 5,3 5,0;5,3 8,0 11,3" segmenti="0,0,0,1.8;8,0,8,1.8" etichette="-0.1,-0.55,O;7.9,-0.55,O′;-1.3,3.35,hémisphère;5.4,3.3,cylindre moins cône;0.12,0.7,d;8.12,0.7,d" xmin=-3.6 xmax=11.6 ymin=-1.15 ymax=3.95 legenda=0 titolo="Les sections axiales de l’hémisphère du rayon $R$ et le cylindre avec une cavité conique. A une distance de $d$ du plan de base, les deux sections de couleur ont la même zone $\pi\left(R^2 - d^2\right)$"}

Les sections transversales ont des surfaces égales pour chaque $d$, donc par principe de Cavalieri les deux solides ont des volumes égaux. Le volume de l’hémisphère est alors
$$
\pi R^2 \cdot R - \frac{1}{3}\,\pi R^2 \cdot R = \frac{2}{3}\,\pi R^3 ,
$$
et le volume de la sphère est deux fois celui, à savoir $\dfrac{4}{3}\,\pi R^3$.
:::
::::

:::teorema{#area-sfera titolo="Aire d’une sphère"}
Une sphère de rayon $R$ a une surface $A = 4\pi R^2$, quatre fois la surface fermée par un grand cercle. Pour justifier cette formule, divisez la surface en de nombreux petits patchs et rejoignez-les au centre. Cela produit des solides qui sont approximativement pyramides de hauteur $R$ dont les volumes s’additionnent jusqu’à $\dfrac{1}{3}\,A R$. L’équation à $\dfrac{4}{3}\,\pi R^3$ donne $A = 4\pi R^2$. Pour $R = 3$, l’aire est $36\pi$.
:::

:::osservazione{#solidi-simili titolo="Aires et volumes de solides semblables"}
Si deux solides sont similaires au facteur d’échelle $k$, ce qui signifie que chaque longueur dans la seconde est $k$ fois son homologue dans la première, alors leurs surfaces sont dans le rapport $k^2$ et leurs volumes dans le rapport $k^3$. Le doublement du rayon d’une sphère multiplie sa surface par $4$ et son volume par $8$. Pour $R = 3$ et $R = 6$, les volumes sont $36\pi$ et $288\pi$. Il en va de même pour les unités de conversion, puisque $1\,\mathrm{m} = 100\,\mathrm{cm}$ donne $1\,\mathrm{m}^2 = 10^4\,\mathrm{cm}^2$ et $1\,\mathrm{m}^3 = 10^6\,\mathrm{cm}^3$.
:::

## Solides inscrits et circonscrits

:::definizione{#inscritto-circoscritto titolo="Solides inscrits et circonscrits"}
Un polyèdre est **inscrits** dans une sphère si tous ses sommets sont situés sur la surface sphérique. La sphère est alors **circonscrit** sur le polyèdre. Une sphère est **inscrits** dans un polyèdre si elle est tangente à toutes ses faces. La même terminologie s’applique aux solides de la révolution. Un cône est inscrit dans une sphère si son sommet et le cercle qui lie sa base se trouvent sur la surface sphérique. Un cylindre est inscrit dans un cône si une base se trouve sur la base du cône et le cercle qui lie l’autre base se trouve sur la surface latérale du cône.

Les problèmes impliquant ces solides sont presque toujours résolus en utilisant une **section axiale**, une section par un plan contenant l’axe de symétrie. Dans cette section, le problème devient une géométrie plane. Pour un cube avec la longueur de bord $2$, la sphère inscrite a un rayon $1$, la moitié de la longueur de bord, et la sphère circonscrite a un rayon $\sqrt{3}$, la moitié de la diagonale de l’espace $2\sqrt{3}$.
:::

::::teorema{#raggio-sfera-inscritta titolo="Rayon d’une sphère inscrite dans un polyèdre"}
Si un polyèdre de volume $V$ et de surface totale $A_t$ a une sphère inscrite, son rayon est
$$
r = \frac{3V}{A_t} .
$$
Pour la pyramide carrée avec le côté de base $6$ et la hauteur $4$, le volume est $48$ et la surface totale est $96$, donc $r = \dfrac{3 \cdot 48}{96} = \dfrac{3}{2}$. On peut vérifier le résultat par le plan par $V$ perpendiculairement à deux côtés opposés de la base. Cette section est un triangle isocèle avec base $6$ et côtés de l’angle droit $5$. Son inradius est égal à sa surface divisée par son semi-périmètre, à savoir $\dfrac{12}{8} = \dfrac{3}{2}$.

::grafico{assi=0 uguale=1 curve="1.5*cos(t),1.5+1.5*sin(t),0,6.29;0+(1.2)*t,1.5+(0.9)*t,0,1" linee="-3,0 3,0 0,4 -3,0" segmenti="0,0,0,4" etichette="0.12,-0.5,H;0.12,4.1,V;3.1,-0.4,M;-0.45,1.5,O;0.45,2.15,r" xmin=-3.6 xmax=3.7 ymin=-1.1 ymax=4.7 legenda=0 titolo="Section de la pyramide carrée avec le côté de base $6$ et la hauteur $4$ par le plan par $V$ perpendiculairement à deux côtés opposés de la base. Le disque avec centre $O$ et rayon $r = \dfrac{3}{2}$ est la section transversale de la sphère inscrite"}

:::dimostrazione
L’idée est de diviser le polyèdre en pyramides dont l’apex est le centre $O$ de la sphère inscrite. Rejoignez $O$ aux sommets du polyèdre. Cela donne une pyramide par face, avec cette face comme base et $O$ comme sommet. La sphère est tangente à chaque face, de sorte que la distance entre $O$ et le plan de chaque face est le rayon $r$, et chaque pyramide a une hauteur $r$. Si $B_1, B_2, \dots, B_n$ est la surface de la face, alors la somme des volumes est
$$
V = \frac{1}{3}\,B_1 r + \frac{1}{3}\,B_2 r + \dots + \frac{1}{3}\,B_n r = \frac{1}{3}\,A_t \, r .
$$
Le fait de se résoudre à $r$ donne $r = \dfrac{3V}{A_t}$.
:::
::::

:::esempio{titolo="Cône inscrit dans une sphère"}
Un cône de hauteur $h$ est inscrit dans une sphère de rayon $R$, avec $R < h < 2R$, de sorte que le centre de la sphère se trouve à l’intérieur du cône. Dans la section axiale, le centre $O$ de la sphère se trouve sur la hauteur $VK$ du cône, à une distance de $h - R$ du centre $K$ de la base, et un point $P$ sur le cercle reliant la base est à une distance de $R$ de $O$. Le triangle $OKP$ a un angle droit à $K$, de sorte que le rayon de base $r$ du cône satisfait
$$
r^2 = R^2 - (h - R)^2 = 2Rh - h^2 .
$$
Pour $R = 5$ et $h = 8$, nous obtenons $r^2 = 80 - 64 = 16$, c’est-à-dire $r = 4$, et le volume du cône est $\dfrac{1}{3}\,\pi \cdot 16 \cdot 8 = \dfrac{128}{3}\,\pi$.
:::
