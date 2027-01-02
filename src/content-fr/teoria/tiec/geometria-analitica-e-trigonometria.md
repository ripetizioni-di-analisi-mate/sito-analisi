---
titolo: "Géométrie analytique et bases de trigonométrie"
sommario: "Calculer des distances et déterminer les milieux de segments dans le plan cartésien. Écrire et comparer les équations des droites, des cercles et des paraboles. Utiliser le sinus, le cosinus et la tangente sur le cercle trigonométrique et dans les triangles rectangles."
---

## Le plan cartésien

:::definizione{#piano-cartesiano titolo="Plan cartésien et coordonnées"}
Un **Avion cartésien** a deux axes perpendiculaires dirigés, un axe horizontal $x$ et un axe vertical $y$, qui se rencontrent à l’origine $O$ et utilisent la même unité de longueur. Chaque point $P$ dans le plan correspond à une paire de nombres $(x;y)$ ordonnée, ses **coordonnées**. La coordonnée horizontale $x$ donne la position de la projection de $P$ sur l’axe $x$, et la coordonnée verticale $y$ donne la position de sa projection sur l’axe $y$. Les axes divisent le plan en quatre quadrants, numérotés dans le sens antihoraire, en commençant par le haut à droite. Le point $(-3;2)$ se trouve dans le second quadrant parce que sa coordonnée horizontale est négative et sa coordination verticale positive. Les points de l’axe $x$ ont une coordonnée verticale $0$, et les points de l’axe $y$ ont une coordonnée horizontale $0$.
:::

:::teorema{#distanza-due-punti titolo="Distance entre deux points"}
La distance entre les points $A(x_A;y_A)$ et $B(x_B;y_B)$ est
$$
\overline{AB} = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2} .
$$
La formule est issue du théorème pythagore. Le segment $AB$ est l’hypoténuse d’un triangle droit dont les côtés de l’angle droit sont parallèles aux axes et ont des longueurs $|x_B - x_A|$ et $|y_B - y_A|$. Pour $A(1;1)$ et $B(4;5)$, les côtés de l’angle droit ont des longueurs $3$ et $4$, donc
$$
\overline{AB} = \sqrt{3^2 + 4^2} = \sqrt{25} = 5 .
$$
L’ordre des deux points n’a pas d’importance parce que les différences sont carrées.

::grafico{punti="1,1,pieno,A;4,5,pieno,B" linee="1,1 4,5" segmenti="1,1,4,1;4,1,4,5" etichette="2.5,0.55,3;4.35,3,4" xmin=-1 xmax=6 ymin=-1 ymax=6 uguale=1 titolo="La distance entre $A(1;1)$ et $B(4;5)$ est la longueur de l’hypoténuse d’un triangle droit avec les côtés de l’angle droit $3$ et $4$, donc il est égal à $5$"}

:::

:::teorema{#punto-medio titolo="Milieu d’un segment"}
Les coordonnées du point médian $M$ du segment avec les paramètres $A(x_A;y_A)$ et $B(x_B;y_B)$ sont les moyennes des coordonnées correspondantes du point final :
$$
M\left( \frac{x_A + x_B}{2} ; \frac{y_A + y_B}{2} \right) .
$$
Le point à mi-chemin entre deux chiffres sur la droite graduée est leur moyenne. Le même principe s’applique séparément sur chaque axe. Pour $A(-2;3)$ et $B(6;-1)$, nous obtenons $M\left( \dfrac{-2 + 6}{2} ; \dfrac{3 - 1}{2} \right) = (2;1)$. La formula fonctionne aussi en sens inverse. Étant donné $A$ et $M$, l’autre paramètre est $B(2x_M - x_A;\, 2y_M - y_A)$.
:::

## Droites

:::definizione{#retta-esplicita titolo="Équation réduite d’une droite"}
Chaque droite qui n’est pas parallèle à l’axe $y$ a une équation de la forme
$$
y = mx + q ,
$$
appelé **équation réduite**. Le nombre $q$ est l’**ordonnée à l’origine**, la coordonnée verticale du point où la droite traverse l’axe $y$, car à $x = 0$, nous avons $y = q$. La droite $y = 2x - 1$ traverse l’axe $y$ à $(0;-1)$. Les droites parallèles aux axes ont des équations plus simples. L’équation $y = k$ décrit la droite horizontale de points avec la coordonnée verticale $k$, et $x = k$ décrit la droite verticale de points avec la coordonnée horizontale $k$.
:::

:::definizione{#coefficiente-angolare titolo="Pente"}
Le nombre $m$ sous forme d’intercepte de pente est la **pente**. Il mesure la pente de la droite en donnant le changement de $y$ lorsque $x$ augmente de $1$. Deux points distincts $(x_1;y_1)$ et $(x_2;y_2)$ sur la droite, avec $x_1 \neq x_2$,
$$
m = \frac{y_2 - y_1}{x_2 - x_1} .
$$
La droite $y = 2x - 1$ contient les points $(1;1)$ et $(3;5)$, et en effet $m = \dfrac{5 - 1}{3 - 1} = 2$.

- Si $m > 0$, la droite s’élève de gauche à droite.
- Si $m < 0$, la droite tombe de gauche à droite.
- Si $m = 0$, la droite est horizontale.

::grafico{f="2*x-1" punti="1,1,pieno;3,5,pieno" segmenti="1,1,3,1;3,1,3,5" etichette="2,0.5,Δx = 2;3.9,3,Δy = 4" xmin=-2 xmax=5 ymin=-3 ymax=7 titolo="Sur la droite $y = 2x - 1$, lorsque $x$ augmente de $2$, $y$ augmente de $4$, donc la pente est $m = \dfrac{4}{2} = 2$"}

:::

:::definizione{#retta-implicita titolo="Équation cartésienne d’une droite"}
Chaque droite a une équation de la forme
$$
ax + by + c = 0 ,
$$
avec $a$ et $b$ pas les deux zéro, appelé l’**équation cartésienne**. Cette forme comprend des droites verticales, qui se produisent lorsque $b = 0$. Si $b \neq 0$, la résolution pour $y$ donne la forme d’intercepte-pente, donc la pente est $m = -\dfrac{a}{b}$. La droite $3x - 6y + 12 = 0$ peut être écrite sous la forme de $y = \dfrac{1}{2}x + 2$, et en effet $-\dfrac{a}{b} = -\dfrac{3}{-6} = \dfrac{1}{2}$.
:::

:::teorema{#retta-per-due-punti titolo="Droite passant par deux points"}
Exactement une droite passe par deux points distincts. Si $A(x_A;y_A)$ et $B(x_B;y_B)$ ont des coordonnées horizontales différentes, calculez d’abord la pente $m = \dfrac{y_B - y_A}{x_B - x_A}$ et écrivez ensuite l’équation de la droite à travers $A$ avec cette pente :
$$
y - y_A = m\,(x - x_A) .
$$
L’équation $y - y_A = m(x - x_A)$ décrit la droite de pente $m$ à $A$ car c’est une équation du premier degré et les coordonnées de $A$ la satisfont. Pour $A(2;1)$ et $B(4;7)$, nous avons $m = \dfrac{7 - 1}{4 - 2} = 3$, donc $y - 1 = 3(x - 2)$, ou $y = 3x - 5$. Comme un contrôle, le remplacement de $x = 4$ donne $y = 7$, la coordonnée verticale de $B$.
:::

:::osservazione{#appartenenza-retta titolo="Vérifier qu’un point appartient à une droite"}
Un point se trouve sur une droite si et seulement si ses coordonnées satisfont à l’équation de la droite. Le point $P(2;1)$ se trouve sur la droite $3x - y - 5 = 0$ parce que $3 \cdot 2 - 1 - 5 = 0$. Le point $Q(1;1)$ ne tient pas à $3 \cdot 1 - 1 - 5 = -3 \neq 0$. Sur un quiz, ce contrôle ne prend que quelques secondes et exclut les équations dont les droites ne passent pas par un point donné.
:::

## Droites parallèles, droites perpendiculaires et intersections

:::teorema{#rette-parallele-perpendicolari titolo="Droites parallèles et perpendiculaires"}
Soient $y = m_1 x + q_1$ et $y = m_2 x + q_2$ soient deux droites non verticales.

- Les droites sont **parallèles** si et seulement si $m_1 = m_2$.
- Les droites sont **perpendiculaires** si et seulement si $m_1 \cdot m_2 = -1$, ou équivalent, $m_2 = -\dfrac{1}{m_1}$.

Les droites parallèles ont la même pente. Pour voir la condition de perpendiculaire, utilisez un triangle droit qui représente un changement horizontal de $1$ et un changement vertical de $m_1$. Faites pivoter le mouvement dans le sens antihoraire à travers un angle droit. Le changement horizontal devient $-m_1$ et le changement vertical devient $1$, donc la pente devient $-\dfrac{1}{m_1}$. Les droites $y = 2x + 1$ et $y = 2x - 3$ sont parallèles, tandis que $y = -\dfrac{1}{2}x + 1$ est perpendiculaire aux deux parce que $2 \cdot \left( -\dfrac{1}{2} \right) = -1$.

::grafico{f="2*x+1;2*x-3;-0.5*x+1" legenda="y = 2x + 1;y = 2x - 3;y = -\dfrac{1}{2}x + 1" xmin=-4 xmax=5 ymin=-4 ymax=5 uguale=1 titolo="Les droites $y = 2x + 1$ et $y = 2x - 3$ sont parallèles, et la droite $y = -\dfrac{1}{2}x + 1$ est perpendiculaire aux deux droites."}

:::

:::esempio{titolo="Droites parallèles et perpendiculaires passant par un point donné"}
La droite parallèle à $y = 3x + 2$ à $P(1;-1)$ a la pente $3$, de sorte que son équation est $y + 1 = 3(x - 1)$ ou $y = 3x - 4$. La droite perpendiculaire à $y = 3x + 2$ passant par le même point a la pente $-\dfrac{1}{3}$, de sorte que son équation est
$$
y + 1 = -\frac{1}{3}(x - 1)
\iff
y = -\frac{1}{3}x - \frac{2}{3} .
$$
:::

:::teorema{#intersezione-rette titolo="Intersection de deux droites"}
Les coordonnées d’un point commun à deux droites satisfont aux deux équations. Nous les trouvons donc en résolvant le système constitué de ces deux équations. Pour les droites $y = 2x + 1$ et $x + y = 7$, nous obtenons
$$
\begin{cases}
y = 2x + 1 \\
x + y = 7
\end{cases}
\iff
\begin{cases}
y = 2x + 1 \\
x + 2x + 1 = 7
\end{cases}
\iff
\begin{cases}
x = 2 \\
y = 5
\end{cases}
$$
donc les droites se rencontrent à $(2;5)$. Si les droites sont parallèles et distinctes, le système n’a pas de solution. S’ils coïncident, ils en ont infiniment beaucoup. Pour les méthodes de résolution des systèmes, voir le chapitre sur les équations, les inégalités et les systèmes.
:::

:::esempio{titolo="Seuil de rentabilité entre recettes et coûts"}
Une entreprise vend un produit pour $15$ euros par unité. Ses coûts sont de $200$ euros en coûts fixes plus $10$ euros pour chaque unité produite. Pour les unités $q$, les revenus sont $R = 15q$ et les coûts sont $C = 10q + 200$. Ce sont deux droites sur un graphique avec $q$ sur l’axe horizontal et en euros sur l’axe vertical. Le **seuil de rentabilité** est leur intersection. Le calcul de $15q = 10q + 200$ donne $q = 40$, où les revenus et les coûts sont à la fois $600$ euros. Pour $q > 40$, la droite de revenus est au-dessus de la droite de coût, donc la société gagne un bénéfice.

::grafico{f="15*x+0*sqrt(x);10*x+200+0*sqrt(x)" punti="40,600,pieno" segmenti="40,0,40,600" nomi="q,€" legenda="R = 15q;C = 10q + 200" xmin=-10 xmax=90 ymin=-100 ymax=900 titolo="Les droites de revenus et de coûts se croisent au point de rentabilité $(40;600)$"}

:::

## Cercles

:::definizione{#equazione-circonferenza titolo="Équation d’un cercle"}
Le **cercle** avec centre $C(\alpha;\beta)$ et rayon $r > 0$ est l’ensemble des points dans le plan à la distance $r$ de $C$. Par la formule de distance, un point $(x;y)$ se trouve sur le cercle si et seulement si
$$
(x - \alpha)^2 + (y - \beta)^2 = r^2 .
$$
L’élargissement des carrés donne la forme
$$
x^2 + y^2 + ax + by + c = 0 ,
\qquad
a = -2\alpha, \quad b = -2\beta, \quad c = \alpha^2 + \beta^2 - r^2 .
$$
Le cercle avec centre $(2;1)$ et rayon $3$ a l’équation $(x - 2)^2 + (y - 1)^2 = 9$ ou $x^2 + y^2 - 4x - 2y - 4 = 0$. Le cercle centré à l’origine avec le rayon $r$ a l’équation $x^2 + y^2 = r^2$.
:::

:::teorema{#centro-raggio titolo="Déterminer le centre et le rayon à partir de l’équation"}
Compte tenu de l’équation $x^2 + y^2 + ax + by + c = 0$, le centre et le rayon sont
$$
C\left( -\frac{a}{2} ; -\frac{b}{2} \right),
\qquad
r = \sqrt{\frac{a^2}{4} + \frac{b^2}{4} - c} ,
$$
à condition que l’expression sous la racine carrée soit positive. Ces formules suivent en résolvant les relations entre $a$, $b$, $c$ et $\alpha$, $\beta$, $r$ en sens inverse. Pour $x^2 + y^2 - 4x - 2y - 4 = 0$, nous avons $a = -4$ et $b = -2$, donc le centre est $(2;1)$ et le rayon est $\sqrt{4 + 1 + 4} = 3$. Puisque le terme constant est $-4$, nous *additionner* $4$ sous la racine carrée.

::grafico{curve="2+3*cos(t),1+3*sin(t),0,6.29" punti="2,1,pieno,C" segmenti="2,1,5,1" etichette="3.5,1.35,r = 3" legenda="0" xmin=-3 xmax=7 ymin=-3 ymax=5 uguale=1 titolo="Le cercle $x^2 + y^2 - 4x - 2y - 4 = 0$ a le centre $C(2;1)$ et le rayon $3$"}

:::

:::attenzione
Une équation de la forme $x^2 + y^2 + ax + by + c = 0$ ne représente un cercle que si $\dfrac{a^2}{4} + \dfrac{b^2}{4} - c > 0$. L’équation $x^2 + y^2 - 2x + 4y + 10 = 0$ donne $1 + 4 - 10 = -5 < 0$, donc aucun point dans le plan ne le satisfait. De plus, les coefficients de $x^2$ et de $y^2$ doivent être égaux. L’équation $x^2 + 2y^2 = 4$ ne représente donc pas un cercle.
:::

:::osservazione{#appartenenza-circonferenza titolo="Position d’un point par rapport à un cercle"}
Un point $P$ se trouve sur le cercle si ses coordonnées satisfont à l’équation. Si elles ne le font pas, comparez la distance de $P$ au centre avec le rayon. Le point est **à l’intérieur** si la distance est inférieure à $r$ et **extérieur** si elle est plus grande. Pour une équation de la forme $x^2 + y^2 + ax + by + c = 0$, remplacer les coordonnées par le côté gauche. Le résultat est négatif pour les points à l’intérieur du cercle et positif pour les points à l’extérieur. Pour $x^2 + y^2 - 4x - 2y - 4 = 0$, le point $(5;1)$ donne $25 + 1 - 20 - 2 - 4 = 0$ et se trouve sur le cercle. Le point $(4;3)$ donne $16 + 9 - 16 - 6 - 4 = -1 < 0$ et est à l’intérieur.
:::

:::teorema{#retta-circonferenza titolo="Position d’une droite par rapport à un cercle"}
Soit $d$ soit la distance entre le centre et la droite et $r$ le rayon.

- Si $d < r$, la droite est un **sécante** et correspond au cercle en deux points.
- Si $d = r$, la droite est une **tangente** et a exactement un point en commun avec le cercle.
- Si $d > r$, la droite est **à l’extérieur du cercle** et n’a pas de points en commun avec elle.

La distance entre le point $(x_0;y_0)$ et la droite $ax + by + c = 0$ est de $d = \dfrac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}$. Pour le cercle $x^2 + y^2 = 25$ et la droite $3x + 4y - 25 = 0$, nous avons $d = \dfrac{|-25|}{\sqrt{9 + 16}} = 5 = r$, donc la droite est tangente. Alternativement, remplacer l’expression de $y$ par la droite dans l’équation du cercle. L’équation du second degré résultante a deux solutions, une solution ou aucune solution, selon que la droite est un sécant, un tangent ou en dehors du cercle.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" f="1+0*x;2+0*x;3+0*x" legenda="y = 1;y = 2;y = 3" punti="0,0,pieno,O" xmin=-4 xmax=4 ymin=-3 ymax=4 uguale=1 titolo="Pour le cercle $x^2 + y^2 = 4$, la droite $y = 1$ est un sécant, $y = 2$ est un tangent, et $y = 3$ se trouve à l’extérieur du cercle"}

:::

:::esempio{titolo="Intersections d’une droite et d’un cercle"}
Pour trouver les points communs du cercle $x^2 + y^2 = 4$ et de la droite $y = x + 2$, remplacer $y$ dans la première équation :
$$
x^2 + (x + 2)^2 = 4
\iff
2x^2 + 4x = 0
\iff
2x\,(x + 2) = 0 .
$$
Les solutions sont $x = 0$ et $x = -2$, donc la droite est un sécant et les points communs sont $(0;2)$ et $(-2;0)$.
:::

## Paraboles

:::definizione{#parabola titolo="Parabole à axe vertical"}
Le graphique de $y = ax^2 + bx + c$, avec $a \neq 0$, est une **parabole** dont l’axe est parallèle à l’axe $y$. Le signe de $a$ détermine son **concavité**.

- Si $a > 0$, la parabole s’ouvre vers le haut et son sommet est son point le plus bas.
- Si $a < 0$, la parabole s’ouvre vers le bas et son sommet est son point le plus élevé.

Le $|a|$ plus grand est, le plus étroit la parabole. Le terme constant $c$ est la coordonnée verticale où la parabole traverse l’axe $y$ parce qu’à $x = 0$, nous avons $y = c$.
:::

:::teorema{#vertice-parabola titolo="Sommet et axe d’une parabole"}
La parabole $y = ax^2 + bx + c$ a la droite $x = -\dfrac{b}{2a}$ comme axe de symétrie. Le sommet est le point de cet axe qui se trouve sur la parabole :
$$
V\left( -\frac{b}{2a} ; -\frac{\Delta}{4a} \right),
\qquad
\Delta = b^2 - 4ac .
$$
Lorsque la parabole traverse l’axe $x$ en deux points, son axe de symétrie se trouve à mi-chemin entre eux, et la moyenne des solutions de $ax^2 + bx + c = 0$ est de $\dfrac{x_1 + x_2}{2} = -\dfrac{b}{2a}$. On peut aussi trouver la coordonnée verticale du sommet en remplaçant sa coordonnée horizontale dans l’équation. Pour $y = x^2 - 4x + 3$, l’axe est $x = 2$ et le sommet est $(2;-1)$ parce que $4 - 8 + 3 = -1$.
:::

:::teorema{#intersezioni-parabola titolo="Intersections d’une parabole avec les axes"}
La parabole $y = ax^2 + bx + c$ traverse l’axe $y$ à $(0;c)$. Aux points où il rencontre l’axe $x$, la coordonnée verticale est $0$, de sorte que les coordonnées horizontales sont les solutions de $ax^2 + bx + c = 0$.

- Si $\Delta > 0$, la parabole traverse l’axe $x$ en deux points.
- Si $\Delta = 0$, la parabole est tangente à l’axe $x$ à son sommet.
- Si $\Delta < 0$, la parabole ne correspond pas à l’axe $x$.

Pour $y = x^2 - 4x + 3$, nous avons $\Delta = 16 - 12 = 4 > 0$, et les solutions de $x^2 - 4x + 3 = 0$ sont $1$ et $3$. La parabole passe donc par $(1;0)$, $(3;0)$ et $(0;3)$. On peut aussi utiliser ce graphique pour étudier le signe du trinôme quadratique dans une inégalité quadratique, comme on l’a vu dans le chapitre sur les équations, les inégalités et les systèmes.

::grafico{f="x^2-4*x+3" punti="2,-1,pieno,V;1,0,pieno;3,0,pieno;0,3,pieno" segmenti="2,-2,2,6" legenda="y = x^2 - 4x + 3" xmin=-2 xmax=6 ymin=-2 ymax=6 uguale=1 titolo="La parabole $y = x^2 - 4x + 3$ a un sommet $V(2;-1)$, un axe $x = 2$, et intercepte $(1;0)$, $(3;0)$ et $(0;3)$"}

:::

:::esempio{titolo="Intersections d’une parabole et d’une droite"}
Pour trouver les points communs de la parabole $y = x^2 - 4x + 3$ et de la droite $y = x - 1$, définissez les deux expressions pour $y$ égale :
$$
x^2 - 4x + 3 = x - 1
\iff
x^2 - 5x + 4 = 0
\iff
x = 1 \;\vee\; x = 4 .
$$
Utiliser la droite pour calculer les coordonnées verticales parce que son équation est plus simple. Les points sont $(1;0)$ et $(4;3)$. Si l’équation résultante avait $\Delta = 0$, la droite serait tangente à la parabole. Avec $\Delta < 0$, il n’y aurait pas de points communs.
:::

## Angles et cercle trigonométrique

:::definizione{#radianti titolo="Mesure des angles en degrés et en radians"}
Les angles peuvent être mesurés en **degrés**, avec un tour complet égal à $360^\circ$, ou en **radians**. Un radian est l’angle central qui sous-tend un arc de longueur égale au rayon. Un tour complet mesure les rayons $2\pi$ parce que la circonférence est $2\pi r$. Ainsi $180^\circ$ correspond aux rayons $\pi$, et
$$
x_{\text{rad}} = x^\circ \cdot \frac{\pi}{180} ,
\qquad
x^\circ = x_{\text{rad}} \cdot \frac{180}{\pi} .
$$
Par exemple, $60^\circ = \dfrac{60\,\pi}{180} = \dfrac{\pi}{3}$ et $\dfrac{3\pi}{4} = \dfrac{3 \cdot 180^\circ}{4} = 135^\circ$. Les angles les plus courants sont $30^\circ = \dfrac{\pi}{6}$, $45^\circ = \dfrac{\pi}{4}$ et $90^\circ = \dfrac{\pi}{2}$.
:::

:::definizione{#seno-coseno titolo="Sinus, cosinus et tangente"}
Le **cercle trigonométrique** est le cercle centré à l’origine avec le rayon $1$. Dessiner un angle $x$ dans le sens antihoraire à partir de l’axe $x$ positif. Son côté terminal rencontre le cercle en un point $P$.

- Le **cosinus** de $x$, écrit $\cos x$, est la coordonnée horizontale de $P$.
- Le **sinus** de $x$, écrit $\sin x$, est la coordonnée verticale de $P$.
- La **tangente** de $x$ est $\tan x = \dfrac{\sin x}{\cos x}$. Il est défini lorsque $\cos x \neq 0$, c’est-à-dire pour $x \neq 90^\circ + k \cdot 180^\circ$ avec $k$ un entier.

Puisque $P$ se trouve sur un cercle de rayon $1$, sinus et cosinus sont toujours entre $-1$ et $1$. La tangente est la pente de la droite $OP$ car elle est la coordonnée verticale de $P$ divisée par sa coordonnée horizontale. Par exemple, la droite $y = x$, dont la pente est $m = 1$, fait un angle avec l’axe $x$ mesurant $45^\circ$, et en effet $\tan 45^\circ = 1$.

::grafico{curve="cos(t),sin(t),0,6.29" punti="0.866,0.5,pieno,P" vettori="0,0,0.866,0.5" segmenti="0.866,0,0.866,0.5" etichette="0.43,-0.15,cos x;1.12,0.25,sin x;0.3,0.06,x" legenda="0" xmin=-1.5 xmax=1.5 ymin=-1.3 ymax=1.3 uguale=1 titolo="Sur le cercle de l’unité, le point $P$ correspondant à l’angle $x = 30^\circ$ a une coordonnée horizontale $\cos x = \dfrac{\sqrt{3}}{2}$ et une coordonnée verticale $\sin x = \dfrac{1}{2}$"}

:::

:::osservazione{#segni-quadranti titolo="Signes dans les quatre quadrants"}
Les signes du sinus et du cosinus sont les signes des coordonnées de $P$, donc ils dépendent du quadrant contenant le côté terminal de l’angle. Le signe de la tangente est le signe de leur quotient.

- Dans le premier quadrant, $0^\circ < x < 90^\circ$, sinus, cosinus et tangent sont positifs.
- Dans le deuxième quadrant, $90^\circ < x < 180^\circ$, le sinus est positif, tandis que le cosinus et la tangente sont négatifs.
- Dans le troisième quadrant, $180^\circ < x < 270^\circ$, le sinus et le cosinus sont négatifs, tandis que la tangente est positive.
- Dans le quatrième quadrant, $270^\circ < x < 360^\circ$, le cosinus est positive, tandis que la sinusité et la tangente sont négatives.

L’angle $150^\circ$ se trouve dans le deuxième quadrant, et son point $P$ est la réflexion à travers l’axe $y$ du point pour $30^\circ$. Par conséquent, $\sin 150^\circ = \dfrac{1}{2}$ et $\cos 150^\circ = -\dfrac{\sqrt{3}}{2}$.
:::

## Angles remarquables et identité de Pythagore

:::teorema{#valori-notevoli titolo="Valeurs pour les angles remarquables"}
Pour les angles les plus communs, le sinus, le cosinus et la tangente ont les valeurs suivantes :
$$
\begin{array}{c|ccccc}
x & 0^\circ & 30^\circ & 45^\circ & 60^\circ & 90^\circ \\[2pt]
\hline
 & 0 & \frac{\pi}{6} & \frac{\pi}{4} & \frac{\pi}{3} & \frac{\pi}{2} \\[4pt]
\sin x & 0 & \frac{1}{2} & \frac{\sqrt{2}}{2} & \frac{\sqrt{3}}{2} & 1 \\[4pt]
\cos x & 1 & \frac{\sqrt{3}}{2} & \frac{\sqrt{2}}{2} & \frac{1}{2} & 0 \\[4pt]
\tan x & 0 & \frac{\sqrt{3}}{3} & 1 & \sqrt{3} & \text{non défini}
\end{array}
$$
Les valeurs pour $30^\circ$ et $60^\circ$ proviennent de la division d’un triangle équilatéral de côté $1$ en deux le long d’une hauteur, ce qui donne un triangle droit avec les côtés de l’angle droit $\dfrac{1}{2}$ et $\dfrac{\sqrt{3}}{2}$. Les valeurs de $45^\circ$ proviennent de la division d’un carré de côté $1$ le long de sa diagonale. Le sinus augmente de $0$ à $1$, et le cosinus prend les mêmes valeurs en ordre inverse parce que $\cos x = \sin(90^\circ - x)$.
:::

::::teorema{#relazione-fondamentale titolo="Identité de Pythagore"}
Pour chaque angle $x$, nous avons
$$
\sin^2 x + \cos^2 x = 1 .
$$
L’identité nous permet de trouver le cosinus du sinus ou vice versa, jusqu’à un signe déterminé par le quadrant. Si $\sin x = \dfrac{4}{5}$ et $x$ sont dans le premier quadrant, alors $\cos^2 x = 1 - \dfrac{16}{25} = \dfrac{9}{25}$ et $\cos x = \dfrac{3}{5}$. Si $x$ est dans le deuxième quadrant, $\cos x = -\dfrac{3}{5}$.

:::dimostrazione
Le point $P(\cos x;\sin x)$ se trouve sur le cercle unitaire, dont l’équation est $x^2 + y^2 = 1$. Substituer les coordonnées de $P$ donne $\cos^2 x + \sin^2 x = 1$.
:::
::::

## Triangles rectangles

:::teorema{#triangolo-rettangolo titolo="Résoudre un triangle rectangle"}
Dans un triangle droit avec l’hypoténuse $i$, laisser $\alpha$ être l’un des angles aigus. Alors

- le côté opposé à $\alpha$ est $i \cdot \sin\alpha$,
- le côté adjacent à $\alpha$ est $i \cdot \cos\alpha$,
- le côté opposé est égale à le côté adjacent multipliée par $\tan\alpha$.

Ces relations découlent du cercle de l’unité. Appliquer un facteur d’échelle de $i$ au triangle formé par $O$, $P$ et la projection de $P$ sur l’axe $x$. L’hypoténuse passe de $1$ à $i$, et les côtés de l’angle droit de $\cos\alpha$ et $\sin\alpha$ à $i\cos\alpha$ et $i\sin\alpha$. Pour **résoudre** un triangle droit est de trouver ses côtés et angles à partir de deux mesures données, dont au moins une doit être un côté. Avec l’hypoténuse $8$ et un angle de $60^\circ$, le côté opposé est $8 \cdot \dfrac{\sqrt{3}}{2} = 4\sqrt{3}$ et le côté adjacent est $8 \cdot \dfrac{1}{2} = 4$. L’autre angle aigu mesure $90^\circ - 60^\circ = 30^\circ$.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,6.93" etichette="2,-0.5,4;4.9,3.46,4√3;1.3,3.9,8;0.75,0.35,60°" xmin=-1 xmax=6 ymin=-1 ymax=7.5 titolo="Dans un triangle droit avec hypoténuse $8$ et un angle de $60^\circ$, le côté adjacent mesure $8 \cos 60^\circ = 4$ et le côté opposé $8 \sin 60^\circ = 4\sqrt{3}$"}

:::

:::esempio{titolo="Pente d’une rampe"}
Une rampe de $5$ m de long monte $3$ m. L’angle $\alpha$ qu’il fait avec le plancher satisfait $\sin\alpha = \dfrac{3}{5}$. Par le théorème pythagore, sa projection sur le sol est de $\sqrt{25 - 9} = 4$ m de long. Par conséquent, $\cos\alpha = \dfrac{4}{5}$ et $\tan\alpha = \dfrac{3}{4}$. La tangente donne la pente de la rampe. Il monte à $0.75$ m par mètre horizontal, donnant une note de $75\%$.
:::

## Méthodes rapides pour les QCM

:::osservazione{#metodi-rapidi titolo="Vérifier rapidement les réponses proposées"}
De nombreuses questions de géométrie analytique peuvent être résolues en vérifiant les choix de réponse sans répéter le calcul entier.

- **Remplacer un point.** Si une droite, un cercle ou une parabole doit passer par un point donné, exclure toute équation que les coordonnées du point, ou de la parabole ne satisfont pas. Pour la droite à travers $(1;3)$ et $(3;7)$, exclure $y = 2x + 3$ car à $x = 1$, il donne $5$.
- **Vérifier les panneaux.** Une droite qui monte a $m > 0$. Une parabole dont le sommet est son point le plus élevé a $a < 0$. Les coordonnées d’un centre de cercle ont des signes opposés à ceux des coefficients $a$ et $b$ dans son équation.
- **Rappelez-vous les triples pythagoréens.** Les différences de coordonnées de $3$ et $4$ donnent une distance de $5$, les différences de $6$ et de $8$ donnent $10$, et les différences de $5$ et de $12$ donnent $13$.
- **Utiliser les limites.** Sinus et cosinus sont entre $-1$ et $1$, donc une valeur comme $\dfrac{4}{3}$ peut être exclue immédiatement. Le quadrant détermine le signe.
- **Estimation des racines carrées.** Depuis $\sqrt{2} \approx 1.41$ et $\sqrt{3} \approx 1.73$, un côté de longueur $5\sqrt{3}$ mesure environ $8.7$ et doit être plus courte que l’hypoténuse.

Les mauvaises réponses résultent souvent de la modification d’un signe (au centre d’un cercle ou en utilisant $\dfrac{1}{m}$ au lieu de $-\dfrac{1}{m}$ pour une droite perpendiculaire), de l’omission d’une racine carrée (consolidation du rayon et de son carré), ou de l’interchangement de sinus et de cosinus.
:::
