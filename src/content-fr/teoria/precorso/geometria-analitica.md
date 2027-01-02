---
titolo: "Géométrie analytique et coniques"
sommario: "Repérer des points et étudier des droites dans le plan cartésien. Reconnaître une parabole, un cercle, une ellipse ou une hyperbole à partir de son équation et tracer la courbe correspondante."
---

## Le plan cartésien

:::definizione{#distanza-e-punto-medio titolo="Distance entre deux points et milieu d’un segment"}
Dans le **plan cartésien**, deux droites perpendiculaires, l’axe horizontal des $x$ et l’axe vertical des $y$, se coupent à l’**origine** $O$. Tout point $P$ est déterminé par un couple de nombres $(x, y)$. L’**abscisse** $x$ se lit sur l’axe horizontal et l’**ordonnée** $y$ sur l’axe vertical. Les axes divisent le plan en quatre **quadrants**, numérotés dans le sens antihoraire à partir de celui dans lequel $x > 0$ et $y > 0$.

Compte tenu des $A(x_1, y_1)$ et $B(x_2, y_2)$, la distance entre les deux points et le point médian $M$ du segment $AB$ est
$$
\overline{AB} = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2},
\qquad
M\left( \frac{x_1 + x_2}{2},\; \frac{y_1 + y_2}{2} \right) .
$$
La formule de distance suit du **Théorème de Pythagore** appliquée au triangle droit avec les côtés de l’angle droit $|x_2 - x_1|$ et $|y_2 - y_1|$ ; le point médian a comme coordonnées les moyennes des coordonnées. Ces deux formules sont utilisées dans tout le chapitre : le cercle, l’ellipse et l’hyperbole sont définis *précisément* en termes de distances.
:::

:::esempio
$A(1, 2)$ et $B(4, 6)$ : la distance est $\overline{AB} = \sqrt{3^2 + 4^2} = \sqrt{25} = 5$ et le point médian est $M\left(\dfrac{5}{2}, 4\right)$.

::grafico{f="4/3*x+2/3+0*sqrt(x-1)+0*sqrt(4-x)" uguale=1 xmin=-1.5 xmax=7 ymin=-1 ymax=7 punti="1,2,pieno,A;4,6,pieno,B;2.5,4,pieno,M" legenda=0 segmenti="1,2,4,2;4,2,4,6" etichette="2.4,1.5,3;4.2,3.9,4;1.4,4,5" titolo="Distance entre $A(1, 2)$ et $B(4, 6)$ : les côtés de l’angle droit mesurent $3$ et $4$, l’hypoténuse $AB$ mesure $5$ ; $M$ est le point médian"}
:::

:::attenzione
La distance n’est *pas* la somme des différences des coordonnées. Pour $A(1, 2)$ et $B(4, 6)$, nous avons $|4 - 1| + |6 - 2| = 7$, alors que $\overline{AB} = 5$. Le nombre $7$ est la somme des deux côtés de l’angle droit du triangle droit avec l’hypoténuse $AB$, et l’hypoténuse est plus courte que la somme des côtés de l’angle droit.
:::

:::esempio{titolo="Retrouver une extrémité d’un segment à partir du milieu"}
Le segment $AB$ a le paramètre $A(-1, 4)$ et le point médian $M(2, 1)$. À partir des formules à point médian $\dfrac{-1 + x_B}{2} = 2$ et $\dfrac{4 + y_B}{2} = 1$, donc $x_B = 4 + 1 = 5$ et $y_B = 2 - 4 = -2$. L’autre paramètre est $B(5, -2)$, c’est-à-dire la **réflexion** de $A$ à $M$, avec les coordonnées $x_B = 2x_M - x_A$ et $y_B = 2y_M - y_A$.
:::

## La droite

