---
titolo: "Fonctions et courbes"
sommario: "Lire et transformer des courbes, déterminer les ensembles de définition et les ensembles images, composer des fonctions et chercher leurs réciproques. Résoudre des équations graphiquement et modéliser les coûts, les recettes et les bénéfices."
---

## Fonctions, ensembles de définition et ensembles images

:::definizione{#funzione titolo="Fonction"}
Supposons qu’un tarif de taxi dépende uniquement de la distance parcourue. Chaque distance correspond exactement à un tarif. Une **fonction** est une règle qui attribue à chaque nombre $x$ un nombre *un et un seul* donné $y$. Nous appelons $x$ les **variable indépendante** et $y$ les **variable dépendante**. On désigne habituellement une fonction par une lettre telle que $f$ et on écrit $y = f(x)$, en lisant « $y$ égale $f$ de $x$ ».

Supposons que le taxi facture un forfait de $3$ euros plus $2$ euros par kilomètre. Le tarif en euros pour un voyage de $x$ kilomètres est $f(x) = 2x + 3$. Pour trouver la **valeur** de la fonction à un nombre donné, remplacer ce nombre par $x$.
$$
f(4) = 2 \cdot 4 + 3 = 11.
$$
Un voyage $4$-kilomètre coûte $11$ euros.
:::

:::definizione{#intervalli titolo="Intervalles"}
Un **intervalle** est l’ensemble de nombres réels entre deux paramètres, ou l’ensemble de nombres réels plus ou moins qu’un seul paramètre. Un support carré comprend un paramètre et une entre parenthèses l’exclut.

| Notation | Valeurs de $x$ dans l’ensemble |
|---|---|
| $[2, 5]$ | $2 \leq x \leq 5$ |
| $(2, 5]$ | $2 < x \leq 5$ |
| $[0, +\infty)$ | $x \geq 0$ |
| $(-\infty, 1)$ | $x < 1$ |

Les symboles $+\infty$ et $-\infty$ sont lus « à l’infini positif » et « à l’infini négatif » et indiquent que l’intervalle n’a pas de point final de ce côté. Le symbole $\cup$ signifie « union ». Le jeu $(-\infty, 1) \cup (3, +\infty)$ contient tous les nombres inférieurs ou supérieurs à $1$ ou $3$.
:::

:::definizione{#dominio-e-immagine titolo="Ensemble de définition et ensemble image"}
L’**ensemble de définition** d’une fonction est l’ensemble des nombres $x$ pour lesquels la valeur $f(x)$ est définie. L’**ensemble image** est l’ensemble de toutes les valeurs $y$ que la fonction prend comme $x$ varie sur son domaine.

Le domaine de $f(x) = x^2$ est le jeu de $\mathbb{R}$ de tous les nombres réels car chaque nombre réel peut être au carré. Chaque carré est non négatif, et chaque $y \geq 0$ est le carré de $\sqrt{y}$. La plage est donc $[0, +\infty)$.

Sauf indication contraire, le domaine se compose de tous les nombres réels pour lesquels la formule est définie. Le contexte peut le restreindre davantage. Dans l’exemple de tarif de taxi, $f(x) = 2x + 3$, la distance doit satisfaire $x \geq 0$, donc le domaine est $[0, +\infty)$ et la plage est $[3, +\infty)$.
:::

:::definizione{#grafico titolo="Courbe représentative d’une fonction"}
Un point du plan cartésien est identifié par deux coordonnées $(x; y)$. Lire le premier, l’**abscisse**, sur l’axe horizontal $x$ et le second, l’**ordonnée**, sur l’axe vertical $y$. La **courbe** d’une fonction $f$ est le jeu de points $(x; f(x))$ car $x$ varie sur le domaine. Ainsi, un point $(a; b)$ se trouve sur le graphique lorsque $b = f(a)$.

Pour $f(x) = 2x + 3$, le point $(4; 11)$ se trouve sur le graphique parce que $f(4) = 11$. Le point $(1; 6)$ se trouve hors du graphique parce que $f(1) = 5$.

Lire le domaine sur l’axe $x$ et la plage sur l’axe $y$. Chaque entrée $x$ a exactement une sortie $f(x)$, de sorte que toute droite verticale corresponde au graphique au plus une fois. Un cercle échoue à cet essai parce que deux points peuvent avoir la même coordination horizontale. Par exemple, $(0; 1)$ et $(0; -1)$ sont tous les deux situés sur le cercle centré à l’origine avec le rayon $1$.
:::

## Lecture graphique

:::definizione{#zeri-e-segno titolo="Zéros, signe et intersections avec les axes"}
Un **zéro** d’une fonction $f$ est un nombre $x$ dans le domaine tel que $f(x) = 0$. Les zéros sont les coordonnées horizontales des points où le graphique rencontre l’axe $x$. La fonction est **positive** pour les valeurs de $x$ où le graphique se trouve au-dessus de l’axe $x$ et **négative** où il se trouve au-dessous.

Le graphique se croise dans l’axe $y$ à $(0; f(0))$ si $0$ appartient au domaine. Autrement, il n’y a pas de telle intersection.

Pour $f(x) = 2x - 6$, la résolution $2x - 6 = 0$ donne le zéro $x = 3$. Le graphique correspond à l’axe $x$ à $(3; 0)$ et à l’axe $y$ à $(0; -6)$ parce que $f(0) = -6$. La fonction est positive pour $x > 3$ et négative pour $x < 3$.
:::

:::definizione{#crescenza titolo="Fonctions croissantes et décroissantes"}
Une fonction est **croissante** sur un intervalle si chaque paire d’entrées $x_1 < x_2$ dans l’intervalle satisfait $f(x_1) < f(x_2)$. Son graphique s’élève de gauche à droite. La fonction est **décroissante** si $f(x_1) > f(x_2)$ pour chaque paire de ce genre. Son graphique tombe alors de gauche à droite.

La fonction $f(x) = x^2$ diminue sur $(-\infty, 0]$ et augmente sur $[0, +\infty)$. Par exemple, le passage au carré des deux membres de $-3 < -1$ inverse l’inégalité, donnant $9 > 1$, tandis que le passage au carré des deux membres de $1 < 3$ le préserve, donnant $1 < 9$.
:::

:::definizione{#massimi-e-minimi titolo="Maxima et minima"}
Le **maximum** d’une fonction est sa plus grande valeur et le **minimum** sa plus petite. Un nombre $x$ auquel la fonction atteint son maximum est appelé un **point où le maximum est atteint**. Au point le plus élevé du graphique, la coordonnée verticale est le maximum et la coordonnée horizontale est un maximisateur. Un **maximum local** est une valeur au moins aussi grande que toutes les valeurs voisines. Un pic où le graphique monte puis tombe est un exemple. Les définitions correspondantes pour les minima utilisent les valeurs les plus basses.

La fonction $f(x) = x^2$ a un minimum de $0$ à $x = 0$. Il n’a pas de maximum parce que ses valeurs peuvent être arbitrairement grandes. Rappelez-vous qu’un maximum est une valeur de $y$, alors que l’entrée à laquelle il se produit est une valeur de $x$.
:::

:::esempio{titolo="Étude complète d’une courbe"}
Pour dessiner le graphique de $f$, joignez les points $(-4; -1)$, $(-2; 1)$, $(1; -2)$ et $(4; 4)$ dans cet ordre avec des segments en ligne droite.

::grafico{linee="-4,-1 -2,1 1,-2 4,4" punti="-4,-1;-2,1;1,-2;4,4;-3,0;-1,0;2,0" segmenti="-2,0,-2,1;0,-2,1,-2;4,0,4,4;0,4,4,4" xmin=-5 xmax=5 ymin=-3 ymax=5 titolo="Le graphique de $f$ a des zéros $-3$, $-1$ et $2$, un minimum de $-2$ et un maximum de $4$"}

- Les coordonnées horizontales passent de $-4$ à $4$, donc le domaine est $[-4, 4]$. Les coordonnées verticales s’exécutent de $-2$ à $4$, donc la plage est $[-2, 4]$.
- Le graphique croise l’axe $x$ aux trois zéros $-3$, $-1$ et $2$.
- Le graphique se trouve au-dessus de l’axe $x$ pour $-3 < x < -1$ et $2 < x \leq 4$, donc la fonction est positive là-bas. Il est négatif pour $-4 \leq x < -3$ et $-1 < x < 2$.
- La fonction augmente sur $[-4, -2]$ et $[1, 4]$ et diminue sur $[-2, 1]$.
- Le maximum est $4$ à $x = 4$, et le minimum est $-2$ à $x = 1$. À $x = -2$, la fonction a un maximum local de $1$, ce qui est inférieur au maximum global de $4$.
:::

## Fonctions élémentaires et courbes représentatives

:::definizione{#funzione-lineare titolo="Fonction affine"}
Une **fonction affine** est de la forme $f(x) = mx + q$, où $m$ et $q$ sont deux nombres donnés. Son graphique est une droite. Le nombre $q$ est la valeur $f(0)$, c’est-à-dire l’ordonnée du point d’intersection de la droite avec l’axe $y$. Le nombre $m$ est la **pente** et donne le changement de $y$ lorsque $x$ augmente de $1$. La fonction augmente si $m > 0$, diminuant si $m < 0$ et constante si $m = 0$.

Compte tenu de deux points distincts sur le graphique, $(x_1; y_1)$ et $(x_2; y_2)$, diviser le changement de la coordonnée verticale par le changement de la coordonnée horizontale pour trouver la pente.
$$
m = \frac{y_2 - y_1}{x_2 - x_1}.
$$
Si une fonction linéaire satisfait $f(2) = 3$ et $f(6) = 5$, alors $m = \dfrac{5 - 3}{6 - 2} = \dfrac{1}{2}$. Substituant la première condition, $f(2) = 3$, donne $\dfrac{1}{2} \cdot 2 + q = 3$, donc $q = 2$ et $f(x) = \dfrac{1}{2}x + 2$. Pour plus d’informations sur les équations des droites droites, voir le chapitre sur la géométrie analytique.
:::

:::definizione{#funzione-quadratica titolo="Fonction polynôme du second degré"}
Une **fonction polynôme du second degré** a la forme $f(x) = ax^2 + bx + c$, avec $a \neq 0$. Son graphique est une parabole avec un axe vertical. Si $a > 0$, la parabole s’ouvre vers le haut et son point le plus bas est le **sommet**. Si $a < 0$, la parabole est tournée vers le bas et son sommet en est le point le plus haut. L’abscisse du sommet est donnée par
$$
x_V = -\frac{b}{2a}
$$
et sa coordonnée verticale est $f(x_V)$. Les zéros résolvent l’équation $ax^2 + bx + c = 0$. La parabole est symétrique par rapport à la verticale passant par son sommet. S’il y a deux zéros, $x_V$ est donc leur moyenne.

Pour $f(x) = x^2 - 4x + 3$, on obtient $x_V = \dfrac{4}{2} = 2$ et $f(2) = 4 - 8 + 3 = -1$. Le sommet est donc $(2; -1)$. Comme $a = 1 > 0$, le minimum est $-1$ et la plage est $[-1, +\infty)$. Les zéros sont $1$ et $3$, dont la moyenne est $2$.

::grafico{f="x^2-4*x+3" punti="2,-1;1,0;3,0;0,3" etichette="2.15,-1.6,V" xmin=-1.5 xmax=5.5 ymin=-2 ymax=6 titolo="La parabole $y = x^2 - 4x + 3$ a pour sommet $V(2; -1)$ et pour zéros $1$ et $3$. Il répond à l’axe $y$ à $(0; 3)$"}
:::

:::definizione{#funzione-valore-assoluto titolo="Fonction valeur absolue"}
La **valeur absolue** d’un nombre est sa distance de zéro.
$$
|x| = \begin{cases} x & \text{si } x \geq 0\\ -x & \text{si } x < 0 \end{cases}
$$
Le graphique se compose de deux rayons se rencontrant à l’origine. Il suit la droite $y = x$ pour $x \geq 0$ et la droite $y = -x$ pour $x < 0$. Le domaine est $\mathbb{R}$, la plage est $[0, +\infty)$ et le minimum est $0$, atteint à $x = 0$. La fonction $f(x) = |x - 3|$ atteint son minimum de $0$ à $x = 3$, où $x - 3$ est zéro.
:::

:::definizione{#funzioni-potenza-e-radice titolo="Fonctions puissances et racines"}
Considérer une **fonction puissance** de la forme $f(x) = x^n$, où $n$ est un entier supérieur ou égal à $2$. Son domaine est $\mathbb{R}$ et l’allure de la courbe dépend de la parité de l’exposant.

- Si $n$ est pair, toutes les images sont positives ou nulles et l’ensemble image est $[0, +\infty)$. La fonction diminue pour $x \leq 0$ et augmente pour $x \geq 0$, comme pour $y = x^2$.
- Si $n$ est impair, la fonction est croissante sur tout $\mathbb{R}$, négative pour $x < 0$ et son ensemble image est $\mathbb{R}$, comme dans l’exemple $y = x^3$.

La fonction **racine carrée** $f(x) = \sqrt{x}$ a le domaine $[0, +\infty)$ et la plage $[0, +\infty)$. Il est en augmentation et son graphique passe par $(0; 0)$, $(1; 1)$, $(4; 2)$ et $(9; 3)$. Comme $x$ augmente de $4$ à $9$, la valeur de la fonction augmente d’une seule unité.

::grafico{f="x^2;x^3" punti="1,1;-1,1;-1,-1" xmin=-2.5 xmax=2.5 ymin=-4 ymax=5 titolo="Les graphiques de $y = x^2$ et $y = x^3$ passent tous les deux par l’origine et le point $(1; 1)$. À $x = -1$, les fonctions prennent les valeurs $1$ et $-1$, respectivement"}
:::

:::definizione{#proporzionalita-inversa titolo="Proportionnalité inverse"}
Deux quantités positives sont inversement proportionnelles lorsque leur produit est un $k$ constant. La fonction correspondante est :
$$
f(x) = \frac{k}{x}, \qquad k \neq 0.
$$
Le domaine complet de cette formule est l’ensemble de tous les nombres réels non nul, $(-\infty, 0) \cup (0, +\infty)$. Le graphique est une **hyperbole** avec deux branches. Il ne rencontre jamais un axe parce que $x$ ne peut pas être zéro et une fraction avec le numérateur $k \neq 0$ ne peut pas égaler zéro. Une **asymptote** est une droite qu’une courbe approche arbitrairement de près, car un point de la courbe se déplace vers l’infini. Ici, les deux axes sont asymptotes. Si $k > 0$, la fonction diminue sur chacun des deux intervalles dans son domaine.

Avec un budget de $600$ euros et un prix de $x$ euros par article, vous pouvez acheter des articles $f(x) = \dfrac{600}{x}$ lorsque la division est exacte. À $20$ euros chacun vous pouvez acheter des articles $30$, et à $40$ euros chacun vous pouvez acheter $15$. Le doublement du prix réduit de moitié la quantité.

::grafico{f="4/x" punti="1,4;2,2;4,1;-1,-4;-2,-2;-4,-1" xmin=-5 xmax=5 ymin=-5 ymax=5 titolo="A chaque point de l’hyperbole $y = \dfrac{4}{x}$, le produit des coordonnées est $4$"}
:::

:::definizione{#esponenziale-e-logaritmo titolo="Fonctions exponentielles et logarithmiques"}
Soit $a$ soit un nombre positif autre que $1$. La **fonction exponentielle** avec la base $a$ est $f(x) = a^x$. Le **logarithme** à la base $a$ d’un nombre positif $x$, écrit $\log_a x$, est l’exposant auquel vous devez augmenter $a$ pour obtenir $x$. Par exemple, $\log_2 8 = 3$ parce que $2^3 = 8$. La **fonction logarithmique** est $g(x) = \log_a x$.

| | $y = a^x$ | $y = \log_a x$ |
|---|---|---|
| Ensemble de définition | $\mathbb{R}$ | $(0, +\infty)$ |
| Ensemble image | $(0, +\infty)$ | $\mathbb{R}$ |
| Point de la courbe | $(0; 1)$, parce que $a^0 = 1$ | $(1; 0)$, parce que $\log_a 1 = 0$ |
| Si $a > 1$ | croissante | croissante |
| Si $0 < a < 1$ | décroissante | décroissante |

La fonction exponentielle est toujours positive, donc elle n’a pas de zéros. La fonction logarithmique n’a qu’un zéro, $x = 1$. Le chapitre sur les exponentiels et les logarithmes couvre leurs propriétés, équations et inégalités.

::grafico{f="2^x;x;log(x)/log(2)" legenda="y = 2^x;y = x;y = \log_2 x" punti="0,1;1,0;1,2;2,1" uguale=1 xmin=-4 xmax=6 ymin=-2.5 ymax=4.5 titolo="Les graphiques de $y = 2^x$ et $y = \log_2 x$ sont symétriques à propos de la droite $y = x$"}
:::

## Ensemble de définition d’une fonction

:::teorema{#condizioni-di-esistenza titolo="Conditions de définition"}
Les trois opérations suivantes ne sont définies que pour certains nombres réels. Chaque **restriction** est placé sur l’expression $A(x)$ à laquelle il s’applique.

| Expression | Condition | Justification |
|---|---|---|
| une fraction avec le dénominateur $A(x)$ | $A(x) \neq 0$ | la division par zéro n’est pas définie |
| une racine d’indice pair comme $\sqrt{A(x)}$ | $A(x) \geq 0$ | une puissance paire d’un nombre réel est toujours positive ou nulle |
| un logarithme $\log_a A(x)$ | $A(x) > 0$ | chaque véritabla puissance d’une base positive est positif |

Les sommes, les produits, les puissances d’exposant entier positif, les racines d’indice impair et les exponentielles de base strictement positive sont définis pour tout réel. Le domaine se compose de tous les nombres qui satisfont à chaque restriction dans la formule.

- Pour $f(x) = \dfrac{x + 1}{x^2 - 9}$, nous avons besoin de $x^2 - 9 \neq 0$, donc $x \neq -3$ et $x \neq 3$. Le domaine est $(-\infty, -3) \cup (-3, 3) \cup (3, +\infty)$. Le numérateur peut être zéro. En fait, $-1$ appartient au domaine et $f(-1) = 0$.
- Pour $g(x) = \sqrt{6 - 2x}$, la condition est $6 - 2x \geq 0$, c’est-à-dire $x \leq 3$. Le domaine est $(-\infty, 3]$.
- Pour $h(x) = \log_2 (x - 5)$, la condition est $x - 5 > 0$. Le domaine est $(5, +\infty)$.
:::

:::esempio{titolo="Plusieurs conditions dans une même expression"}
Si plusieurs opérations imposent des restrictions, résoudre les conditions ensemble comme un système. Pour $f(x) = \dfrac{\sqrt{x + 2}}{x - 1}$, le radicande doit être non négatif et le dénominateur non nul.
$$
\begin{cases} x + 2 \geq 0\\ x - 1 \neq 0 \end{cases} \quad\Longrightarrow\quad \begin{cases} x \geq -2\\ x \neq 1 \end{cases}
$$
La flèche $\Longrightarrow$ signifie « implique ». Le domaine est $[-2, 1) \cup (1, +\infty)$.

Si le dénominateur est une racine carrée, le radicande doit être positif ou nul pour que la racine existe, mais il ne peut pas être nul. Il doit donc être strictement positif. Pour $g(x) = \dfrac{1}{\sqrt{4 - x}}$, la condition est $4 - x > 0$ et le domaine est $(-\infty, 4)$.
:::

:::attenzione
Déterminer le domaine dans la formule originale avant de simplifier. Pour $x \neq 2$, la fonction $f(x) = \dfrac{x^2 - 4}{x - 2}$ est égale à $x + 2$ parce que $x^2 - 4 = (x - 2)(x + 2)$. La valeur $2$ est toujours exclue car elle fait zéro dénominateur original.
:::

## Symétries et transformations de courbes

:::definizione{#funzioni-pari-e-dispari titolo="Fonctions paires et impaires"}
Supposons que l’ensemble de définition de $f$ soit symétrique par rapport à zéro. Pour tout $x$ de cet ensemble, $-x$ lui appartient donc aussi.

- Une fonction est **paire** si $f(-x) = f(x)$ pour tout $x$ de son domaine de définition. Sa courbe est symétrique par rapport à l’axe $y$.
- Une fonction est **impaire** si $f(-x) = -f(x)$ pour tout $x$ de son ensemble de définition. Sa courbe est symétrique par rapport à l’origine du repère.

Pour reconnaître une symétrie, on calcule $f(-x)$ et on compare le résultat à $f(x)$ et à $-f(x)$.

- Pour $f(x) = x^4 - 3x^2$, on obtient $f(-x) = (-x)^4 - 3(-x)^2 = x^4 - 3x^2$. La fonction $f$ est donc paire.
- Pour $g(x) = x^3 - 5x$, on obtient $g(-x) = -x^3 + 5x = -g(x)$. La fonction $g$ est donc impaire.
- Pour $h(x) = x^2 + x$, nous avons $h(1) = 2$ et $h(-1) = 0$. Comme $h(-1)$ diffère à la fois de $h(1)$ et de $-h(1)$, la fonction $h$ n’est ni paire ni impaire.

Un polynôme dont les exposants sont tous pairs, y compris l’exposant zéro d’un éventuel terme constant, définit une fonction paire. Un polynôme dont les exposants sont tous impairs définit une fonction impaire.
:::

:::teorema{#traslazioni titolo="Translations d’une courbe"}
Soit $k$ soit positif. Chaque fonction du tableau comporte un graphique obtenu en déplaçant le graphique de $y = f(x)$ sans changer sa forme.

| Fonction | Déplacement du graphique de $f$ |
|---|---|
| $y = f(x) + k$ | $k$ unités en haut |
| $y = f(x) - k$ | Unités $k$ en baisse |
| $y = f(x - k)$ | $k$ unités à droite |
| $y = f(x + k)$ | Unités $k$ à gauche |

Dans les deux premières lignes, chaque coordonnées verticales augmente ou diminue de $k$. Dans la troisième ligne, la fonction $f(x - k)$ évaluée à $x$ donne la même valeur que $f$ évaluée à $x - k$. Chaque point du graphique de $f$ déplace donc les unités $k$ à droite.

Pour le graphique $y = |x - 2| + 1$, déplacez le graphique de $y = |x|$ par $2$ vers la droite et $1$ vers le haut. Le point $(0; 0)$, où $|x|$ atteint son minimum, passe à $(2; 1)$. Le minimum de $|x - 2| + 1$ est donc $1$, atteint à $x = 2$.

::grafico{f="abs(x-2)+1;abs(x)" legenda="y = |x - 2| + 1;y = |x|" punti="0,0;2,1" vettori="0,0,2,1" xmin=-4 xmax=6 ymin=-1 ymax=6 titolo="Le graphique de $y = |x|$ (en pointillés) et sa translation $y = |x - 2| + 1$"}
:::

:::teorema{#simmetrie-del-grafico titolo="Symétries par rapport aux axes et valeur absolue"}
- Pour le graphique $y = -f(x)$, refléter le graphique de $f$ dans l’axe $x$. Chaque coordonnée verticale change de signe. Par exemple, le graphique de $y = -x^2$ est une parabole qui s’ouvre vers le bas.
- Pour le graphique $y = f(-x)$, refléter le graphique de $f$ dans l’axe $y$. Par exemple, le graphique de $y = 2^{-x}$, équivalent à $y = \left(\dfrac{1}{2}\right)^x$, est la réflexion du graphique de $y = 2^x$ sur l’axe vertical.
- Le graphique de $y = |f(x)|$ est d’accord avec celui de $f$ où que ce soit $f(x) \geq 0$. Reflètez toutes les parties sous l’axe $x$ dans l’axe $x$. Par exemple, $x^2 - 4$ est égal à $-4$ à $x = 0$, alors $|x^2 - 4|$ est égal à $4$ à $x = 0$.
:::

## Fonctions composées et fonctions réciproques

:::definizione{#funzione-composta titolo="Fonction composée"}
La **fonction composée** de $f$ et $g$ est obtenu en appliquant les deux fonctions l’une après l’autre. Il est indiqué par $g \circ f$, lire « $g$ composé de $f$ » et est défini par
$$
(g \circ f)(x) = g(f(x)).
$$
D’abord évaluer $f(x)$, puis appliquer $g$ au résultat. Pour $f(x) = x + 3$ et $g(x) = x^2$ nous obtenons
$$
g(f(x)) = (x + 3)^2, \qquad f(g(x)) = x^2 + 3.
$$
À $x = 1$, la première expression donne $16$ et la seconde $4$. L’ordre de composition est en jeu.

Une réduction de $20\%$ sur un prix de $x$ euros est représentée par $s(x) = 0{,}8x$, et un bon d’achat d’une valeur de $10$ euros par $b(x) = x - 10$. Pour un article au prix de $100$ euros, appliquer la réduction d’abord et ensuite le bon donne un prix final de $b(s(100)) = 80 - 10 = 70$ euros. L’utilisation du bon d’achat d’abord et l’application ensuite la réduction donne $s(b(100)) = 0{,}8 \cdot 90 = 72$ euros.
:::

:::definizione{#funzione-inversa titolo="Fonction réciproque"}
Une fonction $f$ est **bijective sur son image** si elle attribue des valeurs distinctes à des nombres distincts dans son domaine. Dans ce cas, chaque $y$ de la gamme provient d’un $x$. La **fonction réciproque**, indiqué par $f^{-1}$, carte $y$ retour à ce nombre $x$. Par conséquent, pour chaque $x$ du domaine, nous avons $f^{-1}(f(x)) = x$.

Pour trouver l’inverse, écrivez $y = f(x)$, résolvez pour $x$ en termes de $y$ et échangez ensuite les noms des variables. Pour $f(x) = 2x - 6$, nous obtenons
$$
\begin{aligned}
y &= 2x - 6\\[6pt]
x &= \frac{y + 6}{2}\\[6pt]
f^{-1}(x) &= \frac{x + 6}{2}
\end{aligned}
$$
Nous pouvons vérifier cela avec une entrée spécifique. Nous avons $f(5) = 4$ et $f^{-1}(4) = \dfrac{4 + 6}{2} = 5$.

Si le point $(a; b)$ se trouve sur le graphique de $f$, alors $(b; a)$ se trouve sur le graphique de $f^{-1}$. Les graphiques sont donc symétriques à propos de la droite $y = x$. Par exemple, la fonction exponentielle $a^x$ et la fonction logarithmique $\log_a x$ sont inverses l’une de l’autre.

La fonction $f(x) = x^2$ avec le domaine $\mathbb{R}$ n’est pas inversible car $f(3) = f(-3) = 9$. Restreindre son domaine à $[0, +\infty)$ le rend inversible, avec l’inverse $\sqrt{x}$.

::grafico{f="sqrt(x);x" curve="t,t^2,0,2.1" legenda="y = \sqrt{x};y = x;y = x^2" punti="2,4;4,2;1,1" uguale=1 xmin=-0.5 xmax=6.5 ymin=-0.5 ymax=4.5 titolo="Pour $x \geq 0$, les graphiques de $y = x^2$ et $y = \sqrt{x}$ sont symétriques à propos de la droite $y = x$. Le point $(2; 4)$ correspond au point $(4; 2)$"}
:::

:::attenzione
Le symbole $f^{-1}$ indique la fonction réciproque. La $\dfrac{1}{f(x)}$ réciproque est une opération différente. Pour $f(x) = 2x - 6$, nous avons $f^{-1}(4) = 5$, alors que $\dfrac{1}{f(4)} = \dfrac{1}{2}$.
:::

## Résolution graphique d’équations et d’inéquations

:::teorema{#risoluzione-grafica titolo="Lire sur les courbes les solutions d’une équation ou d’une inéquation"}
Dessiner les graphiques de $f$ et $g$ sur les mêmes axes de coordonnées.

- Les solutions de $f(x) = g(x)$ sont les coordonnées horizontales des points où se rencontrent les graphiques.
- Les solutions de $f(x) > g(x)$ sont les valeurs de $x$ pour lesquelles le graphique de $f$ se situe au-dessus de celui de $g$.
- Les solutions de $f(x) < g(x)$ sont les valeurs de $x$ pour lesquelles le graphique de $f$ se trouve en dessous de celui de $g$.

A une intersection, les fonctions ont la même valeur, de sorte que la coordonnée horizontale satisfait $f(x) = g(x)$.

La parabole $y = x^2$ et la droite $y = x + 2$ se croisent aux $(-1; 1)$ et $(2; 4)$, de sorte que l’équation $x^2 = x + 2$ a des solutions $x = -1$ et $x = 2$. Entre les intersections, la parabole se trouve sous la droite, de sorte que la solution de $x^2 < x + 2$ est $(-1, 2)$. La solution de $x^2 > x + 2$ est $(-\infty, -1) \cup (2, +\infty)$.

::grafico{f="x^2;x+2" punti="-1,1;2,4" segmenti="-1,0,-1,1;2,0,2,4" xmin=-3.5 xmax=3.5 ymin=-1 ymax=7 titolo="La parabole $y = x^2$ et la droite $y = x + 2$ se croisent en points avec les coordonnées horizontales $-1$ et $2$"}

Les solutions de $f(x) = k$, où $k$ est une constante, sont les coordonnées horizontales des points où le graphique de $f$ rencontre la droite horizontale $y = k$.
:::

:::esempio{titolo="Nombre de solutions d’une équation"}
Un graphique peut révéler combien de solutions une équation a même quand il n’y a pas de formule simple pour les trouver.

Dans l’équation $2^x = 3 - x$, la fonction $2^x$ augmente et $3 - x$ diminue, de sorte que leurs graphiques se croisent au plus une fois. $x = 1$ des deux côtés est égal à $2$, donc $x = 1$ est la seule solution.

Pour résoudre $x^2 - 4x + 3 = k$, compter les intersections de la droite horizontale $y = k$ avec la parabole à ouverture vers le haut dont le sommet est $(2; -1)$. Il y a deux solutions si $k > -1$, une si $k = -1$ et aucune si $k < -1$.
:::

## Fonctions utilisées en économie

:::definizione{#costo-ricavo-profitto titolo="Coût, recette et bénéfice"}
Une entreprise produit et vend $q$ unités d’un bien, avec $q \geq 0$.

- Le **Coût total** $C(q)$ est la somme des **coûts fixes**, tels que le loyer, et des **coûts variables**, qui dépendent de la quantité produite. Si le coût variable par unité est constant et vaut $c$, alors $C(q) = F + c \cdot q$, où $F$ représente les coûts fixes.
- La **Recette** $R(q)$ correspond au montant des ventes. Si le prix de vente unitaire vaut $p$, on a $R(q) = p \cdot q$.
- Le **Bénéfice** $P(q)$ est la différence entre la recette et le coût total, soit $P(q) = R(q) - C(q)$. Un bénéfice négatif correspond à une perte.

Avec des coûts fixes de $2\,000$ euros, un coût unitaire de $6$ euros et un prix de vente de $10$ euros par unité, on obtient
$$
\begin{aligned}
C(q) &= 2\,000 + 6q\\[6pt]
R(q) &= 10q\\[6pt]
P(q) &= 10q - (2\,000 + 6q) = 4q - 2\,000
\end{aligned}
$$
Pour $q = 300$, le bénéfice vaut $4 \cdot 300 - 2\,000 = -800$ euros, ce qui correspond à une perte de $800$ euros. Pour $q = 800$, le bénéfice s’élève à $1\,200$ euros.
:::

:::definizione{#punto-di-pareggio titolo="Seuil de rentabilité"}
Le **seuil de rentabilité** correspond à la quantité pour laquelle la recette est égale au coût total et le bénéfice est donc nul. On le détermine en résolvant $R(q) = C(q)$. Pour $C(q) = 2\,000 + 6q$ et $R(q) = 10q$ nous obtenons
$$
\begin{aligned}
10q &= 2\,000 + 6q\\[6pt]
4q &= 2\,000\\[6pt]
q &= 500
\end{aligned}
$$
Sur le graphique, le seuil de rentabilité est l’abscisse du point d’intersection des courbes de la recette et du coût total. Pour $q < 500$, la courbe du coût se situe au-dessus de celle de la recette et l’entreprise subit une perte. Pour $q > 500$, la recette dépasse le coût et l’entreprise réalise un bénéfice.

Chaque unité vendue contribue à hauteur de $p - c$ à la couverture des coûts fixes, à condition que $p > c$. Le seuil de rentabilité est atteint lorsque ces contributions couvrent tous les coûts fixes. On a donc
$$
q = \frac{F}{p - c} = \frac{2\,000}{10 - 6} = 500.
$$

::grafico{f="2000+6*x;10*x" legenda="C(q) = 2\,000 + 6q;R(q) = 10q" punti="500,5000" segmenti="500,0,500,5000;0,5000,500,5000" nomi="q (unités),euros" xmin=0 xmax=1000 ymin=0 ymax=10000 titolo="Coût total et recette en euros. Les deux courbes se coupent pour $q = 500$. Le coût et la recette valent alors tous deux $5\,000$ euros."}
:::

:::esempio{titolo="Bénéfice maximal pour une fonction du second degré"}
Si le prix de vente diminue de manière affine quand la quantité vendue augmente, la recette est une fonction du second degré. La vente de $q$ unités à $60 - q$ euros l’unité procure une recette de $R(q) = q(60 - q) = 60q - q^2$. Pour un coût total de $C(q) = 20q + 300$, le bénéfice est donné par
$$
P(q) = 60q - q^2 - (20q + 300) = -q^2 + 40q - 300.
$$
La courbe de $P$ est une parabole tournée vers le bas. Le bénéfice atteint donc son maximum au sommet. Le sommet a pour abscisse $q_V = -\dfrac{40}{2 \cdot (-1)} = 20$ et le bénéfice maximal vaut $P(20) = -400 + 800 - 300 = 100$ euros. Les zéros de $P$, à savoir $q = 10$ et $q = 30$, correspondent aux quantités pour lesquelles le bénéfice est nul. Le bénéfice est strictement positif pour $10 < q < 30$.
:::

## Raccourcis pour les QCM

:::esempio{titolo="Tester des valeurs pour déterminer l’ensemble de définition"}
Tester les paramètres des intervalles proposés en les substituant à la formule originale. Pour $f(x) = \dfrac{\sqrt{x - 1}}{x - 3}$, la valeur $3$ fait le dénominateur zéro, donc éliminez les réponses qui incluent $3$. Substituer $1$ donne $f(1) = \dfrac{0}{-2} = 0$, donc éliminer les réponses qui excluent $1$. Le domaine est $[1, 3) \cup (3, +\infty)$.
:::

:::esempio{titolo="Points connus des courbes des fonctions élémentaires"}
Utiliser le domaine et quelques points connus pour identifier un graphique.

| Fonction | Points de la courbe | Ensemble de définition |
|---|---|---|
| $y = a^x$ | $(0; 1)$ et $(1; a)$ | $\mathbb{R}$ |
| $y = \log_a x$ | $(1; 0)$ et $(a; 1)$ | $(0, +\infty)$ |
| $y = \sqrt{x}$ | $(0; 0)$, $(1; 1)$ et $(4; 2)$ | $[0, +\infty)$ |
| $y = \dfrac{k}{x}$ | $(1; k)$ et $(k; 1)$ | $x \neq 0$ |

Le graphique de $y = \log_3 x$ passe donc par $(1; 0)$ et $(3; 1)$ et n’a aucun point avec $x \leq 0$.
:::

:::esempio{titolo="Déduire l’abscisse du sommet de la moyenne des racines"}
Pour un quadratique écrit sous forme factorielle, fixer chaque facteur à zéro. L’abscisse du sommet est la moyenne des deux zéros. Pour $f(x) = (x - 1)(x - 7)$, les zéros sont $1$ et $7$, donc $x_V = \dfrac{1 + 7}{2} = 4$ et $f(4) = 3 \cdot (-3) = -9$. La valeur minimale est $-9$.
:::
