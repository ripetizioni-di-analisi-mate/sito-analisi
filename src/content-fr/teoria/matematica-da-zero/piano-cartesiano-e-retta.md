---
titolo: "Repère cartésien et droites"
sommario: "Repérer un point par ses deux coordonnées, calculer la distance entre deux points et déterminer le milieu d’un segment. Lire le graphique d’une fonction, déterminer l’équation d’une droite et la tracer. Reconnaître des droites parallèles ou perpendiculaires et trouver leur point d’intersection en résolvant un système."
---

## Axes, origine et coordonnées

:::definizione{#piano-cartesiano titolo="Le plan cartésien"}
Tracer deux droites perpendiculaires, l’une horizontale et l’autre verticale. Choisir sur chaque droite un sens positif, indiqué par une flèche, et adopter la même unité de longueur sur les deux droites. La droite horizontale est appelée **axe des $x$** ou axe des abscisses. La droite verticale est appelée **axe des $y$** ou axe des ordonnées. Le point d’intersection des deux droites est appelé l’**origine** et se note $O$. Un plan muni de ces deux axes est appelé **Avion cartésien**.

En effet, chaque axe est une droite graduée semblable à celle du chapitre consacré aux nombres relatifs. Sur l’axe des $x$, les nombres strictement positifs se trouvent à droite de $O$ et les nombres strictement négatifs à gauche. Sur l’axe des $y$, les nombres strictement positifs se trouvent au-dessus de $O$ et les nombres strictement négatifs au-dessous. Dans le plan cartésien, deux chiffres décrivent la position d’un point, tant de problèmes de géométrie peuvent être résolus par calcul.
:::

:::definizione{#coordinate titolo="Coordonnées d’un point"}
Soit $P$ un point dans le plan. Déplacez verticalement vers le bas ou vers le haut de $P$ vers l’axe $x$. Le nombre lu sur cet axe s’appelle l’**Abscisse** de $P$. Déplacez horizontalement de $P$ vers l’axe $y$. Le nombre lu s’appelle l’**coordonnées** de $P$. L’abscisse et l’ordonnée sont les **coordonnées** de $P$. Ils sont écrits d’après le nom du point, l’abscisse d’abord et l’ordonnée seconde, séparés par une virgule, comme dans $P(x_P, y_P)$.

Pour atteindre le point $A(3, 2)$, démarrez à $O$ et déplacez les unités $3$ vers la droite, puis les unités $2$. Pour atteindre $B(-2, 3)$, déplacez les unités $2$ vers la gauche et $3$ vers le haut. Le changement de l’ordre des coordonnées change le point, car $(3, 2)$ est $3$ à droite et $2$ à droite, alors que $(2, 3)$ est $2$ à droite et $3$ à droite. Chaque point du plan correspond exactement à une paire de coordonnées, et chaque paire de nombres correspond exactement à un point.
:::

:::osservazione{#punti-sugli-assi titolo="Points sur les axes"}
Pour atteindre un point de l’axe $x$ de $O$, déplacer horizontalement, donc son ordonnée est $0$. Par exemple, $(4, 0)$ et $(-1, 0)$ se trouvent sur l’axe $x$. De même, un point de l’axe $y$ a abscisse $0$, comme dans $(0, 5)$ et $(0, -3)$. L’origine se trouve sur les deux axes et a les coordonnées $O(0, 0)$.
:::

:::definizione{#quadranti titolo="Quadrants"}
Les deux axes divisent le plan en quatre régions appelées **quadrants**. Ils sont numérotés I à IV, commençant en haut à droite et se déplaçant dans le sens antihoraire. Les signes des coordonnées déterminent le quadrant qui contient un point.

- Quadrant I : $x > 0$ et $y > 0$, par exemple $A(3, 2)$.
- Quadrant II : $x < 0$ et $y > 0$, par exemple $B(-2, 3)$.
- Quadrant III : $x < 0$ et $y < 0$, par exemple $C(-3, -1)$.
- Quadrant IV : $x > 0$ et $y < 0$, par exemple $D(2, -3)$.

Les points sur les axes n’appartiennent à aucun quadrant. Le point $(0, -3)$, par exemple, se situe sur l’axe $y$ entre les quadrants III et IV.

::grafico{xmin=-5 xmax=5 ymin=-4 ymax=4 uguale=1 punti="3,2,pieno,A;-2,3,pieno,B;-3,-1,pieno,C;2,-3,pieno,D" segmenti="3,0,3,2;0,2,3,2;-2,0,-2,3;0,3,-2,3" etichette="3.8,3.4,I;-4.2,3.4,II;-4.4,-3.2,III;3.8,-3.2,IV" titolo="Les points $A(3, 2)$, $B(-2, 3)$, $C(-3, -1)$ et $D(2, -3)$ dans les quatre quadrants. Pour $A$ et $B$, les segments en tirets montrent comment lire les coordonnées sur les axes"}

:::

## Distance entre deux points et milieu d’un segment

:::definizione{#distanza-sugli-assi titolo="Distance entre les points avec la même coordonnée ou la même abscisse"}
La **distance** entre deux points $A$ et $B$ est la longueur du segment $AB$ et est indiqué par $\overline{AB}$. Si $A$ et $B$ ont la même ordonnée, le segment $AB$ est horizontal et sa longueur est la différence entre l’abscisse plus grande et la plus petite. Pour $A(-2, 1)$ et $B(5, 1)$, ceci donne
$$
\overline{AB} = 5 - (-2) = 7 .
$$
Si $A$ et $B$ ont plutôt la même abscisse, le segment est vertical et sa longueur est la différence entre les coordonnées. Pour $C(3, -4)$ et $D(3, 2)$, cela donne $\overline{CD} = 2 - (-4) = 6$.

En général, un segment horizontal a une longueur $|x_B - x_A|$, où $|\ |$ indique la valeur absolue introduite dans le chapitre sur les nombres relatifs. La valeur absolue donne le même résultat quel que soit l’ordre des deux points, car $|5 - (-2)| = 7$ et $|-2 - 5| = |-7| = 7$. De même, un segment vertical a une longueur $|y_B - y_A|$.
:::

:::richiamo{titolo="Théorème de Pythagore"}
Dans un triangle rectangle dont les côtés de l’angle droit mesurent $a$ et $b$ et l’hypoténuse $c$, on a
$$
c^2 = a^2 + b^2 .
$$
:::

::::teorema{#distanza-tra-due-punti titolo="Distance entre deux points"}
La distance entre les points $A(x_A, y_A)$ et $B(x_B, y_B)$ est
$$
\overline{AB} = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2} .
$$
Pour $A(1, -2)$ et $B(7, 6)$, ceci donne
$$
\begin{aligned}
\overline{AB} &= \sqrt{(7 - 1)^2 + \big(6 - (-2)\big)^2} \\[6pt]
&= \sqrt{6^2 + 8^2} = \sqrt{36 + 64} \\[6pt]
&= \sqrt{100} = 10 .
\end{aligned}
$$
Cette formule donne la longueur d’un segment à partir des coordonnées de ses seuls paramètres. Les différences sont carrées, et un nombre et son opposé ont le même carré, donc l’interchangeant $A$ et $B$ laisse le résultat inchangé. Par exemple, $(1 - 7)^2 = 36$ et $(7 - 1)^2 = 36$.

:::dimostrazione
L’idée est de construire un triangle rectangle avec le segment $AB$ comme hypoténuse. Prendre le point $H(x_B, y_A)$, qui a la même coordonnée que $A$ et la même abscisse que $B$. Le segment $AH$ est horizontal et a une longueur $|x_B - x_A|$. Le segment $HB$ est vertical et a une longueur $|y_B - y_A|$. Un segment horizontal et un segment vertical sont perpendiculaires. Le triangle $AHB$ est donc rectangle en $H$, avec pour côtés de l’angle droit $AH$ et $HB$ et pour hypoténuse $AB$. Par le **Théorème de Pythagore**,
$$
\overline{AB}^2 = \overline{AH}^2 + \overline{HB}^2 = (x_B - x_A)^2 + (y_B - y_A)^2 ,
$$
parce que le carré de la valeur absolue d’un nombre est égal au carré du nombre. Prendre la racine carrée donne la formule. Si $A$ et $B$ ont la même ordonnée, aucun triangle n’est formé. Dans ce cas, la deuxième différence est $0$ et la formule donne $\sqrt{(x_B - x_A)^2} = |x_B - x_A|$, la longueur du segment horizontal. Le même raisonnement s’applique à deux points avec la même abscisse. Dans l’exemple, le point est $H(7, -2)$, les côtés de l’angle droit mesurent $6$ et $8$ et l’hypoténuse mesure $10$.

::grafico{xmin=-1 xmax=9 ymin=-4 ymax=7 uguale=1 linee="1,-2 7,6" punti="1,-2,pieno,A;7,6,pieno,B;7,-2,pieno,H" segmenti="1,-2,7,-2;7,-2,7,6" etichette="3.8,-3,6;7.3,1.8,8;3.1,2.6,10" titolo="Le segment $AB$ est l’hypoténuse du triangle rectangle $AHB$ dont les côtés de l’angle droit mesurent $\overline{AH} = 7 - 1 = 6$ et $\overline{HB} = 6 - (-2) = 8$, donc $\overline{AB} = \sqrt{36 + 64} = 10$"}

:::
::::

:::esempio{titolo="Distance avec des coordonnées négatives"}
Pour $P(-3, 2)$ et $Q(1, -1)$, les différences de coordonnées sont $1 - (-3) = 4$ et $-1 - 2 = -3$. Par conséquent,
$$
\overline{PQ} = \sqrt{4^2 + (-3)^2} = \sqrt{16 + 9} = \sqrt{25} = 5 .
$$
La différence $-3$ est négative, mais son carré vaut $9$. Le côté vertical du triangle mesure $3$.
:::

::::teorema{#punto-medio titolo="Milieu d’un segment"}
La **Moyenne** du segment $AB$ est le point $M$ du segment qui est également éloigné de $A$ et $B$. Ses coordonnées sont les moyennes des coordonnées de fin de mesure correspondantes :
$$
M\left( \frac{x_A + x_B}{2}, \frac{y_A + y_B}{2} \right) .
$$
Pour $A(1, -2)$ et $B(7, 6)$, ceci donne
$$
M\left( \frac{1 + 7}{2}, \frac{-2 + 6}{2} \right) = M(4, 2) .
$$
La formule de distance donne $\overline{AM} = \sqrt{3^2 + 4^2} = 5$ et $\overline{MB} = \sqrt{3^2 + 4^2} = 5$. Ainsi, $M$ est la même distance par rapport aux deux paramètres, et cette distance est la moitié de $\overline{AB} = 10$.

:::dimostrazione
Pour passer de $A$ à $B$, le déplacement horizontal est $x_B - x_A$ et le déplacement vertical est $y_B - y_A$. La moitié de chaque déplacement nous amène à mi-chemin du segment, car le triangle rectangle résultant a la même forme que le triangle $AHB$ et les côtés moitié aussi longtemps. L’abscisse de $M$ est donc
$$
x_A + \frac{x_B - x_A}{2} = \frac{2x_A + x_B - x_A}{2} = \frac{x_A + x_B}{2} ,
$$
et de même son ordonnée est $\dfrac{y_A + y_B}{2}$. Dans l’exemple, passer de $A(1, -2)$ à $B(7, 6)$ nous amène des unités $6$ à droite et $8$ en haut. En se déplaçant la moitié aussi loin dans chaque direction, les unités $3$ à droite et les unités $4$ vers le haut, nous amène à $M(4, 2)$.
:::
::::

:::esempio{titolo="Milieu d’un segment avec des coordonnées négatives"}
Pour $A(-5, 3)$ et $B(2, -1)$, nous avons
$$
M\left( \frac{-5 + 2}{2}, \frac{3 + (-1)}{2} \right) = M\left( -\frac{3}{2}, 1 \right) .
$$
Les coordonnées du point médian peuvent être des fractions même lorsque les paramètres ont des coordonnées entières.
:::

## Fonctions, tableaux et graphiques

:::definizione{#funzione titolo="Fonction"}
Une **fonction** est une règle qui attribue à chaque nombre $x$ un nombre *un seul et un seul* donné $y$. Le nombre $x$ est appelé la variable indépendante parce que nous le choisissons. Le nombre $y$ est appelé variable dépendante parce qu’il est calculé à partir de $x$. Nous écrivons $y = f(x)$, lu comme « $y$ égale f de $x$ ».

En termes simples, la règle pour de nombreuses fonctions est une séquence de calculs. Nous choisissons $x$, effectuons les opérations indiquées, et obtenons un seul résultat. Pour $f(x) = 2x + 1$, nous avons $f(3) = 2 \cdot 3 + 1 = 7$ et $f(-2) = 2 \cdot (-2) + 1 = -3$. Les valeurs peuvent être enregistrées dans un tableau.

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
| --- | --- | --- | --- | --- | --- |
| $y = 2x + 1$ | $-3$ | $-1$ | $1$ | $3$ | $5$ |

De nombreuses situations quotidiennes peuvent être décrites par une fonction. Si les pommes coûtent $2$ euros par kilogramme, le coût $y$ pour $x$ kilogrammes est $y = 2x$. Pour $3$ kilogrammes, le coût est de $6$ euros.
:::

:::definizione{#grafico-di-una-funzione titolo="Graphique d’une fonction"}
La **courbe** d’une fonction $f$ est l’ensemble de points dans le plan cartésien avec les coordonnées $\big( x, f(x) \big)$, c’est-à-dire les points dont l’ordonnée est la valeur de la fonction évaluée à leur abscisse. Pour dessiner le graphique, faire une table, tracer les points, et les joindre avec une droite ou une courbe.

Pour $f(x) = x^2$, le tableau indique les points $(-2, 4)$, $(-1, 1)$, $(0, 0)$, $(1, 1)$ et $(2, 4)$. La courbe à travers eux est appelée une parabole. Un point se trouve sur le graphique lorsque ses coordonnées satisfont à l’équation $y = f(x)$. Le point $(3, 9)$ se trouve sur le graphique de $f$ parce que $3^2 = 9$. Le point $(2, 5)$ ne se trouve pas sur lui parce que $2^2 = 4$ diffère de $5$.

::grafico{f="x^2" xmin=-3 xmax=3 ymin=-1 ymax=9 punti="-2,4,pieno;-1,1,pieno;0,0,pieno;1,1,pieno;2,4,pieno" legenda="y = x^2" titolo="Les points dans le tableau pour $f(x) = x^2$ avec $x = -2, -1, 0, 1, 2$ et la courbe à travers eux, qui est la courbe représentative de la fonction"}

:::

:::attenzione
Une courbe dans le plan n’est *pas* nécessaire pour être le graphique d’une fonction. Une fonction attribue à chaque $x$ une valeur unique de $y$, de sorte que chaque droite verticale rencontre son graphique en un point au plus. La règle « $y$ est un nombre dont le carré est $x$ » attribue à $x = 4$ les deux nombres $y = 2$ et $y = -2$, parce que $2^2 = 4$ et $(-2)^2 = 4$. Les points $(4, 2)$ et $(4, -2)$ sont situés sur la même droite verticale, donc cette règle n’est pas une fonction.
:::

## Droite passant par l’origine

:::definizione{#retta-per-l-origine titolo="Une droite passant par l’origine"}
Soit $m$ un nombre fixe. Les points du plan qui satisfont à l’équation
$$
y = mx
$$
forme une **droite à travers l’origine**. Le nombre $m$ est appelé **pente**, ou pente, de la droite. Quand $x = 0$, nous avons $y = 0$, donc la droite passe par $O(0, 0)$. Quand $x = 1$, nous avons $y = m$, donc la droite passe par $(1, m)$.

Pour $y = 2x$, le tableau indique les points $(0, 0)$, $(1, 2)$, $(2, 4)$ et $(3, 6)$. Chaque fois que $x$ augmente de $1$, $y$ augmente de $2$. À chaque point autre que $O$, le rapport $\dfrac{y}{x}$ est égal à $2$, par exemple $\dfrac{6}{3} = 2$. C’est pourquoi l’équation $y = mx$ décrit deux quantités directement proportionnelles, comme dans le chapitre sur les décimales, les proportions et les pourcentages. Par exemple, le graphique du coût $y = 2x$ de $x$ kilogrammes de pommes à $2$ euros par kilogramme fait partie de cette droite.
:::

:::osservazione{#segno-coefficiente-angolare titolo="Signe du coefficient directeur"}
La pente nous indique comment la droite est inclinée.

- Si $m > 0$, la droite s’élève de gauche à droite. Pour $y = 2x$, passer de $x = 1$ à $x = 2$ augmente l’ordonnée de $2$ à $4$.
- Si $m < 0$, la droite tombe de gauche à droite. Pour $y = -x$, passer de $x = 1$ à $x = 2$ diminue l’ordonnée de $-1$ à $-2$.
- Si $m = 0$, l’équation est $y = 0$, qui représente l’axe $x$.

Plus la valeur absolue de $m$ est élevée, plus la droite est raide. À $x = 1$, la droite $y = 3x$ atteint une coordonnée de $3$, alors que la droite $y = \dfrac{1}{2}x$ n’atteint que $\dfrac{1}{2}$. La droite $y = x$ est appelée bissectrice des quadrants I et III car elle divise l’angle droit entre l’axe positif $x$ et l’axe positif $y$ en deux. Les segments II et IV de la droite $y = -x$ sont des segments.

::grafico{f="2*x;-x" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 punti="1,2,pieno;2,4,pieno;1,-1,pieno;2,-2,pieno" legenda="y = 2x;y = -x" titolo="La droite $y = 2x$ a $m = 2 > 0$ et augmente. La droite $y = -x$ a $m = -1 < 0$ et tombe. Tous deux passent par l’origine"}

:::

## La droite y = mx + q

:::definizione{#retta-y-mx-q titolo="Équation réduite d’une droite"}
Soient $m$ et $q$ deux nombres fixes. Les points qui satisfont à l’équation
$$
y = mx + q
$$
former une droite. Cette droite est obtenue à partir de la droite $y = mx$ en ajoutant $q$ à chaque ordre, c’est-à-dire en déplaçant chaque point $q$ verticalement. Il a donc la même inclinaison, et $m$ est à nouveau appelé la pente. Le nombre $q$ est appelé **Intercepté vertical**, ou y-ordonnée à l’origine. Lorsque $x = 0$, nous avons $y = q$, donc $q$ est l’ordonnée du point $(0, q)$ où la droite traverse l’axe $y$. L’équation $y = mx + q$ est appelée **forme d’intercepte de pente** de la droite parce que $y$ est isolé d’un côté.

Pour $y = 2x + 1$, nous avons $m = 2$ et $q = 1$. La droite passe par $(0, 1)$, $(1, 3)$ et $(2, 5)$, et pour chaque étape de $1$ à droite, elle augmente de $2$.

::grafico{f="2*x+1" xmin=-4 xmax=4 ymin=-3 ymax=6 uguale=1 punti="0,1,pieno;1,3,pieno;2,5,pieno" segmenti="0,1,1,1;1,1,1,3;1,3,2,3;2,3,2,5" etichette="0.35,0.45,1;1.15,1.9,2;1.35,2.45,1;2.15,3.9,2" legenda="y = 2x + 1" titolo="La droite $y = 2x + 1$ traverse l’axe $y$ au point avec l’ordonnée $q = 1$. Pour chaque étape de $1$ unité à droite, il augmente de $m = 2$"}

:::

:::esempio{titolo="Tracer une droite et déterminer ses intersections avec les axes"}
Une droite passe exactement par deux points, donc deux points sur une droite suffisent pour la dessiner. Pour $y = -\dfrac{1}{2}x + 3$, nous avons $m = -\dfrac{1}{2}$ et $q = 3$.

- Pour $x = 0$, cela donne $y = 3$, donc la droite traverse l’axe $y$ à $(0, 3)$.
- Pour trouver où il traverse l’axe $x$, définissez $y = 0$. L’équation $-\dfrac{1}{2}x + 3 = 0$ devient $\dfrac{1}{2}x = 3$, donc $x = 6$ et le point est $(6, 0)$.

Placez les deux points $(0, 3)$ et $(6, 0)$ et dessiner la droite à travers eux. La pente est négative. En effet, la droite tombe par $\dfrac{1}{2}$ pour chaque étape de $1$ à droite.
:::

:::attenzione
La pente est le coefficient de $x$, même lorsque le terme contenant ce dernier est écrit en seconde position. Pour la droite $y = 5 - 3x$, la pente est $-3$ et l’ordonnée à l’origine verticale est $5$. En effet, lorsque $x = 1$ nous avons $y = 2$, et lorsque $x = 2$ nous avons $y = -1$, donc pour chaque étape de $1$ à droite la droite tombe par $3$.
:::

## Droites parallèles aux axes et équation cartésienne

:::teorema{#rette-parallele-agli-assi titolo="Droites parallèles aux axes"}
Soient $h$ et $k$ deux nombres fixes.

- L’équation $y = k$ représente la droite horizontale constituée des points avec l’ordonnée $k$. Il est parallèle à l’axe $x$ et passe par $(0, k)$. Son équation peut être écrite comme $y = 0 \cdot x + k$, donc sa pente est $0$. Par exemple, $y = -2$ contient les points $(-1, -2)$, $(0, -2)$ et $(4, -2)$.
- L’équation $x = h$ représente la droite verticale constituée des points avec abscisse $h$. Il est parallèle à l’axe $y$ et passe par $(h, 0)$. Par exemple, $x = 3$ contient les points $(3, -1)$, $(3, 0)$ et $(3, 5)$.

L’axe $x$ a l’équation $y = 0$, et l’axe $y$ a l’équation $x = 0$. Une droite verticale associe la valeur $x = h$ à une infinité de valeurs de $y$, donc elle n’est pas le graphique d’une fonction et ne peut pas être écrite dans la forme $y = mx + q$. La pente d’une droite verticale n’est pas définie.

::grafico{f="-2" linee="3,-4 3,4" xmin=-4 xmax=5 ymin=-4 ymax=4 uguale=1 punti="3,-2,pieno,P" etichette="3.2,3.3,x = 3" legenda="y = -2" titolo="La droite $x = 3$ est parallèle à l’axe $y$ et la droite $y = -2$ est parallèle à l’axe $x$. Ils se rencontrent à $P(3, -2)$"}

:::

:::definizione{#forma-implicita titolo="Équation cartésienne d’une droite"}
Chaque droite du plan a une équation de la forme
$$
ax + by + c = 0 ,
$$
où $a$, $b$ et $c$ sont des nombres fixes et $a$ et $b$ ne sont pas *tous* les deux égaux à $0$. Ceci est appelé la **forme implicite** de la droite parce que $y$ n’est pas isolé. La forme implicite comprend des droites verticales et s’applique donc à chaque droite.

- Si $b \neq 0$, la résolution pour $y$ donne la forme d’intercepte-pente. Pour $2x + 3y - 6 = 0$, le déplacement de $2x - 6$ vers la droite donne $3y = -2x + 6$. La division par $3$ donne $y = -\dfrac{2}{3}x + 2$, donc $m = -\dfrac{2}{3}$ et $q = 2$. En général, $m = -\dfrac{a}{b}$.
- Si $b = 0$, l’équation devient $ax + c = 0$ et représente une droite verticale. Par exemple, $2x - 8 = 0$ est équivalent à $x = 4$.

Pour passer de la forme d’intersection de pente à la forme implicite, déplacer tous les termes à la gauche, donc $y = 3x - 1$ devient $3x - y - 1 = 0$.
:::

## Droites passant par un ou deux points

::::teorema{#retta-per-un-punto titolo="Droite de coefficient directeur donné passant par un point"}
La droite passant par le point $P(x_0, y_0)$ avec la pente $m$ a une équation
$$
y - y_0 = m\,(x - x_0) .
$$
Pour $P(2, 1)$ et $m = 3$, cela donne $y - 1 = 3\,(x - 2)$, ou $y - 1 = 3x - 6$, et donc $y = 3x - 5$. La vérification à $x = 2$ donne $y = 6 - 5 = 1$, et le point $P$ se trouve sur la droite.

:::dimostrazione
Le déplacement de $y_0$ vers la droite donne $y = mx - mx_0 + y_0$. C’est la forme d’intercepte de pente $y = mx + q$ avec $q = y_0 - mx_0$, donc elle représente une droite avec la pente $m$. Substituer $x = x_0$ donne $y - y_0 = m \cdot 0 = 0$, ou $y = y_0$, donc la droite passe par $P$.
:::
::::

::::teorema{#retta-per-due-punti titolo="Droite passant par deux points"}
Soient $A(x_A, y_A)$ et $B(x_B, y_B)$ soient deux points avec $x_A \neq x_B$. La droite à travers $A$ et $B$ a une pente
$$
m = \frac{y_B - y_A}{x_B - x_A} ,
$$
et son équation est issue de la formule point-pente, en utilisant $A$ et cette valeur de $m$. Si au lieu de $x_A = x_B$, la droite est verticale et a l’équation $x = x_A$.

Pour $A(-1, 4)$ et $B(3, -4)$, nous avons
$$
m = \frac{-4 - 4}{3 - (-1)} = \frac{-8}{4} = -2 .
$$
La droite a l’équation $y - 4 = -2\,(x + 1)$ ou $y = -2x - 2 + 4 = -2x + 2$. La vérification à $B$ donne $-2 \cdot 3 + 2 = -4$, l’ordonnée de $B$.

:::dimostrazione
Comme $x_A \neq x_B$, la droite n’est pas verticale et a une équation $y = mx + q$. Les deux points sont sur la droite, donc $y_A = mx_A + q$ et $y_B = mx_B + q$. La soustraction de la première égalité de la seconde élimine $q$ et donne
$$
y_B - y_A = mx_B - mx_A = m\,(x_B - x_A) .
$$
Comme $x_B - x_A \neq 0$, nous pouvons diviser par $x_B - x_A$ pour obtenir la formule pour $m$. En mots, la pente est le déplacement vertical divisé par le déplacement horizontal. Pour passer de $A(-1, 4)$ à $B(3, -4)$, déplacez les unités $4$ vers la droite et $8$ vers le bas, donc $m = \dfrac{-8}{4} = -2$.

::grafico{f="-2*x+2" xmin=-4 xmax=6 ymin=-5 ymax=6 uguale=1 punti="-1,4,pieno,A;3,-4,pieno,B" segmenti="-1,4,3,4;3,4,3,-4" etichette="0.8,4.4,4;3.2,0.2,8" legenda="y = -2x + 2" titolo="Aller de $A(-1, 4)$ à $B(3, -4)$ nous amène des unités $4$ à droite et $8$ en bas, donc la pente est $m = \dfrac{-8}{4} = -2$"}

:::
::::

## Droites parallèles et perpendiculaires

:::teorema{#rette-parallele titolo="Droites parallèles"}
Deux droites $y = mx + q$ et $y = m'x + q'$ sont **parallèle** quand elles ont la même pente, c’est-à-dire quand $m = m'$. Si, en plus de $m = m'$, nous avons également $q = q'$, les droites coïncident. Deux droites verticales sont toujours parallèles.

La deuxième droite est obtenue à partir de la première en déplaçant chaque point $q' - q$ verticalement, et un déplacement vertical ne change pas l’inclinaison. Les droites $y = 2x + 1$ et $y = 2x - 3$ sont donc parallèles. La droite parallèle à $y = 2x + 1$ à $P(1, 5)$ a la pente $2$, de sorte que son équation est $y - 5 = 2\,(x - 1)$ ou $y = 2x + 3$.

::grafico{f="2*x+1;2*x-3" xmin=-4 xmax=5 ymin=-5 ymax=6 uguale=1 punti="0,1,pieno;0,-3,pieno" legenda="y = 2x + 1;y = 2x - 3" titolo="Les droites $y = 2x + 1$ et $y = 2x - 3$ ont la même pente $2$ et sont parallèles. Le second est obtenu en déplaçant les premières unités $4$ vers le bas"}

:::

::::teorema{#rette-perpendicolari titolo="Droites perpendiculaires"}
Considérer deux droites non verticales avec des pentes $m$ et $m'$, toutes deux différentes de $0$. Les deux droites sont **perpendiculaire** lorsque
$$
m \cdot m' = -1 , \qquad \text{C’est-à-dire,} \qquad m' = -\frac{1}{m} .
$$
En termes, la pente de la droite perpendiculaire est la réciproque négative de $m$. Les droites $y = 2x$ et $y = -\dfrac{1}{2}x$ sont perpendiculaires parce que $2 \cdot \left( -\dfrac{1}{2} \right) = -1$. La droite perpendiculaire à $y = 3x - 2$ à $P(3, 1)$ a la pente $-\dfrac{1}{3}$, de sorte que son équation est $y - 1 = -\dfrac{1}{3}\,(x - 3)$ ou $y = -\dfrac{1}{3}x + 2$. Une droite horizontale et une droite verticale sont perpendiculaires même si la pente de la droite verticale n’est pas définie.

:::dimostrazione
Considérer les droites à travers l’origine. Pour les autres droites, utilisez les droites à travers l’origine avec les mêmes pentes, qui sont parallèles aux droites originales. Sur la droite $y = 2x$, à partir de $O$, déplacer l’unité $1$ vers la droite et les unités $2$ jusqu’à $A(1, 2)$. Rotation de ce chemin dans le sens antihoraire à travers un angle droit autour de $O$. Le déplacement de l’unité $1$ vers la droite devient un déplacement de l’unité $1$ vers le haut, et le déplacement des unités $2$ vers le haut devient un déplacement de l’unité $2$ vers la gauche, de sorte que le nouveau paramètre est $B(-2, 1)$. La droite $OB$ est obtenue par rotation de $OA$ à travers un angle droit, donc elle est perpendiculaire à $OA$, et sa pente est $\dfrac{1}{-2} = -\dfrac{1}{2}$.

En général, sur la droite $y = mx$, la rotation prend le point $(1, m)$ au point $(-m, 1)$. La pente de la droite tournée est donc $\dfrac{1}{-m} = -\dfrac{1}{m}$, et le produit des deux pentes est $m \cdot \left( -\dfrac{1}{m} \right) = -1$.

::grafico{f="2*x;-x/2" xmin=-3 xmax=3 ymin=-2 ymax=3 uguale=1 punti="1,2,pieno,A;-2,1,pieno,B" segmenti="0,0,1,0;1,0,1,2;0,0,0,1;0,1,-2,1" legenda="y = 2x;y = -\dfrac{1}{2}x" titolo="La rotation du chemin de $O$ à $A(1, 2)$ par un angle droit prend son point d’arrivée à $B(-2, 1)$. La droite $OB$ a une pente $-\dfrac{1}{2}$ et est perpendiculaire à $y = 2x$"}

:::
::::

:::attenzione
Pour une droite perpendiculaire, la pente est la pente négative de la *réciproque*. Changer le signe seul donne le mauvais résultat. Les pentes des droites $y = 2x$ et $y = -2x$ ont le produit $2 \cdot (-2) = -4$, qui diffère de $-1$, de sorte que ces droites ne sont *pas* perpendiculaires. Ils sont des reflets les uns des autres dans l’axe $y$.
:::

## Intersection de deux droites et systèmes linéaires

:::definizione{#sistema-lineare titolo="Système de deux équations à deux inconnues"}
Un point commun à *deux* droites a des coordonnées qui satisfont aux deux équations. Pour le trouver, écrivez les deux équations avec une bague, indiquant qu’elles doivent tenir simultanément :
$$
\begin{cases}
x + y = 5 \\
2x - y = 1
\end{cases}
$$
Cette notation représente un **système** de deux équations dans deux inconnues. Une **solution** du système est une paire de nombres $(x, y)$ qui satisfait aux deux équations. La paire $(2, 3)$ est une solution car $2 + 3 = 5$ et $2 \cdot 2 - 3 = 1$. La paire $(1, 4)$ satisfait à la première équation parce que $1 + 4 = 5$, mais elle ne satisfait pas la seconde parce que $2 \cdot 1 - 4 = -2$, donc ce n’est pas une solution. Le système est appelé **linéaire** parce que chaque équation est du premier degré et représente une droite.

::grafico{f="5-x;2*x-1" xmin=-2 xmax=6 ymin=-3 ymax=7 uguale=1 punti="2,3,pieno" segmenti="2,0,2,3;0,3,2,3" legenda="x + y = 5;2x - y = 1" titolo="Les droites $x + y = 5$ et $2x - y = 1$ se rencontrent à $(2, 3)$, qui est la solution du système"}

:::

:::teorema{#metodo-di-sostituzione titolo="Méthode de substitution"}
La méthode comporte quatre étapes.

1. Résoudre l’une des deux équations pour une inconnue.
2. Substituer l’expression résultante dans l’autre équation pour obtenir une équation dans un seul inconnu.
3. Résoudre cette équation comme dans le chapitre sur les équations linéaires.
4. Substituer la valeur résultante à l’expression dès la première étape pour trouver l’autre inconnu.

Dans le système composé de $x + y = 5$ et $2x - y = 1$, la première équation donne $y = 5 - x$. Substituer dans la seconde donne
$$
\begin{aligned}
2x - (5 - x) &= 1 \\[6pt]
3x - 5 &= 1 \\[6pt]
3x &= 6 \\[6pt]
x &= 2
\end{aligned}
$$
et donc $y = 5 - 2 = 3$. La méthode fonctionne parce que la première équation indique que $y$ et $5 - x$ sont le même nombre, de sorte que l’un ou l’autre peut remplacer l’autre dans la deuxième équation.
:::

:::teorema{#metodo-di-riduzione titolo="Méthode d’élimination"}
Ajouter ou soustraire les côtés correspondants des deux équations de sorte qu’un inconnu annule. Au besoin, multipliez d’abord une ou les deux équations par des nombres choisis pour donner ces coefficients opposés inconnus. La méthode fonctionne parce que l’addition de quantités égales à quantités égales donne des résultats égaux.

Dans le système
$$
\begin{cases}
2x + 3y = 8 \\
5x - y = 3
\end{cases}
$$
multiplier la deuxième équation par $3$ pour obtenir $15x - 3y = 9$. Maintenant, les coefficients de $y$ sont $3$ et $-3$, qui sont opposés. L’ajout des côtés correspondants de $2x + 3y = 8$ et $15x - 3y = 9$ donne $17x = 17$, donc $x = 1$. Substituer $x = 1$ à la deuxième équation donne $5 - y = 3$, ou $y = 2$. La vérification dans la première équation donne $2 \cdot 1 + 3 \cdot 2 = 8$.
:::

:::teorema{#sistemi-impossibili-indeterminati titolo="Systèmes avec une, non, ou infiniment de solutions"}
Deux droites du plan peuvent se rencontrer à un point, être distinctes et parallèles, ou coïncider. Le système formé par leurs équations a donc une solution, aucune solution, ou infiniment de solutions.

- Le système a une **solution unique** lorsque les droites se rencontrent exactement à un point, comme cela se passe pour deux droites avec des pentes différentes. Dans ce cas, la seule solution est le point d’intersection.
- Le système est **Incohérence** lorsque les droites sont distinctes et parallèles. Dans le système formé par $y = 2x + 1$ et $2x - y = 3$, la deuxième équation est équivalente à $y = 2x - 3$, de sorte que les deux droites ont la même pente $2$ et sont parallèles. Substituer $y = 2x + 1$ à la deuxième équation donne $2x - 2x - 1 = 3$, ou $-1 = 3$, ce qui est faux.
- Le système a **infiniment de solutions** lorsque les droites coïncident. Dans le système formé par $x + 2y = 4$ et $2x + 4y = 8$, la deuxième équation est la première multipliée par $2$. Multiplier la première par $2$ et soustraire donne $0 = 0$, ce qui est vrai pour chaque paire. Chaque point de la droite $x + 2y = 4$, comme $(0, 2)$ ou $(4, 0)$, est une solution.
:::
