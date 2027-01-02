---
titolo: "Trigonométrie et résolution des triangles"
sommario: "Relier les angles et les côtés d’un triangle à l’aide des relations du triangle rectangle, des formules d’aire et de corde et des lois des sinus et des cosinus. Traiter les quatre configurations, dont le cas ambigu, puis déterminer des distances, des hauteurs et des forces et étudier des problèmes à angle variable."
---

## Éléments d’un triangle<span id="parties-dun-triangle"></span>

:::definizione{#elementi-triangolo titolo="Côtés et angles d’un triangle"}
Dans un triangle $ABC$, les symboles $\alpha$, $\beta$ et $\gamma$ indiquent les mesures des angles aux sommets $A$, $B$ et $C$, et $a$, $b$ et $c$ indiquent les longueurs des côtés **opposé** ces sommets. Ainsi, le côté $a = BC$ est l’angle opposé $\alpha$, le côté $b = CA$ est l’angle opposé $\beta$, et le côté $c = AB$ est l’angle opposé $\gamma$. Chaque angle est **inclus** entre les deux côtés qui partagent son sommet. Par exemple, $\alpha$ est inclus entre $b$ et $c$.

::grafico{assi=0 curve="0+0.6*cos(t),0+0.6*sin(t),0,1.052;6+0.6*cos(t),0+0.6*sin(t),2.423,3.142;2+0.6*cos(t),3.5+0.6*sin(t),-2.09,-0.719" linee="0,0 6,0 2,3.5 0,0" etichette="0.986,0.572,α;4.933,0.401,β;2.189,2.376,γ;-0.412,-0.18,A;6.425,-0.149,B;1.876,3.933,C;4.366,1.91,a;0.622,1.882,b;3.11,-0.385,c" xmin=-1 xmax=7 ymin=-1 ymax=4.5 uguale=1 titolo="Dans un triangle, le côté $a$ est opposé au sommet $A$ et l’angle $\alpha$, le côté $b$ est opposé à $\beta$, et le côté $c$ est opposé à $\gamma$"}

Les angles d’un triangle sont positifs et s’additionnent à des radians $180^\circ$ ou $\pi$ :
$$
\alpha + \beta + \gamma = 180^\circ .
$$
Ainsi deux angles déterminent le troisième. Si $\alpha = 40^\circ$ et $\beta = 65^\circ$, alors $\gamma = 180^\circ - 40^\circ - 65^\circ = 75^\circ$. Dans les problèmes impliquant des triangles, les angles sont souvent donnés en degrés. Les équations à angle inconnu utilisent des radians.
:::

:::teorema{#disuguaglianza-triangolare titolo="Inégalité triangulaire et ordre des longueurs des côtés"}
Dans chaque triangle, chaque côté est plus court que la somme des deux autres et plus long que leur différence :
$$
|b - c| < a < b + c .
$$
De plus, un côté plus long se trouve en face d’un angle plus grand, et inversement. Dans les symboles, $a > b$ si et seulement si $\alpha > \beta$.

Les deux propriétés sont des théorèmes de la géométrie euclidienne des deux premières années de lycée. La première détermine si trois nombres positifs peuvent être les longueurs latérales d’un triangle. Les nombres $4$, $5$ et $7$ peuvent, puisque $7 < 4 + 5$. Les nombres $2$, $3$ et $6$ ne peuvent pas, puisque $6 > 2 + 3$. La deuxième propriété identifie l’angle le plus grand avant du calculer. Dans le triangle avec les côtés $4$, $5$ et $7$, l’angle le plus grand est opposé au côté de la longueur $7$.
:::

:::definizione{#risolvere-triangolo titolo="Résoudre un triangle"}
**Résoudre un triangle** signifie trouver les mesures de tous ses côtés et angles par rapport aux mesures connues. Selon les critères de congruence du triangle, trois mesures suffisent si au moins une est un côté. Trois angles déterminent seulement la forme, puisque des triangles similaires ont les mêmes angles et peuvent avoir des longueurs latérales différentes.

La trigonométrie fournit des formules qui relient les longueurs latérales aux fonctions trigonométriques des angles, ce qui transforme les critères de congruence en calculs. Par exemple, le premier critère indique que deux côtés et l’angle inclus déterminent un triangle. La loi des cosinus donne une formule pour trouver le troisième côté.
:::

## Triangles rectangles

:::richiamo{titolo="Sinus et cosinus sur le cercle trigonométrique"}
Soit $P$ le point du cercle de l’unité de telle sorte que le rayon $OP$ fasse un angle $x$ avec l’axe horizontal positif. Alors
$$
P = (\cos x, \sin x), \qquad \sin^2 x + \cos^2 x = 1, \qquad \tan x = \frac{\sin x}{\cos x} .
$$
:::

::::teorema{#primo-teorema-rettangoli titolo="Premier théorème du triangle rectangle"}
Soit $ABC$ un triangle avec un angle droit à $A$, hypoténuse $a$, et les côtés de l’angle droit $b$ et $c$. La longueur d’un côté est égale à l’hypoténuse par le temps de la sinus de l’angle opposé à cette côté, ou à l’hypoténuse par le temps de le cosinus de l’angle aigu adjacent à cette côté :
$$
b = a\sin\beta = a\cos\gamma , \qquad c = a\sin\gamma = a\cos\beta .
$$
Ce théorème donne la longueur des côtés de l’angle droit lorsque l’hypoténuse et un angle aigu sont connus. Si $a = 10$ et $\beta = 30^\circ$, alors $b = 10\sin 30^\circ = 5$ et $c = 10\cos 30^\circ = 5\sqrt{3}$. Le théorème Pythagore confirme le résultat, puisque $25 + 75 = 100$.

::grafico{assi=0 curve="2*cos(t),2*sin(t),0,1.5708;0+0.6*cos(t),0+0.6*sin(t),0,0.644" linee="4,0 0,0 4,3 4,0;3.65,0 3.65,0.35 4,0.35" segmenti="1.6,1.2,1.6,0" punti="1.6,1.2,pieno;1.6,0,pieno" etichette="1.081,0.36,β;4.36,-0.27,A;-0.421,-0.158,B;4.25,3.374,C;1.68,1.74,a;4.375,1.64,b;2.9,-0.333,c;1.45,1.5,P;1.6,-0.35,H;0.5,0.95,1" xmin=-1 xmax=5 ymin=-1 ymax=4 uguale=1 titolo="Arc du cercle de l’unité avec centre $B$ et rayon $1$. Le point $P$ a les coordonnées $(\cos\beta, \sin\beta)$ et le triangle $BHP$ est similaire au triangle $BAC$"}

:::dimostrazione
L’idée est de comparer le triangle avec un triangle similaire dont l’hypoténuse a la longueur $1$. Dessiner le cercle de l’unité avec son centre au sommet $B$ et son axe horizontal le long du côté $BA$. Ray $BC$ fait un angle $\beta$ avec l’axe, donc il coupe le cercle au point $P = (\cos\beta, \sin\beta)$. Soit $H$ la projection de $P$ sur le côté $BA$. Puis $BP = 1$, $PH = \sin\beta$ et $BH = \cos\beta$.

Les triangles $BHP$ et $BAC$ ont des angles droits respectivement aux points $H$ et $A$ et des angles de partage $\beta$, de sorte qu’ils sont similaires. Les côtés correspondants des triangles similaires sont proportionnels, de sorte que
$$
\frac{CA}{BC} = \frac{PH}{BP} = \frac{\sin\beta}{1} , \qquad \frac{BA}{BC} = \frac{BH}{BP} = \frac{\cos\beta}{1} .
$$
Comme $CA = b$, $BA = c$ et $BC = a$, nous obtenons $b = a\sin\beta$ et $c = a\cos\beta$. Les angles aigus d’un triangle droit sont complémentaires, c’est-à-dire $\gamma = 90^\circ - \beta$. Les identités pour les angles complémentaires donnent $\sin\gamma = \cos\beta$ et $\cos\gamma = \sin\beta$, d’où les deux autres égalités suivent.
:::
::::

::::teorema{#secondo-teorema-rettangoli titolo="Deuxième théorème du triangle rectangle"}
Soit $ABC$ un triangle avec un angle droit à $A$. La longueur d’un côté est égale à la longueur de l’autre fois la tangente de l’angle en face de la première côté, ou à la fois le cotangent de l’angle en face de la première côté :
$$
b = c\tan\beta = c\cot\gamma , \qquad c = b\tan\gamma = b\cot\beta .
$$
Ce théorème relie directement les deux côtés de l’angle droit. Si $c = 12$ et $\beta = 60^\circ$, alors $b = 12\tan 60^\circ = 12\sqrt{3}$. L’hypoténuse suit le premier théorème, donnant $a = \dfrac{c}{\cos\beta} = \dfrac{12}{\dfrac{1}{2}} = 24$.

:::dimostrazione
L’idée est de diviser les côtés correspondants des deux équations dans le premier théorème. Comme $b = a\sin\beta$ et $c = a\cos\beta$, avec $c \neq 0$ et $\cos\beta \neq 0$ parce que $\beta$ est aigu, nous avons
$$
\frac{b}{c} = \frac{a\sin\beta}{a\cos\beta} = \tan\beta .
$$
Par conséquent, $b = c\tan\beta$. Comme $\gamma = 90^\circ - \beta$, nous avons $\tan\beta = \cot\gamma$, qui donne $b = c\cot\gamma$. Pour obtenir les formules pour $c$, échangez $b$ et $c$.
:::
::::

:::teorema{#risoluzione-rettangoli titolo="Résoudre un triangle rectangle"}
Soit $ABC$ avoir un angle droit à $A$. Outre l’angle droit, deux mesures suffisent si au moins une est un côté. Il y a quatre affaires.

- **L’hypoténuse et un angle aigu.** L’autre angle est son complément, et le premier théorème donne les côtés de l’angle droit.
- **Une côté et un angle aigu.** Le second théorème donne l’autre côté et le premier donne l’hypoténuse, par exemple $a = \dfrac{b}{\sin\beta}$.
- **Les deux côtés de l’angle droit.** Le théorème de Pythagore donne l’hypoténuse, et le second théorème donne l’angle par $\tan\beta = \dfrac{b}{c}$, donc $\beta = \arctan\dfrac{b}{c}$.
- **L’hypoténuse et un côté.** Le théorème de Pythagore donne l’autre côté, et le premier théorème donne l’angle à travers $\sin\beta = \dfrac{b}{a}$, donc $\beta = \arcsin\dfrac{b}{a}$.

Dans les deux derniers cas, l’angle est généralement trouvé à l’aide d’une calculatrice. L’angle $\beta$ est aigu, c’est donc précisément l’angle donné par $\arctan$ ou $\arcsin$, dont les valeurs se situent entre $0^\circ$ et $90^\circ$ lorsque l’argument est positif.
:::

:::esempio{titolo="Connaissant les deux côtés de l’angle droit ou l’hypoténuse et un autre côté"}
Un triangle avec un angle droit à $A$ a des côtés de l’angle droit $b = 5$ et $c = 12$. Par le théorème Pythagore, $a = \sqrt{25 + 144} = 13$. Par le second théorème, $\tan\beta = \dfrac{5}{12}$, donc $\beta = \arctan\dfrac{5}{12} \approx 22.62^\circ$ et $\gamma = 90^\circ - \beta \approx 67.38^\circ$.

Un autre triangle avec un angle droit à $A$ a une hypoténuuse $a = 10$ et un côté $b = 6$. Par le théorème Pythagore, $c = \sqrt{100 - 36} = 8$. Par le premier théorème, $\sin\beta = \dfrac{6}{10} = \dfrac{3}{5}$, donc $\beta = \arcsin\dfrac{3}{5} \approx 36.87^\circ$ et $\gamma \approx 53.13^\circ$.
:::

:::attenzione
Les formules $\sin\beta = \dfrac{b}{a}$ et $\cos\beta = \dfrac{c}{a}$ ne tiennent que pour les triangles *droite* avec hypoténuse $a$. Dans le triangle avec les côtés $a = 7$, $b = 5$ et $c = 8$, qui n’a pas d’angle droit, le rapport $\dfrac{c}{a} = \dfrac{8}{7}$ est supérieur à $1$ et ne peut être le cosinus d’un angle. Pour les triangles généraux, nous utilisons la loi des sinus et la loi des cosinus.
:::

## Aire d’un triangle

:::richiamo{titolo="Angles supplémentaires"}
Pour chaque angle $x$, nous avons $\sin(\pi - x) = \sin x$ et $\cos(\pi - x) = -\cos x$.
:::

::::teorema{#area-triangolo titolo="Aire à partir de deux côtés et de l’angle compris entre eux"}
La surface $S$ d’un triangle correspond à la moitié du produit de deux côtés multiplié par le sinus de leur angle inclus :
$$
S = \frac{1}{2}\,ab\sin\gamma = \frac{1}{2}\,bc\sin\alpha = \frac{1}{2}\,ac\sin\beta .
$$
Cette formule donne l’aire sans trouver d’altitude. Si $a = 8$, $b = 5$ et $\gamma = 30^\circ$, alors $S = \dfrac{1}{2} \cdot 8 \cdot 5 \cdot \dfrac{1}{2} = 10$. Si au lieu de $a = 6$, $b = 4$, et $\gamma = 120^\circ$, alors $S = \dfrac{1}{2} \cdot 6 \cdot 4 \cdot \dfrac{\sqrt{3}}{2} = 6\sqrt{3}$.

::grafico{assi=0 curve="0+0.6*cos(t),0+0.6*sin(t),0,1.052" linee="2,3.5 6,0 0,0 2,3.5;2.3,0 2.3,0.3 2,0.3" segmenti="2,3.5,2,0" etichette="0.986,0.572,γ;1.876,3.933,A;6.425,-0.149,B;-0.412,-0.18,C;3.11,-0.385,a;0.622,1.882,b;4.366,1.91,c;2.3,1.4,h;2,-0.45,H" xmin=-1 xmax=7 ymin=-1 ymax=4.5 uguale=1 titolo="Lorsque $\gamma$ est aigu, le pied $H$ de la hauteur se trouve sur le côté $a$, et $h = b\sin\gamma$"}

::grafico{assi=0 curve="0+0.7*cos(t),0+0.7*sin(t),0,2.159;0+1.2*cos(t),0+1.2*sin(t),2.159,3.142" linee="-3,4.5 7.5,0 0,0 -3,4.5;-2.6,0 -2.6,0.4 -3,0.4" segmenti="-3,4.5,-3,0;-3,0,0,0" etichette="0.52,0.97,γ;-3.35,4.85,A;7.9,-0.15,B;0.1,-0.45,C;3.75,-0.4,a;-2,2,b;2.43,2.66,c;-3.4,2.25,h;-3,-0.45,H;-2.3,0.45,π − γ" xmin=-5 xmax=8.5 ymin=-1.2 ymax=5.5 uguale=1 titolo="Lorsque $\gamma$ est obtus, le pied $H$ se trouve sur l’extension de $a$, et $h = b\sin(\pi - \gamma) = b\sin\gamma$"}

:::dimostrazione
L’idée est d’exprimer la hauteur vers le côté $a$ en utilisant le premier théorème du triangle droit. Soit $h = AH$ la hauteur de $A$ à la droite $BC$, de sorte que $S = \dfrac{1}{2}\,a\,h$.

- Si $\gamma$ est aigu, le triangle $AHC$ a un angle droit à $H$ et à l’hypoténuse $AC = b$, et son angle à $C$ est $\gamma$. Par le premier théorème, $h = b\sin\gamma$.
- Si $\gamma$ est obtus, $H$ se trouve sur l’extension du côté $BC$ au-delà de $C$. Triangle $AHC$ a un angle droit à $H$, et son angle à $C$ est l’angle supplémentaire $\pi - \gamma$. Le premier théorème donne $h = b\sin(\pi - \gamma)$, et puisque $\sin(\pi - \gamma) = \sin\gamma$, nous obtenons à nouveau $h = b\sin\gamma$.
- Si $\gamma$ est un angle droit, $H = C$ et $h = b = b\sin 90^\circ$.

Dans tous les cas, $S = \dfrac{1}{2}\,a\,b\sin\gamma$. Les deux autres formules suivent de la même manière en utilisant les hauteurs de $b$ et $c$.
:::
::::

:::esempio{titolo="Parallélogramme et hexagone régulier"}
Une diagonale divise un parallélogramme en deux triangles congruents, chacun avec deux côtés égaux aux côtés du parallélogramme et un angle inclus égal à un de ses angles. La surface du parallélogramme avec les côtés $p$ et $q$ et l’angle $\theta$ inclus est donc deux fois la surface d’un triangle :
$$
S = 2 \cdot \frac{1}{2}\,pq\sin\theta = pq\sin\theta .
$$
Avec $p = 7$, $q = 4$ et $\theta = 45^\circ$, nous obtenons $S = 28 \cdot \dfrac{\sqrt{2}}{2} = 14\sqrt{2}$.

En se ralliant au centre d’un hexagone régulier de $\ell$ à ses sommets, il se divise en six triangles avec deux côtés de longueur $\ell$ et un angle compris de $60^\circ$. Sa zone est donc $6 \cdot \dfrac{1}{2}\,\ell^2 \sin 60^\circ = \dfrac{3\sqrt{3}}{2}\,\ell^2$. Pour $\ell = 2$, l’aire est $6\sqrt{3}$.
:::

## Théorème de la corde

:::richiamo{titolo="Angles inscrits"}
Les angles attribués qui interceptent le même arc sont égaux. Un angle inscrit qui intercepte un demi-cercle est un angle droit. Les angles opposés d’un quadrilatère inscrit dans un cercle sont supplémentaires.
:::

::::teorema{#teorema-corda titolo="Théorème de la corde"}
Dans un cercle de rayon $r$, la longueur d’une corde $AB$ est égale au diamètre du sinus de tout angle inscrit sous-tendu par la corde :
$$
AB = 2r\sin\alpha .
$$
Les angles inscrits sous-tendus par $AB$ ont leurs sommets sur l’un des deux arcs avec les paramètres $A$ et $B$. Ceux avec des sommets sur un arc tous égaux $\alpha$, tandis que ceux avec des sommets sur l’autre arc égaux $180^\circ - \alpha$, et les deux valeurs ont la même sinus. Par exemple, dans un cercle de rayon $5$, une corde qui soustend un angle de $30^\circ$ en un point du cercle a une longueur $AB = 10\sin 30^\circ = 5$, tandis qu’une corde qui soustend un angle de $120^\circ$ a une longueur $10\sin 120^\circ = 5\sqrt{3}$.

::grafico{assi=0 curve="3*cos(t),3*sin(t),0,6.29;-2.598+0.6*cos(t),1.5+0.6*sin(t),-1.571,-0.524;0.776+0.6*cos(t),2.898+0.6*sin(t),-2.225,-1.178" linee="-2.598,-1.5 2.598,-1.5 -2.598,1.5 -2.598,-1.5;-2.298,-1.5 -2.298,-1.2 -2.598,-1.2" segmenti="0.776,2.898,-2.598,-1.5;0.776,2.898,2.598,-1.5" punti="0,0,pieno" etichette="-2.988,-1.725,A;2.988,-1.725,B;-2.988,1.725,A′;0.893,3.332,P;-2.028,0.513,α;0.628,1.768,α;0.25,0.35,O;-1.35,1.1,2r" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 titolo="Chorde $AB$ et diamètre $BA'$. Les angles de sommets $P$ et $A'$ interceptent le même arc $AB$ et sont donc égaux. Le triangle $ABA'$ est rectangle en $A$"}

:::dimostrazione
L’idée est de remplacer l’angle $\alpha$ par un angle égal dans un triangle droit. Soit $P$ le sommet de l’angle $\alpha$ et que $A'$ soit le point diamétralement opposé à $B$, de sorte que $BA' = 2r$.

- Si $\alpha$ est aigu, $A'$ est sur le même arc que $P$. En effet, l’angle $AA'B$ est aigu car il s’agit d’un angle aigu du triangle $ABA'$, qui a un angle droit à $A$, alors que les angles inscrits avec des verticilles sur l’autre arc sont supplémentaires et donc obtus. Les angles à $P$ et $A'$ interceptent le même arc, de sorte que l’angle à $A'$ est égal à $\alpha$. Triangle $ABA'$ a un angle droit à $A$ car l’angle à $A$ intercepte le semi-cercle $BA'$. Par le premier théorème du triangle droit, le côté $AB$ égale l’hypoténuse $BA'$ fois la sinus de l’angle opposé, c’est-à-dire $AB = 2r\sin\alpha$.
- Si $\alpha$ est obtus, $P$ et $A'$ reposent sur différents arcs, et $APBA'$ est un quadrilatère inscrit. Les angles aux points $P$ et $A'$ sont opposés, de sorte que l’angle à $A'$ est égal à $\pi - \alpha$. Comme dans le cas précédent, $AB = 2r\sin(\pi - \alpha) = 2r\sin\alpha$.
- Si $\alpha$ est un angle droit, la corde $AB$ est un diamètre et $AB = 2r = 2r\sin 90^\circ$.
:::
::::

:::osservazione{#angolo-al-centro titolo="Corde et angle au centre"}
L’angle central qui intercepte l’arc $AB$ est le double de l’angle inscrit qui intercepte le même arc. Si l’angle central est $\theta$, avec $0 < \theta < \pi$, la longueur de la corde est donc $AB = 2r\sin\dfrac{\theta}{2}$. La même formule suit en dessinant la hauteur du triangle $AOB$ des isocèles qui bisecte $\theta$ et la corde. Dans un cercle de rayon $4$, la corde correspondant à un angle central de $90^\circ$ a une longueur $8\sin 45^\circ = 4\sqrt{2}$, la longueur du côté du carré inscrit.
:::

## Loi des sinus

::::teorema{#teorema-seni titolo="Loi des sinus"}
Dans tout triangle, les longueurs des côtés sont proportionnelles aux sinus des angles opposés. Le rapport constant est égal au diamètre $2R$ du cercle circonscrit.
$$
\frac{a}{\sin\alpha} = \frac{b}{\sin\beta} = \frac{c}{\sin\gamma} = 2R .
$$
Nous utilisons cette loi lorsqu’un côté et son angle opposé sont connus, ou lorsque deux angles et un côté sont connus. Si $a = 10$, $\alpha = 45^\circ$ et $\beta = 60^\circ$, alors
$$
b = \frac{a\sin\beta}{\sin\alpha} = \frac{10 \cdot \dfrac{\sqrt{3}}{2}}{\dfrac{\sqrt{2}}{2}} = \frac{10\sqrt{3}}{\sqrt{2}} = 5\sqrt{6} , \qquad 2R = \frac{10}{\dfrac{\sqrt{2}}{2}} = 10\sqrt{2} ,
$$
donc le rayon du circoncentrcle est $R = 5\sqrt{2}$.

:::dimostrazione
L’idée est de considérer chaque côté comme une corde du cercle circonscrit. Soit $R$ le rayon du cercle passant par $A$, $B$ et $C$. Le côté $a = BC$ est une corde du cercle. L’angle $\alpha$, de sommet $A$ sur le cercle, intercepte la corde $BC$. Par le théorème de la longueur de la corde, $a = 2R\sin\alpha$. Comme $0 < \alpha < \pi$, nous avons $\sin\alpha > 0$, donc nous pouvons diviser pour obtenir $\dfrac{a}{\sin\alpha} = 2R$. Appliquer le même raisonnement aux cordes $CA$ et $AB$ donne $\dfrac{b}{\sin\beta} = 2R$ et $\dfrac{c}{\sin\gamma} = 2R$.
:::
::::

:::esempio{titolo="Un côté et deux angles"}
Dans le triangle avec $a = 10$, $\alpha = 45^\circ$ et $\beta = 60^\circ$, le troisième angle est $\gamma = 180^\circ - 45^\circ - 60^\circ = 75^\circ$. La formule d’addition donne la valeur $\sin 75^\circ = \dfrac{\sqrt{6} + \sqrt{2}}{4}$, comme indiqué dans le chapitre sur les identités trigonométriques. Par la loi des sinus,
$$
c = \frac{a\sin\gamma}{\sin\alpha} = 10 \cdot \frac{\sqrt{6} + \sqrt{2}}{4} \cdot \frac{2}{\sqrt{2}} = 5\left( \sqrt{3} + 1 \right) \approx 13.66 .
$$
Le côté le plus long est $c$, en face du plus grand angle $\gamma$, comme prévu depuis l’ordre des côtés.
:::

:::teorema{#raggio-circoscritto titolo="Rayon du cercle circonscrit"}
Le rayon $R$ du circoncentré d’un triangle de l’aire $S$ est
$$
R = \frac{a}{2\sin\alpha} = \frac{abc}{4S} .
$$
La première formule est la loi des sinus. Pour obtenir le second, remplacer $\sin\gamma = \dfrac{c}{2R}$ par la formule de zone pour obtenir $S = \dfrac{1}{2}\,ab \cdot \dfrac{c}{2R} = \dfrac{abc}{4R}$, puis isoler $R$. Pour le triangle droit avec les côtés $6$, $8$ et $10$, l’aire est $24$, donc $R = \dfrac{6 \cdot 8 \cdot 10}{4 \cdot 24} = 5$. On obtient la moitié de la longueur de l’hypoténuse, car l’hypoténuse d’un triangle rectangle est un diamètre du cercle circonscrit.
:::

## Loi des cosinus

:::richiamo{titolo="Distance entre deux points"}
La distance entre les points $P(x_1, y_1)$ et $Q(x_2, y_2)$ dans le plan de coordonnées est
$$
PQ = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2} .
$$
:::

::::teorema{#teorema-coseno titolo="Loi des cosinus"}
Dans chaque triangle, le carré d’un côté correspond à la somme des carrés des deux autres côtés moins deux fois leur produit par rapport à le cosinus de l’angle inclus :
$$
a^2 = b^2 + c^2 - 2bc\cos\alpha , \qquad b^2 = a^2 + c^2 - 2ac\cos\beta , \qquad c^2 = a^2 + b^2 - 2ab\cos\gamma .
$$
Ce théorème est également connu sous le nom de le **théorème de Carnot**. Nous l’utilisons pour trouver le troisième côté lorsque les deux côtés et l’angle inclus sont connus, et pour trouver un angle lorsque les trois côtés sont connus. Si $b = 5$, $c = 8$ et $\alpha = 60^\circ$, alors
$$
a^2 = 25 + 64 - 2 \cdot 5 \cdot 8 \cdot \frac{1}{2} = 49 ,
$$
donc $a = 7$.

::grafico{curve="0+0.6*cos(t),0+0.6*sin(t),0,1.047" linee="0,0 6,0 2,3.464 0,0" segmenti="2,3.464,2,0" punti="0,0,pieno,A;6,0,pieno,B;2,3.464,pieno,C" etichette="0.987,0.57,α;4.367,1.891,a;0.622,1.863,b;4.6,0.3,c" xmin=-1 xmax=7 ymin=-1 ymax=5 uguale=1 titolo="Avec $A$ à l’origine et $B$ sur l’axe $x$, Sommet $C$ a des coordonnées $(b\cos\alpha, b\sin\alpha)$"}

:::dimostrazione
L’idée est de placer le triangle dans le plan de coordonnées et de trouver la longueur du côté $a$ comme la distance entre deux sommets. Choisir les axes de sorte que $A$ soit à l’origine et $B$ se trouve sur l’axe horizontal positif, donc $A = (0, 0)$ et $B = (c, 0)$. Le côté $AC$ a une longueur $b$ et fait un angle $\alpha$ avec l’axe horizontal positif. Par les définitions de sinus et de cosinus, Sommet $C$ a des coordonnées $(b\cos\alpha, b\sin\alpha)$, même lorsque $\alpha$ est obtus. Par la formule de distance,
$$
\begin{aligned}
a^2 = BC^2 &= (b\cos\alpha - c)^2 + (b\sin\alpha)^2 \\[6pt]
&= b^2\cos^2\alpha - 2bc\cos\alpha + c^2 + b^2\sin^2\alpha \\[6pt]
&= b^2\left( \cos^2\alpha + \sin^2\alpha \right) + c^2 - 2bc\cos\alpha \\[6pt]
&= b^2 + c^2 - 2bc\cos\alpha ,
\end{aligned}
$$
où la dernière étape utilise l’identité fondamentale $\cos^2\alpha + \sin^2\alpha = 1$. Les deux autres formules suivent en plaçant le sommet $B$ ou le sommet $C$ à l’origine.
:::
::::

:::teorema{#coseno-di-un-angolo titolo="Calculer un angle à partir des trois côtés"}
Résoudre la loi des cosinus pour le cosinus donne
$$
\cos\alpha = \frac{b^2 + c^2 - a^2}{2bc} ,
$$
avec des formules analogues pour $\beta$ et $\gamma$. Comme $0 < \alpha < \pi$, la valeur de $\cos\alpha$ détermine un angle unique, $\alpha = \arccos\dfrac{b^2 + c^2 - a^2}{2bc}$. Le signe du numérateur indique également le type d’angle :

- $\alpha$ est aigu si et seulement si $a^2 < b^2 + c^2$.
- $\alpha$ est un angle droit si et seulement si $a^2 = b^2 + c^2$.
- $\alpha$ est obtuse si et seulement si $a^2 > b^2 + c^2$.

Quand $\alpha = 90^\circ$, nous avons $\cos\alpha = 0$, et la loi des cosinus devient le théorème pythagore. Pour cette raison, la loi des cosinus est considérée comme une généralisation du théorème pythagore. Dans un triangle avec les côtés $4$, $5$ et $7$, le côté le plus long satisfait $49 > 16 + 25$, de sorte que l’angle opposé est obtus et égale $\arccos\left( -\dfrac{1}{5} \right) \approx 101.54^\circ$.
:::

:::attenzione
Un angle obtus et son supplément ont le même sinus, de sorte que la loi des sinus seules ne peut pas distinguer un angle aigu d’un angle obtus. Dans un triangle avec les côtés $a = 3$, $b = 5$ et $c = 7$, la loi des cosinus donne $\cos\gamma = \dfrac{9 + 25 - 49}{30} = -\dfrac{1}{2}$, donc $\gamma = 120^\circ$. La loi des sinus donne $\sin\gamma = \dfrac{\sqrt{3}}{2}$, et la calculatrice renvoie $\arcsin\dfrac{\sqrt{3}}{2} = 60^\circ$, ce qui est le mauvais angle. Pour cette raison, nous utilisons la loi des cosinus pour trouver l’angle opposé au côté le plus long.
:::

## Résolution d’un triangle quelconque<span id="résolution-des-triangles-généraux"></span>

:::teorema{#quattro-casi titolo="Les quatre cas pour résoudre les triangles"}
Un triangle général peut être résolu à partir de trois mesures si au moins une est un côté. Il y a quatre cas, chacun avec un théorème approprié.

- **Un côté et deux angles.** Le troisième angle est égal à $180^\circ$ moins la somme des deux autres. La loi des sinus donne les côtés restants.
- **Deux côtés et l’angle inclus.** La loi des cosinus donne le troisième côté. Appliquer à nouveau la loi des cosinus pour trouver l’angle opposé au côté le plus long, puis trouver le troisième angle par soustraction.
- **Trois côtés.** Un triangle existe si et seulement si l’inégalité du triangle tient. Utiliser la loi des cosinus pour trouver deux angles et soustraction pour trouver le troisième.
- **Deux côtés et l’angle opposé à l’un d’eux.** La loi des sinus donne le sinus d’un second angle, et il peut y avoir zéro, un ou deux triangles. C’est le **Cas ambigu**.

Dans les trois premiers cas, s’il existe un triangle, il est unique, en accord avec les critères de congruence.
:::

:::esempio{titolo="Deux côtés et l’angle compris entre eux"}
Nous résolvons le triangle avec $b = 5$, $c = 8$ et $\alpha = 60^\circ$. Par la loi des cosinus, $a = 7$. Le côté le plus long est $c$, donc nous trouvons $\gamma$ en premier :
$$
\cos\gamma = \frac{a^2 + b^2 - c^2}{2ab} = \frac{49 + 25 - 64}{70} = \frac{1}{7} , \qquad \gamma = \arccos\frac{1}{7} \approx 81.79^\circ .
$$
Le troisième angle est $\beta = 180^\circ - 60^\circ - \gamma \approx 38.21^\circ$. Comme un chèque, $\cos\beta = \dfrac{a^2 + c^2 - b^2}{2ac} = \dfrac{88}{112} = \dfrac{11}{14}$, et $\arccos\dfrac{11}{14} \approx 38.21^\circ$.
:::

:::esempio{titolo="Trois côtés"}
Nous résolvons le triangle avec $a = 3$, $b = 5$ et $c = 7$. L’inégalité triangle tient parce que $7 < 3 + 5$. L’angle opposé au côté le plus long est $\gamma = 120^\circ$, comme nous l’avons trouvé en utilisant la loi des cosinus. Pour l’angle $\alpha$, nous avons
$$
\cos\alpha = \frac{b^2 + c^2 - a^2}{2bc} = \frac{25 + 49 - 9}{70} = \frac{13}{14} , \qquad \alpha \approx 21.79^\circ ,
$$
et donc $\beta = 180^\circ - 120^\circ - \alpha \approx 38.21^\circ$.
:::

::::teorema{#caso-ambiguo titolo="Le cas ambigu"}
Supposons que les côtés $a$ et $b$ et l’angle $\alpha$, en face de $a$, soient connus. Soit $h = b\sin\alpha$ la distance entre le sommet $C$ et la droite contenant le côté $c$.

- Si $\alpha$ est aigu :
  - quand $a < h$, il n’existe pas de triangle.
  - quand $a = h$, exactement un triangle existe, avec un angle droit à $B$.
  - quand $h < a < b$, deux triangles existent.
  - quand $a \geq b$, exactement un triangle existe.
- Si $\alpha$ est un angle droit ou obtus, un triangle existe seulement si $a > b$, et dans ce cas il est unique.

La loi des sinus donne $\sin\beta = \dfrac{b\sin\alpha}{a} = \dfrac{h}{a}$. Lorsqu’il y a deux triangles, les deux valeurs de $\beta$ sont l’angle aigu $\beta_1 = \arcsin\dfrac{h}{a}$ et son supplément $\beta_2 = 180^\circ - \beta_1$.

::grafico{assi=0 curve="3.464+2.5*cos(t),2+2.5*sin(t),-2.564,-0.577;0+0.8*cos(t),0+0.8*sin(t),0,0.524" linee="0,0 3.464,2 1.964,0;3.464,2 4.964,0;0,0 5.6,0" segmenti="3.464,2,3.464,0" punti="1.964,0,pieno;4.964,0,pieno" etichette="1.391,0.373,α;-0.3,-0.3,A;3.464,2.35,C;1.964,-0.4,B₁;4.964,-0.4,B₂;1.432,1.3,b;3.714,1,h;2.364,1.1,a;4.564,1.1,a" xmin=-1 xmax=6 ymin=-1 ymax=3 uguale=1 titolo="Avec $\alpha = 30^\circ$, $b = 8$ et $a = 5$, l’arc avec le centre $C$ et le rayon $a$ croise le rayon de $A$ en deux points parce que $h = 4 < a < b$"}

:::dimostrazione
L’idée est de construire le triangle avec un recentrage et une boussole. Dessiner l’angle $\alpha$ avec le sommet $A$ et, sur l’un de ses côtés, le point $C$ avec $AC = b$. Sommet $B$ se trouve de l’autre côté de l’angle, un rayon commençant à $A$, et se trouve à une distance de $a$ de $C$. Par conséquent, $B$ est un point où le cercle avec le centre $C$ et le rayon $a$ se croise ce rayon. Par le premier théorème du triangle droit, la droite contenant le rayon se trouve à une distance de $h = b\sin\alpha$ de $C$.

Supposons que $\alpha$ soit aigu. Lorsque $a < h$, le cercle ne correspond pas à la droite. Lorsque $a = h$, le cercle est tangent à la droite au pied $H$ de la perpendiculaire, qui se trouve sur le rayon parce que $\alpha$ est aigu. Lorsque $a > h$, le cercle rencontre la droite à deux points symétriques autour de $H$. Les deux sont couchés sur le rayon, avec $B \neq A$, si et seulement si le rayon $a$ est inférieur à $CA = b$. Lorsque $a \geq b$, l’un des deux points se trouve sur l’extension du rayon au-delà de $A$ ou coïncide avec $A$, laissant un seul triangle.

Supposons que $\alpha$ soit juste ou obtus. Ensuite, l’angle à $B$ est aigu et inférieur à $\alpha$, de sorte que l’ordre des côtés nécessite $a > b$. Si $a > b$, le cercle coupe la droite en deux points sur les côtés opposés de $A$, et exactement l’un d’eux se trouve sur le rayon.
:::
::::

:::esempio{titolo="Un cas admettant deux triangles"}
Soit $\alpha = 30^\circ$, $b = 8$ et $a = 5$. La distance est $h = 8\sin 30^\circ = 4$, et $4 < 5 < 8$, donc il y a deux triangles. La loi des sinus donne
$$
\sin\beta = \frac{8 \cdot \dfrac{1}{2}}{5} = \frac{4}{5} , \qquad \beta_1 = \arcsin\frac{4}{5} \approx 53.13^\circ , \qquad \beta_2 \approx 126.87^\circ .
$$
La loi des cosinus donne le troisième côté par une équation du second degré en $c$ :
$$
25 = 64 + c^2 - 2 \cdot 8 \cdot c \cdot \frac{\sqrt{3}}{2} \quad \Longrightarrow \quad c^2 - 8\sqrt{3}\,c + 39 = 0 \quad \Longrightarrow \quad c = 4\sqrt{3} \pm 3 .
$$
Les deux solutions sont positives et correspondent aux deux triangles. Le triangle $AB_2C$, avec $c = 4\sqrt{3} + 3 \approx 9.93$, a l’angle aigu $\beta_1$. Le triangle $AB_1C$, avec $c = 4\sqrt{3} - 3 \approx 3.93$, a l’angle obtus $\beta_2$.
:::

## Distances et hauteurs

:::definizione{#angolo-elevazione titolo="Angles d’élévation et de dépression"}
Un observateur regarde un point $T$. L’**angle d’élévation** est l’angle que la droite de vue de $T$ fait avec le plan horizontal lorsque $T$ se trouve au-dessus de l’observateur. Lorsque $T$ se trouve sous l’observateur, l’angle correspondant est appelé **angle de dépression**. Ces angles sont mesurés avec une théodolite et peuvent être utilisés pour calculer des hauteurs et des distances qui ne peuvent pas être mesurées directement.

Supposons que la base d’un arbre soit $30\,\mathrm{m}$ de l’observateur sur le sol plat et que le sommet soit vu à un angle d’élévation de $40^\circ$. La hauteur de l’arbre au-dessus du niveau des yeux est le côté opposé à cet angle. Le second théorème du triangle droit donne donc $h = 30\tan 40^\circ \approx 25.17\,\mathrm{m}$.
:::

:::esempio{#altezza-torre titolo="Hauteur d’une tour avec une base inaccessible"}
La base $O$ d’une tour est inaccessible. À partir d’un point $A$, le $T$ supérieur est vu à un angle d’élévation de $30^\circ$. Le fait de se rapprocher de $20\,\mathrm{m}$ le long de la droite $AO$ jusqu’au point $B$ donne un angle d’élévation de $60^\circ$. Le sol est à niveau, et les mesures sont prises pour être au niveau du sol.

::grafico{assi=0 curve="0+1*cos(t),0+1*sin(t),0,0.524;4+0.6*cos(t),0+0.6*sin(t),0,1.047" linee="0,0 6,0 6,3.464;0,0 6,3.464;4,0 6,3.464;5.7,0 5.7,0.3 6,0.3" etichette="1.642,0.44,30°;4.987,0.57,60°;-0.3,-0.35,A;4,-0.4,B;6.3,-0.35,O;6.3,3.6,T;2,-0.45,20 m;5,-0.45,d;6.35,1.7,h" xmin=-1 xmax=7.5 ymin=-1 ymax=4.2 uguale=1 titolo="Angles d’élévation du $T$ supérieur de la tour mesurés à partir de $A$ et $B$, avec $AB = 20\,\mathrm{m}$"}

Soit $h = OT$ la hauteur, et que $d = BO$. Appliquer le deuxième théorème du triangle droit aux triangles $BOT$ et $AOT$, avec un angle droit à $O$, donne
$$
h = d\tan 60^\circ = \sqrt{3}\,d , \qquad h = (d + 20)\tan 30^\circ = \frac{d + 20}{\sqrt{3}} .
$$
Les deux expressions donnent la même hauteur, donc $\sqrt{3}\,d = \dfrac{d + 20}{\sqrt{3}}$, c’est-à-dire $3d = d + 20$. Il s’ensuit que $d = 10\,\mathrm{m}$ et $h = 10\sqrt{3}\,\mathrm{m} \approx 17.32\,\mathrm{m}$.

Le même résultat découle de la loi des sinus dans le triangle $ABT$. L’angle à $B$ est égal à $180^\circ - 60^\circ = 120^\circ$, de sorte que l’angle à $T$ est égal à $180^\circ - 30^\circ - 120^\circ = 30^\circ$ et le triangle est isocèle avec $BT = AB = 20\,\mathrm{m}$. Ainsi, $h = BT\sin 60^\circ = 10\sqrt{3}\,\mathrm{m}$.
:::

:::esempio{#distanza-inaccessibile titolo="Distance jusqu’à un point sur la rive opposée d’une rivière"}
De la rive d’une rivière, nous voulons trouver la distance jusqu’à un point $P$ sur la rive opposée. Sur la rive proche, établir une valeur de référence $AB = 100\,\mathrm{m}$ et mesurer les angles $\widehat{PAB} = 75^\circ$ et $\widehat{PBA} = 45^\circ$.

::grafico{assi=0 curve="0+0.6*cos(t),0+0.6*sin(t),0,1.309;5+0.6*cos(t),0+0.6*sin(t),2.356,3.142;1.057+0.6*cos(t),3.943+0.6*sin(t),-1.833,-0.785" linee="0,0 5,0 1.057,3.943 0,0" segmenti="-1,1.6,6,1.6;-1,2.8,6,2.8" etichette="0.904,0.694,75°;3.947,0.436,45°;1.352,2.842,60°;-0.377,-0.246,A;5.412,-0.182,B;0.902,4.366,P;2.637,-0.376,100 m;5.2,2.2,rivière" xmin=-1 xmax=6.5 ymin=-1 ymax=5 uguale=1 titolo="À partir de la valeur de référence $AB$, les angles jusqu’au point $P$ sur la rive opposée sont mesurés. Le troisième angle est égal à $180^\circ - 75^\circ - 45^\circ = 60^\circ$"}

L’angle à $P$ est $180^\circ - 75^\circ - 45^\circ = 60^\circ$. C’est le premier cas pour résoudre un triangle, un côté et deux angles, donc nous appliquons la loi des sinus :
$$
AP = \frac{AB\sin 45^\circ}{\sin 60^\circ} = 100 \cdot \frac{\sqrt{2}}{2} \cdot \frac{2}{\sqrt{3}} = \frac{100\sqrt{6}}{3} \approx 81.65\,\mathrm{m} .
$$
La distance entre $P$ et la droite $AB$ est le côté opposé à l’angle $75^\circ$ dans le triangle droit avec l’hypoténuse $AP$, et elle est égale à $AP\sin 75^\circ \approx 78.87\,\mathrm{m}$.
:::

## Forces et plans inclinés

:::definizione{#componenti-forza titolo="Composantes d’une force"}
Une force $\vec F$ de norme $F$ qui fait un angle $\theta$ avec l’axe $x$ est la somme de deux forces le long des axes de coordonnées, appelé ses **composantes**. Les composantes sont les côtés de l’angle droit du triangle droit dont l’hypoténuse représente la force, donc par le premier théorème du triangle droit,
$$
F_x = F\cos\theta , \qquad F_y = F\sin\theta .
$$
Une corde tire une caisse avec une force de $50\,\mathrm{N}$ à un angle de $30^\circ$ au-dessus de l’horizontale. La composante horizontale, qui déplace la caisse, est $F_x = 50\cos 30^\circ = 25\sqrt{3}\,\mathrm{N} \approx 43.3\,\mathrm{N}$. La composante verticale, qui soulève en partie la caisse, est $F_y = 50\sin 30^\circ = 25\,\mathrm{N}$.
:::

:::esempio{#piano-inclinato titolo="Objet sur un plan incliné"}
Un objet de masse $m = 10\,\mathrm{kg}$ repose sur un plan sans frottement incliné à $\alpha = 30^\circ$. Son poids a une norme $P = mg = 10 \cdot 9.8 = 98\,\mathrm{N}$ et est dirigé vers le bas. Résoudre le poids en composants parallèles et perpendiculaires au plan. L’angle entre le poids et son élément perpendiculaire est égal à $\alpha$ car les côtés correspondants des deux angles sont perpendiculaires. Par conséquent, par le premier théorème du triangle droit,
$$
P_\parallel = P\sin\alpha = 98 \cdot \frac{1}{2} = 49\,\mathrm{N} , \qquad P_\perp = P\cos\alpha = 98 \cdot \frac{\sqrt{3}}{2} = 49\sqrt{3}\,\mathrm{N} \approx 84.9\,\mathrm{N} .
$$

::grafico{assi=0 curve="0+1*cos(t),0+1*sin(t),0,0.524;3.325+0.7*cos(t),2.324+0.7*sin(t),-1.571,-1.047" poligoni="0,0 6,0 6,3.464;3.197,1.846 3.803,2.196 3.453,2.802 2.847,2.452" segmenti="2.459,1.824,3.325,0.324;4.191,0.824,3.325,0.324" vettori="3.325,2.324,3.325,0.324,P;3.325,2.324,2.459,1.824,P∥;3.325,2.324,4.191,0.824,P⊥" etichette="1.545,0.414,α;3.615,1.242,α" xmin=-0.5 xmax=6.5 ymin=-0.5 ymax=4 uguale=1 titolo="Sur un plan incliné à l’angle $\alpha$, le poids $\vec P$ a un composant $P_\parallel = P\sin\alpha$ le long du plan et un composant $P_\perp = P\cos\alpha$ perpendiculaire au plan"}

La force normale exercée par le plan équilibre la composante perpendiculaire. Par conséquent, une force de $49\,\mathrm{N}$ dirigée vers le haut du plan, parallèle à sa surface, est nécessaire pour maintenir l’objet au repos.
:::

:::teorema{#risultante-due-forze titolo="Résultante de deux forces"}
Soient $\vec F_1$ et $\vec F_2$ soient deux forces agissant au même point, avec des normes $F_1$ et $F_2$ et un angle $\theta$ entre elles. L’ampleur de leur résultat $\vec R = \vec F_1 + \vec F_2$ est
$$
R^2 = F_1^2 + F_2^2 + 2F_1F_2\cos\theta .
$$
Par la règle du parallélogramme, $\vec R$ est la diagonale du parallélogramme formé par les deux forces. Cette diagonale divise le parallélogramme en deux triangles avec les côtés $F_1$, $F_2$ et $R$ dans lesquels l’angle opposé $R$ est $\pi - \theta$. Par la loi des cosinus, $R^2 = F_1^2 + F_2^2 - 2F_1F_2\cos(\pi - \theta)$, et puisque $\cos(\pi - \theta) = -\cos\theta$, la formule suit.

::grafico{assi=0 curve="0+0.7*cos(t),0+0.7*sin(t),0,1.047;3+0.5*cos(t),0+0.5*sin(t),1.047,3.142" segmenti="3,0,5.5,4.33;2.5,4.33,5.5,4.33" vettori="0,0,3,0,F₁;0,0,2.5,4.33,F₂;0,0,5.5,4.33,R" etichette="1.031,0.595,θ;2.35,1.126,π − θ" xmin=-0.5 xmax=6.5 ymin=-1 ymax=5 uguale=1 titolo="Le résultat $\vec R$ est la diagonale du parallélogramme formé par $\vec F_1$ et $\vec F_2$. Dans le triangle avec les côtés $F_1$, $F_2$ et $R$, l’angle opposé $R$ est $\pi - \theta$"}

Avec $F_1 = 3\,\mathrm{N}$, $F_2 = 5\,\mathrm{N}$ et $\theta = 60^\circ$, nous avons $R^2 = 9 + 25 + 15 = 49$, donc $R = 7\,\mathrm{N}$. L’angle $\varphi$ entre $\vec R$ et $\vec F_1$ suit la loi des sinus dans le même triangle. Il donne $\sin\varphi = \dfrac{F_2\sin(\pi - \theta)}{R} = \dfrac{5\sqrt{3}}{14}$, donc $\varphi \approx 38.21^\circ$. L’angle $\varphi$ est aigu car le triangle contient déjà l’angle obtus $\pi - \theta$.
:::

## Problèmes avec un angle variable

:::definizione{#problemi-angolo-variabile titolo="Problèmes avec un angle variable"}
Dans de nombreux problèmes de géométrie, la figure dépend d’un angle qui peut varier, et la question demande les valeurs de cet angle pour lequel une quantité prend une valeur spécifiée. Il y a quatre étapes.

- Choisir un angle $x$, dans les radians, comme l’inconnu et écrire les **restrictions**, c’est-à-dire l’intervalle des valeurs de $x$ pour lequel la figure existe.
- Exprimer les longueurs requises en termes de $x$ en utilisant les théorèmes pour triangles.
- Écrire la condition dans le problème comme une équation trigonométrique dans $x$.
- Résoudre l’équation comme dans le chapitre sur les équations trigonométriques et ne retenir que les solutions qui satisfont aux restrictions.

Par exemple, un triangle a des côtés de longueurs $6$ et $10$ et un angle $x$ inclus avec $0 < x < \pi$. Sa zone est $S(x) = \dfrac{1}{2} \cdot 6 \cdot 10\sin x = 30\sin x$. L’aire est égale à $15$ si $\sin x = \dfrac{1}{2}$, c’est-à-dire lorsque $x = \dfrac{\pi}{6}$ ou $x = \dfrac{5\pi}{6}$. Les deux valeurs satisfont aux restrictions. Comme $\sin x \leq 1$, la surface maximale est $30$ et est atteinte lorsque $x = \dfrac{\pi}{2}$.
:::

:::esempio{#triangolo-semicirconferenza titolo="Triangle inscrit dans un demi-cercle"}
Un demi-cercle a un diamètre $AB = 2r$. Nous cherchons le point $P$ sur le demi-cercle tel que $AP + PB = (1 + \sqrt{3})\,r$. Définit $x = \widehat{PAB}$. Le point $P$ est distinct de $A$ et $B$, de sorte que les restrictions sont $0 < x < \dfrac{\pi}{2}$.

::grafico{assi=0 curve="3*cos(t),3*sin(t),0,3.1416;-3+0.8*cos(t),0+0.8*sin(t),0,0.524" linee="-3,0 3,0 1.5,2.598 -3,0;1.197,2.423 1.372,2.12 1.675,2.295" punti="0,0,pieno" etichette="-1.532,0.393,x;-3.437,-0.108,A;3.425,-0.147,B;1.725,2.988,P;0,-0.4,O;-1.4,1.9,2r cos x;2.95,1.6,2r sin x" xmin=-4 xmax=4 ymin=-1 ymax=4 uguale=1 titolo="Triangle $ABP$, inscrit dans le demi-cercle, a un angle droit à $P$, avec $AP = 2r\cos x$ et $BP = 2r\sin x$"}

Triangle $ABP$ a un angle droit à $P$ car l’angle à $P$ intercepte un demi-cercle. Par le premier théorème du triangle droit, $AP = 2r\cos x$ et $PB = 2r\sin x$. La condition devient
$$
2r\cos x + 2r\sin x = (1 + \sqrt{3})\,r \quad \Longrightarrow \quad \sin x + \cos x = \frac{1 + \sqrt{3}}{2} .
$$
C’est une équation linéaire en sinus et en cosinus. La méthode de l’angle auxiliaire donne $\sin x + \cos x = \sqrt{2}\sin\left( x + \dfrac{\pi}{4} \right)$, donc
$$
\sin\left( x + \frac{\pi}{4} \right) = \frac{1 + \sqrt{3}}{2\sqrt{2}} = \frac{\sqrt{2} + \sqrt{6}}{4} = \sin\frac{5\pi}{12} .
$$
Sous les restrictions données, l’angle $x + \dfrac{\pi}{4}$ se situe entre $\dfrac{\pi}{4}$ et $\dfrac{3\pi}{4}$, de sorte que les solutions sont $x + \dfrac{\pi}{4} = \dfrac{5\pi}{12}$ et $x + \dfrac{\pi}{4} = \pi - \dfrac{5\pi}{12} = \dfrac{7\pi}{12}$, c’est-à-dire $x = \dfrac{\pi}{6}$ et $x = \dfrac{\pi}{3}$. Les deux sont recevables. Lorsque $x = \dfrac{\pi}{6}$, nous avons $AP = \sqrt{3}\,r$ et $PB = r$. Lorsque $x = \dfrac{\pi}{3}$, les deux valeurs sont échangées. Les deux positions de $P$ sont donc symétriques autour du bisecteur perpendiculaire de diamètre $AB$.
:::
