---
titolo: "Plan cartésien et droites"
sommario: "Calculer une distance et les coordonnées d’un milieu. Déterminer l’équation et le coefficient directeur d’une droite, étudier le parallélisme et la perpendicularité et trouver un point d’intersection."
---

Dans le plan cartésien, un point est décrit par deux nombres, ses coordonnées et une droite par une équation ; par exemple, les points $(0;1)$ et $(2;5)$ se trouvent sur la droite $y=2x+1$. Les coordonnées servent à calculer les longueurs, les points médians, les pentes, les intersections et les distances, jusqu’à comparer deux plans de tarification.

## Axes, quadrants et lecture des coordonnées<span id="axes-quadrants-et-points-de-lecture"></span>

:::definizione{#lettura-coordinate titolo="Deux coordonnées, deux directions"}
Le plan cartésien est formé par deux droites perpendiculaires, c’est-à-dire des droites qui se rencontrent à angle droit. La droite horizontale est l’axe $x$ ; la droite verticale est l’axe $y$. Le point où ils se rencontrent est l’**origine** $O(0;0)$. Chaque point a deux coordonnées, écrites entre parenthèses et séparées par un point-virgule. La première est la **Coordonné $x$** et la seconde la **Coordonné $y$**.

La coordonnée $x$ est lue le long de l’axe horizontal, avec des valeurs positives à droite et des valeurs négatives à gauche. La coordonnée $y$ est lue le long de l’axe vertical, avec des valeurs positives vers le haut et des valeurs négatives vers le bas. Pour localiser $A(-3;2)$, commencez à l’origine et déplacez trois unités à gauche et deux vers le haut.

Les deux axes divisent le plan en quatre **quadrants**, numérotés dans le sens antihoraire à partir du haut droit.

- Dans le premier quadrant $x>0$ et $y>0$.
- Dans le deuxième quadrant $x<0$ et $y>0$.
- Dans le troisième quadrant $x<0$ et $y<0$.
- Dans le quatrième quadrant $x>0$ et $y<0$.

$A$ est donc dans le deuxième quadrant, et $B(2;-1)$, à droite et en dessous, est dans le quatrième.

Les segments de la figure qui vont de chaque point aux axes sont les projections du point sur les axes. Ceux de $A$ atteignent $-3$ et $2$, qui sont ses coordonnées.

::grafico{xmin=-4.6 xmax=3.6 ymin=-2.4 ymax=3.7 uguale=1 punti="-3,2,pieno,A;2,-1,pieno,B" segmenti="-3,0,-3,2;-3,2,0,2;2,0,2,-1;0,-1,2,-1" titolo="Les projections sur les axes donnent les coordonnées $A(-3;2)$ et $B(2;-1)$"}

Un point de l’axe horizontal a une coordonnée $y$ zéro, alors qu’un point de l’axe vertical a une coordonnée $x$ zéro. Refléter un point sur un axe signifie prendre le point symétrique de l’autre côté de l’axe, à la même distance. Le reflet de $A$ sur l’axe vertical ne change que le signe de la coordination $x$ et donne $(3;2)$. Le reflet de l’axe horizontal ne change que le signe de la coordination $y$ et donne $(-3;-2)$.

La valeur absolue d’un nombre est le nombre sans son signe, par exemple $|-3|=3$ et $|2|=2$. La distance d’un point par rapport à l’axe vertical est la valeur absolue de sa coordination $x$, de sorte que $A$ est à la distance $3$ de l’axe vertical. La distance par rapport à l’axe horizontal est la valeur absolue de la coordonnée $y$, de sorte que $A$ est à la distance $2$ de l’axe horizontal.
:::

## Coordonnées et segments<span id="coordonnées-et-débats"></span>

:::definizione{#coordinate titolo="Distance et milieu d’un segment"}
Un point général est écrit $P(x_P;y_P)$, où $x_P$ (lire «x de P») est sa coordination $x$ et $y_P$ est sa coordination $y$. Pour deux points $A$ et $B$, les différences $x_B-x_A$ et $y_B-y_A$ sont les déplacements horizontaux et verticaux de $A$ à $B$, également écrits $\Delta x$ et $\Delta y$ ($\Delta$ est la lettre capitale grecque delta). On a
$$
AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2},\qquad
M\left(\frac{x_A+x_B}2;\frac{y_A+y_B}2\right).
$$
La première formule donne la longueur du segment $AB$, c’est-à-dire la **distance** entre les deux points. Le segment $AB$ est l’hypoténuse d’un triangle rectangle dont les deux autres côtés sont parallèles aux axes et mesurent $|x_B-x_A|$ et $|y_B-y_A|$. Le théorème de Pythagore donne la formule puisque le carré de l’hypoténuse est égal à la somme des carrés des deux autres côtés. La valeur absolue peut être laissée de côté, car un nombre et son opposé ont le même carré.

La deuxième formule donne la **Moyenne** $M$, c’est-à-dire le point du segment à mi-chemin entre $A$ et $B$ ; $M$ est **équidistant** de $A$ et $B$, c’est-à-dire la même distance des deux. Pour atteindre $M$ on couvre la moitié du déplacement horizontal et la moitié du déplacement vertical, de sorte que chaque coordonnée de $M$ est la moyenne des coordonnées des paramètres, c’est-à-dire leur somme divisée par $2$.

Pour $A(1;2)$ et $B(4;6)$ nous obtenons
$$
\begin{aligned}
AB&=\sqrt{(4-1)^2+(6-2)^2}=\sqrt{9+16}=\sqrt{25}=5,\\[6pt]
M&=\left(\frac{1+4}2;\frac{2+6}2\right)=\left(\frac52;4\right).
\end{aligned}
$$
Un segment horizontal a des paramètres avec la même coordination $y$, et sa longueur est la valeur absolue de la différence entre les coordonnées $x$. Un segment vertical a des paramètres avec la même coordination $x$ et sa longueur est la valeur absolue de la différence des coordonnées $y$.

::grafico{linee="1,2 4,6;1,2 4,2 4,6" punti="1,2,pieno,A;4,6,pieno,B;2.5,4,pieno,M" xmin=0 xmax=6 ymin=0 ymax=8 uguale=1 titolo="Les différences de coordonnées donnent les longueurs des côtés de l’angle droit et $M$ est le milieu"}
:::

:::esempio{titolo="Retrouver l’une des extrémités d’un segment à partir de son milieu"}
Soit $M(1;3)$ le point médian d’un segment avec le paramètre $A(-2;5)$. De $A$ à $M$ la coordination $x$ augmente de $1-(-2)=3$ et la coordination $y$ diminue de $5-3=2$. Le point médian divise le segment en deux parties égales, de sorte que pour atteindre $B$ le même déplacement est répété. Cela donne $B(1+3;3-2)$, c’est-à-dire $B(4;1)$. En effet, les moyens donnent $\dfrac{-2+4}2=1$ et $\dfrac{5+1}2=3$.

La méthode fonctionne également lorsque l’un des deux déplacements est zéro. Si $A$ et $M$ ont la même coordination $x$, $B$ a aussi cette coordination.
:::

:::esempio{titolo="Une distance donnée peut donner deux points"}
Nous cherchons un point $Q(x;0)$ sur l’axe horizontal à la distance $5$ de $P(5;4)$. Le déplacement vertical entre $Q$ et $P$ est toujours $4-0=4$, quel que soit $x$. La formule de distance, avec les deux côtés au carré, donne
$$
(x-5)^2+16=25,\qquad (x-5)^2=9.
$$
Les nombres dont le carré est $9$ sont $3$ et $-3$, donc $x-5=3$ ou $x-5=-3$. Par conséquent, la coordination $x$ de $Q$ est $8$ ou $2$. Les deux points sont également loin de $P$ car les déplacements horizontaux $3$ et $-3$ sont opposés et ont le même carré. Si $x>5$ est également nécessaire, il ne reste que $(8;0)$.
:::

## Équation réduite d’une droite<span id="forme-dintercepte-de-la-pente"></span>

:::definizione{#pendenza titolo="Pente et intercepte"}
Une droite non verticale a l’équation $y=mx+q$, appelée **forme d’intercepte de pente**, car $y$ est isolé du côté gauche, c’est-à-dire à gauche du signe égal. Un point se trouve sur la droite lorsque ses coordonnées rendent l’égalité vraie. Le nombre $m$ est la **pente**, c’est-à-dire le rapport entre le changement de la coordination $y$ et le changement de la coordination $x$ entre deux points de la droite. Le nombre $q$ est le **Intercepter**, c’est-à-dire la coordination $y$ du point où la droite rencontre l’axe vertical, parce que pour $x=0$, nous obtenons $y=m\cdot0+q=q$.

Pour deux points avec des coordonnées $x$ distinctes,
$$
m=\frac{y_B-y_A}{x_B-x_A}.
$$
Pour $A(0;1)$ et $B(2;5)$, la pente est $m=\dfrac{5-1}{2-0}=\dfrac42=2$. Le point $A$ a $x$-coordonné $0$, donc il se trouve sur l’axe vertical et $q=1$. La droite est donc $y=2x+1$. Avec une augmentation de $x$, $y$ augmente de deux.

Une droite augmente si elle monte à mesure que nous nous dirigeons vers la droite, et diminue si elle tombe.

- Pour $m>0$, la droite augmente.
- Pour $m<0$, la droite est décroissante.
- Pour $m=0$, la droite est horizontale et l’équation $y=q$.

Les points d’une droite verticale ont tous la même $x$-coordonnée $k$, de sorte que la droite a l’équation $x=k$. Entre deux de ses points, la variation de la coordination $x$ est nulle et le rapport ne peut pas être calculé, de sorte qu’une droite verticale n’a pas de pente.

Dans la figure $y=2x+1$, les hausses et les chutes $y=-x+1$ ; les deux passent par $(0;1)$, parce qu’ils ont intercepté $1$.

::grafico{f="2*x+1;-x+1" xmin=-3 xmax=4 ymin=-4 ymax=7 titolo="Droites de pentes opposées en signe et de même ordonnée à l’origine"}
:::

::::teorema{#pendenza-costante titolo="La variation verticale par unité horizontale est constante"}
Sur la droite $y=mx+q$, pour deux points distincts, le rapport entre le changement de la coordination $y$ et le changement de la coordination $x$ est toujours $m$. L’ordonnée à l’origine $q$ fixe la coordonnée $y$ du point où la droite coupe l’axe vertical. Elle s’élimine lorsqu’on soustrait les coordonnées $y$ de deux points.

:::dimostrazione
Soient $A$ et $B$ soient deux points distincts de la droite. Leurs coordonnées satisfont à l’équation, donc $y_A=mx_A+q$ et $y_B=mx_B+q$. Soustraire la première égalité de la seconde, $q$ annule et, en factorant $m$, nous obtenons
$$
y_B-y_A=mx_B+q-mx_A-q=m(x_B-x_A).
$$
Les coordonnées $x$ de $A$ et $B$ sont différentes, car l’équation n’accorde qu’une seule coordination $y$ à chaque coordination $x$ et deux points de la droite avec la même coordination $x$ coïncideraient. Nous pouvons donc diviser par $x_B-x_A$, ce qui donne $\dfrac{y_B-y_A}{x_B-x_A}=m$. Le rapport est également maintenu en se déplaçant le long de la droite de $B$ à $A$, car le numérateur et le dénominateur changent tous deux de signe.
:::
::::

:::esempio{titolo="Pente avec un changement négatif"}
Sur la droite passant par $A(-2;4)$ et $B(2;2)$, passant de $A$ à $B$, la coordination $x$ augmente de $4$ et la coordination $y$ diminue de $2$. Le rapport est de

$$
m=\frac{2-4}{2-(-2)}=\frac{-2}{4}=-\frac12.
$$

Donc la droite tombe par une unité pour deux unités à droite. Le point $M$ de la figure a $x$-coordonné $0$, à mi-chemin entre $-2$ et $2$ ; de $A$ nous déplaçons $2$ à droite et laissons $1$, donc $x=0$ correspond à $y=3$. Si nous commençons à partir de $B$, les deux différences changent de signe et le rapport reste le même, parce que $\dfrac{4-2}{-2-2}=-\dfrac12$.

::grafico{f="-0.5*x+3" punti="-2,4,pieno,A;2,2,pieno,B;0,3,pieno,M" linee="-2,4 2,4 2,2" xmin=-4 xmax=4 ymin=0 ymax=6 uguale=1 titolo="De A à B, on se déplace de 4 unités vers la droite et de 2 unités vers le bas"}
:::

:::osservazione
Pour lire l’ordonnée à l’origine, on pose $x=0$. Pour mesurer la pente, on compare deux points. Les droites $y=2x+1$ et $y=-x+1$ partagent le point $(0;1)$. Une marche d’une unité à droite donne la hauteur $2\cdot1+1=3$ sur la première droite et $-1+1=0$ sur la seconde. Deux droites avec la même pente peuvent avoir des ordonnées à l’origine différentes. Dans ce cas, chaque étape à droite ajoute la même modification dans $y$, mais à partir de valeurs initiales différentes.
:::

## Forme générale

:::teorema{#generale titolo="Équations implicites et points d’une droite"}
Chaque droite, y compris verticale, peut être écrite sous forme **forme implicite**, ou sous forme générale, $ax+by+c=0$. Les nombres $a$ et $b$ sont les coefficients de $x$ et $y$, et au moins un d’entre eux n’est pas zéro. Le numéro $c$, qui ne multiplie aucune lettre, est le **terme constant**.

- Si $b\ne0$, déplacez $ax+c$ vers la droite et divisez par $b$, ce qui donne $y=-\dfrac abx-\dfrac cb$.
- Si $b=0$, l’équation devient $ax+c=0$, c’est-à-dire $x=-\dfrac ca$, et la droite est verticale.

Pour $2x+3y-6=0$, nous avons
$$
\begin{aligned}
3y&=-2x+6,\\
y&=-\frac23x+2.
\end{aligned}
$$
Les interceptes d’axe sont $(3;0)$ et $(0;2)$. Ils sont trouvés en paramétrant $y=0$, ce qui donne $2x-6=0$, et $x=0$, ce qui donne $3y-6=0$.

Un point se trouve sur la droite quand le remplacement de ses coordonnées donne une véritable égalité. Par exemple, $(0;2)$ donne $2\cdot0+3\cdot2-6=0$, ce qui est vrai. On vérifie de la même façon une équation construite à partir des données de l’énoncé.

Multiplier chaque terme par le même nombre non nul donne une équation **équivalent**, c’est-à-dire qui est vraie pour les mêmes points, d’où une équation de la même droite ; par exemple, $2x+3y-6=0$ multiplié par $-2$ devient $-4x-6y+12=0$. Le symbole $\Longleftrightarrow$, lu « est équivalent à », indique que deux équations sont équivalentes.
:::

:::esempio{titolo="Quand une coordonnée reste fixe"}
De $3x-6=0$ nous obtenons $x=2$. La coordination $y$ n’apparaît pas, donc elle peut prendre n’importe quelle valeur, et tous les points se trouvent sur la droite verticale à $x=2$. De $4y+8=0$ nous obtenons $y=-2$ ; ici la coordination $x$ peut varier et la droite est horizontale.

La condition sur $a$ et $b$ est nécessaire car, si les deux étaient zéro, l’équation deviendrait $c=0$, qui ne contient ni $x$ ni $y$.

- Si $c=0$, l’égalité $0=0$ est satisfaite par chaque point du plan.
- Si $c\ne0$, aucun point ne le satisfait.
:::

## Droites passant par des points donnés

:::teorema{#per-un-punto titolo="Une direction et un point"}
La droite de pente $m$ à $P(x_0;y_0)$ a l’équation
$$
y-y_0=m(x-x_0).
$$
Ici $x_0$ et $y_0$ (lisez « x nought » et « y nought ») sont les coordonnées du point donné, tandis que $x$ et $y$ sont les coordonnées de n’importe quel point de la droite. Pour chaque point $(x;y)$ de la droite autre que $P$, le rapport des changements est $m$, c’est-à-dire $\dfrac{y-y_0}{x-x_0}=m$. Multiplier les deux côtés par $x-x_0$ donne l’équation, que $P$ satisfait aussi parce qu’il donne $0=0$.

Pour $P(2;3)$ et $m=-1$, cela donne $y-3=-(x-2)$, c’est-à-dire $y-3=-x+2$, donc $y=-x+5$, la droite de la figure.

Pour deux points avec des coordonnées $x$ distinctes, calculez d’abord $m$ avec la formule de pente et utilisez ensuite l’un ou l’autre point au lieu de $P$. Si deux points distincts partagent une coordination $x$, la droite est verticale et cette coordination $x$ reste constante.

Deux points distincts déterminent exactement une droite. Si les deux points coïncident, les données ne déterminent pas une direction, car infiniment de droites passent par un point, et des informations supplémentaires sont nécessaires.

::grafico{f="-x+5" punti="2,3,pieno,P" xmin=-1 xmax=7 ymin=-2 ymax=7 titolo="La droite $y=-x+5$ passe par $(2;3)$"}
:::

:::esempio{titolo="Une construction qui convient aussi aux droites verticales"}
Pour deux points distincts $A(x_A;y_A)$ et $B(x_B;y_B)$, une équation de forme générale peut être écrite sans diviser par la différence des coordonnées $x$, de sorte qu’elle se maintient également lorsque les coordonnées $x$ sont égales.

$$
(x_B-x_A)(y-y_A)-(y_B-y_A)(x-x_A)=0.
$$

- Si $x_B\ne x_A$, divisé par $x_B-x_A$, $y-y_A=m(x-x_A)$ est livré avec $m=\dfrac{y_B-y_A}{x_B-x_A}$.
- Si $x_B=x_A$, le premier terme est zéro, car il contient le facteur $x_B-x_A=0$. Ce qui reste est $-(y_B-y_A)(x-x_A)=0$. Puisque les points sont distincts, $y_B-y_A\ne0$, nous devons donc avoir $x-x_A=0$, c’est-à-dire $x=x_A$.

Pour $A(2;5)$ et $B(2;-1)$, le premier facteur numérique est $2-2=0$ et le second $-1-5=-6$. L’équation devient $6(x-2)=0$, ce qui rend $x=2$. Substituer les coordonnées de l’un ou l’autre des paramètres fait l’expression sur le zéro gauche, parce qu’aux deux points $x-2=0$.
:::

## Droites parallèles et perpendiculaires

:::teorema{#posizioni titolo="Comparaison des directions"}
Deux droites sont **parallèle** si elles ont la même direction. Pour deux droites non verticales, comparez les pentes et les interceptes.

- Avec la même pente et les mêmes ordonnées à l’origine, les droites sont des droites parallèles distinctes et n’ont pas de point commun.
- Si le coefficient directeur et l’ordonnée à l’origine sont identiques, les deux équations décrivent la même droite. On dit que les droites sont confondues.
- Avec des pentes différentes, les droites ont exactement un point commun et sont appelées intersecting.

Deux droites sont **perpendiculaire** si elles se rencontrent à angle droit. Deux droites non verticales, avec pentes $m_1$ et $m_2$, sont perpendiculaires si le produit $m_1m_2$ est égal à $-1$. Par conséquent, la pente de la perpendiculaire est la **réciproque négative** de la donnée, c’est-à-dire que le numérateur et le dénominateur sont échangés et le signe est changé. Par exemple, une perpendiculaire à $y=2x+1$ a une pente $-\dfrac12$, et en effet $2\cdot\left(-\dfrac12\right)=-1$. Une droite horizontale et une droite verticale sont perpendiculaires, mais la droite verticale n’a pas de pente, donc ce cas est traité séparément.

Pour trouver le parallèle à $y=3x-2$ à $(1;5)$, gardez la pente $3$ et utilisez la formule de pente pointue. Cela donne $y-5=3(x-1)$, c’est-à-dire $y=3x-3+5$, donc $y=3x+2$. Le parallélisme fixe la direction et le point donné fixe la position.
:::

::::teorema{#prodotto-pendenze titolo="Pourquoi le produit vaut-il moins un ?"}
Pour deux droites perpendiculaires non verticales, les pentes satisfont à $m_1m_2=-1$. Cette relation donne la pente de la perpendiculaire avant que le point soit imposé.

:::dimostrazione
La preuve compare un déplacement le long de la première droite avec le même déplacement tourné d’un quart de tour ($90^\circ$). Un déplacement est écrit sous la forme d’une paire $(u;v)$, avec des unités $u$ horizontalement et $v$ verticalement. Rotation par $90^\circ$ dans le sens antihoraire, c’est-à-dire dans la direction opposée aux mains d’une horloge, donne le déplacement $(-v;u)$. Par exemple, $(2;1)$ devient $(-1;2)$.

Le long de la première droite, on peut déplacer l’unité $1$ horizontalement, puis les changements de coordonnées $y$ par $m_1$. Le déplacement est donc $(1;m_1)$, qui après la rotation devient $(-m_1;1)$. Ce déplacement rotatif est perpendiculaire au premier, donc c’est un déplacement le long de la deuxième droite.

Puisque la deuxième droite est non verticale, le changement horizontal $-m_1$ n’est pas zéro, donc $m_1\ne0$. Le rapport entre la variation verticale et horizontale après la rotation est

$$
m_2=\frac{1}{-m_1}.
$$

Multiplier les deux côtés par $m_1$ donne $m_1m_2=-1$. Inversement, une droite avec cette pente a la direction du déplacement rotatif et est donc perpendiculaire à la première droite.
:::

Dans la figure, la droite $y=\dfrac12x$ contient le déplacement $(2;1)$ et la droite $y=-2x$ contient le déplacement rotatif $(-1;2)$.

::grafico{f="0.5*x;-2*x" xmin=-2.7 xmax=3.4 ymin=-2.75 ymax=3.4 uguale=1 vettori="0,0,2,1;0,0,-1,2" punti="2,1,pieno;-1,2,pieno" legenda="m_1=\dfrac12;m_2=-2" titolo="La rotation du déplacement $(2;1)$ d’un quart de tour donne $(-1;2)$"}
::::

:::osservazione
Le produit des pentes n’est utilisé que lorsque les deux droites ont une pente. Pour la droite verticale $x=-1$, la perpendiculaire à $(2;4)$ est horizontale et maintient la coordination $y$ du point, donc elle est $y=4$. Le parallèle à travers le même point est vertical et doit maintenir sa coordination $x$ fixée sur toute la droite, donc il est $x=2$. Dans les deux cas, nous vérifions la direction et la coordination du point donné.
:::

## Intersections

:::teorema{#intersezioni titolo="Le système d’équations linéaires"}
Le **point d’intersection** de deux droites se trouve sur les deux, de sorte que ses coordonnées satisfont aux deux équations. Par conséquent, nous résolvons le système des deux équations, c’est-à-dire que nous cherchons $x$ et $y$ qui les rendent vraies ensemble.

Pour $y=2x+1$ et $y=-x+7$, le système est
$$
\begin{cases}
y=2x+1\\
y=-x+7.
\end{cases}
$$
Au point commun, les deux expressions de $y$ sont égales, donc $2x+1=-x+7$, qui donne $3x=6$ et $x=2$. Substituer en $y=2x+1$ donne $y=5$. Le point est $P(2;5)$ dans la figure.

Si les pentes sont d’accord mais que les ordonnées à l’origine diffèrent, le système est **Incohérence**, c’est-à-dire qu’il n’a pas de solution, et les droites sont distinctes et parallèles. Si les intercepteurs sont également d’accord, le système est **à charge**, c’est-à-dire qu’il a infiniment de solutions, parce que les deux équations décrivent la même droite.

::grafico{f="2*x+1;-x+7" punti="2,5,pieno,P" xmin=-1 xmax=5 ymin=-1 ymax=9 titolo="Les coordonnées de $P$ satisfont aux deux équations"}
:::

:::esempio{#intersezioni-con-vincoli titolo="Vérifier si le point commun se situe sur les deux segments"}
Sur la première droite $y=2x+1$, nous considérons le segment de points avec des coordonnées $x$ de $0$ à $2$, soit $0\le x\le2$. Sur la deuxième droite $y=7-x$, nous considérons le segment de points avec $3\le x\le5$. Les droites complètes se rencontrent à $(2;5)$, car $7-x$ et $-x+7$ sont la même expression. Le point $(2;5)$ a $x$-coordonné $2$, donc il est un point final du premier segment. Il n’appartient pas à la seconde, car sa coordination $x$ est inférieure à $3$. Le seul point commun des deux droites ne se trouve pas sur les deux segments, de sorte que l’intersection des segments est vide. La vérification de l’adhésion à un segment nécessite donc l’équation de la droite et la liaison sur les coordonnées du segment.
:::

## Distance d’un point à une droite

::::teorema{#distanza-retta titolo="Longueur du segment perpendiculaire"}
La distance d’un point $P$ par rapport à une droite $r$, écrite par $d(P,r)$, est la longueur du segment de $P$ à la droite perpendiculaire à celle-ci. Le point $H$ où ce segment rencontre la droite est le **pied** de la perpendiculaire, et c’est le point de la droite la plus proche de $P$. Pour $P(x_0;y_0)$ et la droite $ax+by+c=0$, la distance est
$$
d(P,r)=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}.
$$
Le dénominateur est positif parce que $a$ et $b$ ne sont pas tous les deux zéro. Le numérateur est zéro exactement quand le point se trouve sur la droite.

Pour l’origine et la droite $3x+4y-10=0$ nous avons
$$
d=\frac{|3\cdot0+4\cdot0-10|}{\sqrt{3^2+4^2}}=\frac{|-10|}{\sqrt{25}}=\frac{10}{5}=2.
$$
La multiplication de l’équation de la droite entière par le même nombre non nul $k$ laisse la distance inchangée. En effet, le numérateur est multiplié par $|k|$ et le dénominateur par $\sqrt{k^2}=|k|$, c’est-à-dire par la même valeur absolue.

:::dimostrazione
Un déplacement avec les composants $(b;-a)$ laisse la valeur de $ax+by$ inchangée, car cette valeur change de $a\cdot b+b\cdot(-a)=ab-ab=0$. Donc $(b;-a)$ est un déplacement le long de la droite. La rotation d’un quart de tour avec la règle $(u;v)\to(-v;u)$ donne $(a;b)$, ce qui est donc un déplacement perpendiculaire à la droite. Le pied $H$ est atteint de $P$ avec un multiple de ce déplacement, de sorte qu’il peut être écrit comme $H(x_0-ta;y_0-tb)$ pour un nombre approprié $t$. Puisque $H$ est sur la droite, ses coordonnées satisfont à l’équation.

$$
\begin{aligned}
a(x_0-ta)+b(y_0-tb)+c&=0,\\
ax_0+by_0+c-t(a^2+b^2)&=0,\\
t&=\frac{ax_0+by_0+c}{a^2+b^2}.
\end{aligned}
$$

Le déplacement de $P$ à $H$ a des composants $-ta$ et $-tb$, donc par le théorème Pythagore sa longueur est
$$
PH=\sqrt{t^2a^2+t^2b^2}=|t|\sqrt{a^2+b^2}.
$$
Substituant la valeur de $t$, et puisque $a^2+b^2=\left(\sqrt{a^2+b^2}\right)^2$, nous obtenons
$$
PH=\frac{|ax_0+by_0+c|}{a^2+b^2}\,\sqrt{a^2+b^2}=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}.
$$
Le calcul fonctionne toujours si une composante est zéro, il comprend donc des droites horizontales et verticales.
:::

Dans la figure, la droite $3x+4y-10=0$, c’est-à-dire $y=-\dfrac34x+\dfrac52$, a le pied perpendiculaire de $O$ à $H(1.2;1.6)$, et $OH=2$.

::grafico{f="-0.75*x+2.5" linee="0,0 1.2,1.6" punti="0,0,pieno,O;1.2,1.6,pieno,H" xmin=-1 xmax=5 ymin=-1 ymax=4 uguale=1 titolo="Le segment $OH$ est perpendiculaire à la droite et a une longueur $2$"}
::::

:::esempio{titolo="Distance entre deux droites parallèles"}
Deux droites parallèles sont la même distance à chaque point, de sorte que la distance entre les droites est la distance de n’importe quel point de la première droite de la seconde. Pour $3x+4y=5$ et $3x+4y=15$, à chaque point de la première droite $3x+4y$ égale $5$, la formule pour la distance de la deuxième droite donne
$$
d=\frac{|5-15|}{\sqrt{3^2+4^2}}=\frac{10}{5}=2.
$$
En général, les coefficients de $x$ et de $y$ doivent d’abord être égaux, de sorte que les termes constants sont comparés sur la même échelle ; par exemple, $6x+8y-12=0$ divisé par $2$ devient $3x+4y-6=0$.
:::

## Aires et modèles linéaires<span id="domaines-et-modèles-linéaires"></span>

:::osservazione{#applicazioni titolo="Des données à la représentation graphique"}
Dans un triangle à base horizontale, la base est la distance entre les deux sommets avec la même coordination $y$ et la hauteur est la distance verticale du troisième sommet par rapport à la droite de la base. Pour $A(0;0)$, $B(6;0)$ et $C(2;4)$, la base $AB$ mesure $6$ et la hauteur est donnée par la coordonnée $y$, soit $4$, de $C$. L’aire vaut donc $\dfrac{6\cdot4}{2}=12$.

Un régime avec un tarif initial fixe $q$ et un coût $m$ par unité est décrit par $C(x)=mx+q$. La notation $C(x)$ est libellée comme suit : « C de x » et indique le coût de la quantité $x$. Son graphique est une droite avec la pente $m$ et intercepter $q$. L’**ensemble de définition**, c’est-à-dire l’ensemble des valeurs autorisées de $x$, dépend de la signification de $x$ : par exemple, $x\ge0$ si $x$ est une distance parcourue.

L’intersection de deux droites de coût donne la quantité à laquelle les plans coûtent la même chose ; le signe de la différence des coûts indique qui est moins cher avant et après.
:::

:::esempio{titolo="Hauteur du triangle lorsque la base s’incline"}
Soit $A(0;1)$, $B(3;5)$ et $C(4;-1)$. La base $AB$ a une longueur $\sqrt{3^2+4^2}=5$. La droite $AB$ a la pente $\dfrac{5-1}{3-0}=\dfrac43$ et intercepte $1$, donc elle est $y=\dfrac43x+1$. Multiplier par $3$ et déplacer tous les termes vers la gauche donne $4x-3y+3=0$. La hauteur relative à $AB$ est la distance de $C$ par rapport à cette droite :
$$
d=\frac{|4\cdot4-3\cdot(-1)+3|}{\sqrt{4^2+(-3)^2}}=\frac{|16+3+3|}{5}=\frac{22}{5}.
$$
L’aire est $\dfrac12\cdot5\cdot\dfrac{22}{5}=11$. Puisque la base est inclinée, la différence des coordonnées $y$ de deux sommets seuls ne donne pas la hauteur, qui est perpendiculaire à la base.
:::

:::esempio{titolo="Deux tarifs et un seuil entier"}
Deux forfaits de location de vélos coûtent $C_A(n)=5+3n$ et $C_B(n)=11+n$ euros après $n$ heures complètes, avec $n\ge 1$. La différence de coût est de

$$
\begin{aligned}
C_A(n)-C_B(n)&=(5+3n)-(11+n)\\
&=2n-6.
\end{aligned}
$$

La différence est zéro lorsque $2n-6=0$, c’est-à-dire pour $n=3$, et en effet les deux plans coûtent $14$ euros. Pour $n<3$, la différence est négative, donc A coûte moins d’une ou deux heures. Pour $n>3$, la différence est positive, donc à partir de quatre heures sur B coûte moins cher. Dans le graphique, avec les heures $n$ horizontalement et le coût $C$ verticalement, les droites se rencontrent à $P(3;14)$. Le graphique montre également des valeurs intermédiaires, alors que le problème ne permet que des heures entières.

::grafico{f="5+3*x;11+x" punti="3,14,pieno,P" nomi="n,C" legenda="C_A(n)=5+3n;C_B(n)=11+n" xmin=0 xmax=6 ymin=0 ymax=24 titolo="Les deux tarifs donnent le même prix pour 3 heures"}
:::

:::osservazione
Si la taxe fixe pour B devient $12$ euros, c’est-à-dire $C_B(n)=12+n$, les droites se rencontrent où $5+3n=12+n$, donc $2n=7$ et $n=\dfrac72$. Cette valeur n’est pas un nombre entier, donc les deux nombres entiers voisins sont comparés.

- Pour trois heures A coûte $5+9=14$ euros et B coûte $12+3=15$.
- Pour quatre heures A coûte $5+12=17$ euros et B coûte $12+4=16$.

Ces deux contrôles déterminent le nombre d’heures de chaque plan moins cher, même lorsque le point de coût égal trouvé avec l’algèbre se trouve en dehors du domaine.
:::