:::definizione{#retta titolo="Équation d’une droite"}
Une droite non verticale a l’**équation d’intersection de pente**
$$
y = mx + q ,
$$
où $m$ est la **pente**, qui mesure la pente de la droite, et $q$ est l’ordonnée du point d’intersection avec l’axe $y$. Une droite verticale a l’équation $x = c$. Chaque droite, verticale ou non, peut être écrite en **forme générale**
$$
ax + by + c = 0, \qquad (a, b) \neq (0, 0) ;
$$
pour $b \neq 0$ les deux formes se traduisent par $m = -\dfrac{a}{b}$ et $q = -\dfrac{c}{b}$. Dans la forme d’interface de pente, chaque $x$ correspond à une seule valeur de $y$, de sorte que la droite est tracée en calculant deux de ses points ; par exemple, $y = 2x - 5$ passe par $(0, -5)$ et $(1, -3)$. La forme générale *aussi* comprend des droites verticales et apparaît dans la formule de distance point-droite.
:::

:::definizione{#coefficiente-angolare titolo="Pente, droites à travers un point, parallélisme et perpendiculaire"}
La **pente** de la droite passant par deux points $A(x_1, y_1)$ et $B(x_2, y_2)$ avec $x_1 \neq x_2$ est
$$
m = \frac{y_2 - y_1}{x_2 - x_1} ,
$$
le rapport entre la variation de $y$ et la variation de $x$. La droite avec la pente $m$ passant par le point $P(x_0, y_0)$ est
$$
y - y_0 = m\,(x - x_0) .
$$
Deux droites non verticales avec des pentes $m_1$ et $m_2$ sont **parallèle** si et seulement si $m_1 = m_2$ ; elles sont **perpendiculaire** si et seulement si $m_1 \, m_2 = -1$, c’est $m_2 = -\dfrac{1}{m_1}$. Avec ces trois formules on écrit la droite requise dans presque chaque exercice : on trouve $m$ des données et on exige que la droite passe par le point.
:::

:::esempio
La droite passant par $P(1, 3)$ perpendiculairement à $y = 2x - 5$ a une pente $m = -\dfrac{1}{2}$, donc c’est $y - 3 = -\dfrac{1}{2}(x - 1)$, c’est-à-dire $y = -\dfrac{1}{2}x + \dfrac{7}{2}$.

::grafico{f="2*x-5;-0.5*x+3.5" uguale=1 xmin=-2.5 xmax=6 ymin=-4 ymax=4 punti="1,3,pieno,P" titolo="La droite en tirets passe par $P(1, 3)$ et est perpendiculaire à $y = 2x - 5$"}
:::

::::teorema{#condizione-perpendicolarita titolo="Condition de perpendicularité"}
Deux droites non verticales avec pentes $m_1$ et $m_2$ sont perpendiculaires si et seulement si $m_1 m_2 = -1$.

:::dimostrazione
L’idée est d’appliquer le théorème pythagore à un triangle avec un sommet au point d’intersection. Si $m_1 = m_2$ les droites sont parallèles, et en effet $m_1 m_2 = m_1^2 \geq 0$, la condition $m_1 m_2 = -1$ n’est donc pas satisfaite. Si $m_1 \neq m_2$ les droites se croisent en un point. Une translation qui amène ce point à l’origine ne change ni les angles ni les pentes, donc on peut supposer que les deux droites passent par l’origine $O$, avec les équations $y = m_1 x$ et $y = m_2 x$. Les droites contiennent les points $P_1(1, m_1)$ et $P_2(1, m_2)$. L’angle à $O$ du triangle $OP_1P_2$ est un angle droit si et seulement si $\overline{OP_1}^{\,2} + \overline{OP_2}^{\,2} = \overline{P_1P_2}^{\,2}$, par le théorème Pythagore et son inverse. Avec la formule de distance, l’égalité devient
$$
\begin{aligned}
(1 + m_1^2) + (1 + m_2^2) &= (m_1 - m_2)^2 \\[4pt]
2 + m_1^2 + m_2^2 &= m_1^2 - 2m_1 m_2 + m_2^2 \\[4pt]
m_1 m_2 &= -1 .
\end{aligned}
$$
Chaque étape peut être suivie dans les deux sens, les droites étant donc perpendiculaires si et seulement si $m_1 m_2 = -1$.
:::

L’état permet de calculer la pente d’une droite perpendiculaire. Par exemple, la perpendiculaire à $y = \dfrac{2}{3}x$ a la pente $-\dfrac{3}{2}$, parce que $\dfrac{2}{3} \cdot \left( -\dfrac{3}{2} \right) = -1$.
::::

:::attenzione
Les formules avec $m$ ne tiennent que pour les droites verticales *non*. Pour $A(2, 1)$ et $B(2, 5)$, le rapport $\dfrac{5 - 1}{2 - 2}$ a un dénominateur zéro, de sorte que la droite $AB$ n’a pas de pente ; en effet, c’est la droite verticale $x = 2$. La droite perpendiculaire à $x = 2$ à $P(0, 3)$ est la droite horizontale $y = 3$, avec la pente $0$, et la condition $m_1 m_2 = -1$ ne peut pas être appliquée parce qu’il n’y a pas une des deux pentes.
:::

:::esempio{titolo="Intersection de deux droites"}
Le point commun aux droites $y = 2x - 1$ et $x + y = 5$ a des coordonnées qui satisfont aux deux équations, donc nous résolvons le système
$$
\begin{cases}
y = 2x - 1 \\
x + y = 5 .
\end{cases}
$$
Substituer la première équation dans la seconde donne $x + 2x - 1 = 5$, c’est-à-dire $3x = 6$ et $x = 2$ ; donc $y = 2 \cdot 2 - 1 = 3$ et le point d’intersection est $(2, 3)$. Le système a une solution unique car les pentes $2$ et $-1$ sont différentes ; deux droites parallèles distinctes donnent un système **Incohérence**.

::grafico{f="2*x-1;5-x" uguale=1 xmin=-2 xmax=6 ymin=-2 ymax=6 punti="2,3,pieno,P" legenda="y = 2x - 1;x + y = 5" titolo="Les droites $y = 2x - 1$ et $x + y = 5$ se croisent à $P(2, 3)$"}
:::

:::teorema{#distanza-punto-retta titolo="Distance d’un point à une droite"}
La distance entre le point $P(x_0, y_0)$ et la droite $r$ de l’équation $ax + by + c = 0$ est
$$
d(P, r) = \frac{|a x_0 + b y_0 + c|}{\sqrt{a^2 + b^2}} .
$$
La droite doit être écrite en **forme générale** avant d’appliquer la formule. La distance point-droite est également utilisée avec les sections coniques, par exemple pour imposer qu’une droite soit tangente à un cercle : **Tangence** est équivalent à l’égalité entre la distance du centre à la droite et le rayon.
:::

:::esempio
Distance entre $P(2, 1)$ et la droite $3x - 4y + 1 = 0$ :
$$
d = \frac{|3 \cdot 2 - 4 \cdot 1 + 1|}{\sqrt{9 + 16}} = \frac{3}{5} .
$$

::grafico{f="(3*x+1)/4" uguale=1 xmin=-1 xmax=4 ymin=-1 ymax=3 punti="2,1,pieno,P;1.64,1.48,pieno,H" segmenti="2,1,1.64,1.48" titolo="La distance de $P(2, 1)$ par rapport à la droite $3x - 4y + 1 = 0$ est la longueur du segment $PH$, perpendiculaire à la droite"}
:::

## La parabole

:::definizione{#parabola titolo="Parabole d’équation y = ax² + bx + c"}
Le graphique de $y = ax^2 + bx + c$ avec $a \neq 0$ est une **Parabole** avec un axe vertical de symétrie. Le **sommet** a des coordonnées
$$
V\left( -\frac{b}{2a},\; c - \frac{b^2}{4a} \right) ,
$$
et l’ordonnée du sommet peut également être calculée en remplaçant l’abscisse $x_V = -\dfrac{b}{2a}$ dans l’équation ; l’axe de symétrie est la droite $x = x_V$. Le **concavité** dépend du signe de $a$ :

- si $a > 0$ la parabole s’ouvre vers le haut et le sommet est le point le plus bas ;
- si $a < 0$ la parabole s’ouvre vers le bas et le sommet est le point le plus élevé.

Les intersections avec l’axe $x$ sont les solutions de $ax^2 + bx + c = 0$ : deux points si $\Delta > 0$, un si $\Delta = 0$, aucun si $\Delta < 0$. L’intersection avec l’axe $y$ est le point $(0, c)$. Sommet, concavité et intersections suffisent pour dessiner la parabole.
:::

:::esempio
$y = x^2 - 2x - 3$ : l’abscisse du sommet est $x_V = -\dfrac{-2}{2 \cdot 1} = 1$ et l’ordonnée est $y_V = 1^2 - 2 \cdot 1 - 3 = -4$, donc le sommet est $V(1, -4)$ ; la parabole s’ouvre vers le haut puisque $a = 1 > 0$, les intersections avec l’axe $x$ sont $(-1, 0)$ et $(3, 0)$, celui avec l’axe $y$ est $(0, -3)$.

::grafico{f="x^2-2*x-3" xmin=-3 xmax=5 ymin=-5 ymax=6 punti="1,-4,pieno,V" titolo="$y = x^2 - 2x - 3$ avec sommet $V(1, -4)$"}
:::

::::teorema{#vertice-della-parabola titolo="Sommet de la parabole et forme canonique"}
Pour $a \neq 0$ l’identité
$$
ax^2 + bx + c = a\left( x + \frac{b}{2a} \right)^2 + c - \frac{b^2}{4a}
$$
Je ne peux pas. Par conséquent, si $a > 0$ la fonction $y = ax^2 + bx + c$ prend la valeur minimale $c - \dfrac{b^2}{4a}$ seulement au point $x = -\dfrac{b}{2a}$, et si $a < 0$ elle prend la valeur maximale à ce point ; le graphique est symétrique par rapport à la droite $x = -\dfrac{b}{2a}$.

:::dimostrazione
Nous calculons $a$ hors des termes en $x$ et complétons le carré :
$$
\begin{aligned}
ax^2 + bx + c &= a\left( x^2 + \frac{b}{a}x \right) + c \\[4pt]
&= a\left[ \left( x + \frac{b}{2a} \right)^2 - \frac{b^2}{4a^2} \right] + c \\[4pt]
&= a\left( x + \frac{b}{2a} \right)^2 + c - \frac{b^2}{4a} .
\end{aligned}
$$
Le carré $\left( x + \dfrac{b}{2a} \right)^2$ est supérieur ou égal à zéro et égal à zéro seulement pour $x = -\dfrac{b}{2a}$. Si $a > 0$ le premier terme est donc supérieur ou égal à zéro, donc $y \geq c - \dfrac{b^2}{4a}$, avec égalité seulement à $x = -\dfrac{b}{2a}$ ; si $a < 0$ le premier terme est inférieur ou égal à zéro et l’inégalité est inversée. Deux points à la même distance $h$ de $x_V = -\dfrac{b}{2a}$, à savoir $x_V + h$ et $x_V - h$, donnent le même carré $h^2$, donc ils ont la même coordonnée, et donc le graphique est symétrique par rapport à la droite $x = x_V$.
:::

Avec $V(x_V, y_V)$, l’identité est écrite $y = a(x - x_V)^2 + y_V$, et elle est utilisée lorsque le sommet est donné. Par exemple, la parabole avec le sommet $V(2, -1)$ et $a = 3$ est $y = 3(x - 2)^2 - 1 = 3x^2 - 12x + 11$.
::::

:::esempio{titolo="Parabole passant par trois points"}
La parabole $y = ax^2 + bx + c$ passant par $(0, 1)$, $(1, 0)$ et $(2, 3)$ a des coefficients qui satisfont aux trois conditions de passage ensemble :
$$
\begin{cases}
c = 1 \\
a + b + c = 0 \\
4a + 2b + c = 3 .
\end{cases}
$$
Substituer $c = 1$ donne $a + b = -1$ et $4a + 2b = 2$, c’est-à-dire $2a + b = 1$ ; soustraire le premier de la seconde donne $a = 2$, donc $b = -1 - 2 = -3$. La parabole est $y = 2x^2 - 3x + 1$. Trois points non collinéaires avec des abscisses différentes déterminent une seule parabole avec axe vertical.
:::

:::osservazione{#parabola-asse-orizzontale titolo="Parabole avec axe horizontal"}
L’équation $x = ay^2 + by + c$ avec $a \neq 0$ est obtenue à partir de la précédente en échangeant les rôles de $x$ et $y$, donc elle représente une parabole avec un axe de symétrie **horizontal** : le sommet a une coordonnée $y_V = -\dfrac{b}{2a}$, l’axe est la droite $y = y_V$, et la parabole s’ouvre à droite si $a > 0$ et à gauche si $a < 0$. Cette courbe n’est *pas* le graphique d’une fonction $y = f(x)$, car, pour $a > 0$, chaque abscisse supérieure à $x_V$ correspond à deux points de la courbe (pour $a < 0$, cela se produit à l’abscisse inférieure à $x_V$).

Pour $x = y^2 - 2y$, nous avons $y_V = 1$ et $x_V = 1 - 2 = -1$, donc $V(-1, 1)$ ; les intersections avec l’axe $y$ sont trouvées en réglant $x = 0$, c’est-à-dire $y^2 - 2y = 0$, et ils sont $(0, 0)$ et $(0, 2)$.

::grafico{curve="t^2-2*t,t,-1.6,3.6" uguale=1 xmin=-2 xmax=5 ymin=-2 ymax=4 punti="-1,1,pieno,V;0,0;0,2" segmenti="-2,1,5,1" titolo="Parabole $x = y^2 - 2y$ avec sommet $V(-1, 1)$ et axe horizontal $y = 1$, en tirets"}
:::

## Le cercle

:::definizione{#circonferenza titolo="Cercle"}
Le cercle avec centre $C(x_0, y_0)$ et rayon $r > 0$ est le **lieu des points** à la distance $r$ de $C$, c’est-à-dire l’ensemble de tous les points du plan dont la distance de $C$ est $r$ ; la formule de distance du passage au carré donne l’**équation type**
$$
(x - x_0)^2 + (y - y_0)^2 = r^2 .
$$
L’élargissement des carrés conduit à la **forme générale**
$$
x^2 + y^2 + ax + by + c = 0 ,
$$
avec $a = -2x_0$, $b = -2y_0$ et $c = x_0^2 + y_0^2 - r^2$. De la forme générale on récupère centre et rayon :
$$
C\left( -\frac{a}{2},\; -\frac{b}{2} \right),
\qquad
r = \sqrt{\frac{a^2}{4} + \frac{b^2}{4} - c} ,
$$
*à condition que* la quantité sous la racine est positive. Un cercle en forme générale est reconnu par deux caractéristiques : $x^2$ et $y^2$ ont le même coefficient et le terme $xy$ n’apparaît pas.
:::

:::definizione{#completamento-dei-quadrati titolo="Mise sous forme canonique"}
Pour chaque $a \in \mathbb{R}$,
$$
x^2 + ax = \left( x + \frac{a}{2} \right)^2 - \frac{a^2}{4} .
$$
**Mise sous forme canonique** réécrit une équation du second degré sous forme standard sans formules pour mémoriser : on regroupe les termes en $x$ et ceux en $y$, complète chaque groupe et déplace la constante vers la droite. C’est la procédure par laquelle on trouve le centre et le rayon d’un cercle et par laquelle on réduit tout conique à sa forme standard.
:::

:::esempio
$x^2 + y^2 - 2x - 4y + 1 = 0$. Remplir les carrés : $x^2 - 2x = (x - 1)^2 - 1$ et $y^2 - 4y = (y - 2)^2 - 4$, donc l’équation devient
$$
(x - 1)^2 + (y - 2)^2 = 4 :
$$
un **cercle** avec centre $C(1, 2)$ et rayon $r = 2$. Pour le dessiner, on marque le centre et les quatre points à la distance $2$ de lui le long des directions des axes : $(3, 2)$, $(-1, 2)$, $(1, 4)$ et $(1, 0)$.

::grafico{curve="1+2*cos(t),2+2*sin(t),0,6.29" uguale=1 xmin=-2 xmax=4.5 ymin=-1 ymax=5 punti="1,2,pieno,C;3,2;-1,2;1,4;1,0" segmenti="1,2,3,2" etichette="1.8,2.2,r = 2" titolo="$(x - 1)^2 + (y - 2)^2 = 4$ : centre $C(1, 2)$, rayon $2$ et les quatre points le long des directions des axes"}
:::

:::attenzione
Toutes les équations de la forme $x^2 + y^2 + ax + by + c = 0$ ne représentent *pas* un cercle. Dans $x^2 + y^2 - 2x + 6 = 0$ le carré donne $(x - 1)^2 + y^2 = -5$, et une somme de carrés ne peut pas être négative, donc **Sans objet** satisfait l’équation.
:::

:::osservazione{#retta-e-circonferenza titolo="Position d’une droite par rapport à un cercle"}
Soit $d$ la distance entre le centre et la droite et $r$ le rayon. La droite est
- **Secant** si $d < r$, avec deux points en commun ;
- **tangente** si $d = r$, avec un seul point en commun ;
- **externe** si $d > r$, sans points en commun.

Les trois mêmes cas sont reconnus à partir du discriminant de l’équation du second degré obtenue en substituant l’équation de la droite à celle du cercle : $\Delta > 0$, $\Delta = 0$, $\Delta < 0$. La comparaison des points $d$ et $r$ ne donne que la position, tandis que la substitution donne également les coordonnées des points communs. Par exemple, le remplacement de $y = x + 1$ par $x^2 + y^2 = 13$ donne $2x^2 + 2x - 12 = 0$, c’est-à-dire $x^2 + x - 6 = 0$, avec les solutions $x = 2$ et $x = -3$, de sorte que la droite est sécante aux points $(2, 3)$ et $(-3, -2)$.
:::

:::esempio{titolo="Tangentes de direction donnée"}
Les droites avec pente $2$ tangente au cercle $x^2 + y^2 = 5$, avec centre $O(0, 0)$ et rayon $\sqrt{5}$, ont l’équation $y = 2x + q$, c’est-à-dire $2x - y + q = 0$. La droite est tangente si et seulement si la distance du centre à la droite est égale au rayon, donc
$$
\frac{|q|}{\sqrt{2^2 + 1^2}} = \sqrt{5}
\quad\Longrightarrow\quad
|q| = 5 ,
$$
d’où les droites tangente sont $y = 2x + 5$ et $y = 2x - 5$. Substituer $y = 2x + 5$ à l’équation du cercle donne $5x^2 + 20x + 20 = 0$, c’est-à-dire $(x + 2)^2 = 0$, et le point de tangence est $(-2, 1)$ ; de la même manière, l’autre droite tangente touche le cercle à $(2, -1)$.

::grafico{curve="sqrt(5)*cos(t),sqrt(5)*sin(t),0,6.29" f="2*x+5;2*x-5" legenda="y = 2x + 5;y = 2x - 5;x^2 + y^2 = 5" uguale=1 xmin=-5 xmax=5 ymin=-4 ymax=4 punti="0,0,pieno,O;-2,1,pieno,T₁;2,-1,pieno,T₂" segmenti="0,0,-2,1;0,0,2,-1" titolo="Les droites tangente $y = 2x + 5$ et $y = 2x - 5$ au cercle $x^2 + y^2 = 5$ : les rayons $OT_1$ et $OT_2$ sont perpendiculaires aux droites tangente"}
:::

## L’ellipse

:::definizione{#ellisse titolo="Équation réduite d’une ellipse"}
L’ellipse en forme standard, avec centre à l’origine et axes de symétrie sur les axes de coordonnées, a équation
$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1, \qquad a, b > 0 .
$$
Les nombres $a$ et $b$ sont les **semi-axes** : l’ellipse relie l’axe $x$ à l’axe **verticilles** $(\pm a, 0)$ et l’axe $y$ aux sommets $(0, \pm b)$, et l’ensemble du graphique se trouve dans le rectangle $-a \leq x \leq a$, $-b \leq y \leq b$. L’ellipse est le lieu de points pour lesquels la somme des distances de deux points fixes, le **les domaines**, est constante ; cette affirmation est supposée. Les foyers se trouvent sur l’axe de la semi-axe principale :

- si $a > b$ les foyers sont $(\pm c, 0)$ avec $c^2 = a^2 - b^2$ ;
- si $b > a$ les foyers sont $(0, \pm c)$ avec $c^2 = b^2 - a^2$.

Pour dessiner l’ellipse, on marque les quatre sommets et on les joint avec une courbe ovale symétrique par rapport aux deux axes.
:::

:::esempio
$\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1$ : les demi-axes sont $a = 3$ et $b = 2$, les sommets sont $(\pm 3, 0)$ et $(0, \pm 2)$. Comme $a > b$, les foyers se trouvent sur l’axe $x$ : de $c^2 = 9 - 4 = 5$ il s’ensuit qu’ils sont $(\pm\sqrt{5}, 0)$.

::grafico{curve="3*cos(t),2*sin(t),0,6.29" uguale=1 xmin=-4 xmax=4 ymin=-3 ymax=3 punti="3,0;-3,0;0,2;0,-2;2.236,0,vuoto,F₁;-2.236,0,vuoto,F₂" titolo="Ellipse $\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1$ : sommets $(\pm 3, 0)$ et $(0, \pm 2)$, foyers $F_1$ et $F_2$ à $(\pm\sqrt{5}, 0)$"}
:::

:::attenzione
Les demi-axes sont lus uniquement à partir de la forme avec côté droit égal à $1$. L’équation $4x^2 + 9y^2 = 36$ n’a *pas* de demi-axes $2$ le long de $x$ et $3$ le long de $y$ : le point $(2, 0)$ donne $4 \cdot 4 = 16 \neq 36$, donc il n’appartient pas à la courbe. La division par $36$ donne $\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1$, donc les semi-axes sont $3$ le long de $x$ et $2$ le long de $y$, et en effet le point $(3, 0)$ donne $4 \cdot 9 = 36$.
:::

## L’hyperbole

:::definizione{#iperbole titolo="Équation réduite d’une hyperbole"}
L’hyperbole sous forme standard avec les foyers sur l’axe $x$ a une équation
$$
\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1, \qquad a, b > 0 .
$$
Il se croise l’axe $x$ aux sommets $(\pm a, 0)$ et ne se croise pas l’axe $y$ : le graphique est composé de **deux branches**, l’un à droite de $x = a$ et l’autre à gauche de $x = -a$. Les foyers sont $(\pm c, 0)$ avec $c^2 = a^2 + b^2$, et l’hyperbole est le lieu géométrique des points pour lesquels la **différence** des distances des foyers est constante en valeur absolue ; cette proposition est supposée. Les deux branches se rapprochent arbitrairement du **asymptotes**
$$
y = \frac{b}{a}\,x, \qquad y = -\frac{b}{a}\,x .
$$
L’équation $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = -1$ représente une hyperbole avec des foyers sur l’axe $y$, des sommets $(0, \pm b)$ et les mêmes asymptotes. Pour dessiner une hyperbole, on trace le rectangle avec les côtés $x = \pm a$ et $y = \pm b$, prolonge ses diagonales, qui sont les asymptotes, et dessine les branches à partir des sommets, les rapprochant des asymptotes.
:::

:::esempio
$\dfrac{x^2}{4} - \dfrac{y^2}{9} = 1$ : les sommets sont $(\pm 2, 0)$, à partir de $c^2 = 4 + 9 = 13$ les foyers sont $(\pm\sqrt{13}, 0)$, les asymptotes sont $y = \pm\dfrac{3}{2}x$. Les branches passent par les sommets et s’approchent des asymptotes au fur et à mesure qu’ils s’éloignent de l’origine.

::grafico{curve="2/cos(t),3*tan(t),0,6.2832" uguale=1 xmin=-6.5 xmax=6.5 ymin=-6 ymax=6 segmenti="-4,-6,4,6;-4,6,4,-6;2,-3,2,3;-2,-3,-2,3;-2,3,2,3;-2,-3,2,-3" punti="2,0;-2,0;3.606,0,vuoto,F₁;-3.606,0,vuoto,F₂" titolo="Hyperbole $\dfrac{x^2}{4} - \dfrac{y^2}{9} = 1$ : sommets $(\pm 2, 0)$, foyers $(\pm\sqrt{13}, 0)$ ; les branches s’approchent des asymptotes $y = \pm\dfrac{3}{2}x$, diagonales du rectangle avec les côtés $x = \pm 2$ et $y = \pm 3$"}
:::

:::osservazione{#iperbole-equilatera titolo="Hyperbole équilatère et asymptotes"}
Si $a = b$ les asymptotes $y = \pm x$ sont perpendiculaires et l’hyperbole est appelé **rectangulaire**. Rotation par $45°$, de sorte que les asymptotes deviennent les axes de coordonnées, il a équation
$$
xy = k, \qquad k \neq 0 ,
$$
c’est-à-dire, $y = \dfrac{k}{x}$ ; ce fait est supposé. Pour $k > 0$, les branches se trouvent dans les premier et troisième quadrants, pour $k < 0$ dans les deuxième et quatrième quadrants. Les sommets sont situés sur le bisecteur des quadrants qui contiennent les branches : pour $xy = 4$, ils sont $(2, 2)$ et $(-2, -2)$, parce que $x = y$ et $x^2 = 4$. Cette équation contient le terme $xy$, donc elle n’est pas de la forme $A x^2 + C y^2 + D x + E y + F = 0$ utilisée pour reconnaître les coniques ; la fonction $y = \dfrac{k}{x}$ apparaît souvent dans l’analyse mathématique 1 comme un exemple d’une fonction avec l’asymptote vertical $x = 0$ et l’asymptote horizontal $y = 0$.

::grafico{f="4/x" legenda="xy = 4" uguale=1 xmin=-6 xmax=6 ymin=-6 ymax=6 punti="2,2,pieno;-2,-2,pieno" segmenti="-6,-6,6,6" etichette="2.3,1.6,(2, 2);-4.6,-2.4,(−2, −2)" titolo="Hyperbole rectangulaire $xy = 4$ : les asymptotes sont les axes de coordonnées et les sommets $(2, 2)$ et $(-2, -2)$ sont situés sur le bisecteur $y = x$, pointillé"}
:::

## Reconnaître une conique

:::teorema{#riconoscere-una-conica titolo="Reconnaître une conique à partir de son équation"}
équation du second degré en $x$ et $y$ sans le terme $xy$,
$$
A x^2 + C y^2 + D x + E y + F = 0 ,
$$
représente un conique avec des axes parallèles aux axes de coordonnées. Le type est lu à partir des coefficients $A$ et $C$ des termes quadratiques :

- Un *seul* des $A$ et $C$ n’est pas zéro, et l’autre variable apparaît au premier degré : parabole ;
- $A = C \neq 0$ : cercle ;
- $A$ et $C$ ont le même signe mais des valeurs différentes : ellipse ;
- $A$ et $C$ présentent des signes opposés : hyperbole.

Après avoir complété les carrés, l’équation peut s’avérer être un **cas dégénéré**, ce qui n’est pas une des quatre courbes.

- Une somme de carrés égale à zéro est satisfaite par un seul point ; par exemple $(x - 1)^2 + y^2 = 0$ ne tient qu’à $(1, 0)$.
- Une somme de carrés égale à un nombre négatif n’est satisfaite en aucun point.
- Une différence de carrés égale à zéro représente une paire de droites.

Pour cette raison, le type lu à partir des coefficients est confirmé après la réduction.
:::

:::esempio{titolo="Un cas dégénéré constitué de deux droites"}
Dans $x^2 - 4y^2 - 2x + 1 = 0$, les coefficients quadratiques $1$ et $-4$ présentent des signes opposés, de sorte qu’on attend une hyperbole. La réalisation du carré donne $(x - 1)^2 - 4y^2 = 0$, avec le côté droit zéro, et la différence des facteurs de carrés :
$$
(x - 1 - 2y)(x - 1 + 2y) = 0 .
$$
Un produit est zéro si et seulement si au moins un facteur est zéro, de sorte que l’équation représente la paire de droites $y = \dfrac{x - 1}{2}$ et $y = -\dfrac{x - 1}{2}$, qui se rencontrent à $(1, 0)$. Ce sont les asymptotes que l’hyperboles $(x - 1)^2 - 4y^2 = k$ avec $k \neq 0$ aurait.

::grafico{f="(x-1)/2;-(x-1)/2" uguale=1 xmin=-4 xmax=6 ymin=-3 ymax=3 punti="1,0,pieno" legenda="y = \dfrac{x - 1}{2};y = -\dfrac{x - 1}{2}" titolo="L’équation $x^2 - 4y^2 - 2x + 1 = 0$ représente les deux droites $y = \pm\dfrac{x - 1}{2}$, qui se rencontrent à $(1, 0)$"}
:::

:::teorema{#ridurre-e-disegnare titolo="Méthode de réduction et de tracé"}
Pour dessiner la conique de l’équation $A x^2 + C y^2 + D x + E y + F = 0$ :

1. d’ajouter $A$ aux termes en $x$ et $C$ aux termes en $y$ ;
2. compléter le carré dans chaque groupe ;
3. déplacer la constante vers la droite et la diviser par elle, en obtenant la **forme type** centré sur un point $(x_0, y_0)$ ;
4. marquez le centre et les sommets, et pour l’hyperbole les asymptotes, translaté au centre.

La forme standard est celui des sections précédentes avec $x - x_0$ et $y - y_0$ en remplacement de $x$ et $y$ : le conique est le standard **translaté**, c’est-à-dire décalé par $x_0$ horizontalement et par $y_0$ verticalement.
:::

:::esempio
$9x^2 + 4y^2 - 18x - 16y - 11 = 0$. Les coefficients des carrés sont $9$ et $4$, du même signe et différents, donc l’équation représente une **ellipse**. Facteurs d’émission et de réalisation :
$$
\begin{aligned}
9(x^2 - 2x) + 4(y^2 - 4y) - 11 &= 0 \\[4pt]
9(x - 1)^2 - 9 + 4(y - 2)^2 - 16 - 11 &= 0 \\[4pt]
9(x - 1)^2 + 4(y - 2)^2 &= 36 ,
\end{aligned}
$$
et divisé par $36$ :
$$
\frac{(x - 1)^2}{4} + \frac{(y - 2)^2}{9} = 1 .
$$
C’est une ellipse avec centre $(1, 2)$ et semi-axes $2$ le long de $x$ et $3$ le long de $y$ : les sommets sont $(3, 2)$, $(-1, 2)$, $(1, 5)$ et $(1, -1)$. Puisque la semi-axe principale est **vertical**, à partir de $c^2 = 9 - 4 = 5$, les foyers sont $(1, 2 \pm \sqrt{5})$.

::grafico{curve="1+2*cos(t),2+3*sin(t),0,6.29" uguale=1 xmin=-2.6 xmax=4.6 ymin=-1.5 ymax=5.5 segmenti="1,-1.5,1,5.5;-2.6,2,4.6,2" punti="1,2,pieno,C;3,2;-1,2;1,5;1,-1;1,4.236,vuoto,F₁;1,-0.236,vuoto,F₂" titolo="Ellipse $\dfrac{(x - 1)^2}{4} + \dfrac{(y - 2)^2}{9} = 1$ avec centre $C(1, 2)$ : les foyers se trouvent sur l’axe vertical $x = 1$"}
:::
