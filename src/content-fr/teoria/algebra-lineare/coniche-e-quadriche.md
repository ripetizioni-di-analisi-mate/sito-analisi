---
titolo: "Coniques et quadriques"
sommario: "Écrire la matrice d’une conique ou d’une quadrique, identifier sa nature à l’aide des invariants et la ramener à une forme canonique par rotation et translation grâce aux valeurs propres et aux vecteurs propres."
---

## Ellipse, hyperbole et parabole

:::definizione{#conica titolo="Conique"}
Une **conique** est l’ensemble des points $(x, y)$ du plan qui vérifient une équation du second degré
$$
a_{11}x^2 + 2a_{12}xy + a_{22}y^2 + 2a_{13}x + 2a_{23}y + a_{33} = 0 ,
$$
à coefficients réels, où $a_{11}$, $a_{12}$ et $a_{22}$ ne sont pas tous nuls. Les facteurs $2$ devant les termes croisés et linéaires permettent d’écrire la matrice associée sans fractions. Le but de ce sujet est de reconnaître à partir de l’équation *qui* courbe on est traité et *où* il se trouve, l’amener à l’une des formes canoniques suivantes par un changement de coordonnées.
:::

:::osservazione{#forme-canoniche-coniche titolo="Les formes canoniques"}
Les coniques non dégénérées, dans un cadre de référence approprié, ont l’une des équations suivantes, déjà connues à partir de la géométrie analytique du lycée.

- **Ellipse** : $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ avec $a \geq b > 0$ ; c’est le lieu géométrique des points dont la somme des distances par rapport au domaine $(\pm c, 0)$ est égale à $2a$, où $c^2 = a^2 - b^2$. Les nombres $a$ et $b$ sont les demi-axes ; pour $a = b$, on obtient le cercle.
- **Hyperbole** : $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$ avec $a, b > 0$ ; c’est le lieu géométrique des points dont la différence de distances par rapport au domaine $(\pm c, 0)$ est égale à $2a$ en valeur absolue, où $c^2 = a^2 + b^2$. Les asymptotes sont les droites $y = \pm \dfrac{b}{a}\, x$.
- **Parabole** : $y^2 = 2px$ avec $p > 0$ ; c’est le lieu géométrique des points équidistants du foyer $\left( \dfrac{p}{2}, 0 \right)$ et de la directrice $x = -\dfrac{p}{2}$.

Sous forme canonique, les axes de coordonnées sont des axes de symétrie de la courbe et, pour l’ellipse et l’hyperbole, l’origine est un centre de symétrie.

::grafico{curve="3*cos(t),2*sin(t),0,6.29" punti="2.236,0,pieno,F₁;-2.236,0,pieno,F₂" xmin=-4 xmax=4 ymin=-3 ymax=3 uguale=1 titolo="L’ellipse $\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1$, avec des demi-axes $3$ et $2$ et des foyers $(\pm\sqrt{5}, 0)$"}

::grafico{curve="2/cos(t),tan(t),-1.5,4.65" segmenti="-5,-2.5,5,2.5;-5,2.5,5,-2.5" punti="2.236,0,pieno,F₁;-2.236,0,pieno,F₂" xmin=-5 xmax=5 ymin=-3 ymax=3 uguale=1 titolo="L’hyperbole $\dfrac{x^2}{4} - y^2 = 1$, avec les foyers $(\pm\sqrt{5}, 0)$ et les asymptotes $y = \pm\dfrac{x}{2}$ (en pointillés)"}

::grafico{curve="t^2/4,t,-4,4" asintoti="x=-1" punti="1,0,pieno,F" xmin=-2 xmax=5 ymin=-4 ymax=4 uguale=1 titolo="La parabole $y^2 = 4x$, c’est-à-dire $p = 2$ : foyer $(1, 0)$ et directrice $x = -1$ (en pointillése)"}

:::

## La matrice associée à une conique

:::definizione{#matrice-associata-conica titolo="Matrice associée à une conique"}
La **matrice associée** du conique avec l’équation $a_{11}x^2 + 2a_{12}xy + a_{22}y^2 + 2a_{13}x + 2a_{23}y + a_{33} = 0$ est la matrice symétrique de l’ordre $3$
$$
A = \begin{pmatrix}
a_{11} & a_{12} & a_{13} \\
a_{12} & a_{22} & a_{23} \\
a_{13} & a_{23} & a_{33}
\end{pmatrix} ,
\qquad
A_0 = \begin{pmatrix}
a_{11} & a_{12} \\
a_{12} & a_{22}
\end{pmatrix} ,
$$
où $A_0$ est le bloc $2 \times 2$ supérieur gauche, qui ne contient que les termes quadratiques. Avec le produit ligne par colonne, l’équation du conique est écrite
$$
\begin{pmatrix} x & y & 1 \end{pmatrix} A \begin{pmatrix} x \\ y \\ 1 \end{pmatrix} = 0 ,
$$
et cette notation permet de traiter les changements de coordonnées comme des produits de matrices. La matrice contient *moitié* les coefficients de $xy$, de $x$ et de $y$.
:::

:::esempio
Pour le conique $2x^2 - 4xy + 5y^2 + 2x - 6y + 1 = 0$ nous avons $a_{12} = -2$, $a_{13} = 1$, $a_{23} = -3$, donc
$$
A = \begin{pmatrix}
2 & -2 & 1 \\
-2 & 5 & -3 \\
1 & -3 & 1
\end{pmatrix} ,
\qquad
A_0 = \begin{pmatrix}
2 & -2 \\
-2 & 5
\end{pmatrix} .
$$
Élargir le produit $\begin{pmatrix} x & y & 1 \end{pmatrix} A \begin{pmatrix} x & y & 1 \end{pmatrix}^T$ retourne l’équation originale, et c’est la vérification la plus rapide de la matrice écrite.
:::

## Rotations, translations et invariants<span id="mouvements-rigides-et-invariants-de-conservation-de-lorientation"></span>

:::definizione{#rototraslazione titolo="Isométrie directe"}
Un **mouvement rigide de préservation d’orientation** du plan est un changement de coordonnées de la forme
$$
\begin{pmatrix} x \\ y \end{pmatrix} = R \begin{pmatrix} X \\ Y \end{pmatrix} + \begin{pmatrix} x_0 \\ y_0 \end{pmatrix} ,
$$
avec $R \in M_2(\mathbb{R})$ orthogonal ($R^T R = I_2$) et $\det R = 1$. Les colonnes de $R$ sont les vecteurs unitaires des nouveaux axes $X$ et $Y$, et le point $(x_0, y_0)$ est la nouvelle origine. Un mouvement rigide de conservation d’orientation préserve les distances et les angles, et transforme ainsi une courbe en courbe **Congruent** ; la forme du conique reste la même et seule l’équation qui la décrit change.
:::

:::osservazione{#matrice-dopo-rototraslazione titolo="La matrice après un mouvement rigide de préservation d’orientation"}
Écrire $A$ et la matrice du changement de coordonnées sous forme de blocs, avec $b = \begin{pmatrix} a_{13} \\ a_{23} \end{pmatrix}$ et $c = \begin{pmatrix} x_0 \\ y_0 \end{pmatrix}$ :
$$
A = \begin{pmatrix} A_0 & b \\ b^T & a_{33} \end{pmatrix} ,
\qquad
T = \begin{pmatrix} R & c \\ 0 & 1 \end{pmatrix} ,
\qquad
\begin{pmatrix} x \\ y \\ 1 \end{pmatrix} = T \begin{pmatrix} X \\ Y \\ 1 \end{pmatrix} .
$$
Substituer dans la forme de matrice de l’équation donne la matrice $A' = T^T A T$ du conique dans les nouvelles coordonnées, et le calcul par blocs donne
$$
A' = \begin{pmatrix} R^T A_0 R & R^T (A_0 c + b) \\ (A_0 c + b)^T R & f(x_0, y_0) \end{pmatrix} ,
$$
où $f(x, y)$ indique le côté gauche de l’équation du conique. La formule montre l’effet des deux parties séparément : la rotation $R$ agit sur le bloc $A_0$, la translation $c$ modifie les termes linéaires et le terme constant.
:::

::::teorema{#invarianti-ortogonali titolo="Invariants orthogonaux"}
Soit $A$ la matrice d’un conique et que $A'$ soit la matrice du même conique après un mouvement rigide de conservation d’orientation. Alors
$$
\begin{cases}
\det A' = \det A \\[4pt]
\det A'_0 = \det A_0 \\[4pt]
\operatorname{tr} A'_0 = \operatorname{tr} A_0
\end{cases}
$$
Les trois nombres $I_3 = \det A$, $I_2 = \det A_0$ et $I_1 = \operatorname{tr} A_0$ sont appelés le **invariants orthogonaux** de la conique. Comme ils ne dépendent pas du cadre de référence, ils peuvent être calculés sur l’équation donnée et comparés à ceux de la forme canonique : la classification et le calcul direct de la forme canonique sont basés sur cela.

:::dimostrazione
La matrice $T$ est triangulaire, donc $\det T = \det R \cdot 1 = 1$. Par **multiplicabilité du déterminant**
$$
\det A' = \det T^T \cdot \det A \cdot \det T = \det A .
$$
Le bloc $2 \times 2$ de $A'$ est $A'_0 = R^T A_0 R$, et comme $R$ est orthogonal, nous avons $R^T = R^{-1}$, donc $A'_0 = R^{-1} A_0 R$ est similaire à $A_0$. Les matrices similaires ont la même caractéristique polynôme, donc elles ont le même déterminant et la même trace.
:::
::::

:::richiamo{titolo="Multiplicativité du déterminant"}
Si $A, B \in M_n(\mathbb{R})$, alors $\det(AB) = \det A \cdot \det B$.
:::

:::richiamo{titolo="Matrices semblables"}
Si $B = P^{-1} A P$ avec $P$ inversible, alors $p_B(\lambda) = p_A(\lambda)$, donc $\det B = \det A$ et $\operatorname{tr} B = \operatorname{tr} A$.
:::

## Réduction à la forme canonique

::::teorema{#forma-canonica-a-centro titolo="Forme canonique des coniques à centre"}
Soit un conique être donné avec les invariants $I_3$ et $I_2 \neq 0$, et soit $\lambda_1, \lambda_2$ les valeurs propres de $A_0$. Puis il existe un mouvement rigide de préservation d’orientation qui transforme l’équation du conique en
$$
\lambda_1 X^2 + \lambda_2 Y^2 + \frac{I_3}{I_2} = 0 .
$$
La rotation a comme colonnes les vecteurs propres de $A_0$ de la norme $1$ ; la translation déplace l’origine au point $(x_0, y_0)$ qui résout $A_0 c = -b$, appelé le **centre** de la conique. Le théorème donne la forme canonique en calculant seulement les invariants et les valeurs propres, sans effectuer la substitution.

:::dimostrazione
La matrice $A_0$ est symétrique, de sorte que par le **Théorème spectral** il existe une base orthonormale de $\mathbb{R}^2$ composée de vecteurs propres $u_1, u_2$ de $A_0$, associés à $\lambda_1$ et $\lambda_2$. La matrice $R$ avec les colonnes $u_1$ et $u_2$ est orthogonale et a un déterminant $\pm 1$ ; si elle est égale à $-1$, remplacer $u_2$ par $-u_2$, qui est encore un vecteur propre. $R^T A_0 R$ est alors la matrice diagonale avec les entrées $\lambda_1$ et $\lambda_2$.

Comme $\det A_0 = I_2 \neq 0$, le système $A_0 c = -b$ dispose d’une solution unique $c$. Avec ces choix de $R$ et $c$, la formule de la matrice après un mouvement rigide de préservation d’orientation donne
$$
A' = \begin{pmatrix}
\lambda_1 & 0 & 0 \\
0 & \lambda_2 & 0 \\
0 & 0 & f(x_0, y_0)
\end{pmatrix} ,
$$
donc l’équation dans les nouvelles coordonnées est $\lambda_1 X^2 + \lambda_2 Y^2 + f(x_0, y_0) = 0$. Par l’invariance du déterminant $I_3 = \det A' = \lambda_1 \lambda_2\, f(x_0, y_0) = I_2\, f(x_0, y_0)$, donc $f(x_0, y_0) = \dfrac{I_3}{I_2}$.
:::
::::

:::richiamo{titolo="Théorème spectral"}
Si $A_0 \in M_n(\mathbb{R})$ est symétrique, il existe une base orthonormale de $\mathbb{R}^n$ composée de vecteurs propres de $A_0$ ; la matrice $R$ qui a ces vecteurs comme colonnes est orthogonale et $R^T A_0 R$ diagonale.
:::

::::teorema{#forma-canonica-parabola titolo="Forme canonique de la parabole"}
Soit un conique être donné avec $I_2 = 0$ et $I_3 \neq 0$. Ensuite $I_1 \neq 0$ et il existe un mouvement rigide de préservation de l’orientation qui transforme l’équation en
$$
Y^2 = 2pX ,
\qquad
p = \sqrt{-\frac{I_3}{I_1^3}} ,
$$
c’est-à-dire, le conique est une **Parabole**. Le paramètre $p$ est obtenu à partir des invariants seuls ; la position du sommet et de l’axe nécessite plutôt le calcul en coordonnées, décrit dans la section sur la parabole.

:::dimostrazione
Puisque $\det A_0 = 0$ et $A_0$ n’est pas zéro, les valeurs propres de $A_0$ sont $0$ et $I_1 \neq 0$. Une rotation avec les colonnes $u_1 \in V_0$ et $u_2 \in V_{I_1}$ de la norme $1$ amène l’équation à la forme $I_1 Y^2 + 2\beta X + 2\gamma Y + \delta = 0$, avec matrice
$$
\begin{pmatrix}
0 & 0 & \beta \\
0 & I_1 & \gamma \\
\beta & \gamma & \delta
\end{pmatrix} ,
\qquad
\det = -I_1 \beta^2 .
$$
Par invariance $-I_1\beta^2 = I_3 \neq 0$, donc $\beta \neq 0$ et $\beta^2 = -\dfrac{I_3}{I_1}$. Compléter le carré en $Y$ et factoriser $2\beta$ dans les termes restants, une translation amène l’équation à $I_1 Y^2 + 2\beta X = 0$, c’est-à-dire $Y^2 = -\dfrac{2\beta}{I_1}\, X$. Jusqu’à une rotation à travers un angle plat, qui change le signe de $X$ et de $Y$, le coefficient est positif et égal
$$
2p = \frac{2|\beta|}{|I_1|} ,
\qquad
p = \frac{1}{|I_1|} \sqrt{-\frac{I_3}{I_1}} = \sqrt{-\frac{I_3}{I_1^3}} .
$$
:::
::::

:::osservazione{#procedura-riduzione titolo="Procédure de réduction"}
Pour réduire un conique à la forme canonique et le dessiner dans le plan d’origine, procéder comme suit.

- Écrire $A$ et $A_0$ et calculer $I_1$, $I_2$, $I_3$.
- Calculer les valeurs propres de $A_0$ et, pour chacune, un vecteur propre de la norme $1$ ; avec eux, former $R$, avec $\det R = 1$.
- Si $I_2 \neq 0$, résolvez le système déterminant le centre et écrivez $\lambda_1 X^2 + \lambda_2 Y^2 + \dfrac{I_3}{I_2} = 0$ ; en divisant par $-\dfrac{I_3}{I_2}$ les demi-axes peuvent être lus.
- Si $I_2 = 0$, écrivez $Y^2 = 2pX$ et déterminez l’axe et le sommet.

La nouvelle axe $X$ est la droite à travers le centre (ou le sommet) avec la direction de $u_1$ ; la nouvelle axe $Y$ a la direction de $u_2$.
:::

:::esempio{titolo="Une ellipse obtenue par rotation et translation"}
Soit $5x^2 - 4xy + 8y^2 - 2x - 28y - 7 = 0$. On a
$$
A = \begin{pmatrix}
5 & -2 & -1 \\
-2 & 8 & -14 \\
-1 & -14 & -7
\end{pmatrix} ,
\qquad
I_3 = -1296 ,
\qquad
I_2 = 36 ,
\qquad
I_1 = 13 .
$$
Le polynôme caractéristique de $A_0$ est $\lambda^2 - 13\lambda + 36 = (\lambda - 4)(\lambda - 9)$ ; les espaces propres sont $V_4 = \langle (2, 1) \rangle$ et $V_9 = \langle (-1, 2) \rangle$. Le système déterminant le centre $5x - 2y - 1 = 0$, $-2x + 8y - 14 = 0$ donne $(1, 2)$ et $\dfrac{I_3}{I_2} = -36$. D’où le mouvement rigide de préservation de l’orientation
$$
\begin{pmatrix} x \\ y \end{pmatrix}
= \frac{1}{\sqrt{5}} \begin{pmatrix} 2 & -1 \\ 1 & 2 \end{pmatrix} \begin{pmatrix} X \\ Y \end{pmatrix}
+ \begin{pmatrix} 1 \\ 2 \end{pmatrix}
$$
porte le conique à $4X^2 + 9Y^2 = 36$, c’est-à-dire à **ellipse** $\dfrac{X^2}{9} + \dfrac{Y^2}{4} = 1$, avec l’demi-grand axe $3$ le long de la droite $x - 2y + 3 = 0$ et l’demi-petit axe $2$ le long de la droite $2x + y - 4 = 0$.

::grafico{curve="1+(6*cos(t)-2*sin(t))/sqrt(5),2+(3*cos(t)+4*sin(t))/sqrt(5),0,6.29" segmenti="-2.13,0.43,4.13,3.57;0.105,3.79,1.895,0.21" vettori="1,2,1.894,2.447;1,2,0.553,2.894" etichette="1.55,1.95,u₁;0.3,2.45,u₂" punti="1,2,pieno" xmin=-2.5 xmax=4.5 ymin=-1 ymax=5 uguale=1 titolo="L’ellipse $5x^2 - 4xy + 8y^2 - 2x - 28y - 7 = 0$ : centre $(1, 2)$, axes de symétrie (en pointillés) dans les directions des vecteurs propres $u_1 = \dfrac{(2, 1)}{\sqrt{5}}$ et $u_2 = \dfrac{(-1, 2)}{\sqrt{5}}$"}

:::

## Classification des coniques

:::definizione{#conica-degenere titolo="Conique dégénérée"}
Un conique s’appelle **dégénéré** si $I_3 = \det A = 0$, **non dégénérés** si $\det A \neq 0$. Les coniques dégénérés sont des unions de deux droites, réelles ou complexes ; les non dégénérés sont des ellipses, des hyperboles et des paraboles. Le déterminant de la matrice $3 \times 3$ est donc le premier nombre à calculer.
:::

::::teorema{#classificazione-coniche titolo="Classification des coniques non dégénérées"}
Soit un conique être donné avec $I_3 \neq 0$.

- Si $I_2 > 0$, la conique est une **ellipse** : réel si $I_1 \cdot I_3 < 0$, imaginaire (sans vrais points) si $I_1 \cdot I_3 > 0$.
- Si $I_2 < 0$, le conique est une **hyperbole**.
- Si $I_2 = 0$, le conique est une **Parabole**.

Le critère utilise uniquement les déterminants et la trace, donc il reconnaît le conique sans le réduire. Pour $2x^2 - 4xy + 5y^2 + 2x - 6y + 1 = 0$, nous avons $I_3 = -5$, $I_2 = 6 > 0$ et $I_1 \cdot I_3 = 7 \cdot (-5) < 0$, donc la conique est un **une véritable ellipse**.

:::dimostrazione
Si $I_2 \neq 0$, par la forme canonique des coniques centraux, le conique a l’équation $\lambda_1 X^2 + \lambda_2 Y^2 = -\dfrac{I_3}{I_2}$, avec $\lambda_1 \lambda_2 = I_2$ et côté droit non nul.

Si $I_2 > 0$, les valeurs propres ont le même signe, qui est le signe de leur somme $I_1$, de sorte que le côté gauche a le signe de $I_1$ ou est zéro. Il y a des points réels si et seulement si $-\dfrac{I_3}{I_2}$ a le signe de $I_1$, c’est-à-dire puisque $I_2 > 0$, si et seulement si $I_1 I_3 < 0$ ; dans ce cas, en divisant par le côté droit, nous obtenons $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} = 1$.

Si $I_2 < 0$, les valeurs propres ont des signes opposés ; en divisant par le côté droit, les coefficients de $X^2$ et $Y^2$ sont un positif et un négatif, et nous obtenons une hyperbole avec axe transversal $X$ ou $Y$.

Si $I_2 = 0$, la revendication est la forme canonique de la parabole.
:::
::::

:::osservazione{#circonferenza-iperbole-equilatera titolo="Cercles et hyperboles équilatères"}
Deux cas particuliers peuvent être lus directement hors des coefficients.

- Une ellipse est un **cercle** si et seulement si $\lambda_1 = \lambda_2$, c’est-à-dire si $A_0$ est un multiple de l’identité : $a_{11} = a_{22}$ et $a_{12} = 0$.
- Une hyperbole est **rectangulaire** (asymptotes perpendiculaires, $a = b$) si et seulement si $\lambda_1 = -\lambda_2$, c’est-à-dire si $I_1 = a_{11} + a_{22} = 0$.

Par exemple $3x^2 - 8xy - 3y^2 + 2x + 14y - 13 = 0$ a $I_3 = 125 \neq 0$, $I_2 = -25 < 0$ et $I_1 = 0$, donc c’est une hyperbole rectangulaire.
:::

## Centre, axes et asymptotes

:::definizione{#centro-conica titolo="Centre d’une conique"}
Un point $C$ est un **centre** d’un conique si le conique est symétrique par rapport à $C$. Si $I_2 \neq 0$ le conique a un centre unique $(x_0, y_0)$, la solution du système
$$
\begin{cases}
a_{11}x + a_{12}y + a_{13} = 0 \\[4pt]
a_{12}x + a_{22}y + a_{23} = 0
\end{cases}
$$
c’est-à-dire de $A_0 c = -b$. En effet, translater l’origine en $(x_0, y_0)$, la formule de la matrice après un mouvement rigide de conservation d’orientation avec $R$ égal à la matrice identité montre que les termes linéaires disparaissent ; l’équation ne contient alors que des termes de degré $2$ et $0$, et est inchangée par la symétrie $(X, Y) \mapsto (-X, -Y)$. Pour cette raison, les ellipses et les hyperboles sont appelés **les coniques centraux**, alors que la parabole ($I_2 = 0$) n’a pas de centre.
:::

:::osservazione{#assi-di-simmetria titolo="Axes de symétrie"}
Les axes d’une ellipse qui n’est pas un cercle, ou d’une hyperbole, sont les droites à travers le centre parallèle aux vecteurs propres de $A_0$. Sous la forme canonique, ce sont les axes $X$ et $Y$, et le mouvement rigide de préservation d’orientation les ramène au plan d’origine. Si $(l, m)$ est un vecteur propre, l’axe a l’équation $m(x - x_0) - l(y - y_0) = 0$. Dans la forme canonique $\lambda_1 X^2 + \lambda_2 Y^2 = -\dfrac{I_3}{I_2}$, le carré de la semi-axe sur l’axe associé à $\lambda_i$ est égal à $-\dfrac{I_3}{I_2 \lambda_i}$, de sorte que dans l’ellipse l’axe associé à la valeur propre de la valeur absolue *plus petite* est l’axe principal. Dans l’hyperbole, l’axe transversal, qui contient les sommets, est celui associé à la valeur propre ayant le même signe que $-\dfrac{I_3}{I_2}$.
:::

:::osservazione{#asintoti-iperbole titolo="Asymptotes d’une hyperbole"}
Les asymptotes d’une hyperbole avec centre $(x_0, y_0)$ sont les droites à travers le centre avec direction $(l, m)$ de telle sorte que
$$
a_{11}l^2 + 2a_{12}lm + a_{22}m^2 = 0 ,
$$
c’est-à-dire les directions sur lesquelles la partie quadratique disparaît. La paire d’asymptotes possède l’équation $f(x, y) - f(x_0, y_0) = 0$, un conique dégénéré avec le même centre et les mêmes termes quadratiques. Sous forme canonique, cette règle donne $\lambda_1 X^2 + \lambda_2 Y^2 = 0$, c’est-à-dire les droites $Y = \pm \sqrt{-\dfrac{\lambda_1}{\lambda_2}}\, X$, qui sont les asymptotes $Y = \pm \dfrac{b}{a}\, X$ de la forme canonique.
:::

:::esempio{titolo="Une hyperbole équilatère"}
Le conique $xy - 1 = 0$ a $a_{12} = \dfrac{1}{2}$ et tous les autres coefficients zéro sauf $a_{33} = -1$, donc $I_3 = \dfrac{1}{4}$, $I_2 = -\dfrac{1}{4}$, $I_1 = 0$, c’est donc une **hyperbole rectangulaire**. Le centre est l’origine. Les valeurs propres de $A_0$ sont $\pm \dfrac{1}{2}$, avec les vecteurs propres $(1, 1)$ et $(-1, 1)$, de sorte que les axes sont les bisecteurs $y = x$ et $y = -x$. Comme $\dfrac{I_3}{I_2} = -1$, la forme canonique est
$$
\frac{1}{2}X^2 - \frac{1}{2}Y^2 = 1 ,
\qquad
\frac{X^2}{2} - \frac{Y^2}{2} = 1 ,
$$
avec des demi-axes $\sqrt{2}$. La condition pour les asymptotes est $lm = 0$, de sorte que les asymptotes sont les axes de coordonnées.

::grafico{f="1/x" segmenti="-3.2,-3.2,3.2,3.2;-3.2,3.2,3.2,-3.2" punti="1,1,pieno;-1,-1,pieno" xmin=-4 xmax=4 ymin=-3.5 ymax=3.5 uguale=1 titolo="L’hyperbole rectangulaire $xy = 1$ : axe transversal $y = x$ et axe $y = -x$ (en pointillés), sommets $(1, 1)$ et $(-1, -1)$, asymptote les axes de coordonnées"}

:::

## Axe et sommet de la parabole

:::osservazione{#asse-e-vertice-parabola titolo="Axe et sommet d’une parabole"}
Si $I_2 = 0$, la partie quadratique est un carré et, jusqu’à multiplier l’équation par $-1$, nous avons $a_{11}x^2 + 2a_{12}xy + a_{22}y^2 = (\alpha x + \beta y)^2$. Réécrire l’équation sous la forme
$$
(\alpha x + \beta y + t)^2 = \gamma x + \delta y + \varepsilon ,
$$
avec $t$ choisi de façon à ce que les droites $\alpha x + \beta y + t = 0$ et $\gamma x + \delta y + \varepsilon = 0$ soient perpendiculaires, c’est-à-dire $\alpha\gamma + \beta\delta = 0$. La première droite est alors l’**axe** de la parabole, la seconde la tangente au sommet, et le **sommet** leur intersection. La raison est que les distances signées des deux droites,
$$
Y = \frac{\alpha x + \beta y + t}{\sqrt{\alpha^2 + \beta^2}} ,
\qquad
X = \frac{\gamma x + \delta y + \varepsilon}{\sqrt{\gamma^2 + \delta^2}} ,
$$
sont des coordonnées dans un nouveau cadre de référence orthogonal cartésien, dans lequel l’équation devient $(\alpha^2 + \beta^2)\, Y^2 = \sqrt{\gamma^2 + \delta^2}\; X$, c’est-à-dire $Y^2 = 2pX$.
:::

:::esempio{titolo="Une parabole dont l’axe est une bissectrice"}
Soit $x^2 - 2xy + y^2 - 4x - 4y = 0$. Nous avons $I_2 = 0$, $I_1 = 2$ et $I_3 = -16$, donc c’est une **Parabole** avec $p = \sqrt{\dfrac{16}{8}} = \sqrt{2}$. La partie quadratique est $(x - y)^2$, et l’équation peut déjà être écrite
$$
(x - y)^2 = 4x + 4y ,
$$
avec les droites $x - y = 0$ et $x + y = 0$ perpendiculaires, puisque $1 \cdot 4 + (-1) \cdot 4 = 0$ ; donc $t = 0$. L’axe est la droite $y = x$, la tangente au sommet est $y = -x$ et le sommet est l’origine. Avec $X = \dfrac{x + y}{\sqrt{2}}$ et $Y = \dfrac{x - y}{\sqrt{2}}$, l’équation devient $2Y^2 = 4\sqrt{2}\, X$, c’est-à-dire $Y^2 = 2\sqrt{2}\, X$, en accord avec la valeur de $p$ obtenue à partir des invariants.

::grafico{curve="t^2/2+t,t^2/2-t,-5,5" segmenti="-1.5,-1.5,6.5,6.5;-2,2,2,-2" punti="0,0,pieno,V;4,0,pieno;0,4,pieno" xmin=-2.5 xmax=7 ymin=-2.5 ymax=7 uguale=1 titolo="La parabole $(x - y)^2 = 4(x + y)$ : axe $y = x$, tangent au sommet $y = -x$ (dassé) et sommet à l’origine"}

:::

## Coniques dégénérées et coniques à paramètre

::::teorema{#coniche-degeneri titolo="Classification des coniques dégénérées"}
Soit un conique être donné avec $I_3 = 0$.

- Si $I_2 < 0$, le conique est l’union de **deux droites réelles entrecroisées** au centre.
- Si $I_2 > 0$, le conique est l’union de deux droites conjuguées complexes, se croisant au centre, qui est son *seul* point réel.
- Si $I_2 = 0$, la conique est l’union de **deux droites parallèles**, réelle et distincte, conjuguée complexe, ou coïncidant ; ils coïncident si et seulement si $\operatorname{rk} A = 1$.

Pour écrire les deux droites, il faut noter le polynôme, par exemple en résolvant l’équation comme une équation du second degré dans l’une des deux variables, dont le discriminant s’avère être un carré parfait.

:::dimostrazione
Si $I_2 \neq 0$, la forme canonique est $\lambda_1 X^2 + \lambda_2 Y^2 = 0$. Avec des valeurs propres de signes opposés, les facteurs de gauche comme $\left( \sqrt{|\lambda_1|}\, X - \sqrt{|\lambda_2|}\, Y \right)\left( \sqrt{|\lambda_1|}\, X + \sqrt{|\lambda_2|}\, Y \right)$, un produit de deux facteurs linéaires réels ; avec des valeurs propres du même signe, la seule solution réelle est $X = Y = 0$. Si $I_2 = 0$, avec la rotation utilisée pour la parabole, l’équation devient $I_1 Y^2 + 2\beta X + 2\gamma Y + \delta = 0$ avec $-I_1 \beta^2 = I_3 = 0$, donc $\beta = 0$ et l’équation $I_1 Y^2 + 2\gamma Y + \delta = 0$ ne contient que $Y$ ; ses deux racines, réelles et distinctes, coïncidantes ou complexes, donnent deux droites $Y = \text{constante}$.
:::
::::

:::esempio{titolo="Deux droites sécantes"}
Le conique $x^2 - y^2 + 2x + 4y - 3 = 0$ a
$$
A = \begin{pmatrix}
1 & 0 & 1 \\
0 & -1 & 2 \\
1 & 2 & -3
\end{pmatrix} ,
\qquad
I_3 = 0 ,
\qquad
I_2 = -1 < 0 ,
$$
Il se compose donc de deux vraies droites entres les deux. La réalisation des carrés donne $(x + 1)^2 - (y - 2)^2 = 0$, et la différence des facteurs carrés comme
$$
(x - y + 3)(x + y - 1) = 0 .
$$
Les deux droites se rencontrent au centre $(-1, 2)$.

::grafico{f="x+3;1-x" punti="-1,2,pieno" xmin=-5 xmax=3 ymin=-2 ymax=5 uguale=1 titolo="Le dégénéré conique $x^2 - y^2 + 2x + 4y - 3 = 0$ : les droites $x - y + 3 = 0$ (en couleur) et $x + y - 1 = 0$ (en pointillés), entrelacant au centre $(-1, 2)$"}

:::

:::osservazione{#coniche-con-parametro titolo="Coniques avec un paramètre"}
Lorsque l’équation dépend d’un paramètre $k$, les invariants $I_3(k)$, $I_2(k)$ et $I_1(k)$ sont des polynômes dans $k$. On trouve les zéros de $I_3(k)$, qui donnent les coniques dégénérés, et l’étude du signe de $I_2(k)$ sépare les ellipses, les paraboles et les hyperboles ; pour les valeurs avec $I_2 > 0$, le signe de $I_1 I_3$ distingue les vraies ellipses de celles imaginaires. Les valeurs dégénérées de $k$ sont étudiées séparément, en les substituant dans l’équation.
:::

:::esempio
Pour $x^2 + 2kxy + y^2 - 1 = 0$, nous avons
$$
I_3 = k^2 - 1 ,
\qquad
I_2 = 1 - k^2 ,
\qquad
I_1 = 2 .
$$
Pour $k = \pm 1$, le conique est dégénéré et l’équation devient $(x \pm y)^2 = 1$, c’est-à-dire les deux droites parallèles $x \pm y = 1$ et $x \pm y = -1$. Pour $|k| < 1$, nous avons $I_2 > 0$ et $I_1 I_3 = 2(k^2 - 1) < 0$, donc un **une véritable ellipse**, qui pour $k = 0$ est le cercle $x^2 + y^2 = 1$. Pour $|k| > 1$, nous avons $I_2 < 0$, donc une **hyperbole**.
:::

## Quadriques et matrice associée

:::definizione{#quadrica titolo="Quadrique et matrice associée"}
Un **quadratique** est l’ensemble de points $(x, y, z)$ dans l’espace qui satisfont à une équation du second degré
$$
\begin{aligned}
&a_{11}x^2 + a_{22}y^2 + a_{33}z^2 + 2a_{12}xy + 2a_{13}xz + 2a_{23}yz \\[4pt]
&\quad + 2a_{14}x + 2a_{24}y + 2a_{34}z + a_{44} = 0 .
\end{aligned}
$$
Quant aux coniques, la **matrice associée** est la matrice symétrique $A = (a_{ij})$ de l’ordre $4$, et le $A_0$ est le bloc $3 \times 3$ des termes quadratiques :
$$
A = \begin{pmatrix}
a_{11} & a_{12} & a_{13} & a_{14} \\
a_{12} & a_{22} & a_{23} & a_{24} \\
a_{13} & a_{23} & a_{33} & a_{34} \\
a_{14} & a_{24} & a_{34} & a_{44}
\end{pmatrix} .
$$
Le quadrium s’appelle **dégénéré** si $\det A = 0$. Les invariants sous des mouvements rigides d’orientation sont $\det A$ et les valeurs propres de $A_0$, avec la même preuve que dans le cas des coniques.
:::

:::teorema{#forma-canonica-quadriche titolo="Forme canonique des quadriques"}
Qu’un quadrique soit donné avec la matrice $A$ et que $\lambda_1, \lambda_2, \lambda_3$ soit les valeurs propres de $A_0$.

- Si $\det A_0 \neq 0$, le quadriennal a un centre unique, la solution de $A_0 c = -b$ avec $b = (a_{14}, a_{24}, a_{34})^T$, et un mouvement rigide de conservation d’orientation l’amène à $\lambda_1 X^2 + \lambda_2 Y^2 + \lambda_3 Z^2 + \dfrac{\det A}{\det A_0} = 0$.
- Si $\det A_0 = 0$ et $\det A \neq 0$, alors $\operatorname{rk} A_0 = 2$ et, en dénotant par $\lambda_1, \lambda_2$ les valeurs propres non nulles, un mouvement rigide de préservation de l’orientation l’amène à $\lambda_1 X^2 + \lambda_2 Y^2 = 2qZ$, avec $q^2 = -\dfrac{\det A}{\lambda_1 \lambda_2}$.

La preuve répète celle pour les coniques avec la matrice du mouvement rigide de l’ordre $4$ qui préserve l’orientation : la rotation diagonale $A_0$ par le théorème spectral et la translation élimine les termes linéaires qui peuvent être éliminés. Le deuxième cas découle du calcul $\det A' = -\lambda_1 \lambda_2\, q^2$ pour la matrice de la forme $\lambda_1 X^2 + \lambda_2 Y^2 - 2qZ = 0$.
:::

## Classification des quadriques

:::definizione{#quadriche-non-degeneri titolo="Quadriques non dégénérées"}
Les quadriques non dégénérés, sous forme canonique avec $a, b, c > 0$, sont les suivants.

- **Ellipsoïde** : $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} + \dfrac{Z^2}{c^2} = 1$ ; les sections par des plans parallèles aux plans de coordonnées sont des ellipses, ou un seul point ou le jeu vide pour les plans plus loin du centre. Si deux demi-axes sont égaux, c’est un ellipsoïde de révolution, si les trois sont égaux, c’est une sphère.
- **Hyperboloïde d’une feuille** : $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} - \dfrac{Z^2}{c^2} = 1$ ; les sections avec $Z = \text{constante}$ sont des ellipses, celles avec $X = 0$ ou $Y = 0$ sont des hyperboles. C’est une surface connectée.
- **Hyperboloïde de deux feuilles** : $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} - \dfrac{Z^2}{c^2} = -1$ ; il n’a pas de points avec $|Z| < c$, donc il se compose de deux parties séparées.
- **Paraboloïde elliptique** : $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} = 2Z$ ; les sections avec $Z = \text{constante} > 0$ sont des ellipses.
- **Paraboloïde hyperbolique** (selle) : $\dfrac{X^2}{a^2} - \dfrac{Y^2}{b^2} = 2Z$ ; les sections avec $X = 0$ et avec $Y = 0$ sont des paraboles ouvrant dans des directions opposées.

Il y a aussi l’ellipsoïde imaginaire $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} + \dfrac{Z^2}{c^2} = -1$, sans vrais points.

::grafico{curve="1/cos(t),tan(t),-1.5,4.65;tan(t),1/cos(t),-1.5,4.65" segmenti="-3.5,-3.5,3.5,3.5;-3.5,3.5,3.5,-3.5" nomi="x,z" xmin=-4 xmax=4 ymin=-3.5 ymax=3.5 uguale=1 titolo="Sections par le plan $y = 0$ : l’hyperbole $x^2 - z^2 = 1$ de l’hyperboloïde d’une feuille $x^2 + y^2 - z^2 = 1$ (en couleur) et l’hyperbole $z^2 - x^2 = 1$ de l’hyperboloïde de deux feuilles $x^2 + y^2 - z^2 = -1$ (désorcelé) ; les droites $z = \pm x$ sont la section du cône $x^2 + y^2 = z^2$"}

::grafico{f="x^2/2;-x^2/2" nomi="x,z" xmin=-3 xmax=3 ymin=-3.5 ymax=3.5 uguale=1 titolo="La section parabolique hyperbolique $x^2 - y^2 = 2z$ : la section avec $y = 0$ est la parabole $z = \dfrac{x^2}{2}$ (en couleur), la section avec $x = 0$ est la parabole $z = -\dfrac{y^2}{2}$ (en pointillése, avec $y$ sur l’axe horizontal)"}

:::

:::definizione{#coni-e-cilindri titolo="Cônes et cylindres"}
Les quadriques dégénérés avec $\operatorname{rk} A = 3$ sont des cônes et des cylindres.

- **Cône**, si $\det A_0 \neq 0$ : $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} - \dfrac{Z^2}{c^2} = 0$, avec le sommet au centre. Si les valeurs propres de $A_0$ ont le même signe, l’équation $\lambda_1 X^2 + \lambda_2 Y^2 + \lambda_3 Z^2 = 0$ a le sommet comme seul point réel.
- **Cylindre**, si $\det A_0 = 0$ : l’équation canonique ne contient pas $Z$ et est celle d’un conique dans le plan $XY$, de sorte que le cylindre est **elliptique** $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} = 1$, **hyperbolique** $\dfrac{X^2}{a^2} - \dfrac{Y^2}{b^2} = 1$ ou **parabolique** $Y^2 = 2pX$, ou c’est le cylindre imaginaire $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} = -1$, sans vrais points.

Si $\operatorname{rk} A \leq 2$, le quadrium est une paire de plans, réels ou complexes, distincts ou coïncidants.
:::

::::teorema{#riconoscimento-quadriche titolo="Reconnaître les quadriques non dégénérées"}
Laisser un quadrium avec $\det A \neq 0$.

- Si $\det A_0 \neq 0$ et les valeurs propres de $A_0$ ont le même signe, le quadrique est un **ellipsoïde** : réel si $\det A < 0$, imaginaire si $\det A > 0$.
- Si $\det A_0 \neq 0$ et les valeurs propres de $A_0$ n’ont pas toutes le même signe, le quadrium est un **hyperboloïde** : d’une feuille si $\det A > 0$, de deux feuilles si $\det A < 0$.
- Si $\det A_0 = 0$, le quadrium est un **paraboloïde** : elliptique si $\det A < 0$, hyperbolique si $\det A > 0$.

Le signe de $\det A$ et les signes des valeurs propres sont donc suffisants pour reconnaître le quadrique. Pour $x^2 + 2y^2 + 2yz + 2z^2 - 4 = 0$, les valeurs propres de $A_0$ sont $1, 1, 3$, toutes du même signe, et $\det A = 3 \cdot (-4) = -12 < 0$, donc la forme canonique est $X^2 + Y^2 + 3Z^2 = 4$, un **Véritable ellipsoïde** de révolution.

:::dimostrazione
Si $\det A_0 \neq 0$, la forme canonique est $\lambda_1 X^2 + \lambda_2 Y^2 + \lambda_3 Z^2 = -h$ avec $h = \dfrac{\det A}{\det A_0}$, donc $\det A = \lambda_1 \lambda_2 \lambda_3\, h$. Changer le signe de l’équation entière, qui ne change pas le signe de $\det A$ parce que $A$ a ordre $4$, nous pouvons supposer qu’au moins deux valeurs propres sont positives. Avec trois valeurs propres positives, $\det A < 0$ est équivalent à $h < 0$, c’est-à-dire à un côté droit positif, donc à un vrai ellipsoïde ; $\det A > 0$ donne un côté droit négatif et aucun vrai point. Avec $\lambda_1, \lambda_2 > 0 > \lambda_3$, $\det A > 0$ est équivalent à $h < 0$, c’est-à-dire à $\lambda_1 X^2 + \lambda_2 Y^2 - |\lambda_3| Z^2 = |h| > 0$, qui est un hyperboloïde d’une feuille ; $\det A < 0$ donne un côté négatif de droite, donc un hyperboloïde de deux feuilles. Si $\det A_0 = 0$, de la forme canonique $\det A = -\lambda_1 \lambda_2\, q^2$, donc $\det A < 0$ est équivalent à $\lambda_1 \lambda_2 > 0$, paraboloïde elliptique, et $\det A > 0$ à $\lambda_1 \lambda_2 < 0$, paraboloïde hyperbolique.
:::
::::
