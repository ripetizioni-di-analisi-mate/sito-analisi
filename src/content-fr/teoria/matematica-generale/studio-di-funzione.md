---
titolo: "Étude de fonctions et optimisation"
sommario: "Déterminer et classer les extrema à l’aide des dérivées première et seconde. Étudier la concavité, les points d’inflexion et le tracé de la courbe, puis résoudre des problèmes d’optimisation portant sur le bénéfice, le coût moyen et la recette."
---

## Maxima et minima

:::definizione{#massimi-minimi-assoluti titolo="Maximum et minimum absolus"}
Soient $f : A \to \mathbb{R}$ et $x_0 \in A$. Le nombre $f(x_0)$ est le **maximum absolu** de $f$ si
$$
f(x) \leq f(x_0) \qquad \text{pour tout } x \in A ,
$$
$x_0$ est donc un **point de maximum absolu**. Le renversement de l’inégalité vers $f(x) \geq f(x_0)$ donne le **minimum absolu** et le point correspondant. Si une valeur maximale existe, elle est unique, bien qu’elle puisse être atteinte à plus d’un point. Par exemple, $f(x) = x^2$ sur $[-1, 2]$ a un minimum de $0$ à $x = 0$ et un maximum de $4$ à $x = 2$. La fonction $\cos x$ sur $\mathbb{R}$ a un maximum de $1$, atteint à chaque point $x = 2k\pi$ avec $k$ un entier.
:::

:::definizione{#massimi-minimi-relativi titolo="Maximum local et minimum local"}
Pour un maximum local, la valeur à $x_0$ est comparée uniquement aux valeurs aux points voisins. Le point $x_0 \in A$ est un **point de maximum local** (également appelé un point de maximum local) de $f$ s’il existe $\delta > 0$ de telle sorte que
$$
f(x) \leq f(x_0) \qquad \text{pour tout } x \in A \text{ avec } |x - x_0| < \delta ,
$$
et inverser l’inégalité à $f(x) \geq f(x_0)$ définit un **point de minimum local**. Maxima et les minima sont collectivement appelés **extrême**. Chaque point de maximum absolu est un point de maximum local, alors que l’inverse est faux. La fonction $f(x) = x^3 - 3x$ a un maximum local à $x = -1$, avec $f(-1) = 2$, car les valeurs proches de $-1$ sont inférieures à $2$. Ce n’est qu’un maximum local puisque, par exemple, $f(3) = 18$.

::grafico{f="x^3-3*x" punti="-1,2,pieno;1,-2,pieno;3,18,pieno" segmenti="-1,0,-1,2;1,0,1,-2" xmin=-4 xmax=4 ymin=-6 ymax=21 titolo="La fonction $f(x) = x^3 - 3x$ a un maximum local à $x = -1$ et un minimum local à $x = 1$ ; ni l’absolu, parce que par exemple $f(3) = 18 > 2$"}

:::

:::richiamo{titolo="Théorème de Fermat"}
Soit $f$ une fonction définie sur un intervalle $I$ et atteindre un maximum ou un minimum local à un point intérieur $x_0$ de $I$. Si $f$ est dérivable à $x_0$, alors $f'(x_0) = 0$.
:::

:::osservazione{#punti-candidati titolo="Où chercher les extremums ?"}
Par le théorème de Fermat, un point intérieur où $f$ est dérivable ne peut être un extrémum *que* si la dérivée s’y évanouit. Les candidats à l’extrémité d’une fonction définie sur un intervalle sont donc

- l’intérieur **points fixes**, où $f'(x_0) = 0$ ;
- les points intérieurs où $f$ n’est pas dissociable ;
- les paramètres de l’intervalle qui appartiennent au domaine.

Les trois cas se produisent en fait. La fonction $|x|$ a un minimum à $0$, où elle n’est pas dérivable, et la fonction $f(x) = x$ sur $[0, 1]$ a un maximum à $1$, où la dérivée est égal à $1$ et non à $0$. Les points de la liste ne sont que des candidats, et les tests qui suivent servent à déterminer s’ils sont extrêmes.
:::

## Critère de la dérivée première

:::richiamo{titolo="Théorème des accroissements finis"}
Soit $f$ une fonction continue sur $[a, b]$ et dérivable sur $(a, b)$. Ensuite il existe $c \in (a, b)$ tel que $f(b) - f(a) = f'(c)\,(b - a)$.
:::

::::teorema{#criterio-derivata-prima titolo="Critère de la dérivée première"}
Soit $f$ une fonction continue sur un intervalle $(a, b)$ contenant $x_0$ et dérivable sur $(a, b)$, sauf éventuellement au point $x_0$.

- Si $f'(x) > 0$ sur $(a, x_0)$ et $f'(x) < 0$ sur $(x_0, b)$, alors $x_0$ est un point de **maximum local**.
- Si $f'(x) < 0$ sur $(a, x_0)$ et $f'(x) > 0$ sur $(x_0, b)$, alors $x_0$ est un point de **minimum local**.
- Si $f'$ a le même signe sur $(a, x_0)$ et sur $(x_0, b)$, alors $x_0$ n’est *pas* un extrémum.

En d’autres termes, une fonction qui augmente à gauche de $x_0$ et diminue à droite a un maximum à $x_0$. Le test utilise un diagramme de signe pour $f'$. Pour $f(x) = x^3 - 3x$, la dérivée $f'(x) = 3(x + 1)(x - 1)$ est positif pour $x < -1$, négatif pour $-1 < x < 1$, et positif pour $x > 1$. Par conséquent, $x = -1$ est un point de maximum local et $x = 1$ est un point de minimum local. L’essai se tient également aux points où $f$ est continu mais non dérivable.

:::dimostrazione
L’idée est de comparer $f(x_0)$ avec $f(x)$ à travers le théorème moyen de valeur. Considérer le premier cas. Soit $x \in (a, x_0)$. La fonction est continue sur $[x, x_0]$ et dérivable sur $(x, x_0)$, donc par le théorème des accroissements finis il existe $c \in (x, x_0)$ avec
$$
f(x_0) - f(x) = f'(c)\,(x_0 - x) > 0 ,
$$
parce que $f'(c) > 0$ et $x_0 - x > 0$. Maintenant, laissez $x \in (x_0, b)$. De la même façon il existe $c \in (x_0, x)$ avec $f(x) - f(x_0) = f'(c)\,(x - x_0) < 0$, parce que $f'(c) < 0$. Dans les deux cas, $f(x) < f(x_0)$, donc $x_0$ est un point de maximum local. Le deuxième cas est analogue. Dans le troisième cas, si par exemple $f' > 0$ des deux côtés, les mêmes calculs donnent $f(x) < f(x_0)$ à gauche et $f(x) > f(x_0)$ à droite, donc $x_0$ n’est ni un point maximum ni un point minimum.
:::
::::

:::attenzione
Un point stationnaire peut ne *pas* être un extrême. La fonction $f(x) = x^3$ a $f'(0) = 0$, mais $f'(x) = 3x^2$ est positive à la fois à gauche et à droite de $0$ ; par le premier test dérivée $x = 0$ n’est pas un extrémum, et en effet $f$ augmente sur tout le $\mathbb{R}$.
:::

## Concavité et points d’inflexion<span id="concavity-and-inflections"></span>

:::definizione{#convessita titolo="Fonction convexe et fonction concave"}
Le graphique de $x^2$ se trouve au-dessus de chacune de ses droites tangente, tandis que le graphique de $-x^2$ se trouve au-dessous de chacune de ses droites tangente. Cette propriété distingue les deux formes. Soit $f$ une fonction dérivable sur un intervalle $I$. La fonction est **convexe** sur $I$ (concave up) si pour chaque $x_0 \in I$
$$
f(x) \geq f(x_0) + f'(x_0)\,(x - x_0) \qquad \text{pour tout } x \in I ,
$$
c’est-à-dire si le graphique se trouve au-dessus de la droite tangente à chacun de ses points ; c’est **concave** sur $I$ (il est concave vers le bas) si l’inégalité $\leq$ tient. Pour $f(x) = x^2$, la différence entre la fonction et la tangente à $x_0$ est
$$
x^2 - \big( x_0^2 + 2x_0\,(x - x_0) \big) = x^2 - 2x_0 x + x_0^2 = (x - x_0)^2 \geq 0 ,
$$
$x^2$ est donc convexe sur $\mathbb{R}$. Pour les fonctions qui ne sont pas dérivables, la convexité est définie à l’aide d’cordes, comme il est indiqué dans le chapitre sur le calcul différentiel dans l’analyse mathématique 1.

::grafico{f="x^2;2*x-1" punti="1,1,pieno" xmin=-3 xmax=3 ymin=-4 ymax=8 legenda="y = x^2;y = 2x - 1" titolo="La fonction $x^2$ est convexe, car son graphique se trouve au-dessus de chaque droite tangente, comme la tangente $y = 2x - 1$ au point $(1, 1)$"}

:::

::::teorema{#convessita-derivata-seconda titolo="Signe de la dérivée seconde et convexité"}
Soit $f$ deux fois dérivable sur un intervalle $I$.

- Si $f''(x) > 0$ pour chaque $x \in I$, alors $f$ est **convexe** sur $I$.
- Si $f''(x) < 0$ pour chaque $x \in I$, alors $f$ est **concave** sur $I$.

Le seconde dérivée est la dérivée de la pente. Lorsqu’il est positif, la pente augmente et le graphique se courbe vers le haut. Tout comme la monotonicité est étudiée avec un tableau de signe, ce test utilise un tableau de signe pour $f''$ pour déterminer la concavité. Par exemple, $e^{x}$ est convexe sur $\mathbb{R}$ parce que $\left( e^{x} \right)'' = e^{x} > 0$, et $\ln x$ est concave sur $(0, +\infty)$ parce que $\left( \ln x \right)'' = -\dfrac{1}{x^2} < 0$.

:::dimostrazione
Nous prouvons la première affaire. L’idée est d’appliquer le théorème des accroissements finis à la différence entre la fonction et la tangente. Correction de $x_0 \in I$ et de set
$$
g(x) = f(x) - f(x_0) - f'(x_0)\,(x - x_0),
\qquad
g'(x) = f'(x) - f'(x_0) .
$$
Comme $f'' > 0$ sur $I$, le test de monotonicité en utilisant le signe de la dérivée montre que $f'$ augmente sur $I$. Soit $x \in I$ avec $x \neq x_0$. Appliquer le théorème des accroissements finis à $g$ entre $x_0$ et $x$. Comme $g(x_0) = 0$, il existe $c$ entre $x_0$ et $x$ de telle sorte que
$$
g(x) = g'(c)\,(x - x_0) = \big( f'(c) - f'(x_0) \big)\,(x - x_0) .
$$
Si $x > x_0$, alors $c > x_0$, donc $f'(c) > f'(x_0)$ et les deux facteurs sont positifs. Si $x < x_0$, alors $c < x_0$, donc $f'(c) < f'(x_0)$ et les deux facteurs sont négatifs. Dans les deux cas, $g(x) > 0$, donc le graphique se trouve au-dessus de la tangente à $x_0$ et $f$ est convexe.
:::
::::

:::definizione{#punto-di-flesso titolo="Point d’inflexion"}
Soit $f$ une fonction dérivable sur un intervalle ouvert contenant $x_0$. Le point $x_0$ est un **point d’inflexion** s’il existe $\delta > 0$ de telle sorte que $f$ est convexe sur $(x_0 - \delta, x_0]$ et concave sur $[x_0, x_0 + \delta)$, ou vice versa. À un point d’inflexion, le graphique change de concavité et traverse sa droite tangente. Si $f'(x_0) = 0$, la tangente est horizontale et le point d’inflexion est appelé **horizontal**, comme pour $x^3$ à $0$. Sinon, il s’appelle **oblique**.
:::

:::teorema{#condizioni-flesso titolo="Dérivée seconde et points d’inflexion"}
Soit $f$ deux fois dérivable sur un intervalle ouvert contenant $x_0$.

- Condition *nécessaire* : si $x_0$ est un point d’inflexion, alors $f''(x_0) = 0$.
- État *suffisant* : si $f''$ change de signe à $x_0$, c’est-à-dire qu’il y a un signe à gauche et le signe opposé à droite, $x_0$ est un point d’inflexion.

La deuxième condition découle du test de concavité effectué à l’aide du signe du seconde dérivée. La première condition utilise le fait qu’une fonction dérivable est convexe sur un intervalle si et seulement si sa dérivée ne diminue pas. À un point d’inflexion, $f'$ ne diminue donc pas d’un côté et ne augmente pas de l’autre. $f'$ a donc un extrémum à $x_0$, donc le théorème de Fermat donne $f''(x_0) = 0$. Les zéros de $f''$ sont les candidats pour les points d’inflexion, et un changement de signe identifie un tel point. Pour $f(x) = x^3 - 3x^2 + 4$, le deuxième dérivée $f''(x) = 6(x - 1)$ est négatif pour $x < 1$ et positif pour $x > 1$. $x = 1$ est donc un point d’inflexion, avec $f(1) = 2$ et $f'(1) = -3$, et la droite tangente à ce point est $y = -3x + 5$.

::grafico{f="x^3-3*x^2+4;-3*x+5" punti="1,2,pieno" xmin=-2 xmax=4 ymin=-4 ymax=8 legenda="y = x^3 - 3x^2 + 4;y = -3x + 5" titolo="Au point d’inflexion $(1, 2)$ de $f(x) = x^3 - 3x^2 + 4$, le graphique passe de concave à convexe et traverse la tangente $y = -3x + 5$"}

:::

:::attenzione
La disparition du seconde dérivée ne suffit *pas* pour un point d’inflexion. La fonction $f(x) = x^4$ a $f''(0) = 0$, mais $f''(x) = 12x^2 \geq 0$ ne change pas de signe, et $x^4$ est convexe sur tout de $\mathbb{R}$ ; à $x = 0$, il a un minimum, pas un point d’inflexion.
:::

## Critère de la dérivée seconde

::::teorema{#criterio-derivata-seconda titolo="Critère de la dérivée seconde"}
Soit $f$ une fonction dérivable sur un intervalle ouvert contenant $x_0$, avec $f'(x_0) = 0$, et laissez-le être deux fois dérivable à $x_0$.

- Si $f''(x_0) > 0$, alors $x_0$ est un point de **minimum local**.
- Si $f''(x_0) < 0$, alors $x_0$ est un point de **maximum local**.
- Si $f''(x_0) = 0$, le test n’est pas concluant.

Le test classe un point stationnaire avec un seul calcul, sans tableau de bord pour $f'$. Pour $f(x) = x^3 - 3x$, nous avons $f''(x) = 6x$. Comme $f''(-1) = -6 < 0$, le point $x = -1$ est un point de maximum local. Comme $f''(1) = 6 > 0$, le point $x = 1$ est un point de minimum local. Le résultat est d’accord avec le premier test dérivée. C’est la façon la plus rapide de vérifier l’état de deuxième ordre dans les problèmes d’optimisation.

:::dimostrazione
L’idée est de dériver le signe de $f'$ près de $x_0$ du signe de $f''(x_0)$. Considérons l’affaire $f''(x_0) > 0$. Comme $f'(x_0) = 0$, la définition de dérivée appliquée à $f'$ donne
$$
f''(x_0) = \lim_{x \to x_0} \frac{f'(x) - f'(x_0)}{x - x_0} = \lim_{x \to x_0} \frac{f'(x)}{x - x_0} > 0 .
$$
Par le théorème de la préservation des signes, le quotient $\dfrac{f'(x)}{x - x_0}$ est positif pour $x$ près de $x_0$, avec $x \neq x_0$. Le dénominateur est négatif pour $x < x_0$ et positif pour $x > x_0$, donc $f'(x) < 0$ à gauche de $x_0$ et $f'(x) > 0$ à droite. Lors du premier test dérivée, $x_0$ est un point de minimum local. L’affaire $f''(x_0) < 0$ est analogue.
:::
::::

:::attenzione
Lorsque $f'(x_0) = f''(x_0) = 0$, le point peut être un maximum, un minimum, ou un point d’inflexion. Les premier et deuxième dérivées de $x^4$, $-x^4$ et $x^3$ sont tous zéros à $0$. La première a un minimum à $0$, la seconde a un maximum là, et la troisième a un point d’inflexion horizontale là. Dans ces cas, retourner au premier test dérivée et examiner le signe de $f'$ près de $x_0$.
:::

## Étapes du tracé d’une courbe<span id="curve-sketching-scheme"></span>

:::definizione{#funzioni-pari-dispari titolo="Fonctions paires et impaires"}
Soit $A$ un ensemble symétrique par rapport à $0$, c’est-à-dire que $-x \in A$ pour chaque $x \in A$, et que $f : A \to \mathbb{R}$. La fonction est

- même si $f(-x) = f(x)$ pour chaque $x \in A$, et son graphique est symétrique par rapport à l’axe $y$ ;
- **impaire** si $f(-x) = -f(x)$ pour tout $x \in A$. Sa courbe est alors symétrique par rapport à l’origine.

La symétrie réduit de moitié le travail, car il suffit d’étudier la fonction pour $x \geq 0$ puis d’utiliser la symétrie pour obtenir le reste du graphique. Par exemple, $x^2$ et $\dfrac{1}{x^2 + 1}$ sont identiques, $x^3$ et $\dfrac{x}{x^2 + 1}$ sont impairs, alors que $x^2 + x$ n’est ni pair ni impair, parce que $f(-1) = 0$ et $f(1) = 2$.
:::

:::osservazione{#schema-studio-di-funzione titolo="Étapes pour esquisser une courbe"}
Les étapes suivantes permettent de recueillir les informations nécessaires pour esquisser le graphique d’une fonction.

1. **Ensemble de définition**. Appliquer les conditions du domaine naturel du chapitre sur les fonctions réelles.
2. **Symétries**. Déterminer si la fonction $f$ est paire ou impaire.
3. **Interceptes et signes**. Résoudre $f(x) = 0$ et $f(x) > 0$, et calculer $f(0)$ si $0$ appartient au domaine.
4. **Limites et asymptotes**. Calculer les limites aux extrémités du domaine et aux points exclus. Déterminer les asymptotes verticaux, horizontaux et obliques comme dans le chapitre sur les limites et la continuité.
5. **Première dérivée**. Utiliser le signe de $f'$ pour trouver les intervalles d’augmentation et de diminution et les points où se produisent les extrèmes locaux. Calculer les valeurs à ces points.
6. **Deuxième dérivée**. Utiliser le signe de $f''$ pour identifier les intervalles de convexité et de concavité et les points d’inflexion.
7. **Courbe**. Marquez les asymptotes et les points clés, enregistrez les diagrammes de signe et dessiner la courbe de façon à être d’accord avec les informations recueillies.

Si le graphique est en conflit avec une étape précédente, comme montrer un minimum où le tableau de signe pour $f'$ indique un maximum, il y a une erreur dans les calculs.
:::

:::esempio{titolo="Étude d’une fonction rationnelle"}
Nous étudions $f(x) = \dfrac{x}{x^2 + 1}$.

1. Le dénominateur est toujours positif, donc le domaine est $\mathbb{R}$.
2. On a $f(-x) = \dfrac{-x}{x^2 + 1} = -f(x)$, donc $f$ est impaire.
3. Le signe de $f$ est celui du numérateur, donc $f(x) > 0$ pour $x > 0$, $f(x) < 0$ pour $x < 0$, et le graphique passe par l’origine.
4. Le dénominateur a un degré supérieur au numérateur, donc $f(x) \to 0$ comme $x \to \pm\infty$, et la droite $y = 0$ est un asymptote horizontal. Il n’y a pas d’asymptotes verticaux, car le domaine est tout de $\mathbb{R}$.
5. Par la règle du quotient
$$
f'(x) = \frac{(x^2 + 1) - x \cdot 2x}{(x^2 + 1)^2} = \frac{1 - x^2}{(x^2 + 1)^2} ,
$$
qui est positif pour $-1 < x < 1$ et négatif pour $|x| > 1$. Donc $f$ diminue sur $(-\infty, -1]$, augmente sur $[-1, 1]$ et diminue sur $[1, +\infty)$ ; le point $x = 1$ est un point maximum avec $f(1) = \dfrac{1}{2}$, le point $x = -1$ est un point minimum avec $f(-1) = -\dfrac{1}{2}$. Pour $x \geq 0$, la fonction augmente jusqu’à $1$ puis diminue, donc $f(x) \leq f(1)$, alors que pour $x < 0$, elle est négative ; d’où le maximum est absolu et, puisque $f$ est impair, il en est de même du minimum.
6. La différenciation donne encore
$$
f''(x) = \frac{2x\,(x^2 - 3)}{(x^2 + 1)^3} ,
$$
qui s’annule à $0$ et à $\pm\sqrt{3}$ et qui change de signe à chacun de ces points. La fonction est concave sur $(-\infty, -\sqrt{3}]$ et sur $[0, \sqrt{3}]$, convexe sur $[-\sqrt{3}, 0]$ et sur $[\sqrt{3}, +\infty)$, et a trois points d’inflexion, aux points avec les coordonnées x $-\sqrt{3}$, $0$ et $\sqrt{3}$, avec $f(\pm\sqrt{3}) = \pm\dfrac{\sqrt{3}}{4}$.

::grafico{f="x/(x^2+1)" punti="1,0.5,pieno;-1,-0.5,pieno;0,0,vuoto;1.732,0.433,vuoto;-1.732,-0.433,vuoto" asintoti="y=0" xmin=-6 xmax=6 ymin=-1 ymax=1 titolo="Graphique de $f(x) = \dfrac{x}{x^2 + 1}$, avec le maximum à $\left( 1, \dfrac{1}{2} \right)$, le minimum à $\left( -1, -\dfrac{1}{2} \right)$ et les points d’inflexion (points creux) à $0$ et à $\pm\sqrt{3}$"}

:::

## Maxima et minima absolus

:::richiamo{titolo="Théorème des bornes atteintes"}
Soit $f$ une fonction continue sur l’intervalle fermé et limité $[a, b]$. $f$ a un maximum et un minimum sur $[a, b]$.
:::

::::teorema{#estremi-intervallo-chiuso titolo="Maximum et minimum absolus sur un intervalle fermé"}
Soit $f$ une fonction continue sur $[a, b]$ et dérivable sur $(a, b)$, sauf éventuellement à des points finis. Ensuite, $f$ atteint son maximum absolu et son minimum sur $[a, b]$ aux points appartenant à l’ensemble suivant.

- les paramètres $a$ et $b$ ;
- les points fixes de $f$ en $(a, b)$ ;
- les points de $(a, b)$ où $f$ n’est pas dérivable.

Pour trouver l’extrémité, évaluer $f$ à chaque candidat et comparer les valeurs. La plus grande valeur est la valeur maximale et la plus petite est la valeur minimale. Les points fixes n’ont pas besoin d’être classés plus loin. Pour $f(x) = x^3 - 3x$ sur $[-2, 3]$, les points fixes sont $\pm 1$ et
$$
f(-2) = -2, \qquad f(-1) = 2, \qquad f(1) = -2, \qquad f(3) = 18 ;
$$
donc le maximum absolu est $18$, atteint à $x = 3$, et le minimum absolu est $-2$, atteint à la fois à $x = -2$ et à $x = 1$.

::grafico{f="x^3-3*x" punti="-2,-2,pieno;-1,2,pieno;1,-2,pieno;3,18,pieno" segmenti="-2,0,-2,-2;3,0,3,18" xmin=-4 xmax=4 ymin=-6 ymax=21 titolo="Sur $[-2, 3]$, la fonction $x^3 - 3x$ a un $18$ maximum au point de référence droit et un $-2$ minimum, atteint au point de référence gauche et au point d’arrêt $x = 1$"}

:::dimostrazione
Le théorème de valeur extrême s’applique parce que $f$ est continu sur l’intervalle fermé et limité $[a, b]$. Ainsi, un minimum absolu est atteint à un certain point $x_1$. Si $x_1$ est intérieur et $f$ est dérivable à $x_1$, alors $x_1$ est aussi un point de minimum local. Le théorème de Fermat donne alors $f'(x_1) = 0$. Sinon, $x_1$ est un point final de l’intervalle ou un point intérieur où la fonction n’est pas dérivable. $x_1$ appartient donc à l’ensemble ci-dessus. Le même raisonnement s’applique au maximum.
:::
::::

:::teorema{#unico-punto-stazionario titolo="Fonctions avec un seul point stationnaire"}
Soit $f$ une fonction dérivable sur un intervalle $I$, peut-être ouvert ou non, et soit $x_0$ un point intérieur de $I$ tel que $f'(x) < 0$ pour $x < x_0$ et $f'(x) > 0$ pour $x > x_0$, avec $x \in I$. $x_0$ est alors le point de **minimum absolu** de $f$ sur $I$. Si les signes sont inversés, c’est le point de maximum absolu.

La preuve suit le premier test dérivée, en appliquant le théorème des accroissements finis entre $x_0$ et un point arbitraire de $I$. Si $f'$ est continu et s’annule seulement à $x_0$, par Bolzano, son signe est constant à gauche et à droite de $x_0$, il suffit donc du calculer à un point de chaque côté. Le résultat est nécessaire lorsque l’intervalle n’est pas fermé et que le théorème de valeur extrême ne peut pas être appliqué. Pour $f(x) = x + \dfrac{4}{x}$ sur $(0, +\infty)$ nous avons
$$
f'(x) = 1 - \frac{4}{x^2} = \frac{(x - 2)(x + 2)}{x^2} ,
$$
négatif pour $0 < x < 2$ et positif pour $x > 2$ ; donc le minimum absolu est $f(2) = 4$. La fonction, par contre, n’a pas de maximum, car elle tend vers $+\infty$ aux points d’arrêt de l’intervalle.
:::

## Problèmes d’optimisation

:::osservazione{#metodo-ottimizzazione titolo="Mise en place d’un problème d’optimisation"}
Un problème d’optimisation demande la valeur d’une quantité qui maximise ou minimise une autre. La procédure comporte les étapes suivantes.

1. La variable $x$ est choisie et sa signification et ses unités sont spécifiées.
2. La quantité à optimiser est exprimée en fonction de $x$ uniquement en utilisant les contraintes pour éliminer les autres variables.
3. L’intervalle possible pour $x$ découle du contexte, comme les longueurs positives, les quantités non négatives et les limites de capacité.
4. Le maximum absolu ou minimum est trouvé en utilisant la méthode d’intervalle fermé ou le théorème sur les fonctions avec un seul point stationnaire.
5. La solution inclut les valeurs de toutes les quantités demandées.

Un point stationnaire qui n’appartient pas à l’intervalle admissible n’est pas une solution au problème, d’où l’intervalle est déterminé avant de chercher l’extrémité.
:::

:::esempio{titolo="Boîte de volume maximal"}
D’une feuille carrée avec longueur du côté $12\,\mathrm{cm}$, couper des carrés égaux de longueur du côté $x$ aux quatre coins, puis plier les bords pour former une boîte ouverte. La base carrée a une longueur du côté $12 - 2x$, et la hauteur est $x$, donc le volume est
$$
V(x) = x\,(12 - 2x)^2, \qquad 0 \leq x \leq 6 ,
$$
où les paramètres correspondent à des cases dégénérées avec un volume zéro. La dérivée est
$$
\begin{aligned}
V'(x)
&= (12 - 2x)^2 - 4x\,(12 - 2x) \\[6pt]
&= (12 - 2x)(12 - 6x) ,
\end{aligned}
$$
qui, sur $(0, 6)$, s’annule seulement à $x = 2$. La méthode d’intervalle fermé compare $V(0) = 0$, $V(6) = 0$ et $V(2) = 2 \cdot 8^2 = 128$. Le volume maximal est donc de $128\,\mathrm{cm^3}$, obtenu par coupe de carrés de longueur du côté $2\,\mathrm{cm}$.

::grafico{f="x*(12-2*x)^2+0*sqrt(x*(6-x))" punti="2,128,pieno" segmenti="2,0,2,128" xmin=-1 xmax=7 ymin=-20 ymax=180 nomi="x,V" titolo="Le volume $V(x) = x\,(12 - 2x)^2$ de la boîte, pour $0 \leq x \leq 6$, atteint son maximum à $x = 2$, où il est égal à $128$"}

:::

:::esempio{titolo="Enclos de périmètre minimal"}
Parmi tous les rectangles de l’aire $400\,\mathrm{m^2}$, trouvez celui avec le plus petit périmètre. Si $x$ est la longueur de base, la hauteur est $\dfrac{400}{x}$ et le périmètre est
$$
P(x) = 2x + \frac{800}{x}, \qquad x > 0,
\qquad
P'(x) = 2 - \frac{800}{x^2} = \frac{2\,(x - 20)(x + 20)}{x^2} .
$$
L’intervalle $(0, +\infty)$ est ouvert, de sorte que le théorème de valeur extrême ne s’applique pas. La dérivée est négatif pour $0 < x < 20$ et positif pour $x > 20$, donc par le théorème sur les fonctions avec un seul point stationnaire le minimum absolu est à $x = 20$. Le rectangle requis est le **carré** du côté $20\,\mathrm{m}$, avec le périmètre $80\,\mathrm{m}$.
:::

## Applications économiques

::::teorema{#profitto-massimo titolo="Conditions du bénéfice maximal"}
Soient $R(q)$ et $C(q)$ soient les fonctions de revenus et de coûts à deux niveaux, et que $\pi(q) = R(q) - C(q)$ soit le bénéfice. Soit $q_0 > 0$ un point intérieur de l’intervalle de quantité possible.

- **État de première commande** : si $q_0$ est un point de profit maximal, alors $\pi'(q_0) = 0$, c’est-à-dire,
$$
R'(q_0) = C'(q_0) .
$$
- **État de deuxième ordre** : si $R'(q_0) = C'(q_0)$ et $R''(q_0) < C''(q_0)$, alors $q_0$ est un point de maximum local du bénéfice.

À la quantité optimale, les revenus marginaux sont égaux au coût marginal. Si $R'(q) > C'(q)$, une unité supplémentaire rapporterait plus de revenus qu’elle ne coûte, donc la produire augmenterait le bénéfice. Si $R'(q) < C'(q)$, produire moins augmenterait le bénéfice. Sous une concurrence parfaite, le prix $p$ est constant, $R(q) = p\,q$ et $R'(q) = p$. La condition de premier ordre est donc $p = C'(q_0)$ et la condition de deuxième ordre est $C''(q_0) > 0$, donc le coût marginal doit augmenter.

:::dimostrazione
La première condition est le théorème de Fermat appliqué à $\pi$, avec $\pi'(q) = R'(q) - C'(q)$. Pour la seconde, $\pi'(q_0) = 0$ et $\pi''(q_0) = R''(q_0) - C''(q_0) < 0$, donc par le deuxième essai dérivée $q_0$ est un point de maximum local de $\pi$.
:::
::::

:::esempio{titolo="Bénéfice en parfaite concurrence"}
Une entreprise vend à un prix de $p = 39$ euros et a coûté $C(q) = q^3 - 12q^2 + 60q + 50$, avec $q \geq 0$. La condition de premier ordre $p = C'(q)$ est
$$
39 = 3q^2 - 24q + 60
\iff
3q^2 - 24q + 21 = 0
\iff
q^2 - 8q + 7 = 0 ,
$$
avec les solutions $q = 1$ et $q = 7$. Pour la condition de deuxième ordre on calcule $C''(q) = 6q - 24$. Nous avons $C''(1) = -18 < 0$, donc $q = 1$ est un point *minimum* du bénéfice, alors $C''(7) = 18 > 0$, donc $q = 7$ est un point de maximum local. Le bénéfice est
$$
\pi(q) = 39q - C(q) = -q^3 + 12q^2 - 21q - 50 ,
$$
et satisfait $\pi(7) = 48$ euros et $\pi(0) = -50$ euros. Le signe de $\pi'(q) = -3(q - 1)(q - 7)$ montre que $\pi$ diminue sur $[0, 1]$, augmente sur $[1, 7]$ et diminue sur $[7, +\infty)$. Par conséquent, le maximum sur $[0, +\infty)$ est le plus grand de $\pi(0)$ et $\pi(7)$. Le bénéfice maximal est de $48$ euros, atteint en produisant des unités $7$.

::grafico{f="-x^3+12*x^2-21*x-50+0*sqrt(x*(10-x))" punti="1,-60,pieno;7,48,pieno;0,-50,pieno" segmenti="7,0,7,48;1,0,1,-60" xmin=-2 xmax=12 ymin=-100 ymax=100 nomi="q,π" titolo="Le bénéfice $\pi(q) = -q^3 + 12q^2 - 21q - 50$ a un minimum à $q = 1$ et un maximum à $q = 7$ ; aux deux points le prix est égal au coût marginal"}

:::

:::teorema{#costo-medio-minimo titolo="Coût moyen minimal"}
Soit $C$ une fonction dérivable et soit $\bar{C}(q) = \dfrac{C(q)}{q}$ le coût moyen pour $q > 0$. Si le coût moyen atteint un minimum à $q_0$, alors
$$
C'(q_0) = \bar{C}(q_0) ,
$$
c’est-à-dire qu’au point du coût moyen minimal le coût marginal est égal au coût moyen. Le résultat est issu du théorème de Fermat et de la formule $\bar{C}'(q) = \dfrac{1}{q} \left( C'(q) - \bar{C}(q) \right)$, dérivée dans le sujet sur les dérivées, les fonctions marginales et l’élasticité. Pour $C(q) = q^2 + 4q + 100$, nous avons
$$
\bar{C}(q) = q + 4 + \frac{100}{q},
\qquad
\bar{C}'(q) = 1 - \frac{100}{q^2} ,
$$
négatif pour $0 < q < 10$ et positif pour $q > 10$. Par le théorème sur les fonctions avec un seul point stationnaire le coût moyen minimum est de $\bar{C}(10) = 24$ euros, et en effet $C'(10) = 2 \cdot 10 + 4 = 24$.

::grafico{f="x+4+100/x+0*sqrt(x);2*x+4+0*sqrt(x)" punti="10,24,pieno" segmenti="10,0,10,24" xmin=-4 xmax=36 ymin=-10 ymax=90 nomi="q,€" legenda="\bar{C}(q) = q + 4 + \dfrac{100}{q};C'(q) = 2q + 4" titolo="Coût marginal $C'(q) = 2q + 4$ correspond au coût moyen à son point minimum, $q = 10$, où les deux sont égaux à $24$ euros"}

:::

:::osservazione{#ricavo-massimo titolo="Recettes maximales"}
Revenu $R(q) = p(q)\,q$ est maximisé lorsque le revenu marginal s’annule, $R'(q) = 0$, à condition que le test de signe ou le critère de la dérivée seconde confirme le maximum. Lorsque le revenu est exprimé en fonction du prix, le théorème sur l’élasticité et le revenu donne $R'(p) = q(p)\,\big( 1 + \varepsilon(p) \big)$. Ainsi, le prix maximal des recettes est le prix auquel la demande a une élasticité unitaire. Pour la fonction de demande inverse $p(q) = 60\,e^{-\frac{q}{20}}$, le revenu et ses dérivées sont
$$
R(q) = 60\,q\,e^{-\frac{q}{20}},
\qquad
R'(q) = 60\,e^{-\frac{q}{20}} \left( 1 - \frac{q}{20} \right) .
$$
La dérivée est positive pour $0 \leq q < 20$ et négative pour $q > 20$, donc le revenu maximum est obtenu avec $q = 20$ unités, au prix $p(20) = \dfrac{60}{e} \approx 22{,}07$ euros, et équivaut à $R(20) = \dfrac{1200}{e} \approx 441{,}46$ euros.

::grafico{f="60*x*exp(-x/20)+0*sqrt(x)" punti="20,441.46,pieno" segmenti="20,0,20,441.46" xmin=-10 xmax=90 ymin=-50 ymax=450 nomi="q,R" titolo="Le chiffre d’affaires $R(q) = 60\,q\,e^{-\frac{q}{20}}$ augmente jusqu’à $q = 20$ puis diminue ; la valeur maximale est de $\dfrac{1200}{e} \approx 441{,}46$ euros"}

:::
