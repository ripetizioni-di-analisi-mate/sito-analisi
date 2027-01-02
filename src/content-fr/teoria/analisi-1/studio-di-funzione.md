---
titolo: "Étude et représentation graphique de fonctions"
sommario: "Étude complète d’une fonction, de la recherche des extrema et des points d’inflexion à l’analyse de la convexité et au tracé de la courbe."
---

## Les étapes de l’étude d’une fonction

:::definizione{#schema-dello-studio titolo="Étapes de la courbe"}
**Étude d’une fonction** signifie dériver de son expression les propriétés qui déterminent son graphique. L’étape *Chaque* repose sur un résultat de la théorie :

- domaine : conditions pour la définition de l’expression (dénominateurs non nuls, arguments positifs des logarithmes, radicandes non négatifs des racines de l’index pair), à imposer comme système lorsqu’il y en a plusieurs ;
- symétries et périodicité. On a $f(-x) = f(x)$ pour une fonction paire (courbe symétrique par rapport à l’axe des $y$), $f(-x) = -f(x)$ pour une fonction impaire (courbe symétrique par rapport à l’origine) et $f(x + T) = f(x)$ pour une fonction périodique, que l’on étudie sur une seule période,
- signe et intersections avec les axes : l’inégalité $f(x) > 0$ et l’équation $f(x) = 0$ ; lorsque l’équation ne peut être résolue algébriquement, les zéros sont situés avec le théorème de valeur intermédiaire ;
- limites aux paramètres du domaine et des asymptotes : définitions de limites et d’asymptotes du chapitre sur les limites ;
- continuité : théorème sur la continuité des fonctions élémentaires et des opérations entre les fonctions continues ;
- la dérivation et le première dérivée : règles de dérivation du chapitre sur les dérivées ; aux points de jonction, limite du taux d’accroissement ou limites unilatérales de $f'$ ;
- sens de variation et points stationnaires à l’aide du critère de monotonie,
- maxima et minima relatifs et absolus : théorème de Fermat, premier test dérivée, deuxième test dérivée, théorème de valeur extrême ;
- concavité, convexité et inflexion : caractérisation de la convexité par le seconde dérivée ;
- tracé de la courbe en tenant compte de toutes les propriétés obtenues.
:::

:::osservazione
Les étapes se contrôlent. Si l’étude du signe donne $f(x) > 0$ sur un intervalle et le calcul des limites donne $f(x) \to -\infty$ à l’une de ses extrémités, au moins l’un des deux résultats est **faux**. Si la fonction est paire, les maximums, les minimums et les points d’inflexion apparaissent par paires symétriques. Un **Contrôle de cohérence** entre les étapes permet de détecter les erreurs de calcul avant de tracer la courbe.
:::

## Monotonie et points stationnaires<span id="monotonicité-et-points-fixes"></span>

:::teorema{#test-di-monotonia titolo="Critère de monotonie"}
Soit $f$ une fonction continue sur un intervalle $I$ et dérivable aux points intérieurs de $I$.

- Si $f'(x) > 0$ à chaque point intérieur, $f$ est **strictement croissante** sur $I$.
- Si $f'(x) < 0$ à chaque point intérieur, $f$ est **strictement décroissante** sur $I$.
- Si $f'(x) = 0$ à chaque point intérieur, $f$ est **constante** sur $I$.

Le théorème est issu du **théorème des accroissements finis** et la preuve est dans le chapitre sur les dérivées. Lors de l’étude d’une fonction, on résout l’inéquation $f'(x) > 0$ et on reporte le résultat dans le tableau de signes. Sur chaque intervalle où $f'$ garde un signe constant, on en déduit le sens de variation.
:::

:::definizione{#punti-stazionari titolo="Point fixe"}
Un point $x_0$ intérieur du domaine, avec $f$ dérivable aux $x_0$ et $f'(x_0) = 0$, est appelé **stationnaire** : la droite tangente à $(x_0, f(x_0))$ est horizontale. Les points stationnaires sont les candidats naturels pour les maxima et les minima relatifs intérieurs, et leur nature est établie avec les premier et deuxième tests dérivées.
:::

:::attenzione
Le test de monotonicité est maintenu sur un *intervalle*, et *non* sur une union d’intervalles. Pour $f(x) = \dfrac{1}{x}$, on a $f'(x) = -\dfrac{1}{x^2} < 0$ en tout point du domaine. Ainsi, $f$ est décroissante séparément sur $(-\infty, 0)$ et sur $(0, +\infty)$. Sur leur réunion, elle **n’est pas** décroissante, car $f(-1) = -1 < 1 = f(1)$.

::grafico{f="1/x" xmin=-4 xmax=4 ymin=-4 ymax=4 asintoti="x=0" punti="-1,-1,pieno;1,1,pieno" titolo="$y = \dfrac{1}{x}$ diminue sur $(-\infty, 0)$ et sur $(0, +\infty)$, mais $f(-1) = -1 < 1 = f(1)$"}

:::

## Maxima et minima relatifs

:::definizione{#massimi-minimi-relativi titolo="Maximum et minimum relatifs"}
Soit $f : A \to \mathbb{R}$. Un point $x_0 \in A$ est un point **maximum relatif** (ou maximum local) s’il existe un voisinage $U$ de $x_0$ tel que $f(x) \leq f(x_0)$ pour chaque $x \in U \cap A$ ; c’est un point **minimum relatif** si dans les mêmes conditions $f(x) \geq f(x_0)$. La valeur $f(x_0)$ est appelée un maximum relatif (ou minimum), le point $x_0$ un point maximal (ou minimum). La recherche de ces points repose sur le théorème de Fermat, prouvé dans le chapitre sur les dérivées.
:::

:::richiamo{titolo="Théorème de Fermat"}
Si $x_0$ est intérieur au domaine, $f$ est dérivable à $x_0$ et $x_0$ est un point relatif maximum ou minimum, alors $f'(x_0) = 0$.
:::

:::osservazione
**Théorème de Fermat** réduit la recherche de maxima et de minima relatifs à trois familles de candidats : les points fixes, les points où $f$ n’est pas dérivable, les paramètres du domaine, où le théorème ne s’applique pas parce que le point n’est pas intérieur. Le théorème *ne peut pas* être inversé. En effet, $f(x) = x^3$ vérifie $f'(0) = 0$, mais $0$ n’est ni un point de maximum ni un point de minimum, car la fonction est strictement croissante.
:::

## Critères de classification des points stationnaires

:::teorema{#criterio-derivata-prima titolo="Critère de la dérivée première"}
Soit $f$ une fonction continue à $x_0$ et dérivable dans un voisinage de $x_0$, sauf éventuellement à $x_0$ lui-même.

- Si $f'(x) > 0$ à gauche de $x_0$ et $f'(x) < 0$ à droite, $x_0$ est un point **maximum relatif**.
- Si $f'(x) < 0$ à gauche et $f'(x) > 0$ à droite, $x_0$ est un point **minimum relatif**.
- Si $f'$ a le même signe des deux côtés, $x_0$ n’est ni un point maximum ni un point minimum.

Ce critère découle du critère de monotonie appliqué de part et d’autre de $x_0$. Il n’exige *pas* de différenciation à $x_0$, donc il classe aussi les points d’angle et les point de rebroussements ; en pratique il coïncide avec la lecture de la ligne de $f'$ dans le tableau de signe.
:::

:::teorema{#criterio-derivata-seconda titolo="Critère de la dérivée seconde"}
Soit $f$ deux fois dérivable à $x_0$ avec $f'(x_0) = 0$.

- Si $f''(x_0) > 0$, $x_0$ est un point **minimum relatif**.
- Si $f''(x_0) < 0$, $x_0$ est un point **maximum relatif**.
- Si $f''(x_0) = 0$, le test ne décide *pas* : $x^4$, $-x^4$ et $x^3$ ont des dérivées premier et deuxième égaux à zéro à $0$, ce qui est respectivement un point minimum, un point maximum et aucun des deux.

::grafico{f="x^4;-x^4;x^3" xmin=-1.6 xmax=1.6 ymin=-2 ymax=2 punti="0,0,pieno" titolo="$y = x^4$ (en couleur), $y = -x^4$ (en pointillés) et $y = x^3$ (en rouge) ont des dérivées premier et deuxième égaux à zéro à $0$, où ils ont un minimum, un maximum et un point d’inflexion"}

Le test est pratique lorsque l’étude du signe de $f'$ est laborieuse et la valeur $f''(x_0)$ est rapide à calculer.
:::

:::teorema{#criterio-derivate-successive titolo="Critère des dérivées d’ordre supérieur"}
Soit $f$ $n$ fois dérivable à $x_0$, avec $n \geq 2$ et
$$
f'(x_0) = f''(x_0) = \dots = f^{(n-1)}(x_0) = 0, \qquad f^{(n)}(x_0) \neq 0 .
$$
Il ressort de **Formule de Taylor** (chapitre sur les dérivées) que
$$
f(x) - f(x_0) = \frac{f^{(n)}(x_0)}{n!}\,(x - x_0)^n + o\bigl((x - x_0)^n\bigr) ,
$$
donc près de $x_0$ la différence $f(x) - f(x_0)$ a le signe du terme Taylor.

- Si $n$ est *pair* et si $f^{(n)}(x_0) > 0$, alors $x_0$ est un point de minimum local. Si $f^{(n)}(x_0) < 0$, c’est un point de maximum local.
- Si $n$ est *impair*, $x_0$ n’est ni un point maximum ni un point minimum ; c’est un **point d’inflexion avec tangente horizontale**.

Pour $f(x) = x^4$ à $0$, les trois premiers dérivées sont zéro et $f^{(4)}(0) = 24 > 0$, avec $n = 4$ pair, donc $0$ est un point minimum.
:::

:::esempio{titolo="Les trois tests sur la même fonction"}
$f(x) = x^4 - 4x^3$, $f'(x) = 4x^3 - 12x^2 = 4x^2(x - 3)$, points fixes $0$ et $3$. De la deuxième dérivée $f''(x) = 12x^2 - 24x$ nous obtenons $f''(3) = 36 > 0$, donc $3$ est un **point de minimum local**, avec $f(3) = -27$. Comme $f''(0) = 0$, à $0$ le second test dérivée ne décide pas ; le première dérivée est négatif à la fois à gauche et à droite de $0$, car le facteur $4x^2$ est positif et $x - 3 < 0$, donc $0$ n’est ni un point maximum ni un point minimum. $f'''(0) = -24 \neq 0$ avec $n = 3$ impair, donc $0$ est un **point d’inflexion avec tangente horizontale**.

::grafico{f="x^4-4*x^3" xmin=-2 xmax=5 ymin=-30 ymax=15 titolo="$y = x^4 - 4x^3$ : au minimum à $x = 3$, point d’inflexion avec tangente horizontale à $x = 0$"}

:::

## Maxima et minima absolus

:::definizione{#massimi-minimi-assoluti titolo="Maximum absolu et minimum"}
$x_0 \in A$ est un point **maximum absolu** pour $f : A \to \mathbb{R}$ si $f(x) \leq f(x_0)$ pour chaque $x \in A$ ; c’est un point **minimum absolu** si $f(x) \geq f(x_0)$ pour chaque $x \in A$. Si $f$ est continu sur un intervalle fermé et limité $[a, b]$, le **théorème des bornes atteintes** (chapitre sur les limites) garantit l’existence du maximum absolu et du minimum ; par le théorème de Fermat, ils doivent être recherchés parmi les points fixes intérieurs, les points intérieurs de non-différenciation et les points d’arrêt $a$ et $b$. Le maximum absolu est le plus grand des valeurs de $f$ à ces points, le minimum absolu le plus petit.
:::

:::esempio{titolo="Maximum et minimum sur un intervalle fermé"}
$f(x) = x^3 - 3x$ sur $[0, 2]$. La fonction est dérivable partout et $f'(x) = 3x^2 - 3$ s’annule à $x = 1$ ; le point $x = -1$ n’appartient pas à l’intervalle. Les candidats sont $0$, $1$ et $2$, avec
$$
f(0) = 0, \qquad f(1) = -2, \qquad f(2) = 2 ,
$$
donc le **minimum absolu** est $-2$, atteint à $x = 1$, et le **maximum absolu** est $2$, atteint à $x = 2$.

::grafico{f="x^3-3*x+0*sqrt(x*(2-x));x^3-3*x+0*sqrt(x*(x-2))" xmin=-2.3 xmax=2.6 ymin=-3 ymax=3.5 punti="0,0,pieno;1,-2,pieno,min;2,2,pieno,max" titolo="$y = x^3 - 3x$ sur $[0, 2]$, en couleur : le minimum absolu $-2$ est atteint au point stationnaire $x = 1$, le maximum absolu $2$ au point final $x = 2$ ; le point stationnaire $x = -1$ se trouve en dehors de l’intervalle"}

:::

:::osservazione
Sur un domaine qui n’est *pas* fermé ou non limité, l’existence d’un maximum absolu et minimum n’est pas garantie et est décidée avec des limites. Si $f(x) \to +\infty$ à un point final du domaine, le maximum absolu **n’existe pas** ; si $f$ est limité mais que la borne supérieure n’est pas une valeur atteinte, le maximum n’existe pas et la fonction n’a qu’une borne supérieure.
:::

## Fonctions convexes et concaves<span id="fonctions-de-convex-et-concave"></span>

:::definizione{#convessita titolo="Fonction Convex et fonction concave"}
$f$ est **convexe** sur un intervalle $I$ si pour chaque $x_1, x_2 \in I$ et chaque $t \in [0, 1]$
$$
f\bigl((1 - t)\,x_1 + t\,x_2\bigr) \leq (1 - t)\,f(x_1) + t\,f(x_2) ,
$$
c’est-à-dire que si chaque segment reliant deux points du graphique ne se trouve *pas* en dessous du graphique. $f$ est **concave** si l’inégalité opposée est maintenue, c’est-à-dire si $-f$ est convexe. Avec des inégalités strictes, pour $x_1 \neq x_2$ et $0 < t < 1$, on parle de convexité et de concavité strictes. La définition ne nécessite pas de différenciation ; pour les fonctions à double différenciation, l’essai pratique utilise le seconde dérivée.

::grafico{f="x^2" xmin=-2 xmax=3 ymin=-0.5 ymax=5.5 segmenti="-1,1,2,4" punti="-1,1,pieno,A;2,4,pieno,B" titolo="$y = x^2$ est convexe : le segment reliant $A = (-1, 1)$ et $B = (2, 4)$ se trouve au-dessus du graphique"}

:::

:::teorema{#convessita-derivata-seconda titolo="Convexité et deuxième dérivée"}
Soit $f$ deux fois dérivable sur un intervalle $I$. $f$ est **convexe** sur $I$ *si et seulement si* $f''(x) \geq 0$ pour chaque $x \in I$ ; si $f''(x) > 0$ aux points intérieurs, $f$ est strictement convexe. De même, $f$ est **concave** sur $I$ si et seulement si $f''(x) \leq 0$. La convexité équivaut à la croissance de $f'$. Le résultat découle donc du critère de monotonie appliqué à $f'$. On admet ici sans démonstration l’équivalence entre convexité et croissance de $f'$. Dans la courbe esquissant la concavité est obtenu à partir de l’inégalité $f''(x) > 0$, enregistré dans le tableau de signe.
:::

:::teorema{#convessita-e-tangente titolo="Position par rapport à la tangente"}
Soit $f$ une fonction dérivable sur un intervalle $I$. $f$ est convexe sur $I$ *si et seulement si* pour chaque $x_0 \in I$, le graphique se trouve **au-dessus de la droite tangente** à $x_0$, c’est-à-dire
$$
f(x) \geq f(x_0) + f'(x_0)\,(x - x_0) \qquad \text{pour tout } x \in I ;
$$
pour une fonction concave, le graphique se trouve **sous chaque tangente**. Les inégalités découlent du théorème : $e^x$ est convexe sur $\mathbb{R}$ parce que son seconde dérivée $e^x$ est positif, et la tangente à $0$ est la droite $y = 1 + x$, donc $e^x \geq 1 + x$ pour chaque $x \in \mathbb{R}$.
:::

:::esempio
$f(x) = e^x$ et la tangente à $0$. Le graphique touche la droite $y = 1 + x$ *seulement* au point $(0, 1)$ et se trouve **ci-dessus** à tous les autres points, comme il arrive à chaque fonction strictement convexe avec chacune de ses tangentes.

::grafico{f="exp(x);1+x" xmin=-3 xmax=2.5 ymin=-2 ymax=8 punti="0,1,pieno" titolo="$y = e^x$ est convexe. Sa courbe se situe au-dessus de la tangente en $0$, d’équation $y = 1 + x$ (en pointillés)"}

:::

::::teorema{#metodo-di-newton titolo="Méthode de Newton"}
Soit $f$ deux fois dérivable sur $[a, b]$ et satisfaire aux conditions
$$
\begin{cases}
f(a) < 0 < f(b) \\[4pt]
f'(x) > 0 \quad \text{pour tout } x \in [a, b] \\[4pt]
f''(x) \geq 0 \quad \text{pour tout } x \in [a, b]
\end{cases}
$$
$f$ a alors un *unique* zéro $\xi$ dans $(a, b)$, et la suite définie par
$$
x_0 = b , \qquad x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}
$$
est décroissante et converge vers $\xi$. La valeur $x_{n+1}$ donne l’intersection avec l’axe $x$ de la droite tangente au graphique à $(x_n, f(x_n))$, c’est pourquoi cette procédure est également appelée la **méthode des tangages**. Pour les autres combinaisons de signes constants de $f'$ et $f''$, la convergence suit en commençant au point d’arrivée où $f$ a le même signe que $f''$. La méthode est approximative des solutions d’équations qui ne peuvent être résolues algébriquement. Il obtient généralement la même précision que la bisection en beaucoup moins d’étapes.

:::dimostrazione
La fonction $f$ est continue et strictement croissante sur $[a, b]$, car $f' > 0$. Par le **théorème des valeurs intermédiaires**, il a un zéro $\xi \in (a, b)$, qui est unique. Comme $f'' \geq 0$, la fonction est convexe et son graphique se trouve sur ou au-dessus de chaque droite tangente. Pour chaque $n$ tel que $x_n \in [a, b]$ nous avons
$$
f(x) \geq f(x_n) + f'(x_n)\,(x - x_n) \qquad \text{pour tout } x \in [a, b] .
$$
Nous prouvons par récurrence que $\xi \leq x_n \leq b$ pour chaque $n$. La réclamation est fondée sur $n = 0$ parce que $x_0 = b$. Maintenant, supposez $\xi \leq x_n \leq b$. Puisque $f$ est croissante, $f(x_n) \geq f(\xi) = 0$, d’où $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)} \leq x_n \leq b$. De plus, l’évaluation de l’inégalité de la droite tangente à $x = \xi$ donne $0 = f(\xi) \geq f(x_n) + f'(x_n)\,(\xi - x_n)$. La division par $f'(x_n) > 0$ donne $\xi \leq x_n - \dfrac{f(x_n)}{f'(x_n)} = x_{n+1}$. La suite est donc décroissante et minorée par $\xi$. Par le **théorème de convergence monotone**, il converge vers une limite $\ell \in [\xi, b]$. Les fonctions $f$ et $f'$ sont continues et $f'(\ell) > 0$, donc passer à la limite dans la récurrence pour $x_{n+1}$ donne $\ell = \ell - \dfrac{f(\ell)}{f'(\ell)}$, ou $f(\ell) = 0$. L’unicité du zéro implique $\ell = \xi$.
:::
::::

:::richiamo{titolo="Théorème de convergence monotone"}
Chaque suite monotone bornée converge.
:::

:::esempio{titolo="Calcul d’une racine carrée par la méthode de Newton"}
Pour $f(x) = x^2 - 2$ sur $[1, 2]$, nous avons $f(1) = -1 < 0 < 2 = f(2)$, $f'(x) = 2x > 0$ et $f''(x) = 2 > 0$. Ainsi, les hypothèses tiennent et le zéro est $\sqrt{2}$. La formule devient
$$
x_{n+1} = x_n - \frac{x_n^2 - 2}{2x_n} = \frac{1}{2} \left( x_n + \frac{2}{x_n} \right) ,
$$
et à partir de $x_0 = 2$ donne
$$
x_1 = \frac{3}{2} , \qquad x_2 = \frac{17}{12} \approx 1.41667 , \qquad x_3 = \frac{577}{408} \approx 1.414216 .
$$
Comme $\sqrt{2} = 1.414213\ldots$, le troisième itération est déjà précis à cinq décimales. La prise de $f(x) = x^2 - k$ avec $k > 0$ donne la formule $x_{n+1} = \dfrac{1}{2} \left( x_n + \dfrac{k}{x_n} \right)$ pour environ $\sqrt{k}$.
:::

## Points d’inflexion

:::definizione{#punti-di-flesso titolo="Point d’inflexion"}
Un point $x_0$ intérieur au domaine est un point **inflexion** si $f$ est continu à $x_0$, le graphique a une droite tangente à $(x_0, f(x_0))$, éventuellement verticale, et il existe un voisinage de $x_0$ dans lequel $f$ est convexe d’un côté et concave de l’autre. À un point d’inflexion, le graphique **croix** est son propre tangent. Le point d’inflexion a une tangente horizontale si $f'(x_0) = 0$, une tangente oblique si $f'(x_0) \neq 0$, et une tangente verticale si le taux d’accroissement tend vers $+\infty$ ou à $-\infty$.

::grafico{f="sin(x);x" xmin=-3.6 xmax=3.6 ymin=-2 ymax=2 punti="0,0,pieno" titolo="$y = \sin x$ a un point d’inflexion avec une tangente oblique à l’origine : le graphique croise la tangente $y = x$ (en pointillés), au-dessus de lui pour $x < 0$ et au-dessous de lui pour $x > 0$"}

:::

:::teorema{#flessi-derivata-seconda titolo="Condition nécessaire pour un point d’inflexion"}
Si $x_0$ est un point d’inflexion et $f$ est deux fois dérivable à $x_0$, alors $f''(x_0) = 0$. Les candidats sont donc les zéros de $f''$ et les points où $f''$ n’existe pas ; un candidat est un point d’inflexion lorsque $f''$ **changement de signe** l’a traversé, par la caractérisation de la convexité à travers le seconde dérivée.
:::

:::attenzione
La disparition du seconde dérivée est une condition *nécessaire* mais *non suffisante*. $f(x) = x^4$ a $f''(x) = 12x^2$, zéro à $0$ mais sans changement de signe, donc $0$ **n’est pas un point d’inflexion** ; c’est un point minimum.
:::

## Tableau de signes et allure de la courbe<span id="graphique-des-signes-et-graphique-qualitatif"></span>

:::definizione{#tabella-dei-segni titolo="Tableau des signes de f’et f’’"}
Le **tableau des signes** recueille sur des lignes parallèles le signe de $f'$ et celui de $f''$, avec une colonne pour chaque intervalle borné par les points pertinents : zéros des dérivées, points de non-différencibilité, points exclus du domaine. La ligne de $f'$ donne le sens de variation grâce au critère de monotonie. Celle de $f''$ renseigne sur la concavité grâce à la caractérisation de la convexité. La dernière rangée combine les deux éléments d’information dans la forme du graphique sur chaque intervalle.
:::

:::esempio{titolo="Tableau de signes pour y = x³ − 3x"}
$f(x) = x^3 - 3x$, $f'(x) = 3x^2 - 3$, $f''(x) = 6x$. Le première dérivée s’annule à $\pm 1$ et est positif pour $|x| > 1$ ; le seconde dérivée s’annule à $0$ et est positif pour $x > 0$.
$$
\begin{array}{c|ccccccc}
 & x < -1 & -1 & -1 < x < 0 & 0 & 0 < x < 1 & 1 & x > 1 \\ \hline
f' & + & 0 & - & - & - & 0 & + \\
f'' & - & - & - & 0 & + & + & + \\
f & \nearrow\ \cap & \text{max} & \searrow\ \cap & \text{inflexion} & \searrow\ \cup & \text{min} & \nearrow\ \cup
\end{array}
$$
Le graphique donne le **maximum relatif** à $-1$ avec $f(-1) = 2$, le **minimum relatif** à $1$ avec $f(1) = -2$ et le point d’inflexion à $0$, avec $y = -3x$ tangent parce que $f'(0) = -3$.
:::

:::definizione{#grafico-qualitativo titolo="Graphique qualitatif"}
Le **tracé qualitatif** représente fidèlement les propriétés obtenues au cours de l’étude, sans prétendre à une *échelle précise*. Il doit montrer le domaine avec tous les points exclus, les zéros et le signe, les asymptotes avec la direction d’approche, les points maximum, minimum et inflexion avec leurs coordonnées, la monotonicité et la concavité sur chaque intervalle. Un graphique conforme au graphique de signe conclut l’étude et permet de répondre à d’autres questions, comme le nombre de solutions de l’équation $f(x) = k$ comme $k \in \mathbb{R}$ varie.
:::

:::esempio{titolo="Courbe de y = x³ − 3x"}
La fonction est **impaire**, s’annule en $0$ et en $\pm\sqrt{3}$ et tend vers $\pm\infty$ lorsque $x \to \pm\infty$ **sans asymptotes** car $\dfrac{f(x)}{x} = x^2 - 3 \to +\infty$. Elle admet un maximum local $2$ en $-1$, un minimum local $-2$ en $1$ et un point d’inflexion à l’origine.

::grafico{f="x^3-3*x" xmin=-3 xmax=3 ymin=-4.5 ymax=4.5 titolo="$y = x^3 - 3x$ : maximum à $(-1, 2)$, minimum à $(1, -2)$, point d’inflexion à $(0, 0)$"}

:::
