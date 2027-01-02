---
titolo: "Géométrie analytique"
sommario: "Utiliser les coordonnées cartésiennes pour calculer des distances et déterminer le milieu d’un segment. Étudier les équations des droites, des paraboles, des cercles, des ellipses et des hyperboles."
---

## Plan cartésien, distances et milieux

:::definizione{#coordinate-cartesiane titolo="Coordonnées cartésiennes"}
Le **plan cartésien** a deux droites perpendiculaires, dirigées, appelées axes de coordonnées. L’axe horizontal, indiqué par $x$, mesure l’**abscisse** de chaque point. L’axe vertical, représenté par $y$, mesure son **ordonnée**. Les axes se croisent à l’**origine**, indiqué par $O$.

Chaque point $P$ du plan est repéré par un couple de réels, ses coordonnées, noté $P(x; y)$. L’abscisse $x$ indique le déplacement horizontal de l’origine, vers la droite si positif et vers la gauche si négatif. L’ordonnée $y$ indique le déplacement vertical, vers le haut si positif et vers le bas si négatif. Pour atteindre $A(3; 2)$ depuis l’origine, déplacez les unités $3$ vers la droite et $2$ vers le haut.

Les axes divisent le plan en quatre **quadrants**, numérotés dans le sens antihoraire, depuis le haut à droite. Les signes des coordonnées déterminent le quadrant. Le point $B(-2; 3)$ a une abscisse négative et une coordonnée positive, donc il se trouve dans le deuxième quadrant. Les points de l’axe $x$ ont une coordonnée $0$ et les points de l’axe $y$ ont une abscisse $0$.
:::

::grafico{uguale=1 xmin=-5 xmax=5 ymin=-5 ymax=5 punti="3,2,pieno,A;-2,3,pieno,B;-3,-2,pieno,C;2,-3,pieno,D" segmenti="3,0,3,2;0,2,3,2" etichette="1.5,4.2,Quadrant I;-4.7,4.2,Quadrant II;-4.7,-4.4,Quadrant III;1.5,-4.4,Quadrant IV" titolo="Les points $A(3; 2)$, $B(-2; 3)$, $C(-3; -2)$ et $D(2; -3)$ se trouvent dans les quatre quadrants. Les droites pointillées montrent l’abscisse et l’ordonnée de $A$"}

:::teorema{#distanza-tra-due-punti titolo="Distance entre deux points"}
Pour passer de $A(1; 2)$ à $B(5; 5)$, déplacer les unités $5 - 1 = 4$ horizontalement et $5 - 2 = 3$ verticalement. Ces deux déplacements forment les côtés de l’angle droit d’un triangle rectangle d’hypoténuse $AB$. D’après le théorème de Pythagore, le carré de l’hypoténuse est égal à la somme des carrés des côtés de l’angle droit. La longueur de $AB$ vaut donc
$$
\sqrt{4^2 + 3^2} = \sqrt{25} = 5.
$$
Le même raisonnement s’applique à deux points $A(x_1; y_1)$ et $B(x_2; y_2)$. La **distance** entre eux, indiqué par $AB$, est
$$
AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}.
$$
Les deux différences sont carrées, de sorte que l’ordre de soustraction ne fait aucune différence. Si les deux points ont la même coordonnées verticales, la distance est $|x_2 - x_1|$. Par exemple, la distance entre $(-2; 4)$ et $(6; 4)$ est $8$.
:::

::grafico{uguale=1 xmin=-1 xmax=7 ymin=-1 ymax=6 linee="1,2 5,5" segmenti="1,2,5,2;5,2,5,5" punti="1,2;5,5" etichette="0.45,2.1,A;5.2,5.15,B;2.9,1.5,4;5.2,3.4,3;2.5,3.9,5" titolo="Le segment $AB$ est l’hypoténuse d’un triangle rectangle dont les côtés de l’angle droit mesurent $4$ et $3$, donc $AB = \sqrt{4^2 + 3^2} = 5$"}

:::teorema{#punto-medio titolo="Milieu d’un segment"}
Le **milieu** d’un segment est le point du segment qui est équidistant des deux paramètres. Ses coordonnées sont les moyennes des coordonnées correspondantes des paramètres $A(x_1; y_1)$ et $B(x_2; y_2)$.
$$
M\left(\frac{x_1 + x_2}{2};\ \frac{y_1 + y_2}{2}\right).
$$
Pour $A(1; 2)$ et $B(5; 5)$, le point médian est $M\left(3; \dfrac{7}{2}\right)$ parce que $\dfrac{1 + 5}{2} = 3$ et $\dfrac{2 + 5}{2} = \dfrac{7}{2}$.

La même formule donne les coordonnées d’un paramètre lorsque l’autre paramètre et le point médian sont connus. Si $A(2; -1)$ et le point médian est $M(4; 3)$, l’abscisse $x_2$ de $B$ satisfait $\dfrac{2 + x_2}{2} = 4$, donc $x_2 = 6$. L’ordonnée $y_2$ satisfait $\dfrac{-1 + y_2}{2} = 3$, donc $y_2 = 7$. L’autre paramètre est $B(6; 7)$.
:::

## Équation d’une droite

:::definizione{#equazione-esplicita titolo="Équation réduite d’une droite"}
Un taxi facture un forfait de $3$ euros plus $2$ euros par kilomètre. Si $x$ est la distance parcourue en kilomètres et $y$ le coût en euros, alors $y = 2x + 3$. Tous les points $(x; y)$ satisfaisant à cette équation, tels que $(0; 3)$, $(1; 5)$ et $(2; 7)$, sont situés sur une droite.

Chaque droite non verticale a une équation de la forme
$$
y = mx + q,
$$
appelé l’**équation réduite**. Le nombre $q$ est l’**ordonnée à l’origine**. La droite se croise dans l’axe $y$ à $(0; q)$. Le nombre $m$ est la **pente** et donne le changement de $y$ lorsque $x$ augmente de $1$. Dans l’exemple de taxi, $q = 3$ est le prix forfaitaire et $m = 2$ est le coût par kilomètre.
:::

::grafico{f="2*x+3" xmin=-3 xmax=5 ymin=-2 ymax=12 punti="0,3;1,5;2,7" segmenti="1,5,2,5;2,5,2,7" etichette="1.4,4.1,1;2.15,5.8,2" titolo="La droite $y = 2x + 3$ relie l’axe $y$ à $(0; 3)$. Lorsque l’abscisse augmente de $1$, l’ordonné augmente de $2$"}

:::teorema{#appartenenza titolo="Vérifier qu’un point appartient à une courbe"}
Un point se trouve sur une courbe si et seulement si ses coordonnées satisfont à l’équation de la courbe. Ce test fonctionne pour les droites droites et pour toutes les autres courbes étudiées ici.

Le point $(4; 11)$ se trouve sur la droite $y = 2x + 3$ parce que $2 \cdot 4 + 3 = 11$. Le point $(5; 12)$ se trouve hors de la droite car $2 \cdot 5 + 3 = 13$ et $13$ diffèrent de $12$. On peut aussi utiliser ce test pour trouver un coefficient inconnu. La droite $y = kx - 1$ passe par $(2; 5)$ lorsque $5 = 2k - 1$, donc $k = 3$.
:::

:::teorema{#coefficiente-angolare titolo="Déterminer le coefficient directeur à partir de deux points"}
La pente de la droite passant par deux points $A(x_1; y_1)$ et $B(x_2; y_2)$ avec $x_1 \neq x_2$ est le rapport entre le changement vertical et le changement horizontal.
$$
m = \frac{y_2 - y_1}{x_2 - x_1}.
$$
Pour $A(2; 1)$ et $B(6; 3)$, la pente est $m = \dfrac{3 - 1}{6 - 2} = \dfrac{2}{4} = \dfrac{1}{2}$. Deux points distincts sur cette droite donnent le même rapport.

Le signe de $m$ nous indique comment la droite court de gauche à droite.

- Si $m > 0$, la droite **monte**. Avec l’augmentation de $x$, $y$ augmente.
- Si $m < 0$, la droite **descend**. Avec l’augmentation de $x$, $y$ diminue.
- Si $m = 0$, la droite est horizontale et son équation est $y = q$.

Une droite **vertical** a l’équation $x = h$, car tous ses points ont la même abscisse $h$. Pour une droite verticale, la pente n’est pas définie, car dans la formule le dénominateur $x_2 - x_1$ est zéro.
:::

:::definizione{#equazione-implicita titolo="Équation cartésienne d’une droite"}
Chaque droite du plan, y compris une droite verticale, a une équation de la forme
$$
ax + by + c = 0,
$$
où $a$ et $b$ ne peuvent pas être tous deux zéro. C’est la **forme implicite** de l’équation. Si $b \neq 0$, résolvez pour $y$ pour obtenir la forme d’intercepte de pente.
$$
y = -\frac{a}{b}\,x - \frac{c}{b}, \qquad m = -\frac{a}{b}, \qquad q = -\frac{c}{b}.
$$
Pour la droite $2x + 5y - 10 = 0$, la réarrangement donne $5y = -2x + 10$, donc $y = -\dfrac{2}{5}x + 2$. La pente est $-\dfrac{2}{5}$ et l’intercepte y est $2$.

Pour trouver les interceptes, réglez chaque coordonnées à zéro. Poser $y = 0$ donne $x = 5$, donc la droite répond à l’axe $x$ à $(5; 0)$. Poser $x = 0$ donne $y = 2$, donc la droite répond à l’axe $y$ à $(0; 2)$.
:::

:::teorema{#retta-per-due-punti titolo="Déterminer une droite à partir d’un point et d’une pente ou de deux points"}
La droite passant par $P(x_0; y_0)$ avec la pente $m$ a l’équation point-pente
$$
y - y_0 = m\,(x - x_0).
$$
Pour calculer cette équation, prenez $P$ et tout autre point $(x; y)$ sur la droite. Leur pente $\dfrac{y - y_0}{x - x_0}$ doit être égale à $m$. Pour $P(2; 1)$ et $m = 3$, nous obtenons $y - 1 = 3(x - 2)$, ou équivalent $y = 3x - 5$.

Compte tenu de deux points avec des coordonnées horizontales différentes, calculer d’abord $m$, puis utiliser l’un ou l’autre point dans l’équation point-pente. Pour $A(1; 4)$ et $B(3; -2)$, nous obtenons
$$
\begin{aligned}
m &= \frac{-2 - 4}{3 - 1} = -3\\[6pt]
y - 4 &= -3(x - 1)\\[6pt]
y &= -3x + 7
\end{aligned}
$$
Les coordonnées de $B$ satisfont à cette équation parce que $-3 \cdot 3 + 7 = -2$. Si deux points distincts ont la même coordonnée horizontale $h$, la droite est verticale et son équation est $x = h$.
:::

## Droites parallèles, perpendiculaires ou sécantes

:::teorema{#rette-parallele-e-perpendicolari titolo="Droites parallèles et perpendiculaires"}
Considérer deux droites non verticales distinctes avec des pentes $m$ et $m'$. Le symbole $m'$ se lit « m prime ».

- Les deux droites sont **parallèles** si et seulement si $m = m'$.
- Si aucune des deux droites n’est parallèle aux axes, c’est-à-dire si $m \neq 0$ et $m' \neq 0$, les deux droites sont **perpendiculaires** si et seulement si $m \cdot m' = -1$, c’est-à-dire $m' = -\dfrac{1}{m}$.

Les droites parallèles font le même angle avec l’axe $x$ et ont donc la même pente. Par exemple, $y = 2x + 1$ et $y = 2x - 4$ sont parallèles. Pour une droite dont la pente est non nulle, la pente d’une droite perpendiculaire est sa réciproque négative. Les droites perpendiculaires à $y = 2x + 1$ ont une pente $-\dfrac{1}{2}$. Un exemple est $y = -\dfrac{1}{2}x + 3$. Une droite horizontale et une droite verticale sont toujours perpendiculaires.

Pour déterminer la position perpendiculaire, appliquer le théorème de Pythagore au triangle avec des sommets à l’origine et aux points $(1; m)$ et $(1; m')$ sur les droites $y = mx$ et $y = m'x$, respectivement.
:::

:::teorema{#intersezione-di-due-rette titolo="Intersection de deux droites"}
Les coordonnées d’une intersection satisfont aux deux équations. Pour trouver l’intersection des droites $y = x + 1$ et $y = -2x + 10$, résoudre le système
$$
\begin{cases} y = x + 1\\ y = -2x + 10 \end{cases}
$$
L’équation des côtés droit donne $x + 1 = -2x + 10$, donc $3x = 9$ et $x = 3$. Substituer dans la première équation donne $y = 4$. Les droites se croisent à $(3; 4)$.

Pour deux droites non verticales, le nombre d’intersections dépend de leurs pentes et de leurs interceptes y.

- Si $m \neq m'$, les droites **se coupent** à exactement un point.
- Si $m = m'$ et $q \neq q'$, les droites sont distinctes et parallèles, le système n’a donc pas de solution.
- Si $m = m'$ et $q = q'$, les deux équations représentent la même droite.

Pour en savoir plus sur la résolution des systèmes d’équations, voir le chapitre sur les équations.
:::

:::teorema{#distanza-punto-retta titolo="Distance d’un point à une droite"}
La **distance** d’un point $P$ à une droite est la longueur du segment perpendiculaire de $P$ à cette droite. Pour le point $P(x_0; y_0)$ et la droite $ax + by + c = 0$, la distance est
$$
d = \frac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}.
$$
Pour trouver le numérateur, remplacer les coordonnées de $P$ dans le côté gauche de l’équation et prendre la valeur absolue. Le dénominateur est la racine carrée de la somme des carrés des coefficients de $x$ et de $y$. Pour le point $P(2; 3)$ et la droite $3x + 4y - 8 = 0$, nous obtenons
$$
d = \frac{|3 \cdot 2 + 4 \cdot 3 - 8|}{\sqrt{3^2 + 4^2}} = \frac{10}{5} = 2.
$$
D’abord, écrivez l’équation sous forme implicite. Par exemple, réécrire $y = 2x + 1$ comme $2x - y + 1 = 0$. Pour une droite horizontale $y = k$, la distance de $P$ est $|y_0 - k|$. Pour une droite verticale $x = h$, c’est $|x_0 - h|$.
:::

::grafico{f="2-0.75*x" legenda="3x + 4y - 8 = 0" uguale=1 xmin=-2 xmax=5 ymin=-1 ymax=5 punti="2,3;0.8,1.4" segmenti="2,3,0.8,1.4" etichette="2.15,3.15,P;0.35,1.15,H;1.65,2.0,d = 2" titolo="La distance entre $P(2; 3)$ et la droite $3x + 4y - 8 = 0$ est la longueur du segment $PH$, qui est perpendiculaire à la droite"}

:::teorema{#area-del-triangolo titolo="Aire d’un triangle dont on connaît les sommets"}
La surface d’un triangle est la moitié du produit d’une base et de sa hauteur correspondante. Dans le plan cartésien, la base est la distance entre deux sommets et la hauteur est la distance du troisième sommet de la droite passant par les deux premiers.

Si un côté est parallèle à un axe, lisez la base et la hauteur directement à partir des coordonnées. Dans le triangle avec les sommets $A(0; 0)$, $B(4; 0)$ et $C(1; 3)$, la base $AB$ se trouve sur l’axe $x$ et a une longueur $4$. La hauteur est la coordonnée verticale de $C$, à savoir $3$, de sorte que l’aire est $\dfrac{4 \cdot 3}{2} = 6$.

Dans le triangle avec les sommets $A(0; 1)$, $B(4; 4)$ et $C(3; -2)$, aucun côté n’est parallèle à l’un ou l’autre axe. La base a une longueur $AB = \sqrt{4^2 + 3^2} = 5$. La droite passant par $AB$ a la pente $\dfrac{3}{4}$ et l’intercepte y $1$, de sorte que son équation est $y = \dfrac{3}{4}x + 1$, ou équivalent $3x - 4y + 4 = 0$. La hauteur $h$ est la distance entre $C$ et cette droite.
$$
h = \frac{|3 \cdot 3 - 4 \cdot (-2) + 4|}{\sqrt{3^2 + 4^2}} = \frac{21}{5}, \qquad \text{aire} = \frac{1}{2} \cdot 5 \cdot \frac{21}{5} = \frac{21}{2}.
$$
:::

## Paraboles

:::definizione{#parabola titolo="Parabole d’axe vertical"}
Les points satisfaisant $y = x^2$, y compris $(-2; 4)$, $(-1; 1)$, $(0; 0)$, $(1; 1)$ et $(2; 4)$, forment une **parabole**. Les coordonnées horizontales opposées donnent la même coordonnée verticale, de sorte que cette courbe est symétrique autour de l’axe $y$.

En général, une parabole à axe vertical a une équation de la forme
$$
y = ax^2 + bx + c, \qquad a \neq 0.
$$
La courbe est symétrique à propos d’une droite verticale appelée **axe** de la parabole. Le point où la parabole rencontre son axe est le **sommet**. Le signe de $a$ détermine son **concavité**.

- Si $a > 0$, la parabole est tournée vers le haut et son sommet en est le point le plus bas.
- Si $a < 0$, la parabole est tournée vers le bas et son sommet en est le point le plus haut.

La parabole $y = 3x^2 - x + 2$ s’ouvre vers le haut, tandis que $y = -x^2 + 5$ s’ouvre vers le bas.
:::

:::teorema{#vertice-e-asse titolo="Sommet et axe d’une parabole"}
Le sommet $V$ de la parabole $y = ax^2 + bx + c$ a pour abscisse
$$
x_V = -\frac{b}{2a},
$$
et l’axe est la droite verticale $x = -\dfrac{b}{2a}$. Pour trouver la coordonnée verticale $y_V$, remplacer $x_V$ dans l’équation de la parabole. Pour $y = x^2 - 4x + 3$, on obtient $x_V = -\dfrac{-4}{2 \cdot 1} = 2$ et $y_V = 2^2 - 4 \cdot 2 + 3 = -1$. Le sommet est donc $V(2; -1)$ et l’axe de symétrie est $x = 2$.

Cette formule découle de la symétrie. Les points sur la parabole avec la coordonnée verticale $c$ satisfont $ax^2 + bx = 0$, ou $x(ax + b) = 0$. Leurs coordonnées horizontales sont $0$ et $-\dfrac{b}{a}$. L’axe se trouve à mi-chemin entre eux, à $-\dfrac{b}{2a}$. Si ces points sont confondus, il s’agit du sommet lui-même.

L’ordonnée du sommet est le minimum de $y$ si $a > 0$ et son maximum si $a < 0$. Supposons qu’une société chiffre d’affaires en euros est $R = -x^2 + 40x$, où $x$ est le prix de vente en euros. Le chiffre d’affaires est le plus élevé au prix de $x = -\dfrac{40}{2 \cdot (-1)} = 20$ euros, et le chiffre d’affaires maximum est de $-20^2 + 40 \cdot 20 = 400$ euros.
:::

:::teorema{#intersezioni-con-gli-assi titolo="Intersections d’une parabole avec les axes"}
La parabole $y = ax^2 + bx + c$ répond à l’axe $y$ à $(0; c)$, comme nous le voyons en réglant $x = 0$.

Pour trouver les intersections avec l’axe $x$, définissez $y = 0$ et résolvez l’équation du second degré $ax^2 + bx + c = 0$. Le nombre de solutions dépend du **discriminant** $\Delta = b^2 - 4ac$, discuté dans le chapitre sur les équations. La lettre $\Delta$ se lit comme suit : « delta ».

- Si $\Delta > 0$, la parabole rencontre l’axe $x$ en deux points.
- Si $\Delta = 0$, la parabole rencontre l’axe $x$ uniquement en son sommet.
- Si $\Delta < 0$, la parabole ne correspond jamais à l’axe $x$.

Pour $y = x^2 - 4x + 3$, l’intersection avec l’axe $y$ est $(0; 3)$. L’équation $x^2 - 4x + 3 = 0$ a un $16 - 12 = 4$ discriminant et des solutions $x = 1$ et $x = 3$, de sorte que les intersections avec l’axe $x$ sont $(1; 0)$ et $(3; 0)$.
:::

::grafico{f="x^2-4*x+3" xmin=-1 xmax=5 ymin=-2 ymax=6 asintoti="x=2" punti="2,-1;1,0;3,0;0,3" etichette="2.15,-1.5,V" titolo="La parabole $y = x^2 - 4x + 3$ a pour sommet $V(2; -1)$ et pour axe $x = 2$, tracé en pointillés. Il relie les axes de coordonnées aux axes $(1; 0)$, $(3; 0)$ et $(0; 3)$"}

:::teorema{#parabola-e-retta titolo="Intersections d’une parabole et d’une droite"}
Pour trouver les intersections de la parabole $y = ax^2 + bx + c$ et de la droite $y = mx + q$, il faut comparer les côtés droit de leurs équations. Cela donne une équation du second degré dans $x$. Son $\Delta$ discriminant nous dit comment la droite rencontre la parabole.

- Si $\Delta > 0$, la droite est un **sécante** et traverse la parabole en deux points.
- Si $\Delta = 0$, la droite est **tangente** à la parabole en un seul point.
- Si $\Delta < 0$, la droite est **extérieure** et ne rencontre jamais la parabole.

Pour la parabole $y = x^2$ et la droite $y = x + 2$, nous obtenons $x^2 = x + 2$ ou $x^2 - x - 2 = 0$. Le discriminant est $1 + 8 = 9$ et les solutions sont $x = -1$ et $x = 2$. En les substituant à l’équation de la droite, on obtient les points d’intersection $(-1; 1)$ et $(2; 4)$.

Pour la même parabole et la droite $y = 2x - 1$, nous obtenons $x^2 - 2x + 1 = 0$ ou $(x - 1)^2 = 0$. Le discriminant est zéro et la seule solution est $x = 1$, donc la droite est tangente à la parabole à $(1; 1)$.
:::

::grafico{f="x^2;x+2;2*x-1" xmin=-3 xmax=4 ymin=-2 ymax=8 punti="-1,1;2,4;1,1" titolo="La droite $y = x + 2$ relie la parabole $y = x^2$ aux $(-1; 1)$ et $(2; 4)$. La droite $y = 2x - 1$ est tangente à la parabole à $(1; 1)$"}

## Cercles

:::definizione{#circonferenza titolo="Équation d’un cercle"}
Le **cercle** avec centre $C$ et rayon $r$ est l’ensemble de tous les points dans le plan à la distance $r$ de $C$. Le point $P(x; y)$ est à la distance $3$ de $C(2; 1)$ lorsque $\sqrt{(x - 2)^2 + (y - 1)^2} = 3$. Le passage au carré des deux membres donne l’équation du cercle avec le centre $(2; 1)$ et le rayon $3$.
$$
(x - 2)^2 + (y - 1)^2 = 9.
$$
En général, un cercle avec centre $C(x_C; y_C)$ et rayon $r > 0$ a une équation
$$
(x - x_C)^2 + (y - y_C)^2 = r^2.
$$
Si le centre est l’origine, l’équation devient $x^2 + y^2 = r^2$.

Le côté gauche est la distance carrée de $(x; y)$ au centre. La comparaison avec $r^2$ nous indique où se trouve le point. Dans notre exemple, $(5; 1)$ se trouve sur le cercle parce que $(5 - 2)^2 + (1 - 1)^2 = 9$. Le point $(3; 2)$ se trouve à l’intérieur car $1 + 1 = 2$ est inférieur à $9$. Le point $(6; 3)$ est à l’extérieur car $16 + 4 = 20$ est plus grand que $9$.
:::

:::teorema{#centro-e-raggio titolo="Trouver le centre et le rayon à partir de l’équation développée"}
L’élargissement des carrés et la collecte de tous les termes à gauche donne
$$
x^2 + y^2 + ax + by + c = 0.
$$
Les termes $x^2$ et $y^2$ ont le même coefficient et il n’y a pas de terme $xy$. Le centre et le rayon sont
$$
C\left(-\frac{a}{2};\ -\frac{b}{2}\right), \qquad r = \sqrt{\frac{a^2}{4} + \frac{b^2}{4} - c}.
$$
Pour $x^2 + y^2 - 4x - 2y - 4 = 0$, nous avons $a = -4$, $b = -2$ et $c = -4$. Le centre est $C(2; 1)$ et le rayon est $r = \sqrt{4 + 1 + 4} = 3$.

Ces formules sont issues de **mise sous forme canonique** deux fois. Aux termes $x^2 - 4x$ ajouter $4$ pour obtenir $(x - 2)^2$, et aux termes $y^2 - 2y$ ajouter $1$ pour obtenir $(y - 1)^2$. Ajouter les mêmes quantités à droite.
$$
\begin{aligned}
x^2 - 4x + y^2 - 2y &= 4\\[6pt]
\left(x^2 - 4x + 4\right) + \left(y^2 - 2y + 1\right) &= 4 + 4 + 1\\[6pt]
(x - 2)^2 + (y - 1)^2 &= 9
\end{aligned}
$$
Si $x^2$ et $y^2$ ont un coefficient commun non nul autre que $1$, divisez d’abord chaque terme par ce coefficient.
:::

:::attenzione
Une équation de la forme $x^2 + y^2 + ax + by + c = 0$ ne représente un cercle que si $\dfrac{a^2}{4} + \dfrac{b^2}{4} - c > 0$. Pour $x^2 + y^2 + 2x + 5 = 0$ cette quantité est égale à $1 + 0 - 5 = -4$. L’équation est $(x + 1)^2 + y^2 = -4$ et aucun point ne le satisfait, car une somme de carrés n’est pas négative.
:::

:::teorema{#retta-e-circonferenza titolo="Positions relatives d’une droite et d’un cercle"}
Pour déterminer comment une droite rencontre un cercle avec le centre $C$ et le rayon $r$, comparez $r$ avec la distance $d$ du centre à la droite.

- Si $d < r$, la droite est un **sécante** et se croise le cercle en deux points.
- Si $d = r$, la droite est **tangente** au cercle en un seul point.
- Si $d > r$, la droite est **extérieure** et ne correspond jamais au cercle.

Le cercle $x^2 + y^2 = 4$ est centré à l’origine et a un rayon $2$. La distance entre l’origine et la droite $3x + 4y + c = 0$ est $\dfrac{|c|}{5}$. La droite $3x + 4y - 5 = 0$ est un sécant parce que $d = 1$. La droite $3x + 4y - 10 = 0$ est tangente parce que $d = 2$. La droite $3x + 4y - 15 = 0$ est externe parce que $d = 3$.
:::

::grafico{f="(5-3*x)/4;(10-3*x)/4;(15-3*x)/4" curve="2*cos(t),2*sin(t),0,6.2832" legenda="3x + 4y - 5 = 0;3x + 4y - 10 = 0;3x + 4y - 15 = 0" uguale=1 xmin=-5 xmax=7 ymin=-5 ymax=6 punti="1.2,1.6" titolo="Le cercle $x^2 + y^2 = 4$ et les droites $3x + 4y - 5 = 0$ (secant), $3x + 4y - 10 = 0$ (tangent) et $3x + 4y - 15 = 0$ (externe)"}

:::teorema{#tangente-in-un-punto titolo="Tangente au cercle en un point"}
La tangente d’un cercle à $P$ est perpendiculaire au rayon reliant le centre à $P$. Lorsque les deux pentes sont définies, l’une est la réciproque négative de l’autre.

Le cercle $(x - 1)^2 + (y - 1)^2 = 5$ a le centre $C(1; 1)$ et passe par $P(3; 2)$ parce que $4 + 1 = 5$. Le rayon $CP$ a la pente $\dfrac{2 - 1}{3 - 1} = \dfrac{1}{2}$, donc la tangente a la pente $-2$ et passe par $P$. Son équation est
$$
y - 2 = -2(x - 3), \qquad \text{c’est-à-dire} \qquad y = -2x + 8.
$$
:::

## Ellipses et hyperboles

:::definizione{#ellisse titolo="Équation réduite d’une ellipse"}
L’équation standard d’une **ellipse** centré à l’origine avec des axes le long des axes de coordonnées est
$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1, \qquad a > 0,\ b > 0.
$$
Cette courbe fermée est symétrique sur les deux axes de coordonnées. Poser $y = 0$ donne $x^2 = a^2$, de sorte que l’ellipse rencontre l’axe $x$ aux $(-a; 0)$ et $(a; 0)$. Poser $x = 0$ donne $y^2 = b^2$, donc il répond à l’axe $y$ aux $(0; -b)$ et $(0; b)$. Ces quatre points sont le **sommets**. Les longueurs des semiaxes sont $a$ et $b$.

Pour l’ellipse $\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1$, nous avons $a = 5$ et $b = 3$. Les sommets sont $(\pm 5; 0)$ et $(0; \pm 3)$, où $\pm$ est lu « plus ou moins ». L’équation $9x^2 + 25y^2 = 225$ représente la même ellipse, comme on peut le voir en divisant les deux côtés par $225$. Si $a = b$, l’équation standard se réduit à $x^2 + y^2 = a^2$, l’équation d’un cercle de rayon $a$.
:::

::grafico{curve="5*cos(t),3*sin(t),0,6.2832" legenda=0 uguale=1 xmin=-8 xmax=8 ymin=-6 ymax=6 punti="5,0;-5,0;0,3;0,-3" titolo="L’ellipse $\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1$ a des sommets à $(\pm 5; 0)$ et $(0; \pm 3)$. La semi-axe le long de l’axe $x$ a une longueur $5$ et celle le long de l’axe $y$ a une longueur $3$"}

:::definizione{#iperbole titolo="Équation réduite d’une hyperbole"}
Changer le signe plus dans l’équation de l’ellipse en signe moins donne l’équation standard d’une ouverture hyperbole à gauche et à droite.
$$
\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1, \qquad a > 0,\ b > 0.
$$
La courbe a deux **branches** séparés. Le paramètre $y = 0$ donne $x^2 = a^2$, donc ses **sommets** sont $(-a; 0)$ et $(a; 0)$. Poser $x = 0$ donne $-\dfrac{y^2}{b^2} = 1$, qui n’a pas de solution réelle, donc l’hyperbole ne rencontre jamais l’axe $y$.

Les deux **asymptotes** de l’hyperbole sont
$$
y = \frac{b}{a}\,x, \qquad y = -\frac{b}{a}\,x.
$$
Un asymptote est une droite que la courbe approche arbitrairement de près, car elle s’éloigne de l’origine. Lorsque la valeur absolue de $x$ est grande, $1$ est négligeable par rapport à l’un ou l’autre terme carré. La chute donne $\dfrac{x^2}{a^2} = \dfrac{y^2}{b^2}$, ou $y = \pm\dfrac{b}{a}x$, les équations des asymptotes. Par exemple, l’hyperbole $\dfrac{x^2}{25} - \dfrac{y^2}{9} = 1$ a des sommets $(\pm 5; 0)$ et des asymptotes $y = \pm\dfrac{3}{5}x$.
:::

::grafico{curve="5/cos(t),3*tan(t),-1.04,4.18" legenda=0 uguale=1 xmin=-10 xmax=10 ymin=-6 ymax=6 segmenti="-10,-6,10,6;-10,6,10,-6" punti="5,0;-5,0" titolo="L’hyperbole $\dfrac{x^2}{25} - \dfrac{y^2}{9} = 1$ avec les verticilles $(\pm 5; 0)$ et les asymptotes $y = \pm\dfrac{3}{5}x$ (en pointillés)"}

:::definizione{#iperbole-equilatera titolo="Hyperbole équilatère"}
L’équation
$$
xy = k, \qquad k \neq 0,
$$
décrit une **hyperbole équilatère** dont les asymptotes sont les axes de coordonnées. Le fait de se isoler $y$ donne $y = \dfrac{k}{x}$ avec $x \neq 0$. Si $k > 0$, les coordonnées ont le même signe et les branches se trouvent dans les premier et troisième quadrants. Si $k < 0$, ils sont dans les deuxième et quatrième quadrants.

Cette courbe représente deux quantités de **inversement proportionnels** dont le produit est constant. Avec un budget fixe de $120$ euros, le prix unitaire $x$ et la quantité achetée $y$ satisfont $xy = 120$. A $4$ euros par unité vous pouvez acheter des unités $30$. À $8$ euros par unité, vous pouvez acheter $15$. Le doublement du prix réduit de moitié la quantité.
:::

## Reconnaître une courbe à son équation

:::definizione{#luogo-geometrico titolo="Lieu géométrique"}
Un **lieu géométrique** est l’ensemble de tous les points du plan qui satisfont à une propriété donnée. Un cercle est le lieu de points à la distance $r$ de son centre. Dans le plan cartésien, la propriété peut être exprimée comme une équation dans les inconnues $x$ et $y$.

Pour trouver le lieu géométrique des points $P(x; y)$ équidistants de $A(0; 0)$ et $B(4; 0)$, il faut comparer les carrés des deux distances.
$$
x^2 + y^2 = (x - 4)^2 + y^2.
$$
L’élargissement du carré donne $0 = -8x + 16$, ou $x = 2$. Le lieu géométrique est une droite verticale appelée **médiatrice** du segment $AB$. Il est perpendiculaire au segment à son point médian $(2; 0)$.
:::

:::teorema{#riconoscere-la-curva titolo="De l’équation à la courbe"}
La forme de l’équation indique le type de courbe.

| Équation | Courbe | Caractéristiques principales |
|---|---|---|
| $ax + by + c = 0$ | droite | pente $-\dfrac{a}{b}$, si $b \neq 0$ |
| $y = ax^2 + bx + c$ | Parabole avec axe vertical | sens d’ouverture, sommet |
| $x^2 + y^2 + ax + by + c = 0$ | cercle, si le rayon existe | centre, rayon |
| $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ | ellipse | demi-axes, sommets |
| $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$ | hyperbole | sommets, asymptotes |
| $xy = k$ | hyperbole équilatère | asymptotes $x = 0$ et $y = 0$ |

Une équation de premier degré en $x$ et $y$ représente une droite. Si la puissance la plus élevée de la coordonnée horizontale est $x^2$ et que l’équation exprime $y$ comme un polynôme quadratique dans cette coordonnée, le graphique est une parabole avec un axe vertical. Pour mettre une équation de la forme $px^2 + qy^2 = s$ avec $s > 0$ en forme standard, diviser les deux côtés par $s$. Le type de courbe dépend de $p$ et $q$.

- Si $p$ et $q$ sont positifs et égaux, la courbe est un cercle avec centre à l’origine.
- Si $p$ et $q$ sont positifs et différents, la courbe est une ellipse.
- Si $p$ et $q$ présentent des signes opposés, la courbe est une hyperbole.
:::

:::esempio{titolo="Comparer quatre équations"}
- L’équation $x^2 + y^2 = 9$ représente un cercle avec centre à l’origine et rayon $3$.
- La division des deux côtés de $4x^2 + y^2 = 16$ pour obtenir $\dfrac{x^2}{4} + \dfrac{y^2}{16} = 1$ nécessite un diviseur de $16$. La courbe est une ellipse avec des demi-axes de longueur $2$ le long de l’axe $x$ et $4$ le long de l’axe $y$.
- L’équation $x^2 - y^2 = 9$ devient $\dfrac{x^2}{9} - \dfrac{y^2}{9} = 1$, donc elle représente une hyperbole avec des sommets $(\pm 3; 0)$ et des asymptotes $y = \pm x$.
- L’équation $x^2 - y - 9 = 0$ devient $y = x^2 - 9$. La courbe est donc une parabole tournée vers le haut, de sommet $(0; -9)$.
:::

## Raccourcis pour les QCM

:::esempio{titolo="Vérifier les réponses par substitution"}
Si une question donne des points et vous demande de choisir une équation, remplacez les coordonnées dans chaque option. Exactement une droite passe par les points $(1; 3)$ et $(3; 7)$. L’équation $y = 2x + 1$ fonctionne pour les deux parce que $2 \cdot 1 + 1 = 3$ et $2 \cdot 3 + 1 = 7$.
:::

:::esempio{titolo="Utiliser les triplets pythagoriciens pour calculer des distances"}
Le déplacement horizontal, le déplacement vertical et la distance entre deux points forment souvent un triple pythagore. Les triples communs comprennent $3, 4, 5$, $5, 12, 13$ et $8, 15, 17$ et leurs multiples, comme $6, 8, 10$. Entre $A(2; -1)$ et $B(7; 11)$, les déplacements sont $5$ et $12$, donc la distance est $13$.
:::

:::esempio{titolo="Lire le coefficient directeur dans l’équation cartésienne"}
Pour une droite non verticale $ax + by + c = 0$, la pente est $-\dfrac{a}{b}$. Pour $4x - 6y + 1 = 0$, c’est $\dfrac{4}{6} = \dfrac{2}{3}$. Les droites parallèles ont des coefficients proportionnels de $x$ et $y$, donc $2x - 3y + 7 = 0$ est parallèle à la droite précédente. Pour obtenir une droite perpendiculaire, échangez les coefficients et inversez le signe d’un. Par exemple, $3x + 2y - 5 = 0$ a la pente $-\dfrac{3}{2}$, et $\dfrac{2}{3} \cdot \left(-\dfrac{3}{2}\right) = -1$.
:::

:::esempio{titolo="Déterminer le sommet à partir des intersections avec l’axe des abscisses"}
Lorsqu’une parabole d’axe vertical coupe deux fois l’axe $x$, l’abscisse du sommet est la moyenne des abscisses des deux points d’intersection. La parabole $y = (x - 1)(x - 7)$ répond à l’axe $x$ aux niveaux $x = 1$ et $x = 7$, donc $x_V = \dfrac{1 + 7}{2} = 4$ et $y_V = (4 - 1)(4 - 7) = -9$.
:::

:::esempio{titolo="Aire d’un triangle à partir des coordonnées de ses sommets"}
L’aire d’un triangle avec des sommets $(x_1; y_1)$, $(x_2; y_2)$ et $(x_3; y_3)$ est
$$
\frac{1}{2}\,\bigl|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\bigr|.
$$
Ceci s’ensuit en exprimant la base et la hauteur en termes de coordonnées et de simplification. Pour $A(0; 1)$, $B(4; 4)$ et $C(3; -2)$, nous obtenons $\dfrac{1}{2}\,|0 \cdot 6 + 4 \cdot (-3) + 3 \cdot (-3)| = \dfrac{21}{2}$.
:::
