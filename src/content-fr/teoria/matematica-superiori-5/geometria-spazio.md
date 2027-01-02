---
titolo: "Géométrie analytique dans l’espace"
sommario: "Décrire les points, vecteurs, plans, droites et sphères à l’aide de coordonnées dans l’espace. Calculer des distances, des angles et des produits de vecteurs, puis déterminer les positions relatives de droites et de plans."
---

## Coordonnées cartésiennes en trois dimensions

:::definizione{#coordinate-spazio titolo="Un système de coordonnées cartésiennes en trois dimensions"}
Un **Système de coordonnées cartésiennes** dans l’espace se compose de trois droites orientées, les axes $x$, $y$ et $z$, qui se rencontrent à un point $O$ appelé origine et sont perpendiculaires par paire. Les trois axes utilisent la même unité de longueur. Ils sont orientés de telle sorte que, lorsque le plan des axes $x$ et $y$ est vu de l’axe positif $z$, un quart de virage de l’axe positif $x$ vers l’axe positif $y$ est dans le sens antihoraire.

Pour un point $P$ dans l’espace, dessinez les trois plans à travers $P$ perpendiculairement aux axes respectifs. Ces plans coupent les axes en trois points. Leurs coordonnées sur les axes sont les **coordonnées** de $P$, écrit $P(x_P, y_P, z_P)$. Les nombres $x_P$, $y_P$ et $z_P$ sont respectivement l’abscisse, l’ordonnée et l’**hauteur** de $P$.

Par exemple, pour atteindre le point $P(2, 3, 4)$, commencer à l’origine, déplacer les unités $2$ dans la direction de l’axe $x$, puis les unités $3$ dans la direction de l’axe $y$, et enfin augmenter les unités $4$ dans la direction de l’axe $z$. Le point $H(2, 3, 0)$ se trouve en dessous de $P$ dans le plan des axes $x$ et $y$ et est appelé la projection de $P$ sur ce plan.

::grafico{assi=0 uguale=1 linee="0,0 -2,-2;-1.68,-1.89 -2,-2 -1.89,-1.68;0,0 5,0;4.70,0.15 5,0 4.70,-0.15;0,0 0,5;-0.15,4.70 0,5 0.15,4.70" segmenti="-1,-1,2,-1;3,0,2,-1;2,-1,2,3;3,0,3,4;3,4,2,3;0,4,3,4" punti="2,3,pieno,P;2,-1,pieno,H" etichette="-2.35,-1.75,x;5.1,-0.45,y;0.25,4.9,z;-1.45,-0.75,2;3.05,-0.5,3;-0.45,3.85,4" xmin=-2.6 xmax=5.6 ymin=-2.4 ymax=5.4 titolo="Le point $P(2, 3, 4)$ et sa projection $H(2, 3, 0)$ sur le plan des axes $x$ et $y$. Les segments en tirets sont les bords de la boîte rectangulaire avec des sommets opposés à l’origine et $P$"}

:::

:::osservazione{#piani-coordinati titolo="Plans de coordonnées et points situés sur les axes"}
Les trois plans qui contiennent chacun deux axes sont appelés le **coordonner les plans**. Le plan des axes $x$ et $y$ est constitué par les points de hauteur zéro, de sorte que son équation est $z = 0$. De même, le plan des axes $x$ et $z$ a l’équation $y = 0$, et le plan des axes $y$ et $z$ a l’équation $x = 0$. Un point de l’axe $x$ a les deuxième et troisième coordonnées zéro, de sorte que ses coordonnées sont $(a, 0, 0)$. Les points sur les axes $y$ et $z$ ont les coordonnées $(0, b, 0)$ et $(0, 0, c)$, respectivement. Par exemple, $A(0, -3, 5)$ se trouve dans le plan $x = 0$ et $B(0, 0, -2)$ se trouve sur l’axe $z$.
:::

:::teorema{#distanza-due-punti titolo="Distance entre deux points"}
La distance entre les points $A(x_A, y_A, z_A)$ et $B(x_B, y_B, z_B)$ est
$$
\overline{AB} = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2} .
$$
La formule suit en appliquant le théorème Pythagore deux fois. Soit $K(x_B, y_B, z_A)$ le point à la même hauteur que $A$ sur la droite verticale passant par $B$. Le segment $AK$ est horizontal, de sorte que la formule de distance dans le plan donne $\overline{AK}^2 = (x_B - x_A)^2 + (y_B - y_A)^2$. Le segment $KB$ est vertical et a une longueur $|z_B - z_A|$, donc le triangle $AKB$ a un angle droit aux $K$ et $\overline{AB}^2 = \overline{AK}^2 + \overline{KB}^2$.

Pour $A(1, 2, -1)$ et $B(3, -1, 5)$, les différences entre les coordonnées correspondantes sont de $2$, $-3$ et $6$, de sorte que
$$
\overline{AB} = \sqrt{4 + 9 + 36} = \sqrt{49} = 7 .
$$
La distance entre un point $P(x, y, z)$ et l’origine est $\overline{OP} = \sqrt{x^2 + y^2 + z^2}$. Pour le point $P(2, 3, 4)$, cela donne $\sqrt{29}$, la longueur de la diagonale de la boîte rectangulaire avec des sommets opposés à l’origine et $P$.
:::

:::teorema{#punto-medio titolo="Milieu d’un segment"}
Les coordonnées du point médian $M$ du segment avec les paramètres $A(x_A, y_A, z_A)$ et $B(x_B, y_B, z_B)$ sont les moyennes des coordonnées correspondantes du point final :
$$
M\left( \frac{x_A + x_B}{2}, \frac{y_A + y_B}{2}, \frac{z_A + z_B}{2} \right) .
$$
Pour $A(1, 2, -1)$ et $B(3, -1, 5)$, cela donne $M\left( 2, \dfrac{1}{2}, 2 \right)$. La formule peut également être utilisée en sens inverse. Si $M(2, 0, 1)$ est le point médian de $AB$ et qu’un point final est $A(5, -1, 3)$, alors $x_B = 2 \cdot 2 - 5 = -1$, $y_B = 0 + 1 = 1$ et $z_B = 2 \cdot 1 - 3 = -1$, donnant $B(-1, 1, -1)$. Le point $B$ est la réflexion de $A$ à $M$.
:::

:::osservazione{#baricentro titolo="Centre de gravité d’un triangle"}
Le **centroïde** du triangle avec les sommets $A$, $B$ et $C$ est le point où ses trois médianes se rencontrent. Ses coordonnées sont les moyennes des coordonnées correspondantes des trois sommets :
$$
G\left( \frac{x_A + x_B + x_C}{3}, \frac{y_A + y_B + y_C}{3}, \frac{z_A + z_B + z_C}{3} \right) .
$$
Pour $A(1, 0, 2)$, $B(3, 4, -1)$ et $C(-1, 2, 5)$, nous avons $G(1, 2, 2)$.
:::

## Vecteurs en trois dimensions

:::definizione{#vettori-spazio titolo="Vecteurs et composantes"}
Un **vecteur** est déterminé par la droite qu’il est parallèle à, la façon dont il pointe le long de cette droite, et sa norme, ou sa longueur. Il est indiqué par $\vec{v}$ et représenté par une flèche. Deux flèches parallèles de même longueur pointant de la même manière représentent le même vecteur. Soit $\vec{i}$, $\vec{j}$ et $\vec{k}$ soient les vecteurs de norme $1$ pointant le long des axes positifs $x$, $y$ et $z$. Chaque vecteur peut être écrit exactement d’une manière comme
$$
\vec{v} = a\,\vec{i} + b\,\vec{j} + c\,\vec{k} ,
$$
où les nombres $a$, $b$ et $c$ sont les **composantes** de $\vec{v}$. Nous écrivons $\vec{v} = (a, b, c)$. Les composantes du vecteur du point $A$ au point $B$ sont les différences entre les coordonnées correspondantes :
$$
\overrightarrow{AB} = (x_B - x_A,\ y_B - y_A,\ z_B - z_A) .
$$
La **norme** de $\vec{v} = (a, b, c)$ est la longueur de sa flèche, donc par la formule de distance $|\vec{v}| = \sqrt{a^2 + b^2 + c^2}$. Pour $A(1, 0, 2)$ et $B(3, 4, 6)$, nous avons $\overrightarrow{AB} = (2, 4, 4)$ et $\left| \overrightarrow{AB} \right| = \sqrt{4 + 16 + 16} = 6$, c’est-à-dire la distance entre $A$ et $B$.
:::

:::definizione{#operazioni-vettori titolo="Addition vectorielle et multiplication par un scalaire"}
La **somme** de deux vecteurs est donnée par la règle du parallélogramme, tout comme dans le plan. En coordonnées, ajouter les composants correspondants. Pour trouver le **produit** d’un nombre réel $k$ et d’un vecteur, multipliez chaque composant par $k$ :
$$
(a, b, c) + (a', b', c') = (a + a',\ b + b',\ c + c') ,
\qquad
k\,(a, b, c) = (ka,\ kb,\ kc) .
$$
Le vecteur $k\,\vec{v}$ est parallèle à $\vec{v}$, il pointe de la même façon si $k > 0$ et de la manière opposée si $k < 0$, et il a une norme $|k|\,|\vec{v}|$. Pour $\vec{u} = (1, -2, 3)$ et $\vec{v} = (2, 0, -1)$, nous avons $\vec{u} + \vec{v} = (3, -2, 2)$ et $3\vec{u} - 2\vec{v} = (3 - 4,\ -6 - 0,\ 9 + 2) = (-1, -6, 11)$.

Un vecteur de norme $1$ est appelé un **vecteur unitaire**. La division d’un vecteur non nul par sa norme donne au vecteur unitaire une direction qui se situe dans la même direction que le vecteur original. Par exemple, $\vec{v} = (2, -1, 2)$ a norme $3$, donc le vecteur correspondant est $\left( \dfrac{2}{3}, -\dfrac{1}{3}, \dfrac{2}{3} \right)$.
:::

## Produit scalaire et produit vectoriel

:::definizione{#prodotto-scalare titolo="Produit scalaire"}
Soient $\vec{u}$ et $\vec{v}$ soient des vecteurs non nuls, et que $\theta$, avec $0 \leq \theta \leq \pi$, soit l’angle entre eux, mesuré avec les deux flèches commençant au même point. Le **produit scalaire** de $\vec{u}$ et $\vec{v}$ est le nombre
$$
\vec{u} \cdot \vec{v} = |\vec{u}|\,|\vec{v}| \cos \theta ;
$$
Si l’un ou l’autre vecteur est zéro, le produit scalaire est $0$. En termes de composants de $\vec{u} = (a, b, c)$ et $\vec{v} = (a', b', c')$, nous avons
$$
\vec{u} \cdot \vec{v} = a a' + b b' + c c' .
$$
La formule de la composante découle de la loi des cosinus appliquée au triangle avec deux côtés représentés par $\vec{u}$ et $\vec{v}$. Pour $\vec{u} = (1, 2, 2)$ et $\vec{v} = (3, 0, 4)$, nous avons $\vec{u} \cdot \vec{v} = 3 + 0 + 8 = 11$. Le produit scalaire d’un vecteur avec lui-même est le carré de sa norme parce que $\cos 0 = 1$. En effet, $\vec{u} \cdot \vec{u} = 1 + 4 + 4 = 9 = |\vec{u}|^2$.
:::

:::teorema{#angolo-vettori titolo="Angle entre deux vecteurs"}
Si $\vec{u}$ et $\vec{v}$ ne sont pas zéro, l’angle $\theta$ entre eux satisfait
$$
\cos \theta = \frac{\vec{u} \cdot \vec{v}}{|\vec{u}|\,|\vec{v}|} .
$$
Cette formule suit en divisant la définition du produit scalaire par $|\vec{u}|\,|\vec{v}|$. Il nous permet de calculer des angles en utilisant uniquement les composants. Pour $\vec{u} = (1, 0, 1)$ et $\vec{v} = (1, 1, 0)$ nous avons
$$
\cos \theta = \frac{1 + 0 + 0}{\sqrt{2} \cdot \sqrt{2}} = \frac{1}{2} ,
$$
donc $\theta = \dfrac{\pi}{3}$. Comme le dénominateur est positif, l’angle est aigu, droit ou obtuse selon que le produit scalaire est positif, zéro ou négatif.
:::

:::definizione{#prodotto-vettoriale titolo="Produit vectoriel"}
Soient $\vec{u}$ et $\vec{v}$ soient deux vecteurs non parallèles et $\theta$ l’angle entre eux. Le **produit vectoriel** $\vec{u} \times \vec{v}$ est le vecteur avec

- norme $|\vec{u}|\,|\vec{v}| \sin \theta$,
- une direction perpendiculaire à la fois à $\vec{u}$ et à $\vec{v}$,
- orientation donnée par la règle de droite : si le pouce pointe le long de $\vec{u}$ et l’index le long de $\vec{v}$, les points du doigt moyen le long de $\vec{u} \times \vec{v}$.

Si $\vec{u}$ et $\vec{v}$ sont parallèles, ou si l’un ou l’autre est nul, le produit vectoriel est le vecteur nul. En termes de composants de $\vec{u} = (a, b, c)$ et $\vec{v} = (a', b', c')$, nous avons
$$
\vec{u} \times \vec{v} = \big( b c' - c b',\ \ c a' - a c',\ \ a b' - b a' \big) ,
$$
qui est d’accord avec l’expansion du déterminant
$$
\vec{u} \times \vec{v} =
\begin{vmatrix}
\vec{i} & \vec{j} & \vec{k} \\
a & b & c \\
a' & b' & c'
\end{vmatrix} .
$$
Le produit vectoriel donne un vecteur perpendiculaire à deux vecteurs donnés et donc un vecteur normal à un plan qui les contient. La norme $|\vec{u} \times \vec{v}|$ est la surface du parallélogramme avec les côtés $\vec{u}$ et $\vec{v}$, car sa base a la longueur $|\vec{u}|$ et sa hauteur est $|\vec{v}| \sin \theta$. Pour $\vec{u} = (0, 2, 0)$ et $\vec{v} = (0, 1, 2)$ nous obtenons
$$
\vec{u} \times \vec{v} = \big( 2 \cdot 2 - 0 \cdot 1,\ \ 0 \cdot 0 - 0 \cdot 2,\ \ 0 \cdot 1 - 2 \cdot 0 \big) = (4, 0, 0) .
$$
Les points de résultat le long de l’axe $x$, perpendiculaire au plan des axes $y$ et $z$ contenant $\vec{u}$ et $\vec{v}$, et le parallélogramme a une surface $4$.

::grafico{assi=0 uguale=1 poligoni="0,0 2,0 3,2 1,2" linee="0,0 -2.6,-2.6;-2.28,-2.49 -2.6,-2.6 -2.49,-2.28;0,0 4.4,0;4.10,0.15 4.4,0 4.10,-0.15;0,0 0,3.4;-0.15,3.10 0,3.4 0.15,3.10" vettori="0,0,-2,-2;0,0,2,0,u;0,0,1,2,v" etichette="-2.95,-2.6,x;4.5,-0.4,y;0.2,3.35,z;-1.05,-1.65,u × v" xmin=-3.2 xmax=5 ymin=-3 ymax=3.8 titolo="Le produit croisé de $\vec{u} = (0, 2, 0)$ et $\vec{v} = (0, 1, 2)$ est $(4, 0, 0)$, qui est perpendiculaire au plan des deux vecteurs. Sa norme $4$ est l’aire du parallélogramme ombragé"}

:::

:::teorema{#area-triangolo titolo="Aire d’un triangle"}
La surface du triangle avec les sommets $A$, $B$ et $C$ est la moitié de la surface du parallélogramme formé par les côtés $AB$ et $AC$, de sorte que
$$
\text{Aire}(ABC) = \frac{1}{2} \left| \overrightarrow{AB} \times \overrightarrow{AC} \right| .
$$
Pour $A(1, 0, 0)$, $B(0, 1, 0)$ et $C(0, 0, 1)$, nous avons $\overrightarrow{AB} = (-1, 1, 0)$ et $\overrightarrow{AC} = (-1, 0, 1)$, donc
$$
\overrightarrow{AB} \times \overrightarrow{AC} = \big( 1 \cdot 1 - 0 \cdot 0,\ \ 0 \cdot (-1) - (-1) \cdot 1,\ \ (-1) \cdot 0 - 1 \cdot (-1) \big) = (1, 1, 1) .
$$
La norme est $\sqrt{3}$, donc l’aire est $\dfrac{\sqrt{3}}{2}$. Il y a une autre façon de vérifier le résultat : le triangle est équilatéral avec la longueur du côté $\sqrt{2}$, donc sa surface est $\dfrac{\sqrt{3}}{4} \cdot 2 = \dfrac{\sqrt{3}}{2}$.
:::

:::teorema{#parallelismo-perpendicolarita titolo="Conditions pour que les vecteurs soient parallèles ou perpendiculaires"}
Soient $\vec{u} = (a, b, c)$ et $\vec{v} = (a', b', c')$ deux vecteurs non nuls.

- $\vec{u}$ et $\vec{v}$ sont **parallèle** si et seulement s’il y a un nombre $k$ tel que $\vec{v} = k\,\vec{u}$, c’est-à-dire si leurs composants sont proportionnels. Cela se produit seulement si $\vec{u} \times \vec{v} = \vec{0}$.
- $\vec{u}$ et $\vec{v}$ sont **perpendiculaire** si et seulement si $\vec{u} \cdot \vec{v} = a a' + b b' + c c' = 0$.

La deuxième condition découle de la définition du produit scalaire, parce que $\cos \theta = 0$ si et seulement si $\theta = \dfrac{\pi}{2}$. Par exemple, $(2, -1, 3)$ et $(-4, 2, -6)$ sont parallèles parce que la seconde est obtenue en multipliant la première par $-2$, tandis que $(1, 2, 2)$ et $(2, -2, 1)$ sont perpendiculaires parce que $2 - 4 + 2 = 0$. Trois points $A$, $B$ et $C$ sont collinéaires si et seulement si $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont parallèles.
:::

## Équation d’un plan

:::teorema{#equazione-piano titolo="Équation d’un plan"}
Un vecteur non nul est **normale** à un plan s’il est perpendiculaire au plan. Le plan à travers $P_0(x_0, y_0, z_0)$ avec le vecteur normal $\vec{n} = (a, b, c)$ a une équation
$$
a\,(x - x_0) + b\,(y - y_0) + c\,(z - z_0) = 0 .
$$
En effet, un point $P(x, y, z)$ se trouve dans le plan si et seulement si le vecteur $\overrightarrow{P_0 P}$ est perpendiculaire à $\vec{n}$, c’est-à-dire si et seulement si $\vec{n} \cdot \overrightarrow{P_0 P} = 0$. Ce produit scalaire est le côté gauche de l’équation. Élargir les produits et le choix $d = -a x_0 - b y_0 - c z_0$ donne l’**équation cartésienne** du plan,
$$
ax + by + cz + d = 0 ,
$$
où les coefficients $a$, $b$ et $c$ ne sont pas tous zéro. Inversement, chaque équation de cette forme représente un plan, et le vecteur des coefficients $(a, b, c)$ est normal à lui.

Par exemple, le plan à travers $P_0(1, -2, 3)$ avec le vecteur normal $\vec{n} = (2, 1, -1)$ a l’équation $2\,(x - 1) + (y + 2) - (z - 3) = 0$ ou $2x + y - z + 3 = 0$. Les coordonnées de $P_0$ satisfont à l’équation parce que $2 - 2 - 3 + 3 = 0$.
:::

:::osservazione{#piani-particolari titolo="Cas particuliers d’équations de plans"}
Certains coefficients zéro correspondent à des positions spéciales du plan $ax + by + cz + d = 0$.

- Si $d = 0$, le plan passe par l’origine. Par exemple, $x - 2y + z = 0$.
- Si $a = 0$, le vecteur normal $(0, b, c)$ est perpendiculaire à l’axe $x$, de sorte que le plan est parallèle à l’axe $x$. Par exemple, $y + z - 2 = 0$. De même, $b = 0$ donne un plan parallèle à l’axe $y$, et $c = 0$ un plan parallèle à l’axe $z$.
- Si $a = b = 0$, l’équation se réduit à $z = k$ et le plan est parallèle au plan $z = 0$. Par exemple, $z = 3$ est le plan horizontal constitué des points de hauteur $3$. De même, $x = k$ et $y = k$ sont parallèles aux plans de coordonnées $x = 0$ et $y = 0$.
:::

:::teorema{#piano-tre-punti titolo="Plan passant par trois points"}
Un plan passe exactement par trois points non collinéaires $A$, $B$ et $C$. Les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont situés dans le plan et ne sont pas parallèles, de sorte que leur produit vectoriel est un vecteur normal pour le plan :
$$
\vec{n} = \overrightarrow{AB} \times \overrightarrow{AC} .
$$
Alternativement, remplacer les coordonnées des trois points par l’équation $ax + by + cz + d = 0$ et résoudre le système pour $a$, $b$, $c$ et $d$. Il a infiniment de solutions, toutes proportionnelles les unes aux autres.
:::

:::esempio{titolo="Plan dont les intersections avec les trois axes sont connues"}
Déterminer le plan passant par $A(2, 0, 0)$, $B(0, 4, 0)$ et $C(0, 0, 3)$. Nous avons $\overrightarrow{AB} = (-2, 4, 0)$ et $\overrightarrow{AC} = (-2, 0, 3)$, donc
$$
\overrightarrow{AB} \times \overrightarrow{AC} = \big( 4 \cdot 3 - 0 \cdot 0,\ \ 0 \cdot (-2) - (-2) \cdot 3,\ \ (-2) \cdot 0 - 4 \cdot (-2) \big) = (12, 6, 8) .
$$
Un autre vecteur normal possible est $(6, 3, 4)$, qui est parallèle à celui précédent. Le plan passe par $A$, donc son équation est $6\,(x - 2) + 3y + 4z = 0$, ou $6x + 3y + 4z - 12 = 0$. La division par $12$ donne
$$
\frac{x}{2} + \frac{y}{4} + \frac{z}{3} = 1 ,
$$
où les dénominateurs sont les coordonnées des points où le plan rencontre les axes.

::grafico{assi=0 uguale=1 poligoni="-1,-1 4,0 0,3" linee="0,0 -2,-2;-1.68,-1.89 -2,-2 -1.89,-1.68;0,0 5,0;4.70,0.15 5,0 4.70,-0.15;0,0 0,4;-0.15,3.70 0,4 0.15,3.70" segmenti="-1,-1,4,0;4,0,0,3;0,3,-1,-1" punti="-1,-1,pieno;4,0,pieno,B;0,3,pieno,C" etichette="-1.5,-0.95,A;-2.35,-1.75,x;5.1,-0.45,y;0.25,3.9,z" xmin=-2.6 xmax=5.6 ymin=-2.4 ymax=4.4 titolo="Le triangle ombragé est la partie du plan $6x + 3y + 4z - 12 = 0$ entre les trois axes positifs, avec les sommets $A(2, 0, 0)$, $B(0, 4, 0)$ et $C(0, 0, 3)$"}

:::

## Plans parallèles et perpendiculaires

:::teorema{#piani-paralleli-perpendicolari titolo="Plans parallèles et plans perpendiculaires"}
Soient $\pi : ax + by + cz + d = 0$ et $\pi' : a'x + b'y + c'z + d' = 0$ soient deux plans avec des vecteurs normaux $\vec{n} = (a, b, c)$ et $\vec{n}' = (a', b', c')$.

- Les plans sont **parallèle** si et seulement si leurs vecteurs normaux sont parallèles, c’est-à-dire s’il y a un $k$ scalaire tel que $(a', b', c') = k\,(a, b, c)$. Si $d' = k\,d$ tient aussi, les deux plans coïncident.
- Les plans sont **perpendiculaire** si et seulement si leurs vecteurs normaux sont perpendiculaires, c’est-à-dire si $a a' + b b' + c c' = 0$.

Deux plans non parallèles se croisent le long d’une droite. Par exemple, les plans $2x - y + z - 1 = 0$ et $4x - 2y + 2z + 5 = 0$ sont parallèles et distincts parce que $(4, -2, 2) = 2\,(2, -1, 1)$ mais $5 \neq 2 \cdot (-1)$. Les plans $x + y + z = 0$ et $x - 2y + z - 3 = 0$ sont perpendiculaires parce que $1 - 2 + 1 = 0$.
:::

:::esempio{titolo="Un plan parallèle à un plan donné et un plan perpendiculaire à deux plans"}
Le plan passant par $P(1, 2, -1)$ parallèlement à $3x - y + 2z + 7 = 0$ a le même vecteur normal $(3, -1, 2)$, donc son équation est $3\,(x - 1) - (y - 2) + 2\,(z + 1) = 0$, ou
$$
3x - y + 2z + 1 = 0 .
$$
Le plan passant par l’origine perpendiculaire aux plans $x + y = 0$ et $y - z = 0$ a un vecteur normal perpendiculaire aux plans $(1, 1, 0)$ et $(0, 1, -1)$. Nous pouvons donc utiliser le produit vectoriel
$$
(1, 1, 0) \times (0, 1, -1) = \big( 1 \cdot (-1) - 0 \cdot 1,\ \ 0 \cdot 0 - 1 \cdot (-1),\ \ 1 \cdot 1 - 1 \cdot 0 \big) = (-1, 1, 1) ,
$$
et le plan requis est $-x + y + z = 0$.
:::

## Équations d’une droite

:::definizione{#retta-parametriche titolo="Équations paramétriques d’une droite"}
Soit $r$ la droite passant par $P_0(x_0, y_0, z_0)$ parallèle au vecteur non nul $\vec{v} = (l, m, n)$, appelé un **vecteur directionnel** de $r$. Un point $P$ se trouve sur $r$ si et seulement si $\overrightarrow{P_0 P}$ est parallèle à $\vec{v}$, c’est-à-dire si $\overrightarrow{P_0 P} = t\,\vec{v}$ pour un nombre réel $t$. Écrire ce composant d’égalité par composant donne les **équations paramétriques** de $r$ :
$$
\begin{cases}
x = x_0 + l\,t \\
y = y_0 + m\,t \\
z = z_0 + n\,t
\end{cases}
\qquad t \in \mathbb{R} .
$$
Les composants $l$, $m$ et $n$ sont également appelés **Numéros de direction** de la droite. Chaque valeur du paramètre $t$ donne un point sur la droite. Pour la droite passant par $P_0(1, -1, 2)$ avec $\vec{v} = (2, 1, -3)$, la valeur $t = 1$ donne le point $(3, 0, -1)$ et la valeur $t = -1$ donne le point $(-1, -2, 5)$. Le point $Q(5, 1, 0)$ ne se trouve *pas* sur la droite parce que la première équation $5 = 1 + 2t$ donne $t = 2$, tandis que la seconde, $1 = -1 + t$, donne $t = 2$ et la troisième, $0 = 2 - 3t$, donne $t = \dfrac{2}{3}$.
:::

:::teorema{#retta-due-punti titolo="Droite passant par deux points"}
Une droite passe exactement par deux points distincts $A$ et $B$, et $\overrightarrow{AB}$ est un vecteur de direction de cette droite. Ses équations paramétriques sont
$$
x = x_A + (x_B - x_A)\,t ,
\qquad
y = y_A + (y_B - y_A)\,t ,
\qquad
z = z_A + (z_B - z_A)\,t .
$$
Pour $t = 0$, nous obtenons $A$, pour $t = 1$, nous obtenons $B$, et pour $t = \dfrac{1}{2}$, nous obtenons le point médian de $AB$. Pour $A(2, 1, 0)$ et $B(4, 0, 3)$, nous avons $\overrightarrow{AB} = (2, -1, 3)$, et la droite a des équations $x = 2 + 2t$, $y = 1 - t$, $z = 3t$.
:::

:::definizione{#retta-cartesiane titolo="Équations cartésiennes d’une droite"}
Une droite est l’intersection de deux plans non parallèles, de sorte qu’elle peut être décrite par le système de leurs équations :
$$
\begin{cases}
ax + by + cz + d = 0 \\
a'x + b'y + c'z + d' = 0
\end{cases}
$$
Ces derniers sont appelés les **équations cartésiennes** de la droite. Pour obtenir les équations cartésiennes à partir des équations paramétriques, éliminer le paramètre $t$. Si les composants de $\vec{v}$ sont tous différents de $0$, la résolution de chaque équation pour $t$ donne
$$
\frac{x - x_0}{l} = \frac{y - y_0}{m} = \frac{z - z_0}{n} ,
$$
qui est équivalent à deux équations planes. Pour la droite $x = 1 + 2t$, $y = -1 + t$, $z = 2 - 3t$ cela donne $\dfrac{x - 1}{2} = y + 1 = \dfrac{z - 2}{-3}$. La première égalité donne $x - 1 = 2y + 2$, ou $x - 2y - 3 = 0$, et la seconde donne $-3y - 3 = z - 2$, ou $3y + z + 1 = 0$. Les équations cartésiennes de la droite sont donc
$$
\begin{cases}
x - 2y - 3 = 0 \\
3y + z + 1 = 0
\end{cases}
$$
:::

:::teorema{#direzione-retta-cartesiane titolo="Vecteur de direction d’une droite donnée comme intersection de deux plans"}
Si la droite $r$ est l’intersection des plans avec les vecteurs normaux $\vec{n}$ et $\vec{n}'$, alors un vecteur de direction de $r$ est
$$
\vec{v} = \vec{n} \times \vec{n}' .
$$
En effet, $r$ se trouve dans les deux plans, de sorte que sa direction est perpendiculaire aux deux normales, et le produit vectoriel est perpendiculaire aux deux. Pour obtenir les équations paramétriques des équations cartésiennes, calculez $\vec{v}$ et trouvez un point sur la droite en attribuant une valeur à l’une des coordonnées.
:::

:::esempio{titolo="De l’équation cartésienne aux équations paramétriques"}
Considérer la droite
$$
r :
\begin{cases}
x + y - z - 1 = 0 \\
2x - y + z - 2 = 0
\end{cases}
$$
Les vecteurs normaux sont $(1, 1, -1)$ et $(2, -1, 1)$, donc
$$
\vec{n} \times \vec{n}' = \big( 1 \cdot 1 - (-1) \cdot (-1),\ \ (-1) \cdot 2 - 1 \cdot 1,\ \ 1 \cdot (-1) - 1 \cdot 2 \big) = (0, -3, -3) ,
$$
et $\vec{v} = (0, 1, 1)$ peuvent être utilisés comme vecteur de direction. Pour trouver un point, définissez $z = 0$. Le système devient $x + y = 1$, $2x - y = 2$. L’ajout des deux équations donne $3x = 3$, donc $x = 1$ et $y = 0$. La droite passe donc par $(1, 0, 0)$ et possède des équations paramétriques $x = 1$, $y = t$, $z = t$. Substituer dans les équations planes donne $1 + t - t - 1 = 0$ et $2 - t + t - 2 = 0$ pour chaque $t$, confirmant le résultat.
:::

## Positions relatives de droites et de plans

:::definizione{#posizione-due-rette titolo="Positions relatives de deux droites"}
Deux droites dans l’espace peuvent être

- **entre les deux**, s’ils ont un seul point en commun,
- **parallèle**, s’ils ont des vecteurs de direction parallèles, auquel cas ils sont distincts ou coïncidants,
- **skew**, s’ils n’ont pas de points communs et ne sont pas parallèles.

Deux droites parallèles ou intersectrices se trouvent dans le même plan, alors qu’aucun plan ne contient une paire de droites de brochettes. Pour déterminer leurs positions relatives, comparez d’abord leurs vecteurs de direction. Si les vecteurs ne sont pas parallèles, assimilez les coordonnées correspondantes dans les équations paramétriques des deux droites, en utilisant différents paramètres $t$ et $s$. Si le système a une solution, les droites se croisent. Sinon, ils sont truqués. Deux droites sont appelées **perpendiculaire** si elles se croisent et que leurs vecteurs de direction sont perpendiculaires.
:::

:::esempio{titolo="Droites sécantes et droites non coplanaires"}
Soit $r$ la droite $x = 1 + t$, $y = 2t$, $z = -t$ avec $\vec{v} = (1, 2, -1)$, et que $s$ soit la droite $x = 3 - s$, $y = 2s$, $z = 1 - 2s$ avec $\vec{w} = (-1, 2, -2)$. Les vecteurs de direction ne sont pas proportionnels, de sorte que les droites ne sont pas parallèles. L’équation des coordonnées correspondantes donne le système
$$
\begin{cases}
1 + t = 3 - s \\
2t = 2s \\
-t = 1 - 2s
\end{cases}
$$
La deuxième équation donne $t = s$, et la première devient $1 + t = 3 - t$, donc $t = s = 1$. La troisième équation tient parce que $-1 = 1 - 2$. Les deux droites **entre les** donc au point obtenu pour $t = 1$, à savoir $(2, 2, -1)$.

Maintenant, laissez $s'$ être la droite $x = s$, $y = 1$, $z = s$ avec le vecteur direction $(1, 0, 1)$, qui n’est pas parallèle à $\vec{v}$. Le système $1 + t = s$, $2t = 1$, $-t = s$ donne $t = \dfrac{1}{2}$ de la deuxième équation. Puis la première donne $s = \dfrac{3}{2}$ et la troisième donne $s = -\dfrac{1}{2}$. Le système n’a pas de solutions, donc $r$ et $s'$ sont **skew**.
:::

:::teorema{#posizione-retta-piano titolo="Positions relatives d’une droite et d’un plan"}
Soit $r$ une droite avec le vecteur direction $\vec{v}$, et que $\pi$ soit un plan avec le vecteur normal $\vec{n}$.

- Si $\vec{v} \cdot \vec{n} \neq 0$, la droite et le plan **entre les** en un seul point.
- Si $\vec{v} \cdot \vec{n} = 0$, la droite est **parallèle** dans le plan. Dans ce cas, si un point de $r$ se trouve dans $\pi$, la droite entière se trouve dans le plan. Sinon, la droite et le plan n’ont pas de points communs.

Dans la pratique, le remplacement des équations paramétriques de $r$ par l’équation de $\pi$ donne une équation linéaire dans $t$. Si l’équation a une solution, elle donne le point d’intersection. Si elle est incohérente, la droite est parallèle au plan et ne le satisfait pas. Si l’on obtient une identité, la droite est contenue dans le plan.

Pour la droite $r : x = 1 + t$, $y = 2 - t$, $z = 3t$ et le plan $x + y + z - 6 = 0$, cela donne $1 + t + 2 - t + 3t - 6 = 0$, ou $3t - 3 = 0$, donc $t = 1$ et le point d’intersection est $(2, 1, 3)$. Pour le plan $x + y - 4 = 0$, le résultat est plutôt $1 + t + 2 - t - 4 = 0$, ou $-1 = 0$, ce qui est impossible. La droite est donc parallèle à ce plan et ne le rencontre pas. Pour le plan $x + y - 3 = 0$, le résultat est $0 = 0$, et la droite se trouve dans le plan.
:::

:::teorema{#retta-perpendicolare-piano titolo="Droite perpendiculaire à un plan"}
Une droite est **perpendiculaire** à un plan si et seulement si son vecteur de direction est parallèle au vecteur normal du plan. Par conséquent, la droite passant par un point $P_0$ perpendiculaire au plan $ax + by + cz + d = 0$ a des équations
$$
x = x_0 + a\,t ,
\qquad
y = y_0 + b\,t ,
\qquad
z = z_0 + c\,t .
$$
Le point d’intersection de cette droite avec le plan est appelé **projection orthogonale** de $P_0$ sur le plan. Par exemple, la droite passant par $P_0(1, 0, 2)$ perpendiculairement au plan $x - y + 2z = 0$ est donnée par $x = 1 + t$, $y = -t$, $z = 2 + 2t$. De même, le plan passant par $P_0$ perpendiculairement à une droite avec le vecteur de direction $\vec{v}$ est le plan passant par $P_0$ avec le vecteur normal $\vec{v}$.
:::

## Distances

:::teorema{#distanza-punto-piano titolo="Distance d’un point à un plan"}
La distance entre le point $P_0(x_0, y_0, z_0)$ et le plan $\pi : ax + by + cz + d = 0$ est la longueur du segment $P_0 H$, où $H$ est la projection orthogonale de $P_0$ sur $\pi$. Il est donné par
$$
d(P_0, \pi) = \frac{|a x_0 + b y_0 + c z_0 + d|}{\sqrt{a^2 + b^2 + c^2}} .
$$
Cette formule est analogue à la formule pour la distance d’un point à une droite dans le plan cartésien. Il suit en trouvant les coordonnées de $H$ en utilisant la procédure de projection orthogonale avec des coordonnées générales. Pour $P_0(2, 0, 4)$ et $\pi : 2x - y + 2z - 3 = 0$, nous avons
$$
d(P_0, \pi) = \frac{|4 - 0 + 8 - 3|}{\sqrt{4 + 1 + 4}} = \frac{9}{3} = 3 .
$$
Le numérateur est zéro si et seulement si $P_0$ se trouve dans le plan.

::grafico{assi=0 uguale=1 poligoni="-2.5,-1.5 2.5,-1.5 4.5,0.5 -0.5,0.5" segmenti="1,2.5,1,-0.5" vettori="2.6,-0.9,2.6,0.9,n" punti="1,2.5,pieno,P₀;1,-0.5,pieno,H" etichette="3.7,-1.2,π;0.55,1,d" xmin=-3 xmax=5 ymin=-2 ymax=3.2 titolo="La distance entre $P_0$ et le plan $\pi$ est la longueur du segment $P_0 H$, parallèle au vecteur normal $\vec{n}$"}

:::

:::esempio{titolo="Projection orthogonale d’un point sur un plan"}
Déterminer la projection de $P_0(2, 0, 4)$ sur le plan $\pi : 2x - y + 2z - 3 = 0$. La droite passant par $P_0$ perpendiculairement à $\pi$ a un vecteur de direction $\vec{n} = (2, -1, 2)$, de sorte que ses équations sont $x = 2 + 2t$, $y = -t$, $z = 4 + 2t$. La substitution dans l’équation plane donne
$$
2\,(2 + 2t) + t + 2\,(4 + 2t) - 3 = 0
\qquad
\Longrightarrow
\qquad
9 + 9t = 0
\qquad
\Longrightarrow
\qquad
t = -1 ,
$$
donc $H(0, 1, 2)$. La distance est $\overline{P_0 H} = \sqrt{4 + 1 + 4} = 3$, en accord avec la formule. La réflexion de $P_0$ sur le plan est le point pour lequel $H$ est le point médian du segment qui relie les deux points. Il est trouvé à partir de $t = -2$, donnant $P_0'(-2, 2, 0)$.
:::

:::osservazione{#distanza-piani-paralleli titolo="Distance entre deux plans parallèles"}
La distance entre deux plans parallèles est la distance entre n’importe quel point du premier plan et le second plan. Si les deux équations planes ont les mêmes coefficients pour les variables, $ax + by + cz + d = 0$ et $ax + by + cz + d' = 0$, la distance est
$$
\frac{|d - d'|}{\sqrt{a^2 + b^2 + c^2}} .
$$
Pour les plans $2x - y + 2z - 3 = 0$ et $2x - y + 2z + 6 = 0$, la distance est $\dfrac{|-3 - 6|}{3} = 3$. Le même résultat est obtenu en utilisant le point $(0, -3, 0)$ dans le premier plan, dont la distance par rapport au second est $\dfrac{|0 + 3 + 0 + 6|}{3} = 3$.
:::

:::teorema{#distanza-punto-retta titolo="Distance d’un point à une droite"}
La distance entre le point $P$ et la droite $r$ est la longueur du segment $PH$, où $H$ est le point sur $r$ pour lequel $PH$ est perpendiculaire à $r$. Déterminer $H$ en croisant $r$ avec le plan à travers $P$ perpendiculairement à $r$. Si $A$ est un point sur $r$ et $\vec{v}$ est un vecteur de direction de la droite, alors
$$
d(P, r) = \frac{\left| \overrightarrow{AP} \times \vec{v} \right|}{|\vec{v}|} ,
$$
parce que le numérateur est l’aire du parallélogramme avec les côtés $\overrightarrow{AP}$ et $\vec{v}$, le dénominateur est sa base, et la distance est sa hauteur.

::grafico{assi=0 uguale=1 linee="-1,0 6.2,0" vettori="0,0,1.6,0,v" segmenti="3,2,3,0;0,0,3,2" punti="0,0,pieno,A;3,2,pieno,P;3,0,pieno,H" etichette="6.3,0.15,r;3.15,0.9,d" xmin=-1.5 xmax=7 ymin=-0.8 ymax=2.8 titolo="Dans le plan contenant les points $P$ et $r$, la distance $d$ est la hauteur du parallélogramme avec les côtés $\overrightarrow{AP}$ et $\vec{v}$ mesurée à partir de la base $\vec{v}$"}

Par exemple, considérez la droite $r : x = 1 + t$, $y = 2t$, $z = -1 + 2t$ et le point $P(4, 0, 2)$. Le plan à travers $P$ perpendiculairement à $r$ a un vecteur normal $\vec{v} = (1, 2, 2)$, de sorte que son équation est $(x - 4) + 2y + 2\,(z - 2) = 0$ ou $x + 2y + 2z - 8 = 0$. Substituer les équations de $r$ donne
$$
1 + t + 4t - 2 + 4t - 8 = 0
\qquad
\Longrightarrow
\qquad
9t - 9 = 0
\qquad
\Longrightarrow
\qquad
t = 1 ,
$$
donc $H(2, 2, 1)$ et $d(P, r) = \overline{PH} = \sqrt{4 + 4 + 1} = 3$. Pour la deuxième formule, prenez $A(1, 0, -1)$. Ensuite, $\overrightarrow{AP} = (3, 0, 3)$ et $\overrightarrow{AP} \times \vec{v} = (-6, -3, 6)$, qui a norme $9$. La division par $|\vec{v}| = 3$ donne $3$ à nouveau.
:::

## Sphères et plans tangents

:::definizione{#superficie-sferica titolo="Sphère"}
La **sphère** avec centre $C(\alpha, \beta, \gamma)$ et rayon $R > 0$ est l’ensemble de points dans l’espace à distance $R$ de $C$. Par la formule de distance, un point $P(x, y, z)$ se trouve sur elle si et seulement si
$$
(x - \alpha)^2 + (y - \beta)^2 + (z - \gamma)^2 = R^2 .
$$
L’élargissement des carrés donne une équation de la forme
$$
x^2 + y^2 + z^2 + ax + by + cz + d = 0 ,
\qquad
\text{avec } a = -2\alpha , \quad b = -2\beta , \quad c = -2\gamma , \quad d = \alpha^2 + \beta^2 + \gamma^2 - R^2 .
$$
Par exemple, la sphère avec centre $C(1, -2, 3)$ et rayon $4$ a l’équation $(x - 1)^2 + (y + 2)^2 + (z - 3)^2 = 16$ ou $x^2 + y^2 + z^2 - 2x + 4y - 6z - 2 = 0$, parce que $1 + 4 + 9 - 16 = -2$. Les points à l’intérieur de la sphère sont ceux dont la distance de $C$ est inférieure à $R$.
:::

:::teorema{#equazione-sfera titolo="Déterminer le centre et le rayon à partir de l’équation"}
L’équation $x^2 + y^2 + z^2 + ax + by + cz + d = 0$ représente une sphère si et seulement si
$$
\frac{a^2}{4} + \frac{b^2}{4} + \frac{c^2}{4} - d > 0 .
$$
Dans ce cas, le centre et le rayon sont
$$
C\left( -\frac{a}{2}, -\frac{b}{2}, -\frac{c}{2} \right) ,
\qquad
R = \sqrt{\frac{a^2}{4} + \frac{b^2}{4} + \frac{c^2}{4} - d} .
$$
Les formules suivent en comparant l’équation avec celle de la définition. Pour $x^2 + y^2 + z^2 - 4x + 2y + 6z + 5 = 0$ nous avons $C(2, -1, -3)$ et $R^2 = 4 + 1 + 9 - 5 = 9$, donc $R = 3$.
:::

:::attenzione
Une équation du second degré en $x$, $y$ et $z$ ne représente pas toujours une sphère. Pour qu’elle représente une sphère, les coefficients de $x^2$, $y^2$ et $z^2$ doivent être égaux, il ne doit y avoir aucun terme comme $xy$, et la condition sur le rayon doit également être maintenue. Par exemple, $x^2 + y^2 + z^2 + 2x + 5 = 0$ ne représente aucun point car il peut être écrit comme $(x + 1)^2 + y^2 + z^2 = -4$ et le côté gauche n’est jamais négatif.
:::

:::teorema{#posizione-piano-sfera titolo="Positions relatives d’un plan et d’une sphère"}
Soit $C$ le centre et $R$ le rayon d’une sphère, et que $\delta$ soit la distance entre $C$ et un plan $\pi$.

- Si $\delta > R$, le plan est **extérieur** à la sphère et n’a pas de points en commun avec elle.
- Si $\delta = R$, le plan est **tangente** à la sphère et a exactement un point en commun avec elle.
- Si $\delta < R$, le plan est un **plan de sauvetage** et croise la sphère dans un cercle centré sur la projection $H$ de $C$ sur le plan, avec un rayon $r = \sqrt{R^2 - \delta^2}$.

Le rayon $r$ suit du théorème de Pythagore dans le triangle droit avec les sommets $C$, $H$ et un point $Q$ sur le cercle, parce que $\overline{CQ} = R$ et $\overline{CH} = \delta$. Pour la sphère avec centre $C(1, 2, -1)$ et rayon $5$ et le plan $z = 3$, nous avons $\delta = 3 - (-1) = 4 < 5$. Le plan est donc un plan séquentiel et croise la sphère dans le cercle avec le centre $H(1, 2, 3)$ et le rayon $r = \sqrt{25 - 16} = 3$.

::grafico{f="3+0*x" curve="1+5*cos(t),-1+5*sin(t),0,6.29" segmenti="1,-1,1,3;1,-1,4,3" punti="1,-1,pieno,C;1,3,pieno,H;4,3,pieno,Q" nomi="x,z" xmin=-6 xmax=8 ymin=-8 ymax=6 uguale=1 legenda="z = 3;(x - 1)^2 + (z + 1)^2 = 25" titolo="Section transversale dans le plan $y = 2$ montrant la sphère avec le centre $C(1, 2, -1)$ et le rayon $5$ et le plan $z = 3$. Dans le triangle $CHQ$, nous avons $\overline{CH} = 4$ et $\overline{CQ} = 5$, donc $\overline{HQ} = 3$"}

:::

:::teorema{#piano-tangente-sfera titolo="Plan tangent à une sphère"}
Le plan tangent à une sphère avec le centre $C$ à un point $T$ de la sphère est le plan passant par $T$ perpendiculairement au rayon $CT$, c’est-à-dire le plan passant par $T$ avec le vecteur normal $\overrightarrow{CT}$. En effet, la distance entre $C$ et ce plan est $\overline{CT} = R$.

Pour la sphère $(x - 1)^2 + (y + 2)^2 + (z - 3)^2 = 9$, le point $T(3, -1, 5)$ se trouve sur la sphère parce que $4 + 1 + 4 = 9$. On a $\overrightarrow{CT} = (2, 1, 2)$, donc le plan tangent en $T$ a pour équation
$$
2\,(x - 3) + (y + 1) + 2\,(z - 5) = 0 ,
\qquad
\text{C’est-à-dire,}
\qquad
2x + y + 2z - 15 = 0 .
$$
La distance fournit un contrôle parce que $d(C, \pi) = \dfrac{|2 - 2 + 6 - 15|}{3} = 3 = R$.

::grafico{assi=0 uguale=1 f="4.243-x" curve="3*cos(t),3*sin(t),0,6.29" vettori="0,0,2.121,2.121" punti="0,0,pieno,C;2.121,2.121,pieno,T" etichette="4.1,0.55,π;0.75,1.3,R" xmin=-3.6 xmax=5 ymin=-3.6 ymax=4 legenda="0" titolo="Section transversale dans un plan contenant le centre $C$ et le point de tangence $T$. Le plan tangent apparaît comme la droite perpendiculaire au rayon $CT$ au point $T$"}

:::
