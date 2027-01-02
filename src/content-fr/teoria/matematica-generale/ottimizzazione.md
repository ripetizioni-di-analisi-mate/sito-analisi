---
titolo: "Extrema libres et sous contrainte"
sommario: "Déterminer et classer les extrema de fonctions de deux variables à l’aide des points stationnaires et de la matrice hessienne. Rechercher les extrema absolus sur des ensembles fermés et bornés. Utiliser la substitution et les multiplicateurs de Lagrange pour étudier le bénéfice, le choix du consommateur et la minimisation des coûts."
---

## Maxima et minima locaux et absolus<span id="relative-and-absolute-maxima-and-minima"></span>

:::definizione{#estremi-relativi titolo="Maximums et minimums locaux et absolus"}
Soit $f$ une fonction de deux variables définie sur un ensemble $D \subseteq \mathbb{R}^2$ et soit $P_0 = (x_0, y_0) \in D$. Le point $P_0$ est un **point de maximum local** (ou point de maximum relatif) de $f$ s’il existe un disque $B$ de centre $P_0$ tel que
$$
f(x, y) \leq f(x_0, y_0) \qquad \text{pour tout } (x, y) \in B \cap D ,
$$
et c’est un **point de minimum local** si l’inégalité inverse est maintenue, $f(x, y) \geq f(x_0, y_0)$. Si l’inégalité est maintenue pour *chaque* $(x, y) \in D$, le maximum ou le minimum est appelé **absolue**. Avec des inégalités strictes pour $(x, y) \neq (x_0, y_0)$ on parle d’un *strict* maximum ou minimum. Maxima et les minima sont ensemble appelés **extrême**.

En d’autres termes, $P_0$ est un point minimum local quand aucun point proche ne donne à $f$ une valeur plus petite, et un point minimum absolu quand aucun point du domaine ne le fait. Par exemple, $f(x, y) = x^2 + y^2$ a un minimum absolu strict à $(0, 0)$, car $f(0, 0) = 0$ et $x^2 + y^2 > 0$ pour chaque $(x, y) \neq (0, 0)$. Les disques, les points intérieurs et les ensembles fermés et bornés sont définis dans le chapitre sur les fonctions de deux variables.
:::

## Points stationnaires et condition du premier ordre

:::richiamo{titolo="Théorème de Fermat"}
Soit $g$ une fonction définie sur un intervalle $I$ et soit $t_0$ un point intérieur de $I$ qui est un point de local maximum ou minimum de $g$. Si $g$ est dérivable à $t_0$, alors $g'(t_0) = 0$.
:::

::::teorema{#condizione-primo-ordine titolo="Théorème de Fermat en deux variables"}
Soit $P_0 = (x_0, y_0)$ un point intérieur du domaine de $f$ qui est un point local maximum ou minimum. Si les dérivées partiels existent à $P_0$, alors
$$
\begin{cases}
f_x(x_0, y_0) = 0 \\[4pt]
f_y(x_0, y_0) = 0
\end{cases}
\qquad \text{c’est-à-dire} \qquad
\nabla f(x_0, y_0) = (0, 0) .
$$
Le théorème réduit la recherche d’extrema intérieur à résoudre un système de deux équations dans deux inconnus. Comme dans le cas d’une seule variable, la condition est *nécessaire* mais *pas suffisant*, et les points trouvés doivent alors être classés.

:::dimostrazione
La preuve limite $f$ à la droite horizontale à travers $P_0$, où elle est fonction d’une variable. Définit $g(t) = f(x_0 + t, y_0)$. Puisque $P_0$ est intérieur, $g$ est défini sur un intervalle qui contient $t = 0$ dans son intérieur. Si $P_0$ est un point maximum local de $f$, alors $g(t) \leq g(0)$ pour $t$ près de $0$, $t = 0$ est donc un point maximum local de $g$. La dérivée $g'(0)$ est la limite du taux d’accroissement $\dfrac{f(x_0 + t, y_0) - f(x_0, y_0)}{t}$, c’est-à-dire, par définition, $f_x(x_0, y_0)$. **Théorème de Fermat** appliqué à $g$ donne donc $f_x(x_0, y_0) = 0$. Avec la droite verticale, $h(t) = f(x_0, y_0 + t)$, on obtient de la même manière $f_y(x_0, y_0) = 0$. Le cas du minimum est analogue.
:::
::::

:::definizione{#punto-stazionario titolo="Point stationnaire"}
Point intérieur $P_0$ où $\nabla f(P_0) = (0, 0)$ est appelé **point fixe** (ou point critique) de $f$. Pour une fonction avec des dérivées partiels à chaque point d’un domaine ouvert, les maxima et les minima locaux doivent être recherchés *seulement* parmi les points fixes. Par exemple, pour $f(x, y) = x^2 + y^2 - 2x + 4y$, nous avons
$$
\begin{cases}
f_x = 2x - 2 = 0 \\[4pt]
f_y = 2y + 4 = 0
\end{cases}
\iff
\begin{cases}
x = 1 \\[4pt]
y = -2
\end{cases}
$$
Ainsi, le seul point stationnaire est $(1, -2)$. La complétion des carrés donne $f(x, y) = (x - 1)^2 + (y + 2)^2 - 5$. La somme des deux carrés est positive à chaque point autre que $(1, -2)$, donc $(1, -2)$ est un minimum absolu avec la valeur $-5$.
:::

:::definizione{#punto-di-sella titolo="Point selle"}
Un point stationnaire $P_0$ est un **point de selle** si chaque disque centré sur $P_0$ contient des points où $f > f(P_0)$ et des points où $f < f(P_0)$. Un point de selle n’est donc ni un point maximal local ni un point minimum local. L’exemple typique est $f(x, y) = x^2 - y^2$ à l’origine. Le gradient $(2x, -2y)$ s’annule à $(0, 0)$, mais le long de l’axe $x$ la fonction est égale à $x^2$, positive pour $x \neq 0$, et le long de l’axe $y$ elle est égale à $-y^2$, négative pour $y \neq 0$. Le nom vient de la forme du graphique près de l’origine, semblable à une selle, avec des hauteurs qui augmentent en se déplaçant le long de l’axe $x$ et diminuent en se déplaçant le long de l’axe $y$.

::grafico{f="x^2;-x^2" punti="0,0,pieno" xmin=-3 xmax=3 ymin=-5 ymax=5 nomi="t,z" legenda="z = f(t, 0) = t^2;z = f(0, t) = -t^2" titolo="Restrictions de $f(x, y) = x^2 - y^2$ aux deux axes : à $t = 0$ la première a un minimum et la seconde un maximum, donc $(0, 0)$ est un point de selle"}

:::

## Matrice hessienne et critère du second ordre

::::teorema{#test-hessiana titolo="Critère de la matrice hessienne"}
Soit $f$ avoir des dérivées partiels continus dans un disque centré sur $P_0$, et soit $P_0$ un point stationnaire de $f$. Noter par $H(P_0)$ la matrice hessienne de $f$ à $P_0$, qui est symétrique par le théorème de Schwarz, et par
$$
\det H(P_0) = f_{xx}(P_0)\,f_{yy}(P_0) - f_{xy}(P_0)^2
$$
son déterminant, calculé avec la règle pour les matrices $2 \times 2$.

- Si $\det H(P_0) > 0$ et $f_{xx}(P_0) > 0$, alors $P_0$ est un point **minimum local**.
- Si $\det H(P_0) > 0$ et $f_{xx}(P_0) < 0$, alors $P_0$ est un point **maximum local**.
- Si $\det H(P_0) < 0$, alors $P_0$ est un **point de selle**.
- Si $\det H(P_0) = 0$, le test n’est pas concluant.

La matrice hessienne et le théorème de Schwarz sont abordés dans le chapitre sur les fonctions de deux variables. Le test classifie un point stationnaire en calculant trois nombres, $f_{xx}$, $f_{xy}$ et $f_{yy}$ à $P_0$, et pour les fonctions de deux variables il joue le rôle du second test dérivée. Lorsque $\det H(P_0) > 0$, le produit $f_{xx} f_{yy}$ est plus grand que $f_{xy}^2 \geq 0$, donc $f_{xx}$ et $f_{yy}$ ont le même signe et on peut regarder l’un d’eux. Pour $f(x, y) = x^2 - y^2$ à $(0, 0)$, nous avons $\det H = 2 \cdot (-2) - 0 = -4 < 0$, en accord avec le point de selle vu précédemment.

:::dimostrazione
L’idée est que près d’un point stationnaire le signe de $f(x_0 + h, y_0 + k) - f(x_0, y_0)$ est le signe de la forme quadratique
$$
Q(h, k) = a h^2 + 2 b h k + c k^2,
\qquad
a = f_{xx}(P_0),\ \ b = f_{xy}(P_0),\ \ c = f_{yy}(P_0) .
$$
Ceci découle de la formule Taylor du deuxième ordre, comme on l’a vu dans le chapitre sur le calcul différentiel dans plusieurs variables de l’analyse mathématique 2.
$$
f(x_0 + h, y_0 + k) = f(x_0, y_0) + f_x(P_0)\,h + f_y(P_0)\,k + \frac{1}{2}\,Q(h, k) + R(h, k),
$$
où le reste $R$, divisé par $h^2 + k^2$, tend vers $0$. À un point stationnaire, les termes du premier ordre sont zéro, donc la différence est égale à $\dfrac{1}{2}\,Q(h, k) + R(h, k)$, et pour le petit $(h, k)$ son signe est celui de $Q$ chaque fois que $Q$ est positif ou négatif pour tous les $(h, k) \neq (0, 0)$.

Nous étudions ensuite le signe de $Q$. Si $a \neq 0$, en factorant $a$ et en complétant le carré donne
$$
Q(h, k) = a \left[ \left( h + \frac{b}{a}\,k \right)^2 + \frac{ac - b^2}{a^2}\,k^2 \right] .
$$

- Si $ac - b^2 > 0$, alors $a \neq 0$ et l’expression entre crochets est une somme de deux termes non négatifs qui s’annulent ensemble *seulement* pour $h = k = 0$. $Q$ a donc le signe de $a$, et $P_0$ est un point minimum si $a > 0$, un point maximum si $a < 0$.
- Si $ac - b^2 < 0$ et $a \neq 0$, pour $k = 0$, nous avons $Q = a h^2$, qui a le signe de $a$ ; pour $h = -\dfrac{b}{a}\,k$ avec $k \neq 0$, nous avons $Q = \dfrac{ac - b^2}{a}\,k^2$, qui a le signe opposé. Si au lieu de $a = 0$, alors $b \neq 0$ et $Q(h, 1) = 2bh + c$ prennent des valeurs positives et négatives comme $h$ varie. Le long de la droite $P_0$ avec la direction $(h, k)$, avec $Q(h, k) \neq 0$, la différence $f - f(P_0)$ a le signe de $Q(h, k)$ en des points suffisamment proches de $P_0$, car le reste est négligeable par rapport au terme de deuxième ordre. Dans les deux cas, la fonction est donc plus grande que $f(P_0)$ dans certaines directions et plus petite dans d’autres, donc $P_0$ est un point de selle.
:::
::::

:::esempio{titolo="Une fonction admettant un minimum et un point selle"}
Nous trouvons et classons les points fixes de $f(x, y) = x^3 + y^3 - 3xy$. Le système de premier ordre est
$$
\begin{cases}
f_x = 3x^2 - 3y = 0 \\[4pt]
f_y = 3y^2 - 3x = 0
\end{cases}
\iff
\begin{cases}
y = x^2 \\[4pt]
x^4 - x = 0
\end{cases}
$$
et puisque $x^4 - x = x\,(x^3 - 1)$, les solutions sont $x = 0$ et $x = 1$, c’est-à-dire les points $(0, 0)$ et $(1, 1)$. Les deuxièmes dérivées sont $f_{xx} = 6x$, $f_{xy} = -3$, $f_{yy} = 6y$, donc
$$
H(0, 0) = \begin{pmatrix} 0 & -3 \\ -3 & 0 \end{pmatrix},
\qquad
H(1, 1) = \begin{pmatrix} 6 & -3 \\ -3 & 6 \end{pmatrix} .
$$
En $(0, 0)$ nous avons $\det H = -9 < 0$, donc l’origine est un **point de selle**. En $(1, 1)$, nous avons $\det H = 36 - 9 = 27 > 0$ et $f_{xx} = 6 > 0$, donc $(1, 1)$ est un **minimum local**, avec $f(1, 1) = -1$. Le minimum n’est pas absolu, car le long de l’axe $x$ la fonction est égale à $x^3$, qui tend vers $-\infty$ comme $x \to -\infty$.

::grafico{f="2*x^3-3*x^2;3*x^2" punti="0,0,pieno;1,-1,pieno" xmin=-1 xmax=2 ymin=-2 ymax=4 nomi="t,z" legenda="z = f(t, t) = 2t^3 - 3t^2;z = f(t, -t) = 3t^2" titolo="Le long de la droite $y = x$, la fonction $x^3 + y^3 - 3xy$ a un maximum à $t = 0$ et un minimum à $t = 1$. Le long de $y = -x$, il a un minimum à $t = 0$"}

:::

## Cas non concluants

:::osservazione{#casi-indecisi titolo="Cas où le déterminant est nul"}
Lorsque $\det H(P_0) = 0$ le point stationnaire peut être un minimum, un maximum ou une selle, et on étudie directement le signe de la différence $f(x, y) - f(P_0)$ près de $P_0$. Pour les trois fonctions
$$
f_1(x, y) = x^4 + y^4,
\qquad
f_2(x, y) = x^4 - y^4,
\qquad
f_3(x, y) = x^2 + y^3
$$
l’origine est stationnaire, et dans les trois $\det H(0, 0) = 0$, parce que les Hessiens sont la matrice nulle, la matrice nulle et $\begin{pmatrix} 2 & 0 \\ 0 & 0 \end{pmatrix}$.

- $f_1(x, y) > 0 = f_1(0, 0)$ pour $(x, y) \neq (0, 0)$, donc l’origine est un **minimum** absolu.
- $f_2(x, 0) = x^4 > 0$ pour $x \neq 0$ et $f_2(0, y) = -y^4 < 0$ pour $y \neq 0$, donc l’origine est un **point de selle**.
- $f_3(0, y) = y^3$ est positif pour $y > 0$ et négatif pour $y < 0$, donc ici aussi l’origine est un **point de selle**.

Pour montrer qu’un point est une selle, il suffit de trouver deux courbes à travers $P_0$ le long desquelles la différence $f - f(P_0)$ a des signes opposés ; pour montrer qu’il s’agit d’un extrême, il faut plutôt vérifier le signe à *tous* les points d’un disque, souvent en écrivant $f - f(P_0)$ comme une somme de carrés.
:::

:::attenzione
Le signe de $f_{xx}$ et de $f_{yy}$ ne suffit pas à classer un point stationnaire ; le déterminant est également nécessaire. La fonction $f(x, y) = x^2 + 4xy + y^2$ a l’origine comme point stationnaire, avec $f_{xx} = f_{yy} = 2 > 0$, mais $\det H(0, 0) = 4 - 16 = -12 < 0$. En effet, le long de la droite $y = -x$, nous avons $f(x, -x) = x^2 - 4x^2 + x^2 = -2x^2$, négatif pour $x \neq 0$, tandis que le long de l’axe $x$ nous avons $f(x, 0) = x^2$, positif pour $x \neq 0$, donc l’origine est un **point de selle**, même si le long des deux axes il est un minimum.
:::

## Extrema absolus sur des ensembles fermés et bornés<span id="maxima-absolu-et-minima-sur-ensembles-fermés-et-bornés"></span>

:::richiamo{titolo="Théorème des bornes atteintes pour une fonction de deux variables"}
Soit $K \subseteq \mathbb{R}^2$ un ensemble fermé et limité et que $f$ soit continu sur $K$. $f$ atteint alors sur $K$ un maximum absolu et un minimum absolu, c’est-à-dire qu’il existe $P_1, P_2 \in K$ tel que $f(P_1) \leq f(x, y) \leq f(P_2)$ pour chaque $(x, y) \in K$.
:::

:::osservazione{#metodo-insiemi-compatti titolo="Méthode de recherche des extremums absolus"}
Soit $f$ une fonction continue sur un ensemble fermé et limité $K$, avec des dérivées partiels aux points intérieurs. Un point maximal ou minimal absolu est soit intérieur à $K$ soit situé sur la frontière. Si c’est intérieur, c’est un point stationnaire, par le théorème de Fermat en deux variables. La méthode est donc la suivante.

- Déterminer les points fixes à l’intérieur de $K$ ; il n’est pas nécessaire des classer.
- Étude $f$ sur la frontière. Chaque partie de la limite est décrite avec une seule variable (par exemple $y = 0$ avec $x \in [0, 4]$, ou $x = 2\cos t$, $y = 2\sin t$ avec $t \in [0, 2\pi]$), et on cherche le maximum et le minimum de la fonction résultante d’une variable, y compris les paramètres de l’intervalle.
- Ajouter les sommets de la limite, où deux pièces se rencontrent.
- Calculer $f$ à tous les points trouvés. La plus grande valeur est le maximum absolu et la plus petite est le minimum absolu.

Le **théorème de valeur extrême** garantit l’existence du maximum et du minimum, donc la comparaison d’un nombre fini de valeurs les identifie. Si l’ensemble n’est pas limité, la conclusion peut échouer. Par exemple, $f(x, y) = x + y$ est continu sur le ensemble fermé $\{(x, y) : x \geq 0,\ y \geq 0\}$ et n’a pas de maximum, car $f(t, t) = 2t$ pousse sans lien.
:::

:::esempio{titolo="Extremums absolus sur un triangle"}
Nous recherchons le maximum absolu et minimum de $f(x, y) = x^2 + y^2 - 2x - 4y$ sur le triangle $T$ avec les sommets $(0, 0)$, $(4, 0)$ et $(0, 4)$, c’est-à-dire le ensemble $x \geq 0$, $y \geq 0$, $x + y \leq 4$. Le triangle est fermé et borné et $f$ est continu, de sorte que l’extrémité existe par le théorème de valeur extrême.

Le système $f_x = 2x - 2 = 0$, $f_y = 2y - 4 = 0$ donne le point $(1, 2)$, l’intérieur parce que $1 + 2 < 4$, avec $f(1, 2) = -5$. Sur les trois côtés on obtient des fonctions d’une variable :
$$
\begin{aligned}
y = 0,\ x \in [0, 4]: &\quad f = x^2 - 2x, \ \text{ minimum à } x = 1, \\[6pt]
x = 0,\ y \in [0, 4]: &\quad f = y^2 - 4y, \ \text{ minimum à } y = 2, \\[6pt]
y = 4 - x,\ x \in [0, 4]: &\quad f = 2x^2 - 6x, \ \text{ minimum à } x = \frac{3}{2} .
\end{aligned}
$$
Les candidats sont donc les points $(1, 2)$, $(1, 0)$, $(0, 2)$, $\left( \dfrac{3}{2}, \dfrac{5}{2} \right)$ et les sommets, avec des valeurs
$$
-5, \quad -1, \quad -4, \quad -\frac{9}{2}, \qquad f(0, 0) = 0, \quad f(4, 0) = 8, \quad f(0, 4) = 0 .
$$
Le **minimum absolu** est $-5$, au point intérieur $(1, 2)$ ; le **maximum absolu** est $8$, au sommet $(4, 0)$.

::grafico{poligoni="0,0 4,0 0,4" punti="1,2,pieno,minimum;4,0,pieno,maximum;1,0,vuoto;0,2,vuoto;1.5,2.5,vuoto" xmin=-1 xmax=5 ymin=-1 ymax=5 uguale=1 legenda=0 titolo="Le triangle $T$ avec les candidats : le point stationnaire intérieur $(1, 2)$, le minimum sur les côtés $(1, 0)$, $(0, 2)$, $\left( \dfrac{3}{2}, \dfrac{5}{2} \right)$ et le sommet $(4, 0)$"}

:::

## Contraintes d’égalité et méthode de substitution

:::definizione{#estremo-vincolato titolo="Extremum sous contrainte"}
Soient $f$ et $g$ fonctionner de deux variables. La **contrainte** $g(x, y) = 0$ détermine un ensemble de points du plan, habituellement une courbe. Un point $P_0$ de la contrainte est un **point maximal limité** de $f$ s’il existe un disque $B$ centré à $P_0$ de telle sorte *que* $f(x, y) \leq f(P_0)$ pour chaque $(x, y) \in B$ qui satisfait $g(x, y) = 0$ ; le minimum limité est défini de la même manière. Les valeurs de $f$ ne sont donc comparées qu’avec celles prises sur la contrainte. Par exemple, $f(x, y) = x + y$ n’a pas de points fixes, mais sur le cercle $x^2 + y^2 = 2$, il a un maximum de $2$ à $(1, 1)$, car par l’inégalité $(x - y)^2 \geq 0$ nous avons $(x + y)^2 \leq 2(x^2 + y^2) = 4$. Les problèmes de choix économique avec un revenu fixe ou un coût sont de ce type.
:::

:::osservazione{#metodo-di-sostituzione titolo="Méthode de substitution"}
Quand une variable peut être obtenue à partir de la contrainte en fonction de l’autre, par exemple $y = h(x)$ avec $x$ dans un intervalle $I$, le problème restreint devient l’étude de la fonction d’une variable
$$
\varphi(x) = f(x, h(x)), \qquad x \in I ,
$$
utilisant les méthodes du chapitre sur les dérivées, les fonctions marginales et l’élasticité. La même chose est valable lorsque la contrainte est décrite avec un paramètre, comme le cercle $x = r\cos t$, $y = r\sin t$. Nous recherchons le minimum de $f(x, y) = x^2 + y^2$ sur la droite $x + 2y = 5$. La solution de la contrainte donne $x = 5 - 2y$. Par conséquent
$$
\varphi(y) = (5 - 2y)^2 + y^2 = 5y^2 - 20y + 25,
\qquad
\varphi'(y) = 10y - 20 .
$$
La dérivée s’annule à $y = 2$, est négative avant et positive après, donc $y = 2$ est où $\varphi$ atteint son minimum absolu. Le point minimum restreint est $(1, 2)$, avec $f(1, 2) = 5$ ; il n’y a pas de maximum, car $\varphi(y) \to +\infty$ comme $y \to \pm\infty$. Puisque $x^2 + y^2$ est le carré de la distance de $(x, y)$ par rapport à l’origine, la distance de la droite par rapport à l’origine est $\sqrt{5}$.

::grafico{f="(5-x)/2" curve="sqrt(5)*cos(t),sqrt(5)*sin(t),0,6.29" punti="1,2,pieno" xmin=-3 xmax=5 ymin=-3 ymax=4 uguale=1 legenda="x + 2y = 5;x^2 + y^2 = 5" titolo="Sur la contrainte $x + 2y = 5$, le minimum de $x^2 + y^2$ est au point $(1, 2)$, où la courbe de niveau $x^2 + y^2 = 5$ est tangente à la droite"}

:::

## Multiplicateurs de Lagrange

:::richiamo{titolo="Dérivées le long d’une courbe"}
Soit $f$ avoir des dérivées partiels continus et laissez $x(t)$, $y(t)$ être dérivable. Ensuite, la fonction $\varphi(t) = f(x(t), y(t))$ est dérivable et
$$
\varphi'(t) = f_x(x(t), y(t))\,x'(t) + f_y(x(t), y(t))\,y'(t) = \nabla f(x(t), y(t)) \cdot (x'(t), y'(t)) .
$$
:::

::::teorema{#moltiplicatori-di-lagrange titolo="Théorème des multiplicateurs de Lagrange"}
Soient $f$ et $g$ aient des dérivées partiels continus sur un ensemble ouvert qui contient la contrainte $g(x, y) = 0$, et que $P_0$ soit un point maximum ou minimum de $f$ sur la contrainte. Si $\nabla g(P_0) \neq (0, 0)$, alors il existe un nombre réel $\lambda$, appelé le **Multiplicateur de lagrange**, de sorte que
$$
\nabla f(P_0) = \lambda\,\nabla g(P_0) .
$$
Le théorème donne une condition *nécessaire* pour l’extrémité forcée qui n’exige pas de résoudre la contrainte pour une variable. Les points de la contrainte où $\nabla g = (0, 0)$ doit être examiné séparément. Pour $f(x, y) = x + y$ et $g(x, y) = x^2 + y^2 - 2$, la condition est $(1, 1) = \lambda\,(2x, 2y)$, donc $x = y = \dfrac{1}{2\lambda}$, et sur la contrainte on obtient les points $(1, 1)$ et $(-1, -1)$, où $f$ est égal à $2$ et $-2$.

:::dimostrazione
La preuve paramétrise la contrainte par une courbe et applique le théorème de Fermat à la fonction résultante d’une variable. Comme $\nabla g(P_0) \neq (0, 0)$, le théorème de fonction implicite (théorème de Dini, discuté dans le chapitre sur les fonctions implicites dans l’analyse mathématique 2) assure que près de $P_0$ les points de la contrainte forment une courbe $\big( x(t), y(t) \big)$, avec $t$ dans un intervalle ouvert contenant $0$, dérivable, avec $\big( x(0), y(0) \big) = P_0$ et le vecteur tangent $\vec{v} = \big( x'(0), y'(0) \big) \neq (0, 0)$.

La fonction $\varphi(t) = f(x(t), y(t))$ a un maximum ou un minimum local à $t = 0$, car $P_0$ est un extrémum de $f$ sur la contrainte. Par le théorème de Fermat $\varphi'(0) = 0$, et par la dérivée le long d’une courbe, cela signifie $\nabla f(P_0) \cdot \vec{v} = 0$. De plus, $g(x(t), y(t)) = 0$ pour chaque $t$, donc sa dérivée est également zéro, et à $t = 0$ il donne $\nabla g(P_0) \cdot \vec{v} = 0$. Les vecteurs du plan perpendiculaire au vecteur non nul $\vec{v}$ sont tous situés sur une droite à travers l’origine, donc $\nabla f(P_0)$ et $\nabla g(P_0)$ sont parallèles. Comme $\nabla g(P_0) \neq (0, 0)$, il existe $\lambda$ avec $\nabla f(P_0) = \lambda\,\nabla g(P_0)$.
:::
::::

:::definizione{#funzione-lagrangiana titolo="Fonction lagrangienne"}
La **Fonction lagrangienne** pour trouver l’extrema de $f$ avec la contrainte $g = 0$ est la fonction de trois variables
$$
\mathcal{L}(x, y, \lambda) = f(x, y) - \lambda\,g(x, y) .
$$
La mise en place de ses dérivées partiels égaux à zéro donne à la fois la condition du théorème multiplicateur de Lagrange et la contrainte.
$$
\begin{cases}
\mathcal{L}_x = f_x - \lambda\,g_x = 0 \\[4pt]
\mathcal{L}_y = f_y - \lambda\,g_y = 0 \\[4pt]
\mathcal{L}_\lambda = -g(x, y) = 0
\end{cases}
$$
Les solutions du système sont les points candidats. Si la contrainte est fermée et limitée, comme un cercle ou une ellipse, l’extrema existe par le théorème de valeur extrême, et on les trouve en comparant les valeurs de $f$ aux candidats et aux points de la contrainte avec $\nabla g = (0, 0)$. Une façon de résoudre le système est d’obtenir $\lambda$ à partir des deux premières équations et de définir les expressions résultantes égales.
:::

:::esempio{titolo="Maximum et minimum de xy sur un cercle"}
Nous cherchons l’extrémité de $f(x, y) = xy$ sur le cercle $x^2 + y^2 = 8$. Avec $g(x, y) = x^2 + y^2 - 8$, les équations de multiplicateur de Lagrange sont
$$
\begin{cases}
y = 2\lambda x \\[4pt]
x = 2\lambda y \\[4pt]
x^2 + y^2 = 8
\end{cases}
$$
Substituer la deuxième équation dans la première donne $y = 4\lambda^2 y$. Si $y = 0$, la deuxième équation donnerait $x = 0$, et l’origine ne repose pas sur la contrainte ; donc $y \neq 0$ et $\lambda^2 = \dfrac{1}{4}$. Pour $\lambda = \dfrac{1}{2}$, nous avons $x = y$, et la contrainte donne $2x^2 = 8$, c’est-à-dire les points $(2, 2)$ et $(-2, -2)$, où $f = 4$. Pour $\lambda = -\dfrac{1}{2}$, nous avons $x = -y$, avec les points $(2, -2)$ et $(-2, 2)$, où $f = -4$. Le gradient $\nabla g = (2x, 2y)$ s’annule seulement à l’origine, ce qui ne repose pas sur la contrainte. Le cercle est fermé et borné, donc le **maximum** est limité à $4$ et le **minimum** est $-4$.
:::

:::osservazione{#interpretazione-geometrica titolo="Interprétation géométrique"}
Par le théorème des courbes de gradient et de niveau, couvert dans le chapitre sur les fonctions de deux variables, le gradient de $f$ en un point est perpendiculaire à la courbe de niveau de $f$ en ce point. Il en va de même pour $\nabla g$ et la contrainte, qui est la courbe de niveau $0$ de $g$. La condition $\nabla f(P_0) = \lambda\,\nabla g(P_0)$ indique alors qu’à $P_0$ la courbe de niveau de $f$ et la contrainte ont la même droite perpendiculaire, d’où la même droite tangente. Par conséquent, à un extréme limité, la courbe de niveau de $f$ est de **tangent à la contrainte**. Au moment où la courbe de niveau traverse la contrainte, au contraire, se déplaçant le long de la contrainte vers un côté et vers l’autre, l’un passe de plus grandes valeurs de $f$ à de plus petites valeurs, et le point n’est pas un extrémum.

::grafico{f="4/x" curve="sqrt(8)*cos(t),sqrt(8)*sin(t),0,6.29" vettori="2,2,4,4,∇f" punti="2,2,pieno;-2,-2,pieno" xmin=-5 xmax=5 ymin=-5 ymax=5 uguale=1 legenda="xy = 4;x^2 + y^2 = 8" titolo="Aux points maximaux $(2, 2)$ et $(-2, -2)$, la courbe de niveau $xy = 4$ est tangente au cercle $x^2 + y^2 = 8$, et $\nabla f(2, 2) = (2, 2)$ est perpendiculaire aux deux"}

:::

:::attenzione
L’hypothèse $\nabla g(P_0) \neq (0, 0)$ du théorème du multiplicateur de Lagrange ne peut être omise. Sur la courbe $y^2 - x^3 = 0$, qui a une point de rebroussement à l’origine, nous avons $x^3 = y^2 \geq 0$, c’est-à-dire $x \geq 0$, donc $f(x, y) = x$ a un minimum $0$ au point $(0, 0)$. Les équations de multiplicateur de Lagrange
$$
\begin{cases}
1 = -3\lambda x^2 \\[4pt]
0 = 2\lambda y \\[4pt]
y^2 = x^3
\end{cases}
$$
n’ont *pas* de solutions. En effet, la première équation nécessite $\lambda \neq 0$ et $x \neq 0$, la seconde donne alors $y = 0$, et la contrainte donne $x = 0$, ce qui contredit la première. Le minimum est à l’origine, où $\nabla g = (-3x^2, 2y) = (0, 0)$, et c’est pourquoi les points avec le gradient de contrainte zéro doivent toujours être ajoutés aux candidats.

::grafico{curve="t^2,t^3,-1.4,1.4" vettori="0,0,1,0,∇f" punti="0,0,pieno" xmin=-2 xmax=4 ymin=-3 ymax=3 uguale=1 legenda="y^2 = x^3" titolo="Sur la courbe $y^2 = x^3$, la fonction $f(x, y) = x$ a son minimum à la point de rebroussement $(0, 0)$, où $\nabla g = (0, 0)$ et la condition de multiplicateur de Lagrange ne tiennent pas"}

:::

## Applications économiques

:::esempio{#profitto-due-beni titolo="Bénéfice maximal avec deux biens"}
Une entreprise en parfaite concurrence produit deux produits en quantités $q_1$ et $q_2$, vendus à des prix de $40$ et $50$ euros, avec un coût $C(q_1, q_2) = q_1^2 + q_1 q_2 + q_2^2$. Le bénéfice est le revenu moins le coût,
$$
\pi(q_1, q_2) = 40\,q_1 + 50\,q_2 - q_1^2 - q_1 q_2 - q_2^2 .
$$
Dans les conditions de premier ordre, le prix de chaque bien est égal à son coût marginal.
$$
\begin{cases}
\pi_{q_1} = 40 - 2q_1 - q_2 = 0 \\[4pt]
\pi_{q_2} = 50 - q_1 - 2q_2 = 0
\end{cases}
\iff
\begin{cases}
q_1 = 10 \\[4pt]
q_2 = 20
\end{cases}
$$
Le Hessienne est constant, $H = \begin{pmatrix} -2 & -1 \\ -1 & -2 \end{pmatrix}$, avec $\det H = 3 > 0$ et $\pi_{q_1 q_1} = -2 < 0$, donc par le **Critère de la matrice hessienne** le point est un point maximum. Le bénéfice maximum est de $\pi(10, 20) = 400 + 1000 - 100 - 200 - 400 = 700$ euros. Le terme $q_1 q_2$ dans le coût fait dépendre les deux choix ; sans lui, chaque bien serait étudié seul, comme dans le sujet Curve croquis et optimisation.
:::

:::definizione{#problema-del-consumatore titolo="Problème du consommateur"}
Un consommateur avec un revenu $m$ achète les quantités $x$ et $y$ de deux biens, aux prix $p_1$ et $p_2$, et leurs préférences sont décrites par une fonction d’utilité $U(x, y)$. Le **Le problème du consommateur** est
$$
\max\, U(x, y) \qquad \text{sous réserve de la contrainte budgétaire} \qquad p_1 x + p_2 y = m, \quad x, y > 0 .
$$
Les deux premières équations de multiplicateur de Lagrange sont $U_x = \lambda p_1$ et $U_y = \lambda p_2$, et les diviser donne
$$
\frac{U_x}{U_y} = \frac{p_1}{p_2} ,
$$
c’est-à-dire au choix optimal, le **taux marginal de substitution** est égal au rapport de prix. Géométriquement, la courbe d’indifférence est tangente à la droite budgétaire. Le multiplicateur $\lambda$ est appelé le **Utilité marginale du revenu**. En effet, on prouve que $\lambda$ est la dérivée de l’utilité maximale par rapport à $m$, de sorte qu’il mesure combien l’utilité maximale augmente pour chaque euro supplémentaire de revenu.
:::

:::esempio{titolo="Choix optimal pour la fonction d’utilité xy"}
Soit $U(x, y) = xy$, avec $p_1 = 2$, $p_2 = 4$ et $m = 80$ euros. Les équations de multiplicateur de Lagrange sont
$$
\begin{cases}
y = 2\lambda \\[4pt]
x = 4\lambda \\[4pt]
2x + 4y = 80
\end{cases}
$$
Les deux premières équations donnent $x = 2y$, et la contrainte devient $8y = 80$, donc $y = 10$, $x = 20$ et $\lambda = 5$. L’utilitaire maximum est $U(20, 10) = 200$. Avec la même procédure et un revenu arbitraire $m$ on trouve $x = \dfrac{m}{4}$, $y = \dfrac{m}{8}$, donc l’utilité maximale est $\dfrac{m^2}{32}$, et sa dérivée à $m = 80$ équivaut à $\dfrac{80}{16} = 5 = \lambda$. Sur la contrainte, avec $x, y > 0$, l’utilitaire $x \cdot \dfrac{80 - 2x}{4}$ est une ouverture de parabole vers le bas, donc le point trouvé est le maximum.

::grafico{f="20-x/2+0*sqrt(x*(40-x));200/x+0*sqrt(x)" punti="20,10,pieno" segmenti="20,0,20,10;0,10,20,10" xmin=-5 xmax=45 ymin=-4 ymax=36 legenda="2x + 4y = 80;xy = 200" titolo="La courbe d’indifférence $xy = 200$ est tangente à la droite budgétaire $2x + 4y = 80$ au package optimal $(20, 10)$"}

:::

:::esempio{#minimo-costo titolo="Coût minimal de l’entreprise"}
Une entreprise utilise la main-d’œuvre $L$ et le capital $K$, payé $w = 2$ et $r = 8$ euros par unité, avec la fonction de production $Q = \sqrt{LK}$, et veut produire $Q = 4$ unités au coût minimum. Le problème est de minimiser le coût $C = 2L + 8K$ sur l’isoquant $\sqrt{LK} = 4$, c’est-à-dire $LK = 16$, avec $L, K > 0$. Les équations de multiplicateur de Lagrange pour la contrainte $LK - 16 = 0$ sont
$$
\begin{cases}
2 = \lambda K \\[4pt]
8 = \lambda L \\[4pt]
LK = 16
\end{cases}
$$
La division de la seconde équation par la première donne $L = 4K$, et la contrainte donne $4K^2 = 16$, donc $K = 2$, $L = 8$ et le coût minimum est de $C = 16 + 16 = 32$ euros. La condition $\dfrac{w}{r} = \dfrac{K}{L}$ est le cas particulier de la règle générale selon laquelle le rapport des produits marginaux est égal au rapport des prix des facteurs. Substituer $K = \dfrac{16}{L}$ donne $C = 2L + \dfrac{128}{L}$, qui tend vers $+\infty$ comme $L \to 0^+$ et comme $L \to +\infty$, donc le point trouvé est le minimum.

::grafico{f="16/x+0*sqrt(x);4-x/4+0*sqrt(x*(16-x))" punti="8,2,pieno" xmin=-2 xmax=18 ymin=-1 ymax=9 nomi="L,K" legenda="LK = 16;2L + 8K = 32" titolo="L’isoquant $LK = 16$ est tangent à la droite d’isocost $2L + 8K = 32$ à la combinaison de coût minimum $(8, 2)$"}

:::
